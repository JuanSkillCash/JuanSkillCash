"""
Vigila los robots del sitio y le avisa a Juan por Telegram (SOLO a su chat) cuando alguno deja de actualizar.

Por que existe: en dic-2026 los robots de datos estuvieron parados 18 dias (y "epoca de halving" casi dos meses)
sin que nadie se enterara. Es una de las cuatro partes del vigilante ("el chismoso", ver docs/vigilante.md). Corre CADA HORA
(vigila-robots.yml) y revisa:
  1. DATOS: la ultima FECHA guardada de cada dato. Es lo que de verdad ve la gente, y atrapa tambien los pasos con
     "continue-on-error", que fallan sin poner la corrida en rojo.
  2. ROBOTS: hace cuanto termino bien por ultima vez cada workflow con horario. Atrapa los que fallan y los que
     dejaron de correr. Uno que corre seguido avisa a las DOS fallas seguidas (una suelta se arregla sola en la siguiente);
     uno que corre una vez al dia, y la publicacion del sitio, a la primera.
  3. EXCHANGES de los radares, uno por uno, si llevan HORAS_EXCHANGE sin dejarse leer.
  4. Que el vigia de cada minuto (Cloudflare) siga despierto, y que el dominio no se vaya a vencer.
Con --pagina archivo.json decide sobre lo que encontro el navegador robot (scripts/vigila_pagina.js).

Cuando escribe: al aparecer un problema, un recordatorio cada RECORDAR_DIAS mientras siga, y al arreglarse. Si todo
esta bien no manda nada. Lo ya avisado se recuerda en un archivo (ESTADO) que el workflow guarda en la cache de Actions;
si se pierde, lo peor que pasa es un aviso repetido.

Dato o robot nuevo: sumarlo a DATOS / ROBOTS. Un workflow con horario que no este en ROBOTS se vigila igual, con
HORAS_SI_NO_ESTA de margen.

Uso: python scripts/vigila_robots.py             revisa y avisa si hace falta
     python scripts/vigila_robots.py --prueba    revisa y manda siempre el resultado
     python scripts/vigila_robots.py --pagina resultado.json
     python scripts/vigila_robots.py --mirar     revisa y lo imprime; no manda nada ni guarda estado
Variables: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, TELEGRAM_BOT_TOKEN, GITHUB_TOKEN, GITHUB_REPOSITORY, CLAUDE_DESPIERTA_TOKEN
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
HORAS_EXCHANGE = 6
# exchanges que ya se sabe que no se dejan leer y no tienen arreglo por ahora: no se avisa todos los dias de lo mismo
EXCHANGES_CONOCIDOS = {("delistings", "blofin")}  # su pagina responde 403; los futuros salen de su API (scripts/delistings/blofin.py)
VIGIA = "https://skillcash-vigia.juanchodigital86.workers.dev/ping"
# Claude entra solo a arreglar (docs/vigilante.md, "Arreglos automaticos"). La clave es un secreto; esto es solo el nombre de la tarea
TAREA_CLAUDE = "https://api.anthropic.com/v1/claude_code/routines/trig_01RRVwL62gNZDePpbcqKQUhx/fire"
PIDE_A_CLAUDE = "Para arreglarlo, cópiale este mensaje a Claude."
CLAUDE_ENTRO = "🛠️ Claude ya entró a arreglarlo. Te escribe aquí apenas termine."
SIMULACRO = "SIMULACRO pedido por Juan: no hay ninguna falla. Revisa el estado general, no cambies ni publiques nada, y escríbele por Telegram que el simulacro salió bien."
DOMINIO = "https://rdap.verisign.com/com/v1/domain/juanskillcash.com"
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
    # medio por medio: CoinDesk dejo de llegar el 4-dic-2026 y nadie se entero, porque los otros tapaban el hueco (lo reemplazo Decrypt)
    + [(f"Noticias de {m}", "news_archive", {"source": f"eq.{m}"}, "inserted_at", 3) for m in ("Decrypt", "Cointelegraph", "MarketWatch", "Investing.com")]
    # treasury_cost_basis_daily y etf_cost_basis_daily no se vigilan: hoy ninguna pagina las muestra
)

# archivo: (nombre que lee Juan, horas maximas desde la ultima corrida que termino bien)
ROBOTS = {
    "update-cryptocap-daily.yml": ("Datos diarios (dominancia, macro, Miedo y Codicia…)", 28),
    "update-macro-realtime.yml": ("Datos macro de EE. UU.", 80),  # no corre en fin de semana
    "update-economic-calendar-ff.yml": ("Calendario económico", 3),
    "update-news-archive.yml": ("Noticias", 3),
    "update-gate-frequent.yml": ("Radar de Gate", 3),
    "update-exchange-delistings.yml": ("Radar de Deslistados", 4),
    "update-new-listings.yml": ("Radar de Nuevos Listados", 4),
    "update-cmc-fng-latest.yml": ("Miedo y Codicia en vivo", 4),
    "update-bitunix-rank.yml": ("Rangos (volumen de Bitunix)", 4),
    "sync-journal-partner-daily.yml": ("Bitácora automática", 28),
    "post-crypto-bulletin-telegram-daily.yml": ("Boletín diario de Telegram", 28),
    "streak-reminder-telegram.yml": ("Recordatorio de racha", 50),  # sin horario propio: lo lanza update-gate-frequent.yml
    "ipc-bls-rapido.yml": ("Inflación y empleo en el calendario", 75),
    "vigila-pagina.yml": ("El navegador robot que abre la página", 4),
}
# estos avisan a la PRIMERA falla: no vuelven a correr hasta mañana, o publican la pagina
A_LA_PRIMERA = {"update-cryptocap-daily.yml", "sync-journal-partner-daily.yml", "post-crypto-bulletin-telegram-daily.yml", "sync-404.yml"}
# sin horario: solo importa si la ultima corrida fallo
SIN_HORARIO = {"sync-404.yml": "Publicar las páginas del sitio", "pages-build-deployment": "Publicar el sitio (GitHub Pages)"}
# el calendario tal como lo recibe la pagina (el robot puede ir bien y aun asi faltar el dato "Actual")
CALENDARIO = "https://skillcash-calendario.juanchodigital86.workers.dev/?paises=US"
NOTICIAS_MONEDA = "https://skillcash-noticias.juanchodigital86.workers.dev/?moneda=BTC"  # el botón Noticias de Gráfico Pro
HORAS_SIN_ACTUAL = 3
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
    return _github_repo(f"actions/workflows/{ruta}")


def _github_repo(ruta: str):
    h = {"Accept": "application/vnd.github+json"}
    if os.environ.get("GITHUB_TOKEN"):
        h["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    return _pide(f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/{ruta}", headers=h)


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


def fallas_seguidas(lecturas: list[tuple]) -> dict[str, str]:
    """lecturas: (archivo, nombre, resultados de las ultimas corridas terminadas, la mas nueva primero)."""
    mal = {}
    for archivo, nombre, res in lecturas:
        # cancelled = la reemplazo otra corrida: no cuenta ni a favor ni en contra
        res = [x for x in res if x in ("success", "failure", "timed_out", "startup_failure")]
        n = next((i for i, x in enumerate(res) if x == "success"), len(res))
        if n >= (1 if archivo in A_LA_PRIMERA or archivo in SIN_HORARIO else 2):
            mal[f"robot:{archivo}"] = f"{nombre}: " + ("la última corrida falló" if n == 1 else f"falló las últimas {n} veces seguidas")
    return mal


def exchanges_cerrados(filas: list[dict], ahora: datetime) -> dict[str, str]:
    """Un renglon por exchange que no se deja leer AHORA. Que lleve HORAS_EXCHANGE lo mira maduros()."""
    radar = {"delistings": "Deslistados", "new_listings": "Nuevos Listados"}
    mal = {}
    for f in filas:
        if f.get("status") != "ok" and (f["radar"], f["exchange"]) not in EXCHANGES_CONOCIDOS:
            mal[f"exchange:{f['radar']}:{f['exchange']}"] = f"Radar de {radar.get(f['radar'], f['radar'])}: {f['exchange'].capitalize()} no se deja leer hace más de {HORAS_EXCHANGE} horas"
    return mal


def maduros(problemas: dict[str, str], desde: dict[str, str], ahora: datetime) -> tuple[dict[str, str], dict[str, str]]:
    """Los exchanges tropiezan seguido: solo cuentan si llevan HORAS_EXCHANGE sin una sola lectura buena."""
    lentos = {k for k in problemas if k.startswith("exchange:")}
    desde = {k: desde.get(k) or ahora.isoformat() for k in lentos}
    listos = {k for k in lentos if ahora - datetime.fromisoformat(desde[k]) >= timedelta(hours=HORAS_EXCHANGE)}
    return {k: v for k, v in problemas.items() if k not in lentos or k in listos}, desde


def calendario_sin_actual(eventos: list[dict], ahora: datetime) -> dict[str, str]:
    """Eventos de impacto medio o alto, con prevision, que pasaron hace mas de HORAS_SIN_ACTUAL y siguen sin dato."""
    faltan = [e.get("eventoES") or e["evento"] for e in eventos
              if e.get("importancia", 0) >= 2 and e.get("prevision") and e.get("actual") is None
              and datetime.fromisoformat(e["fechaUTC"].replace("Z", "+00:00")) < ahora - timedelta(hours=HORAS_SIN_ACTUAL)]
    if not faltan:
        return {}
    return {"dato:calendario-actual": f"Calendario económico: sin dato \"Actual\" en {len(faltan)} evento(s): " + ", ".join(faltan[:4])}


def noticias_moneda(lee, espera: int = 65) -> dict[str, str]:
    """Las fuentes del boton Noticias de Grafico Pro: solo cuenta la que falla dos veces seguidas (el servidor recuerda una falla 60 s)."""
    mal = lambda: {k: v for k, v in lee()["fuentes"].items() if v != "ok"}
    primera = mal()
    if not primera:
        return {}
    time.sleep(espera)
    siguen = {k: v for k, v in mal().items() if k in primera}
    return {"dato:noticias-moneda": "Noticias de Gráfico Pro: no contestan " + ", ".join(f"{k} ({v})" for k, v in sorted(siguen.items()))} if siguen else {}


def toca_arreglar(problemas: dict[str, str], estado: dict, hoy: date) -> bool:
    """Se despierta a Claude por algo nuevo, o si toca recordar que sigue mal; no cuando el mensaje solo cuenta que algo se arreglo."""
    avisado = estado.get("avisado")
    return any(k not in estado.get("problemas", {}) for k in problemas) or bool(problemas) and (not avisado or (hoy - date.fromisoformat(avisado)).days >= RECORDAR_DIAS)


def decide(problemas: dict[str, str], estado: dict, hoy: date) -> tuple[str | None, dict]:
    """Que mensaje toca hoy (o ninguno) y como queda el estado."""
    antes, avisado = estado.get("problemas", {}), estado.get("avisado")
    nuevos = [k for k in problemas if k not in antes]
    listos = [antes[k].split(":")[0] for k in antes if k not in problemas]
    toca = bool(problemas) and (not avisado or (hoy - date.fromisoformat(avisado)).days >= RECORDAR_DIAS)
    if not (nuevos or listos or toca):
        return None, estado
    return arma(problemas, listos), {"problemas": problemas, "avisado": hoy.isoformat()}


def decide_pagina(encontrado: dict, estado: dict, ahora: datetime) -> tuple[str | None, dict]:
    """Lo que vio el navegador robot. Cada ronda mira solo una parte del sitio: lo que no miro se queda como estaba."""
    antes, ahora_mal = estado.get("problemas", {}), encontrado["problemas"]
    miro = lambda k: any(k == r or k.startswith(r + ":") for r in encontrado["revisadas"])
    nuevos = {k: v for k, v in ahora_mal.items() if k not in antes}
    listos = {k: v for k, v in antes.items() if miro(k) and k not in ahora_mal}
    quedan = {k: {**v, "aviso": antes.get(k, {}).get("aviso") or ahora.isoformat()} for k, v in {**{k: v for k, v in antes.items() if k not in listos}, **ahora_mal}.items()}
    viejos = {k: v for k, v in quedan.items() if k in antes and ahora - datetime.fromisoformat(v["aviso"]) >= timedelta(days=1)}
    for k in viejos:
        quedan[k]["aviso"] = ahora.isoformat()
    partes = []
    for titulo, grupo in (("🔎 Abrí la página y vi esto mal:", nuevos), ("⚠️ Desde ayer sigue mal:", viejos), ("✅ Ya se ve bien:", listos)):
        if grupo:
            r = renglones_pagina(list(grupo.values()), solo_nombre=titulo[0] == "✅")
            partes.append("\n".join([titulo] + [f"• {x}" for x in r[:12]] + ([f"• …y {len(r) - 12} más"] if len(r) > 12 else [])))
    if nuevos or viejos:
        partes.append(PIDE_A_CLAUDE)
    return ("\n\n".join(partes)[:4000] or None), {"problemas": quedan}


def renglones_pagina(casos: list[dict], solo_nombre: bool = False) -> list[str]:
    """Junta lo mismo: 'VIX (computador y celular): ...', y si le pasa a muchas paginas, un solo renglon."""
    por_pagina: dict[tuple, list] = {}
    for c in casos:
        por_pagina.setdefault((c["nombre"], c["que"]), []).append(c.get("vista"))
    por_falla: dict[str, list] = {}
    for (nombre, que), vistas in por_pagina.items():
        v = " y ".join(sorted({x for x in vistas if x}, reverse=True))
        por_falla.setdefault(que, []).append(nombre + (f" ({v})" if v else ""))
    out = []
    for que, nombres in por_falla.items():
        sin_mas = "" if solo_nombre else f": {que}"
        out += [f"{len(nombres)} páginas ({', '.join(nombres[:4])}…){sin_mas}"] if len(nombres) > 4 else [n + sin_mas for n in nombres]
    return out


def arma(problemas: dict[str, str], listos: list[str] = ()) -> str:
    partes = []
    if problemas:
        partes.append("⚠️ SkillCash: algo dejó de actualizarse")
        for titulo, clase in (("Datos atrasados en la página:", "dato:"), ("Robots que no están trabajando:", "robot:"),
                              ("Exchanges de los radares:", "exchange:"), ("Otros:", "otro:")):
            renglones = [t for k, t in problemas.items() if k.startswith(clase)]
            if renglones:
                sobran = len(renglones) - 15
                partes.append("\n".join([titulo] + [f"• {t}" for t in renglones[:15]] + ([f"• …y {sobran} más"] if sobran > 0 else [])))
    if listos:
        partes.append("✅ Ya se arregló: " + ", ".join(dict.fromkeys(listos)) + ".")
    if problemas:
        partes.append(PIDE_A_CLAUDE)
    elif listos:
        partes.append("Todo lo demás está al día.")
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


def confirma_parado(buena: datetime | None, fin: str | None, todas: list[dict]) -> tuple[datetime | None, str | None]:
    """(ultima corrida buena, resultado de la ultima) corregido con la lista completa de corridas, la mas nueva primero."""
    hechas = [r for r in todas if r.get("conclusion")]
    buenas = [_cuando({"workflow_runs": [r]}) for r in hechas if r["conclusion"] == "success"]
    return max([x for x in [buena, *buenas] if x], default=None), hechas[0]["conclusion"] if hechas else fin


def lee_robots() -> list[tuple]:
    def uno(d):
        archivo, (nombre, horas) = d
        try:
            buena = _cuando(_github(f"{archivo}/runs?status=success&per_page=1"))
            fin = (_github(f"{archivo}/runs?status=completed&per_page=1").get("workflow_runs") or [{}])[0].get("conclusion")
            if not buena or datetime.now(timezone.utc) - buena > timedelta(hours=horas):
                # la busqueda filtrada de GitHub a veces contesta con una lista vieja: el 24-dic-2026 dijo que Miedo y Codicia no
                # corria desde el 20 y habia corrido cada hora. Antes de avisar se mira la lista completa, sin filtro.
                buena, fin = confirma_parado(buena, fin, _github(f"{archivo}/runs?per_page=30").get("workflow_runs") or [])
            return archivo, nombre, horas, buena, fin
        except Exception as e:
            print(f"no pude revisar {archivo}: {e}")
            return archivo, nombre, horas, e, None
    with ThreadPoolExecutor(6) as ex:
        return list(ex.map(uno, con_horario().items()))


def lee_resultados() -> list[tuple]:
    def uno(d):
        archivo, nombre = d
        try:
            if archivo == "pages-build-deployment":  # lo corre GitHub: no tiene archivo en el repo
                todas = _github_repo("actions/runs?event=dynamic&status=completed&per_page=5")
            else:
                todas = _github(f"{archivo}/runs?status=completed&branch=main&per_page=5")
            return archivo, nombre, [x.get("conclusion") for x in todas.get("workflow_runs") or []]
        except Exception as e:
            print(f"no pude revisar los resultados de {archivo}: {e}")
            return archivo, nombre, []
    with ThreadPoolExecutor(6) as ex:
        return list(ex.map(uno, {**{a: n for a, (n, _) in con_horario().items()}, **SIN_HORARIO}.items()))


def otros(ahora: datetime) -> dict[str, str]:
    mal = {}
    try:
        hace = _pide(VIGIA).get("hace_s")
        if hace is None or hace > 900:
            mal["otro:vigia"] = "El vigía de cada minuto (Cloudflare) se durmió" + (f" hace {hace // 60} minutos" if hace else "")
    except Exception as e:
        print(f"no pude leer el vigia: {e}")
        mal["otro:vigia"] = "El vigía de cada minuto (Cloudflare) no contesta"
    try:
        vence = next(e["eventDate"] for e in _pide(DOMINIO)["events"] if e["eventAction"] == "expiration")
        dias = (_dia(vence) - ahora.date()).days
        if dias <= 30:
            mal["otro:dominio"] = f"El dominio juanskillcash.com se vence en {dias} días ({_fecha(_dia(vence))}): hay que renovarlo o la página se apaga"
    except Exception as e:  # solo informa si lo pudo leer
        print(f"no pude leer el vencimiento del dominio: {type(e).__name__}")
    return mal


def reloj_parado(ahora: datetime) -> dict[str, str]:
    archivo, horas = RELOJ
    try:
        ultimo = _cuando(_github(f"{archivo}/runs?event=workflow_dispatch&per_page=1"))
        if not ultimo or ahora - ultimo > timedelta(hours=horas):  # la lista filtrada puede venir vieja: ver lee_robots
            todas = _github(f"{archivo}/runs?per_page=30").get("workflow_runs") or []
            lanzadas = [_cuando({"workflow_runs": [r]}) for r in todas if r.get("event") == "workflow_dispatch"]
            ultimo = max([x for x in [ultimo, *lanzadas] if x], default=None)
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


def despierta_claude(texto: str) -> bool:
    """Le pide al vigia que despierte a Claude (el pone los topes). Si el vigia no contesta, que puede ser justo la falla, directo."""
    try:
        r = requests.get(os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=skillcash-vigia", timeout=20,
                         headers={"Authorization": "Bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]})
        r = requests.post(VIGIA.replace("/ping", "/despierta"), json={"oidc": r.json()["value"], "texto": texto[:4000]}, timeout=60)
        if r.status_code == 200:
            print("el vigia desperto a Claude" if r.json().get("ok") else f"el vigia no desperto a Claude: {r.json().get('porque')}")
            return bool(r.json().get("ok"))
        print(f"el vigia respondio {r.status_code}")
    except (KeyError, ValueError, requests.RequestException) as e:
        print(f"no pude hablar con el vigia: {type(e).__name__}")
    clave = os.environ.get("CLAUDE_DESPIERTA_TOKEN")
    if not clave:
        return False
    try:  # sin reintentos: cada pedido abre otra sesion
        r = requests.post(TAREA_CLAUDE, json={"text": texto[:4000]}, timeout=60, headers={"Authorization": f"Bearer {clave}", "anthropic-version": "2023-06-01"})
        print(f"desperte a Claude directo: {r.status_code}")
        return r.status_code == 200
    except requests.RequestException as e:
        print(f"no pude despertar a Claude: {type(e).__name__}")
        return False


def _estado(ruta: Path) -> dict:
    try:
        return json.loads(ruta.read_text(encoding="utf8"))
    except (OSError, ValueError):
        return {}


def _guarda(ruta: Path, estado: dict):
    ruta.write_text(json.dumps(estado, ensure_ascii=False), encoding="utf8")


def main_pagina(archivo: str) -> int:
    ruta = Path(os.environ.get("ESTADO", "estado-pagina.json"))
    texto, nuevo = decide_pagina(json.loads(Path(archivo).read_text(encoding="utf8")), _estado(ruta), datetime.now(timezone.utc))
    if texto and PIDE_A_CLAUDE in texto and despierta_claude(texto.replace(PIDE_A_CLAUDE, "").strip()):
        texto = texto.replace(PIDE_A_CLAUDE, CLAUDE_ENTRO)
    print("Mensaje:\n" + texto if texto else "Nada nuevo que contar")
    if texto and not manda(texto):
        return 1
    _guarda(ruta, nuevo)
    return 0


def main(modo: str) -> int:
    if modo == "--simulacro":  # comprueba que la clave sirve y que Claude entra; gasta una sesion
        return 0 if despierta_claude(SIMULACRO) else 1
    ahora = datetime.now(timezone.utc)
    datos, robots = lee_datos(), lee_robots()
    problemas = {**datos_atrasados(datos, ahora.date()), **fallas_seguidas(lee_resultados()), **robots_parados(robots, ahora), **reloj_parado(ahora), **otros(ahora)}
    try:
        problemas |= exchanges_cerrados(_supabase("exchange_scraper_status", select="exchange,radar,status"), ahora)
    except Exception as e:
        print(f"no pude leer el estado de los exchanges: {e}")
    try:
        problemas |= calendario_sin_actual(_pide(CALENDARIO).get("eventos", []), ahora)
    except Exception as e:
        print(f"no pude leer el calendario: {e}")
        if "otro:vigia" in problemas:  # si el vigia esta despierto, de eso avisa el
            problemas["dato:calendario"] = "Calendario económico: no responde"
    try:
        problemas |= noticias_moneda(lambda: _pide(NOTICIAS_MONEDA))
    except Exception as e:  # si el servidor entero esta caido, de eso avisa el Vigia
        print(f"no pude leer las noticias por moneda: {e}")
    ruta = Path(os.environ.get("ESTADO", "estado-robots.json"))
    estado = _estado(ruta)
    problemas, desde = maduros(problemas, estado.get("desde", {}), ahora)
    print(f"Revisados {len(datos)} datos y {len(robots)} robots: {len(problemas)} problema(s)")
    for t in problemas.values():
        print(" -", t)
    if desde:
        print("Exchanges que no se dejaron leer esta vez:", ", ".join(k.split(":", 1)[1] for k in desde))
    if modo == "--mirar":
        for n, u, m in datos:
            print(f"   {n}: {u} (margen {m} d)")
        for a, n, h, b, f in robots:
            print(f"   {a}: ultima buena {b}, ultima corrida {f} (margen {h} h)")
        return 0
    texto, nuevo = decide(problemas, estado, ahora.date())
    if not modo and texto and toca_arreglar(problemas, estado, ahora.date()) and despierta_claude(arma(problemas).replace(PIDE_A_CLAUDE, "").strip()):
        texto = texto.replace(PIDE_A_CLAUDE, CLAUDE_ENTRO)
    if modo == "--prueba":
        texto = "🔔 Prueba del aviso de robots\n\n" + (arma(problemas) if problemas else
                 f"Revisé {len({d[0] for d in datos})} datos de la página y {len(robots)} robots: todos están al día.\n\n"
                 "Lo reviso cada hora y solo te escribo aquí si algo deja de actualizarse.")
    if texto:
        print("Mensaje:\n" + texto)
        if not manda(texto):
            return 1  # sin guardar estado: en la proxima ronda se vuelve a intentar
    _guarda(ruta, {**nuevo, "desde": desde})
    return 0


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--pagina":
        sys.exit(main_pagina(sys.argv[2]))
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else ""))
