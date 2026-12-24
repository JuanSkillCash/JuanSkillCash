"""Quita de los radares lo que Bitget y CoinW dejaron mal guardado antes del 23-dic-2026: avisos que no eran
retiros (margen, prestamos, dividendos...) y monedas que el aviso no trae (salian de los "avisos relacionados").
Vuelve a leer los avisos y compara: lo que no se pudo leer no se toca. Sin --borrar solo cuenta. Lo borrado queda en
borrado-radares.json.
Con --solo=A,B solo se borran esas monedas, aunque salgan mas. A@12560603885459 es la fila de esa moneda en ESE aviso (el final
de su direccion), aunque la comparacion no la detecte: para un aviso del que no se lee ninguna moneda.
    python3 scripts/limpia_radares.py [--borrar] [--solo=SCHEDULE,OTRA]"""

import collections
import json
import os
import sys

import requests

sys.path.insert(0, os.path.dirname(__file__))
from delistings import bitget, coinw  # noqa: E402
from delistings.common import TABLE  # noqa: E402
from newlistings import bitget as nuevos_bitget  # noqa: E402
from newlistings.common import TABLE as TABLA_NUEVOS  # noqa: E402

LECTORES = [
    (TABLE, bitget, lambda t: not bitget._NO_ES_RETIRO_RE.search(t)),
    (TABLE, coinw, lambda t: bool(coinw._ES_RETIRO_RE.search(t))),
    (TABLA_NUEVOS, nuevos_bitget, lambda t: True),  # solo monedas mal leidas (CATL por CATLHKD)
]
MAXIMO = 1200  # si salen muchas mas de las contadas a mano (973 el 23-dic-2026), algo se leyo mal: no se borra


def separa(filas: list[dict], leido: dict[str, set], es_retiro) -> dict[str, list[dict]]:
    """leido: {direccion del aviso: monedas que trae}."""
    out = {"no es un retiro": [], "moneda que el aviso no trae": []}
    for f in filas:
        if not es_retiro(f["title"]):
            out["no es un retiro"].append(f)
        elif leido.get(f["source_url"]) and f["symbol"] not in leido[f["source_url"]]:
            out["moneda que el aviso no trae"].append(f)
    return out


def n_corto(f: dict) -> str:
    return f"{f['symbol']} <- {f['title'][:90]}"


def elige(solo: list[str], sobran: list[dict], todas: list[dict]) -> list[dict]:
    exactas = [tuple(x.split("@", 1)) for x in solo if "@" in x]
    return [f for f in todas if any(f["pair_base"] == m and u and f["source_url"].endswith("/" + u) for m, u in exactas)] + [
        f for f in sobran if f["pair_base"] in solo]


def main():
    rest = f"{os.environ['SUPABASE_URL'].rstrip('/')}/rest/v1"
    k = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    h = {"apikey": k, "Authorization": f"Bearer {k}"}
    solo = next((a[7:].upper().replace(" ", "").split(",") for a in sys.argv if a.startswith("--solo=") and a[7:]), None)
    sobran, todas = [], []
    for tabla, modulo, es_retiro in LECTORES:
        exchange = modulo.EXCHANGE
        leido = collections.defaultdict(set)
        for r in modulo.fetch():
            leido[r.source_url].add(r.symbol)
        filas = []
        while True:  # la base entrega de a 1000
            r = requests.get(f"{rest}/{tabla}", headers=h, timeout=30, params={"exchange": f"eq.{exchange}", "select": "*", "order": "source_url,symbol", "limit": 1000, "offset": len(filas)})
            r.raise_for_status()
            filas += r.json()
            if len(r.json()) < 1000:
                break
        todas += [{"tabla": tabla, **f} for f in filas]
        grupos = separa(filas, leido, es_retiro)
        print(f"{tabla} {exchange}: {len(filas)} guardadas; " + "; ".join(f"{len(v)} {n}" for n, v in grupos.items()))
        hay = {(f["source_url"], f["symbol"]) for f in filas}
        nuevas = sorted({s for u, v in leido.items() for s in v if (u, s) not in hay})
        if nuevas:
            r = requests.get(f"{rest}/user_watchlist", headers=h, timeout=30, params={
                "select": "id", "exchange": f"in.(any,{exchange})", "radar": f"eq.{'delistings' if tabla == TABLE else 'new_listings'}",
                "symbol": f"in.({','.join(s.removesuffix('USDT') for s in nuevas)})"})
            r.raise_for_status()
            print(f"   entrarian {len(nuevas)} en la proxima corrida ({' '.join(nuevas)[:300]}); seguidas por alguien: {len(r.json())}")
        for v in grupos.values():
            sobran += [{"tabla": tabla, **f} for f in v]
            for f in v[:15]:
                print(f"   {n_corto(f)}")
    if solo:
        sobran = elige(solo, sobran, todas)
        print("Solo se tocan:", " ".join(sorted(f"{f['exchange']}:{f['pair_base']}@{f['source_url'].rsplit('/', 1)[-1]}" for f in sobran)))
    with open("borrado-radares.json", "w") as f:
        json.dump(sobran, f, ensure_ascii=False, indent=1)
    if "--borrar" not in sys.argv:
        print(f"Solo conteo: {len(sobran)} filas sobran. No se borro nada.")
        return
    if len(sobran) > MAXIMO:
        sys.exit(f"{len(sobran)} filas es mas de lo esperado ({MAXIMO}): no se borro nada.")
    for f in sobran:
        r = requests.delete(f"{rest}/{f['tabla']}", headers=h, timeout=30, params={c: f"eq.{f[c]}" for c in ("exchange", "symbol", "source_url")})
        r.raise_for_status()
    print(f"Borradas {len(sobran)} filas.")


if __name__ == "__main__":
    main()
