/* Grafico Pro - la INTERFAZ (dic-2026, Fase 1). Une datos.js + indicadores.js + dibujos.js con
   TradingView Lightweight Charts 5.3 (assets/vendor/lightweight-charts-5.3.0, Apache 2.0: el logo
   de TradingView abajo a la izquierda es la atribucion que exige la licencia, NO quitarlo).
   Todo lo del usuario (simbolo, temporalidad, indicadores, watchlist, dibujos) se guarda en
   localStorage de su navegador; con sesion iniciada los ajustes van tambien a la cuenta (ver el final). */
(function(){
'use strict';
/* celular: algunos navegadores calculan mal al abrir cuanto mide la pantalla visible (100vh/100dvh cuenta lo que
   tapa la barra de abajo) y la barra de herramientas de dibujo quedaba escondida un rato. Se usa la altura REAL
   visible, medida al cargar y cada vez que cambia (girar, barra del navegador, teclado no: se ignora si se encoge
   mucho con un campo de texto activo) */
(function fitHeight(){
  const set = () => {
    const vv = window.visualViewport, h = Math.round(Math.min(innerHeight, vv ? vv.height + vv.offsetTop : innerHeight));
    const a = document.activeElement;
    if(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && h < innerHeight * 0.75) return; // teclado abierto
    if(h > 200) document.documentElement.style.setProperty('--gp-app-h', h + 'px');
  };
  set();
  addEventListener('resize', set); addEventListener('orientationchange', () => setTimeout(set, 300)); addEventListener('pageshow', set);
  if(window.visualViewport) visualViewport.addEventListener('resize', set);
  [300, 1000, 2500].forEach(ms => setTimeout(set, ms));
})();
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
/* ---------------- TEMAS (rediseno premium, dic-2026) ----------------
   azul (original, por defecto) / blanco / negro. La interfaz cambia por CSS (tokens en grafico-pro.css, <html
   data-gp-theme>); aqui va lo que pinta Lightweight Charts. chart = valores POR DEFECTO del lienzo y las velas de
   cada tema (el azul = los de Juan); si el usuario cambio un color en "Configuracion del grafico", ese color se
   conserva al cambiar de tema (solo se reemplazan los que seguian en el valor por defecto del tema anterior). */
const THEMES = {
  azul: { name: 'Azul', chart: { bg: CHART_BG, gridColor: '#1b2027', upBody: CANDLE_UP, dnBody: CANDLE_DN, upBorder: CANDLE_UP, dnBorder: CANDLE_DN, upWick: CANDLE_UP, dnWick: CANDLE_DN },
    ui: { text: '#9aa3b8', border: '#1f2850', cross: '#5b8def88', crossLbl: '#2b3a67', sep: '#1f2850', sepHover: '#5b8def55' } },
  negro: { name: 'Negro', chart: { bg: '#0b0b0d', gridColor: '#18181b', upBody: CANDLE_UP, dnBody: '#4a6a99', upBorder: CANDLE_UP, dnBorder: '#4a6a99', upWick: CANDLE_UP, dnWick: '#4a6a99' },
    ui: { text: '#8f8f99', border: '#24242a', cross: '#8ab4f877', crossLbl: '#2c313c', sep: '#24242a', sepHover: '#8ab4f855' } },
  blanco: { name: 'Blanco', chart: { bg: '#ffffff', gridColor: '#eef1f6', upBody: '#5b9bd5', dnBody: '#1f3b66', upBorder: '#5b9bd5', dnBorder: '#1f3b66', upWick: '#5b9bd5', dnWick: '#1f3b66' },
    ui: { text: '#5b6478', border: '#e2e7f0', cross: '#2f6fe477', crossLbl: '#2f6fe4', sep: '#e2e7f0', sepHover: '#2f6fe455' } },
};
const themeOf = () => THEMES[state.theme] || THEMES.azul;
function syncChartDefs(){ const c = themeOf().chart; CHART_DEF.params.forEach(pp => { if(c[pp.key] != null) pp.def = c[pp.key]; }); }
/* en el tema blanco, un color casi blanco (por defecto de algun indicador) se dibuja oscuro para que se lea; el
   color guardado NO cambia (vuelve a verse igual en los temas oscuros) */
const inkCache = {};
function themeInk(c){
  if(state.theme !== 'blanco' || !c || typeof c !== 'string') return c;
  if(inkCache[c]) return inkCache[c];
  let r, g, b, a = 1, m;
  if(c[0] === '#'){ const h = c.length === 4 ? c.slice(1).split('').map(x => x + x).join('') : c.slice(1); r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16); if(h.length >= 8) a = parseInt(h.slice(6, 8), 16) / 255; }
  else if((m = /rgba?\(([^)]+)\)/.exec(c))){ const v = m[1].split(',').map(x => parseFloat(x)); [r, g, b] = v; if(v.length > 3) a = v[3]; }
  if(![r, g, b].every(isFinite)) return (inkCache[c] = c);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if(lum < 0.78) return (inkCache[c] = c);
  const k = Math.min(0.85, (lum - 0.55) * 1.9), mix = v => Math.round(v + (30 - v) * k);
  return (inkCache[c] = 'rgba(' + mix(r) + ',' + mix(g) + ',' + mix(b) + ',' + (+a.toFixed(3)) + ')');
}
window.gpThemeInk = themeInk;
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
/* MULTIGRAFICO (dic-2026): cada panel extra es esta misma pagina dentro de un iframe (?embed=1&panel=N).
   Lo de cada grafico (PANEL_KEYS) se guarda por panel: el panel 1 en STORE (es el grafico normal de 1 panel) y los
   paneles 2-9 en STORE@pN. Listas, tema y favoritos son comunes y los administra la pagina principal. */
const QS0 = new URLSearchParams(location.search);
const EMBED = QS0.get('embed') === '1' && window.parent !== window;
const PANEL = EMBED ? Math.max(1, Math.min(9, Math.round(+QS0.get('panel') || 1))) : 0;
const PANEL_KEYS = ['symbol', 'tf', 'type', 'scale', 'indicators', 'chartStyle', 'scaleOpts', 'compare', 'shape'];
const EMBED_SHARED = ['indFavs', 'indRecent', 'toolFavs', 'favTfs', 'symFavs', 'magnet', 'keepDrawing', 'posCfg', 'tz', 'myTfs', 'indSets'];
const slotKey = n => n > 1 ? STORE + '@p' + n : STORE;
const readJSON = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch(e){ return {}; } };
const pickKeys = (o, keys) => { const r = {}; keys.forEach(k => { if(o && o[k] !== undefined) r[k] = o[k]; }); return r; };
let HOST = null; // en un panel: la pagina principal (window.parent.GPMulti)
if(EMBED){ try { HOST = window.parent.GPMulti || null; } catch(e){ HOST = null; } document.documentElement.classList.add('gp-embed'); }
let replay = null; // Bar Replay en curso: { full, k, start, playing, speed, timer, picking } (ver BAR REPLAY)
let lastUserInput = 0, lastHover = 0; // multigrafico: ultima accion del usuario en este panel
const multiOn = () => !EMBED && !!(window.GPMulti && window.GPMulti.on());
/* grafico compartido con un enlace (?g=<id> o #g=<datos>): se ve sin tocar NADA de lo propio. compartir.js trae los datos */
const VISITA = !EMBED && (/^[A-Za-z0-9]{10}$/.test(QS0.get('g') || '') || /^#g=[\w-]{20,}$/.test(location.hash)) ? { dib: {} } : null;
if(VISITA) window.GPVisita = VISITA;
const DEFAULT_STATE = {
  symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', scale: 'normal',
  indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'ma1', type: 'mas', params: {} }, { id: 'r1', type: 'rsi', params: {} }],
  // lista inicial de quien entra por primera vez: todo Binance (va directo, no gasta el Worker)
  watchlist: ['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT', 'BINANCE:SOLUSDT', 'BINANCE:XRPUSDT', 'BINANCE:DOGEUSDT', 'BINANCE:BNBUSDT',
    'BINANCE:PAXGUSDT', 'BINANCEF:BTCUSDT.P', 'BINANCEF:ETHUSDT.P'],
  favTfs: ['1m', '5m', '15m', '1h', '4h', '1d'],
};
let state;
try { window.__gpNueva = !EMBED && !VISITA && (localStorage.getItem(STORE) === null || localStorage.getItem('skc-gp-guia-espera')) && localStorage.getItem('skc-gp-guia') === null; } catch(e){} // primera visita: guia.js
try { state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){ state = { ...DEFAULT_STATE }; }
if(VISITA){ delete state.multi; state.compare = []; state.indicators = []; state.opsOn = false; }
if(PANEL > 1){ const slot = readJSON(slotKey(PANEL)); PANEL_KEYS.forEach(k => { if(slot[k] !== undefined) state[k] = slot[k]; }); }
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
/* lo que viaja a la cuenta (ver el final del archivo). state._t = hora del ultimo cambio de ESTO: cambiar de par
   o de temporalidad tambien guarda, pero no debe contar como "ajuste nuevo" (si no, el aparato que abre el grafico
   siempre parecia el mas reciente y pisaba en la cuenta los ajustes hechos en otro aparato) */
const SYNC_KEYS = ['indicators', 'lists', 'activeList', 'favTfs', 'type', 'scale', 'chartStyle', 'scaleOpts', 'toolFavs', 'theme', 'indFavs', 'symFavs', 'posCfg', 'shape', 'tz', 'myTfs', 'indSets'];
const syncSig = s => JSON.stringify(SYNC_KEYS.map(k => s[k]));
let lastSyncSig = null;
function saveState(){
  const sig = syncSig(state);
  if(lastSyncSig !== null && sig !== lastSyncSig) state._t = Date.now();
  lastSyncSig = sig;
  if(VISITA) return;
  try {
    if(EMBED){
      // un panel: lo suyo en su casilla; de lo comun solo los favoritos que se pueden cambiar desde el panel
      const cur = readJSON(STORE), mine = pickKeys(state, PANEL_KEYS);
      if(PANEL > 1){ localStorage.setItem(slotKey(PANEL), JSON.stringify(mine)); Object.assign(cur, pickKeys(state, EMBED_SHARED)); }
      else Object.assign(cur, mine, pickKeys(state, EMBED_SHARED));
      localStorage.setItem(STORE, JSON.stringify(cur));
      return;
    }
    if(multiOn()){
      // pagina principal con varios paneles: lo del grafico 1 lo guarda su panel; aqui solo lo comun
      const cur = readJSON(STORE), out = Object.assign({}, state, pickKeys(cur, PANEL_KEYS));
      localStorage.setItem(STORE, JSON.stringify(out));
    } else localStorage.setItem(STORE, JSON.stringify(state));
  } catch(e){}
  if(window.gpCloudSave) window.gpCloudSave();
}
/* tema (azul por defecto) y favoritos de la biblioteca de indicadores */
if(!THEMES[state.theme]) state.theme = 'azul';
if(!Array.isArray(state.indFavs)) state.indFavs = [];
/* dic-2026: tipos de grafico (tipos.js), zona horaria (zona.js), tiempos a la medida y grupos de indicadores */
const TIPOS = window.GPTipos, ZONA = window.GPZona;
function saneaNuevo(){
  if(!TIPOS.valido(state.type)) state.type = 'candles';
  if(!state.shape || typeof state.shape !== 'object') state.shape = {};
  if(!Array.isArray(state.myTfs)) state.myTfs = [];
  if(!Array.isArray(state.indSets)) state.indSets = [];
  if(!ZONA.valida(state.tz)) state.tz = 'local';
}
saneaNuevo(); ZONA.pon(state.tz);
syncChartDefs();
/* opciones de la escala de precio (menu de clic derecho sobre los precios, como TradingView) */
state.scaleOpts = Object.assign({ invert: false, onlyMain: false, left: false, lastLabel: true, lastLine: true, indLabels: true }, state.scaleOpts || {});
const SCALE_MODE = { normal: 0, log: 1, pct: 2, idx: 3 };
const scaleSide = () => state.scaleOpts.left ? 'left' : 'right';
// ?s=BINANCE:ETHUSDT&tf=4h en la direccion abre ese simbolo (para compartir un enlace)
(function(){
  const q = new URLSearchParams(location.search);
  if(parseSymbolId(q.get('s'))) state.symbol = q.get('s');
  { const t = q.get('tf'); if(t && (parseTf(t) || /^[1-9]\d?s$/.test(t))) state.tf = t; } // los segundos dependen del exchange: loadSymbol lo comprueba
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
const EX_LABEL = {};
Object.keys(EXCHANGES).forEach(k => { EX_LABEL[k] = EXCHANGES[k].name; });
/* marca del exchange (sin "Spot"/"Futuros") y su logo guardado en assets/img/exchanges/ */
const EX_BRAND = k => (EXCHANGES[k] && EXCHANGES[k].brand) || EX_LABEL[k] || k;
const EX_LOGO = k => { if(EXCHANGES[k] && EXCHANGES[k].logo) return EXCHANGES[k].logo; const b = String(EX_BRAND(k)).toLowerCase().replace(/[^a-z]/g, ''); return '/assets/img/exchanges/' + b + (b === 'hyperliquid' ? '.svg' : '.png'); }; // Hyperliquid: insignia neutra con sus iniciales (no su logo)
const EX_ORDER = {};
(window.GPDatos.EX_ORDER || Object.keys(EXCHANGES)).forEach((k, i) => { EX_ORDER[k] = i; });
function marketLabel(m, s){ return m === 'perp' ? 'Perpetuo' : s && s.stock ? 'Acción tokenizada' : 'Spot'; }
function shortLabel(id){
  const p = parseSymbolId(id); if(!p) return id;
  if(p.adapter.metaOf){ const m = p.adapter.metaOf(p.sym); if(m && m.label) return m.label; } // TOTAL3, BTC.D, CPI %, formulas...
  return p.sym + (id.endsWith('.P') ? '.P' : '');
}

/* ------------------------------ temporalidades ------------------------------ */
const TF_LABEL = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '6h': '6H',
  '8h': '8H', '12h': '12H', '1d': '1D', '3d': '3D', '1w': '1Sem', '1M': '1M' };
/* temporalidad personalizada (ej. 7m, 10h, 2d): se arma juntando velas de la nativa mas grande que
   la divida exacto. Devuelve {tf, ms, base, factor} o null */
/* D5: exchanges cuya vela semanal NATIVA no empieza el lunes (se detecta al cargarla): ahi la semana se
   arma juntando velas diarias desde el lunes 00:00 UTC */
const NON_MONDAY = new Set((() => { try { return JSON.parse(localStorage.getItem('skc-gp-semana') || '[]'); } catch(e){ return []; } })());
function parseTf(tf, adapter, sym){
  // graficos combinados: las temporalidades dependen de la formula (datos diarios -> solo 1D, 1S, 1M)
  let tfs = adapter && adapter.tfsFor && sym ? adapter.tfsFor(sym) : adapter && adapter.tfs ? adapter.tfs : NATIVE_TFS;
  if(adapter && NON_MONDAY.has(adapter.id)) tfs = tfs.filter(t => t !== '1w');
  if(tfs.includes(tf)) return { tf, ms: TF_MS[tf], base: tf, factor: 1 };
  let ms;
  if(TF_MS[tf]) ms = TF_MS[tf]; // nativa en otros exchanges pero no en este (ej. 8H en Bybit): se arma juntando velas
  else {
    const m = /^(\d{1,3})([smhdw])$/.exec(tf || '');
    if(!m) return null;
    ms = +m[1] * { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }[m[2]];
  }
  if(tf === '1M') return tfs.includes('1d') ? { tf, ms: TF_MS['1M'], base: '1d', factor: 31, monthly: true } : null;
  if(ms < 1e3 || ms > 6048e5 * 8) return null;
  const base = tfs.filter(t => t !== '1M' && t !== '1w' && t !== '3d' && ms % TF_MS[t] === 0).sort((a, b) => TF_MS[b] - TF_MS[a])[0];
  if(!base) return null;
  return { tf, ms, base, factor: ms / TF_MS[base] };
}
function tfLabel(tf){ return TF_LABEL[tf] || tf.replace(/h$/, 'H').replace(/d$/, 'D').replace(/w$/, 'Sem'); }
/* dic-2026: velas de segundos. Solo donde el exchange las da de verdad (Binance Spot y OKX desde 1 s; Gate, 10 y 30 s) */
const SEG_TFS = ['1s', '5s', '10s', '15s', '30s', '45s'];
const tfMsOf = t => TF_MS[t] || (m => m ? +m[1] * { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }[m[2]] : 0)(/^(\d{1,3})([smhdw])$/.exec(t || ''));
const byMs = (a, b) => tfMsOf(a) - tfMsOf(b);
const TF_U = { s: ['segundo', 'segundos'], m: ['minuto', 'minutos'], h: ['hora', 'horas'], d: ['día', 'días'], w: ['semana', 'semanas'], M: ['mes', 'meses'] };
function tfNombre(t){ const m = /^(\d+)([smhdwM])$/.exec(t || ''); return m ? m[1] + ' ' + TF_U[m[2]][+m[1] === 1 ? 0 : 1] : t; }
/* lo que escribe la persona ("7", "45 min", "2h", "30s", "3 dias", "2 sem") -> '7m', '45m', '2h'... o null */
function leeTf(x, unidad){
  x = String(x || '').trim(); if(/^1\s*(M|mes)$/.test(x)) return '1M';
  const m = /^(\d{1,4})\s*([a-zñáéíóú]*)\.?$/i.exec(x); if(!m) return null;
  const u = m[2].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), n = +m[1]; if(!n) return null;
  const k = !u ? unidad || 'm' : /^(s|se|seg|segs|segundos?)$/.test(u) ? 's' : /^(m|mi|min|mins|minutos?)$/.test(u) ? 'm' : /^(h|ho|hr|hrs|horas?)$/.test(u) ? 'h' : /^(d|di|dias?)$/.test(u) ? 'd' : /^(w|sem|sems|semanas?)$/.test(u) ? 'w' : null;
  if(!k) return null;
  const ms = n * { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }[k]; if(ms > 6048e5 * 8) return null;
  for(const [q, d] of [['w', 6048e5], ['d', 864e5], ['h', 36e5], ['m', 6e4], ['s', 1e3]]) if(ms % d === 0 && ms / d < 1000) return ms / d + q;
  return null;
}
/* inicio del grupo (seg) de una vela: meses de calendario UTC para 1M, si no tramos fijos.
   D5 (dic-2026): las semanas (1S, 2S...) empiezan el LUNES 00:00 UTC, como TradingView en cripto. Sin
   esto quedaban alineadas al 1-ene-1970, que fue jueves. */
const WEEK_MS = 6048e5, MONDAY_MS = 4 * 864e5; // 5-ene-1970 = primer lunes
function bucketOf(tSec, ms){
  if(ms === TF_MS['1M']){ const d = new Date(tSec * 1000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) / 1000; }
  if(ms % WEEK_MS === 0) return (Math.floor((tSec * 1000 - MONDAY_MS) / ms) * ms + MONDAY_MS) / 1000;
  return Math.floor(tSec * 1000 / ms) * ms / 1000;
}
/* D4 (dic-2026): velas de la temporalidad del grafico a partir de las nativas. Si la PRIMERA vela nativa
   cargada no es el inicio de su grupo (ej. 2D que empieza a mitad), ese primer grupo esta incompleto
   (apertura y volumen falsos) y se descarta; salvo que sea el inicio real del par (historial completo). */
function aggComplete(list, ms, keepFirst){
  const out = aggregate(list, ms);
  if(!keepFirst && out.length > 1 && list.length && out[0].time < list[0].time) out.shift();
  return out;
}
function buildBars(){ srcBars = tfInfo.factor > 1 ? aggComplete(baseBars, tfInfo.ms, historyEnd === 'market') : baseBars.slice(); return esForma() ? arma() : srcBars; }
/* Renko, barras de rango, ruptura de linea, Kagi y punto y figura (tipos.js). El tamano automatico se calcula una vez por carga, para que
   los bloques no cambien de alto mientras uno mira */
const esForma = () => TIPOS.esForma(state.type);
let caja = null; // { k, v: tamano, subio }
function formaCfg(tipo){
  const d = TIPOS.DEFS[tipo], g = (state.shape || {})[tipo] || {}, o = {}; d.params.forEach(pp => { o[pp.key] = g[pp.key] != null && pp.key !== 'fix' ? g[pp.key] : pp.def; });
  const f = g.fix && typeof g.fix === 'object' ? +g.fix[state.symbol] : 0; o.fix = f > 0 ? f : 0; if(o.m === 'fix' && !o.fix) o.m = 'atr'; // el precio fijo es de cada activo
  return o;
}
function arma(){
  if(!srcBars.length) return [];
  const o = formaCfg(state.type), k = [state.symbol, tfInfo.tf, state.type, JSON.stringify(o)].join('|');
  if(!caja || caja.k !== k) caja = Object.assign({ k }, state.type === 'lb' ? { v: 0 } : TIPOS.tamano(state.type, srcBars, o, priceFormat().minMove));
  let out = TIPOS.arma(state.type, srcBars, caja.v, o);
  if(out.length > 24000){ caja = Object.assign({ k }, TIPOS.tamano(state.type, srcBars, o, priceFormat().minMove)); out = TIPOS.arma(state.type, srcBars, caja.v, o); } // con mucho historial cargado el tamano se quedo corto
  return out;
}
const formaTxt = () => state.type === 'lb' ? 'Ruptura de ' + formaCfg('lb').n + ' líneas' : TIPOS.nombre(state.type) + (caja && caja.v ? ' ' + fmt(caja.v) : '');
/* las VELAS de verdad y los indicadores calculados con ellas, aunque en pantalla haya bloques: las alertas y las medidas usan esto */
let realMemo = {};
function realOut(id){
  if(!esForma()) return lastIndValues[id] || null;
  const ind = state.indicators.find(i => i.id === id), def = ind && DEFS[ind.type]; if(!def || !def.calc || !srcBars.length) return null;
  const p = indicatorParams(ind), u = srcBars[srcBars.length - 1], k = [state.symbol, state.tf, srcBars.length, u.time, JSON.stringify(p)].join('|');
  if(!realMemo[id] || realMemo[id].k !== k) realMemo[id] = { k, out: hideUnstable(def, p, def.calc(srcBars, p, indCtx), srcBars) };
  return realMemo[id].out;
}
function aggregate(baseBars, ms){
  const out = [];
  for(const b of baseBars){
    const t = bucketOf(b.time, ms);
    const last = out[out.length - 1];
    if(last && last.time === t){
      last.high = Math.max(last.high, b.high); last.low = Math.min(last.low, b.low); last.close = b.close; last.volume += b.volume;
    } else out.push({ time: t, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume });
  }
  return out;
}

/* ------------------------------ formato de numeros ------------------------------ */
let prec = 2, precExact = false; // precExact: decimales reales del par (tick), no adivinados por el precio
/* auditoria fase 3 (P3): antes todo se cortaba en 8 decimales, y en monedas de precio muy chico (0,00000912...) el
   paso de la escala y el redondeo de los dibujos quedaban en 1e-8 aunque el par tenga mas decimales. Tope: 12.
   Para precios >= 0,0001 el resultado es el mismo de antes (precFromPrice). */
const PREC_MAX = 12;
const precGuess = p => !(p > 0) || !isFinite(p) ? 2 : Math.max(2, Math.min(PREC_MAX, Math.ceil(-Math.log10(p)) + 4));
/* capitalizaciones, M2, balance de la Fed...: 3.21T / 845.6B, como TradingView */
function fmtCompact(v){
  if(v == null || !isFinite(v)) return '—';
  const a = Math.abs(v), u = a >= 1e12 ? [1e12, 'T'] : a >= 1e9 ? [1e9, 'B'] : a >= 1e6 ? [1e6, 'M'] : a >= 1e3 ? [1e3, 'K'] : [1, ''];
  return (v / u[0]).toLocaleString('en-US', { minimumFractionDigits: u[0] === 1 ? 0 : 2, maximumFractionDigits: u[0] === 1 ? 2 : 3 }) + u[1];
}
const isBigSym = () => !!(symInfo && symInfo.meta && symInfo.meta.big);
function fmt(v){
  if(v == null || !isFinite(v)) return '—';
  if(isBigSym()) return fmtCompact(v);
  const a = Math.abs(v);
  const p = a >= 1 || precExact ? prec : Math.max(prec, precGuess(a));
  return v.toLocaleString('en-US', { minimumFractionDigits: Math.min(p, PREC_MAX), maximumFractionDigits: Math.min(p, PREC_MAX) });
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
ZONA.diario = () => !!tfInfo && tfInfo.ms >= 864e5;
let tfInfo = null; // temporalidad abierta (se llena mas abajo)
const ejeTiempo = ZONA.Escala(LW);
const chart = LW.createChartEx(container, ejeTiempo, {
  autoSize: true,
  layout: { background: { type: 'solid', color: chartStyle().bg }, textColor: themeOf().ui.text, fontFamily: "'Space Grotesk', sans-serif",
    attributionLogo: true, panes: { separatorColor: themeOf().ui.sep, separatorHoverColor: themeOf().ui.sepHover, enableResize: true } },
  grid: { vertLines: { color: chartStyle().gridColor }, horzLines: { color: chartStyle().gridColor } },
  rightPriceScale: { borderColor: themeOf().ui.border, scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: themeOf().ui.border, rightOffset: 8, barSpacing: 8, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => { // en la zona elegida (zona.js)
      const d = ZONA.fecha(t), mes = () => d.toLocaleDateString('es', { month: 'short', timeZone: 'UTC' });
      if(type === 0) return String(d.getUTCFullYear());
      if(type === 1) return mes();
      if(type === 2) return d.getUTCDate() + ' ' + mes();
      return ZONA.hm(t, type === 4);
    } },
  // sin priceFormatter comun: cada serie trae el suyo (precio con fmt, dinero grande con fmtVol...)
  localization: { locale: 'es', dateFormat: "dd MMM 'yy", timeFormatter: t => ZONA.texto(t, !!tfInfo && tfInfo.ms < 6e4) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: themeOf().ui.cross, labelBackgroundColor: themeOf().ui.crossLbl }, horzLine: { color: themeOf().ui.cross, labelBackgroundColor: themeOf().ui.crossLbl } },
  kineticScroll: { touch: true, mouse: false },
});

let bars = [];          // velas mostradas (ya agrupadas si la temporalidad es personalizada)
let baseBars = [];      // velas nativas de donde salen (= bars si es nativa)
let srcBars = [];       // velas de la temporalidad. En un grafico normal ES bars; en Renko, rango, Kagi... bars son las piezas armadas con ellas
let mainSeries = null;
let volSeries = null;
let indSeries = [];     // [{ind, def, plots:{key: series}, pane}]
let unsubBars = null;
let loadToken = 0;
let loadingOlder = false, noMoreHistory = false;
/* D1/R5 (dic-2026): POR QUE se termino el historial. 'market' = se llego al inicio real del par (el exchange
   entrega todo su historial: Binance, Bitget, Coinbase); 'limit' = el exchange no da mas velas viejas
   (Gate: 10.000; Kraken: 720; o uno cuyo limite no se conoce). Solo con 'market' se muestran completos
   los indicadores que necesitan calentamiento (igual que TradingView desde la primera vela). */
let historyEnd = null;
function endHistory(kind){ noMoreHistory = true; historyEnd = kind; }
let symInfo = null;     // {id, ex, sym, adapter, meta}
tfInfo = parseTf(state.tf) || parseTf('1h');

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
    case 'line': case 'area': case 'linemark': case 'step': case 'baseline': return bars.map(b => ({ time: b.time, value: b.close }));
    case 'ha': return heikinAshi(bars);
    case 'hollow': return bars.map(b => ({ time: b.time, open: b.open, high: b.high, low: b.low, close: b.close }));
    case 'hlc': return bars.slice();
    case 'columns': case 'volcandles': case 'hl': case 'kagi': case 'pnf': { const cs = chartStyle(), col = state.type === 'columns';
      return bars.map((b, i, arr) => { const u = esForma() ? b.up : cs.prevClose ? b.close >= (i > 0 ? arr[i - 1].close : b.open) : b.close >= b.open, color = u ? cs.upBody : cs.dnBody;
        return col ? { time: b.time, value: b.close, color } : Object.assign({}, b, { color: b.vivo ? TIPOS.alfa(color, 0.6) : color }); }); }
    case 'renko': case 'range': case 'lb': { const cs = chartStyle();
      return bars.map(b => { const c = b.up ? cs.upBody : cs.dnBody, w = b.up ? cs.upWick : cs.dnWick;
        return { time: b.time, open: b.open, high: b.high, low: b.low, close: b.close, color: b.vivo ? TIPOS.alfa(c, 0.35) : c, borderColor: b.vivo ? TIPOS.alfa(c, 0.7) : c, wickColor: b.vivo ? TIPOS.alfa(w, 0.7) : w }; }); }
    default: { const cs = chartStyle();
      return bars.map((b, i, arr) => { const u = cs.prevClose ? b.close >= (i > 0 ? arr[i - 1].close : b.open) : b.close >= b.open;
        return { time: b.time, open: b.open, high: b.high, low: b.low, close: b.close,
          color: cs.body ? (u ? cs.upBody : cs.dnBody) : NONE, borderColor: cs.border ? (u ? cs.upBorder : cs.dnBorder) : NONE,
          wickColor: cs.wick ? (u ? cs.upWick : cs.dnWick) : NONE }; }); }
  }
}
function applyChartStyle(){
  const cs = chartStyle();
  document.documentElement.style.setProperty('--gp-chart-bg', cs.bg);
  chart.applyOptions({ layout: { background: { type: 'solid', color: cs.bg } },
    grid: { vertLines: { visible: cs.grid, color: cs.gridColor }, horzLines: { visible: cs.grid, color: cs.gridColor } } });
  if(mainSeries && bars.length){ createMainSeries(); mainSeries.setData(seriesData()); }
}
/* C7: si los datos del par (decimales reales) llegan despues de pintar, se corrige la escala y la leyenda */
/* D6 (dic-2026): el paso minimo de la escala es el TICK real del par cuando el exchange lo informa (ej. Gate
   BNB perpetuo: 0,05), no 10^-decimales (que daria 0,01) */
function priceFormat(){
  if(isBigSym()) return { type: 'custom', formatter: fmtCompact, minMove: 1 };
  const t = precExact && symInfo && symInfo.meta && symInfo.meta.tick > 0 ? +symInfo.meta.tick : null;
  const p = Math.min(prec, PREC_MAX);
  return { type: 'custom', formatter: v => fmt(v), minMove: t && t >= Math.pow(10, -p) - 1e-15 ? t : Math.pow(10, -p) };
}
function applySymbolPrec(){
  if(!symInfo || !symInfo.meta || !isFinite(symInfo.meta.prec)) return;
  const np = Math.max(0, symInfo.meta.prec);
  if(np === prec && precExact) return;
  prec = np; precExact = true;
  if(mainSeries) mainSeries.applyOptions({ priceFormat: priceFormat() });
  renderLegend();
}
function createMainSeries(){
  if(mainSeries) chart.removeSeries(mainSeries);
  const pf = priceFormat();
  const so = state.scaleOpts;
  const common = { priceFormat: pf, priceLineVisible: so.lastLine, lastValueVisible: so.lastLabel, priceScaleId: scaleSide() };
  if(state.type === 'line') mainSeries = chart.addSeries(LW.LineSeries, { ...common, color: '#5b8def', lineWidth: 2 }, 0);
  else if(state.type === 'area') mainSeries = chart.addSeries(LW.AreaSeries, { ...common, lineColor: '#5b8def', topColor: '#5b8def55', bottomColor: '#5b8def05', lineWidth: 2 }, 0);
  else if(state.type === 'linemark') mainSeries = chart.addSeries(LW.LineSeries, { ...common, color: '#5b8def', lineWidth: 2, pointMarkersVisible: true, pointMarkersRadius: 3 }, 0);
  else if(state.type === 'step') mainSeries = chart.addSeries(LW.LineSeries, { ...common, color: '#5b8def', lineWidth: 2, lineType: 1 }, 0);
  else if(state.type === 'baseline') mainSeries = chart.addSeries(LW.BaselineSeries, { ...common, baseValue: { type: 'price', price: 0 }, lineWidth: 2, topLineColor: '#26a69a', topFillColor1: '#26a69a55', topFillColor2: '#26a69a08', bottomLineColor: '#ef5350', bottomFillColor1: '#ef535008', bottomFillColor2: '#ef535055' }, 0);
  else if(state.type === 'columns') mainSeries = chart.addSeries(LW.HistogramSeries, { ...common, color: CANDLE_UP, autoscaleInfoProvider: () => { // sin arrancar en 0: se ve lo que se mueve
    const r = chart.timeScale().getVisibleLogicalRange(); if(!r || !bars.length) return null; let lo = Infinity, hi = -Infinity;
    for(let i = Math.max(0, Math.floor(r.from)), n = Math.min(bars.length - 1, Math.ceil(r.to)); i <= n; i++){ lo = Math.min(lo, bars[i].close); hi = Math.max(hi, bars[i].close); }
    return hi >= lo ? { priceRange: { minValue: lo - (hi - lo) * 0.15, maxValue: hi } } : null; } }, 0);
  else if(TIPOS.propio(state.type)){ const cs = chartStyle(); mainSeries = chart.addCustomSeries(TIPOS.vista(state.type), { ...common, color: '#5b8def', up: cs.upBody, dn: cs.dnBody }, 0); }
  else if(state.type === 'bars') mainSeries = chart.addSeries(LW.BarSeries, { ...common, upColor: CANDLE_UP, downColor: CANDLE_DN }, 0);
  else mainSeries = chart.addSeries(LW.CandlestickSeries, { ...common, upColor: state.type === 'hollow' ? 'rgba(0,0,0,0)' : CANDLE_UP, downColor: CANDLE_DN,
    borderUpColor: CANDLE_UP, borderDownColor: CANDLE_DN, wickUpColor: CANDLE_UP, wickDownColor: CANDLE_DN }, 0);
  try { mainSeries.setSeriesOrder(0); } catch(e){} // el precio va debajo de los indicadores (las columnas los tapaban)
  mainSeries.priceScale().applyOptions({ mode: SCALE_MODE[state.scale] || 0, invertScale: !!so.invert });
  if(window.gpDraw) window.gpDraw.setSeries(mainSeries);
  if(typeof attachVolumeProfiles === 'function' && vpPrims.length) attachVolumeProfiles();
  alertLineObjs = []; paintAlertLines();
  return mainSeries;
}
/* linea base: a la mitad de lo que se ve, como en otras plataformas; se acomoda al mover el grafico */
let baseRaf = 0;
function ajustaBase(){
  if(state.type !== 'baseline' || baseRaf) return;
  baseRaf = requestAnimationFrame(() => { baseRaf = 0; if(state.type !== 'baseline' || !mainSeries || !bars.length) return;
    try { const p = mainSeries.coordinateToPrice(chart.panes()[0].getHeight() / 2), a = mainSeries.options().baseValue.price; if(p != null && isFinite(p) && Math.abs(p - a) > Math.abs(p) * 1e-7) mainSeries.applyOptions({ baseValue: { type: 'price', price: p } }); } catch(e){} });
}
/* lineas punteadas de las alertas de precio activas del par abierto (las maneja panel.js) */
let alertLineData = [], alertLineObjs = [];
function paintAlertLines(){
  if(!mainSeries) return;
  alertLineObjs.forEach(l => { try { mainSeries.removePriceLine(l); } catch(e){} });
  alertLineObjs = [];
  alertLineData.forEach(a => {
    const ps = (a.cond === 'enter' || a.cond === 'exit') ? [a.p1, a.p2] : (a.cond === 'line' || a.cond === 'pctUp' || a.cond === 'pctDown') ? (a.base && a.p1 ? [a.cond === 'pctUp' ? a.base * (1 + a.p1 / 100) : a.cond === 'pctDown' ? a.base * (1 - a.p1 / 100) : null] : []) : [a.p1];
    ps.filter(v => isFinite(v) && v != null).forEach(v => { try { alertLineObjs.push(mainSeries.createPriceLine({ price: +v, color: '#f5c542', lineWidth: 1, lineStyle: 1, axisLabelVisible: true, title: '🔔' })); } catch(e){} });
  });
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
   ind.vis   = { sec|min|hour|day|week|month: { on, from, to } }  (pestana Visibilidad)
   Se guardan con el resto del estado (por navegador y, con sesion iniciada, en la cuenta). ---- */
const VIS_CATS = [['sec', 'Segundos', 59], ['min', 'Minutos', 59], ['hour', 'Horas', 24], ['day', 'Días', 366], ['week', 'Semanas', 52], ['month', 'Meses', 12]];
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
  if(ms >= 6e4) return ['min', ms / 6e4];
  return ['sec', ms / 1e3];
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
const plotColor = (ind, pl, p) => { const st = plotStyle(ind, pl.key); return themeInk(withOp(st.color || valOf(pl.color, p), st.op)); };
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
    // ahead: la nube de Ichimoku sigue unas velas mas alla de la ultima (solo se pinta; no crea velas)
    const lastI = bars.length - 1, from = Math.max(0, Math.floor(r.from) - 1), to = Math.min(lastI + (def.ahead ? def.ahead(p) : 0), Math.ceil(r.to) + 1);
    const ts = chart.timeScale();
    target.useMediaCoordinateSpace(({ context: c }) => {
      def.fills(p).forEach(f => {
        const A = out._raw[f.a], B = out._raw[f.b], sa = plots[f.a], sb = plots[f.b];
        const op = f.op != null ? f.op : (p.fillOp || 0) / 100;
        if(!A || !B || !sa || !sb || !(op || f.opA || f.opB)) return;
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
        c.fillStyle = hexA(f.ca, f.opA != null ? f.opA : op); c.fill(up);
        c.fillStyle = hexA(f.cb, f.opB != null ? f.opB : op); c.fill(dn);
        if(f.edge && to > lastI) [[A, sa, f.ca], [B, sb, f.cb]].forEach(([V, se, col]) => { // los bordes de lo que va mas alla de la ultima vela
          c.strokeStyle = themeInk(col); c.lineWidth = 1; c.beginPath(); let on = false;
          for(let i = Math.max(from, lastI); i <= to; i++){ const x = V[i] == null ? null : ts.logicalToCoordinate(i), y = V[i] == null ? null : se.priceToCoordinate(V[i]); if(x == null || y == null){ on = false; continue; } if(on) c.lineTo(x, y); else c.moveTo(x, y); on = true; }
          c.stroke(); });
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* medias de otra temporalidad ("Per" 4H, 1D...): se piden aparte y se guardan por simbolo */
const htfCache = {};
function htfBars(tf, warm){
  if(!symInfo || !bars.length || !tfInfo) return 'chart';
  const info = parseTf(tf, symInfo.adapter, symInfo.sym);
  if(!info || info.ms <= tfInfo.ms) return 'chart'; // igual o menor que el grafico: se calcula sobre el grafico
  const key = symInfo.id + '|' + tf;
  let c = htfCache[key];
  // C3: ademas del tramo del grafico, el calentamiento de esa media en la temporalidad mayor
  const need = Math.min(1500 + WARM_CAP, Math.ceil((bars[bars.length - 1].time - bars[0].time) * 1000 / info.ms) + Math.max(260, (warm || 0) + 20));
  if(!c || (!c.loading && c.want < need && c.tries < 4)){
    c = htfCache[key] = { bars: c ? c.bars : null, loading: true, want: need, tries: c ? c.tries + 1 : 1 };
    const sym = symInfo.sym, adapter = symInfo.adapter, id = symInfo.id;
    const ask = Math.min(3000 + WARM_CAP, need * info.factor);
    fetchBack(adapter, sym, info.base, null, ask).then(nb => {
      c.complete = nb.length < ask && !!adapter.fullHistory && !adapter.historyLimit; // trajo menos de lo pedido: es todo lo que existe
      c.bars = info.factor > 1 ? aggComplete(nb, info.ms, c.complete) : nb; c.ms = info.ms;
    }).catch(e => { console.warn('[Grafico Pro] media de ' + tf, e); c.tries = 9; }).finally(() => {
      c.loading = false;
      if(symInfo && symInfo.id === id){ updateIndicatorData(true); renderLegend(); }
    });
  }
  if(!c.bars || !c.bars.length) return null;
  if(replay) return replayHtf(c); // Bar Replay: nada del futuro
  // la vela mayor que esta en curso se actualiza con el precio en vivo del grafico
  const lb = srcBars[srcBars.length - 1], h = c.bars, last = h[h.length - 1];
  if(lb.time >= last.time + c.ms){
    const t0 = last.time + Math.floor((lb.time - last.time) * 1000 / c.ms) * c.ms / 1000;
    h.push({ time: t0, open: lb.close, high: lb.close, low: lb.close, close: lb.close, volume: 0 });
  } else if(lb.time >= last.time){
    last.close = lb.close; last.high = Math.max(last.high, lb.close); last.low = Math.min(last.low, lb.close);
  }
  return h;
}
/* datos de derivados (derivados.js): solo para monedas; los activos de otras fuentes (macro, acciones...) no tienen */
const SIN_DERIV = { HLX: 1, HLP: 1, CCAP: 1, MACRO: 1, FX: 1 };
function derivCtx(){
  if(!symInfo || SIN_DERIV[symInfo.ex] || !bars.length) return null;
  const base = baseOf(symInfo.id); if(!base || /^(USDT|USDC|FDUSD|EUR|USD)$/.test(base)) return null;
  const m = symMeta(symInfo.id);
  return { ex: symInfo.ex, base, perp: m ? m.market !== 'spot' : /\.P$/.test(symInfo.id), ms: tfInfo.ms, from: bars[0].time };
}
const indCtx = { htf: htfBars, htfComplete: tf => { const c = symInfo && htfCache[symInfo.id + '|' + tf]; return !!(c && c.complete); },
  ms: () => tfInfo ? tfInfo.ms : 36e5, ext: (kind, src) => window.GPDerivados ? window.GPDerivados.ext(kind, src, derivCtx()) : { state: 'none', rows: [] } };
let derivTimer = 0;
if(window.GPDerivados) window.GPDerivados.onData(() => { clearTimeout(derivTimer); derivTimer = setTimeout(() => { if(symInfo && bars.length){ updateIndicatorData(true); renderLegend(); } }, 60); });
/* cajas sobre las velas (_boxes de un indicador: las sesiones) */
function boxesPrimitive(ind){
  let series = null;
  const renderer = { draw(target){
    const L = (lastIndValues[ind.id] || {})._boxes;
    if(!series || ind.hidden || !L || !L.length || !tfVisible(DEFS[ind.type], indicatorParams(ind), ind)) return;
    const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(), half = (ts.options().barSpacing || 6) / 2; if(!r) return;
    target.useMediaCoordinateSpace(({ context: c }) => L.forEach(b => {
      if(b.i1 < r.from - 1 || b.i0 > r.to + 1) return;
      const x0 = ts.logicalToCoordinate(b.i0), x1 = ts.logicalToCoordinate(b.i1), y0 = series.priceToCoordinate(b.top), y1 = series.priceToCoordinate(b.bot);
      if(x0 == null || x1 == null || y0 == null || y1 == null) return;
      const x = x0 - half, w = Math.max(1, x1 - x0 + 2 * half), y = Math.min(y0, y1), h = Math.max(1, Math.abs(y1 - y0)), col = themeInk(b.color);
      c.fillStyle = hexA(b.color, 0.1); c.fillRect(x, y, w, h);
      c.strokeStyle = hexA(b.color, 0.55); c.lineWidth = 1; c.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(w), Math.round(h));
      if(b.label && w > 34){ c.font = '600 10px system-ui, sans-serif'; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'bottom'; c.fillText(b.label, x + 3, y - 2); }
    }));
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
/* caracteres sueltos de un indicador (plotchar de Pine: banderas ⚑ y diamantes ◆ del VMC). out._glyph[clave] =
   [{time, value, char, color}]; se dibujan en el panel del indicador, centrados en su valor */
function glyphPrimitive(ind, key){
  let series = null;
  const renderer = { draw(target){
    const out = lastIndValues[ind.id], list = out && out._glyph && out._glyph[key];
    if(!series || ind.hidden || !list || !list.length) return;
    const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return;
    const t0 = barAtIndex(Math.floor(r.from) - 2), t1 = barAtIndex(Math.ceil(r.to) + 2);
    target.useMediaCoordinateSpace(({ context: c }) => {
      const fs = Math.max(9, Math.min(14, ts.options().barSpacing * 1.3));
      c.font = '700 ' + fs + 'px system-ui, "Segoe UI Symbol", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      list.forEach(g => {
        if((t0 && g.time < t0.time) || (t1 && g.time > t1.time)) return;
        const x = ts.timeToCoordinate(g.time), y = series.priceToCoordinate(g.value);
        if(x == null || y == null) return;
        c.fillStyle = themeInk(g.color); c.fillText(g.char, x, y);
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
const barAtIndex = i => bars[Math.max(0, Math.min(bars.length - 1, i))];
/* fondo de todo el panel (bgcolor de Pine, ej. "modo oscuro" del VMC) */
function bgPrimitive(getColor){
  const renderer = { draw(target){ const col = getColor(); if(!col) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => { c.fillStyle = col; c.fillRect(0, 0, mediaSize.width, mediaSize.height); }); } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' };
  return { attached(){}, detached(){}, paneViews(){ return [view]; }, updateAllViews(){} };
}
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
      // vela ENTERA: logicalToCoordinate devuelve 0 con posiciones fraccionarias y las zonas se dibujaban hacia atras
      const right = Math.max(lastI + 20, Math.ceil(r.to) + 1);
      // cajas: zonas, order blocks, FVG
      if(p.showBoxes){
        if(p.zones && S.trail.top != null && S.trail.bot != null){
          const T = S.trail.top, B = S.trail.bot, i0 = S.trail.idx;
          const zs = [[T, 0.95 * T + 0.05 * B, mono ? MD : p.cPrem, 'Caro', true], [0.525 * T + 0.475 * B, 0.525 * B + 0.475 * T, p.cEqui, 'Equilibrio', null], [0.95 * B + 0.05 * T, B, mono ? MB : p.cDisc, 'Barato', false]];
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
          const tag = top ? (S.trend.sw === -1 ? 'Máximo fuerte' : 'Máximo débil') : (S.trend.sw === 1 ? 'Mínimo fuerte' : 'Mínimo débil');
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
/* Detector de Trampas: zonas con degradado, etiqueta de cada trampa con su nota y el tablero (HTML) con las ultimas,
   su nota y hace cuanto fueron */
const TRAP_FS = { tiny: 9, small: 10.5, normal: 12, large: 14, huge: 17 };
function trapPrimitive(ind){
  let series = null;
  const renderer = { draw(target){
    const out = lastIndValues[ind.id], T = out && out._trap;
    if(!series || ind.hidden || !T || !bars.length) return;
    const def = DEFS[ind.type], p = indicatorParams(ind);
    if(!tfVisible(def, p, ind)) return;
    const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return;
    const X = i => ts.logicalToCoordinate(Math.round(i)), Y = v => series.priceToCoordinate(v), lastI = bars.length - 1;
    const segs = Math.max(1, Math.round(p.segs));
    target.useMediaCoordinateSpace(({ context: c }) => {
      T.zones.forEach(z => {
        const i1 = z.stop != null ? z.stop : Math.min(z.end, lastI);
        if(i1 < r.from - 1 || z.i0 > r.to + 1) return;
        const x0 = X(z.i0), x1 = X(Math.max(z.i0 + 1, i1)); if(x0 == null || x1 == null) return;
        const col = themeInk(z.res ? p.cRes : p.cSup), h = (z.top - z.bot) / segs;
        for(let k = 0; k < segs; k++){
          // el borde exterior (el maximo / minimo del pivote) es el mas intenso
          const a = 0.06 + 0.34 * (1 - k / segs), hiP = z.res ? z.top - k * h : z.bot + (k + 1) * h, loP = hiP - h;
          const ya = Y(hiP), yb = Y(loP); if(ya == null || yb == null) continue;
          c.fillStyle = hexA(col, a); c.fillRect(Math.min(x0, x1), Math.min(ya, yb), Math.abs(x1 - x0), Math.max(0.6, Math.abs(yb - ya)));
        }
        const yE = Y(z.res ? z.top : z.bot);
        if(yE != null){ c.strokeStyle = hexA(col, 0.9); c.lineWidth = 1; c.beginPath(); c.moveTo(x0, Math.round(yE) + 0.5); c.lineTo(x1, Math.round(yE) + 0.5); c.stroke(); }
      });
      const bs = ts.options().barSpacing;
      const fs = p.labelSize === 'auto' ? Math.max(9, Math.min(13, bs * 1.4)) : TRAP_FS[p.labelSize] || 10.5;
      T.signals.forEach(sg => {
        if(sg.i < r.from - 1 || sg.i > r.to + 1) return;
        const x = X(sg.i), y = Y(sg.price); if(x == null || y == null) return;
        const rc = themeInk(p['c' + sg.rank] || p.cC);
        const t1 = 'Trampa ' + (sg.bear ? 'arriba' : 'abajo') + ' · ' + sg.rank, t2 = (sg.vr != null ? 'Vol ×' + sg.vr.toFixed(1) + ' · ' : '') + sg.pts + '/100';
        c.font = '700 ' + fs + 'px system-ui, sans-serif';
        const w = Math.max(c.measureText(t1).width, (c.font = '500 ' + (fs - 1.5) + 'px system-ui, sans-serif', c.measureText(t2).width)) + 10, hh = fs * 2.5;
        const gap = 8, top = sg.bear ? y - gap - hh : y + gap;
        c.fillStyle = hexA(rc, 0.92); c.beginPath(); if(c.roundRect) c.roundRect(x - w / 2, top, w, hh, 4); else c.rect(x - w / 2, top, w, hh); c.fill();
        c.beginPath(); c.moveTo(x - 4, sg.bear ? top + hh : top); c.lineTo(x + 4, sg.bear ? top + hh : top); c.lineTo(x, sg.bear ? top + hh + 5 : top - 5); c.closePath(); c.fill();
        c.fillStyle = '#0b0f14'; c.textAlign = 'center'; c.textBaseline = 'top';
        c.font = '700 ' + fs + 'px system-ui, sans-serif'; c.fillText(t1, x, top + fs * 0.25);
        c.font = '500 ' + (fs - 1.5) + 'px system-ui, sans-serif'; c.fillText(t2, x, top + fs * 1.35);
      });
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  return { attached(prm){ series = prm.series; }, detached(){ series = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
}
function paintTrapDash(){
  const wrap = document.querySelector('.gp-chart-wrap'); if(!wrap) return;
  const live = new Set();
  state.indicators.filter(i => i.type === 'trap').forEach(ind => {
    const p = indicatorParams(ind), T = (lastIndValues[ind.id] || {})._trap;
    let el = wrap.querySelector('.gp-trap-dash[data-ind="' + ind.id + '"]');
    if(ind.hidden || !p.showDash || !T || !tfVisible(DEFS.trap, p, ind)){ if(el) el.remove(); return; }
    live.add(ind.id);
    if(!el){ el = document.createElement('div'); el.className = 'gp-trap-dash'; el.dataset.ind = ind.id; wrap.appendChild(el); }
    el.dataset.pos = p.dashPos; el.dataset.size = p.dashSize;
    el.style.cssText = '--td-bg:' + p.cTblBg + ';--td-head:' + p.cTblHead + ';--td-border:' + p.cTblBorder + ';--td-bull:' + themeInk(p.cTblBull) + ';--td-bear:' + themeInk(p.cTblBear) + ';--td-age:' + p.cTblAge;
    const last = T.signals.slice(-Math.max(1, Math.round(p.dashRows))).reverse(), n = bars.length - 1;
    const html = '<table><thead><tr><th colspan="3">Últimas trampas</th></tr><tr><th>Dónde</th><th>Nota</th><th>Hace</th></tr></thead><tbody>' +
      (last.length ? last.map(sg => '<tr><td class="' + (sg.bear ? 'is-bear' : 'is-bull') + '">' + (sg.bear ? 'Arriba' : 'Abajo') + '</td><td><b class="gp-td-rank" style="background:' + (p['c' + sg.rank] || p.cC) + '">' + sg.rank + '</b></td><td class="gp-td-age">' + (n - sg.i) + ' velas</td></tr>').join('')
        : '<tr><td colspan="3" class="gp-td-age">Sin trampas en las velas cargadas</td></tr>') + '</tbody></table>';
    if(el.innerHTML !== html) el.innerHTML = html;
  });
  wrap.querySelectorAll('.gp-trap-dash').forEach(el => { if(!live.has(el.dataset.ind)) el.remove(); });
}
function attachVolumeProfiles(){
  vpPrims.forEach(v => { try { v.series.detachPrimitive(v.prim); } catch(e){} });
  vpPrims = [];
  if(!mainSeries) return;
  state.indicators.filter(i => DEFS[i.type] && DEFS[i.type].profile).forEach(ind => {
    const kind = DEFS[ind.type].profile;
    const prim = kind === 'session' ? sessionProfilePrimitive(ind) : kind === 'smc' ? smcPrimitive(ind) : kind === 'trap' ? trapPrimitive(ind) : kind === 'boxes' ? boxesPrimitive(ind) : volumeProfilePrimitive(ind);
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
    const pane = def.pane === 'main' ? 0 : (ind.joinPrev && paneIdx > 0 ? paneIdx : ++paneIdx); // joinPrev: comparte el panel del indicador de arriba
    const plots = {};
    const p = indicatorParams(ind);
    // rango fijo del indicador; si no, en el panel del precio: "Solo grafico de precios a escala" (menu de la
    // escala) hace que las lineas sobre el precio (medias...) no estiren la escala
    const fixed = def.range ? { autoscaleInfoProvider: () => ({ priceRange: { minValue: def.range[0], maxValue: def.range[1] } }) }
      : pane === 0 ? { autoscaleInfoProvider: base => state.scaleOpts.onlyMain ? null : base() } : {};
    const tfOk = tfVisible(def, p, ind), out = outOf(ind);
    // numeros de la escala: los decimales elegidos en Estilo; si no, dinero grande (big), formato propio (fmt) o el del precio
    const pfOf = pl => ({ priceFormat: out.prec !== 'def' ? { type: 'price', precision: +out.prec, minMove: Math.pow(10, -out.prec) }
      : pl.big ? { type: 'custom', formatter: fmtVol, minMove: 0.01 } : pl.fmt ? { type: 'custom', formatter: pl.fmt, minMove: 1e-4 } : { type: 'custom', formatter: v => fmt(v), minMove: Math.min(0.01, priceFormat().minMove) } });
    plotsOf(def, p).forEach(pl => {
      const st = plotStyle(ind, pl.key);
      // etiqueta en la escala: la opcion general del menu de la escala Y la del propio indicador (Estilo)
      const opts = { color: plotColor(ind, pl, p), lastValueVisible: state.scaleOpts.indLabels && out.scale && (pl.lastValue != null ? !!pl.lastValue : pl.legend !== false), priceLineVisible: false, priceScaleId: scaleSide(),
        visible: !ind.hidden && tfOk && st.on && (!pl.show || !!p[pl.show]), title: '', ...fixed, ...(pl.noScale ? { autoscaleInfoProvider: () => null } : {}), ...pfOf(pl) };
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
    if(def.bg && !ind.hidden) first.attachPrimitive(bgPrimitive(() => def.bg(indicatorParams(ind))));
    (def.glyphs || []).forEach(k => first.attachPrimitive(glyphPrimitive(ind, k)));
    indSeries.push({ ind, def, plots, pane });
  });
  const panes = chart.panes();
  panes.forEach((p, i) => p.setStretchFactor(i === 0 ? (panes.length > 2 ? 2.6 : 3) : 1));
  indSeries.forEach(s => { if(s.pane > 0 && s.ind.paneLog){ const se = Object.values(s.plots)[0]; if(se) try { se.priceScale().applyOptions({ mode: 1 }); } catch(e){} } });
  requestAnimationFrame(() => requestAnimationFrame(placeScaleBtns));
  updateIndicatorData(true);
  attachVolumeProfiles();
  renderLegend();
  requestAnimationFrame(() => requestAnimationFrame(renderLegend)); // los paneles nuevos aun no tenian su posicion
  setTimeout(ensureWarmHistory, 0); // C3: un indicador nuevo o con periodo mas largo puede pedir mas historial
}
let lastIndValues = {};
/* ------------------------------ C3 (dic-2026): calentamiento de indicadores ------------------------------
   Cada indicador recursivo declara cuantas velas necesita antes de dar valores estables (warmup en
   indicadores.js). Se pide ese historial extra y lo anterior NO se dibuja. Excepcion: si ya se cargo
   TODO el historial que existe del par (el exchange no tiene mas), el calculo arranca en el mismo
   punto que en cualquier otra plataforma y se muestra completo. Kraken y HTX no dan historial viejo
   (historyLimit): ahi siempre se oculta el tramo inestable. */
const WARM_CAP = 4000; // tope de velas extra que se piden por calentamiento
function warmOf(def, p){ try { return def.warmup ? Math.max(0, Math.ceil(def.warmup(p))) : 0; } catch(e){ return 0; } }
function historyComplete(){ return historyEnd === 'market' && !!symInfo && !symInfo.adapter.historyLimit; }
function stableIndex(def, p, B){
  if(historyComplete()) return 0;
  let i = warmOf(def, p);
  if(def.stableFrom) i = Math.max(i, def.stableFrom(B || bars, p) || 0);
  return i;
}
function hideUnstable(def, p, out, B){
  B = B || bars; const si = stableIndex(def, p, B);
  if(!si || !out) return out;
  const cut = si < B.length ? B[si].time : Infinity;
  Object.keys(out).forEach(k => {
    const v = out[k];
    if(k === '_raw' && v && typeof v === 'object') Object.keys(v).forEach(r => { if(Array.isArray(v[r])) v[r] = v[r].map((x, i) => i < si ? null : x); });
    else if(Array.isArray(v) && (!v.length || (v[0] && v[0].time != null))) out[k] = v.filter(pt => pt.time >= cut);
  });
  return out;
}
/* velas (de la temporalidad del grafico) que piden los indicadores activos para estabilizarse */
function warmNeed(){
  let w = 0;
  state.indicators.forEach(ind => { const d = DEFS[ind.type]; if(d && !ind.hidden) w = Math.max(w, warmOf(d, indicatorParams(ind))); });
  return Math.min(WARM_CAP, w);
}
let fillingToken = null;
/* un bloque junta varias velas: con Renko y parecidos se sigue bajando historial hasta que los indicadores tengan bloques suficientes */
const faltaBloques = () => esForma() && bars.length < warmNeed() + 150 && baseBars.length < (pageOf(symInfo.adapter, Date.now()) >= 500 ? 12000 : 4000);
const faltaHistoria = () => baseBars.length < initialCount() || faltaBloques();
function ensureWarmHistory(){
  if(!symInfo || !baseBars.length || noMoreHistory || fillingToken === loadToken) return;
  if(faltaHistoria()) fillHistory(loadToken);
}
function updateIndicatorData(full){
  if(volSeries){
    const vol = bars.map(b => ({ time: b.time, value: b.volume, color: b.close >= b.open ? UP + '66' : DOWN + '66' }));
    if(full) volSeries.setData(vol); else if(vol.length) volSeries.update(vol[vol.length - 1]);
  }
  lastIndValues = {};
  indSeries.forEach(s => {
    const prm = indicatorParams(s.ind);
    const out = hideUnstable(s.def, prm, s.def.calc(bars, prm, indCtx));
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
  paintTrapDash();
  if(window.GPApp && GPApp._onIndicators) GPApp._onIndicators.forEach(fn => { try { fn(); } catch(e){ console.warn(e); } });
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
  chevUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
  chevDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
};
/* D8 (dic-2026): estado del calentamiento de cada indicador, a la vista en la leyenda.
   completo = se cargo desde el inicio del par (igual que cualquier plataforma) o ya tiene su calentamiento;
   parcial = el exchange no da mas historial (Gate, Kraken...): se muestra solo el tramo ya estable;
   calculando = todavia se esta trayendo historial; insuficiente = no alcanza para ningun valor estable. */
function warmState(s){
  const p = indicatorParams(s.ind);
  if(!warmOf(s.def, p) || historyComplete()) return 'completo';
  const si = stableIndex(s.def, p);
  if(si >= bars.length) return fillingToken === loadToken ? 'calculando' : 'insuficiente';
  if(fillingToken === loadToken && bars.length < si + 50) return 'calculando';
  return historyEnd === 'limit' ? 'parcial' : 'completo';
}
const WARM_TXT = {
  calculando: ['calculando…', 'Cargando el historial que este indicador necesita para dar valores exactos'],
  insuficiente: ['historial insuficiente', 'Este exchange no da suficientes velas viejas para calcular este indicador con exactitud en esta temporalidad'],
  parcial: ['parcial', 'El exchange no da más historial: se muestran solo los valores ya estables (los primeros se ocultan)'],
};
/* pantallas tactiles: la fila de la leyenda tocada muestra sus botones (se recuerda aqui porque la leyenda se
   redibuja con cada vela; ver "LEYENDA legible" en grafico-pro.css) */
let lgOpen = null;
const LG_TOUCH = window.matchMedia ? matchMedia('(hover: none)') : { matches: false };
const lgOpenCls = id => lgOpen === id ? ' is-open' : '';
/* Fase 2 / etapa 1 (dic-2026, solo apariencia): color del TEXTO de un valor en la leyenda. Sin transparencia
   (la opacidad del trazado es para la linea, no para leer el numero) y, si es muy oscuro (azul marino del
   VMC...), aclarado hacia blanco para que se lea sobre el fondo oscuro. Las lineas del grafico no cambian. */
const lgColorCache = {};
function lgColor(c){
  if(!c) return 'var(--gp-text)';
  if(state.theme === 'blanco') return themeInk(c);
  if(lgColorCache[c]) return lgColorCache[c];
  let r, g, b, m;
  if(c[0] === '#'){
    const h = c.length === 4 ? c.slice(1).split('').map(x => x + x).join('') : c.slice(1, 7);
    r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
  } else if((m = /rgba?\(([^)]+)\)/.exec(c))){ [r, g, b] = m[1].split(',').map(x => parseFloat(x)); }
  if(![r, g, b].every(isFinite)) return (lgColorCache[c] = c);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const t = lum < 0.42 ? Math.min(0.6, (0.42 - lum) * 1.6) : 0; // cuanto aclarar (0 = nada)
  const mix = v => Math.round(v + (226 - v) * t);
  return (lgColorCache[c] = 'rgb(' + mix(r) + ',' + mix(g) + ',' + mix(b) + ')');
}
/* leyenda plegada: solo se ven simbolo + OHLC; las filas de indicadores se esconden (se recuerda aqui) */
const LG_FOLD_KEY = 'skc-gp-leyenda-plegada';
let lgFolded = false, lgFoldPref = null;
try { lgFoldPref = localStorage.getItem(LG_FOLD_KEY); lgFolded = lgFoldPref === '1'; } catch(e){}
/* pantallas angostas (celular): la leyenda ocupa buena parte del ancho y tapaba las velas de arriba. En escala
   automatica el precio empieza DEBAJO de ella (maximo 30% del panel); con mas de 3 indicadores y sin que la
   persona haya elegido, nace plegada ("N indicadores"). En pantallas anchas no cambia nada. */
const LG_ANGOSTO = 640;
let lgTop = 0.08;
function legendRoom(){
  if(hoverTime != null) return; // con el dedo encima cambian los numeros: no mover el grafico
  let t = 0.08;
  if(container.clientWidth <= LG_ANGOSTO){
    let h = 0; try { h = chart.panes()[0].getHeight(); } catch(e){}
    if(h > 120) t = Math.min(0.3, Math.max(0.08, (legendMain.offsetTop + legendMain.offsetHeight + 4) / h));
  }
  if(Math.abs(t - lgTop) < 0.012) return;
  lgTop = t;
  try { chart.priceScale(state.scaleOpts.left ? 'left' : 'right').applyOptions({ scaleMargins: { top: lgTop, bottom: 0.08 } }); } catch(e){}
}
const lgBtn = (act, title, icon, extra) => '<button type="button" data-act="' + act + '" title="' + title + '" aria-label="' + title + '"' + (extra || '') + '>' + icon + '</button>';
const lgBtns = (ind, edit) => '<span class="gp-lg-btns">' + lgBtn('hide', ind.hidden ? 'Mostrar' : 'Ocultar', ind.hidden ? ICON.eyeOff : ICON.eye, ' class="gp-lg-eye"') +
  (edit ? lgBtn('edit', 'Ajustes', ICON.gear) : '') + lgBtn('del', 'Quitar', ICON.x, ' class="gp-lg-del"') + '</span>';
function indLegendRow(s){
  const p = indicatorParams(s.ind), o = outOf(s.ind);
  const ws = WARM_TXT[warmState(s)]; // estado del calentamiento (calculando / parcial / historial insuficiente)
  const nt = (lastIndValues[s.ind.id] || {})._notice;
  const warmTag = (ws ? '<span class="gp-lg-warm" title="' + ws[1] + '">' + ws[0] + '</span>' : '') + (nt ? '<span class="gp-lg-warm gp-lg-notice" title="' + escapeHtml(nt) + '">' + escapeHtml(nt) + '</span>' : '');
  const args = !o.args ? '' : s.def.legendText ? s.def.legendText(p) : s.def.params.filter(pp => s.def.legendArgs ? s.def.legendArgs.includes(pp.key) : pp.tab !== 'style' && pp.type !== 'bool' && pp.type !== 'color')
    .map(pp => pp.type === 'select' ? ((pp.options.find(o => o[0] === p[pp.key]) || [, p[pp.key]])[1]).replace(/ \(.*\)$/, '') : p[pp.key]).join(', ');
  const out = lastIndValues[s.ind.id] || {};
  const fmtV = (v, pl) => v == null || !isFinite(v) ? '—' : o.prec !== 'def' ? (+v).toFixed(+o.prec) : pl.big ? fmtVol(v) : pl.fmt ? pl.fmt(v) : fmtIndic(v);
  const vals = !o.vals ? '' : plotsOf(s.def, p).filter(pl => pl.legend !== false && (!pl.show || p[pl.show]) && plotStyle(s.ind, pl.key).on).map(pl => '<span class="gp-lg-v" style="color:' + lgColor(plotColor(s.ind, pl, p)) + '">' + (pl.label ? '<i class="gp-lg-lbl">' + pl.label + '</i>' : '') + fmtV(valueAt(out[pl.key], hoverTime), pl) + '</span>').join('');
  const btns = lgBtns(s.ind, true);
  const head = '<div class="gp-lg-row' + (s.ind.hidden || !tfVisible(s.def, p, s.ind) ? ' is-off' : '') + (s.ind.hidden ? ' is-hidden' : '') + (s.def.lines ? ' gp-lg-multi' : '') + lgOpenCls(s.ind.id) + '" data-ind="' + s.ind.id + '">' +
    '<span class="gp-lg-name"><b>' + s.def.short + '</b>' + (args ? '<span class="gp-lg-args">' + args + '</span>' : '') + warmTag + '</span>';
  // varias medias: los botones van junto al nombre y los valores debajo/al lado, sin salirse de la pantalla
  return s.def.lines ? head + btns + '<span class="gp-lg-vals">' + vals + '</span></div>' : head + '<span class="gp-lg-vals">' + vals + '</span>' + btns + '</div>';
}
function renderLegend(){
  if(!symInfo) return;
  const b = barAt(hoverTime);
  let html = '<div class="gp-lg-top"><b>' + escapeHtml(shortLabel(symInfo.id)) + '</b><span class="gp-lg-dim">' + tfLabel(state.tf) + '</span><span class="gp-lg-dim">' + EX_LABEL[symInfo.ex] + '</span>' + (esForma() && caja ? '<button type="button" class="gp-lg-forma" data-act="forma" title="Tamaño y ajustes de ' + TIPOS.nombre(state.type) + '">' + formaTxt() + '</button>' : '') + '</div>';
  const volInd = state.indicators.find(i => i.type === 'vol');
  if(b){
    // como TradingView: cambio contra el cierre de la vela anterior, con el color de la vela
    const bi = bars.indexOf(b), prevC = bi > 0 ? bars[bi - 1].close : b.open, ch = b.close - prevC;
    const cs0 = chartStyle(), st = ' style="color:' + (ch >= 0 ? cs0.upBody : cs0.dnBody === CANDLE_DN ? '#6f95c9' : cs0.dnBody) + '"';
    // el volumen de la vela va en su propia fila "Volumen" (si esta); si no, aqui como antes
    html += '<div class="gp-lg-ohlc"><i>O</i><span' + st + '>' + fmt(b.open) + '</span><i>H</i><span' + st + '>' + fmt(b.high) +
      '</span><i>L</i><span' + st + '>' + fmt(b.low) + '</span><i>C</i><span' + st + '>' + fmt(b.close) + '</span><span class="gp-lg-chg"' + st + '>' +
      (ch >= 0 ? '+' : '') + (ch / prevC * 100).toFixed(2) + '%</span>' + (volSeries && !volInd ? '<i>Vol</i><span>' + fmtVol(b.volume) + '</span>' : '') + '</div>';
  }
  const mainRows = indSeries.filter(s => s.pane === 0);
  const nRows = mainRows.length + (volInd ? 1 : 0);
  if(lgFoldPref === null && nRows > 3 && container.clientWidth <= LG_ANGOSTO) lgFolded = true;
  if(!lgFolded){
    if(volInd) html += '<div class="gp-lg-row' + (volInd.hidden ? ' is-off is-hidden' : '') + lgOpenCls(volInd.id) + '" data-ind="' + volInd.id + '"><span class="gp-lg-name"><b>Volumen</b></span>' +
      (b && volSeries ? '<span class="gp-lg-vals"><span class="gp-lg-v">' + fmtVol(b.volume) + '</span></span>' : '') + lgBtns(volInd, false) + '</div>';
    mainRows.forEach(s => { html += indLegendRow(s); });
  }
  // "Mis operaciones" (Bitacora): dice que son esas entradas y salidas; su ojo va siempre a la vista y no se pliega con los indicadores
  const ops = !replay && window.GPOperaciones ? window.GPOperaciones.leyenda() : null;
  if(ops){ const t = (ops.on ? 'Ocultar' : 'Mostrar') + ' mis operaciones'; html += '<div class="gp-lg-row gp-lg-ops' + (ops.on ? '' : ' is-off is-hidden') + '"><span class="gp-lg-name" title="Tus operaciones de la Bitácora en esta moneda: ' + ops.n + '"><b>Mis operaciones</b></span><span class="gp-lg-btns">' + lgBtn('ops', t, ops.on ? ICON.eye : ICON.eyeOff, ' class="gp-lg-eye" aria-pressed="' + ops.on + '"') + '</span></div>'; }
  if(nRows) html += lgFolded
    ? '<button type="button" class="gp-lg-fold is-folded" data-act="fold" title="Mostrar indicadores" aria-label="Mostrar indicadores">' + ICON.chevDown + '<span>' + nRows + ' indicador' + (nRows === 1 ? '' : 'es') + '</span></button>'
    : '<button type="button" class="gp-lg-fold" data-act="fold" title="Ocultar indicadores" aria-label="Ocultar indicadores">' + ICON.chevUp + '</button>';
  legendMain.innerHTML = html;
  // con la escala de precio a la izquierda, la leyenda se corre para no taparla
  let lw = 0; if(state.scaleOpts.left){ try { lw = chart.priceScale('left').width(); } catch(e){} }
  legendMain.style.left = (lw + 8) + 'px';
  // la leyenda nunca se mete debajo de la escala de precio de la derecha (en celular la tapaba)
  let rw = 0; if(state.scaleOpts.right !== false){ try { rw = chart.priceScale('right').width(); } catch(e){} }
  const lgMax = rw ? 'calc(100% - ' + (lw + rw + 16) + 'px)' : '';
  legendMain.style.maxWidth = lgMax;
  legendRoom();
  // leyendas de los paneles de abajo (RSI, MACD...)
  const host = $('#gpPaneLegends');
  const cRect = container.getBoundingClientRect();
  const panes = chart.panes();
  host.innerHTML = indSeries.filter(s => s.pane > 0).map(s => {
    const el = panes[s.pane] && panes[s.pane].getHTMLElement();
    const top = el ? el.getBoundingClientRect().top - cRect.top + 4 : 0;
    return '<div class="gp-legend gp-legend-pane" style="top:' + top + 'px;left:' + (lw + 8) + 'px' + (lgMax ? ';max-width:' + lgMax : '') + '">' + indLegendRow(s) + '</div>';
  }).join('');
}
function onLegendClick(e){
  const btn = e.target.closest('button[data-act]');
  if(btn && btn.dataset.act === 'fold'){
    lgFolded = !lgFolded; lgOpen = null;
    lgFoldPref = lgFolded ? '1' : '0';
    try { localStorage.setItem(LG_FOLD_KEY, lgFoldPref); } catch(e2){}
    renderLegend(); return;
  }
  if(btn && btn.dataset.act === 'forma'){ openFormaSettings(); return; }
  if(btn && btn.dataset.act === 'ops'){ window.GPOperaciones.enciende(); return; }
  if(!btn){ // tactil: tocar la fila muestra u oculta sus botones
    const r = e.target.closest('.gp-lg-row[data-ind]');
    if(r && LG_TOUCH.matches){ lgOpen = lgOpen === r.dataset.ind ? null : r.dataset.ind; renderLegend(); }
    return;
  }
  const row = btn.closest('[data-ind]');
  const ind = row && state.indicators.find(i => i.id === row.dataset.ind);
  if(!ind) return;
  const act = btn.dataset.act;
  if(act === 'del'){ state.indicators = state.indicators.filter(i => i !== ind); saveState(); rebuildIndicators(); }
  else if(act === 'hide'){ ind.hidden = !ind.hidden; saveState(); rebuildIndicators(); }
  else if(act === 'edit') openIndicatorSettings(ind);
}
legendMain.addEventListener('click', onLegendClick);
// tactil: tocar fuera de la leyenda vuelve a esconder los botones
document.addEventListener('pointerdown', e => { if(lgOpen && !e.target.closest('.gp-lg-row, .gp-lg-fold')){ lgOpen = null; renderLegend(); } }, true);
$('#gpPaneLegends').addEventListener('click', onLegendClick);

chart.subscribeCrosshairMove(param => {
  hoverTime = param && param.time != null ? param.time : null;
  renderLegend();
});

/* ------------------------------ carga de velas ------------------------------ */
const overlay = $('#gpOverlay');
function showOverlay(msg, isError, retry){
  if(!msg){ overlay.hidden = true; return; }
  overlay.hidden = false;
  overlay.className = 'gp-overlay' + (isError ? ' is-error' : '');
  overlay.innerHTML = (isError ? '' : '<span class="gp-spin"></span>') + '<span>' + msg + '</span>' +
    (isError || retry ? '<button class="gp-retry" type="button">Reintentar</button>' : '');
  const rb = overlay.querySelector('.gp-retry');
  if(rb) rb.addEventListener('click', () => loadSymbol());
}
function friendlyError(err, ex){
  if(err && err.lento) return EX_LABEL[ex] + ' no contestó a tiempo. Puede ser tu conexión o el exchange: vuelve a intentar o prueba el mismo par en otro exchange (toca el nombre arriba).';
  if(err.status === 451 || err.status === 403 || err instanceof TypeError)
    return EX_LABEL[ex] + ' no responde desde tu país o red. Prueba el mismo par en otro exchange (toca el nombre arriba y elige otra fuente).';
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
/* velas de segundos: una de 30 s junta 30 de 1 s. Los exchanges que dan pocas por pedido (OKX: 100) se cargan de a menos */
const topeSeg = () => symInfo && pageOf(symInfo.adapter, Date.now()) <= 100 ? 4000 : 7000;
function initialCount(info){
  info = info || tfInfo;
  // ~300 velas en pantalla + el calentamiento de los indicadores (C3), en velas nativas
  const n = Math.max(400, 500 * info.factor, (warmNeed() + 300) * info.factor, esForma() ? Math.min(3000, 2500 * info.factor) : 0); // un bloque de Renko junta varias velas
  return Math.min(info.ms < 6e4 ? topeSeg() : 3000 + WARM_CAP, n);
}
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
  saveBars();
  while(barCache.size > 16) barCache.delete(barCache.keys().next().value);
}
/* D8 (dic-2026): las velas CERRADAS que llegaron por REST se guardan en este navegador (localStorage) solo
   para los exchanges que pasan por el Worker de Cloudflare (Bitunix y Bybit en modo Worker), que tiene
   limite diario. Al volver a abrir el mismo par/temporalidad solo se piden las velas que faltan desde la
   ultima guardada. Las que vinieron del WebSocket no se guardan (se vuelven a pedir por REST, que es la
   fuente oficial). Maximo 12 pares, 1500 velas cada uno, y se descartan a los 7 dias. */
const PC_KEY = 'skc-gp-velas', PC_MAX = 12, PC_BARS = 1500, PC_AGE = 7 * 864e5;
function pcAll(){ try { return JSON.parse(localStorage.getItem(PC_KEY) || '{}') || {}; } catch(e){ return {}; } }
function pcSave(){
  if(!symInfo || !loadedKey || !viaWorker(symInfo.adapter) || baseBars.length < 2) return;
  // solo velas cerradas que vinieron por REST: las anteriores a la primera del WebSocket y a la ultima (en curso)
  const lim = Math.min(liveSince == null ? Infinity : liveSince, baseBars[baseBars.length - 1].time);
  const list = baseBars.filter(b => b.time < lim).slice(-PC_BARS);
  if(list.length < 50) return;
  const all = pcAll();
  all[loadedKey] = { at: Date.now(), end: historyEnd === 'market' && list[0].time === baseBars[0].time ? 1 : 0,
    b: list.map(b => [b.time, b.open, b.high, b.low, b.close, b.volume]) };
  const keys = Object.keys(all).sort((a, b) => all[b].at - all[a].at);
  keys.slice(PC_MAX).forEach(k => delete all[k]);
  try { localStorage.setItem(PC_KEY, JSON.stringify(all)); }
  catch(e){ try { delete all[keys[keys.length - 1]]; localStorage.setItem(PC_KEY, JSON.stringify(all)); } catch(e2){} }
}
async function pcRestore(parsed, key, token){
  if(!viaWorker(parsed.adapter)) return null;
  const all = pcAll(), e = all[key];
  if(!e || !e.b || Date.now() - e.at > PC_AGE) return null;
  const old = e.b.map(a => ({ time: a[0], open: a[1], high: a[2], low: a[3], close: a[4], volume: a[5] }));
  const lastT = old[old.length - 1].time, step = TF_MS[tfInfo.base];
  const missing = Math.ceil((window.GPDatos.serverNow() - lastT * 1000) / step) + 2;
  if(missing > 1000) return null; // demasiado viejo: carga normal
  const ad = parsed.adapter, ps = pageOf(ad, null);
  const fresh = await fetchBack(ad, parsed.sym, tfInfo.base, null, Math.ceil(missing / ps) * ps);
  if(token !== loadToken || !fresh.length) return null;
  if(fresh[0].time > lastT) return null; // no empalma: carga normal
  if(e.end) historyEnd = 'market', noMoreHistory = true;
  return old.filter(b => b.time < fresh[0].time).concat(fresh);
}
/* 22-dic-2026, velocidad: las velas CERRADAS de cualquier exchange tambien quedan en la memoria del navegador (IndexedDB,
   assets/js/rapido.js). Al volver a abrir un par, el grafico sale de una con ellas y enseguida se pone al dia. Mismas
   reglas que arriba: nada que venga del WebSocket ni la vela en curso; y si lo nuevo no repite exactamente las velas
   guardadas, se bota lo guardado y se carga todo otra vez. */
const RAP = window.SKCRapido;
let memTimer = null;
function memSave(){
  if(!symInfo || !loadedKey || replay || baseBars.length < 50 || TF_MS[tfInfo.base] > 6048e5 || /^(FX|CCAP|MACRO)$/.test(symInfo.ex)) return;
  const lim = Math.min(liveSince == null ? Infinity : liveSince, baseBars[baseBars.length - 1].time);
  RAP.guardaVelas(symInfo.id, tfInfo.base, baseBars.filter(b => b.time < lim).slice(-4000), historyEnd === 'market' && baseBars.length <= 4000);
}
const memSoon = () => { clearTimeout(memTimer); memTimer = setTimeout(memSave, 4000); };
async function memLoad(parsed){
  const step = TF_MS[tfInfo.base]; if(step > 6048e5 || /^(FX|CCAP|MACRO)$/.test(parsed.ex)) return null;
  const g = await RAP.velas(parsed.id, tfInfo.base); if(!g || g.velas.length < 60) return null;
  const faltan = Math.ceil((window.GPDatos.serverNow() - g.velas[g.velas.length - 1].time * 1000) / step) + 3;
  return faltan <= Math.min(1000, pageOf(parsed.adapter, null)) ? { bars: g.velas.slice(-Math.max(4000, initialCount())), faltan } : null; // muy viejo: carga normal
}
const saveBars = () => { pcSave(); memSave(); };
document.addEventListener('visibilitychange', () => { if(document.hidden) saveBars(); });
window.addEventListener('pagehide', saveBars);
/* lo pesado que no hace falta para ver el grafico (listas de pares: varios MB) espera a las primeras velas o 2,5 s */
let yaPinto; const pintado = new Promise(ok => { yaPinto = ok; });
const trasPintar = fn => Promise.race([pintado, window.GPDatos.sleep(2500)]).then(fn);
/* D8: tamano de pagina del exchange (los pedidos se redondean a paginas completas: misma cantidad de
   consultas, mas velas por consulta) */
const pageOf = (ad, endMs) => (ad.pageLimit ? ad.pageLimit(endMs) : ad.maxLimit) || 200;
const firstPage = (adapter, info) => Math.min(initialCount(info), adapter.pageLimit ? adapter.pageLimit(null) : adapter.maxLimit);
function prefetchBars(id, tf){
  const parsed = parseSymbolId(id); if(!parsed) return;
  const info = parseTf(tf, parsed.adapter, parsed.sym); if(!info) return;
  const k = barKey(parsed.id, info.tf);
  if(k === loadedKey || barCache.has(k) || prefetches.has(k)) return;
  const pr = fetchBack(parsed.adapter, parsed.sym, info.base, null, firstPage(parsed.adapter, info));
  prefetches.set(k, pr);
  pr.catch(() => {}).finally(() => setTimeout(() => { if(prefetches.get(k) === pr) prefetches.delete(k); }, 15000));
}
const loadBar = $('#gpLoadBar');
function setLoading(on){ if(loadBar) loadBar.hidden = !on; }

let syncApplying = false; // el cambio viene de la sincronizacion (no se vuelve a avisar: sin bucles)
async function loadSymbol(){
  if(multiOn()){ // varios paneles: el par elegido (lista, buscador, alertas) se abre en el panel activo
    window.GPMulti.openInActive(state.symbol, state.tf);
    updateHeader(); if(typeof refreshDetail === 'function') refreshDetail(); renderWatchlist();
    return;
  }
  if(replay) stopReplay(true); // otro par / temporalidad: termina la reproduccion
  closeTradingView();
  rememberBars();
  const token = ++loadToken;
  if(unsubBars){ unsubBars(); unsubBars = null; }
  // una vela en vivo del grafico anterior que todavia no se pinto NO debe caer en el nuevo
  clearTimeout(liveTimer); liveTimer = null; pendingLive = null;
  const parsed = parseSymbolId(state.symbol) || parseSymbolId(DEFAULT_STATE.symbol);
  state.symbol = parsed.id;
  const enSeg = tfMsOf(state.tf) < 6e4 && state.tf !== '1M';
  tfInfo = parseTf(state.tf, parsed.adapter, parsed.sym) || (enSeg && parseTf('1m', parsed.adapter, parsed.sym)) || parseTf('1h', parsed.adapter, parsed.sym) || parseTf('1d', parsed.adapter, parsed.sym);
  if(enSeg && tfInfo.ms >= 6e4) toast((EX_LABEL[parsed.ex] || 'Este exchange') + ' no da velas de ' + tfNombre(state.tf) + ': se muestra en ' + tfLabel(tfInfo.tf) + '. Las tienen Binance (spot) y OKX; Gate, de 10 y 30 segundos.', 5500);
  chart.applyOptions({ timeScale: { secondsVisible: tfInfo.ms < 6e4 } }); caja = null;
  // datos que solo existen por dia (TOTAL3, CPI, PMI...): una temporalidad menor pasa a 1D y se avisa
  if(tfInfo.tf !== state.tf && TF_MS[state.tf] < TF_MS['1d'] && tfInfo.tf === '1d') toast('Este gráfico solo tiene datos diarios: se muestra en 1D (también sirven 1Sem y 1M).', 4500);
  state.tf = tfInfo.tf;
  saveState();
  if(!EMBED && !VISITA) history.replaceState(null, '', location.pathname + '?s=' + encodeURIComponent(state.symbol) + '&tf=' + encodeURIComponent(state.tf));
  if(EMBED && HOST && !syncApplying && performance.now() - lastUserInput < 4000){ try { HOST.changed(PANEL, state.symbol, state.tf); } catch(e){} }
  symInfo = { ...parsed, meta: symMeta(parsed.id) };
  if(!symInfo.meta){ // lista de pares aun sin cargar: al llegar, decimales reales y nombre
    const si = symInfo;
    trasPintar(() => loadSymbols(parsed.ex)).then(() => { if(symInfo === si && !si.meta){ si.meta = symMeta(parsed.id); if(si.meta){ applySymbolPrec(); updateHeader(); if(typeof renderDetail === 'function') renderDetail(); } } });
  }
  updateHeader();
  if(typeof refreshDetail === 'function') refreshDetail();
  showOverlay(null);
  setLoading(true);
  noMoreHistory = false; historyEnd = null;
  barMeta.clear(); recheckCount.clear(); liveSince = null; lastSparseCheck = 0; lastLiveBar = null; lastLiveMsg = Date.now();
  resetHistoryRetry(); clearTimeout(resyncTimer); clearTimeout(verifyTimer); clearTimeout(closeWatch); closeWatchFor = null; resyncFails = 0;
  const key = barKey(parsed.id, tfInfo.tf);
  // si a los 6 s no hay nada en pantalla se dice que pasa (antes se quedaba vacio sin explicacion)
  const lento = setTimeout(() => { if(token === loadToken && loadedKey !== key) showOverlay(EX_LABEL[parsed.ex] + ' está tardando en responder. Seguimos intentando…', false, true); }, 6000);
  const show = nb => {
    // D5: la semana nativa de este exchange no empieza el lunes -> se arma desde velas diarias
    if(tfInfo.base === '1w' && tfInfo.factor === 1 && nb.length && new Date(nb[nb.length - 1].time * 1000).getUTCDay() !== 1){
      NON_MONDAY.add(parsed.adapter.id);
      try { localStorage.setItem('skc-gp-semana', JSON.stringify([...NON_MONDAY])); } catch(e){}
      throw { semana: true };
    }
    baseBars = nb; loadedKey = key;
    clearTimeout(lento); showOverlay(null); yaPinto(); RAP.listo();
    precExact = !!(symInfo.meta && isFinite(symInfo.meta.prec));
    prec = precExact ? Math.max(0, symInfo.meta.prec) : precGuess(nb[nb.length - 1].close);
    bars = buildBars();
    createMainSeries();
    mainSeries.setData(seriesData());
    rebuildIndicators();
    if(window.gpDraw) window.gpDraw.setDrawings(loadDrawings());
    if(window.GPPanel) window.GPPanel.onSymbol();
    verFinal();
    autoScaleAll(); // otra temporalidad u otro par: el grafico queda ajustado a la pantalla (como tocar la A)
    requestAnimationFrame(() => requestAnimationFrame(placeScaleBtns));
  };
  try {
    let cached = barCache.get(key), pide = 200, mem = null;
    if(!cached && !prefetches.has(key)){
      mem = await memLoad(parsed); if(token !== loadToken) return;
      if(mem){ cached = mem.bars; pide = Math.max(200, mem.faltan); }
    }
    if(cached){
      show(cached.slice());
      renderLegend();
      // ponerse al dia: solo la ultima pagina
      const fresh = await parsed.adapter.getBars(parsed.sym, tfInfo.base, null, Math.min(pide, parsed.adapter.maxLimit || 200));
      if(token !== loadToken) return;
      if(mem && fresh.length && !RAP.empalma(mem.bars, fresh)) show(fresh); // lo guardado no cuadra: se empieza de nuevo
      else if(fresh.length){
        const f0 = fresh[0].time, cl = baseBars[baseBars.length - 1].time;
        baseBars = f0 <= cl ? baseBars.filter(b => b.time < f0).concat(fresh) : fresh; // si hay un hueco, se empieza de nuevo
        bars = buildBars();
        if(f0 > cl) show(baseBars); else { mainSeries.setData(seriesData()); updateIndicatorData(true); if(window.gpDraw) window.gpDraw.refresh(); }
      }
    } else {
      const pf = prefetches.get(key); prefetches.delete(key);
      let nb = pf ? await pf.catch(() => null) : null;
      // D8: velas cerradas guardadas en este navegador de una visita anterior: solo se piden las que faltan
      if(!nb || !nb.length) nb = await pcRestore(parsed, key, token);
      if(token !== loadToken) return;
      if(!nb || !nb.length) nb = await fetchBack(parsed.adapter, parsed.sym, tfInfo.base, null, firstPage(parsed.adapter, tfInfo));
      if(token !== loadToken) return;
      if(!nb.length) throw new Error('el exchange no devolvió velas');
      show(nb);
    }
    clearTimeout(lento);
    setLoading(false);
    subscribeLive(parsed, token);
    loadPerpInfo();
    fillHistory(token).then(() => { if(token === loadToken) memSoon(); });
  } catch(err){
    clearTimeout(lento);
    if(token !== loadToken) return;
    if(err && err.semana){ loadSymbol(); return; }
    setLoading(false);
    console.warn('[Grafico Pro]', err);
    if(loadedKey === key && bars.length){ toast('No se pudieron actualizar las velas. Reintentando…'); subscribeLive(parsed, token); }
    else { loadedKey = null; showOverlay(friendlyError(err, parsed.ex), true); }
  }
  renderLegend();
}
const VENTANA = { pnf: 60, kagi: 80, renko: 110, lb: 110 };
const verFinal = () => { const n = VENTANA[state.type] || 150; chart.timeScale().setVisibleLogicalRange({ from: Math.max(bars.length < n ? bars.length - n : 0, bars.length - n), to: bars.length + (n < 100 ? 5 : 8) }); };
/* completa el historial inicial por detras, sin bloquear el grafico */
async function fillHistory(token){
  if(fillingToken === token) return;
  fillingToken = token;
  try { await fillHistoryRun(token); } finally { if(fillingToken === token){ fillingToken = null; if(token === loadToken && hoverTime == null) renderLegend(); } }
}
async function fillHistoryRun(token){
  const want = initialCount();
  for(let i = 0; i < 16 && token === loadToken && !noMoreHistory && (baseBars.length < want || faltaBloques()); i++){
    await window.GPDatos.sleep(250);
    if(token !== loadToken) return;
    if(loadingOlder){ i--; continue; }
    if(historyFails){ // fallo pasajero: esperar su reintento en vez de insistir
      await window.GPDatos.sleep(Math.max(0, historyRetryAt - Date.now()) + 50);
      if(token !== loadToken || loadingOlder) { i--; continue; }
    }
    await loadOlder(baseBars.length < want ? want - baseBars.length : 2000);
  }
}

let pendingLive = null, liveTimer = null;
/* D3 (dic-2026): PRECEDENCIA entre WebSocket y REST. Por cada vela reciente se guarda de donde vino el
   dato, si el exchange ya la CONFIRMO cerrada (Binance k.x, Bybit confirm, OKX confirm, Gate "w" y la
   columna "cerrada" de su REST) y la hora del servidor del ultimo mensaje.
   - Vela en curso: un mensaje con hora de servidor ANTERIOR al ultimo aplicado se descarta (atrasado).
     Solo si el exchange no manda hora: dentro de una misma vela el volumen no puede bajar.
   - Vela confirmada cerrada por el exchange: ningun mensaje la cambia; la REST solo si tambien viene
     confirmada.
   - Vela cerrada sin confirmacion (exchanges sin esa marca): la REST la reemplaza si trae al menos el
     mismo volumen. Si trae MENOS (respuesta atrasada/provisional) se conserva lo que habia y se vuelve
     a preguntar una sola vez unos segundos despues.
   - Hueco (vela que no estaba): la REST siempre la pone. */
const barMeta = new Map(); // hora -> { src: 'ws'|'rest', final, ts, vol }
const cleanBar = b => ({ time: b.time, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume });
function setMeta(t, m){
  barMeta.set(t, m);
  if(barMeta.size > 80){ const cut = baseBars.length > 40 ? baseBars[baseBars.length - 40].time : 0; barMeta.forEach((_, k) => { if(k < cut) barMeta.delete(k); }); }
}
const volLess = (a, b) => a < b * (1 - 1e-9) - 1e-12;
/* el mensaje a es mas VIEJO que b (misma vela)? */
function olderMsg(a, b){ return a.ts && b.ts ? a.ts < b.ts : (!a.ts && !b.ts && volLess(a.volume, b.volume)); }
let liveSince = null, lastLiveMsg = 0, lastLiveBar = null, lastMuteReset = 0; // primera vela que llego por WebSocket en esta carga (las anteriores son de REST)
function subscribeLive(parsed, token){
  const lastNative = baseBars[baseBars.length - 1];
  armCloseWatch();
  unsubBars = parsed.adapter.subscribeBars(parsed.sym, tfInfo.base, lastNative, bar => {
    if(token !== loadToken) return;
    // C2 (dic-2026): si lo pendiente es de OTRA vela (la que acaba de cerrar), se aplica YA antes de
    // guardar la nueva; si no, el ultimo dato de la vela que cierra se perdia (como mucho 200 ms)
    if(pendingLive && pendingLive.bar.time !== bar.time){
      if(bar.time < pendingLive.bar.time) return; // mensaje de una vela anterior a la pendiente: atrasado
      clearTimeout(liveTimer); liveTimer = null; applyLive();
    } else if(pendingLive && olderMsg(bar, pendingLive.bar)) return; // D3: atrasado respecto al pendiente
    pendingLive = { bar, token }; lastLiveMsg = Date.now(); lastLiveBar = bar;
    if(!liveTimer) liveTimer = setTimeout(applyLive, 200); // como mucho 5 repintadas por segundo
  });
}
function applyLive(){
  liveTimer = null;
  if(replay){ pendingLive = null; return; }
  const p = pendingLive; pendingLive = null;
  if(!p || p.token !== loadToken || !mainSeries) return;
  const raw = p.bar, bar = cleanBar(raw);
  const last = baseBars[baseBars.length - 1];
  if(last && bar.time < last.time) return;
  if(last && bar.time === last.time){
    const m = barMeta.get(bar.time);
    if(m){
      if(m.final && !raw.final) return; // D3: el exchange ya la confirmo cerrada: no se toca
      if(raw.ts && m.ts && raw.ts < m.ts) return; // mensaje atrasado
      if(!raw.ts && m.src === 'ws' && volLess(bar.volume, m.vol)) return; // sin hora del servidor: el volumen no baja
    }
  }
  setMeta(bar.time, { src: 'ws', final: !!raw.final, ts: raw.ts || 0, vol: bar.volume });
  if(liveSince == null) liveSince = bar.time;
  // C1: llego una vela que no es la siguiente (se saltaron velas: socket caido, pestana dormida...)
  // R4: en exchanges que NO publican velas sin operaciones (Coinbase) un salto es normal: se revisa como mucho cada 5 min
  if(last && bar.time > last.time && bar.time * 1000 > nextBarStart(last.time * 1000, tfInfo.base)){
    if((!symInfo.adapter.sparse && tfInfo.ms >= 6e4) || Date.now() - lastSparseCheck > (tfInfo.ms < 6e4 ? 20000 : 300000)){ lastSparseCheck = Date.now(); scheduleResync('hueco'); }
  }
  if(last && bar.time === last.time) baseBars[baseBars.length - 1] = bar; else baseBars.push(bar);
  const L = srcBars, tope = L.length ? L[L.length - 1].time : -Infinity;
  if(tfInfo.factor > 1){
    const bucket = bucketOf(bar.time, tfInfo.ms); let d = baseBars.length; while(d > 0 && baseBars[d - 1].time >= bucket) d--;
    const inBucket = aggregate(baseBars.slice(d), tfInfo.ms)[0];
    if(tope < bucket) L.push(inBucket); else L[L.length - 1] = inBucket;
  } else if(tope < bar.time) L.push({ ...bar }); else L[L.length - 1] = { ...bar };
  // C2: al empezar una vela nueva nativa, revisar por REST la que acaba de cerrar
  if(last && bar.time > last.time){ scheduleVerifyClosed(); armCloseWatch(); }
  if(esForma()){ // piezas armadas: si no nacio ninguna, solo se mueve la ultima; si nacio, se repinta
    const antes = bars; bars = arma();
    const u = bars.length - 1, igual = antes.length === bars.length && antes[u].time === bars[u].time && (u < 1 || (antes[u - 1].close === bars[u - 1].close && antes[u - 1].time === bars[u - 1].time));
    if(igual) mainSeries.update(seriesData()[u]); else mainSeries.setData(seriesData());
    updateIndicatorData(!igual);
  } else {
    if(bars !== srcBars) bars = srcBars;
    const data = state.type === 'ha' ? heikinAshi(bars.slice(-300)) : seriesData().slice(-1);
    mainSeries.update(data[data.length - 1]);
    updateIndicatorData(false);
  }
  ajustaBase();
  if(hoverTime == null) renderLegend();
  updateWatchPrice(symInfo.ex, symInfo.sym, bar.close);
  paintDetailPrice();
  document.title = fmt(bar.close) + ' ' + shortLabel(symInfo.id) + ' · Gráfico Pro – SkillCash';
}

/* ------------------------------ C1/C2 (dic-2026): recuperar velas perdidas ------------------------------
   El WebSocket solo manda la vela EN CURSO: si estuvo caido (internet, celular dormido, pestana en
   segundo plano) las velas de ese rato nunca llegan. Se recuperan por REST:
   - cuando una conexion se reabre (evento 'gp:ws-reabierto' de datos.js),
   - al volver a la pestana despues de estar oculta mas de 5 s, y al volver internet,
   - cuando llega una vela que no es la siguiente (hueco).
   Las velas REST mandan para las cerradas; la vela en curso del WebSocket se conserva si es mas nueva.
   Ademas, al cerrar cada vela se revisa por REST (2,5 s despues) para que su OHLCV quede igual al del
   exchange (solo exchanges directos: los que van por el Worker tienen limite diario de pedidos). */
let resyncTimer = null, resyncBusy = false, resyncFails = 0, verifyTimer = null, lastVerify = 0, lastSparseCheck = 0;
const recheckCount = new Map();
/* D3: la REST trajo una vela cerrada con MENOS datos que la que ya habia: se vuelve a preguntar (2 veces max por vela) */
function scheduleRecheck(t){
  const n = (recheckCount.get(t) || 0) + 1; if(n > 2) return;
  recheckCount.set(t, n); if(recheckCount.size > 50) recheckCount.delete(recheckCount.keys().next().value);
  scheduleResync('revision', 5000 * n);
}
function scheduleResync(reason, delay){
  clearTimeout(resyncTimer);
  resyncTimer = setTimeout(() => resyncLive(reason), delay == null ? 600 : delay);
}
function viaWorker(adapter){ return adapter.id === 'BITUNIX' || ((adapter.id === 'BYBIT' || adapter.id === 'BYBITS') && window.GPDatos.bybitMode && window.GPDatos.bybitMode() === 'worker'); }
/* une velas REST recientes (ascendentes) con las que hay, con la precedencia de D3.
   Devuelve { ok:false } si no se pudo empalmar (hueco sin cubrir) o { ok:true, changed } */
function mergeRecent(fresh){
  if(!fresh.length || !baseBars.length) return { ok: true, changed: false };
  const f0 = fresh[0].time, cur = baseBars[baseBars.length - 1], fl = fresh[fresh.length - 1];
  // si lo REST empieza despues de la ultima vela conocida + 1, queda un hueco sin cubrir
  if(f0 * 1000 > nextBarStart(cur.time * 1000, tfInfo.base)) return { ok: false };
  const old = new Map();
  for(let i = baseBars.length - 1; i >= 0 && baseBars[i].time >= f0; i--) old.set(baseBars[i].time, baseBars[i]);
  let recheck = null;
  const chosen = fresh.map(f => {
    const o = old.get(f.time), m = barMeta.get(f.time), fb = cleanBar(f);
    const take = () => { setMeta(f.time, { src: 'rest', final: !!f.final, ts: m ? m.ts : 0, vol: fb.volume }); return fb; };
    if(!o || f.final) return take();
    if(m && m.final) return o; // el exchange ya la habia confirmado cerrada por WebSocket
    if(!volLess(fb.volume, o.volume)) return take();
    if(f.time < cur.time) recheck = f.time; // cerrada y la REST trae menos: atrasada o provisional
    return o;
  });
  const merged = baseBars.filter(b => b.time < f0).concat(chosen);
  if(cur.time > fl.time) merged.push(cur); // la vela en curso del WebSocket (la REST de algunos exchanges solo trae cerradas)
  if(recheck != null) scheduleRecheck(recheck);
  const changed = merged.length !== baseBars.length || merged.some((b, i) => { const o = baseBars[i];
    return !o || o.time !== b.time || o.open !== b.open || o.high !== b.high || o.low !== b.low || o.close !== b.close || o.volume !== b.volume; });
  if(!changed) return { ok: true, changed: false };
  baseBars = merged;
  bars = buildBars();
  mainSeries.setData(seriesData());
  updateIndicatorData(true);
  if(window.gpDraw) window.gpDraw.refresh();
  if(hoverTime == null) renderLegend();
  // R3: el armador de velas por operaciones (Coinbase) sigue desde la vela corregida
  if(unsubBars && unsubBars.rebase) unsubBars.rebase(baseBars[baseBars.length - 1]);
  return { ok: true, changed: true };
}
async function resyncLive(reason){
  if(!symInfo || !baseBars.length || !mainSeries) return;
  if(resyncBusy || loadingOlder){ scheduleResync(reason, 1000); return; }
  const token = loadToken, ad = symInfo.adapter, sym = symInfo.sym, base = tfInfo.base;
  const last = baseBars[baseBars.length - 1];
  const missing = Math.ceil((window.GPDatos.serverNow() - last.time * 1000) / TF_MS[base]) + 2; // D10: hora del exchange
  if(missing > 5000){ loadSymbol(); return; } // demasiado tiempo afuera: se recarga entero
  const pageMax = ad.pageLimit ? ad.pageLimit(null) : ad.maxLimit;
  resyncBusy = true;
  try {
    const fresh = missing <= pageMax ? await ad.getBars(sym, base, null, Math.min(pageMax, Math.max(missing, 10)))
      : await fetchBack(ad, sym, base, null, missing);
    if(token !== loadToken) return;
    resyncFails = 0;
    const res = mergeRecent(fresh);
    armCloseWatch();
    if(!res.ok){ console.warn('[Grafico Pro] no se pudo empalmar (' + reason + '): se recarga'); loadSymbol(); return; }
    // D2: el canal estaba callado y la REST muestra que el mercado SI se movio: la suscripcion se perdio
    // aunque el socket responda el ping -> se reemplaza la conexion
    // (se compara con lo ultimo que mando el WebSocket, no con el grafico: el vigia del cierre pudo ya corregirlo)
    const fl = fresh[fresh.length - 1], lb = lastLiveBar;
    const wsBehind = !!fl && (!lb || fl.time > lb.time || (fl.time === lb.time && (fl.close !== lb.close || fl.volume !== lb.volume)));
    if(reason === 'canal mudo' && fl && wsBehind && Date.now() - lastLiveMsg > 45000 && Date.now() - lastMuteReset > 600000){
      lastMuteReset = Date.now(); console.warn('[Grafico Pro] canal sin datos pero el mercado se movio: se reconecta'); window.GPDatos.resetSockets(chartTag()); }
  } catch(e){
    if(token !== loadToken) return;
    console.warn('[Grafico Pro] recuperar velas (' + reason + ')', e);
    if(++resyncFails <= 5) scheduleResync(reason, Math.min(30000, 2000 * Math.pow(2, resyncFails - 1)));
  } finally { resyncBusy = false; }
}
function scheduleVerifyClosed(){
  if(!symInfo || viaWorker(symInfo.adapter) || document.hidden) return;
  if(Date.now() - lastVerify < 50000) return; // como mucho una vez por minuto (en 1m: cada vela)
  lastVerify = Date.now();
  clearTimeout(verifyTimer);
  verifyTimer = setTimeout(() => resyncLive('cierre'), 2500);
}
/* C2: vigia del cierre por reloj. Si la vela en curso ya debio cerrar y 6 s despues no llego ninguna
   vela nueva por el WebSocket (conexion abierta pero muda, suscripcion perdida...), se piden por REST.
   Una sola vez por vela (si el exchange tarda en publicar la nueva, no se repite en bucle). */
let closeWatch = null, closeWatchFor = null;
function armCloseWatch(){
  if(!symInfo || !baseBars.length || viaWorker(symInfo.adapter)) return;
  const lastT = baseBars[baseBars.length - 1].time;
  if(closeWatchFor === lastT) return;
  const wait = nextBarStart(lastT * 1000, tfInfo.base) - window.GPDatos.serverNow() + 6000; // D10: hora del exchange
  if(wait > 2e9) return; // setTimeout no admite esperas tan largas (velas mensuales): no hace falta
  clearTimeout(closeWatch); closeWatchFor = lastT;
  const token = loadToken;
  closeWatch = setTimeout(() => {
    if(token !== loadToken || document.hidden) return;
    const l = baseBars[baseBars.length - 1];
    if(l && l.time === lastT) scheduleResync('cierre sin datos', 0);
  }, Math.max(1000, wait));
}
/* D9: solo la conexion del exchange del grafico dispara la recuperacion (antes, reabrir el socket de otro
   exchange de la lista recargaba el grafico) */
const chartTag = () => !symInfo ? '' : /^OKX/.test(symInfo.ex) ? 'OKX' : /^CDC/.test(symInfo.ex) ? 'CDC' : symInfo.ex;
window.addEventListener('gp:ws-reabierto', e => { const t = e.detail && e.detail.tag; if(!t || t === chartTag()) scheduleResync('reconexion', 800); });
let lastMuteCheck = 0;
window.addEventListener('gp:canal-mudo', e => {
  if(!symInfo || !e.detail || e.detail.tag !== chartTag() || viaWorker(symInfo.adapter) || document.hidden) return; // por el Worker no se gasta: basta re-suscribir
  // solo el canal de VELAS del grafico, y solo si de verdad no llego nada en vivo (un ticker callado no cuenta)
  if(!(e.detail.keys || []).some(k => /candle|kline|ohlc/i.test(k)) || Date.now() - lastLiveMsg < 45000) return;
  if(Date.now() - lastMuteCheck < 120000) return;
  lastMuteCheck = Date.now(); scheduleResync('canal mudo', 3000); // tras la re-suscripcion (que trae la foto actual)
});
window.addEventListener('online', () => {
  if(!loadedKey && symInfo && !multiOn()){ loadSymbol(); return; } // volvio internet y el grafico no habia alcanzado a salir
  scheduleResync('online', 1500);
  // D1: volvio la red: el historial en pausa se reanuda ya (sin esperar los 5 minutos)
  if(historyFails >= 4){ historyRetryAt = 0; clearTimeout(historyTimer); historyTimer = setTimeout(() => { if(symInfo && !noMoreHistory && !loadingOlder && nearLeftEdge()) loadOlder(); }, 2500); }
});
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if(document.hidden){ hiddenAt = Date.now(); return; }
  if(hiddenAt && Date.now() - hiddenAt > 5000){ scheduleResync('pestana', 300); if(typeof loadPerpInfo === 'function') loadPerpInfo(); }
  hiddenAt = 0;
});

/* historial infinito: al acercarse al borde izquierdo se piden velas mas viejas */
chart.timeScale().subscribeVisibleLogicalRangeChange(range => {
  ajustaBase();
  if(!range || replay || loadingOlder || noMoreHistory || !bars.length || !symInfo) return;
  if(range.from > 40 || Date.now() < historyRetryAt) return;
  loadOlder();
});
/* C5 (dic-2026): un error PASAJERO (red, "muchas consultas", error del servidor) ya no corta el
   historial para siempre: se reintenta con espera creciente (2, 4, 8... hasta 60 s) mientras se
   siga mirando el borde izquierdo. Solo se da por terminado cuando el exchange responde bien pero
   sin velas, o con un error definitivo (400/404: "no hay datos tan viejos", 403/451: bloqueo). */
let historyRetryAt = 0, historyFails = 0, historyTimer = null;
function isTransient(e){
  if(!e) return true;
  if(e instanceof TypeError) return true; // fallo de red / CORS momentaneo
  if(e.status) return e.status === 408 || e.status === 425 || e.status === 429 || e.status >= 500;
  return true; // errores del exchange sin codigo HTTP (ej. "too frequent"): se reintentan
}
function nearLeftEdge(){ const r = chart.timeScale().getVisibleLogicalRange(); return !!r && r.from <= 40; }
function resetHistoryRetry(){ historyRetryAt = 0; historyFails = 0; clearTimeout(historyTimer); historyTimer = null; }
async function loadOlder(need){
  if(replay) return;
  const ad = symInfo.adapter, firstNative = baseBars[0];
  // D1: el exchange solo guarda las ultimas N velas (Gate: 10.000). Llegado ese punto no se pide mas: es el
  // limite del exchange, no un error de red (antes Gate respondia sin permiso CORS y se reintentaba sin fin)
  if(ad.historyDepth && (window.GPDatos.serverNow() - firstNative.time * 1000) / TF_MS[tfInfo.base] >= ad.historyDepth - 12){
    endHistory('limit'); updateIndicatorData(true); return;
  }
  loadingOlder = true;
  const token = loadToken;
  try {
    const endMs = firstNative.time * 1000, ps = pageOf(ad, endMs);
    const count = Math.ceil(Math.max(Math.min(300 * tfInfo.factor, tfInfo.ms < 6e4 ? topeSeg() / 2 : Infinity), need || 0) / ps) * ps; // D8: paginas completas
    const older = await fetchBack(ad, symInfo.sym, tfInfo.base, endMs, count);
    if(token !== loadToken) return;
    const fresh = older.filter(b => b.time < firstNative.time);
    // sin velas mas viejas: inicio real del par si el exchange entrega todo su historial; si no, su limite
    if(!fresh.length){ endHistory(ad.fullHistory ? 'market' : 'limit'); updateIndicatorData(true); if(hoverTime == null) renderLegend(); return; }
    if(historyFails >= 4) toast('Historial recuperado.');
    historyFails = 0; historyRetryAt = 0;
    const range = chart.timeScale().getVisibleLogicalRange();
    const before = bars.length, vistaT = esForma() && range ? bars[Math.max(0, Math.min(bars.length - 1, Math.round(range.to)))].time : null;
    baseBars = fresh.concat(baseBars);
    bars = buildBars();
    let added = bars.length - before;
    if(vistaT != null){ let k = bars.length - 1; while(k > 0 && bars[k].time > vistaT) k--; added = k - Math.max(0, Math.min(before - 1, Math.round(range.to))); } // en Renko y parecidos las piezas viejas pueden rearmarse: se sigue mirando la misma fecha
    mainSeries.setData(seriesData());
    updateIndicatorData(true);
    if(range) chart.timeScale().setVisibleLogicalRange({ from: range.from + added, to: range.to + added });
    if(window.gpDraw) window.gpDraw.refresh();
  } catch(e){
    if(token !== loadToken) return;
    console.warn('[Grafico Pro] historial', e);
    if(!isTransient(e)){ endHistory('limit'); updateIndicatorData(true); return; }
    historyFails++;
    // D1: tras 4 fallos seguidos se pausa 5 minutos (un solo aviso); 'online' o cambiar de par lo reanudan
    const wait = historyFails >= 4 ? 300000 : window.GPDatos.jitter(Math.min(60000, 2000 * Math.pow(2, historyFails - 1)));
    historyRetryAt = Date.now() + wait;
    if(historyFails === 4) toast('No se pudieron cargar velas más viejas. Se intentará de nuevo en unos minutos.');
    clearTimeout(historyTimer);
    historyTimer = setTimeout(() => { if(token === loadToken && !noMoreHistory && !loadingOlder && nearLeftEdge()) loadOlder(); }, wait);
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

/* ------------------------------ cuenta regresiva del cierre de la vela (dic-2026) ------------------------------
   Como TradingView: debajo de la etiqueta del ultimo precio, en la escala de precio, cuanto le falta a la
   vela en curso para cerrar. Mismo color que la etiqueta. Se ve solo si la etiqueta del ultimo precio esta
   encendida y el precio esta dentro de la pantalla. Es solo una capa HTML encima: no toca datos ni velas. */
const cdEl = document.createElement('div');
cdEl.className = 'gp-countdown'; cdEl.id = 'gpCountdown'; cdEl.hidden = true;
container.parentNode.appendChild(cdEl);
function barCloseMs(t){
  if(tfInfo.monthly || tfInfo.ms === TF_MS['1M']){ const d = new Date(t * 1000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1); }
  return t * 1000 + tfInfo.ms;
}
function fmtLeft(s){
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  if(d > 0) return d + 'd ' + pad(h) + 'h';
  if(h > 0) return pad(h) + ':' + pad(m) + ':' + pad(x);
  return pad(m) + ':' + pad(x);
}
function cdColor(p){
  const o = mainSeries.options();
  if(/^(line|linemark|step|hlc)$/.test(state.type)) return o.color;
  if(state.type === 'area') return o.lineColor;
  if(state.type === 'baseline') return p.value >= o.baseValue.price ? o.topLineColor : o.bottomLineColor;
  if(esForma()){ const c = chartStyle(); return bars[bars.length - 1].up ? c.upBody : c.dnBody; }
  if(p.color && p.color !== NONE) return p.color;
  if(p.borderColor && p.borderColor !== NONE) return p.borderColor;
  return p.close >= p.open ? (o.borderUpColor || o.upColor || CANDLE_UP) : (o.borderDownColor || o.downColor || CANDLE_DN);
}
function cdTextColor(c){
  const m = /^#([0-9a-f]{6})/i.exec(c || '');
  if(!m) return '#fff';
  const n = parseInt(m[1], 16), l = (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
  return l > 0.6 ? '#131722' : '#fff';
}
let cdLast = '';
function paintCountdown(){
  requestAnimationFrame(paintCountdown);
  let show = false, top = 0, w = 0, txt = '', bg = '', fg = '';
  try {
    if(mainSeries && bars.length && state.scaleOpts.lastLabel && !document.body.classList.contains('gp-tv-mode') && !(symInfo && symInfo.adapter.dataKind && symInfo.adapter.dataKind !== 'formula')){
      const d = mainSeries.data(), p = d[d.length - 1];
      const price = p ? (p.close != null ? p.close : p.value) : null;
      const y = price != null ? mainSeries.priceToCoordinate(price) : null;
      const h = chart.panes()[0].getHeight();
      w = chart.priceScale(scaleSide()).width();
      const left = Math.max(0, Math.floor((barCloseMs(srcBars[srcBars.length - 1].time) - Date.now()) / 1000));
      if(esForma()){ const c = cdColor(p); if(mainSeries.options().priceLineColor !== c) mainSeries.applyOptions({ priceLineColor: c }); } // la pieza en curso va clara, su etiqueta no
      if(y != null && w && y >= 0 && y <= h - 18){
        show = true; top = Math.round(y + 9); txt = fmtLeft(left);
        bg = cdColor(p); fg = cdTextColor(bg);
      }
    }
  } catch(e){}
  const key = show ? [top, w, txt, bg, state.scaleOpts.left ? 1 : 0].join('|') : '';
  if(key === cdLast) return;
  cdLast = key;
  cdEl.hidden = !show;
  if(!show) return;
  cdEl.style.top = top + 'px'; cdEl.style.width = w + 'px';
  cdEl.style.left = state.scaleOpts.left ? '0' : 'auto'; cdEl.style.right = state.scaleOpts.left ? 'auto' : '0';
  cdEl.style.background = bg; cdEl.style.color = fg;
  cdEl.textContent = txt;
}
requestAnimationFrame(paintCountdown);

/* ------------------------------ dibujos ------------------------------ */
function drawingsKey(){ return 'skc-gp-dibujos' + (PANEL > 1 ? '@p' + PANEL : '') + ':' + state.symbol; }
let misDibujos = new Set(), dibujosAfuera = false; // los que este grafico ya conoce / hay cambios de afuera esperando
function loadDrawings(){
  let L = []; if(VISITA) L = VISITA.dib[state.symbol] || []; else try { L = JSON.parse(localStorage.getItem(drawingsKey()) || '[]'); } catch(e){ L = []; }
  misDibujos = new Set((Array.isArray(L) ? L : []).map(d => d && d.id)); return L;
}
/* los dibujos de este par cambiaron afuera (otra pestana, u otro aparato a traves de la cuenta): se recogen cuando no se este dibujando */
function recogeDibujos(k){
  if(!window.gpDraw || VISITA || (k && k !== drawingsKey())) return;
  if(window.gpDraw.busy() || document.body.classList.contains('gp-modal-open')){ if(!dibujosAfuera){ dibujosAfuera = true; const t = setInterval(() => { if(!dibujosAfuera){ clearInterval(t); return; } if(!window.gpDraw.busy() && !document.body.classList.contains('gp-modal-open')){ clearInterval(t); recogeDibujos(); } }, 400); } return; }
  dibujosAfuera = false; window.gpDraw.setDrawings(loadDrawings(), true); updateToolbar(); if(gpDrawUI) gpDrawUI.refresh();
}
window.addEventListener('storage', e => { if(e.key && e.key === drawingsKey()) recogeDibujos(); });
const toolbar = $('#gpTools');
window.gpDraw = null;
/* fase 3 (dic-2026): barra flotante, menu, propiedades y deshacer de los dibujos (dibujos.js + dibujos-ui.js) */
let gpDrawUI = null;
const fmtTimeAxis = t => ZONA.texto(t, !!tfInfo && tfInfo.ms < 6e4);
const noteOnce = new Set(); // avisos que van una sola vez por sesion al centro de notificaciones
/* en que moneda se cuentan las ganancias de este grafico: '$', la otra moneda del par ("BTC") o null si no se opera (dominancia, tasas...) */
function moneyUnit(){
  if(!symInfo || EXCHANGES[symInfo.ex].dataKind) return null;
  const m = symMeta(symInfo.id), q = (m && m.quote) || (window.GPDatos.splitSym ? window.GPDatos.splitSym(parseSymbolId(symInfo.id).sym).quote : '') || 'USDT';
  return /^(USD|USDT|USDC|FDUSD|USDE|USDH|TUSD|BUSD|DAI|PYUSD|RLUSD)$/i.test(q) ? '$' : q;
}
function initDrawings(){
  window.gpDraw = GPDibujos.create({
    chart, series: mainSeries, container,
    getBars: () => bars,
    tfSec: () => tfInfo.ms / 1000,
    monthly: () => !!(tfInfo.monthly || tfInfo.ms === TF_MS['1M']), // velas mensuales = meses de calendario
    fmt,
    fmtTime: fmtTimeAxis,
    tick: () => priceFormat().minMove,
    isVisible: vis => !vis || tfVisible(null, null, { vis }),
    symbol: () => state.symbol,
    lastPrice: () => bars.length ? bars[bars.length - 1].close : 0,
    defaultStyle: type => window.GPDibujosUI ? window.GPDibujosUI.defaultStyle(type) : null,
    posCfg: () => state.posCfg || null, moneyUnit, baseCoin: () => symInfo ? baseOf(symInfo.id) : '',
    onChange(list){
      let ok = true;
      if(VISITA){ VISITA.dib[state.symbol] = list; updateToolbar(); if(gpDrawUI) gpDrawUI.refresh(); return true; } // grafico compartido: nada se guarda
      if(dibujosAfuera){ let d = []; try { d = JSON.parse(localStorage.getItem(drawingsKey()) || '[]'); } catch(e){} list = list.concat((Array.isArray(d) ? d : []).filter(x => x && !misDibujos.has(x.id) && !list.some(y => y && y.id === x.id))); } // lo que llego mientras se dibujaba no se pisa
      try { localStorage.setItem(drawingsKey(), JSON.stringify(list)); misDibujos = new Set(list.map(d => d && d.id)); if(window.GPNube) window.GPNube.cambio(); }
      catch(e){ ok = false; } // no se borra nada para hacer espacio: el cambio queda en pantalla, pero sin guardar
      if(!ok && window.GPPanel && !noteOnce.has('space')){ noteOnce.add('space'); window.GPPanel.notify('system', 'El navegador no tiene más espacio', 'No se pudo guardar un cambio de los dibujos de ' + shortLabel(state.symbol) + '. Borra dibujos que no uses o datos del sitio.'); }
      if(!ok) toast('⚠ No se pudo guardar el último cambio de los dibujos: el navegador no tiene más espacio. Se ve en pantalla, pero se perderá al recargar. Borra dibujos que no uses (o datos del sitio) y vuelve a intentarlo.', 10000);
      updateToolbar(); if(gpDrawUI) gpDrawUI.refresh();
      return ok;
    },
    onCopy(n){ if(n < 0) toast('No se pudo copiar: el navegador no tiene más espacio.'); },
    onInvalid(n){ if(window.GPPanel && !noteOnce.has('inv:' + state.symbol)){ noteOnce.add('inv:' + state.symbol); window.GPPanel.notify('chart', 'Dibujos dañados en ' + shortLabel(state.symbol), n + (n === 1 ? ' dibujo guardado no se puede mostrar' : ' dibujos guardados no se pueden mostrar') + '. Se conservan sin cambios.', { sym: state.symbol }); }
      toast(n === 1 ? 'Hay 1 dibujo guardado dañado que no se puede mostrar. Se conserva sin cambios.' : 'Hay ' + n + ' dibujos guardados dañados que no se pueden mostrar. Se conservan sin cambios.'); },
    onSelect(){ updateToolbar(); if(gpDrawUI) gpDrawUI.onSelect(); },
    onToolDone(){ updateToolbar(); if(gpDrawUI) gpDrawUI.refresh(); },
    onMulti(on){ $('#gpDrawDone').hidden = !on; },
    onEdit(d, tab){ if(gpDrawUI) gpDrawUI.openProps(d, tab); },
    onContext(d, x, y){ closeScaleMenu(); return gpDrawUI ? gpDrawUI.openMenu(d, x, y) : false; },
    onTextNew(d, done){ if(gpDrawUI) gpDrawUI.textNew(d, done); else done(window.prompt('Texto:', '')); },
    onLocked(){ toast(window.gpDraw && window.gpDraw.allLocked() ? 'Los dibujos están bloqueados (candado de la barra). Desbloquéalos para moverlos o borrarlos.' : 'Este dibujo está bloqueado. Desbloquéalo (candado) para moverlo.'); },
    magnet: () => state.magnet,
    keepDrawing: () => !!state.keepDrawing,
    demo: () => state.cursorMode === 'demo',
    onImageNew(d, done){ if(gpDrawUI && gpDrawUI.imageNew) gpDrawUI.imageNew(d, done); else done(null); },
    onErase(d){ toast('Borrado: ' + (d.name || TOOL_LABEL[d.type] || 'dibujo') + ' (Ctrl + Z para deshacer)', 2500); },
  });
  if(state.drawLockAll) window.gpDraw.lockAll(true);
  if(window.GPDibujosUI) gpDrawUI = window.GPDibujosUI.init({ draw: window.gpDraw, wrap: container.parentElement, toast, fmt, moneyUnit, onPosCfg(c){ state.posCfg = Object.assign({}, c); saveState(); }, visCats: VIS_CATS, onChanged: updateToolbar,
    priceAt(cx, cy){ if(!mainSeries) return null; const r = container.getBoundingClientRect(), y = cy - r.top, x = cx - r.left; if(x < 0 || x > r.width || y < 0) return null;
      const ph = chart.panes && chart.panes()[0] ? chart.panes()[0].getHeight() : r.height; if(y > ph) return null; const p = mainSeries.coordinateToPrice(y); return p == null ? null : +p; },
    fmtPrice: p => fmtPx(p, state.symbol) });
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
  regression: SVG('<path d="M3 15L21 6"/><path d="M3 20l18-9M3 10l18-9" stroke-dasharray="2 2"/>'),
  // dic-2026 (expansion): cursores, iman y herramientas nuevas
  hcursor: SVG('<path d="M3 12h18"/><circle cx="12" cy="12" r="1.6"/>'),
  vcursor: SVG('<path d="M12 3v18"/><circle cx="12" cy="12" r="1.6"/>'),
  dot: SVG('<circle cx="12" cy="12" r="3.2" fill="currentColor"/>'),
  arrowcur: SVG('<path d="M6 3l12 9-5.5 1L10 19z"/>'),
  demo: SVG('<path d="M4 18c3-1 4-5 7-6s5 2 9-3" stroke-dasharray="2 2.5"/><path d="M15 4l5 3-2.5.7L16.5 10z"/>'),
  eraser: SVG('<path d="M15 4l5 5-9 9H6l-2-2z"/><path d="M10 9l5 5M9 20h11"/>'),
  magnet: SVG('<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z"/><path d="M6 8h4M14 8h4"/>'),
  magnetOff: SVG('<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z" opacity=".55"/><path d="M3 3l18 18"/>'),
  infoline: SVG('<path d="M4 19L15 8"/><circle cx="4" cy="19" r="1.6"/><circle cx="15" cy="8" r="1.6"/><rect x="14" y="13" width="7" height="7" rx="1"/>'),
  extline: SVG('<path d="M2 21L22 3"/><circle cx="8" cy="15.6" r="1.8"/><circle cx="16" cy="8.4" r="1.8"/>'),
  trendangle: SVG('<path d="M4 19L19 6M4 19h16"/><path d="M11 19a7 7 0 0 0-2.3-5.2"/>'),
  crossline: SVG('<path d="M3 12h18M12 3v18"/><circle cx="12" cy="12" r="1.8"/>'),
  parchannel: SVG('<path d="M3 15L15 5M9 20L21 10"/><path d="M6 17.5L18 7.5" stroke-dasharray="2 2" opacity=".6"/>'),
  flattop: SVG('<path d="M3 6h18M3 20L21 10"/><circle cx="3" cy="20" r="1.4"/><circle cx="21" cy="10" r="1.4"/>'),
  disjoint: SVG('<path d="M3 8l9-4M3 20l18-6"/><circle cx="3" cy="8" r="1.3"/><circle cx="12" cy="4" r="1.3"/><circle cx="3" cy="20" r="1.3"/><circle cx="21" cy="14" r="1.3"/>'),
  pitchfork: SVG('<path d="M3 13h5M8 13l13-6M8 13l13 0M8 13l13 6"/><path d="M14 10v6" stroke-dasharray="2 1.5"/>'),
  schiff: SVG('<path d="M3 18l6-3M9 15l12-9M9 15l12-3M9 15l12 3"/><circle cx="3" cy="18" r="1.3"/>'),
  mschiff: SVG('<path d="M3 18l4-4M7 14l14-8M7 14l14-2M7 14l14 4"/><circle cx="3" cy="18" r="1.3"/>'),
  insidepf: SVG('<path d="M3 12l7 1M10 13l11-6M10 13l11 1M10 13l11 7"/><circle cx="3" cy="12" r="1.3"/>'),
  fibchannel: SVG('<path d="M3 13L13 4M5 17L15 8M7 21l10-9M9 25"/><path d="M11 21L21 12" opacity=".5"/>'),
  fibtime: SVG('<path d="M4 3v18M7 3v18M10 3v18M15 3v18M21 3v18"/>'),
  fibfan: SVG('<path d="M3 20L21 4M3 20l18-6M3 20l18-10M3 20l18-2"/><circle cx="3" cy="20" r="1.4"/>'),
  fibtimeext: SVG('<path d="M3 18l5-9 4 6"/><path d="M14 4v16M17 4v16M21 4v16" opacity=".75"/>'),
  fibcircles: SVG('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.5"/>'),
  fibspiral: SVG('<path d="M12 12a2 2 0 0 1 2 2 4 4 0 0 1-4 4 6 6 0 0 1-6-6 8 8 0 0 1 8-8 10 10 0 0 1 10 10"/>'),
  fibarcs: SVG('<path d="M4 20a8 8 0 0 1 16 0M8 20a4 4 0 0 1 8 0M2 20a10 10 0 0 1 4-8"/><path d="M12 20L5 6"/>'),
  fibwedge: SVG('<path d="M3 20L21 6M3 20h18"/><path d="M11 20a8 8 0 0 0-1.6-5M16 20a13 13 0 0 0-2.6-8.2"/>'),
  pitchfan: SVG('<path d="M3 18L21 4M3 18l18-6M3 18l18 2M21 4v16"/>'),
  gannbox: SVG('<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18" opacity=".55"/>'),
  gannsqfixed: SVG('<rect x="4" y="4" width="16" height="16"/><path d="M4 20L20 4M4 4l16 16" opacity=".6"/><path d="M4 12a8 8 0 0 1 8 8" opacity=".6"/>'),
  gannsquare: SVG('<rect x="3" y="3" width="18" height="18"/><path d="M3 21L21 3M3 21l18-9M3 21l9-18"/>'),
  gannfan: SVG('<path d="M3 21L21 3M3 21l18-9M3 21l9-18M3 21l18-3M3 21l3-18"/>'),
  xabcd: SVG('<path d="M2 18l5-12 4 8 5-6 6 10"/><path d="M2 18l9-4M11 14l11 4" stroke-dasharray="2 2" opacity=".6"/>'),
  cypher: SVG('<path d="M2 17l5-11 4 7 5-9 6 13"/><path d="M2 17l9-4" stroke-dasharray="2 2" opacity=".6"/>'),
  headshoulders: SVG('<path d="M2 18l3-7 3 4 4-11 4 11 3-4 3 7"/><path d="M2 16h20" stroke-dasharray="2 2" opacity=".6"/>'),
  abcd: SVG('<path d="M3 19l6-12 5 7 7-10"/><circle cx="3" cy="19" r="1.3"/><circle cx="9" cy="7" r="1.3"/><circle cx="14" cy="14" r="1.3"/><circle cx="21" cy="4" r="1.3"/>'),
  trianglepat: SVG('<path d="M2 5l5 13 5-10 4 7 4-4"/><path d="M2 5l18 8M7 18l13-5" opacity=".6"/>'),
  threedrives: SVG('<path d="M2 19l4-6 2 3 5-8 2 3 7-9"/>'),
  ewimpulse: SVG('<path d="M2 20l4-7 3 3 5-11 3 5 5-6"/><path d="M6 10.5h.1M14 2.5h.1M22 1.5h.1" stroke-width="3"/>'),
  ewcorrection: SVG('<path d="M3 5l6 11 5-6 7 11"/><path d="M9 19h.1M14 7h.1M21 23h.1" stroke-width="3"/>'),
  ewtriangle: SVG('<path d="M2 6l4 12 4-9 4 7 4-5 4 4"/>'),
  ewdouble: SVG('<path d="M3 5l5 9 5-5 8 12"/><path d="M3 5h0" stroke-width="3"/>'),
  ewtriple: SVG('<path d="M2 4l4 7 3-3 4 7 3-3 6 9"/>'),
  cyclelines: SVG('<path d="M4 3v18M10 3v18M16 3v18M22 3v18" stroke-dasharray="3 2"/>'),
  timecycles: SVG('<path d="M2 17a4 4 0 0 1 8 0M10 17a4 4 0 0 1 8 0M18 17a2.5 2.5 0 0 1 4-2"/><path d="M2 17h20" opacity=".5"/>'),
  sineline: SVG('<path d="M2 12c2.5-8 5-8 7.5 0s5 8 7.5 0 3-5 5-3"/>'),
  note: SVG('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
  pricenote: SVG('<circle cx="5" cy="18" r="2"/><path d="M6.5 16.5l5-5"/><rect x="11" y="5" width="10" height="7" rx="1.5"/>'),
  pin: SVG('<path d="M12 21v-6"/><circle cx="12" cy="9" r="5"/><circle cx="12" cy="9" r="1.6"/>'),
  table: SVG('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18M3 14.5h18M9 5v14M15 5v14"/>'),
  callout: SVG('<rect x="9" y="3" width="12" height="9" rx="2"/><path d="M12 12l-8 9 5-9"/>'),
  comment: SVG('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),
  pricelabel: SVG('<path d="M3 12l5-6h13v12H8z"/><circle cx="8.5" cy="12" r="1.3"/>'),
  signpost: SVG('<path d="M12 21V9"/><path d="M5 3h12l3 3-3 3H5z"/>'),
  flagmark: SVG('<path d="M6 21V4"/><path d="M6 4h12l-3 4 3 4H6"/>'),
  image: SVG('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M3 18l6-5 4 3 3-2 5 4"/>'),
  emoji: SVG('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.1M15 9.5h.1" stroke-width="2.6"/>'),
};
/* dic-2026 (expansion): la barra de dibujo va por CATEGORIAS como TradingView. Cada categoria abre un menu con
   secciones; cada herramienta tiene estrella de favorito (los favoritos quedan como botones directos en la barra),
   hay buscador de herramientas, "recientes", atajos de teclado, iman, "seguir dibujando" y "bloquear todos". */
const TOOL_GROUPS = [
  { id: 'cursor', name: 'Cursores', sections: [{ tools: ['cursor', 'hcursor', 'vcursor', 'dot', 'arrowcur', 'demo', 'eraser'] }] },
  { id: 'lineas', name: 'Líneas, canales y tridentes', sections: [
    { name: 'Líneas', tools: ['trend', 'ray', 'infoline', 'extline', 'trendangle', 'hline', 'hray', 'vline', 'crossline'] },
    { name: 'Canales', tools: ['parchannel', 'regression', 'flattop', 'disjoint'] },
    { name: 'Tridentes', tools: ['pitchfork', 'schiff', 'mschiff', 'insidepf'] }] },
  { id: 'fib', name: 'Fibonacci y Gann', sections: [
    { name: 'Fibonacci', tools: ['fib', 'fibext', 'fibchannel', 'fibtime', 'fibfan', 'fibtimeext', 'fibcircles', 'fibspiral', 'fibarcs', 'fibwedge', 'pitchfan'] },
    { name: 'Gann', tools: ['gannbox', 'gannsqfixed', 'gannsquare', 'gannfan'] }] },
  { id: 'patrones', name: 'Patrones, Elliott y ciclos', sections: [
    { name: 'Patrones', tools: ['xabcd', 'cypher', 'headshoulders', 'abcd', 'trianglepat', 'threedrives'] },
    { name: 'Ondas de Elliott', tools: ['ewimpulse', 'ewcorrection', 'ewtriangle', 'ewdouble', 'ewtriple'] },
    { name: 'Ciclos', tools: ['cyclelines', 'timecycles', 'sineline'] }] },
  { id: 'prevision', name: 'Previsión, volumen y medición', sections: [
    { name: 'Previsión', tools: ['long', 'short', 'forecast', 'barpattern', 'ghost', 'sector'] },
    { name: 'En función del volumen', tools: ['avwap', 'fixedvp', 'anchoredvp'] },
    { name: 'Medidores', tools: ['pricerange', 'daterange', 'datepricerange'] }] },
  { id: 'figuras', name: 'Pinceles, flechas y figuras', sections: [
    { name: 'Pinceles', tools: ['brush', 'highlighter'] },
    { name: 'Flechas', tools: ['arrowmarker', 'arrow', 'arrowup', 'arrowdown'] },
    { name: 'Figuras', tools: ['rect', 'rotrect', 'path', 'circle', 'ellipse', 'polyline', 'triangle', 'arc', 'curve', 'dcurve'] }] },
  { id: 'texto', name: 'Texto y anotaciones', sections: [
    { name: 'Texto y notas', tools: ['text', 'note', 'pricenote', 'pin', 'table', 'callout', 'comment', 'pricelabel', 'signpost', 'flagmark'] },
    { name: 'Contenido', tools: ['image', 'emoji'] }] },
  { id: 'regla', tools: ['measure'] },
];
TOOL_GROUPS.forEach(g => { g.tools = g.tools || [].concat(...g.sections.map(s => s.tools)); });
const ALL_TOOLS = [].concat(...TOOL_GROUPS.map(g => g.tools));
/* cursores: todos usan la herramienta "cursor" del motor (seleccionar y mover dibujos) y cambian como se ve la cruz;
   el borrador es su propia herramienta */
const CURSOR_MODES = { cursor: 'cross', hcursor: 'h', vcursor: 'v', dot: 'dot', arrowcur: 'arrow', demo: 'demo' };
const TOOL_LABEL = Object.assign({}, window.GPDibujos.TOOL_NAMES, { cursor: 'Cruz', hcursor: 'Cruz: solo línea horizontal', vcursor: 'Cruz: solo línea vertical',
  dot: 'Punto', arrowcur: 'Flecha', demo: 'Demostración (deja una estela)', eraser: 'Borrador', measure: 'Medir (regla)', fibext: 'Extensión de Fibonacci en función de las tendencias' });
const TOOL_KEYS = { trend: 'Alt+T', hline: 'Alt+H', hray: 'Alt+J', vline: 'Alt+V', crossline: 'Alt+C', fib: 'Alt+F', rect: 'Alt+Shift+R', text: 'Alt+Shift+T', measure: 'Alt+M', eraser: 'Alt+E', cursor: 'Esc' };
const KEY_TOOL = { KeyT: 'trend', KeyH: 'hline', KeyJ: 'hray', KeyV: 'vline', KeyC: 'crossline', KeyF: 'fib', KeyM: 'measure', KeyE: 'eraser' };
const KEY_TOOL_SHIFT = { KeyR: 'rect', KeyT: 'text' };
state.toolPick = state.toolPick || {};
state.toolFavs = Array.isArray(state.toolFavs) ? state.toolFavs.filter(t => ALL_TOOLS.includes(t)) : [];
state.toolRecent = Array.isArray(state.toolRecent) ? state.toolRecent.filter(t => ALL_TOOLS.includes(t)) : [];
state.cursorMode = CURSOR_MODES[state.cursorMode] ? state.cursorMode : 'cursor';
state.magnet = ['off', 'weak', 'strong'].includes(state.magnet) ? state.magnet : 'off';
function groupOf(tool){ return TOOL_GROUPS.find(g => g.tools.includes(tool)); }
/* herramienta que se ve "activa" en la barra (el cursor activo es el modo de cursor elegido) */
function activeTool(){ const t = window.gpDraw ? window.gpDraw.getTool() : 'cursor'; return t === 'cursor' ? state.cursorMode : t; }
function applyCursorMode(){
  const m = CURSOR_MODES[state.cursorMode] || 'cross';
  try { chart.applyOptions({ crosshair: { vertLine: { visible: !['h', 'dot', 'arrow'].includes(m) }, horzLine: { visible: !['v', 'dot', 'arrow'].includes(m) } } }); } catch(e){}
  container.classList.toggle('gp-cur-dot', m === 'dot');
  container.classList.toggle('gp-cur-arrow', m === 'arrow');
}
/* elegir una herramienta (desde el menu, un favorito, el buscador o un atajo) */
function selectTool(t){
  if(!window.gpDraw || !ALL_TOOLS.includes(t)) return;
  const g = groupOf(t);
  if(g){ state.toolPick[g.id] = t; }
  if(CURSOR_MODES[t]){ state.cursorMode = t; applyCursorMode(); window.gpDraw.setTool('cursor'); if(t === 'demo') toast('Mueve el mouse (o el dedo) sobre el gráfico: deja una estela roja que se borra sola.'); }
  else {
    window.gpDraw.setTool(t);
    state.toolRecent = [t].concat(state.toolRecent.filter(x => x !== t)).slice(0, 8);
    toast(HINTS[t] || '');
  }
  saveState(); renderToolGroups(); updateToolbar();
}
const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
function renderToolGroups(){
  $('#gpToolGroups').innerHTML = TOOL_GROUPS.map(g => {
    const cur = g.id === 'cursor' ? (activeTool() === 'eraser' ? 'eraser' : state.cursorMode) : g.tools.includes(state.toolPick[g.id]) ? state.toolPick[g.id] : g.tools[0];
    if(g.tools.length === 1) return '<button data-tool="' + cur + '" title="' + escapeHtml(TOOL_LABEL[cur]) + (TOOL_KEYS[cur] ? ' (' + TOOL_KEYS[cur] + ')' : '') + '">' + TOOL_ICON[cur] + '</button>';
    return '<button class="gp-tg" data-group="' + g.id + '" data-cur="' + cur + '" title="' + escapeHtml(g.name + ': ' + TOOL_LABEL[cur]) + '" aria-haspopup="menu">' + TOOL_ICON[cur] + '<i class="gp-tg-more"></i></button>';
  }).join('');
  // favoritos: acceso directo, un clic
  const favs = state.toolFavs.filter(t => TOOL_ICON[t]);
  const fb = $('#gpToolFavs');
  if(fb) fb.innerHTML = favs.length ? '<span class="gp-tools-sep"></span>' + favs.map(t => '<button class="gp-fav-tool" data-tool="' + t + '" title="Favorito: ' + escapeHtml(TOOL_LABEL[t]) + '">' + TOOL_ICON[t] + '</button>').join('') : '';
}
const toolMenu = $('#gpToolMenu');
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function toolRow(t){
  const fav = state.toolFavs.includes(t), act = activeTool() === t;
  return '<div class="gp-tm-row"><button type="button" data-pick="' + t + '"' + (act ? ' class="is-on"' : '') + ' title="' + escapeHtml(HINTS[t] || TOOL_LABEL[t]) + '">' + TOOL_ICON[t] + '<span>' + escapeHtml(TOOL_LABEL[t]) + '</span>' +
    (TOOL_KEYS[t] ? '<kbd>' + TOOL_KEYS[t] + '</kbd>' : '') + '</button>' +
    '<button type="button" class="gp-tm-star' + (fav ? ' is-on' : '') + '" data-fav="' + t + '" aria-pressed="' + fav + '" title="' + (fav ? 'Quitar de favoritos' : 'Agregar a favoritos (botón directo en la barra)') + '">' + STAR + '</button></div>';
}
function placeToolMenu(btn){
  toolMenu.hidden = false;
  const r = btn.getBoundingClientRect();
  if(innerWidth <= 720 || btn.closest('.gp-tools') && getComputedStyle($('#gpTools')).flexDirection === 'row'){
    toolMenu.style.left = '8px'; toolMenu.style.right = '8px'; toolMenu.style.top = 'auto';
    toolMenu.style.bottom = (innerHeight - $('#gpTools').getBoundingClientRect().top + 6) + 'px';
    toolMenu.style.maxHeight = Math.max(160, $('#gpTools').getBoundingClientRect().top - 16) + 'px';
  } else {
    toolMenu.style.right = 'auto'; toolMenu.style.bottom = 'auto'; toolMenu.style.maxHeight = (innerHeight - 16) + 'px';
    toolMenu.style.left = (r.right + 6) + 'px';
    toolMenu.style.top = Math.max(8, Math.min(r.top, innerHeight - toolMenu.offsetHeight - 8)) + 'px';
  }
}
function openToolMenu(btn){
  const g = TOOL_GROUPS.find(x => x.id === btn.dataset.group);
  if(!toolMenu.hidden && toolMenu.dataset.group === g.id){ closeToolMenu(); return; }
  toolMenu.dataset.group = g.id;
  toolMenu.innerHTML = '<div class="gp-tm-title">' + g.name + '</div>' + g.sections.map(s => (s.name ? '<div class="gp-tm-sec">' + s.name + '</div>' : '') + s.tools.map(toolRow).join('')).join('');
  placeToolMenu(btn);
}
/* buscador de herramientas (con "recientes" cuando no hay texto) */
function openToolSearch(btn){
  if(!toolMenu.hidden && toolMenu.dataset.group === 'search'){ closeToolMenu(); return; }
  toolMenu.dataset.group = 'search';
  toolMenu.innerHTML = '<div class="gp-tm-title">Buscar herramienta</div><input type="search" class="gp-tm-search" id="gpToolSearchIn" placeholder="Ej.: fibonacci, canal, nota…" autocomplete="off" aria-label="Buscar herramienta de dibujo"><div class="gp-tm-results" id="gpToolSearchRes"></div>';
  const inp = toolMenu.querySelector('#gpToolSearchIn');
  const paint = () => {
    const q = norm(inp.value).trim(), res = toolMenu.querySelector('#gpToolSearchRes');
    if(!q){
      const rec = state.toolRecent.filter(t => TOOL_ICON[t]), fav = state.toolFavs.filter(t => TOOL_ICON[t]);
      res.innerHTML = (rec.length ? '<div class="gp-tm-sec">Recientes</div>' + rec.map(toolRow).join('') : '') + (fav.length ? '<div class="gp-tm-sec">Favoritos</div>' + fav.map(toolRow).join('') : '') +
        (!rec.length && !fav.length ? '<p class="gp-tm-empty">Escribe para buscar entre las ' + ALL_TOOLS.length + ' herramientas.</p>' : '');
      return;
    }
    const words = q.split(/\s+/);
    const hits = ALL_TOOLS.filter(t => { const hay = norm(TOOL_LABEL[t] + ' ' + (HINTS[t] || '') + ' ' + (groupOf(t) || {}).name + ' ' + t); return words.every(w => hay.includes(w)); });
    res.innerHTML = hits.length ? hits.map(toolRow).join('') : '<p class="gp-tm-empty">Ninguna herramienta coincide.</p>';
  };
  inp.addEventListener('input', paint);
  inp.addEventListener('keydown', e => { if(e.key === 'Enter'){ const f = toolMenu.querySelector('[data-pick]'); if(f){ selectTool(f.dataset.pick); closeToolMenu(); } } if(e.key === 'Escape'){ e.stopPropagation(); closeToolMenu(); } });
  paint(); placeToolMenu(btn);
  setTimeout(() => inp.focus(), 20);
}
function openMagnetMenu(btn){
  if(!toolMenu.hidden && toolMenu.dataset.group === 'magnet'){ closeToolMenu(); return; }
  toolMenu.dataset.group = 'magnet';
  const opt = (v, n, d) => '<div class="gp-tm-row"><button type="button" data-magnet="' + v + '"' + (state.magnet === v ? ' class="is-on"' : '') + '>' + TOOL_ICON[v === 'off' ? 'magnetOff' : 'magnet'] + '<span>' + n + '<small>' + d + '</small></span></button></div>';
  toolMenu.innerHTML = '<div class="gp-tm-title">Imán</div>' + opt('off', 'Apagado', 'Los puntos quedan donde tocas.') +
    opt('weak', 'Imán débil', 'Se pega al máximo, mínimo, apertura o cierre si estás cerca.') + opt('strong', 'Imán fuerte', 'Siempre se pega al valor de la vela más cercano.');
  placeToolMenu(btn);
}
function closeToolMenu(){ toolMenu.hidden = true; toolMenu.dataset.group = ''; }
toolMenu.addEventListener('click', e => {
  e.stopPropagation();
  const st = e.target.closest('[data-fav]');
  if(st){
    const t = st.dataset.fav, on = !state.toolFavs.includes(t);
    state.toolFavs = on ? state.toolFavs.concat(t) : state.toolFavs.filter(x => x !== t);
    saveState(); renderToolGroups(); updateToolbar();
    st.classList.toggle('is-on', on); st.setAttribute('aria-pressed', on); st.title = on ? 'Quitar de favoritos' : 'Agregar a favoritos (botón directo en la barra)';
    toast(on ? '★ ' + TOOL_LABEL[t] + ' quedó en tus favoritos (botón directo en la barra).' : TOOL_LABEL[t] + ' ya no está en favoritos.');
    return;
  }
  const mg = e.target.closest('[data-magnet]');
  if(mg){ state.magnet = mg.dataset.magnet; saveState(); closeToolMenu(); updateToolbar(); toast(state.magnet === 'off' ? 'Imán apagado.' : state.magnet === 'weak' ? 'Imán débil: los puntos se pegan a la vela si estás cerca.' : 'Imán fuerte: los puntos se pegan siempre a la vela.'); return; }
  const b = e.target.closest('[data-pick]'); if(!b || !window.gpDraw) return;
  selectTool(b.dataset.pick);
  closeToolMenu();
});
document.addEventListener('pointerdown', e => { if(!toolMenu.hidden && !e.target.closest('#gpToolMenu') && !e.target.closest('[data-group]') && !e.target.closest('#gpToolSearch, #gpMagnet')) closeToolMenu(); }, true);
document.addEventListener('keydown', e => {
  if(e.key === 'Escape') closeToolMenu();
  // atajos de herramientas (como TradingView). Alt+R / I / P / L son de la escala de precios
  if(!e.altKey || e.ctrlKey || e.metaKey || !window.gpDraw) return;
  if(e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if(document.querySelector('.gp-modal:not([hidden])')) return;
  if(e.code === 'KeyK'){ e.preventDefault(); openToolSearch($('#gpToolSearch')); return; }
  const t = (e.shiftKey ? KEY_TOOL_SHIFT : KEY_TOOL)[e.code];
  if(t){ e.preventDefault(); selectTool(t); }
});
$('#gpDrawDone').addEventListener('click', () => { window.gpDraw && window.gpDraw.finish(); });

function updateToolbar(){
  if(!window.gpDraw) return;
  const t = activeTool();
  toolbar.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('is-on', b.dataset.tool === t));
  toolbar.querySelectorAll('[data-group]').forEach(b => { const g = TOOL_GROUPS.find(x => x.id === b.dataset.group); b.classList.toggle('is-on', g.tools.includes(t)); });
  // la categoria muestra la ultima herramienta usada de ella
  toolbar.querySelectorAll('[data-group]').forEach(b => { const g = TOOL_GROUPS.find(x => x.id === b.dataset.group), cur = g.tools.includes(t) ? t : b.dataset.cur; if(cur !== b.dataset.cur && TOOL_ICON[cur]){ b.dataset.cur = cur; b.innerHTML = TOOL_ICON[cur] + '<i class="gp-tg-more"></i>'; b.title = g.name + ': ' + TOOL_LABEL[cur]; } });
  $('#gpDelSel').disabled = !window.gpDraw.hasSelection();
  const u = $('#gpUndo'), r = $('#gpRedo'), eye = $('#gpDrawEye');
  if(u) u.disabled = !window.gpDraw.canUndo();
  if(r) r.disabled = !window.gpDraw.canRedo();
  if(eye){ const off = window.gpDraw.hideAll(); eye.classList.toggle('is-on', off); eye.setAttribute('aria-pressed', off); eye.title = off ? 'Dibujos ocultos: tocar para mostrarlos' : 'Ocultar / mostrar dibujos'; }
  const mg = $('#gpMagnet'); if(mg){ const on = state.magnet !== 'off'; mg.classList.toggle('is-on', on); mg.setAttribute('aria-pressed', on); mg.innerHTML = TOOL_ICON[on ? 'magnet' : 'magnetOff'] + (state.magnet === 'strong' ? '<i class="gp-tb-badge">F</i>' : ''); mg.title = 'Imán: ' + ({ off: 'apagado', weak: 'débil', strong: 'fuerte' })[state.magnet]; }
  const kd = $('#gpKeepDraw'); if(kd){ kd.classList.toggle('is-on', !!state.keepDrawing); kd.setAttribute('aria-pressed', !!state.keepDrawing); }
  const la = $('#gpLockAll'); if(la){ const on = window.gpDraw.allLocked(); la.classList.toggle('is-on', on); la.setAttribute('aria-pressed', on); la.title = on ? 'Dibujos bloqueados: tocar para desbloquearlos' : 'Bloquear todos los dibujos'; }
  if(window.GPPanel) window.GPPanel.refreshTree();
  if(EMBED && HOST){ try { HOST.drawChanged(PANEL); } catch(e){} }
}
toolbar.addEventListener('click', e => {
  const b = e.target.closest('button');
  if(!b || !window.gpDraw) return;
  if(b.dataset.group){ e.stopPropagation(); openToolMenu(b); return; }
  if(b.id === 'gpToolSearch'){ e.stopPropagation(); openToolSearch(b); return; }
  if(b.id === 'gpMagnet'){ e.stopPropagation(); openMagnetMenu(b); return; }
  if(b.dataset.tool){
    const t = b.dataset.tool, cur = activeTool();
    if(cur === t && !CURSOR_MODES[t]){ selectTool(state.cursorMode); toast(''); }
    else selectTool(t);
  } else if(b.id === 'gpKeepDraw'){ state.keepDrawing = !state.keepDrawing; saveState(); toast(state.keepDrawing ? 'Seguir dibujando: la herramienta queda activa después de cada dibujo (Esc para soltarla).' : 'La herramienta vuelve al cursor después de cada dibujo.'); }
  else if(b.id === 'gpLockAll'){ const on = !window.gpDraw.allLocked(); window.gpDraw.lockAll(on); state.drawLockAll = on; saveState(); toast(on ? 'Todos los dibujos bloqueados: no se moverán por accidente.' : 'Dibujos desbloqueados.'); }
  else if(b.id === 'gpDelSel') window.gpDraw.deleteSelected();
  else if(b.id === 'gpDelAll'){
    if(window.gpDraw.count() && confirm('¿Borrar todos los dibujos de ' + shortLabel(state.symbol) + '? (Se puede deshacer con Ctrl + Z o el botón de deshacer)')) window.gpDraw.clear();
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
  // dic-2026 (expansion)
  eraser: 'Toca un dibujo para borrarlo (los bloqueados no se borran). Esc para volver al cursor.',
  infoline: 'Toca el inicio y el final: muestra la variación, las velas y el ángulo.',
  extline: 'Toca dos puntos: la línea sigue sin fin hacia los dos lados.',
  trendangle: 'Toca el inicio y el final: muestra el ángulo de la tendencia.',
  crossline: 'Toca el punto: línea horizontal y vertical que se cruzan ahí.',
  parchannel: 'Tres toques: inicio y final de la línea base y luego el ancho del canal.',
  flattop: 'Tres toques: inicio y final de la tendencia y luego el nivel plano (techo o piso).',
  disjoint: 'Cuatro toques: dos puntos de cada línea del canal.',
  pitchfork: 'Tres toques: el origen y luego las dos puntas (máximo y mínimo).',
  schiff: 'Tres toques: origen y las dos puntas. El origen se corre a la mitad en precio.',
  mschiff: 'Tres toques: origen y las dos puntas. El origen se corre a la mitad en precio y tiempo.',
  insidepf: 'Tres toques: origen y las dos puntas. La mediana sale desde dentro.',
  fibchannel: 'Tres toques: inicio y final de la línea base y luego el ancho (nivel 1).',
  fibtime: 'Toca el inicio y la unidad de tiempo: las líneas verticales siguen la serie de Fibonacci.',
  fibfan: 'Toca el origen y el final del movimiento: rayos a los niveles de Fibonacci.',
  fibtimeext: 'Tres toques: inicio y final de la tendencia y el punto desde donde se proyecta el tiempo.',
  fibcircles: 'Toca el centro y el radio (nivel 1).',
  fibspiral: 'Toca el centro y el radio inicial de la espiral.',
  fibarcs: 'Toca el inicio y el final del movimiento: los arcos salen del final.',
  fibwedge: 'Tres toques: centro, primer lado (radio) y segundo lado.',
  pitchfan: 'Tres toques: origen y dos puntos; rayos a los niveles entre ellos.',
  gannbox: 'Toca dos esquinas opuestas.',
  gannsqfixed: 'Toca la esquina y luego hasta qué vela llega: el alto sale solo para que sea cuadrado.',
  gannsquare: 'Toca dos esquinas opuestas.',
  gannfan: 'Toca el origen y el punto del ángulo 1×1.',
  xabcd: 'Cinco toques: X, A, B, C y D. Muestra las proporciones de cada tramo.',
  cypher: 'Cinco toques: X, A, B, C y D.',
  headshoulders: 'Siete toques: inicio, hombro izquierdo, valle, cabeza, valle, hombro derecho y final.',
  abcd: 'Cuatro toques: A, B, C y D.',
  trianglepat: 'Cuatro toques alternando máximos y mínimos.',
  threedrives: 'Siete toques alternando: los tres impulsos y sus retrocesos.',
  ewimpulse: 'Seis toques: el inicio y las ondas 1, 2, 3, 4 y 5.',
  ewcorrection: 'Cuatro toques: el inicio y las ondas A, B y C.',
  ewtriangle: 'Seis toques: el inicio y las ondas A, B, C, D y E.',
  ewdouble: 'Cuatro toques: el inicio y las ondas W, X e Y.',
  ewtriple: 'Seis toques: el inicio y las ondas W, X, Y, X y Z.',
  cyclelines: 'Toca el inicio y el final de un ciclo: se repite a lo largo del gráfico.',
  timecycles: 'Toca el inicio y el final de un ciclo: arcos que se repiten.',
  sineline: 'Toca una cresta y el valle siguiente: onda que se repite.',
  note: 'Toca donde va la nota y escribe el texto. Se ve al pasar el mouse.',
  pricenote: 'Toca el precio y luego donde va la etiqueta.',
  pin: 'Toca donde fijar el alfiler y escribe la nota.',
  table: 'Toca donde va la tabla. Filas en líneas distintas y columnas separadas con |.',
  callout: 'Toca el punto que quieres señalar y luego donde va el texto.',
  comment: 'Toca donde va el comentario y escríbelo.',
  pricelabel: 'Toca el precio: queda una etiqueta con el precio.',
  signpost: 'Toca la vela y escribe el texto del cartel.',
  flagmark: 'Toca donde va la bandera.',
  image: 'Toca dos esquinas del recuadro y elige una imagen de tu aparato (se guarda solo en este navegador).',
  emoji: 'Toca donde va y escribe un emoji (o un símbolo).',
};
renderToolGroups(); applyCursorMode();
window.gpSelectTool = selectTool; // pruebas automaticas y otros modulos
let toastTimer = null;
function toast(msg, ms, boton){ // boton = { txt, fn }: por ejemplo "Deshacer"
  const el = $('#gpToast');
  clearTimeout(toastTimer);
  if(!msg){ el.hidden = true; return; }
  el.textContent = msg; el.hidden = false;
  if(boton){ const b = document.createElement('button'); b.type = 'button'; b.className = 'gp-toast-btn'; b.textContent = boton.txt; b.addEventListener('click', () => { toast(''); boton.fn(); }); el.appendChild(b); }
  toastTimer = setTimeout(() => { el.hidden = true; }, ms || 4500);
}

/* ------------------------------ barra superior ------------------------------ */
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function updateHeader(){
  const p = parseSymbolId(state.symbol);
  const base = symInfo && symInfo.meta ? symInfo.meta.base : '';
  const hName = symInfo && symInfo.meta && symInfo.meta.name ? symInfo.meta.name.replace(/\s*\(.*\)$/, '') : NOMBRES[base];
  $('#gpSymBtn').innerHTML = '<b>' + escapeHtml(shortLabel(state.symbol)) + '</b><span>' + EX_LABEL[p.ex] + (hName ? ' · ' + escapeHtml(hName) : '') + '</span>';
  renderTfBar();
  document.querySelectorAll('#gpTypeMenu [data-type]').forEach(b => b.classList.toggle('is-on', b.dataset.type === state.type));
  $('#gpTypeBtn').innerHTML = TYPE_ICON[state.type] || TYPE_ICON.candles;
  { const tb = document.querySelector('#gpTypeMenu [data-type="' + state.type + '"]'); $('#gpTypeBtn').title = 'Tipo de gráfico: ' + (tb ? tb.textContent : 'Velas'); }
  document.querySelectorAll('[data-scale]').forEach(b => b.classList.toggle('is-on', b.dataset.scale === state.scale));
  if(typeof paintScaleBtns === 'function') paintScaleBtns();
}
const TYPE_ICON = TIPOS.ICONO;
$('#gpTypeMenu').innerHTML = Object.keys(TIPOS.GRUPOS).map(g => '<div class="gp-tm-title">' + TIPOS.GRUPOS[g] + '</div><div class="gp-ty-grid">' +
  TIPOS.LISTA.filter(x => x[2] === g).map(x => '<button type="button" data-type="' + x[0] + '">' + TIPOS.ICONO[x[0]] + '<span>' + x[1] + '</span></button>').join('') + '</div>').join('') +
  '<p class="gp-ty-note">Las de abajo no dependen del reloj: una pieza nueva sale solo cuando el precio se mueve lo suficiente.</p>';
/* temporalidad que sirve para el grafico abierto (datos diarios o formulas con ellos: solo 1D, 3D, 1S, 1M...) */
function tfOkHere(t){ const p = parseSymbolId(state.symbol); return !p || !!parseTf(t, p.adapter, p.sym); }
function renderTfBar(){
  // las que no sirven para ESTE grafico no se muestran (vuelven al abrir otro grafico)
  const favs = state.favTfs.filter(t => t === state.tf || tfOkHere(t));
  if(!favs.includes(state.tf)) favs.push(state.tf);
  { const m = document.querySelector('.gp-top [data-menu="gpTfMenu"]'); if(m) m.dataset.t = tfLabel(state.tf); } // en los recuadros chicos este boton dice la temporalidad
  $('#gpTfs').innerHTML = favs.map(t => '<button data-tf="' + t + '" class="' + (t === state.tf ? 'is-on' : '') + '">' + tfLabel(t) + '</button>').join('');
  // etapa 5 (celular): si la fila de temporalidades se desliza, la activa queda a la vista
  { const c = $('#gpTfs'), on = c.querySelector('.is-on'); if(on && c.scrollWidth > c.clientWidth) c.scrollLeft = on.offsetLeft - c.offsetLeft - (c.clientWidth - on.offsetWidth) / 2; }
  const uno = (t, mia) => '<button type="button" data-tf="' + t + '" class="' + (t === state.tf ? 'is-on' : '') + '" title="' + tfNombre(t) + '"><span>' + tfLabel(t) + '</span>' + (mia ? '<span class="gp-tf-x" data-tfdel="' + t + '" title="Quitar de tus tiempos">✕</span>' : '') +
    '<span class="gp-star' + (state.favTfs.includes(t) ? ' is-on' : '') + '" data-fav="' + t + '" title="Fijar en la barra">★</span></button>';
  const sec = (n, L, mia) => { L = L.filter(t => t === state.tf || tfOkHere(t)); return L.length ? '<div class="gp-tm-title">' + n + '</div>' + L.map(t => uno(t, mia)).join('') : ''; };
  const mias = state.myTfs.concat(NATIVE_TFS.includes(state.tf) || SEG_TFS.includes(state.tf) || state.myTfs.includes(state.tf) ? [] : [state.tf]).sort(byMs);
  $('#gpTfMenuList').innerHTML = sec('Segundos', SEG_TFS) + (SEG_TFS.some(tfOkHere) ? '' : '<div class="gp-tm-title">Segundos</div><p class="gp-tf-nota">Este gráfico no las tiene. Están en Binance (spot) y OKX; Gate, de 10 y 30.</p>') +
    sec('Minutos', NATIVE_TFS.filter(t => /m$/.test(t))) + sec('Horas', NATIVE_TFS.filter(t => /h$/.test(t))) + sec('Días y más', NATIVE_TFS.filter(t => /[dwM]$/.test(t))) + sec('Tus tiempos', mias, true);
}
function setTf(tf){
  if(!tfOkHere(tf)) return;
  if(!NATIVE_TFS.includes(tf) && !SEG_TFS.includes(tf)) state.myTfs = [tf].concat(state.myTfs.filter(t => t !== tf)).slice(0, 12); // los que uno arma quedan a la mano
  state.tf = tf; closeMenus(); loadSymbol();
}
$('#gpTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(b) setTf(b.dataset.tf); });
['#gpTfs', '#gpTfMenuList'].forEach(sel => ['pointerover', 'pointerdown'].forEach(ev => $(sel).addEventListener(ev, e => {
  const b = e.target.closest('[data-tf]'); if(b && b.dataset.tf !== state.tf) prefetchBars(state.symbol, b.dataset.tf); })));
['pointerover', 'pointerdown'].forEach(ev => $('#gpWatchList').addEventListener(ev, e => {
  const r = e.target.closest('.gp-w-row[data-id]'); if(r && r.dataset.id !== state.symbol) prefetchBars(r.dataset.id, state.tf); }));
$('#gpTfMenuList').addEventListener('click', e => {
  const quita = e.target.closest('[data-tfdel]');
  if(quita){ e.stopPropagation(); const t = quita.dataset.tfdel; state.myTfs = state.myTfs.filter(x => x !== t); state.favTfs = state.favTfs.filter(x => x !== t); saveState(); renderTfBar(); return; }
  const star = e.target.closest('[data-fav]');
  if(star){
    e.stopPropagation();
    const t = star.dataset.fav;
    state.favTfs = state.favTfs.includes(t) ? state.favTfs.filter(x => x !== t) : state.favTfs.concat(t).sort(byMs);
    saveState(); renderTfBar(); return;
  }
  const b = e.target.closest('[data-tf]'); if(b) setTf(b.dataset.tf);
});
/* un tiempo a la medida: numero + unidad (tambien se puede escribir "45m" o "2 horas"). Dice que va a abrir antes de abrirlo */
function tfPedido(txt, unidad){
  const t = leeTf(txt, unidad); if(!String(txt).trim()) return { txt: '' };
  if(!t) return { mal: 'No es un tiempo válido. Ejemplos: 7 minutos, 45 minutos, 2 horas.' };
  if(tfOkHere(t)) return { t, txt: 'Velas de ' + tfNombre(t) };
  return { mal: tfMsOf(t) < 6e4 ? 'Este gráfico no tiene velas de ' + tfNombre(t) + '. Están en Binance (spot) y OKX; Gate, de 10 y 30.' : 'Este gráfico no se puede ver en ' + tfNombre(t) + '.' };
}
const tfLee = () => { const i = $('#gpTfCustomIn'), u = $('#gpTfCustomU'), r = tfPedido(i.value, u.value); $('#gpTfCustomTxt').textContent = r.mal || r.txt || 'El que quieras: 7 minutos, 45 minutos, 10 horas…'; i.classList.toggle('is-bad', !!r.mal); return r; };
$('#gpTfCustom').addEventListener('input', tfLee);
$('#gpTfCustom').addEventListener('submit', e => { e.preventDefault(); const r = tfLee(); if(!r.t) return; $('#gpTfCustomIn').value = ''; tfLee(); setTf(r.t); });
/* escribir un numero sobre el grafico (45, 2h, 30s) abre este cuadrito; si resulta ser una moneda (1INCH, 1000PEPE) sigue en el buscador */
const tfBox = document.createElement('form'); tfBox.className = 'gp-tfbox'; tfBox.hidden = true;
tfBox.innerHTML = '<small>Temporalidad</small><input id="gpTfBoxIn" autocomplete="off" spellcheck="false" maxlength="14" aria-label="Temporalidad"><p></p>';
document.body.appendChild(tfBox);
const tfBoxIn = tfBox.querySelector('input'), cierraTfBox = () => { tfBox.hidden = true; };
function pintaTfBox(){
  const v = tfBoxIn.value, r = tfPedido(v); if(!v) { cierraTfBox(); return null; }
  if(!leeTf(v) && /[a-z]/i.test(v)){ cierraTfBox(); openSymbolSearch(v.toUpperCase()); return null; }
  tfBox.querySelector('p').textContent = r.t ? r.txt + ' · Enter para abrir' : leeTf(v) ? r.mal : 'Sigue escribiendo para buscar una moneda'; tfBox.classList.toggle('is-bad', !r.t); return r;
}
function abreTfBox(c){ tfBox.hidden = false; tfBoxIn.value = c; tfBoxIn.focus(); pintaTfBox(); }
tfBoxIn.addEventListener('input', pintaTfBox);
tfBoxIn.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.stopPropagation(); cierraTfBox(); } });
tfBoxIn.addEventListener('blur', () => setTimeout(cierraTfBox, 150));
tfBox.addEventListener('submit', e => { e.preventDefault(); const r = pintaTfBox(); if(!r) return; if(r.t){ cierraTfBox(); setTf(r.t); } else if(!leeTf(tfBoxIn.value)){ cierraTfBox(); openSymbolSearch(tfBoxIn.value.toUpperCase()); } });

/* menus desplegables */
function closeMenus(except){
  document.querySelectorAll('.gp-menu').forEach(m => { if(m !== except) m.hidden = true; });
  syncMenuBtns();
}
document.addEventListener('keydown', e => { if(e.key === 'Escape' && document.querySelector('.gp-menu:not([hidden])')) closeMenus(); });
// etapa 3: el boton cuyo menu esta abierto se ve presionado (aria-expanded)
function syncMenuBtns(){ document.querySelectorAll('[data-menu]').forEach(b => { const m = document.getElementById(b.dataset.menu); b.setAttribute('aria-expanded', m && !m.hidden ? 'true' : 'false'); }); }
document.querySelectorAll('[data-menu]').forEach(btn => btn.addEventListener('click', e => {
  e.stopPropagation();
  const m = document.getElementById(btn.dataset.menu);
  const open = m.hidden;
  closeMenus(m);
  m.hidden = !open; syncMenuBtns();
  if(open){
    const r = btn.getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 8)) + 'px';
    m.style.top = (r.bottom + 6) + 'px'; m.style.maxHeight = Math.max(160, window.innerHeight - r.bottom - 14) + 'px';
  }
}));
document.addEventListener('click', e => { if(!e.target.closest('.gp-menu')) closeMenus(); });
/* celular: el boton "Mas" junta multigrafico, espacios, replay y analisis (en la barra no caben).
   Cada opcion hace lo mismo que su boton; el menu de multigrafico se abre debajo del propio "Mas". */
document.getElementById('gpMoreMenu')?.addEventListener('click', e => {
  const b = e.target.closest('[data-more-go]'); if(!b) return;
  e.stopPropagation();
  const real = document.getElementById(b.dataset.moreGo); closeMenus();
  if(!real) return;
  if(real.dataset.menu){
    const m = document.getElementById(real.dataset.menu), r = document.getElementById('gpMoreBtn').getBoundingClientRect();
    m.hidden = false; syncMenuBtns();
    m.style.left = Math.max(8, Math.min(r.right - m.offsetWidth, window.innerWidth - m.offsetWidth - 8)) + 'px';
    m.style.top = (r.bottom + 6) + 'px';
  } else real.click();
});

/* ---- tema: Azul / Blanco / Negro (instantaneo y guardado; no toca datos ni calculos) ---- */
function themeChartUi(){
  const u = themeOf().ui;
  chart.applyOptions({ layout: { textColor: u.text, panes: { separatorColor: u.sep, separatorHoverColor: u.sepHover } },
    rightPriceScale: { borderColor: u.border }, leftPriceScale: { borderColor: u.border }, timeScale: { borderColor: u.border },
    crosshair: { vertLine: { color: u.cross, labelBackgroundColor: u.crossLbl }, horzLine: { color: u.cross, labelBackgroundColor: u.crossLbl } } });
}
function syncThemeMenu(){ document.querySelectorAll('#gpThemeMenu [data-theme]').forEach(b => { const on = b.dataset.theme === state.theme; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); }); }
function applyTheme(t){
  if(!THEMES[t]) t = 'azul';
  const prev = themeOf().chart;
  const html = document.documentElement;
  if(t !== state.theme){
    // los colores del grafico que seguian en el valor por defecto del tema anterior pasan a los del nuevo;
    // los que el usuario eligio a mano se conservan
    if(state.chartStyle) Object.keys(prev).forEach(k => {
      const v = state.chartStyle[k];
      if(typeof v === 'string' && v.toLowerCase() === String(prev[k]).toLowerCase()) delete state.chartStyle[k];
    });
    html.classList.add('gp-theme-anim');
    clearTimeout(applyTheme._t); applyTheme._t = setTimeout(() => html.classList.remove('gp-theme-anim'), 380);
    state.theme = t; saveState();
  }
  html.setAttribute('data-gp-theme', t);
  syncChartDefs();
  Object.keys(lgColorCache).forEach(k => delete lgColorCache[k]);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', t === 'blanco' ? '#f8f9fc' : t === 'negro' ? '#0e0e11' : '#0c1126');
  themeChartUi();
  applyChartStyle();
  if(bars.length){ rebuildIndicators(); }
  renderLegend();
  if(window.gpDraw && typeof gpDraw.refresh === 'function') gpDraw.refresh();
  syncThemeMenu();
}
const themeMenu = $('#gpThemeMenu');
if(themeMenu) themeMenu.addEventListener('click', e => {
  const b = e.target.closest('[data-theme]'); if(!b) return;
  closeMenus(); applyTheme(b.dataset.theme);
  toast('Tema ' + themeOf().name + ' aplicado.');
});
syncThemeMenu();
document.documentElement.setAttribute('data-gp-theme', state.theme);

$('#gpTypeMenu').addEventListener('click', e => {
  const b = e.target.closest('[data-type]'); if(!b) return;
  closeMenus(); ponTipo(b.dataset.type);
});
document.querySelectorAll('[data-scale]').forEach(b => b.addEventListener('click', () => {
  state.scale = state.scale === b.dataset.scale ? 'normal' : b.dataset.scale;
  saveState();
  if(mainSeries) mainSeries.priceScale().applyOptions({ mode: SCALE_MODE[state.scale] });
  updateHeader();
}));
/* botones A / L de la escala de precio (como TradingView): abajo de CADA panel, encima de la escala de ese panel
   (el del precio y cada indicador de abajo). A = escala automatica: se apaga sola cuando uno arrastra la escala a
   mano, y al tocarla vuelve a ajustarse. L = logaritmica (en el panel del precio es la misma del chip "Log" de
   arriba; en un indicador se guarda en ese indicador). #gpScaleBtns es el del panel del precio; los de los
   indicadores se crean aqui (.gp-sb-pane). */
const scaleBtns = $('#gpScaleBtns');
const SB_H = 26;
// escala de precio del panel i: la de la vela (panel 0) o la de cualquier trazado del indicador de ese panel
function paneScale(i){
  if(i === 0) return mainSeries ? mainSeries.priceScale() : null;
  const s = indSeries.find(x => x.pane === i), se = s && Object.values(s.plots)[0];
  return se ? se.priceScale() : null;
}
function paneInd(i){ const s = indSeries.find(x => x.pane === i); return s ? s.ind : null; }
function placeScaleBtns(){
  if(!scaleBtns) return;
  let w = 0;
  try { w = chart.priceScale(scaleSide()).width(); } catch(e){}
  const panes = chart.panes(), cRect = scaleBtns.offsetParent ? scaleBtns.offsetParent.getBoundingClientRect() : container.getBoundingClientRect();
  document.querySelectorAll('.gp-sb-pane').forEach(el => { if(+el.dataset.pane >= panes.length || !paneScale(+el.dataset.pane)) el.remove(); });
  if(!w || !panes.length){ scaleBtns.style.display = 'none'; document.querySelectorAll('.gp-sb-pane').forEach(el => el.remove()); return; }
  panes.forEach((pn, i) => {
    let el = i === 0 ? scaleBtns : document.querySelector('.gp-sb-pane[data-pane="' + i + '"]');
    if(i > 0 && !paneScale(i)) return;
    if(!el){
      el = document.createElement('div'); el.className = 'gp-scale-btns gp-sb-pane'; el.dataset.pane = i;
      el.innerHTML = scaleBtns.innerHTML; scaleBtns.parentNode.appendChild(el);
    }
    const ph = pn.getHTMLElement(), r = ph ? ph.getBoundingClientRect() : null;
    if(!r || r.height < SB_H + 10){ el.style.display = 'none'; return; }
    el.style.display = '';
    el.style.left = state.scaleOpts.left ? '0' : 'auto'; el.style.right = state.scaleOpts.left ? 'auto' : '0';
    el.style.width = w + 'px'; el.style.height = SB_H + 'px';
    el.style.top = Math.round(r.bottom - cRect.top - SB_H) + 'px'; el.style.bottom = 'auto';
    el.style.flexDirection = 'row';
  });
  { const h = chart.timeScale().height(); tzBtn.hidden = !h; tzBtn.style.width = w + 'px'; tzBtn.style.height = h + 'px'; tzBtn.style.left = state.scaleOpts.left ? '0' : 'auto'; tzBtn.style.right = state.scaleOpts.left ? 'auto' : '0'; }
  paintScaleBtns();
}
function paintScaleBtns(){
  if(!scaleBtns) return;
  [scaleBtns, ...document.querySelectorAll('.gp-sb-pane')].forEach(el => {
    const i = el === scaleBtns ? 0 : +el.dataset.pane, ps = paneScale(i);
    let auto = true, log = false;
    try { if(ps){ const o = ps.options(); auto = o.autoScale !== false; log = o.mode === 1; } } catch(e){}
    if(i === 0) log = state.scale === 'log';
    el.querySelector('[data-sb="auto"]').classList.toggle('is-on', auto);
    el.querySelector('[data-sb="log"]').classList.toggle('is-on', log);
  });
}
/* zona horaria del grafico (zona.js): botoncito en la esquina, debajo de los precios, y en Configuracion */
const tzBtn = document.createElement('button'); tzBtn.type = 'button'; tzBtn.className = 'gp-tz-btn'; tzBtn.id = 'gpTzBtn'; container.parentNode.appendChild(tzBtn);
const tzMenu = document.createElement('div'); tzMenu.className = 'gp-menu gp-tz-menu'; tzMenu.id = 'gpTzMenu'; tzMenu.setAttribute('role', 'menu'); tzMenu.hidden = true; document.body.appendChild(tzMenu);
function pintaTz(){ const d = ZONA.desfase(state.tz); if(tzBtn.textContent !== d) tzBtn.textContent = d; tzBtn.title = 'Zona horaria: ' + ZONA.nombre(state.tz) + '. Toca para cambiarla'; }
function abreTz(boton){
  tzMenu.innerHTML = '<div class="gp-tm-title">Zona horaria del gráfico</div>' + ZONA.LISTA.map(z => '<button type="button" data-tz="' + z[0] + '" class="' + (z[0] === state.tz ? 'is-on' : '') + '"><span>' + z[1] + '</span><small>' + ZONA.desfase(z[0]) + '</small></button>').join('') +
    '<p class="gp-ty-note">Cambia las horas que se leen, no las velas. En 1 día o más se ve solo la fecha: esas velas empiezan a las 00:00 UTC.</p>';
  closeMenus(tzMenu); tzMenu.hidden = false; const r = boton.getBoundingClientRect(), W = tzMenu.offsetWidth, alto = Math.min(460, innerHeight - 24); tzMenu.style.maxHeight = alto + 'px';
  tzMenu.style.left = Math.max(8, Math.min(r.right - W, innerWidth - W - 8)) + 'px'; const h = tzMenu.offsetHeight; tzMenu.style.top = Math.max(8, r.top - h - 6 >= 8 ? r.top - h - 6 : Math.min(r.bottom + 6, innerHeight - h - 8)) + 'px';
  const on = tzMenu.querySelector('.is-on'); if(on) tzMenu.scrollTop = on.offsetTop - 60;
}
tzBtn.addEventListener('click', e => { e.stopPropagation(); if(!tzMenu.hidden){ closeMenus(); return; } abreTz(tzBtn); });
tzMenu.addEventListener('click', e => { const b = e.target.closest('[data-tz]'); if(!b) return; closeMenus(); state.tz = b.dataset.tz; saveState(); aplicaTz(); toast('Horas del gráfico: ' + ZONA.nombre(state.tz) + ' (' + ZONA.desfase(state.tz) + ').', 3000); });
/* las marcas de dia del eje las calcula la libreria al recibir las velas: se le quitan y se le devuelven las mismas */
function aplicaTz(){
  if(!ZONA.valida(state.tz)) state.tz = 'local'; pintaTz(); if(!ZONA.pon(state.tz) || !bars.length) return;
  const r = chart.timeScale().getVisibleLogicalRange(), T = []; chart.panes().forEach(p => p.getSeries().forEach(s => T.push([s, s === mainSeries ? seriesData() : s.data().slice()]))); // el precio se arma otra vez: los dibujos propios no devuelven su color
  T.forEach(x => x[0].setData([])); T.forEach(x => x[0].setData(x[1])); if(r) chart.timeScale().setVisibleLogicalRange(r);
  if(window.gpDraw) window.gpDraw.refresh(); renderLegend(); if(replay) replayUi(); (window.GPApp._onZona || []).forEach(f => { try { f(); } catch(e){ console.warn(e); } });
}
pintaTz(); setInterval(pintaTz, 60000); // al cambiar de horario de verano, se corrige solo
// al cambiar de par o de temporalidad, todos los paneles vuelven a escala automatica (como tocar la A)
function autoScaleAll(){
  chart.panes().forEach((pn, i) => { const ps = paneScale(i); if(ps) try { ps.applyOptions({ autoScale: true }); } catch(e){} });
  paintScaleBtns();
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.gp-scale-btns [data-sb]'); if(!b || !mainSeries) return;
  const host = b.closest('.gp-scale-btns'), i = host === scaleBtns ? 0 : +host.dataset.pane, ps = paneScale(i);
  if(!ps) return;
  if(b.dataset.sb === 'auto'){
    const on = ps.options().autoScale !== false;
    ps.applyOptions({ autoScale: !on });
  } else if(i === 0){
    state.scale = state.scale === 'log' ? 'normal' : 'log';
    saveState();
    mainSeries.priceScale().applyOptions({ mode: SCALE_MODE[state.scale] });
    updateHeader();
  } else {
    const ind = paneInd(i); if(!ind) return;
    ind.paneLog = !ind.paneLog; saveState();
    ps.applyOptions({ mode: ind.paneLog ? 1 : 0 });
  }
  paintScaleBtns();
});
// al soltar un arrastre (escala o separador de paneles), la libreria puede apagar la escala automatica o mover paneles
['pointerup', 'wheel', 'dblclick'].forEach(ev => container.addEventListener(ev, () => setTimeout(placeScaleBtns, 30), { passive: true }));
/* ------------------------------ menu de clic derecho sobre la escala de precio ------------------------------
   Como TradingView: restablecer, automatico, solo precios a escala, invertir, Normal / Porcentaje /
   Indexado a 100 / Logaritmico, mover la escala a la izquierda, etiquetas y lineas, mas ajustes.
   Atajos: Alt+R restablecer, Alt+I invertir, Alt+P porcentaje, Alt+L logaritmica. */
function applyScaleSide(){
  const left = state.scaleOpts.left;
  chart.applyOptions({
    rightPriceScale: { visible: !left, borderColor: themeOf().ui.border, scaleMargins: { top: lgTop, bottom: 0.08 } },
    leftPriceScale: { visible: left, borderColor: themeOf().ui.border, scaleMargins: { top: lgTop, bottom: 0.08 } },
  });
}
function setScaleMode(m){
  state.scale = state.scale === m && m !== 'normal' ? 'normal' : m;
  saveState();
  if(mainSeries) mainSeries.priceScale().applyOptions({ mode: SCALE_MODE[state.scale] || 0 });
  updateHeader();
}
function resetPriceScale(){
  if(!mainSeries) return;
  mainSeries.priceScale().applyOptions({ autoScale: true });
  chart.timeScale().scrollToRealTime();
  paintScaleBtns();
}
function scaleAction(act){
  const so = state.scaleOpts;
  if(act === 'reset') resetPriceScale();
  else if(act === 'auto'){ const on = mainSeries && mainSeries.priceScale().options().autoScale !== false; mainSeries && mainSeries.priceScale().applyOptions({ autoScale: !on }); }
  else if(act === 'invert'){ so.invert = !so.invert; mainSeries && mainSeries.priceScale().applyOptions({ invertScale: so.invert }); }
  else if(act === 'onlyMain'){ so.onlyMain = !so.onlyMain; rebuildIndicators(); }
  else if(/^mode-/.test(act)) setScaleMode(act.slice(5));
  else if(act === 'left'){ so.left = !so.left; applyScaleSide(); createMainSeries(); if(bars.length) mainSeries.setData(seriesData()); rebuildIndicators(); requestAnimationFrame(placeScaleBtns); }
  else if(act === 'lastLabel' || act === 'lastLine'){ so[act] = !so[act]; mainSeries && mainSeries.applyOptions(act === 'lastLabel' ? { lastValueVisible: so.lastLabel } : { priceLineVisible: so.lastLine }); }
  else if(act === 'indLabels'){ so.indLabels = !so.indLabels; rebuildIndicators(); }
  else if(act === 'more'){ openChartSettings(); }
  saveState(); paintScaleBtns();
}
const scaleMenu = $('#gpScaleMenu');
function renderScaleMenu(){
  const so = state.scaleOpts, auto = mainSeries ? mainSeries.priceScale().options().autoScale !== false : true;
  const ICK = '<svg class="gp-ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  const it = (act, label, on, key, icon) => '<button type="button" data-sact="' + act + '">' + (on ? ICK : '<span class="gp-ck"></span>') + (icon || '') +
    '<span class="gp-cx-l">' + label + '</span>' + (key ? '<kbd>' + key + '</kbd>' : '') + '</button>';
  const sub = (label, inner) => '<div class="gp-cx-sub"><button type="button" class="gp-cx-subbtn"><span class="gp-ck"></span><span class="gp-cx-l">' + label + '</span><svg class="gp-cx-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button><div class="gp-cx-fly">' + inner + '</div></div>';
  const RESET = '<svg class="gp-cx-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 3-6.3"/><path d="M4 4v5h5"/></svg>';
  scaleMenu.innerHTML =
    it('reset', 'Restablecer escala de precios', false, 'Alt + R') + '<div class="gp-cx-sep"></div>' +
    it('auto', 'Automático (adapta los datos a la pantalla)', auto) +
    it('onlyMain', 'Solo gráfico de precios a escala', so.onlyMain) +
    it('invert', 'Invertir escala', so.invert, 'Alt + I') + '<div class="gp-cx-sep"></div>' +
    it('mode-normal', 'Normal', state.scale === 'normal' || !state.scale) +
    it('mode-pct', 'Porcentaje', state.scale === 'pct', 'Alt + P') +
    it('mode-idx', 'Indexado a 100', state.scale === 'idx') +
    it('mode-log', 'Logarítmico', state.scale === 'log', 'Alt + L') + '<div class="gp-cx-sep"></div>' +
    it('left', so.left ? 'Mover escala hacia la derecha' : 'Mover escala hacia la izquierda', false) + '<div class="gp-cx-sep"></div>' +
    sub('Etiquetas', it('lastLabel', 'Etiqueta del último precio', so.lastLabel) + it('indLabels', 'Valores de los indicadores', so.indLabels)) +
    sub('Líneas', it('lastLine', 'Línea del último precio', so.lastLine)) + '<div class="gp-cx-sep"></div>' +
    '<button type="button" data-sact="more"><span class="gp-ck"></span><svg class="gp-cx-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7z"/><circle cx="12" cy="12" r="3"/></svg><span class="gp-cx-l">Más ajustes…</span></button>';
  scaleMenu.querySelector('[data-sact="reset"] .gp-ck').outerHTML = RESET;
}
function openScaleMenu(x, y){
  renderScaleMenu();
  scaleMenu.hidden = false;
  const w = scaleMenu.offsetWidth, h = scaleMenu.offsetHeight;
  scaleMenu.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px';
  scaleMenu.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + 'px';
  scaleMenu.classList.toggle('gp-cx-flip', x + w + 230 > innerWidth);
}
function closeScaleMenu(){ if(scaleMenu) scaleMenu.hidden = true; }
if(scaleMenu){
  container.addEventListener('contextmenu', e => {
    const r = container.getBoundingClientRect(), x = e.clientX - r.left;
    let w = 0; try { w = chart.priceScale(scaleSide()).width(); } catch(err){}
    const onScale = state.scaleOpts.left ? x <= w : x >= r.width - w;
    if(!onScale) return;
    e.preventDefault();
    openScaleMenu(e.clientX, e.clientY);
  });
  scaleMenu.addEventListener('click', e => {
    const sb = e.target.closest('.gp-cx-subbtn');
    if(sb){ sb.parentElement.classList.toggle('is-open'); return; }
    const b = e.target.closest('[data-sact]'); if(!b) return;
    closeScaleMenu(); scaleAction(b.dataset.sact);
  });
  document.addEventListener('pointerdown', e => { if(!scaleMenu.hidden && !e.target.closest('#gpScaleMenu')) closeScaleMenu(); }, true);
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape') closeScaleMenu();
    if(!e.altKey || e.ctrlKey || e.metaKey) return;
    if(e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    const k = { KeyR: 'reset', KeyI: 'invert', KeyP: 'mode-pct', KeyL: 'mode-log' }[e.code];
    if(k){ e.preventDefault(); scaleAction(k); }
  });
}
function fondoClaro(hex){ const m = /^#([0-9a-f]{6})/i.exec(hex || ''); if(!m) return state.theme === 'blanco'; const n = parseInt(m[1], 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) > 140; }
/* la foto (con el nombre arriba): la usan "Descargar", "Copiar" y "Compartir" (compartir.js) */
function fotoGrafico(){
  const canvas = chart.takeScreenshot(true);
  const out = document.createElement('canvas');
  out.width = canvas.width; out.height = canvas.height + 36;
  const c = out.getContext('2d');
  c.fillStyle = chartStyle().bg; c.fillRect(0, 0, out.width, out.height);
  c.drawImage(canvas, 0, 36);
  // letra segun el fondo del grafico (en Blanco salia casi invisible)
  c.fillStyle = fondoClaro(chartStyle().bg) ? '#131722' : '#e6e9f2'; c.font = '600 16px "Space Grotesk", sans-serif'; c.textBaseline = 'middle';
  c.fillText(shortLabel(state.symbol) + ' · ' + tfLabel(state.tf) + ' · ' + EX_LABEL[symInfo.ex], 12, 18);
  c.fillStyle = '#5b8def'; c.textAlign = 'right'; c.fillText('juanskillcash.com', out.width - 12, 18);
  return out;
}

/* ------------------------------ ventana de indicadores ------------------------------ */
const indModal = $('#gpIndModal');
function openModal(m){ m.hidden = false; document.body.classList.add('gp-modal-open'); }
function closeModal(m){ m.hidden = true; document.body.classList.remove('gp-modal-open'); }
document.querySelectorAll('.gp-modal').forEach(m => m.addEventListener('click', e => { if(e.target === m || e.target.closest('[data-close]')) closeModal(m); }));
/* Fase 2 / etapa 4 (dic-2026, solo presentacion): biblioteca de indicadores con buscador, categorias,
   descripcion corta y marca de "Activo". La lista sale de DEFS como antes (los mismos indicadores, mismos
   parametros); aqui solo se agrega como se MUESTRA cada uno. Un indicador nuevo sin entrada aqui igual
   aparece (en "Otros", sin descripcion). Agregar uno sigue igual (data-add, mas abajo). */
const IL_CATS = [
  ['trend', 'Tendencia', '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'],
  ['osc', 'Osciladores', '<path d="M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3-3 4-3"/>'],
  ['vol', 'Volumen', '<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>'],
  ['volat', 'Volatilidad', '<path d="M3 7c4 3 8 3 18 0M3 17c4-3 8-3 18 0"/><path d="M3 12h18" stroke-dasharray="2 3"/>'],
  ['deriv', 'Futuros y flujo', '<path d="M4 20V10M9 20v-6M14 4v16M19 9v11"/><path d="M2 7l5-3 5 4 8-5"/>'],
  ['struct', 'Estructura', '<path d="M3 18l5-6 4 3 5-8 4 4"/><path d="M3 21h18"/>'],
  ['other', 'Otros', '<circle cx="12" cy="12" r="7"/>'],
];
const IL_INFO = {
  mas:    ['trend', 'Varias medias móviles configurables (SMA, EMA…) con relleno entre ellas.', 'media medias movil moviles sma ema wma ma promedio cruce'],
  vwap:   ['trend', 'Precio promedio ponderado por volumen de la sesión, con bandas.', 'promedio ponderado bandas sesion'],
  vol:    ['vol', 'Barras con lo negociado en cada vela.', 'volume barras'],
  vp:     ['vol', 'Cuánto se negoció en cada nivel de precio de lo que ves en pantalla.', 'volume profile poc area de valor'],
  svp:    ['vol', 'Perfil de volumen de cada día, semana o mes, con su punto de control.', 'volume profile poc sesion diario semanal mensual'],
  ethlog: ['trend', 'Bandas de regresión logarítmica de largo plazo para Ethereum.', 'eth ethereum regresion logaritmica modelo largo plazo'],
  bb:     ['volat', 'Media con bandas a ± desviaciones: muestra cuándo se estira el precio.', 'bollinger bandas desviacion estandar'],
  atr:    ['volat', 'Rango verdadero medio: cuánto se mueve el precio por vela.', 'rango verdadero average true range stop'],
  rsi:    ['osc', 'Fuerza relativa de 0 a 100, con divergencias marcadas.', 'fuerza relativa sobrecompra sobreventa divergencia divergencias'],
  macd:   ['osc', 'Diferencia entre dos medias exponenciales, con señal e histograma.', 'convergencia divergencia momentum histograma senal'],
  stoch:  ['osc', '%K y %D: dónde cierra el precio dentro de su rango reciente.', 'estocastico stochastic sobrecompra sobreventa'],
  marea:  ['osc', 'Ondas de impulso con cruces, flujo de dinero y divergencias.', 'cipher wavetrend ondas flujo dinero mfi divergencias puntos'],
  smc:    ['struct', 'Estructura del mercado: BOS, CHoCH, bloques de órdenes y liquidez.', 'smart money bos choch order block bloques ordenes liquidez fvg estructura'],
  trap:   ['struct', 'Rupturas que no se sostienen: el precio pasa un máximo o mínimo y se devuelve. Cada una con nota A, B o C.', 'trampa trampas bull bear trap ruptura falsa barrida sweep liquidez zona pivote tablero'],
};
const ilNorm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let ilCat = 'all', ilSel = 0;
function ilItems(){
  return [{ type: 'vol', name: 'Volumen', pane: 'main' }].concat(Object.keys(DEFS).filter(k => !DEFS[k].hidden).map(k => ({ type: k, name: DEFS[k].name, pane: DEFS[k].pane })))
    .map(d => { const i = IL_INFO[d.type] || (DEFS[d.type] && DEFS[d.type].info) || ['other', '', '']; return Object.assign(d, { cat: i[0], desc: i[1], hay: ilNorm(d.name + ' ' + d.type + ' ' + (DEFS[d.type] ? DEFS[d.type].short : '') + ' ' + i[1] + ' ' + i[2]) }); });
}
function renderIndLib(){
  const q = ilNorm($('#gpIndSearch').value.trim());
  const all = ilItems();
  const counts = {}; state.indicators.forEach(i => { counts[i.type] = (counts[i.type] || 0) + 1; });
  const cats = IL_CATS.filter(c => all.some(d => d.cat === c[0]));
  const favs = state.indFavs || [], nFav = all.filter(d => favs.includes(d.type)).length, nAct = all.filter(d => counts[d.type]).length;
  const rec = (state.indRecent || []).filter(t => all.some(d => d.type === t)), nRec = rec.length;
  const G = window.GPGrupos; if(ilCat === 'sets' && !G) ilCat = 'all'; if(ilCat === 'sets' && q) ilCat = 'all';
  if((ilCat === 'fav' && !nFav) || (ilCat === 'act' && !nAct) || (ilCat === 'rec' && !nRec)) ilCat = 'all';
  $('#gpIndCats').innerHTML = '<button type="button" role="tab" data-cat="all" class="' + (ilCat === 'all' ? 'is-on' : '') + '">Todos <i>' + all.length + '</i></button>' +
    (G ? '<button type="button" role="tab" data-cat="sets" class="' + (ilCat === 'sets' ? 'is-on' : '') + '">Mis grupos <i>' + state.indSets.length + '</i></button>' : '') +
    (nFav ? '<button type="button" role="tab" data-cat="fav" class="gp-il-cat-fav' + (ilCat === 'fav' ? ' is-on' : '') + '">★ Favoritos <i>' + nFav + '</i></button>' : '') +
    (nAct ? '<button type="button" role="tab" data-cat="act" class="' + (ilCat === 'act' ? 'is-on' : '') + '">Activos <i>' + nAct + '</i></button>' : '') +
    (nRec ? '<button type="button" role="tab" data-cat="rec" class="' + (ilCat === 'rec' ? 'is-on' : '') + '">Recientes <i>' + nRec + '</i></button>' : '') +
    cats.map(c => '<button type="button" role="tab" data-cat="' + c[0] + '" class="' + (ilCat === c[0] ? 'is-on' : '') + '">' + c[1] + ' <i>' + all.filter(d => d.cat === c[0]).length + '</i></button>').join('');
  if(ilCat === 'sets'){ $('#gpIndList').innerHTML = G.html(); return; }
  let list = all.filter(d => (ilCat === 'all' || d.cat === ilCat || (ilCat === 'fav' && favs.includes(d.type)) || (ilCat === 'act' && counts[d.type]) || (ilCat === 'rec' && rec.includes(d.type))) && (!q || q.split(/\s+/).every(w => d.hay.includes(w))));
  if(q) list.sort((a, b) => (ilNorm(b.name).startsWith(q) ? 1 : 0) - (ilNorm(a.name).startsWith(q) ? 1 : 0));
  else if(ilCat === 'rec') list.sort((a, b) => rec.indexOf(a.type) - rec.indexOf(b.type));
  else { const ord = d => IL_CATS.findIndex(c => c[0] === d.cat) * 100 + (Object.keys(IL_INFO).indexOf(d.type) + 1 || 50 + Object.keys(DEFS).indexOf(d.type) / 100); list.sort((a, b) => ord(a) - ord(b)); }
  ilSel = Math.min(ilSel, Math.max(0, list.length - 1));
  const hl = name => { if(!q) return escapeHtml(name); const n = ilNorm(name), i = n.indexOf(q.split(/\s+/)[0]); if(i < 0) return escapeHtml(name);
    const L = q.split(/\s+/)[0].length; return escapeHtml(name.slice(0, i)) + '<mark>' + escapeHtml(name.slice(i, i + L)) + '</mark>' + escapeHtml(name.slice(i + L)); };
  let lastCat = null, html = '';
  list.forEach((d, idx) => {
    if(!q && ilCat === 'all' && d.cat !== lastCat){ lastCat = d.cat; html += '<div class="gp-il-sec">' + (IL_CATS.find(c => c[0] === d.cat) || IL_CATS[IL_CATS.length - 1])[1] + '</div>'; }
    const c = IL_CATS.find(x => x[0] === d.cat) || IL_CATS[IL_CATS.length - 1], n = counts[d.type] || 0;
    html += '<button type="button" role="option" data-add="' + d.type + '" class="gp-il-row' + (n ? ' is-active' : '') + (idx === ilSel ? ' is-sel' : '') + '" aria-selected="' + (idx === ilSel) + '">' +
      '<span class="gp-il-ico gp-il-' + c[0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + c[2] + '</svg></span>' +
      '<span class="gp-il-txt"><b>' + hl(d.name) + '</b>' + (d.desc ? '<small>' + d.desc + '</small>' : '') + '</span>' +
      '<span class="gp-il-meta">' + '<span class="gp-il-fav' + (favs.includes(d.type) ? ' is-on' : '') + '" role="button" tabindex="-1" data-fav="' + d.type + '" title="' + (favs.includes(d.type) ? 'Quitar de favoritos' : 'Agregar a favoritos') + '" aria-label="Favorito"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg></span>' + (n ? '<span class="gp-il-on">✓ ' + (d.type === 'vol' || n === 1 ? 'Activo' : 'Activo ×' + n) + '</span>' : '') +
      '<span class="gp-il-where">' + (d.pane === 'main' ? 'Sobre el precio' : 'Panel propio') + '</span></span></button>';
  });
  $('#gpIndList').innerHTML = html || '<p class="gp-il-empty">No hay indicadores con “' + escapeHtml($('#gpIndSearch').value.trim()) + '”. Prueba con otra palabra o elige “Todos”.</p>';
}
$('#gpIndBtn').addEventListener('click', () => {
  $('#gpIndSearch').value = ''; ilCat = 'all'; ilSel = 0;
  renderIndLib();
  openModal(indModal);
  $('#gpIndList').scrollTop = 0;
  if(window.matchMedia && matchMedia('(hover: hover)').matches) setTimeout(() => $('#gpIndSearch').focus(), 30);
});
$('#gpIndSearch').addEventListener('input', () => { ilSel = 0; renderIndLib(); });
$('#gpIndCats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if(!b) return; ilCat = b.dataset.cat; ilSel = 0; renderIndLib(); $('#gpIndList').scrollTop = 0; });
$('#gpIndSearch').addEventListener('keydown', e => {
  const rows = [...document.querySelectorAll('#gpIndList [data-add]')];
  if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
    e.preventDefault(); if(!rows.length) return;
    ilSel = (ilSel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
    rows.forEach((r, i) => { r.classList.toggle('is-sel', i === ilSel); r.setAttribute('aria-selected', i === ilSel); });
    rows[ilSel].scrollIntoView({ block: 'nearest' });
  } else if(e.key === 'Enter'){ e.preventDefault(); if(rows[ilSel]) rows[ilSel].click(); }
  else if(e.key === 'Escape') closeModal(indModal);
});
$('#gpIndList').addEventListener('click', e => {
  if(ilCat === 'sets'){ if(window.GPGrupos) window.GPGrupos.clic(e, () => renderIndLib(), () => closeModal(indModal)); return; }
  const f = e.target.closest('[data-fav]');
  if(f){ e.stopPropagation(); const t = f.dataset.fav, a = state.indFavs; const i = a.indexOf(t); if(i >= 0) a.splice(i, 1); else a.push(t); saveState(); renderIndLib(); return; }
  const b = e.target.closest('[data-add]'); if(!b) return;
  const type = b.dataset.add;
  if(type === 'vol' && state.indicators.some(i => i.type === 'vol')){ closeModal(indModal); return; }
  const def = DEFS[type];
  const params = {};
  if(def) def.params.forEach(p => { params[p.key] = p.type === 'lines' ? JSON.parse(JSON.stringify(p.def)) : p.def; });
  state.indicators.push({ id: type + Date.now().toString(36), type, params });
  state.indRecent = [type].concat((state.indRecent || []).filter(t => t !== type)).slice(0, 8);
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
/* tamano y ajustes de Renko, rango, ruptura, Kagi y punto y figura (se guardan por tipo; el precio fijo, por activo) */
function openFormaSettings(){
  const tipo = state.type, def = TIPOS.DEFS[tipo]; if(!def) return;
  openSettings({ def, values: formaCfg(tipo), reopen: openFormaSettings, apply: params => {
    const v = state.shape[tipo] || {}, fix = Object.assign({}, v.fix); delete fix[state.symbol]; if(params.m === 'fix' && +params.fix > 0) fix[state.symbol] = +params.fix;
    const g = Object.assign({}, params, { fix }); if(params.m === 'fix' && !(+params.fix > 0)) g.m = 'atr';
    state.shape = Object.assign({}, state.shape, { [tipo]: g }); saveState(); caja = null; cambiaForma();
    if(caja && caja.subio) toast('Ese tamaño es demasiado pequeño para todas las velas cargadas: se usó ' + fmt(caja.v) + '.', 5000);
  } });
}
/* vuelve a armar lo que se ve (otro tipo de grafico u otro tamano) */
function cambiaForma(){
  if(!srcBars.length) return;
  bars = esForma() ? arma() : srcBars; createMainSeries(); mainSeries.setData(seriesData()); updateIndicatorData(true);
  if(window.gpDraw) window.gpDraw.refresh(); verFinal(); autoScaleAll(); renderLegend(); setTimeout(ensureWarmHistory, 0);
}
function ponTipo(t){
  if(!TIPOS.valido(t)) return; const antes = esForma(); state.type = t; saveState(); updateHeader(); if(!bars.length) return;
  if(!antes && !esForma()){ createMainSeries(); mainSeries.setData(seriesData()); ajustaBase(); renderLegend(); return; }
  cambiaForma();
  if(esForma() && !noteOnce.has('forma-' + t)){ noteOnce.add('forma-' + t); toast((t === 'lb' ? TIPOS.nombre(t) + ': aparece una línea nueva solo cuando el precio rompe las anteriores.' : formaTxt() + ': solo avanza cuando el precio se mueve lo suficiente.') + ' La última pieza, más clara, es el precio de ahora. Toca “' + formaTxt() + '” arriba para cambiar el tamaño.', 7500); }
}
function openSettings(ed){
  const def = ed.def;
  editing = ed;
  $('#gpSetTitle').textContent = def.name;
  const p = ed.values;
  const field = pp => {
    const v = p[pp.key];
    if(pp.type === 'select') return '<select name="' + pp.key + '">' + pp.options.map(o => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + (o[2] && o[0] !== v ? ' disabled' : '') + '>' + o[1] + '</option>').join('') + '</select>';
    if(pp.type === 'color') return '<input type="color" name="' + pp.key + '" value="' + v + '" title="' + pp.label + '">';
    return '<input type="number" inputmode="decimal" name="' + pp.key + '" value="' + v + '" min="' + pp.min + '" max="' + pp.max + '" step="' + (pp.step || 1) + '">';
  };
  const byKey = k => def.params.find(x => x.key === k);
  const colorsOf = pp => [].concat(pp.color || []);
  /* dic-2026: con muchos grupos (VMC, Trap Detector...) cada grupo se pliega (el primero abierto) para que la ventana
     no sea una lista interminable; con pocos grupos se ve igual que antes */
  const rows = list => { let html = '', group = null, nG = 0;
    const many = new Set(list.map(x => x.group).filter(Boolean)).size >= 4;
    list.forEach(pp => {
      if(pp.type === 'color' && list.some(x => colorsOf(x).includes(pp.key))) return; // va en la fila de su casilla
      if(pp.group && pp.group !== group){ group = pp.group;
        if(many){ html += (nG ? '</div></details>' : '') + '<details class="gp-set-fold"' + (nG ? '' : ' open') + '><summary class="gp-set-group">' + pp.group + '</summary><div class="gp-set-fold-body">'; nG++; }
        else html += '<div class="gp-set-group">' + pp.group + '</div>'; }
      if(pp.type === 'bool') html += '<label class="gp-set-check"><span><input type="checkbox" name="' + pp.key + '"' + (p[pp.key] ? ' checked' : '') + '> ' + pp.label + '</span>' +
        (pp.color ? '<span class="gp-set-colors">' + colorsOf(pp).map(k => field(byKey(k))).join('') + '</span>' : '') + '</label>';
      else html += '<label' + (pp.when ? ' data-when="' + pp.when.join('=') + '"' + (String(p[pp.when[0]]) === pp.when[1] ? '' : ' hidden') : '') + '>' + pp.label + field(pp) + '</label>';
    });
    if(many && nG) html += '</div></details>';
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
    (gen && k === 'vis' ? genVisHtml(ed.ind) : '') +
    (k === 'in' && def.credit ? '<p class="gp-muted gp-set-note gp-set-credit">' + escapeHtml(def.credit) + '</p>' : '') +
    (k === 'in' && def.alerts ? '<p class="gp-muted gp-set-note">Alertas propias de este indicador: ' + def.alerts.map(a => escapeHtml(a[1])).join(' · ') + '. Se crean en el panel Alertas → Condición “Indicador, volumen o combinada”.</p>' : '') +
    (k === 'in' && ed.ind ? indActsHtml(ed.ind, def) : '');
  $('#gpSetForm').innerHTML = (tabs.length > 1 || linesP ? '<div class="gp-set-tabs">' + tabs.map(([k, n], i) => '<button type="button"' + (i ? '' : ' class="is-on"') + ' data-tab="' + k + '">' + n + '</button>').join('') +
      (linesP ? '<button type="button" class="gp-ma-plus" data-ma-plus title="Agregar medias" aria-label="Agregar medias">+</button>' : '') + '</div>' : '') +
    (linesP ? '<div class="gp-ma-addmenu" id="gpMaAdd" hidden></div>' : '') +
    tabs.map(([k], i) => '<div class="gp-set-pane" data-pane="' + k + '"' + (i ? ' hidden' : '') + '>' + paneHtml(k) + '</div>').join('') +
    (def.params.length || gen ? '<div class="gp-set-foot"><button class="gp-set-reset" type="button" data-act="reset">Por defecto</button><button class="gp-primary" type="submit">Aplicar</button></div>'
      : '<p class="gp-muted">Este indicador no tiene ajustes.</p>') + (def === CHART_DEF ? '<button type="button" class="gp-link gp-set-guia" data-abretz>Zona horaria: ' + ZONA.nombre(state.tz) + ' (' + ZONA.desfase(state.tz) + ')</button>' : '') + (def === CHART_DEF && window.GPGuia ? '<button type="button" class="gp-link gp-set-guia" data-guia>Ver la guía rápida</button>' : '');
  setModal.querySelector('.gp-dialog').classList.toggle('gp-dialog-ma', !!linesP);
  if(linesP) renderMaRows();
  openModal(setModal);
}
/* ---- orden, panel compartido y copia de un indicador (dic-2026). El orden de la lista es el orden de los paneles ---- */
function indActsHtml(ind, def){
  const i = state.indicators.indexOf(ind), own = def.pane !== 'main';
  const prevOwn = state.indicators.slice(0, i).some(x => DEFS[x.type] && DEFS[x.type].pane !== 'main' && !DEFS[x.type].profile);
  return '<div class="gp-set-iacts"><span>Indicador:</span>' +
    '<button type="button" class="gp-btn gp-btn-sm" data-iact="up"' + (i <= 0 ? ' disabled' : '') + ' title="Subir (cambia el orden de los paneles)">↑ Subir</button>' +
    '<button type="button" class="gp-btn gp-btn-sm" data-iact="down"' + (i >= state.indicators.length - 1 ? ' disabled' : '') + ' title="Bajar">↓ Bajar</button>' +
    '<button type="button" class="gp-btn gp-btn-sm" data-iact="dup" title="Agregar otra copia independiente con los mismos ajustes">Duplicar</button>' +
    (own ? '<label class="gp-set-check gp-set-join"><span><input type="checkbox" data-iact="join"' + (ind.joinPrev ? ' checked' : '') + (prevOwn ? '' : ' disabled') + '> En el mismo panel que el indicador de arriba</span></label>' : '') + '</div>';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-iact]'); if(!b || !editing || !editing.ind || b.tagName === 'INPUT') return;
  const ind = editing.ind, L = state.indicators, i = L.indexOf(ind); if(i < 0) return;
  const a = b.dataset.iact;
  if(a === 'up' && i > 0){ L.splice(i, 1); L.splice(i - 1, 0, ind); }
  else if(a === 'down' && i < L.length - 1){ L.splice(i, 1); L.splice(i + 1, 0, ind); }
  else if(a === 'dup'){ const c = JSON.parse(JSON.stringify(ind)); c.id = ind.type + Date.now().toString(36); delete c.joinPrev; L.splice(i + 1, 0, c); toast('Copia agregada: se ajusta por separado.'); }
  else return;
  saveState(); rebuildIndicators(); editing.reopen && editing.reopen();
});
document.addEventListener('change', e => {
  const b = e.target.closest('input[data-iact="join"]'); if(!b || !editing || !editing.ind) return;
  editing.ind.joinPrev = b.checked; if(!b.checked) delete editing.ind.joinPrev;
  saveState(); rebuildIndicators();
});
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
// casillas que solo sirven con cierta opcion elegida ("Precio fijo" pide el precio; "Porcentaje", el %)
$('#gpSetForm').addEventListener('change', e => e.currentTarget.querySelectorAll('[data-when]').forEach(l => { const [k, v] = l.dataset.when.split('='), c = e.currentTarget.elements[k]; if(c) l.hidden = c.value !== v; }));
$('#gpSetForm').addEventListener('click', e => {
  const menu = $('#gpMaAdd');
  { const z = e.target.closest('[data-abretz]'); if(z){ e.stopPropagation(); closeModal(setModal); abreTz(tzBtn); return; } }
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
const dblDowns = []; // la biblioteca cuenta dos clics seguidos aunque sean en sitios distintos: exigir el mismo sitio
container.addEventListener('pointerdown', e => { dblDowns.push({ x: e.clientX, y: e.clientY, t: Date.now() }); if(dblDowns.length > 2) dblDowns.shift(); }, true);
chart.subscribeDblClick(param => {
  if(!param || !param.point) return;
  if(dblDowns.length === 2 && Math.hypot(dblDowns[0].x - dblDowns[1].x, dblDowns[0].y - dblDowns[1].y) > 10) return;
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

/* ------------------------------ monedas: nombre, logo y datos de mercado ------------------------------
   Lista de las ~250 monedas mas grandes de CoinGecko (un solo pedido, CORS abierto, se guarda 12 h en
   el navegador): nombre ("Bitcoin"), logo, capitalizacion, oferta... para el buscador, la lista y el
   panel de detalle. Lo que no esta ahi usa el logo de CoinCap y, si tampoco hay, una letra. */
const COINS = {};
const COIN_STORE = 'skc-gp-monedas-v1';
function setCoins(list){
  (list || []).forEach(c => { const k = String(c.symbol || '').toUpperCase(); if(k && !COINS[k]) COINS[k] = c; });
}
(function(){
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(COIN_STORE) || 'null'); } catch(e){}
  if(cached && cached.list) setCoins(cached.list);
  if(cached && Date.now() - cached.t < 12 * 36e5) return;
  fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1')
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(list => {
      const slim = list.map(c => ({ symbol: c.symbol, name: c.name, image: c.image, market_cap: c.market_cap, fully_diluted_valuation: c.fully_diluted_valuation,
        circulating_supply: c.circulating_supply, total_supply: c.total_supply, max_supply: c.max_supply, market_cap_rank: c.market_cap_rank, total_volume: c.total_volume }));
      Object.keys(COINS).forEach(k => delete COINS[k]); setCoins(slim);
      try { localStorage.setItem(COIN_STORE, JSON.stringify({ t: Date.now(), list: slim })); } catch(e){}
      if(!symModal.hidden) renderSymbolResults();
      renderWatchlist(); renderDetail();
    }).catch(() => {});
})();
const coinName = base => NOMBRES[base] || (COINS[base] && COINS[base].name) || '';
const coinRank = base => (COINS[base] && COINS[base].market_cap_rank) || 9999;
function hueOf(str){ let h = 0; for(const ch of String(str)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
function letterLogo(base, cls){
  const t = String(base || '?').replace(/^1000+/, '').slice(0, 1) || '?';
  return '<span class="gp-logo gp-logo-txt ' + (cls || '') + '" style="background:hsl(' + hueOf(base) + ',45%,38%)">' + escapeHtml(t) + '</span>';
}
function coinLogo(base, cls){
  const b = String(base || '').replace(/^1000+/, '');
  const cg = COINS[b] && COINS[b].image ? COINS[b].image.replace('/large/', '/small/') : '';
  const cc = /^[A-Z0-9]{1,12}$/.test(b) ? 'https://assets.coincap.io/assets/icons/' + b.toLowerCase() + '@2x.png' : '';
  if(!cg && !cc) return letterLogo(b, cls);
  return '<img class="gp-logo ' + (cls || '') + '" alt="" loading="lazy" decoding="async" src="' + escapeHtml(cg || cc) + '"' +
    (cg && cc ? ' data-alt="' + escapeHtml(cc) + '"' : '') + ' data-base="' + escapeHtml(b) + '">';
}
/* si un logo no existe: el segundo intento y luego la letra (sin onerror en linea: lo prohibe la CSP) */
document.addEventListener('error', e => {
  const im = e.target;
  if(!im || im.tagName !== 'IMG' || !im.classList.contains('gp-logo')) return;
  if(im.dataset.alt){ const a = im.dataset.alt; delete im.dataset.alt; im.src = a; return; }
  const span = document.createElement('span');
  span.innerHTML = letterLogo(im.dataset.base || '?', [...im.classList].filter(c => c !== 'gp-logo').join(' '));
  im.replaceWith(span.firstChild);
}, true);
const exLogo = (ex, cls) => '<img class="gp-exlogo ' + (cls || '') + '" alt="" src="' + EX_LOGO(ex) + '" title="' + escapeHtml(EX_LABEL[ex] || ex) + '">';
/* dic-2026: instrumentos no cripto (acciones, indices, oro...) llevan su letra: no hay logo gratuito fiable */
const isTradfiId = id => /^HL[XP]:/.test(id || '');
function logoForSym(s, cls){ return s && (s.letter || s.tradfi || symCat(s) !== 'crypto' && !COINS[s.base]) ? letterLogo(s.base, (cls || '') + ' gp-logo-tf') : coinLogo(s ? s.base : '', cls); }
function logoFor(id, cls){ const m = symMeta(id); if(m) return logoForSym(m, cls); return isTradfiId(id) ? letterLogo(baseOf(id), (cls || '') + ' gp-logo-tf') : coinLogo(baseOf(id), cls); }
function nameFor(id){ const m = symMeta(id); return (m && m.name) || coinName(baseOf(id)); }

/* ------------------------------ buscador de simbolos (como TradingView) ------------------------------
   Arriba: tipo (Todo / Cripto / Spot / Futuros / Acciones, indices y divisas) y fuente (exchange).
   Cada fila es un par (ej. BTC/USDT spot) en el primer exchange que lo tiene, con "+N" para ver
   los demas exchanges donde tambien esta. Se abre tambien escribiendo directo sobre el grafico. */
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
let symType = 'all', symSrc = 'ALL', symOpen = new Set(), symSel = 0;
$('#gpSymBtn').addEventListener('click', () => openSymbolSearch(''));
let symRenderTimer = null;
function renderSymbolResultsSoon(){ clearTimeout(symRenderTimer); symRenderTimer = setTimeout(renderSymbolResults, 60); }
let symPickCb = null; // si viene, el simbolo elegido se entrega aqui (agregar a la lista, crear alerta) en vez de abrirlo
function openSymbolSearch(initial, onPick){
  symPickCb = typeof onPick === 'function' ? onPick : null;
  openModal(symModal);
  const inp = $('#gpSymInput');
  inp.value = initial || '';
  symOpen = new Set(); symSel = 0;
  // foco inmediato: si se enfoca tarde, las letras que siguen (escribiendo rapido) se pierden
  const toEnd = () => { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); };
  toEnd(); setTimeout(() => { if(document.activeElement !== inp) toEnd(); }, 30);
  renderSymbolFilters();
  renderSymbolResults();
  Object.keys(EXCHANGES).forEach(ex => loadSymbols(ex).then(renderSymbolResultsSoon));
}
/* dic-2026: buscador UNIVERSAL. Categorias por clase de activo (Cripto, Acciones, Indices, Materias primas,
   Divisas, ETF, Bonos) ademas de Spot / Perpetuos. Cada fila dice que ES el instrumento (accion, ETF, contrato
   perpetuo que sigue al activo...), de donde salen los datos y con que gráfico se abre. Busca por ticker,
   nombre, palabras en español/ingles y tolera un error de tipeo. Con la casilla vacia: favoritos, recientes y
   busquedas recientes. */
const SYM_TYPES = [['all', 'Todo'], ['crypto', 'Cripto'], ['stock', 'Acciones'], ['index', 'Índices'], ['commodity', 'Materias primas'],
  ['forex', 'Divisas'], ['etf', 'ETF'], ['bond', 'Bonos'], ['macro', 'Economía'], ['spot', 'Spot'], ['perp', 'Perpetuos']];
const CAT_NAME = { crypto: 'Cripto', stock: 'Acción', index: 'Índice', commodity: 'Materia prima', forex: 'Divisa', etf: 'ETF', bond: 'Renta fija', macro: 'Economía', formula: 'Fórmula', other: 'Otro' };
/* activos no cripto que tambien listan los exchanges cripto (Bitunix, acciones tokenizadas...) */
const CRYPTO_TRADFI = { XAU: 'commodity', XAG: 'commodity', CL: 'commodity', BZ: 'commodity', NG: 'commodity', COPPER: 'commodity', XPT: 'commodity', XPD: 'commodity',
  SPY: 'etf', QQQ: 'etf', IWM: 'etf', DIA: 'etf', GDX: 'etf', IBIT: 'etf', BITO: 'etf', EWZ: 'etf', EWJ: 'etf', EWY: 'etf', EWT: 'etf' };
function symCat(s){
  if(s.cat) return s.cat === 'crypto' ? 'crypto' : s.cat;
  if(CRYPTO_TRADFI[s.base] && !COINS[s.base]) return CRYPTO_TRADFI[s.base];
  return s.stock ? 'stock' : 'crypto';
}
const RECENT_KEY = 'skc-gp-recientes', QHIST_KEY = 'skc-gp-busquedas';
const readLS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return Array.isArray(v) ? v : d; } catch(e){ return d; } };
const writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){ /* almacenamiento lleno: no pasa nada, solo no se recuerda */ } };
function noteRecent(id, query){
  writeLS(RECENT_KEY, [id].concat(readLS(RECENT_KEY, []).filter(x => x !== id)).slice(0, 10));
  const q = String(query || '').trim();
  if(q.length >= 2) writeLS(QHIST_KEY, [q].concat(readLS(QHIST_KEY, []).filter(x => x.toLowerCase() !== q.toLowerCase())).slice(0, 8));
}
if(!Array.isArray(state.symFavs)) state.symFavs = [];
function renderSymbolFilters(){
  $('#gpSymTypes').innerHTML = SYM_TYPES.map(([k, n]) => '<button type="button" data-st="' + k + '" class="' + (k === symType ? 'is-on' : '') + '">' + n +
    (k === symType && k !== 'all' ? '<i aria-hidden="true">✕</i>' : '') + '</button>').join('');
  const src = symSrc === 'ALL' ? 'Todas las fuentes' : EX_LABEL[symSrc];
  $('#gpSymSrcBtn').innerHTML = (symSrc === 'ALL' ? '' : exLogo(symSrc, 'gp-exlogo-sm')) + '<span>' + src + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  $('#gpSymSrcBtn').classList.toggle('is-on', symSrc !== 'ALL');
  $('#gpSymSrcMenu').innerHTML = '<button type="button" data-src="ALL" class="' + (symSrc === 'ALL' ? 'is-on' : '') + '"><span class="gp-ss-all">∗</span><span>Todas las fuentes</span></button>' +
    Object.keys(EXCHANGES).map(ex => '<button type="button" data-src="' + ex + '" class="' + (ex === symSrc ? 'is-on' : '') + '">' + exLogo(ex, 'gp-exlogo-sm') + '<span>' + EX_LABEL[ex] + '</span><small>' +
      (EXCHANGES[ex].tradfi ? 'Acciones, índices…' : EXCHANGES[ex].market === 'perp' ? 'Perpetuos' : 'Spot') + '</small></button>').join('');
}
$('#gpSymTypes').addEventListener('click', e => {
  const b = e.target.closest('[data-st]'); if(!b) return;
  symType = b.dataset.st === symType ? 'all' : b.dataset.st; symSel = 0;
  renderSymbolFilters(); renderSymbolResults(); $('#gpSymInput').focus();
});
$('#gpSymSrcBtn').addEventListener('click', e => { e.stopPropagation(); $('#gpSymSrcMenu').hidden = !$('#gpSymSrcMenu').hidden; });
$('#gpSymSrcMenu').addEventListener('click', e => {
  const b = e.target.closest('[data-src]'); if(!b) return;
  symSrc = b.dataset.src; $('#gpSymSrcMenu').hidden = true; symSel = 0;
  renderSymbolFilters(); renderSymbolResults(); $('#gpSymInput').focus();
});
symModal.addEventListener('click', e => { if(!e.target.closest('.gp-ss-src')) $('#gpSymSrcMenu').hidden = true; });
$('#gpSymClear').addEventListener('click', () => { $('#gpSymInput').value = ''; symSel = 0; renderSymbolResults(); $('#gpSymInput').focus(); });
$('#gpSymInput').addEventListener('input', () => { symSel = 0; symOpen = new Set(); renderSymbolResults(); });
$('#gpSymInput').addEventListener('keydown', e => {
  const rows = [...$('#gpSymList').querySelectorAll('.gp-ss-row')];
  if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
    e.preventDefault();
    if(!rows.length) return;
    symSel = (symSel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
    rows.forEach((r, i) => r.classList.toggle('is-sel', i === symSel));
    rows[symSel].scrollIntoView({ block: 'nearest' });
  } else if(e.key === 'Enter'){
    const r = rows[symSel] || rows[0]; if(r) pickSymbolRow(r);
  } else if(e.key === 'Escape') closeModal(symModal);
});
function normQuery(v){ return String(v || '').trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\/\-\s_:]/g, '').replace(/\.P$/, ''); }
/* distancia de edicion con tope (para tolerar un error de tipeo sin recorrer todo) */
function lev(a, b, max){
  if(Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for(let i = 1; i <= a.length; i++){
    const cur = [i]; let best = i;
    for(let j = 1; j <= b.length; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if(cur[j] < best) best = cur[j];
    }
    if(best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
const wordsCache = new WeakMap();
function symWords(s){
  let w = wordsCache.get(s);
  if(!w){
    const nm = s.name || coinName(s.base);
    w = { name: plain(nm), parts: String(nm || '').split(/[\s()\/·,—-]+/).map(plain).filter(x => x.length > 1),
      extra: String(s.words || '').split(/\s+/).map(plain).filter(Boolean).concat(ALIAS[s.base] ? ALIAS[s.base].split(' ').map(plain) : []) };
    wordsCache.set(s, w);
  }
  return w;
}
function symbolMatches(s, q, fuzzy){
  if(!q) return COINS[s.base] ? 1 + (300 - Math.min(300, coinRank(s.base))) / 300 : s.tradfi ? 0.5 + Math.min(0.49, (s.vol24 || 0) / 1e9) : s.market === 'index' ? 0.3 : 0; // TOTAL3, CPI...: al final, pero visibles con su filtro
  const pq = plain(q);
  if(s.sym === q) return 5;
  if(s.base === q) return 4.5;
  if((s.base + s.quote) === q) return 5;
  const w = symWords(s);
  if(pq && w.extra.includes(pq)) return (s.tradfi ? 4.6 : 3.4) + (w.extra[0] === pq ? 0.05 : 0); // la primera palabra es el nombre principal
  if(q.startsWith(s.base) && (s.base + s.quote).startsWith(q)) return 4.2; // "BTCUS" -> BTCUSD / BTCUSDT
  if(s.base.startsWith(q)) return 3;
  if(pq && w.name && w.name.startsWith(pq)) return 2.8;
  if(pq && w.parts.some(x => x.startsWith(pq))) return 2.6;
  if(pq && w.extra.some(x => x.startsWith(pq))) return 2.5;
  if(pq.length >= 4 && w.name && w.name.includes(pq)) return 2.3;
  if(s.sym.includes(q)) return 1.5;
  if(fuzzy && pq.length >= 4){
    const max = pq.length >= 7 ? 2 : 1;
    const cands = [s.base].concat(w.parts.slice(0, 2), w.extra);
    if(cands.some(c => c && c.length >= 3 && lev(pq, c, max) <= max)) return 1.1;
  }
  return 0;
}
const QUOTE_RANK = { USDT: 0, USD: 1, USDC: 2, FDUSD: 3, EUR: 4 };
function typeTag(s){
  if(s.tag) return s.tag;
  const c = symCat(s);
  if(s.tradfi) return (CAT_NAME[c] || 'Otro').toUpperCase() + ' · CONTRATO PERPETUO';
  if(c !== 'crypto') return (CAT_NAME[c] || '').toUpperCase() + (s.market === 'perp' ? ' · PERPETUO CRIPTO' : ' · TOKENIZADO');
  return s.market === 'perp' ? 'PERPETUO' : 'SPOT CRIPTO';
}
function hiLite(txt, q){
  const t = String(txt);
  if(q && t.toUpperCase().startsWith(q)) return '<mark>' + escapeHtml(t.slice(0, q.length)) + '</mark>' + escapeHtml(t.slice(q.length));
  return escapeHtml(t);
}
const starSvg = on => '<svg viewBox="0 0 24 24" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/></svg>';
function symRowHtml(s, q, more, groupKey, sub){
  const name = s.name || coinName(s.base);
  const label = s.label || (s.tradfi ? s.base : s.base + s.quote + (s.market === 'perp' ? '.P' : ''));
  const fav = state.symFavs.includes(s.id);
  const where = s.tradfi ? [s.country, s.venue].filter(x => x && x !== '—').join(' · ') : '';
  return '<div class="gp-ss-row' + (sub ? ' gp-ss-subrow' : '') + '" role="button" tabindex="-1" data-id="' + s.id + '">' +
    (sub ? '<span class="gp-ss-indent"></span>' : logoForSym(s)) +
    '<span class="gp-ss-main"><b>' + hiLite(label, q) + '</b><small>' + (name ? escapeHtml(name) : escapeHtml(s.base + ' / ' + s.quote)) +
      ' <em class="gp-ss-tag gp-ss-tag-' + symCat(s) + '">' + typeTag(s) + '</em>' + (where ? ' <span class="gp-ss-where">' + escapeHtml(where) + '</span>' : '') + '</small></span>' +
    '<button type="button" class="gp-ss-fav' + (fav ? ' is-on' : '') + '" data-fav="' + s.id + '" title="' + (fav ? 'Quitar de favoritos' : 'Agregar a favoritos') + '" aria-label="Favorito">' + starSvg(fav) + '</button>' +
    '<span class="gp-ss-ex">' + escapeHtml(EX_LABEL[s.ex]) + '</span>' +
    (more ? '<button type="button" class="gp-ss-more' + (symOpen.has(groupKey) ? ' is-open' : '') + '" data-more="' + escapeHtml(groupKey) + '" title="Ver en otras fuentes">+' + more +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' : '<span class="gp-ss-more-ph"></span>') +
    exLogo(s.ex) + '</div>';
}
function okTypeOf(s){
  if(symType === 'all') return true;
  if(symType === 'spot') return s.market === 'spot';
  if(symType === 'perp') return s.market === 'perp';
  return symCat(s) === symType;
}
function emptyStateHtml(title, text, extra){
  return '<div class="gp-empty"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="21" cy="21" r="12"/><path d="M30 30l9 9"/><path d="M16 21h10"/></svg>' +
    '<b>' + title + '</b><p>' + text + '</p>' + (extra || '') + '</div>';
}
function renderSymbolResults(){
  const raw = $('#gpSymInput').value;
  const q = normQuery(raw);
  const exs = symSrc === 'ALL' ? Object.keys(EXCHANGES) : [symSrc];
  const collect = fuzzy => {
    const out = [];
    exs.forEach(ex => (symbolCache[ex] || []).forEach(s => {
      if(!okTypeOf(s)) return;
      const m = symbolMatches(s, q, fuzzy);
      if(m > 0) out.push({ s, score: m });
    }));
    return out;
  };
  let scored = collect(false), fuzzyOnly = false;
  if(q && scored.length < 3){ const fz = collect(true); if(fz.length > scored.length){ fuzzyOnly = !scored.length; scored = fz; } }
  // agrupar el mismo par (moneda + cotizacion + tipo) de varias fuentes en una sola fila
  const groups = new Map();
  scored.forEach(x => {
    const k = x.s.tradfi ? 'tf|' + x.s.base + '|' + symCat(x.s) : x.s.base + '|' + x.s.quote + '|' + x.s.market + '|' + (x.s.stock ? 1 : 0);
    let g = groups.get(k);
    if(!g){ g = { key: k, score: x.score, items: [] }; groups.set(k, g); }
    g.score = Math.max(g.score, x.score); g.items.push(x.s);
  });
  const list = [...groups.values()];
  list.forEach(g => g.items.sort((a, b) => EX_ORDER[a.ex] - EX_ORDER[b.ex]));
  list.sort((a, b) => b.score - a.score || coinRank(a.items[0].base) - coinRank(b.items[0].base) ||
    (QUOTE_RANK[a.items[0].quote] ?? 9) - (QUOTE_RANK[b.items[0].quote] ?? 9) || (a.items[0].market === 'spot' ? 0 : 1) - (b.items[0].market === 'spot' ? 0 : 1) || (b.items[0].vol24 || 0) - (a.items[0].vol24 || 0) ||
    b.items.length - a.items.length || a.items[0].sym.localeCompare(b.items[0].sym));
  const top = list.slice(0, 60);
  const loading = exs.some(ex => !symbolCache[ex] && !symbolCache[ex + '_err']);
  const errs = exs.filter(ex => symbolCache[ex + '_err'] && !(symbolCache[ex] || []).length);
  const rowsOf = gs => gs.map(g => {
    const first = g.items[0], rest = g.items.slice(1);
    return symRowHtml(first, q, rest.length, g.key) + (symOpen.has(g.key) ? rest.map(s => symRowHtml(s, q, 0, '', true)).join('') : '');
  }).join('');
  let html = '';
  // formulas como ETH.D/BTC.D o (TOTAL3-USDT)/ETH: primera fila = abrir ese grafico combinado
  const FXA = EXCHANGES.FX;
  if(FXA && FXA.isFormula(raw)){
    const ex = FXA.canonical(raw);
    if(ex) html += '<div class="gp-sym-sec">Gráfico combinado <span>· cada vela se calcula con las velas de cada símbolo</span></div>' + symRowHtml(FXA.metaOf(ex), '', 0, '');
  }
  if(!q){
    // casilla vacia: favoritos, recientes y busquedas recientes
    const metaOk = id => { const m = symMeta(id); return m && okTypeOf(m) ? m : null; };
    // "Populares": una seleccion fija de los mas buscados (cripto y mercados tradicionales), sin repetir favoritos ni recientes
    const POP = ['BTC', 'ETH', 'SOL', 'XRP', 'NVDA', 'AAPL', 'TSLA', 'GOLD', 'SILVER', 'CL', 'SP500', 'XYZ100', 'EUR'];
    const seen = new Set(state.symFavs.concat(readLS(RECENT_KEY, []).slice(0, 6)));
    const popI = g => { const i = POP.indexOf(g.items[0].base); return i < 0 ? 99 : i; };
    if(symType === 'all') top.sort((a, b) => popI(a) - popI(b));
    for(let i = top.length - 1; i >= 0; i--) if(top[i].items.every(x => seen.has(x.id))) top.splice(i, 1);
    const favs = state.symFavs.map(metaOk).filter(Boolean), recent = readLS(RECENT_KEY, []).map(metaOk).filter(Boolean).filter(m => !state.symFavs.includes(m.id)).slice(0, 6);
    const qh = readLS(QHIST_KEY, []);
    if(qh.length && symType === 'all') html += '<div class="gp-ss-chips">' + qh.map(t => '<button type="button" data-q="' + escapeHtml(t) + '">' + escapeHtml(t) + '</button>').join('') +
      '<button type="button" class="gp-ss-chips-clear" data-qclear="1" title="Borrar búsquedas recientes">Borrar</button></div>';
    if(favs.length) html += '<div class="gp-sym-sec">★ Favoritos</div>' + favs.map(s => symRowHtml(s, '', 0, '')).join('');
    if(recent.length) html += '<div class="gp-sym-sec">Recientes</div>' + recent.map(s => symRowHtml(s, '', 0, '')).join('');
    if(favs.length || recent.length) html += '<div class="gp-sym-sec">' + (symType === 'all' ? 'Populares' : escapeHtml((SYM_TYPES.find(t => t[0] === symType) || [])[1] || '')) + '</div>';
  } else if(fuzzyOnly && top.length) html += '<div class="gp-sym-sec">¿Quisiste decir…? <span>· no hay coincidencia exacta con “' + escapeHtml(raw.trim()) + '”</span></div>';
  html += rowsOf(top);
  const tvHtml = tvSectionHtml(q, top.length > 0);
  html += tvHtml;
  if(loading) html += '<p class="gp-muted gp-ss-note">Cargando listas de las fuentes…</p>';
  if(errs.length) html += '<p class="gp-muted gp-ss-note gp-ss-warn">No se pudo consultar ' + errs.map(e => EX_LABEL[e]).join(', ') + ' (proveedor no disponible o bloqueado en tu red): puede que el activo esté ahí. ' +
    '<button type="button" class="gp-link" data-retry="1">Reintentar</button></p>';
  if(!top.length && !tvHtml && !loading){
    const offline = navigator.onLine === false;
    html += offline ? emptyStateHtml('Sin conexión a internet', 'No se pueden consultar las fuentes de precios. Revisa tu conexión y vuelve a intentar.') :
      errs.length ? emptyStateHtml('No encontrado en las fuentes que respondieron', 'Algunas fuentes no respondieron ahora mismo; puede ser algo pasajero.') :
      emptyStateHtml(raw.trim() ? 'No encontramos “' + escapeHtml(raw.trim()) + '”' : 'Nada en esta categoría',
        symType !== 'all' ? 'No hay instrumentos de esta categoría con ese nombre. Prueba en “Todo”.' :
        'No existe en las fuentes gratuitas que usa Gráfico Pro (exchanges cripto y Hyperliquid). Prueba con el ticker (NVDA, AAPL), el nombre (Nvidia, oro, petróleo) o el par (EURUSD).',
        symType !== 'all' ? '<button type="button" class="gp-btn gp-btn-sm" data-st-all="1">Buscar en Todo</button>' : '');
  }
  const box = $('#gpSymList');
  box.innerHTML = html;
  const rows = box.querySelectorAll('.gp-ss-row');
  if(symSel >= rows.length) symSel = 0;
  if(rows[symSel]) rows[symSel].classList.add('is-sel');
}
function pickSymbolRow(r){
  if(symPickCb){
    if(r.dataset.tv){ toast('Ese mercado se ve con el gráfico de TradingView: no se puede agregar aquí.'); return; }
    const cb = symPickCb; symPickCb = null; closeModal(symModal); cb(r.dataset.id); return;
  }
  const query = $('#gpSymInput').value;
  if(r.dataset.tv){ closeModal(symModal); openTradingView(r.dataset.tv, r.dataset.tvname); return; }
  closeModal(symModal);
  noteRecent(r.dataset.id, query);
  state.symbol = r.dataset.id;
  loadSymbol();
}
$('#gpSymList').addEventListener('click', e => {
  const fav = e.target.closest('[data-fav]');
  if(fav){
    e.stopPropagation();
    const id = fav.dataset.fav, i = state.symFavs.indexOf(id);
    if(i >= 0) state.symFavs.splice(i, 1); else state.symFavs.unshift(id);
    saveState(); renderSymbolResults(); return;
  }
  const chip = e.target.closest('[data-q]');
  if(chip){ const inp = $('#gpSymInput'); inp.value = chip.dataset.q; inp.focus(); symSel = 0; renderSymbolResults(); return; }
  if(e.target.closest('[data-qclear]')){ writeLS(QHIST_KEY, []); renderSymbolResults(); return; }
  if(e.target.closest('[data-st-all]')){ symType = 'all'; renderSymbolFilters(); renderSymbolResults(); return; }
  if(e.target.closest('[data-retry]')){
    Object.keys(EXCHANGES).forEach(ex => { if(symbolCache[ex + '_err'] && !(symbolCache[ex] || []).length){ delete symbolCache[ex + '_err']; delete symbolCache[ex]; loadSymbols(ex).then(renderSymbolResultsSoon); } });
    renderSymbolResults(); return;
  }
  const more = e.target.closest('[data-more]');
  if(more){
    e.stopPropagation();
    const k = more.dataset.more;
    if(symOpen.has(k)) symOpen.delete(k); else symOpen.add(k);
    renderSymbolResults(); return;
  }
  const r = e.target.closest('.gp-ss-row'); if(r) pickSymbolRow(r);
});
$('#gpSymList').addEventListener('pointerover', e => {
  const r = e.target.closest('.gp-ss-row[data-id]'); if(r && r.dataset.id !== state.symbol) prefetchBars(r.dataset.id, state.tf);
});
/* escribir sobre el grafico (sin estar en una casilla) abre el buscador con esa letra, como TradingView */
document.addEventListener('keydown', e => {
  if(e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || !/[a-z0-9]/i.test(e.key)) return;
  const t = e.target;
  if(t && (t.closest('input, textarea, select, [contenteditable="true"]'))) return;
  if(!symModal.hidden){ const inp = $('#gpSymInput'); e.preventDefault(); inp.value += e.key.toUpperCase(); inp.focus(); inp.dispatchEvent(new Event('input', { bubbles: true })); return; }
  if(document.querySelector('.gp-modal:not([hidden])')) return;
  e.preventDefault();
  if(/[1-9]/.test(e.key)) abreTfBox(e.key); else openSymbolSearch(e.key.toUpperCase());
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
  { sym: 'TVC:UKX', name: 'FTSE 100 (Reino Unido)', k: 'FTSE UKX UK100 LONDRES REINO UNIDO' },
  { sym: 'TVC:RUT', name: 'Russell 2000 (índice)', k: 'RUSSELL RUT US2000 RUSSELL2000' },
  { sym: 'EURONEXT:PX1', name: 'CAC 40 (Francia)', k: 'CAC CAC40 FRANCIA PARIS' },
  { sym: 'TVC:HSI', name: 'Hang Seng (Hong Kong)', k: 'HANG SENG HSI HONG KONG' },
  { sym: 'TVC:UKOIL', name: 'Petróleo Brent', k: 'UKOIL BRENT PETROLEO OIL CRUDO' },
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
function tvCat(t){
  if(/^FX/.test(t.sym) || /DXY/.test(t.sym)) return 'forex';
  if(/ETF/.test(t.name)) return 'etf';
  if(/acción/.test(t.name)) return 'stock';
  if(/US10Y/.test(t.sym)) return 'bond';
  if(/GOLD|SILVER|OIL/.test(t.sym)) return 'commodity';
  return 'index';
}
function tvMatches(q){
  const ok = t => symType === 'all' || symType === tvCat(t);
  if(symType === 'spot' || symType === 'perp' || symType === 'crypto') return [];
  if(!q) return symType === 'all' ? [] : TV_POPULARES.filter(ok).slice(0, 8);
  const pq = plain(q);
  return TV_POPULARES.filter(t => ok(t) && (t.k.split(' ').some(w => w.startsWith(q) || plain(w).startsWith(pq)) || (q.length >= 5 && t.k.replace(/\s/g, '').includes(q)) || t.sym.split(':')[1].startsWith(q) ||
    plain(t.name).startsWith(pq))).slice(0, 8);
}
function tvSectionHtml(q, hasCrypto){
  const list = tvMatches(q);
  const raw = $('#gpSymInput').value.trim();
  const generic = raw && !list.length && !hasCrypto && symType === 'all' && /^[A-Za-z0-9.:_!&-]{1,20}$/.test(raw);
  if(!list.length && !generic) return '';
  const row = (sym, name, label, tag) => '<div class="gp-ss-row" role="button" tabindex="-1" data-tv="' + escapeHtml(sym) + '" data-tvname="' + escapeHtml(name) + '">' +
    letterLogo(label) + '<span class="gp-ss-main"><b>' + hiLite(label, q) + '</b><small>' + escapeHtml(name) + ' <em class="gp-ss-tag">' + tag + '</em></small></span>' +
    '<span class="gp-ss-ex">TradingView</span><span class="gp-ss-more-ph"></span><span class="gp-exlogo gp-exlogo-tv">TV</span></div>';
  return '<div class="gp-sym-sec">Solo con el gráfico de TradingView <span>· cotización de su proveedor, sin nuestros indicadores ni dibujos</span></div>' +
    list.map(t => row(t.sym, t.name, t.sym.split(':')[1], (CAT_NAME[tvCat(t)] || '').toUpperCase() + ' · TRADINGVIEW')).join('') +
    (generic ? row(raw.toUpperCase(), raw.toUpperCase(), raw.toUpperCase(), 'BUSCAR EN TRADINGVIEW') : '');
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
    theme: state.theme === 'blanco' ? 'light' : 'dark', style: '1', locale: 'es', backgroundColor: chartStyle().bg, gridColor: state.theme === 'blanco' ? 'rgba(220,226,236,0.8)' : 'rgba(42,48,58,0.6)',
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
/* C7 (dic-2026): con "id" se usan los decimales REALES del par (tamano de tick del exchange), igual
   en la lista, el panel de detalle y el grafico. Sin datos del par: el formato de antes. */
function fmtPx(v, id){
  if(v == null || !isFinite(v)) return '—';
  const m = id ? symMeta(id) : null;
  if(m && m.big) return fmtCompact(v);
  if(m && isFinite(m.prec)){ const d = Math.min(8, Math.max(0, m.prec)); return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  return v.toLocaleString('en-US', { maximumFractionDigits: precFromPrice(Math.abs(v) || 1), minimumFractionDigits: Math.abs(v) >= 1 ? 2 : 0 });
}
function paintWatchRow(id){
  const row = document.querySelector('#gpWatchList [data-id="' + CSS.escape(id) + '"]');
  const w = watchPrices[id];
  if(!row || !w || w.price == null) return;
  const diff = w.open ? w.price - w.open : null, chg = w.open ? diff / w.open * 100 : null;
  const pEl = row.querySelector('.gp-w-price');
  const old = parseFloat(pEl.dataset.v);
  pEl.textContent = fmtPx(w.price, id);
  pEl.dataset.v = w.price;
  if(isFinite(old) && old !== w.price){ pEl.classList.remove('flash-up', 'flash-dn'); void pEl.offsetWidth; pEl.classList.add(w.price > old ? 'flash-up' : 'flash-dn'); }
  if(chg != null){
    const cls = chg >= 0 ? 'up' : 'dn';
    pEl.className = 'gp-w-price ' + cls + (pEl.classList.contains('flash-up') ? ' flash-up' : pEl.classList.contains('flash-dn') ? ' flash-dn' : '');
    const dEl = row.querySelector('.gp-w-diff'), cEl = row.querySelector('.gp-w-chg');
    dEl.textContent = (diff >= 0 ? '' : '−') + fmtPx(Math.abs(diff), id); dEl.className = 'gp-w-diff ' + cls;
    cEl.textContent = (chg >= 0 ? '' : '−') + Math.abs(chg).toFixed(2) + '%'; cEl.className = 'gp-w-chg ' + cls;
  }
  if(id === state.symbol) paintDetailPrice();
}
const metaIdx = new Map(); // ex -> {list, map}: busqueda directa (se llama en cada precio de la lista)
function symMeta(id){
  const p = parseSymbolId(id); if(!p) return null;
  if(p.adapter.metaOf) return p.adapter.metaOf(p.sym); // fuentes de datos del sitio y formulas: catalogo propio
  const list = symbolCache[p.ex]; if(!list) return null;
  let ix = metaIdx.get(p.ex);
  if(!ix || ix.list !== list){ ix = { list, map: new Map(list.map(s => [s.id, s])) }; metaIdx.set(p.ex, ix); }
  return ix.map.get(id) || null;
}
function baseOf(id){
  const m = symMeta(id); if(m) return m.base;
  const p = parseSymbolId(id); return p ? (window.GPDatos.splitSym ? window.GPDatos.splitSym(p.sym).base : p.sym) : '';
}
function renderWatchlist(){
  watchUnsubs.forEach(f => f()); watchUnsubs = [];
  $('#gpWatchName').textContent = activeList().name;
  const list = $('#gpWatchList');
  list.innerHTML = state.watchlist.map((id, i) => {
    if(isSection(id)) return '<div class="gp-w-sec" data-sec="' + i + '" draggable="true"><span>' + escapeHtml(id.slice(3)) + '</span><button class="gp-w-secdel" title="Quitar la sección (los símbolos se quedan)">' + ICON.x + '</button></div>';
    const p = parseSymbolId(id); if(!p) return '';
    const base = baseOf(id), nm = nameFor(id);
    return '<div class="gp-w-row' + (id === state.symbol ? ' is-on' : '') + '" data-id="' + id + '" draggable="true" title="' + escapeHtml((nm ? nm + ' · ' : '') + EX_LABEL[p.ex]) + '">' +
      '<button class="gp-w-open"><span class="gp-w-logo">' + logoFor(id, 'gp-logo-sm') + exLogo(p.ex, 'gp-w-exbadge') + '</span><b>' + shortLabel(id) + '</b></button>' +
      '<span class="gp-w-price" data-v="">—</span><span class="gp-w-diff">—</span><span class="gp-w-chg">—</span>' +
      '<button class="gp-w-del" title="Quitar de la lista">' + ICON.x + '</button></div>';
  }).join('') || '<p class="gp-muted gp-w-empty">Tu lista está vacía. Toca el <b>+</b> de arriba para sumar el gráfico actual.</p>';
  const byEx = {};
  state.watchlist.forEach(id => { const p = parseSymbolId(id); if(p) (byEx[p.ex] = byEx[p.ex] || []).push(p.sym); });
  if(state.watchlist.some(isSection)) list.classList.add('has-secs'); else list.classList.remove('has-secs');
  Object.keys(byEx).forEach(ex => {
    watchUnsubs.push(EXCHANGES[ex].subscribeTickers(byEx[ex], t => {
      const id = watchId(ex, t.sym); if(!id) return;
      watchPrices[id] = { price: t.price, open: t.open || (watchPrices[id] && watchPrices[id].open) };
      paintWatchRow(id);
    }));
  });
  state.watchlist.forEach(paintWatchRow);
  applyWatchFilter();
}

/* ------------------------------ buscar en mis listas (lupa de la cabecera de la lista) ------------------------------
   Filtra la lista abierta (por simbolo, nombre de la moneda o exchange; sin importar tildes ni mayusculas) y
   debajo muestra lo que coincide en las OTRAS listas: tocarlo cambia a esa lista y abre ese grafico. */
const wsBox = $('#gpWatchSearch'), wsInput = $('#gpWatchQ');
const wsNorm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function wsHay(id){
  const p = parseSymbolId(id); if(!p) return '';
  const base = baseOf(id);
  return wsNorm([shortLabel(id), base, nameFor(id), EX_LABEL[p.ex], p.sym].join(' '));
}
function wsMatch(id, q){ const h = wsHay(id); return q.split(/\s+/).every(w => h.includes(w)); }
function applyWatchFilter(){
  const list = $('#gpWatchList'); if(!list || !wsBox) return;
  list.querySelector('.gp-w-other')?.remove();
  const q = wsBox.hidden ? '' : wsNorm(wsInput.value).trim();
  let shown = 0;
  list.querySelectorAll('.gp-w-row').forEach(r => { const ok = !q || wsMatch(r.dataset.id, q); r.hidden = !ok; if(ok) shown++; });
  list.classList.toggle('is-filtering', !!q);
  if(!q) return;
  const others = [];
  state.lists.forEach(l => { if(l.id === state.activeList) return; l.symbols.forEach(id => { if(wsMatch(id, q)) others.push([l, id]); }); });
  let html = shown ? '' : '<p class="gp-muted gp-w-empty">No está en “' + escapeHtml(activeList().name) + '”.</p>';
  if(others.length){
    html += '<div class="gp-w-other-h">En tus otras listas</div>' + others.map(([l, id]) => {
      const p = parseSymbolId(id), base = baseOf(id);
      return '<button class="gp-w-orow" data-olist="' + l.id + '" data-oid="' + escapeHtml(id) + '" title="Abrir “' + escapeHtml(l.name) + '” y este gráfico">' +
        '<span class="gp-w-logo">' + logoFor(id, 'gp-logo-sm') + exLogo(p.ex, 'gp-w-exbadge') + '</span><b>' + shortLabel(id) + '</b>' +
        '<small>' + escapeHtml(EX_LABEL[p.ex] || p.ex) + ' · ' + escapeHtml(l.name) + '</small></button>';
    }).join('');
  } else if(!shown) html += '<p class="gp-muted gp-w-empty">Tampoco está en tus otras listas.</p>';
  const box = document.createElement('div'); box.className = 'gp-w-other'; box.innerHTML = html; list.appendChild(box);
}
function setWatchSearch(open){
  wsBox.hidden = !open; $('#gpWatchSearchBtn').setAttribute('aria-expanded', String(open));
  $('#gpWatchSearchBtn').classList.toggle('is-on', open);
  if(open) wsInput.focus(); else wsInput.value = '';
  applyWatchFilter();
}
$('#gpWatchSearchBtn').addEventListener('click', () => setWatchSearch(wsBox.hidden));
$('#gpWatchQClose').addEventListener('click', () => setWatchSearch(false));
wsInput.addEventListener('input', applyWatchFilter);
wsInput.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ e.stopPropagation(); setWatchSearch(false); }
  else if(e.key === 'Enter'){ const r = $('#gpWatchList').querySelector('.gp-w-row:not([hidden]) .gp-w-open, .gp-w-orow'); if(r) r.click(); }
});

/* ------------------------------ panel de detalle (debajo de la lista, como TradingView) ------------------------------
   Muestra el simbolo del grafico: nombre, exchange, precio en vivo y cambio de 24 h, rango del dia y
   "Estadisticas clave" (volumen, maximo/minimo 24h, capitalizacion, oferta, interes abierto,
   financiacion). Se agranda/achica arrastrando la rayita de arriba, se pliega con la flecha y se
   quita con la X (se vuelve a mostrar con el boton de la cabecera de la lista). */
const detailEl = $('#gpDetail');
let detailStats = null, detailFor = null, detailTimer = null;
/* dic-2026: si Bybit no responde (pais bloqueado: tambien a traves del Worker), el panel de detalle dejaba de
   mostrar datos pero seguia preguntando cada 20 s por el Worker. Tras 3 fallas seguidas del MISMO par de Bybit
   se deja de preguntar; cambiar de par o volver a elegirlo reinicia los intentos. Solo Bybit. */
const DETAIL_MAX_FAILS = 3;
let detailFails = 0, detailFailsFor = null;
function fmtBig(v, cur){
  if(v == null || !isFinite(v)) return '—';
  const a = Math.abs(v), s = cur ? ' ' + cur : '';
  if(a >= 1e12) return (v / 1e12).toFixed(2) + ' T' + s;
  if(a >= 1e9) return (v / 1e9).toFixed(2) + ' B' + s;
  if(a >= 1e6) return (v / 1e6).toFixed(2) + ' M' + s;
  if(a >= 1e3) return (v / 1e3).toFixed(2) + ' K' + s;
  return v.toFixed(a >= 10 ? 0 : 2) + s;
}
function applyDetailLayout(){
  if(!detailEl) return;
  document.body.classList.toggle('gp-detail-off', !!state.detailHidden);
  detailEl.classList.toggle('is-collapsed', !!state.detailCollapsed);
  detailEl.style.height = state.detailCollapsed ? '' : (state.detailH || 330) + 'px';
  $('#gpDetailToggle') && $('#gpDetailToggle').classList.toggle('is-on', !state.detailHidden);
}
function renderDetail(){
  if(!detailEl || !state.symbol) return;
  const id = state.symbol, p = parseSymbolId(id); if(!p) return;
  if(detailFor !== id){ detailFor = id; detailStats = null; }
  const m = symMeta(id), base = baseOf(id), quote = m ? m.quote : '';
  const nm = (m && m.name) || coinName(base);
  const perp = id.endsWith('.P'), tfi = !!(m && m.tradfi) || isTradfiId(id);
  if(p.adapter.dataKind){ renderDataDetail(id, p, m); return; }
  $('#gpDetailHead').innerHTML = '<span class="gp-w-logo">' + logoFor(id, 'gp-logo-sm') + '</span><b>' + escapeHtml(shortLabel(id)) + '</b>' +
    '<span class="gp-grow"></span><button type="button" class="gp-icon-btn gp-d-btn" data-dact="fold" title="' + (state.detailCollapsed ? 'Desplegar' : 'Plegar') + '">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (state.detailCollapsed ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg></button>' +
    '<button type="button" class="gp-icon-btn gp-d-btn" data-dact="hide" title="Quitar el panel de detalle">' + ICON.x + '</button>';
  const st = detailStats || {}, c = COINS[base] || null;
  const live = (watchPrices[id] && watchPrices[id].price) || (bars.length && symInfo && symInfo.id === id && loadedKey && loadedKey.startsWith(id + '|') ? bars[bars.length - 1].close : null) || st.last;
  const rows = [
    ['Volumen 24h', st.qvol != null ? fmtBig(st.qvol, quote && /USD/.test(quote) ? 'USD' : quote) : '—'],
    ['Volumen 24h (' + escapeHtml(base) + ')', fmtBig(st.vol)],
    ['Máximo 24h', fmtPx(st.high, state.symbol)], ['Mínimo 24h', fmtPx(st.low, state.symbol)],
  ];
  if(perp){
    rows.push(['Interés abierto', st.oi != null ? fmtBig(st.oi, base) + (live ? ' · ' + fmtBig(st.oi * live, 'USD') : '') : '—']);
    rows.push(['Tasa de financiación', st.funding != null && isFinite(st.funding) ? (st.funding >= 0 ? '+' : '') + st.funding.toFixed(4) + '%' : '—']);
  }
  if(tfi && st.oracle) rows.unshift(['Precio de referencia (oráculo)', fmtPx(st.oracle, state.symbol)]);
  if(c && !tfi){
    rows.push(['Capitalización de mercado', fmtBig(c.market_cap, 'USD')]);
    rows.push(['Cap. totalmente diluida', fmtBig(c.fully_diluted_valuation, 'USD')]);
    if(c.market_cap && c.total_volume) rows.push(['Volumen / Cap. de mercado', (c.total_volume / c.market_cap).toFixed(4)]);
    rows.push(['Oferta circulante', fmtBig(c.circulating_supply, base)]);
    if(c.max_supply) rows.push(['Oferta máxima', fmtBig(c.max_supply, base)]);
    if(c.market_cap_rank) rows.push(['Puesto por capitalización', '#' + c.market_cap_rank]);
  }
  $('#gpDetailBody').innerHTML =
    '<div class="gp-d-name">' + escapeHtml(tfi ? (nm || base) : nm ? nm + (quote ? ' / ' + (coinName(quote) || quote) : '') : base + (quote ? ' / ' + quote : '')) + ' <span>· ' + escapeHtml(EX_BRAND(p.ex)) + '</span></div>' +
    '<div class="gp-d-kind">' + (tfi ? (m && m.kind ? escapeHtml(m.kind) + ' · contrato perpetuo' : 'Contrato perpetuo') : (perp ? 'Perpetuo' : m && m.stock ? 'Acción tokenizada' : 'Spot') + ' · ' + (m ? CAT_NAME[symCat(m)] || 'Cripto' : 'Cripto')) + '</div>' +
    '<div class="gp-d-price"><b id="gpDPrice">' + fmtPx(live, state.symbol) + '</b><small>' + escapeHtml(quote || '') + '</small><span id="gpDChg"></span></div>' +
    '<div class="gp-d-live"><i></i>' + (tfi ? 'Contrato 24/7 · en vivo (sin retraso)' : 'Mercado abierto · en vivo') + '</div>' +
    '<div class="gp-d-range"><div class="gp-d-range-lbl"><span>Mín. 24h</span><span>Rango del día</span><span>Máx. 24h</span></div>' +
      '<div class="gp-d-bar"><i id="gpDRangeFill"></i><b id="gpDRangeDot"></b></div>' +
      '<div class="gp-d-range-lbl gp-d-range-val"><span>' + fmtPx(st.low, state.symbol) + '</span><span></span><span>' + fmtPx(st.high, state.symbol) + '</span></div></div>' +
    '<h4 class="gp-d-h">Estadísticas clave</h4>' +
    '<div class="gp-d-stats">' + rows.map(([k, v]) => '<div><span>' + k + '</span><b>' + v + '</b></div>').join('') + '</div>' +
    (tfi ? '<h4 class="gp-d-h">Ficha del instrumento</h4>' + tradfiInfoHtml(m, p) : '') +
    (detailStats ? '' : '<p class="gp-muted gp-d-wait">' + (detailStats === false ? 'Este exchange no entregó las estadísticas de 24 h desde tu red.' : 'Cargando estadísticas…') + '</p>');
  paintDetailPrice();
}
/* ficha de los datos del sitio (TOTAL3, CPI...) y de los graficos combinados: ultimo dato, fecha y de donde sale */
function renderDataDetail(id, p, m){
  const st = detailStats || {}, kind = p.adapter.dataKind;
  const dt = t => t ? new Date(t * 1000).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—';
  $('#gpDetailHead').innerHTML = '<span class="gp-w-logo">' + logoFor(id, 'gp-logo-sm') + '</span><b>' + escapeHtml(shortLabel(id)) + '</b>' +
    '<span class="gp-grow"></span><button type="button" class="gp-icon-btn gp-d-btn" data-dact="fold" title="' + (state.detailCollapsed ? 'Desplegar' : 'Plegar') + '">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (state.detailCollapsed ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg></button>' +
    '<button type="button" class="gp-icon-btn gp-d-btn" data-dact="hide" title="Quitar el panel de detalle">' + ICON.x + '</button>';
  const rows = [];
  if(m && m.unit) rows.push(['Unidad', m.unit]);
  if(m && m.freq) rows.push(['Frecuencia del dato', m.freq]);
  if(st.date) rows.push(['Último dato', dt(st.date)]);
  if(st.prevDate) rows.push(['Dato anterior', dt(st.prevDate)]);
  if(kind === 'formula'){
    rows.push(['Fórmula', m ? m.label : p.sym]);
    if(st.comps && st.comps.length) rows.push(['Símbolos', st.comps.map(shortLabel).join(', ')]);
  }
  rows.push(['Fuente', (m && m.src) || p.adapter.source || p.adapter.name]);
  if(m && m.upd) rows.push(['Se actualiza', m.upd]);
  const note = kind === 'formula' ? 'Cada vela se calcula en tu navegador con las velas de cada símbolo: apertura con aperturas, cierre con cierres, y el máximo/mínimo con los extremos que da la fórmula (como los gráficos de fórmulas de TradingView). Volumen: no aplica.'
    : kind === 'ccap' ? 'Velas diarias de capitalización y dominancia (las mismas de TradingView) que el robot del sitio guarda cada día. No es un precio que se negocie: no tiene volumen ni velas de menos de un día.'
    : 'Dato económico oficial, uno por publicación. Cada vela abre en el dato anterior y cierra en el nuevo, así el color dice si subió o bajó. No hay velas de menos de un día.';
  $('#gpDetailBody').innerHTML =
    '<div class="gp-d-name">' + escapeHtml((m && m.name) || shortLabel(id)) + ' <span>· ' + escapeHtml(p.adapter.name) + '</span></div>' +
    '<div class="gp-d-kind">' + escapeHtml((m && m.kind) || '') + (m && m.desc ? ' · ' + escapeHtml(m.desc) : '') + '</div>' +
    '<div class="gp-d-price"><b id="gpDPrice">' + fmtPx(st.last, id) + '</b><small></small><span id="gpDChg"></span></div>' +
    '<h4 class="gp-d-h">Ficha del dato</h4>' +
    '<div class="gp-d-stats">' + rows.map(([k, v]) => '<div><span>' + escapeHtml(k) + '</span><b>' + escapeHtml(String(v)) + '</b></div>').join('') + '</div>' +
    '<p class="gp-d-note">' + note + '</p>' +
    (detailStats ? '' : '<p class="gp-muted gp-d-wait">' + (detailStats === false ? 'No se pudo leer el último dato ahora mismo.' : 'Cargando…') + '</p>');
  paintDetailPrice();
}
/* ficha de un instrumento no cripto: solo datos reales del catalogo y de la fuente (nada inventado) */
function tradfiInfoHtml(m, p){
  const ad = p.adapter, rows = [];
  if(m){
    if(m.country && m.country !== '—') rows.push(['País', m.country]);
    if(m.venue) rows.push(['Mercado del activo', m.venue]);
    if(m.ccy) rows.push(['Moneda / unidad', m.ccy]);
    rows.push(['Tipo', (m.kind || CAT_NAME[symCat(m)] || 'Otro')]);
    rows.push(['Símbolo en la fuente', m.nat || p.sym]);
  }
  rows.push(['Fuente de datos', ad.source || ad.name]);
  rows.push(['Temporalidades', (ad.tfs || []).map(tfLabel).join(' ')]);
  rows.push(['Historial', 'últimas 5000 velas de cada temporalidad']);
  return '<div class="gp-d-tfinfo"><div class="gp-d-stats">' + rows.map(([k, v]) => '<div><span>' + escapeHtml(k) + '</span><b>' + escapeHtml(v) + '</b></div>').join('') + '</div>' +
    '<p class="gp-d-note">Es un <b>contrato perpetuo</b> de Hyperliquid que sigue el precio de ' + escapeHtml(m && m.name ? m.name : p.sym) +
    ' mediante un oráculo. Precio y volumen son <b>del contrato</b> en tiempo real, no la cotización oficial de la bolsa: opera 24/7 y, con la bolsa cerrada, el precio lo forma el propio mercado del contrato.</p></div>';
}
function paintDetailPrice(){
  const pe = $('#gpDPrice'); if(!pe || !state.symbol) return;
  const id = state.symbol, st = detailStats || {};
  const live = (watchPrices[id] && watchPrices[id].price) || (bars.length && symInfo && symInfo.id === id && loadedKey && loadedKey.startsWith(id + '|') ? bars[bars.length - 1].close : null) || st.last;
  const open = (watchPrices[id] && watchPrices[id].open) || st.open;
  pe.textContent = fmtPx(live, state.symbol);
  const ce = $('#gpDChg');
  if(live && open){
    const d = live - open, pc = d / open * 100;
    ce.textContent = (d >= 0 ? '+' : '−') + fmtPx(Math.abs(d), state.symbol) + '  ' + (pc >= 0 ? '+' : '−') + Math.abs(pc).toFixed(2) + '%';
    ce.className = d >= 0 ? 'up' : 'dn'; pe.className = d >= 0 ? 'up' : 'dn';
  }
  if(st.high > st.low && live && $('#gpDRangeFill')){
    const f = Math.max(0, Math.min(1, (live - st.low) / (st.high - st.low)));
    $('#gpDRangeFill').style.width = (f * 100) + '%'; $('#gpDRangeDot').style.left = (f * 100) + '%';
  }
}
async function loadDetailStats(){
  clearTimeout(detailTimer);
  if(!detailEl || state.detailHidden || state.detailCollapsed || !state.symbol) return;
  const id = state.symbol, p = parseSymbolId(id);
  if(!p || !p.adapter.getStats){ detailStats = false; renderDetail(); return; }
  const isBybit = /^BYBIT/.test(p.adapter.id);
  if(isBybit && detailFailsFor === id && detailFails >= DETAIL_MAX_FAILS) return; // en pausa hasta cambiar de par
  try {
    const st = await p.adapter.getStats(p.sym);
    if(state.symbol !== id) return;
    detailStats = st; renderDetail();
    if(detailFailsFor === id) detailFails = 0;
  } catch(e){
    if(state.symbol === id && !detailStats){ detailStats = false; renderDetail(); }
    if(isBybit && state.symbol === id){
      detailFails = detailFailsFor === id ? detailFails + 1 : 1; detailFailsFor = id;
      if(detailFails >= DETAIL_MAX_FAILS){ console.warn('[Grafico Pro] Bybit no responde: el panel de detalle deja de consultar hasta cambiar de par'); return; }
    }
  }
  if(state.symbol === id) detailTimer = setTimeout(loadDetailStats, 20000);
}
function refreshDetail(){ detailFor = null; detailFails = 0; detailFailsFor = null; renderDetail(); loadDetailStats(); }
if(detailEl){
  $('#gpDetailHead').addEventListener('click', e => {
    const b = e.target.closest('[data-dact]'); if(!b) return;
    if(b.dataset.dact === 'fold'){ state.detailCollapsed = !state.detailCollapsed; }
    else state.detailHidden = true;
    saveState(); applyDetailLayout(); renderDetail(); loadDetailStats();
  });
  $('#gpDetailToggle').addEventListener('click', () => {
    state.detailHidden = !state.detailHidden; if(!state.detailHidden) state.detailCollapsed = false;
    saveState(); applyDetailLayout(); renderDetail(); loadDetailStats();
  });
  // arrastrar la rayita de arriba: agranda / achica el panel
  $('#gpDetailGrip').addEventListener('pointerdown', e => {
    if(state.detailCollapsed) return;
    e.preventDefault();
    const y0 = e.clientY, h0 = detailEl.getBoundingClientRect().height;
    const max = $('#gpWatch').getBoundingClientRect().height - 140;
    const move = ev => { state.detailH = Math.round(Math.max(150, Math.min(max, h0 + (y0 - ev.clientY)))); detailEl.style.height = state.detailH + 'px'; };
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); saveState(); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  applyDetailLayout();
}
/* Fase 2 / etapa 2 (dic-2026, solo distribucion): ancho del panel derecho (lista + detalle del activo) ajustable
   arrastrando su borde izquierdo (computador, >1100px). Se recuerda en ESTE navegador (cada aparato tiene su
   pantalla); doble clic vuelve al ancho normal, que depende del ancho de la ventana (CSS: --gp-watch-w). */
(function(){
  const KEY = 'skc-gp-panel-ancho', watch = $('#gpWatch'), grip = $('#gpWatchResize');
  if(!watch || !grip) return;
  const MIN = 250, maxW = () => Math.max(MIN, Math.min(600, Math.round(window.innerWidth * 0.42)));
  const apply = w => { if(w) watch.style.setProperty('--gp-watch-w', Math.max(MIN, Math.min(maxW(), w)) + 'px'); else watch.style.removeProperty('--gp-watch-w'); };
  let saved = 0; try { saved = +localStorage.getItem(KEY) || 0; } catch(e){}
  apply(saved);
  grip.addEventListener('pointerdown', e => {
    if(e.button !== 0) return;
    e.preventDefault();
    const x0 = e.clientX, w0 = watch.getBoundingClientRect().width;
    grip.classList.add('is-drag'); document.body.classList.add('gp-resizing');
    const move = ev => { saved = Math.round(Math.max(MIN, Math.min(maxW(), w0 + (x0 - ev.clientX)))); apply(saved); };
    const up = () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      grip.classList.remove('is-drag'); document.body.classList.remove('gp-resizing');
      try { localStorage.setItem(KEY, String(saved)); } catch(e2){}
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  grip.addEventListener('dblclick', () => { saved = 0; apply(0); try { localStorage.removeItem(KEY); } catch(e){} });
  window.addEventListener('resize', () => apply(saved));
})();
$('#gpWatchList').addEventListener('click', e => {
  const orow = e.target.closest('.gp-w-orow');
  if(orow){ // resultado de otra lista: cambiar a esa lista y abrir ese grafico (la busqueda queda puesta)
    const id = orow.dataset.oid; switchList(orow.dataset.olist);
    state.symbol = id; loadSymbol();
    document.querySelectorAll('#gpWatchList .gp-w-row').forEach(r => r.classList.toggle('is-on', r.dataset.id === id));
    document.body.classList.remove('gp-watch-open'); return;
  }
  const sec = e.target.closest('[data-sec]');
  if(sec){ if(e.target.closest('.gp-w-secdel')){ state.watchlist.splice(+sec.dataset.sec, 1); saveState(); renderWatchlist(); } return; }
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
  if(!state.watchlist.includes(state.symbol)){ state.watchlist.push(state.symbol); saveState(); renderWatchlist(); toast(shortLabel(state.symbol) + ' (' + EX_LABEL[parseSymbolId(state.symbol).ex] + ') agregado a tu lista.'); }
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
  // favoritas primero (con estrella), despues las demas en su orden
  const lists = state.lists.filter(l => l.fav).concat(state.lists.filter(l => !l.fav)), fav = !!activeList().fav;
  listMenu.innerHTML = lists.map(l => '<button data-list="' + l.id + '"' + (l.id === state.activeList ? ' class="is-on"' : '') + '><span>' + (l.fav ? '<i class="gp-lm-star">★</i>' : '') + escapeHtml(l.name) + '</span><small>' + l.symbols.filter(x => !isSection(x)).length + '</small></button>').join('') +
    '<div class="gp-lm-sep"></div><button data-lact="addsym">+ Agregar símbolo (buscar)…</button><button data-lact="section">+ Agregar sección</button>' +
    '<div class="gp-lm-sep"></div><button data-lact="new">+ Nueva lista</button><button data-lact="dup">Duplicar esta lista</button><button data-lact="rename">Renombrar esta lista</button>' +
    '<button data-lact="fav">' + (fav ? '☆ Quitar de listas favoritas' : '★ Marcar como lista favorita') + '</button>' +
    (state.lists.length > 1 ? '<button data-lact="del" class="gp-lm-danger">Eliminar esta lista</button>' : '');
}
function isSection(x){ return typeof x === 'string' && x.startsWith('###'); }
function addToList(id){
  if(!parseSymbolId(id)) return;
  if(state.watchlist.includes(id)){ toast('Ya está en tu lista.'); return; }
  state.watchlist.push(id); saveState(); renderWatchlist();
  const ex = parseSymbolId(id).ex; loadSymbols(ex).then(() => renderWatchlist()).catch(() => {});
  toast(shortLabel(id) + ' (' + EX_LABEL[parseSymbolId(id).ex] + ') agregado a “' + activeList().name + '”.');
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
  } else if(act === 'dup'){
    const src = activeList(), l = { id: 'l' + Date.now().toString(36), name: (src.name + ' (copia)').slice(0, 40), symbols: src.symbols.slice() };
    state.lists.splice(state.lists.indexOf(src) + 1, 0, l); switchList(l.id); toast('Lista duplicada: “' + l.name + '”.');
  } else if(act === 'fav'){
    activeList().fav = !activeList().fav; if(!activeList().fav) delete activeList().fav; saveState();
    toast(activeList().fav ? '★ “' + activeList().name + '” es una lista favorita (sale primero).' : 'La lista ya no es favorita.');
  } else if(act === 'addsym'){
    openSymbolSearch('', id => addToList(id));
  } else if(act === 'section'){
    const name = (prompt('Nombre de la sección (separa tu lista en grupos):', 'Sección ' + (state.watchlist.filter(isSection).length + 1)) || '').trim().slice(0, 30);
    if(name){ state.watchlist.push('###' + name); saveState(); renderWatchlist(); toast('Sección “' + name + '” agregada al final. Arrastra los símbolos debajo de ella (o usa clic derecho → Mover).'); }
  } else if(act === 'del' && state.lists.length > 1){
    if(!confirm('¿Eliminar la lista “' + activeList().name + '”?')) return;
    state.lists = state.lists.filter(l => l.id !== state.activeList); switchList(state.lists[0].id);
  }
});

/* reordenar la lista arrastrando (computador) y menu de cada fila (clic derecho o mantener presionado, tambien tactil) */
(function(){
  const list = $('#gpWatchList');
  let dragI = -1;
  const idxOf = el => el.dataset.sec != null ? +el.dataset.sec : state.watchlist.indexOf(el.dataset.id);
  const clearMarks = () => list.querySelectorAll('.drop-before,.drop-after,.is-drag').forEach(x => x.classList.remove('drop-before', 'drop-after', 'is-drag'));
  function moveItem(from, to){ // to = posicion ANTES de la cual queda (0..length)
    const wl = state.watchlist; if(from < 0 || from >= wl.length) return;
    to = Math.max(0, Math.min(wl.length, to)); if(to === from || to === from + 1) return;
    const [x] = wl.splice(from, 1); wl.splice(to > from ? to - 1 : to, 0, x);
    saveState(); renderWatchlist();
  }
  list.addEventListener('dragstart', e => { const r = e.target.closest('[data-id],[data-sec]'); if(!r) return; dragI = idxOf(r); r.classList.add('is-drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(dragI)); } catch(_){} });
  list.addEventListener('dragover', e => {
    if(dragI < 0) return; const r = e.target.closest('[data-id],[data-sec]'); if(!r) return;
    e.preventDefault(); const b = r.getBoundingClientRect();
    list.querySelectorAll('.drop-before,.drop-after').forEach(x => x.classList.remove('drop-before', 'drop-after'));
    r.classList.add(e.clientY < b.top + b.height / 2 ? 'drop-before' : 'drop-after');
  });
  list.addEventListener('drop', e => {
    if(dragI < 0) return; e.preventDefault();
    const r = e.target.closest('[data-id],[data-sec]'); const from = dragI; dragI = -1;
    if(r){ const b = r.getBoundingClientRect(), i = idxOf(r); moveItem(from, e.clientY < b.top + b.height / 2 ? i : i + 1); }
    clearMarks();
  });
  list.addEventListener('dragend', () => { dragI = -1; clearMarks(); });
  // menu de la fila
  const menu = document.createElement('div');
  menu.className = 'gp-menu gp-ctx'; menu.id = 'gpRowMenu'; menu.setAttribute('role', 'menu'); menu.hidden = true;
  document.body.appendChild(menu);
  let menuI = -1, pressT = null;
  function openRowMenu(r, x, y){
    menuI = idxOf(r); if(menuI < 0) return;
    const id = state.watchlist[menuI], sec = isSection(id), secs = state.watchlist.map((v, i) => [v, i]).filter(([v]) => isSection(v));
    const it = (a, t) => '<button type="button" data-ract="' + a + '"><span class="gp-ck"></span><span class="gp-cx-l">' + t + '</span></button>';
    menu.innerHTML = (sec ? '' : it('open', 'Abrir el gráfico') + it('alert', 'Crear alerta de precio…') + (multiOn() ? '' : it('cmp', 'Comparar en el gráfico')) + '<div class="gp-cx-sep"></div>') +
      it('up', 'Subir') + it('down', 'Bajar') + it('top', 'Mover al inicio') + it('bottom', 'Mover al final') +
      (!sec && secs.length ? '<div class="gp-cx-sep"></div>' + secs.map(([v, i]) => '<button type="button" data-ract="to:' + i + '"><span class="gp-ck"></span><span class="gp-cx-l">Mover a “' + escapeHtml(v.slice(3)) + '”</span></button>').join('') : '') +
      '<div class="gp-cx-sep"></div>' + (sec ? it('rensec', 'Renombrar la sección') + it('del', 'Quitar la sección') : it('del', 'Quitar de la lista'));
    menu.hidden = false;
    menu.style.left = Math.max(8, Math.min(x, innerWidth - menu.offsetWidth - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(y, innerHeight - menu.offsetHeight - 8)) + 'px';
  }
  list.addEventListener('contextmenu', e => { const r = e.target.closest('[data-id],[data-sec]'); if(!r || r.closest('.gp-w-other')) return; e.preventDefault(); openRowMenu(r, e.clientX, e.clientY); });
  list.addEventListener('pointerdown', e => {
    if(e.pointerType === 'mouse') return; const r = e.target.closest('[data-id],[data-sec]'); if(!r || r.closest('.gp-w-other')) return;
    const x0 = e.clientX, y0 = e.clientY; clearTimeout(pressT);
    pressT = setTimeout(() => { pressT = null; openRowMenu(r, x0, y0); menu.dataset.at = Date.now(); }, 550);
    const cancel = ev => { if(!ev || ev.type !== 'pointermove' || Math.hypot(ev.clientX - x0, ev.clientY - y0) > 8){ clearTimeout(pressT); list.removeEventListener('pointermove', cancel); } };
    list.addEventListener('pointermove', cancel); list.addEventListener('pointerup', () => { clearTimeout(pressT); list.removeEventListener('pointermove', cancel); }, { once: true });
  });
  // el "clic" que llega al soltar despues de mantener presionado no debe abrir el grafico
  list.addEventListener('click', e => { if(menu.dataset.at && Date.now() - menu.dataset.at < 700){ e.stopPropagation(); e.preventDefault(); menu.dataset.at = ''; } }, true);
  document.addEventListener('pointerdown', e => { if(!menu.hidden && !e.target.closest('#gpRowMenu')) menu.hidden = true; }, true);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') menu.hidden = true; });
  menu.addEventListener('click', e => {
    const b = e.target.closest('[data-ract]'); if(!b) return; menu.hidden = true;
    const a = b.dataset.ract, i = menuI, id = state.watchlist[i]; if(id == null) return;
    if(a === 'open'){ state.symbol = id; loadSymbol(); renderWatchlist(); document.body.classList.remove('gp-watch-open'); }
    else if(a === 'alert'){ if(window.GPPanel) window.GPPanel.newAlert(id); }
    else if(a === 'cmp'){ if(window.GPAnalisis) window.GPAnalisis.addCompare(id); }
    else if(a === 'up') moveItem(i, i - 1);
    else if(a === 'down') moveItem(i, i + 2);
    else if(a === 'top') moveItem(i, 0);
    else if(a === 'bottom') moveItem(i, state.watchlist.length);
    else if(a.startsWith('to:')) moveItem(i, +a.slice(3) + 1);
    else if(a === 'rensec'){ const n = (prompt('Nombre de la sección:', id.slice(3)) || '').trim().slice(0, 30); if(n){ state.watchlist[i] = '###' + n; saveState(); renderWatchlist(); } }
    else if(a === 'del'){ state.watchlist.splice(i, 1); saveState(); renderWatchlist(); }
  });
})();

/* puente para los modulos del panel lateral (panel.js): alertas, arbol de objetos, calendario, notificaciones */
window.GPApp = {
  state, saveState, toast, escapeHtml, shortLabel, parseSymbolId, fmtPx, fmt, coinLogo, exLogo, baseOf, coinName, symMeta, nameFor,
  exLabel: ex => EX_LABEL[ex] || ex,
  subscribe: (ex, syms, cb) => EXCHANGES[ex] ? EXCHANGES[ex].subscribeTickers(syms, cb) : () => {},
  openSymbol(id){ if(!parseSymbolId(id)) return; state.symbol = id; loadSymbol(); renderWatchlist(); },
  pickSymbol: cb => openSymbolSearch('', cb),
  lastPrice: () => bars.length ? bars[bars.length - 1].close : null,
  toolLabel: t => TOOL_LABEL[t] || t, toolIcon: t => TOOL_ICON[t] || '', toolGroups: () => TOOL_GROUPS,
  wide: () => WIDE(), setWatchHidden: h => setWatchHidden(h),
  selectTool: t => selectTool(t),
  setAlertLines(list){ alertLineData = Array.isArray(list) ? list : []; paintAlertLines(); },
  pauseChart: () => pauseChart(), resumeChart: () => resumeChart(), renderWatchlist: () => renderWatchlist(), refreshDetail: () => refreshDetail(),
  updateHeader: () => updateHeader(), embed: EMBED, PANEL_KEYS, STORE, slotKey, readJSON, openModal: m => openModal(m), closeModal: m => closeModal(m), loadSymbols: ex => loadSymbols(ex),
  // alertas avanzadas y analisis (dic-2026)
  _onIndicators: [], _onZona: [],
  rebuildIndicators: () => rebuildIndicators(), indicatorParams: i => indicatorParams(i), openIndLib: c => { ilCat = c || 'all'; ilSel = 0; $('#gpIndSearch').value = ''; renderIndLib(); openModal(indModal); }, closeMenus: x => closeMenus(x), ilNombre: t => t === 'vol' ? 'Volumen' : DEFS[t] ? DEFS[t].short || DEFS[t].name : null,
  bars: () => bars, tf: () => state.tf, tfMs: () => (tfInfo ? tfInfo.ms : 36e5), symbolInfo: () => symInfo, chart, series: () => mainSeries,
  replaying: () => !!replay, leyenda: () => renderLegend(),
  indOut: id => lastIndValues[id] || null,
  reales: { bars: () => srcBars, out: id => realOut(id) }, ponTipo: t => ponTipo(t), leeTf, tfNombre,
  indSpec: id => { const i = state.indicators.find(x => x.id === id); return i && DEFS[i.type] ? { type: i.type, params: indicatorParams(i), deriv: !!(DEFS[i.type].info && DEFS[i.type].info[0] === 'deriv') } : null; },
  recogeDibujos: k => recogeDibujos(k), drawingsKey: () => drawingsKey(), foto: () => fotoGrafico(), visita: VISITA, forma: () => { if(!esForma()) return null; const o = formaCfg(state.type); delete o.fix; if(caja && caja.v > 0){ o.m = 'fix'; o.fix = caja.v; } return o; }, defs: DEFS,
  /* un grafico compartido, YA revisado por compartir.js */
  abreVisita(d){ VISITA.dib = { [d.s]: d.dib || [] }; ['type', 'scale', 'shape'].forEach(k => { if(d[k]) state[k] = d[k]; }); saneaNuevo(); state.symbol = d.s; state.tf = d.tf; state.indicators = d.ind || []; syncChartDefs(); createMainSeries(); renderTfBar(); updateHeader(); return loadSymbol(); },
  indOutputs(){
    return state.indicators.filter(i => DEFS[i.type]).map(i => {
      const def = DEFS[i.type], p = indicatorParams(i);
      return { id: i.id, type: i.type, name: def.short || def.name, alerts: (def.alerts || []).map(x => ({ key: x[0], name: x[1] })),
        plots: plotsOf(def, p).map(pl => ({ key: pl.key, name: pl.name || pl.title || pl.label || PLOT_NAMES[pl.key] || pl.key })) };
    });
  },
  getBars: (id, tf, endMs, limit) => { const p = parseSymbolId(id); if(!p) return Promise.reject(new Error('símbolo')); const info = parseTf(tf, p.adapter, p.sym); if(!info) return Promise.reject(new Error('temporalidad'));
    return fetchBack(p.adapter, p.sym, info.base, endMs || null, limit || 500).then(nb => info.factor > 1 ? aggComplete(nb, info.ms, false) : nb); },
  tfLabel: t => tfLabel(t), fmtTime: t => fmtTimeAxis(t), themeInk: c => themeInk(c), prec: () => prec,
  drawingsKeyFor: (n, sym) => "skc-gp-dibujos" + (n > 1 ? "@p" + n : "") + ":" + sym, loadSymbol: () => loadSymbol(), isMulti: () => multiOn(),
  /* lleva el grafico a una fecha (y hasta otra), bajando las velas viejas que falten. false = el exchange no llega tan atras */
  async goTo(t0, t1, aire){
    const token = loadToken;
    for(let i = 0; i < 60 && bars.length && bars[0].time > t0 && !noMoreHistory && token === loadToken; i++){ if(loadingOlder) await window.GPDatos.sleep(150); else await loadOlder(1000); if(historyFails) break; }
    if(token !== loadToken || !bars.length) return false;
    const at = t => { let a = 0, b = bars.length - 1; while(a < b){ const m = (a + b + 1) >> 1; if(bars[m].time <= t) a = m; else b = m - 1; } return a; };
    const ok = bars[0].time <= t0, i0 = at(t0), i1 = t1 ? at(t1) : i0, pad_ = aire != null ? aire : Math.max(30, Math.round((i1 - i0) * 0.6));
    chart.timeScale().setVisibleLogicalRange({ from: i0 - pad_, to: i1 + pad_ });
    return ok;
  },
  /* sesion de la cuenta para los demas modulos: cuenta.on(fn) avisa cuando se sabe. estado: espera | ok | no (sin sesion) | falla */
  cuenta: { estado: 'espera', sb: null, uid: null, _l: [], on(fn){ if(this.estado !== 'espera') fn(this); else this._l.push(fn); },
    _fin(estado, sb, uid){ Object.assign(this, { estado, sb, uid }); this._l.splice(0).forEach(f => { try { f(this); } catch(e){ console.warn(e); } }); },
    async token(){ const { data } = await this.sb.auth.getSession(); return data && data.session ? data.session.access_token : null; } },
};

/* las leyendas de los paneles de abajo se reubican si cambia el tamano */
new ResizeObserver(() => { renderLegend(); placeScaleBtns(); }).observe(container);
chart.timeScale().subscribeSizeChange(() => placeScaleBtns());

/* ------------------------------ arranque ------------------------------ */
applyScaleSide();
applyChartStyle();
createMainSeries();
initDrawings();
updateToolbar();
updateHeader();
renderWatchlist();
// listas de simbolos: la del exchange abierto (nombre y decimales del encabezado) y las de la lista
[...new Set([(parseSymbolId(state.symbol) || {}).ex || 'BINANCE'].concat(state.watchlist.map(id => (parseSymbolId(id) || {}).ex).filter(Boolean)))].forEach(ex => {
  trasPintar(() => loadSymbols(ex)).then(list => {
    if(symInfo && symInfo.ex === ex && !symInfo.meta){ symInfo.meta = list.find(s => s.id === symInfo.id) || null; applySymbolPrec(); updateHeader(); renderDetail(); }
    renderWatchlist();
  });
});
const tvParam = new URLSearchParams(location.search).get('tv');
if(tvParam && /^[A-Za-z0-9.:_!&-]{1,40}$/.test(tvParam)){
  const known = TV_POPULARES.find(t => t.sym === tvParam);
  openTradingView(tvParam, known ? known.name : tvParam);
} else if(VISITA){ /* espera los datos: compartir.js llama GPApp.abreVisita */ }
else if(EMBED || !(state.multi && state.multi.layout && state.multi.layout !== '1')) loadSymbol(); // con varios paneles, multi.js arranca los paneles
/* ------------------------------ BAR REPLAY (dic-2026) ------------------------------
   Reproduce el grafico vela a vela desde una vela elegida: el grafico, los indicadores y los dibujos solo ven las
   velas hasta la vela actual (nada del futuro). Mientras dura, los datos en vivo y la carga de historial se pausan;
   al salir se vuelve al grafico en vivo. Indicadores de temporalidad mayor (Per 4H, Sommi, MACD HTF...): ven sus
   velas mayores CERRADAS hasta ese momento y la vela mayor en formacion rearmada con las velas del grafico.
   Limites honestos: se reproduce con las velas ya cargadas (no pide historia nueva); dentro de cada vela no hay
   ticks (el precio salta de cierre a cierre); los dibujos hechos "en el futuro" igual se ven. */
const RP_SPEEDS = [0.5, 1, 2, 3, 5, 10];
function replayHtf(c){
  const bars = srcBars, T = bars[bars.length - 1].time, ms = c.ms / 1000, tf = tfInfo.ms / 1000, h = c.bars;
  if(replay._htfMemo && replay._htfMemo.c === c && replay._htfMemo.k === replay.k) return replay._htfMemo.out;
  let j = h.length - 1; while(j >= 0 && h[j].time > T) j--;
  let out;
  if(j < 0) out = [];
  else if(h[j].time + ms <= T + tf) out = h.slice(0, j + 1); // la vela mayor ya cerro
  else {
    const t0 = h[j].time; let o = null, hi = -Infinity, lo = Infinity, cl = 0, v = 0;
    for(let i = bars.length - 1; i >= 0 && bars[i].time >= t0; i--){ const b = bars[i]; o = b.open; hi = Math.max(hi, b.high); lo = Math.min(lo, b.low); v += b.volume || 0; if(!cl) cl = b.close; }
    out = h.slice(0, j);
    if(o != null) out.push({ time: t0, open: o, high: hi, low: lo, close: cl, volume: v });
  }
  replay._htfMemo = { c, k: replay.k, out };
  return out;
}
let rpBar = null;
function replayUi(){
  if(!rpBar){
    rpBar = document.createElement('div'); rpBar.className = 'gp-rp'; rpBar.id = 'gpReplayBar';
    container.parentNode.appendChild(rpBar);
    rpBar.addEventListener('click', e => {
      const b = e.target.closest('[data-rp]'); if(!b) return;
      e.stopPropagation();
      const a = b.dataset.rp;
      if(a === 'play') replayPlay(!replay.playing);
      else if(a === 'fwd') { replayPlay(false); replayStep(1); }
      else if(a === 'back') { replayPlay(false); replayStep(-1); }
      else if(a === 'reset') { replayPlay(false); replayGo(replay.start); }
      else if(a === 'pick') { replayPlay(false); replay.picking = true; replayUi(); }
      else if(a === 'exit') stopReplay();
    });
    rpBar.addEventListener('change', e => { if(e.target.name === 'rpspeed'){ replay.speed = +e.target.value; if(replay.playing){ replayPlay(false); replayPlay(true); } } });
  }
  if(!replay){ rpBar.hidden = true; document.body.classList.remove('gp-replay-on'); return; }
  rpBar.hidden = false; document.body.classList.add('gp-replay-on');
  const ic = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  if(replay.picking){
    rpBar.innerHTML = '<span class="gp-rp-hint"><b>Bar Replay</b> · Toca la vela desde donde quieres reproducir</span>' +
      (replay.full ? '<button type="button" class="gp-btn gp-btn-sm" data-rp="exit">Cancelar</button>' : '<button type="button" class="gp-btn gp-btn-sm" data-rp="exit">Cancelar</button>');
    return;
  }
  const b = srcBars[srcBars.length - 1];
  rpBar.innerHTML = '<b class="gp-rp-title">Replay</b>' +
    '<button type="button" class="gp-icon-btn" data-rp="reset" title="Volver a la vela de inicio">' + ic('<path d="M5 5v14"/><path d="M19 6l-9 6 9 6z"/>') + '</button>' +
    '<button type="button" class="gp-icon-btn" data-rp="back" title="Vela anterior (←)">' + ic('<path d="M15 6l-6 6 6 6"/>') + '</button>' +
    '<button type="button" class="gp-icon-btn gp-rp-play" data-rp="play" title="' + (replay.playing ? 'Pausa' : 'Reproducir') + ' (espacio)">' + (replay.playing ? ic('<path d="M8 5v14M16 5v14"/>') : ic('<path d="M7 5l12 7-12 7z" fill="currentColor"/>')) + '</button>' +
    '<button type="button" class="gp-icon-btn" data-rp="fwd" title="Vela siguiente (→)">' + ic('<path d="M9 6l6 6-6 6"/>') + '</button>' +
    '<select name="rpspeed" title="Velocidad (velas por segundo)" aria-label="Velocidad">' + RP_SPEEDS.map(s => '<option value="' + s + '"' + (s === replay.speed ? ' selected' : '') + '>' + s + ' v/s</option>').join('') + '</select>' +
    '<span class="gp-rp-info">' + (b ? escapeHtml(fmtTimeAxis(b.time)) : '') + '<small>' + (replay.k + 1) + ' / ' + replay.full.length + '</small></span>' +
    '<button type="button" class="gp-btn gp-btn-sm" data-rp="pick" title="Elegir otra vela de inicio">Inicio</button>' +
    '<button type="button" class="gp-btn gp-btn-sm gp-rp-exit" data-rp="exit" title="Salir y volver al gráfico en vivo">Salir</button>';
}
function replayRender(){
  srcBars = replay.full.slice(0, replay.k + 1); bars = esForma() ? arma() : srcBars;
  if(!mainSeries) return;
  mainSeries.setData(seriesData());
  updateIndicatorData(true);
  if(window.gpDraw) window.gpDraw.refresh();
  renderLegend();
  replayUi();
}
function replayGo(k){
  replay.k = Math.max(0, Math.min(replay.full.length - 1, k));
  replayRender();
}
function replayStep(d){
  if(!replay) return;
  if(d > 0 && replay.k >= replay.full.length - 1){ replayPlay(false); toast('Fin de la reproducción: llegaste a la última vela cargada.', 3000); return; }
  const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(), atEdge = r && r.to >= bars.length - 2;
  replayGo(replay.k + d);
  if(atEdge && d > 0) ts.scrollToPosition(Math.max(ts.scrollPosition(), 4), false); // sigue a la vela nueva
}
function replayPlay(on){
  if(!replay) return;
  clearInterval(replay.timer); replay.timer = null;
  replay.playing = !!on;
  if(on) replay.timer = setInterval(() => replayStep(1), Math.max(60, 1000 / replay.speed));
  replayUi();
}
function startReplay(){
  if(replay){ stopReplay(); return; }
  if(!bars.length || !mainSeries){ toast('Espera a que cargue el gráfico.'); return; }
  pauseChart(); // sin datos en vivo ni historial mientras se reproduce
  replay = { full: srcBars.slice(), k: srcBars.length - 1, start: 0, playing: false, speed: 1, timer: null, picking: true };
  replayUi();
  toast('Bar Replay: toca la vela de inicio. Los datos en vivo quedan en pausa.', 4000);
}
function replayPick(time){
  if(!replay || !replay.picking || time == null) return false;
  let i = replay.full.findIndex(b => b.time >= time); if(i < 0) i = replay.full.length - 1;
  i = Math.max(1, i);
  replay.picking = false; replay.start = i;
  replayGo(i);
  const ts = chart.timeScale(), r = ts.getVisibleLogicalRange();
  if(r){ const w = r.to - r.from; const u = bars.length - 1; ts.setVisibleLogicalRange({ from: u - w * 0.75, to: u + w * 0.25 }); }
  return true;
}
function stopReplay(silent){
  if(!replay) return;
  clearInterval(replay.timer);
  srcBars = replay.full; bars = esForma() ? arma() : srcBars;
  replay = null;
  replayUi();
  if(!silent){ loadSymbol(); toast('Replay terminado: de vuelta al gráfico en vivo.', 2500); }
}
chart.subscribeClick(param => { if(replay && replay.picking && param && param.time != null) replayPick(param.time); });
document.addEventListener('keydown', e => {
  if(!replay || replay.picking || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]')) return;
  if(document.querySelector('.gp-modal:not([hidden])')) return;
  if(e.key === 'ArrowRight'){ e.preventDefault(); e.stopPropagation(); replayPlay(false); replayStep(1); }
  else if(e.key === 'ArrowLeft'){ e.preventDefault(); e.stopPropagation(); replayPlay(false); replayStep(-1); }
  else if(e.key === ' '){ e.preventDefault(); e.stopPropagation(); replayPlay(!replay.playing); }
  else if(e.key === 'Escape'){ stopReplay(); }
}, true);
{ const rb = $('#gpReplayBtn'); if(rb) rb.addEventListener('click', e => { e.stopPropagation(); startReplay(); }); }
/* ------------------------------ multigrafico: puente con la pagina principal (dic-2026) ------------------------------
   Pagina principal: pausar / reanudar su propio grafico (con varios paneles no consume datos).
   Panel (iframe): avisa a la principal cuando el usuario cambia par / temporalidad, mueve la cruz o el rango, y
   recibe lo que la sincronizacion le manda (window.GPEmbed). Solo se reenvia lo que hizo el USUARIO en este panel
   (puntero / rueda / teclado recientes): lo que llega de otro panel nunca se devuelve, asi no hay bucles. */
function pauseChart(){
  loadToken++;
  if(unsubBars){ unsubBars(); unsubBars = null; }
  clearInterval(perpTimer); clearTimeout(liveTimer); liveTimer = null; pendingLive = null;
  clearTimeout(resyncTimer); clearTimeout(verifyTimer); clearTimeout(closeWatch);
}
function resumeChart(){
  const cur = readJSON(STORE);
  PANEL_KEYS.forEach(k => { if(cur[k] !== undefined) state[k] = cur[k]; });
  state.scaleOpts = Object.assign({ invert: false, onlyMain: false, left: false, lastLabel: true, lastLine: true, indLabels: true }, state.scaleOpts || {});
  saneaNuevo(); aplicaTz(); applyScaleSide(); applyChartStyle(); updateHeader();
  loadSymbol();
}
/* lo comun (listas, tema, favoritos) cambiado en otra pestana, en un panel o en la principal */
window.addEventListener('storage', e => {
  if(e.key !== STORE || !e.newValue) return;
  let nv; try { nv = JSON.parse(e.newValue); } catch(err){ return; }
  const keys = EMBED ? ['theme', 'indFavs', 'indRecent', 'toolFavs', 'favTfs', 'symFavs', 'lists', 'activeList', 'tz', 'myTfs', 'indSets'] : multiOn() ? EMBED_SHARED : [];
  let theme = false, lists = false, hubo = false;
  keys.forEach(k => {
    if(nv[k] === undefined || JSON.stringify(nv[k]) === JSON.stringify(state[k])) return;
    state[k] = nv[k]; hubo = true;
    if(k === 'theme') theme = true;
    if(k === 'lists' || k === 'activeList') lists = true;
  });
  if(lists){ if(!state.lists.some(l => l.id === state.activeList)) state.activeList = state.lists[0].id; state.watchlist = activeList().symbols; }
  if(theme && typeof applyTheme === 'function') applyTheme(state.theme);
  if(keys.includes('favTfs')) renderTfBar();
  if(keys.includes('tz')) aplicaTz();
  if(!EMBED && hubo) saveState(); // lo que se cambio en un panel tambien va a la cuenta
});
if(EMBED){
  const mark = () => { lastUserInput = performance.now(); };
  ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(ev => document.addEventListener(ev, mark, { capture: true, passive: true }));
  document.addEventListener('pointermove', e => { lastHover = performance.now(); if(e.buttons) mark(); }, { capture: true, passive: true });
  document.addEventListener('pointerdown', () => { try { HOST && HOST.activate(PANEL); } catch(e){} }, true);
  document.addEventListener('focusin', () => { try { HOST && HOST.activate(PANEL); } catch(e){} });
  const userNow = () => performance.now() - lastUserInput < 450;
  chart.subscribeCrosshairMove(param => {
    if(!HOST || syncApplying || performance.now() - lastHover > 120) return;
    try { HOST.cross(PANEL, param && param.time != null && param.point ? param.time : null); } catch(e){}
  });
  container.addEventListener('pointerleave', () => { try { HOST && HOST.cross(PANEL, null); } catch(e){} });
  let rangeRaf = 0;
  chart.timeScale().subscribeVisibleLogicalRangeChange(() => {
    if(!HOST || syncApplying || !userNow() || rangeRaf) return;
    rangeRaf = requestAnimationFrame(() => {
      rangeRaf = 0;
      const ts = chart.timeScale(), tr = ts.getVisibleRange();
      try { HOST.range(PANEL, { timeRange: tr ? { from: tr.from, to: tr.to } : null, barSpacing: ts.options().barSpacing, scrollPos: ts.scrollPosition() }); } catch(e){}
    });
  });
  // boton de maximizar / restaurar este panel
  const mx = document.createElement('button');
  mx.type = 'button'; mx.className = 'gp-icon-btn gp-embed-max'; mx.id = 'gpEmbedMax'; mx.title = 'Maximizar / restaurar este panel';
  mx.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  mx.addEventListener('click', e => { e.stopPropagation(); try { HOST && HOST.toggleMax(PANEL); } catch(err){} });
  const top = document.querySelector('.gp-top'); if(top) top.appendChild(mx);
  const badge = document.createElement('span'); badge.className = 'gp-embed-num'; badge.textContent = PANEL; badge.title = 'Panel ' + PANEL;
  if(top) top.insertBefore(badge, top.firstChild);
  const chico = () => document.documentElement.classList.toggle('gp-mini', innerHeight < 330 || innerWidth < 300 || (innerWidth < 420 && innerHeight < 420 && window.parent.innerWidth > 720)); chico(); addEventListener('resize', chico);
  window.GPEmbed = {
    panel: PANEL,
    state: () => pickKeys(state, PANEL_KEYS),
    draw: () => window.gpDraw,
    lastPrice: () => bars.length ? bars[bars.length - 1].close : null,
    setSymbol(id, tf){
      let ch = false;
      if(id && parseSymbolId(id) && id !== state.symbol){ state.symbol = id; ch = true; }
      if(tf && tf !== state.tf && (() => { const p = parseSymbolId(state.symbol); return p ? parseTf(tf, p.adapter, p.sym) : parseTf(tf); })()){ state.tf = tf; ch = true; }
      if(!ch) return;
      syncApplying = true; try { loadSymbol(); } finally { syncApplying = false; }
    },
    setCross(t){
      if(!mainSeries) return;
      syncApplying = true;
      try {
        if(t == null || !bars.length){ chart.clearCrosshairPosition(); return; }
        let lo = 0, hi = bars.length - 1;
        if(t < bars[0].time){ chart.clearCrosshairPosition(); return; }
        while(lo < hi){ const m = (lo + hi + 1) >> 1; if(bars[m].time <= t) lo = m; else hi = m - 1; }
        chart.setCrosshairPosition(bars[lo].close, bars[lo].time, mainSeries);
      } catch(e){} finally { syncApplying = false; }
    },
    setRange(r, what){
      const ts = chart.timeScale();
      syncApplying = true;
      try {
        if(what.range && r.timeRange && bars.length) ts.setVisibleRange(r.timeRange);
        else {
          if(what.zoom && r.barSpacing) ts.applyOptions({ barSpacing: r.barSpacing });
          if(what.scroll && isFinite(r.scrollPos)) ts.scrollToPosition(r.scrollPos, false);
        }
      } catch(e){} finally { setTimeout(() => { syncApplying = false; }, 0); }
    },
    setActive(on){ document.documentElement.classList.toggle('gp-embed-active', !!on); },
    setMax(on){ mx.classList.toggle('is-on', !!on); mx.title = on ? 'Restaurar la cuadrícula' : 'Maximizar este panel'; },
  };
  // la pagina principal le pide las alertas de dibujo a su panel lateral (este panel no tiene uno visible)
  window.addEventListener('load', () => {
    const P = window.GPPanel; let hp = null; try { hp = window.parent.GPPanel; } catch(e){}
    if(!P || !hp) return;
    P.alertFromDrawing = d => hp.alertFromDrawing(d, drawingsKey());
    P.alertAtPrice = p => hp.alertAtPrice(p);
    P.newAlert = id => hp.newAlert(id);
  });
}
window.GP = { chart, get bars(){ return bars; }, state, loadSymbol, pauseChart, resumeChart }; // para depurar desde la consola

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
  try { hasSession = !EMBED && !!localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token'); } catch(e){}
  const cuenta = window.GPApp.cuenta;
  if(!hasSession){ cuenta._fin('no'); return; }
  if(VISITA) window.gpCloudSave = null;
  // SYNC_KEYS: arriba, junto a saveState (dic-2026: incluye scaleOpts, en la MISMA fila, sin consultas extra)
  const pick = s => { const o = { _t: s._t || 0 }; SYNC_KEYS.forEach(k => { if(s[k] !== undefined) o[k] = s[k]; }); return o; };
  let sb = null, uid = null, timer = null, ready = false, lastSent = null;
  const push = () => {
    if(!sb || !uid) return;
    // dic-2026: solo se escribe si cambio algo que se guarda en la cuenta (cambiar de par o de temporalidad
    // tambien llama saveState, pero eso no se sincroniza: antes generaba una escritura igual cada vez)
    const body = pick(state), key = JSON.stringify({ ...body, _t: 0 });
    if(key === lastSent) return;
    lastSent = key;
    sb.from('user_grafico_pro').upsert({ user_id: uid, state: body }).then(r => { if(r.error){ lastSent = null; console.warn('Gráfico Pro: no se guardó en la cuenta', r.error.message); } });
  };
  window.gpCloudSave = () => { if(!ready) return; clearTimeout(timer); timer = setTimeout(push, 1500); };
  window.addEventListener('pagehide', () => { if(timer){ clearTimeout(timer); push(); } });
  function applyRemote(r){
    SYNC_KEYS.forEach(k => { if(r[k] !== undefined) state[k] = r[k]; });
    state._t = r._t;
    state.scaleOpts = Object.assign({ invert: false, onlyMain: false, left: false, lastLabel: true, lastLine: true, indLabels: true }, state.scaleOpts || {});
    if(typeof applyScaleSide === 'function') applyScaleSide();
    if(!Array.isArray(state.lists) || !state.lists.length) state.lists = [{ id: 'l1', name: 'Mi lista', symbols: DEFAULT_STATE.watchlist.slice() }];
    if(!state.lists.some(l => l.id === state.activeList)) state.activeList = state.lists[0].id;
    state.watchlist = activeList().symbols;
    lastSyncSig = syncSig(state); // lo recien bajado de la cuenta no es un cambio local
    if(!THEMES[state.theme]) state.theme = 'azul';
    if(!Array.isArray(state.indFavs)) state.indFavs = [];
    saneaNuevo(); caja = null; aplicaTz(); if(srcBars.length) bars = esForma() ? arma() : srcBars;
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){}
    applyTheme(state.theme);
    if(bars.length){ createMainSeries(); mainSeries.setData(seriesData()); }
    rebuildIndicators(); renderTfBar(); renderWatchlist(); updateHeader(); renderLegend();
  }
  const s = document.createElement('script');
  s.src = SB_LIB; s.async = true;
  s.onload = async () => {
    try {
      if(typeof supabase === 'undefined'){ cuenta._fin('falla'); return; }
      sb = supabase.createClient(SB_URL, SB_KEY);
      const { data } = await sb.auth.getSession();
      uid = data && data.session && data.session.user && data.session.user.id;
      if(!uid){ cuenta._fin('no'); return; }
      cuenta._fin('ok', sb, uid);
      if(VISITA) return; // grafico compartido: la sesion solo sirve para copiarlo al propio
      const { data: row, error } = await sb.from('user_grafico_pro').select('state').eq('user_id', uid).maybeSingle();
      if(error){ console.warn('Gráfico Pro: preferencias en la cuenta no disponibles', error.message); return; }
      ready = true;
      const remote = row && row.state;
      if(remote && (remote._t || 0) > (state._t || 0)){ applyRemote(remote); lastSent = JSON.stringify({ ...pick(state), _t: 0 }); }
      else if(!remote || (state._t || 0) > (remote._t || 0)) push();
      else lastSent = JSON.stringify({ ...pick(state), _t: 0 }); // ya estaban iguales: no reescribir lo mismo
    } catch(e){ console.warn('Gráfico Pro: sin sincronizar con la cuenta', e); }
  };
  s.onerror = () => cuenta._fin('falla');
  document.head.appendChild(s);
})();
})();

/* Fase 2 / etapa 3 (dic-2026, solo presentacion): tooltips propios para la barra superior, la cabecera de la
   lista y los botones A/L. Aparecen rapido (no el globo nativo, que tarda ~1 s), debajo del boton, y si el texto
   termina en "(Alt+X)" el atajo se ve como tecla. Toma el texto del "title" de cada boton (lo pasa a data-tip
   para que no salgan los dos); si otro codigo vuelve a poner un title, se usa el nuevo. Solo con mouse. */
(function(){
  if(!window.matchMedia || !matchMedia('(hover: hover)').matches) return;
  const SCOPE = '.gp-top, .gp-scale-btns, .gp-watch-head, .gp-detail-head';
  const tip = document.createElement('div');
  tip.className = 'gp-tip'; tip.hidden = true; tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  let cur = null, timer = 0, lastHide = 0;
  const hide = () => { clearTimeout(timer); if(!tip.hidden) lastHide = Date.now(); tip.hidden = true; cur = null; };
  const show = el => {
    const t = el.dataset.tip; if(!t || !document.contains(el)) return;
    const m = /^(.*?)\s*\((Alt\+\w)\)$/.exec(t);
    tip.innerHTML = '';
    tip.append(document.createTextNode(m ? m[1] : t));
    if(m){ const k = document.createElement('kbd'); k.textContent = m[2]; tip.append(k); }
    tip.hidden = false;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    let x = r.left + r.width / 2 - w / 2, y = r.bottom + 6;
    if(y + h > window.innerHeight - 4) y = r.top - h - 6;
    x = Math.max(6, Math.min(window.innerWidth - w - 6, x));
    tip.style.left = Math.round(x) + 'px'; tip.style.top = Math.round(y) + 'px';
  };
  document.addEventListener('pointerover', e => {
    if(e.pointerType && e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('[title], [data-tip]');
    if(!el || !el.closest(SCOPE) || el.closest('.gp-menu, .gp-list-menu')){ if(cur && !(el && el === cur)) hide(); return; }
    if(el.title){ el.dataset.tip = el.title; if(!el.getAttribute('aria-label') && !el.textContent.trim()) el.setAttribute('aria-label', el.title); el.removeAttribute('title'); }
    if(el === cur) return;
    hide(); cur = el;
    timer = setTimeout(() => show(el), Date.now() - lastHide < 400 ? 0 : 320);
  });
  document.addEventListener('pointerout', e => { if(cur && !(e.relatedTarget && cur.contains(e.relatedTarget))) hide(); });
  ['pointerdown', 'wheel', 'keydown'].forEach(ev => document.addEventListener(ev, hide, true));
  window.addEventListener('blur', hide);
})();
