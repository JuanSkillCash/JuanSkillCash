"""Lectura de los avisos de Bitget (radares de Deslistados y Nuevos Listados), sin internet.
El 23-dic-2026 Bitget cambio la forma de su respuesta sin avisar y los dos radares dejaron de leerlo.
    python3 scripts/test_bitget_avisos.py"""

import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from delistings import bitget as b  # noqa: E402
from delistings.common import ExchangeBlocked  # noqa: E402
from newlistings import bitget as n  # noqa: E402

malas = 0


def t(nombre, bien, detalle=""):
    global malas
    malas += not bien
    print(("ok   " if bien else "MAL  ") + nombre, "" if bien else detalle)


def falla(fn, *a):
    try:
        list(fn(*a))
    except ExchangeBlocked:
        return True
    return False


def avisos(n, desde=100, fecha="createdTime"):
    return [{"annId": str(desde - i), "annTitle": f"Aviso {desde - i}", fecha: "1797940830000"} for i in range(n)]


ok = lambda data: {"code": "00000", "msg": "success", "data": data}

items, cursor = b.lee_pagina(ok({"list": avisos(10), "cursor": "77"}))
t("forma nueva: lee la lista y su cursor", len(items) == 10 and cursor == "77", (len(items), cursor))
items, cursor = b.lee_pagina(ok(avisos(10, fecha="cTime")))
t("forma vieja: sigue sirviendo, el cursor es el ultimo aviso", len(items) == 10 and cursor == "91", (len(items), cursor))
t("pagina corta: no hay mas", b.lee_pagina(ok({"list": avisos(4), "cursor": "77"}))[1] is None)
t("fecha con el nombre nuevo y con el viejo", all(b.fecha_anuncio(avisos(1, fecha=f)[0]).day == 22 for f in ("createdTime", "cTime")))
t("otra forma distinta: se avisa", falla(b.lee_pagina, ok({"rows": []})) and falla(b.lee_pagina, ok(["a", "b"])))
t("respuesta con error: se avisa", falla(b.lee_pagina, {"code": "40001", "msg": "x"}))

b.time.sleep = lambda s: None
paginas = {None: (avisos(10), "91"), "91": (avisos(3, 90), None)}
b.trae_pagina = lambda tipo, c: paginas[c]
t("recorre todas las paginas", len(list(b.recorre_anuncios("x", 10))) == 13)
t("respeta el maximo de paginas", len(list(b.recorre_anuncios("x", 1))) == 10)


def cae_en(pagina):
    def trae(tipo, c):
        if c == pagina:
            raise ExchangeBlocked("respondio 503")
        return paginas[c]
    return trae


b.trae_pagina = cae_en("91")
t("falla la segunda: se queda con lo leido", len(list(b.recorre_anuncios("x", 10))) == 10)
b.trae_pagina = cae_en(None)
t("falla la primera: se avisa", falla(b.recorre_anuncios, "x", 10))
b.trae_pagina = lambda tipo, c: ([], None)
t("lista vacia: se avisa, no pasa por buena", falla(b.recorre_anuncios, "x", 10))

AVISO = """<h1>Notice of Delisting {n} Spot Trading Pairs on December 25, 2026</h1><div>2026-12-18 10:00</div>
<p>Bitget is delisting a total of 4 trading pairs on<b> December 25, 2026, 10:00 AM (UTC)</b>. Details are as follows:</p>
<p>PLAI/USDT; UMXM/USDT; <span>NS/USDT</span>; rAAOX/USDT</p><h2>Related articles</h2>
<a href="/en/support/articles/1"><span>Suspension of US/USDT, BILL/USDT</span></a><div>MOG/USDT</div>"""
titulo = "Notice of Delisting 4 Spot Trading Pairs on December 25, 2026"
cuerpo = b.solo_el_aviso(AVISO)
t("solo el aviso, sin los relacionados", b._tickers_del_cuerpo(titulo, cuerpo) == ["PLAI", "UMXM", "NS", "RAAOX"], cuerpo)
t("la fecha es la del retiro, no la de publicacion", str(b.extract_delist_date_from_body(cuerpo))[:16] == "2026-12-25 10:00", cuerpo)
t("mas monedas de las que dice el titulo: no se usa ninguna", b._tickers_del_cuerpo(titulo.replace("4", "3"), cuerpo) == [])
t("pagina sin titulo: nada", b.solo_el_aviso("<p>MOG/USDT</p>") == "")
FUT = "Bitget will delist futures trading for PNUTUSDT from 2026-12-16 07:00(UTC+0)."
t("fecha de un retiro de futuros", str(b.extract_delist_date_from_body(FUT, futuros=True))[:16] == "2026-12-16 07:00")
t("margen y prestamos no son retiros", all(b._NO_ES_RETIRO_RE.search(x) for x in (
    "Bitget Spot Margin Announcement on Suspension of US/USDT Margin Trading Services", "Announcement on Bitget Crypto Loans coin delisting",
    "[Important] Bitget to disable margin and loan functions for CRO")) and not b._NO_ES_RETIRO_RE.search("[Important] Bitget to delist DOTUSD futures"))

for titulo, espera in [  # titulos reales de 2026
    ("Bitget Announcement on the Resolution Plan and Delisting Schedule for the ACE Unauthorized Minting Incident", "ACE"),
    ("[Important] Bitget Notice on MVLLUSDT Stock Perps Delisting Due to Stock Split and Relisting Preview", "MVLL"),
    ("【Important】Bitget Announcement Regarding the Delisting of SPCXUSDT Stock Contract and Related Services", "SPCX"),
    ("Bitget to delist SUMIELECUSDT and CRWDUSDT stock perps and related services", "SUMIELEC CRWD"),
    ("[Important] Bitget to delist PNUTUSDT,PNUTUSDC,LYNUSDT futures and related services", "PNUT LYN"),
    ("[Important] Bitget to delist 4USDT,GOATUSDT,ESPORTSUSDT futures and related services", "4 GOAT ESPORTS"),
    ("Bitget Will Delist CRO/USDT Spot Trading Pair on December 4, 2026", "CRO"),
    ("[Important] Bitget to delist TRADOOR, STBL, TAC, BAS futures and related services", "TRADOOR STBL TAC BAS"),
    ("Bitget to delay the delisting of FHE, DRIFT, RVV，DOG from spot trading", "FHE DRIFT RVV DOG"),
    ("Notice of Delisting 18 rToken Spot Trading Pairs on December 30, 2026", ""),
    ("Bitget Announcement on the Delisting of Classic Coin-M Perpetual Futures", ""),
]:
    sale = b.monedas_del_titulo(titulo)
    t("retiro: " + titulo[:80], sale == espera.split(), sale)
t("retiro aplazado o suspendido no es retiro", all(b._NO_ES_RETIRO_RE.search(x) for x in (
    "Bitget announcement on postponing the delisting of BCHUSD Coin-M Futures in the unified trading account",
    "[Important] Bitget to Temporarily Suspend Delisting of 9 Classic Coin-Margined Futures Including BTCUSD")))
ACE = """the exploit (17:55 on November 22, 2026 UTC) as the cutoff, and ACE will be delisted upon completion of the process.
User Holding Snapshot: 10:00 on December 10, 2026 (UTC)
Delisting of ACE: 10:00 on December 11, 2026 (UTC)
Opening of ACE Withdrawals: 10:00 on December 11, 2026 (UTC)"""
t("fecha del renglon 'Delisting of'", str(b.fecha_rotulada(ACE))[:16] == "2026-12-11 10:00", b.fecha_rotulada(ACE))
t("fecha con otra zona horaria", str(b.fecha_rotulada("Delisting Time: June 9, 2026 at 15:00 (UTC+8)"))[:16] == "2026-06-09 07:00")
t("sin ese renglon no inventa", b.fecha_rotulada("Bitget will delist it on June 9, 2026.") is None)

for titulo, espera in [  # titulos reales de noviembre y diciembre de 2026
    ("Bitget Announcement on the Listing of HONUSDT, QTUMETFUSDT, NTSKUSDT and CIBRUSDT Stock Perps", "HON QTUMETF NTSK CIBR"),
    ("Bitget Lists XLFUSDT, FXIUSDT, BIDUUSDT and YINNUSDT Stock Perps", "XLF FXI BIDU YINN"),
    ("Bitget to list DXYUSDT (U.S. Dollar Index) TradFi perpetual futures", "DXY"),
    ("Bitget Lists KBHKD (Kingboard Laminates) Quanto Perpetual Futures", "KBHKD"),
    ("CATLHKDUSDT now launched for futures trading and trading bots", "CATLHKD"),
    ("Bitget to list spot stock asset rANT", "RANT"),
    ("[Initial listing] Bitget to list STRATO (STRATO) in the RWA zone", "STRATO"),
    ("[Initial listing] Bitget to list Saturn (STRN)  in the DeFi zone", "STRN"),
]:
    sale = n.saca_monedas(titulo)
    t("nuevo: " + titulo[:70], sale == espera.split(), sale)
HK = "Bitget lists 3 Hong Kong stock Quanto perpetual futures, including CATLHKD (CATL) and ZIJINHKD (Zijin Mining)"
sale = n.saca_monedas(HK, lambda: "CATLHKDUSDT\nZIJINHKDUSDT, WUXIHKDUSDT\nCATLHKDUSDT")
t("nuevo: las que faltan salen del cuerpo", sale == ["CATLHKD", "ZIJINHKD", "WUXIHKD"], sale)
sale = n.saca_monedas(HK, lambda: "CATLHKDUSDT, OTRAUSDT, MASUSDT, UNAMASUSDT")
t("nuevo: si no cuadra la cantidad, solo las del titulo", sale == ["CATLHKD", "ZIJINHKD"], sale)
sale = n.saca_monedas("Bitget Announces Listing of TWTSMUSDT (TSMC) and 2 Other Popular Taiwan Stock Perps", lambda: "TWTSMUSDT, HONHAIUSDT, MEDIATEKUSDT")
t("nuevo: \"y 2 mas\" tambien salen del cuerpo", sale == ["TWTSM", "HONHAI", "MEDIATEK"], sale)
t("nuevo: otro par en USDC de una moneda que ya estaba no cuenta", bool(n._SOLO_USDC_RE.search("PUMPUSDC now launched for futures trading and trading bots")))

sys.exit(1 if malas else 0)
