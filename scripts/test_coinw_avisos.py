"""Lectura de los avisos de CoinW (los dos radares), sin internet. Frases reales de noviembre y diciembre de 2026.
    python3 scripts/test_coinw_avisos.py"""

import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from delistings import coinw as c  # noqa: E402
from delistings.common import ExchangeBlocked  # noqa: E402
from newlistings import coinw as n  # noqa: E402

malas = 0


def t(nombre, sale, espera):
    global malas
    malas += sale != espera
    print("ok  " if sale == espera else "MAL ", nombre, "" if sale == espera else f"-> {sale!r}, se esperaba {espera!r}")


for titulo, espera in [
    ("Announcement on the Delisting of NAVX, UNP, TRIO(Ordinals), FORM(NEW), and CAT Trading Pairs", ["NAVX", "UNP", "TRIO", "FORM", "CAT"]),
    ("CoinW Announcement on the Delisting of JIOUSDT and XANUSDT USDT-Margined Perpetual Contracts", ["JIO", "XAN"]),
    ("CoinW Announcement on the Delisting of PNUT/USDT Trading Pair", ["PNUT"]),
    ("Announcement on the Delisting of the DEGO/USDT Trading Pair and DEGO Buyback", ["DEGO"]),
    ("Delisting of AINVDA,MEMECOIN USDT-M Perpetual Futures", ["AINVDA", "MEMECOIN"]),
    ("Announcement on the Delisting of USDC Trading Pairs for GRAM, OP, A", []),
    ("Announcement on the Delisting of Certain Trading Pairs", []),
]:
    t("monedas: " + titulo[:70], c._extract_tickers(titulo), espera)

for frase, espera in [
    ("CoinW will cease trading of NAVX/USDT, and CAT/USDT starting December 30, 2026. These", "2026-12-30 00:00"),
    ("CoinW will delist the XPL USDT-Margined Perpetual Contract at 15:00 on December 8, 2026 (UTC+8). The", "2026-12-08 07:00"),
    ("CoinW will suspend trading for PNUT/USDT at 06:00 (UTC) on December 16, 2026. After", "2026-12-16 06:00"),
    ("CoinW delisted the ACE/USDT spot trading pair at 10:00 (UTC+8) on November 23, 2026. Trading", "2026-11-23 02:00"),
    ("CoinW will suspend trading of the LAPTOP and SI trading pairs starting at November 17, 2026, 10:00 (UTC). The", "2026-11-17 10:00"),
    ("CoinW will suspend trading services for the DEGO/USDT trading pair on November 24, 2026.", "2026-11-24 00:00"),
    ("After January 30, 2027, CoinW will no longer support withdrawals of NAVX", "None"),
    ("CoinW Simple Earn will stop offering Flexible products at 03:00 (UTC) on December 28, 2026.", "None"),
]:
    t("fecha: " + frase[:70], str(c.fecha_de_retiro(frase))[:16], espera)

HTML = """<div>PNUT/USDT hot</div><div class="content-detail"><h1>Titulo</h1><div><span>Published on: 2026/12/23 16:57</span></div>
<p>CoinW will cease trading W<b>DOGE/USDT</b>, <b>CTK/USDT</b> starting October 29, 2026.</p></div><aside>DEGO/USDT</aside>"""
t("solo el aviso, sin costados ni palabras partidas", c.solo_el_aviso(HTML), "Titulo\nCoinW will cease trading WDOGE/USDT, CTK/USDT starting October 29, 2026.")
t("pagina sin aviso: nada", c.solo_el_aviso("<div>PNUT/USDT</div>"), "")
t("solo titulos de retiro", [bool(c._ES_RETIRO_RE.search(x)) for x in ("Dividend Settlements for SGOVUSDT", "Delisting of NAVX")], [False, True])

for titulo, espera in [
    ("CoinW Will Launch ANUU, ANDD, NVD, and AMDL USDT-Margined Perpetual Contracts", (["ANUU", "ANDD", "NVD", "AMDL"], "futures")),
    ("CoinW to List GRAM and MSTU USDT-Margined Perpetual Contracts", (["GRAM", "MSTU"], "futures")),
    ("CoinW Launches STONK, ZCAT USDT-Margined Perpetual Futures", (["STONK", "ZCAT"], "futures")),
    ("CoinW Will Soon Launch LAPTOP USDT-Margined Perpetual Futures", (["LAPTOP"], "futures")),
    ("CoinW Will List ANTON (Anthropic) for Spot Trading on November 20, 2026", (["ANTON"], "spot")),
    ("CoinW Spot to Debut CWC (CoinW Coin) on December 10, 2026", (["CWC"], "spot")),
]:
    t("nuevo: " + titulo[:70], n._extract_tickers(titulo), espera)



def lee_nuevos(html):
    n.fetch_html_with_fallback = lambda *a, **k: (html, "prueba")
    try:
        return [f.symbol for f in n.fetch()]
    except ExchangeBlocked:
        return "falla"


MENU = '<a href="/help-center/announcement-center/new-listings/latest-listings">Latest Listings</a>'
AVISO = MENU + '<a href="/help-center/announcement-center/new-listings/latest-listings/2026-12-23/x/8318"><span>{}</span></a>'
t("lista con avisos", lee_nuevos(AVISO.format("CoinW to List GRAM and MSTU USDT-Margined Perpetual Contracts")), ["GRAMUSDT", "MSTUUSDT"])
t("lista vacia (solo el menu) cuenta como falla", lee_nuevos(MENU), "falla")
t("avisos que no se entienden cuentan como falla", lee_nuevos(AVISO.format("Titulo con otro formato")), "falla")

sys.exit(1 if malas else 0)
