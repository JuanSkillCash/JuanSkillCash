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

const WORKER_ROOT = 'https://skillcash-mercados.juanchodigital86.workers.dev';
const WORKER = WORKER_ROOT + '/bitunix';
const TF_MS = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5,
  '6h': 216e5, '8h': 288e5, '12h': 432e5, '1d': 864e5, '3d': 2592e5, '1w': 6048e5, '1M': 2592e6 };
const NATIVE_TFS = Object.keys(TF_MS);
// dic-2026: velas de segundos (solo los exchanges que las dan: van en sus tfs, no en la lista comun)
Object.assign(TF_MS, { '1s': 1e3, '10s': 1e4 });

/* siguiente inicio de vela despues de "t" (ms). Mes: calendario UTC; el resto: suma fija */
function nextBarStart(t, tf){
  if(tf === '1M'){ const d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1); }
  return t + TF_MS[tf];
}

function precFromPrice(p){
  if(!(p > 0)) return 2;
  return Math.max(2, Math.min(8, Math.ceil(-Math.log10(p)) + 4));
}

/* Hora del exchange (D10, dic-2026): el reloj del computador puede estar adelantado o atrasado.
   Se estima la diferencia con la hora que traen los mensajes del WebSocket (Bitget/Bitunix/Bybit "ts",
   Binance "E", Gate "time_ms") y algunas respuestas REST (Bitget "requestTime", Bybit "time").
   Solo se corrige si la diferencia (mediana) pasa de 1,5 s: lo normal es la demora de la red. */
const clockSamples = []; let clockOff = 0;
function noteServerTime(ms){
  ms = Number(ms);
  if(!(ms > 1e12)) return;
  const d = ms - Date.now();
  if(Math.abs(d) > 864e5) return;
  clockSamples.push(d); if(clockSamples.length > 15) clockSamples.shift();
  const srt = clockSamples.slice().sort((a, b) => a - b), med = srt[srt.length >> 1];
  clockOff = clockSamples.length >= 3 && Math.abs(med) > 1500 ? med : 0;
}
const serverNow = () => Date.now() + clockOff;
function noteMsgTime(m){ if(m && typeof m === 'object' && !Array.isArray(m)) noteServerTime(m.ts || m.E || m.time_ms || m.requestTime || (m.retCode != null ? m.time : 0)); }

/* 22-dic-2026: TODO pedido lleva limite de tiempo (12 s; opts.limite lo cambia). Antes, si el exchange aceptaba la conexion
   y nunca contestaba, la espera era infinita y el grafico se quedaba vacio. Para Binance spot, si a los 2,5 s no ha
   contestado, se le pregunta tambien a su direccion gemela (assets/js/rapido.js, que se carga antes que este archivo).
   R1: el error trae status y "Retry-After" si el exchange lo manda y el navegador deja leerlo. */
async function getJSON(url, opts){
  // las velas son livianas; las listas de pares pesan varios MB y en una red lenta necesitan mas tiempo
  const j = await window.SKCRapido.pideJSON(url, Object.assign({ limite: /kline|candle/i.test(url) ? 12000 : 25000 }, opts));
  noteMsgTime(j);
  return j;
}
/* reintenta cuando el exchange frena por "demasiadas consultas" o falla la red (espera creciente).
   R1 (dic-2026): la espera lleva +-30 % al azar ("jitter": si un exchange se cae, no reintentan todos los
   usuarios en el mismo segundo) y respeta Retry-After cuando el exchange lo indica. */
const sleep = ms => new Promise(r => setTimeout(r, ms));
const jitter = ms => Math.round(ms * (0.7 + Math.random() * 0.6));
async function withRetry(fn, tries){
  let last;
  for(let i = 0; i < (tries || 4); i++){
    if(i) await sleep(last && last.retryAfter ? last.retryAfter : jitter(600 * Math.pow(2, i - 1)));
    try { return await fn(); }
    catch(e){
      last = e;
      const retriable = e instanceof TypeError || e.lento || e.status === 429 || e.status >= 500 || /frequen|limit|busy/i.test(e.message || '');
      if(!retriable) throw e;
    }
  }
  throw last;
}

/* WebSocket que se reconecta solo (espera creciente) y re-suscribe lo que estaba activo.
   dic-2026 (C1): ademas
   - VIGILANCIA: si una conexion "abierta" pasa STALE_MS sin recibir nada (ni datos ni la respuesta
     al ping), se da por muerta y se abre otra. Pasa en celulares y redes que cortan sin avisar: el
     navegador sigue creyendo que esta abierta y nunca llega el "close".
   - Al volver internet ('online') o volver a la pestaña, si la conexion no esta sana se reabre YA
     (sin esperar la espera creciente, que puede ir en 30 s).
   - Cada vez que una conexion se REABRE (no la primera vez) avisa con el evento 'gp:ws-reabierto'
     en window: el grafico pide por REST las velas que se perdieron mientras estuvo caida. */
const STALE_MS = 90000, CONNECT_TIMEOUT_MS = 15000;
const liveSockets = new Set();
function makeSocket(url, { onOpen, onMessage, pingMs, ping, staleMs, raw, binaryType, tag }){
  let ws = null, closed = false, retry = 0, pingTimer = null, reconnectTimer = null, lastMsg = 0, openedAt = 0, everOpened = false;
  const stale = staleMs || STALE_MS;
  function open(){
    if(closed) return;
    clearTimeout(reconnectTimer); reconnectTimer = null;
    let me;
    try { me = ws = new WebSocket(url); } catch(e){ ws = null; schedule(); return; }
    if(binaryType) me.binaryType = binaryType;
    openedAt = Date.now();
    me.onopen = () => {
      if(ws !== me) return;
      retry = 0; lastMsg = Date.now();
      const reopened = everOpened; everOpened = true;
      onOpen && onOpen(send);
      if(pingMs && ping){ clearInterval(pingTimer); pingTimer = setInterval(() => send(ping()), pingMs); }
      // D9: "tag" dice de que exchange es la conexion; el grafico solo recupera velas si es la suya
      if(reopened){ try { window.dispatchEvent(new CustomEvent('gp:ws-reabierto', { detail: { url, tag } })); } catch(e){} }
    };
    me.onmessage = ev => { if(ws !== me) return; lastMsg = Date.now(); try { const m = raw ? ev.data : JSON.parse(ev.data); if(!raw) noteMsgTime(m); onMessage(m, send); } catch(e){} };
    me.onclose = () => { if(ws !== me) return; clearInterval(pingTimer); ws = null; schedule(); };
    me.onerror = () => { try { me.close(); } catch(e){} };
  }
  function schedule(){
    if(closed) return;
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(open, jitter(Math.min(30000, 1000 * Math.pow(2, retry++))));
  }
  // cerrar la conexion actual (sin esperar su "close") y abrir otra ya
  function kick(){
    if(closed) return;
    const old = ws; ws = null; clearInterval(pingTimer);
    if(old){ old.onopen = old.onmessage = old.onclose = old.onerror = null; try { old.close(); } catch(e){} }
    retry = 0; open();
  }
  function healthy(){
    if(!ws) return false;
    if(ws.readyState === 0) return Date.now() - openedAt < CONNECT_TIMEOUT_MS;
    return ws.readyState === 1 && Date.now() - lastMsg < stale;
  }
  /* mode 'watch' (vigilancia cada 10 s): solo corta una conexion colgada (abierta y muda, o que no
     termina de conectar); si ya hay un reintento programado lo deja seguir con su espera creciente
     (no insistir contra un exchange caido). 'now' (volvio la pestana o internet): si no esta sana,
     reintenta ya. */
  function check(mode){
    if(closed) return;
    if(mode === 'now'){ if(!healthy()) kick(); return; }
    if(ws && !healthy()) kick();
  }
  function send(obj){ if(ws && ws.readyState === 1) ws.send(typeof obj === 'string' ? obj : JSON.stringify(obj)); }
  const api = {
    send, tag,
    isOpen: () => !!ws && ws.readyState === 1,
    kick, // reemplazar la conexion (lo usa la vigilancia por canal de makeHub)
    check, // lo llaman la vigilancia, 'online' y la pestaña al volver
    close(){ closed = true; liveSockets.delete(api); clearInterval(pingTimer); clearTimeout(reconnectTimer); const old = ws; ws = null; try { old && old.close(); } catch(e){} },
  };
  liveSockets.add(api);
  open();
  return api;
}
// una sola vigilancia para todas las conexiones (en pestanas ocultas el navegador la frena: al volver se revisa)
const liveHubs = new Set();
setInterval(() => { if(!document.hidden){ liveSockets.forEach(s => s.check('watch')); liveHubs.forEach(h => h.watch()); } }, 10000);
/* reemplazar YA las conexiones de un exchange (el grafico lo pide si comprobo por REST que el mercado se
   movio mientras su canal estaba callado: la suscripcion se perdio aunque el socket responda) */
function resetSockets(tag){ liveSockets.forEach(s => { if(s.tag === tag) s.kick(); }); }
window.addEventListener('online', () => liveSockets.forEach(s => s.check('now')));
document.addEventListener('visibilitychange', () => { if(!document.hidden) liveSockets.forEach(s => s.check('now')); });

/* ============================ BITUNIX (perpetuos) ============================ */
const BITUNIX_WS_CH = { '1m': '1min', '3m': '3min', '5m': '5min', '15m': '15min', '30m': '30min', '1h': '60min',
  '2h': '2h', '4h': '4h', '6h': '6h', '8h': '8h', '12h': '12h', '1d': '1day', '3d': '3day', '1w': '1week', '1M': '1month' };

/* un solo WebSocket de Bitunix compartido por el grafico y la watchlist (dic-2026: con makeHub ->
   vigilancia por canal y se cierra solo si queda sin suscripciones) */
const bitunixHub = (function(){
  let hub = null;
  const mk = () => hub || (hub = makeHub({
    url: 'wss://fapi.bitunix.com/public/', tag: 'BITUNIX', batch: 20, // de a 20 por mensaje (desconecta si se mandan mas de 5 mensajes por segundo)
    subMsg: keys => ({ op: 'subscribe', args: keys.map(k => { const [ch, symbol] = k.split('|'); return { symbol, ch }; }) }),
    unsubMsg: k => { const [ch, symbol] = k.split('|'); return { op: 'unsubscribe', args: [{ symbol, ch }] }; },
    unsubMany: keys => ({ op: 'unsubscribe', args: keys.map(k => { const [ch, symbol] = k.split('|'); return { symbol, ch }; }) }),
    keyOf: m => m && m.ch && m.symbol ? m.ch + '|' + m.symbol : null,
    pingMs: 20000, ping: () => ({ op: 'ping', ping: Math.floor(Date.now() / 1000) }),
  }));
  return { sub: (ch, symbol, fn) => mk().sub(ch + '|' + symbol, fn) };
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
      const ts = Number(m.ts) || serverNow();
      if(start == null) start = Math.floor(ts / TF_MS[tf]) * TF_MS[tf];
      while(nextBarStart(start, tf) <= ts) start = nextBarStart(start, tf);
      onBar({ time: Math.floor(start / 1000), open: +d.o, high: +d.h, low: +d.l, close: +d.c, volume: +d.b, ts: Number(m.ts) || 0 });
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
/* decimales de un tamano de tick: "0.01000000" -> 2, "1.00000000" -> 0, "0.00001" -> 5, "1e-8" -> 8 */
function decimalsOfTick(tick){
  const n = Number(tick);
  if(!(n > 0)) return null;
  for(let d = 0; d <= 12; d++){ if(Math.abs(Math.round(n * Math.pow(10, d)) - n * Math.pow(10, d)) < 1e-9 * Math.pow(10, d)) return d; }
  return 12;
}
/* quita tokens apalancados: BTCUP, ETHDOWN, BNBBULL... = <base existente> + sufijo. JUP, SUP, SYRUP...
   NO (su "prefijo" no es otra moneda de la lista con al menos 2 letras). */
function dropLeveraged(list){
  const bases = new Set(list.map(s => s.base));
  return list.filter(s => {
    const m = /^([A-Z0-9]{2,})(UP|DOWN|BULL|BEAR)$/.exec(s.base);
    return !(m && bases.has(m[1]));
  });
}
async function binanceSymbolsFromInfo(cfg){
  // primero filtrado por estado (respuesta mas chica); si ese parametro no lo acepta, la lista completa
  const pesado = { limite: 60000, espera: 20000, priority: 'low' };
  const info = await withRetry(() => getJSON(cfg.rest + cfg.info, pesado), 2).catch(e => {
    if(cfg.info.includes('?')) return withRetry(() => getJSON(cfg.rest + cfg.info.split('?')[0], pesado), 2);
    throw e;
  });
  const spot = cfg.market === 'spot';
  const out = [];
  (info.symbols || []).forEach(s => {
    if(s.status !== 'TRADING') return;
    if(spot){
      if(s.quoteAsset !== 'USDT' && s.quoteAsset !== 'USDC') return;
      if(s.isSpotTradingAllowed === false) return;
      const perms = [].concat(s.permissions || [], ...(s.permissionSets || []));
      if(perms.includes('LEVERAGED')) return;
    } else {
      if(s.contractType !== 'PERPETUAL') return;
      if(!['USDT', 'USDC', 'FDUSD', 'BTC'].includes(s.quoteAsset)) return;
    }
    const pf = (s.filters || []).find(f => f.filterType === 'PRICE_FILTER');
    const dec = pf ? decimalsOfTick(pf.tickSize) : null;
    out.push({ id: cfg.id + ':' + s.symbol + (spot ? '' : '.P'), ex: cfg.id, sym: s.symbol, base: s.baseAsset, quote: s.quoteAsset,
      market: cfg.market, prec: dec != null ? dec : (s.pricePrecision != null ? +s.pricePrecision : 2), tick: pf ? +pf.tickSize : null });
  });
  if(!out.length) throw new Error('exchangeInfo sin pares');
  return out;
}
function binanceAdapter(cfg){
  const parseK = k => ({ time: Math.floor(k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] });
  // precios de la lista: una conexion compartida (makeHub: vigilancia por canal y se cierra si queda vacia)
  let bnId = 1;
  const tickerHub = makeHub({
    url: cfg.ws + '/ws', tag: 'LISTA-' + cfg.id, batch: 50, staleMs: 180000,
    subMsg: keys => ({ method: 'SUBSCRIBE', params: keys.map(k => k.toLowerCase() + '@miniTicker'), id: bnId++ }),
    unsubMsg: k => ({ method: 'UNSUBSCRIBE', params: [k.toLowerCase() + '@miniTicker'], id: bnId++ }),
    unsubMany: keys => ({ method: 'UNSUBSCRIBE', params: keys.map(k => k.toLowerCase() + '@miniTicker'), id: bnId++ }),
    keyOf: m => m && m.e === '24hrMiniTicker' ? m.s : null,
  });
  return {
    id: cfg.id, name: cfg.name, market: cfg.market, tfs: cfg.market === 'spot' ? ['1s'].concat(NATIVE_TFS) : NATIVE_TFS, maxLimit: cfg.maxLimit, // Binance Futuros no tiene velas de segundos
    fullHistory: true, // Binance entrega todo el historial desde que se listo el par
    /* dic-2026 (C6/C7): la lista sale de exchangeInfo, que trae por cada par su moneda base y de
       cotizacion EXACTAS, su estado (solo TRADING) y su tamano de tick (PRICE_FILTER.tickSize) =
       los decimales reales del precio. Antes se adivinaba la base cortando el final del nombre y se
       descartaban las bases terminadas en UP/DOWN/BULL/BEAR (tokens apalancados): eso sacaba monedas
       legitimas como JUP. Ahora un token apalancado solo se descarta si Binance lo marca asi
       (permiso LEVERAGED) o si es exactamente <otra base de la lista>UP/DOWN/BULL/BEAR. */
    async getSymbols(){
      /* R6 (dic-2026): exchangeInfo pesa varios MB; la lista ya procesada (pequena) se guarda 12 h en el
         navegador. R7: si exchangeInfo respondio, los apalancados se quitan SOLO por la marca oficial
         LEVERAGED (sin adivinar por el nombre). */
      const ck = 'skc-gp-binfo-' + cfg.id;
      const trae = async () => { const list = await binanceSymbolsFromInfo(cfg); try { localStorage.setItem(ck, JSON.stringify({ at: Date.now(), list })); } catch(e){} return list; };
      try { const c = JSON.parse(localStorage.getItem(ck) || 'null');
        if(c && Date.now() - c.at < 6048e5 && Array.isArray(c.list) && c.list.length){
          // 22-dic-2026: con mas de 12 h se usa igual (para no esperar varios MB) y se renueva por detras para la proxima
          if(Date.now() - c.at > 432e5) setTimeout(() => { trae().catch(() => {}); }, 15000);
          return c.list;
        } } catch(e){}
      try { return await trae(); }
      catch(e){ console.warn('[Grafico Pro] exchangeInfo de ' + cfg.name + ' no disponible, se usa la lista de precios', e); }
      const list = await getJSON(cfg.rest + cfg.priceAll);
      const quotes = ['USDT', 'USDC', 'FDUSD', 'BTC'];
      const out = list.map(t => {
        const q = quotes.find(q => t.symbol.endsWith(q));
        if(!q) return null;
        if(cfg.market === 'spot' && q !== 'USDT' && q !== 'USDC') return null;
        return { id: cfg.id + ':' + t.symbol + (cfg.market === 'perp' ? '.P' : ''), ex: cfg.id, sym: t.symbol,
          base: t.symbol.slice(0, -q.length), quote: q, market: cfg.market, prec: precFromPrice(+t.price) };
      }).filter(Boolean).filter(s => !/_\d+$/.test(s.sym));
      return dropLeveraged(out);
    },
    async getBars(sym, tf, endMs, limit){
      let url = cfg.rest + cfg.klines + '?symbol=' + sym + '&interval=' + tf + '&limit=' + Math.min(cfg.maxLimit, limit || cfg.maxLimit);
      if(endMs) url += '&endTime=' + (endMs - 1);
      const rows = await withRetry(() => getJSON(url));
      return rows.map(parseK);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      const sock = makeSocket(cfg.ws + '/ws/' + sym.toLowerCase() + '@kline_' + tf, {
        tag: cfg.id,
        staleMs: 180000, // Binance no tiene ping propio: en pares con poco movimiento puede pasar un rato sin mensajes
        onMessage(m){
          const k = m && m.k; if(!k) return;
          // D3: k.x = Binance confirma que la vela cerro; E = hora del servidor (descarta mensajes atrasados)
          onBar({ time: Math.floor(k.t / 1000), open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v, final: k.x === true, ts: +m.E || 0 });
        },
      });
      return () => sock.close();
    },
    subscribeTickers(syms, onTick){
      const offs = syms.map(s => tickerHub.sub(s, m => onTick({ sym: m.s, price: +m.c, open: +m.o })));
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
  rest: 'https://data-api.binance.vision', klines: '/api/v3/klines', priceAll: '/api/v3/ticker/price', ticker24: '/api/v3/ticker/24hr', info: '/api/v3/exchangeInfo?symbolStatus=TRADING',
  ws: 'wss://data-stream.binance.vision',
});
const binanceF = binanceAdapter({
  id: 'BINANCEF', name: 'Binance Futuros', market: 'perp', maxLimit: 1500,
  rest: 'https://fapi.binance.com', klines: '/fapi/v1/klines', priceAll: '/fapi/v1/ticker/price', ticker24: '/fapi/v1/ticker/24hr', info: '/fapi/v1/exchangeInfo',
  // dic-2026: desde el 23-abr-2026 Binance Futuros manda velas y miniTicker solo por /market (la ruta vieja /ws quedo muda)
  ws: 'wss://fstream.binance.com/market',
});

/* WebSocket compartido generico (Bitget, Bybit): varias suscripciones por una sola conexion.
   cfg: url, subMsg(list de claves) -> mensaje, unsubMsg(clave) -> mensaje, keyOf(msg) -> clave,
   ping (mensaje), pingMs, batch (cuantas claves por mensaje) */
function makeHub(cfg){
  const handlers = new Map();
  let sock = null, closeTimer = null, lastKick = 0, lastAnyData = 0, lastResubRound = 0;
  /* D2 (dic-2026): vigilancia POR CANAL. Que el socket conteste el ping no prueba que una suscripcion
     siga mandando datos. Cada canal guarda cuando llego su ultimo dato; si pasa su umbral de silencio:
       1) se vuelve a suscribir (los exchanges mandan la foto actual al suscribirse);
       2) se avisa al grafico ('gp:canal-mudo'): el compara por REST si el mercado se movio;
       3) si TODOS los canales siguen mudos tras 2 re-suscripciones, se reemplaza la conexion.
     Un par poco liquido (sin operaciones) no se toma por suscripcion perdida: tras cada re-suscripcion
     el umbral se duplica (1 -> 2 -> 4 ... hasta 15 min) y solo vuelve al minimo cuando llegan datos
     espontaneos (no la foto que responde a la re-suscripcion). Asi tampoco se pasan los limites de
     suscripciones por hora de los exchanges (Bitget: 240/h por conexion). */
  const st = new Map(); // clave -> { subAt, last, base, quiet, resubs }
  const baseQuiet = k => (cfg.quiet ? cfg.quiet(k) : 0) || (/candle|kline|ohlc/i.test(k) ? 60000 : 120000);
  const track = k => { if(!st.has(k)){ const b = baseQuiet(k); st.set(k, { subAt: Date.now(), last: 0, base: b, quiet: b, resubs: 0 }); } };
  const unsubAll = keys => { if(!sock) return; if(cfg.unsubMany) sock.send(cfg.unsubMany(keys)); else keys.forEach(k => sock.send(cfg.unsubMsg(k))); };
  const subAll = keys => { if(!sock) return; for(let i = 0; i < keys.length; i += cfg.batch) sock.send(cfg.subMsg(keys.slice(i, i + cfg.batch))); };
  function handle(m){
    if(cfg.onRaw && cfg.onRaw(m, x => sock && sock.send(x))) return; // ej. responder el "heartbeat"
    const k = cfg.keyOf(m); if(!k) return;
    const now = Date.now(), s = st.get(k);
    lastAnyData = now;
    if(s){
      // dato espontaneo (no la foto que responde a una re-suscripcion): el canal funciona, umbral normal
      if(now - s.subAt > 15000){ s.quiet = s.base; s.resubs = 0; }
      s.last = now;
    }
    const set = handlers.get(k);
    if(set) set.forEach(fn => { try { fn(m); } catch(e){ console.error(e); } });
  }
  function ensure(){
    clearTimeout(closeTimer); closeTimer = null;
    if(sock) return;
    sock = makeSocket(cfg.url, {
      tag: cfg.tag, raw: cfg.raw, binaryType: cfg.binaryType,
      onOpen(send){
        const keys = [...handlers.keys()], now = Date.now();
        keys.forEach(k => { const s = st.get(k); if(s) s.subAt = now; });
        for(let i = 0; i < keys.length; i += cfg.batch) send(cfg.subMsg(keys.slice(i, i + cfg.batch)));
      },
      onMessage(m){ if(cfg.decode) cfg.decode(m).then(handle).catch(() => {}); else handle(m); },
      pingMs: cfg.pingMs, ping: () => (typeof cfg.ping === 'function' ? cfg.ping() : cfg.ping), staleMs: cfg.staleMs,
    });
    liveHubs.add(hub);
  }
  // D9: sin suscripciones -> se cierra la conexion (20 s de gracia por si se vuelve a usar enseguida)
  function maybeClose(){
    if(handlers.size || closeTimer) return;
    closeTimer = setTimeout(() => { closeTimer = null; if(!handlers.size && sock){ sock.close(); sock = null; liveHubs.delete(hub); } }, 20000);
  }
  const hub = {
    sub(key, fn){
      let set = handlers.get(key);
      const isNew = !set;
      if(!set){ set = new Set(); handlers.set(key, set); }
      set.add(fn);
      ensure();
      if(isNew){ st.delete(key); track(key); sock.send(cfg.subMsg([key])); }
      return () => {
        set.delete(fn);
        if(!set.size && handlers.get(key) === set){ handlers.delete(key); st.delete(key); sock && sock.send(cfg.unsubMsg(key)); maybeClose(); }
      };
    },
    watch(){
      if(!sock || !sock.isOpen() || !handlers.size) return;
      const now = Date.now(), due = [];
      handlers.forEach((_, k) => { track(k); const s = st.get(k); if(now - Math.max(s.last, s.subAt) > s.quiet) due.push(k); });
      if(!due.length) return;
      const keys = [...handlers.keys()];
      const allDead = keys.every(k => { const s = st.get(k); return s.resubs >= 2 && now - s.last > s.base; }) && lastAnyData < lastResubRound;
      if(allDead && now - lastKick > 600000){ // ningun canal manda nada ni tras re-suscribir: la conexion esta mal
        lastKick = now; keys.forEach(k => { const s = st.get(k); s.subAt = now; s.quiet = s.base; s.resubs = 0; });
        sock.kick();
      } else {
        lastResubRound = now;
        due.forEach(k => { const s = st.get(k); s.subAt = now; s.resubs++; s.quiet = Math.min(s.quiet * 2, 900000); });
        unsubAll(due); subAll(due);
      }
      try { window.dispatchEvent(new CustomEvent('gp:canal-mudo', { detail: { tag: cfg.tag, keys: due } })); } catch(e){}
    },
  };
  return hub;
}

/* ============================ BITGET (futuros USDT) ============================
   Comprobado con .github/workflows/debug-bitget-market.yml: CORS abierto (el navegador pide
   directo), velas en orden ascendente que YA incluyen la vela en curso, max 1000 por llamada; el
   historial viejo sale de /history-candles (max 200). Diario/semanal/mensual en su version "utc"
   (las normales cortan a la hora de Asia). Funding en fraccion (0.0001 = 0.01%). */
const BITGET = 'https://api.bitget.com';
const BITGET_TF = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H',
  '6h': '6Hutc', '12h': '12Hutc', '1d': '1Dutc', '3d': '3Dutc', '1w': '1Wutc', '1M': '1Mutc' };
/* SPOT (dic-2026, comprobado con debug-spot-market.yml): mismas reglas, pero la API REST usa otros
   nombres de temporalidad y NO tiene 2H (el grafico la arma con velas de 1H). Trae ~3.000 acciones y
   ETFs de EE. UU. tokenizados con base "rAAPL", "rGOOG"... (se muestran como AAPL, GOOG). */
const BITGET_SPOT_TF = { '1m': '1min', '3m': '3min', '5m': '5min', '15m': '15min', '30m': '30min', '1h': '1h', '4h': '4h',
  '6h': '6Hutc', '12h': '12Hutc', '1d': '1Dutc', '3d': '3Dutc', '1w': '1Wutc', '1M': '1Mutc' };
function bitgetHubFor(instType){
  return makeHub({
    url: 'wss://ws.bitget.com/v2/ws/public', tag: instType === 'SPOT' ? 'BITGETS' : 'BITGET', batch: 20, pingMs: 25000, ping: 'ping',
    unsubMany: keys => ({ op: 'unsubscribe', args: keys.map(k => { const [channel, instId] = k.split('|'); return { instType, channel, instId }; }) }),
    subMsg: keys => ({ op: 'subscribe', args: keys.map(k => { const [channel, instId] = k.split('|'); return { instType, channel, instId }; }) }),
    unsubMsg: k => { const [channel, instId] = k.split('|'); return { op: 'unsubscribe', args: [{ instType, channel, instId }] }; },
    keyOf: m => m && m.arg && m.data ? m.arg.channel + '|' + m.arg.instId : null,
  });
}
async function bitgetGet(path){
  const j = await withRetry(async () => {
    const r = await getJSON(BITGET + path);
    if(r.code !== '00000') throw new Error(r.msg || 'Bitget error');
    return r;
  });
  return j.data;
}
function bitgetAdapter(spot){
  const id = spot ? 'BITGETS' : 'BITGET';
  const restTf = spot ? BITGET_SPOT_TF : BITGET_TF;
  const hub = bitgetHubFor(spot ? 'SPOT' : 'USDT-FUTURES');
  const mk = spot ? '/api/v2/spot/market/' : '/api/v2/mix/market/';
  const extra = spot ? '' : '&productType=usdt-futures';
  const parseK = k => ({ time: Math.floor(+k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] });
  return {
    id, name: spot ? 'Bitget Spot' : 'Bitget', market: spot ? 'spot' : 'perp', tfs: Object.keys(restTf), maxLimit: 1000,
    fullHistory: true, // comprobado (dic-2026): pagina hasta el inicio del par (diario desde 2019, 1m de hace 400 dias)
    async getSymbols(){
      if(spot){
        const list = await bitgetGet('/api/v2/spot/public/symbols');
        return list.filter(c => c.status === 'online' && (c.quoteCoin === 'USDT' || c.quoteCoin === 'USDC') && /^[A-Z0-9]+$/.test(c.symbol)).map(c => {
          const stock = /^r[A-Z]/.test(c.baseCoin);
          return { id: 'BITGETS:' + c.symbol, ex: 'BITGETS', sym: c.symbol, base: (stock ? c.baseCoin.slice(1) : c.baseCoin).toUpperCase(),
            quote: c.quoteCoin, market: 'spot', stock, prec: Number(c.pricePrecision) };
        });
      }
      const list = await bitgetGet('/api/v2/mix/market/contracts?productType=usdt-futures');
      return list.filter(c => c.symbolStatus === 'normal' && c.symbolType === 'perpetual').map(c => ({
        id: 'BITGET:' + c.symbol + '.P', ex: 'BITGET', sym: c.symbol, base: c.baseCoin, quote: c.quoteCoin, market: 'perp', prec: Number(c.pricePlace),
        // D6: el paso real del precio es priceEndStep unidades del ultimo decimal (ej. 5 -> 0,5 con 1 decimal)
        tick: (+c.priceEndStep || 1) * Math.pow(10, -Number(c.pricePlace)),
      }));
    },
    async getBars(sym, tf, endMs, limit){
      const g = restTf[tf];
      const url = endMs
        // OJO (comprobado dic-2026): history-candles con endTime = inicio_de_vela - 1 descarta TAMBIEN la vela
        // anterior (quedaba un hueco cada 200 velas). Con endTime = inicio exacto devuelve justo las anteriores.
        ? mk + 'history-candles?symbol=' + sym + extra + '&granularity=' + g + '&limit=' + Math.min(200, limit || 200) + '&endTime=' + endMs
        : mk + 'candles?symbol=' + sym + extra + '&granularity=' + g + '&limit=' + Math.min(1000, limit || 1000);
      const rows = await bitgetGet(url);
      return rows.map(parseK).filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    // en Bitget cada pagina vieja trae max 200: el grafico pide de a 200 hacia atras
    pageLimit: endMs => endMs ? 200 : 1000,
    subscribeBars(sym, tf, lastBar, onBar){
      // el WebSocket usa los nombres de futuros (candle1H, candle1Dutc...) tambien en spot
      return hub.sub('candle' + BITGET_TF[tf] + '|' + sym, m => { (m.data || []).forEach(k => onBar(Object.assign(parseK(k), { ts: +m.ts || 0 }))); });
    },
    subscribeTickers(syms, onTick){
      const offs = syms.map(s => hub.sub('ticker|' + s, m => {
        (m.data || []).forEach(d => onTick({ sym: d.instId || s, price: +d.lastPr, open: +d.open24h }));
      }));
      return () => offs.forEach(f => f());
    },
    async getInfo(sym){
      if(spot) return null;
      const [t, ft] = await Promise.all([
        bitgetGet('/api/v2/mix/market/ticker?symbol=' + sym + '&productType=usdt-futures'),
        bitgetGet('/api/v2/mix/market/funding-time?symbol=' + sym + '&productType=usdt-futures').catch(() => []),
      ]);
      const d = t[0] || {};
      return { mark: +d.markPrice, index: +d.indexPrice, funding: +d.fundingRate * 100, nextFunding: ft[0] ? Number(ft[0].nextFundingTime) : null };
    },
  };
}
const bitget = bitgetAdapter(false);
const bitgetS = bitgetAdapter(true);

/* ============================ BYBIT (perpetuos USDT) ============================
   Bybit bloquea EE. UU. y no se pudo comprobar desde los robots de GitHub (corren alla). Se le
   pide directo desde el navegador; si falla (bloqueo o CORS) se usa el Worker skillcash-mercados
   (/bybit/...) como plan B y se recuerda la eleccion. Velas: de la mas nueva a la mas vieja, max
   1000, incluyen la vela en curso. Sin 8H ni 3D nativas (el grafico las arma juntando velas). */
const BYBIT = 'https://api.bybit.com';
const BYBIT_TF = { '1m': '1', '3m': '3', '5m': '5', '15m': '15', '30m': '30', '1h': '60', '2h': '120', '4h': '240',
  '6h': '360', '12h': '720', '1d': 'D', '1w': 'W', '1M': 'M' };
let bybitMode = null; // null = sin probar, 'direct' o 'worker'
async function bybitGet(path){
  const once = async base => {
    const r = await getJSON(base + path);
    if(r.retCode !== 0) throw new Error(r.retMsg || 'Bybit error');
    return r.result;
  };
  if(bybitMode !== 'worker'){
    try { const r = await withRetry(() => once(BYBIT), 2); bybitMode = 'direct'; return r; }
    catch(e){
      const blocked = e instanceof TypeError || e.status === 403 || e.status === 451;
      if(!blocked) throw e;
      bybitMode = 'worker';
    }
  }
  return withRetry(() => once(WORKER_ROOT + '/bybit'));
}
const bybitTickerState = {};
function bybitAdapter(spot){
  const cat = spot ? 'spot' : 'linear';
  const id = spot ? 'BYBITS' : 'BYBIT';
  const hub = makeHub({
    url: 'wss://stream.bybit.com/v5/public/' + cat, tag: id, batch: 10, pingMs: 20000, ping: { op: 'ping' },
    unsubMany: keys => ({ op: 'unsubscribe', args: keys }),
    subMsg: keys => ({ op: 'subscribe', args: keys }),
    unsubMsg: k => ({ op: 'unsubscribe', args: [k] }),
    keyOf: m => m && m.topic && m.data ? m.topic : null,
  });
  return {
    id, name: spot ? 'Bybit Spot' : 'Bybit', market: spot ? 'spot' : 'perp', tfs: Object.keys(BYBIT_TF), maxLimit: 1000,
    async getSymbols(){
      const r = await bybitGet('/v5/market/instruments-info?category=' + cat + '&limit=1000');
      return (r.list || []).filter(c => c.status === 'Trading' && (spot ? (c.quoteCoin === 'USDT' || c.quoteCoin === 'USDC') : c.contractType === 'LinearPerpetual')).map(c => {
        const tick = (c.priceFilter && c.priceFilter.tickSize) || '0.01';
        const dec = tick.includes('.') ? tick.replace(/0+$/, '').split('.')[1].length : 0;
        return { id: id + ':' + c.symbol + (spot ? '' : '.P'), ex: id, sym: c.symbol, base: c.baseCoin, quote: c.quoteCoin, market: spot ? 'spot' : 'perp', prec: dec, tick: +tick || null };
      }).filter(s => /^[A-Z0-9]+$/.test(s.sym));
    },
    async getBars(sym, tf, endMs, limit){
      let url = '/v5/market/kline?category=' + cat + '&symbol=' + sym + '&interval=' + BYBIT_TF[tf] + '&limit=' + Math.min(1000, limit || 1000);
      if(endMs) url += '&end=' + (endMs - 1);
      const r = await bybitGet(url);
      return (r.list || []).map(k => ({ time: Math.floor(+k[0] / 1000), open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] }))
        .filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      return hub.sub('kline.' + BYBIT_TF[tf] + '.' + sym, m => {
        (m.data || []).forEach(k => onBar({ time: Math.floor(+k.start / 1000), open: +k.open, high: +k.high, low: +k.low, close: +k.close, volume: +k.volume,
          final: k.confirm === true, ts: +k.timestamp || +m.ts || 0 })); // D3: confirm = vela cerrada segun Bybit
      });
    },
    subscribeTickers(syms, onTick){
      // Bybit manda primero la foto completa y despues solo los campos que cambian: se van juntando
      const offs = syms.map(s => hub.sub('tickers.' + s, m => {
        const st = bybitTickerState[id + s] = Object.assign(bybitTickerState[id + s] || {}, m.data);
        if(st.lastPrice) onTick({ sym: s, price: +st.lastPrice, open: +st.prevPrice24h });
      }));
      return () => offs.forEach(f => f());
    },
    async getInfo(sym){
      if(spot) return null;
      const r = await bybitGet('/v5/market/tickers?category=linear&symbol=' + sym);
      const d = (r.list || [])[0] || {};
      return { mark: +d.markPrice, index: +d.indexPrice, funding: +d.fundingRate * 100, nextFunding: Number(d.nextFundingTime) || null };
    },
  };
}
const bybit = bybitAdapter(false);
const bybitS = bybitAdapter(true);

const EXCHANGES = { BITUNIX: bitunix, BITGET: bitget, BYBIT: bybit, BINANCEF: binanceF, BITGETS: bitgetS, BYBITS: bybitS, BINANCE: binance };

function parseSymbolId(id){
  // graficos combinados (formulas, macro.js): todo lo que va despues de "FX:" es la formula
  if(/^FX:./.test(id || '') && EXCHANGES.FX) return { id, ex: 'FX', sym: id.slice(3), adapter: EXCHANGES.FX };
  const m = /^([A-Z]+):([A-Z0-9]+)(\.P)?$/.exec(id || '');
  if(!m || !EXCHANGES[m[1]]) return null;
  return { id, ex: m[1], sym: m[2], adapter: EXCHANGES[m[1]] };
}

/* datos-mas.js agrega mas exchanges (OKX, Coinbase, Kraken...) a este mismo objeto EXCHANGES */
window.GPDatos = { sleep, EXCHANGES, TF_MS, NATIVE_TFS, nextBarStart, parseSymbolId, precFromPrice,
  getJSON, withRetry, makeSocket, makeHub, WORKER_ROOT, bybitGet, bitgetGet, bybitMode: () => bybitMode,
  serverNow, noteServerTime, resetSockets, jitter, clockOffset: () => clockOff };
})();
