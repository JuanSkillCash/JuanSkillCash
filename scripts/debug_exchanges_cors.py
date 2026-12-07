"""Diagnostico (dic-2026, Grafico Pro): que exchanges dejan pedir velas DIRECTO desde el navegador.

Para cada exchange revisa, con Origin de juanskillcash.com:
  - lista de simbolos, velas y tickers: codigo HTTP, cabecera Access-Control-Allow-Origin, muestra
  - historial viejo: velas diarias de BTC alrededor de 2016 (si el exchange las tiene)
  - WebSocket publico: conecta, se suscribe y espera el primer mensaje con datos
Corre en los robots de GitHub (EE. UU.): un 403/451 puede ser bloqueo geografico, no del navegador.
"""
import json
import time

import requests
import websocket

ORIGIN = "https://juanskillcash.com"
H = {"Origin": ORIGIN, "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/130 Safari/537.36"}
T2016 = 1462060800  # 1-may-2016 UTC (segundos)

REST = {
    "OKX": [
        ("symbols spot", "https://www.okx.com/api/v5/public/instruments?instType=SPOT"),
        ("symbols swap", "https://www.okx.com/api/v5/public/instruments?instType=SWAP"),
        ("candles", "https://www.okx.com/api/v5/market/candles?instId=BTC-USDT&bar=1H&limit=3"),
        ("history 2016", f"https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT&bar=1Dutc&limit=3&after={T2016*1000}"),
        ("tickers", "https://www.okx.com/api/v5/market/tickers?instType=SPOT"),
    ],
    "COINBASE": [
        ("symbols", "https://api.exchange.coinbase.com/products"),
        ("candles", "https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=3600"),
        ("history 2016", f"https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400&start=2016-01-01T00:00:00Z&end=2016-01-05T00:00:00Z"),
        ("stats", "https://api.exchange.coinbase.com/products/BTC-USD/stats"),
        ("ticker", "https://api.exchange.coinbase.com/products/BTC-USD/ticker"),
    ],
    "KRAKEN": [
        ("symbols", "https://api.kraken.com/0/public/AssetPairs"),
        ("candles", "https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=60"),
        ("history 2016", f"https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1440&since={T2016}"),
        ("ticker", "https://api.kraken.com/0/public/Ticker?pair=XBTUSD"),
    ],
    "BITSTAMP": [
        ("symbols", "https://www.bitstamp.net/api/v2/trading-pairs-info/"),
        ("candles", "https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=3600&limit=3"),
        ("history 2016", f"https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=86400&limit=3&end={T2016}"),
        ("history 2011", "https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=86400&limit=3&end=1325376000"),
        ("ticker", "https://www.bitstamp.net/api/v2/ticker/"),
    ],
    "BITFINEX": [
        ("symbols", "https://api-pub.bitfinex.com/v2/conf/pub:list:pair:exchange"),
        ("candles", "https://api-pub.bitfinex.com/v2/candles/trade:1h:tBTCUSD/hist?limit=3"),
        ("history 2016", f"https://api-pub.bitfinex.com/v2/candles/trade:1D:tBTCUSD/hist?limit=3&end={T2016*1000}"),
        ("history 2013", "https://api-pub.bitfinex.com/v2/candles/trade:1D:tBTCUSD/hist?limit=3&end=1370000000000"),
        ("tickers", "https://api-pub.bitfinex.com/v2/tickers?symbols=tBTCUSD,tETHUSD"),
    ],
    "KUCOIN": [
        ("symbols", "https://api.kucoin.com/api/v2/symbols"),
        ("candles", "https://api.kucoin.com/api/v1/market/candles?type=1hour&symbol=BTC-USDT"),
        ("tickers", "https://api.kucoin.com/api/v1/market/allTickers"),
        ("fut symbols", "https://api-futures.kucoin.com/api/v1/contracts/active"),
    ],
    "GATE": [
        ("symbols spot", "https://api.gateio.ws/api/v4/spot/currency_pairs"),
        ("symbols fut", "https://api.gateio.ws/api/v4/futures/usdt/contracts"),
        ("candles", "https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=BTC_USDT&interval=1h&limit=3"),
        ("history 2018", "https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=BTC_USDT&interval=1d&limit=3&to=1525132800"),
        ("fut candles", "https://api.gateio.ws/api/v4/futures/usdt/candlesticks?contract=BTC_USDT&interval=1h&limit=3"),
        ("tickers", "https://api.gateio.ws/api/v4/spot/tickers?currency_pair=BTC_USDT"),
    ],
    "MEXC": [
        ("symbols", "https://api.mexc.com/api/v3/exchangeInfo"),
        ("candles", "https://api.mexc.com/api/v3/klines?symbol=BTCUSDT&interval=60m&limit=3"),
        ("ticker", "https://api.mexc.com/api/v3/ticker/24hr?symbol=BTCUSDT"),
        ("fut candles", "https://contract.mexc.com/api/v1/contract/kline/BTC_USDT?interval=Min60"),
    ],
    "HTX": [
        ("symbols", "https://api.huobi.pro/v2/settings/common/symbols"),
        ("candles", "https://api.huobi.pro/market/history/kline?symbol=btcusdt&period=60min&size=3"),
        ("tickers", "https://api.huobi.pro/market/tickers"),
        ("fut candles", "https://api.hbdm.com/linear-swap-ex/market/history/kline?contract_code=BTC-USDT&period=60min&size=3"),
    ],
    "CRYPTOCOM": [
        ("symbols", "https://api.crypto.com/exchange/v1/public/get-instruments"),
        ("candles", "https://api.crypto.com/exchange/v1/public/get-candlestick?instrument_name=BTC_USD&timeframe=1h&count=3"),
    ],
    "DERIBIT": [
        ("candles", f"https://www.deribit.com/api/v2/public/get_tradingview_chart_data?instrument_name=BTC-PERPETUAL&resolution=60&start_timestamp={(int(time.time())-10800)*1000}&end_timestamp={int(time.time())*1000}"),
    ],
    "BINGX": [
        ("candles", "https://open-api.bingx.com/openApi/spot/v2/market/kline?symbol=BTC-USDT&interval=1h&limit=3"),
        ("fut candles", "https://open-api.bingx.com/openApi/swap/v3/quote/klines?symbol=BTC-USDT&interval=1h&limit=3"),
    ],
    "BITMEX": [
        ("candles", "https://www.bitmex.com/api/v1/trade/bucketed?binSize=1h&symbol=XBTUSD&count=3&reverse=true"),
    ],
    "GEMINI": [
        ("candles", "https://api.gemini.com/v2/candles/btcusd/1hr"),
        ("symbols", "https://api.gemini.com/v1/symbols"),
    ],
    "BITSO": [("ticker", "https://api.bitso.com/v3/ticker/?book=btc_usd")],
    "PHEMEX": [("candles", "https://api.phemex.com/exchange/public/md/v2/kline/last?symbol=BTCUSDT&resolution=3600&limit=5")],
    "BINANCEUS": [("candles", "https://api.binance.us/api/v3/klines?symbol=BTCUSD&interval=1h&limit=3")],
    "CRYPTOCOMPARE": [("history", "https://min-api.cryptocompare.com/data/v2/histoday?fsym=BTC&tsym=USD&limit=3&toTs=1300000000")],
    "COINGECKO": [("ping", "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true")],
    "LOGOS": [
        ("coincap icons", "https://assets.coincap.io/assets/icons/btc@2x.png"),
        ("spothq icons", "https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/svg/color/btc.svg"),
        ("vectorized", "https://cdn.jsdelivr.net/gh/vadimmalykhin/binance-icons/crypto/btc.svg"),
        ("tv logos", "https://s3-symbol-logo.tradingview.com/crypto/XTVCBTC.svg"),
        ("bitget icon", "https://img.bitgetimg.com/multiLang/coinPriceLogo/bitcoin.png"),
    ],
}

WS = {
    "OKX": ("wss://ws.okx.com:8443/ws/v5/business", {"op": "subscribe", "args": [{"channel": "candle1H", "instId": "BTC-USDT"}]}),
    "OKX tickers": ("wss://ws.okx.com:8443/ws/v5/public", {"op": "subscribe", "args": [{"channel": "tickers", "instId": "BTC-USDT"}]}),
    "COINBASE": ("wss://ws-feed.exchange.coinbase.com", {"type": "subscribe", "product_ids": ["BTC-USD"], "channels": ["ticker"]}),
    "KRAKEN": ("wss://ws.kraken.com/v2", {"method": "subscribe", "params": {"channel": "ohlc", "symbol": ["BTC/USD"], "interval": 60}}),
    "BITSTAMP": ("wss://ws.bitstamp.net", {"event": "bts:subscribe", "data": {"channel": "live_trades_btcusd"}}),
    "BITFINEX": ("wss://api-pub.bitfinex.com/ws/2", {"event": "subscribe", "channel": "candles", "key": "trade:1h:tBTCUSD"}),
    "GATE": ("wss://api.gateio.ws/ws/v4/", {"time": int(time.time()), "channel": "spot.candlesticks", "event": "subscribe", "payload": ["1h", "BTC_USDT"]}),
    "GATE fut": ("wss://fx-ws.gateio.ws/v4/ws/usdt", {"time": int(time.time()), "channel": "futures.candlesticks", "event": "subscribe", "payload": ["1h", "BTC_USDT"]}),
    "MEXC": ("wss://wbs-api.mexc.com/ws", {"method": "SUBSCRIPTION", "params": ["spot@public.kline.v3.api.pb@BTCUSDT@Min60"]}),
    "HTX": ("wss://api.huobi.pro/ws", {"sub": "market.btcusdt.kline.60min", "id": "1"}),
}


def short(text, n=160):
    return text.replace("\n", " ")[:n]


def test_rest():
    print("=" * 30, "REST", "=" * 30)
    for ex, items in REST.items():
        for label, url in items:
            try:
                r = requests.get(url, headers=H, timeout=15)
                acao = r.headers.get("Access-Control-Allow-Origin", "-")
                body = r.text
                extra = ""
                if label.startswith("symbols") or label == "tickers":
                    try:
                        j = r.json()
                        if isinstance(j, dict):
                            d = j.get("data") or j.get("result") or j
                            extra = f" n={len(d) if hasattr(d, '__len__') else '?'}"
                        else:
                            extra = f" n={len(j)}"
                    except Exception:
                        pass
                ctype = r.headers.get("Content-Type", "")[:30]
                print(f"[{ex:13}] {label:14} HTTP {r.status_code} ACAO={acao!r:8} {ctype}{extra} | {short(body) if 'image' not in ctype else len(r.content)}")
            except Exception as e:
                print(f"[{ex:13}] {label:14} ERROR {type(e).__name__}: {short(str(e))}")
    # preflight-free check: los GET simples no mandan OPTIONS; anotar si el exchange exige cabeceras


def test_ws():
    print("=" * 30, "WEBSOCKET", "=" * 30)
    for ex, (url, sub) in WS.items():
        t0 = time.time()
        try:
            ws = websocket.create_connection(url, timeout=10, origin=ORIGIN)
            ws.send(json.dumps(sub))
            got = []
            while time.time() - t0 < 12 and len(got) < 3:
                try:
                    m = ws.recv()
                except websocket.WebSocketTimeoutException:
                    break
                if isinstance(m, bytes):
                    try:
                        import gzip
                        m = gzip.decompress(m).decode()
                    except Exception:
                        m = f"<binario {len(m)} bytes>"
                got.append(short(m, 200))
            ws.close()
            print(f"[{ex:13}] OK {len(got)} msgs en {time.time()-t0:.1f}s")
            for g in got:
                print("      ", g)
        except Exception as e:
            print(f"[{ex:13}] ERROR {type(e).__name__}: {short(str(e))}")


if __name__ == "__main__":
    test_rest()
    test_ws()
