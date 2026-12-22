"""
Actualizacion diaria de DXY + PMI (Manufacturero y de Servicios) via
TradingView en Supabase - ver backfill_macro_tv.py para el detalle de que es
cada simbolo y por que se guardan asi.

Solo pide un margen de los ultimos dias (no todo el historico) para agarrar
el dato nuevo sin re-descargar todo cada vez.

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
"""

import os
import sys
import logging

import requests

from velas_tv import trae_diarias

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("update_macro_tv_daily")

MACRO_TV_SYMBOLS = [
    # max_dias: si el ultimo dato es mas viejo que esto, algo anda mal y el robot debe salir en rojo
    {"exchange": "TVC", "symbol": "DXY", "max_dias": 7},
    {"exchange": "ECONOMICS", "symbol": "USBCOI", "max_dias": 80},  # mensual
    # "ECONOMICS:USSPMI" (PMI de Servicios de EEUU) se quito de aqui: probado en vivo contra 8
    # variantes de simbolo distintas, todas vacias - no se encontro el correcto. Agregar de vuelta
    # en cuanto se confirme.
]
N_BARS_DAILY_UPDATE = 45  # margen de sobra: el PMI solo publica una vez al mes

# VIX: a diferencia de los de arriba (que van a su propia tabla macro_tv_history), este se guarda
# en fred_series_history con series_id=VIXCLS - la misma tabla/columna que ya lee el frontend -
# para no tener que tocar nada del lado del sitio. Antes este dato venia de FRED (cierre oficial,
# 1-2 dias de rezago); ahora viene del ultimo precio de TradingView, que se actualiza intradia.
VIX_TV_SYMBOL = {"exchange": "TVC", "symbol": "VIX"}
VIX_FRED_SERIES_ID = "VIXCLS"
FRED_TABLE = "fred_series_history"

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TABLE = "macro_tv_history"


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
    resp = requests.post(url, json=rows, headers=headers, timeout=30)
    if resp.status_code >= 300:
        raise RuntimeError(f"Supabase respondio {resp.status_code}: {resp.text}")


def upsert_fred_rows(rows: list[dict]):
    if not rows:
        return
    url = f"{SUPABASE_URL}/rest/v1/{FRED_TABLE}?on_conflict=series_id,date"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    resp = requests.post(url, json=rows, headers=headers, timeout=30)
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
            velas = trae_diarias(item["exchange"], item["symbol"], N_BARS_DAILY_UPDATE, max_dias=item["max_dias"])
            rows = [{"symbol": symbol_full, "datetime": v["datetime"], "value": v["close"]} for v in velas]
            upsert_rows(rows)
            ok.append((symbol_full, len(rows)))
            log.info(f"{symbol_full}: {len(rows)} datos subidos/actualizados, ultimo={rows[-1]['datetime'][:10]}")
        except Exception as e:
            failed.append((symbol_full, str(e)))
            log.error(f"{symbol_full}: FALLO -> {e}")

    vix_full = f"{VIX_TV_SYMBOL['exchange']}:{VIX_TV_SYMBOL['symbol']}"
    try:
        velas = trae_diarias(VIX_TV_SYMBOL["exchange"], VIX_TV_SYMBOL["symbol"], N_BARS_DAILY_UPDATE, max_dias=7)
        # dict: una sola fila por fecha (Supabase rechaza un envio con la misma clave dos veces)
        rows = list({v["datetime"][:10]: {"series_id": VIX_FRED_SERIES_ID, "date": v["datetime"][:10], "value": v["close"]} for v in velas}.values())
        upsert_fred_rows(rows)
        ultima_fecha = max((r["date"] for r in rows), default="(sin datos)")
        ok.append((vix_full, len(rows)))
        log.info(f"{vix_full}: {len(rows)} datos subidos/actualizados, ultima fecha={ultima_fecha}")
    except Exception as e:
        failed.append((vix_full, str(e)))
        log.error(f"{vix_full}: FALLO -> {e}")

    print("\n=== Resumen ===")
    for s, n in ok:
        print(f"OK   {s}: {n} datos")
    for s, err in failed:
        print(f"FAIL {s}: {err}")

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
