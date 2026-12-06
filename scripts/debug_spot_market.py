"""Diagnostico (solo lectura): que son los simbolos spot de Bitget con base en minuscula (rXXX, preXXX)."""
import requests
from collections import Counter
B = 'https://api.bitget.com'
j = requests.get(B + '/api/v2/spot/public/symbols', timeout=20).json()['data']
print('areaSymbol', Counter(c.get('areaSymbol') for c in j))
odd = [c for c in j if c['baseCoin'] != c['baseCoin'].upper()]
print('base con minusculas', len(odd), Counter(c['baseCoin'][:1] for c in odd).most_common(5), Counter(c.get('areaSymbol') for c in odd))
tk = {t['symbol']: t for t in requests.get(B + '/api/v2/spot/market/tickers', timeout=20).json()['data']}
top = sorted(odd, key=lambda c: -float((tk.get(c['symbol']) or {}).get('usdtVolume') or 0))[:25]
for c in top:
    t = tk.get(c['symbol']) or {}
    print(c['symbol'], c['baseCoin'], c['quoteCoin'], c.get('areaSymbol'), 'precio', t.get('lastPr'), 'vol24h USDT', t.get('usdtVolume'))
for b in ['rAAPL', 'rTSLA', 'rNVDA', 'rSPY', 'rQQQ', 'AAPLX', 'TSLAX', 'NVDAX']:
    m = [c['symbol'] for c in j if c['baseCoin'] == b]
    print(b, m, [(tk.get(s) or {}).get('lastPr') for s in m], [(tk.get(s) or {}).get('usdtVolume') for s in m])
area = [c for c in j if c.get('areaSymbol') == 'yes' and c['baseCoin'] == c['baseCoin'].upper()][:15]
print('areaSymbol yes (mayusc):', [c['symbol'] for c in area])
vols = sorted(float(t.get('usdtVolume') or 0) for t in tk.values())
print('n con vol < 1000 USDT:', sum(v < 1000 for v in vols), 'de', len(vols))
