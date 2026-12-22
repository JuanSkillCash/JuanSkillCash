"""
Recordatorio de RACHA por Telegram (Fase 3 de Rango / Racha / Cicatrices, ver
docs/rangos-tiburones-cicatrices.md). Corre una vez al dia (workflow streak-reminder-telegram.yml,
lanzado por update-gate-frequent.yml a las 21:00 UTC), unas horas antes de que se acabe el dia UTC - las visitas se
cuentan por fecha UTC
(period_key de 'daily_visit' en user_colmillos_events), asi que el dia "se cierra" a las
00:00 UTC = 7 p.m. en Colombia.

SOLO CON PERMISO (Juan, 22-dic-2026: "si no lo autoriza, pues no, seria muy invasivo"): se le escribe unicamente a quien dijo
que si en la pregunta de la pagina (user_metadata.aviso_racha === true, ver skcAvisoRacha* en
assets/js/app/29d-core-06c-progreso.js). Conectar Telegram NO basta. Si no se puede comprobar el permiso, no se escribe.

A quien le escribe (ademas, con Telegram vinculado en user_telegram_links):
  1. Racha en peligro: entro AYER, todavia NO entro HOY y su racha (hasta ayer) es de
     MIN_STREAK dias o mas -> "tu racha de N dias se corta hoy".
  2. Racha recien cortada: NO entro ayer pero si anteayer, con racha de MIN_STREAK+ hasta
     anteayer -> "hoy todavia puedes usar el salvavidas" (la pagina solo lo ofrece al dia
     siguiente de fallar, ver skcFetchProgress en assets/js/app/29d-core-06c-progreso.js).
Los dias tapados con salvavidas ('streak_shield') cuentan como visitados, igual que en la pagina.
Un solo mensaje por persona por corrida; un fallo de Telegram nunca tumba la corrida. Fuera de HORAS_UTC se niega a
mandar: el texto dice "antes de las 7 p.m." y a otra hora seria mentira.

--mirar: no manda nada; solo cuenta cuantos dieron permiso y a cuantos les tocaria (a cualquier hora menos en HORAS_UTC,
porque una corrida de prueba ahi haria creer a update-gate-frequent.yml que el aviso de hoy ya salio).

Variables de entorno: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, TELEGRAM_BOT_TOKEN
"""
from __future__ import annotations

import logging
import os
import sys
from datetime import date, datetime, timedelta, timezone

import requests

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("streak_reminder_telegram")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")

MIN_STREAK = 3          # rachas mas cortas no se avisan (no molestar por 1-2 dias)
LOOKBACK_DAYS = 120     # cuantos dias atras se leen visitas para medir la racha
HORAS_UTC = range(20, 24)  # 3:00 a 6:59 p.m. Colombia
SHIELD_COST = 150       # igual que SKC_SHIELD_COST en la pagina
SITE = "juanskillcash.com"
APAGAR = f"\n\n🔕 Para apagar este aviso: {SITE} → Tu Rango → Racha."


def streak_ending(days: set[str], end: date) -> int:
    """Dias seguidos visitados que terminan EXACTAMENTE en `end` (0 si `end` no esta)."""
    n, d = 0, end
    while d.isoformat() in days:
        n += 1
        d -= timedelta(days=1)
    return n


def reminder_for(days: set[str], today: date) -> str | None:
    """Que mensaje le toca a alguien con estos dias visitados (o None). Funcion pura (testeable)."""
    t, y, b = today.isoformat(), today - timedelta(days=1), today - timedelta(days=2)
    if t in days:
        return None  # ya entro hoy, nada que recordar
    at_risk = streak_ending(days, y)
    if at_risk >= MIN_STREAK:
        return (f"🔥 Tu racha de {at_risk} días en SkillCash se corta hoy.\n\n"
                f"Entra antes de las 7 p.m. (hora Colombia) para no perderla: {SITE}")
    lost = streak_ending(days, b)
    if y.isoformat() not in days and lost >= MIN_STREAK:
        return (f"🛟 Ayer no entraste y tu racha de {lost} días se cortó.\n\n"
                f"Solo HOY puedes recuperarla con un salvavidas ({SHIELD_COST} Sharkoins): entra a {SITE}, "
                f"toca \"Tu Rango\" en el menú y usa el salvavidas.")
    return None


def _headers() -> dict:
    return {"apikey": SUPABASE_KEY, "Authorization": f"Bearer {SUPABASE_KEY}"}


def _get_all(table: str, params: dict) -> list[dict]:
    """Lee una tabla completa de a paginas de 1000 (PostgREST corta en 1000 filas)."""
    rows, start, page = [], 0, 1000
    while True:
        resp = requests.get(f"{SUPABASE_URL}/rest/v1/{table}", params=params,
                            headers={**_headers(), "Range": f"{start}-{start + page - 1}"}, timeout=30)
        if resp.status_code not in (200, 206):
            raise RuntimeError(f"{table}: {resp.status_code} {resp.text[:300]}")
        chunk = resp.json()
        if not chunk:
            return rows
        rows += chunk
        start += len(chunk)


def dio_permiso(user_id: str) -> bool | None:
    """True solo si la persona dijo que SI en la pagina. None = no se pudo comprobar (tampoco se le escribe)."""
    try:
        resp = requests.get(f"{SUPABASE_URL}/auth/v1/admin/users/{user_id}", headers=_headers(), timeout=20)
        if resp.status_code != 200:
            log.warning(f"no se pudo comprobar un permiso ({resp.status_code})")
            return None
        datos = resp.json()
        return ((datos.get("user") or datos).get("user_metadata") or {}).get("aviso_racha") is True
    except (requests.RequestException, ValueError) as e:
        log.warning(f"no se pudo comprobar un permiso: {type(e).__name__}")
        return None


def _send(chat_id: int, text: str) -> bool:
    try:
        resp = requests.post(f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage",
                             json={"chat_id": chat_id, "text": text}, timeout=15)
        if resp.status_code >= 300:
            log.warning(f"telegram respondio {resp.status_code} a {chat_id}: {resp.text[:200]}")
            return False
        return True
    except requests.RequestException as e:
        log.warning(f"fallo mandando recordatorio a {chat_id}: {e}")
        return False


def main(mirar: bool = False) -> int:
    if not (SUPABASE_URL and SUPABASE_KEY and TELEGRAM_BOT_TOKEN):
        log.error("faltan SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY / TELEGRAM_BOT_TOKEN")
        return 1
    ahora = datetime.now(timezone.utc)
    if mirar and ahora.hour in HORAS_UTC:
        log.error("--mirar no se usa a la hora del aviso")
        return 1
    if not mirar and ahora.hour not in HORAS_UTC:
        log.error(f"son las {ahora:%H:%M} UTC: fuera de hora, no se manda nada")
        return 1
    today = ahora.date()
    links = _get_all("user_telegram_links", {"select": "user_id,chat_id", "chat_id": "not.is.null"})
    if not links:
        log.info("nadie tiene telegram vinculado")
        return 0
    since = (today - timedelta(days=LOOKBACK_DAYS)).isoformat()
    days_by_user: dict[str, set[str]] = {}
    ids = [l["user_id"] for l in links]
    for i in range(0, len(ids), 100):  # de a 100 usuarios para no armar URLs gigantes
        batch = ids[i:i + 100]
        rows = _get_all("user_colmillos_events", {
            "select": "user_id,period_key",
            "user_id": f"in.({','.join(batch)})",
            "event_type": "in.(daily_visit,streak_shield)",
            "period_key": f"gte.{since}",
        })
        for r in rows:
            days_by_user.setdefault(r["user_id"], set()).add(r["period_key"])
    if mirar:
        permisos = [dio_permiso(l["user_id"]) for l in links]
        toca = sum(1 for l in links if reminder_for(days_by_user.get(l["user_id"], set()), today))
        log.info(f"solo mirar: {len(links)} con telegram, {permisos.count(True)} con permiso, {permisos.count(False)} sin permiso, "
                 f"{permisos.count(None)} sin poder comprobarlo; a esta hora les tocaria a {toca}")
        return 1 if None in permisos else 0
    sent = sin_permiso = sin_saber = 0
    for l in links:
        msg = reminder_for(days_by_user.get(l["user_id"], set()), today)
        if not msg:
            continue
        permiso = dio_permiso(l["user_id"])
        if permiso is None:
            sin_saber += 1
        elif not permiso:
            sin_permiso += 1
        elif _send(l["chat_id"], msg + APAGAR):
            sent += 1
    log.info(f"{len(links)} con telegram, {sent} recordatorio(s) de racha enviado(s), {sin_permiso} sin permiso, "
             f"{sin_saber} sin poder comprobarlo")
    return 1 if sin_saber and not sent else 0  # 1 = que se vuelva a intentar (nadie recibio nada todavia)


if __name__ == "__main__":
    sys.exit(main("--mirar" in sys.argv))
