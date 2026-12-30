"""
Valida automaticamente las conexiones de Bitunix que quedaron "pending" en
user_exchange_connections (ver scripts/sql/create_user_exchange_connections.sql) - tanto las
de "me registro de cero con el link de Juan" como las de "ya tenia cuenta, pedi traslado
manual con captura" - usando el Partner API real de Bitunix (validateUser, ver
scripts/bitunix_api.py).

Si Bitunix confirma que el UID es un referido real de Juan (result.result == True), la
conexion pasa sola a "connected" - ya no hace falta que Juan la revise a mano. Si Bitunix dice
que NO lo es (result.result == False), se deja como estaba ("pending") en vez de rechazarla de
una: quizas la persona todavia esta esperando a que soporte de Bitunix complete el traslado de
su cuenta existente, o se demoro en darle Start al registro.

Un UID vale para UNA sola cuenta (Juan, 30-dic-2026; la regla esta en conexiones_bitunix.py). Si alguien pide uno que ya
esta en otra cuenta, queda "rejected" con una nota que le dice que escriba, y a Juan le llega un aviso: es lo unico que este
robot rechaza solo. Las conexiones que aparecen "connected" sin estar comprobadas se revisan igual que una pendiente.

Cuando se promueve a "connected" se avisa de dos formas (ver scripts/sql/
bitunix_approval_notify.sql): SIEMPRE una fila en user_notifications (la campanita del sitio),
y ADEMAS por Telegram si la persona marco "avisame por Telegram" al pedir la conexion Y ya
tiene su Telegram vinculado (user_telegram_links.chat_id) - igual que
scripts/watchlist_notify.py. Ninguno de los dos avisos puede tumbar la corrida: si fallan, se
deja un warning y se sigue (la conexion ya quedo "connected" de todas formas, eso es lo que
importa).

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
    BITUNIX_API_KEY
    BITUNIX_API_SECRET
Opcional:
    TELEGRAM_BOT_TOKEN (si falta, simplemente no se manda el aviso de Telegram)
"""

from __future__ import annotations

import logging
import os
import sys
from datetime import datetime, timezone

import requests

import bitunix_api
from conexiones_bitunix import lee_todo, limpio, separa
from telegram_notify import send_telegram_message

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("update_bitunix_connections")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
BITUNIX_API_KEY = os.environ.get("BITUNIX_API_KEY", "")
BITUNIX_API_SECRET = os.environ.get("BITUNIX_API_SECRET", "")
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")

CONNECTIONS_TABLE = "user_exchange_connections"
NOTIFICATIONS_TABLE = "user_notifications"
TELEGRAM_LINKS_TABLE = "user_telegram_links"

APPROVAL_TITLE = "Tu cuenta de Bitunix ya quedó verificada — ya puedes usar las herramientas de Rango de Manada."
APPROVAL_TELEGRAM_TEXT = (
    "🎉 ¡Felicidades!\n\n"
    "Tu cuenta de Bitunix ya quedó verificada — ya puedes usar las herramientas de Rango de Manada "
    "en juanskillcash.com."
)


def _sb_headers() -> dict:
    return {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
    }


NOTA_REPETIDO = "ese UID ya está conectado en otra cuenta de la página. Si es tuyo, escríbeme por Telegram y lo revisamos."


def _cambia(user_id: str, campos: dict) -> int:
    resp = requests.patch(
        f"{SUPABASE_URL}/rest/v1/{CONNECTIONS_TABLE}",
        params={"user_id": f"eq.{user_id}", "exchange": "eq.bitunix"},
        json=campos, headers={**_sb_headers(), "Prefer": "return=minimal"}, timeout=20,
    )
    return resp.status_code


def _rechaza_repetida(user_id: str) -> None:
    _cambia(user_id, {"status": "rejected", "review_note": NOTA_REPETIDO, "reviewed_at": datetime.now(timezone.utc).isoformat()})


def _avisa_juan(cuantas: int) -> None:
    """Sin datos de nadie: solo que hay algo por mirar."""
    try:
        from vigila_robots import manda
        manda(f"🔗 {'Una persona quiso' if cuantas == 1 else f'{cuantas} personas quisieron'} conectar un UID de Bitunix que ya está en otra cuenta de la página. "
              "No se conectó y le salió que te escriba. Si alguien te escribe por eso, pídele una captura de su panel de Bitunix con el UID.")
    except Exception as e:  # el aviso nunca tumba la corrida
        log.warning(f"no se pudo avisar: {type(e).__name__}")


def _mark_connected(user_id: str) -> int:
    """El codigo de la base: 409 = otra cuenta ya tiene ese UID (lo impide la base misma)."""
    return _cambia(user_id, {"status": "connected", "review_note": None, "reviewed_at": datetime.now(timezone.utc).isoformat()})


def _notify_in_app(user_id: str) -> None:
    resp = requests.post(
        f"{SUPABASE_URL}/rest/v1/{NOTIFICATIONS_TABLE}?on_conflict=user_id,source_url",
        json={
            "user_id": user_id, "kind": "bitunix_approved", "radar": "bitunix",
            "exchange": "bitunix", "title": APPROVAL_TITLE, "source_url": "bitunix-approval",
        },
        # ignore-duplicates: si este robot vuelve a correr sobre el mismo usuario (no deberia,
        # ya quedo "connected", pero por si acaso) no duplica el aviso
        headers={**_sb_headers(), "Prefer": "resolution=ignore-duplicates,return=minimal"},
        timeout=20,
    )
    if resp.status_code >= 300:
        log.warning(f"no se pudo crear la notificacion en el sitio ({resp.status_code}): {resp.text[:300]}")


def _notify_telegram_if_opted_in(user_id: str) -> None:
    if not TELEGRAM_BOT_TOKEN:
        return
    resp = requests.get(
        f"{SUPABASE_URL}/rest/v1/{TELEGRAM_LINKS_TABLE}",
        params={"select": "chat_id", "user_id": f"eq.{user_id}", "chat_id": "not.is.null"},
        headers=_sb_headers(), timeout=20,
    )
    if resp.status_code != 200 or not resp.json():
        return
    chat_id = resp.json()[0].get("chat_id")
    send_telegram_message(TELEGRAM_BOT_TOKEN, chat_id, APPROVAL_TELEGRAM_TEXT)


def main() -> None:
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)
    if not BITUNIX_API_KEY or not BITUNIX_API_SECRET:
        log.error("Faltan BITUNIX_API_KEY o BITUNIX_API_SECRET en el entorno.")
        sys.exit(1)

    todo = lee_todo(SUPABASE_URL, _sb_headers())
    if todo is None:
        sys.exit(1)
    grupos = separa(*todo)
    repetidas = list(grupos["repetidas"])
    if not grupos["revisar"] and not repetidas:
        log.info("sin conexiones pendientes de Bitunix")
        return

    promoted = still_pending = failed = 0
    tomados = {limpio(f["uid"]) for f in grupos["comprobadas"]}
    for row in grupos["revisar"]:
        uid, user_id, estaba = limpio(row.get("uid")), row["user_id"], row["status"]
        if uid and uid in tomados:
            repetidas.append(row)
            continue
        result = bitunix_api.validate_user(uid, BITUNIX_API_KEY, BITUNIX_API_SECRET) if uid else {"result": False}
        if result is not None and result.get("result") is True:
            codigo = _mark_connected(user_id)
            if codigo == 409:
                repetidas.append(row)
            elif codigo >= 300:
                failed += 1
            else:
                tomados.add(uid)
                if estaba == "pending":
                    promoted += 1
                    _notify_in_app(user_id)
                    if row.get("notify_telegram"):
                        _notify_telegram_if_opted_in(user_id)
            continue
        # Bitunix dijo que no (o no contesto): se queda, o vuelve a quedar, en revision
        if estaba == "connected":
            _cambia(user_id, {"status": "pending", "reviewed_at": None})
        if result is None:
            failed += 1
        else:
            still_pending += 1

    for row in repetidas:
        _rechaza_repetida(row["user_id"])
    if repetidas:
        _avisa_juan(len(repetidas))

    log.info(f"{len(grupos['revisar'])} revisada(s): {promoted} conectada(s), {still_pending} siguen pendientes, {len(repetidas)} con un UID repetido, {failed} fallo(s)")


if __name__ == "__main__":
    main()
