"""
Vigila los robots del sitio y le avisa a Juan por Telegram (SOLO a su chat) cuando alguno deja de actualizar.

Por que existe: en dic-2026 los robots de datos estuvieron parados 18 dias (y "epoca de halving" casi dos meses)
sin que nadie se enterara. Corre una vez al dia (vigila-robots.yml) y revisa dos cosas distintas:
  1. DATOS: la ultima FECHA guardada de cada dato. Es lo que de verdad ve la gente, y atrapa tambien los pasos con
     "continue-on-error", que fallan sin poner la corrida en rojo.
  2. ROBOTS: hace cuanto termino bien por ultima vez cada workflow con horario. Atrapa los que fallan y los que
     dejaron de correr.

Cuando escribe: al aparecer un problema, un recordatorio cada RECORDAR_DIAS mientras siga, y al arreglarse. Si todo
esta bien no manda nada. Lo ya avisado se recuerda en un archivo (ESTADO) que el workflow guarda en la cache de Actions;
si se pierde, lo peor que pasa es un aviso repetido.

Dato o robot nuevo: sumarlo a DATOS / ROBOTS. Un workflow con horario que no este en ROBOTS se vigila igual, con
HORAS_SI_NO_ESTA de margen.

Uso: python scripts/vigila_robots.py             revisa y avisa si hace falta
     python scripts/vigila_robots.py --prueba    revisa y manda siempre el resultado
     python scripts/vigila_robots.py --mirar     revisa y lo imprime; no manda nada ni guarda estado
Variables: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, TELEGRAM_BOT_TOKEN, GITHUB_TOKEN, GITHUB_REPOSITORY
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

import requests

JUAN = "e4309251-6078-4233-aab3-6ab8d6c624e1"  # el mismo de configurar-avisos-telegram.yml
RECORDAR_DIAS = 3
HORAS_SI_NO_ESTA = 200
WORKFLOWS = Path(__file__).resolve().parent.parent / ".github" / "workflows"
MESES = "ene feb mar abr may jun jul ago sep oct nov dic".split()

# (nombre que lee Juan, tabla, filtro, columna de fecha, dias de margen). El margen cuenta desde la fecha del DATO, no
# desde que se publico: el IPC de noviembre lleva fecha 1-nov y es lo mas nuevo que existe hasta mediados de enero.
_CCAP = "TOTAL TOTAL2 TOTAL3 OTHERS BTC ETH NEAR BTC.D ETH.D USDC.D USDT.D".split()
_FRED = [
    ("VIX", "VIXCLS", 6), ("Inflación (CPI)", "CPIAUCSL", 85), ("Inflación núcleo", "CPILFESL", 85), ("PCE", "PCEPI", 100),
    ("PPI", "PPIACO", 90), ("Nómina no agrícola", "PAYEMS", 80), ("Desempleo", "UNRATE", 80),
    ("Solicitudes de desempleo", "ICSA", 17), ("Tasa de la Fed", "DFF", 9), ("M2", "M2SL", 100), ("PIB", "A191RL1Q225SBEA", 230),
    ("Balance de la Fed", "WALCL", 12), ("Cuenta del Tesoro (TGA)", "WTREGEN", 12), ("Repos inversos (RRP)", "RRPONTSYD", 8),
]
DATOS = (
    [("Dominancia y capitalización", "cryptocap_history", {"symbol": f"eq.CRYPTOCAP:{s}"}, "datetime", 1) for s in _CCAP]
    + [(n, "fred_series_history", {"series_id": f"eq.{s}"}, "date", d) for n, s, d in _FRED]
    + [
        ("Dólar (DXY)", "macro_tv_history", {"symbol": "eq.TVC:DXY"}, "datetime", 6),
        ("PMI manufacturero", "macro_tv_history", {"symbol": "eq.ECONOMICS:USBCOI"}, "datetime", 45),
        ("Miedo y Codicia", "fng_history", {}, "day", 2),
        ("Miedo y Codicia de CoinMarketCap", "cmc_fng_history", {}, "day", 3),
        ("Google Trends", "google_trends_history", {}, "date", 40),
        ("STH-MVRV", "sth_mvrv_history", {}, "date", 3),
        ("Supply en pérdida por época", "epoch_profit_loss_daily", {}, "date", 3),
        # columna por columna: en dic-2026 la fecha avanzaba pero la dificultad, las comisiones y el precio llegaban vacios
        ("Pulso de Fondo: dificultad", "cost_of_production_history", {"difficulty": "not.is.null"}, "date", 4),
        ("Pulso de Fondo: comisiones", "cost_of_production_history", {"fees_btc": "not.is.null"}, "date", 4),
        ("Pulso de Fondo: bloques", "cost_of_production_history", {"blocks_mined": "not.is.null"}, "date", 4),
        ("Pulso de Fondo: precio", "cost_of_production_history", {"price_usd": "not.is.null"}, "date", 4),
        ("Miedo y Codicia en vivo", "cmc_fng_latest", {}, "update_time", 1),
        ("Calendario económico", "economic_calendar_ff_cache", {}, "actualizado", 1),
        ("Noticias", "news_archive", {}, "inserted_at", 1),
    ]
    # treasury_cost_basis_daily y etf_cost_basis_daily no se vigilan: hoy ninguna pagina las muestra
)

# archivo: (nombre que lee Juan, horas maximas desde la ultima corrida que termino bien)
ROBOTS = {
    "update-cryptocap-daily.yml": ("Datos diarios (dominancia, macro, Miedo y Codicia…)", 50),
    "update-macro-realtime.yml": ("Datos macro de EE. UU.", 80),  # no corre en fin de semana
    "update-economic-calendar-ff.yml": ("Calendario económico", 8),
    "update-news-archive.yml": ("Noticias", 8),
    "update-gate-frequent.yml": ("Radar de Gate", 8),
    "update-exchange-delistings.yml": ("Radar de Deslistados", 8),
    "update-new-listings.yml": ("Radar de Nuevos Listados", 8),
    "update-cmc-fng-latest.yml": ("Miedo y Codicia en vivo", 8),
    "update-bitunix-rank.yml": ("Rangos (volumen de Bitunix)", 8),
    "sync-journal-partner-daily.yml": ("Bitácora automática", 50),
    "post-crypto-bulletin-telegram-daily.yml": ("Boletín diario de Telegram", 50),
    "streak-reminder-telegram.yml": ("Recordatorio de racha", 50),  # sin horario propio: lo lanza update-gate-frequent.yml
    "ipc-bls-rapido.yml": ("Inflación y empleo en el calendario", 75),
    "award-colm-leaderboard-weekly.yml": ("Premios semanales de Sharkoins", 180),
    "award-colm-leaderboard-monthly.yml": ("Premios mensuales de Sharkoins", 770),
}
# el calendario tal como lo recibe la pagina (el robot puede ir bien y aun asi faltar el dato "Actual")
CALENDARIO = "https://skillcash-calendario.juanchodigital86.workers.dev/?paises=US"
HORAS_SIN_ACTUAL = 6
# estos NO se vigilan a si mismos ni necesitan aviso
SIN_VIGILAR = {"vigila-robots.yml"}
# el Worker de Cloudflare (workers/cron-dispatcher) lanza este cada 15 min: si deja de lanzarlo, se paro el reloj de todos
RELOJ = ("update-gate-frequent.yml", 3)


def _fecha(d: date) -> str:
    return f"{d.day} {MESES[d.month - 1]}"


def _dia(texto: str) -> date:
    return date.fromisoformat(str(texto)[:10])


def _pide(url: str, **k):
    ultimo = None
    for espera in (0, 5, 20):
        time.sleep(espera)
        try:
            r = requests.get(url, timeout=30, **k)
            if r.status_code in (200, 206):
                return r.json()
            ultimo = f"respondio {r.status_code}"
            if r.status_code in (401, 403, 404):
                break
        except (requests.RequestException, ValueError) as e:
            ultimo = type(e).__name__
    raise RuntimeError(ultimo)


def _supabase(tabla: str, **params):
    k = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    return _pide(f"{os.environ['SUPABASE_URL'].rstrip('/')}/rest/v1/{tabla}", params=params,
                 headers={"apikey": k, "Authorization": f"Bearer {k}"})


def _github(ruta: str):
    h = {"Accept": "application/vnd.github+json"}
    if os.environ.get("GITHUB_TOKEN"):
        h["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    return _pide(f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/actions/workflows/{ruta}", headers=h)


# --- que esta mal (funciones puras, probadas en test_vigila_robots.py) ---------------------------------------------

def datos_atrasados(lecturas: list[tuple], hoy: date) -> dict[str, str]:
    """lecturas: (nombre, ultima fecha | None si vino vacio | Exception, dias de margen). Un renglon por nombre: si varias
    series del mismo grupo estan atrasadas, manda la mas vieja."""
    peor = {}
    for nombre, ultima, margen in lecturas:
        if isinstance(ultima, Exception):
            peor.setdefault(nombre, (date.max, "no pude leer sus datos"))
        elif ultima is None:
            peor[nombre] = (date.min, "no tiene ningún dato guardado")
        elif (hoy - ultima).days > margen and ultima < peor.get(nombre, (date.max,))[0]:
            peor[nombre] = (ultima, f"último dato del {_fecha(ultima)} (hace {(hoy - ultima).days} días)")
    return {f"dato:{n}": f"{n}: {texto}" for n, (_, texto) in peor.items()}


def robots_parados(lecturas: list[tuple], ahora: datetime) -> dict[str, str]:
    """lecturas: (archivo, nombre, horas de margen, ultima corrida buena | None | Exception, resultado de la ultima corrida)."""
    mal = {}
    for archivo, nombre, horas, buena, ultimo in lecturas:
        if isinstance(buena, Exception):
            mal[f"robot:{archivo}"] = f"{nombre}: no pude revisar sus corridas"
            continue
        if buena is not None and ahora - buena <= timedelta(hours=horas):
            continue
        porque = "la última corrida falló" if ultimo == "failure" else "no ha vuelto a correr" if ultimo == "success" else f"última corrida: {ultimo or 'ninguna'}"
        desde = f"no termina bien desde el {_fecha(buena.date())}" if buena else "nunca ha terminado bien"
        mal[f"robot:{archivo}"] = f"{nombre}: {desde}; {porque}"
    return mal


def calendario_sin_actual(eventos: list[dict], ahora: datetime) -> dict[str, str]:
    """Eventos de impacto medio o alto, con prevision, que pasaron hace mas de HORAS_SIN_ACTUAL y siguen sin dato."""
    faltan = [e.get("eventoES") or e["evento"] for e in eventos
              if e.get("importancia", 0) >= 2 and e.get("prevision") and e.get("actual") is None
              and datetime.fromisoformat(e["fechaUTC"].replace("Z", "+00:00")) < ahora - timedelta(hours=HORAS_SIN_ACTUAL)]
    if not faltan:
        return {}
    return {"dato:calendario-actual": f"Calendario económico: sin dato \"Actual\" en {len(faltan)} evento(s): " + ", ".join(faltan[:4])}


def decide(problemas: dict[str, str], estado: dict, hoy: date) -> tuple[str | None, dict]:
    """Que mensaje toca hoy (o ninguno) y como queda el estado."""
    antes, avisado = estado.get("problemas", {}), estado.get("avisado")
    nuevos = [k for k in problemas if k not in antes]
    listos = [antes[k].split(":")[0] for k in antes if k not in problemas]
    toca = bool(problemas) and (not avisado or (hoy - date.fromisoformat(avisado)).days >= RECORDAR_DIAS)
    if not (nuevos or listos or toca):
        return None, estado
    return arma(problemas, listos), {"problemas": problemas, "avisado": hoy.isoformat()}


def arma(problemas: dict[str, str], listos: list[str] = ()) -> str:
    partes = []
    if problemas:
        partes.append("⚠️ Robots de SkillCash: algo dejó de actualizarse")
        for titulo, clase in (("Datos atrasados en la página:", "dato:"), ("Robots que no están trabajando:", "robot:")):
            renglones = [t for k, t in problemas.items() if k.startswith(clase)]
            if renglones:
                sobran = len(renglones) - 15
                partes.append("\n".join([titulo] + [f"• {t}" for t in renglones[:15]] + ([f"• …y {sobran} más"] if sobran > 0 else [])))
    if listos:
        partes.append("✅ Ya se arregló: " + ", ".join(dict.fromkeys(listos)) + ".")
    if problemas:
        partes.append("Para arreglarlo, cópiale este mensaje a Claude.")
    elif listos:
        partes.append("Todos los robots están al día.")
    return "\n\n".join(partes)[:4000]


# --- leer, avisar --------------------------------------------------------------------------------------------------

def lee_datos() -> list[tuple]:
    def uno(d):
        nombre, tabla, filtro, col, margen = d
        try:
            filas = _supabase(tabla, select=col, order=f"{col}.desc.nullslast", limit=1, **filtro)
            return nombre, _dia(filas[0][col]) if filas and filas[0][col] else None, margen
        except Exception as e:
            print(f"no pude leer {tabla} {filtro}: {e}")
            return nombre, e, margen
    with ThreadPoolExecutor(6) as ex:
        return list(ex.map(uno, DATOS))


def con_horario() -> dict[str, tuple[str, int]]:
    """Los de ROBOTS mas todo workflow con horario del repo (uno nuevo no se queda sin vigilar)."""
    out = {}
    for f in sorted(WORKFLOWS.glob("*.yml")):
        texto = f.read_text(encoding="utf8")
        if f.name in SIN_VIGILAR or not (f.name in ROBOTS or re.search(r"^\s*- cron:", texto, re.M)):
            continue
        nombre = re.search(r"^name:\s*(.+)$", texto, re.M)
        out[f.name] = ROBOTS.get(f.name) or (nombre.group(1).strip() if nombre else f.name, HORAS_SI_NO_ESTA)
    return out


def _cuando(corridas: dict) -> datetime | None:
    r = corridas.get("workflow_runs") or []
    return datetime.fromisoformat(r[0]["created_at"].replace("Z", "+00:00")) if r else None


def lee_robots() -> list[tuple]:
    def uno(d):
        archivo, (nombre, horas) = d
        try:
            buena = _cuando(_github(f"{archivo}/runs?status=success&per_page=1"))
            fin = (_github(f"{archivo}/runs?status=completed&per_page=1").get("workflow_runs") or [{}])[0].get("conclusion")
            return archivo, nombre, horas, buena, fin
        except Exception as e:
            print(f"no pude revisar {archivo}: {e}")
            return archivo, nombre, horas, e, None
    with ThreadPoolExecutor(6) as ex:
        return list(ex.map(uno, con_horario().items()))


def reloj_parado(ahora: datetime) -> dict[str, str]:
    archivo, horas = RELOJ
    try:
        ultimo = _cuando(_github(f"{archivo}/runs?event=workflow_dispatch&per_page=1"))
    except Exception as e:
        print(f"no pude revisar el reloj: {e}")
        return {}
    if ultimo and ahora - ultimo <= timedelta(hours=horas):
        return {}
    desde = f" desde el {_fecha(ultimo.date())}" if ultimo else ""
    return {"robot:reloj": f"Reloj de los robots (Cloudflare): no lanza ninguno{desde}; corren con horas de atraso"}


def manda(texto: str) -> bool:
    from telegram_notify import send_telegram_message
    filas = _supabase("user_telegram_links", select="chat_id", user_id=f"eq.{JUAN}", chat_id="not.is.null")
    if not filas:
        print("Juan no tiene Telegram vinculado en user_telegram_links")
        return False
    chat = filas[0]["chat_id"]
    print(f"::add-mask::{chat}")  # los registros de Actions son publicos
    return send_telegram_message(os.environ.get("TELEGRAM_BOT_TOKEN", ""), chat, texto)


def main(modo: str) -> int:
    ahora = datetime.now(timezone.utc)
    datos, robots = lee_datos(), lee_robots()
    problemas = {**datos_atrasados(datos, ahora.date()), **robots_parados(robots, ahora), **reloj_parado(ahora)}
    try:
        problemas |= calendario_sin_actual(_pide(CALENDARIO).get("eventos", []), ahora)
    except Exception as e:
        print(f"no pude leer el calendario: {e}")
        problemas["dato:calendario"] = "Calendario económico: no responde"
    print(f"Revisados {len(datos)} datos y {len(robots)} robots: {len(problemas)} problema(s)")
    for t in problemas.values():
        print(" -", t)
    if modo == "--mirar":
        for n, u, m in datos:
            print(f"   {n}: {u} (margen {m} d)")
        for a, n, h, b, f in robots:
            print(f"   {a}: ultima buena {b}, ultima corrida {f} (margen {h} h)")
        return 0
    ruta = Path(os.environ.get("ESTADO", "estado-robots.json"))
    try:
        estado = json.loads(ruta.read_text(encoding="utf8"))
    except (OSError, ValueError):
        estado = {}
    texto, nuevo = decide(problemas, estado, ahora.date())
    if modo == "--prueba":
        texto = "🔔 Prueba del aviso de robots\n\n" + (arma(problemas) if problemas else
                 f"Revisé {len({d[0] for d in datos})} datos de la página y {len(robots)} robots: todos están al día.\n\n"
                 "Desde hoy lo reviso una vez al día y solo te escribo aquí si algo deja de actualizarse.")
    if texto:
        print("Mensaje:\n" + texto)
        if not manda(texto):
            return 1  # sin guardar estado: manana se vuelve a intentar
    ruta.write_text(json.dumps(nuevo, ensure_ascii=False), encoding="utf8")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else ""))
