"""La campanita (Mi Lista) y la regla "vacio = falla" de los dos radares, sin internet ni base de datos.
    python3 scripts/test_radares.py"""

import os
import sys
from datetime import datetime, timedelta, timezone

sys.path.insert(0, os.path.dirname(__file__))
import update_exchange_delistings as ud  # noqa: E402
import update_new_listings as un  # noqa: E402
import watchlist_notify as w  # noqa: E402
from delistings import kraken  # noqa: E402
from delistings.common import ExchangeBlocked, Row  # noqa: E402
from newlistings import kraken as nkraken  # noqa: E402

malas = 0


def t(nombre, sale, espera):
    global malas
    malas += sale != espera
    print("ok  " if sale == espera else "MAL ", nombre, "" if sale == espera else f"-> {sale!r}, se esperaba {espera!r}")


AHORA = datetime.now(timezone.utc)
PRONTO, PASADO = AHORA + timedelta(days=6), AHORA - timedelta(days=6)
URL = "https://x.com/aviso/1"


def fila(moneda, exchange="coinw", url=URL, cuando=PRONTO):
    return Row(exchange=exchange, symbol=moneda + "USDT", pair_base=moneda, source_url=url, title="Delisting", delist_at=cuando)


class Base:
    """La base de datos de mentira: misma regla que la real, un aviso por persona y direccion."""

    def __init__(self, lista, guardados=(), avisos=(), telegram_falla=0):
        self.lista = [{"user_id": u, "symbol": s, "exchange": e, "radar": "delistings"} for u, s, e in lista]
        self.guardados, self.avisos, self.mensajes, self.telegram_falla = list(guardados), list(avisos), [], telegram_falla

    def lee(self, url, headers, params):
        tabla = url.rsplit("/", 1)[1]
        if tabla == "exchange_delistings":
            return [{"exchange": f.exchange, "pair_base": f.pair_base, "title": f.title, "source_url": f.source_url,
                     "delist_at": f.delist_at.isoformat(), "announced_at": None} for f in self.guardados]
        return self.lista if tabla == "user_watchlist" else list(self.avisos)

    def post(self, url, json, headers, timeout):
        hay = {(a["user_id"], a["source_url"]) for a in self.avisos}
        nuevos = []
        for a in json:
            if (a["user_id"], a["source_url"]) not in hay:
                hay.add((a["user_id"], a["source_url"]))
                nuevos.append(a)
        self.avisos += nuevos
        return type("R", (), {"status_code": 201, "json": lambda s: nuevos})()

    def get(self, url, **k):  # quien tiene Telegram: todos
        return type("R", (), {"status_code": 200, "json": lambda s: [{"user_id": u, "chat_id": u} for u in {x["user_id"] for x in self.lista}]})()

    def manda(self, token, chat, texto):
        if self.telegram_falla:
            self.telegram_falla -= 1
            return False
        self.mensajes.append((chat, texto))
        return True

    def corre(self, filas, radar="delistings"):
        w._lee, w.requests.post, w.requests.get, w.send_telegram_message, w.time.sleep = self.lee, self.post, self.get, self.manda, lambda s: None
        return w.notify_watchlist_matches("http://x", "k", radar, filas, "token")


b = Base([("ana", "NAVX", "any"), ("ana", "CAT", "coinw"), ("luis", "CAT", "bitget")])
t("dos monedas del mismo comunicado: dos avisos", b.corre([fila("NAVX"), fila("CAT")]), 2)
t("a la persona correcta (Luis la sigue en otro exchange)", [m[0] for m in b.mensajes], ["ana", "ana"])
t("en la siguiente corrida no se repite", (b.corre([fila("NAVX"), fila("CAT")]), len(b.mensajes)), (0, 2))
t("el mensaje lleva el enlace limpio", b.mensajes[0][1].endswith(URL), True)

b = Base([("ana", "NAVX", "any"), ("ana", "CAT", "any")], avisos=[{"user_id": "ana", "source_url": URL, "symbol": "NAVX"}])
t("lo avisado antes de este cambio no se repite, y la moneda tapada si sale", (b.corre([fila("NAVX"), fila("CAT")]), b.avisos[-1]["symbol"]), (1, "CAT"))

b = Base([("ana", "PNUT", "any")], guardados=[fila("PNUT", "bitget")])
t("el exchange no se dejo leer hoy: se avisa con lo ya guardado", b.corre([]), 1)
t("y si ademas llega en la corrida, sigue siendo uno", b.corre([fila("PNUT", "bitget")]), 0)

b = Base([("ana", "PNUT", "any")], telegram_falla=1)
b.corre([fila("PNUT")])
t("Telegram falla una vez: segundo intento", len(b.mensajes), 1)

b = Base([])
t("nadie sigue nada", b.corre([fila("PNUT")]), 0)

n = {"radar": "delistings", "exchange": "bitget", "symbol": "PNUT", "source_url": URL + "#PNUT"}
futuro = w.texto_del_aviso(n, datetime(2026, 12, 25, 10, 0, tzinfo=timezone.utc), datetime(2026, 12, 24, tzinfo=timezone.utc))
t("mensaje: fecha y 'sera'", ("Fecha: 25 de diciembre de 2026, 10:00 (UTC)" in futuro, "será deslistado de Bitget" in futuro), (True, True))
pasado = w.texto_del_aviso(n, datetime(2026, 12, 20, tzinfo=timezone.utc), datetime(2026, 12, 24, tzinfo=timezone.utc))
t("mensaje: si ya paso, 'fue', y sin hora inventada", ("fue deslistado" in pasado, "2026\n" in pasado), (True, True))
t("mensaje: sin fecha conocida no pone ninguna", "Fecha" in w.texto_del_aviso(n, None, AHORA), False)

# ---------- vacio = falla


def falla_o(fn):
    try:
        return fn()
    except ExchangeBlocked:
        return "falla"


for m, radar in ((ud, "delistings"), (un, "new_listings")):
    estados = {}
    m.SUPABASE_URL = m.SUPABASE_KEY = "x"
    m.FETCHERS = {"okx": lambda: [], "gate": lambda: [], "kraken": lambda: [], "bingx": lambda: [fila("A", "bingx")]}
    m.upsert_rows = lambda *a: None
    m.notify_watchlist_matches = lambda *a, **k: 0
    m.upsert_scraper_status = lambda u, k, r, s: estados.update({x: v[0] for x, v in s.items()})
    m.main()
    t(f"{radar}: vacio = falla, menos Gate y Kraken", estados, {"okx": "blocked", "gate": "ok", "kraken": "ok", "bingx": "ok"})

kraken._find_working_section_url = lambda: "u"
kraken.fetch_known_delist_dates = lambda ex: {"a": None}
kraken._fetch_article_links = lambda u: [("Delisting of X", "a")]
t("kraken: avisos ya guardados = 0, sin falla", falla_o(kraken.fetch), [])
kraken._fetch_article_links = lambda u: []
t("kraken: seccion sin avisos = falla", falla_o(kraken.fetch), "falla")
kraken._find_working_section_url, kraken._probe_zendesk = lambda: None, lambda: None
t("kraken: sin seccion = falla", falla_o(kraken.fetch), "falla")
nkraken._get_with_retries = lambda p: type("R", (), {"status_code": 200, "json": lambda s: []})()
nkraken._fetch_sin_wordpress = lambda: "plan B"
t("kraken nuevos: su API vacia pasa al plan B", nkraken.fetch(), "plan B")

sys.exit(1 if malas else 0)
