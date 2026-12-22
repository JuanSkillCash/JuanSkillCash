"""Avisos de subida/bajada del tiburon solo con permiso (sin red): python scripts/test_avisos_tiburon.py"""
import logging
import os
import sys

os.environ.update(SUPABASE_URL="http://x", SUPABASE_SERVICE_ROLE_KEY="x", TELEGRAM_BOT_TOKEN="x", BITUNIX_API_KEY="x", BITUNIX_API_SECRET="x")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import update_bitunix_volume as V  # noqa: E402

logging.disable(logging.CRITICAL)
bien = mal = 0


def ok(nombre, cond):
    global bien, mal
    bien, mal = bien + bool(cond), mal + (not cond)
    print(("ok    " if cond else "FALLA ") + nombre)


class Resp:
    def __init__(self, code, cuerpo):
        self.status_code, self._c, self.text = code, cuerpo, ""

    def json(self):
        return self._c


def corre(metas, codigo=200):
    """metas: {usuario: user_metadata}. Devuelve [(chat, texto)] de una subida, una subida de mes nuevo y una bajada por usuario."""
    salidas = []

    def get(url, **_):
        if "/auth/v1/admin/users/" in url:
            return Resp(codigo, {"user_metadata": metas[url.rsplit("/", 1)[1]]})
        return Resp(200, [{"user_id": u, "chat_id": u} for u in metas])

    V.requests.get = get
    V._send_telegram = lambda c, t: salidas.append((c, t))
    V._notify_promotions([{"user_id": u, "new_rank": "cazador", "volume_usd": 60000, "new_month": nm} for u in metas for nm in (False, True)])
    V._notify_demotions([{"user_id": u, "new_rank": "cria", "old_rank": "cazador", "next_month": "enero"} for u in metas])
    return salidas


ok("sin contestar: no se escribe", corre({"a": {}, "b": {"username": "x"}}) == [])
ok("dijo que no: no se escribe", corre({"a": {"aviso_tiburon": False}}) == [])
ok("el permiso de la racha no sirve para el tiburon", corre({"a": {"aviso_racha": True}}) == [])
r = corre({"a": {"aviso_tiburon": True}, "b": {"aviso_tiburon": False}, "c": {}})
ok("solo a quien dijo que si (2 subidas y 1 bajada)", [c for c, _ in r] == ["a"] * 3)
ok("los mensajes dicen como apagarlo", all("Para apagar este aviso" in t for _, t in r))
ok("si no se puede comprobar, no se escribe", corre({"a": {"aviso_tiburon": True}}, codigo=500) == [])
print(f"{bien} bien, {mal} mal")
sys.exit(1 if mal else 0)
