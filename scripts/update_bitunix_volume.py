"""
Calcula el volumen de trading real (en USD) del MES EN CURSO de cada usuario ya conectado a
Bitunix (user_exchange_connections, status='connected'), y con eso su rango dentro de la
cajita "Rango de Manada" (ver skillcash-privado/docs/roadmap-plataforma-afiliados-tiers.md (repo privado) para los montos).

El volumen NUNCA se acumula (decision de Juan: si no, con el tiempo todo el mundo termina en
Megalodon sin seguir operando): cada corrida vuelve a sumar desde el dia 1 del mes en curso (UTC)
hasta ahora y pisa la fila completa con el total fresco.

MES VENCIDO (Juan, dic-2026; ver docs/rangos-tiburones-cicatrices.md):
  - current_rank = el tiburon que la persona TIENE este mes (el que desbloquea cosas): el que le
    dio el volumen del MES ANTERIOR completo. Asi nadie pierde nada el dia 1 y para mantenerlo
    hay que volver a operar cada mes (un mes de volumen = un mes de tiburon, sin regalos).
  - live_rank = el tiburon que le da lo que lleva operado ESTE mes = el que tendra el mes que viene.
  - Mes de BIENVENIDA (rank_source='bienvenida'): el primer mes que el robot ve a alguien no tiene
    mes anterior, asi que ese mes su tiburon sube EN VIVO: current_rank = el mejor entre live_rank
    y lo del mes anterior. Desde el mes siguiente rank_source='mes_anterior' para siempre.
Un mes nunca pasa de 31 dias, asi que siempre cabe en el limite de 180 dias por llamada que
tiene la API de Bitunix.

Usa un solo llamado a queryPnlAndTradeCnt (ver scripts/bitunix_api.py) que trae el volumen y
numero de operaciones de TODOS los referidos directos de Juan de una vez, en vez de un llamado
por usuario conectado - mucho mas eficiente y dentro del limite de 30 llamadas/10s de Bitunix
aunque haya muchos usuarios conectados.

Aviso por Telegram de subida de rango: se compara el current_rank que ya estaba guardado (de
ANTES de esta corrida) contra el recien calculado - si subio de verdad (y es el mismo mes, para
no confundir el reinicio mensual con una "bajada" de rango) se le manda un mensaje al chat_id
vinculado (user_telegram_links), SOLO si dijo que si a ese aviso en la pagina (user_metadata.aviso_tiburon,
Juan 22-dic-2026; igual para el aviso de bajada). Si no, simplemente no se le avisa por
ahi (sigue viendo el rango nuevo en la cajita del sitio igual). Un fallo mandando los avisos
nunca debe tumbar la corrida - el volumen/rango ya quedo guardado en Supabase antes de llegar
a esa parte.

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
    BITUNIX_API_KEY
    BITUNIX_API_SECRET
    TELEGRAM_BOT_TOKEN   (opcional - sin esto simplemente no se mandan los avisos de subida)
"""

from __future__ import annotations

import logging
import os
import sys
from datetime import datetime, timedelta, timezone

import requests

import bitunix_api
from telegram_notify import permiso_de_aviso

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("update_bitunix_volume")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
BITUNIX_API_KEY = os.environ.get("BITUNIX_API_KEY", "")
BITUNIX_API_SECRET = os.environ.get("BITUNIX_API_SECRET", "")
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")

CONNECTIONS_TABLE = "user_exchange_connections"
VOLUME_TABLE = "user_exchange_volume"
VOLUME_HISTORY_TABLE = "user_exchange_volume_history"
TELEGRAM_LINKS_TABLE = "user_telegram_links"

# limites del mes en curso (decidido con Juan: el rango se reinicia cada mes)
RANK_THRESHOLDS_USD = [
    ("alfa", 500_000),
    ("ballena", 400_000),  # 7o nivel agregado en dic-2026
    ("gran_blanco", 300_000),  # 6o nivel agregado en dic-2026
    ("depredador", 150_000),
    ("cazador", 50_000),
    ("explorador", 10_000),
]

# de menor a mayor - el indice en esta lista es lo que se compara para saber si de verdad
# "subio" de rango
RANK_ORDER = ["sin_rango", "cria", "explorador", "cazador", "depredador", "gran_blanco", "ballena", "alfa"]

# nombres visibles (dic-2026): el tiburon crece de rango en rango - los IDs de la izquierda NO
# cambian (los usa la tabla y la pagina), solo el texto que ve la persona
RANK_PROMO_TEXT = {
    "cria": ("🦈", "Tiburón Tigre"),
    "explorador": ("🦈", "Tiburón Martillo"),
    "cazador": ("🦈", "Tiburón Mako"),
    "depredador": ("🦈", "Tiburón Toro"),
    "gran_blanco": ("🦈", "Gran Tiburón Blanco"),
    "ballena": ("🦈", "Tiburón Ballena"),
    "alfa": ("👑", "Megalodón"),
}


def _sb_headers() -> dict:
    return {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
    }


def _fetch_connected() -> list[dict]:
    resp = requests.get(
        f"{SUPABASE_URL}/rest/v1/{CONNECTIONS_TABLE}",
        params={"select": "user_id,uid", "exchange": "eq.bitunix", "status": "eq.connected"},
        headers=_sb_headers(), timeout=20,
    )
    if resp.status_code != 200:
        log.warning(f"no se pudo leer conexiones conectadas ({resp.status_code}): {resp.text[:300]}")
        return []
    return resp.json()


def _rank_for_volume(trade_count: int, volume_usd: float) -> str:
    if trade_count < 1:
        return "sin_rango"
    for rank, threshold in RANK_THRESHOLDS_USD:
        if volume_usd >= threshold:
            return rank
    return "cria"


NEW_COLUMNS = ("live_rank", "rank_source")


def _upsert_volume_rows(rows: list[dict]) -> bool:
    if not rows:
        return True
    resp = _post_volume(rows)
    if resp.status_code >= 300 and any(c in resp.text for c in NEW_COLUMNS):
        # todavia no se corrio scripts/sql/rank_mes_vencido.sql: se guarda sin las columnas nuevas
        log.warning("faltan las columnas live_rank/rank_source (correr scripts/sql/rank_mes_vencido.sql)")
        resp = _post_volume([{k: v for k, v in r.items() if k not in NEW_COLUMNS} for r in rows])
    if resp.status_code >= 300:
        log.warning(f"no se pudo guardar el volumen ({resp.status_code}): {resp.text[:300]}")
        return False
    return True


def _post_volume(rows: list[dict]) -> requests.Response:
    return requests.post(
        f"{SUPABASE_URL}/rest/v1/{VOLUME_TABLE}?on_conflict=user_id",
        json=rows,
        headers={**_sb_headers(), "Prefer": "resolution=merge-duplicates,return=minimal"},
        timeout=30,
    )


def _upsert_history_rows(rows: list[dict]) -> None:
    """Copia month/trade_count/month_volume_usd/current_rank en user_exchange_volume_history
    (ver scripts/sql/create_admin_dashboard.sql) para que el panel de admin pueda filtrar por
    mes - a diferencia de VOLUME_TABLE, esta tabla nunca se pisa entre meses distintos, solo
    se refresca la fila del mes en curso hasta que termina. Un fallo aca nunca debe tumbar la
    corrida: el volumen real ya quedo guardado en VOLUME_TABLE antes de llegar a esto."""
    if not rows:
        return
    history_rows = [{
        "user_id": r["user_id"],
        "month": r["month"],
        "trade_count": r["trade_count"],
        "month_volume_usd": r["month_volume_usd"],
        "current_rank": r["current_rank"],
        "updated_at": r["updated_at"],
    } for r in rows]
    resp = requests.post(
        f"{SUPABASE_URL}/rest/v1/{VOLUME_HISTORY_TABLE}?on_conflict=user_id,month",
        json=history_rows,
        headers={**_sb_headers(), "Prefer": "resolution=merge-duplicates,return=minimal"},
        timeout=30,
    )
    if resp.status_code >= 300:
        log.warning(f"no se pudo guardar el historial de volumen ({resp.status_code}): {resp.text[:300]}")


def _fetch_previous_ranks(user_ids: list[str]) -> dict[str, dict]:
    """Trae el month/current_rank que YA estaba guardado antes de esta corrida, para poder
    comparar despues contra el recien calculado y detectar una subida de rango real."""
    if not user_ids:
        return {}
    def get(select: str) -> requests.Response:
        return requests.get(
            f"{SUPABASE_URL}/rest/v1/{VOLUME_TABLE}",
            params={"select": select, "user_id": f"in.({','.join(user_ids)})"},
            headers=_sb_headers(), timeout=20,
        )
    resp = get("user_id,month,current_rank,rank_source")
    if resp.status_code == 400:  # columna rank_source todavia no creada
        resp = get("user_id,month,current_rank")
    if resp.status_code != 200:
        log.warning(f"no se pudo leer el rango anterior ({resp.status_code}): {resp.text[:300]}")
        return {}
    return {row["user_id"]: row for row in resp.json()}


def _fetch_chat_ids(user_ids: list[str]) -> dict[str, int]:
    """chat_id de quienes tienen Telegram vinculado Y autorizaron el aviso de su tiburon."""
    if not user_ids:
        return {}
    resp = requests.get(
        f"{SUPABASE_URL}/rest/v1/{TELEGRAM_LINKS_TABLE}",
        params={"select": "user_id,chat_id", "user_id": f"in.({','.join(user_ids)})", "chat_id": "not.is.null"},
        headers=_sb_headers(), timeout=20,
    )
    if resp.status_code != 200:
        log.warning(f"no se pudo leer los chat_id de telegram ({resp.status_code}): {resp.text[:300]}")
        return {}
    return {row["user_id"]: row["chat_id"] for row in resp.json()
            if permiso_de_aviso(SUPABASE_URL, SUPABASE_KEY, row["user_id"], "aviso_tiburon") is True}


APAGAR = "\n\n🔕 Para apagar este aviso: juanskillcash.com → Tu Rango → Mi tiburón."


def _send_telegram(chat_id: int, text: str) -> None:
    try:
        resp = requests.post(
            f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage",
            json={"chat_id": chat_id, "text": text},
            timeout=15,
        )
        if resp.status_code >= 300:
            log.warning(f"telegram respondio {resp.status_code} mandando aviso de rango a {chat_id}: {resp.text[:200]}")
    except requests.RequestException as e:
        log.warning(f"fallo mandando aviso de rango por telegram a {chat_id}: {e}")


def _notify_promotions(promotions: list[dict]) -> None:
    """promotions: [{user_id, new_rank, volume_usd, new_month}] - solo subidas reales del
    tiburon que la persona TIENE (current_rank), ver main(). new_month=True: subio porque
    empezo un mes nuevo (le llego el tiburon que se gano el mes anterior)."""
    if not promotions:
        return
    if not TELEGRAM_BOT_TOKEN:
        log.info(f"{len(promotions)} subida(s) de rango detectada(s), pero falta TELEGRAM_BOT_TOKEN - no se avisa por ahi")
        return

    chat_ids = _fetch_chat_ids([p["user_id"] for p in promotions])
    sent = 0
    for p in promotions:
        chat_id = chat_ids.get(p["user_id"])
        if not chat_id:
            continue
        emoji, label = RANK_PROMO_TEXT.get(p["new_rank"], ("🦈", p["new_rank"]))
        if p.get("new_month"):
            text = (
                f"{emoji} ¡Tu tiburón creció! Por lo que operaste el mes pasado, este mes eres {label} "
                "en la Manada.\n\nTe dura todo el mes. Para mantenerlo el mes que viene, vuelve a operar: "
                "el volumen empieza en cero cada mes. Mira cómo vas en juanskillcash.com → menú → Tu Rango."
            )
        else:
            text = (
                f"{emoji} ¡Tu tiburón creció! Ahora eres {label} en la Manada.\n\n"
                f"Volumen de este mes: ${p['volume_usd']:,.0f} USD.\n\n".replace(',', '.') +
                "Es tu mes de bienvenida: tu tiburón sube en vivo. Mira cómo vas en "
                "juanskillcash.com → menú → Tu Rango."
            )
        _send_telegram(chat_id, text + APAGAR)
        sent += 1
    log.info(f"{len(promotions)} subida(s) de rango detectada(s), {sent} aviso(s) de telegram mandado(s)")


MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
             "septiembre", "octubre", "noviembre", "diciembre"]


def _next_month_name(now: datetime) -> str:
    return MONTHS_ES[now.month % 12]


def demotion_text(new_rank: str, old_rank: str, next_month: str) -> str:
    """Mensaje del dia 1 cuando el tiburon bajo (funcion pura, testeable)."""
    old_label = RANK_PROMO_TEXT.get(old_rank, ("", old_rank))[1]
    now_txt = (f"este mes eres {RANK_PROMO_TEXT[new_rank][1]}" if new_rank in RANK_PROMO_TEXT
               else "este mes no tienes tiburón")
    need = dict(RANK_THRESHOLDS_USD).get(old_rank)
    goal = f"opera ${need:,.0f} USD este mes".replace(",", ".") if need else "haz al menos 1 operación este mes"
    return (f"🦈 El mes pasado operaste menos y {now_txt}.\n\n"
            f"Para volver a ser {old_label} en {next_month}, {goal}. "
            "Mira cómo vas en juanskillcash.com → menú → Tu Rango.")


def _notify_demotions(demotions: list[dict]) -> None:
    if not demotions or not TELEGRAM_BOT_TOKEN:
        return
    chat_ids = _fetch_chat_ids([d["user_id"] for d in demotions])
    sent = 0
    for d in demotions:
        chat_id = chat_ids.get(d["user_id"])
        if chat_id:
            _send_telegram(chat_id, demotion_text(d["new_rank"], d["old_rank"], d["next_month"]) + APAGAR)
            sent += 1
    log.info(f"{len(demotions)} bajada(s) de rango, {sent} aviso(s) de telegram mandado(s)")


def rank_source_for(prev: dict | None, month_label: str) -> str:
    """'bienvenida' solo durante el PRIMER mes en que el robot ve a la persona; si no, 'mes_anterior'.
    Fila de este mismo mes sin rank_source (guardada antes de que existiera la columna) = se le
    respeta como bienvenida ese mes: era la regla vieja "en vivo", nadie pierde nada al cambiar."""
    if not prev:
        return "bienvenida"
    if prev.get("month") == month_label:
        return prev.get("rank_source") or "bienvenida"
    return "mes_anterior"


def active_rank(source: str, live_rank: str, last_month_rank: str) -> str:
    """El tiburon que se TIENE este mes. Funcion pura (testeable)."""
    if source == "bienvenida":
        return max(live_rank, last_month_rank, key=RANK_ORDER.index)
    return last_month_rank


def main() -> None:
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)
    if not BITUNIX_API_KEY or not BITUNIX_API_SECRET:
        log.error("Faltan BITUNIX_API_KEY o BITUNIX_API_SECRET en el entorno.")
        sys.exit(1)

    connected = _fetch_connected()
    if not connected:
        log.info("sin usuarios conectados a Bitunix todavia")
        return

    now = datetime.now(timezone.utc)
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    month_label = now.strftime("%Y-%m")
    start_str = month_start.strftime("%Y-%m-%dT%H:%M:%SZ")
    end_str = now.strftime("%Y-%m-%dT%H:%M:%SZ")

    by_uid = bitunix_api.query_pnl_and_trade_cnt_all(start_str, end_str, BITUNIX_API_KEY, BITUNIX_API_SECRET)
    if by_uid is None:
        log.error("no se pudo leer el volumen del mes desde Bitunix - no se toca ninguna fila")
        sys.exit(1)
    # mes anterior COMPLETO (del dia 1 al dia 1): de ahi sale el tiburon que se tiene este mes
    prev_start = (month_start - timedelta(days=1)).replace(day=1)
    by_uid_prev = bitunix_api.query_pnl_and_trade_cnt_all(
        prev_start.strftime("%Y-%m-%dT%H:%M:%SZ"), start_str, BITUNIX_API_KEY, BITUNIX_API_SECRET)
    if by_uid_prev is None:
        log.error("no se pudo leer el volumen del mes anterior desde Bitunix - no se toca ninguna fila")
        sys.exit(1)

    user_ids = [c["user_id"] for c in connected if c.get("user_id")]
    previous = _fetch_previous_ranks(user_ids)

    rows = []
    promotions = []
    demotions = []
    for conn in connected:
        uid = str(conn.get("uid") or "").strip()
        user_id = conn.get("user_id")
        if not uid or not user_id:
            continue
        item = by_uid.get(uid)
        trade_count = int(item.get("tradeCnt") or 0) if item else 0
        volume_usd = float(item.get("tradeAmount") or 0) if item else 0.0
        prev_item = by_uid_prev.get(uid)
        live_rank = _rank_for_volume(trade_count, volume_usd)
        last_month_rank = _rank_for_volume(int(prev_item.get("tradeCnt") or 0) if prev_item else 0,
                                           float(prev_item.get("tradeAmount") or 0) if prev_item else 0.0)
        prev = previous.get(user_id)
        source = rank_source_for(prev, month_label)
        new_rank = active_rank(source, live_rank, last_month_rank)
        rows.append({
            "user_id": user_id,
            "exchange": "bitunix",
            "uid": uid,
            "month": month_label,
            "trade_count": trade_count,
            "month_volume_usd": volume_usd,
            "current_rank": new_rank,
            "live_rank": live_rank,
            "rank_source": source,
            "updated_at": now.isoformat(),
        })

        # subida real del tiburon que TIENE (dentro del mes de bienvenida, o el dia 1 cuando le
        # llega lo que se gano el mes anterior). La primera vez que se le calcula nunca se avisa.
        if prev:
            prev_rank = prev.get("current_rank") or "sin_rango"
            if prev_rank in RANK_ORDER and new_rank in RANK_ORDER and RANK_ORDER.index(new_rank) > RANK_ORDER.index(prev_rank):
                promotions.append({"user_id": user_id, "new_rank": new_rank, "volume_usd": volume_usd,
                                   "new_month": prev.get("month") != month_label})
            # bajada: solo puede pasar el dia 1 (mes nuevo) - se le avisa cuanto operar para volver
            elif (prev.get("month") != month_label and prev_rank in RANK_ORDER and new_rank in RANK_ORDER
                  and RANK_ORDER.index(new_rank) < RANK_ORDER.index(prev_rank)):
                demotions.append({"user_id": user_id, "new_rank": new_rank, "old_rank": prev_rank,
                                  "next_month": _next_month_name(now)})

    if _upsert_volume_rows(rows):
        log.info(f"volumen de {len(rows)} usuario(s) actualizado para {month_label}")
    else:
        sys.exit(1)

    try:
        _upsert_history_rows(rows)
    except Exception as e:
        log.warning(f"fallo guardando el historial de volumen: {e}")

    try:
        _notify_promotions(promotions)
        _notify_demotions(demotions)
    except Exception as e:
        # el volumen/rango ya quedo guardado arriba - un fallo mandando avisos nunca debe
        # hacer fallar la corrida completa
        log.warning(f"fallo procesando los avisos de subida de rango: {e}")


if __name__ == "__main__":
    main()
