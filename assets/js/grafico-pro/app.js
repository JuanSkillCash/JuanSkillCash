/* Grafico Pro - la INTERFAZ (dic-2026, Fase 1). Une datos.js + indicadores.js + dibujos.js con
   TradingView Lightweight Charts 5.3 (assets/vendor/lightweight-charts-5.3.0, Apache 2.0: el logo
   de TradingView abajo a la izquierda es la atribucion que exige la licencia, NO quitarlo).
   Todo lo del usuario (simbolo, temporalidad, indicadores, watchlist, dibujos) se guarda en
   localStorage de su navegador; con sesion iniciada los ajustes van tambien a la cuenta (ver el final). */
(function(){
'use strict';
const LW = window.LightweightCharts;
const { EXCHANGES, TF_MS, NATIVE_TFS, nextBarStart, parseSymbolId, precFromPrice } = window.GPDatos;
const { DEFS, UP, DOWN, hexA, volumeProfile, smcCompute, MA_TYPES, MA_TFS, MA_COLORS, MA_MAX, MA_DEFAULT, maLabel } = window.GPIndicadores;
/* colores de las velas y fondo (los de Juan en TradingView, dic-2026). Las velas se pintan segun el
   cierre ANTERIOR (como "Color de barras en funcion del cierre anterior" de TradingView): clara si
   cerro igual o mas arriba que la vela de antes, oscura si cerro mas abajo. */
const CANDLE_UP = '#b7d8e7', CANDLE_DN = '#3e5e8d', CHART_BG = '#101418';
/* "Configuracion del grafico" (doble clic en las velas o engranaje de arriba). Por defecto = lo de Juan. */
const CHART_DEF = { name: 'Configuración del gráfico', params: [
  { key: 'prevClose', label: 'Color de barras en función del cierre anterior', type: 'bool', def: true, group: 'Velas' },
  { key: 'body', label: 'Cuerpo', type: 'bool', def: true, color: ['upBody', 'dnBody'], group: 'Velas' },
  { key: 'upBody', label: 'Cuerpo alcista', type: 'color', def: CANDLE_UP }, { key: 'dnBody', label: 'Cuerpo bajista', type: 'color', def: CANDLE_DN },
  { key: 'border', label: 'Bordes', type: 'bool', def: true, color: ['upBorder', 'dnBorder'], group: 'Velas' },
  { key: 'upBorder', label: 'Borde alcista', type: 'color', def: CANDLE_UP }, { key: 'dnBorder', label: 'Borde bajista', type: 'color', def: CANDLE_DN },
  { key: 'wick', label: 'Mecha', type: 'bool', def: true, color: ['upWick', 'dnWick'], group: 'Velas' },
  { key: 'upWick', label: 'Mecha alcista', type: 'color', def: CANDLE_UP }, { key: 'dnWick', label: 'Mecha bajista', type: 'color', def: CANDLE_DN },
  { key: 'bg', label: 'Fondo', type: 'color', def: CHART_BG, group: 'Lienzo' },
  { key: 'grid', label: 'Cuadrícula', type: 'bool', def: true, color: ['gridColor'], group: 'Lienzo' },
  { key: 'gridColor', label: 'Color de la cuadrícula', type: 'color', def: '#1b2027' },
] };
function chartStyle(){
  const st = state.chartStyle || {}, p = {};
  CHART_DEF.params.forEach(pp => { p[pp.key] = st[pp.key] != null ? st[pp.key] : pp.def; });
  return p;
}
const NONE = 'rgba(0,0,0,0)';
const barUp = (b, i, arr) => chartStyle().prevClose ? b.close >= (i > 0 ? arr[i - 1].close : b.open) : b.close >= b.open;
const $ = s => document.querySelector(s);

/* ------------------------------ estado guardado ------------------------------ */
const STORE = 'skc-gp-estado-v1';
const DEFAULT_STATE = {
  symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', scale: 'normal',
  indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'ma1', type: 'mas', params: {} }, { id: 'r1', type: 'rsi', params: {} }],
  // lista inicial de quien entra por primera vez: todo Binance (va directo, no gasta el Worker)
  watchlist: ['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT', 'BINANCE:SOLUSDT', 'BINANCE:XRPUSDT', 'BINANCE:DOGEUSDT', 'BINANCE:BNBUSDT',
    'BINANCE:PAXGUSDT', 'BINANCEF:BTCUSDT.P', 'BINANCEF:ETHUSDT.P'],
  favTfs: ['1m', '5m', '15m', '1h', '4h', '1d'],
};
let state;
try { state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){ state = { ...DEFAULT_STATE }; }
// dic-2026: el RSI paso a ser el "RSI con divergencias" (periodo 6...). Un RSI guardado con el
// formato viejo (solo {length}) arranca con la configuracion nueva por defecto.
(state.indicators || []).forEach(i => { if(i.type === 'rsi' && i.params && !('maType' in i.params)) i.params = {}; });
// dic-2026: el perfil de volumen paso de verde/rojo a los colores de las velas de Juan
(state.indicators || []).forEach(i => { if(i.type === 'vp' && i.params && i.params.cUp === '#26a69a' && i.params.cDn === '#ef5350'){ i.params.cUp = '#b7d8e7'; i.params.cDn = '#3e5e8d'; } });
/* dic-2026: las EMA/SMA sueltas pasan a ser lineas de "Medias Moviles SKILLCASH Tools" (un solo
   indicador con varias medias). Se conservan sus periodos y se suman las 3 medias de la plantilla. */
(function(){
  const list = state.indicators || [], olds = list.filter(i => i.type === 'ema' || i.type === 'sma');
  if(!olds.length) return;
  const lines = olds.map(o => ({ on: !o.hidden, type: o.type.toUpperCase(), len: +(o.params && o.params.length) || (o.type === 'ema' ? 21 : 20),
    tf: 'chart', color: o.type === 'ema' ? '#5b8def' : '#f5c542', fill: false }));
  MA_DEFAULT.forEach(d => { if(!lines.some(l => l.type === d.type && l.len === d.len)) lines.push({ ...d }); });
  const at = list.indexOf(olds[0]);
  state.indicators = list.filter(i => !olds.includes(i));
  if(!state.indicators.some(i => i.type === 'mas')) state.indicators.splice(Math.min(at, state.indicators.length), 0, { id: 'ma' + Date.now().toString(36), type: 'mas', params: { lines: lines.slice(0, MA_MAX) } });
})();
/* dic-2026: varias listas (como TradingView). state.watchlist es SIEMPRE la lista abierta
   (el mismo arreglo que state.lists[i].symbols). Una lista vieja sola pasa a ser "Mi lista". */
if(!Array.isArray(state.lists) || !state.lists.length) state.lists = [{ id: 'l1', name: 'Mi lista', symbols: (state.watchlist || DEFAULT_STATE.watchlist).slice() }];
if(!state.lists.some(l => l.id === state.activeList)) state.activeList = state.lists[0].id;
function activeList(){ return state.lists.find(l => l.id === state.activeList) || state.lists[0]; }
state.watchlist = activeList().symbols;
function saveState(){ state._t = Date.now(); try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} if(window.gpCloudSave) window.gpCloudSave(); }
// ?s=BINANCE:ETHUSDT&tf=4h en la direccion abre ese simbolo (para compartir un enlace)
(function(){
  const q = new URLSearchParams(location.search);
  if(parseSymbolId(q.get('s'))) state.symbol = q.get('s');
  if(q.get('tf') && parseTf(q.get('tf'))) state.tf = q.get('tf');
})();

/* nombres amigables de los activos que no son cripto (Bitunix tiene perpetuos de oro, indices...) */
const NOMBRES = { XAU: 'Oro', XAG: 'Plata', PAXG: 'Oro tokenizado (PAXG)', XAUT: 'Oro tokenizado (XAUT)', SPY: 'S&P 500 (ETF SPY)',
  QQQ: 'Nasdaq 100 (ETF QQQ)', CL: 'Petróleo WTI', BZ: 'Petróleo Brent', NG: 'Gas natural', COPPER: 'Cobre', XPT: 'Platino', XPD: 'Paladio',
  IWM: 'Russell 2000 (ETF IWM)', DIA: 'Dow Jones (ETF DIA)', GDX: 'Mineras de oro (ETF GDX)', IBIT: 'ETF de Bitcoin (IBIT)', BITO: 'ETF de futuros de Bitcoin (BITO)',
  EWZ: 'Brasil (ETF EWZ)', EWJ: 'Japón (ETF EWJ)', EWY: 'Corea (ETF EWY)', EWT: 'Taiwán (ETF EWT)',
  TSLA: 'Tesla', AAPL: 'Apple', NVDA: 'Nvidia', MSFT: 'Microsoft', AMZN: 'Amazon', GOOGL: 'Google / Alphabet', META: 'Meta / Facebook',
  NFLX: 'Netflix', AMD: 'AMD', INTC: 'Intel', AVGO: 'Broadcom', ASML: 'ASML', TSM: 'TSMC', ARM: 'Arm', MU: 'Micron', QCOM: 'Qualcomm',
  ORCL: 'Oracle', CRM: 'Salesforce', ADBE: 'Adobe', IBM: 'IBM', CSCO: 'Cisco', DELL: 'Dell', PLTR: 'Palantir', SNOW: 'Snowflake',
  COIN: 'Coinbase', MSTR: 'MicroStrategy / Strategy', HOOD: 'Robinhood', CRCL: 'Circle', MARA: 'MARA (minera de Bitcoin)', RIOT: 'Riot (minera de Bitcoin)',
  CLSK: 'CleanSpark (minera)', IREN: 'IREN (minera)', BMNR: 'BitMine', GME: 'GameStop', AMC: 'AMC', BABA: 'Alibaba', BIDU: 'Baidu',
  JPM: 'JPMorgan', GS: 'Goldman Sachs', BAC: 'Bank of America', V: 'Visa', MA: 'Mastercard', PYPL: 'PayPal', BRKB: 'Berkshire Hathaway',
  KO: 'Coca-Cola', MCD: "McDonald's", DIS: 'Disney', NKE: 'Nike', COST: 'Costco', WMT: 'Walmart', HD: 'Home Depot', LLY: 'Eli Lilly',
  JNJ: 'Johnson & Johnson', PFE: 'Pfizer', MRK: 'Merck', ABBV: 'AbbVie', BA: 'Boeing', CAT: 'Caterpillar', UBER: 'Uber', ABNB: 'Airbnb',
  SHOP: 'Shopify', MELI: 'Mercado Libre', SPOT: 'Spotify', RDDT: 'Reddit', DJT: 'Trump Media', IONQ: 'IonQ (cuántica)', RGTI: 'Rigetti (cuántica)',
  SMCI: 'Super Micro', ANET: 'Arista', CRWD: 'CrowdStrike', NET: 'Cloudflare', DDOG: 'Datadog', APP: 'AppLovin', ASTS: 'AST SpaceMobile',
  CVX: 'Chevron', XOM: 'Exxon', BP: 'BP', BYD: 'BYD', FUTU: 'Futu', IBKR: 'Interactive Brokers', EBAY: 'eBay', CPNG: 'Coupang', CCL: 'Carnival',
  BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', XRP: 'XRP', DOGE: 'Dogecoin', BNB: 'BNB', ADA: 'Cardano', AVAX: 'Avalanche', LINK: 'Chainlink',
  DOT: 'Polkadot', LTC: 'Litecoin', TRX: 'Tron', TON: 'Toncoin', SUI: 'Sui', PEPE: 'Pepe', SHIB: 'Shiba Inu' };
/* palabras extra para encontrarlos (en español e inglés), no se muestran */
const ALIAS = { XAU: 'GOLD', XAG: 'SILVER', PAXG: 'ORO GOLD', XAUT: 'ORO GOLD TETHER', CL: 'OIL CRUDO WTI USOIL', BZ: 'OIL CRUDO BRENT UKOIL',
  NG: 'NATGAS GAS', COPPER: 'HG', SPY: 'SP500 SPX SANDP INDICE', QQQ: 'NASDAQ NDX NAS100', DIA: 'DOW US30', IWM: 'RUSSELL',
  GOOGL: 'GOOG', META: 'FB', BRKB: 'BERKSHIRE BUFFETT', MSTR: 'SAYLOR', TSM: 'TAIWAN SEMICONDUCTOR', XPT: 'PLATINUM', XPD: 'PALLADIUM' };
const plain = x => String(x || '').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Z0-9]/g, '');
const EX_LABEL = { BITUNIX: 'Bitunix', BITGET: 'Bitget', BYBIT: 'Bybit', BINANCE: 'Binance', BINANCEF: 'Binance Futuros', BITGETS: 'Bitget Spot', BYBITS: 'Bybit Spot' };
function marketLabel(m, s){ return m === 'perp' ? 'Perpetuo' : s && s.stock ? 'Acción tokenizada' : 'Spot'; }
function shortLabel(id){
  const p = parseSymbolId(id); if(!p) return id;
  return p.sym + (id.endsWith('.P') ? '.P' : '');
}

/* ------------------------------ temporalidades ------------------------------ */
const TF_LABEL = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '6h': '6H',
  '8h': '8H', '12h': '12H', '1d': '1D', '3d': '3D', '1w': '1S', '1M': '1M' };
/* temporalidad personalizada (ej. 7m, 10h, 2d): se arma juntando velas de la nativa mas grande que
   la divida exacto. Devuelve {tf, ms, base, factor} o null */
function parseTf(tf, adapter){
  const tfs = adapter && adapter.tfs ? adapter.tfs : NATIVE_TFS;
  if(tfs.includes(tf)) return { tf, ms: TF_MS[tf], base: tf, factor: 1 };
  let ms;
  if(TF_MS[tf]) ms = TF_MS[tf]; // nativa en otros exchanges pero no en este (ej. 8H en Bybit): se arma juntando velas
  else {
    const m = /^(\d{1,3})([mhdw])$/.exec(tf || '');
    if(!m) return null;
    ms = +m[1] * { m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }[m[2]];
  }
  if(tf === '1M') return null;
  if(ms < 6e4 || ms > 6048e5 * 8) return null;
  const base = tfs.filter(t => t !== '1M' && t !== '1w' && t !== '3d' && ms % TF_MS[t] === 0).sort((a, b) => TF_MS[b] - TF_MS[a])[0];
  if(!base) return null;
  return { tf, ms, base, factor: ms / TF_MS[base] };
}
function tfLabel(tf){ return TF_LABEL[tf] || tf.replace(/h$/, 'H').replace(/d$/, 'D').replace(/w$/, 'S'); }
function aggregate(baseBars, ms){
  const out = [];
  for(const b of baseBars){
    const t = Math.floor(b.time * 1000 / ms) * ms / 1000;
    const last = out[out.length - 1];
    if(last && last.time === t){
      last.high = Math.max(last.high, b.high); last.low = Math.min(last.low, b.low); last.close = b.close; last.volume += b.volume;
    } else out.push({ time: t, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume });
  }
  return out;
}

/* ------------------------------ formato de numeros ------------------------------ */
let prec = 2;
function fmt(v){
  if(v == null || !isFinite(v)) return '—';
  const a = Math.abs(v);
  const p = a >= 1 ? prec : Math.max(prec, precFromPrice(a));
  return v.toLocaleString('en-US', { minimumFractionDigits: Math.min(p, 8), maximumFractionDigits: Math.min(p, 8) });
}
function fmtVol(v){
  if(v == null) return '—';
  const a = Math.abs(v);
  if(a >= 1e9) return (v / 1e9).toFixed(2) + 'B';
  if(a >= 1e6) return (v / 1e6).toFixed(2) + 'M';
  if(a >= 1e3) return (v / 1e3).toFixed(2) + 'K';
  return v.toFixed(a >= 10 ? 0 : 2);
}
function fmtIndic(v){
  if(v == null || !isFinite(v)) return '—';
  const a = Math.abs(v);
  if(a >= 1000) return v.toFixed(prec > 2 ? 2 : prec);
  if(a >= 1) return v.toFixed(2);
  return v.toPrecision(4);
}

/* ------------------------------ el grafico ------------------------------ */
const container = $('#gpChart');
const pad = n => String(n).padStart(2, '0');
const chart = LW.createChart(container, {
  autoSize: true,
  layout: { background: { type: 'solid', color: CHART_BG }, textColor: '#9aa3b8', fontFamily: "'Space Grotesk', sans-serif",
    attributionLogo: true, panes: { separatorColor: '#232a40', separatorHoverColor: '#5b8def55', enableResize: true } },
  grid: { vertLines: { color: '#1b2027' }, horzLines: { color: '#1b2027' } },
  rightPriceScale: { borderColor: '#232a40', scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: '#232a40', rightOffset: 8, barSpacing: 8, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => {
      const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear());
      if(type === 1) return d.toLocaleDateString('es', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es', { month: 'short' });
      return pad(d.getHours()) + ':' + pad(d.getMinutes());
    } },
  localization: { locale: 'es', priceFormatter: p => fmt(p),
    timeFormatter: t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); } },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#5b8def88', labelBackgroundColor: '#2b3a67' }, horzLine: { color: '#5b8def88', labelBackgroundColor: '#2b3a67' } },
  kineticScroll: { touch: true, mouse: false },
});

let bars = [];          // velas mostradas (ya agrupadas si la temporalidad es personalizada)
let baseBars = [];      // velas nativas de donde salen (= bars si es nativa)
let mainSeries = null;
let volSeries = null;
let indSeries = [];     // [{ind, def, plots:{key: series}, pane}]
let unsubBars = null;
let loadToken = 0;
let loadingOlder = false, noMoreHistory = false;
let symInfo = null;     // {id, ex, sym, adapter, meta}
let tfInfo = parseTf(state.tf) || parseTf('1h');

function heikinAshi(src){
  const out = [];
  for(let i = 0; i < src.length; i++){
    const b = src[i], p = out[i - 1];
    const close = (b.open + b.high + b.low + b.close) / 4;
    const open = p ? (p.open + p.close) / 2 : (b.open + b.close) / 2;
    out.push({ time: b.time, open, high: Math.max(b.high, open, close), low: Math.min(b.low, open, close), close });
  }
  return out;
}
function seriesData(){
  switch(state.type){
    case 'line': case 'area': return bars.map(b => ({ time: b.time, value: b.close }));
    case 'ha': return heikinAshi(bars);
    case 'hollow': return bars.map(b => ({ time: b.time, open: b.open, high: b.high, low: b.low, close: b.close }));
    default: { const cs = chartStyle();
      return bars.map((b, i, arr) => { const u = cs.prevClose ? b.close >= (i > 0 ? arr[i - 1].close : b.open) : b.close >= b.open;
        return { time: b.time, open: b.open, high: b.high, low: b.low, close: b.close,
          color: cs.body ? (u ? cs.upBody : cs.dnBody) : NONE, borderColor: cs.border ? (u ? cs.upBorder : cs.dnBorder) : NONE,
          wickColor: cs.wick ? (u ? cs.upWick : cs.dnWick) : NONE }; }); }
  }
}
function applyChartStyle(){
  const cs = chartStyle();
  chart.applyOptions({ layout: { background: { type: 'solid', color: cs.bg } },
    grid: { vertLines: { visible: cs.grid, color: cs.gridColor }, horzLines: { visible: cs.grid, color: cs.gridColor } } });
  if(mainSeries && bars.length){ createMainSeries(); mainSeries.setData(seriesData()); }
}
function createMainSeries(){
  if(mainSeries) chart.removeSeries(mainSeries);
  const pf = { type: 'price', precision: Math.min(prec, 8), minMove: Math.pow(10, -Math.min(prec, 8)) };
  const common = { priceFormat: pf, priceLineVisible: true, lastValueVisible: true };
  if(state.type === 'line') mainSeries = chart.addSeries(LW.LineSeries, { ...common, color: '#5b8def', lineWidth: 2 }, 0);
  else if(state.type === 'area') mainSeries = chart.addSeries(LW.AreaSeries, { ...common, lineColor: '#5b8def', topColor: '#5b8def55', bottomColor: '#5b8def05', lineWidth: 2 }, 0);
  else if(state.type === 'bars') mainSeries = chart.addSeries(LW.BarSeries, { ...common, upColor: CANDLE_UP, downColor: CANDLE_DN }, 0);
  else mainSeries = chart.addSeries(LW.CandlestickSeries, { ...common, upColor: state.type === 'hollow' ? 'rgba(0,0,0,0)' : CANDLE_UP, downColor: CANDLE_DN,
    borderUpColor: CANDLE_UP, borderDownColor: CANDLE_DN, wickUpColor: CANDLE_UP, wickDownColor: CANDLE_DN }, 0);
  mainSeries.priceScale().applyOptions({ mode: { normal: 0, log: 1, pct: 2 }[state.scale] || 0 });
  if(window.gpDraw) window.gpDraw.setSeries(mainSeries);
  if(typeof attachVolumeProfiles === 'function' && vpPrims.length) attachVolumeProfiles();
  return mainSeries;
}

/* ------------------------------ indicadores ------------------------------ */
function indicatorParams(ind){
  const def = DEFS[ind.type];
  const p = {};
  (def ? def.params : []).forEach(pp => {
    const v = ind.params ? ind.params[pp.key] : null;
    if(pp.type === 'lines'){ p[pp.key] = JSON.parse(JSON.stringify(Array.isArray(v) ? v : pp.def)); return; }
    p[pp.key] = v == null ? pp.def : pp.type === 'bool' ? !!v : (pp.type === 'select' || pp.type === 'color') ? String(v) : +v;
  });
  return p;
}
const valOf = (x, p) => typeof x === 'function' ? x(p) : x;
const plotsOf = (def, p) => (typeof def.plots === 'function' ? def.plots(p) : def.plots) || [];
/* ---- ajustes COMUNES a todos los indicadores (dic-2026, como TradingView):
   ind.style = { plots: { <clave>: { on, color, op, width, dash } }, out: { prec, scale, vals, args } }
   ind.vis   = { min|hour|day|week|month: { on, from, to } }  (pestana Visibilidad)
   Se guardan con el resto del estado (por navegador y, con sesion iniciada, en la cuenta). ---- */
const VIS_CATS = [['min', 'Minutos', 59], ['hour', 'Horas', 24], ['day', 'Días', 366], ['week', 'Semanas', 52], ['month', 'Meses', 12]];
function visOf(ind){
  const v = (ind && ind.vis) || {}, out = {};
  VIS_CATS.forEach(([k, , max]) => { const x = v[k] || {}; out[k] = { on: x.on !== false, from: +x.from || 1, to: +x.to || max }; });
  return out;
}
function tfCategory(){
  const ms = tfInfo ? tfInfo.ms : 36e5;
  if(state.tf === '1M' || ms >= 28 * 864e5) return ['month', Math.max(1, Math.round(ms / (30 * 864e5)))];
  if(ms >= 6048e5) return ['week', ms / 6048e5];
  if(ms >= 864e5) return ['day', ms / 864e5];
  if(ms >= 36e5) return ['hour', ms / 36e5];
  return ['min', ms / 6e4];
}
const tfVisible = (def, p, ind) => {
  if(def && def.visibleOn && !def.visibleOn(p, tfInfo ? tfInfo.ms : 36e5)) return false;
  const [k, n] = tfCategory(), v = visOf(ind)[k];
  return v.on && n >= v.from && n <= v.to;
};
const outOf = ind => Object.assign({ prec: 'def', scale: true, vals: true, args: true }, ind && ind.style && ind.style.out);
const plotStyle = (ind, key) => Object.assign({ on: true, op: 100, width: 0, dash: 'def', color: '' }, ind && ind.style && ind.style.plots && ind.style.plots[key]);
/* opacidad sobre cualquier color (#hex, rgb, rgba) */
function withOp(c, op){
  if(op == null || op >= 100 || !c) return c;
  const a = Math.max(0, op) / 100;
  if(c[0] === '#') return hexA(c, a * (c.length === 9 ? parseInt(c.slice(7), 16) / 255 : 1));
  const m = /rgba?\(([^)]+)\)/.exec(c); if(!m) return c;
  const q = m[1].split(',').map(s => s.trim());
  return 'rgba(' + q[0] + ',' + q[1] + ',' + q[2] + ',' + ((q[3] != null ? +q[3] : 1) * a) + ')';
}
/* color final de una linea: el del indicador (o el que el usuario eligio en Estilo) con su opacidad */
const plotColor = (ind, pl, p) => { const st = plotStyle(ind, pl.key); return withOp(st.color || valOf(pl.color, p), st.op); };
const DASH = { def: null, solid: 0, dotted: 1, dashed: 2 };
const PLOT_NAMES = { v: 'Línea', mid: 'Media', up: 'Banda superior', lo: 'Banda inferior', main: 'Banda principal', hist: 'Histograma', macd: 'MACD',
  sig: 'Señal', k: '%K', d: '%D', zero: 'Línea cero', ma: 'Media del RSI', t1: 'Trazado fino inferior', t2: 'Trazado fino superior' };
/* relleno entre dos medias: el color es el de la media que va ARRIBA en cada tramo */
function fillsPrimitive(ind, def, plots){
  let series = null;
  const renderer = { draw(target){
    if(!series || ind.hidden || !bars.length) return;
    const p = indicatorParams(ind), out = lastIndValues[ind.id];
    if(!out || !out._raw || !tfVisible(def, p, ind)) return;
    const r = chart.timeScale().getVisibleLogicalRange(); if(!r) return;
    const from = Math.max(0, Math.floor(r.from) - 1), to = Math.min(bars.length - 1, Math.ceil(r.to) + 1);
    const ts = chart.timeScale();
    target.useMediaCoordinateSpace(({ context: c }) => {
      def.fills(p).forEach(f => {
        const A = out._raw[f.a], B = out._raw[f.b], sa = plots[f.a], sb = plots[f.b];
        const op = f.op != null ? f.op : (p.fillOp || 0) / 100;
        if(!A || !B || !sa || !sb || !op) return;
        const up = new Path2D(), dn = new Path2D(); let any = false;
        let prev = null;
        for(let i = from; i <= to; i++){
          const a = A[i], b = B[i];
          if(a == null || b == null){ prev = null; continue; }
          const x = ts.logicalToCoordinate(i), ya = sa.priceToCoordinate(a), yb = sb.priceToCoordinate(b);
          if(x == null || ya == null || yb == null){ prev = null; continue; }
          if(prev){
            const path = (a + prev.a) >= (b + prev.b) ? up : dn;
            path.moveTo(prev.x, prev.ya); path.lineTo(x, ya); path.lineTo(x, yb); path.lineTo(prev.x, prev.yb); path.closePath(); any = true;
          }
          prev = { x, ya, yb, a, b };
        }
        if(!any) return;
        c.fillStyle = hexA(f.ca, op); c.fill(up);
        c.fillStyle = hexA(f.cb, op); c.fill(dn);
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* medias de otra temporalidad ("Per" 4H, 1D...): se piden aparte y se guardan por simbolo */
const htfCache = {};
function htfBars(tf){
  if(!symInfo || !bars.length || !tfInfo) return 'chart';
  const info = parseTf(tf, symInfo.adapter);
  if(!info || info.ms <= tfInfo.ms) return 'chart'; // igual o menor que el grafico: se calcula sobre el grafico
  const key = symInfo.id + '|' + tf;
  let c = htfCache[key];
  const need = Math.min(1500, Math.ceil((bars[bars.length - 1].time - bars[0].time) * 1000 / info.ms) + 260);
  if(!c || (!c.loading && c.want < need && c.tries < 4)){
    c = htfCache[key] = { bars: c ? c.bars : null, loading: true, want: need, tries: c ? c.tries + 1 : 1 };
    const sym = symInfo.sym, adapter = symInfo.adapter, id = symInfo.id;
    fetchBack(adapter, sym, info.base, null, Math.min(3000, need * info.factor)).then(nb => {
      c.bars = info.factor > 1 ? aggregate(nb, info.ms) : nb; c.ms = info.ms;
    }).catch(e => { console.warn('[Grafico Pro] media de ' + tf, e); c.tries = 9; }).finally(() => {
      c.loading = false;
      if(symInfo && symInfo.id === id){ updateIndicatorData(true); renderLegend(); }
    });
  }
  if(!c.bars || !c.bars.length) return null;
  // la vela mayor que esta en curso se actualiza con el precio en vivo del grafico
  const lb = bars[bars.length - 1], h = c.bars, last = h[h.length - 1];
  if(lb.time >= last.time + c.ms){
    const t0 = last.time + Math.floor((lb.time - last.time) * 1000 / c.ms) * c.ms / 1000;
    h.push({ time: t0, open: lb.close, high: lb.close, low: lb.close, close: lb.close, volume: 0 });
  } else if(lb.time >= last.time){
    last.close = lb.close; last.high = Math.max(last.high, lb.close); last.low = Math.min(last.low, lb.close);
  }
  return h;
}
const indCtx = { htf: htfBars };
/* franjas horizontales de fondo de un panel (zonas del RSI): primitive pegado a la serie principal */
function bandsPrimitive(getBands){
  let series = null;
  const renderer = { draw(target){
    if(!series) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      getBands().forEach(b => {
        const yTo = series.priceToCoordinate(b.to), yFrom = series.priceToCoordinate(b.from);
        if(yTo == null || yFrom == null) return;
        const top = Math.min(yTo, yFrom), h = Math.abs(yFrom - yTo);
        if(b.fade){
          const g = c.createLinearGradient(0, top, 0, top + h);
          g.addColorStop(0, b.fade === 'up' ? b.color : b.clear);
          g.addColorStop(1, b.fade === 'up' ? b.clear : b.color);
          c.fillStyle = g;
        } else c.fillStyle = b.color;
        c.fillRect(0, top, mediaSize.width, h);
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* Perfil de volumen: se dibuja pegado a la serie principal (la de velas). Se recalcula solo si
   cambia lo que se ve (rango visible, velas, ajustes). */
let vpPrims = [];
function volumeProfilePrimitive(ind){
  let series = null, cache = null, cacheKey = '';
  const renderer = { draw(target){
    if(!series || ind.hidden || !bars.length || !tfVisible(DEFS[ind.type], indicatorParams(ind), ind)) return;
    const p = indicatorParams(ind);
    let from = 0, to = bars.length - 1;
    if(p.span === 'visible'){
      const r = chart.timeScale().getVisibleLogicalRange();
      if(r){ from = Math.max(0, Math.ceil(r.from)); to = Math.min(bars.length - 1, Math.floor(r.to)); }
    }
    const last = bars[bars.length - 1];
    const key = from + '|' + to + '|' + bars.length + '|' + last.close + '|' + last.volume + '|' + JSON.stringify(p);
    if(key !== cacheKey){ cache = volumeProfile(bars, from, to, p); cacheKey = key; }
    const vp = cache; if(!vp || !vp.max) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const W = mediaSize.width * p.width / 100, right = p.side !== 'left';
      const opIn = p.opIn / 100, opOut = p.opOut / 100;
      for(let r = 0; r < vp.n; r++){
        const tot = vp.up[r] + vp.dn[r]; if(!tot) continue;
        const y1 = series.priceToCoordinate(vp.lo + (r + 1) * vp.step), y0 = series.priceToCoordinate(vp.lo + r * vp.step);
        if(y1 == null || y0 == null) continue;
        let top = Math.min(y0, y1), h = Math.abs(y0 - y1);
        if(h > 3){ top += 0.5; h -= 1; }
        if(top > mediaSize.height || top + h < 0) continue;
        const a = r >= vp.vaLo && r <= vp.vaHi ? opIn : opOut;
        const len = tot / vp.max * W;
        const parts = p.mode === 'total' ? [[len, p.cTot]] : [[vp.up[r] / vp.max * W, p.cUp], [vp.dn[r] / vp.max * W, p.cDn]];
        let x = right ? mediaSize.width : 0;
        parts.forEach(([w, col]) => {
          if(w <= 0) return;
          c.fillStyle = r === vp.poc && p.showPoc ? hexA(col, Math.min(1, a + 0.25)) : hexA(col, a);
          c.fillRect(right ? x - w : x, top, w, Math.max(1, h));
          x += right ? -w : w;
        });
      }
      const line = (price, col, dash, full) => {
        const y = series.priceToCoordinate(price); if(y == null) return;
        c.save(); c.strokeStyle = col; c.lineWidth = 1; c.setLineDash(dash);
        c.beginPath(); const yy = Math.round(y) + 0.5;
        if(full){ c.moveTo(0, yy); c.lineTo(mediaSize.width, yy); }
        else if(right){ c.moveTo(mediaSize.width - W, yy); c.lineTo(mediaSize.width, yy); }
        else { c.moveTo(0, yy); c.lineTo(W, yy); }
        c.stroke(); c.restore();
      };
      if(p.showPoc){
        const pocPrice = vp.lo + (vp.poc + 0.5) * vp.step;
        line(pocPrice, hexA(p.cPoc, 0.9), [], true);
        const y = series.priceToCoordinate(pocPrice);
        if(y != null){
          c.font = '600 10px system-ui, sans-serif'; c.textBaseline = 'middle';
          const txt = 'POC ' + fmt(pocPrice), tw = c.measureText(txt).width + 10;
          const x0 = right ? mediaSize.width - W - tw - 4 : W + 4;
          c.fillStyle = 'rgba(11,14,26,0.85)'; c.fillRect(x0, y - 8, tw, 16);
          c.strokeStyle = hexA(p.cPoc, 0.9); c.lineWidth = 1; c.strokeRect(x0 + 0.5, y - 7.5, tw - 1, 15);
          c.fillStyle = p.cPoc; c.textAlign = 'left'; c.fillText(txt, x0 + 5, y);
        }
      }
      if(p.showVa){
        line(vp.lo + (vp.vaHi + 1) * vp.step, hexA(p.cVa, 0.9), [4, 3], false);
        line(vp.lo + vp.vaLo * vp.step, hexA(p.cVa, 0.9), [4, 3], false);
      }
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* Perfil de volumen por sesion: un perfil por cada dia / semana / mes, pegado al inicio de su sesion */
function sessionKeyFn(period){
  if(period === 'month') return t => { const d = new Date(t * 1000); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
  if(period === 'week') return t => Math.floor((t - 4 * 86400) / 604800); // semanas de lunes a domingo
  return t => Math.floor(t / 86400); // dia UTC (00:00 UTC, como TradingView en cripto)
}
function sessionPeriod(p){
  if(p.period !== 'auto') return p.period;
  const ms = tfInfo ? tfInfo.ms : 36e5;
  return ms <= 36e5 ? 'day' : ms < 864e5 ? 'week' : 'month';
}
function sessionProfilePrimitive(ind){
  let series = null;
  const cache = new Map();
  const renderer = { draw(target){
    if(!series || ind.hidden || bars.length < 2 || !tfVisible(DEFS[ind.type], indicatorParams(ind), ind)) return;
    const p = indicatorParams(ind), period = sessionPeriod(p), keyOf = sessionKeyFn(period);
    const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return;
    let from = Math.max(0, Math.floor(r.from)), to = Math.min(bars.length - 1, Math.ceil(r.to));
    if(to < from) return;
    const k0 = keyOf(bars[from].time); while(from > 0 && keyOf(bars[from - 1].time) === k0) from--; // sesion entera aunque empiece fuera de pantalla
    const sessions = [];
    for(let i = from; i <= to; ){
      const k = keyOf(bars[i].time); let j = i;
      while(j + 1 < bars.length && keyOf(bars[j + 1].time) === k) j++;
      sessions.push([i, j]); i = j + 1;
    }
    if(sessions.length > 200) return; // demasiadas en pantalla (zoom muy lejos): no se ve nada util
    const half = (ts.options().barSpacing || 6) / 2, last = bars[bars.length - 1];
    const pkey = JSON.stringify(p) + period;
    const opIn = p.opIn / 100, opOut = p.opOut / 100;
    target.useMediaCoordinateSpace(({ context: c }) => {
      sessions.forEach(([i0, i1]) => {
        const ck = i0 + '|' + i1 + '|' + bars[i0].time + '|' + pkey + (i1 === bars.length - 1 ? '|' + last.close + '|' + last.volume : '');
        let vp = cache.get(ck);
        if(vp === undefined){ vp = volumeProfile(bars, i0, i1, p); cache.set(ck, vp); if(cache.size > 600) cache.delete(cache.keys().next().value); }
        if(!vp || !vp.max) return;
        const xa0 = ts.logicalToCoordinate(i0), xb0 = ts.logicalToCoordinate(i1);
        if(xa0 == null || xb0 == null) return;
        const xa = xa0 - half, xb = xb0 + half, W = Math.max(4, (xb - xa) * p.width / 100);
        for(let rr = 0; rr < vp.n; rr++){
          const tot = vp.up[rr] + vp.dn[rr]; if(!tot) continue;
          const y1 = series.priceToCoordinate(vp.lo + (rr + 1) * vp.step), y0 = series.priceToCoordinate(vp.lo + rr * vp.step);
          if(y1 == null || y0 == null) continue;
          let top = Math.min(y0, y1), h = Math.abs(y0 - y1);
          if(h > 3){ top += 0.5; h -= 1; }
          const a = rr >= vp.vaLo && rr <= vp.vaHi ? opIn : opOut;
          const parts = p.mode === 'total' ? [[tot / vp.max * W, p.cTot]] : [[vp.up[rr] / vp.max * W, p.cUp], [vp.dn[rr] / vp.max * W, p.cDn]];
          let x = xa;
          parts.forEach(([w, col]) => { if(w <= 0) return; c.fillStyle = rr === vp.poc && p.showPoc ? hexA(col, Math.min(1, a + 0.25)) : hexA(col, a); c.fillRect(x, top, w, Math.max(1, h)); x += w; });
        }
        const hl = (price, col, dash) => { const y = series.priceToCoordinate(price); if(y == null) return;
          c.save(); c.strokeStyle = col; c.lineWidth = 1; c.setLineDash(dash); c.beginPath(); const yy = Math.round(y) + 0.5; c.moveTo(xa, yy); c.lineTo(xb, yy); c.stroke(); c.restore(); };
        if(p.showPoc) hl(vp.lo + (vp.poc + 0.5) * vp.step, hexA(p.cPoc, 0.9), []);
        if(p.showVa){ hl(vp.lo + (vp.vaHi + 1) * vp.step, hexA(p.cVa, 0.9), [4, 3]); hl(vp.lo + vp.vaLo * vp.step, hexA(p.cVa, 0.9), [4, 3]); }
        if(p.showBox){
          const yt = series.priceToCoordinate(vp.lo + vp.n * vp.step), yb = series.priceToCoordinate(vp.lo);
          if(yt != null && yb != null){ c.save(); c.strokeStyle = 'rgba(120,123,134,.35)'; c.lineWidth = 1; c.setLineDash([3, 3]);
            c.strokeRect(Math.round(xa) + 0.5, Math.round(Math.min(yt, yb)) + 0.5, Math.round(xb - xa), Math.round(Math.abs(yb - yt))); c.restore(); }
        }
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* Smart Money Concepts: se calcula sobre las velas y se dibuja (lineas, etiquetas, cajas) en el panel */
function smcPrimitive(ind){
  let series = null, cache = null, cacheKey = '';
  const FS = { tiny: 9, small: 11, normal: 13 };
  const renderer = { draw(target){
    if(!series || ind.hidden || bars.length < 10) return;
    const def = DEFS[ind.type], p = indicatorParams(ind);
    if(!tfVisible(def, p, ind)) return;
    const last = bars[bars.length - 1];
    const key = bars.length + '|' + bars[0].time + '|' + last.close + '|' + last.high + '|' + last.low + '|' + JSON.stringify(p);
    if(key !== cacheKey){ cache = smcCompute(bars, p); cacheKey = key; }
    const S = cache, ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return;
    const mono = p.style === 'mono', MB = '#b2b5be', MD = '#5d606b';
    const col = (bull, internal) => mono ? (bull ? MB : MD) : internal ? (bull ? p.ciBull : p.ciBear) : (bull ? p.csBull : p.csBear);
    const X = i => ts.logicalToCoordinate(i), Y = v => series.priceToCoordinate(v);
    const lastI = bars.length - 1, vis = (a, b) => b >= r.from - 1 && a <= r.to + 1;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const line = (x0, y0, x1, y1, color, dash) => { c.save(); c.strokeStyle = color; c.lineWidth = 1; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); };
      const text = (s, x, y, color, size, above, align) => { c.font = '600 ' + size + 'px system-ui, sans-serif'; c.fillStyle = color; c.textAlign = align || 'center'; c.textBaseline = above ? 'bottom' : 'top'; c.fillText(s, x, above ? y - 2 : y + 2); };
      const box = (i0, i1, top, bot, fill, border) => {
        const x0 = X(i0), x1 = X(i1), y0 = Y(top), y1 = Y(bot); if(x0 == null || x1 == null || y0 == null || y1 == null) return;
        c.fillStyle = fill; c.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.max(1, Math.abs(y1 - y0)));
        if(border){ c.strokeStyle = border; c.lineWidth = 1; c.strokeRect(Math.round(Math.min(x0, x1)) + 0.5, Math.round(Math.min(y0, y1)) + 0.5, Math.round(Math.abs(x1 - x0)), Math.round(Math.abs(y1 - y0))); }
      };
      const right = Math.max(lastI + 20, r.to + 1);
      // cajas: zonas, order blocks, FVG
      if(p.showBoxes){
        if(p.zones && S.trail.top != null && S.trail.bot != null){
          const T = S.trail.top, B = S.trail.bot, i0 = S.trail.idx;
          const zs = [[T, 0.95 * T + 0.05 * B, mono ? MD : p.cPrem, 'Premium', true], [0.525 * T + 0.475 * B, 0.525 * B + 0.475 * T, p.cEqui, 'Equilibrium', null], [0.95 * B + 0.05 * T, B, mono ? MB : p.cDisc, 'Discount', false]];
          zs.forEach(([a, b, cc, tag, above]) => {
            box(i0, lastI, a, b, hexA(cc, 0.2));
            if(p.showLabels){ const xm = X(above === null ? lastI : Math.round((i0 + lastI) / 2)), y = Y(above === null ? (a + b) / 2 : above ? a : b);
              if(xm != null && y != null){ if(above === null){ c.font = '600 11px system-ui, sans-serif'; c.fillStyle = cc; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(tag, xm + 4, y); } else text(tag, xm, y, cc, 11, above); } }
          });
        }
        const obOp = p.obOp / 100;
        [['sw', false], ['it', true]].forEach(([k, internal]) => S.obs[k].forEach(ob => {
          const cc = mono ? (ob.bull ? MB : MD) : internal ? (ob.bull ? p.cIobBull : p.cIobBear) : (ob.bull ? p.cSobBull : p.cSobBear);
          box(ob.i, right, ob.top, ob.bot, hexA(cc, obOp), internal ? null : hexA(cc, Math.min(1, obOp + 0.3)));
        }));
        if(p.fvg) S.fvgs.forEach(g => {
          if(!vis(g.i0, g.i1)) return;
          const cc = mono ? (g.bull ? MB : MD) : g.bull ? p.cFvgBull : p.cFvgBear, mid = (g.top + g.bot) / 2;
          box(g.i0, g.i1, g.top, mid, hexA(cc, 0.3), hexA(cc, 0.3)); box(g.i0, g.i1, mid, g.bot, hexA(cc, 0.3), hexA(cc, 0.3));
        });
      }
      // estructura: BOS / CHoCH
      S.structs.forEach(s => {
        if(!vis(s.i0, s.i1)) return;
        const x0 = X(s.i0), x1 = X(s.i1), y = Y(s.price); if(x0 == null || x1 == null || y == null) return;
        const cc = col(s.bull, s.internal);
        if(p.showLines) line(x0, Math.round(y) + 0.5, x1, Math.round(y) + 0.5, cc, s.internal ? [4, 3] : []);
        if(p.showLabels) text(s.tag, (x0 + x1) / 2, y, cc, FS[s.internal ? p.iSize : p.sSize], s.bull);
      });
      // maximos / minimos iguales
      S.eqs.forEach(e => {
        if(!vis(e.i0, e.i1)) return;
        const x0 = X(e.i0), x1 = X(e.i1), y0 = Y(e.p0), y1 = Y(e.p1); if(x0 == null || x1 == null || y0 == null || y1 == null) return;
        const cc = mono ? (e.high ? MD : MB) : e.high ? p.csBear : p.csBull;
        if(p.showLines) line(x0, y0, x1, y1, cc, [1, 3]);
        if(p.showLabels) text(e.high ? 'EQH' : 'EQL', (x0 + x1) / 2, (y0 + y1) / 2, cc, FS[p.eqSize], e.high);
      });
      // puntos swing
      if(p.showSwings && p.showLabels) S.labels.forEach(l => {
        if(!vis(l.i, l.i)) return; const x = X(l.i), y = Y(l.price); if(x == null || y == null) return;
        text(l.tag, x, y, mono ? (l.high ? MD : MB) : l.high ? p.csBear : p.csBull, 11, l.high);
      });
      // maximo / minimo fuerte y debil
      if(p.strongWeak && S.trail.top != null && S.trail.bot != null){
        const xr = X(lastI + 20);
        [[S.trail.topIdx, S.trail.top, true], [S.trail.botIdx, S.trail.bot, false]].forEach(([i0, price, top]) => {
          const x0 = X(i0), y = Y(price); if(x0 == null || xr == null || y == null) return;
          const cc = mono ? (top ? MD : MB) : top ? p.csBear : p.csBull;
          if(p.showLines) line(x0, Math.round(y) + 0.5, xr, Math.round(y) + 0.5, cc);
          const tag = top ? (S.trend.sw === -1 ? 'Strong High' : 'Weak High') : (S.trend.sw === 1 ? 'Strong Low' : 'Weak Low');
          if(p.showLabels) text(tag, Math.min(xr, mediaSize.width - 40), y, cc, 9, top);
        });
      }
      // maximos / minimos de dia, semana y mes anteriores
      const xr = X(lastI + 20), dash = { solid: [], dashed: [6, 4], dotted: [1, 3] }[p.lvStyle];
      if(xr != null) S.levels.forEach(lv => {
        const cc = p['cLv' + lv.k];
        [[lv.hiI, lv.hi, 'H'], [lv.loI, lv.lo, 'L']].forEach(([i0, price, hl]) => {
          const x0 = X(i0), y = Y(price); if(x0 == null || y == null) return;
          if(p.showLines) line(x0, Math.round(y) + 0.5, xr, Math.round(y) + 0.5, cc, dash);
          if(p.showLabels){ c.font = '600 11px system-ui, sans-serif'; c.fillStyle = cc; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('P' + lv.k + hl, Math.min(xr + 4, mediaSize.width - 30), y); }
        });
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
function attachVolumeProfiles(){
  vpPrims.forEach(v => { try { v.series.detachPrimitive(v.prim); } catch(e){} });
  vpPrims = [];
  if(!mainSeries) return;
  state.indicators.filter(i => DEFS[i.type] && DEFS[i.type].profile).forEach(ind => {
    const kind = DEFS[ind.type].profile;
    const prim = kind === 'session' ? sessionProfilePrimitive(ind) : kind === 'smc' ? smcPrimitive(ind) : volumeProfilePrimitive(ind);
    mainSeries.attachPrimitive(prim);
    vpPrims.push({ series: mainSeries, prim });
  });
}
function rebuildIndicators(){
  indSeries.forEach(s => Object.values(s.plots).forEach(se => chart.removeSeries(se)));
  indSeries = [];
  if(volSeries){ chart.removeSeries(volSeries); volSeries = null; }
  for(let i = chart.panes().length - 1; i > 0; i--){ try { chart.removePane(i); } catch(e){} }
  let paneIdx = 0;
  state.indicators.forEach(ind => {
    if(ind.type === 'vol'){
      volSeries = chart.addSeries(LW.HistogramSeries, { priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false, visible: !ind.hidden }, 0);
      volSeries.priceScale().applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
      return;
    }
    const def = DEFS[ind.type];
    if(!def) return;
    if(def.profile){ indSeries.push({ ind, def, plots: {}, pane: 0 }); return; }
    const pane = def.pane === 'main' ? 0 : ++paneIdx;
    const plots = {};
    const p = indicatorParams(ind);
    const fixed = def.range ? { autoscaleInfoProvider: () => ({ priceRange: { minValue: def.range[0], maxValue: def.range[1] } }) } : {};
    const tfOk = tfVisible(def, p, ind), out = outOf(ind);
    const pfmt = out.prec !== 'def' ? { priceFormat: { type: 'price', precision: +out.prec, minMove: Math.pow(10, -out.prec) } } : {};
    plotsOf(def, p).forEach(pl => {
      const st = plotStyle(ind, pl.key);
      const opts = { color: plotColor(ind, pl, p), lastValueVisible: out.scale && (pl.lastValue != null ? !!pl.lastValue : pl.legend !== false), priceLineVisible: false,
        visible: !ind.hidden && tfOk && st.on && (!pl.show || !!p[pl.show]), title: '', ...fixed, ...pfmt };
      const lineSt = { ...(st.width ? { lineWidth: st.width } : {}), ...(DASH[st.dash] != null ? { lineStyle: DASH[st.dash] } : {}) };
      plots[pl.key] = pl.type === 'histogram'
        ? chart.addSeries(LW.HistogramSeries, { ...opts, ...(pl.opts ? pl.opts(p) : {}) }, pane)
        : pl.type === 'baseline'
        ? chart.addSeries(LW.BaselineSeries, { ...opts, lineVisible: false, lineWidth: 1, topLineColor: 'rgba(0,0,0,0)', bottomLineColor: 'rgba(0,0,0,0)', crosshairMarkerVisible: false, ...pl.opts(p) }, pane)
        : chart.addSeries(LW.LineSeries, { ...opts, lineWidth: pl.width || 2, lineStyle: pl.dashed ? 2 : 0, crosshairMarkerVisible: false, ...(pl.opts ? pl.opts(p) : {}), ...lineSt }, pane);
    });
    const pls = plotsOf(def, p);
    const firstPl = pls.find(pl => pl.levels) || pls[0];
    if(!firstPl){ indSeries.push({ ind, def, plots, pane }); return; }
    const first = plots[firstPl.key];
    if(def.fills) first.attachPrimitive(fillsPrimitive(ind, def, plots));
    (valOf(def.levels, p) || []).forEach(lv => { const o = typeof lv === 'number' ? { price: lv } : lv;
      first.createPriceLine({ price: o.price, color: o.color || '#787b8699', lineWidth: 1, lineStyle: o.style != null ? o.style : 2, axisLabelVisible: false }); });
    if(def.bands && !ind.hidden) first.attachPrimitive(bandsPrimitive(() => def.bands(indicatorParams(ind))));
    indSeries.push({ ind, def, plots, pane });
  });
  const panes = chart.panes();
  panes.forEach((p, i) => p.setStretchFactor(i === 0 ? (panes.length > 2 ? 2.6 : 3) : 1));
  updateIndicatorData(true);
  attachVolumeProfiles();
  renderLegend();
  requestAnimationFrame(() => requestAnimationFrame(renderLegend)); // los paneles nuevos aun no tenian su posicion
}
let lastIndValues = {};
function updateIndicatorData(full){
  if(volSeries){
    const vol = bars.map(b => ({ time: b.time, value: b.volume, color: b.close >= b.open ? UP + '66' : DOWN + '66' }));
    if(full) volSeries.setData(vol); else if(vol.length) volSeries.update(vol[vol.length - 1]);
  }
  lastIndValues = {};
  indSeries.forEach(s => {
    const prm = indicatorParams(s.ind);
    const out = s.def.calc(bars, prm, indCtx);
    lastIndValues[s.ind.id] = out;
    const pls = plotsOf(s.def, prm);
    Object.keys(s.plots).forEach(k => {
      const data = out[k] || [];
      const pl = pls.find(x => x.key === k);
      // indicadores con puntos sueltos (divergencias, circulos): se redibujan enteros en cada vela
      if(full || s.def.fullUpdate || (pl && pl.segments)) s.plots[k].setData(data);
      else if(data.length) s.plots[k].update(data[data.length - 1]);
    });
  });
}
function valueAt(series, time){
  const arr = series; if(!arr || !arr.length) return null;
  let lo = 0, hi = arr.length - 1;
  if(time == null) return arr[hi].value;
  while(lo <= hi){ const m = (lo + hi) >> 1; if(arr[m].time === time) return arr[m].value; if(arr[m].time < time) lo = m + 1; else hi = m - 1; }
  return null;
}

/* ------------------------------ leyenda (arriba a la izquierda de cada panel) ------------------------------ */
const legendMain = $('#gpLegend');
let hoverTime = null;
function barAt(time){
  if(time == null) return bars[bars.length - 1];
  let lo = 0, hi = bars.length - 1;
  while(lo <= hi){ const m = (lo + hi) >> 1; if(bars[m].time === time) return bars[m]; if(bars[m].time < time) lo = m + 1; else hi = m - 1; }
  return null;
}
const ICON = {
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
};
function indLegendRow(s){
  const p = indicatorParams(s.ind), o = outOf(s.ind);
  const args = !o.args ? '' : s.def.legendText ? s.def.legendText(p) : s.def.params.filter(pp => s.def.legendArgs ? s.def.legendArgs.includes(pp.key) : pp.tab !== 'style' && pp.type !== 'bool' && pp.type !== 'color')
    .map(pp => pp.type === 'select' ? ((pp.options.find(o => o[0] === p[pp.key]) || [, p[pp.key]])[1]).replace(/ \(.*\)$/, '') : p[pp.key]).join(', ');
  const out = lastIndValues[s.ind.id] || {};
  const fmtV = v => o.prec === 'def' || v == null || !isFinite(v) ? fmtIndic(v) : (+v).toFixed(+o.prec);
  const vals = !o.vals ? '' : plotsOf(s.def, p).filter(pl => pl.legend !== false && (!pl.show || p[pl.show]) && plotStyle(s.ind, pl.key).on).map(pl => '<span style="color:' + plotColor(s.ind, pl, p) + '">' + (pl.label ? '<i class="gp-lg-lbl">' + pl.label + '</i> ' : '') + fmtV(valueAt(out[pl.key], hoverTime)) + '</span>').join(' ');
  const btns = '<span class="gp-lg-btns"><button data-act="hide" title="Ocultar/mostrar">' + (s.ind.hidden ? ICON.eyeOff : ICON.eye) + '</button><button data-act="edit" title="Ajustes">' + ICON.gear + '</button><button data-act="del" title="Quitar">' + ICON.x + '</button></span>';
  const head = '<div class="gp-lg-row' + (s.ind.hidden || !tfVisible(s.def, p, s.ind) ? ' is-off' : '') + (s.def.lines ? ' gp-lg-multi' : '') + '" data-ind="' + s.ind.id + '"><span class="gp-lg-name">' + s.def.short + (args ? ' ' + args : '') + '</span> ';
  // varias medias: los botones van junto al nombre y los valores debajo/al lado, sin salirse de la pantalla
  return s.def.lines ? head + btns + '<span class="gp-lg-vals">' + vals + '</span></div>' : head + vals + btns + '</div>';
}
function renderLegend(){
  if(!symInfo) return;
  const b = barAt(hoverTime);
  let html = '<div class="gp-lg-top"><b>' + escapeHtml(shortLabel(symInfo.id)) + '</b><span class="gp-lg-dim"> · ' + tfLabel(state.tf) + ' · ' + EX_LABEL[symInfo.ex] + '</span></div>';
  if(b){
    // como TradingView: cambio contra el cierre de la vela anterior, con el color de la vela
    const bi = bars.indexOf(b), prevC = bi > 0 ? bars[bi - 1].close : b.open, ch = b.close - prevC;
    const cs0 = chartStyle(), st = ' style="color:' + (ch >= 0 ? cs0.upBody : cs0.dnBody === CANDLE_DN ? '#6f95c9' : cs0.dnBody) + '"';
    html += '<div class="gp-lg-ohlc">O <span' + st + '>' + fmt(b.open) + '</span> H <span' + st + '>' + fmt(b.high) +
      '</span> L <span' + st + '>' + fmt(b.low) + '</span> C <span' + st + '>' + fmt(b.close) + '</span> <span' + st + '>' +
      (ch >= 0 ? '+' : '') + (ch / prevC * 100).toFixed(2) + '%</span>' + (volSeries ? ' <span class="gp-lg-dim">Vol ' + fmtVol(b.volume) + '</span>' : '') + '</div>';
  }
  const volInd = state.indicators.find(i => i.type === 'vol');
  if(volInd) html += '<div class="gp-lg-row' + (volInd.hidden ? ' is-off' : '') + '" data-ind="' + volInd.id + '"><span class="gp-lg-name">Volumen</span><span class="gp-lg-btns"><button data-act="hide" title="Ocultar/mostrar">' + (volInd.hidden ? ICON.eyeOff : ICON.eye) + '</button><button data-act="del" title="Quitar">' + ICON.x + '</button></span></div>';
  indSeries.filter(s => s.pane === 0).forEach(s => { html += indLegendRow(s); });
  legendMain.innerHTML = html;
  // leyendas de los paneles de abajo (RSI, MACD...)
  const host = $('#gpPaneLegends');
  const cRect = container.getBoundingClientRect();
  const panes = chart.panes();
  host.innerHTML = indSeries.filter(s => s.pane > 0).map(s => {
    const el = panes[s.pane] && panes[s.pane].getHTMLElement();
    const top = el ? el.getBoundingClientRect().top - cRect.top + 4 : 0;
    return '<div class="gp-legend gp-legend-pane" style="top:' + top + 'px">' + indLegendRow(s) + '</div>';
  }).join('');
}
function onLegendClick(e){
  const btn = e.target.closest('button[data-act]');
  if(!btn) return;
  const row = btn.closest('[data-ind]');
  const ind = state.indicators.find(i => i.id === row.dataset.ind);
  if(!ind) return;
  const act = btn.dataset.act;
  if(act === 'del'){ state.indicators = state.indicators.filter(i => i !== ind); saveState(); rebuildIndicators(); }
  else if(act === 'hide'){ ind.hidden = !ind.hidden; saveState(); rebuildIndicators(); }
  else if(act === 'edit') openIndicatorSettings(ind);
}
legendMain.addEventListener('click', onLegendClick);
$('#gpPaneLegends').addEventListener('click', onLegendClick);

chart.subscribeCrosshairMove(param => {
  hoverTime = param && param.time != null ? param.time : null;
  renderLegend();
});

/* ------------------------------ carga de velas ------------------------------ */
const overlay = $('#gpOverlay');
function showOverlay(msg, isError){
  if(!msg){ overlay.hidden = true; return; }
  overlay.hidden = false;
  overlay.className = 'gp-overlay' + (isError ? ' is-error' : '');
  overlay.innerHTML = (isError ? '' : '<span class="gp-spin"></span>') + '<span>' + msg + '</span>' +
    (isError ? '<button class="gp-retry" type="button">Reintentar</button>' : '');
  const rb = overlay.querySelector('.gp-retry');
  if(rb) rb.addEventListener('click', () => loadSymbol());
}
function friendlyError(err, ex){
  if((ex === 'BINANCEF' || ex === 'BYBIT' || ex === 'BYBITS') && (err.status === 451 || err.status === 403 || err instanceof TypeError))
    return EX_LABEL[ex] + ' no responde desde tu país o red. Prueba el mismo par en Bitunix o Bitget.';
  if(/frequen|limit|busy/i.test(err && err.message || '') || (err && err.status === 429))
    return EX_LABEL[ex] + ' está recibiendo muchas consultas en este momento. Espera unos segundos y vuelve a intentar.';
  return 'No se pudieron cargar las velas (' + (err && err.message || 'error') + '). Revisa tu conexión e intenta de nuevo.';
}
async function fetchBack(adapter, sym, tf, endMs, count){
  // pide hacia atras en paginas hasta juntar "count" velas nativas
  let out = [], end = endMs;
  for(let guard = 0; guard < 12 && out.length < count; guard++){
    const limit = adapter.pageLimit ? adapter.pageLimit(end) : adapter.maxLimit;
    if(guard) await window.GPDatos.sleep(250); // pausa entre paginas: Bitunix frena si se le pide muy seguido
    const page = await adapter.getBars(sym, tf, end, Math.min(limit, count - out.length));
    if(!page.length) break;
    out = page.concat(out);
    end = page[0].time * 1000;
    if(page.length < Math.min(limit, count)) break;
  }
  // ordenadas y sin duplicados
  out.sort((a, b) => a.time - b.time);
  const seen = new Set();
  return out.filter(b => !seen.has(b.time) && seen.add(b.time));
}
function initialCount(info){ info = info || tfInfo; return Math.min(3000, Math.max(400, 500 * info.factor)); }
/* dic-2026, velocidad: (1) se pinta apenas llega la PRIMERA pagina de velas y el resto del historial
   se completa por detras; (2) las velas ya vistas se guardan en memoria por simbolo|temporalidad,
   asi que volver a una temporalidad es instantaneo (solo se piden las ultimas para ponerse al dia);
   (3) al pasar el mouse / tocar una temporalidad o un simbolo de la lista ya se empieza a pedir.
   Sin letrero encima del grafico: solo una barrita fina arriba mientras carga. */
const barCache = new Map(), prefetches = new Map();
let loadedKey = null;
const barKey = (id, tf) => id + '|' + tf;
function rememberBars(){
  if(!loadedKey || !baseBars.length) return;
  barCache.delete(loadedKey); barCache.set(loadedKey, baseBars.slice(-4000));
  while(barCache.size > 16) barCache.delete(barCache.keys().next().value);
}
const firstPage = (adapter, info) => Math.min(initialCount(info), adapter.pageLimit ? adapter.pageLimit(null) : adapter.maxLimit);
function prefetchBars(id, tf){
  const parsed = parseSymbolId(id); if(!parsed) return;
  const info = parseTf(tf, parsed.adapter); if(!info) return;
  const k = barKey(parsed.id, info.tf);
  if(k === loadedKey || barCache.has(k) || prefetches.has(k)) return;
  const pr = fetchBack(parsed.adapter, parsed.sym, info.base, null, firstPage(parsed.adapter, info));
  prefetches.set(k, pr);
  pr.catch(() => {}).finally(() => setTimeout(() => { if(prefetches.get(k) === pr) prefetches.delete(k); }, 15000));
}
const loadBar = $('#gpLoadBar');
function setLoading(on){ if(loadBar) loadBar.hidden = !on; }

async function loadSymbol(){
  closeTradingView();
  rememberBars();
  const token = ++loadToken;
  if(unsubBars){ unsubBars(); unsubBars = null; }
  // una vela en vivo del grafico anterior que todavia no se pinto NO debe caer en el nuevo
  clearTimeout(liveTimer); liveTimer = null; pendingLive = null;
  const parsed = parseSymbolId(state.symbol) || parseSymbolId(DEFAULT_STATE.symbol);
  state.symbol = parsed.id;
  tfInfo = parseTf(state.tf, parsed.adapter) || parseTf('1h', parsed.adapter);
  state.tf = tfInfo.tf;
  saveState();
  history.replaceState(null, '', location.pathname + '?s=' + encodeURIComponent(state.symbol) + '&tf=' + encodeURIComponent(state.tf));
  symInfo = { ...parsed, meta: (symbolCache[parsed.ex] || []).find(s => s.id === parsed.id) || null };
  updateHeader();
  showOverlay(null);
  setLoading(true);
  noMoreHistory = false;
  const key = barKey(parsed.id, tfInfo.tf);
  const show = nb => {
    baseBars = nb; loadedKey = key;
    bars = tfInfo.factor > 1 ? aggregate(baseBars, tfInfo.ms) : baseBars.slice();
    prec = symInfo.meta && isFinite(symInfo.meta.prec) ? Math.max(0, symInfo.meta.prec) : precFromPrice(bars[bars.length - 1].close);
    createMainSeries();
    mainSeries.setData(seriesData());
    rebuildIndicators();
    if(window.gpDraw) window.gpDraw.setDrawings(loadDrawings());
    chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - 150), to: bars.length + 8 });
  };
  try {
    const cached = barCache.get(key);
    if(cached){
      show(cached.slice());
      renderLegend();
      // ponerse al dia: solo la ultima pagina
      const fresh = await parsed.adapter.getBars(parsed.sym, tfInfo.base, null, Math.min(200, parsed.adapter.maxLimit || 200));
      if(token !== loadToken) return;
      if(fresh.length){
        const f0 = fresh[0].time, cl = baseBars[baseBars.length - 1].time;
        baseBars = f0 <= cl ? baseBars.filter(b => b.time < f0).concat(fresh) : fresh; // si hay un hueco, se empieza de nuevo
        bars = tfInfo.factor > 1 ? aggregate(baseBars, tfInfo.ms) : baseBars.slice();
        if(f0 > cl) show(baseBars); else { mainSeries.setData(seriesData()); updateIndicatorData(true); if(window.gpDraw) window.gpDraw.refresh(); }
      }
    } else {
      const pf = prefetches.get(key); prefetches.delete(key);
      let nb = pf ? await pf.catch(() => null) : null;
      if(!nb || !nb.length) nb = await fetchBack(parsed.adapter, parsed.sym, tfInfo.base, null, firstPage(parsed.adapter, tfInfo));
      if(token !== loadToken) return;
      if(!nb.length) throw new Error('el exchange no devolvió velas');
      show(nb);
    }
    setLoading(false);
    subscribeLive(parsed, token);
    loadPerpInfo();
    fillHistory(token);
  } catch(err){
    if(token !== loadToken) return;
    setLoading(false);
    console.warn('[Grafico Pro]', err);
    if(loadedKey === key && bars.length){ toast('No se pudieron actualizar las velas. Reintentando…'); subscribeLive(parsed, token); }
    else { loadedKey = null; showOverlay(friendlyError(err, parsed.ex), true); }
  }
  renderLegend();
}
/* completa el historial inicial por detras, sin bloquear el grafico */
async function fillHistory(token){
  const want = initialCount();
  for(let i = 0; i < 6 && token === loadToken && !noMoreHistory && baseBars.length < want; i++){
    await window.GPDatos.sleep(250);
    if(token !== loadToken) return;
    if(loadingOlder){ i--; continue; }
    await loadOlder();
  }
}

let pendingLive = null, liveTimer = null;
function subscribeLive(parsed, token){
  const lastNative = baseBars[baseBars.length - 1];
  unsubBars = parsed.adapter.subscribeBars(parsed.sym, tfInfo.base, lastNative, bar => {
    if(token !== loadToken) return;
    pendingLive = { bar, token };
    if(!liveTimer) liveTimer = setTimeout(applyLive, 200); // como mucho 5 repintadas por segundo
  });
}
function applyLive(){
  liveTimer = null;
  const p = pendingLive; pendingLive = null;
  if(!p || p.token !== loadToken || !mainSeries) return;
  const bar = p.bar;
  const last = baseBars[baseBars.length - 1];
  if(last && bar.time < last.time) return;
  if(last && bar.time === last.time) baseBars[baseBars.length - 1] = bar; else baseBars.push(bar);
  let isNew;
  if(tfInfo.factor > 1){
    const bucket = Math.floor(bar.time * 1000 / tfInfo.ms) * tfInfo.ms / 1000;
    const inBucket = aggregate(baseBars.filter(b => b.time >= bucket), tfInfo.ms)[0];
    isNew = !bars.length || bars[bars.length - 1].time < bucket;
    if(isNew) bars.push(inBucket); else bars[bars.length - 1] = inBucket;
  } else {
    isNew = !bars.length || bars[bars.length - 1].time < bar.time;
    if(isNew) bars.push({ ...bar }); else bars[bars.length - 1] = { ...bar };
  }
  const data = state.type === 'ha' ? heikinAshi(bars.slice(-300)) : seriesData().slice(-1);
  mainSeries.update(data[data.length - 1]);
  updateIndicatorData(false);
  if(hoverTime == null) renderLegend();
  updateWatchPrice(symInfo.ex, symInfo.sym, bar.close);
  document.title = fmt(bar.close) + ' ' + shortLabel(symInfo.id) + ' · Gráfico Pro – SkillCash';
}

/* historial infinito: al acercarse al borde izquierdo se piden velas mas viejas */
chart.timeScale().subscribeVisibleLogicalRangeChange(range => {
  if(!range || loadingOlder || noMoreHistory || !bars.length || !symInfo) return;
  if(range.from > 40) return;
  loadOlder();
});
async function loadOlder(){
  loadingOlder = true;
  const token = loadToken;
  try {
    const firstNative = baseBars[0];
    const older = await fetchBack(symInfo.adapter, symInfo.sym, tfInfo.base, firstNative.time * 1000, Math.max(300, 300 * tfInfo.factor));
    if(token !== loadToken) return;
    const fresh = older.filter(b => b.time < firstNative.time);
    if(!fresh.length){ noMoreHistory = true; return; }
    const range = chart.timeScale().getVisibleLogicalRange();
    const before = bars.length;
    baseBars = fresh.concat(baseBars);
    bars = tfInfo.factor > 1 ? aggregate(baseBars, tfInfo.ms) : baseBars.slice();
    const added = bars.length - before;
    mainSeries.setData(seriesData());
    updateIndicatorData(true);
    if(range) chart.timeScale().setVisibleLogicalRange({ from: range.from + added, to: range.to + added });
    if(window.gpDraw) window.gpDraw.refresh();
  } catch(e){
    console.warn('[Grafico Pro] historial', e);
    noMoreHistory = true;
  } finally {
    loadingOlder = false;
  }
}

/* ------------------------------ precio de marca y funding (perpetuos) ------------------------------ */
let perpTimer = null, fundingNext = null;
async function loadPerpInfo(){
  clearInterval(perpTimer);
  const box = $('#gpPerp');
  if(!symInfo || !symInfo.id.endsWith('.P') || !symInfo.adapter.getInfo){ box.hidden = true; return; }
  const run = async () => {
    try {
      const info = await symInfo.adapter.getInfo(symInfo.sym);
      if(!info) { box.hidden = true; return; }
      box.hidden = false;
      $('#gpMark').textContent = fmt(info.mark);
      const f = $('#gpFunding');
      f.textContent = (info.funding >= 0 ? '+' : '') + info.funding.toFixed(4) + '%';
      f.className = info.funding >= 0 ? 'up' : 'dn';
      fundingNext = info.nextFunding;
      tickFunding();
    } catch(e){ box.hidden = true; }
  };
  const id = symInfo.id;
  await run();
  perpTimer = setInterval(() => { if(symInfo && symInfo.id === id) run(); }, 30000);
}
function tickFunding(){
  const el = $('#gpFundingIn');
  if(!fundingNext){ el.textContent = '—'; return; }
  const s = Math.max(0, Math.floor((fundingNext - Date.now()) / 1000));
  el.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60);
}
setInterval(tickFunding, 1000);

/* ------------------------------ dibujos ------------------------------ */
function drawingsKey(){ return 'skc-gp-dibujos:' + state.symbol; }
function loadDrawings(){ try { return JSON.parse(localStorage.getItem(drawingsKey()) || '[]'); } catch(e){ return []; } }
const toolbar = $('#gpTools');
window.gpDraw = null;
function initDrawings(){
  window.gpDraw = GPDibujos.create({
    chart, series: mainSeries, container,
    getBars: () => bars,
    tfSec: () => tfInfo.ms / 1000,
    fmt,
    onChange(list){ try { localStorage.setItem(drawingsKey(), JSON.stringify(list)); } catch(e){} updateToolbar(); },
    onSelect(){ updateToolbar(); },
    onToolDone(){ updateToolbar(); },
    onMulti(on){ $('#gpDrawDone').hidden = !on; },
  });
}
/* ------------------------------ barra de dibujo: grupos con menu (como TradingView) ------------------------------ */
const SVG = inner => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
const TOOL_ICON = {
  cursor: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3l14 8-6 1.5L10 19z\"/></svg>",
  trend: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 19L19 5\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/></svg>",
  ray: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 18L21 6\"/><circle cx=\"5\" cy=\"18\" r=\"2\"/><path d=\"M17 5l4 1-1 4\"/></svg>",
  hline: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 12h18\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/></svg>",
  rect: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"6\" width=\"16\" height=\"12\" rx=\"1\"/></svg>",
  fib: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 5h18M3 10h18M3 14h18M3 19h18\"/><path d=\"M5 19L19 5\" stroke-dasharray=\"2 2\"/></svg>",
  fibext: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20l6-12 5 7\"/><path d=\"M14 4h7M14 8h7M14 12h7\" /><circle cx=\"3\" cy=\"20\" r=\"1.2\"/><circle cx=\"9\" cy=\"8\" r=\"1.2\"/><circle cx=\"14\" cy=\"15\" r=\"1.2\"/></svg>",
  long: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"8\" rx=\"1\" stroke=\"#26a69a\"/><rect x=\"4\" y=\"12\" width=\"16\" height=\"6\" rx=\"1\" stroke=\"#ef5350\"/><path d=\"M12 10V6M10 8l2-2 2 2\" stroke=\"#26a69a\"/></svg>",
  short: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"6\" width=\"16\" height=\"6\" rx=\"1\" stroke=\"#ef5350\"/><rect x=\"4\" y=\"12\" width=\"16\" height=\"8\" rx=\"1\" stroke=\"#26a69a\"/><path d=\"M12 14v4M10 16l2 2 2-2\" stroke=\"#26a69a\"/></svg>",
  text: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 6h14M12 6v13\"/></svg>",
  measure: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 17L17 4l3 3L7 20z\"/><path d=\"M8 13l2 2M11 10l2 2M14 7l2 2\"/></svg>",
  hray: SVG('<circle cx="5" cy="12" r="2"/><path d="M7 12h14"/>'),
  vline: SVG('<path d="M12 3v18"/><circle cx="12" cy="12" r="2"/>'),
  forecast: SVG('<path d="M4 18l10-9"/><path d="M14 9l-1 4M14 9l-4 1"/><path d="M4 18h16" stroke-dasharray="2 2"/><circle cx="18" cy="6" r="2.5"/>'),
  barpattern: SVG('<path d="M5 4v16M10 7v10M15 5v14M20 9v8"/><rect x="3.5" y="8" width="3" height="7"/><rect x="13.5" y="8" width="3" height="6"/>'),
  ghost: SVG('<path d="M4 17v-4M8 14V9M12 12V6M16 10V5M20 8V3" stroke-dasharray="2 1.5"/><path d="M3 20l5-6 4 2 8-11"/>'),
  sector: SVG('<path d="M5 19V6"/><path d="M5 19h13"/><path d="M5 6a13 13 0 0 1 13 13"/>'),
  avwap: SVG('<path d="M4 20V8M9 18V6M14 16V9M19 14V5" opacity=".55"/><path d="M3 15c4-1 7-6 18-7"/><circle cx="3.5" cy="15" r="1.5"/>'),
  fixedvp: SVG('<path d="M4 3v18M20 3v18"/><path d="M4 7h7M4 10h11M4 13h14M4 16h8M4 19h5"/>'),
  anchoredvp: SVG('<path d="M4 3v18"/><circle cx="4" cy="12" r="2"/><path d="M7 7h6M7 10h10M7 13h13M7 16h7"/>'),
  pricerange: SVG('<path d="M5 4h14M5 20h14M12 6v12M9 9l3-3 3 3M9 15l3 3 3-3"/>'),
  daterange: SVG('<path d="M4 5v14M20 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3"/>'),
  datepricerange: SVG('<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 7v10M7 12h10"/>'),
  brush: SVG('<path d="M18 4l2 2-9 9-3-1-1-3z"/><path d="M7 15c-2 0-3 1.5-3 3.5V20h1.5C7.5 20 9 19 9 17"/>'),
  highlighter: SVG('<path d="M14 4l6 6-8 8H8v-4z"/><path d="M4 21h8" stroke-width="3" opacity=".6"/>'),
  arrowmarker: SVG('<path d="M4 20l9-9"/><path d="M10 8h7v7z" fill="currentColor"/>'),
  arrow: SVG('<path d="M4 20L19 5"/><path d="M12 5h7v7"/>'),
  arrowup: SVG('<path d="M12 4l7 8h-4v8H9v-8H5z"/>'),
  arrowdown: SVG('<path d="M12 20l7-8h-4V4H9v8H5z"/>'),
  rotrect: SVG('<path d="M4 14l8-10 8 6-8 10z"/>'),
  path: SVG('<path d="M3 17l5-7 5 4 7-9"/><path d="M15 5h5v5"/>'),
  circle: SVG('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1"/>'),
  ellipse: SVG('<ellipse cx="12" cy="12" rx="9" ry="6"/>'),
  polyline: SVG('<path d="M4 8l6-4 9 5-3 10-11-2z"/><circle cx="4" cy="8" r="1.4"/><circle cx="10" cy="4" r="1.4"/><circle cx="19" cy="9" r="1.4"/><circle cx="16" cy="19" r="1.4"/><circle cx="5" cy="17" r="1.4"/>'),
  triangle: SVG('<path d="M5 19L12 5l7 14z"/>'),
  arc: SVG('<path d="M4 18c2-9 14-9 16 0z"/>'),
  curve: SVG('<path d="M4 19C6 6 18 6 20 19"/><circle cx="4" cy="19" r="1.4"/><circle cx="20" cy="19" r="1.4"/>'),
  dcurve: SVG('<path d="M3 18c4-14 8 0 9-6s5 8 9-6"/>'),
};
const TOOL_GROUPS = [
  { id: 'cursor', tools: ['cursor'] },
  { id: 'lineas', name: 'Líneas', tools: ['trend', 'ray', 'hray', 'hline', 'vline'] },
  { id: 'fib', name: 'Fibonacci', tools: ['fib', 'fibext'] },
  { id: 'prevision', name: 'Previsión', tools: ['long', 'short', 'forecast', 'barpattern', 'ghost', 'sector'] },
  { id: 'volumen', name: 'En función del volumen', tools: ['avwap', 'fixedvp', 'anchoredvp'] },
  { id: 'medidores', name: 'Medidores', tools: ['pricerange', 'daterange', 'datepricerange'] },
  { id: 'pinceles', name: 'Pinceles', tools: ['brush', 'highlighter'] },
  { id: 'flechas', name: 'Flechas', tools: ['arrowmarker', 'arrow', 'arrowup', 'arrowdown'] },
  { id: 'figuras', name: 'Figuras', tools: ['rect', 'rotrect', 'path', 'circle', 'ellipse', 'polyline', 'triangle', 'arc', 'curve', 'dcurve'] },
  { id: 'texto', tools: ['text'] },
  { id: 'regla', tools: ['measure'] },
];
const TOOL_LABEL = Object.assign({}, window.GPDibujos.TOOL_NAMES, { cursor: 'Cursor', measure: 'Medir (regla)', fibext: 'Extensión de Fibonacci en función de las tendencias' });
state.toolPick = state.toolPick || {};
function groupOf(tool){ return TOOL_GROUPS.find(g => g.tools.includes(tool)); }
function renderToolGroups(){
  $('#gpToolGroups').innerHTML = TOOL_GROUPS.map(g => {
    const cur = g.tools.includes(state.toolPick[g.id]) ? state.toolPick[g.id] : g.tools[0];
    if(g.tools.length === 1) return '<button data-tool="' + cur + '" title="' + TOOL_LABEL[cur] + '">' + TOOL_ICON[cur] + '</button>';
    return '<button class="gp-tg" data-group="' + g.id + '" data-cur="' + cur + '" title="' + g.name + ': ' + TOOL_LABEL[cur] + '">' + TOOL_ICON[cur] + '<i class="gp-tg-more"></i></button>';
  }).join('');
}
renderToolGroups();
const toolMenu = $('#gpToolMenu');
function openToolMenu(btn){
  const g = TOOL_GROUPS.find(x => x.id === btn.dataset.group);
  if(!toolMenu.hidden && toolMenu.dataset.group === g.id){ closeToolMenu(); return; }
  const active = window.gpDraw ? window.gpDraw.getTool() : '';
  toolMenu.dataset.group = g.id;
  toolMenu.innerHTML = '<div class="gp-tm-title">' + g.name + '</div>' + g.tools.map(t =>
    '<button data-pick="' + t + '"' + (t === active ? ' class="is-on"' : '') + '>' + TOOL_ICON[t] + '<span>' + TOOL_LABEL[t] + '</span></button>').join('');
  toolMenu.hidden = false;
  const r = btn.getBoundingClientRect();
  if(innerWidth <= 720){
    toolMenu.style.left = '8px'; toolMenu.style.right = '8px'; toolMenu.style.top = 'auto';
    toolMenu.style.bottom = (innerHeight - $('#gpTools').getBoundingClientRect().top + 6) + 'px';
  } else {
    toolMenu.style.right = 'auto'; toolMenu.style.bottom = 'auto';
    toolMenu.style.left = (r.right + 6) + 'px';
    toolMenu.style.top = Math.max(8, Math.min(r.top, innerHeight - toolMenu.offsetHeight - 8)) + 'px';
  }
}
function closeToolMenu(){ toolMenu.hidden = true; toolMenu.dataset.group = ''; }
toolMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if(!b || !window.gpDraw) return;
  const t = b.dataset.pick, g = groupOf(t);
  state.toolPick[g.id] = t; saveState(); renderToolGroups();
  window.gpDraw.setTool(t); toast(HINTS[t] || '');
  closeToolMenu(); updateToolbar();
});
document.addEventListener('pointerdown', e => { if(!toolMenu.hidden && !e.target.closest('#gpToolMenu') && !e.target.closest('[data-group]')) closeToolMenu(); }, true);
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeToolMenu(); });
$('#gpDrawDone').addEventListener('click', () => { window.gpDraw && window.gpDraw.finish(); });

function updateToolbar(){
  if(!window.gpDraw) return;
  const t = window.gpDraw.getTool();
  toolbar.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('is-on', b.dataset.tool === t));
  toolbar.querySelectorAll('[data-group]').forEach(b => { const g = TOOL_GROUPS.find(x => x.id === b.dataset.group); b.classList.toggle('is-on', g.tools.includes(t)); });
  $('#gpDelSel').disabled = !window.gpDraw.hasSelection();
}
toolbar.addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b || !window.gpDraw) return;
  if(b.dataset.group){ openToolMenu(b); return; }
  if(b.dataset.tool){
    const cur = window.gpDraw.getTool();
    window.gpDraw.setTool(cur === b.dataset.tool ? 'cursor' : b.dataset.tool);
    const hint = b.dataset.tool === 'cursor' || cur === b.dataset.tool ? '' : HINTS[b.dataset.tool];
    toast(hint);
  } else if(b.id === 'gpDelSel') window.gpDraw.deleteSelected();
  else if(b.id === 'gpDelAll'){
    if(window.gpDraw.count() && confirm('¿Borrar todos los dibujos de ' + shortLabel(state.symbol) + '?')) window.gpDraw.clear();
  }
  updateToolbar();
});
const HINTS = {
  trend: 'Toca el punto de inicio y luego el final (o arrastra).',
  ray: 'Toca el inicio y otro punto: la línea sigue hacia la derecha.',
  hline: 'Toca el precio donde quieres la línea.',
  rect: 'Toca una esquina y luego la opuesta.',
  fib: 'Toca el inicio del movimiento y luego el final.',
  fibext: 'Tres toques: inicio del impulso, final del impulso y final del retroceso. Los niveles salen desde el tercer punto.',
  regression: 'Toca la vela de inicio y la de final: se dibuja la regresión del precio con su canal.',
  long: 'Toca tu entrada y luego tu objetivo. El stop queda a la mitad: arrástralo para ajustarlo.',
  short: 'Toca tu entrada y luego tu objetivo. El stop queda a la mitad: arrástralo para ajustarlo.',
  text: 'Toca donde quieres el texto.',
  measure: 'Toca dos puntos para medir cuánto se movió el precio.',
  hray: 'Toca el punto: la línea sigue hacia la derecha.',
  vline: 'Toca la vela donde quieres la línea vertical.',
  forecast: 'Toca el punto de partida y luego el precio objetivo. Te dice si se cumplió a tiempo.',
  barpattern: 'Toca la primera y la última vela del patrón: se copia a la derecha para que lo arrastres.',
  ghost: 'Toca varios puntos para dibujar velas proyectadas. Termina con doble toque o “✓ Terminar”.',
  sector: 'Tres toques: centro, inicio del arco y final del arco.',
  avwap: 'Toca la vela desde donde quieres el VWAP.',
  fixedvp: 'Toca la vela de inicio y la de final del rango.',
  anchoredvp: 'Toca la vela desde donde quieres medir el volumen.',
  pricerange: 'Toca dos precios.', daterange: 'Toca dos velas.', datepricerange: 'Toca dos puntos.',
  brush: 'Arrastra para dibujar a mano alzada.', highlighter: 'Arrastra para resaltar.',
  arrowmarker: 'Toca el inicio y la punta de la flecha.', arrow: 'Toca el inicio y la punta de la flecha.',
  arrowup: 'Toca donde va la flecha.', arrowdown: 'Toca donde va la flecha.',
  rotrect: 'Tres toques: dos esquinas de un lado y luego el ancho.',
  path: 'Toca varios puntos. Termina con doble toque o “✓ Terminar”.',
  circle: 'Toca el centro y luego el borde.', ellipse: 'Toca una esquina y luego la opuesta.',
  polyline: 'Toca varios puntos; para cerrar la figura toca el primero (o “✓ Terminar”).',
  triangle: 'Toca las tres esquinas.', arc: 'Toca el inicio, el final y la altura del arco.',
  curve: 'Toca el inicio, el final y por dónde pasa la curva.', dcurve: 'Toca el inicio, el final y la forma de la curva.',
};
let toastTimer = null;
function toast(msg){
  const el = $('#gpToast');
  clearTimeout(toastTimer);
  if(!msg){ el.hidden = true; return; }
  el.textContent = msg; el.hidden = false;
  toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
}

/* ------------------------------ barra superior ------------------------------ */
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function updateHeader(){
  const p = parseSymbolId(state.symbol);
  const base = symInfo && symInfo.meta ? symInfo.meta.base : '';
  $('#gpSymBtn').innerHTML = '<b>' + escapeHtml(shortLabel(state.symbol)) + '</b><span>' + EX_LABEL[p.ex] + (NOMBRES[base] ? ' · ' + NOMBRES[base] : '') + '</span>';
  renderTfBar();
  document.querySelectorAll('#gpTypeMenu [data-type]').forEach(b => b.classList.toggle('is-on', b.dataset.type === state.type));
  $('#gpTypeBtn').innerHTML = TYPE_ICON[state.type] || TYPE_ICON.candles;
  document.querySelectorAll('[data-scale]').forEach(b => b.classList.toggle('is-on', b.dataset.scale === state.scale));
}
const TYPE_ICON = {
  candles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3v4M7 17v4M17 3v6M17 17v4"/><rect x="4.5" y="7" width="5" height="10" rx="1" fill="currentColor"/><rect x="14.5" y="9" width="5" height="8" rx="1"/></svg>',
  hollow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3v4M7 17v4M17 3v6M17 17v4"/><rect x="4.5" y="7" width="5" height="10" rx="1"/><rect x="14.5" y="9" width="5" height="8" rx="1"/></svg>',
  bars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 4v16M5 8h3M8 15h3M16 6v14M13 10h3M16 17h3"/></svg>',
  line: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-6 4 4 9-10"/></svg>',
  area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-6 4 4 9-10v16H3z" fill="currentColor" fill-opacity=".25"/></svg>',
  ha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 4v16M12 6v12M18 3v14"/><rect x="3.5" y="9" width="5" height="7" rx="1" fill="currentColor"/><rect x="9.5" y="8" width="5" height="6" rx="1" fill="currentColor"/><rect x="15.5" y="5" width="5" height="7" rx="1" fill="currentColor"/></svg>',
};
function renderTfBar(){
  const favs = state.favTfs.slice();
  if(!favs.includes(state.tf)) favs.push(state.tf);
  $('#gpTfs').innerHTML = favs.map(t => '<button data-tf="' + t + '" class="' + (t === state.tf ? 'is-on' : '') + '">' + tfLabel(t) + '</button>').join('');
  $('#gpTfMenuList').innerHTML = NATIVE_TFS.map(t => '<button data-tf="' + t + '" class="' + (t === state.tf ? 'is-on' : '') + '">' + tfLabel(t) +
    '<span class="gp-star' + (state.favTfs.includes(t) ? ' is-on' : '') + '" data-fav="' + t + '" title="Fijar en la barra">★</span></button>').join('');
}
function setTf(tf){
  if(!parseTf(tf)) return;
  state.tf = tf; closeMenus(); loadSymbol();
}
$('#gpTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(b) setTf(b.dataset.tf); });
['#gpTfs', '#gpTfMenuList'].forEach(sel => ['pointerover', 'pointerdown'].forEach(ev => $(sel).addEventListener(ev, e => {
  const b = e.target.closest('[data-tf]'); if(b && b.dataset.tf !== state.tf) prefetchBars(state.symbol, b.dataset.tf); })));
['pointerover', 'pointerdown'].forEach(ev => $('#gpWatchList').addEventListener(ev, e => {
  const r = e.target.closest('.gp-w-row[data-id]'); if(r && r.dataset.id !== state.symbol) prefetchBars(r.dataset.id, state.tf); }));
$('#gpTfMenuList').addEventListener('click', e => {
  const star = e.target.closest('[data-fav]');
  if(star){
    e.stopPropagation();
    const t = star.dataset.fav;
    state.favTfs = state.favTfs.includes(t) ? state.favTfs.filter(x => x !== t) : NATIVE_TFS.filter(x => x === t || state.favTfs.includes(x));
    saveState(); renderTfBar(); return;
  }
  const b = e.target.closest('[data-tf]'); if(b) setTf(b.dataset.tf);
});
$('#gpTfCustom').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#gpTfCustomIn').value.trim().toLowerCase().replace(/\s+/g, '').replace(/s$/, 'w');
  const info = parseTf(v);
  if(!info){ $('#gpTfCustomIn').classList.add('is-bad'); return; }
  $('#gpTfCustomIn').classList.remove('is-bad');
  $('#gpTfCustomIn').value = '';
  setTf(info.tf);
});

/* menus desplegables */
function closeMenus(except){
  document.querySelectorAll('.gp-menu').forEach(m => { if(m !== except) m.hidden = true; });
}
document.querySelectorAll('[data-menu]').forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  const m = document.getElementById(btn.dataset.menu);
  const open = m.hidden;
  closeMenus(m);
  m.hidden = !open;
  if(open){
    const r = btn.getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 8)) + 'px';
    m.style.top = (r.bottom + 6) + 'px';
  }
}));
document.addEventListener('click', e => { if(!e.target.closest('.gp-menu')) closeMenus(); });

$('#gpTypeMenu').addEventListener('click', e => {
  const b = e.target.closest('[data-type]'); if(!b) return;
  state.type = b.dataset.type; saveState(); closeMenus();
  if(!bars.length) return updateHeader();
  createMainSeries(); mainSeries.setData(seriesData()); updateHeader(); renderLegend();
});
document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => {
  state.scale = state.scale === b.dataset.scale ? 'normal' : b.dataset.scale;
  saveState();
  if(mainSeries) mainSeries.priceScale().applyOptions({ mode: { normal: 0, log: 1, pct: 2 }[state.scale] });
  updateHeader();
}));
$('#gpShot').addEventListener('click', () => {
  const canvas = chart.takeScreenshot(true);
  const out = document.createElement('canvas');
  out.width = canvas.width; out.height = canvas.height + 36;
  const c = out.getContext('2d');
  c.fillStyle = chartStyle().bg; c.fillRect(0, 0, out.width, out.height);
  c.drawImage(canvas, 0, 36);
  c.fillStyle = '#e6e9f2'; c.font = '600 16px "Space Grotesk", sans-serif'; c.textBaseline = 'middle';
  c.fillText(shortLabel(state.symbol) + ' · ' + tfLabel(state.tf) + ' · ' + EX_LABEL[symInfo.ex], 12, 18);
  c.fillStyle = '#5b8def'; c.textAlign = 'right'; c.fillText('juanskillcash.com', out.width - 12, 18);
  const a = document.createElement('a');
  a.download = 'grafico-' + state.symbol.replace(/[:.]/g, '-') + '.png';
  a.href = out.toDataURL('image/png');
  a.click();
});

/* ------------------------------ ventana de indicadores ------------------------------ */
const indModal = $('#gpIndModal');
function openModal(m){ m.hidden = false; document.body.classList.add('gp-modal-open'); }
function closeModal(m){ m.hidden = true; document.body.classList.remove('gp-modal-open'); }
document.querySelectorAll('.gp-modal').forEach(m => m.addEventListener('click', e => { if(e.target === m || e.target.closest('[data-close]')) closeModal(m); }));
$('#gpIndBtn').addEventListener('click', () => {
  const list = [{ type: 'vol', name: 'Volumen', pane: 'main' }].concat(Object.keys(DEFS).filter(k => !DEFS[k].hidden).map(k => ({ type: k, name: DEFS[k].name, pane: DEFS[k].pane })));
  $('#gpIndList').innerHTML = list.map(d => '<button data-add="' + d.type + '"><span>' + d.name + '</span><small>' + (d.pane === 'main' ? 'sobre el precio' : 'panel propio') + '</small></button>').join('');
  openModal(indModal);
});
$('#gpIndList').addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if(!b) return;
  const type = b.dataset.add;
  if(type === 'vol' && state.indicators.some(i => i.type === 'vol')){ closeModal(indModal); return; }
  const def = DEFS[type];
  const params = {};
  if(def) def.params.forEach(p => { params[p.key] = p.type === 'lines' ? JSON.parse(JSON.stringify(p.def)) : p.def; });
  state.indicators.push({ id: type + Date.now().toString(36), type, params });
  saveState(); rebuildIndicators(); closeModal(indModal);
  toast((def ? def.name : 'Volumen') + ' agregado. Toca el engranaje en la leyenda para ajustarlo.');
});
const setModal = $('#gpSetModal');
let editing = null; // { def, values, apply(params) }
function openIndicatorSettings(ind){
  const def = DEFS[ind.type]; if(!def) return;
  openSettings({ def, ind, values: indicatorParams(ind), reopen: () => openIndicatorSettings(ind),
    apply: (params, style, vis) => { ind.params = params; if(style) ind.style = style; else delete ind.style; if(vis) ind.vis = vis; else delete ind.vis; saveState(); rebuildIndicators(); } });
}
function openChartSettings(){
  openSettings({ def: CHART_DEF, values: chartStyle(), apply: params => { state.chartStyle = params; saveState(); applyChartStyle(); renderLegend(); }, reopen: openChartSettings });
}
function openSettings(ed){
  const def = ed.def;
  editing = ed;
  $('#gpSetTitle').textContent = def.name;
  const p = ed.values;
  const field = pp => {
    const v = p[pp.key];
    if(pp.type === 'select') return '<select name="' + pp.key + '">' + pp.options.map(o => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
    if(pp.type === 'color') return '<input type="color" name="' + pp.key + '" value="' + v + '" title="' + pp.label + '">';
    return '<input type="number" inputmode="decimal" name="' + pp.key + '" value="' + v + '" min="' + pp.min + '" max="' + pp.max + '" step="' + (pp.step || 1) + '">';
  };
  const byKey = k => def.params.find(x => x.key === k);
  const colorsOf = pp => [].concat(pp.color || []);
  const rows = list => { let html = '', group = null;
    list.forEach(pp => {
      if(pp.type === 'color' && list.some(x => colorsOf(x).includes(pp.key))) return; // va en la fila de su casilla
      if(pp.group && pp.group !== group){ group = pp.group; html += '<div class="gp-set-group">' + pp.group + '</div>'; }
      if(pp.type === 'bool') html += '<label class="gp-set-check"><span><input type="checkbox" name="' + pp.key + '"' + (p[pp.key] ? ' checked' : '') + '> ' + pp.label + '</span>' +
        (pp.color ? '<span class="gp-set-colors">' + colorsOf(pp).map(k => field(byKey(k))).join('') + '</span>' : '') + '</label>';
      else html += '<label>' + pp.label + field(pp) + '</label>';
    });
    return html; };
  const linesP = def.params.find(pp => pp.type === 'lines');
  ed.lines = linesP ? p[linesP.key].map(l => ({ ...l })) : null;
  const gen = !!ed.ind; // indicador: lleva Estilo y Visibilidad comunes (como TradingView)
  const tabs = [['in', 'Entradas'], ['style', 'Estilo'], ['vis', 'Visibilidad']].filter(([k]) => gen || def.params.some(pp => (pp.tab || 'in') === k && pp.type !== 'lines') || (k === 'in' && linesP));
  const own = k => def.params.filter(pp => (pp.tab || 'in') === k && pp.type !== 'lines');
  const paneHtml = k => (k === 'in' && linesP ? '<div class="gp-ma-list" id="gpMaList"></div>' : '') +
    (k === 'vis' ? '<p class="gp-muted gp-set-note">Mostrar el indicador en estas temporalidades:</p>' : '') +
    rows(own(k)) +
    (gen && k === 'in' && !linesP && !own('in').length ? '<p class="gp-muted gp-set-note">Este indicador no tiene entradas. Mira las pestañas Estilo y Visibilidad.</p>' : '') +
    (gen && k === 'style' ? genStyleHtml(ed.ind, def, p, own('style').length > 0) : '') +
    (gen && k === 'vis' ? genVisHtml(ed.ind) : '');
  $('#gpSetForm').innerHTML = (tabs.length > 1 || linesP ? '<div class="gp-set-tabs">' + tabs.map(([k, n], i) => '<button type="button"' + (i ? '' : ' class="is-on"') + ' data-tab="' + k + '">' + n + '</button>').join('') +
      (linesP ? '<button type="button" class="gp-ma-plus" data-ma-plus title="Agregar medias" aria-label="Agregar medias">+</button>' : '') + '</div>' : '') +
    (linesP ? '<div class="gp-ma-addmenu" id="gpMaAdd" hidden></div>' : '') +
    tabs.map(([k], i) => '<div class="gp-set-pane" data-pane="' + k + '"' + (i ? ' hidden' : '') + '>' + paneHtml(k) + '</div>').join('') +
    (def.params.length || gen ? '<div class="gp-set-foot"><button class="gp-set-reset" type="button" data-act="reset">Por defecto</button><button class="gp-primary" type="submit">Aplicar</button></div>'
      : '<p class="gp-muted">Este indicador no tiene ajustes.</p>');
  setModal.querySelector('.gp-dialog').classList.toggle('gp-dialog-ma', !!linesP);
  if(linesP) renderMaRows();
  openModal(setModal);
}
/* ---- Estilo y Visibilidad comunes a TODOS los indicadores ---- */
const optHtml = (list, v) => list.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + o[1] + '</option>').join('');
function stylePlots(def, p){
  return plotsOf(def, p).filter(pl => pl.legend !== false && pl.type !== 'baseline');
}
function plotName(def, pl){
  const sp = pl.show && def.params.find(x => x.key === pl.show);
  return (sp && sp.label) || pl.label || PLOT_NAMES[pl.key] || pl.key;
}
function genStyleHtml(ind, def, p, hasOwn){
  const list = stylePlots(def, p), has = k => def.params.some(x => x.key === k);
  let html = '';
  if(list.length){
    html += '<div class="gp-set-group">Trazados</div><div class="gp-pl-list">';
    list.forEach(pl => {
      const st = plotStyle(ind, pl.key), k = '_pl_' + pl.key, line = pl.type !== 'histogram';
      const sp = pl.show && def.params.find(x => x.key === pl.show);
      const base = valOf(pl.color, p);
      const canColor = !sp && !def.lines && typeof pl.color === 'string' && /^#[0-9a-f]{6}$/i.test(pl.color);
      html += '<div class="gp-pl-row">' +
        '<span class="gp-pl-name">' + (sp ? '' : '<input type="checkbox" name="' + k + '_on"' + (st.on ? ' checked' : '') + ' aria-label="Mostrar ' + plotName(def, pl) + '">') +
          '<i class="gp-pl-sw" style="background:' + withOp(st.color || base, st.op) + '"></i>' + plotName(def, pl) + '</span>' +
        '<span class="gp-pl-ctl">' +
          (canColor ? '<input type="color" name="' + k + '_color" value="' + (st.color || pl.color) + '" aria-label="Color">' : '') +
          (has('lineOp') ? '' : '<label class="gp-pl-op" title="Opacidad"><input type="number" inputmode="numeric" name="' + k + '_op" value="' + st.op + '" min="0" max="100" step="5" aria-label="Opacidad">%</label>') +
          (line ? '<select name="' + k + '_w" aria-label="Grosor" title="Grosor">' + optHtml([[1, '1 px'], [2, '2 px'], [3, '3 px'], [4, '4 px']], st.width || pl.width || 2) + '</select>' +
            '<select name="' + k + '_dash" aria-label="Tipo de línea" title="Tipo de línea">' + optHtml([['solid', 'Continua'], ['dashed', 'Guiones'], ['dotted', 'Puntos']], st.dash !== 'def' ? st.dash : (pl.dashed ? 'dashed' : 'solid')) + '</select>' : '') +
        '</span></div>';
    });
    html += '</div>';
    if(list.some(pl => pl.show && def.params.find(x => x.key === pl.show))) html += '<p class="gp-muted gp-set-note">Encender/apagar y el color de cada trazado están arriba, junto a su nombre.</p>';
  } else if(!hasOwn) html += '<p class="gp-muted gp-set-note">Este indicador se dibuja sobre el gráfico (zonas y niveles); su color se cambia en Entradas.</p>';
  const o = outOf(ind);
  html += '<div class="gp-set-group">Valores de salida</div>' +
    '<label>Precisión<select name="_out_prec">' + optHtml([['def', 'Por defecto']].concat([0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, String(n)])), o.prec) + '</select></label>' +
    // si el indicador ya trae estas casillas en su Estilo, no se repiten
    (has('labels') ? '<input type="hidden" name="_out_scale" value="1">' : '<label class="gp-set-check"><span><input type="checkbox" name="_out_scale"' + (o.scale ? ' checked' : '') + '> Etiquetas en la escala de precios</span></label>') +
    (has('legendVals') ? '<input type="hidden" name="_out_vals" value="1">' : '<label class="gp-set-check"><span><input type="checkbox" name="_out_vals"' + (o.vals ? ' checked' : '') + '> Valores en la línea de estado</span></label>') +
    '<div class="gp-set-group">Entradas</div>' +
    '<label class="gp-set-check"><span><input type="checkbox" name="_out_args"' + (o.args ? ' checked' : '') + '> Entradas en la línea de estado</span></label>';
  return html;
}
function genVisHtml(ind){
  const v = visOf(ind);
  return '<div class="gp-vis-list">' + VIS_CATS.map(([k, name, max]) => '<div class="gp-vis-row">' +
    '<label class="gp-vis-name"><input type="checkbox" name="_vis_' + k + '_on"' + (v[k].on ? ' checked' : '') + '> ' + name + '</label>' +
    '<input type="number" inputmode="numeric" name="_vis_' + k + '_from" value="' + v[k].from + '" min="1" max="' + max + '" aria-label="' + name + ' desde">' +
    '<span class="gp-vis-dash">—</span>' +
    '<input type="number" inputmode="numeric" name="_vis_' + k + '_to" value="' + v[k].to + '" min="1" max="' + max + '" aria-label="' + name + ' hasta">' +
    '</div>').join('') + '</div>';
}
/* lee del formulario el Estilo y la Visibilidad comunes; devuelve null si todo quedo como viene por defecto */
function readGenStyle(fd, ind, def, p){
  const plots = {};
  stylePlots(def, p).forEach(pl => {
    const k = '_pl_' + pl.key, s = {};
    const op = Math.round(parseFloat(fd.get(k + '_op')));
    if(isFinite(op) && op < 100) s.op = Math.max(0, op);
    const c = fd.get(k + '_color'); if(c && c.toLowerCase() !== String(pl.color).toLowerCase()) s.color = c;
    const w = +fd.get(k + '_w'); if(w && w !== (pl.width || 2)) s.width = w;
    const d = fd.get(k + '_dash'); if(d && d !== (pl.dashed ? 'dashed' : 'solid')) s.dash = d;
    if(fd.get(k + '_on') == null && !pl.show && fd.has(k + '_op')) s.on = false;
    if(Object.keys(s).length) plots[pl.key] = s;
  });
  const out = {};
  const prec = fd.get('_out_prec'); if(prec && prec !== 'def') out.prec = +prec;
  ['scale', 'vals', 'args'].forEach(k => { if(fd.get('_out_' + k) == null) out[k] = false; });
  const style = {};
  if(Object.keys(plots).length) style.plots = plots;
  if(Object.keys(out).length) style.out = out;
  const vis = {};
  VIS_CATS.forEach(([k, , max]) => {
    const on = fd.get('_vis_' + k + '_on') != null;
    let a = Math.round(+fd.get('_vis_' + k + '_from')), b = Math.round(+fd.get('_vis_' + k + '_to'));
    a = Math.max(1, Math.min(max, isFinite(a) && a ? a : 1)); b = Math.max(1, Math.min(max, isFinite(b) && b ? b : max));
    if(a > b) [a, b] = [b, a];
    if(!on || a !== 1 || b !== max) vis[k] = { on, from: a, to: b };
  });
  return [Object.keys(style).length ? style : null, Object.keys(vis).length ? vis : null];
}
/* ---- editor de las filas de "Medias Moviles SKILLCASH Tools" ---- */
const MA_PACKS = [
  { name: 'EMAs 9 · 21 · 50 · 200', lines: [['EMA', 9], ['EMA', 21], ['EMA', 50], ['EMA', 200]] },
  { name: 'SMAs 20 · 50 · 100 · 200', lines: [['SMA', 20], ['SMA', 50], ['SMA', 100], ['SMA', 200]] },
  { name: 'Cinta de EMAs 8 · 13 · 21 · 34 · 55', lines: [['EMA', 8], ['EMA', 13], ['EMA', 21], ['EMA', 34], ['EMA', 55]] },
  { name: 'Cruce dorado: SMA 50 + SMA 200', lines: [['SMA', 50, true], ['SMA', 200]] },
  { name: 'EMA 200 de 4H y de Diario', lines: [['EMA', 200, false, '4h'], ['EMA', 200, false, '1d']] },
];
const MA_LENS = [9, 21, 50, 100, 200, 20, 34, 55, 13, 8, 89, 144];
function maNewLine(lines, type, len, fill, tf){
  const usedC = lines.map(l => l.color);
  const color = MA_COLORS.find(c => !usedC.includes(c)) || MA_COLORS[lines.length % MA_COLORS.length];
  if(!len) len = MA_LENS.find(n => !lines.some(l => l.type === type && l.len === n)) || 20;
  return { on: true, type, len, tf: tf || 'chart', color, fill: !!fill };
}
function renderMaRows(){
  const box = $('#gpMaList'); if(!box || !editing || !editing.lines) return;
  const L = editing.lines;
  const opt = (list, v) => list.map(o => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + '</option>').join('');
  box.innerHTML = (L.length ? '<div class="gp-ma-head"><span></span><span>Tipo</span><span>Periodo</span><span>Temporalidad</span><span>Color</span><span title="Rellena el espacio hasta la siguiente media encendida">Relleno</span><span></span></div>' : '') +
    L.map((l, i) => '<div class="gp-ma-row' + (l.on ? '' : ' is-off') + '" data-ma="' + i + '">' +
      '<input type="checkbox" data-f="on"' + (l.on ? ' checked' : '') + ' title="Encender / apagar" aria-label="Media ' + (i + 1) + ' encendida">' +
      '<select data-f="type" aria-label="Tipo">' + opt(MA_TYPES, l.type) + '</select>' +
      '<input type="number" inputmode="numeric" data-f="len" value="' + l.len + '" min="1" max="1000" aria-label="Periodo">' +
      '<select data-f="tf" aria-label="Temporalidad" title="Temporalidad de la media (Gráfico = la misma que estás viendo)">' + opt(MA_TFS, l.tf) + '</select>' +
      '<input type="color" data-f="color" value="' + l.color + '" aria-label="Color">' +
      '<label class="gp-ma-fill" title="Relleno hasta la siguiente media encendida"><input type="checkbox" data-f="fill"' + (l.fill ? ' checked' : '') + '><span>Relleno</span></label>' +
      '<button type="button" class="gp-ma-del" data-ma-del title="Quitar esta media" aria-label="Quitar">' + ICON.x + '</button></div>').join('') +
    (L.length ? '' : '<p class="gp-muted">No hay medias. Toca el <b>+</b> de arriba para agregar.</p>') +
    '<button type="button" class="gp-ma-addrow" data-ma-plus>+ Agregar media</button>' +
    '<p class="gp-muted gp-set-note">Hasta ' + MA_MAX + ' medias. "Relleno" pinta el espacio entre esa media y la siguiente encendida.</p>';
}
function renderMaAddMenu(){
  const m = $('#gpMaAdd'); if(!m) return;
  m.innerHTML = '<div class="gp-tm-title">Agregar una media</div><div class="gp-ma-types">' + MA_TYPES.map(o => '<button type="button" data-ma-add="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>' +
    '<div class="gp-tm-title">Paquetes</div>' + MA_PACKS.map((pk, i) => '<button type="button" class="gp-ma-pack" data-ma-pack="' + i + '">' + pk.name + '</button>').join('');
}
function maAdd(newLines){
  const L = editing.lines;
  const room = MA_MAX - L.length;
  if(room <= 0){ toast('Máximo ' + MA_MAX + ' medias. Quita alguna para agregar otra.'); return; }
  newLines.slice(0, room).forEach(fn => L.push(fn(L)));
  if(newLines.length > room) toast('Solo cabían ' + room + ' (máximo ' + MA_MAX + ' medias).');
  // volver a "Entradas" para que se vea lo agregado
  const form = $('#gpSetForm');
  form.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('is-on', b.dataset.tab === 'in'));
  form.querySelectorAll('[data-pane]').forEach(pn => { pn.hidden = pn.dataset.pane !== 'in'; });
  renderMaRows();
  const box = $('#gpMaList'); const last = box && box.querySelector('.gp-ma-row:last-of-type');
  if(last) last.scrollIntoView({ block: 'nearest' });
}
function onMaField(e){
  const row = e.target.closest('[data-ma]'); const f = e.target.dataset.f;
  if(!row || !f || !editing || !editing.lines) return;
  const l = editing.lines[+row.dataset.ma]; if(!l) return;
  if(f === 'on' || f === 'fill') l[f] = e.target.checked;
  else if(f === 'len'){ const v = Math.round(parseFloat(e.target.value)); if(isFinite(v)) l.len = Math.max(1, Math.min(1000, v)); }
  else l[f] = e.target.value;
  if(f === 'on') row.classList.toggle('is-off', !l.on);
}
$('#gpSetForm').addEventListener('input', onMaField);
$('#gpSetForm').addEventListener('change', onMaField);
$('#gpSetForm').addEventListener('click', e => {
  const menu = $('#gpMaAdd');
  if(e.target.closest('[data-ma-plus]')){ if(menu){ if(menu.hidden) renderMaAddMenu(); menu.hidden = !menu.hidden; } return; }
  const add = e.target.closest('[data-ma-add]'), pack = e.target.closest('[data-ma-pack]');
  if(add || pack){
    if(menu) menu.hidden = true;
    if(add) maAdd([L => maNewLine(L, add.dataset.maAdd)]);
    else maAdd(MA_PACKS[+pack.dataset.maPack].lines.map(([type, len, fill, tf]) => L => maNewLine(L, type, len, fill, tf)));
    return;
  }
  if(menu && !menu.hidden && !e.target.closest('#gpMaAdd')) menu.hidden = true;
  const del = e.target.closest('[data-ma-del]');
  if(del && editing && editing.lines){ editing.lines.splice(+del.closest('[data-ma]').dataset.ma, 1); renderMaRows(); return; }
  const t = e.target.closest('[data-tab]');
  if(t){
    e.currentTarget.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('is-on', b === t));
    e.currentTarget.querySelectorAll('[data-pane]').forEach(pn => { pn.hidden = pn.dataset.pane !== t.dataset.tab; });
    return;
  }
  if(e.target.closest('[data-act="reset"]') && editing){ const ed = editing; ed.apply({}); ed.reopen(); }
});
$('#gpSetForm').addEventListener('submit', e => {
  e.preventDefault();
  if(!editing) return;
  const def = editing.def;
  const fd = new FormData(e.target);
  const params = {};
  def.params.forEach(pp => {
    if(pp.type === 'lines'){ params[pp.key] = (editing.lines || []).slice(0, MA_MAX); return; }
    if(pp.type === 'bool'){ params[pp.key] = fd.get(pp.key) != null; return; }
    if(pp.type === 'select' || pp.type === 'color'){ params[pp.key] = fd.get(pp.key) || pp.def; return; }
    let v = parseFloat(fd.get(pp.key));
    if(!isFinite(v)) v = pp.def;
    params[pp.key] = Math.max(pp.min, Math.min(pp.max, v));
  });
  if(editing.ind){ const [style, vis] = readGenStyle(fd, editing.ind, def, params); editing.apply(params, style, vis); }
  else editing.apply(params);
  closeModal(setModal);
});
$('#gpChartSet').addEventListener('click', openChartSettings);
/* doble clic, como en TradingView: sobre una linea de indicador abre sus ajustes; sobre las velas,
   la configuracion del grafico; en un panel de abajo, los ajustes del indicador de ese panel */
chart.subscribeDblClick(param => {
  if(!param || !param.point) return;
  if(window.gpDraw && window.gpDraw.getTool() !== 'cursor') return;
  if(window.gpDraw && window.gpDraw.hasSelection()) return; // doble clic sobre un dibujo
  const hs = param.hoveredSeries;
  if(hs){
    const owner = indSeries.find(x => Object.values(x.plots).includes(hs));
    if(owner){ openIndicatorSettings(owner.ind); return; }
    if(hs === mainSeries){ openChartSettings(); return; }
  }
  const pane = param.paneIndex || 0;
  if(pane > 0){ const owner = indSeries.find(x => x.pane === pane); if(owner) openIndicatorSettings(owner.ind); return; }
  openChartSettings();
});

/* ------------------------------ buscador de simbolos ------------------------------ */
const symbolCache = {};
const symbolLoading = {};
function loadSymbols(ex){
  if(symbolCache[ex]) return Promise.resolve(symbolCache[ex]);
  if(!symbolLoading[ex]){
    symbolLoading[ex] = EXCHANGES[ex].getSymbols().then(list => { symbolCache[ex] = list; return list; })
      .catch(err => { delete symbolLoading[ex]; symbolCache[ex + '_err'] = err; return []; });
  }
  return symbolLoading[ex];
}
const symModal = $('#gpSymModal');
let symFilter = 'ALL';
$('#gpSymBtn').addEventListener('click', openSymbolSearch);
function openSymbolSearch(){
  openModal(symModal);
  const inp = $('#gpSymInput');
  inp.value = '';
  setTimeout(() => inp.focus(), 50);
  renderSymbolResults();
  Object.keys(EXCHANGES).forEach(ex => loadSymbols(ex).then(renderSymbolResults));
}
$('#gpSymTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-ex]'); if(!b) return;
  symFilter = b.dataset.ex;
  $('#gpSymTabs').querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b));
  renderSymbolResults();
});
$('#gpSymInput').addEventListener('input', renderSymbolResults);
$('#gpSymInput').addEventListener('keydown', e => {
  if(e.key === 'Enter'){ const first = $('#gpSymList [data-id]'); if(first) first.click(); }
});
function symbolMatches(s, q){
  if(!q) return 1;
  if(s.base === q) return 4;
  if(s.sym === q) return 4;
  if(s.base.startsWith(q)) return 3;
  const name = plain(NOMBRES[s.base]);
  if(name && name.includes(q)) return 2.5;
  if(ALIAS[s.base] && ALIAS[s.base].split(' ').some(w => w.startsWith(q))) return 2.5;
  if(s.sym.includes(q)) return 1.5;
  return 0;
}
function renderSymbolResults(){
  const q = $('#gpSymInput').value.trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\/\-\s]/g, '').replace(/\.P$/, '');
  const exs = symFilter === 'ALL' ? Object.keys(EXCHANGES) : symFilter === 'TV' ? [] : [symFilter];
  let all = [];
  exs.forEach(ex => { (symbolCache[ex] || []).forEach(s => all.push(s)); });
  // dic-2026 (pedido de Juan): Binance primero (Spot y luego Futuros); Bitunix de ultimo porque sus
  // velas pasan por el Worker de Cloudflare (limite de pedidos diarios) y las de Binance van directo
  const exOrder = { BINANCE: 0, BINANCEF: 1, BITGETS: 2, BITGET: 3, BYBITS: 4, BYBIT: 5, BITUNIX: 6 };
  const scored = all.map(s => { const m = symbolMatches(s, q); return { s, score: m ? m + (s.quote === 'USDT' ? 0.2 : 0) : 0 }; }).filter(x => x.score > 0);
  scored.sort((a, b) => b.score - a.score || exOrder[a.s.ex] - exOrder[b.s.ex] || a.s.sym.localeCompare(b.s.sym));
  const top = scored.slice(0, 80);
  const loading = exs.some(ex => !symbolCache[ex] && !symbolCache[ex + '_err']);
  const errs = exs.filter(ex => symbolCache[ex + '_err'] && !(symbolCache[ex] || []).length);
  $('#gpSymList').innerHTML = top.map(({ s }) =>
    '<button data-id="' + s.id + '"><span class="gp-sym-main"><b>' + s.base + '</b>/' + s.quote + (s.market === 'perp' ? '<em>.P</em>' : '') +
    (NOMBRES[s.base] ? '<small>' + NOMBRES[s.base] + '</small>' : '') + '</span><span class="gp-sym-ex">' + marketLabel(s.market, s) + ' · ' + EX_LABEL[s.ex].replace(/ (Spot|Futuros)$/, '') + '</span></button>').join('') +
    (loading ? '<p class="gp-muted">Cargando listas de los exchanges…</p>' : '') +
    (errs.length ? '<p class="gp-muted">No se pudo cargar la lista de ' + errs.map(e => EX_LABEL[e]).join(', ') + ' desde tu red.</p>' : '') +
    (!top.length && !loading ? '<p class="gp-muted">No está en los exchanges' + (q ? ' “' + escapeHtml($('#gpSymInput').value.trim()) + '”' : '') + '.</p>' : '') +
    (symFilter === 'ALL' || symFilter === 'TV' ? tvSectionHtml(q) : '');
}
$('#gpSymList').addEventListener('click', e => {
  const tvb = e.target.closest('[data-tv]');
  if(tvb){ closeModal(symModal); openTradingView(tvb.dataset.tv, tvb.dataset.tvname); return; }
  const b = e.target.closest('[data-id]'); if(!b) return;
  closeModal(symModal);
  state.symbol = b.dataset.id;
  loadSymbol();
});


/* ------------------------------ respaldo: grafico gratuito de TradingView ------------------------------
   Para lo que NO esta en los exchanges (acciones en general, indices, divisas, bonos). Es el widget
   gratuito "Advanced Chart" de TradingView (permitido en sitios con su marca visible, que el widget
   ya trae); tiene su propio buscador para cambiar de activo. Ahi NO aplican nuestros indicadores
   ni dibujos: es su grafico. Los datos de bolsa con licencia comercial son de pago (dic-2026). */
const TV_POPULARES = [
  { sym: 'SP:SPX', name: 'S&P 500 (índice)', k: 'SPX SP500 S&P SANDP INDICE' },
  { sym: 'NASDAQ:NDX', name: 'Nasdaq 100 (índice)', k: 'NDX NASDAQ NAS100' },
  { sym: 'DJ:DJI', name: 'Dow Jones', k: 'DJI DOW JONES DOWJONES US30' },
  { sym: 'TVC:DXY', name: 'Índice del dólar (DXY)', k: 'DXY DOLAR DOLLAR INDICE' },
  { sym: 'TVC:VIX', name: 'VIX (índice del miedo)', k: 'VIX MIEDO VOLATILIDAD' },
  { sym: 'TVC:GOLD', name: 'Oro (contado)', k: 'GOLD ORO XAUUSD' },
  { sym: 'TVC:SILVER', name: 'Plata (contado)', k: 'SILVER PLATA XAGUSD' },
  { sym: 'TVC:USOIL', name: 'Petróleo WTI', k: 'USOIL WTI PETROLEO OIL CRUDO' },
  { sym: 'TVC:US10Y', name: 'Bono EE. UU. 10 años', k: 'US10Y BONO BONOS TESORO TREASURY' },
  { sym: 'FX:EURUSD', name: 'Euro / Dólar', k: 'EURUSD EURO EUR' },
  { sym: 'FX:GBPUSD', name: 'Libra / Dólar', k: 'GBPUSD LIBRA GBP' },
  { sym: 'FX:USDJPY', name: 'Dólar / Yen', k: 'USDJPY YEN JPY' },
  { sym: 'FX_IDC:USDMXN', name: 'Dólar / Peso mexicano', k: 'USDMXN PESO MEXICANO MXN MEXICO' },
  { sym: 'FX_IDC:USDCOP', name: 'Dólar / Peso colombiano', k: 'USDCOP PESO COLOMBIANO COP COLOMBIA' },
  { sym: 'FX_IDC:USDARS', name: 'Dólar / Peso argentino', k: 'USDARS PESO ARGENTINO ARS ARGENTINA' },
  { sym: 'FX_IDC:USDCLP', name: 'Dólar / Peso chileno', k: 'USDCLP PESO CHILENO CLP CHILE' },
  { sym: 'FX_IDC:USDPEN', name: 'Dólar / Sol peruano', k: 'USDPEN SOL PERUANO PEN PERU' },
  { sym: 'FX_IDC:USDBRL', name: 'Dólar / Real brasileño', k: 'USDBRL REAL BRL BRASIL' },
  { sym: 'FX_IDC:USDVES', name: 'Dólar / Bolívar', k: 'USDVES BOLIVAR VES VENEZUELA' },
  { sym: 'XETR:DAX', name: 'DAX (Alemania)', k: 'DAX ALEMANIA GER40' },
  { sym: 'BME:IBC', name: 'IBEX 35 (España)', k: 'IBEX ESPANA IBC' },
  { sym: 'TVC:NI225', name: 'Nikkei 225 (Japón)', k: 'NIKKEI NI225 JAPON' },
  { sym: 'NASDAQ:AAPL', name: 'Apple (acción)', k: 'AAPL APPLE' },
  { sym: 'NASDAQ:TSLA', name: 'Tesla (acción)', k: 'TSLA TESLA' },
  { sym: 'NASDAQ:NVDA', name: 'Nvidia (acción)', k: 'NVDA NVIDIA' },
  { sym: 'NASDAQ:MSFT', name: 'Microsoft (acción)', k: 'MSFT MICROSOFT' },
  { sym: 'NASDAQ:AMZN', name: 'Amazon (acción)', k: 'AMZN AMAZON' },
  { sym: 'NASDAQ:GOOGL', name: 'Google / Alphabet (acción)', k: 'GOOGL GOOG GOOGLE ALPHABET' },
  { sym: 'NASDAQ:META', name: 'Meta / Facebook (acción)', k: 'META FACEBOOK' },
  { sym: 'NASDAQ:MSTR', name: 'MicroStrategy / Strategy (acción)', k: 'MSTR MICROSTRATEGY STRATEGY SAYLOR' },
  { sym: 'NASDAQ:COIN', name: 'Coinbase (acción)', k: 'COIN COINBASE' },
  { sym: 'NASDAQ:IBIT', name: 'ETF de Bitcoin de BlackRock (IBIT)', k: 'IBIT ETF BLACKROCK' },
];
let tvActive = null;
function tvMatches(q){
  if(!q) return TV_POPULARES.slice(0, 8);
  return TV_POPULARES.filter(t => t.k.split(' ').some(w => w.startsWith(q)) || (q.length >= 5 && t.k.replace(/\s/g, '').includes(q)) || t.sym.split(':')[1].startsWith(q)).slice(0, 8);
}
function tvSectionHtml(q){
  const list = tvMatches(q);
  const raw = $('#gpSymInput').value.trim();
  const generic = raw && !list.length && /^[A-Za-z0-9.:_!&-]{1,20}$/.test(raw);
  if(!list.length && !generic) return '';
  return '<div class="gp-sym-sec">Acciones, índices y divisas <span>· gráfico de TradingView</span></div>' +
    list.map(t => '<button data-tv="' + t.sym + '" data-tvname="' + escapeHtml(t.name) + '"><span class="gp-sym-main"><b>' + t.sym.split(':')[1] + '</b><small>' + t.name + '</small></span><span class="gp-sym-ex">TradingView</span></button>').join('') +
    (generic ? '<button data-tv="' + escapeHtml(raw.toUpperCase()) + '" data-tvname="' + escapeHtml(raw.toUpperCase()) + '"><span class="gp-sym-main">Buscar <b>' + escapeHtml(raw.toUpperCase()) + '</b> en TradingView<small>cualquier acción, índice o divisa</small></span><span class="gp-sym-ex">TradingView</span></button>' : '');
}
function openTradingView(sym, name){
  // se apaga nuestro grafico en vivo mientras se ve el de TradingView
  loadToken++;
  if(unsubBars){ unsubBars(); unsubBars = null; }
  clearInterval(perpTimer);
  tvActive = { sym, name: name || sym };
  document.body.classList.add('gp-tv-mode');
  showOverlay(null); toast('');
  const host = $('#gpTv');
  host.hidden = false;
  host.innerHTML = '<div class="tradingview-widget-container" style="height:100%;width:100%"><div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div></div>';
  const sc = document.createElement('script');
  sc.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
  sc.async = true;
  sc.textContent = JSON.stringify({
    autosize: true, symbol: sym, interval: '60', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Etc/UTC',
    theme: 'dark', style: '1', locale: 'es', backgroundColor: CHART_BG, gridColor: 'rgba(42,48,58,0.6)',
    allow_symbol_change: true, calendar: false, support_host: 'https://www.tradingview.com',
  });
  host.firstChild.appendChild(sc);
  $('#gpSymBtn').innerHTML = '<b>' + escapeHtml(tvActive.name) + '</b><span>Gráfico de TradingView · toca para volver a buscar</span>';
  document.title = tvActive.name + ' · Gráfico Pro – SkillCash';
  history.replaceState(null, '', location.pathname + '?tv=' + encodeURIComponent(sym));
}
function closeTradingView(){
  if(!tvActive) return;
  tvActive = null;
  document.body.classList.remove('gp-tv-mode');
  const host = $('#gpTv');
  host.innerHTML = ''; host.hidden = true;
}

/* ------------------------------ watchlist ------------------------------ */
const watchPrices = {}; // id -> {price, open}
let watchUnsubs = [];
function watchId(ex, sym){ return Object.keys(EXCHANGES).length && state.watchlist.find(id => { const p = parseSymbolId(id); return p && p.ex === ex && p.sym === sym; }); }
function updateWatchPrice(ex, sym, price){
  const id = watchId(ex, sym); if(!id) return;
  const w = watchPrices[id] || (watchPrices[id] = {});
  w.price = price;
  paintWatchRow(id);
}
function paintWatchRow(id){
  const row = document.querySelector('#gpWatchList [data-id="' + CSS.escape(id) + '"]');
  const w = watchPrices[id];
  if(!row || !w || w.price == null) return;
  const chg = w.open ? (w.price - w.open) / w.open * 100 : null;
  const pEl = row.querySelector('.gp-w-price');
  const old = parseFloat(pEl.dataset.v);
  pEl.textContent = w.price.toLocaleString('en-US', { maximumFractionDigits: precFromPrice(w.price) });
  pEl.dataset.v = w.price;
  if(isFinite(old) && old !== w.price){ pEl.classList.remove('flash-up', 'flash-dn'); void pEl.offsetWidth; pEl.classList.add(w.price > old ? 'flash-up' : 'flash-dn'); }
  const cEl = row.querySelector('.gp-w-chg');
  if(chg != null){ cEl.textContent = (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%'; cEl.className = 'gp-w-chg ' + (chg >= 0 ? 'up' : 'dn'); }
}
function renderWatchlist(){
  watchUnsubs.forEach(f => f()); watchUnsubs = [];
  $('#gpWatchName').textContent = activeList().name;
  const list = $('#gpWatchList');
  list.innerHTML = state.watchlist.map(id => {
    const p = parseSymbolId(id); if(!p) return '';
    const base = (symbolCache[p.ex] || []).find(s => s.id === id);
    const nm = (base && NOMBRES[base.base] ? NOMBRES[base.base] + ' · ' : '') + EX_LABEL[p.ex];
    return '<div class="gp-w-row' + (id === state.symbol ? ' is-on' : '') + '" data-id="' + id + '"><button class="gp-w-open"><b>' + shortLabel(id) + '</b><small>' + nm + '</small></button>' +
      '<span class="gp-w-price" data-v="">—</span><span class="gp-w-chg">—</span><button class="gp-w-del" title="Quitar de la lista">' + ICON.x + '</button></div>';
  }).join('') || '<p class="gp-muted">Tu lista está vacía. Usa “+ Agregar” para sumar el gráfico actual.</p>';
  const byEx = {};
  state.watchlist.forEach(id => { const p = parseSymbolId(id); if(p) (byEx[p.ex] = byEx[p.ex] || []).push(p.sym); });
  Object.keys(byEx).forEach(ex => {
    watchUnsubs.push(EXCHANGES[ex].subscribeTickers(byEx[ex], t => {
      const id = watchId(ex, t.sym); if(!id) return;
      watchPrices[id] = { price: t.price, open: t.open || (watchPrices[id] && watchPrices[id].open) };
      paintWatchRow(id);
    }));
  });
  state.watchlist.forEach(paintWatchRow);
}
$('#gpWatchList').addEventListener('click', e => {
  const row = e.target.closest('[data-id]'); if(!row) return;
  const id = row.dataset.id;
  if(e.target.closest('.gp-w-del')){
    const i = state.watchlist.indexOf(id); if(i >= 0) state.watchlist.splice(i, 1); saveState(); renderWatchlist(); return;
  }
  state.symbol = id; loadSymbol();
  document.querySelectorAll('#gpWatchList .gp-w-row').forEach(r => r.classList.toggle('is-on', r.dataset.id === id));
  document.body.classList.remove('gp-watch-open');
});
$('#gpWatchAdd').addEventListener('click', () => {
  if(!state.watchlist.includes(state.symbol)){ state.watchlist.push(state.symbol); saveState(); renderWatchlist(); toast(shortLabel(state.symbol) + ' agregado a tu lista.'); }
  else toast('Ya está en tu lista.');
});
/* en computador el panel se oculta (el grafico se agranda); en tablet/celular se abre encima */
const WIDE = () => innerWidth > 1100;
function setWatchHidden(h){ state.watchHidden = h; saveState(); document.body.classList.toggle('gp-watch-hidden', h); }
document.body.classList.toggle('gp-watch-hidden', !!state.watchHidden);
$('#gpWatchToggle').addEventListener('click', () => { if(WIDE()) setWatchHidden(!state.watchHidden); else document.body.classList.toggle('gp-watch-open'); });
$('#gpWatchClose').addEventListener('click', () => { if(WIDE()) setWatchHidden(true); else document.body.classList.remove('gp-watch-open'); });
/* menu de listas */
const listMenu = $('#gpListMenu');
function renderListMenu(){
  listMenu.innerHTML = state.lists.map(l => '<button data-list="' + l.id + '"' + (l.id === state.activeList ? ' class="is-on"' : '') + '><span>' + escapeHtml(l.name) + '</span><small>' + l.symbols.length + '</small></button>').join('') +
    '<div class="gp-lm-sep"></div><button data-lact="new">+ Nueva lista</button><button data-lact="rename">Renombrar esta lista</button>' +
    (state.lists.length > 1 ? '<button data-lact="del" class="gp-lm-danger">Eliminar esta lista</button>' : '');
}
function switchList(id){
  state.activeList = id; state.watchlist = activeList().symbols; saveState(); renderWatchlist();
  [...new Set(state.watchlist.map(x => (parseSymbolId(x) || {}).ex).filter(Boolean))].forEach(ex => loadSymbols(ex).then(() => renderWatchlist()).catch(() => {}));
}
$('#gpWatchName').addEventListener('click', e => { e.stopPropagation(); renderListMenu(); listMenu.hidden = !listMenu.hidden; });
document.addEventListener('click', e => { if(!listMenu.hidden && !e.target.closest('#gpListMenu')) listMenu.hidden = true; });
listMenu.addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  listMenu.hidden = true;
  if(b.dataset.list){ switchList(b.dataset.list); return; }
  const act = b.dataset.lact;
  if(act === 'new'){
    const name = (prompt('Nombre de la nueva lista:', 'Lista ' + (state.lists.length + 1)) || '').trim().slice(0, 40);
    if(!name) return;
    const l = { id: 'l' + Date.now().toString(36), name, symbols: [] };
    state.lists.push(l); switchList(l.id); toast('Lista “' + name + '” creada. Usa “+ Agregar” para sumar el gráfico actual.');
  } else if(act === 'rename'){
    const name = (prompt('Nuevo nombre:', activeList().name) || '').trim().slice(0, 40);
    if(name){ activeList().name = name; saveState(); renderWatchlist(); }
  } else if(act === 'del' && state.lists.length > 1){
    if(!confirm('¿Eliminar la lista “' + activeList().name + '”?')) return;
    state.lists = state.lists.filter(l => l.id !== state.activeList); switchList(state.lists[0].id);
  }
});

/* las leyendas de los paneles de abajo se reubican si cambia el tamano */
new ResizeObserver(() => renderLegend()).observe(container);

/* ------------------------------ arranque ------------------------------ */
applyChartStyle();
createMainSeries();
initDrawings();
updateToolbar();
updateHeader();
renderWatchlist();
// listas de simbolos: la del exchange abierto (nombre y decimales del encabezado) y las de la lista
[...new Set([(parseSymbolId(state.symbol) || {}).ex || 'BINANCE'].concat(state.watchlist.map(id => (parseSymbolId(id) || {}).ex).filter(Boolean)))].forEach(ex => {
  loadSymbols(ex).then(list => {
    if(symInfo && symInfo.ex === ex && !symInfo.meta){ symInfo.meta = list.find(s => s.id === symInfo.id) || null; updateHeader(); }
    renderWatchlist();
  });
});
const tvParam = new URLSearchParams(location.search).get('tv');
if(tvParam && /^[A-Za-z0-9.:_!&-]{1,40}$/.test(tvParam)){
  const known = TV_POPULARES.find(t => t.sym === tvParam);
  openTradingView(tvParam, known ? known.name : tvParam);
} else loadSymbol();
window.GP = { chart, get bars(){ return bars; }, state, loadSymbol }; // para depurar desde la consola

/* ------------------------------ preferencias en la cuenta (dic-2026) ------------------------------
   Con sesion iniciada en juanskillcash.com, los ajustes del grafico (indicadores con sus entradas,
   estilo y visibilidad, listas, temporalidades favoritas, tipo de vela y estilo del grafico) se
   guardan tambien en Supabase (tabla user_grafico_pro, scripts/sql/create_user_grafico_pro.sql), para
   encontrarlos igual en otro navegador o celular. Sin sesion se queda todo en el navegador, como antes.
   supabase-js solo se descarga si hay una sesion guardada (el resto de visitantes no paga nada). */
(function(){
  const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_KEY = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz';
  const SB_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2';
  let hasSession = false;
  try { hasSession = !!localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token'); } catch(e){}
  if(!hasSession) return;
  const SYNC_KEYS = ['indicators', 'lists', 'activeList', 'favTfs', 'type', 'scale', 'chartStyle'];
  const pick = s => { const o = { _t: s._t || 0 }; SYNC_KEYS.forEach(k => { if(s[k] !== undefined) o[k] = s[k]; }); return o; };
  let sb = null, uid = null, timer = null, ready = false;
  const push = () => {
    if(!sb || !uid) return;
    sb.from('user_grafico_pro').upsert({ user_id: uid, state: pick(state) }).then(r => { if(r.error) console.warn('Gráfico Pro: no se guardó en la cuenta', r.error.message); });
  };
  window.gpCloudSave = () => { if(!ready) return; clearTimeout(timer); timer = setTimeout(push, 1500); };
  window.addEventListener('pagehide', () => { if(timer){ clearTimeout(timer); push(); } });
  function applyRemote(r){
    SYNC_KEYS.forEach(k => { if(r[k] !== undefined) state[k] = r[k]; });
    state._t = r._t;
    if(!Array.isArray(state.lists) || !state.lists.length) state.lists = [{ id: 'l1', name: 'Mi lista', symbols: DEFAULT_STATE.watchlist.slice() }];
    if(!state.lists.some(l => l.id === state.activeList)) state.activeList = state.lists[0].id;
    state.watchlist = activeList().symbols;
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){}
    applyChartStyle();
    if(bars.length){ createMainSeries(); mainSeries.setData(seriesData()); }
    rebuildIndicators(); renderTfBar(); renderWatchlist(); updateHeader(); renderLegend();
  }
  const s = document.createElement('script');
  s.src = SB_LIB; s.async = true;
  s.onload = async () => {
    try {
      if(typeof supabase === 'undefined') return;
      sb = supabase.createClient(SB_URL, SB_KEY);
      const { data } = await sb.auth.getSession();
      uid = data && data.session && data.session.user && data.session.user.id;
      if(!uid) return;
      const { data: row, error } = await sb.from('user_grafico_pro').select('state').eq('user_id', uid).maybeSingle();
      if(error){ console.warn('Gráfico Pro: preferencias en la cuenta no disponibles', error.message); return; }
      ready = true;
      const remote = row && row.state;
      if(remote && (remote._t || 0) > (state._t || 0)) applyRemote(remote);
      else if(!remote || (state._t || 0) > (remote._t || 0)) push();
    } catch(e){ console.warn('Gráfico Pro: sin sincronizar con la cuenta', e); }
  };
  document.head.appendChild(s);
})();
})();
