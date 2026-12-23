"""Quita del Radar de Deslistados lo que Bitget y CoinW dejaron mal guardado antes del 23-dic-2026: avisos que no eran
retiros (margen, prestamos, dividendos...) y monedas que el aviso no trae (salian de los "avisos relacionados").
Vuelve a leer los avisos y compara: lo que no se pudo leer no se toca. Sin --borrar solo cuenta. Lo borrado queda en
borrado-radares.json.
    python3 scripts/limpia_radares.py [--borrar]"""

import collections
import json
import os
import sys

import requests

sys.path.insert(0, os.path.dirname(__file__))
from delistings import bitget, coinw  # noqa: E402
from delistings.common import TABLE  # noqa: E402

LECTORES = {"bitget": (bitget, lambda t: not bitget._NO_ES_RETIRO_RE.search(t)), "coinw": (coinw, lambda t: bool(coinw._ES_RETIRO_RE.search(t)))}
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


def main():
    base = f"{os.environ['SUPABASE_URL'].rstrip('/')}/rest/v1/{TABLE}"
    k = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    h = {"apikey": k, "Authorization": f"Bearer {k}"}
    sobran = []
    for exchange, (modulo, es_retiro) in LECTORES.items():
        leido = collections.defaultdict(set)
        for r in modulo.fetch():
            leido[r.source_url].add(r.symbol)
        filas = []
        while True:  # la base entrega de a 1000
            r = requests.get(base, headers=h, timeout=30, params={"exchange": f"eq.{exchange}", "select": "*", "order": "source_url,symbol", "limit": 1000, "offset": len(filas)})
            r.raise_for_status()
            filas += r.json()
            if len(r.json()) < 1000:
                break
        grupos = separa(filas, leido, es_retiro)
        print(f"{exchange}: {len(filas)} guardadas; " + "; ".join(f"{len(v)} {n}" for n, v in grupos.items()))
        for v in grupos.values():
            sobran += v
    with open("borrado-radares.json", "w") as f:
        json.dump(sobran, f, ensure_ascii=False, indent=1)
    if "--borrar" not in sys.argv:
        print(f"Solo conteo: {len(sobran)} filas sobran. No se borro nada.")
        return
    if len(sobran) > MAXIMO:
        sys.exit(f"{len(sobran)} filas es mas de lo esperado ({MAXIMO}): no se borro nada.")
    for f in sobran:
        r = requests.delete(base, headers=h, timeout=30, params={c: f"eq.{f[c]}" for c in ("exchange", "symbol", "source_url")})
        r.raise_for_status()
    print(f"Borradas {len(sobran)} filas.")


if __name__ == "__main__":
    main()
