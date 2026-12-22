"""
Actualizacion diaria de los insumos de "Costo de Produccion" en Supabase - ver
backfill_cost_of_production.py para el detalle de las fuentes y por que nunca se le pide
DiffMean a Coin Metrics.

Vuelve a pedir la serie COMPLETA cada vez (no solo "los ultimos dias"): son llamadas baratas y asi se
corrige cualquier ajuste retroactivo sin mantener un estado de "ultima fecha sincronizada" aparte.

Fuentes (22-dic-2026: blockchain.info se quedo sin datos nuevos desde el 8-dic y el robot seguia "en verde"):
  - dificultad: blockchain.info; los dias que falten, mempool.space (la dificultad solo cambia cada 2016 bloques)
  - comisiones y precio: blockchain.info; los dias que falten, Coin Metrics
  - bloques minados: Coin Metrics
Si una fuente falla se sigue con las demas. NUNCA se manda una columna vacia: un hueco de la fuente no borra lo que ya
estaba guardado. Si algun dato queda atrasado mas de DIAS_MAX, el robot termina en error para que se note.

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
"""

import os
import sys
import logging
from datetime import date, datetime, timedelta, timezone

import requests

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("update_cost_of_production_daily")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TABLE = "cost_of_production_history"
DIAS_MAX = 3


def fetch_blockchain_info_chart(chart_name: str) -> dict:
    resp = requests.get(
        f"https://api.blockchain.info/charts/{chart_name}",
        params={"timespan": "all", "format": "json", "sampled": "false"},
        timeout=60,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"blockchain.info respondio {resp.status_code} para {chart_name}: {resp.text[:300]}")
    out = {}
    for row in resp.json().get("values", []):
        d = datetime.fromtimestamp(row["x"], timezone.utc).date().isoformat()
        v = row["y"]
        if chart_name == "difficulty" and v == 0.0:
            continue
        out[d] = v
    return out


def fetch_coinmetrics(metric: str) -> dict:
    out = {}
    url = "https://community-api.coinmetrics.io/v4/timeseries/asset-metrics"
    params = {"assets": "btc", "metrics": metric, "frequency": "1d", "start_time": "2009-01-01", "page_size": 10000}
    while url:
        resp = requests.get(url, params=params, timeout=60)
        if resp.status_code != 200:
            raise RuntimeError(f"Coin Metrics respondio {resp.status_code} para {metric}: {resp.text[:300]}")
        payload = resp.json()
        for row in payload.get("data", []):
            if row.get(metric) is not None:
                out[row["time"][:10]] = float(row[metric])
        url = payload.get("next_page_url")
        params = None
    return out


def dificultad_por_dia(ajustes: list, hoy: date) -> dict:
    """ajustes de mempool.space: [[unix, altura, dificultad, cambio], ...]. Un valor por dia, desde el dia SIGUIENTE a cada
    ajuste (el dia del ajuste tiene las dos dificultades) hasta ayer."""
    ajustes = sorted((datetime.fromtimestamp(a[0], timezone.utc).date(), float(a[2])) for a in ajustes)
    out = {}
    for i, (desde, valor) in enumerate(ajustes):
        hasta = ajustes[i + 1][0] if i + 1 < len(ajustes) else hoy - timedelta(days=1)
        d = desde + timedelta(days=1)
        while d <= hasta:
            out[d.isoformat()] = valor
            d += timedelta(days=1)
    return out


def fetch_mempool_difficulty() -> dict:
    resp = requests.get("https://mempool.space/api/v1/mining/difficulty-adjustments/1y", timeout=60)
    if resp.status_code != 200:
        raise RuntimeError(f"mempool.space respondio {resp.status_code}: {resp.text[:300]}")
    return dificultad_por_dia(resp.json(), datetime.now(timezone.utc).date())


def combina(*series: dict) -> dict:
    """La primera manda; las siguientes solo llenan los dias POSTERIORES a su ultimo dato (no mezcla fuentes en el pasado)."""
    out = {}
    for s in series:
        ultimo = max(out, default="")
        out.update({d: v for d, v in s.items() if d > ultimo and v is not None})
    return out


def intenta(nombre: str, fn, *args) -> dict:
    try:
        r = fn(*args)
        log.info(f"{nombre}: {len(r)} dias, ultimo {max(r, default='ninguno')}")
        return r
    except (requests.RequestException, RuntimeError, ValueError, KeyError) as e:
        log.warning(f"{nombre}: fallo ({e})")
        return {}


def arma_filas(columnas: dict) -> list[dict]:
    """{columna: {fecha: valor}} -> filas SIN las columnas que no tienen dato ese dia."""
    fechas = sorted(set().union(*columnas.values()))
    return [{"date": d, **{c: s[d] for c, s in columnas.items() if d in s}} for d in fechas]


def upsert_rows(rows: list[dict]):
    if not rows:
        return
    url = f"{SUPABASE_URL}/rest/v1/{TABLE}?on_conflict=date"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    # Supabase exige las mismas columnas en todas las filas de un envio: se agrupan por las que traen
    grupos = {}
    for r in rows:
        grupos.setdefault(tuple(r), []).append(r)
    BATCH = 2000
    for grupo in grupos.values():
        for i in range(0, len(grupo), BATCH):
            resp = requests.post(url, json=grupo[i:i + BATCH], headers=headers, timeout=60)
            if resp.status_code >= 300:
                raise RuntimeError(f"Supabase respondio {resp.status_code}: {resp.text[:500]}")


def main():
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)

    bi, cm = fetch_blockchain_info_chart, fetch_coinmetrics
    columnas = {
        "difficulty": combina(intenta("dificultad (blockchain.info)", bi, "difficulty"),
                              intenta("dificultad (mempool.space)", fetch_mempool_difficulty)),
        "fees_btc": combina(intenta("comisiones (blockchain.info)", bi, "transaction-fees"),
                            intenta("comisiones (Coin Metrics)", cm, "FeeTotNtv")),
        "blocks_mined": intenta("bloques (Coin Metrics)", cm, "BlkCnt"),
        "price_usd": combina(intenta("precio (blockchain.info)", bi, "market-price"),
                             intenta("precio (Coin Metrics)", cm, "PriceUSD")),
    }
    rows = arma_filas(columnas) if any(columnas.values()) else []
    upsert_rows(rows)
    log.info(f"{len(rows)} dias actualizados")

    limite = (datetime.now(timezone.utc).date() - timedelta(days=DIAS_MAX)).isoformat()
    viejas = [f"{c} (ultimo {max(s, default='ninguno')})" for c, s in columnas.items() if max(s, default="") < limite]
    if viejas:
        log.error("Datos atrasados: " + ", ".join(viejas))
        sys.exit(1)


if __name__ == "__main__":
    main()
