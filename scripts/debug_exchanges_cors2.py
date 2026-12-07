"""Diagnostico 2 (dic-2026, Grafico Pro): detalles finos de los exchanges que SI dejan pedir desde el
navegador + logos de exchanges (favicon en base64 para guardarlos en assets/img/exchanges/)."""
import base64, gzip, json, time
import requests, websocket

ORIGIN = "https://juanskillcash.com"
H = {"Origin": ORIGIN, "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/130 Safari/537.36"}

def get(label, url):
    try:
        r = requests.get(url, headers=H, timeout=15)
        print(f"{label:28} HTTP {r.status_code} ACAO={r.headers.get('Access-Control-Allow-Origin','-')!r} | {r.text[:300].replace(chr(10),' ')}")
    except Exception as e:
        print(f"{label:28} ERROR {e}")

print("==== REST ====")
get("okx hist 2019 1D", "https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT&bar=1Dutc&limit=3&after=1546300800000")
get("okx hist 2018 1D", "https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT&bar=1Dutc&limit=3&after=1530000000000")
get("okx swap hist", "https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT-SWAP&bar=1H&limit=3&after=1700000000000")
get("okx funding", "https://www.okx.com/api/v5/public/funding-rate?instId=BTC-USDT-SWAP")
get("okx mark", "https://www.okx.com/api/v5/public/mark-price?instType=SWAP&instId=BTC-USDT-SWAP")
get("okx oi", "https://www.okx.com/api/v5/public/open-interest?instType=SWAP&instId=BTC-USDT-SWAP")
get("okx ticker", "https://www.okx.com/api/v5/market/ticker?instId=BTC-USDT")
get("coinbase 2015", "https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400&start=2015-07-20T00:00:00Z&end=2015-07-25T00:00:00Z")
get("coinbase prod", "https://api.exchange.coinbase.com/products/BTC-USD")
get("kraken ticker multi", "https://api.kraken.com/0/public/Ticker?pair=XBTUSD,ETHUSD")
get("bitstamp ticker one", "https://www.bitstamp.net/api/v2/ticker/btcusd/")
get("gate fut ticker", "https://api.gateio.ws/api/v4/futures/usdt/tickers?contract=BTC_USDT")
get("gate fut hist", "https://api.gateio.ws/api/v4/futures/usdt/candlesticks?contract=BTC_USDT&interval=1d&limit=3&to=1600000000")
get("gate spot 1h old", "https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=BTC_USDT&interval=1h&limit=3&to=1600000000")
get("htx detail", "https://api.huobi.pro/market/detail/merged?symbol=btcusdt")
get("htx detail2", "https://api.huobi.pro/market/detail?symbol=btcusdt")
get("htx fut detail", "https://api.hbdm.com/linear-swap-ex/market/detail/merged?contract_code=BTC-USDT")
get("htx fut contracts", "https://api.hbdm.com/linear-swap-api/v1/swap_contract_info?business_type=swap")
get("htx funding", "https://api.hbdm.com/linear-swap-api/v1/swap_funding_rate?contract_code=BTC-USDT")
get("cdc candles end", "https://api.crypto.com/exchange/v1/public/get-candlestick?instrument_name=BTC_USD&timeframe=1D&count=3&end_ts=1640000000000")
get("cdc candles perp", "https://api.crypto.com/exchange/v1/public/get-candlestick?instrument_name=BTCUSD-PERP&timeframe=1h&count=2")
get("cdc tickers", "https://api.crypto.com/exchange/v1/public/get-tickers?instrument_name=BTC_USD")
get("cdc valuations", "https://api.crypto.com/exchange/v1/public/get-valuations?instrument_name=BTCUSD-PERP&valuation_type=funding_rate&count=1")
get("coingecko markets", "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&symbols=btc,eth&include_tokens=top")
get("bitunix", "https://fapi.bitunix.com/api/v1/futures/market/tickers?symbols=BTCUSDT")

print("==== WS ====")
def ws(label, url, sub, n=3, binary_gzip=False):
    t0 = time.time()
    try:
        w = websocket.create_connection(url, timeout=10, origin=ORIGIN)
        w.send(json.dumps(sub))
        got = 0
        while time.time() - t0 < 12 and got < n:
            m = w.recv()
            if isinstance(m, bytes):
                try: m = gzip.decompress(m).decode()
                except Exception: m = f"<bin {len(m)}>"
            print(f"{label:20} {m[:260]}")
            got += 1
        w.close()
    except Exception as e:
        print(f"{label:20} ERROR {e}")
ws("okx 443 business", "wss://ws.okx.com:443/ws/v5/business", {"op": "subscribe", "args": [{"channel": "candle1H", "instId": "BTC-USDT-SWAP"}]})
ws("okx 443 public", "wss://ws.okx.com:443/ws/v5/public", {"op": "subscribe", "args": [{"channel": "tickers", "instId": "BTC-USDT-SWAP"}]})
ws("kraken ticker", "wss://ws.kraken.com/v2", {"method": "subscribe", "params": {"channel": "ticker", "symbol": ["BTC/USD"]}})
ws("bitstamp trades", "wss://ws.bitstamp.net", {"event": "bts:subscribe", "data": {"channel": "live_trades_ethusd"}}, 2)
ws("gate spot ticker", "wss://api.gateio.ws/ws/v4/", {"time": int(time.time()), "channel": "spot.tickers", "event": "subscribe", "payload": ["BTC_USDT"]})
ws("gate fut ticker", "wss://fx-ws.gateio.ws/v4/ws/usdt", {"time": int(time.time()), "channel": "futures.tickers", "event": "subscribe", "payload": ["BTC_USDT"]})
ws("htx detail", "wss://api.huobi.pro/ws", {"sub": "market.btcusdt.detail", "id": "1"})
ws("htx fut kline", "wss://api.hbdm.com/linear-swap-ws", {"sub": "market.BTC-USDT.kline.60min", "id": "1"})
ws("cdc candles", "wss://stream.crypto.com/exchange/v1/market", {"id": 1, "method": "subscribe", "params": {"channels": ["candlestick.1h.BTC_USD"]}, "nonce": int(time.time()*1000)}, 4)
ws("cdc ticker", "wss://stream.crypto.com/exchange/v1/market", {"id": 1, "method": "subscribe", "params": {"channels": ["ticker.BTCUSD-PERP"]}, "nonce": int(time.time()*1000)}, 4)

print("==== LOGOS (base64) ====")
DOMS = {"binance": "binance.com", "bitget": "bitget.com", "bybit": "bybit.com", "bitunix": "bitunix.com", "okx": "okx.com",
        "coinbase": "coinbase.com", "kraken": "kraken.com", "bitstamp": "bitstamp.net", "gate": "gate.io", "htx": "htx.com",
        "cryptocom": "crypto.com"}
for k, d in DOMS.items():
    for src in (f"https://www.google.com/s2/favicons?domain={d}&sz=64", f"https://icons.duckduckgo.com/ip3/{d}.ico"):
        try:
            r = requests.get(src, headers={"User-Agent": H["User-Agent"]}, timeout=15)
            print(f"LOGO {k} {src.split('/')[2]} {r.status_code} {r.headers.get('Content-Type','')} {len(r.content)} B64:{base64.b64encode(r.content).decode()}")
        except Exception as e:
            print(f"LOGO {k} ERROR {e}")
