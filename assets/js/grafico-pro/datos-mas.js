/* Grafico Pro - MAS EXCHANGES (dic-2026). Se carga despues de datos.js y agrega sus adaptadores al
   mismo objeto GPDatos.EXCHANGES (misma interfaz: getSymbols, getBars, subscribeBars,
   subscribeTickers, getInfo) + getStats(sym) para el panel de detalle de la lista.

   Comprobado con .github/workflows/debug-exchanges-cors.yml (y ...-cors2.yml): estos exchanges
   mandan CORS y se les pide DIRECTO desde el navegador (no gastan el Worker):
   - OKX (spot + perpetuos USDT): velas que incluyen la vela en curso, max 300 recientes y 100 por
     pagina vieja (history-candles). WebSocket: velas en /business, tickers en /public.
   - Coinbase (spot): velas de 1m 5m 15m 1H 6H 1D (las demas se arman juntando), max 300 por pedido,
     historial desde 2015. NO tiene canal de velas en el WebSocket: la vela en curso se arma con el
     canal "ticker" (cada operacion).
   - Kraken (spot): solo las ULTIMAS 720 velas (no deja pedir mas viejas). WebSocket v2 con velas.
   - Bitstamp (spot): historial desde 2011 (BTC/USD), max 1000 por pedido. La vela en curso se arma
     con las operaciones del WebSocket (live_trades).
   - Gate (spot + perpetuos USDT): max 1000 por pedido; el historial muy viejo de velas chicas lo
     rechaza (el grafico deja de pedir). WebSocket con velas y tickers.
   - HTX (spot): solo las ultimas 2000 velas; WebSocket comprimido (gzip).
   - Crypto.com (spot + perpetuos): max 300 por pedido, paginas viejas con end_ts.
   NO mandan CORS (no se pueden pedir desde el navegador sin pasar por el Worker): KuCoin, MEXC,
   Bitfinex, Deribit, BingX, BitMEX, Phemex, Bitso.

   ID propio: EXCHANGE:BASEQUOTE[.P] (ej. OKX:BTCUSDT, OKXF:BTCUSDT.P, COINBASE:BTCUSD). Cada
   adaptador guarda el nombre nativo del par (BTC-USDT, BTC_USDT, XBTUSD...) en su lista. */
(function(){
'use strict';
const D = window.GPDatos;
const { EXCHANGES, TF_MS, getJSON, withRetry, makeHub, makeSocket, precFromPrice } = D;

/* ---------------- ayudas comunes ---------------- */
const QUOTES = ['FDUSD', 'USDT', 'USDC', 'EUR', 'USD', 'GBP', 'BTC', 'ETH'];
function splitSym(sym){
  const q = QUOTES.find(q => sym.endsWith(q) && sym.length > q.length);
  return q ? { base: sym.slice(0, -q.length), quote: q } : { base: sym, quote: '' };
}
const decOf = tick => { const t = String(tick || ''); if(/e-/i.test(t)) return +t.split(/e-/i)[1]; return t.includes('.') ? t.replace(/0+$/, '').split('.')[1].length : 0; };
/* tokens apalancados (BTC3L, ETH5S...) no se listan: no son la moneda, solo confunden */
const LEVERAGED = /\d+[LS]$/;
const clean = s => /^[A-Z0-9]+$/.test(s);
const cleanPair = (base, sym) => clean(sym) && !LEVERAGED.test(base);
/* lista de simbolos memorizada (el grafico la pide al abrir el buscador y el adaptador la necesita
   para traducir el ID propio al nombre nativo del exchange) */
function memoSymbols(fn){
  let pr = null, map = null;
  const get = () => {
    if(!pr) pr = fn().then(list => { map = new Map(list.map(s => [s.sym, s])); return list; }).catch(e => { pr = null; throw e; });
    return pr;
  };
  return {
    get,
    async nat(sym, guess){
      if(!map){ try { await get(); } catch(e){} }
      const s = map && map.get(sym);
      return s ? s : guess(sym);
    },
  };
}
/* suscripcion que primero necesita el nombre nativo (async) pero debe devolver ya su "cancelar" */
function lateSub(promise, subFn){
  let off = null, dead = false;
  promise.then(n => { if(!dead) off = subFn(n); }).catch(() => {});
  return () => { dead = true; if(off) off(); };
}
/* vela en curso armada con operaciones sueltas (precio, cantidad, hora). Se alinea con la ultima
   vela que dio la REST, asi que sirve para cualquier temporalidad nativa del exchange. */
function tradeBarBuilder(tf, lastBar, onBar){
  const ms = TF_MS[tf];
  let cur = lastBar ? { ...lastBar } : null;
  return (price, size, ts) => {
    if(!(price > 0)) return;
    const ref = cur ? cur.time * 1000 : Math.floor(ts / ms) * ms;
    let start = ref;
    if(tf === '1M'){ while(D.nextBarStart(start, tf) <= ts) start = D.nextBarStart(start, tf); }
    else if(ts >= ref) start = ref + Math.floor((ts - ref) / ms) * ms;
    if(cur && start < cur.time * 1000) return; // operacion vieja
    if(!cur || start > cur.time * 1000) cur = { time: Math.floor(start / 1000), open: price, high: price, low: price, close: price, volume: 0 };
    cur.high = Math.max(cur.high, price); cur.low = Math.min(cur.low, price); cur.close = price; cur.volume += size || 0;
    onBar({ ...cur });
  };
}
const stat = o => o; // {last, open, high, low, vol(base), qvol(quote), oi(base), funding(%)}

/* ======================================== OKX ======================================== */
const OKX = 'https://www.okx.com';
const OKX_TF = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H',
  '6h': '6Hutc', '12h': '12Hutc', '1d': '1Dutc', '3d': '3Dutc', '1w': '1Wutc', '1M': '1Mutc' };
async function okxGet(path){
  const j = await withRetry(async () => {
    const r = await getJSON(OKX + path);
    if(r.code !== '0') throw new Error(r.msg || 'OKX error');
    return r;
  });
  return j.data || [];
}
const okxBiz = makeHub({
  url: 'wss://ws.okx.com:443/ws/v5/business', batch: 10, pingMs: 25000, ping: 'ping',
  subMsg: keys => ({ op: 'subscribe', args: keys.map(k => { const [channel, instId] = k.split('|'); return { channel, instId }; }) }),
  unsubMsg: k => { const [channel, instId] = k.split('|'); return { op: 'unsubscribe', args: [{ channel, instId }] }; },
  keyOf: m => m && m.arg && m.data ? m.arg.channel + '|' + m.arg.instId : null,
});
const okxPub = makeHub({
  url: 'wss://ws.okx.com:443/ws/v5/public', batch: 10, pingMs: 25000, ping: 'ping',
  subMsg: keys => ({ op: 'subscribe', args: keys.map(k => { const [channel, instId] = k.split('|'); return { channel, instId }; }) }),
  unsubMsg: k => { const [channel, instId] = k.split('|'); return { op: 'unsubscribe', args: [{ channel, instId }] }; },
  keyOf: m => m && m.arg && m.data ? m.arg.channel + '|' + m.arg.instId : null,
});
function okxAdapter(perp){
  const id = perp ? 'OKXF' : 'OKX';
  const syms = memoSymbols(async () => {
    const list = await okxGet('/api/v5/public/instruments?instType=' + (perp ? 'SWAP' : 'SPOT'));
    return list.filter(c => c.state === 'live').map(c => {
      const base = perp ? c.ctValCcy : c.baseCcy, quote = perp ? c.settleCcy : c.quoteCcy;
      if(perp && c.ctType !== 'linear') return null;
      if(!['USDT', 'USDC', 'USD', 'EUR'].includes(quote) || (perp && quote !== 'USDT' && quote !== 'USDC')) return null;
      const sym = base + quote;
      return cleanPair(base, sym) ? { id: id + ':' + sym + (perp ? '.P' : ''), ex: id, sym, base, quote, market: perp ? 'perp' : 'spot', prec: decOf(c.tickSz), nat: c.instId } : null;
    }).filter(Boolean);
  });
  const guess = sym => { const p = splitSym(sym); return { nat: p.base + '-' + p.quote + (perp ? '-SWAP' : '') }; };
  const nat = async sym => (await syms.nat(sym, guess)).nat;
  const parseK = k => ({ time: Math.floor(+k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +(perp ? k[6] : k[5]) });
  return {
    id, name: perp ? 'OKX Futuros' : 'OKX', brand: 'OKX', market: perp ? 'perp' : 'spot', tfs: Object.keys(OKX_TF), maxLimit: 300,
    getSymbols: syms.get,
    pageLimit: endMs => endMs ? 100 : 300,
    async getBars(sym, tf, endMs, limit){
      const n = await nat(sym);
      const url = endMs
        ? '/api/v5/market/history-candles?instId=' + n + '&bar=' + OKX_TF[tf] + '&limit=' + Math.min(100, limit || 100) + '&after=' + endMs
        : '/api/v5/market/candles?instId=' + n + '&bar=' + OKX_TF[tf] + '&limit=' + Math.min(300, limit || 300);
      const rows = await okxGet(url);
      return rows.map(parseK).filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return lateSub(nat(sym), n => okxBiz.sub('candle' + OKX_TF[tf] + '|' + n, m => (m.data || []).forEach(k => onBar(parseK(k)))));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(s => lateSub(nat(s), n => okxPub.sub('tickers|' + n, m => (m.data || []).forEach(d => onTick({ sym: s, price: +d.last, open: +d.open24h })))));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const n = await nat(sym);
      const [t, oi, fr] = await Promise.all([
        okxGet('/api/v5/market/ticker?instId=' + n),
        perp ? okxGet('/api/v5/public/open-interest?instType=SWAP&instId=' + n).catch(() => []) : [],
        perp ? okxGet('/api/v5/public/funding-rate?instId=' + n).catch(() => []) : [],
      ]);
      const d = t[0] || {};
      return stat({ last: +d.last, open: +d.open24h, high: +d.high24h, low: +d.low24h,
        vol: perp ? +d.volCcy24h : +d.vol24h, qvol: perp ? +d.volCcy24h * +d.last : +d.volCcy24h,
        oi: oi[0] ? +oi[0].oiCcy : null, funding: fr[0] ? +fr[0].fundingRate * 100 : null });
    },
    async getInfo(sym){
      if(!perp) return null;
      const n = await nat(sym);
      const [fr, mk] = await Promise.all([okxGet('/api/v5/public/funding-rate?instId=' + n), okxGet('/api/v5/public/mark-price?instType=SWAP&instId=' + n)]);
      const f = fr[0] || {}, m = mk[0] || {};
      return { mark: +m.markPx, index: null, funding: +f.fundingRate * 100, nextFunding: Number(f.fundingTime) || null };
    },
  };
}

/* ======================================== COINBASE ======================================== */
const CB = 'https://api.exchange.coinbase.com';
const CB_TF = { '1m': 60, '5m': 300, '15m': 900, '1h': 3600, '6h': 21600, '1d': 86400 };
const cbHub = makeHub({
  url: 'wss://ws-feed.exchange.coinbase.com', batch: 20,
  subMsg: keys => ({ type: 'subscribe', product_ids: keys.map(k => k.split('|')[1]), channels: ['ticker'] }),
  unsubMsg: k => ({ type: 'unsubscribe', product_ids: [k.split('|')[1]], channels: ['ticker'] }),
  keyOf: m => m && m.type === 'ticker' && m.product_id ? 'ticker|' + m.product_id : null,
});
const coinbase = (function(){
  const syms = memoSymbols(async () => {
    const list = await withRetry(() => getJSON(CB + '/products'));
    return list.filter(c => c.status === 'online' && !c.trading_disabled && ['USD', 'USDT', 'USDC', 'EUR'].includes(c.quote_currency)).map(c => {
      const sym = c.base_currency + c.quote_currency;
      return cleanPair(c.base_currency, sym) ? { id: 'COINBASE:' + sym, ex: 'COINBASE', sym, base: c.base_currency, quote: c.quote_currency, market: 'spot', prec: decOf(c.quote_increment), nat: c.id } : null;
    }).filter(Boolean);
  });
  const nat = async sym => (await syms.nat(sym, s => { const p = splitSym(s); return { nat: p.base + '-' + p.quote }; })).nat;
  return {
    id: 'COINBASE', name: 'Coinbase', brand: 'Coinbase', market: 'spot', tfs: Object.keys(CB_TF), maxLimit: 300,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs, limit){
      const n = await nat(sym), g = CB_TF[tf], cnt = Math.min(300, limit || 300);
      let url = CB + '/products/' + n + '/candles?granularity=' + g;
      if(endMs){
        const end = Math.floor((endMs - 1) / 1000), start = end - cnt * g;
        url += '&start=' + new Date(start * 1000).toISOString() + '&end=' + new Date(end * 1000).toISOString();
      }
      const rows = await withRetry(() => getJSON(url));
      return rows.map(k => ({ time: k[0], low: +k[1], high: +k[2], open: +k[3], close: +k[4], volume: +k[5] }))
        .map(b => ({ time: b.time, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume }))
        .filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    // Coinbase devuelve paginas vacias en huecos sin operaciones (monedas nuevas): se corta ahi
    subscribeBars(sym, tf, lastBar, onBar){
      const push = tradeBarBuilder(tf, lastBar, onBar);
      return lateSub(nat(sym), n => cbHub.sub('ticker|' + n, m => push(+m.price, +m.last_size, Date.parse(m.time) || Date.now())));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(s => lateSub(nat(s), n => cbHub.sub('ticker|' + n, m => onTick({ sym: s, price: +m.price, open: +m.open_24h }))));
      if(list.length) list.forEach(s => nat(s).then(n => getJSON(CB + '/products/' + n + '/stats')).then(d => onTick({ sym: s, price: +d.last, open: +d.open })).catch(() => {}));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const d = await getJSON(CB + '/products/' + (await nat(sym)) + '/stats');
      return stat({ last: +d.last, open: +d.open, high: +d.high, low: +d.low, vol: +d.volume, qvol: +d.volume * +d.last });
    },
    async getInfo(){ return null; },
  };
})();

/* ======================================== KRAKEN ======================================== */
const KR = 'https://api.kraken.com';
const KR_TF = { '1m': 1, '5m': 5, '15m': 15, '30m': 30, '1h': 60, '4h': 240, '1d': 1440, '1w': 10080 };
const KR_FIX = { XBT: 'BTC', XDG: 'DOGE' };
async function krGet(path){
  const j = await withRetry(() => getJSON(KR + path));
  if(j.error && j.error.length) throw new Error(j.error[0]);
  return j.result;
}
const krHub = makeHub({
  url: 'wss://ws.kraken.com/v2', batch: 1, pingMs: 30000, ping: { method: 'ping' },
  subMsg: keys => { const [channel, iv, symbol] = keys[0].split('|'); return { method: 'subscribe', params: channel === 'ohlc' ? { channel, symbol: [symbol], interval: +iv } : { channel, symbol: [symbol] } }; },
  unsubMsg: k => { const [channel, iv, symbol] = k.split('|'); return { method: 'unsubscribe', params: channel === 'ohlc' ? { channel, symbol: [symbol], interval: +iv } : { channel, symbol: [symbol] } }; },
  keyOf: m => {
    if(!m || !Array.isArray(m.data) || !m.data[0] || !m.channel) return null;
    const d = m.data[0];
    return m.channel === 'ohlc' ? 'ohlc|' + d.interval + '|' + d.symbol : m.channel === 'ticker' ? 'ticker|0|' + d.symbol : null;
  },
});
const kraken = (function(){
  const syms = memoSymbols(async () => {
    const r = await krGet('/0/public/AssetPairs');
    return Object.keys(r).map(k => {
      const c = r[k];
      if(!c.wsname || (c.status && c.status !== 'online')) return null;
      let [base, quote] = c.wsname.split('/');
      base = KR_FIX[base] || base; quote = KR_FIX[quote] || quote;
      if(!['USD', 'USDT', 'USDC', 'EUR'].includes(quote)) return null;
      const sym = base + quote;
      return cleanPair(base, sym) ? { id: 'KRAKEN:' + sym, ex: 'KRAKEN', sym, base, quote, market: 'spot', prec: +c.pair_decimals, nat: c.altname, key: k, ws: base + '/' + quote } : null;
    }).filter(Boolean);
  });
  const info = sym => syms.nat(sym, s => { const p = splitSym(s); return { nat: s.replace(/^BTC/, 'XBT'), ws: p.base + '/' + p.quote }; });
  return {
    id: 'KRAKEN', name: 'Kraken', brand: 'Kraken', market: 'spot', tfs: Object.keys(KR_TF), maxLimit: 720,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs){
      if(endMs) return []; // Kraken solo entrega las ultimas 720 velas
      const n = (await info(sym)).nat;
      const r = await krGet('/0/public/OHLC?pair=' + n + '&interval=' + KR_TF[tf]);
      const k = Object.keys(r).find(x => x !== 'last');
      return (r[k] || []).map(b => ({ time: +b[0], open: +b[1], high: +b[2], low: +b[3], close: +b[4], volume: +b[6] }));
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return lateSub(info(sym), s => krHub.sub('ohlc|' + KR_TF[tf] + '|' + s.ws, m => (m.data || []).forEach(d => {
        if(d.symbol !== s.ws) return;
        onBar({ time: Math.floor(Date.parse(d.interval_begin) / 1000), open: +d.open, high: +d.high, low: +d.low, close: +d.close, volume: +d.volume });
      })));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(sym => lateSub(info(sym), s => krHub.sub('ticker|0|' + s.ws, m => (m.data || []).forEach(d => {
        if(d.symbol === s.ws) onTick({ sym, price: +d.last, open: +d.last - +d.change });
      }))));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const n = (await info(sym)).nat;
      const r = await krGet('/0/public/Ticker?pair=' + n);
      const d = r[Object.keys(r)[0]] || {};
      const last = +(d.c || [])[0];
      return stat({ last, open: +d.o, high: +(d.h || [])[1], low: +(d.l || [])[1], vol: +(d.v || [])[1], qvol: +(d.v || [])[1] * +(d.p || [])[1] });
    },
    async getInfo(){ return null; },
  };
})();

/* ======================================== BITSTAMP ======================================== */
const BS = 'https://www.bitstamp.net';
const BS_TF = { '1m': 60, '3m': 180, '5m': 300, '15m': 900, '30m': 1800, '1h': 3600, '2h': 7200, '4h': 14400, '6h': 21600, '12h': 43200, '1d': 86400, '3d': 259200 };
const bsHub = makeHub({
  url: 'wss://ws.bitstamp.net', batch: 1, pingMs: 25000, ping: { event: 'bts:heartbeat' },
  subMsg: keys => ({ event: 'bts:subscribe', data: { channel: keys[0] } }),
  unsubMsg: k => ({ event: 'bts:unsubscribe', data: { channel: k } }),
  keyOf: m => m && m.event === 'trade' && m.channel ? m.channel : null,
});
let bsTickCache = null;
function bsTickers(){
  if(bsTickCache && Date.now() - bsTickCache.t < 8000) return bsTickCache.p;
  const p = getJSON(BS + '/api/v2/ticker/').catch(e => { bsTickCache = null; throw e; });
  bsTickCache = { t: Date.now(), p };
  return p;
}
const bitstamp = (function(){
  const syms = memoSymbols(async () => {
    const list = await withRetry(() => getJSON(BS + '/api/v2/trading-pairs-info/'));
    return list.filter(c => c.trading === 'Enabled' && c.instant_and_market_orders !== 'Disabled').map(c => {
      const [base, quote] = c.name.split('/');
      if(!['USD', 'USDT', 'USDC', 'EUR'].includes(quote)) return null;
      const sym = base + quote;
      return cleanPair(base, sym) ? { id: 'BITSTAMP:' + sym, ex: 'BITSTAMP', sym, base, quote, market: 'spot', prec: +c.counter_decimals, nat: c.url_symbol, pair: c.name } : null;
    }).filter(Boolean);
  });
  const nat = async sym => (await syms.nat(sym, s => ({ nat: s.toLowerCase() }))).nat;
  const pairName = async sym => (await syms.nat(sym, s => { const p = splitSym(s); return { pair: p.base + '/' + p.quote }; })).pair;
  return {
    id: 'BITSTAMP', name: 'Bitstamp', brand: 'Bitstamp', market: 'spot', tfs: Object.keys(BS_TF), maxLimit: 1000,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs, limit){
      let url = BS + '/api/v2/ohlc/' + (await nat(sym)) + '/?step=' + BS_TF[tf] + '&limit=' + Math.min(1000, limit || 1000);
      if(endMs) url += '&end=' + Math.floor((endMs - 1) / 1000);
      const j = await withRetry(() => getJSON(url));
      return ((j.data && j.data.ohlc) || []).map(b => ({ time: +b.timestamp, open: +b.open, high: +b.high, low: +b.low, close: +b.close, volume: +b.volume }))
        .filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      const push = tradeBarBuilder(tf, lastBar, onBar);
      return lateSub(nat(sym), n => bsHub.sub('live_trades_' + n, m => { const d = m.data || {}; push(+d.price, +d.amount, d.microtimestamp ? +d.microtimestamp / 1000 : +d.timestamp * 1000); }));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(s => lateSub(nat(s), n => bsHub.sub('live_trades_' + n, m => { const d = m.data || {}; if(d.price) onTick({ sym: s, price: +d.price }); })));
      const snap = () => bsTickers().then(all => Promise.all(list.map(async s => {
        const pn = await pairName(s), d = all.find(x => x.pair === pn);
        if(d) onTick({ sym: s, price: +d.last, open: +d.open });
      }))).catch(() => {});
      if(list.length) snap();
      const t = list.length ? setInterval(snap, 60000) : null;
      return () => { clearInterval(t); offs.forEach(f => f()); };
    },
    async getStats(sym){
      const d = await getJSON(BS + '/api/v2/ticker/' + (await nat(sym)) + '/');
      return stat({ last: +d.last, open: +d.open, high: +d.high, low: +d.low, vol: +d.volume, qvol: +d.volume * +d.vwap });
    },
    async getInfo(){ return null; },
  };
})();

/* ======================================== GATE ======================================== */
const GATE = 'https://api.gateio.ws/api/v4';
const GATE_TF = { '1m': '1m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1h', '4h': '4h', '8h': '8h', '1d': '1d', '1w': '7d' };
function gateHub(fut){
  const pre = fut ? 'futures.' : 'spot.';
  return makeHub({
    url: fut ? 'wss://fx-ws.gateio.ws/v4/ws/usdt' : 'wss://api.gateio.ws/ws/v4/', batch: 1, pingMs: 20000,
    ping: () => ({ time: Math.floor(Date.now() / 1000), channel: pre + 'ping' }),
    subMsg: keys => { const [ch, ...pl] = keys[0].split('|'); return { time: Math.floor(Date.now() / 1000), channel: pre + ch, event: 'subscribe', payload: pl }; },
    unsubMsg: k => { const [ch, ...pl] = k.split('|'); return { time: Math.floor(Date.now() / 1000), channel: pre + ch, event: 'unsubscribe', payload: pl }; },
    keyOf: m => {
      if(!m || m.event !== 'update' || !m.result) return null;
      const r = Array.isArray(m.result) ? m.result[0] : m.result; if(!r) return null;
      const ch = m.channel.replace(pre, '');
      if(ch === 'candlesticks'){ const i = r.n.indexOf('_'); return 'candlesticks|' + r.n.slice(0, i) + '|' + r.n.slice(i + 1); }
      if(ch === 'tickers') return 'tickers|' + (r.currency_pair || r.contract);
      return null;
    },
  });
}
function gateAdapter(fut){
  const id = fut ? 'GATEF' : 'GATE';
  const hub = gateHub(fut);
  const syms = memoSymbols(async () => {
    if(fut){
      const list = await withRetry(() => getJSON(GATE + '/futures/usdt/contracts'));
      return list.filter(c => !c.in_delisting && (!c.status || c.status === 'trading')).map(c => {
        const [base, quote] = c.name.split('_'); const sym = base + quote;
        return cleanPair(base, sym) ? { id: id + ':' + sym + '.P', ex: id, sym, base, quote, market: 'perp', prec: decOf(c.order_price_round), nat: c.name, mult: +c.quanto_multiplier || 1 } : null;
      }).filter(Boolean);
    }
    const list = await withRetry(() => getJSON(GATE + '/spot/currency_pairs'));
    return list.filter(c => c.trade_status === 'tradable' && (c.quote === 'USDT' || c.quote === 'USDC')).map(c => {
      const sym = c.base + c.quote;
      return cleanPair(c.base, sym) ? { id: id + ':' + sym, ex: id, sym, base: c.base, quote: c.quote, market: 'spot', prec: +c.precision, nat: c.id } : null;
    }).filter(Boolean);
  });
  const info = sym => syms.nat(sym, s => { const p = splitSym(s); return { nat: p.base + '_' + p.quote, mult: 1 }; });
  const nat = async sym => (await info(sym)).nat;
  return {
    id, name: fut ? 'Gate Futuros' : 'Gate', brand: 'Gate', market: fut ? 'perp' : 'spot', tfs: Object.keys(GATE_TF), maxLimit: 1000,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs, limit){
      const s = await info(sym);
      const lim = Math.min(1000, limit || 1000);
      let url = fut ? GATE + '/futures/usdt/candlesticks?contract=' + s.nat : GATE + '/spot/candlesticks?currency_pair=' + s.nat;
      url += '&interval=' + GATE_TF[tf];
      if(endMs){ const to = Math.floor((endMs - 1) / 1000); url += '&to=' + to + '&from=' + (to - lim * TF_MS[tf] / 1000); }
      else url += '&limit=' + lim;
      const rows = await withRetry(() => getJSON(url));
      return rows.map(k => fut
        ? { time: +k.t, open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v * (s.mult || 1) }
        : { time: +k[0], open: +k[5], high: +k[3], low: +k[4], close: +k[2], volume: +k[6] })
        .filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return lateSub(info(sym), s => hub.sub('candlesticks|' + GATE_TF[tf] + '|' + s.nat, m => {
        [].concat(m.result || []).forEach(k => onBar({ time: +k.t, open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: fut ? +k.v * (s.mult || 1) : +k.a }));
      }));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(sym => lateSub(nat(sym), n => hub.sub('tickers|' + n, m => {
        [].concat(m.result || []).forEach(d => { const last = +d.last, ch = +d.change_percentage; onTick({ sym, price: last, open: isFinite(ch) ? last / (1 + ch / 100) : null }); });
      })));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const n = await nat(sym);
      const d = (await getJSON(fut ? GATE + '/futures/usdt/tickers?contract=' + n : GATE + '/spot/tickers?currency_pair=' + n))[0] || {};
      const last = +d.last, ch = +d.change_percentage;
      return stat({ last, open: isFinite(ch) ? last / (1 + ch / 100) : null, high: +d.high_24h, low: +d.low_24h,
        vol: fut ? +d.volume_24h_base : +d.base_volume, qvol: fut ? +d.volume_24h_quote : +d.quote_volume,
        oi: null, funding: fut && d.funding_rate != null ? +d.funding_rate * 100 : null });
    },
    async getInfo(sym){
      if(!fut) return null;
      const c = await getJSON(GATE + '/futures/usdt/contracts/' + (await nat(sym)));
      return { mark: +c.mark_price, index: +c.index_price, funding: +c.funding_rate * 100, nextFunding: c.funding_next_apply ? c.funding_next_apply * 1000 : null };
    },
  };
}

/* ======================================== HTX (spot) ========================================
   Velas: solo las ULTIMAS 2000 (no deja pedir mas viejas). El WebSocket manda todo comprimido en
   gzip (se descomprime con DecompressionStream del navegador) y pide contestar cada "ping".
   Los perpetuos de HTX no se agregan: su lista de contratos no manda CORS. */
const HTX = 'https://api.huobi.pro';
const HTX_TF = { '1m': '1min', '5m': '5min', '15m': '15min', '30m': '30min', '1h': '60min', '4h': '4hour', '1d': '1day', '1w': '1week', '1M': '1mon' };
const htxHub = (function(){
  const handlers = new Map();
  let ws = null, closed = false, retry = 0;
  const unzip = buf => new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const send = o => { if(ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
  function open(){
    if(closed || typeof DecompressionStream === 'undefined') return;
    try { ws = new WebSocket('wss://api.huobi.pro/ws'); } catch(e){ return; }
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => { retry = 0; [...handlers.keys()].forEach(ch => send({ sub: ch, id: ch })); };
    ws.onmessage = ev => {
      (typeof ev.data === 'string' ? Promise.resolve(ev.data) : unzip(ev.data)).then(txt => {
        const m = JSON.parse(txt);
        if(m.ping){ send({ pong: m.ping }); return; }
        const set = m.ch && m.tick ? handlers.get(m.ch) : null;
        if(set) set.forEach(fn => { try { fn(m); } catch(e){ console.error(e); } });
      }).catch(() => {});
    };
    ws.onclose = () => { if(!closed && handlers.size) setTimeout(open, Math.min(30000, 1000 * Math.pow(2, retry++))); else ws = null; };
    ws.onerror = () => { try { ws.close(); } catch(e){} };
  }
  return {
    sub(ch, fn){
      let set = handlers.get(ch); const isNew = !set;
      if(!set){ set = new Set(); handlers.set(ch, set); }
      set.add(fn);
      if(!ws) open(); else if(isNew) send({ sub: ch, id: ch });
      return () => { set.delete(fn); if(!set.size){ handlers.delete(ch); send({ unsub: ch, id: ch }); } };
    },
  };
})();
const htx = (function(){
  const syms = memoSymbols(async () => {
    const j = await withRetry(() => getJSON(HTX + '/v2/settings/common/symbols'));
    return (j.data || []).filter(c => c.state === 'online' && (c.qc === 'usdt' || c.qc === 'usdc')).map(c => {
      const base = String(c.bc).toUpperCase(), quote = String(c.qc).toUpperCase(), sym = base + quote;
      return cleanPair(base, sym) ? { id: 'HTX:' + sym, ex: 'HTX', sym, base, quote, market: 'spot', prec: +c.tpp, nat: c.sc } : null;
    }).filter(Boolean);
  });
  const nat = async sym => (await syms.nat(sym, s => ({ nat: s.toLowerCase() }))).nat;
  const parseK = k => ({ time: +k.id, open: +k.open, high: +k.high, low: +k.low, close: +k.close, volume: +k.amount });
  return {
    id: 'HTX', name: 'HTX', brand: 'HTX', market: 'spot', tfs: Object.keys(HTX_TF), maxLimit: 2000,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs, limit){
      if(endMs) return []; // HTX solo entrega las ultimas 2000 velas
      const n = await nat(sym);
      const j = await withRetry(async () => {
        const r = await getJSON(HTX + '/market/history/kline?symbol=' + n + '&period=' + HTX_TF[tf] + '&size=' + Math.min(2000, limit || 2000));
        if(r.status !== 'ok') throw new Error(r['err-msg'] || 'HTX error');
        return r;
      });
      return (j.data || []).map(parseK).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return lateSub(nat(sym), n => htxHub.sub('market.' + n + '.kline.' + HTX_TF[tf], m => onBar(parseK(m.tick))));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(s => lateSub(nat(s), n => htxHub.sub('market.' + n + '.detail', m => onTick({ sym: s, price: +m.tick.close, open: +m.tick.open }))));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const j = await getJSON(HTX + '/market/detail?symbol=' + (await nat(sym)));
      const d = j.tick || {};
      return stat({ last: +d.close, open: +d.open, high: +d.high, low: +d.low, vol: +d.amount, qvol: +d.vol });
    },
    async getInfo(){ return null; },
  };
})();

/* ======================================== CRYPTO.COM (spot + perpetuos) ========================================
   Velas max 300 por pedido, paginas viejas con end_ts. WebSocket: velas y tickers; el servidor manda
   "public/heartbeat" y hay que contestarlo o corta la conexion. */
const CDC = 'https://api.crypto.com/exchange/v1/public/';
const CDC_TF = { '1m': '1m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1h', '2h': '2h', '4h': '4h', '12h': '12h', '1d': '1D', '1w': '7D', '1M': '1M' };
async function cdcGet(path){
  const j = await withRetry(async () => {
    const r = await getJSON(CDC + path);
    if(r.code !== 0) throw new Error(r.message || 'Crypto.com error');
    return r;
  });
  return (j.result && j.result.data) || [];
}
let cdcNonce = 1;
const cdcHub = makeHub({
  url: 'wss://stream.crypto.com/exchange/v1/market', batch: 10,
  subMsg: keys => ({ id: cdcNonce++, method: 'subscribe', params: { channels: keys }, nonce: Date.now() }),
  unsubMsg: k => ({ id: cdcNonce++, method: 'unsubscribe', params: { channels: [k] }, nonce: Date.now() }),
  onRaw: (m, send) => { if(m && m.method === 'public/heartbeat'){ send({ id: m.id, method: 'public/respond-heartbeat' }); return true; } return false; },
  keyOf: m => m && m.result && m.result.subscription && m.result.data ? m.result.subscription : null,
});
function cdcAdapter(perp){
  const id = perp ? 'CDCF' : 'CDC';
  let instPr = null;
  const allInst = () => instPr || (instPr = cdcGet('get-instruments').catch(e => { instPr = null; throw e; }));
  const syms = memoSymbols(async () => {
    const list = await allInst();
    return list.filter(c => c.tradable !== false && c.inst_type === (perp ? 'PERPETUAL_SWAP' : 'CCY_PAIR') && ['USD', 'USDT', 'USDC'].includes(c.quote_ccy)).map(c => {
      const sym = c.base_ccy + c.quote_ccy;
      return cleanPair(c.base_ccy, sym) ? { id: id + ':' + sym + (perp ? '.P' : ''), ex: id, sym, base: c.base_ccy, quote: c.quote_ccy, market: perp ? 'perp' : 'spot', prec: decOf(c.price_tick_size), nat: c.symbol } : null;
    }).filter(Boolean);
  });
  const nat = async sym => (await syms.nat(sym, s => { const p = splitSym(s); return { nat: perp ? p.base + p.quote + '-PERP' : p.base + '_' + p.quote }; })).nat;
  const parseK = k => ({ time: Math.floor(+k.t / 1000), open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v });
  return {
    id, name: perp ? 'Crypto.com Futuros' : 'Crypto.com', brand: 'Crypto.com', market: perp ? 'perp' : 'spot', tfs: Object.keys(CDC_TF), maxLimit: 300,
    getSymbols: syms.get,
    async getBars(sym, tf, endMs, limit){
      let path = 'get-candlestick?instrument_name=' + (await nat(sym)) + '&timeframe=' + CDC_TF[tf] + '&count=' + Math.min(300, limit || 300);
      if(endMs) path += '&end_ts=' + (endMs - 1);
      return (await cdcGet(path)).map(parseK).filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return lateSub(nat(sym), n => cdcHub.sub('candlestick.' + CDC_TF[tf] + '.' + n, m => (m.result.data || []).forEach(k => onBar(parseK(k)))));
    },
    subscribeTickers(list, onTick){
      const offs = list.map(s => lateSub(nat(s), n => cdcHub.sub('ticker.' + n, m => (m.result.data || []).forEach(d => {
        const last = +d.a, ch = +d.c; onTick({ sym: s, price: last, open: isFinite(ch) ? last / (1 + ch) : null });
      }))));
      return () => offs.forEach(f => f());
    },
    async getStats(sym){
      const d = (await cdcGet('get-tickers?instrument_name=' + (await nat(sym))))[0] || {};
      const last = +d.a, ch = +d.c;
      return stat({ last, open: isFinite(ch) ? last / (1 + ch) : null, high: +d.h, low: +d.l, vol: +d.v, qvol: +d.vv, oi: d.oi != null ? +d.oi : null });
    },
    async getInfo(sym){
      if(!perp) return null;
      const n = await nat(sym);
      const [fr, mk] = await Promise.all([cdcGet('get-valuations?instrument_name=' + n + '&valuation_type=funding_rate&count=1'), cdcGet('get-valuations?instrument_name=' + n + '&valuation_type=mark_price&count=1')]);
      const next = Math.ceil(Date.now() / 36e5) * 36e5; // cobra cada hora
      return { mark: mk[0] ? +mk[0].v : null, index: null, funding: fr[0] ? +fr[0].v * 100 : null, nextFunding: next };
    },
  };
}

/* ======================== estadisticas 24h de los exchanges de datos.js ======================== */
EXCHANGES.BINANCE.brand = 'Binance'; EXCHANGES.BINANCEF.brand = 'Binance';
EXCHANGES.BITGET.brand = 'Bitget'; EXCHANGES.BITGETS.brand = 'Bitget';
EXCHANGES.BYBIT.brand = 'Bybit'; EXCHANGES.BYBITS.brand = 'Bybit';
EXCHANGES.BITUNIX.brand = 'Bitunix';
EXCHANGES.BINANCE.getStats = async sym => {
  const d = await getJSON('https://data-api.binance.vision/api/v3/ticker/24hr?symbol=' + sym);
  return stat({ last: +d.lastPrice, open: +d.openPrice, high: +d.highPrice, low: +d.lowPrice, vol: +d.volume, qvol: +d.quoteVolume });
};
EXCHANGES.BINANCEF.getStats = async sym => {
  const [d, oi] = await Promise.all([getJSON('https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=' + sym),
    getJSON('https://fapi.binance.com/fapi/v1/openInterest?symbol=' + sym).catch(() => null)]);
  return stat({ last: +d.lastPrice, open: +d.openPrice, high: +d.highPrice, low: +d.lowPrice, vol: +d.volume, qvol: +d.quoteVolume, oi: oi ? +oi.openInterest : null });
};
EXCHANGES.BITGETS.getStats = async sym => {
  const d = (await D.bitgetGet('/api/v2/spot/market/tickers?symbol=' + sym))[0] || {};
  return stat({ last: +d.lastPr, open: +d.open, high: +d.high24h, low: +d.low24h, vol: +d.baseVolume, qvol: +d.quoteVolume });
};
EXCHANGES.BITGET.getStats = async sym => {
  const d = (await D.bitgetGet('/api/v2/mix/market/ticker?symbol=' + sym + '&productType=usdt-futures'))[0] || {};
  return stat({ last: +d.lastPr, open: +d.open24h, high: +d.high24h, low: +d.low24h, vol: +d.baseVolume, qvol: +d.quoteVolume,
    oi: d.holdingAmount != null ? +d.holdingAmount : null, funding: d.fundingRate != null ? +d.fundingRate * 100 : null });
};
['BYBIT', 'BYBITS'].forEach(k => {
  const cat = k === 'BYBIT' ? 'linear' : 'spot';
  EXCHANGES[k].getStats = async sym => {
    const r = await D.bybitGet('/v5/market/tickers?category=' + cat + '&symbol=' + sym);
    const d = (r.list || [])[0] || {};
    return stat({ last: +d.lastPrice, open: +d.prevPrice24h, high: +d.highPrice24h, low: +d.lowPrice24h, vol: +d.volume24h, qvol: +d.turnover24h,
      oi: d.openInterest != null ? +d.openInterest : null, funding: d.fundingRate != null ? +d.fundingRate * 100 : null });
  };
});
EXCHANGES.BITUNIX.getStats = async sym => {
  const j = await getJSON(D.WORKER_ROOT + '/bitunix/api/v1/futures/market/tickers?symbols=' + sym);
  const d = (j.data || [])[0] || {};
  return stat({ last: +d.lastPrice, open: +d.open, high: +d.high, low: +d.low, vol: +(d.baseVol || d.volume), qvol: +(d.quoteVol || d.turnover) });
};

/* registro: el orden de este objeto = el orden en el buscador y en "Todas las fuentes" (pedido de
   Juan: Binance Spot, Binance Futuros, Bitget, Bybit ... y Bitunix de ultimo, por el Worker) */
const ADD = { OKX: okxAdapter(false), OKXF: okxAdapter(true), COINBASE: coinbase, KRAKEN: kraken, BITSTAMP: bitstamp, GATE: gateAdapter(false), GATEF: gateAdapter(true),
  HTX: htx, CDC: cdcAdapter(false), CDCF: cdcAdapter(true) };
const ORDER = ['BINANCE', 'BINANCEF', 'BITGETS', 'BITGET', 'BYBITS', 'BYBIT', 'OKX', 'OKXF', 'COINBASE', 'KRAKEN', 'BITSTAMP', 'GATE', 'GATEF', 'HTX', 'CDC', 'CDCF', 'BITUNIX'];
const old = { ...EXCHANGES };
Object.keys(EXCHANGES).forEach(k => delete EXCHANGES[k]);
ORDER.forEach(k => { const a = ADD[k] || old[k]; if(a) EXCHANGES[k] = a; });
Object.keys(old).forEach(k => { if(!EXCHANGES[k]) EXCHANGES[k] = old[k]; });
D.splitSym = splitSym;
D.EX_ORDER = Object.keys(EXCHANGES);
})();
