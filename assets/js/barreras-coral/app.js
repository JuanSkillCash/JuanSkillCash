/* Barreras de Coral - PAGINA (dic-2026). Desde el 16-dic-2026 (pedido de Juan) SOLO ETH 8H, en pruebas: zonas +
   las operaciones que el servidor devuelve ya resueltas con la forma de operar de Juan (12x, 1/4 en +20/+30/+40/+50 %
   del margen, stop a la entrada tras +20 %, maximo 15 velas). El calculo lo hace el servidor de SkillCash con la
   sesion de quien tiene acceso; esta pagina trae las velas, manda las cerradas y solo dibuja lo que vuelve.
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
  eth: { name: 'Ethereum', short: 'ETH', ids: ['BINANCE:ETHUSDT', 'HL:ETHUSDC.P'], dot: '#8c8cff' },
};
const TFS = ['8h'];
const TF_LABEL = { '8h': '8H' };
const HIST = 5000;
const TXT_PX = { tiny: 9, small: 11, normal: 13, large: 16 };
const STORE_OPTS = 'skc-bc-dibujo-v2', STORE_STATE = 'skc-bc-estado-v1';
try { ['skc-bc-ajustes-v1', 'skc-bc-lab-v1', 'skc-bc-lab-v2'].forEach(k => localStorage.removeItem(k)); } catch(e){}

/* ------------------------------------------------ ajustes (solo dibujo) ------------------------------------------------ */
const VIS_DEFAULTS = {
  zoneSize: 'tiny', keepFinished: false, showZones: true, showTrades: true, showPast: true,
  cBuy: '#00e5a0', cSell: '#ff2e63', cDone: '#787b86', cTp: '#00e5a0', cStop: '#ff2e63', cEntry: '#c0c0c0',
  zoneTransp: 82,
};
const FORM = [
  ['1', 'Qué se dibuja', [
    ['showZones', 'chk', 'Zonas'],
    ['keepFinished', 'chk', 'Conservar las zonas terminadas (en gris)'],
    ['showTrades', 'chk', 'Operaciones (entrada, stop y cierres)'],
    ['showPast', 'chk', 'Mostrar también las operaciones ya cerradas'],
  ]],
  ['2', 'Estilo', [
    ['zoneSize', 'sel', 'Tamaño del texto de las zonas', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['colors', 'colors', 'Colores', '', { list: [['cBuy', 'Soporte / compra'], ['cSell', 'Resistencia / venta'], ['cDone', 'Terminada'], ['cTp', 'Cierres'], ['cStop', 'Stop'], ['cEntry', 'Entrada']] }],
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

let state = { asset: 'eth', tf: '8h' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE_STATE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'eth';
if(!TFS.includes(state.tf)) state.tf = '8h';
const saveState = () => { try { localStorage.setItem(STORE_STATE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ utilidades ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function decimalsFor(p){ return p >= 1000 ? 2 : p >= 10 ? 2 : p >= 1 ? 3 : 5; }
let priceDec = 2;
const fmtP = v => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: priceDec, maximumFractionDigits: priceDec });
const fmtInt = v => Number(v).toLocaleString('es');
const pad = n => String(n).padStart(2, '0');
const fmtDate = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' }); };
const fmtDateTime = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
function rgba(hex, a){
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if(!m) return hex;
  const n = parseInt(m[1], 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}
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

/* lo que devuelve el servidor, en la forma que usa el dibujo: zonas + operaciones ya resueltas */
function shapeResult(srv){
  const zones = (srv.zones || []).map(z => ({ type: z.type === 'd' ? 'demand' : 'supply', count: z.n, bot: z.bot, top: z.top, startAt: z.a, endAt: z.b,
    state: z.b != null ? 'finished' : 'active', role: z.role, flipped: !!z.fl }));
  const trades = (srv.trades || []).filter(t => t && t.lv && t.lv.length === 4);
  return { opts: Object.assign({}, opts), zones, trades, resumen: srv.resumen || null, estudio: srv.estudio || null, lev: srv.lev || 12, cap: srv.cap || 15, n: srv.n };
}
const fmtPct = (v, d) => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }) + ' %';
const HOW = { stop: 'stop', liquidacion: 'liquidación', entrada: 'stop en la entrada', objetivos: 'los 4 cierres', tiempo: 'cierre a las 15 velas' };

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


/* Capa de dibujo (primitiva de la serie): solo las zonas. Se dibuja en el mismo cuadro que las velas, asi se mueve
   junto con el grafico sin desfases. */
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
      const zfs = TXT_PX[o.zoneSize] || 9;
      c.save();
      c.lineJoin = 'round';
      /* zonas */
      if(o.showZones) result.zones.forEach(z => {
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
      /* operaciones: marca en la vela de la senal + lineas de entrada, stop y los 4 cierres hasta donde termino */
      if(o.showTrades) result.trades.forEach(t => {
        if(!t.open && !o.showPast) return;
        const endI = t.open ? last + Math.max(1, t.quedan) : t.end;
        if(endI < lo || t.i > hi) return;
        const bar = bars[t.i]; if(!bar) return;
        const x1 = xOf(t.i), x2 = xOf(Math.min(endI, last)) ?? null;
        if(x1 == null) return;
        const xe = t.open ? Math.min(W, (xOf(last) ?? x1) + sp * Math.max(1, t.quedan)) : (x2 == null ? x1 : x2);
        const buy = t.d > 0, col = buy ? o.cBuy : o.cSell;
        // marca
        const ym = yOf(buy ? bar.low : bar.high);
        if(ym != null){
          const s2 = Math.max(4, Math.min(7, sp * 0.45)), yy = buy ? ym + 6 : ym - 6;
          c.fillStyle = col; c.beginPath();
          if(buy){ c.moveTo(x1, yy); c.lineTo(x1 - s2, yy + s2 * 1.4); c.lineTo(x1 + s2, yy + s2 * 1.4); }
          else { c.moveTo(x1, yy); c.lineTo(x1 - s2, yy - s2 * 1.4); c.lineTo(x1 + s2, yy - s2 * 1.4); }
          c.closePath(); c.fill();
        }
        if(xe - x1 < 2) return;
        const seg = (p, color, w, dash, alpha) => { const y = yOf(p); if(y == null) return null;
          c.strokeStyle = rgba(color, alpha); c.lineWidth = w; c.setLineDash(dash || []);
          c.beginPath(); c.moveTo(x1, Math.round(y) + 0.5); c.lineTo(xe, Math.round(y) + 0.5); c.stroke(); c.setLineDash([]); return y; };
        const a = t.open ? 1 : 0.55;
        const ye = seg(t.e, o.cEntry, 1, [], 0.9 * a);
        const ys = seg(t.st, o.cStop, 1.2, [], 0.9 * a);
        const yl = t.lv.map((p, k) => seg(p, o.cTp, 1, k < t.tps ? [] : [4, 3], (k < t.tps ? 0.95 : 0.6) * a));
        // zona de riesgo y de objetivo (muy suave)
        if(ye != null && ys != null){ c.fillStyle = rgba(o.cStop, 0.07 * a); c.fillRect(x1, Math.min(ye, ys), xe - x1, Math.abs(ys - ye)); }
        if(ye != null && yl[3] != null){ c.fillStyle = rgba(o.cTp, 0.06 * a); c.fillRect(x1, Math.min(ye, yl[3]), xe - x1, Math.abs(yl[3] - ye)); }
        c.font = '500 10px "Space Grotesk", system-ui, sans-serif'; c.textBaseline = 'middle';
        if(t.open || xe - x1 > 70){
          c.textAlign = 'left';
          const lab = (y, txt, color) => { if(y == null) return; c.fillStyle = rgba(color, 0.95); c.fillText(txt, xe + 4, y); };
          if(t.open){
            lab(ye, 'Entrada', o.cEntry); lab(ys, t.be ? 'Stop (ya en la entrada)' : 'Stop', o.cStop);
            ['+20 %', '+30 %', '+40 %', '+50 %'].forEach((txt, k) => lab(yl[k], txt + (k < t.tps ? ' ✓' : ''), o.cTp));
          }
        }
        if(!t.open && t.pnl != null){
          const yr = t.pnl >= 0 ? (yl[Math.max(0, t.tps - 1)] ?? ye) : ys;
          if(yr != null){ c.textAlign = 'center'; c.fillStyle = t.pnl >= 0 ? o.cTp : o.cStop; c.textBaseline = t.d > 0 === t.pnl >= 0 ? 'bottom' : 'top';
            c.fillText(fmtPct(t.pnl), (x1 + xe) / 2, t.d > 0 === t.pnl >= 0 ? yr - 3 : yr + 3); }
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


/* ------------------------------------------------ calculo (en el servidor) ------------------------------------------------ */
let calcToken = 0, calcBusy = false;
async function compute(){
  if(!bars.length){ result = null; layer.refresh(); renderFoot(); return; }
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
  result = shapeResult(srv);
  layer.refresh();
  renderFoot();
}
let retryTimer = 0;
/* ficha de una operacion: al pasar el mouse (o tocar, en celular) sobre ella */
const tipEl = (() => { const d = document.createElement('div'); d.className = 'bc-tip'; d.id = 'bcTip'; d.hidden = true; $('.bc-chart-wrap').appendChild(d); return d; })();
function tradeAt(idx){
  if(!result || !opts.showTrades || idx == null) return null;
  const last = bars.length - 1; let best = null;
  result.trades.forEach(t => { if(!t.open && !opts.showPast) return; const end = t.open ? last + Math.max(1, t.quedan) : t.end; if(idx >= t.i && idx <= end) best = t; });
  return best;
}
function tradeHtml(t){
  const lev = result.lev || 12, buy = t.d > 0, liqPct = (100 / lev - 0.4);
  const when = bars[t.i] ? fmtDateTime(bars[t.i].time) : '';
  const row = (k, v) => '<div class="bc-tip-r"><span>' + k + '</span><span>' + v + '</span></div>';
  let h = '<div class="bc-tip-h ' + (buy ? 'is-buy' : 'is-sell') + '">' + (buy ? '▲ Compra' : '▼ Venta') + ' · ' + esc(when) + (t.open ? ' · ABIERTA' : '') + '</div>';
  h += row('Apalancamiento', '<b>' + lev + 'x</b>');
  h += row('Entrada', '<b>' + fmtP(t.e) + '</b>');
  h += row('Stop', '<b class="is-sell">' + fmtP(t.st) + '</b> (' + fmtPct(t.spct, 2) + ' del precio = −' + Math.round(t.spct * lev) + ' % del margen)');
  if(t.rec) h += '<div class="bc-tip-n">El stop del indicador estaba en ' + fmtP(t.sto) + ' (' + fmtPct(t.sopct, 2) + '): no cabía a ' + lev + 'x, se puso en 80 ÷ ' + lev + ' = ' + fmtPct(80 / lev, 2) + '. La liquidación queda a ~' + fmtPct(liqPct, 1) + '.</div>';
  h += row('Cierres (1/4 c/u)', t.lv.map((p, k) => '+' + (20 + 10 * k) + ' %: <b class="is-buy">' + fmtP(p) + '</b>' + (k < t.tps ? ' ✓' : '')).join('<br>'));
  h += row('Stop a la entrada', t.be ? 'sí (tocó +20 %)' : 'todavía no');
  if(t.open) h += row('Va', '<b class="' + (t.vivo >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtPct(t.vivo) + '</b> del margen · quedan ' + t.quedan + ' velas');
  else h += row('Terminó por', esc(HOW[t.how] || t.how) + ' · <b class="' + (t.pnl >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtPct(t.pnl) + '</b> del margen');
  return h + '<div class="bc-tip-n">Resultado con comisión 0,05 % por lado (≈ ' + (2 * 0.05 * lev).toLocaleString('es', { maximumFractionDigits: 1 }) + ' % del margen), sin funding.</div>';
}
let tipPinned = false;
function showTip(param, pin){
  const t = param && param.point ? tradeAt(param.logical != null ? Math.round(param.logical) : null) : null;
  if(!t){ if(pin || !tipPinned){ tipEl.hidden = true; tipPinned = false; } return; }
  if(pin) tipPinned = true; else if(tipPinned) return;
  tipEl.innerHTML = tradeHtml(t); tipEl.hidden = false;
  const W = chartEl.clientWidth, H = chartEl.clientHeight, w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  let x = param.point.x + 16, y = param.point.y + 12;
  if(x + w > W - 60) x = Math.max(6, param.point.x - w - 16);
  if(x + w > W) x = Math.max(4, (W - w) / 2);
  if(y + h > H - 6) y = Math.max(6, H - h - 6);
  tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px';
}
chart.subscribeCrosshairMove(param => showTip(param, false));
chart.subscribeClick(param => showTip(param, true)); // tocar (celular) o hacer clic: la ficha queda fija; tocar fuera la cierra
function redraw(){ if(result) result.opts = Object.assign({}, opts); layer.refresh(); }
function renderFoot(){
  const el = $('#bcFoot'); if(!current){ el.textContent = ''; return; }
  const parts = [];
  if(bars.length) parts.push('<span>' + fmtInt(bars.length) + ' velas · desde ' + esc(fmtDate(bars[0].time)) + '</span>');
  if(result){
    const r = result.resumen && result.resumen.todo;
    if(r && r.n) parts.push('<span>En estas velas: ' + fmtInt(r.n) + ' operaciones · tocaron +20 %: ' + r.aciertos + ' % · promedio <b class="' + (r.media >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtPct(r.media) + '</b> del margen por operación</span>');
  }
  if(calcBusy) parts.push('<span class="bc-dim">Calculando…</span>');
  parts.push('<span class="bc-dim">' + (result ? result.lev : 12) + 'x · comisión 0,05 % por lado incluida, sin funding · solo velas cerradas: no se repinta.</span>');
  el.innerHTML = parts.join('');
  renderTrade();
}
function renderTrade(){
  const el = $('#bcTrade'); if(!el) return;
  if(!result){ el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  const t = result.trades.find(x => x.open), es = result.estudio;
  let h = '';
  if(t){
    const buy = t.d > 0;
    h += '<div class="bc-trade-h"><b class="' + (buy ? 'is-buy' : 'is-sell') + '">' + (buy ? '▲ Compra abierta' : '▼ Venta abierta') + '</b>' +
      '<span>' + (t.vivo != null ? 'va <b class="' + (t.vivo >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtPct(t.vivo) + '</b> del margen · ' : '') + 'quedan ' + t.quedan + ' velas</span></div>' +
      '<div class="bc-trade-g"><span>Apalancamiento <b>' + (result.lev || 12) + 'x</b></span><span>Entrada <b>' + fmtP(t.e) + '</b></span><span>Stop <b class="is-sell">' + fmtP(t.st) + '</b> (' + fmtPct(t.spct, 2) + ')' + (t.be ? ' · ya en la entrada' : '') + '</span>' +
      t.lv.map((p, k) => '<span>+' + (20 + 10 * k) + ' % <b class="is-buy">' + fmtP(p) + '</b>' + (k < t.tps ? ' ✓' : '') + '</span>').join('') + '</div>';
  } else {
    h += '<div class="bc-trade-h"><b>Sin operación abierta</b><span>Esperando la próxima ruptura de una zona (se revisa al cerrar cada vela de 8H).</span></div>';
    const lastT = result.trades.filter(x => !x.open).slice(-1)[0];
    if(lastT) h += '<div class="bc-trade-g"><span>Toca una operación del gráfico para ver su stop, cierres y resultado. Última: ' + (lastT.d > 0 ? 'compra' : 'venta') + ' del ' + esc(fmtDateTime(bars[lastT.i] ? bars[lastT.i].time : 0)) + ' · terminó por ' + esc(HOW[lastT.how] || lastT.how) + ' · <b class="' + (lastT.pnl >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtPct(lastT.pnl) + '</b></span></div>';
  }
  if(es) h += '<div class="bc-trade-n">🚧 En pruebas. En la comprobación 2023-2026 (años que no se usaron para elegir los ajustes) dio <b>' + fmtPct(es.margen) + '</b> del margen por operación en ' + es.ops + ' operaciones; ' + es.aciertos + ' % tocaron +20 %. Todavía no está demostrado: no es una recomendación de inversión.</div>';
  el.innerHTML = h;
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
  bars = []; result = null; current = null; series.setData([]); layer.refresh(); renderFoot(); renderQuote();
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

/* ------------------------------------------------ barra: activos y temporalidades ------------------------------------------------ */
function renderBar(){
  $('#bcAssets').innerHTML = Object.keys(ASSETS).map(k => '<button type="button" role="radio" aria-checked="' + (k === state.asset) + '" data-asset="' + k + '"><i style="background:' + ASSETS[k].dot + '"></i>' + esc(ASSETS[k].name) + '</button>').join('');
  $('#bcTfs').innerHTML = TFS.map(tf => '<button type="button" role="radio" aria-checked="' + (tf === state.tf) + '" data-tf="' + tf + '">' + TF_LABEL[tf] + '</button>').join('');
}
$('#bcAssets').addEventListener('click', e => { const b = e.target.closest('[data-asset]'); if(!b || b.dataset.asset === state.asset) return; state.asset = b.dataset.asset; saveState(); renderBar(); loadChart(); });
$('#bcTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b || b.dataset.tf === state.tf) return; state.tf = b.dataset.tf; saveState(); renderBar(); loadChart(); });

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
    '<p class="bc-dim bc-form-note">La forma de calcular las zonas la define SkillCash para cada activo y temporalidad.</p>';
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

/* ------------------------------------------------ inicio ------------------------------------------------ */
renderBar(); renderForm();
loadChart();
window.BC = { get bars(){ return bars; }, get result(){ return result; }, get opts(){ return opts; }, loadChart, chart }; // para depurar
})();
