"""
Actualizacion diaria del costo base institucional de Bitcoin (solo empresas con BTC en su
balance corporativo - Fase 1 del indicador "Costo Base Institucional"; los ETFs spot quedan
para una Fase 2 aparte).

Fuente: API publica de CoinGecko (Public Treasury). Reconstruye el historico completo en cada
corrida (no solo "los ultimos dias"): la API gratuita no permite pedir solo lo nuevo, y repetir
todo el calculo cada dia es mas simple y se autocorrige si CoinGecko ajusta datos retroactivos.

Pasos:
  1. companies/public_treasury/bitcoin -> lista de empresas con total_holdings y
     total_entry_value_usd (filtra las que no reportan costo base) y las ordena por tenencia.
  2. entities/list -> mapa symbol -> entity_id (CoinGecko no expone el entity_id en el paso 1).
  3. Para las N empresas con mas BTC: public_treasury/{entity_id}/transaction_history
     (coin_ids=bitcoin, per_page=250 cabe en una sola pagina gratuita para cualquier empresa
     del top, incluida Strategy con ~120 transacciones) -> lista de transacciones.
  4. OJO: average_entry_value_usd de cada transaccion NO es el costo base acumulado de la
     empresa a esa fecha - es el precio pagado en ESA transaccion puntual (confirmado con datos
     reales: Strategy mostraba saltos de +50% en ese campo con apenas +1% mas BTC, algo
     imposible para un promedio acumulado real). Por eso se reconstruye el costo base propio
     igual que el VWAC de los ETFs: por cada transaccion, holding_net_change es cuanto BTC
     compro/vendio y average_entry_value_usd el precio de esa compra/venta puntual.
  5. Para cada dia (desde la primera transaccion encontrada hasta hoy) se arrastra el ultimo
     valor conocido de cada empresa (forward-fill) y se agrega:
       total_btc_held      = suma del BTC acumulado de todas las empresas ese dia
       avg_cost_basis_usd  = promedio ponderado por BTC entre las empresas
       cost_basis_std_usd  = desviacion estandar ponderada por BTC de los precios de entrada que
                             componen el balance actual (var = sqcost/btc - avg^2, acumulando
                             sqcost = suma(qty*precio^2) igual que btc/cost) - alimenta la banda
                             Upper/Lower del lado del cliente. OJO: esto mide que tan dispersos
                             estan los precios de compra que componen el costo base, NO cuanto se
                             aleja el precio de BTC de ese costo base (esa era la version vieja,
                             basada en el ratio btc/blendedCost - quedaba desproporcionada porque
                             mide volatilidad de precio de BTC, no dispersion real del costo base)

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
"""

import os
import re
import sys
import time
import logging
from datetime import date, timedelta, datetime, timezone

import requests

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("update_treasury_cost_basis_daily")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TABLE = "treasury_cost_basis_daily"

# Mismo API key "Demo" de CoinGecko que ya se usa del lado del cliente en index.html (es publico,
# no requiere mantenerlo en secreto - CoinGecko lo trata como identificador de tasa de uso, no
# como credencial).
COINGECKO_API_KEY = "CG-B17Pfy5LygHBnhQCoxkh2U2W"
CG_BASE = "https://api.coingecko.com/api/v3"
TOP_N_COMPANIES = 20
REQUEST_SLEEP_SECONDS = 1.5


def cg_get(path: str, params: dict | None = None) -> dict:
    params = dict(params or {})
    params["x_cg_demo_api_key"] = COINGECKO_API_KEY
    resp = requests.get(f"{CG_BASE}/{path}", params=params, timeout=30)
    if resp.status_code != 200:
        raise RuntimeError(f"CoinGecko respondio {resp.status_code} en {path}: {resp.text[:300]}")
    return resp.json()


def fetch_top_companies() -> list[dict]:
    data = cg_get("companies/public_treasury/bitcoin")
    companies = [
        c for c in data.get("companies", [])
        if c.get("total_entry_value_usd") and c.get("total_holdings")
    ]
    companies.sort(key=lambda c: c["total_holdings"], reverse=True)
    return companies[:TOP_N_COMPANIES]


def normalize_symbol(symbol: str) -> str:
    # companies/public_treasury/bitcoin devuelve tickers tipo "MSTR.US"/"3350.T"/"SWC.L" (con
    # sufijo de bolsa) mientras que entities/list los da "pelados" (solo "MSTR") - sin esto casi
    # ninguna empresa calza (confirmado al correr el robot: 14 de 20 quedaban sin entity_id)
    return (symbol or "").strip().upper().split(".")[0]


_NAME_SUFFIXES = (" inc", " corp", " corporation", " co", " ltd", " plc", " group",
                   " holdings", " holding", " technologies", " technology", " llc", " sa", " ag")


def normalize_name(name: str) -> str:
    n = (name or "").lower()
    n = re.sub(r"[^a-z0-9 ]", "", n)
    for suf in _NAME_SUFFIXES:
        if n.endswith(suf):
            n = n[: -len(suf)]
    return n.strip()


def fetch_entity_id_map() -> tuple[dict, dict]:
    # entities/list no tiene filtro por nombre/simbolo - hay que paginarlo entero. La primera
    # corrida real (con el per_page=100 por defecto) mostro que entities/list no viene ordenado
    # por tenencia/relevancia (la entidad #1 era "333D", una desconocida) sino aparentemente por
    # id alfabetico - con eso Strategy/Tesla (que empiezan tarde en el alfabeto) quedaban fuera
    # de las primeras 100. page>1 esta bloqueado para el plan gratuito en transaction_history,
    # pero no hay esa restriccion documentada para entities/list, así que se pagina hasta que
    # una pagina salga vacia o falle (en cuyo caso nos quedamos con lo ya conseguido)
    entities = []
    for page in range(1, 11):
        try:
            raw = cg_get("entities/list", {"per_page": 250, "page": page})
        except RuntimeError as err:
            log.warning(f"entities/list pagina {page} fallo (probablemente limite del plan gratis): {err}")
            break
        batch = raw if isinstance(raw, list) else raw.get("entities", raw.get("data", []))
        if not batch:
            break
        entities.extend(batch)
        if len(batch) < 250:
            break
        time.sleep(REQUEST_SLEEP_SECONDS)

    by_symbol, by_name = {}, {}
    for e in entities:
        entity_id = e.get("entity_id") or e.get("id")
        if not entity_id:
            continue
        symbol = normalize_symbol(e.get("symbol") or "")
        if symbol and symbol not in by_symbol:
            by_symbol[symbol] = entity_id
        name = normalize_name(e.get("name") or "")
        if name and name not in by_name:
            by_name[name] = entity_id
    log.info(f"entities/list: {len(entities)} entidades en total, {len(by_symbol)} con symbol, {len(by_name)} con name")
    return by_symbol, by_name


def fetch_transaction_history(entity_id: str) -> list[dict]:
    data = cg_get(
        f"public_treasury/{entity_id}/transaction_history",
        {"coin_ids": "bitcoin", "per_page": 250},
    )
    txs = data.get("transactions", data) if isinstance(data, dict) else data
    if not isinstance(txs, list):
        return []
    return txs


COVERAGE_START = date(2020, 8, 1)  # CoinGecko documenta historico desde agosto 2020


def parse_tx_date(raw) -> str | None:
    if raw is None or raw == "":
        return None
    try:
        if isinstance(raw, (int, float)):
            # transaction_history da "date" como epoch en MILISEGUNDOS (confirmado con un
            # ejemplo real: 1791158400000 = oct-2026) y no como texto ISO - es lo contrario de
            # lo que se asumió al principio, y la razón por la que ninguna transacción pasaba
            ms = raw if raw > 1e12 else raw * 1000  # por si algún día viniera en segundos
            d = datetime.fromtimestamp(ms / 1000, tz=timezone.utc).date()
        else:
            d = date.fromisoformat(str(raw)[:10])
    except (ValueError, OverflowError, OSError):
        return None
    # defensa contra fechas basura del API (sentinelas o fechas futuras) que de otro modo arman
    # un rango de dias absurdo en el forward-fill (ya paso una vez: una sola fecha mala produjo
    # "90323 dias actualizados")
    today = datetime.now(timezone.utc).date()
    if d < COVERAGE_START or d > today:
        return None
    return d.isoformat()


MIN_SANE_PRICE = 100       # un average_entry_value_usd por debajo de esto es dato corrupto, no un
MAX_SANE_PRICE = 1_000_000  # precio real de BTC - sin este filtro, una sola transaccion con
                             # avg_cost en 0 (visto en los datos reales) arrastra el promedio
                             # ponderado completo hacia abajo el dia que esa empresa pesa fuerte


def build_company_series(txs: list[dict]) -> list[tuple]:
    # average_entry_value_usd es el precio de ESA transaccion puntual, no el costo base
    # acumulado de la empresa (ver punto 4 del docstring) - se reconstruye el propio costo
    # base con VWAC, exactamente igual que compute_etf_daily_rows del script de ETFs:
    # cada transaccion es una compra (holding_net_change > 0) o una venta (< 0) a su propio
    # precio, y se acumula btc/costo dia a dia en vez de confiar en holding_balance/
    # average_entry_value_usd como si ya fueran el estado acumulado.
    # tambien se acumula sqcost = suma(qty*precio^2) de las monedas que siguen en balance, igual
    # que en el script de ETFs: var = sqcost/btc - avg^2 da la varianza real (ponderada por BTC)
    # de los precios de entrada que componen el balance actual de la empresa a esa fecha.
    parsed = []
    for tx in txs:
        d = parse_tx_date(tx.get("date"))
        net_change = tx.get("holding_net_change")
        price = tx.get("average_entry_value_usd")
        if d is None or net_change is None or price is None:
            continue
        net_change = float(net_change)
        price = float(price)
        if net_change == 0 or not (MIN_SANE_PRICE <= price <= MAX_SANE_PRICE):
            continue
        parsed.append((d, net_change, price))
    parsed.sort(key=lambda r: r[0])

    by_date: dict[str, list[tuple]] = {}
    for d, net_change, price in parsed:
        by_date.setdefault(d, []).append((net_change, price))

    series = []
    btc, cost, sqcost = 0.0, 0.0, 0.0
    for d in sorted(by_date):
        for net_change, price in by_date[d]:
            if net_change > 0:
                btc += net_change
                cost += net_change * price
                sqcost += net_change * price * price
            elif btc > 0:
                btc_out = min(-net_change, btc)
                avg = cost / btc
                avgsq = sqcost / btc
                cost -= btc_out * avg
                sqcost -= btc_out * avgsq
                btc -= btc_out
        if btc > 0:
            series.append((d, btc, cost, sqcost))
    return series


def delete_rows_outside(desde: str, hasta: str):
    # la tabla la llena solo este robot y se reconstruye completa cada corrida (un dia por fila, sin huecos): lo que
    # quede por fuera del rango es de una corrida vieja con datos malos (una vez dejo 90323 dias de basura)
    url = f"{SUPABASE_URL}/rest/v1/{TABLE}?or=(date.lt.{desde},date.gt.{hasta})"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Prefer": "return=minimal",
    }
    resp = requests.delete(url, headers=headers, timeout=60)
    if resp.status_code >= 300:
        raise RuntimeError(f"Supabase (delete) respondio {resp.status_code}: {resp.text[:500]}")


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
    BATCH = 2000
    for i in range(0, len(rows), BATCH):
        batch = rows[i:i + BATCH]
        resp = requests.post(url, json=batch, headers=headers, timeout=60)
        if resp.status_code >= 300:
            raise RuntimeError(f"Supabase respondio {resp.status_code}: {resp.text[:500]}")


def main():
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)

    companies = fetch_top_companies()
    log.info(f"{len(companies)} empresas candidatas (top {TOP_N_COMPANIES} por tenencia con costo base reportado)")

    entity_by_symbol, entity_by_name = fetch_entity_id_map()
    time.sleep(REQUEST_SLEEP_SECONDS)

    company_series = {}  # name -> [(date, balance, avg_cost), ...]
    for c in companies:
        symbol = normalize_symbol(c.get("symbol") or "")
        entity_id = entity_by_symbol.get(symbol) or entity_by_name.get(normalize_name(c.get("name") or ""))
        if not entity_id:
            log.warning(f"Sin entity_id para {c.get('name')} ({c.get('symbol')}) - se omite")
            continue
        try:
            txs = fetch_transaction_history(entity_id)
        except RuntimeError as err:
            log.warning(f"Fallo transaction_history de {c.get('name')} ({entity_id}): {err}")
            continue
        series = build_company_series(txs)
        if series:
            company_series[c["name"]] = series
        time.sleep(REQUEST_SLEEP_SECONDS)

    if not company_series:
        log.error("No se pudo construir ninguna serie de empresas - no se actualiza Supabase")
        sys.exit(1)

    first_dates = [series[0][0] for series in company_series.values()]
    start = min(date.fromisoformat(d) for d in first_dates)
    today = datetime.now(timezone.utc).date()

    # puntero de forward-fill por empresa: indice del ultimo elemento <= dia actual
    pointers = {name: -1 for name in company_series}
    last_known = {name: (0.0, 0.0, 0.0) for name in company_series}  # (btc, cost, sqcost)

    rows = []
    d = start
    while d <= today:
        iso = d.isoformat()
        total_btc = 0.0
        total_cost = 0.0
        total_sqcost = 0.0
        for name, series in company_series.items():
            idx = pointers[name]
            while idx + 1 < len(series) and series[idx + 1][0] <= iso:
                idx += 1
                last_known[name] = (series[idx][1], series[idx][2], series[idx][3])
            pointers[name] = idx
            if idx >= 0:
                balance, cost, sqcost = last_known[name]
                total_btc += balance
                total_cost += cost
                total_sqcost += sqcost
        if total_btc > 0:
            avg = total_cost / total_btc
            variance = max(total_sqcost / total_btc - avg * avg, 0.0)
            rows.append({
                "date": iso,
                "total_btc_held": round(total_btc, 4),
                "avg_cost_basis_usd": round(avg, 2),
                "cost_basis_std_usd": round(variance ** 0.5, 2),
            })
        d += timedelta(days=1)

    # diagnostico de sanidad: aporte final de cada empresa y rango del costo base agregado -
    # permite confirmar desde el log que ninguna empresa quedo con cifras absurdas, sin tener
    # que consultar Supabase directamente
    for name in sorted(company_series, key=lambda n: last_known[n][0], reverse=True):
        balance, cost, sqcost = last_known[name]
        avg_cost = cost / balance if balance > 0 else 0
        log.info(f"  {name}: {balance:,.0f} BTC @ ${avg_cost:,.0f} costo base")
    if rows:
        costs = [r["avg_cost_basis_usd"] for r in rows]
        log.info(f"avg_cost_basis_usd en el historico: min=${min(costs):,.0f} max=${max(costs):,.0f} hoy=${costs[-1]:,.0f}")
        log.info(f"cost_basis_std_usd hoy: ${rows[-1]['cost_basis_std_usd']:,.0f} ({rows[-1]['cost_basis_std_usd'] / rows[-1]['avg_cost_basis_usd'] * 100:.1f}% del costo base)")

    # primero sube lo nuevo y despues borra lo que quede por fuera del rango: asi la tabla nunca queda vacia a la mitad, y
    # se van tambien las filas basura con fechas anteriores a 1900 (el filtro viejo empezaba en 1900 y no las veia)
    upsert_rows(rows)
    delete_rows_outside(rows[0]["date"], rows[-1]["date"])
    log.info(f"{len(rows)} dias actualizados a partir de {len(company_series)} empresas")


if __name__ == "__main__":
    main()
