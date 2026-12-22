"""Pruebas del recordatorio de racha (sin red): python scripts/test_streak_reminder.py"""
import logging
import os
import sys
from datetime import datetime, timezone

os.environ.update(SUPABASE_URL="http://x", SUPABASE_SERVICE_ROLE_KEY="x", TELEGRAM_BOT_TOKEN="x")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import streak_reminder_telegram as R  # noqa: E402

logging.disable(logging.CRITICAL)
D = lambda *dias: {f"2026-12-{d:02d}" for d in dias}  # noqa: E731
VISITAS = {"peligro": D(19, 20, 21), "ya_entro": D(19, 20, 21, 22), "cortada": D(18, 19, 20), "corta": D(21)}
bien = mal = 0


def ok(nombre, cond):
    global bien, mal
    bien, mal = bien + bool(cond), mal + (not cond)
    print(("ok    " if cond else "FALLA ") + nombre)


class Resp:
    def __init__(self, code, cuerpo):
        self.status_code, self._c = code, cuerpo

    def json(self):
        return self._c


def corre(hora, permisos, falla=False, mirar=False):
    """permisos: {usuario: valor de aviso_racha}. Devuelve (salida, [a quien se le escribio], [textos])."""
    textos, chats = [], []

    class Reloj(datetime):
        @classmethod
        def now(cls, tz=None):
            return datetime(2026, 12, 22, hora, 5, tzinfo=timezone.utc)

    def get(url, **_):
        u = url.rsplit("/", 1)[1]
        if falla:
            return Resp(500, {})
        return Resp(200, {"id": u, "user_metadata": {"aviso_racha": permisos[u]} if u in permisos else {}})

    R.datetime = Reloj
    R.requests.get = get
    R._get_all = lambda t, p: ([{"user_id": u, "chat_id": u} for u in VISITAS] if "links" in t else
                               [{"user_id": u, "period_key": k} for u, s in VISITAS.items() for k in s])
    R._send = lambda c, t: (chats.append(c), textos.append(t)) and True
    return R.main(mirar), chats, textos


ok("nadie dijo que si: no se escribe a nadie", corre(21, {}) == (0, [], []))
ok("todos dijeron que no: a nadie", corre(21, dict.fromkeys(VISITAS, False)) == (0, [], []))
ok("solo a quien dijo que si", corre(21, {"peligro": True, "cortada": False})[1] == ["peligro"])
ok("con permiso de todos, solo a quien le toca", corre(21, dict.fromkeys(VISITAS, True))[1] == ["peligro", "cortada"])
ok("un valor raro no es permiso", corre(21, {"peligro": "true", "cortada": 1})[1] == [])
ok("si no se puede comprobar, no se escribe y sale en error", corre(21, dict.fromkeys(VISITAS, True), falla=True) == (1, [], []))
ok("fuera de hora no se escribe", all(corre(h, dict.fromkeys(VISITAS, True)) == (1, [], []) for h in (0, 2, 13, 19)))
ok("el mensaje dice como apagarlo", all("apagar" in t for t in corre(21, dict.fromkeys(VISITAS, True))[2]))
ok("--mirar no manda nada", corre(13, dict.fromkeys(VISITAS, True), mirar=True) == (0, [], []))
ok("--mirar se niega a la hora del aviso", corre(21, dict.fromkeys(VISITAS, True), mirar=True) == (1, [], []))
print(f"{bien} bien, {mal} mal")
sys.exit(1 if mal else 0)
