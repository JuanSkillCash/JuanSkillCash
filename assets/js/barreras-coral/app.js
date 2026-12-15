/* Barreras de Coral - PAGINA (dic-2026). Solo DIBUJA: todo el calculo (zonas, senales, operaciones, resultados y
   el Laboratorio) lo hace el servidor de SkillCash con la sesion de quien tiene acceso. Esta pagina trae las velas,
   le manda al servidor las velas cerradas y pinta lo que vuelve. Los ajustes de aqui son solo de dibujo.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, D = window.GPDatos;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}
if(!LW || !D){ $('#bcStatus').hidden = false; $('#bcStatus').textContent = 'No se pudo cargar la herramienta. Recarga la página.'; return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', ids: ['BINANCE:BTCUSDT', 'HL:BTCUSDC.P'], dot: '#f7931a' },
  eth: { name: 'Ethereum', short: 'ETH', ids: ['BINANCE:ETHUSDT', 'HL:ETHUSDC.P'], dot: '#8c8cff' },
  oro: { name: 'Oro', short: 'XAU', ids: ['BINANCE:PAXGUSDT', 'HLX:GOLD.P'], dot: '#e3b341' },
};
const TFS = ['5m', '15m', '30m', '1h', '2h', '4h', '12h', '1d'];
const TF_LABEL = { '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '12h': '12H', '1d': '1D' };
const HIST = 5000;
const OUT_LABEL = { tp2: 'Llegó a TP2', stopAfter: 'Tocó TP1 y luego el stop', stopBefore: 'Stop antes de TP1' };
const MODE_TXT = { tp1: 'cerrando todo en TP1', half: 'mitad en TP1 y mitad en TP2', tp2: 'cerrando todo en TP2' };
const TXT_PX = { tiny: 9, small: 11, normal: 13, large: 16 };
const STORE_OPTS = 'skc-bc-dibujo-v2', STORE_STATE = 'skc-bc-estado-v1', STORE_LAB = 'skc-bc-lab-v2';
try { localStorage.removeItem('skc-bc-ajustes-v1'); localStorage.removeItem('skc-bc-lab-v1'); } catch(e){}

/* ------------------------------------------------ ajustes (solo dibujo) ------------------------------------------------ */
const VIS_DEFAULTS = {
  showLines: true, markTp1: true, sigSize: 'small', zoneSize: 'tiny', keepFinished: false,
  cBuy: '#00e5a0', cSell: '#ff2e63', cDone: '#787b86', cEntry: '#c0c0c0', cPanel: '#b026ff',
  zoneTransp: 82, statsPanel: true, statsPos: 'tr',
};
const FORM = [
  ['1', 'Qué se dibuja', [
    ['showLines', 'chk', 'Mostrar líneas de entrada, stop y objetivos'],
    ['markTp1', 'chk', 'Marcar en el gráfico cuando se toca TP1'],
    ['keepFinished', 'chk', 'Conservar las zonas terminadas (en gris)'],
    ['statsPanel', 'chksel', 'Panel de resultados', '', { sel: 'statsPos', opts: [['tr', 'Arriba a la derecha'], ['tl', 'Arriba a la izquierda'], ['br', 'Abajo a la derecha'], ['bl', 'Abajo a la izquierda']] }],
  ]],
  ['2', 'Estilo', [
    ['sigSize', 'sel', 'Tamaño del texto de las señales', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['zoneSize', 'sel', 'Tamaño del texto de las zonas', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['colors', 'colors', 'Colores', '', { list: [['cBuy', 'Compra / soporte'], ['cSell', 'Venta / resistencia'], ['cDone', 'Terminada'], ['cEntry', 'Línea de entrada'], ['cPanel', 'Acento del panel']] }],
    ['zoneTransp', 'int', 'Transparencia de las zonas', '0 = color sólido, 100 = invisible.', { min: 0, max: 100 }],
  ]],
];
let opts = loadOpts();
function loadOpts(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_OPTS) || '{}') || {}; } catch(e){}
  const o = Object.assign({}, VIS_DEFAULTS);
  Object.keys(o).forEach(k => { if(saved[k] !== undefined && typeof saved[k] === typeof o[k]) o[k] = saved[k]; });
  return o;
}
function saveOpts(){ try { localStorage.setItem(STORE_OPTS, JSON.stringify(opts)); } catch(e){} }

let state = { asset: 'btc', tf: '12h', tab: 'grafico', exit: 'tp1', labSel: null };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE_STATE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS.includes(state.tf)) state.tf = '12h';
if(!['tp1', 'half', 'tp2'].includes(state.exit)) state.exit = 'tp1';
const saveState = () => { try { localStorage.setItem(STORE_STATE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ utilidades ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function decimalsFor(p){ return p >= 1000 ? 2 : p >= 10 ? 2 : p >= 1 ? 3 : 5; }
let priceDec = 2;
const fmtP = v => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: priceDec, maximumFractionDigits: priceDec });
const pct = v => v == null ? '–' : (v * 100).toLocaleString('es', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
const fmtR = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' R';
const fmtInt = v => Number(v).toLocaleString('es');
const pad = n => String(n).padStart(2, '0');
const fmtDate = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' }); };
const fmtDateTime = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
function rgba(hex, a){
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if(!m) return hex;
  const n = parseInt(m[1], 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}
const baseline = r => 1 / (1 + r); // probabilidad de tocar +r antes que -1 sin ninguna ventaja (paseo al azar)
const donde = () => (innerWidth < 700 ? 'celular' : 'computador');

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-barreras.juanchodigital86.workers.dev';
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
async function api(path, body, ms){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const o = { headers: { Authorization: 'Bearer ' + tok } };
  if(body){ o.method = 'POST'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms || 30000);
  try {
    const r = await fetch(SRV_BASE + path, Object.assign({ signal: ac.signal, cache: 'no-store' }, o));
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
/* avisos al dueño (el servidor le escribe por Telegram). Solo fallas REPETIDAS, nunca un tropiezo suelto; cuando
   vuelve a funcionar se avisa tambien. Si no hay conexion con el servidor, el aviso queda guardado y sale al volver. */
const LS_REP = 'skc-bc-reporte-pend', repSeen = new Set(), repOpen = {};
function report(tipo, msg){
  msg = String(msg || '').slice(0, 400); const k = tipo + '|' + msg.slice(0, 120);
  if(repSeen.has(k) || repSeen.size >= 6) return; repSeen.add(k);
  api('/reporte', { tipo, msg, donde: donde() }, 15000).then(r => { if(r && r.id) repOpen[tipo] = r.id; }).catch(e => {
    if(e.code === 'sesion') return;
    try { const p = JSON.parse(localStorage.getItem(LS_REP) || '[]'); p.push({ tipo, msg, at: Date.now() }); localStorage.setItem(LS_REP, JSON.stringify(p.slice(-5))); } catch(_){}
  });
}
function reportOk(tipo, msg){ const id = repOpen[tipo]; if(!id) return; delete repOpen[tipo]; repSeen.forEach(k => { if(k.startsWith(tipo + '|')) repSeen.delete(k); }); api('/reporte', { tipo, ok: true, id, msg }, 15000).catch(() => {}); }
function flushReports(){
  let p = []; try { p = JSON.parse(localStorage.getItem(LS_REP) || '[]'); localStorage.removeItem(LS_REP); } catch(e){}
  p.forEach(r => report(r.tipo, r.msg + ' (pasó a las ' + new Date(r.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + ')'));
}
window.addEventListener('error', e => { if(/barreras-coral/.test(e.filename || '')) report('js', (e.message || 'error') + ' · ' + String(e.filename).split('/').pop().split('?')[0] + ':' + e.lineno); });
window.addEventListener('unhandledrejection', e => { const r = e.reason; if(r && r.stack && /barreras-coral/.test(r.stack) && r.code !== 'sesion') report('js', 'promesa: ' + (r.message || r)); });
// contador de fallas seguidas por tipo: se avisa a la 3a (y al volver a funcionar)
const fails = {};
function failed(tipo, msg){ fails[tipo] = (fails[tipo] || 0) + 1; if(fails[tipo] === 3 && navigator.onLine !== false) report(tipo, msg); }
function worked(tipo, msg){ if(fails[tipo]){ fails[tipo] = 0; reportOk(tipo, msg); } }
const packBars = bs => bs.map(b => [b.time, b.open, b.high, b.low, b.close, Math.round((+b.volume || 0) * 1000) / 1000]);

/* ------------------------------------------------ datos ------------------------------------------------ */
const barCache = new Map(); // asset|tf -> { bars, src, at }
async function fetchHistory(id, tf){
  const ps = D.parseSymbolId(id); if(!ps) throw new Error('Símbolo no válido: ' + id);
  const ad = ps.adapter, per = Math.min(ad.maxLimit || 1000, HIST);
  let out = [], end = null;
  for(let guard = 0; guard < 12 && out.length < HIST; guard++){
    const want = Math.min(per, HIST - out.length);
    const chunk = await ad.getBars(ps.sym, tf, end, want);
    if(!chunk || !chunk.length) break;
    const first = out.length ? out[0].time : Infinity;
    out = chunk.filter(b => b.time < first).concat(out);
    end = chunk[0].time * 1000;
    if(chunk.length < want || ad.historyLimit) break;
  }
  if(!out.length) throw new Error('sin velas');
  return out.slice(-HIST).map(b => ({ time: b.time, open: +b.open, high: +b.high, low: +b.low, close: +b.close, volume: +b.volume || 0 }));
}
async function loadBars(asset, tf, fresh){
  const key = asset + '|' + tf, c = barCache.get(key);
  if(c && !fresh && Date.now() - c.at < 5 * 60e3) return c;
  let lastErr = null;
  for(const id of ASSETS[asset].ids){
    try {
      const bars = await fetchHistory(id, tf);
      const r = { bars, src: id, at: Date.now() };
      barCache.set(key, r);
      worked('velas', 'las velas se volvieron a cargar.');
      return r;
    } catch(e){ lastErr = e; }
  }
  failed('velas', 'No se pudieron cargar las velas de ' + ASSETS[asset].name + ' ' + TF_LABEL[tf] + ' (ni la fuente principal ni la de respaldo): ' + String(lastErr && lastErr.message || lastErr));
  throw lastErr || new Error('sin datos');
}
const tfMs = tf => D.TF_MS[tf] || 36e5;
const now = () => (D.serverNow ? D.serverNow() : Date.now());
// cuantas velas de "bars" ya cerraron (la ultima puede estar en curso)
const closedCount = (bars, tf) => bars.length && bars[bars.length - 1].time * 1000 + tfMs(tf) > now() ? bars.length - 1 : bars.length;

/* lo que devuelve el servidor, en la forma que usa el dibujo */
function shapeResult(srv, bs){
  const o = Object.assign({}, opts, { beAfterTp1: !!srv.be });
  const zones = (srv.zones || []).map(z => ({ type: z.type === 'd' ? 'demand' : 'supply', count: z.n, bot: z.bot, top: z.top, startAt: z.a, endAt: z.b,
    state: z.b != null ? 'finished' : 'active', role: z.role, flipped: !!z.fl }));
  const trades = [], signals = (srv.sigs || []).map(s => {
    const t = { i: s.i, dir: s.d, entry: s.e, stop: s.st, curStop: s.cs != null ? s.cs : s.st, tp1: s.t1, tp2: s.t2, tp1At: s.t1at, endAt: s.end, outcome: s.out };
    trades.push(t);
    return { i: s.i, time: bs[s.i] ? bs[s.i].time : 0, dir: s.d, entry: s.e, stop: s.st, tp1: s.t1, tp2: s.t2, trade: t };
  });
  return { opts: o, zones, signals, trades, cell: srv.cell, n: srv.n, tp1R: srv.tp1R, tp2R: srv.tp2R, mode: srv.mode, rec: !!srv.rec };
}

/* ------------------------------------------------ grafico ------------------------------------------------ */
const CANDLE_UP = '#b7d8e7', CANDLE_DN = '#3e5e8d', CHART_BG = '#101418';
const chartEl = $('#bcChart');
const chart = LW.createChart(chartEl, {
  autoSize: true,
  layout: { background: { type: 'solid', color: CHART_BG }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { color: '#1b2027' }, horzLines: { color: '#1b2027' } },
  rightPriceScale: { borderColor: '#262d3a', scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: '#262d3a', rightOffset: 10, barSpacing: 8, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => {
      const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear());
      if(type === 1) return d.toLocaleDateString('es', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es', { month: 'short' });
      return pad(d.getHours()) + ':' + pad(d.getMinutes());
    } },
  localization: { locale: 'es', priceFormatter: p => fmtP(p), timeFormatter: t => fmtDateTime(t) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' } },
  kineticScroll: { touch: true, mouse: false },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: CANDLE_UP, downColor: CANDLE_DN, borderUpColor: CANDLE_UP, borderDownColor: CANDLE_DN,
  wickUpColor: CANDLE_UP, wickDownColor: CANDLE_DN, priceLineVisible: true, lastValueVisible: true });

let bars = [], result = null, current = null, unsub = null, loadToken = 0;


/* Capa de dibujo (primitiva de la serie): zonas, lineas de cada operacion, textos de senal y "TP1 ✓". Se dibuja en
   el mismo cuadro que las velas, asi se mueve junto con el grafico sin desfases. */
const layer = (() => {
  let api = null;
  const ts = () => chart.timeScale();
  const xOf = i => ts().logicalToCoordinate(Math.round(i)); // entero: con fraccion Lightweight Charts devuelve 0
  const yOf = p => series.priceToCoordinate(p);
  const renderer = { draw(target){
    if(!result || !bars.length) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const o = result.opts, W = mediaSize.width, last = bars.length - 1;
      const range = ts().getVisibleLogicalRange(); if(!range) return;
      const lo = Math.floor(range.from) - 2, hi = Math.ceil(range.to) + 2;
      const sp = ts().options().barSpacing || 8;
      const fill = 1 - Math.max(0, Math.min(100, o.zoneTransp)) / 100;
      const zfs = TXT_PX[o.zoneSize] || 9, sfs = TXT_PX[o.sigSize] || 11;
      c.save();
      c.lineJoin = 'round';
      /* zonas */
      result.zones.forEach(z => {
        const done = z.state === 'finished';
        if(done && !o.keepFinished) return;
        const a = z.startAt, b = done ? z.endAt : last + 2;
        if(b < lo || a > hi) return;
        const x1 = xOf(a), x2 = done ? xOf(b) : Math.min(W, xOf(last) + sp * 2);
        const y1 = yOf(z.top), y2 = yOf(z.bot);
        if(x1 == null || x2 == null || y1 == null || y2 == null) return;
        const col = done ? o.cDone : z.role > 0 ? o.cBuy : o.cSell;
        const xa = Math.max(-2, x1), xb = Math.min(W + 2, x2), h = Math.max(1, y2 - y1);
        if(xb <= xa) return;
        c.fillStyle = rgba(col, fill * (done ? 0.6 : 1));
        c.fillRect(xa, y1, xb - xa, h);
        c.strokeStyle = rgba(col, done ? 0.55 : 0.85); c.lineWidth = 1;
        c.setLineDash(z.flipped ? [4, 3] : []);
        c.strokeRect(Math.round(xa) + 0.5, Math.round(y1) + 0.5, Math.round(xb - xa), Math.round(h));
        c.setLineDash([]);
        if(xb - xa > 60){
          const name = (z.type === 'demand' ? 'Demanda ' : 'Oferta ') + z.count + 'x' + (z.flipped ? (z.role > 0 ? ' → soporte' : ' → resistencia') : '');
          c.font = '500 ' + zfs + 'px "Space Grotesk", system-ui, sans-serif';
          c.fillStyle = rgba(col, done ? 0.7 : 0.95); c.textAlign = 'right'; c.textBaseline = 'middle';
          c.fillText(name, xb - 5, y1 + h / 2);
        }
      });
      /* operaciones: lineas de entrada, stop, TP1 y TP2 desde la senal hasta que termina */
      if(o.showLines){
        result.trades.forEach(t => {
          const a = t.i, b = t.endAt != null ? t.endAt : last;
          if(b < lo || a > hi) return;
          const x1 = xOf(a), x2 = xOf(Math.max(b, a + 3));
          if(x1 == null || x2 == null) return;
          const seg = (p, col, w, dash) => { const y = yOf(p); if(y == null) return; c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, Math.round(y) + 0.5); c.lineTo(x2, Math.round(y) + 0.5); c.stroke(); };
          seg(t.entry, rgba(o.cEntry, 0.85), 1);
          seg(t.stop, rgba(o.cSell, 0.9), 1);
          if(o.beAfterTp1 && t.tp1At != null && t.curStop !== t.stop) seg(t.curStop, rgba(o.cSell, 0.6), 1, [3, 3]);
          seg(t.tp1, rgba(o.cBuy, 0.75), 1);
          seg(t.tp2, rgba(o.cBuy, 0.9), 1);
          c.setLineDash([]);
        });
      }
      /* textos de senal y TP1 ✓ */
      c.textAlign = 'center';
      result.signals.forEach(s => {
        if(s.i < lo || s.i > hi) return;
        const x = xOf(s.i), bar = bars[s.i]; if(x == null || !bar) return;
        const col = s.dir > 0 ? o.cBuy : o.cSell;
        c.font = '700 ' + sfs + 'px "Space Grotesk", system-ui, sans-serif'; c.fillStyle = col;
        if(s.dir > 0){ const y = yOf(bar.low); if(y == null) return; c.textBaseline = 'top'; c.fillText('COMPRA', x, y + 6); }
        else { const y = yOf(bar.high); if(y == null) return; c.textBaseline = 'bottom'; c.fillText('VENTA', x, y - 6); }
        const t = s.trade;
        if(o.markTp1 && t && t.tp1At != null && t.tp1At >= lo && t.tp1At <= hi){
          const xt = xOf(t.tp1At), yt = yOf(t.tp1);
          if(xt != null && yt != null){
            c.font = '600 ' + Math.max(8, sfs - 2) + 'px "Space Grotesk", system-ui, sans-serif'; c.fillStyle = rgba(col, 0.9);
            c.textBaseline = s.dir > 0 ? 'bottom' : 'top'; c.fillText('TP1 ✓', xt, s.dir > 0 ? yt - 3 : yt + 3);
          }
        }
      });
      c.restore();
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  const prim = { attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
  series.attachPrimitive(prim);
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();


/* ------------------------------------------------ calculo (en el servidor) + panel ------------------------------------------------ */
let calcToken = 0, calcBusy = false;
async function compute(){
  if(!bars.length){ result = null; layer.refresh(); renderStats(); renderFoot(); return; }
  const n = closedCount(bars, state.tf), tok = ++calcToken, asset = state.asset, tf = state.tf;
  const bs = bars.slice(0, n);
  calcBusy = true; renderFoot();
  let srv = null, err = null;
  for(let a = 0; a < 2 && !srv; a++){
    try { srv = await api('/calc', { asset, tf, bars: packBars(bs) }); }
    catch(e){ err = e; if(e.code === 'sesion') break; await new Promise(r => setTimeout(r, 1500)); }
  }
  if(tok !== calcToken) return;
  calcBusy = false;
  if(!srv || !srv.ok){
    if(err && err.code === 'sesion'){ setStatus('Tu sesión venció. Vuelve a iniciar sesión en SkillCash para ver los cálculos.', 'err'); return; }
    failed('servidor', 'El servidor de Barreras de Coral no respondió al calcular ' + ASSETS[asset].name + ' ' + TF_LABEL[tf] + ' (' + String(err && err.message || (srv && srv.error) || 'sin respuesta') + ').');
    if(!result) setStatus('No se pudo calcular ahora. Se reintenta solo en unos segundos.', 'err');
    retryTimer = setTimeout(compute, 20000);
    renderFoot();
    return;
  }
  worked('servidor', 'el servidor de Barreras de Coral volvió a responder.');
  flushReports();
  clearTimeout(retryTimer);
  if(bars.length && $('#bcStatus').dataset.kind === 'err') setStatus('');
  result = shapeResult(srv, bs);
  layer.refresh();
  renderStats();
  renderFoot();
}
let retryTimer = 0;
function redraw(){ if(result){ result.opts = Object.assign({}, opts, { beAfterTp1: result.opts.beAfterTp1 }); } layer.refresh(); renderStats(); }
function renderStats(){
  const el = $('#bcStats');
  if(!result || !opts.statsPanel){ el.hidden = true; return; }
  const s = result.cell.st, a = ASSETS[state.asset];
  el.hidden = false; el.dataset.pos = opts.statsPos;
  el.style.setProperty('--bc-panel', opts.cPanel);
  el.style.setProperty('--bc-buy', opts.cBuy); el.style.setProperty('--bc-sell', opts.cSell);
  const b1 = baseline(result.tp1R), b2 = baseline(result.tp2R);
  el.innerHTML = '<div class="bc-stats-head"><b>Barreras de Coral</b><span>' + esc(a.short) + ' · ' + TF_LABEL[state.tf] + '</span></div>' +
    '<div class="bc-rec ' + (result.rec ? 'is-ok' : 'is-no') + '">' + (result.rec ? '✓ Temporalidad recomendada' : '✗ No recomendada') + '</div>' +
    '<table><tbody>' +
    '<tr class="bc-cnt"><th>TP1 alcanzado</th><td class="is-buy">' + fmtInt(s.tp1) + '</td></tr>' +
    '<tr class="bc-cnt"><th>TP2 alcanzado</th><td class="is-buy">' + fmtInt(s.tp2) + '</td></tr>' +
    '<tr class="bc-cnt"><th>Stop antes de TP1</th><td class="is-sell">' + fmtInt(s.stopBefore) + '</td></tr>' +
    '<tr class="bc-cnt"><th>Stop después de TP1</th><td class="is-dim">' + fmtInt(s.stopAfter) + '</td></tr>' +
    '<tr class="bc-sep"><th>Acierto TP1</th><td>' + pct(s.tp1Rate) + '</td></tr>' +
    '<tr><th>Acierto TP2</th><td>' + pct(s.tp2Rate) + '</td></tr>' +
    '<tr class="bc-base"><th>Al azar</th><td>' + pct(b1) + ' · ' + pct(b2) + '</td></tr>' +
    '</tbody></table>';
}
function renderFoot(){
  const el = $('#bcFoot'); if(!current){ el.textContent = ''; return; }
  const parts = [];
  if(bars.length) parts.push('<span>' + fmtInt(bars.length) + ' velas · desde ' + esc(fmtDate(bars[0].time)) + '</span>');
  if(result){
    const e = result.cell.e, m = result.mode || 'tp1', v = e[m];
    parts.push('<span>' + fmtInt(result.zones.length) + ' zonas · ' + fmtInt(result.signals.length) + ' señales · ' + (e.n ? 'resultado medio ' + '<b class="' + (v > 0 ? 'is-buy' : 'is-sell') + '">' + fmtR(v) + '</b> ' + MODE_TXT[m] : 'sin operaciones cerradas') + '</span>');
  }
  if(calcBusy) parts.push('<span class="bc-dim">Calculando…</span>');
  parts.push('<span class="bc-dim">Señales solo con velas cerradas: no se repintan. Resultados sin comisiones.</span>');
  el.innerHTML = parts.join('');
}
function setStatus(txt, kind){
  const el = $('#bcStatus');
  if(!txt){ el.hidden = true; el.dataset.kind = ''; return; }
  el.hidden = false; el.textContent = txt; el.dataset.kind = kind || '';
}
function renderQuote(){
  const el = $('#bcQuote'); if(!bars.length){ el.textContent = ''; return; }
  const b = bars[bars.length - 1], prev = bars.length > 1 ? bars[bars.length - 2].close : b.open;
  const ch = prev ? (b.close - prev) / prev : 0;
  el.innerHTML = '<b>' + fmtP(b.close) + '</b><span class="' + (ch >= 0 ? 'is-buy' : 'is-sell') + '">' + (ch >= 0 ? '+' : '−') + Math.abs(ch * 100).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %</span>';
}

/* ------------------------------------------------ carga del grafico ------------------------------------------------ */
async function loadChart(){
  const token = ++loadToken; calcToken++; clearTimeout(retryTimer);
  if(unsub){ try { unsub(); } catch(e){} unsub = null; }
  bars = []; result = null; current = null; series.setData([]); layer.refresh(); renderStats(); renderFoot(); renderQuote();
  setStatus('Cargando ' + ASSETS[state.asset].name + ' ' + TF_LABEL[state.tf] + '…');
  let r;
  try { r = await loadBars(state.asset, state.tf, true); }
  catch(e){ if(token === loadToken) setStatus('No se pudieron cargar las velas. Revisa tu conexión y vuelve a intentarlo.', 'err'); return; }
  if(token !== loadToken) return;
  current = r; bars = r.bars.slice();
  priceDec = decimalsFor(bars[bars.length - 1].close);
  series.applyOptions({ priceFormat: { type: 'price', precision: priceDec, minMove: Math.pow(10, -priceDec) } });
  series.setData(bars);
  const show = chartEl.clientWidth < 600 ? 60 : chartEl.clientWidth < 1000 ? 100 : 140;
  chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - show), to: bars.length + 6 });
  setStatus('');
  renderQuote(); compute();
  // vela en vivo: se actualiza la vela; al cerrar una, el servidor recalcula (solo con velas cerradas)
  const ps = D.parseSymbolId(r.src);
  try {
    unsub = ps.adapter.subscribeBars(ps.sym, state.tf, bars[bars.length - 1], nb => {
      if(token !== loadToken || !nb || !bars.length) return;
      const lastB = bars[bars.length - 1];
      const b = { time: nb.time, open: +nb.open, high: +nb.high, low: +nb.low, close: +nb.close, volume: +nb.volume || 0 };
      if(b.time < lastB.time) return;
      const before = closedCount(bars, state.tf);
      if(b.time === lastB.time) bars[bars.length - 1] = b; else { bars.push(b); if(bars.length > HIST + 50) bars = bars.slice(-HIST); }
      series.update(b);
      renderQuote();
      if(closedCount(bars, state.tf) !== before) compute();
    });
  } catch(e){ console.warn('[Barreras de Coral] sin tiempo real', e); }
}
// cuando la vela en curso termina por reloj (sin mensaje nuevo todavia) se recalcula igual
setInterval(() => { if(result && !calcBusy && bars.length && closedCount(bars, state.tf) !== result.n) compute(); }, 5000);

/* ------------------------------------------------ tooltip de la senal ------------------------------------------------ */
chart.subscribeCrosshairMove(p => {
  const tip = $('#bcTip');
  if(!result || !p || p.logical == null || !p.point){ tip.hidden = true; return; }
  const i = Math.round(p.logical);
  const s = result.signals.find(x => x.i === i);
  if(!s){ tip.hidden = true; return; }
  const t = s.trade, o = result.opts;
  const res = t.outcome ? OUT_LABEL[t.outcome] : t.tp1At != null ? 'Abierta (ya tocó TP1)' : 'Abierta';
  tip.innerHTML = '<div class="bc-tip-h ' + (s.dir > 0 ? 'is-buy' : 'is-sell') + '">' + (s.dir > 0 ? 'Compra' : 'Venta') + '</div>' +
    '<div>' + esc(fmtDateTime(s.time)) + '</div>' +
    '<div>Entrada <b>' + fmtP(s.entry) + '</b></div>' +
    '<div>Stop <b>' + fmtP(s.stop) + '</b> · TP1 <b>' + fmtP(s.tp1) + '</b> · TP2 <b>' + fmtP(s.tp2) + '</b></div>' +
    '<div class="bc-tip-r">Resultado: <b>' + esc(res) + '</b></div>' +
    (o.beAfterTp1 ? '<div class="bc-dim">Stop a la entrada tras TP1</div>' : '');
  tip.hidden = false;
  const W = chartEl.clientWidth, x = p.point.x;
  tip.style.left = Math.min(Math.max(8, x + 14), W - tip.offsetWidth - 70) + 'px';
  tip.style.top = Math.max(8, Math.min(p.point.y + 14, chartEl.clientHeight - tip.offsetHeight - 30)) + 'px';
});

/* ------------------------------------------------ barra: activos y temporalidades ------------------------------------------------ */
function renderBar(){
  $('#bcAssets').innerHTML = Object.keys(ASSETS).map(k => '<button type="button" role="radio" aria-checked="' + (k === state.asset) + '" data-asset="' + k + '"><i style="background:' + ASSETS[k].dot + '"></i>' + esc(ASSETS[k].name) + '</button>').join('');
  $('#bcTfs').innerHTML = TFS.map(tf => '<button type="button" role="radio" aria-checked="' + (tf === state.tf) + '" data-tf="' + tf + '">' + TF_LABEL[tf] + '</button>').join('');
}
$('#bcAssets').addEventListener('click', e => { const b = e.target.closest('[data-asset]'); if(!b || b.dataset.asset === state.asset) return; state.asset = b.dataset.asset; saveState(); renderBar(); loadChart(); });
$('#bcTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b || b.dataset.tf === state.tf) return; state.tf = b.dataset.tf; saveState(); renderBar(); loadChart(); });

/* ------------------------------------------------ pestañas ------------------------------------------------ */
function setTab(tab){
  state.tab = tab; saveState();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $('#bcChartView').hidden = tab !== 'grafico';
  $('#bcLabView').hidden = tab !== 'lab';
  document.body.dataset.tab = tab;
  if(tab === 'lab'){ renderLab(); loadStudy(); }
}
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));


/* ------------------------------------------------ formulario de ajustes (solo dibujo) ------------------------------------------------ */
function fieldHtml(f){
  const [k, type, label, help, x] = f;
  const info = help ? '<span class="bc-info" tabindex="0" data-help="' + esc(help) + '" aria-label="' + esc(help) + '">i</span>' : '';
  const num = (key, e) => '<input type="number" inputmode="decimal" name="' + key + '" value="' + opts[key] + '"' + (e.min != null ? ' min="' + e.min + '"' : '') + (e.max != null ? ' max="' + e.max + '"' : '') + ' step="' + (e.step || 1) + '">';
  const chk = (key, lab) => '<label class="bc-chk"><input type="checkbox" name="' + key + '"' + (opts[key] ? ' checked' : '') + '><span>' + esc(lab) + '</span></label>';
  const sel = (key, list) => '<select name="' + key + '">' + list.map(([v, l]) => '<option value="' + v + '"' + (opts[key] === v ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>';
  if(type === 'int' || type === 'num') return '<div class="bc-row"><label>' + esc(label) + info + '</label>' + num(k, x || {}) + '</div>';
  if(type === 'chk') return '<div class="bc-row bc-row-chk">' + chk(k, label) + info + '</div>';
  if(type === 'chk2') return '<div class="bc-row bc-row-chk bc-two">' + chk(k, label) + chk(x.pair[0], x.pair[1]) + '</div>';
  if(type === 'chknum') return '<div class="bc-row">' + chk(k, label) + info + num(x.num, x) + '</div>';
  if(type === 'chksel') return '<div class="bc-row">' + chk(k, label) + sel(x.sel, x.opts) + '</div>';
  if(type === 'sel') return '<div class="bc-row"><label>' + esc(label) + '</label>' + sel(k, x.opts) + '</div>';
  if(type === 'colors') return '<div class="bc-colors">' + x.list.map(([ck, cl]) => '<label class="bc-color"><span>' + esc(cl) + '</span><input type="color" name="' + ck + '" value="' + esc(opts[ck]) + '"></label>').join('') + '</div>';
  return '';
}
function renderForm(){
  $('#bcForm').innerHTML = FORM.map(([n, title, fields]) => '<fieldset><legend><span>' + n + '</span>' + esc(title) + '</legend>' + fields.map(fieldHtml).join('') + '</fieldset>').join('') +
    '<p class="bc-dim bc-form-note">La forma de calcular las zonas y las señales la define SkillCash para cada activo y temporalidad.</p>';
}
function readForm(e){
  const el = e.target; if(!el || !el.name || !(el.name in opts)) return;
  const k = el.name, d = VIS_DEFAULTS[k];
  if(typeof d === 'boolean') opts[k] = el.checked;
  else if(typeof d === 'number'){
    let v = parseFloat(String(el.value).replace(',', '.'));
    if(!isFinite(v)) return;
    if(el.min !== '' && v < +el.min) v = +el.min;
    if(el.max !== '' && v > +el.max) v = +el.max;
    opts[k] = v;
  } else opts[k] = el.value;
  saveOpts(); redraw();
}
$('#bcForm').addEventListener('input', readForm);
$('#bcForm').addEventListener('change', readForm);
$('#bcForm').addEventListener('submit', e => e.preventDefault());
function openSettings(open){
  $('#bcSettings').hidden = !open; $('#bcScrim').hidden = !open;
  $('#bcSettingsBtn').setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('bc-drawer-open', open);
}
$('#bcSettingsBtn').addEventListener('click', () => openSettings($('#bcSettings').hidden));
$('#bcSettingsClose').addEventListener('click', () => openSettings(false));
$('#bcSettingsOk').addEventListener('click', () => openSettings(false));
$('#bcScrim').addEventListener('click', () => openSettings(false));
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !$('#bcSettings').hidden) openSettings(false); });
$('#bcReset').addEventListener('click', () => { opts = Object.assign({}, VIS_DEFAULTS); saveOpts(); renderForm(); redraw(); });

/* ------------------------------------------------ Laboratorio ------------------------------------------------ */
/* Dos partes: (1) el estudio largo de SkillCash (toda la historia disponible, con comisiones; lo manda el servidor) y
   (2) la prueba rapida: el servidor calcula las ultimas 5.000 velas de cada activo y temporalidad. */
let lab = null, labRunning = false, study = null, studyLoading = false;
try { const l = JSON.parse(localStorage.getItem(STORE_LAB) || 'null'); if(l && l.cells) lab = l; } catch(e){}
function saveLab(){ try { localStorage.setItem(STORE_LAB, JSON.stringify(lab)); } catch(e){} }
async function loadStudy(){
  if(study || studyLoading) return;
  studyLoading = true;
  try { const r = await api('/estudio'); if(r && r.ok){ study = r; renderStudy(); } }
  catch(e){ if(e.code !== 'sesion') failed('servidor', 'El servidor no entregó el estudio del Laboratorio: ' + String(e.message || e)); }
  studyLoading = false;
}
function renderStudy(){
  const el = $('#bcStudy'); if(!el) return;
  const es = study && study.estudio;
  if(!es || !es.at){ el.hidden = true; return; }
  el.hidden = false;
  let html = '<div class="bc-study-head"><h3>Estudio completo de SkillCash</h3><span class="bc-dim">' + esc(es.periodo || '') + '</span></div>';
  if(es.resumen) html += '<p class="bc-study-sum">' + es.resumen + '</p>';
  html += '<div class="bc-lab-grid-wrap"><table class="bc-lab-grid bc-study-grid"><thead><tr><th></th>' + Object.keys(ASSETS).map(a => '<th><i style="background:' + ASSETS[a].dot + '"></i>' + esc(ASSETS[a].name) + '</th>').join('') + '</tr></thead><tbody>';
  TFS.forEach(tf => {
    html += '<tr><th>' + TF_LABEL[tf] + '</th>';
    Object.keys(ASSETS).forEach(a => {
      const c = es.cells && es.cells[a + '|' + tf];
      if(!c){ html += '<td class="bc-cell bc-cell-na">–</td>'; return; }
      html += '<td class="bc-cell' + (c.ok ? ' is-top' : '') + '" style="--heat:' + heat(c.ok ? c.r : Math.min(0, c.r)) + '">' +
        '<b class="' + (c.ok ? 'is-buy' : 'is-sell') + '">' + (c.ok ? '✓ ' : '✗ ') + fmtR(c.r) + '</b>' +
        '<span>' + esc(c.txt || '') + '</span><small>' + (c.n ? fmtInt(c.n) + ' op.' : '') + '</small></td>';
    });
    html += '</tr>';
  });
  html += '</tbody></table></div>';
  if(es.nota) html += '<p class="bc-dim bc-det-note">' + es.nota + '</p>';
  el.innerHTML = html;
}
async function runLab(){
  if(labRunning) return;
  labRunning = true;
  const btn = $('#bcLabRun'); btn.disabled = true; btn.textContent = 'Probando…';
  const prog = $('#bcLabProgress'); prog.hidden = false;
  const jobs = []; Object.keys(ASSETS).forEach(a => TFS.forEach(tf => jobs.push([a, tf])));
  const cells = {}; let done = 0, bad = 0;
  const step = (msg) => { $('#bcLabBar').style.width = Math.round(done / jobs.length * 100) + '%'; $('#bcLabMsg').textContent = msg; };
  for(const [a, tf] of jobs){
    step('Probando ' + ASSETS[a].name + ' ' + TF_LABEL[tf] + '… (' + (done + 1) + ' de ' + jobs.length + ')');
    try {
      const c = await loadBars(a, tf, false), n = closedCount(c.bars, tf), bs = c.bars.slice(0, n);
      const r = await api('/calc', { asset: a, tf, bars: packBars(bs), lab: true });
      if(!r || !r.ok) throw new Error(r && r.error || 'sin respuesta');
      cells[a + '|' + tf] = Object.assign({ asset: a, tf, bars: bs.length, from: bs[0].time, to: bs[bs.length - 1].time, tp1R: r.tp1R, tp2R: r.tp2R, rec: r.rec, mode: r.mode }, r.cell);
      worked('servidor', 'el servidor de Barreras de Coral volvió a responder.');
    } catch(e){ bad++; if(e.code === 'sesion') break; }
    done++;
    lab = { at: Date.now(), cells, partial: done < jobs.length };
    renderLab();
    await new Promise(r => setTimeout(r, 30));
  }
  if(bad >= 3) failed('servidor', 'El Laboratorio no pudo calcular ' + bad + ' de ' + jobs.length + ' combinaciones.');
  step(bad ? 'Listo. ' + bad + ' combinaciones no se pudieron calcular.' : 'Listo.');
  lab.partial = false; saveLab(); renderLab();
  btn.disabled = false; btn.textContent = 'Volver a probar';
  labRunning = false;
  setTimeout(() => { if(!labRunning) prog.hidden = true; }, 2500);
}
$('#bcLabRun').addEventListener('click', runLab);
$('#bcExitMode').value = state.exit;
$('#bcExitMode').addEventListener('change', e => { state.exit = e.target.value; saveState(); renderLab(); });
const MIN_N = 100; // con menos operaciones el resultado puede ser suerte
const scoreOf = c => c && c.e ? c.e[state.exit] : null;
function heat(v){
  if(v == null) return 'transparent';
  const k = Math.max(-1, Math.min(1, v / 0.25));
  return k >= 0 ? 'rgba(0,229,160,' + (0.08 + k * 0.32).toFixed(3) + ')' : 'rgba(255,46,99,' + (0.08 - k * 0.32).toFixed(3) + ')';
}
function renderLab(){
  renderStudy();
  const grid = $('#bcLabGrid'), best = $('#bcLabBest'), det = $('#bcLabDetail');
  if(!lab || !lab.cells || !Object.keys(lab.cells).length){
    grid.innerHTML = '<tbody><tr><td class="bc-lab-empty">Toca <b>Probar todo</b> para medir el indicador en las últimas 5.000 velas de Bitcoin, Ethereum y oro, en todas las temporalidades (' + TFS.map(t => TF_LABEL[t]).join(', ') + ').</td></tr></tbody>';
    best.hidden = true; det.hidden = true; return;
  }
  $('#bcLabRun').textContent = labRunning ? 'Probando…' : 'Volver a probar';
  let top = null;
  Object.values(lab.cells).forEach(c => { const v = scoreOf(c); if(v != null && c.e.n >= MIN_N && (!top || v > scoreOf(top))) top = c; });
  const modeTxt = MODE_TXT[state.exit];
  if(top){
    best.hidden = false;
    const v = scoreOf(top);
    best.className = 'bc-lab-best ' + (v > 0 ? 'is-good' : 'is-bad');
    best.innerHTML = (v > 0 ? '🏆 Mejor en las últimas 5.000 velas: ' : '⚠️ Ninguna combinación da ganancia en las últimas 5.000 velas; la menos mala: ') + '<b>' + esc(ASSETS[top.asset].name) + ' ' + TF_LABEL[top.tf] + '</b> · ' +
      '<b class="' + (v > 0 ? 'is-buy' : 'is-sell') + '">' + fmtR(v) + '</b> por operación ' + modeTxt + ' (' + fmtInt(top.e.n) + ' operaciones).';
  } else { best.hidden = true; }
  let html = '<thead><tr><th></th>' + Object.keys(ASSETS).map(a => '<th><i style="background:' + ASSETS[a].dot + '"></i>' + esc(ASSETS[a].name) + '</th>').join('') + '</tr></thead><tbody>';
  TFS.forEach(tf => {
    html += '<tr><th>' + TF_LABEL[tf] + '</th>';
    Object.keys(ASSETS).forEach(a => {
      const key = a + '|' + tf, c = lab.cells[key];
      if(!c){ html += '<td class="bc-cell bc-cell-na">' + (lab.partial ? '…' : 'sin datos') + '</td>'; return; }
      const v = scoreOf(c), few = c.e.n < MIN_N, sel = state.labSel === key, isTop = top && top === c;
      html += '<td class="bc-cell' + (few ? ' is-few' : '') + (sel ? ' is-sel' : '') + (isTop ? ' is-top' : '') + '" data-cell="' + key + '" tabindex="0" style="--heat:' + heat(few ? null : v) + '">' +
        '<b class="' + (v > 0 ? 'is-buy' : v < 0 ? 'is-sell' : '') + '">' + fmtR(v) + '</b>' +
        '<span>TP1 ' + pct(c.st.tp1Rate) + ' · TP2 ' + pct(c.st.tp2Rate) + '</span>' +
        '<small>' + fmtInt(c.e.n) + ' op.' + (few ? ' · muestra chica' : '') + '</small></td>';
    });
    html += '</tr>';
  });
  html += '</tbody>';
  grid.innerHTML = html;
  const sel = state.labSel && lab.cells[state.labSel];
  if(!sel){ det.hidden = true; return; }
  det.hidden = false;
  const b1 = baseline(sel.tp1R || 1), b2 = baseline(sel.tp2R || 2);
  const rowOf = (name, x) => '<tr><th>' + name + '</th><td>' + fmtInt(x.st.signals) + '</td><td>' + fmtInt(x.e.n) + '</td><td>' + pct(x.st.tp1Rate) + '</td><td>' + pct(x.st.tp2Rate) + '</td>' +
    ['tp1', 'half', 'tp2'].map(m => '<td class="' + (x.e[m] > 0 ? 'is-buy' : x.e[m] < 0 ? 'is-sell' : '') + (m === state.exit ? ' is-mode' : '') + '">' + fmtR(x.e[m]) + '</td>').join('') + '</tr>';
  det.innerHTML = '<div class="bc-det-head"><h3>' + esc(ASSETS[sel.asset].name) + ' ' + TF_LABEL[sel.tf] + '</h3>' +
    '<span class="bc-dim">' + fmtInt(sel.bars) + ' velas · ' + esc(fmtDate(sel.from)) + ' → ' + esc(fmtDate(sel.to)) + '</span>' +
    '<button type="button" class="bc-btn" data-goto="' + sel.asset + '|' + sel.tf + '">Ver en el gráfico →</button></div>' +
    '<div class="bc-det-table"><table><thead><tr><th></th><th>Señales</th><th>Cerradas</th><th>Acierto TP1</th><th>Acierto TP2</th><th>Todo TP1</th><th>Mitad y mitad</th><th>Todo TP2</th></tr></thead><tbody>' +
    rowOf('<b>Todas</b>', { st: sel.st, e: sel.e }) +
    (sel.byDir[1].st.signals ? rowOf('Solo compras', sel.byDir[1]) : '') + (sel.byDir[-1].st.signals ? rowOf('Solo ventas', sel.byDir[-1]) : '') +
    '<tr class="bc-base"><th>Al azar</th><td></td><td></td><td>' + pct(b1) + '</td><td>' + pct(b2) + '</td><td>±0,00 R</td><td>±0,00 R</td><td>±0,00 R</td></tr>' +
    '</tbody></table></div>';
}
$('#bcLabGrid').addEventListener('click', e => { const c = e.target.closest('[data-cell]'); if(!c) return; state.labSel = c.dataset.cell; saveState(); renderLab(); $('#bcLabDetail').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
$('#bcLabGrid').addEventListener('keydown', e => { if(e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('[data-cell]'); if(!c) return; e.preventDefault(); c.click(); });
$('#bcLabDetail').addEventListener('click', e => {
  const b = e.target.closest('[data-goto]'); if(!b) return;
  const [a, tf] = b.dataset.goto.split('|');
  state.asset = a; state.tf = tf; saveState(); renderBar(); setTab('grafico'); loadChart();
});

/* ------------------------------------------------ inicio ------------------------------------------------ */
renderBar(); renderForm();
setTab(state.tab === 'lab' ? 'lab' : 'grafico');
loadChart();
window.BC = { get bars(){ return bars; }, get result(){ return result; }, get opts(){ return opts; }, get lab(){ return lab; }, runLab, loadChart, chart }; // para depurar
})();
