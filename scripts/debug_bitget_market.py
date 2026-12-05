"""Diagnostico (solo lectura) de la API publica de futuros USDT de Bitget para el Grafico Pro."""
import json, time, requests, websocket
B = 'https://api.bitget.com'
for path in ['/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1H&limit=3',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1Dutc&limit=2',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=6Hutc&limit=2',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1Wutc&limit=2',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1Mutc&limit=2',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=2H&limit=2',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1m&limit=1000',
             '/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1H&limit=2&endTime=1780000000000',
             '/api/v2/mix/market/history-candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1H&limit=200&endTime=1700000000000',
             '/api/v2/mix/market/history-candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1m&limit=200&endTime=1790000000000',
             '/api/v2/mix/market/ticker?symbol=BTCUSDT&productType=usdt-futures',
             '/api/v2/mix/market/funding-time?symbol=BTCUSDT&productType=usdt-futures',
             '/api/v2/mix/market/contracts?productType=usdt-futures']:
    print('=' * 90); print(path)
    try:
        j = requests.get(B + path, timeout=20).json()
        d = j.get('data')
        if isinstance(d, list):
            print('code', j.get('code'), j.get('msg'), 'n=', len(d))
            print(json.dumps(d[:2])[:900], '...', json.dumps(d[-1:])[:300])
        else:
            print(json.dumps(j)[:900])
    except Exception as e:
        print('ERROR', e)
j = requests.get(B + '/api/v2/mix/market/contracts?productType=usdt-futures', timeout=20).json()['data']
from collections import Counter
print('status', Counter(c.get('symbolStatus') for c in j), 'quote', Counter(c.get('quoteCoin') for c in j))
print([c['symbol'] for c in j if c['baseCoin'] in ('XAU', 'XAUT', 'PAXG', 'SPY', 'QQQ', 'NVDA', 'TSLA', 'AAPL')][:20])
print('=' * 90); print('WebSocket')
ws = websocket.create_connection('wss://ws.bitget.com/v2/ws/public', timeout=15)
ws.send(json.dumps({'op': 'subscribe', 'args': [{'instType': 'USDT-FUTURES', 'channel': c, 'instId': 'BTCUSDT'} for c in
                    ['candle1m', 'candle1H', 'candle1Dutc', 'candle6Hutc', 'candle1Wutc', 'ticker']]}))
seen = {}
t0 = time.time()
while time.time() - t0 < 8:
    try:
        m = ws.recv()
    except Exception as e:
        print('recv', e); break
    if m == 'pong': print('pong'); continue
    try: j = json.loads(m)
    except Exception: print('raw', m[:200]); continue
    k = (j.get('event') or j.get('action'), (j.get('arg') or {}).get('channel'))
    if k not in seen:
        seen[k] = 1
        d = j.get('data')
        print(k, 'n=', len(d) if isinstance(d, list) else '-', json.dumps(j)[:500])
ws.send('ping'); print('ping ->', ws.recv())
