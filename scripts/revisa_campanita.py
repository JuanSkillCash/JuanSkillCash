"""Revisa que la campanita (Mi Lista) haya avisado de cada retiro que le toca a alguien. SOLO lee: no avisa ni cambia nada.
Los registros de GitHub son publicos: imprime cantidades y monedas, nunca de quien son.
    python3 scripts/revisa_campanita.py"""

import collections
import os
import re
from datetime import datetime, timedelta, timezone

import requests

REST = f"{os.environ.get('SUPABASE_URL', '').rstrip('/')}/rest/v1"
K = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")


def lee(tabla: str, **params) -> list[dict]:
    filas = []
    while True:  # la base entrega de a 1000
        r = requests.get(f"{REST}/{tabla}", headers={"apikey": K, "Authorization": f"Bearer {K}"}, timeout=30, params={"order": "id", **params, "limit": 1000, "offset": len(filas)})
        r.raise_for_status()
        filas += r.json()
        if len(r.json()) < 1000:
            return filas


def main():
    ahora = datetime.now(timezone.utc)
    lista = lee("user_watchlist", select="user_id,symbol,exchange,created_at", radar="eq.delistings")
    avisos = lee("user_notifications", select="user_id,symbol,exchange,source_url,created_at,title", radar="eq.delistings")
    telegram = {x["user_id"] for x in lee("user_telegram_links", select="user_id", chat_id="not.is.null", order="user_id")}
    gente = {w["user_id"] for w in lista}
    print(f"{len(gente)} personas siguen {len(lista)} monedas en Deslistados; {len(gente & telegram)} con Telegram. {len(avisos)} avisos guardados")

    por_moneda = collections.defaultdict(list)
    simbolos = sorted({w["symbol"].upper() for w in lista})
    for s in simbolos:
        por_moneda[s] = lee("exchange_delistings", select="exchange,symbol,pair_base,delist_at,announced_at,title,source_url,created_at", pair_base=f"eq.{s}")
    for a in avisos:
        a["source_url"] = a["source_url"].removesuffix("#" + a["symbol"])
    dados = {(a["user_id"], a["source_url"], a["symbol"].upper()) for a in avisos}

    cuenta, faltan = collections.Counter(), collections.defaultdict(set)
    for w in lista:
        for f in por_moneda[w["symbol"].upper()]:
            if w["exchange"] not in ("any", f["exchange"]):
                continue
            cuando = "por venir" if f["delist_at"] and datetime.fromisoformat(f["delist_at"]) >= ahora else \
                "ultimos 30 dias" if (f["delist_at"] or f["announced_at"] or "") >= (ahora - timedelta(days=30)).isoformat() else "viejo"
            sym = w["symbol"].upper()
            estado = "avisado" if (w["user_id"], f["source_url"], sym) in dados else "SIN AVISO"
            cuenta[(cuando, estado)] += 1
            if estado != "avisado":
                faltan[(cuando, estado, f["exchange"], sym, str(f["delist_at"])[:10], str(f["announced_at"])[:10])].add(w["user_id"])
    for k, n in sorted(cuenta.items()):
        print(f"  {k[0]}: {k[1]} = {n}")
    for k, g in sorted(faltan.items()):
        print("  -", *k, f"({len(g)} persona(s), {len(g & telegram)} con Telegram)")

    # detalle de lo reciente: cuando se anuncio, cuando era el retiro, desde cuando se sigue y a que hora salio el aviso
    desde = (ahora - timedelta(days=30)).isoformat()
    print("retiros de los ultimos 30 dias (o por venir) de monedas que alguien sigue:")
    for w in lista:
        sym = w["symbol"].upper()
        for f in por_moneda[sym]:
            if max(f["delist_at"] or "", f["announced_at"] or "", "" if f["delist_at"] or f["announced_at"] else f["created_at"]) < desde:
                continue
            salio = [a["created_at"][:16] for a in avisos if (a["user_id"], a["source_url"], a["symbol"].upper()) == (w["user_id"], f["source_url"], sym)]
            suyo = w["exchange"] in ("any", f["exchange"])
            print(f"  - {sym} en {f['exchange']} | anunciado {str(f['announced_at'])[:16]} | retiro {str(f['delist_at'])[:16]} | guardado {f['created_at'][:16]} | "
                  f"la sigue desde {w['created_at'][:16]} | aviso {salio[0] if salio else 'NO' if suyo else 'no toca: la sigue en otro exchange'} | {f['title'][:80]}")

    reales = {(f["source_url"], s) for s, v in por_moneda.items() for f in v}
    falsos = collections.Counter((a["exchange"], a["created_at"][:10], a["symbol"]) for a in avisos if a["symbol"].upper() in por_moneda and (a["source_url"], a["symbol"].upper()) not in reales)
    for a in sorted(avisos, key=lambda a: a["created_at"]):
        f = next((f for f in por_moneda.get(a["symbol"].upper(), []) if f["source_url"] == a["source_url"]), {})
        print(f"  aviso {a['created_at'][:16]}: {a['symbol']} en {a['exchange']} | anunciado {str(f.get('announced_at'))[:10]} | retiro {str(f.get('delist_at'))[:10]} | {a['title'][:80]}")
    # un retiro reciente cuyo titulo nombra una moneda seguida, pero que quedo guardado con otro nombre
    todos = lee("exchange_delistings", select="exchange,pair_base,title,source_url,delist_at", order="source_url,symbol", **{"or": f"(created_at.gte.{desde[:19]}Z,delist_at.gte.{desde[:19]}Z)"})
    bien = {(f["source_url"], (f["pair_base"] or "").upper()) for f in todos}
    mal = {(f["exchange"], x, f["title"][:90]) for f in todos for x in simbolos
           if re.search(rf"(?<![A-Z0-9]){re.escape(x)}(?=USD|[^A-Z0-9]|$)", f["title"].upper()) and (f["source_url"], x) not in bien}
    print(f"{len({f['source_url'] for f in todos})} comunicados recientes revisados por titulo; nombran una moneda seguida y quedaron con otro nombre: {len(mal)}")
    for m in sorted(mal):
        print("  -", *m)
    print("avisos por mes:", dict(sorted(collections.Counter(a["created_at"][:7] for a in avisos).items())), "| de monedas que ya no sigue nadie:", sum(a["symbol"].upper() not in por_moneda for a in avisos))
    print(f"avisos mandados que ya no corresponden a ningun retiro guardado: {sum(falsos.values())}")
    for k, n in sorted(falsos.items()):
        print("  -", *k, n)


if __name__ == "__main__":
    main()
