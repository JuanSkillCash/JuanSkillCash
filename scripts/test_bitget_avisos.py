"""Lectura de los avisos de Bitget (radares de Deslistados y Nuevos Listados), sin internet.
El 23-dic-2026 Bitget cambio la forma de su respuesta sin avisar y los dos radares dejaron de leerlo.
    python3 scripts/test_bitget_avisos.py"""

import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from delistings import bitget as b  # noqa: E402
from delistings.common import ExchangeBlocked  # noqa: E402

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

sys.exit(1 if malas else 0)
