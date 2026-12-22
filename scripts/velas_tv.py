"""
Velas diarias de TradingView para los robots de este repo (CRYPTOCAP, DXY, PMI, VIX).

Reemplaza a la libreria externa "tvDatafeed" (22-dic-2026): se instalaba directo desde el GitHub de otra
persona, ese repositorio dejo de estar disponible el 4-dic-2026 y todos los robots que la usaban se
quedaron parados 18 dias. Esto es codigo propio y solo necesita "websocket-client" (PyPI).

    from velas_tv import trae_diarias
    velas = trae_diarias("CRYPTOCAP", "BTC.D", 60, max_dias=3)
    # [{"datetime": "2026-12-21T00:00:00", "open": .., "high": .., "low": .., "close": .., "volume": ..}, ...]

"datetime" va en UTC y sin zona, IGUAL que lo guardaba la libreria anterior: es parte de la clave de las
tablas en Supabase, si cambia de forma se duplican las filas en vez de actualizarse.

No es una API oficial: si TradingView cambia algo puede volver a fallar. Por eso nunca devuelve datos a
medias: o la serie llega completa y al dia, o lanza VelasError y el robot sale en rojo.
"""

import json
import math
import random
import re
import string
import time
from datetime import datetime, timezone

URL = "wss://data.tradingview.com/socket.io/websocket"
ESPERA = 20       # segundos maximos para una serie completa
INTENTOS = 3
ERRORES = {"symbol_error", "series_error", "critical_error", "protocol_error"}


class VelasError(RuntimeError):
    pass


def _empaca(texto: str) -> str:
    return f"~m~{len(texto)}~m~{texto}"


def _desempaca(crudo: str) -> list[str]:
    """Un mensaje del servidor puede traer varios pegados: ~m~LARGO~m~CONTENIDO~m~LARGO~m~CONTENIDO..."""
    partes, i = [], 0
    while True:
        m = re.compile(r"~m~(\d+)~m~").match(crudo, i)
        if not m:
            return partes
        fin = m.end() + int(m.group(1))
        partes.append(crudo[m.end():fin])
        i = fin


def _conecta():
    import websocket  # websocket-client; aqui adentro para poder probar el resto sin tenerlo instalado
    return websocket.create_connection(URL, timeout=ESPERA)


def _a_velas(filas: list) -> list[dict]:
    velas = {}
    for f in filas:
        v = f.get("v") or []
        if len(v) < 5 or any(x is None or not math.isfinite(x) for x in v[:5]):
            continue
        cuando = datetime.fromtimestamp(int(v[0]), timezone.utc).replace(tzinfo=None).isoformat()
        vol = v[5] if len(v) > 5 and v[5] is not None and math.isfinite(v[5]) else 0.0  # los indices no traen volumen
        velas[cuando] = {"datetime": cuando, "open": float(v[1]), "high": float(v[2]), "low": float(v[3]), "close": float(v[4]), "volume": float(vol)}
    return [velas[k] for k in sorted(velas)]


def _una_vez(simbolo: str, n: int, conecta) -> list[dict]:
    ws = conecta()
    try:
        sesion = "cs_" + "".join(random.choices(string.ascii_lowercase, k=12))

        def manda(metodo, params):
            ws.send(_empaca(json.dumps({"m": metodo, "p": params}, separators=(",", ":"))))

        manda("set_auth_token", ["unauthorized_user_token"])
        manda("chart_create_session", [sesion, ""])
        manda("resolve_symbol", [sesion, "simbolo", "=" + json.dumps({"symbol": simbolo, "adjustment": "splits", "session": "regular"})])
        manda("create_series", [sesion, "serie", "s1", "simbolo", "1D", n])

        filas, limite = [], time.monotonic() + ESPERA
        while time.monotonic() < limite:
            for parte in _desempaca(ws.recv()):
                if parte.startswith("~h~"):  # latido: hay que devolverlo o corta la conexion
                    ws.send(_empaca(parte))
                    continue
                try:
                    msj = json.loads(parte)
                except ValueError:
                    continue
                metodo, params = msj.get("m"), msj.get("p") or []
                if metodo in ERRORES:
                    raise VelasError(f"{simbolo}: TradingView respondio {metodo} {json.dumps(params)[:200]}")
                if metodo == "timescale_update" and len(params) > 1:
                    filas += (params[1].get("serie") or {}).get("s") or []
                if metodo == "series_completed":
                    return _a_velas(filas)
        raise VelasError(f"{simbolo}: no termino de llegar en {ESPERA} s")
    finally:
        try:
            ws.close()
        except Exception:
            pass


def trae_diarias(exchange: str, symbol: str, n: int, max_dias: int | None = None, conecta=_conecta) -> list[dict]:
    """Ultimas n velas diarias, de la mas vieja a la mas nueva. max_dias: si la ultima vela es mas vieja que
    eso, es un error (para no dar por bueno un dato que se quedo quieto)."""
    simbolo, ultimo = f"{exchange}:{symbol}", None
    for intento in range(INTENTOS):
        if intento:
            time.sleep(3 * intento)
        try:
            velas = _una_vez(simbolo, n, conecta)
            if not velas:
                raise VelasError(f"{simbolo}: llego vacio")
            if max_dias is not None:
                edad = (datetime.now(timezone.utc).replace(tzinfo=None) - datetime.fromisoformat(velas[-1]["datetime"])).days
                if edad > max_dias:
                    raise VelasError(f"{simbolo}: la ultima vela es del {velas[-1]['datetime'][:10]} (hace {edad} dias)")
            return velas
        except Exception as e:  # corte de red, error del servidor...: se intenta otra vez
            ultimo = e
    raise ultimo if isinstance(ultimo, VelasError) else VelasError(f"{simbolo}: {type(ultimo).__name__}: {ultimo}")


if __name__ == "__main__":  # python scripts/velas_tv.py CRYPTOCAP:BTC.D 5  -> solo muestra, no guarda nada
    import sys
    for arg in (sys.argv[1:] or ["CRYPTOCAP:BTC.D"]):
        ex, sy = arg.split(":", 1)
        print(arg, *trae_diarias(ex, sy, 5), sep="\n  ")
