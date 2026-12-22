"""
Respaldo UNICO (correr una sola vez a mano) del historico COMPLETO de los
indicadores macro que no estan en FRED, via TradingView (velas_tv.py) - mismo
mecanismo que ya usa este repo para CRYPTOCAP:BTC.D, ETH.D, etc.

Simbolos que trae:
    TVC:DXY              -> DXY (Indice del Dolar que usa el mercado)
    ECONOMICS:USBCOI     -> ISM Manufacturing PMI

(ISM Services PMI quedo pendiente: se probaron 8 variantes de simbolo en vivo,
ninguna funciono - agregar de vuelta en cuanto se confirme el correcto)

Estos dos ultimos son simbolos de "calendario economico" de TradingView, no
un precio que se negocia - TradingView los trae igual como una serie de velas
(con open=high=low=close=el valor publicado ese mes), asi que solo se guarda
el "close" como el valor real del indicador.

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY

Uso (una sola vez, desde tu maquina o donde tengas acceso a internet):
    export SUPABASE_URL="https://xxxxx.supabase.co"
    export SUPABASE_SERVICE_ROLE_KEY="eyJ..."
    pip install websocket-client requests
    python scripts/backfill_macro_tv.py
"""

import os
import sys
import logging

import requests

from velas_tv import trae_diarias

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("backfill_macro_tv")

MACRO_TV_SYMBOLS = [
    {"exchange": "TVC", "symbol": "DXY"},
    {"exchange": "ECONOMICS", "symbol": "USBCOI"},  # ISM Manufacturing PMI
]
N_BARS_FULL_HISTORY = 5000

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TABLE = "macro_tv_history"
BATCH_SIZE = 1000


def upsert_rows(rows: list[dict]):
    if not rows:
        return
    url = f"{SUPABASE_URL}/rest/v1/{TABLE}?on_conflict=symbol,datetime"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    for i in range(0, len(rows), BATCH_SIZE):
        batch = rows[i:i + BATCH_SIZE]
        resp = requests.post(url, json=batch, headers=headers, timeout=30)
        if resp.status_code >= 300:
            raise RuntimeError(f"Supabase respondio {resp.status_code}: {resp.text}")


def main():
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)

    ok, failed = [], []
    for item in MACRO_TV_SYMBOLS:
        symbol_full = f"{item['exchange']}:{item['symbol']}"
        try:
            velas = trae_diarias(item["exchange"], item["symbol"], N_BARS_FULL_HISTORY)
            rows = [{"symbol": symbol_full, "datetime": v["datetime"], "value": v["close"]} for v in velas]
            upsert_rows(rows)
            ok.append((symbol_full, len(rows)))
            log.info(f"{symbol_full}: {len(rows)} datos respaldados")
        except Exception as e:
            failed.append((symbol_full, str(e)))
            log.error(f"{symbol_full}: FALLO -> {e}")

    print("\n=== Resumen ===")
    for s, n in ok:
        print(f"OK   {s}: {n} datos")
    for s, err in failed:
        print(f"FAIL {s}: {err}")

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
