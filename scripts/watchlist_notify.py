"""
Mi Lista + Notificaciones: despues de que un robot (update_exchange_delistings.py o
update_new_listings.py) sube sus filas de esta corrida a Supabase, esta funcion revisa si
alguna coincide con lo que algun usuario tiene marcado en su "Mi Lista" (tabla
user_watchlist) y, si es asi, crea una fila en user_notifications para que la vea en el
apartado de Notificaciones del sitio.

"Mi Lista" vive DENTRO de cada radar en el frontend (Deslistados / Nuevos Listados), no en
un solo lugar compartido - cada fila de user_watchlist tiene su propia columna "radar"
('delistings' | 'new_listings'), asi que un symbol+exchange que el usuario sigue desde
Deslistados NO dispara una notificacion de Nuevos Listados ni viceversa, aunque sea la misma
moneda. Por eso el match de mas abajo exige ademas que w['radar'] == radar.

Corre con la SERVICE ROLE KEY (la misma que ya usan los robots para subir filas) porque
necesita leer la lista de TODOS los usuarios, algo que un usuario normal no puede hacer por
RLS - por diseno, el usuario solo puede leer/crear SU PROPIA fila de user_watchlist desde el
navegador, nunca la de los demas.

No debe tumbar nunca la corrida del robot que lo llama: cualquier falla aca (tabla no
existe todavia, Supabase caido, etc.) se registra como warning y se sigue de largo - las
filas del radar ya se subieron antes de llamar a esto, eso es lo que de verdad importa.
"""

from __future__ import annotations

import logging
import time
from datetime import datetime, timedelta, timezone

import requests

from telegram_notify import send_telegram_message

log = logging.getLogger("watchlist_notify")

WATCHLIST_TABLE = "user_watchlist"
NOTIFICATIONS_TABLE = "user_notifications"
TELEGRAM_LINKS_TABLE = "user_telegram_links"
DIAS_SIN_FECHA = 30  # un retiro guardado sin fecha se considera vigente este tiempo
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]

# mismos nombres que DELIST_EXCHANGES/NEWLIST_EX_BY_ID en index.html (watchlistExchangeLabel) -
# para que el mensaje de Telegram diga "Bitget"/"BingX" y no el id crudo en minuscula
EXCHANGE_LABELS = {
    "bitunix": "Bitunix", "bingx": "BingX", "okx": "OKX", "bitget": "Bitget",
    "kucoin": "KuCoin", "bybit": "Bybit", "binance": "Binance", "gate": "Gate",
    "mexc": "MEXC", "kraken": "Kraken", "lbank": "LBank", "pionex": "Pionex",
    "coinw": "CoinW", "weex": "Weex", "blofin": "Blofin",
}


def _exchange_label(exchange: str) -> str:
    return EXCHANGE_LABELS.get(exchange, exchange.capitalize())


def _lee(url: str, headers: dict, params: dict) -> list[dict]:
    """Todas las filas: la base entrega de a 1000 y lo que pase de ahi se quedaria sin aviso."""
    filas: list[dict] = []
    while True:
        r = requests.get(url, params={**params, "limit": 1000, "offset": len(filas)}, headers=headers, timeout=20)
        r.raise_for_status()
        lote = r.json()
        filas += lote
        if len(lote) < 1000:
            return filas


def _fecha(v) -> datetime | None:
    return datetime.fromisoformat(v.replace("Z", "+00:00")) if isinstance(v, str) else v


def _de_fila(row) -> dict:
    return {"exchange": row.exchange, "pair_base": row.pair_base, "title": row.title, "source_url": row.source_url,
            "delist_at": getattr(row, "delist_at", None),
            "otra_fecha": getattr(row, "listed_at", None) or getattr(row, "announced_at", None)}


def _retiros_por_venir(supabase_url: str, headers: dict, ahora: datetime) -> list[dict]:
    """Lo YA guardado que todavia no pasa. Asi el aviso no depende de que el exchange se haya dejado leer en esta
    corrida, ni de cuando empezo alguien a seguir la moneda (Kraken solo entrega cada comunicado una vez)."""
    hace = (ahora - timedelta(days=DIAS_SIN_FECHA)).strftime("%Y-%m-%dT%H:%M:%SZ")
    filas = _lee(f"{supabase_url}/rest/v1/exchange_delistings", headers, {
        "select": "exchange,pair_base,title,source_url,delist_at,announced_at", "order": "source_url,symbol",
        "or": f"(delist_at.gte.{ahora.strftime('%Y-%m-%dT%H:%M:%SZ')},and(delist_at.is.null,created_at.gte.{hace}))",
    })
    return [{**f, "delist_at": _fecha(f["delist_at"]), "otra_fecha": _fecha(f["announced_at"])} for f in filas]


def avisos_que_faltan(radar: str, watchlist: list[dict], eventos: list[dict], ya: list[dict]) -> list[dict]:
    """Un aviso por persona, comunicado Y MONEDA. La tabla solo admite uno por persona y direccion: por eso la moneda va
    pegada a la direccion ("...#CAT"; el enlace abre igual). Antes, quien seguia dos monedas del mismo comunicado solo
    se enteraba de una (24-dic-2026)."""
    dados = {(a["user_id"], a["source_url"].removesuffix("#" + a["symbol"].upper()), a["symbol"].upper()) for a in ya}
    por_moneda: dict[str, list[dict]] = {}
    for w in watchlist:
        por_moneda.setdefault((w.get("symbol") or "").upper(), []).append(w)
    faltan = []
    for e in eventos:
        base = (e["pair_base"] or "").upper()
        for w in por_moneda.get(base, []):
            clave = (w["user_id"], e["source_url"], base)
            if w.get("exchange") not in ("any", e["exchange"]) or clave in dados:
                continue
            dados.add(clave)
            cuando = e["delist_at"] or e["otra_fecha"]
            faltan.append({
                "user_id": w["user_id"], "radar": radar, "exchange": e["exchange"], "symbol": base, "title": e["title"],
                "source_url": f"{e['source_url']}#{base}", "event_at": cuando.isoformat() if cuando else None,
            })
    return faltan


def texto_del_aviso(n: dict, delist_at: datetime | None, ahora: datetime) -> str:
    ex_label, fecha = _exchange_label(n["exchange"]), ""
    if n["radar"] == "delistings":
        kind_label = "🔴 Deslistado"
        verbo = "fue" if delist_at and delist_at < ahora else "será"
        sentence = f"{n['symbol']}, que tenías en seguimiento, {verbo} deslistado de {ex_label}."
        if delist_at:
            hora = delist_at.strftime(", %H:%M (UTC)") if (delist_at.hour, delist_at.minute) != (0, 0) else ""
            fecha = f"Fecha: {delist_at.day} de {MESES[delist_at.month - 1]} de {delist_at.year}{hora}\n"
    else:
        kind_label = "🟢 Nuevo listado"
        sentence = f"{n['symbol']}, que tenías en seguimiento, fue listada en {ex_label}."
    return (
        f"{kind_label}\n\n"
        f"Moneda: {n['symbol']}\n"
        f"Exchange: {ex_label}\n{fecha}\n"
        f"{sentence}\n\n"
        f"Puedes ver la noticia publicada por el intercambio en el siguiente link:\n{n['source_url'].removesuffix('#' + n['symbol'])}"
    )


def notify_watchlist_matches(
    supabase_url: str, supabase_key: str, radar: str, rows: list, telegram_bot_token: str = "",
) -> int:
    """rows: lista de Row (de delistings.common o newlistings.common - ambas tienen
    exchange/symbol/pair_base/source_url/title, y una de delist_at/listed_at/announced_at).
    En Deslistados se suma lo ya guardado que esta por venir (_retiros_por_venir).
    Devuelve cuantas notificaciones nuevas se crearon (0 si no hubo match o algo fallo)."""
    supabase_url = supabase_url.rstrip("/")
    ahora = datetime.now(timezone.utc)
    headers = {
        "apikey": supabase_key,
        "Authorization": f"Bearer {supabase_key}",
        "Content-Type": "application/json",
    }

    try:
        watchlist = _lee(f"{supabase_url}/rest/v1/{WATCHLIST_TABLE}", headers,
                         {"select": "user_id,symbol,exchange,radar", "radar": f"eq.{radar}", "order": "id"})
        if not watchlist:
            return 0
        eventos = [_de_fila(r) for r in rows]
        if radar == "delistings":
            eventos += _retiros_por_venir(supabase_url, headers, ahora)
        # si esto no se puede leer no se avisa a ciegas (se repetirian mensajes): se intenta en la proxima corrida
        ya = _lee(f"{supabase_url}/rest/v1/{NOTIFICATIONS_TABLE}", headers,
                  {"select": "user_id,source_url,symbol", "radar": f"eq.{radar}", "order": "id"})
    except requests.RequestException as e:
        log.warning(f"fallo leyendo Mi Lista o lo ya avisado: {e}")
        return 0

    payload = avisos_que_faltan(radar, watchlist, eventos, ya)
    if not payload:
        log.info(f"[watchlist] 0 notificacion(es) nueva(s): todo lo que siguen ya estaba avisado ({radar})")
        return 0

    try:
        resp = requests.post(
            f"{supabase_url}/rest/v1/{NOTIFICATIONS_TABLE}?on_conflict=user_id,source_url",
            json=payload,
            # return=representation con resolution=ignore-duplicates devuelve SOLO las filas que de verdad se
            # insertaron: si dos corridas coinciden, el mensaje de Telegram sale una sola vez
            headers={**headers, "Prefer": "resolution=ignore-duplicates,return=representation"},
            timeout=30,
        )
        if resp.status_code >= 300:
            log.warning(f"no se pudo escribir {NOTIFICATIONS_TABLE} ({resp.status_code}): {resp.text[:300]}")
            return 0
        inserted = resp.json()
    except requests.RequestException as e:
        log.warning(f"fallo escribiendo {NOTIFICATIONS_TABLE}: {e}")
        return 0

    log.info(f"[watchlist] {len(inserted)} notificacion(es) nueva(s) de {len(payload)} candidata(s) ({radar})")

    if inserted and telegram_bot_token:
        fechas = {(e["source_url"], (e["pair_base"] or "").upper()): e["delist_at"] for e in reversed(eventos) if e["delist_at"]}
        _send_telegram_for_new_matches(supabase_url, supabase_key, telegram_bot_token, inserted, fechas, ahora)

    return len(inserted)


def _send_telegram_for_new_matches(supabase_url: str, supabase_key: str, bot_token: str, notifications: list[dict], fechas: dict, ahora: datetime) -> None:
    headers = {
        "apikey": supabase_key,
        "Authorization": f"Bearer {supabase_key}",
        "Content-Type": "application/json",
    }
    user_ids = sorted({n["user_id"] for n in notifications})
    try:
        resp = requests.get(
            f"{supabase_url}/rest/v1/{TELEGRAM_LINKS_TABLE}",
            params={"select": "user_id,chat_id", "chat_id": "not.is.null", "user_id": f"in.({','.join(user_ids)})"},
            headers=headers, timeout=20,
        )
        if resp.status_code != 200:
            log.warning(f"no se pudo leer {TELEGRAM_LINKS_TABLE} ({resp.status_code}): {resp.text[:300]}")
            return
        chat_by_user = {link["user_id"]: link["chat_id"] for link in resp.json()}
    except requests.RequestException as e:
        log.warning(f"fallo leyendo {TELEGRAM_LINKS_TABLE}: {e}")
        return

    if not chat_by_user:
        return

    sent = 0
    for n in notifications:
        chat_id = chat_by_user.get(n["user_id"])
        if not chat_id:
            continue
        texto = texto_del_aviso(n, fechas.get((n["source_url"].removesuffix("#" + n["symbol"]), n["symbol"])), ahora)
        # segundo intento: el aviso ya quedo guardado, asi que en la proxima corrida no se volveria a mandar
        if send_telegram_message(bot_token, chat_id, texto) or (time.sleep(3) or send_telegram_message(bot_token, chat_id, texto)):
            sent += 1
    if sent:
        log.info(f"[watchlist] {sent} mensaje(s) de Telegram enviado(s)")
