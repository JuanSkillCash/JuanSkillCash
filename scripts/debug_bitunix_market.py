"""Diagnostico (solo lectura) de la API publica de mercado de Bitunix para el Grafico Pro.
Imprime: formato de velas, pares, tickers, cabeceras CORS y unos mensajes del WebSocket."""
import json, time, requests

ORIGIN = 'https://juanskillcash.com'
H = {'Origin': ORIGIN, 'User-Agent': 'Mozilla/5.0'}
URLS = [
    'https://fapi.bitunix.com/api/v1/futures/market/kline?symbol=BTCUSDT&interval=1h&limit=3',
    'https://fapi.bitunix.com/api/v1/futures/market/kline?symbol=BTCUSDT&interval=1m&limit=2&type=MARK_PRICE',
    'https://fapi.bitunix.com/api/v1/futures/market/kline?symbol=BTCUSDT&interval=1d&limit=2&endTime=1700000000000',
    'https://fapi.bitunix.com/api/v1/futures/market/trading_pairs',
    'https://fapi.bitunix.com/api/v1/futures/market/tickers?symbols=BTCUSDT,SOLUSDT',
    'https://fapi.bitunix.com/api/v1/futures/market/funding_rate?symbol=BTCUSDT',
    'https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=2',
    'https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=2',
    'https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=1h&limit=2',
]
for u in URLS:
    print('=' * 100)
    print('GET', u)
    try:
        r = requests.get(u, headers=H, timeout=20)
        print('status', r.status_code)
        print('CORS:', {k: v for k, v in r.headers.items() if k.lower().startswith('access-control')})
        txt = r.text
        try:
            j = r.json()
            if isinstance(j, dict) and isinstance(j.get('data'), list):
                print('keys', list(j.keys()), 'n=', len(j['data']))
                print(json.dumps(j['data'][:3], ensure_ascii=False)[:1500])
            else:
                print(json.dumps(j, ensure_ascii=False)[:1500])
        except Exception:
            print(txt[:800])
    except Exception as e:
        print('ERROR', e)
    # preflight
    try:
        r = requests.options(u, headers={**H, 'Access-Control-Request-Method': 'GET'}, timeout=20)
        print('OPTIONS', r.status_code, {k: v for k, v in r.headers.items() if k.lower().startswith('access-control')})
    except Exception as e:
        print('OPTIONS ERROR', e)

print('=' * 100)
print('WebSocket Bitunix')
try:
    import websocket
    ws = websocket.create_connection('wss://fapi.bitunix.com/public/', timeout=15, header=['Origin: ' + ORIGIN])
    print('conectado')
    ws.send(json.dumps({'op': 'subscribe', 'args': [{'symbol': 'BTCUSDT', 'ch': 'market_kline_1min'}, {'symbol': 'BTCUSDT', 'ch': 'ticker'}]}))
    t0 = time.time()
    n = 0
    while time.time() - t0 < 8 and n < 8:
        try:
            m = ws.recv()
            print('MSG', str(m)[:600])
            n += 1
        except Exception as e:
            print('recv err', e)
            break
    ws.send(json.dumps({'op': 'ping', 'ping': int(time.time())}))
    try:
        print('PING->', str(ws.recv())[:300])
    except Exception as e:
        print('ping err', e)
    ws.close()
except Exception as e:
    print('WS ERROR', e)

print('=' * 100)
print('Worker skillcash-mercados')
W = 'https://skillcash-mercados.juanchodigital86.workers.dev/bitunix/api/v1/futures/market/'
for p in ['kline?symbol=SOLUSDT&interval=1h&limit=2', 'kline?symbol=SOLUSDT&interval=1h&limit=2',
          'tickers?symbols=BTCUSDT', 'trading_pairs', 'nada']:
    try:
        r = requests.get(W + p, headers=H, timeout=20)
        print(p, r.status_code, r.headers.get('X-Skc-Cache'), r.headers.get('Access-Control-Allow-Origin'), r.text[:200])
    except Exception as e:
        print(p, 'ERROR', e)
r = requests.get(W + 'tickers?symbols=BTCUSDT', headers={'Origin': 'https://evil.example'}, timeout=20)
print('origen ajeno ->', r.status_code)

print('=' * 100)
print('Lista de pares: quotes y simbolos no cripto')
j = requests.get('https://fapi.bitunix.com/api/v1/futures/market/trading_pairs', timeout=20).json()['data']
from collections import Counter
print(Counter(p['quote'] for p in j), Counter(p['symbolStatus'] for p in j))
print([p['symbol'] for p in j if p['base'] in ('SPY', 'QQQ', 'CL', 'XAU', 'XAUT', 'PAXG', 'NVDA', 'TSLA', 'AAPL', 'XAG')])
print('max limit 200?', len(requests.get('https://fapi.bitunix.com/api/v1/futures/market/kline?symbol=BTCUSDT&interval=1m&limit=500', timeout=20).json()['data']))

print('=' * 100)
print('Canales de velas del WebSocket')
CH = ['1min', '3min', '5min', '15min', '30min', '60min', '1h', '2h', '4h', '6h', '8h', '12h', '1day', '3day', '1week', '1month']
ws = websocket.create_connection('wss://fapi.bitunix.com/public/', timeout=15)
ws.recv()
ws.send(json.dumps({'op': 'subscribe', 'args': [{'symbol': 'BTCUSDT', 'ch': 'market_kline_' + c} for c in CH]}))
seen = {}
t0 = time.time()
while time.time() - t0 < 6:
    try:
        m = json.loads(ws.recv())
    except Exception:
        break
    ch = m.get('ch')
    if ch and ch not in seen:
        seen[ch] = m
for c in CH:
    m = seen.get('market_kline_' + c)
    print(c, 'OK ' + json.dumps(m)[:220] if m else 'sin datos')
ws.close()
