"""TEMPORAL: que fuentes del calendario responden desde GitHub. Solo lee."""
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor

import requests

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
H = {"User-Agent": UA, "Accept": "text/html,application/json,*/*", "Accept-Language": "en-US,en;q=0.9"}
K = os.environ.get("FRED_API_KEY", "")
F = "https://api.stlouisfed.org/fred/"


def fred(ruta, **p):
    for i in range(4):
        r = requests.get(F + ruta, params={"api_key": K, "file_type": "json", **p}, timeout=20)
        if r.status_code != 429:
            break
        time.sleep(2 + i * 3)
    return r.json() if r.ok else {"err": r.status_code}


def serie(s):
    a = fred("series", series_id=s).get("seriess") or [{}]
    o = fred("series/observations", series_id=s, sort_order="desc", limit=14).get("observations") or []
    rel = (fred("series/release", series_id=s).get("releases") or [{}])[0]
    v = [float(x["value"]) for x in o if x["value"] != "."]
    m = f"{(v[0]/v[1]-1)*100:.2f}%" if len(v) > 1 and v[1] else "-"
    y = f"{(v[0]/v[12]-1)*100:.2f}%" if len(v) > 12 and v[12] else "-"
    return f"{s:22} rel {rel.get('id')} {str(rel.get('name'))[:44]:44} | {o[0]['date'] if o else '-'} {v[:3]} m/m {m} a/a {y} | {a[0].get('units_short','?')} {a[0].get('frequency_short')} | act {a[0].get('last_updated')}"


def pagina(d):
    n, u, pat = d
    try:
        t0 = time.time()
        r = requests.get(u, headers=H, timeout=15)
        t = re.sub(r"\s+", " ", re.sub(r"<(script|style)[\s\S]*?</\1>|<[^>]+>", " ", r.text))
        h = [m.group(0)[:330] for m in list(re.finditer(pat, t, re.I))[:3]]
        return f"## {n}: {r.status_code} {len(r.content)}b {time.time()-t0:.1f}s\n   " + "\n   ".join(h)
    except requests.RequestException as e:
        return f"## {n}: ERROR {type(e).__name__}"


SERIES = """A191RL1Q225SBEA A191RI1Q225SBEA PCEPILFE PCEPI PI PCE DGORDER ADXTNO HSN1F EXHOSLUSM495S ICSA CCSA RSAFS RSFSXMV HOUST PERMIT
JTSJOL INDPRO TCU BUSINV TTLCONS AMTMNO WHLSLRIMSA BOPGSTB IR IQ TOTALSL ECIALLCIV OPHNFB ULCNFB GACDFSA066MSFRBPHI GACDISA066MSFRBNY
HPIPONM226S SPCS20RNSA ADPMNUSNERSA UMCSENT MICH BACTSAMFRBDAL CFNAI GDPNOW PPIFIS PPIFES MORTGAGE30US USSTHPI RSXFS PAYEMS MTSDS133FMS IEABC""".split()
PAG = [
    ("ISM manufactura nov", "https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/pmi/november/", r"PMI.{0,6} (?:at|registered) [\d.]+.{0,200}"),
    ("ISM servicios nov", "https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/november/", r"PMI.{0,6} (?:at|registered) [\d.]+.{0,200}"),
    ("ISM portada", "https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/", r"PMI.{0,6} (?:at|registered) [\d.]+.{0,200}"),
    ("Michigan", "https://www.sca.isr.umich.edu/", r"Index of Consumer Sentiment.{0,260}"),
    ("ADP", "https://adpemploymentreport.com/", r".{0,120}(?:added|shed|lost|increased by) [\d,]+.{0,160}"),
    ("Conference Board", "https://www.conference-board.org/topics/consumer-confidence", r".{0,200}\(1985=100\).{0,120}"),
    ("Philly Fed", "https://www.philadelphiafed.org/surveys-and-data/regional-economic-analysis/manufacturing-business-outlook-survey", r"current (?:general )?activity.{0,200}"),
    ("BEA PIB", "https://www.bea.gov/data/gdp/gross-domestic-product", r"(?:gross domestic purchases price index|GDP price index|PCE\) price index).{0,260}"),
    ("BEA ingresos", "https://www.bea.gov/data/income-saving/personal-income", r"(?:Excluding food and energy|personal consumption expenditures).{0,260}"),
    ("BEA PCE nucleo", "https://www.bea.gov/data/personal-consumption-expenditures-price-index-excluding-food-and-energy", r"(?:Excluding food|excluding food).{0,260}|[+-]?\d\.\d%.{0,60}"),
    ("BEA calendario", "https://www.bea.gov/news/schedule", r"(?:December|January) \d+ .{0,120}"),
    ("BLS calendario", "https://www.bls.gov/schedule/2027/01_sched.htm", r"Employment Situation.{0,120}"),
    ("Censo calendario", "https://www.census.gov/economic-indicators/calendar-listview.html", r"(?:January \d+, 2027).{0,160}"),
    ("Fed calendario", "https://www.federalreserve.gov/newsevents/2026-december.htm", r"Minutes.{0,160}"),
    ("FOMC calendario", "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm", r"2027 FOMC Meetings.{0,400}"),
    ("ISM calendario", "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/", r"(?:January|December).{0,200}"),
    ("EIA petroleo html", "https://www.eia.gov/petroleum/supply/weekly/", r"(?:crude oil inventories|Data for week).{0,240}"),
    ("EIA historia crudo", "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=WCESTUS1&f=W", r"2026-Dec.{0,120}"),
    ("Richmond", "https://www.richmondfed.org/region_communities/regional_data_analysis/surveys/manufacturing", r"composite manufacturing index.{0,120}"),
]
with ThreadPoolExecutor(8) as ex:
    P = ex.map(pagina, PAG)
    with ThreadPoolExecutor(4) as e2:
        for x in e2.map(serie, SERIES):
            print(x)
    for x in P:
        print(x)
vistos = {}
for x in fred("releases/dates", realtime_start="2026-11-20", realtime_end="2027-03-31", include_release_dates_with_no_data="true", limit=1000, sort_order="asc").get("release_dates", []):
    vistos.setdefault(f"{x['release_id']} {x['release_name']}", []).append(x["date"][2:])
for n, f in vistos.items():
    if len(f) < 14:
        print("REL", n, f)
