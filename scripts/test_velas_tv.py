"""Prueba de velas_tv.py con una conexion simulada (sin internet): python scripts/test_velas_tv.py"""
import json
import time
from datetime import datetime, timezone

import velas_tv as V

V.time = type("T", (), {"sleep": staticmethod(lambda s: None), "monotonic": staticmethod(time.monotonic)})
HOY = int(datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0).timestamp())
DIA = 86400
P = lambda m, p: V._empaca(json.dumps({"m": m, "p": p}))
vela = lambda d, c=10.0, **k: {"i": 0, "v": [float(HOY - d * DIA), 9.0, 12.0, 8.0, c, 100.0]}
serie = lambda filas: P("timescale_update", ["cs", {"serie": {"s": filas}}])
FIN = P("series_completed", ["cs", "serie", "streaming", "s1"])


class Falsa:
    def __init__(self, mensajes): self.m, self.envios, self.cerrada = list(mensajes), [], False
    def send(self, x): self.envios.append(x)
    def recv(self):
        if not self.m: raise TimeoutError("sin datos")
        x = self.m.pop(0)
        if isinstance(x, Exception): raise x
        return x
    def close(self): self.cerrada = True


def corre(guiones, **k):
    usadas = []
    def conecta():
        f = Falsa(guiones[min(len(usadas), len(guiones) - 1)]); usadas.append(f); return f
    try: r = V.trae_diarias("CRYPTOCAP", "BTC.D", 3, conecta=conecta, **k)
    except V.VelasError as e: r = str(e)
    assert all(f.cerrada for f in usadas), "conexion sin cerrar"
    return r, usadas


ok = mal = 0
def t(n, c, x=""):
    global ok, mal
    ok, mal = (ok + 1, mal) if c else (ok, mal + 1)
    print("ok   " if c else "FALLA", n, "" if c else x)


r, u = corre([["~m~4~m~~h~7" + serie([vela(2), vela(1)]), serie([vela(0, 55.5)]) + FIN]], max_dias=3)
t("varios mensajes pegados y en partes", len(r) == 3 and r[-1]["close"] == 55.5, r)
t("devuelve el latido", V._empaca("~h~7") in u[0].envios, u[0].envios)
t("fecha en UTC y sin zona, como en la tabla", r[-1]["datetime"] == datetime.fromtimestamp(HOY, timezone.utc).strftime("%Y-%m-%dT00:00:00"), r[-1])
t("pide 1D y la cantidad de velas", any('"create_series"' in x and '"1D",3' in x for x in u[0].envios), u[0].envios)
r, u = corre([[serie([vela(1), vela(1, 77.0), vela(0)]) + FIN]])
t("una fila por dia (queda la ultima)", len(r) == 2 and r[0]["close"] == 77.0, r)
r, u = corre([[serie([{"v": [float(HOY), 1.0, 1.0, 1.0, 1.0]}, {"v": [float(HOY - DIA), 1.0, None, 1.0, 1.0]}]) + FIN]])
t("sin volumen = 0; vela incompleta se descarta", len(r) == 1 and r[0]["volume"] == 0.0, r)
r, u = corre([[OSError("corte")], [serie([vela(0)]) + FIN]])
t("un corte se reintenta", isinstance(r, list) and len(u) == 2, r)
r, u = corre([[P("symbol_error", ["cs", "simbolo", "no such symbol"])]])
t("simbolo que no existe = error", isinstance(r, str) and "symbol_error" in r and len(u) == 3, r)
r, u = corre([[serie([vela(9)]) + FIN]], max_dias=3)
t("dato viejo = error, no se guarda", isinstance(r, str) and "hace 9 dias" in r, r)
r, u = corre([[FIN]])
t("vacio = error", isinstance(r, str) and "vacio" in r, r)
r, u = corre([[serie([vela(1)])]])
t("a medias (nunca termina) = error", isinstance(r, str), r)
print(f"{ok} bien, {mal} mal")
raise SystemExit(1 if mal else 0)
