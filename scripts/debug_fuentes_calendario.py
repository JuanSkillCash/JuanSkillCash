"""TEMPORAL: que fuentes del calendario y de Pulso de Fondo responden desde GitHub. Solo lee."""
import os
import re
import time

import requests

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
H = {"User-Agent": UA, "Accept": "application/json, text/plain, */*", "Accept-Language": "en-US,en;q=0.9"}
K = os.environ.get("FRED_API_KEY", "")


def pide(nombre, url, **k):
    t = time.time()
    try:
        r = requests.get(url, headers=H, timeout=20, **k)
        print(f"\n## {nombre}: {r.status_code} {len(r.content)} bytes {time.time()-t:.1f}s {r.headers.get('content-type')}")
        return r
    except requests.RequestException as e:
        print(f"\n## {nombre}: ERROR {type(e).__name__}")


for d in ("2026-12-23", "2026-12-24", "2026-12-29", "2026-12-31"):
    r = pide(f"nasdaq {d}", f"https://api.nasdaq.com/api/calendar/economicevents?date={d}")
    if r is not None and r.ok:
        try:
            for f in [x for x in ((r.json().get("data") or {}).get("rows") or []) if x.get("country") == "United States"][:12]:
                print("  ", f.get("gmt"), f.get("eventName"), "| a", f.get("actual"), "| c", f.get("consensus"), "| p", f.get("previous"))
        except ValueError:
            print("  no es JSON:", r.text[:120])

for s in ("thisweek", "nextweek"):
    r = pide(f"forexfactory {s}", f"https://nfs.faireconomy.media/ff_calendar_{s}.json")
    if r is not None and r.ok:
        us = [x for x in r.json() if x.get("country") == "USD"]
        print("  EE.UU.:", len(us), us[:2], us[-1:] and us[-1]["date"])

r = pide("fred releases/dates", "https://api.stlouisfed.org/fred/releases/dates", params={
    "api_key": K, "file_type": "json", "realtime_start": "2026-12-28", "realtime_end": "2027-01-10",
    "include_release_dates_with_no_data": "true", "limit": 1000, "sort_order": "asc"})
if r is not None and r.ok:
    por = {}
    for x in r.json()["release_dates"]:
        por.setdefault((x["release_id"], x["release_name"]), []).append(x["date"][5:])
    for (i, n), f in sorted(por.items()):
        if len(f) < 5:
            print("  ", i, n, f)

for n, u, pat in (
    ("conference board", "https://www.conference-board.org/topics/consumer-confidence", r"[^.<>]{0,160}\(1985=100\)[^.<>]{0,120}\.?\d?[^<>]{0,160}"),
    ("richmond fed", "https://www.richmondfed.org/region_communities/regional_data_analysis/surveys/manufacturing", r"composite[^<]{0,300}"),
    ("eia petroleo", "https://ir.eia.gov/wpsr/table1.csv", r"Commercial[^\n]{0,160}"),
    ("eia gas", "https://ir.eia.gov/ngs/ngs.html", r"Working gas in storage[^<]{0,240}"),
    ("bea pib", "https://www.bea.gov/data/gdp/gross-domestic-product", r"Real gross domestic product[^<]{0,260}"),
    ("bea ingresos", "https://www.bea.gov/data/income-saving/personal-income", r"Personal income (?:increased|decreased)[^<]{0,300}"),
    ("censo indicadores", "https://www.census.gov/economic-indicators/", r"New Home Sales[^\n]{0,200}"),
):
    r = pide(n, u)
    if r is not None and r.ok:
        t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", r.text)) if "html" in (r.headers.get("content-type") or "") else r.text
        for m in list(re.finditer(pat, t))[:2]:
            print("  ", m.group(0)[:360])

for c in ("difficulty", "transaction-fees", "market-price"):
    r = pide("blockchain.info " + c, f"https://api.blockchain.info/charts/{c}", params={"timespan": "30days", "format": "json", "sampled": "false"})
    if r is not None and r.ok:
        v = r.json().get("values", [])
        print("  ", [(time.strftime("%m-%d", time.gmtime(x["x"])), x["y"]) for x in v[-4:]])
r = pide("mempool dificultad", "https://mempool.space/api/v1/mining/difficulty-adjustments/3m")
if r is not None and r.ok:
    print("  ", r.json()[:3])
r = pide("mempool comisiones", "https://mempool.space/api/v1/mining/blocks/fees/1m")
if r is not None and r.ok:
    print("  ", len(r.json()), r.json()[:1], r.json()[-2:])
for m in ("PriceUSD", "FeeTotNtv", "HashRate", "BlkCnt"):
    r = pide("coinmetrics " + m, "https://community-api.coinmetrics.io/v4/timeseries/asset-metrics", params={"assets": "btc", "metrics": m, "frequency": "1d", "start_time": "2026-12-08", "page_size": 100})
    if r is not None:
        print("  ", [(x["time"][5:10], x.get(m)) for x in r.json().get("data", [])[-3:]] if r.ok else r.text[:160])
