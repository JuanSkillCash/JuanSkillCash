"""TEMPORAL: que fuentes del calendario responden desde GitHub. Solo lee."""
import os
import re
from concurrent.futures import ThreadPoolExecutor

import requests

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
H = {"User-Agent": UA, "Accept": "text/html,application/json,*/*", "Accept-Language": "en-US,en;q=0.9"}
K = os.environ.get("FRED_API_KEY", "")


def pagina(d):
    n, u, pat, crudo = d
    try:
        r = requests.get(u, headers=H, timeout=15)
        t = r.text if crudo else re.sub(r"\s+", " ", re.sub(r"<(script|style)[\s\S]*?</\1>|<[^>]+>", " ", r.text))
        h = [m.group(0) for m in list(re.finditer(pat, t, re.I))[:4]]
        return f"## {n}: {r.status_code} {len(r.content)}b {r.url[-60:]}\n   " + "\n   ".join(h)
    except requests.RequestException as e:
        return f"## {n}: ERROR {type(e).__name__}"


PAG = [
    ("BEA comunicado ingresos oct", "https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026", r"From the preceding month.{0,500}|Excluding food and energy.{0,200}", False),
    ("BEA comunicado PIB 2a", "https://www.bea.gov/news/2026/gdp-second-estimate-3rd-quarter-2026", r"price index.{0,250}", False),
    ("BEA PIB portada", "https://www.bea.gov/data/gdp/gross-domestic-product", r"Real gross domestic product.{0,300}|according to the .{0,60}", False),
    ("BEA enlaces", "https://www.bea.gov/data/gdp/gross-domestic-product", r'href="(/news/20[^"]+)"', True),
    ("BEA enlaces ingresos", "https://www.bea.gov/data/income-saving/personal-income", r'href="(/news/20[^"]+)"', True),
    ("Fed dic crudo", "https://www.federalreserve.gov/newsevents/2026-december.htm", r"[\s\S]{900}Meeting of December[\s\S]{500}", True),
    ("Fed ene", "https://www.federalreserve.gov/newsevents/2027-january.htm", r"FOMC.{0,300}", False),
    ("Fed json", "https://www.federalreserve.gov/json/calendar.json", r".{0,10}2026-12.{0,900}", True),
    ("PRN ISM", "https://www.prnewswire.com/news/institute-for-supply-management/", r"[^<>]{0,20}PMI[^<>]{0,90}Report[^<>]{0,30}", True),
    ("Michigan", "https://www.sca.isr.umich.edu/", r"(?:Preliminary|Final) Results.{0,300}", False),
    ("Richmond servicios", "https://www.richmondfed.org/region_communities/regional_data_analysis/surveys/manufacturing", r"composite manufacturing index.{0,60}", False),
    ("EIA gas", "https://ir.eia.gov/ngs/ngs.html", r"Working gas in storage was.{0,200}", False),
    ("Chicago PMI", "https://www.ism-chicago.org/", r"Barometer.{0,200}", False),
    ("NAR pendientes", "https://www.nar.realtor/research-and-statistics/housing-statistics/pending-home-sales", r"[Pp]ending home sales.{0,200}", False),
]
with ThreadPoolExecutor(8) as ex:
    for x in ex.map(pagina, PAG):
        print(x[:2600])
for s in ("GDPCTPI", "CPIAUCSL", "ADPWNUSNERSA", "AITGCBS", "BOPGTB", "HSN1F"):
    r = requests.get("https://api.stlouisfed.org/fred/series/observations", params={"api_key": K, "file_type": "json", "series_id": s, "sort_order": "desc", "limit": 5}, timeout=20)
    v = [(o["date"], o["value"]) for o in r.json().get("observations", [])] if r.ok else r.status_code
    print("SERIE", s, v, round(((float(v[0][1]) / float(v[1][1])) ** 4 - 1) * 100, 2) if r.ok and s == "GDPCTPI" else "")
