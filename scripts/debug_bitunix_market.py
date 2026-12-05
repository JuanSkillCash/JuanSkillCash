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
