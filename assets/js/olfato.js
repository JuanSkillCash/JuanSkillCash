/* Olfato del Cazador (dic-2026) - radar del RSI de todo el mercado de futuros perpetuos USDT.
   Tablero por COLUMNAS (una por temporalidad) con las monedas en zona extrema (sobrecompradas / sobrevendidas),
   desde cuando estan ahi, si estan extremas en varias temporalidades a la vez ("triple olfato") y divergencias.
   Todo se calcula en el navegador de quien lo abre (como Grafico Pro): lista de monedas por volumen de 24 h y 99 velas
   de cada moneda por temporalidad (peso 1 en Binance) -> RSI 14 de Wilder contando la vela en curso.
   Fuente: Binance Futuros; si no responde (p. ej. bloqueado en el pais), Bybit. Cada temporalidad se recalcula cuando
   "se vence" (STALE) y lo calculado se guarda en localStorage para que recargar sea instantaneo.
   Logos, nombres y capitalizacion: la misma lista de CoinGecko que usa Grafico Pro (llave 'skc-gp-monedas-v1').
   Acciones, indices, materias primas, divisas, ETF y bonos (dic-2026, pedido de Juan): perpetuos de Hyperliquid
   (trade.xyz y Paragon) que SIGUEN al activo y operan 24/7; su categoria y nombre salen del catalogo de Grafico Pro
   (GPDatos.TRADFI_CATALOG en grafico-pro/mercados.js, cargado antes que este archivo). Hyperliquid deja ~50 graficos
   por minuto por IP: sus pedidos van en fila (hlGate) y se refrescan con menos frecuencia (TRADFI_STALE). */
(function(){
'use strict';

/* candado: igual que La Guarida (solo dueño y probadores), tambien para quien entra con el link directo. Se lee la
   sesion guardada del sitio; mantener esta lista igual a WIP_UNLOCKED_USER_IDS de assets/js/app/01-core-01-base.js */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
let sessionId = null;
try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); sessionId = j && j.user && j.user.id || null; } catch(e){}
if(!UNLOCKED.includes(sessionId)){ document.getElementById('ofLock').hidden = false; document.body.classList.add('of-locked'); return; }

const TFS = {
  '5m':  { label: '5m',  bin: '5m',  byb: '5',   ms: 3e5,   back: 12, backLbl: '1 h',  stale: 2 * 60e3 },
  '15m': { label: '15m', bin: '15m', byb: '15',  ms: 9e5,   back: 16, backLbl: '4 h',  stale: 3 * 60e3 },
  '1h':  { label: '1H',  bin: '1h',  byb: '60',  ms: 36e5,  back: 24, backLbl: '24 h', stale: 5 * 60e3 },
  '4h':  { label: '4H',  bin: '4h',  byb: '240', ms: 144e5, back: 6,  backLbl: '24 h', stale: 10 * 60e3 },
  '1d':  { label: '1D',  bin: '1d',  byb: 'D',   ms: 864e5, back: 1,  backLbl: '24 h', stale: 20 * 60e3 },
  // solo en el detalle de una moneda (no en el tablero)
  '1m':  { label: '1m',  bin: '1m',  byb: '1',   ms: 6e4,   back: 60, backLbl: '1 h',  stale: 60e3 },
  '30m': { label: '30m', bin: '30m', byb: '30',  ms: 18e5,  back: 8,  backLbl: '4 h',  stale: 4 * 60e3 },
  '2h':  { label: '2H',  bin: '2h',  byb: '120', ms: 72e5,  back: 12, backLbl: '24 h', stale: 8 * 60e3 },
  '12h': { label: '12H', bin: '12h', byb: '720', ms: 432e5, back: 2,  backLbl: '24 h', stale: 15 * 60e3 },
  '1w':  { label: '1S',  bin: '1w',  byb: 'W',   ms: 6048e5, back: 1, backLbl: '1 semana', stale: 30 * 60e3 },
};
const TF_ORDER = ['5m', '15m', '1h', '4h', '1d'];
const DTF_ORDER = ['1m', '5m', '15m', '30m', '1h', '2h', '4h', '12h', '1d', '1w']; // detalle de una moneda
const HZ = [3, 6, 12]; // velas despues de entrar en una zona (memoria del tiburon)
const LIMIT = 99, CONC = 6, KEEP = 40, MAX_MINE = 60, TRADFI_STALE = 2.5;
const GPD = window.GPDatos || {};
const CATALOG = GPD.TRADFI_CATALOG || {}, CAT_LABEL = GPD.CAT_LABEL || {};
/* mercados del selector: cada uno junta categorias del catalogo de Grafico Pro */
const MKTS = {
  crypto:    { label: 'Cripto',          cats: null,                 short: 'Cripto' },
  stock:     { label: 'Acciones',        cats: ['stock'],            short: 'Acciones' },
  index:     { label: 'Índices',         cats: ['index', 'crypto'],  short: 'Índices' },
  commodity: { label: 'Materias primas', cats: ['commodity'],        short: 'Materias primas' },
  forex:     { label: 'Divisas',         cats: ['forex'],            short: 'Divisas' },
  etf:       { label: 'ETF',             cats: ['etf'],              short: 'ETF' },
  bond:      { label: 'Bonos',           cats: ['bond'],             short: 'Bonos' },
};
const MKT_ORDER = ['crypto', 'stock', 'index', 'commodity', 'forex', 'etf', 'bond'];
const BYS = { mcap: 'Capitalización', vol: 'Volumen 24 h', up: 'Más suben 24 h', dn: 'Más caen 24 h' };
const BY_SHORT = { mcap: 'por capitalización', vol: 'por volumen', up: 'que más suben', dn: 'que más caen' };
const COUNTS = { crypto: [10, 20, 50, 100, 200], other: [5, 10, 20, 50, 0] }; // 0 = todos
const STABLES = /^(USDC|FDUSD|TUSD|USDE|DAI|BUSD|USD1|RLUSD|PYUSD|USDP|XUSD|EURI|EUR|USDS)$/;
const ZONES = [
  { id: 'ob', name: 'Sobrecomprado', min: 70, color: '#ff4d6a' },
  { id: 'st', name: 'Fuerte',        min: 60, color: '#f5a524' },
  { id: 'ne', name: 'Neutral',       min: 40, color: '#9aa3bd' },
  { id: 'wk', name: 'Débil',         min: 30, color: '#2bc4b4' },
  { id: 'os', name: 'Sobrevendido',  min: -1, color: '#22c77a' },
];
const zoneOf = r => ZONES.find(z => r >= z.min) || ZONES[ZONES.length - 1];
const $ = id => document.getElementById(id);
const fmt1 = v => (v == null || !isFinite(v)) ? '—' : v.toFixed(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z0-9\u0080-￿]/g, '');

/* ---------------------------------------------- red ---------------------------------------------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJSON(url, ms = 12000, opts){
  for(let a = 0; a < 2; a++){
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(url, Object.assign({ signal: ac.signal, cache: 'no-store' }, opts || {}));
      if(r.status === 429 || r.status === 418){ await sleep(2500); continue; }
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  throw new Error('limite de pedidos');
}
const SOURCES = {
  binance: {
    name: 'Binance Futuros', gp: 'BINANCEF',
    async tickers(){
      const d = await getJSON('https://fapi.binance.com/fapi/v1/ticker/24hr');
      const now = Date.now();
      return d.filter(t => /USDT$/.test(t.symbol) && now - (+t.closeTime || 0) < 3 * 36e5 && +t.quoteVolume > 0)
        .map(t => ({ sym: t.symbol, base: t.symbol.slice(0, -4), price: +t.lastPrice, chg: +t.priceChangePercent, vol: +t.quoteVolume }));
    },
    async klines(sym, tf, limit = LIMIT){
      const d = await getJSON('https://fapi.binance.com/fapi/v1/klines?symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].bin + '&limit=' + limit);
      return d.map(k => ({ t: +k[0], h: +k[2], l: +k[3], c: +k[4] }));
    },
  },
  bybit: {
    name: 'Bybit', gp: 'BYBIT',
    async tickers(){
      const d = await getJSON('https://api.bybit.com/v5/market/tickers?category=linear');
      return ((d && d.result && d.result.list) || []).filter(t => /USDT$/.test(t.symbol) && +t.turnover24h > 0)
        .map(t => ({ sym: t.symbol, base: t.symbol.slice(0, -4), price: +t.lastPrice, chg: +t.price24hPcnt * 100, vol: +t.turnover24h }));
    },
    async klines(sym, tf, limit = LIMIT){
      const d = await getJSON('https://api.bybit.com/v5/market/kline?category=linear&symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].byb + '&limit=' + limit);
      return ((d && d.result && d.result.list) || []).map(k => ({ t: +k[0], h: +k[2], l: +k[3], c: +k[4] })).reverse();
    },
  },
};

/* Hyperliquid (acciones, indices...): ~1200 de peso por minuto y por IP; cada grafico pesa ~22 -> uno cada 1,2 s */
const HL_API = 'https://api.hyperliquid.xyz/info';
const hlPost = body => getJSON(HL_API, 15000, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
let hlNext = 0;
async function hlGate(){ const now = Date.now(), at = Math.max(now, hlNext); hlNext = at + (window.__olfatoHlGap || 1200); if(at > now) await sleep(at - now); }
const HL_DEX = { xyz: 'HLX', para: 'HLP' };
async function hlUniverse(){
  const out = [];
  for(const dex of Object.keys(HL_DEX)){
    await hlGate();
    const j = await hlPost({ type: 'metaAndAssetCtxs', dex });
    const uni = (j && j[0] && j[0].universe) || [], ctx = (j && j[1]) || [];
    uni.forEach((a, i) => {
      if(a.isDelisted) return;
      const tick = String(a.name || '').split(':')[1] || '';
      const info = CATALOG[tick]; if(!info || info[0] === 'other') return; // solo lo que tiene ficha verificada
      const c = ctx[i] || {}, px = +(c.midPx || c.markPx), prev = +c.prevDayPx;
      if(!(px > 0)) return;
      out.push({ sym: HL_DEX[dex] + ':' + tick.replace(/[^A-Z0-9]/gi, '').toUpperCase(), base: tick.toUpperCase(), nat: a.name, gp: HL_DEX[dex],
        tradfi: true, cat: info[0], name: info[1], price: px, chg: prev > 0 ? (px / prev - 1) * 100 : NaN, vol: +c.dayNtlVlm || 0 });
    });
  }
  return out;
}
async function hlKlines(nat, tf, limit = LIMIT){
  await hlGate();
  const ms = TFS[tf].ms, end = Date.now() + ms;
  const rows = await hlPost({ type: 'candleSnapshot', req: { coin: nat, interval: tf, startTime: end - ms * (limit + 1), endTime: end } });
  return (Array.isArray(rows) ? rows : []).map(k => ({ t: +k.t, h: +k.h, l: +k.l, c: +k.c })).sort((a, b) => a.t - b.t).slice(-limit);
}
const klinesOf = (asset, tf, limit) => asset.tradfi ? hlKlines(asset.nat, tf, limit) : SOURCES[state.src].klines(asset.sym, tf, limit);
const staleOf = (asset, tf) => TFS[tf].stale * (asset && asset.tradfi ? TRADFI_STALE : 1);

/* -------------------------------------------- calculos -------------------------------------------- */
function rsiSeries(c, n = 14){
  const out = new Array(c.length).fill(null);
  if(c.length <= n) return out;
  let g = 0, l = 0;
  for(let i = 1; i <= n; i++){ const d = c[i] - c[i - 1]; if(d > 0) g += d; else l -= d; }
  g /= n; l /= n;
  const val = () => l === 0 ? (g === 0 ? 50 : 100) : 100 - 100 / (1 + g / l);
  out[n] = val();
  for(let i = n + 1; i < c.length; i++){
    const d = c[i] - c[i - 1];
    g = (g * (n - 1) + Math.max(d, 0)) / n;
    l = (l * (n - 1) + Math.max(-d, 0)) / n;
    out[i] = val();
  }
  return out;
}
/* divergencia con pivotes confirmados (3 velas a cada lado) dentro de las ultimas 40 velas */
function divergence(k, rsi){
  const n = k.length - 1, P = 3, from = Math.max(P, n - 40), to = n - 1 - P; // solo velas cerradas: no cambia con la vela en curso
  const piv = (arr, low) => {
    const out = [];
    for(let i = from; i <= to; i++){
      let ok = true;
      for(let j = 1; j <= P && ok; j++){
        if(low ? (arr[i] >= arr[i - j] || arr[i] > arr[i + j]) : (arr[i] <= arr[i - j] || arr[i] < arr[i + j])) ok = false;
      }
      if(ok && rsi[i] != null) out.push(i);
    }
    return out;
  };
  const lows = piv(k.map(x => x.l), true), highs = piv(k.map(x => x.h), false);
  const lastTwo = a => { if(a.length < 2) return null; const b = a[a.length - 1]; for(let i = a.length - 2; i >= 0; i--) if(b - a[i] >= 5) return [a[i], b]; return null; };
  const lo = lastTwo(lows), hi = lastTwo(highs);
  const bull = lo && k[lo[1]].l < k[lo[0]].l && rsi[lo[1]] > rsi[lo[0]] && rsi[lo[1]] < 50 ? lo[1] : -1;
  const bear = hi && k[hi[1]].h > k[hi[0]].h && rsi[hi[1]] < rsi[hi[0]] && rsi[hi[1]] > 50 ? hi[1] : -1;
  if(bull < 0 && bear < 0) return null;
  return bull > bear ? 'bull' : 'bear'; // si hay las dos, la mas reciente
}
const r1 = v => Math.round(v * 10) / 10;
function analyze(k, tf, keepCl){
  if(!k || k.length < 30) return null;
  const rs = rsiSeries(k.map(x => x.c)), last = rs.length - 1;
  if(rs[last] == null) return null;
  const pi = last - TFS[tf].back;
  return {
    at: Date.now(), t0: k[last].t,
    rsi: r1(rs[last]),
    prev: pi >= 0 && rs[pi] != null ? r1(rs[pi]) : null,
    div: divergence(k, rs),
    rs: rs.slice(-KEEP).map(v => v == null ? null : r1(v)),
    st: zoneStats(k, rs),
    cl: keepCl ? k.slice(-KEEP).map(x => x.c) : undefined,
  };
}
/* "memoria": cada vez que el RSI (vela cerrada) entra en una zona desde otra, cuanto cambio el precio 3/6/12 velas
   despues. Solo cuenta si ya cerraron las 12 velas siguientes (las 3 columnas comparten la misma muestra).
   Devuelve { zona: [casos, suma3, suben3, suma6, suben6, suma12, suben12] } */
function zoneStats(k, rs){
  const out = {}, last = k.length - 2, H = HZ[HZ.length - 1];
  for(let i = 15; i + H <= last; i++){
    if(rs[i] == null || rs[i - 1] == null) continue;
    const z = zoneOf(rs[i]).id; if(z === zoneOf(rs[i - 1]).id) continue;
    const a = out[z] || (out[z] = [0, 0, 0, 0, 0, 0, 0]);
    a[0]++;
    HZ.forEach((h, j) => { const r = k[i + h].c / k[i].c - 1; a[1 + j * 2] += r; if(r > 0) a[2 + j * 2]++; });
  }
  Object.values(out).forEach(a => { for(let j = 1; j < 7; j += 2) a[j] = Math.round(a[j] * 1e5) / 1e5; });
  return out;
}
/* backtest de una regla de RSI sobre velas cerradas. rule = { dir:'long'|'short', ent, ext, max }.
   Entra al cierre de la vela que CRUZA el nivel de entrada; sale al cierre de la primera vela que llega al nivel de
   salida o al cumplir "max" velas. Comision 0,1 % ida y vuelta. */
const FEE = 0.001;
function backtest(k, rule, rsAll){
  const rs = rsAll || rsiSeries(k.map(x => x.c)), last = k.length - 2, L = rule.dir === 'long';
  const trades = []; let open = null, first = -1;
  for(let i = 15; i <= last; i++){
    if(rs[i] == null || rs[i - 1] == null) continue;
    if(first < 0) first = i;
    if(!open){
      const cross = L ? (rs[i - 1] > rule.ent && rs[i] <= rule.ent) : (rs[i - 1] < rule.ent && rs[i] >= rule.ent);
      if(cross) open = { i, pi: k[i].c, ti: k[i].t };
      continue;
    }
    const hit = L ? rs[i] >= rule.ext : rs[i] <= rule.ext;
    if(hit || i - open.i >= rule.max){
      const po = k[i].c, ret = (L ? po / open.pi - 1 : 1 - po / open.pi) - FEE;
      trades.push({ ti: open.ti, to: k[i].t, pi: open.pi, po, ret, bars: i - open.i, why: hit ? 'nivel' : 'tiempo' });
      open = null;
    }
  }
  let eq = 1, peak = 1, dd = 0, gw = 0, gl = 0, wins = 0;
  const curve = [1];
  trades.forEach(t => { eq *= 1 + t.ret; curve.push(eq); peak = Math.max(peak, eq); dd = Math.min(dd, eq / peak - 1); if(t.ret > 0){ wins++; gw += t.ret; } else gl -= t.ret; });
  const n = trades.length;
  return {
    trades, open, curve, n, wins,
    win: n ? wins / n : null, avg: n ? trades.reduce((a, t) => a + t.ret, 0) / n : null,
    total: eq - 1, dd, pf: gl > 0 ? gw / gl : (gw > 0 ? Infinity : null), gw, gl,
    hold: first >= 0 ? k[last].c / k[first].c - 1 : null,
    from: first >= 0 ? k[first].t : null, to: k[last] ? k[last].t : null,
  };
}
/* zona extrema segun el nivel elegido: 'ob' (>= nivel), 'os' (<= 100 - nivel) o null */
const sideOf = (r, lv = state.level) => r == null ? null : r >= lv ? 'ob' : r <= 100 - lv ? 'os' : null;
/* cuantas velas seguidas (contando la actual) lleva en esa zona */
function barsIn(rec, side, lv = state.level){
  let k = 0;
  for(let i = rec.rs.length - 1; i >= 0; i--){ if(sideOf(rec.rs[i], lv) === side) k++; else break; }
  return k;
}
function sinceTxt(rec, tf, k){
  if(k <= 1) return 'ahora mismo';
  const ms = Date.now() - (rec.t0 - (k - 1) * TFS[tf].ms);
  const m = Math.round(ms / 60e3), more = k >= rec.rs.length ? 'más de ' : '';
  if(m < 60) return 'hace ' + more + m + ' min';
  const h = Math.round(m / 60);
  if(h < 48) return 'hace ' + more + h + ' h';
  return 'hace ' + more + Math.round(h / 24) + ' d';
}

/* --------------------------------------------- estado --------------------------------------------- */
const LS_PREFS = 'skc-olfato-prefs-v2', LS_DATA = 'skc-olfato-datos-v4';
const prefs = (() => { try { return JSON.parse(localStorage.getItem(LS_PREFS) || '{}') || {}; } catch(e){ return {}; } })();
function cleanPick(p){
  p = p || {};
  const mkt = MKTS[p.mkt] ? p.mkt : 'crypto';
  let by = BYS[p.by] ? p.by : 'vol'; if(mkt !== 'crypto' && by === 'mcap') by = 'vol';
  const opts = COUNTS[mkt === 'crypto' ? 'crypto' : 'other'];
  const n = opts.includes(+p.n) ? +p.n : (mkt === 'crypto' ? 50 : 20);
  return { mkt, by, n };
}
function cleanRule(r){
  r = r || {};
  const dir = r.dir === 'short' ? 'short' : 'long', L = dir === 'long';
  const clamp = (v, a, b, d) => isFinite(+v) && +v >= a && +v <= b ? Math.round(+v) : d;
  return { dir, ent: clamp(r.ent, L ? 5 : 55, L ? 45 : 95, L ? 30 : 70), ext: clamp(r.ext, 20, 80, 50), max: clamp(r.max, 1, 60, 12) };
}
const LS_ALERTS = 'skc-olfato-alertas-v1';
function loadAlerts(){
  try { const a = JSON.parse(localStorage.getItem(LS_ALERTS) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.sym && TFS[x.tf] && isFinite(x.v)).slice(0, 40) : []; } catch(e){ return []; }
}
const saveAlerts = () => { try { localStorage.setItem(LS_ALERTS, JSON.stringify(state.alerts)); } catch(e){} };
// preferencias viejas ('top50' / 'mine') -> el filtro nuevo
const oldTop = /^top(\d+)$/.exec(prefs.group || '');
const state = {
  pick: cleanPick(prefs.pick || (oldTop ? { mkt: 'crypto', by: 'vol', n: +oldTop[1] } : null)),
  useMine: prefs.useMine != null ? !!prefs.useMine : prefs.group === 'mine',
  mine: Array.isArray(prefs.mine) ? prefs.mine.slice(0, MAX_MINE) : [],
  tfSel: prefs.tfSel === 'all' || TFS[prefs.tfSel] ? prefs.tfSel : 'all',
  mainTf: TFS[prefs.mainTf] ? prefs.mainTf : '4h',
  level: [60, 70, 80].includes(+prefs.level) ? +prefs.level : 70,
  side: ['ob', 'os', 'both'].includes(prefs.side) ? prefs.side : 'both',
  sort: ['new', 'ext', 'vol'].includes(prefs.sort) ? prefs.sort : 'new',
  divOnly: !!prefs.divOnly, sound: !!prefs.sound, q: '',
  src: null, all: [], tradfi: [], bySym: {}, tickAt: 0, tfAt: 0,
  data: Object.fromEntries(DTF_ORDER.map(t => [t, {}])),
  hz: [0, 1, 2].includes(+prefs.hz) ? +prefs.hz : 2,           // memoria: 3 / 6 / 12 velas
  evf: ['all', 'up', 'dn'].includes(prefs.evf) ? prefs.evf : 'all', // bitacora: todo / alcistas / bajistas
  bt: cleanRule(prefs.bt),
  view: prefs.view === 'map' ? 'map' : 'cols', xtab: ['hist', 'sect', 'mem', 'log'].includes(prefs.xtab) ? prefs.xtab : 'hist', bitunixOnly: !!prefs.bitunix, sector: null, mapAll: false,
  alerts: loadAlerts(),
  fresh: {},            // 'tf|sym' -> hora en que entro a zona extrema (para el brillo de "recien llegada")
  drawer: null,         // { sym, tf, k: velas }
  busy: false, err: null, gen: 0, prog: null,
};
const savePrefs = () => { try { localStorage.setItem(LS_PREFS, JSON.stringify({ pick: state.pick, useMine: state.useMine, mine: state.mine, tfSel: state.tfSel, mainTf: state.mainTf, level: state.level, side: state.side, sort: state.sort, divOnly: state.divOnly, sound: state.sound, hz: state.hz, evf: state.evf, bt: state.bt, view: state.view, bitunix: state.bitunixOnly, xtab: state.xtab })); } catch(e){} };
function saveCache(){
  const all = state.all.slice(0, 400), inAll = new Set(all.map(c => c.sym));
  state.mine.forEach(s => { const c = state.bySym[s]; if(c && !c.tradfi && !inAll.has(s)) all.push(c); }); // "Mis activos" fuera del top 400
  const data = {}; TF_ORDER.forEach(tf => { data[tf] = state.data[tf]; });
  try { localStorage.setItem(LS_DATA, JSON.stringify({ src: state.src, all, tradfi: state.tradfi, tickAt: state.tickAt, tfAt: state.tfAt, data })); }
  catch(e){ try { localStorage.removeItem(LS_DATA); } catch(_){} }
}
function loadCache(){
  try {
    const c = JSON.parse(localStorage.getItem(LS_DATA) || 'null');
    if(!c || !SOURCES[c.src] || !Array.isArray(c.all) || !c.all.length) return false;
    state.src = c.src; state.tradfi = Array.isArray(c.tradfi) ? c.tradfi : []; state.tfAt = c.tfAt || 0; setAll(c.all); state.tickAt = c.tickAt || 0;
    TF_ORDER.forEach(tf => { state.data[tf] = (c.data && c.data[tf]) || {}; });
    return true;
  } catch(e){ return false; }
}
function setAll(list){ if(list) state.all = list; state.all.forEach((c, i) => { c.rank = i + 1; }); reindex(); }
function reindex(){ state.bySym = {}; state.all.forEach(c => { state.bySym[c.sym] = c; }); state.tradfi.forEach(c => { state.bySym[c.sym] = c; }); }
const mcapRank = c => { const k = COINS[cleanBase(c.base)]; return k && k.market_cap_rank || 0; };
/* lista de un mercado, ordenada segun el filtro */
function pickList(pick){
  pick = pick || state.pick;
  let list = pick.mkt === 'crypto' ? state.all.slice() : state.tradfi.filter(c => MKTS[pick.mkt].cats.includes(c.cat));
  if(state.bitunixOnly) list = list.filter(onBitunix);
  if(pick.by === 'mcap' && pick.mkt === 'crypto'){
    const r = list.filter(c => mcapRank(c) > 0);
    if(r.length >= 10){ const seen = new Set(); list = r.sort((a, b) => mcapRank(a) - mcapRank(b)).filter(c => { const b = cleanBase(c.base); if(seen.has(b)) return false; seen.add(b); return true; }); }
  } else if(pick.by === 'up') list.sort((a, b) => (isFinite(b.chg) ? b.chg : -1e9) - (isFinite(a.chg) ? a.chg : -1e9));
  else if(pick.by === 'dn') list.sort((a, b) => (isFinite(a.chg) ? a.chg : 1e9) - (isFinite(b.chg) ? b.chg : 1e9));
  else list.sort((a, b) => b.vol - a.vol);
  return pick.n ? list.slice(0, pick.n) : list;
}
let gcKey = '', gcVal = null;
function groupCoins(){ // se llama muchas veces por dibujo: se guarda mientras no cambie nada de lo que la define
  const k = [state.useMine, state.mine.join(), state.pick.mkt, state.pick.by, state.pick.n, state.bitunixOnly, state.all.length, state.tickAt, state.tradfi.length, state.tfAt, BITUNIX.at, nCoins].join('|');
  if(k === gcKey && gcVal) return gcVal;
  gcKey = k; gcVal = groupCoins0(); return gcVal;
}
function groupCoins0(){
  if(state.useMine){ const g = state.mine.map(s => state.bySym[s]).filter(Boolean).filter(c => !state.bitunixOnly || onBitunix(c)); if(g.length) return g; }
  return pickList();
}
function pickLabel(p){ p = p || state.pick; return MKTS[p.mkt].short + ' · ' + (p.n ? 'Top ' + p.n : 'Todos') + ' ' + BY_SHORT[p.by]; }
const groupLabel = () => (state.useMine && state.mine.length ? 'Mis activos (' + groupCoins().length + ')' : pickLabel()) + (state.bitunixOnly ? ' · en Bitunix' : '');
const needTradfi = () => (state.useMine ? state.mine.some(s => /^HL[XP]:/.test(s)) : state.pick.mkt !== 'crypto') || state.alerts.some(a => !a.fired && /^HL[XP]:/.test(a.sym));
const visTfs = () => state.tfSel === 'all' ? TF_ORDER : [state.tfSel];

/* ---------------------------------------- logos (CoinGecko) ---------------------------------------- */
const COINS = {};
let nCoins = 0; // cambia cada vez que llega la lista de CoinGecko (el orden por capitalizacion depende de ella)
(function(){
  const KEY = 'skc-gp-monedas-v1';
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  const set = list => { (list || []).forEach(c => { const k = String(c.symbol || '').toUpperCase(); if(k && !COINS[k]) COINS[k] = c; }); nCoins++; };
  if(cached && cached.list) set(cached.list);
  if(cached && Date.now() - cached.t < 12 * 36e5) return;
  fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1')
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(list => {
      const slim = list.map(c => ({ symbol: c.symbol, name: c.name, image: c.image, market_cap: c.market_cap, fully_diluted_valuation: c.fully_diluted_valuation,
        circulating_supply: c.circulating_supply, total_supply: c.total_supply, max_supply: c.max_supply, market_cap_rank: c.market_cap_rank, total_volume: c.total_volume }));
      Object.keys(COINS).forEach(k => delete COINS[k]); set(slim);
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), list: slim })); } catch(e){}
      scheduleRender();
      if(state.pick && state.pick.by === 'mcap' && !state.useMine && !state.busy) setTimeout(() => cycle(), 50); // ya se puede ordenar por capitalizacion
    }).catch(() => {});
})();
const cleanBase = b => String(b || '').replace(/^1000+/, '');
const coinName = b => (COINS[cleanBase(b)] && COINS[cleanBase(b)].name) || '';
function hueOf(s){ let h = 0; for(const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
const letterLogo = b => '<span class="of-logo of-logo-t" style="background:hsl(' + hueOf(b) + ',45%,36%)">' + esc(cleanBase(b).slice(0, 1) || '?') + '</span>';
const CAT_HUE = { stock: 215, index: 265, commodity: 40, forex: 170, etf: 300, bond: 0, crypto: 140 };
function logo(base, asset){
  if(asset && asset.tradfi) return '<span class="of-logo of-logo-t of-logo-tf" style="background:hsl(' + (CAT_HUE[asset.cat] || 210) + ',42%,34%)">' + esc(String(base).slice(0, 2)) + '</span>';
  const b = cleanBase(base);
  const cg = COINS[b] && COINS[b].image ? COINS[b].image.replace('/large/', '/small/') : '';
  const cc = /^[A-Z0-9]{1,12}$/.test(b) ? 'https://assets.coincap.io/assets/icons/' + b.toLowerCase() + '@2x.png' : '';
  if(!cg && !cc) return letterLogo(b);
  return '<img class="of-logo" alt="" loading="lazy" decoding="async" src="' + esc(cg || cc) + '"' + (cg && cc ? ' data-alt="' + esc(cc) + '"' : '') + ' data-base="' + esc(b) + '">';
}
// logo que no carga: se prueba el otro y, si tampoco, la letra (sin onerror en linea por la CSP)
document.addEventListener('error', e => {
  const img = e.target;
  if(!(img instanceof HTMLImageElement) || !img.classList.contains('of-logo')) return;
  if(img.dataset.alt){ const a = img.dataset.alt; delete img.dataset.alt; img.src = a; return; }
  img.outerHTML = letterLogo(img.dataset.base || '?');
}, true);
function fmtPx(p){
  if(!isFinite(p)) return '—';
  const d = p >= 1000 ? 1 : p >= 100 ? 2 : p >= 1 ? 3 : p >= 0.01 ? 5 : 7;
  return '$' + p.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d });
}
function pxTxt(c, p){
  p = p == null ? c.price : p;
  if(!isFinite(p)) return '—';
  if(c.tradfi && c.cat === 'bond') return p.toFixed(3) + '%';
  if(c.tradfi && (c.cat === 'forex' || c.cat === 'crypto')) return p.toLocaleString('en-US', { maximumFractionDigits: p >= 100 ? 2 : 4 });
  return fmtPx(p);
}
const assetName = c => c.tradfi ? (c.name || c.base) : coinName(c.base);
const fmtChg = c => isFinite(c) ? '<span class="of-chg ' + (c >= 0 ? 'up' : 'dn') + '">' + (c >= 0 ? '+' : '') + c.toFixed(2) + '%</span>' : '';

/* ------------------------------------------- carga ------------------------------------------- */
async function loadTickers(){
  const order = state.src ? [state.src, ...Object.keys(SOURCES).filter(s => s !== state.src)] : ['binance', 'bybit'];
  let lastErr;
  for(const s of order){
    try {
      const list = (await SOURCES[s].tickers()).filter(c => !STABLES.test(c.base)).sort((a, b) => b.vol - a.vol);
      if(list.length < 20) throw new Error('lista corta');
      if(s !== state.src){ DTF_ORDER.forEach(tf => { state.data[tf] = {}; }); btCache.clear(); }
      state.src = s; setAll(list); state.tickAt = Date.now();
      return;
    } catch(e){ lastErr = e; }
  }
  throw lastErr || new Error('sin datos');
}
async function loadTradfi(){
  if(!CATALOG || !Object.keys(CATALOG).length) throw new Error('sin catalogo');
  const list = await hlUniverse();
  if(!list.length) throw new Error('sin activos');
  state.tradfi = list; state.tfAt = Date.now(); reindex();
}
/* trabajos pendientes: (moneda, temporalidad) sin calcular o vencidos; primero las columnas visibles */
function pendingJobs(force){
  const coins = groupCoins(), now = Date.now(), vis = visTfs();
  const tfs = [...vis, ...TF_ORDER.filter(t => !vis.includes(t))];
  const jobs = [];
  tfs.forEach(tf => coins.forEach(c => {
    const r = state.data[tf][c.sym];
    if(r && bySrv(c.sym)) return; // lo trae el servidor
    if(force || !r || now - r.at > staleOf(c, tf)) jobs.push({ sym: c.sym, tf });
  }));
  const seen = new Set(jobs.map(j => j.sym + '|' + j.tf));
  // Bitcoin siempre (referencia "vs BTC" e historial), aunque no este en el grupo
  if(state.bySym[BTC] && !bySrv(BTC)) TF_ORDER.forEach(tf => { const r = state.data[tf][BTC]; if(!seen.has(BTC + '|' + tf) && (force || !r || !r.cl || now - r.at > staleOf(state.bySym[BTC], tf))){ seen.add(BTC + '|' + tf); jobs.push({ sym: BTC, tf }); } });
  state.alerts.forEach(a => {
    if(a.fired || seen.has(a.sym + '|' + a.tf) || (coins.some(c => c.sym === a.sym) && TF_ORDER.includes(a.tf))) return;
    const c = state.bySym[a.sym], r = state.data[a.tf][a.sym]; if(!c) return;
    if(force || !r || now - r.at > staleOf(c, a.tf)){ seen.add(a.sym + '|' + a.tf); jobs.push({ sym: a.sym, tf: a.tf }); }
  });
  return jobs;
}
const newsQueue = [];
/* guarda un calculo nuevo; si la moneda acaba de entrar en zona extrema, la anota para el aviso */
function putRec(sym, tf, a){
  const old = state.data[tf][sym];
  const s1 = sideOf(a.rsi), s0 = old ? sideOf(old.rsi) : undefined;
  if(s1 && old && s0 !== s1){ state.fresh[tf + '|' + sym] = Date.now(); newsQueue.push({ sym, tf, side: s1, rsi: a.rsi }); }
  state.data[tf][sym] = a; checkAlerts(sym, tf, a.rsi);
}

/* ------------------------------ servidor SkillCash: el radar ya calculado (1 pedido) ------------------------------
   Para quien tiene acceso: las monedas con mas volumen llegan calculadas en las 5 temporalidades. Las demas (acciones,
   monedas mas chicas, el detalle de cada moneda) se siguen calculando aqui. Si el servidor falla, todo sigue como antes. */
const SRV_URL = 'https://skillcash-olfato.juanchodigital86.workers.dev/radar';
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
const SRV = { ok: false, at: 0, syms: null, failAt: 0, off: false };
async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try { // la sesion vencio: se renueva igual que lo hace el resto del sitio
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    let cur = null; try { cur = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token; // otra pestaña ya la renovo
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
async function loadServer(){
  if(SRV.off || Date.now() - SRV.failAt < 5 * 60e3) return false;
  const tok = await sbToken(); if(!tok){ SRV.ok = false; return false; }
  try {
    const f = await getJSON(SRV_URL, 20000, { headers: { Authorization: 'Bearer ' + tok } });
    if(!f || !f.data || !Array.isArray(f.all) || f.all.length < 50 || Date.now() - f.at > 10 * 60e3) throw new Error('foto vieja');
    if(state.src !== 'bybit'){ DTF_ORDER.forEach(tf => { state.data[tf] = {}; }); btCache.clear(); }
    state.src = 'bybit'; setAll(f.all.filter(c => !STABLES.test(c.base))); state.tickAt = Date.now();
    SRV.syms = new Set(Object.keys(f.data['5m'] || {}));
    TF_ORDER.forEach(tf => Object.entries(f.data[tf] || {}).forEach(([sym, a]) => { const o = state.data[tf][sym]; if(!o || o.at < a.at) putRec(sym, tf, a); }));
    SRV.ok = true; SRV.at = Date.now();
    return true;
  } catch(e){ SRV.ok = false; SRV.failAt = Date.now(); return false; }
}
const bySrv = sym => SRV.ok && SRV.syms && SRV.syms.has(sym) && Date.now() - SRV.at < 5 * 60e3;
async function cycle(force){
  if(state.busy) return;
  state.busy = true; $('ofRefresh').disabled = true; $('ofRefresh').classList.add('spin');
  const gen = ++state.gen;
  state.err = null;
  try {
    if(force || !state.all.length || Date.now() - state.tickAt > 60e3){
      setLive('load', 'Buscando monedas…');
      if(await loadServer()) render(); else { await loadTickers(); render(); }
    }
    if(needTradfi() && (force || !state.tradfi.length || Date.now() - state.tfAt > 3 * 60e3)){
      setLive('load', 'Buscando acciones, índices y más…');
      try { await loadTradfi(); } catch(e){ if(!state.tradfi.length) throw e; }
      render();
    }
    const jobs = pendingJobs(force);
    if(jobs.length){
      const visSet = new Set(visTfs());
      const visJobs = jobs.filter(j => visSet.has(j.tf)).length;
      const vis0 = groupCoins().length * visSet.size;
      const visHave = vis0 - visJobs;
      state.prog = visHave < vis0 * 0.5 ? { done: 0, total: visJobs } : null;
      showLoading(!!state.prog);
      const slow = jobs.filter(j => state.bySym[j.sym] && state.bySym[j.sym].tradfi).length;
      setLive('load', 'Olfateando ' + jobs.length + ' gráficos…' + (slow > 20 ? ' (acciones e índices cargan más despacio, ~' + Math.ceil(slow * 1.2 / 60) + ' min)' : ''));
      let fails = 0;
      const qFast = jobs.filter(j => !(state.bySym[j.sym] && state.bySym[j.sym].tradfi)), qSlow = jobs.filter(j => state.bySym[j.sym] && state.bySym[j.sym].tradfi);
      const work = async q => {
        while(q.length){
          if(gen !== state.gen) return;
          const j = q.shift();
          try {
            const asset = state.bySym[j.sym]; if(!asset){ fails++; continue; }
            const a = analyze(await klinesOf(asset, j.tf), j.tf, j.sym === BTC);
            if(a) putRec(j.sym, j.tf, a); else fails++;
          } catch(e){ fails++; }
          if(state.prog && visSet.has(j.tf)){ state.prog.done++; progress(state.prog.done / state.prog.total); }
          scheduleRender();
        }
      };
      await Promise.all([...Array.from({ length: CONC }, () => work(qFast)), work(qSlow), work(qSlow)]); // Hyperliquid va en fila (hlGate): 2 bastan
      if(gen !== state.gen) return;
      if(fails > jobs.length * 0.6 && fails > 5) throw new Error('fallaron las velas');
      saveCache();
    }
    setLive('ok');
    flushNews();
  } catch(e){
    state.err = e;
    const have = TF_ORDER.some(tf => Object.keys(state.data[tf]).length);
    setLive('err', have ? 'Sin conexión: se muestran los últimos datos' : 'No se pudieron traer los datos. Revisa tu conexión y toca ⟳');
  } finally {
    if(gen === state.gen){ state.busy = false; state.prog = null; showLoading(false); $('ofRefresh').disabled = false; $('ofRefresh').classList.remove('spin'); render(); }
  }
}
function restart(){ state.gen++; state.busy = false; render(); cycle(); }

/* --------------------------------------- avisos y sonido --------------------------------------- */
let audio = null;
function beep(side){
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine'; o.frequency.value = side === 'ob' ? 880 : 620;
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.35);
    o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.4);
  } catch(e){}
}
function toast(html, side, sym, tf){
  const box = $('ofToasts');
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'of-toast ' + (side || ''); el.innerHTML = html;
  if(sym) el.addEventListener('click', () => { openDrawer(sym, tf); el.remove(); });
  box.appendChild(el);
  while(box.children.length > 4) box.firstChild.remove();
  setTimeout(() => el.remove(), 7000);
}
function flushNews(){
  const vis = new Set(visTfs());
  const list = newsQueue.splice(0).filter(n => vis.has(n.tf) && (state.side === 'both' || state.side === n.side));
  if(!list.length) return;
  list.slice(0, 3).forEach(n => {
    const c = state.bySym[n.sym]; if(!c) return;
    toast(logo(c.base, c) + '<span><b>' + esc(c.base) + '</b> entró en ' + (n.side === 'ob' ? 'sobrecompra' : 'sobreventa') + ' en ' + TFS[n.tf].label + ' (RSI ' + fmt1(n.rsi) + ')</span>', n.side, n.sym, n.tf);
  });
  if(list.length > 3) toast('<span>…y <b style="color:var(--glow)">' + (list.length - 3) + ' más</b> recién llegadas</span>');
  if(state.sound) beep(list[0].side);
}

/* ------------------------------------------ interfaz ------------------------------------------ */
const agoTxt = t => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'hace un momento' : 'hace ' + Math.round(s / 60) + ' min'; };
function setLive(kind, txt){
  const el = $('ofLive');
  el.className = 'of-live' + (kind === 'ok' ? ' ok' : kind === 'err' ? ' err' : '');
  if(kind === 'ok') txt = 'En vivo · actualizado ' + agoTxt(lastAt());
  el.querySelector('span').textContent = txt;
  $('ofSrc').textContent = state.src ? 'Datos: ' + SOURCES[state.src].name : '';
}
function lastAt(){ let t = 0; visTfs().forEach(tf => groupCoins().forEach(c => { const r = state.data[tf][c.sym]; if(r && r.at > t) t = r.at; })); return t || Date.now(); }
function showLoading(on){ $('ofLoading').hidden = !on; if(on) progress(0); }
function progress(f){ $('ofProg').style.width = Math.round(f * 100) + '%'; $('ofProgT').textContent = 'Olfateando el mercado… ' + Math.round(f * 100) + '%'; }
let rq = 0;
function scheduleRender(){ if(rq) return; rq = setTimeout(() => { rq = 0; render(); }, 250); }

function recsOf(tf){ return groupCoins().map(c => state.data[tf][c.sym] ? Object.assign({ sym: c.sym, coin: c }, state.data[tf][c.sym]) : null).filter(Boolean); }
function render(){
  $('ofCoinsN').textContent = groupLabel();
  document.querySelectorAll('#ofSide button').forEach(b => b.classList.toggle('on', b.dataset.side === state.side));
  $('ofTfs').innerHTML = TF_ORDER.map(tf => '<button data-tf="' + tf + '"' + (state.tfSel === tf ? ' class="on"' : '') + '>' + TFS[tf].label + '</button>').join('') +
    '<button data-tf="all"' + (state.tfSel === 'all' ? ' class="on"' : '') + '>Todas</button>';
  $('ofLevel').value = String(state.level); $('ofSort').value = state.sort;
  $('ofDivOnly').setAttribute('aria-pressed', String(state.divOnly));
  $('ofSound').setAttribute('aria-pressed', String(state.sound));
  $('ofBitunix').setAttribute('aria-pressed', String(state.bitunixOnly));
  document.querySelectorAll('#ofView [data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === state.view));
  const sc = $('ofSectChip');
  sc.hidden = !state.sector; if(state.sector){ const si = sectorInfo(state.sector); sc.innerHTML = si.ico + ' ' + esc(si.name) + ' <b>✕</b>'; }
  $('ofCols').hidden = state.view === 'map'; $('ofMap').hidden = state.view !== 'map';
  renderReading(); renderPulse();
  renderBoard(); if(state.view === 'map') renderMap();
  renderXtab();
  if(state.drawer && state.drawer.tab === 'det') renderDrawer();
  else if(state.drawer && state.drawer.tab === 'al' && $('ofAlNow')) $('ofAlNow').innerHTML = alNowHtml();
}

/* --- "Analisis a fondo": pestañas (solo se dibuja la abierta) --- */
const XTABS = { hist: () => renderHistory(), sect: () => renderSectors(), mem: () => renderMemory(), log: () => renderLog() };
function renderXtab(){
  document.querySelectorAll('#ofXTabs [data-xtab]').forEach(b => { const on = b.dataset.xtab === state.xtab; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
  document.querySelectorAll('[data-xpanel]').forEach(p => { p.hidden = p.dataset.xpanel !== state.xtab; });
  XTABS[state.xtab]();
}

/* --- pulso del mercado --- */
function renderPulse(){
  const tf = state.mainTf, rs = recsOf(tf), vals = rs.map(r => r.rsi);
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  const pv = rs.filter(r => r.prev != null).map(r => r.prev);
  const avgPrev = pv.length ? pv.reduce((a, b) => a + b, 0) / pv.length : null;
  drawGauge(avg);
  const z = avg != null ? zoneOf(avg) : null;
  const zEl = $('ofAvgZone');
  zEl.textContent = z ? z.name : '—'; zEl.style.color = z ? z.color : '';
  let txt = 'RSI promedio de tus ' + groupCoins().length + ' activos en <b>' + TFS[tf].label + '</b>';
  if(avg != null && avgPrev != null){ const d = avg - avgPrev; txt += ': <b style="color:' + (d >= 0 ? 'var(--os)' : 'var(--ob)') + '">' + (d >= 0 ? '+' : '') + d.toFixed(1) + '</b> vs. hace ' + TFS[tf].backLbl; }
  $('ofAvgTxt').innerHTML = txt + '.';
  $('ofMainTf').innerHTML = TF_ORDER.map(t => '<button data-mtf="' + t + '"' + (t === tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('');

  $('ofBreadth').innerHTML = TF_ORDER.map(t => {
    const v = recsOf(t).map(r => r.rsi), n = v.length;
    const ob = v.filter(x => sideOf(x) === 'ob').length, os = v.filter(x => sideOf(x) === 'os').length, ne = n - ob - os;
    const a = n ? v.reduce((p, q) => p + q, 0) / n : null;
    return '<button class="of-brow' + (t === tf ? ' on' : '') + '" data-mtf="' + t + '" title="Ver la temperatura en ' + TFS[t].label + '"><span>' + TFS[t].label + '</span>' +
      '<div class="of-bt3"><i class="b-os" style="flex-grow:' + os + '"></i><i class="b-ne" style="flex-grow:' + (n ? ne : 1) + '"></i><i class="b-ob" style="flex-grow:' + ob + '"></i></div>' +
      '<em>' + (n ? '<span class="z-os">' + os + '</span> · <span class="z-ob">' + ob + '</span>' : '…') + '</em></button>';
  }).join('') + '<p class="of-empty" style="margin:8px 0 0">RSI promedio: ' + TF_ORDER.map(t => { const v = recsOf(t).map(r => r.rsi); return TFS[t].label + ' <b style="color:var(--ink)">' + (v.length ? fmt1(v.reduce((p, q) => p + q, 0) / v.length) : '…') + '</b>'; }).join(' · ') + '</p>';

  const tri = [];
  groupCoins().forEach(c => {
    let ob = 0, os = 0, n = 0;
    TF_ORDER.forEach(t => { const r = state.data[t][c.sym]; if(!r) return; n++; const s = sideOf(r.rsi); if(s === 'ob') ob++; else if(s === 'os') os++; });
    if(ob >= 3 || os >= 3) tri.push({ c, side: ob >= os ? 'ob' : 'os', k: Math.max(ob, os), n });
  });
  tri.sort((a, b) => b.k - a.k || a.c.rank - b.c.rank);
  $('ofTriple').innerHTML = tri.length ? tri.slice(0, 24).map(t => '<button class="of-tchip ' + t.side + '" data-sym="' + esc(t.c.sym) + '" title="' + (t.side === 'ob' ? 'Sobrecomprada' : 'Sobrevendida') + ' en ' + t.k + ' de ' + t.n + ' temporalidades">' + logo(t.c.base, t.c) + esc(t.c.base) + '<em>' + (t.side === 'ob' ? '↑' : '↓') + ' ' + t.k + '/' + t.n + '</em></button>').join('')
    : '<p class="of-empty">Ahora ninguna de tus monedas está extrema en 3 o más temporalidades a la vez. Cuando pase, aparece aquí: son los rastros más fuertes.</p>';
}
function arc(cx, cy, r, a0, a1){
  const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return 'M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2);
}
function drawGauge(v){
  const A0 = Math.PI * 0.75, SPAN = Math.PI * 1.5, ang = x => A0 + SPAN * Math.max(0, Math.min(100, x)) / 100;
  const segs = [[0, 30, '#22c77a'], [30, 40, '#2bc4b4'], [40, 60, '#323a5c'], [60, 70, '#f5a524'], [70, 100, '#ff4d6a']];
  let s = '<circle cx="70" cy="70" r="40" fill="url(#ofGg)" opacity=".9"/><defs><radialGradient id="ofGg"><stop offset="0" stop-color="#4fd1ff" stop-opacity=".16"/><stop offset="1" stop-color="#4fd1ff" stop-opacity="0"/></radialGradient></defs>';
  s += segs.map(([a, b, c]) => '<path d="' + arc(70, 70, 56, ang(a) + 0.025, ang(b) - 0.025) + '" stroke="' + c + '" stroke-width="10" fill="none" opacity=".92"/>').join('');
  for(let t = 0; t <= 100; t += 10){ const a = ang(t); s += '<line x1="' + (70 + 44 * Math.cos(a)).toFixed(1) + '" y1="' + (70 + 44 * Math.sin(a)).toFixed(1) + '" x2="' + (70 + 47 * Math.cos(a)).toFixed(1) + '" y2="' + (70 + 47 * Math.sin(a)).toFixed(1) + '" stroke="#5f6782" stroke-width="1.2"/>'; }
  if(v != null){
    const a = ang(v);
    s += '<line x1="70" y1="70" x2="' + (70 + 40 * Math.cos(a)).toFixed(1) + '" y2="' + (70 + 40 * Math.sin(a)).toFixed(1) + '" stroke="#e8ecf7" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<circle cx="' + (70 + 56 * Math.cos(a)).toFixed(1) + '" cy="' + (70 + 56 * Math.sin(a)).toFixed(1) + '" r="7" fill="#fff" stroke="#080b17" stroke-width="3"/>';
  }
  s += '<circle cx="70" cy="70" r="5" fill="#e8ecf7"/>';
  s += '<text x="70" y="104" text-anchor="middle" font-size="25" font-weight="700" fill="#e8ecf7" font-family="Space Mono,monospace">' + (v == null ? '—' : v.toFixed(1)) + '</text>';
  s += '<text x="70" y="121" text-anchor="middle" font-size="9.5" fill="#8b93ad" letter-spacing="2">RSI</text>';
  $('ofGauge').innerHTML = s;
}

/* --- tablero por columnas --- */
function spark(rs, side){
  const v = rs.slice(-30), n = v.length; if(n < 2) return '';
  const lv = side === 'ob' ? state.level : 100 - state.level;
  const y = x => (2 + (100 - x) / 100 * 18).toFixed(1);
  const pts = v.map((x, i) => x == null ? null : (i / (n - 1) * 100).toFixed(1) + ',' + y(x)).filter(Boolean).join(' ');
  const c = side === 'ob' ? '#ff4d6a' : '#22c77a';
  return '<svg viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="' + y(lv) + '" y2="' + y(lv) + '" stroke="' + c + '" stroke-opacity=".45" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
}
function boardItems(tf){
  const q = norm(state.q);
  const out = [];
  recsOf(tf).forEach(r => {
    const side = sideOf(r.rsi); if(!side) return;
    if(state.side !== 'both' && state.side !== side) return;
    if(state.divOnly && !r.div) return;
    if(!inSector(r.coin)) return;
    if(q && !norm(r.coin.base).includes(q) && !norm(assetName(r.coin)).includes(q)) return;
    const k = barsIn(r, side);
    let x = 0; TF_ORDER.forEach(t => { const o = state.data[t][r.sym]; if(o && sideOf(o.rsi) === side) x++; });
    out.push({ r, side, k, x, since: r.t0 - (k - 1) * TFS[tf].ms });
  });
  const ext = it => it.side === 'ob' ? it.r.rsi : 100 - it.r.rsi;
  out.sort(state.sort === 'ext' ? (a, b) => ext(b) - ext(a) : state.sort === 'vol' ? (a, b) => b.r.coin.vol - a.r.coin.vol : (a, b) => b.since - a.since || ext(b) - ext(a));
  return out;
}
function vbTag(r, tf){
  // solo cuando va en contra de Bitcoin: extrema arriba con BTC debil, o extrema abajo con BTC fuerte
  const v = vsBtc(r, tf), bt = btcRec(tf), sd = sideOf(r.rsi); if(v == null || !bt || !sd) return '';
  if(!((sd === 'ob' && bt.rsi <= 45) || (sd === 'os' && bt.rsi >= 55))) return '';
  return '<span class="of-tag vb ' + (v > 0 ? 'up' : 'dn') + '" title="' + (v > 0 ? 'Sube con fuerza aunque Bitcoin está débil' : 'Cae con fuerza aunque Bitcoin está fuerte') + ' (RSI ' + Math.abs(v).toFixed(0) + ' puntos ' + (v > 0 ? 'por encima' : 'por debajo') + ' del de Bitcoin en ' + TFS[tf].label + ')">' + (v > 0 ? '+' : '−') + Math.abs(v).toFixed(0) + ' vs BTC</span>';
}
function card(it, tf){
  const r = it.r, c = r.coin, isNew = it.k <= 2;
  const fr = state.fresh[tf + '|' + r.sym] && Date.now() - state.fresh[tf + '|' + r.sym] < 10 * 60e3;
  const tags = (isNew ? '<span class="of-tag nw">NUEVA</span>' : '') + (it.x >= 3 ? '<span class="of-tag x3" title="Extrema en ' + it.x + ' temporalidades">×' + it.x + '</span>' : '') +
    (r.div ? '<span class="of-tag dv" title="' + (r.div === 'bull' ? 'Divergencia alcista' : 'Divergencia bajista') + '">Div. ' + (r.div === 'bull' ? '↗' : '↘') + '</span>' : '') + vbTag(r, tf);
  return '<button class="of-cd ' + it.side + (fr ? ' fresh' : '') + '" data-sym="' + esc(r.sym) + '" data-tf="' + tf + '">' +
    '<div class="of-cd1">' + logo(c.base, c) + '<div class="of-cdn"><b>' + esc(c.base) + '</b><small>' + pxTxt(c) + ' ' + fmtChg(c.chg) + '</small></div>' +
    '<div class="of-rsi"><b>' + (it.side === 'ob' ? '↑' : '↓') + ' ' + fmt1(r.rsi) + '</b><small>' + sinceTxt(r, tf, it.k) + '</small></div></div>' +
    '<div class="of-cd2">' + spark(r.rs, it.side) + (tags ? '<div class="of-tags">' + tags + '</div>' : '') + '</div></button>';
}
function renderBoard(){
  const vis = visTfs();
  let nOb = 0, nOs = 0, nNew = 0;
  const cols = vis.map(tf => {
    const items = boardItems(tf), loaded = recsOf(tf).length, total = groupCoins().length;
    items.forEach(it => { if(it.side === 'ob') nOb++; else nOs++; if(Date.now() - it.since <= 60 * 60e3) nNew++; });
    const ob = items.filter(i => i.side === 'ob').length, os = items.length - ob;
    if(state.view === 'map') return '';
    const body = items.length ? items.map(it => card(it, tf)).join('')
      : '<div class="of-cempty">' + (loaded < total * 0.5 ? 'Olfateando…' : 'Nada en zona extrema ahora mismo en ' + TFS[tf].label + '.<br>Aguas tranquilas 🦈') + '</div>';
    return '<section class="of-col"><header class="of-colh"><b>' + TFS[tf].label.toUpperCase() + '</b>' +
      '<span class="of-mini"><span class="z-ob">↑' + ob + '</span><span class="z-os">↓' + os + '</span></span>' +
      '<span class="of-cnt"><i' + (loaded < total ? ' class="wait"' : '') + '></i>' + items.length + '</span></header>' +
      '<div class="of-colb">' + body + '</div></section>';
  });
  const box = $('ofCols');
  if(state.view !== 'map'){
  const scrolls = [...box.querySelectorAll('.of-colb')].map(e => e.scrollTop);
  box.innerHTML = cols.join('');
  box.querySelectorAll('.of-colb').forEach((e, i) => { if(scrolls[i]) e.scrollTop = scrolls[i]; });
  box.style.gridAutoColumns = vis.length === 1 ? 'minmax(0,1fr)' : '';
  if(vis.length === 1){ box.querySelector('.of-colb').style.display = 'grid'; box.querySelector('.of-colb').style.gridTemplateColumns = 'repeat(auto-fill,minmax(230px,1fr))'; box.querySelector('.of-colb').style.alignContent = 'start'; }
  }
  $('ofKpis').innerHTML = '<div class="of-kpi ob"><b>' + nOb + '</b>sobrecompradas</div><div class="of-kpi os"><b>' + nOs + '</b>sobrevendidas</div><div class="of-kpi nw"><b>' + nNew + '</b>nuevas última hora</div>';
  $('ofCount').textContent = groupLabel() + ' · ' + groupCoins().length + ' activos en zona ' + state.level + '/' + (100 - state.level) + (state.view === 'map' ? '. Mapa: cada fila es un activo y cada casilla su RSI en esa temporalidad (las encendidas están en zona extrema). Toca una para ver el detalle.' : ', agrupadas por temporalidad. Toca una tarjeta para ver el detalle.');
}

/* ===================================== referencias: Bitcoin, Bitunix, sectores ===================================== */
const BTC = 'BTCUSDT';
const btcRec = tf => state.data[tf] && state.data[tf][BTC];
function vsBtc(r, tf){ const b = btcRec(tf); if(!b || !r || r.sym === BTC || r.coin && r.coin.tradfi) return null; return r.rsi - b.rsi; }

const LS_BTX = 'skc-olfato-bitunix-v1';
const BITUNIX = { set: null, at: 0, loading: null };
try { const c = JSON.parse(localStorage.getItem(LS_BTX) || 'null'); if(c && Array.isArray(c.syms)){ BITUNIX.set = new Set(c.syms); BITUNIX.at = c.at || 0; } } catch(e){}
function loadBitunix(){
  if(BITUNIX.set && Date.now() - BITUNIX.at < 12 * 36e5) return Promise.resolve(true);
  if(BITUNIX.loading) return BITUNIX.loading;
  BITUNIX.loading = getJSON('https://skillcash-mercados.juanchodigital86.workers.dev/bitunix/api/v1/futures/market/trading_pairs', 15000).then(j => {
    const syms = ((j && j.data) || []).filter(p => !p.symbolStatus || p.symbolStatus === 'OPEN').map(p => String(p.symbol || '').toUpperCase()).filter(Boolean);
    if(syms.length < 20) throw new Error('lista vacia');
    BITUNIX.set = new Set(syms); BITUNIX.at = Date.now();
    try { localStorage.setItem(LS_BTX, JSON.stringify({ at: BITUNIX.at, syms })); } catch(e){}
    return true;
  }).finally(() => { BITUNIX.loading = null; });
  return BITUNIX.loading;
}
function onBitunix(c){
  const s = BITUNIX.set; if(!s) return true;
  const b = cleanBase(c.base).toUpperCase();
  return s.has(c.sym) || s.has(b + 'USDT') || s.has('1000' + b + 'USDT') || s.has('1000000' + b + 'USDT');
}

const SECTORS = [
  { id: 'meme-token', name: 'Memes', ico: '🐸' },
  { id: 'artificial-intelligence', name: 'Inteligencia artificial', ico: '🤖' },
  { id: 'layer-1', name: 'Layer 1', ico: '⛓️' },
  { id: 'layer-2', name: 'Layer 2', ico: '🧱' },
  { id: 'decentralized-finance-defi', name: 'DeFi', ico: '🏦' },
  { id: 'gaming', name: 'Juegos', ico: '🎮' },
  { id: 'real-world-assets-rwa', name: 'Activos reales (RWA)', ico: '🏢' },
];
const TF_SECT = { stock: ['Acciones', '📈'], index: ['Índices', '📊'], crypto: ['Índices', '📊'], commodity: ['Materias primas', '🛢️'], forex: ['Divisas', '💱'], etf: ['ETF', '🧺'], bond: ['Bonos', '🏛️'] };
const LS_SECT = 'skc-olfato-sectores-v1';
const SECT = { map: {}, at: 0, busy: false }; // simbolo -> [ids]
try { const c = JSON.parse(localStorage.getItem(LS_SECT) || 'null'); if(c && c.map){ SECT.map = c.map; SECT.at = c.at || 0; } } catch(e){}
async function loadSectors(){
  if(SECT.busy || (Object.keys(SECT.map).length && Date.now() - SECT.at < 24 * 36e5)) return;
  SECT.busy = true; scheduleRender();
  const map = {}; let ok = 0; const fresh = !Object.keys(SECT.map).length;
  for(const s of SECTORS){
    try {
      const list = await getJSON('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1&category=' + s.id, 15000);
      (list || []).forEach(c => { const k = String(c.symbol || '').toUpperCase(); if(!k) return; (map[k] = map[k] || []).includes(s.id) || map[k].push(s.id); });
      ok++; if(fresh){ SECT.map = map; scheduleRender(); }
    } catch(e){}
    await sleep(2600); // la API gratuita permite pocos pedidos por minuto
  }
  SECT.busy = false;
  if(ok >= 4){ SECT.map = map; SECT.at = Date.now(); try { localStorage.setItem(LS_SECT, JSON.stringify({ at: SECT.at, map })); } catch(e){} scheduleRender(); }
}
function sectorsOf(c){
  if(c.tradfi){ const t = TF_SECT[c.cat]; return t ? ['tf:' + t[0]] : []; }
  return SECT.map[cleanBase(c.base).toUpperCase()] || [];
}
function sectorInfo(id){
  if(id.startsWith('tf:')){ const n = id.slice(3), e = Object.values(TF_SECT).find(x => x[0] === n); return { id, name: n, ico: e ? e[1] : '•' }; }
  return SECTORS.find(s => s.id === id) || { id, name: id, ico: '•' };
}
const inSector = c => !state.sector || sectorsOf(c).includes(state.sector);

/* ===================================== historial de la temperatura ===================================== */
function tempHistory(tf){
  const rs = recsOf(tf).filter(r => r.rs && r.rs.length);
  if(rs.length < 3) return null;
  const ms = TFS[tf].ms, T = Math.max(...rs.map(r => r.t0)), L = KEEP, lv = state.level;
  const pts = [];
  for(let i = 0; i < L; i++){
    const t = T - (L - 1 - i) * ms;
    let sum = 0, n = 0, ob = 0, os = 0;
    rs.forEach(r => {
      const j = r.rs.length - 1 - Math.round((r.t0 - t) / ms);
      const v = j >= 0 && j < r.rs.length ? r.rs[j] : null; if(v == null) return;
      sum += v; n++; if(v >= lv) ob++; else if(v <= 100 - lv) os++;
    });
    pts.push({ t, avg: n >= Math.max(3, rs.length * 0.5) ? sum / n : null, n, ob, os });
  }
  const b = btcRec(tf);
  if(b && b.cl){ pts.forEach(p => { const j = b.cl.length - 1 - Math.round((b.t0 - p.t) / ms); p.btc = j >= 0 && j < b.cl.length ? b.cl[j] : null; }); }
  return pts;
}
const tempClass = v => v >= 60 ? 'hot' : v <= 40 ? 'cold' : 'mild';
const TEMP_WORD = { hot: ['caliente', '🔥', 'var(--ob)'], cold: ['frío', '❄️', 'var(--os)'], mild: ['templado', '🌤️', 'var(--muted)'] };
function marketStreaks(pts, tf){
  const v = pts.filter(p => p.avg != null); if(v.length < 4) return [];
  const out = [], ms = TFS[tf].ms;
  const cur = tempClass(v[v.length - 1].avg); let k = 0;
  for(let i = v.length - 1; i >= 0 && tempClass(v[i].avg) === cur; i--) k++;
  const W = TEMP_WORD[cur];
  out.push({ ico: W[1], cls: cur, txt: k >= v.length ? 'El mercado lleva <b>más de ' + durTxt(v.length * ms) + '</b> ' + W[0] + ' en ' + TFS[tf].label : 'El mercado lleva <b>' + k + (k === 1 ? ' vela' : ' velas') + '</b> (' + durTxt(k * ms) + ') ' + W[0] + ' en ' + TFS[tf].label });
  const dom = p => p.ob > p.os ? 'ob' : p.os > p.ob ? 'os' : 'eq';
  const d0 = dom(v[v.length - 1]); let a = 0; for(let i = v.length - 1; i >= 0 && dom(v[i]) === d0; i--) a++;
  let prev = 0; for(let i = v.length - 1 - a; i >= 0 && dom(v[i]) === dom(v[v.length - 1 - a] || {}); i--) prev++;
  if(d0 !== 'eq'){
    const lbl = d0 === 'ob' ? 'más sobrecompradas que sobrevendidas' : 'más sobrevendidas que sobrecompradas';
    if(a <= 2 && v.length - a >= 6 && !v.slice(0, v.length - a).some(p => dom(p) === d0)) out.push({ ico: '⚡', cls: d0, txt: '<b>Primera vez en ' + durTxt((v.length - a) * ms) + '</b> que hay ' + lbl });
    else out.push({ ico: d0 === 'ob' ? '↑' : '↓', cls: d0, txt: (a >= v.length ? 'Hace más de ' + durTxt(a * ms) : 'Hace ' + durTxt(a * ms)) + ' que hay ' + lbl });
  }
  const vals = v.map(p => p.avg), mx = Math.max(...vals), mn = Math.min(...vals), now = vals[vals.length - 1];
  if(now >= mx - 0.05) out.push({ ico: '📈', cls: 'hot', txt: 'La temperatura está en su <b>punto más alto</b> de los últimos ' + durTxt(v.length * ms) });
  else if(now <= mn + 0.05) out.push({ ico: '📉', cls: 'cold', txt: 'La temperatura está en su <b>punto más bajo</b> de los últimos ' + durTxt(v.length * ms) });
  return out;
}
let histPts = null;
function renderHistory(){
  const tf = state.mainTf, pts = tempHistory(tf), box = $('ofHistChart');
  histPts = pts;
  $('ofHistTf').innerHTML = TF_ORDER.map(t => '<button data-mtf="' + t + '"' + (t === tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('');
  if(!pts || pts.filter(p => p.avg != null).length < 4){ box.innerHTML = '<p class="of-empty" style="padding:40px 0;text-align:center">Olfateando…</p>'; $('ofHistSub').textContent = ''; $('ofStreaks').innerHTML = ''; return; }
  $('ofHistSub').innerHTML = 'RSI promedio de tus activos vela por vela (últimos ' + durTxt(KEEP * TFS[tf].ms) + ' en ' + TFS[tf].label + ')' + (pts.some(p => p.btc) ? ', junto al precio de <b style="color:#f7931a">Bitcoin</b>.' : '.');
  const W = 900, H = 230, PL = 30, PR = 64, PT = 10, PB = 22, n = pts.length;
  const x = i => PL + i / (n - 1) * (W - PL - PR), y = v => PT + (100 - v) / 100 * (H - PT - PB);
  const vals = pts.filter(p => p.avg != null).map(p => p.avg), lo = Math.max(0, Math.floor(Math.min(...vals, 30) / 10) * 10), hi = Math.min(100, Math.ceil(Math.max(...vals, 70) / 10) * 10);
  const yy = v => PT + (hi - v) / (hi - lo) * (H - PT - PB);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">';
  s += '<rect x="' + PL + '" y="' + yy(hi) + '" width="' + (W - PL - PR) + '" height="' + Math.max(0, yy(Math.max(70, lo)) - yy(hi)) + '" fill="#ff4d6a" opacity=".07"/>';
  s += '<rect x="' + PL + '" y="' + yy(Math.min(30, hi)) + '" width="' + (W - PL - PR) + '" height="' + Math.max(0, yy(lo) - yy(Math.min(30, hi))) + '" fill="#22c77a" opacity=".07"/>';
  for(let g = lo; g <= hi; g += 10){ s += '<line x1="' + PL + '" x2="' + (W - PR) + '" y1="' + yy(g) + '" y2="' + yy(g) + '" stroke="#fff" stroke-opacity="' + (g === 50 ? .14 : .05) + '"/><text class="ax" x="' + (PL - 6) + '" y="' + (yy(g) + 3.5) + '" text-anchor="end">' + g + '</text>'; }
  const bt = pts.map(p => p.btc).filter(v => v != null);
  if(bt.length > 3){
    const bl = Math.min(...bt), bh = Math.max(...bt), br = (bh - bl) || 1, by = v => PT + 6 + (bh - v) / br * (H - PT - PB - 12);
    const bp = pts.map((p, i) => p.btc == null ? null : x(i).toFixed(1) + ',' + by(p.btc).toFixed(1)).filter(Boolean).join(' ');
    s += '<polyline points="' + bp + '" fill="none" stroke="#f7931a" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<text class="ax btc" x="' + (W - PR + 6) + '" y="' + (by(bh) + 4) + '">' + fmtPx(bh) + '</text><text class="ax btc" x="' + (W - PR + 6) + '" y="' + (by(bl) + 4) + '">' + fmtPx(bl) + '</text>';
  }
  for(let i = 1; i < n; i++){
    const a = pts[i - 1].avg, b = pts[i].avg; if(a == null || b == null) continue;
    s += '<line x1="' + x(i - 1).toFixed(1) + '" y1="' + yy(a).toFixed(1) + '" x2="' + x(i).toFixed(1) + '" y2="' + yy(b).toFixed(1) + '" stroke="' + zoneOf((a + b) / 2).color + '" stroke-width="2.6" stroke-linecap="round"/>';
  }
  const last = pts[n - 1];
  if(last.avg != null) s += '<circle cx="' + x(n - 1) + '" cy="' + yy(last.avg) + '" r="4.5" fill="' + zoneOf(last.avg).color + '" stroke="#0c1124" stroke-width="2"/>';
  const step = Math.ceil(n / 6);
  for(let i = 0; i < n; i += step) s += '<text class="ax" x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + tickTxt(pts[i].t, tf) + '</text>';
  s += '<line id="ofHistCur" x1="0" x2="0" y1="' + PT + '" y2="' + (H - PB) + '" stroke="#fff" stroke-opacity=".35" visibility="hidden"/>';
  box.innerHTML = s + '</svg><div class="of-htip" id="ofHistTip" hidden></div>';
  box.dataset.pl = PL; box.dataset.pr = PR; box.dataset.w = W;
  const st = marketStreaks(pts, tf);
  $('ofStreaks').innerHTML = st.map(r => '<span class="of-streak ' + r.cls + '"><i>' + r.ico + '</i><span>' + r.txt + '</span></span>').join('');
}
function tickTxt(t, tf){
  const d = new Date(t);
  if(TFS[tf].ms >= 864e5) return d.toLocaleDateString('es', { day: 'numeric', month: 'short' });
  if(TFS[tf].ms >= 36e5) return d.toLocaleDateString('es', { day: 'numeric', month: 'short' }) + ' ' + d.getHours() + 'h';
  return d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false });
}
function histHover(e){
  const box = $('ofHistChart'), pts = histPts; if(!pts) return;
  const svg = box.querySelector('svg'); if(!svg) return;
  const rc = svg.getBoundingClientRect(), W = +box.dataset.w, PL = +box.dataset.pl, PR = +box.dataset.pr;
  const fx = (e.clientX - rc.left) / rc.width * W, n = pts.length;
  const i = Math.max(0, Math.min(n - 1, Math.round((fx - PL) / (W - PL - PR) * (n - 1))));
  const p = pts[i], tip = $('ofHistTip'), cur = $('ofHistCur');
  if(!p || p.avg == null){ tip.hidden = true; return; }
  const xx = PL + i / (n - 1) * (W - PL - PR);
  cur.setAttribute('x1', xx); cur.setAttribute('x2', xx); cur.setAttribute('visibility', 'visible');
  const z = zoneOf(p.avg);
  tip.innerHTML = '<b>' + dateTxt(p.t) + (i === n - 1 ? ' · ahora' : '') + '</b><span>Temperatura <em style="color:' + z.color + '">' + fmt1(p.avg) + ' · ' + z.name + '</em></span><span><em class="z-ob">' + p.ob + '</em> sobrecompradas · <em class="z-os">' + p.os + '</em> sobrevendidas</span>' + (p.btc ? '<span>Bitcoin <em style="color:#f7931a">$' + fmtPx(p.btc) + '</em></span>' : '');
  tip.hidden = false;
  const px = xx / W * rc.width;
  tip.style.left = Math.max(4, Math.min(rc.width - tip.offsetWidth - 4, px + 12)) + 'px';
}

/* ===================================== sectores ===================================== */
function sectorRows(){
  const tf = state.mainTf, rows = {};
  recsOf(tf).forEach(r => sectorsOf(r.coin).forEach(id => { (rows[id] = rows[id] || []).push(r); }));
  return Object.entries(rows).filter(([, rs]) => rs.length >= 3).map(([id, rs]) => {
    const avg = rs.reduce((a, r) => a + r.rsi, 0) / rs.length;
    const ob = rs.filter(r => sideOf(r.rsi) === 'ob').length, os = rs.filter(r => sideOf(r.rsi) === 'os').length;
    const top = rs.slice().sort((a, b) => Math.abs(b.rsi - 50) - Math.abs(a.rsi - 50))[0];
    return Object.assign(sectorInfo(id), { rs, avg, ob, os, top });
  }).sort((a, b) => b.avg - a.avg);
}
function renderSectors(){
  const box = $('ofSectors'), list = sectorRows(), tf = state.mainTf;
  $('ofSectTf').innerHTML = TF_ORDER.map(t => '<button data-mtf="' + t + '"' + (t === tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('');
  $('ofSectSub').innerHTML = 'Temperatura de cada familia de activos en <b>' + TFS[tf].label + '</b>. Toca una para ver solo esas en el radar.';
  if(!list.length){ box.innerHTML = '<p class="of-empty">' + (SECT.busy ? 'Ordenando las monedas por sector…' : 'Con este grupo de activos no hay suficientes de un mismo sector (mínimo 3). Prueba con más monedas en “Activos”.') + '</p>'; return; }
  box.innerHTML = list.map(s => {
    const z = zoneOf(s.avg), w = TEMP_WORD[tempClass(s.avg)];
    return '<button class="of-sec' + (state.sector === s.id ? ' on' : '') + '" data-sector="' + esc(s.id) + '" style="--zc:' + z.color + '">' +
      '<span class="of-sec-h"><i>' + s.ico + '</i><b>' + esc(s.name) + '</b><small>' + s.rs.length + '</small></span>' +
      '<span class="of-sec-t"><b>' + fmt1(s.avg) + '</b><em>' + w[1] + ' ' + w[0] + '</em></span>' +
      '<span class="of-sec-bar"><i style="left:' + Math.max(0, Math.min(100, s.avg)) + '%"></i></span>' +
      '<span class="of-sec-f"><span class="z-ob">↑' + s.ob + '</span><span class="z-os">↓' + s.os + '</span><span class="tp">' + esc(s.top.coin.base) + ' ' + fmt1(s.top.rsi) + '</span></span></button>';
  }).join('');
}

/* ===================================== la lectura del cazador ===================================== */
function readingParts(){
  const tf = state.mainTf, rs = recsOf(tf); if(rs.length < 3) return null;
  const avg = rs.reduce((a, r) => a + r.rsi, 0) / rs.length;
  const pv = rs.filter(r => r.prev != null), avgPrev = pv.length ? pv.reduce((a, r) => a + r.prev, 0) / pv.length : null;
  const cls = tempClass(avg), W = TEMP_WORD[cls], out = [];
  let s1 = 'Ahora mismo el mercado está <b style="color:' + W[2] + '">' + W[0] + ' ' + W[1] + '</b> en ' + TFS[tf].label + ' (RSI promedio <b>' + fmt1(avg) + '</b>';
  if(avgPrev != null){ const d = avg - avgPrev; s1 += Math.abs(d) < 1.5 ? ', casi igual que hace ' + TFS[tf].backLbl : ', ' + (d > 0 ? 'calentándose' : 'enfriándose') + ': ' + (d > 0 ? '+' : '') + d.toFixed(1) + ' en ' + TFS[tf].backLbl; }
  out.push(s1 + ').');
  const ob = rs.filter(r => sideOf(r.rsi) === 'ob'), os = rs.filter(r => sideOf(r.rsi) === 'os');
  if(!ob.length && !os.length) out.push('Ninguna de tus ' + rs.length + ' monedas está en zona extrema.');
  else {
    let s2 = 'Hay <b class="z-ob">' + ob.length + ' sobrecompradas</b> y <b class="z-os">' + os.length + ' sobrevendidas</b>';
    const big = ob.length >= os.length ? ob : os;
    if(big.length >= 3){
      const cnt = {}; big.forEach(r => sectorsOf(r.coin).forEach(id => { cnt[id] = (cnt[id] || 0) + 1; }));
      const best = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
      if(best && best[1] / big.length >= 0.4) s2 += ' — ' + (best[1] / big.length >= 0.75 ? 'casi todas las ' : 'muchas de las ') + (big === ob ? 'sobrecompradas' : 'sobrevendidas') + ' son de <b>' + esc(sectorInfo(best[0]).name) + '</b>';
    }
    out.push(s2 + '.');
  }
  const b = btcRec(tf);
  if(b){ const z = zoneOf(b.rsi); out.push('Bitcoin está <b style="color:' + z.color + '">' + z.name.toLowerCase() + '</b> (RSI ' + fmt1(b.rsi) + ').'); }
  const ext = [...ob, ...os].sort((a, b) => Math.abs(b.rsi - 50) - Math.abs(a.rsi - 50))[0];
  if(ext){ const sd = sideOf(ext.rsi); out.push('Lo más extremo: <b>' + esc(ext.coin.base) + '</b>, ' + (sd === 'ob' ? 'sobrecomprada' : 'sobrevendida') + ' (RSI ' + fmt1(ext.rsi) + ') ' + sinceTxt(ext, tf, barsIn(ext, sd)).replace('hace', 'desde hace').replace('ahora mismo', 'desde esta vela') + '.'); }
  let tri = 0; groupCoins().forEach(c => { let o = 0, s = 0; TF_ORDER.forEach(t => { const r = state.data[t][c.sym]; const x = r && sideOf(r.rsi); if(x === 'ob') o++; else if(x === 'os') s++; }); if(o >= 3 || s >= 3) tri++; });
  if(tri) out.push('<b>' + tri + (tri === 1 ? ' moneda está' : ' monedas están') + '</b> extremas en 3 o más temporalidades a la vez (mira “Triple olfato”).');
  return { html: out, cls };
}
function renderReading(){
  const p = readingParts(), box = $('ofReadTxt');
  $('ofRead').dataset.cls = p ? p.cls : '';
  box.innerHTML = p ? p.html.join(' ') : 'Olfateando el mercado… en unos segundos te cuento cómo está.';
  $('ofShareBtn').disabled = !p;
}

/* ===================================== mapa de temporalidades ===================================== */
function mapRows(){
  const q = norm(state.q), out = [];
  groupCoins().forEach(c => {
    if(!inSector(c)) return;
    if(q && !norm(c.base).includes(q) && !norm(assetName(c)).includes(q)) return;
    const cells = TF_ORDER.map(t => state.data[t][c.sym] || null);
    if(!cells.some(Boolean)) return;
    let up = 0, dn = 0, heat = 0, n = 0;
    cells.forEach(r => { if(!r) return; n++; heat += r.rsi - 50; const s = sideOf(r.rsi); if(s === 'ob') up++; else if(s === 'os') dn++; });
    if(state.side === 'ob' && !up) return;
    if(state.side === 'os' && !dn) return;
    if(state.divOnly && !cells.some(r => r && r.div)) return;
    out.push({ c, cells, up, dn, heat: heat / n, n });
  });
  const key = state.side === 'ob' ? r => r.heat : state.side === 'os' ? r => -r.heat : r => Math.abs(r.heat) + (r.up + r.dn) * 6;
  out.sort(state.sort === 'vol' ? (a, b) => b.c.vol - a.c.vol : (a, b) => key(b) - key(a));
  return out;
}
function renderMap(){
  const rows = mapRows(), box = $('ofMap'), lim = state.mapAll ? 400 : 60;
  if(!rows.length){ box.innerHTML = '<p class="of-empty" style="padding:30px;text-align:center">' + (recsOf(state.mainTf).length ? 'Ningún activo con estos filtros.' : 'Olfateando…') + '</p>'; return; }
  const head = '<div class="of-mrow0"><span>Activo</span>' + TF_ORDER.map(t => '<span>' + TFS[t].label + '</span>').join('') + '<span>Coinciden</span><span>vs BTC</span></div>';
  const body = rows.slice(0, lim).map(r => {
    const c = r.c, agree = Math.max(r.up, r.dn), side = r.up >= r.dn ? 'ob' : 'os';
    const vb = vsBtc(Object.assign({ sym: c.sym, coin: c }, state.data[state.mainTf][c.sym] || {}), state.mainTf);
    return '<div class="of-mapr" data-sym="' + esc(c.sym) + '"><span class="of-mapn">' + logo(c.base, c) + '<b>' + esc(c.base) + '</b><small>' + pxTxt(c) + '</small></span>' +
      r.cells.map((x, i) => {
        if(!x) return '<button class="of-cell na" data-sym="' + esc(c.sym) + '" data-tf="' + TF_ORDER[i] + '">…</button>';
        const z = zoneOf(x.rsi), s = sideOf(x.rsi);
        return '<button class="of-cell' + (s ? ' ex ' + s : '') + '" data-sym="' + esc(c.sym) + '" data-tf="' + TF_ORDER[i] + '" style="--zc:' + z.color + '" title="' + TFS[TF_ORDER[i]].label + ': ' + z.name + '">' + fmt1(x.rsi) + (x.div ? '<i>' + (x.div === 'bull' ? '↗' : '↘') + '</i>' : '') + '</button>';
      }).join('') +
      '<span class="of-agree ' + (agree ? side : '') + '"><span class="dots">' + TF_ORDER.map((t, i) => '<i class="' + (r.cells[i] && sideOf(r.cells[i].rsi) === side && agree ? 'on' : '') + '"></i>').join('') + '</span><em>' + (agree ? agree + '/' + r.n + (side === 'ob' ? ' ↑' : ' ↓') : '—') + '</em></span>' +
      '<span class="of-vb ' + (vb == null ? '' : vb >= 0 ? 'up' : 'dn') + '">' + (vb == null ? '—' : Math.round(vb) === 0 ? '0' : (vb > 0 ? '+' : '−') + Math.abs(vb).toFixed(0)) + '</span></div>';
  }).join('');
  box.innerHTML = head + body + (rows.length > lim ? '<button class="of-link of-mapmore" id="ofMapMore">Ver los ' + rows.length + ' activos</button>' : '');
}

/* ===================================== ¿cuánto suele durar? ===================================== */
function zoneRuns(k, lv){
  const rs = rsiSeries(k.map(x => x.c)), last = k.length - 2, runs = { ob: [], os: [] };
  let cur = null, len = 0, start = -1;
  for(let i = 15; i <= last; i++){
    const s = rs[i] == null ? null : sideOf(rs[i], lv);
    if(s === cur){ len++; continue; }
    if(cur && start > 15) runs[cur].push(len); // la primera racha puede venir cortada
    cur = s; len = 1; start = i;
  }
  const med = a => { if(!a.length) return null; const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
  return { ob: { n: runs.ob.length, med: med(runs.ob), max: runs.ob.length ? Math.max(...runs.ob) : null }, os: { n: runs.os.length, med: med(runs.os), max: runs.os.length ? Math.max(...runs.os) : null }, from: k[15] ? k[15].t : null, to: k[last] ? k[last].t : null };
}
function ensureLong(){
  const d = state.drawer; if(!d) return;
  const key = d.sym + '|' + d.tf + '|' + BT_BARS;
  if(btCache.has(key) || d.longLoading === key) return;
  d.longLoading = key;
  klinesOf(state.bySym[d.sym], d.tf, BT_BARS).then(k => btPut(key, k)).catch(() => btPut(key, null)).finally(() => {
    if(state.drawer && state.drawer.longLoading === key){ state.drawer.longLoading = null; renderDrawer(); }
  });
}
function durHtml(){
  const d = state.drawer, k = btCache.get(d.sym + '|' + d.tf + '|' + BT_BARS), a = state.data[d.tf][d.sym], c = state.bySym[d.sym];
  if(k === undefined){ ensureLong(); return '<div class="of-dur"><h3>⏱️ ¿Cuánto suele durar?</h3><p class="of-empty">Revisando el pasado de ' + esc(c.base) + '…</p></div>'; }
  if(!k || k.length < 60) return '';
  const lv = state.level, ru = zoneRuns(k, lv), ms = TFS[d.tf].ms, span = durTxt(ru.to - ru.from);
  const side = a && sideOf(a.rsi);
  const nm = s => s === 'ob' ? 'sobrecompra' : 'sobreventa';
  const line = s => ru[s].n ? 'En ' + nm(s) + ' suele quedarse <b>' + ru[s].med + (ru[s].med === 1 ? ' vela' : ' velas') + '</b> (' + durTxt(ru[s].med * ms) + '); lo más largo fue ' + ru[s].max + ' velas. <small>(' + ru[s].n + ' veces)</small>' : 'En los últimos ' + span + ' nunca entró en ' + nm(s) + ' (' + lv + '/' + (100 - lv) + ').';
  let main = '';
  if(side && ru[side].n){
    const now = barsIn(a, side), m = ru[side].med, mx = ru[side].max;
    const v = now > mx ? ['more', 'Más que nunca: ya superó su racha más larga en ' + span] : now > m * 1.5 ? ['more', 'Más de lo normal: ya está estirada'] : now >= m ? ['mid', 'Ya va en lo normal: suele salir por aquí'] : ['less', 'Recién llegada: suele quedarse más tiempo'];
    main = '<div class="of-dur-now ' + v[0] + '"><b>Lleva ' + now + (now === 1 ? ' vela' : ' velas') + '</b> en ' + nm(side) + ' (' + durTxt(now * ms) + ') · normalmente ' + m + '<div class="of-dur-bar"><i style="width:' + Math.min(100, now / Math.max(mx, now) * 100).toFixed(0) + '%"></i><em style="left:' + Math.min(100, m / Math.max(mx, now) * 100).toFixed(0) + '%"></em></div><span>' + v[1] + '</span></div>';
  }
  return '<div class="of-dur"><h3>⏱️ ¿Cuánto suele durar? <small>' + TFS[d.tf].label + ' · últimos ' + span + '</small></h3>' + main +
    '<p>' + line('os') + '</p><p>' + line('ob') + '</p></div>';
}

/* ===================================== compartir como imagen ===================================== */
let shareBlob = null;
function wrapLines(ctx, text, maxW){
  const words = text.split(' '), lines = []; let cur = '';
  words.forEach(w => { const t = cur ? cur + ' ' + w : w; if(ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t; });
  if(cur) lines.push(cur);
  return lines;
}
const stripTags = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
async function buildShare(){
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d'), F = '"Space Grotesk", system-ui, sans-serif', M = '"Space Mono", ui-monospace, monospace';
  try { await Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('700 30px "Space Mono"')]); } catch(e){}
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0d1430'); g.addColorStop(1, '#070a16'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const rg = ctx.createRadialGradient(150, 80, 10, 150, 80, 700); rg.addColorStop(0, 'rgba(79,209,255,.16)'); rg.addColorStop(1, 'rgba(79,209,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  try { const im = new Image(); im.src = '/logo-skillcash-600.webp'; await im.decode(); ctx.save(); rr(64, 60, 84, 84, 20); ctx.clip(); ctx.drawImage(im, 64, 60, 84, 84); ctx.restore(); } catch(e){}
  const tf = state.mainTf, now = new Date();
  ctx.fillStyle = '#e8ecf7'; ctx.font = '700 46px ' + F; ctx.fillText('Olfato del Cazador', 172, 104);
  ctx.fillStyle = '#8b93ad'; ctx.font = '500 26px ' + F; ctx.fillText('Radar del RSI · ' + TFS[tf].label + ' · ' + now.toLocaleDateString('es', { day: 'numeric', month: 'long' }) + ', ' + now.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false }), 172, 140);
  // temperatura
  const rs = recsOf(tf), avg = rs.reduce((a, r) => a + r.rsi, 0) / rs.length, z = zoneOf(avg);
  rr(64, 184, W - 128, 250, 28); ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 2; ctx.stroke();
  const cx = 230, cy = 330, R = 96, A0 = Math.PI * 0.75, SP = Math.PI * 1.5;
  [[0, 30, '#22c77a'], [30, 40, '#2bc4b4'], [40, 60, '#323a5c'], [60, 70, '#f5a524'], [70, 100, '#ff4d6a']].forEach(([a, b, col]) => { ctx.beginPath(); ctx.arc(cx, cy, R, A0 + SP * a / 100 + 0.02, A0 + SP * b / 100 - 0.02); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.stroke(); });
  const an = A0 + SP * avg / 100; ctx.beginPath(); ctx.arc(cx + R * Math.cos(an), cy + R * Math.sin(an), 13, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = '#e8ecf7'; ctx.font = '700 58px ' + M; ctx.fillText(avg.toFixed(1), cx, cy + 18);
  ctx.textAlign = 'left'; ctx.fillStyle = '#8b93ad'; ctx.font = '600 26px ' + F; ctx.fillText('TEMPERATURA DEL MERCADO', 390, 262);
  ctx.fillStyle = z.color; ctx.font = '700 64px ' + F; ctx.fillText(z.name, 390, 334);
  const ob = rs.filter(r => sideOf(r.rsi) === 'ob'), os = rs.filter(r => sideOf(r.rsi) === 'os');
  ctx.font = '600 28px ' + F; ctx.fillStyle = '#ff4d6a'; ctx.fillText(ob.length + ' sobrecompradas', 390, 390); const w1 = ctx.measureText(ob.length + ' sobrecompradas   ').width;
  ctx.fillStyle = '#22c77a'; ctx.fillText(os.length + ' sobrevendidas', 390 + w1, 390);
  // lectura
  const p = readingParts(); let y = 500;
  if(p){
    ctx.font = '500 30px ' + F; ctx.fillStyle = '#c9cfe0';
    const txt = stripTags(p.html.slice(0, 3).join(' '));
    wrapLines(ctx, txt, W - 128).slice(0, 5).forEach(l => { ctx.fillText(l, 64, y); y += 42; });
  }
  // listas
  y = Math.max(y + 24, 700);
  const col = (title, arr, x, color) => {
    ctx.fillStyle = color; ctx.font = '700 30px ' + F; ctx.fillText(title, x, y);
    arr.slice(0, 5).forEach((r, i) => {
      const yy = y + 34 + i * 92;
      rr(x, yy, 440, 76, 18); ctx.fillStyle = 'rgba(255,255,255,.045)'; ctx.fill();
      ctx.fillStyle = color; rr(x, yy, 7, 76, 3); ctx.fill();
      ctx.beginPath(); ctx.arc(x + 52, yy + 38, 22, 0, Math.PI * 2); ctx.fillStyle = 'hsl(' + hueOf(r.coin.base) + ',45%,36%)'; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 22px ' + F; ctx.textAlign = 'center'; ctx.fillText(cleanBase(r.coin.base).slice(0, 1), x + 52, yy + 46); ctx.textAlign = 'left';
      ctx.fillStyle = '#e8ecf7'; ctx.font = '700 30px ' + F; ctx.fillText(r.coin.base.length > 11 ? r.coin.base.slice(0, 10) + '…' : r.coin.base, x + 88, yy + 49);
      ctx.fillStyle = color; ctx.font = '700 32px ' + M; ctx.textAlign = 'right'; ctx.fillText(r.rsi.toFixed(1), x + 420, yy + 50); ctx.textAlign = 'left';
    });
    if(!arr.length){ ctx.fillStyle = '#5f6782'; ctx.font = '500 26px ' + F; ctx.fillText('Ninguna ahora mismo', x, y + 70); }
  };
  col('▲ Más sobrecompradas', ob.sort((a, b) => b.rsi - a.rsi), 64, '#ff4d6a');
  col('▼ Más sobrevendidas', os.sort((a, b) => a.rsi - b.rsi), 576, '#22c77a');
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(64, H - 110, W - 128, 2);
  ctx.fillStyle = '#4fd1ff'; ctx.font = '700 32px ' + F; ctx.fillText('juanskillcash.com', 64, H - 56);
  ctx.fillStyle = '#5f6782'; ctx.font = '500 22px ' + F; ctx.textAlign = 'right'; ctx.fillText('El RSI no es una recomendación de compra o venta.', W - 64, H - 58); ctx.textAlign = 'left';
  return new Promise(res => cv.toBlob(b => res({ blob: b, url: cv.toDataURL('image/png') }), 'image/png'));
}
async function openShare(){
  $('ofShareBg').hidden = false; $('ofSharePrev').innerHTML = '<div class="of-bt-wait"><i class="of-spin"></i>Preparando la imagen…</div>';
  const r = await buildShare(); shareBlob = r.blob;
  $('ofSharePrev').innerHTML = '<img alt="Vista previa de la imagen para compartir" src="' + r.url + '">';
  const f = new File([r.blob], 'olfato-del-cazador.png', { type: 'image/png' });
  $('ofShareGo').hidden = !(navigator.canShare && navigator.canShare({ files: [f] }));
}

/* ------------------------------ memoria del tiburon + bitacora del cazador ------------------------------ */
const ZONE_RANGE = { ob: 'RSI 70 o más', st: 'RSI 60–70', ne: 'RSI 40–60', wk: 'RSI 30–40', os: 'RSI 30 o menos' };
function renderMemory(){
  const tf = state.mainTf, rs = recsOf(tf), hz = state.hz, h = HZ[hz], j = 1 + hz * 2;
  $('ofMemTf').innerHTML = TF_ORDER.map(t => '<button data-mtf="' + t + '"' + (t === tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('');
  $('ofMemHz').innerHTML = HZ.map((x, i) => '<button data-hz="' + i + '"' + (i === hz ? ' class="on"' : '') + '>' + x + ' velas<small>' + durTxt(x * TFS[tf].ms) + '</small></button>').join('');
  const agg = {}; ZONES.forEach(z => { agg[z.id] = [0, 0, 0, 0, 0, 0, 0]; });
  let used = 0;
  rs.forEach(r => { if(!r.st) return; used++; Object.entries(r.st).forEach(([z, a]) => { if(agg[z]) a.forEach((v, i) => { agg[z][i] += v; }); }); });
  const rows = ZONES.map(z => { const a = agg[z.id]; return { z, n: a[0], avg: a[0] ? a[j] / a[0] : null, up: a[0] ? a[j + 1] / a[0] : null }; });
  const maxAbs = Math.max(0.001, ...rows.filter(r => r.n).map(r => Math.abs(r.avg)));
  const conf = n => n < 30 ? ['poca', 'Muestra pequeña: casi no dice nada'] : n < 150 ? ['media', 'Muestra aceptable'] : ['alta', 'Muestra grande: más confiable'];
  $('ofMemSub').textContent = used ? 'Qué hizo el precio ' + durTxt(h * TFS[tf].ms) + ' después de que una moneda entró en cada zona. ' + used + ' activos de tu grupo, sus últimas ~85 velas de ' + TFS[tf].label + '.' : 'Calculando con tus activos…';
  $('ofMemRows').innerHTML = rows.map(r => {
    if(!r.n) return '<div class="of-zr" style="--zc:' + r.z.color + '"><div class="zn"><i></i><b>' + r.z.name + '</b><small>' + ZONE_RANGE[r.z.id] + '</small></div><div class="zx">Sin casos todavía</div></div>';
    const up10 = Math.round(r.up * 10), cf = conf(r.n);
    const w = Math.abs(r.avg) / maxAbs * 50;
    return '<div class="of-zr" style="--zc:' + r.z.color + '">' +
      '<div class="zn"><i></i><b>' + r.z.name + '</b><small>' + ZONE_RANGE[r.z.id] + '</small></div>' +
      '<div class="zp"><b class="' + pcls(r.avg) + '">' + pct(r.avg) + '</b><div class="zbar"><span class="' + pcls(r.avg) + '" style="' + (r.avg >= 0 ? 'left:50%' : 'right:50%') + ';width:' + w.toFixed(1) + '%"></span></div><small>cambio promedio</small></div>' +
      '<div class="zd"><div class="dots" aria-hidden="true">' + Array.from({ length: 10 }, (_, i) => '<i class="' + (i < up10 ? 'u' : 'd') + '"></i>').join('') + '</div><small>subió <b>' + up10 + ' de cada 10</b> veces (' + Math.round(r.up * 100) + '%)</small></div>' +
      '<div class="zc ' + cf[0] + '" title="' + cf[1] + '"><b>' + r.n.toLocaleString('es') + '</b><small>casos · ' + cf[0] + '</small></div></div>';
  }).join('');
  // conclusion en palabras
  const ok = rows.filter(r => r.n >= 30);
  let v = '';
  if(ok.length >= 2){
    const best = ok.reduce((a, b) => b.avg > a.avg ? b : a), worst = ok.reduce((a, b) => b.avg < a.avg ? b : a);
    v = '<b>En ' + TFS[tf].label + '</b>, a las monedas que entraron en <b style="color:' + best.z.color + '">' + best.z.name + '</b> fue a las que mejor les fue ' + durTxt(h * TFS[tf].ms) + ' después (<b class="' + pcls(best.avg) + '">' + pct(best.avg) + '</b> en promedio)' +
      (worst !== best ? ', y a las que entraron en <b style="color:' + worst.z.color + '">' + worst.z.name + '</b>, peor (<b class="' + pcls(worst.avg) + '">' + pct(worst.avg) + '</b>).' : '.');
    const ob = rows[0], os = rows[4];
    if(ob.n >= 30 && os.n >= 30){
      if(ob.avg > 0 && os.avg < 0) v += ' <span class="of-vtag cont">Modo inercia</span> Lo extremo tendió a <b>seguir</b>: lo que estaba muy arriba siguió subiendo y lo muy abajo siguió cayendo.';
      else if(ob.avg < 0 && os.avg > 0) v += ' <span class="of-vtag rev">Modo rebote</span> Lo extremo tendió a <b>devolverse</b>: lo sobrecomprado corrigió y lo sobrevendido rebotó.';
      else v += ' <span class="of-vtag mix">Mixto</span> Las zonas extremas no dieron una dirección clara.';
    }
  } else v = used ? 'Todavía hay pocos casos para sacar una conclusión. Prueba con más activos (botón <b>Activos</b>) o con otra temporalidad.' : '';
  $('ofMemV').innerHTML = v; $('ofMemV').hidden = !v;
}
/* cruces del nivel elegido (70/30, 80/20...) en las ultimas velas cerradas */
const EVS = {
  obIn:  { t: 'entró en sobrecompra',  h: 'viene subiendo con fuerza', side: 'ob', dir: 'up' },
  obOut: { t: 'salió de sobrecompra',  h: 'se está enfriando',         side: 'ob', dir: 'dn' },
  osIn:  { t: 'entró en sobreventa',   h: 'viene cayendo con fuerza',  side: 'os', dir: 'dn' },
  osOut: { t: 'salió de sobreventa',   h: 'empieza a recuperarse',     side: 'os', dir: 'up' },
};
function events(tf){
  const hi = state.level, lo = 100 - state.level, ms = TFS[tf].ms, out = [], LOOK = 24;
  recsOf(tf).forEach(r => {
    const n = r.rs.length;
    for(let i = Math.max(1, n - 1 - LOOK); i <= n - 2; i++){
      const a = r.rs[i - 1], b = r.rs[i]; if(a == null || b == null) continue;
      const t = r.t0 - (n - 2 - i) * ms; // cierre de la vela i
      const push = k => out.push({ k, sym: r.sym, coin: r.coin, t, a, b });
      if(a < hi && b >= hi) push('obIn'); else if(a >= hi && b < hi) push('obOut');
      if(a > lo && b <= lo) push('osIn'); else if(a <= lo && b > lo) push('osOut');
    }
  });
  return out.sort((x, y) => y.t - x.t || Math.abs(y.b - 50) - Math.abs(x.b - 50));
}
function renderLog(){
  const tf = state.mainTf, ev = events(tf), q = norm(state.q);
  const cnt = { all: ev.length, up: ev.filter(e => EVS[e.k].dir === 'up').length, dn: ev.filter(e => EVS[e.k].dir === 'dn').length };
  $('ofLogF').innerHTML = [['all', 'Todo'], ['up', '↗ Alcistas'], ['dn', '↘ Bajistas']].map(([k, l]) => '<button data-evf="' + k + '"' + (state.evf === k ? ' class="on"' : '') + '>' + l + ' <small>' + cnt[k] + '</small></button>').join('');
  $('ofLogSub').innerHTML = 'Cruces de la zona ' + state.level + '/' + (100 - state.level) + ' en ' + TFS[tf].label + ' (últimas 24 velas cerradas). <b class="up">Alcista</b> = el RSI cruzó hacia arriba; <b class="dn">bajista</b> = hacia abajo.';
  const list = ev.filter(e => (state.evf === 'all' || EVS[e.k].dir === state.evf) && (!q || norm(e.coin.base).includes(q))).slice(0, 80);
  let lastDay = '';
  $('ofLogList').innerHTML = list.length ? list.map(e => {
    const E = EVS[e.k], c = e.coin, age = Date.now() - e.t;
    const day = new Date(e.t).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'short' });
    const head = day !== lastDay ? '<div class="of-evday">' + (age < 864e5 && new Date(e.t).getDate() === new Date().getDate() ? 'Hoy' : day) + '</div>' : '';
    lastDay = day;
    return head + '<button class="of-ev ' + E.side + '" data-sym="' + esc(e.sym) + '" data-tf="' + tf + '">' +
      '<span class="of-evt">' + new Date(e.t).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false }) + '</span>' +
      logo(c.base, c) + '<span class="of-evx"><span><b>' + esc(c.base) + '</b> ' + E.t + '</span><small>' + E.h + ' · RSI ' + fmt1(e.a) + ' → ' + fmt1(e.b) + '</small></span>' +
      '<span class="of-evd ' + E.dir + '">' + (E.dir === 'up' ? '↗' : '↘') + '</span></button>';
  }).join('') : '<p class="of-empty" style="padding:18px 4px">' + (recsOf(tf).length ? 'Ningún cruce en las últimas 24 velas de ' + TFS[tf].label + '.' : 'Olfateando…') + '</p>';
}

/* --------------------------------------- detalle (cajon) --------------------------------------- */
async function openDrawer(sym, tf, tab){
  const prevTab = state.drawer && state.drawer.sym !== sym ? state.drawer.tab : null;
  state.drawer = { sym, tf: tf || state.mainTf, k: null, loading: true, tab: tab || prevTab || 'det', al: null };
  $('ofDrawer').hidden = false; $('ofDrawerBg').hidden = false; $('ofDrawer').scrollTop = 0;
  renderDrawer(); loadDrawer();
  if(state.drawer.tab === 'bt') loadBt();
}
async function loadDrawer(){
  const d = state.drawer; if(!d || !state.src) return;
  const want = d.sym + '|' + d.tf;
  d.loading = true; d.want = want;
  try {
    const asset = state.bySym[d.sym]; if(!asset) throw new Error('sin activo');
    const k = await klinesOf(asset, d.tf, 99);
    if(!state.drawer || state.drawer.want !== want) return;
    state.drawer.k = k;
    const a = analyze(k, d.tf, d.sym === BTC); if(a){ state.data[d.tf][d.sym] = a; checkAlerts(d.sym, d.tf, a.rsi); }
  } catch(e){ if(state.drawer) state.drawer.k = null; }
  if(state.drawer && state.drawer.want === want){ state.drawer.loading = false; if(state.drawer.tab === 'det') renderDrawer(); }
  // completa las temporalidades que le falten a esta moneda (1m ... 1S)
  const now = Date.now(), asset = state.bySym[d.sym];
  const miss = DTF_ORDER.filter(t => { const r = state.data[t][d.sym]; return !r || now - r.at > staleOf(asset, t); });
  if(miss.length && asset){
    await Promise.all(miss.map(async t => { try { const a = analyze(await klinesOf(asset, t), t, d.sym === BTC); if(a){ state.data[t][d.sym] = a; checkAlerts(d.sym, t, a.rsi); } } catch(e){} }));
    if(state.drawer && state.drawer.sym === d.sym && state.drawer.tab !== 'bt') renderDrawer();
  }
}
function closeDrawer(){ state.drawer = null; $('ofDrawer').hidden = true; $('ofDrawerBg').hidden = true; }
function bigChart(k){
  if(!k || k.length < 20) return '<div class="of-empty" style="padding:30px 0;text-align:center">' + (state.drawer && state.drawer.loading ? 'Cargando gráfico…' : 'No se pudo cargar el gráfico.') + '</div>';
  const W = 340, H1 = 110, G = 12, H2 = 64, H = H1 + G + H2;
  const rsAll = rsiSeries(k.map(x => x.c)), N = 60, ks = k.slice(-N), rs = rsAll.slice(-N), n = ks.length;
  const hi = Math.max(...ks.map(x => x.h)), lo = Math.min(...ks.map(x => x.l)), cr = (hi - lo) || 1;
  const xs = i => 3 + (i + 0.5) / n * (W - 44), bw = Math.max(1.5, (W - 44) / n * 0.62);
  const py = v => 4 + (hi - v) / cr * (H1 - 8), ry = v => H1 + G + (100 - v) / 100 * H2;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
  ks.forEach((b, i) => {
    const o = i ? ks[i - 1].c : b.c, up = b.c >= o, col = up ? '#22c77a' : '#ff4d6a';
    s += '<line x1="' + xs(i).toFixed(1) + '" x2="' + xs(i).toFixed(1) + '" y1="' + py(b.h).toFixed(1) + '" y2="' + py(b.l).toFixed(1) + '" stroke="' + col + '" stroke-opacity=".55"/>';
    const y0 = py(Math.max(o, b.c)), y1 = py(Math.min(o, b.c));
    s += '<rect x="' + (xs(i) - bw / 2).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, y1 - y0).toFixed(1) + '" fill="' + col + '"/>';
  });
  s += '<text class="cl" x="' + (W - 2) + '" y="' + (py(ks[n - 1].c) + 4).toFixed(1) + '" text-anchor="end">' + esc(pxTxt(state.bySym[state.drawer.sym] || {}, ks[n - 1].c).replace('$', '')) + '</text>';
  const lv = state.level;
  s += '<rect x="3" y="' + ry(100) + '" width="' + (W - 44) + '" height="' + (ry(lv) - ry(100)) + '" fill="#ff4d6a" opacity=".12"/>';
  s += '<rect x="3" y="' + ry(100 - lv) + '" width="' + (W - 44) + '" height="' + (ry(0) - ry(100 - lv)) + '" fill="#22c77a" opacity=".12"/>';
  [lv, 50, 100 - lv].forEach(g => { s += '<line x1="3" x2="' + (W - 41) + '" y1="' + ry(g) + '" y2="' + ry(g) + '" stroke="#fff" stroke-opacity="' + (g === 50 ? .08 : .22) + '" stroke-dasharray="2 3"/><text class="cl" x="' + (W - 2) + '" y="' + (ry(g) + 3.5) + '" text-anchor="end" opacity=".6">' + g + '</text>'; });
  const pts = rs.map((v, i) => v == null ? null : xs(i).toFixed(1) + ',' + ry(v).toFixed(1)).filter(Boolean).join(' ');
  const last = rs[n - 1], zc = zoneOf(last).color;
  s += '<polyline points="' + pts + '" fill="none" stroke="' + zc + '" stroke-width="1.8" stroke-linejoin="round"/>';
  s += '<circle cx="' + xs(n - 1).toFixed(1) + '" cy="' + ry(last).toFixed(1) + '" r="3" fill="' + zc + '"/>';
  s += '<text class="cl" x="3" y="' + (H1 + G - 2) + '">RSI 14 · ' + TFS[state.drawer.tf].label + ' · ' + fmt1(last) + '</text>';
  return s + '</svg>';
}
const pct = (v, d = 2) => v == null || !isFinite(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v * 100).toFixed(d) + '%';
const pcls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
function durTxt(ms){
  const m = Math.round(ms / 60e3);
  if(m < 60) return m + ' min';
  const h = Math.round(m / 60); if(h < 48) return h + ' h';
  const dd = Math.round(h / 24); if(dd < 14) return dd + (dd === 1 ? ' día' : ' días');
  if(dd < 60) return Math.round(dd / 7) + ' semanas';
  return Math.round(dd / 30) + ' meses';
}
const dateTxt = t => { const d = new Date(t); return d.toLocaleDateString('es', { day: '2-digit', month: 'short' }) + ' ' + d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false }); };
const DTABS = [['det', 'Detalle'], ['bt', 'Máquina del tiempo'], ['al', 'Alertas']];

function renderDrawer(){
  const d = state.drawer, el = $('ofDrawer'); if(!d) return;
  const c = state.bySym[d.sym]; if(!c){ closeDrawer(); return; }
  const sub = c.tradfi ? esc(c.base) + ' · ' + esc(CAT_LABEL[c.cat] || 'Activo') + ' · perpetuo 24/7' : esc(coinName(c.base) || 'Perpetuo USDT') + ' · #' + c.rank + ' en volumen' + (mcapRank(c) ? ' · #' + mcapRank(c) + ' en cap.' : '');
  const nAl = state.alerts.filter(a => a.sym === d.sym && !a.fired).length;
  const scroll = el.scrollTop;
  el.innerHTML = '<button class="of-ibtn of-d-x" id="ofDrawerX" aria-label="Cerrar">✕</button>' +
    '<div class="of-d-head">' + logo(c.base, c) + '<div class="of-d-name"><b>' + esc(c.tradfi ? (c.name || c.base) : c.base) + '</b><small>' + sub + '</small></div></div>' +
    '<div class="of-d-pxrow"><b>' + pxTxt(c) + '</b>' + fmtChg(c.chg) + '<small>24 h</small></div>' +
    '<div class="of-dtabs" role="tablist">' + DTABS.map(([k, l]) => '<button role="tab" data-dtab="' + k + '"' + (d.tab === k ? ' class="on" aria-selected="true"' : '') + '>' + l + (k === 'al' && nAl ? ' <i>' + nAl + '</i>' : '') + '</button>').join('') + '</div>' +
    '<div id="ofDrBody">' + (d.tab === 'bt' ? btHtml() : d.tab === 'al' ? alHtml() : detHtml()) + '</div>';
  el.scrollTop = scroll;
  if(d.tab === 'bt') renderBtRes();
}
function tfSelHtml(cur, attr){
  return '<div class="of-d-tfsel" role="group">' + DTF_ORDER.map(t => '<button data-' + attr + '="' + t + '"' + (t === cur ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('') + '</div>';
}
function detHtml(){
  const d = state.drawer, c = state.bySym[d.sym], a = state.data[d.tf][d.sym];
  let txt = '';
  if(a){
    const z = zoneOf(a.rsi), side = sideOf(a.rsi);
    txt = 'RSI ' + TFS[d.tf].label + ' de <b style="color:' + z.color + '">' + fmt1(a.rsi) + '</b>: zona <b style="color:' + z.color + '">' + z.name.toLowerCase() + '</b>';
    if(side) txt += ' (' + sinceTxt(a, d.tf, barsIn(a, side)).replace('ahora mismo', 'desde esta vela') + ')';
    txt += '.';
    if(a.prev != null){ const dd = a.rsi - a.prev; txt += ' Hace ' + TFS[d.tf].backLbl + ' estaba en ' + fmt1(a.prev) + ' (' + (dd >= 0 ? '+' : '') + dd.toFixed(1) + ').'; }
    const vb = vsBtc(Object.assign({ sym: d.sym, coin: c }, a), d.tf), b = btcRec(d.tf);
    if(vb != null) txt += '<span class="of-d-vb ' + (Math.abs(vb) < 5 ? '' : vb > 0 ? 'up' : 'dn') + '">Bitcoin en ' + TFS[d.tf].label + ': RSI ' + fmt1(b.rsi) + ' → ' + (Math.abs(vb) < 5 ? 'se mueve <b>parecido a Bitcoin</b>.' : 'está ' + Math.abs(vb).toFixed(0) + ' puntos ' + (vb > 0 ? 'por encima: <b>más fuerte que Bitcoin</b>.' : 'por debajo: <b>más débil que Bitcoin</b>.')) + '</span>';
  }
  let x = 0, xs = null; TF_ORDER.forEach(t => { const o = state.data[t][d.sym]; const s = o && sideOf(o.rsi); if(s){ if(!xs) xs = s; if(s === xs) x++; } });
  const badges = (a && a.div ? '<span class="of-tag dv">' + (a.div === 'bull' ? '↗ Divergencia alcista' : '↘ Divergencia bajista') + ' en ' + TFS[d.tf].label + '</span>' : '') +
    (x >= 3 ? '<span class="of-tag x3">Triple olfato: ' + (xs === 'ob' ? 'sobrecomprada' : 'sobrevendida') + ' en ' + x + ' temporalidades</span>' : '');
  // resumen de todas las temporalidades en una frase
  const have = DTF_ORDER.map(t => state.data[t][d.sym]).filter(Boolean);
  const nOb = have.filter(o => sideOf(o.rsi) === 'ob').length, nOs = have.filter(o => sideOf(o.rsi) === 'os').length;
  const mood = have.length < 5 ? '' : nOb >= 3 && nOb > nOs ? 'Está <b class="z-ob">caliente</b> en ' + nOb + ' de ' + have.length + ' temporalidades.' : nOs >= 3 && nOs > nOb ? 'Está <b class="z-os">fría</b> en ' + nOs + ' de ' + have.length + ' temporalidades.' : 'Sin extremos fuertes en la mayoría de temporalidades.';
  const rows = DTF_ORDER.map(t => {
    const o = state.data[t][d.sym], zz = o ? zoneOf(o.rsi) : null;
    return '<button class="of-d-tf' + (t === d.tf ? ' cur' : '') + '" data-dtf="' + t + '"><span>' + TFS[t].label + '</span><div class="tr">' + (o ? '<i style="left:' + o.rsi + '%;background:' + zz.color + '"></i>' : '') + '</div><em style="color:' + (zz ? zz.color : '#8b93ad') + '">' + (o ? fmt1(o.rsi) : '…') + '</em></button>';
  }).join('');
  const gpId = c.tradfi ? c.sym + '.P' : SOURCES[state.src].gp + ':' + c.sym + '.P';
  const gpOk = /^[A-Z]+:[A-Z0-9]+\.P$/.test(gpId);
  const href = '/herramientas/grafico-pro?s=' + encodeURIComponent(gpId) + '&tf=' + d.tf;
  const mine = state.mine.includes(c.sym);
  return tfSelHtml(d.tf, 'dtf') +
    '<div class="of-d-chart">' + bigChart(d.k) + '</div>' +
    (badges ? '<div class="of-d-badges">' + badges + '</div>' : '') +
    '<p class="of-d-txt">' + txt + '</p>' + durHtml() +
    '<div class="of-d-tfs"><h3>RSI en cada temporalidad <small>' + mood + '</small></h3><div class="of-d-scale"><span>0</span><span class="z-os">30</span><span>50</span><span class="z-ob">70</span><span>100</span></div>' + rows + '</div>' +
    '<div class="of-d-acts"><a class="of-d-go' + (gpOk ? '' : ' off') + '" href="' + (gpOk ? href : '#') + '">' + (gpOk ? 'Abrir en Gráfico Pro →' : 'No disponible en Gráfico Pro') + '</a>' +
    '<button class="of-d-star' + (mine ? ' on' : '') + '" id="ofStar" title="' + (mine ? 'Quitar de Mis activos' : 'Agregar a Mis activos') + '">' + (mine ? '★' : '☆') + '</button></div>';
}

/* ---------------------------------- maquina del tiempo (backtest) ----------------------------------
   Velas largas en memoria (sym|tf -> velas) para que mover los controles recalcule al instante. */
const BT_BARS = 1000, BTG_BARS = 500, BTG_MAX = 60;
const btCache = new Map();
function btPut(key, k){ btCache.set(key, k); if(btCache.size > 140) btCache.delete(btCache.keys().next().value); }
async function loadBt(){
  const d = state.drawer; if(!d) return;
  const key = d.sym + '|' + d.tf + '|' + BT_BARS;
  if(btCache.has(key)){ renderBtRes(); return; }
  d.btLoading = key; renderBtRes();
  try { const asset = state.bySym[d.sym]; btPut(key, await klinesOf(asset, d.tf, BT_BARS)); } catch(e){ btPut(key, null); }
  if(state.drawer && state.drawer.btLoading === key){ state.drawer.btLoading = null; if(state.drawer.tab === 'bt') renderBtRes(); }
}
function ruleTxt(r, tf){
  const L = r.dir === 'long';
  return (L ? 'Comprar' : 'Vender en corto') + ' cuando el RSI de ' + TFS[tf].label + (L ? ' baje a ' : ' suba a ') + '<b>' + r.ent + '</b> y salir cuando ' + (L ? 'suba a ' : 'baje a ') + '<b>' + r.ext + '</b>, o a más tardar en <b>' + r.max + ' velas</b> (' + durTxt(r.max * TFS[tf].ms) + ').';
}
function btHtml(){
  const d = state.drawer, r = state.bt, L = r.dir === 'long', c = state.bySym[d.sym];
  const sl = (id, lbl, v, min, max, hint) => '<label class="of-sl"><span>' + lbl + ' <b id="' + id + 'V">' + v + '</b></span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="1" value="' + v + '"><small>' + hint + '</small></label>';
  return '<p class="of-bt-intro">Elige una regla y mira qué habría pasado si la hubieras seguido con <b>' + esc(c.base) + '</b> en el pasado. Se calcula al instante.</p>' +
    '<div class="of-btdir" role="group"><button data-btdir="long"' + (L ? ' class="on"' : '') + '><b>↗ Comprar en la caída</b><small>cuando está sobrevendida</small></button>' +
    '<button data-btdir="short"' + (!L ? ' class="on"' : '') + '><b>↘ Vender en el pico</b><small>cuando está sobrecomprada (corto)</small></button></div>' +
    tfSelHtml(d.tf, 'bttf') +
    '<div class="of-bt-ctl">' +
      sl('ofBtEnt', 'Entrar cuando el RSI ' + (L ? 'baje a' : 'suba a'), r.ent, L ? 5 : 55, L ? 45 : 95, L ? 'Más bajo = espera caídas más fuertes (menos operaciones).' : 'Más alto = espera subidas más fuertes (menos operaciones).') +
      sl('ofBtExt', 'Salir cuando ' + (L ? 'suba a' : 'baje a'), r.ext, 20, 80, '50 = cuando vuelva a la zona neutral.') +
      sl('ofBtMax', 'Esperar como máximo', r.max, 1, 60, 'velas; si no llega al nivel de salida, sale igual.') +
    '</div>' +
    '<p class="of-bt-rule" id="ofBtRule">' + ruleTxt(r, d.tf) + '</p>' +
    '<div id="ofBtRes"></div>' +
    '<div class="of-btg" id="ofBtG"></div>';
}
function btVerdict(res){
  if(!res.n) return { cls: 'ne', ico: '🫥', t: 'La regla nunca se activó', s: 'En este periodo el RSI nunca cruzó ese nivel. Prueba con un nivel menos extremo u otra temporalidad.' };
  if(res.n < 10) return { cls: 'wk', ico: '🔍', t: 'Muy pocas operaciones', s: 'Con solo ' + res.n + ' operaciones el resultado puede ser pura suerte. No saques conclusiones todavía: prueba otra temporalidad o pruébala en todo tu grupo.' };
  if(res.pf >= 1.2 && res.total > 0) return { cls: 'os', ico: '✅', t: 'En el pasado funcionó', s: 'Por cada $1 perdido se ganaron $' + (res.pf === Infinity ? '∞' : res.pf.toFixed(2)) + '. Que haya funcionado antes no garantiza que siga funcionando.' };
  if(res.pf < 0.9 || res.total < 0) return { cls: 'ob', ico: '❌', t: 'En el pasado perdió dinero', s: 'Por cada $1 perdido solo se ganaron $' + (res.pf == null ? '0' : res.pf.toFixed(2)) + '. Con esta moneda y temporalidad, la regla no sirvió.' };
  return { cls: 'st', ico: '⚖️', t: 'Casi empate', s: 'Ganó más o menos lo mismo que perdió. Después de comisiones, no deja ventaja clara.' };
}
function equitySvg(curve){
  if(curve.length < 2) return '';
  const W = 340, H = 86, n = curve.length, mx = Math.max(...curve, 1), mn = Math.min(...curve, 1), rg = (mx - mn) || 1;
  const x = i => 4 + i / (n - 1) * (W - 8), y = v => 6 + (mx - v) / rg * (H - 12);
  const pts = curve.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
  const up = curve[n - 1] >= 1, col = up ? '#22c77a' : '#ff4d6a';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><linearGradient id="ofEq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".28"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
    '<line x1="4" x2="' + (W - 4) + '" y1="' + y(1).toFixed(1) + '" y2="' + y(1).toFixed(1) + '" stroke="#fff" stroke-opacity=".18" stroke-dasharray="3 3"/>' +
    '<polygon points="4,' + y(1).toFixed(1) + ' ' + pts + ' ' + (W - 4) + ',' + y(1).toFixed(1) + '" fill="url(#ofEq)"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round"/>' +
    curve.slice(1).map((v, i) => '<circle cx="' + x(i + 1).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="2.3" fill="' + (v >= curve[i] ? '#22c77a' : '#ff4d6a') + '"/>').join('') + '</svg>';
}
function kpi(lbl, val, cls, hint){ return '<div class="of-bk"><span>' + lbl + '</span><b class="' + (cls || '') + '">' + val + '</b><small>' + hint + '</small></div>'; }
function renderBtRes(){
  const d = state.drawer, box = $('ofBtRes'); if(!d || !box) return;
  const key = d.sym + '|' + d.tf + '|' + BT_BARS, k = btCache.get(key), c = state.bySym[d.sym];
  if(!btCache.has(key)){ box.innerHTML = '<div class="of-bt-wait"><i class="of-spin"></i>Viajando al pasado de ' + esc(c.base) + '…</div>'; if(d.btLoading !== key) loadBt(); renderBtGroup(); return; }
  if(!k || k.length < 40){ box.innerHTML = '<p class="of-empty">No se pudo traer el historial de esta moneda. Prueba de nuevo en un momento.</p>'; renderBtGroup(); return; }
  const r = state.bt, res = backtest(k, r), v = btVerdict(res), L = r.dir === 'long';
  const span = res.from ? durTxt(res.to - res.from) : '';
  const hold = res.hold == null ? null : (L ? res.hold : -res.hold);
  const sent = res.n ? 'En los últimos <b>' + span + '</b> de ' + esc(c.base) + ' (' + TFS[d.tf].label + '), esta regla habría hecho <b>' + res.n + ' operaciones</b>: <b class="up">' + res.wins + ' ganaron</b> y <b class="dn">' + (res.n - res.wins) + ' perdieron</b>. Resultado: <b class="' + pcls(res.total) + '">' + pct(res.total) + '</b>.' : 'Periodo revisado: <b>' + span + '</b>.';
  const trades = res.trades.slice(-8).reverse().map(t => '<div class="of-tr"><span>' + dateTxt(t.ti) + '</span><span class="m">' + t.bars + ' velas · ' + (t.why === 'nivel' ? 'llegó al nivel' : 'se acabó el tiempo') + '</span><b class="' + pcls(t.ret) + '">' + pct(t.ret) + '</b></div>').join('');
  box.innerHTML = '<div class="of-verd ' + v.cls + '"><span class="ic">' + v.ico + '</span><div><b>' + v.t + '</b><p>' + v.s + '</p></div></div>' +
    '<p class="of-bt-sent">' + sent + '</p>' +
    (res.n ? '<div class="of-bkpis">' +
      kpi('Operaciones', res.n, '', 'veces que se activó') +
      kpi('Acierto', Math.round(res.win * 100) + '%', res.win >= 0.5 ? 'up' : 'dn', res.wins + ' de ' + res.n + ' ganaron') +
      kpi('Por operación', pct(res.avg), pcls(res.avg), 'promedio, con comisión') +
      kpi('Resultado total', pct(res.total, 1), pcls(res.total), 'reinvirtiendo todo') +
      kpi('Peor caída', pct(res.dd, 1), res.dd < -0.0001 ? 'dn' : '', 'desde el mejor momento') +
      kpi('Ganado / perdido', res.pf == null ? '—' : res.pf === Infinity ? '∞' : res.pf.toFixed(2), res.pf >= 1 ? 'up' : 'dn', 'más de 1 = ganó más de lo que perdió') +
    '</div>' +
    '<div class="of-eq"><div class="of-eqh"><b>Cómo habría crecido $100</b><span>$100 → <b class="' + pcls(res.total) + '">$' + (100 * (1 + res.total)).toFixed(0) + '</b></span></div>' + equitySvg(res.curve) +
      (hold != null ? '<p class="of-hold">Comparación: si solo hubieras ' + (L ? 'comprado' : 'vendido en corto') + ' al inicio y esperado, habrías hecho <b class="' + pcls(hold) + '">' + pct(hold, 1) + '</b>.</p>' : '') + '</div>' +
    (res.open ? '<p class="of-hold">Hay una operación <b>abierta ahora mismo</b>: entró el ' + dateTxt(res.open.ti) + '.</p>' : '') +
    '<div class="of-trs"><h4>Últimas operaciones</h4>' + trades + '</div>' : '') +
    '<p class="of-fine">Incluye 0,1 % de comisión por operación. Usa velas cerradas: entra y sale al cierre de la vela. El pasado no garantiza el futuro.</p>';
  renderBtGroup();
}

/* probar la misma regla en todos los activos del grupo */
let btg = null; // { key, total, done, running, gen }
const btgKey = () => JSON.stringify(state.bt) + '|' + state.drawer.tf + '|' + groupLabel();
async function runBtGroup(){
  const d = state.drawer; if(!d) return;
  const tf = d.tf, coins = groupCoins().slice(0, BTG_MAX), g = { tf, label: groupLabel(), total: coins.length, done: 0, running: true, syms: coins.map(c => c.sym), id: Date.now() };
  btg = g; renderBtGroup();
  let i = 0;
  const work = async () => {
    while(i < coins.length){
      if(btg !== g) return;
      const c = coins[i++], key = c.sym + '|' + tf + '|' + BTG_BARS;
      if(!btCache.has(key) && !btCache.has(c.sym + '|' + tf + '|' + BT_BARS)){ try { btPut(key, await klinesOf(c, tf, BTG_BARS)); } catch(e){ btPut(key, null); } }
      g.done++; if(state.drawer && state.drawer.tab === 'bt') renderBtGroup();
    }
  };
  await Promise.all(Array.from({ length: 4 }, work));
  if(btg === g){ g.running = false; if(state.drawer && state.drawer.tab === 'bt') renderBtGroup(); }
}
function renderBtGroup(){
  const box = $('ofBtG'), d = state.drawer; if(!box || !d) return;
  const n = Math.min(groupCoins().length, BTG_MAX);
  const same = btg && btg.tf === d.tf && btg.label === groupLabel();
  if(!same){
    box.innerHTML = '<h4>¿Y en el resto del mercado?</h4><p>Una sola moneda da pocas operaciones. Prueba la misma regla en <b>' + n + ' activos</b> de tu grupo (' + esc(groupLabel()) + ') para ver si de verdad tiene ventaja.</p>' +
      '<button class="of-primary" id="ofBtGo">Probar en ' + n + ' activos · ' + TFS[d.tf].label + '</button>';
    return;
  }
  if(btg.running){ box.innerHTML = '<h4>Probando en tu grupo…</h4><div class="of-prog"><i style="width:' + Math.round(btg.done / btg.total * 100) + '%"></i></div><p>' + btg.done + ' de ' + btg.total + ' activos</p>'; return; }
  const per = btg.syms.map(s => { const k = btCache.get(s + '|' + d.tf + '|' + BT_BARS) || btCache.get(s + '|' + d.tf + '|' + BTG_BARS); return k && k.length > 40 ? { sym: s, r: backtest(k, state.bt) } : null; }).filter(Boolean);
  const all = per.flatMap(p => p.r.trades), N = all.length;
  if(!N){ box.innerHTML = '<h4>Resultado en tu grupo</h4><p>La regla no se activó en ningún activo. Prueba un nivel menos extremo.</p><button class="of-link" id="ofBtGo">Volver a probar</button>'; return; }
  const wins = all.filter(t => t.ret > 0).length, avg = all.reduce((a, t) => a + t.ret, 0) / N;
  const gw = all.filter(t => t.ret > 0).reduce((a, t) => a + t.ret, 0), gl = -all.filter(t => t.ret <= 0).reduce((a, t) => a + t.ret, 0), pf = gl ? gw / gl : Infinity;
  const act = per.filter(p => p.r.n), good = act.filter(p => p.r.total > 0).length;
  const ranked = act.slice().sort((a, b) => b.r.total - a.r.total);
  const row = p => { const c = state.bySym[p.sym]; return c ? '<button class="of-rk" data-bsym="' + esc(p.sym) + '">' + logo(c.base, c) + '<b>' + esc(c.base) + '</b><span>' + p.r.n + ' op. · ' + Math.round(p.r.win * 100) + '%</span><em class="' + pcls(p.r.total) + '">' + pct(p.r.total, 1) + '</em></button>' : ''; };
  const v = N < 30 ? 'Pocas operaciones incluso en el grupo: tómalo con pinzas.' : pf >= 1.15 && avg > 0 ? 'En el grupo la regla <b class="up">tuvo ventaja</b>.' : pf < 0.95 ? 'En el grupo la regla <b class="dn">perdió dinero</b>.' : 'En el grupo quedó <b>casi en empate</b>.';
  box.innerHTML = '<h4>Resultado en ' + per.length + ' activos · ' + TFS[d.tf].label + '</h4><p>' + v + '</p>' +
    '<div class="of-bkpis">' + kpi('Operaciones', N, '', 'sumando todos') + kpi('Acierto', Math.round(wins / N * 100) + '%', wins / N >= 0.5 ? 'up' : 'dn', wins + ' ganaron') +
      kpi('Por operación', pct(avg), pcls(avg), 'promedio') + kpi('Ganado / perdido', pf === Infinity ? '∞' : pf.toFixed(2), pf >= 1 ? 'up' : 'dn', 'del grupo entero') +
      kpi('Ganó en', good + ' de ' + act.length, good >= act.length / 2 ? 'up' : 'dn', 'activos con resultado positivo') + kpi('Sin operar', per.length - act.length, '', 'activos donde no se activó') + '</div>' +
    '<div class="of-rks"><div><h5 class="up">Donde mejor funcionó</h5>' + ranked.slice(0, 5).map(row).join('') + '</div>' +
    '<div><h5 class="dn">Donde peor funcionó</h5>' + ranked.slice(-5).reverse().filter(p => !ranked.slice(0, 5).includes(p)).map(row).join('') + '</div></div>' +
    '<p class="of-fine">Toca un activo para ver su detalle. Se recalcula solo al mover los controles.</p>';
}

/* ----------------------------------------------- alertas -----------------------------------------------
   Reglas por activo: "avisame cuando el RSI de 4H suba a 70". Solo funcionan con la pagina abierta. */
function alDefaults(){
  const d = state.drawer, a = state.data[d.tf][d.sym], r = a ? a.rsi : 50;
  return { tf: d.tf, dir: r >= 50 ? 'up' : 'dn', v: r >= 50 ? 70 : 30 };
}
function alTxt(a){ return 'RSI ' + TFS[a.tf].label + (a.dir === 'up' ? ' sube a ' : ' baja a ') + a.v; }
function alRow(a, showCoin){
  const c = state.bySym[a.sym];
  const st = a.fired ? '<span class="of-alst ok">✓ Se cumplió ' + dateTxt(a.fired) + (a.firedRsi != null ? ' (RSI ' + fmt1(a.firedRsi) + ')' : '') + '</span>' : '<span class="of-alst">● Vigilando' + (a.last != null ? ' · ahora ' + fmt1(a.last) : '') + '</span>';
  return '<div class="of-al' + (a.fired ? ' done' : '') + '">' + (showCoin ? '<button class="of-alcoin" data-alopen="' + esc(a.sym) + '" data-altf="' + a.tf + '">' + (c ? logo(c.base, c) : '') + '<b>' + esc(a.base) + '</b></button>' : '') +
    '<div class="of-alb"><b>' + alTxt(a) + '</b>' + st + '</div>' +
    (a.fired ? '<button class="of-link" data-alre="' + a.id + '">Reactivar</button>' : '') + '<button class="of-ibtn sm" data-aldel="' + a.id + '" aria-label="Borrar alerta">✕</button></div>';
}
function alNowHtml(){
  const d = state.drawer;
  return TF_ORDER.map(t => { const o = state.data[t][d.sym]; return '<span><small>' + TFS[t].label + '</small><b style="color:' + (o ? zoneOf(o.rsi).color : '#8b93ad') + '">' + (o ? fmt1(o.rsi) : '…') + '</b></span>'; }).join('');
}
function alHtml(){
  const d = state.drawer, c = state.bySym[d.sym], f = d.al || (d.al = alDefaults());
  const cur = state.data[f.tf][d.sym];
  const already = cur && (f.dir === 'up' ? cur.rsi >= f.v : cur.rsi <= f.v);
  const mine = state.alerts.filter(a => a.sym === d.sym), others = state.alerts.filter(a => a.sym !== d.sym);
  const perm = 'Notification' in window ? Notification.permission : 'na';
  return '<p class="of-bt-intro">Te aviso cuando el RSI de <b>' + esc(c.base) + '</b> llegue al nivel que elijas.</p>' +
    '<div class="of-alnow" id="ofAlNow">' + alNowHtml() + '</div>' +
    '<div class="of-alform">' +
      '<p class="of-alsent">Avísame cuando el RSI de</p>' +
      '<div class="of-d-tfsel" role="group">' + DTF_ORDER.map(t => '<button data-altf2="' + t + '"' + (t === f.tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('') + '</div>' +
      '<div class="of-btdir sm" role="group"><button data-aldir="up"' + (f.dir === 'up' ? ' class="on"' : '') + '><b>↗ suba a</b></button><button data-aldir="dn"' + (f.dir === 'dn' ? ' class="on"' : '') + '><b>↘ baje a</b></button></div>' +
      '<label class="of-sl"><span>Nivel <b id="ofAlVV">' + f.v + '</b></span><input type="range" id="ofAlV" min="5" max="95" step="1" value="' + f.v + '"><small class="of-alpre"><button data-alv="20">20</button><button data-alv="30">30</button><button data-alv="50">50</button><button data-alv="70">70</button><button data-alv="80">80</button></small></label>' +
      (already ? '<p class="of-alwarn">Ahora mismo ya está en ' + fmt1(cur.rsi) + ': te aviso cuando <b>vuelva a cruzar</b> el ' + f.v + '.</p>' : '') +
      '<button class="of-primary of-alcreate" id="ofAlAdd"' + (state.alerts.length >= 40 ? ' disabled' : '') + '>🔔 Crear alerta</button>' +
    '</div>' +
    '<p class="of-fine">Funcionan mientras esta página esté abierta (aunque esté en otra pestaña). ' + (perm === 'granted' ? 'Las notificaciones del navegador están activadas.' : perm === 'denied' ? 'Bloqueaste las notificaciones del navegador: solo verás el aviso dentro de la página.' : perm === 'default' ? 'Al crear la primera te pediremos permiso para avisarte con una notificación.' : '') + '</p>' +
    '<div class="of-als"><h4>Alertas de ' + esc(c.base) + (mine.length ? ' (' + mine.length + ')' : '') + '</h4>' + (mine.length ? mine.map(a => alRow(a, false)).join('') : '<p class="of-empty">Todavía no tiene alertas.</p>') + '</div>' +
    (others.length ? '<div class="of-als"><h4>Tus otras alertas (' + others.length + ')</h4>' + others.map(a => alRow(a, true)).join('') + '</div>' : '');
}
function addAlert(){
  const d = state.drawer, f = d.al, c = state.bySym[d.sym], cur = state.data[f.tf][d.sym];
  if(state.alerts.some(a => a.sym === d.sym && a.tf === f.tf && a.dir === f.dir && a.v === f.v && !a.fired)){ toast('<span>Ya tienes esa alerta.</span>'); return; }
  state.alerts.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), sym: d.sym, base: c.base, tf: f.tf, dir: f.dir, v: f.v, last: cur ? cur.rsi : null, fired: null, at: Date.now() });
  state.alerts = state.alerts.slice(0, 40); saveAlerts();
  if('Notification' in window && Notification.permission === 'default'){ try { Notification.requestPermission().then(() => { if(state.drawer && state.drawer.tab === 'al') renderDrawer(); }); } catch(e){} }
  toast('<span>🔔 Alerta creada: <b style="color:var(--glow)">' + esc(c.base) + '</b> · ' + alTxt(f) + '</span>');
  renderDrawer(); renderAlertsBtn();
  if(!cur || Date.now() - cur.at > 60e3) loadDrawer();
}
let alSaveT = 0;
function checkAlerts(sym, tf, rsi){
  let ch = false;
  state.alerts.forEach(a => {
    if(a.fired || a.sym !== sym || a.tf !== tf) return;
    const crossed = a.last != null && (a.dir === 'up' ? a.last < a.v && rsi >= a.v : a.last > a.v && rsi <= a.v);
    a.last = rsi; ch = true;
    if(crossed){ a.fired = Date.now(); a.firedRsi = rsi; fireAlert(a); }
  });
  if(ch){ clearTimeout(alSaveT); alSaveT = setTimeout(saveAlerts, 800); }
}
function fireAlert(a){
  const c = state.bySym[a.sym];
  toast((c ? logo(c.base, c) : '') + '<span>🔔 <b>' + esc(a.base) + '</b>: el RSI de ' + TFS[a.tf].label + (a.dir === 'up' ? ' subió a ' : ' bajó a ') + fmt1(a.firedRsi) + ' (tu alerta: ' + a.v + ')</span>', a.dir === 'up' ? 'ob' : 'os', a.sym, a.tf);
  beep(a.dir === 'up' ? 'ob' : 'os'); setTimeout(() => beep(a.dir === 'up' ? 'ob' : 'os'), 450);
  if('Notification' in window && Notification.permission === 'granted'){
    try { const n = new Notification('Olfato del Cazador · ' + a.base, { body: 'El RSI de ' + TFS[a.tf].label + (a.dir === 'up' ? ' subió a ' : ' bajó a ') + fmt1(a.firedRsi) + ' (tu alerta: ' + a.v + ')', icon: '/favicon.png', tag: 'olfato-' + a.id }); n.onclick = () => { window.focus(); openDrawer(a.sym, a.tf, 'al'); n.close(); }; } catch(e){}
  }
  renderAlertsBtn();
  if(state.drawer && state.drawer.tab === 'al') renderDrawer();
}
function renderAlertsBtn(){
  const n = state.alerts.filter(a => !a.fired).length, b = $('ofAlertsBtn'); if(!b) return;
  b.querySelector('i').textContent = n || ''; b.querySelector('i').hidden = !n;
  b.title = n ? n + ' alertas vigilando' : 'Tus alertas';
  const pop = $('ofAlPop');
  if(pop && !pop.hidden) pop.innerHTML = '<h4>Tus alertas</h4>' + (state.alerts.length ? state.alerts.map(a => alRow(a, true)).join('') : '<p class="of-empty">Aún no tienes alertas. Toca una moneda y entra en la pestaña <b>Alertas</b>.</p>');
}

/* --------------------------------------- selector de activos ---------------------------------------
   Pestaña "Filtros": mercado (cripto, acciones, indices...) + orden (capitalizacion, volumen, los que mas suben o
   caen) + cuantos, con vista previa. Pestaña "Elegir a mano": "Mis activos" (de cualquier mercado, hasta 60). */
let tmpMine = [], tmpPick = null, pkTab = 'filtro';
function openPicker(){
  tmpMine = state.mine.slice(); tmpPick = Object.assign({}, state.pick); pkTab = state.useMine && state.mine.length ? 'mano' : 'filtro';
  $('ofMineQ').value = ''; $('ofMineCat').value = 'all'; $('ofModalBg').hidden = false; renderPicker();
  if(!state.tradfi.length && !state.pkLoading){ // para poder mostrar acciones, indices... con su cantidad
    state.pkLoading = true;
    loadTradfi().catch(() => {}).finally(() => { state.pkLoading = false; if(!$('ofModalBg').hidden) renderPicker(); });
  }
}
function closePicker(){ $('ofModalBg').hidden = true; }
function renderPicker(){
  document.querySelectorAll('#ofPkTabs [data-pktab]').forEach(b => b.classList.toggle('on', b.dataset.pktab === pkTab));
  $('ofPkFiltro').hidden = pkTab !== 'filtro'; $('ofPkMano').hidden = pkTab !== 'mano';
  if(pkTab === 'filtro'){
    const p = tmpPick, isC = p.mkt === 'crypto';
    const count = m => m === 'crypto' ? state.all.length : state.tradfi.filter(c => MKTS[m].cats.includes(c.cat)).length;
    $('ofPkMkt').innerHTML = MKT_ORDER.map(m => {
      const n = count(m), wait = m !== 'crypto' && !state.tradfi.length;
      return '<button class="of-pk' + (p.mkt === m ? ' on' : '') + '" data-mkt="' + m + '"' + (!wait && !n ? ' disabled' : '') + '>' + MKTS[m].label + '<small>' + (wait ? (state.pkLoading ? 'cargando…' : '—') : n + ' activos') + '</small></button>';
    }).join('');
    $('ofPkBy').innerHTML = Object.keys(BYS).filter(k => isC || k !== 'mcap').map(k => '<button class="of-pk sm' + (p.by === k ? ' on' : '') + '" data-by="' + k + '">' + BYS[k] + '</button>').join('');
    $('ofPkN').innerHTML = COUNTS[isC ? 'crypto' : 'other'].map(n => '<button class="of-pk sm' + (p.n === n ? ' on' : '') + '" data-n="' + n + '">' + (n ? 'Top ' + n : 'Todos') + '</button>').join('');
    const list = pickList(p);
    $('ofPkPrev').innerHTML = list.length ? '<b>' + list.length + ' activos:</b> ' + list.slice(0, 14).map(c => '<span>' + logo(c.base, c) + esc(c.base) + '</span>').join('') + (list.length > 14 ? '<em>+' + (list.length - 14) + ' más</em>' : '')
      : '<span class="of-empty">' + (state.pkLoading ? 'Cargando la lista…' : 'No hay activos con este filtro.') + '</span>';
    $('ofPkNote').hidden = isC;
    $('ofPkUse').disabled = !list.length;
    return;
  }
  $('ofMineN').textContent = tmpMine.length + ' elegidos' + (tmpMine.length >= MAX_MINE ? ' (máximo)' : '');
  const q = norm($('ofMineQ').value), cat = $('ofMineCat').value;
  let list = cat === 'crypto' ? state.all.slice(0, 400) : cat === 'all' ? [...state.all.slice(0, 400), ...state.tradfi] : state.tradfi.filter(c => MKTS[cat].cats.includes(c.cat));
  if(q) list = list.filter(c => norm(c.base).includes(q) || norm(assetName(c)).includes(q));
  const sel = new Set(tmpMine);
  list = [...tmpMine.map(s => state.bySym[s]).filter(c => c && list.includes(c)), ...list.filter(c => !sel.has(c.sym))].slice(0, 160);
  $('ofMineList').innerHTML = list.length ? list.map(c => '<label class="of-mrow"><input type="checkbox" data-msym="' + esc(c.sym) + '"' + (sel.has(c.sym) ? ' checked' : '') + '>' + logo(c.base, c) +
    '<b>' + esc(c.base) + (assetName(c) && assetName(c) !== c.base ? ' <small>' + esc(assetName(c)) + '</small>' : '') + '</b><small>' + (c.tradfi ? esc(MKTS[MKT_ORDER.find(m => MKTS[m].cats && MKTS[m].cats.includes(c.cat))].label) : (mcapRank(c) ? 'cap. #' + mcapRank(c) : 'vol. #' + c.rank)) + '</small></label>').join('')
    : '<p class="of-empty" style="padding:16px">' + (state.all.length ? (cat !== 'crypto' && !state.tradfi.length ? 'Cargando acciones, índices y más…' : 'No hay activos con ese nombre.') : 'Cargando la lista…') + '</p>';
  $('ofMineUse').disabled = !tmpMine.length;
}

/* ------------------------------------------- eventos ------------------------------------------- */
$('ofTfs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tf]'); if(!b || b.dataset.tf === state.tfSel) return;
  state.tfSel = b.dataset.tf; if(b.dataset.tf !== 'all') state.mainTf = b.dataset.tf; savePrefs(); render();
});
$('ofSide').addEventListener('click', e => { const b = e.target.closest('[data-side]'); if(!b) return; state.side = b.dataset.side; savePrefs(); render(); });
$('ofLevel').addEventListener('change', e => { state.level = +e.target.value; savePrefs(); render(); });
$('ofSort').addEventListener('change', e => { state.sort = e.target.value; savePrefs(); render(); });
$('ofDivOnly').addEventListener('click', () => { state.divOnly = !state.divOnly; savePrefs(); render(); });
let qT = 0;
$('ofSearch').addEventListener('input', e => { state.q = e.target.value; clearTimeout(qT); qT = setTimeout(render, 180); });
$('ofSearch').addEventListener('keydown', e => { if(e.key === 'Escape'){ e.target.value = ''; state.q = ''; render(); } });
$('ofRefresh').addEventListener('click', () => cycle(true));
$('ofSound').addEventListener('click', () => { state.sound = !state.sound; savePrefs(); render(); if(state.sound) beep('ob'); });
$('ofHelpBtn').addEventListener('click', e => { const h = $('ofHelp'); h.hidden = !h.hidden; e.currentTarget.setAttribute('aria-expanded', String(!h.hidden)); });
document.querySelector('.of-pulse').addEventListener('click', e => {
  const m = e.target.closest('[data-mtf]'); if(m){ state.mainTf = m.dataset.mtf; savePrefs(); render(); return; }
  const s = e.target.closest('[data-sym]'); if(s) openDrawer(s.dataset.sym, state.mainTf);
});
$('ofCols').addEventListener('click', e => { const c = e.target.closest('.of-cd'); if(c) openDrawer(c.dataset.sym, c.dataset.tf); });
$('ofDrawerBg').addEventListener('click', closeDrawer);
$('ofDrawer').addEventListener('click', e => {
  if(e.target.closest('#ofDrawerX')) return closeDrawer();
  const d = state.drawer; if(!d) return;
  const tab = e.target.closest('[data-dtab]');
  if(tab){ d.tab = tab.dataset.dtab; renderDrawer(); if(d.tab === 'bt') loadBt(); return; }
  const t = e.target.closest('[data-dtf]');
  if(t){ d.tf = t.dataset.dtf; d.k = null; renderDrawer(); loadDrawer(); return; }
  const bt = e.target.closest('[data-bttf]');
  if(bt){ d.tf = bt.dataset.bttf; d.k = null; renderDrawer(); loadBt(); return; }
  const dir = e.target.closest('[data-btdir]');
  if(dir && dir.dataset.btdir !== state.bt.dir){ state.bt = cleanRule({ dir: dir.dataset.btdir, ext: state.bt.ext, max: state.bt.max }); savePrefs(); renderDrawer(); return; }
  if(e.target.closest('#ofBtGo')){ runBtGroup(); return; }
  const bs = e.target.closest('[data-bsym]');
  if(bs){ openDrawer(bs.dataset.bsym, d.tf, 'bt'); return; }
  const a2 = e.target.closest('[data-altf2]'), ad = e.target.closest('[data-aldir]'), av = e.target.closest('[data-alv]');
  if(a2 || ad || av){
    if(a2) d.al.tf = a2.dataset.altf2;
    if(ad){ d.al.dir = ad.dataset.aldir; if(ad.dataset.aldir === 'up' && d.al.v < 50) d.al.v = 70; if(ad.dataset.aldir === 'dn' && d.al.v > 50) d.al.v = 30; }
    if(av) d.al.v = +av.dataset.alv;
    renderDrawer(); if(a2 && !state.data[d.al.tf][d.sym]) loadDrawer(); return;
  }
  if(e.target.closest('#ofAlAdd')){ addAlert(); return; }
  if(alClick(e)) return;
  if(e.target.closest('#ofStar') && state.drawer){
    const s = state.drawer.sym, i = state.mine.indexOf(s);
    if(i >= 0) state.mine.splice(i, 1); else if(state.mine.length < MAX_MINE) state.mine.push(s);
    savePrefs();
    toast('<span>' + (i >= 0 ? 'Quitado de' : 'Agregado a') + ' <b style="color:var(--st)">Mis activos</b>' + (state.useMine ? '' : ' (úsalos en “Activos” → Elegir a mano)') + '</span>');
    if(state.useMine) restart(); else renderDrawer();
  }
});
/* controles deslizables del backtest y de las alertas: recalculan sin redibujar el control */
$('ofDrawer').addEventListener('input', e => {
  const d = state.drawer; if(!d) return;
  const id = e.target.id, v = +e.target.value;
  if(id === 'ofAlV'){ d.al.v = v; $('ofAlVV').textContent = v; return; }
  if(!/^ofBt(Ent|Ext|Max)$/.test(id)) return;
  const k = { ofBtEnt: 'ent', ofBtExt: 'ext', ofBtMax: 'max' }[id];
  state.bt = cleanRule(Object.assign({}, state.bt, { [k]: v }));
  $(id + 'V').textContent = state.bt[k]; $('ofBtRule').innerHTML = ruleTxt(state.bt, d.tf);
  renderBtRes();
});
$('ofDrawer').addEventListener('change', e => { if(/^ofBt/.test(e.target.id)) savePrefs(); if(e.target.id === 'ofAlV' && state.drawer) renderDrawer(); });
/* botones de las filas de alertas (en el cajon y en el panel de la campana) */
function alClick(e){
  const del = e.target.closest('[data-aldel]'), re = e.target.closest('[data-alre]'), op = e.target.closest('[data-alopen]');
  if(del){ state.alerts = state.alerts.filter(a => a.id !== del.dataset.aldel); saveAlerts(); }
  else if(re){ const a = state.alerts.find(x => x.id === re.dataset.alre); if(a){ a.fired = null; a.firedRsi = null; const r = state.data[a.tf][a.sym]; a.last = r ? r.rsi : null; saveAlerts(); } }
  else if(op){ $('ofAlPop').hidden = true; openDrawer(op.dataset.alopen, op.dataset.altf, 'al'); return true; }
  else return false;
  renderAlertsBtn(); if(state.drawer) renderDrawer();
  return true;
}
$('ofAlertsBtn').addEventListener('click', e => { e.stopPropagation(); const p = $('ofAlPop'); p.hidden = !p.hidden; renderAlertsBtn(); });
$('ofAlPop').addEventListener('click', e => { e.stopPropagation(); alClick(e); });
document.addEventListener('click', () => { $('ofAlPop').hidden = true; });
$('ofBitunix').addEventListener('click', async () => {
  state.bitunixOnly = !state.bitunixOnly; savePrefs();
  if(state.bitunixOnly && !BITUNIX.set){
    $('ofBitunix').classList.add('wait');
    try { await loadBitunix(); } catch(e){ state.bitunixOnly = false; savePrefs(); toast('<span>No se pudo traer la lista de Bitunix. Intenta de nuevo en un momento.</span>'); }
    $('ofBitunix').classList.remove('wait');
  }
  restart();
});
$('ofView').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if(b && b.dataset.view !== state.view){ state.view = b.dataset.view; savePrefs(); render(); } });
$('ofSectors').addEventListener('click', e => { const b = e.target.closest('[data-sector]'); if(!b) return; state.sector = state.sector === b.dataset.sector ? null : b.dataset.sector; render(); if(state.sector) $('ofBoard').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
$('ofSectChip').addEventListener('click', () => { state.sector = null; render(); });
$('ofSectTf').addEventListener('click', e => { const b = e.target.closest('[data-mtf]'); if(b){ state.mainTf = b.dataset.mtf; savePrefs(); render(); } });
$('ofMap').addEventListener('click', e => {
  if(e.target.closest('#ofMapMore')){ state.mapAll = true; renderMap(); return; }
  const c = e.target.closest('[data-sym]'); if(c) openDrawer(c.dataset.sym, c.dataset.tf || state.mainTf);
});
$('ofHistTf').addEventListener('click', e => { const b = e.target.closest('[data-mtf]'); if(b){ state.mainTf = b.dataset.mtf; savePrefs(); render(); } });
$('ofHistChart').addEventListener('pointermove', histHover);
$('ofHistChart').addEventListener('pointerleave', () => { const t = $('ofHistTip'), c = $('ofHistCur'); if(t) t.hidden = true; if(c) c.setAttribute('visibility', 'hidden'); });
$('ofShareBtn').addEventListener('click', openShare);
$('ofShareX').addEventListener('click', () => { $('ofShareBg').hidden = true; });
$('ofShareBg').addEventListener('click', e => { if(e.target === $('ofShareBg')) $('ofShareBg').hidden = true; });
$('ofShareDl').addEventListener('click', () => {
  if(!shareBlob) return;
  const a = document.createElement('a'); a.href = URL.createObjectURL(shareBlob); a.download = 'olfato-del-cazador-' + new Date().toISOString().slice(0, 10) + '.png';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
});
$('ofShareGo').addEventListener('click', async () => {
  if(!shareBlob) return;
  try { await navigator.share({ files: [new File([shareBlob], 'olfato-del-cazador.png', { type: 'image/png' })], title: 'Olfato del Cazador', text: 'Así está el mercado ahora · juanskillcash.com' }); } catch(e){}
});
$('ofXTabs').addEventListener('click', e => { const b = e.target.closest('[data-xtab]'); if(b && b.dataset.xtab !== state.xtab){ state.xtab = b.dataset.xtab; savePrefs(); renderXtab(); } });
$('ofMemTf').addEventListener('click', e => { const b = e.target.closest('[data-mtf]'); if(b){ state.mainTf = b.dataset.mtf; savePrefs(); render(); } });
$('ofMemHz').addEventListener('click', e => { const b = e.target.closest('[data-hz]'); if(b){ state.hz = +b.dataset.hz; savePrefs(); renderMemory(); } });
$('ofMemHelpBtn').addEventListener('click', e => { const h = $('ofMemHelp'); h.hidden = !h.hidden; e.currentTarget.setAttribute('aria-expanded', String(!h.hidden)); });
$('ofLogF').addEventListener('click', e => { const b = e.target.closest('[data-evf]'); if(b){ state.evf = b.dataset.evf; savePrefs(); renderLog(); } });
$('ofLogList').addEventListener('click', e => { const b = e.target.closest('.of-ev'); if(b) openDrawer(b.dataset.sym, b.dataset.tf); });
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ if(!$('ofShareBg').hidden) $('ofShareBg').hidden = true; else if(!$('ofModalBg').hidden) closePicker(); else if(state.drawer) closeDrawer(); } });
$('ofCoinsBtn').addEventListener('click', openPicker);
$('ofModalX').addEventListener('click', closePicker);
$('ofModalBg').addEventListener('click', e => { if(e.target === $('ofModalBg')) closePicker(); });
$('ofPkTabs').addEventListener('click', e => { const b = e.target.closest('[data-pktab]'); if(b){ pkTab = b.dataset.pktab; renderPicker(); } });
$('ofPkFiltro').addEventListener('click', e => {
  const m = e.target.closest('[data-mkt]'), by = e.target.closest('[data-by]'), n = e.target.closest('[data-n]');
  if(m && !m.disabled) tmpPick = cleanPick(Object.assign({}, tmpPick, { mkt: m.dataset.mkt, n: m.dataset.mkt === tmpPick.mkt ? tmpPick.n : null }));
  else if(by) tmpPick = cleanPick(Object.assign({}, tmpPick, { by: by.dataset.by }));
  else if(n) tmpPick = cleanPick(Object.assign({}, tmpPick, { n: +n.dataset.n }));
  else return;
  renderPicker();
});
$('ofPkUse').addEventListener('click', () => { state.pick = cleanPick(tmpPick); state.useMine = false; savePrefs(); closePicker(); restart(); });
$('ofMineQ').addEventListener('input', renderPicker);
$('ofMineCat').addEventListener('change', renderPicker);
$('ofMineList').addEventListener('change', e => {
  const s = e.target.dataset.msym; if(!s) return;
  const i = tmpMine.indexOf(s);
  if(e.target.checked && i < 0){ if(tmpMine.length >= MAX_MINE){ e.target.checked = false; return; } tmpMine.push(s); }
  else if(!e.target.checked && i >= 0) tmpMine.splice(i, 1);
  $('ofMineN').textContent = tmpMine.length + ' elegidos' + (tmpMine.length >= MAX_MINE ? ' (máximo)' : '');
  $('ofMineUse').disabled = !tmpMine.length;
});
$('ofMineClear').addEventListener('click', () => { tmpMine = []; renderPicker(); });
$('ofMineUse').addEventListener('click', () => { if(!tmpMine.length) return; state.mine = tmpMine.slice(); state.useMine = true; savePrefs(); closePicker(); restart(); });

/* con la pestaña escondida no se recalcula el radar, pero las alertas siguen vigilando (el texto lo promete) */
let alBusy = false;
async function alertTick(){
  if(alBusy || state.busy) return;
  const now = Date.now(), seen = new Set();
  const todo = state.alerts.filter(a => !a.fired && state.bySym[a.sym]).filter(a => {
    const k = a.sym + '|' + a.tf, r = state.data[a.tf][a.sym]; if(seen.has(k)) return false; seen.add(k);
    return !r || now - r.at > staleOf(state.bySym[a.sym], a.tf);
  });
  if(!todo.length) return;
  alBusy = true;
  try {
    for(const a of todo){
      try { const x = analyze(await klinesOf(state.bySym[a.sym], a.tf), a.tf, a.sym === BTC); if(x){ state.data[a.tf][a.sym] = x; checkAlerts(a.sym, a.tf, x.rsi); } } catch(e){}
    }
  } finally { alBusy = false; }
}
setInterval(() => {
  if(document.hidden){ alertTick(); return; }
  if(!state.busy && (pendingJobs().length || Date.now() - state.tickAt > 60e3)) cycle();
  else if(!state.busy && !state.err) setLive('ok');
}, 30e3);
document.addEventListener('visibilitychange', () => { if(!document.hidden && !state.busy) cycle(); });

/* ------------------------------------ recorrido de bienvenida ------------------------------------
   5-6 pasos la primera vez (se guarda en el navegador); se puede repetir desde "¿Cómo se lee?". */
const LS_TOUR = 'skc-olfato-recorrido-v1';
const TOUR = [
  ['#ofRead', '🦈 La lectura del cazador', 'Aquí te resumo en palabras cómo está el mercado ahora mismo. Si solo tienes 10 segundos, lee esto.'],
  ['.of-pulse', '🌡️ La temperatura', 'El RSI promedio de tus activos: <b class="z-ob">rojo</b> = caliente (subieron mucho), <b class="z-os">verde</b> = frío (cayeron mucho). Toca una temporalidad para cambiarla.'],
  ['#ofCoinsBtn', '🎯 ¿Qué quieres olfatear?', 'Elige el grupo: las criptos más grandes, acciones, índices, oro… o arma tu propia lista con “Elegir a mano”.'],
  ['#ofBoard', '📡 El radar', 'Cada columna es una temporalidad y muestra solo las monedas en zona extrema. <b>Toca una tarjeta</b> para ver su detalle, probar una regla con el pasado o crearle una alerta.'],
  ['#ofMore', '🔎 Análisis a fondo', 'Cuando quieras más: el historial de la temperatura, los sectores (memes, IA…), la memoria del tiburón y la bitácora de cruces.'],
  ['#ofAlertsBtn', '🔔 Tus alertas', 'Aquí ves todas las alertas que creaste. Te aviso mientras esta página esté abierta, aunque estés en otra pestaña.'],
];
let tourI = -1;
function tourPlace(){
  if(tourI < 0) return;
  const el = document.querySelector(TOUR[tourI][0]), hole = $('ofTourHole'), tip = $('ofTourTip'); if(!el) return;
  const r = el.getBoundingClientRect(), vw = innerWidth, vh = innerHeight, pad = 6;
  const top = Math.max(8, r.top - pad), bot = Math.min(vh - 8, r.bottom + pad);
  Object.assign(hole.style, { left: Math.max(6, r.left - pad) + 'px', top: top + 'px', width: Math.min(vw - 12, r.width + pad * 2) + 'px', height: Math.max(0, bot - top) + 'px' });
  const th = tip.offsetHeight, tw = tip.offsetWidth;
  let y = bot + 12 + th < vh ? bot + 12 : top - 12 - th > 0 ? top - 12 - th : vh - th - 12;
  tip.style.top = Math.max(8, y) + 'px';
  tip.style.left = Math.max(8, Math.min(vw - tw - 8, r.left + r.width / 2 - tw / 2)) + 'px';
}
function tourShow(i){
  if(i < 0 || i >= TOUR.length){ tourEnd(); return; }
  tourI = i; const [sel, t, txt] = TOUR[i], el = document.querySelector(sel);
  if(!el){ tourShow(i + 1); return; }
  $('ofTour').hidden = false;
  $('ofTourTip').innerHTML = '<small>' + (i + 1) + ' de ' + TOUR.length + '</small><h3>' + t + '</h3><p>' + txt + '</p>' +
    '<div class="of-tour-b"><button class="of-link" data-tour="skip">Saltar</button><span class="of-grow"></span>' + (i ? '<button class="of-link" data-tour="prev">← Atrás</button>' : '') +
    '<button class="of-primary" data-tour="next">' + (i === TOUR.length - 1 ? '¡Listo!' : 'Siguiente →') + '</button></div>';
  const r = el.getBoundingClientRect();
  if(r.top < 70 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: r.height > innerHeight * 0.6 ? 'start' : 'center' });
  tourPlace(); setTimeout(tourPlace, 120); setTimeout(tourPlace, 450);
  $('ofTourTip').querySelector('[data-tour="next"]').focus({ preventScroll: true });
}
function tourEnd(){ tourI = -1; $('ofTour').hidden = true; try { localStorage.setItem(LS_TOUR, '1'); } catch(e){} }
$('ofTourTip').addEventListener('click', e => { const b = e.target.closest('[data-tour]'); if(!b) return; const k = b.dataset.tour; if(k === 'skip') tourEnd(); else tourShow(tourI + (k === 'next' ? 1 : -1)); });
$('ofTour').addEventListener('click', e => { if(e.target === $('ofTour') || e.target === $('ofTourHole')) tourShow(tourI + 1); });
document.addEventListener('keydown', e => { if(tourI < 0) return; if(e.key === 'Escape'){ e.stopImmediatePropagation(); tourEnd(); } else if(e.key === 'ArrowRight') tourShow(tourI + 1); else if(e.key === 'ArrowLeft' && tourI) tourShow(tourI - 1); }, true);
addEventListener('resize', tourPlace); addEventListener('scroll', tourPlace, { passive: true });
$('ofTourAgain').addEventListener('click', () => { $('ofHelp').hidden = true; $('ofHelpBtn').setAttribute('aria-expanded', 'false'); scrollTo(0, 0); tourShow(0); });
let tourSeen = false; try { tourSeen = !!localStorage.getItem(LS_TOUR); } catch(e){ tourSeen = true; }
if(!tourSeen && !window.__olfatoNoTour) setTimeout(() => { if(state.drawer || !$('ofModalBg').hidden || !$('ofShareBg').hidden) return; tourShow(0); }, 1500);

/* ------------------------------------------- arranque ------------------------------------------- */
loadCache();
render(); renderAlertsBtn();
if(state.bitunixOnly) loadBitunix().then(() => restart()).catch(() => {});
cycle();
setTimeout(loadSectors, 2500);
window.SKCOlfato = { state, rsiSeries, divergence, analyze, sideOf, barsIn, backtest, zoneStats, events, checkAlerts, alertTick }; // para las pruebas
})();
