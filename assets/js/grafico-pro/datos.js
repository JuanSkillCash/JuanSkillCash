/* Grafico Pro - capa de DATOS (dic-2026). Un "adaptador" por exchange con la MISMA interfaz:
     getSymbols()                      -> [{id, ex, sym, base, quote, market:'perp'|'spot', prec}]
     getBars(sym, tf, endMs, limit)    -> velas ASCENDENTES {time(seg UTC), open, high, low, close, volume}
                                          (endMs = null: las mas recientes; si no, las que terminan antes)
     subscribeBars(sym, tf, lastBar, onBar) -> funcion para cancelar. onBar recibe la vela EN CURSO.
     subscribeTickers(syms, onTick)    -> cancelar. onTick({sym, price, open}) (para la watchlist)
     getInfo(sym)                      -> {mark, index, funding(%), nextFunding(ms)} (solo perpetuos)
   ID propio de simbolo: EXCHANGE:BASEQUOTE[.P]  ej. BITUNIX:SOLUSDT.P, BINANCE:SOLUSDT, BINANCEF:SOLUSDT.P

   De donde sale cada cosa (comprobado con .github/workflows/debug-bitunix-market.yml):
   - Bitunix REST NO manda CORS -> pasa por el Worker skillcash-mercados (con cache). Solo entrega
     velas CERRADAS y como maximo 200 por llamada, de la mas nueva a la mas vieja. La vela en curso se
     arma con su WebSocket (canal market_kline_<tf>, ojo: 1h se llama "60min"; "1h" llega vacio).
   - Binance spot: data-api.binance.vision (CORS abierto y sin bloqueo a EE. UU.; api.binance.com da
     451 desde EE. UU.) + WebSocket data-stream.binance.vision.
   - Binance futuros USD-M: fapi.binance.com / fstream.binance.com. Bloqueado en EE. UU. y en
     algunos paises: si falla se muestra un aviso, no se rompe nada. */
(function(){
'use strict';

const WORKER = 'https://skillcash-mercados.juanchodigital86.workers.dev/bitunix';
const TF_MS = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5,
  '6h': 216e5, '8h': 288e5, '12h': 432e5, '1d': 864e5, '3d': 2592e5, '1w': 6048e5, '1M': 2592e6 };
const NATIVE_TFS = Object.keys(TF_MS);

/* siguiente inicio de vela despues de "t" (ms). Mes: calendario UTC; el resto: suma fija */
function nextBarStart(t, tf){
  if(tf === '1M'){ const d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1); }
  return t + TF_MS[tf];
}

function precFromPrice(p){
  if(!(p > 0)) return 2;
  return Math.max(2, Math.min(8, Math.ceil(-Math.log10(p)) + 4));
}

async function getJSON(url, opts){
  const res = await fetch(url, opts);
  if(!res.ok){
    const err = new Error('HTTP ' + res.status);
    err.status = res.status;
    throw err;
  }
  return res.json();
}
/* reintenta cuando el exchange frena por "demasiadas consultas" o falla la red (espera creciente) */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function withRetry(fn, tries){
  let last;
  for(let i = 0; i < (tries || 4); i++){
    if(i) await sleep(600 * Math.pow(2, i - 1));
    try { return await fn(); }
    catch(e){
      last = e;
      const retriable = e instanceof TypeError || e.status === 429 || e.status >= 500 || /frequen|limit|busy/i.test(e.message || '');
      if(!retriable) throw e;
    }
  }
  throw last;
}

/* WebSocket que se reconecta solo (espera creciente) y re-suscribe lo que estaba activo */
function makeSocket(url, { onOpen, onMessage, pingMs, ping }){
  let ws = null, closed = false, retry = 0, pingTimer = null, reconnectTimer = null;
  function open(){
    if(closed) return;
    try { ws = new WebSocket(url); } catch(e){ schedule(); return; }
    ws.onopen = () => {
      retry = 0;
      onOpen && onOpen(send);
      if(pingMs && ping){ clearInterval(pingTimer); pingTimer = setInterval(() => send(ping()), pingMs); }
    };
    ws.onmessage = ev => { try { onMessage(JSON.parse(ev.data)); } catch(e){} };
    ws.onclose = () => { clearInterval(pingTimer); schedule(); };
    ws.onerror = () => { try { ws.close(); } catch(e){} };
  }
  function schedule(){
    if(closed) return;
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(open, Math.min(30000, 1000 * Math.pow(2, retry++)));
  }
  function send(obj){ if(ws && ws.readyState === 1) ws.send(typeof obj === 'string' ? obj : JSON.stringify(obj)); }
  open();
  return {
    send,
    close(){ closed = true; clearInterval(pingTimer); clearTimeout(reconnectTimer); try { ws && ws.close(); } catch(e){} },
  };
}

/* ============================ BITUNIX (perpetuos) ============================ */
const BITUNIX_WS_CH = { '1m': '1min', '3m': '3min', '5m': '5min', '15m': '15min', '30m': '30min', '1h': '60min',
  '2h': '2h', '4h': '4h', '6h': '6h', '8h': '8h', '12h': '12h', '1d': '1day', '3d': '3day', '1w': '1week', '1M': '1month' };

/* un solo WebSocket de Bitunix compartido por el grafico y la watchlist */
const bitunixHub = (function(){
  const handlers = new Map(); // "ch|symbol" -> Set(fn)
  let sock = null;
  function key(ch, sym){ return ch + '|' + sym; }
  function ensure(){
    if(sock) return;
    sock = makeSocket('wss://fapi.bitunix.com/public/', {
      onOpen(send){
        const args = [...handlers.keys()].map(k => { const [ch, symbol] = k.split('|'); return { symbol, ch }; });
        // de a 20 por mensaje (el WS desconecta si se mandan mas de 5 mensajes por segundo)
        for(let i = 0; i < args.length; i += 20) send({ op: 'subscribe', args: args.slice(i, i + 20) });
      },
      onMessage(m){
        if(!m || !m.ch || !m.symbol) return;
        const set = handlers.get(key(m.ch, m.symbol));
        if(set) set.forEach(fn => { try { fn(m); } catch(e){ console.error(e); } });
      },
      pingMs: 20000,
      ping: () => ({ op: 'ping', ping: Math.floor(Date.now() / 1000) }),
    });
  }
  function sub(ch, symbol, fn){
    const k = key(ch, symbol);
    let set = handlers.get(k);
    const isNew = !set;
    if(!set){ set = new Set(); handlers.set(k, set); }
    set.add(fn);
    ensure();
    if(isNew) sock.send({ op: 'subscribe', args: [{ symbol, ch }] });
    return () => {
      set.delete(fn);
      if(!set.size){ handlers.delete(k); sock && sock.send({ op: 'unsubscribe', args: [{ symbol, ch }] }); }
    };
  }
  return { sub };
})();

const bitunix = {
  id: 'BITUNIX', name: 'Bitunix', market: 'perp', tfs: NATIVE_TFS, maxLimit: 200,
  async getSymbols(){
    const j = await getJSON(WORKER + '/api/v1/futures/market/trading_pairs');
    return (j.data || []).filter(p => p.symbolStatus === 'OPEN').map(p => ({
      id: 'BITUNIX:' + p.symbol + '.P', ex: 'BITUNIX', sym: p.symbol, base: p.base, quote: p.quote,
      market: 'perp', prec: Number(p.quotePrecision),
    }));
  },
  async getBars(sym, tf, endMs, limit){
    let url = WORKER + '/api/v1/futures/market/kline?symbol=' + sym + '&interval=' + tf + '&limit=' + Math.min(200, limit || 200);
    if(endMs) url += '&endTime=' + endMs;
    const j = await withRetry(async () => {
      const r = await getJSON(url);
      if(r.code !== 0) throw new Error(r.msg || 'Bitunix error');
      return r;
    });
    return (j.data || []).map(d => ({
      time: Math.floor(Number(d.time) / 1000), open: +d.open, high: +d.high, low: +d.low, close: +d.close, volume: +d.baseVol,
    })).filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
  },
  /* la REST da solo velas cerradas: la vela en curso empieza donde termina la ultima cerrada.
     El canal del WS manda OHLC + volumen de la vela COMPLETA en curso (sin su hora de inicio), asi
     que la hora se deduce: si el mensaje llega despues de que la vela "deberia" haber cerrado, se
     avanza a la siguiente. */
  subscribeBars(sym, tf, lastBar, onBar){
    let start = lastBar ? nextBarStart(lastBar.time * 1000, tf) : null;
    return bitunixHub.sub('market_kline_' + BITUNIX_WS_CH[tf], sym, m => {
      const d = m.data;
      if(!d || d.c == null) return;
      const ts = Number(m.ts) || Date.now();
      if(start == null) start = Math.floor(ts / TF_MS[tf]) * TF_MS[tf];
      while(nextBarStart(start, tf) <= ts) start = nextBarStart(start, tf);
      onBar({ time: Math.floor(start / 1000), open: +d.o, high: +d.h, low: +d.l, close: +d.c, volume: +d.b });
    });
  },
  subscribeTickers(syms, onTick){
    const offs = syms.map(s => bitunixHub.sub('ticker', s, m => {
      const d = m.data; if(!d) return;
      onTick({ sym: m.symbol, price: +d.la, open: +d.o });
    }));
    // primera foto inmediata por REST (el WS tarda ~1 s en mandar el primer ticker)
    if(syms.length){
      getJSON(WORKER + '/api/v1/futures/market/tickers?symbols=' + syms.join(',')).then(j => {
        (j.data || []).forEach(d => onTick({ sym: d.symbol, price: +d.lastPrice, open: +d.open }));
      }).catch(() => {});
    }
    return () => offs.forEach(f => f());
  },
  async getInfo(sym){
    const j = await getJSON(WORKER + '/api/v1/futures/market/funding_rate?symbol=' + sym);
    const d = j.data || {};
    return { mark: +d.markPrice, index: +d.indexPrice, funding: +d.fundingRate, nextFunding: Number(d.nextFundingTime) || null };
  },
};

/* ============================ BINANCE (spot y futuros USD-M) ============================ */
function binanceAdapter(cfg){
  const parseK = k => ({ time: Math.floor(k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] });
  let tickerSock = null;
  const tickerHandlers = new Map(); // sym -> Set(fn)
  function ensureTickerSock(){
    if(tickerSock) return;
    tickerSock = makeSocket(cfg.ws + '/ws', {
      onOpen(send){
        const params = [...tickerHandlers.keys()].map(s => s.toLowerCase() + '@miniTicker');
        if(params.length) send({ method: 'SUBSCRIBE', params, id: Date.now() });
      },
      onMessage(m){
        if(m && m.e === '24hrMiniTicker'){
          const set = tickerHandlers.get(m.s);
          if(set) set.forEach(fn => fn({ sym: m.s, price: +m.c, open: +m.o }));
        }
      },
    });
  }
  return {
    id: cfg.id, name: cfg.name, market: cfg.market, tfs: NATIVE_TFS, maxLimit: cfg.maxLimit,
    async getSymbols(){
      const list = await getJSON(cfg.rest + cfg.priceAll);
      const quotes = ['USDT', 'USDC', 'FDUSD', 'BTC'];
      return list.map(t => {
        const q = quotes.find(q => t.symbol.endsWith(q));
        if(!q) return null;
        if(cfg.market === 'spot' && q !== 'USDT' && q !== 'USDC') return null;
        return { id: cfg.id + ':' + t.symbol + (cfg.market === 'perp' ? '.P' : ''), ex: cfg.id, sym: t.symbol,
          base: t.symbol.slice(0, -q.length), quote: q, market: cfg.market, prec: precFromPrice(+t.price) };
      }).filter(Boolean).filter(s => !/^(.*)(UP|DOWN|BULL|BEAR)$/.test(s.base) && !/_\d+$/.test(s.sym));
    },
    async getBars(sym, tf, endMs, limit){
      let url = cfg.rest + cfg.klines + '?symbol=' + sym + '&interval=' + tf + '&limit=' + Math.min(cfg.maxLimit, limit || cfg.maxLimit);
      if(endMs) url += '&endTime=' + (endMs - 1);
      const rows = await withRetry(() => getJSON(url));
      return rows.map(parseK);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      const sock = makeSocket(cfg.ws + '/ws/' + sym.toLowerCase() + '@kline_' + tf, {
        onMessage(m){
          const k = m && m.k; if(!k) return;
          onBar({ time: Math.floor(k.t / 1000), open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v });
        },
      });
      return () => sock.close();
    },
    subscribeTickers(syms, onTick){
      const offs = syms.map(s => {
        let set = tickerHandlers.get(s);
        const isNew = !set;
        if(!set){ set = new Set(); tickerHandlers.set(s, set); }
        set.add(onTick);
        ensureTickerSock();
        if(isNew) tickerSock.send({ method: 'SUBSCRIBE', params: [s.toLowerCase() + '@miniTicker'], id: Date.now() });
        return () => {
          set.delete(onTick);
          if(!set.size){ tickerHandlers.delete(s); tickerSock.send({ method: 'UNSUBSCRIBE', params: [s.toLowerCase() + '@miniTicker'], id: Date.now() }); }
        };
      });
      if(syms.length){
        const q = encodeURIComponent(JSON.stringify(syms));
        getJSON(cfg.rest + cfg.ticker24 + '?symbols=' + q).then(list => {
          (Array.isArray(list) ? list : [list]).forEach(t => onTick({ sym: t.symbol, price: +t.lastPrice, open: +t.openPrice }));
        }).catch(() => {
          // futuros no acepta ?symbols=[...]: uno por uno
          syms.forEach(s => getJSON(cfg.rest + cfg.ticker24 + '?symbol=' + s)
            .then(t => onTick({ sym: t.symbol, price: +t.lastPrice, open: +t.openPrice })).catch(() => {}));
        });
      }
      return () => offs.forEach(f => f());
    },
    async getInfo(sym){
      if(cfg.market !== 'perp') return null;
      const d = await getJSON(cfg.rest + '/fapi/v1/premiumIndex?symbol=' + sym);
      return { mark: +d.markPrice, index: +d.indexPrice, funding: +d.lastFundingRate * 100, nextFunding: Number(d.nextFundingTime) || null };
    },
  };
}

const binance = binanceAdapter({
  id: 'BINANCE', name: 'Binance', market: 'spot', maxLimit: 1000,
  rest: 'https://data-api.binance.vision', klines: '/api/v3/klines', priceAll: '/api/v3/ticker/price', ticker24: '/api/v3/ticker/24hr',
  ws: 'wss://data-stream.binance.vision',
});
const binanceF = binanceAdapter({
  id: 'BINANCEF', name: 'Binance Futuros', market: 'perp', maxLimit: 1500,
  rest: 'https://fapi.binance.com', klines: '/fapi/v1/klines', priceAll: '/fapi/v1/ticker/price', ticker24: '/fapi/v1/ticker/24hr',
  ws: 'wss://fstream.binance.com',
});

const EXCHANGES = { BITUNIX: bitunix, BINANCE: binance, BINANCEF: binanceF };

function parseSymbolId(id){
  const m = /^([A-Z]+):([A-Z0-9]+)(\.P)?$/.exec(id || '');
  if(!m || !EXCHANGES[m[1]]) return null;
  return { id, ex: m[1], sym: m[2], adapter: EXCHANGES[m[1]] };
}

window.GPDatos = { sleep, EXCHANGES, TF_MS, NATIVE_TFS, nextBarStart, parseSymbolId, precFromPrice };
})();
