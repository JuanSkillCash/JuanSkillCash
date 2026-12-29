#!/usr/bin/env python3
"""Genera workers/rss-news/monedas.js: el directorio de las monedas más grandes para el botón Noticias de Gráfico Pro
(símbolo -> nombre, sección en Cointelegraph, canal oficial de Telegram, cuenta de X). Los datos salen de CoinGecko y cada sección y
cada canal se COMPRUEBA: solo queda lo que contesta (muchos "canales" son grupos, que no se pueden leer, o están abandonados).

Correrlo a mano cada unos meses y volver a desplegar el servidor de noticias (workers/rss-news/deploy.sh). CoinGecko sin clave deja pasar
pocos pedidos por minuto: la primera vez tarda más de una hora; lo ya bajado queda en --cache y se puede seguir después. Con --sin-bajar usa solo
lo que haya en el caché: las que falten quedan con nombre y sección, sin canal oficial ni cuenta de X.

    python3 scripts/noticias_monedas.py --cache /tmp/monedas.json [--cuantas 250] [--sin-bajar]
"""
import argparse
import json
import os
import re
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
CG = "https://api.coingecko.com/api/v3"
SALIDA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "workers", "rss-news", "monedas.js")
# secciones de Cointelegraph que no se llaman como la moneda
TAGS = {"XRP": "xrp", "BNB": "bnb", "ADA": "cardano", "TON": "ton", "TRUMP": "donald-trump", "BTC": "bitcoin", "ETH": "ethereum", "ZEC": "zcash", "XMR": "monero"}
# cómo las llaman los titulares (y los exchanges) cuando CoinGecko les tiene otro nombre
NOMBRES = {"POL": "Polygon", "GRAM": "Toncoin", "CRV": "Curve DAO", "STABLE": "Stable"}
OTRO_SIMBOLO = {"TON": "GRAM", "MATIC": "POL"}


def lee(url, t=20):
    r = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    with urllib.request.urlopen(r, timeout=t) as x:
        return x.read().decode("utf-8", "replace")


def coingecko(cache, cuantas, bajar):
    d = json.load(open(cache)) if os.path.exists(cache) else {}
    top = json.loads(lee(f"{CG}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page={cuantas}&page=1"))
    for c in top:
        if c["id"] in d or not bajar:
            continue
        for _ in range(8):
            try:
                x = json.loads(lee(f"{CG}/coins/{c['id']}?localization=false&tickers=false&market_data=false&community_data=false&developer_data=false"))
                break
            except Exception:
                time.sleep(25)
        else:
            continue
        l = x["links"]
        d[c["id"]] = {"s": c["symbol"].upper(), "n": c["name"], "tg": l.get("telegram_channel_identifier") or "", "x": l.get("twitter_screen_name") or ""}
        json.dump(d, open(cache, "w"))
        time.sleep(5)
    return [(c["id"], d.get(c["id"]) or {"s": c["symbol"].upper(), "n": c["name"], "tg": "", "x": ""}) for c in top]


def seccion(ident, m):
    slug = re.sub(r"[^a-z0-9]+", "-", m["n"].lower()).strip("-")
    for t in dict.fromkeys(filter(None, [TAGS.get(m["s"]), slug, ident, slug.replace("-", "")])):
        try:
            if lee(f"https://cointelegraph.com/rss/tag/{t}").count("<item>") >= 3:
                return t
        except (urllib.error.URLError, OSError):
            pass
    return ""


def canal(c):
    if not re.fullmatch(r"\w{4,40}", c or ""):
        return ""
    try:
        f = re.findall(r'<time[^>]*datetime="([^"]+)"', lee(f"https://t.me/s/{c}"))
        return c if f and datetime.fromisoformat(f[-1]) > datetime.now(timezone.utc) - timedelta(days=60) else ""
    except (urllib.error.URLError, OSError, ValueError):
        return ""


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--cache", required=True)
    a.add_argument("--cuantas", type=int, default=250)
    a.add_argument("--sin-bajar", action="store_true")
    a = a.parse_args()
    filas, vistos = [], set()
    for ident, m in coingecko(a.cache, a.cuantas, not a.sin_bajar):
        if m["s"] in vistos or not re.fullmatch(r"[A-Z0-9]{1,14}", m["s"]):
            continue  # dos monedas con el mismo símbolo: manda la más grande
        vistos.add(m["s"])
        m["n"] = NOMBRES.get(m["s"]) or re.sub(r"\s*\((?:prev|ex)[^)]*\)", "", m["n"]).strip()
        filas.append((ident, m))
    for s, de in OTRO_SIMBOLO.items():
        filas += [(i, {**m, "s": s}) for i, m in filas if m["s"] == de and s not in vistos]
    with ThreadPoolExecutor(8) as ex:
        tags = list(ex.map(lambda f: seccion(*f), filas))
        canales = list(ex.map(lambda f: canal(f[1]["tg"]), filas))
    lineas = [f"  {json.dumps(m['s'])}: {json.dumps([m['n'], t, c, m['x'] if re.fullmatch(r'\w{1,20}', m['x']) else ''], ensure_ascii=False)}," for (_, m), t, c in zip(filas, tags, canales)]
    with open(SALIDA, "w") as f:
        f.write("// GENERADO por scripts/noticias_monedas.py: no editar a mano. símbolo: [nombre, sección en Cointelegraph, canal oficial de Telegram, cuenta de X]\nexport default {\n" + "\n".join(lineas) + "\n};\n")
    print(len(filas), "monedas ·", sum(map(bool, tags)), "con sección ·", sum(map(bool, canales)), "con canal oficial")


if __name__ == "__main__":
    main()
