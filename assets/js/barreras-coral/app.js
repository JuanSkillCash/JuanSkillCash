/* Barreras de Coral - PAGINA (dic-2026). Solo ZONAS (decision de Juan, 15-dic-2026): sin senales de compra/venta,
   sin stop/objetivos, sin panel de resultados y sin Laboratorio. El calculo lo hace el servidor de SkillCash con la
   sesion de quien tiene acceso; esta pagina trae las velas, manda las cerradas y pinta solo las zonas que vuelven.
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
const TXT_PX = { tiny: 9, small: 11, normal: 13, large: 16 };
const STORE_OPTS = 'skc-bc-dibujo-v2', STORE_STATE = 'skc-bc-estado-v1';
try { ['skc-bc-ajustes-v1', 'skc-bc-lab-v1', 'skc-bc-lab-v2'].forEach(k => localStorage.removeItem(k)); } catch(e){}

/* ------------------------------------------------ ajustes (solo dibujo) ------------------------------------------------ */
const VIS_DEFAULTS = {
  zoneSize: 'tiny', keepFinished: false,
  cBuy: '#00e5a0', cSell: '#ff2e63', cDone: '#787b86',
  zoneTransp: 82,
};
const FORM = [
  ['1', 'Qué se dibuja', [
    ['keepFinished', 'chk', 'Conservar las zonas terminadas (en gris)'],
  ]],
  ['2', 'Estilo', [
    ['zoneSize', 'sel', 'Tamaño del texto de las zonas', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['colors', 'colors', 'Colores', '', { list: [['cBuy', 'Soporte (demanda)'], ['cSell', 'Resistencia (oferta)'], ['cDone', 'Terminada']] }],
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

let state = { asset: 'btc', tf: '12h' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE_STATE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS.includes(state.tf)) state.tf = '12h';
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

/* lo que devuelve el servidor, en la forma que usa el dibujo: SOLO las zonas */
function shapeResult(srv){
  const zones = (srv.zones || []).map(z => ({ type: z.type === 'd' ? 'demand' : 'supply', count: z.n, bot: z.bot, top: z.top, startAt: z.a, endAt: z.b,
    state: z.b != null ? 'finished' : 'active', role: z.role, flipped: !!z.fl }));
  return { opts: Object.assign({}, opts), zones, n: srv.n };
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
function redraw(){ if(result) result.opts = Object.assign({}, opts); layer.refresh(); }
function renderFoot(){
  const el = $('#bcFoot'); if(!current){ el.textContent = ''; return; }
  const parts = [];
  if(bars.length) parts.push('<span>' + fmtInt(bars.length) + ' velas · desde ' + esc(fmtDate(bars[0].time)) + '</span>');
  if(result) parts.push('<span>' + fmtInt(result.zones.filter(z => z.state === 'active').length) + ' zonas activas</span>');
  if(calcBusy) parts.push('<span class="bc-dim">Calculando…</span>');
  parts.push('<span class="bc-dim">Zonas calculadas solo con velas cerradas: no se repintan.</span>');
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
