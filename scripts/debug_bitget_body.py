"""Prueba manual (NO guarda nada): lo que leen Bitget y CoinW en los dos radares, desde la maquina donde corre el robot.
Un renglon por aviso: lo leido ahora, en JSON, para compararlo con lo guardado.
Con un texto (o varios, "ACE|MVLL"), en vez de eso muestra los avisos de retiro de Bitget cuyo titulo lo trae, tal como se leen."""
import json
import logging
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
from delistings import bitget as d_bitget, coinw as d_coinw  # noqa: E402
from newlistings import bitget as n_bitget, coinw as n_coinw  # noqa: E402

if len(sys.argv) > 1 and sys.argv[1]:
    for a in d_bitget.recorre_anuncios("symbol_delisting", 10):
        if re.search(sys.argv[1], a.get("annTitle") or ""):
            print(f"\n#### {a['annTitle']} | {d_bitget.fecha_anuncio(a)} | {a.get('annSubType')} | {a.get('annUrl')}\n{d_bitget._fetch_article_text(a.get('annUrl', ''))[:2500]}")
    sys.exit()

for radar, modulo in (("delistings", d_bitget), ("delistings", d_coinw), ("new_listings", n_bitget), ("new_listings", n_coinw)):
    inicio = time.monotonic()
    try:
        filas = modulo.fetch()
    except Exception as e:  # noqa: BLE001 - es un reporte: que siga con el resto
        print(f"FALLO {radar} {modulo.EXCHANGE}: {e}")
        continue
    print(f"LISTO {radar} {modulo.EXCHANGE}: {len(filas)} filas en {time.monotonic() - inicio:.0f} s")
    avisos = {}
    for f in filas:
        cuando = getattr(f, "delist_at", None) or getattr(f, "listed_at", None)
        a = avisos.setdefault(f.source_url, {"radar": radar, "exchange": f.exchange, "url": f.source_url, "titulo": f.title, "mercado": f.market,
                                             "aviso": str(f.announced_at)[:16], "fecha": str(cuando)[:16], "simbolos": []})
        a["simbolos"].append(f.symbol)
    for a in avisos.values():
        print("AVISO " + json.dumps(a, ensure_ascii=False))
