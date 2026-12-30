"""Que conexiones de Bitunix valen. Lo usan los tres robots (update_bitunix_connections, update_bitunix_volume y sync_journal_partner),
para que la regla sea UNA sola:

- Un UID vale para una sola cuenta de la pagina.
- Una conexion queda COMPROBADA cuando este robot la aprobo y el de volumen ya le hizo su fila en user_exchange_volume con ese mismo UID
  (esa tabla solo la escriben los robots). Lo que diga la conexion por si sola no alcanza: si no esta comprobada, se vuelve a preguntar a Bitunix.

Los registros de Actions son publicos: aqui no se imprime ningun UID ni ningun usuario."""
from __future__ import annotations

import logging

import requests

log = logging.getLogger("conexiones_bitunix")
TABLA, TABLA_VOLUMEN = "user_exchange_connections", "user_exchange_volume"


def limpio(uid) -> str:
    """El mismo UID escrito de otra forma (espacios, ceros adelante) es el mismo UID."""
    u = str(uid or "").strip()
    return u.lstrip("0") if u.isdigit() else ""


def lee(url: str, headers: dict, **params) -> list[dict] | None:
    r = requests.get(url, params=params, headers=headers, timeout=20)
    if r.status_code != 200:
        log.warning(f"no se pudo leer {url.rsplit('/', 1)[1]} ({r.status_code})")
        return None
    return r.json()


def lee_todo(supabase_url: str, headers: dict) -> tuple[list[dict], dict[str, str]] | None:
    """(conexiones de Bitunix, {usuario: UID con el que el robot ya le calculo volumen}). None si algo no se pudo leer."""
    filas = lee(f"{supabase_url}/rest/v1/{TABLA}", headers, select="user_id,uid,status,notify_telegram,requested_at", exchange="eq.bitunix", order="requested_at.asc", limit="5000")
    vol = lee(f"{supabase_url}/rest/v1/{TABLA_VOLUMEN}", headers, select="user_id,uid", exchange="eq.bitunix", limit="5000")
    if filas is None or vol is None:
        return None
    return filas, {v["user_id"]: limpio(v.get("uid")) for v in vol}


def separa(filas: list[dict], vistos: dict[str, str]) -> dict[str, list[dict]]:
    """Funcion pura. Reparte las conexiones en:
      comprobadas: conectadas que el robot ya habia visto con ese UID (y sin otra cuenta con el mismo)
      revisar:     pendientes, y conectadas que todavia no estan comprobadas -> hay que preguntarle a Bitunix
      repetidas:   piden un UID que ya es de otra cuenta comprobada"""
    r: dict[str, list[dict]] = {"comprobadas": [], "revisar": [], "repetidas": []}
    dueno: dict[str, str] = {}
    vivas = [f for f in filas if f.get("user_id") and f.get("status") in ("connected", "pending")]
    for f in vivas:
        u = limpio(f.get("uid"))
        if f["status"] == "connected" and u and vistos.get(f["user_id"]) == u and u not in dueno:
            dueno[u] = f["user_id"]
            r["comprobadas"].append(f)
    for f in vivas:
        u = limpio(f.get("uid"))
        if u and dueno.get(u) == f["user_id"]:
            continue
        r["repetidas" if u and u in dueno else "revisar"].append(f)
    return r


def comprobadas(supabase_url: str, headers: dict) -> list[dict] | None:
    todo = lee_todo(supabase_url, headers)
    return None if todo is None else separa(*todo)["comprobadas"]
