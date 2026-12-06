"""Diagnostico (solo lectura) del mercado SPOT de Bitget (y Bybit, que puede estar bloqueado en EE. UU.)."""
import json, time, re, requests, websocket
from collections import Counter
B = 'https://api.bitget.com'
def show(url):
    print('=' * 90); print(url)
    try:
        r = requests.get(url, timeout=20)
        print('HTTP', r.status_code, 'CORS', r.headers.get('access-control-allow-origin'))
        j = r.json(); d = j.get('data') if 'data' in j else j.get('result')
        if isinstance(d, list): print('code', j.get('code'), 'n=', len(d)); print(json.dumps(d[:2])[:700], '...', json.dumps(d[-1:])[:250])
        else: print(json.dumps(j)[:900])
        return j
    except Exception as e: print('ERROR', e)
for g in ['1min', '3min', '5min', '15min', '30min', '1h', '2h', '4h', '6h', '6Hutc', '12Hutc', '1Dutc', '3Dutc', '1Wutc', '1Mutc', '1day']:
    show(B + '/api/v2/spot/market/candles?symbol=BTCUSDT&granularity=' + g + '&limit=2')
show(B + '/api/v2/spot/market/candles?symbol=BTCUSDT&granularity=1h&limit=1000')
show(B + '/api/v2/spot/market/history-candles?symbol=BTCUSDT&granularity=1h&limit=200&endTime=1700000000000')
show(B + '/api/v2/spot/market/tickers?symbol=BTCUSDT')
j = requests.get(B + '/api/v2/spot/public/symbols', timeout=20).json()['data']
print('SPOT simbolos', len(j), Counter(c.get('status') for c in j), Counter(c.get('quoteCoin') for c in j).most_common(6))
print('claves', sorted(j[0].keys())); print(json.dumps(j[0])[:600])
on = [c for c in j if c.get('status') == 'online' and c.get('quoteCoin') in ('USDT', 'USDC')]
stocks = [c['baseCoin'] for c in on if re.search(r'(ON|X|STOCK)$', c['baseCoin']) and len(c['baseCoin']) <= 9]
print('posibles acciones tokenizadas:', ' '.join(sorted(set(stocks)))[:1500])
print('con oro/plata:', [c['symbol'] for c in on if c['baseCoin'] in ('PAXG', 'XAUT', 'XAU', 'XAG', 'KAG', 'KAU')])
tk = requests.get(B + '/api/v2/spot/market/tickers', timeout=20).json()['data']
vol = {t['symbol']: float(t.get('usdtVolume') or 0) for t in tk}
for s in ['TSLAXUSDT', 'AAPLXUSDT', 'NVDAXUSDT', 'SPYXUSDT', 'TSLAONUSDT', 'NVDAONUSDT', 'PAXGUSDT', 'XAUTUSDT']:
    print('volumen 24h', s, vol.get(s))
print('WebSocket spot')
ws = websocket.create_connection('wss://ws.bitget.com/v2/ws/public', timeout=15)
ws.send(json.dumps({'op': 'subscribe', 'args': [{'instType': 'SPOT', 'channel': c, 'instId': 'BTCUSDT'} for c in ['candle1m', 'candle1H', 'candle1Dutc', 'candle6Hutc', 'candle1Wutc', 'candle2H', 'ticker']]}))
t0 = time.time(); seen = {}
while time.time() - t0 < 8:
    try: m = ws.recv()
    except Exception: break
    if m == 'pong': continue
    d = json.loads(m); k = (d.get('event'), (d.get('arg') or {}).get('channel'), d.get('code'))
    if k not in seen: seen[k] = 1; print(json.dumps(d)[:300])
print('=' * 90); print('BYBIT spot')
show('https://api.bybit.com/v5/market/kline?category=spot&symbol=BTCUSDT&interval=60&limit=2')
r = show('https://api.bybit.com/v5/market/instruments-info?category=spot&limit=1000')
