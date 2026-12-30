"""Conexiones de Bitunix: un UID, una sola cuenta (sin red): python scripts/test_conexiones_bitunix.py"""
import io
import logging
import os
import sys

os.environ.update(SUPABASE_URL="http://x", SUPABASE_SERVICE_ROLE_KEY="x", TELEGRAM_BOT_TOKEN="", BITUNIX_API_KEY="x", BITUNIX_API_SECRET="x")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import conexiones_bitunix as C  # noqa: E402
import sync_journal_partner as J  # noqa: E402
import update_bitunix_connections as U  # noqa: E402

bien = mal = 0


def ok(nombre, cond, extra=""):
    global bien, mal
    bien, mal = bien + bool(cond), mal + (not cond)
    print(("ok    " if cond else "FALLA ") + nombre + ("" if cond else f"  -> {extra}"))


class Resp:
    def __init__(self, code, cuerpo=None):
        self.status_code, self._c, self.text = code, cuerpo, ""

    def json(self):
        return self._c


def corre(filas, vol, referidos, choca=(), base=200):
    """Corre el robot de verdad con datos de mentira. referidos: {uid: True | False | None}. Devuelve ({usuario: estado}, avisos, registro)."""
    filas = [{"notify_telegram": False, "requested_at": f"2026-12-{10 + i}", "uid": "", "status": "pending", **f} for i, f in enumerate(filas)]
    estado, avisos, salida = {f["user_id"]: f["status"] for f in filas}, [], io.StringIO()

    def get(url, params=None, **_):
        return Resp(base, filas if url.endswith("user_exchange_connections") else [{"user_id": u, "uid": x} for u, x in vol.items()])

    def patch(url, params=None, json=None, **_):
        u = params["user_id"][3:]
        if json["status"] == "connected" and u in choca:
            return Resp(409)
        estado[u] = json["status"]
        return Resp(204)

    C.requests.get, U.requests.patch = get, patch
    U.requests.post = lambda *a, **k: Resp(201)
    U.bitunix_api.validate_user = lambda uid, *_: None if referidos.get(uid) is None else {"result": referidos[uid]}
    U._avisa_juan = avisos.append
    h = logging.StreamHandler(salida)
    logging.getLogger().addHandler(h)
    try:
        U.main()
    except SystemExit as e:
        estado["_salida"] = e.code
    logging.getLogger().removeHandler(h)
    return estado, avisos, salida.getvalue()


A, B, D = "usuario-a", "usuario-b", "usuario-d"
e, av, _ = corre([{"user_id": A, "uid": "111111"}], {}, {"111111": True})
ok("referido de verdad: queda conectado", e == {A: "connected"} and not av, e)
e, av, _ = corre([{"user_id": A, "uid": "111111"}], {}, {"111111": False})
ok("no es referido: sigue en revision", e == {A: "pending"} and not av, e)
e, av, _ = corre([{"user_id": A, "uid": "111111"}], {}, {})
ok("Bitunix no contesta: sigue en revision", e == {A: "pending"}, e)
e, av, reg = corre([{"user_id": A, "uid": "111111", "status": "connected"}, {"user_id": B, "uid": "111111"}], {A: "111111"}, {"111111": True})
ok("el UID ya es de otra cuenta: no se conecta y se avisa una vez", e == {A: "connected", B: "rejected"} and av == [1], (e, av))
ok("el registro no muestra UID ni usuarios", "111111" not in reg and "usuario" not in reg, reg)
e, av, _ = corre([{"user_id": A, "uid": "111111", "status": "connected"}, {"user_id": B, "uid": " 0111111 "}], {A: "111111"}, {"111111": True})
ok("el mismo UID escrito distinto: tampoco", e[B] == "rejected", e)
e, av, _ = corre([{"user_id": B, "uid": "111111", "status": "connected"}, {"user_id": A, "uid": "111111", "status": "connected"}], {A: "111111"}, {"111111": True})
ok("dos conectadas: se queda la que ya tenia su volumen, no la que diga ser mas vieja", e == {A: "connected", B: "rejected"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111"}, {"user_id": B, "uid": "111111"}], {}, {"111111": True})
ok("dos la piden en la misma hora: solo la primera", e == {A: "connected", B: "rejected"} and av == [1], (e, av))
e, av, _ = corre([{"user_id": A, "uid": "999", "status": "connected"}], {}, {"999": False})
ok("aparece conectada sin haber sido revisada: vuelve a revision", e == {A: "pending"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111", "status": "connected"}], {}, {})
ok("sin revisar y Bitunix no contesta: vuelve a revision", e == {A: "pending"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111", "status": "connected"}], {}, {"111111": True})
ok("recien aprobada, todavia sin volumen: se queda conectada", e == {A: "connected"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111", "status": "connected"}], {A: "111111"}, {"111111": False})
ok("la que ya estaba bien no se toca", e == {A: "connected"}, e)
e, av, _ = corre([{"user_id": A, "uid": "222222", "status": "connected"}], {A: "111111"}, {"222222": False})
ok("cambio el UID por otro: se revisa de nuevo", e == {A: "pending"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111"}], {}, {"111111": True}, choca=(A,))
ok("si la base dice que ya esta tomado, se respeta", e == {A: "rejected"} and av == [1], (e, av))
e, av, _ = corre([{"user_id": A, "uid": "abc"}, {"user_id": D, "uid": "333333", "status": "rejected"}], {}, {"333333": True})
ok("un UID que no es un numero no pasa, y lo rechazado no se toca", e == {A: "pending", D: "rejected"}, e)
e, av, _ = corre([{"user_id": A, "uid": "111111"}], {}, {"111111": True}, base=500)
ok("si no se puede leer la base, no sigue (el volumen no se calcula a ciegas)", e.get("_salida") == 1 and e[A] == "pending", e)

filas = [{"user_id": A, "uid": "111111", "status": "connected"}, {"user_id": B, "uid": "111111", "status": "connected"}, {"user_id": D, "uid": "444444", "status": "connected"}]
C.requests.get = lambda url, **_: Resp(200, filas if url.endswith("connections") else [{"user_id": A, "uid": "111111"}])
ok("la Bitacora solo copia operaciones a la cuenta comprobada", [f["user_id"] for f in J._fetch_connected()] == [A])
print(f"{bien} bien, {mal} mal")
sys.exit(1 if mal else 0)
