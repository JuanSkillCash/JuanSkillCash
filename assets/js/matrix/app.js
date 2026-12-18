/* MATRIX - PAGINA (dic-2026). Herramienta 11 de La Guarida: indicador con planes de operacion (entrada, stop y 3 objetivos)
   + probador de resultados + mapa de donde funciona. Solo DIBUJA: las señales, los planes y los resultados los calcula el
   servidor de SkillCash con la sesion de quien tiene acceso. La pagina trae las velas de Binance, se las manda al servidor
   una vez y pinta lo que vuelve.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts;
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

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', sym: 'BTCUSDT', start: Date.UTC(2017, 7, 17) },
  eth: { name: 'Ethereum', short: 'ETH', sym: 'ETHUSDT', start: Date.UTC(2017, 7, 17) },
  sol: { name: 'Solana', short: 'SOL', sym: 'SOLUSDT', start: Date.UTC(2020, 7, 11) },
  hype: { name: 'Hyperliquid', short: 'HYPE', sym: 'HYPEUSDT', start: Date.UTC(2025, 4, 30), fut: true },
  oro: { name: 'Oro', short: 'Oro (PAXG)', sym: 'PAXGUSDT', start: Date.UTC(2020, 8, 1) },
};
const TFS = { '1m': [60, '1 minuto'], '3m': [180, '3 minutos'], '5m': [300, '5 minutos'], '15m': [900, '15 minutos'], '30m': [1800, '30 minutos'],
  '1h': [3600, '1 hora'], '2h': [7200, '2 horas'], '4h': [14400, '4 horas'], '6h': [21600, '6 horas'], '8h': [28800, '8 horas'], '12h': [43200, '12 horas'],
  '1d': [86400, '1 día'], '3d': [259200, '3 días'], '1w': [604800, '1 semana'] };
const TF_LBL = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '6h': '6H', '8h': '8H', '12h': '12H', '1d': '1D', '3d': '3D', '1w': '1S' };
const MAXB = 50000; // velas que se bajan como máximo (en 1 minuto son ~35 días; de 2H para arriba, todo el historial)
const DIRS = { LS: 'Compras y ventas', L: 'Solo compras', S: 'Solo ventas' };
const STORE = 'skc-matrix-estado-v1';
const state = { asset: 'btc', tf: '15m', dirs: 'LS', fuentes: 'def', salida: 'nube', obj: 'grilla', stop: 'estructura', be: '1', filtro: '0',
  tab: 'indicador', hold: true, ver: '2', tablero: !(window.matchMedia && matchMedia('(max-width:720px)').matches), vwap: false, omit: false }; // en celular el tablero empieza cerrado
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS[state.tf]) state.tf = '15m';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let result = null, mapa = null;
const NAME = k => result && result.nombres && result.nombres[k] ? result.nombres[k] : [k.toUpperCase(), k, ''];

/* colores (los de la captura: entrada celeste, stop rojo, objetivos verdes; velas de convicción en 7 niveles) */
const C_E = '#2fd4ff', C_S = '#ff3d71', C_T = '#38ff8b';
const TIER = { 3: '#39ff14', 2: '#00e676', 1: '#00e5ff', 0: '#5f6b8c', '-1': '#b388ff', '-2': '#ff2e8a', '-3': '#ff1744' };

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => v == null || !isFinite(v) ? '–' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sMoney = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + '$' + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sPct = (v, d) => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v * 100); d = d == null ? (a >= 100 ? 0 : 1) : d;
  return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d) + ' %'; };
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : nf(v * 100, d) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const pf = v => v == null ? '–' : v >= 99 ? '∞' : nf(v, 2);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const fdt = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit' }) + (TFS[state.tf][0] < 86400 ? ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') : ''); };
const dur = v => { const s = v * TFS[state.tf][0]; if(s < 3600) return nf(s / 60) + ' min'; if(s < 172800) return nf(s / 3600, s < 36000 ? 1 : 0) + ' h'; const d = s / 86400; return nf(d, d < 10 ? 1 : 0) + ' días'; };
const priceFmt = v => v == null || !isFinite(v) ? '–' : nf(v, v >= 1000 ? 0 : v >= 10 ? 2 : 4);
const arrow = d => d > 0 ? '▲' : '▼';

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-matrix.juanchodigital86.workers.dev';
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
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
async function api(path, body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 90000);
  try {
    const r = await fetch(SRV_BASE + path, { method: 'POST', signal: ac.signal, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(r.status === 409){ const e = new Error('faltan'); e.code = 'faltan'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ velas (Binance) ------------------------------------------------ */
const bars = {}; // asset_tf -> { t,o,h,l,c,v, at, ref }
async function loadBars(asset, tf, onProg){
  const key = asset + '_' + tf, c = bars[key], TF = TFS[tf][0] * 1000;
  if(c && Date.now() - c.at < Math.max(60e3, Math.min(30 * 60e3, TF))) return c;
  const A = ASSETS[asset], now = Date.now(), per = A.fut ? 1500 : 1000;
  const from = Math.max(A.start, Math.floor((now - MAXB * TF) / TF) * TF), starts = [];
  for(let s = from; s < now; s += per * TF) starts.push(s);
  const url = s => A.fut ? 'https://fapi.binance.com/fapi/v1/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=' + per + '&startTime=' + s
    : 'https://data-api.binance.vision/api/v3/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=' + per + '&startTime=' + s;
  const chunks = new Array(starts.length); let done = 0, next = 0;
  const one = async k => {
    for(let tries = 0; ; tries++){
      try {
        const r = await fetch(url(starts[k]));
        if(!r.ok) throw new Error('HTTP ' + r.status);
        chunks[k] = await r.json(); break;
      } catch(e){ if(tries >= 2) throw e; await new Promise(res => setTimeout(res, 800 * (tries + 1))); }
    }
    onProg && onProg(++done / starts.length);
  };
  await Promise.all(Array.from({ length: 6 }, async () => { while(next < starts.length) await one(next++); }));
  const d = { t: [], o: [], h: [], l: [], c: [], v: [] }; let last = -1;
  for(const ch of chunks) for(const k of ch || []){
    const t = Math.floor(k[0] / 1000);
    if(t <= last || k[0] + TF > now) continue; // solo velas cerradas
    last = t; d.t.push(t); d.o.push(+k[1]); d.h.push(+k[2]); d.l.push(+k[3]); d.c.push(+k[4]); d.v.push(+k[5]);
  }
  if(d.t.length > MAXB){ for(const k of ['t', 'o', 'h', 'l', 'c', 'v']) d[k] = d[k].slice(-MAXB); }
  if(d.t.length < 300) throw new Error('muy pocas velas');
  d.at = Date.now(); bars[key] = d;
  return d;
}

/* ------------------------------------------------ estado en pantalla ------------------------------------------------ */
const statusEl = $('#mxStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }
const optsNow = () => ({ dirs: state.dirs, fuentes: state.fuentes, salida: state.salida, obj: state.obj, stop: state.stop, be: state.be, filtro: state.filtro });

let runId = 0;
async function run(){
  const my = ++runId, asset = state.asset, tf = state.tf;
  try {
    let d = bars[asset + '_' + tf];
    if(!d || Date.now() - d.at > 30 * 60e3){
      status('Bajando las velas de ' + esc(TFS[tf][1]) + ' de ' + esc(ASSETS[asset].name) + '… <span class="bc-progress-bar"><span id="mxProg" style="width:0%"></span></span>');
      d = await loadBars(asset, tf, p => { const b = document.getElementById('mxProg'); if(b) b.style.width = Math.round(p * 100) + '%'; });
      if(my !== runId) return;
    }
    status('Calculando Matrix en ' + nf(d.t.length) + ' velas…');
    const opts = optsNow();
    let r;
    const send = () => api('/bt', { asset, tf, opts, bars: { t: d.t, o: d.o, h: d.h, l: d.l, c: d.c, v: d.v } });
    if(d.ref){
      try { r = await api('/bt', { asset, tf, opts, ref: d.ref }); }
      catch(e){ if(e.code !== 'faltan') throw e; r = await send(); }
    } else r = await send();
    if(my !== runId) return;
    if(!r || !r.ok) throw new Error(r && r.error || 'servidor');
    d.ref = r.ref; r.asset = asset;
    result = r;
    status('');
    renderAll();
  } catch(e){
    if(my !== runId) return;
    if(e.code === 'sesion') status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar Matrix.', true);
    else status('No se pudo calcular (' + esc(e.message || 'error') + '). Revisa tu conexión y <button type="button" class="bc-btn" id="mxRetry">reintenta</button>.', true);
    const b = document.getElementById('mxRetry'); if(b) b.onclick = run;
  }
}

/* ------------------------------------------------ controles ------------------------------------------------ */
const SEL = { asset: $('#mxAsset'), tf: $('#mxTf'), dirs: $('#mxDirs'), fuentes: $('#mxFuentes'), salida: $('#mxSalida'), obj: $('#mxObj'), stop: $('#mxStop'), be: $('#mxBe'), filtro: $('#mxFiltro'), ver: $('#mxVer') };
SEL.asset.innerHTML = Object.keys(ASSETS).map(k => '<option value="' + k + '">' + esc(ASSETS[k].name) + ' (' + esc(ASSETS[k].short) + ')</option>').join('');
SEL.tf.innerHTML = Object.keys(TFS).map(k => '<option value="' + k + '">' + TF_LBL[k] + ' · ' + esc(TFS[k][1]) + '</option>').join('');
function renderControls(){ for(const k of Object.keys(SEL)) SEL[k].value = state[k]; }
for(const k of Object.keys(SEL)) SEL[k].addEventListener('change', () => {
  state[k] = SEL[k].value; save();
  if(k === 'ver'){ if(result) renderChart(true); return; }
  if(k === 'asset' || k === 'tf') resetChart = true;
  run();
});
for(const [id, k] of [['#mxShowTab', 'tablero'], ['#mxShowVwap', 'vwap'], ['#mxShowOmit', 'omit']]){
  const el = $(id); el.checked = !!state[k];
  el.addEventListener('change', () => { state[k] = el.checked; save(); if(result) renderChart(true); });
}
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; save(); showTab(); }));
function showTab(){
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab; });
  if(state.tab === 'mapa') loadMapa();
  if(result) renderTab();
}
$('#mxShowHold').checked = !!state.hold;
$('#mxShowHold').addEventListener('change', e => { state.hold = e.target.checked; save(); if(holdSeries) holdSeries.applyOptions({ visible: state.hold }); });

/* ------------------------------------------------ gráfico del indicador ------------------------------------------------ */
let pChart = null, pSeries = null, vwapSeries = null, pLines = [], resetChart = true, overlay = null;
const planesVisibles = () => {
  const P = result.graf.planes.slice(), ab = result.abierta;
  const cerradas = P.filter(p => !(ab && p.ta === ab.ta));
  const vis = state.ver === 'todos' ? cerradas : cerradas.slice(-(+state.ver || 2));
  return ab ? vis.concat([Object.assign({ vivo: true }, ab)]) : vis;
};
function crearOverlay(){
  let apiP = null;
  const ts = () => pChart.timeScale();
  const G = () => result && result.graf;
  const idxOf = t => { const T = G().t; let lo = 0, hi = T.length - 1; while(lo < hi){ const m = (lo + hi) >> 1; if(T[m] < t) lo = m + 1; else hi = m; } return lo; };
  const x = i => ts().logicalToCoordinate(i), y = p => pSeries.priceToCoordinate(p);
  // nubes (debajo de las velas)
  const nubes = { draw(target){
    const g = G(); if(!g) return;
    target.useMediaCoordinateSpace(({ context: c }) => {
      const vr = ts().getVisibleLogicalRange(); if(!vr) return;
      const i0 = Math.max(1, Math.floor(vr.from) - 1), i1 = Math.min(g.t.length - 1, Math.ceil(vr.to) + 1);
      const banda = (A, B, up, dn) => {
        for(let i = i0; i <= i1; i++){
          if(A[i] == null || B[i] == null || A[i - 1] == null || B[i - 1] == null) continue;
          const xa = x(i - 1), xb = x(i); if(xa == null || xb == null) continue;
          c.fillStyle = A[i] >= B[i] ? up : dn;
          c.beginPath(); c.moveTo(xa, y(A[i - 1])); c.lineTo(xb, y(A[i])); c.lineTo(xb, y(B[i])); c.lineTo(xa, y(B[i - 1])); c.closePath(); c.fill();
        }
      };
      const linea = (A, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); let st = false;
        for(let i = i0; i <= i1; i++){ if(A[i] == null) { st = false; continue; } const xx = x(i), yy = y(A[i]); if(xx == null || yy == null) continue; if(!st){ c.moveTo(xx, yy); st = true; } else c.lineTo(xx, yy); } c.stroke(); };
      banda(g.eA, g.eB, 'rgba(0,200,120,.13)', 'rgba(255,40,90,.12)');
      banda(g.e9, g.e21, 'rgba(0,230,140,.24)', 'rgba(255,46,99,.22)');
      linea(g.eB, 'rgba(255,61,113,.55)', 1); linea(g.eA, 'rgba(0,200,120,.45)', 1);
      linea(g.e21, 'rgba(47,212,255,.85)', 1.2); linea(g.e9, 'rgba(56,255,139,.85)', 1.2);
    });
  } };
  // planes, etiquetas y marcas (encima de las velas)
  const pill = (c, txt, xx, yy, bg, fg, arriba) => {
    c.font = '600 10.5px "Space Grotesk",sans-serif';
    const w = c.measureText(txt).width + 10, h = 16, x0 = xx - w / 2, y0 = arriba ? yy - h - 6 : yy + 6;
    c.fillStyle = bg; c.beginPath(); c.roundRect ? c.roundRect(x0, y0, w, h, 3) : c.rect(x0, y0, w, h); c.fill();
    c.beginPath(); if(arriba){ c.moveTo(xx - 4, y0 + h); c.lineTo(xx + 4, y0 + h); c.lineTo(xx, y0 + h + 4); } else { c.moveTo(xx - 4, y0); c.lineTo(xx + 4, y0); c.lineTo(xx, y0 - 4); } c.fill();
    c.fillStyle = fg; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText(txt, xx, y0 + h / 2 + .5);
    return { x0, y0, w, h };
  };
  const hits = [];
  const encima = { draw(target){
    const g = G(); if(!g) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      hits.length = 0;
      const N = g.t.length, step = ts().options().barSpacing;
      for(const p of planesVisibles()){
        const a = idxOf(p.ta), b = p.vivo ? N - 1 + 3 : idxOf(p.tb);
        const xa = x(a), xb = x(b); if(xa == null || xb == null || xb < -50 || xa > mediaSize.width + 50) continue;
        c.setLineDash([5, 4]); c.lineWidth = 1.3;
        const seg = (pr, col) => { const yy = y(pr); if(yy == null) return; c.strokeStyle = col; c.beginPath(); c.moveTo(xa, yy); c.lineTo(xb, yy); c.stroke(); };
        seg(p.e, C_E); seg(p.vivo && p.st != null ? p.st : p.s, C_S); p.T.forEach(tp => seg(tp, C_T));
        c.setLineDash([]);
        // etiqueta del plan en la vela de la señal
        const nm = NAME(p.src)[0], yb = p.d > 0 ? y(Math.min(...g.l.slice(Math.max(0, a), a + 1))) : y(Math.max(...g.h.slice(Math.max(0, a), a + 1)));
        if(yb != null){ const r = pill(c, nm + ' ' + arrow(p.d), xa, yb, p.d > 0 ? 'rgba(56,255,139,.92)' : 'rgba(255,61,113,.92)', '#06110b', p.d < 0); hits.push(Object.assign(r, { p })); }
        // marcas de objetivos alcanzados y de la salida
        (p.hitT || []).forEach((t, k) => { const xx = x(idxOf(t)), yy = y(p.T[k]); if(xx != null && yy != null) pill(c, 'T' + (k + 1) + ' ✓', xx, yy, 'rgba(14,40,26,.92)', C_T, p.d > 0); });
        if(!p.vivo && p.m && !/^T3$/.test(p.m)){
          const sl = p.sal[p.sal.length - 1], xx = x(idxOf(sl[0])), yy = y(sl[1]);
          const txt = (p.m === 'EXIT' ? 'SALIDA' : p.m === 'BE' ? 'EN ENTRADA' : p.m === 'TRAIL' ? 'PERSIGUE' : p.m) + ' ' + sPct(p.pct, 1);
          if(xx != null && yy != null) pill(c, txt, xx, yy, p.pct >= 0 ? 'rgba(14,40,26,.92)' : 'rgba(48,12,22,.92)', p.pct >= 0 ? C_T : '#ff8fa8', p.d < 0);
        }
      }
      if(state.omit) for(const o of g.omitidas){ const i = idxOf(o.t), xx = x(i); if(xx == null || xx < 0 || xx > mediaSize.width) continue;
        const yy = o.d > 0 ? y(g.l[i]) : y(g.h[i]); if(yy == null) continue;
        c.globalAlpha = .45; const r = pill(c, '✕ ' + NAME(o.src)[0], xx, yy, '#2a3350', '#c9d2ea', o.d < 0); c.globalAlpha = 1; hits.push(Object.assign(r, { o })); }
    });
  } };
  const vB = { renderer: () => nubes, zOrder: () => 'bottom' }, vT = { renderer: () => encima, zOrder: () => 'top' };
  pSeries.attachPrimitive({ attached(p){ apiP = p; }, detached(){ apiP = null; }, paneViews(){ return [vB, vT]; }, updateAllViews(){} });
  return { refresh(){ if(apiP && apiP.requestUpdate) apiP.requestUpdate(); }, hits };
}
function planTexto(p){
  const n = NAME(p.src);
  return '<b>' + esc(n[0]) + ' ' + arrow(p.d) + '</b> · ' + esc(n[1]) + '<br>' + (p.d > 0 ? 'Compra' : 'Venta') + ' · ' + fdt(p.ta) +
    '<br><span style="color:' + C_E + '">Entrada ' + priceFmt(p.e) + '</span> · <span style="color:' + C_S + '">Stop ' + priceFmt(p.s) + ' (' + sPct(-Math.abs(p.s / p.e - 1), 2) + ')</span>' +
    '<br><span style="color:' + C_T + '">' + p.T.map((t, k) => 'Obj. ' + (k + 1) + ' ' + priceFmt(t) + (p.hits > k ? ' ✓' : '')).join(' · ') + '</span>' +
    '<br>El objetivo 1 paga ' + nf(p.rr, 1) + ' veces lo que arriesgas' + (p.vivo ? '<br><b>Abierto</b>: ' + sPct(p.pct, 2) : p.m ? '<br>Cerró: ' + esc((result.motivos || {})[p.m] || p.m) + ' · <span class="' + cls(p.pct) + '">' + sPct(p.pct, 2) + '</span>' : '');
}
function renderChart(soloDibujo){
  if(!LW) return;
  if(!pChart){
    pChart = LW.createChart($('#mxPrice'), {
      autoSize: true,
      layout: { background: { type: 'solid', color: '#07090d' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
      grid: { vertLines: { color: '#12161d' }, horzLines: { color: '#12161d' } },
      rightPriceScale: { borderColor: '#262d3a' }, timeScale: { borderColor: '#262d3a', rightOffset: 12, barSpacing: 8, timeVisible: true },
      localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => priceFmt(v) },
      crosshair: { mode: LW.CrosshairMode.Normal },
    });
    pSeries = pChart.addSeries(LW.CandlestickSeries, { upColor: TIER[0], downColor: TIER[0], borderVisible: false, wickUpColor: TIER[0], wickDownColor: TIER[0], priceLineVisible: true });
    vwapSeries = pChart.addSeries(LW.LineSeries, { color: 'rgba(255,214,0,.8)', lineWidth: 1.4, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false });
    overlay = crearOverlay();
    const tip = $('#mxTip');
    pChart.subscribeCrosshairMove(prm => {
      if(!prm || !prm.point || !result){ tip.hidden = true; return; }
      const h = overlay.hits.find(r => prm.point.x >= r.x0 - 2 && prm.point.x <= r.x0 + r.w + 2 && prm.point.y >= r.y0 - 4 && prm.point.y <= r.y0 + r.h + 4);
      if(!h){ tip.hidden = true; return; }
      tip.innerHTML = h.p ? planTexto(h.p) : '<b>Señal omitida</b> · ' + esc(NAME(h.o.src)[0]) + ' ' + arrow(h.o.d) + '<br>' + esc(h.o.m);
      tip.hidden = false;
      const box = $('#mxPrice').getBoundingClientRect(), tw = tip.offsetWidth;
      tip.style.left = Math.min(box.width - tw - 8, Math.max(8, prm.point.x + 14)) + 'px'; tip.style.top = Math.max(8, prm.point.y - tip.offsetHeight - 10) + 'px';
    });
  }
  const g = result.graf;
  if(!soloDibujo){
    pSeries.setData(g.t.map((t, i) => { const col = TIER[g.tier[i]] || TIER[0]; return { time: t, open: g.o[i], high: g.h[i], low: g.l[i], close: g.c[i], color: col, borderColor: col, wickColor: col }; }));
    vwapSeries.setData(g.t.map((t, i) => g.vwap[i] == null ? { time: t } : { time: t, value: g.vwap[i] }));
    if(resetChart){ pChart.timeScale().setVisibleLogicalRange({ from: g.t.length - 160, to: g.t.length + 12 }); resetChart = false; }
  }
  vwapSeries.applyOptions({ visible: !!state.vwap && TFS[state.tf][0] < 86400 });
  // etiquetas de precio a la derecha (plan abierto)
  pLines.forEach(l => pSeries.removePriceLine(l)); pLines = [];
  const ab = result.abierta;
  if(ab){
    const add = (p, col, t) => pLines.push(pSeries.createPriceLine({ price: p, color: col, lineVisible: false, axisLabelVisible: true, title: t, axisLabelColor: col, axisLabelTextColor: '#05070b' }));
    add(ab.e, C_E, 'E'); add(ab.st != null ? ab.st : ab.s, C_S, ab.st === ab.e ? 'BE' : 'S'); ab.T.forEach((t, k) => { if(ab.hits <= k) add(t, C_T, 'T' + (k + 1)); });
  }
  renderTablero();
  overlay.refresh();
}
function renderTablero(){
  const el = $('#mxBoard'); el.hidden = !state.tablero; if(!state.tablero) return;
  const tb = result.tablero, r = result.resumen.todas, ab = result.abierta, A = ASSETS[result.asset];
  const nv = tb.nivel, cc = TIER[nv] || TIER[0];
  const comp = ['Sin compresión', 'Compresión baja', 'Compresión media', 'Compresión alta'][tb.compresion] || '–';
  let plan = '<span class="mx-b-dim">Sin plan abierto. Esperando la próxima señal.</span>';
  if(ab) plan = '<b style="color:' + (ab.d > 0 ? C_T : C_S) + '">' + (ab.d > 0 ? 'COMPRA' : 'VENTA') + ' · ' + esc(NAME(ab.src)[0]) + '</b> <span class="' + cls(ab.pct) + '">' + sPct(ab.pct, 2) + '</span><br>' +
    '<span style="color:' + C_E + '">E ' + priceFmt(ab.e) + '</span> · <span style="color:' + C_S + '">S ' + priceFmt(ab.st != null ? ab.st : ab.s) + '</span><br>' +
    '<span style="color:' + C_T + '">' + ab.T.map((t, k) => 'T' + (k + 1) + ' ' + priceFmt(t) + (ab.hits > k ? '✓' : '')).join(' · ') + '</span>';
  el.innerHTML = '<div class="mx-b-h"><span>◆ MATRIX · ' + esc(A.short) + ' ' + TF_LBL[result.tf] + '</span></div>' +
    '<div class="mx-b-r"><span>Nubes</span><b><i class="' + (tb.rapida > 0 ? 'up' : 'dn') + '">9/21 ' + arrow(tb.rapida) + '</i> · <i class="' + (tb.lenta > 0 ? 'up' : 'dn') + '">34/50 ' + arrow(tb.lenta) + '</i></b></div>' +
    '<div class="mx-b-r"><span>Convicción</span><b style="color:' + cc + '">' + esc(tb.convTxt) + '</b></div>' +
    '<div class="mx-b-r"><span>Mercado</span><b>' + esc(comp) + '</b></div>' +
    '<div class="mx-b-plan">' + plan + '</div>' +
    '<div class="mx-b-r mx-b-st"><span>' + nf(r.ops) + ' planes</span><b>Obj. 1: ' + pct(r.t1) + ' · Obj. 3: ' + pct(r.t3) + '</b></div>';
}

/* ------------------------------------------------ resultados ------------------------------------------------ */
function lecturaPeriodo(){ return 'de ' + fdate(result.desde) + ' a ' + fdate(result.hasta) + ' (' + nf(result.n) + ' velas de ' + TFS[result.tf][1] + ')'; }
function renderRead(){
  const r = result.resumen, a = ASSETS[result.asset], T = r.todas, n = T.ops, ganC = n ? Math.round(T.acierto * 10) : 0, m = result.mapa;
  let verdict;
  if(!n) verdict = 'En este periodo no salió ningún plan.';
  else if(r.netoPct < 0) verdict = '<b class="dn">Veredicto: pierde plata.</b>';
  else if(r.netoPct < r.hold) verdict = '<b>Veredicto: gana, pero menos que comprar y aguantar.</b>';
  else verdict = '<b class="up">Veredicto: le ganó a comprar y aguantar.</b>';
  let est = '';
  if(m) est = '<p>En el <b>estudio largo</b> (todo el historial de ' + esc(a.name) + ' ' + TF_LBL[result.tf] + ' desde ' + fdate(m.desde) + ', configuración por defecto): $1.000 → <b class="' + cls(m.neto) + '">' + money(1000 * (1 + m.neto)) + '</b>, factor de beneficio ' + pf(m.fb) +
    ' (con entradas al azar y el mismo manejo: ' + pf(m.azar) + '). ' + (m.reco ? '<b class="up">Es de las recomendadas</b>: ganó antes y después de 2023 y le ganó al azar.' : m.fb < 1 ? '<b class="dn">No se recomienda</b> en esta temporalidad.' : 'Resultado dudoso: no fue estable en el tiempo.') + ' Mira la pestaña <b>¿Dónde funciona?</b></p>';
  $('#mxRead').innerHTML =
    '<p>Siguiendo <b>todos los planes de Matrix</b> (' + esc(DIRS[result.q.dirs].toLowerCase()) + ') en <b>' + esc(a.name) + ' ' + TF_LBL[result.tf] + '</b>, ' + lecturaPeriodo() +
    ', <b>$1.000</b> se habrían convertido en <b class="' + cls(r.netoPct) + '">' + money(r.final) + '</b> (<span class="' + cls(r.netoPct) + '">' + sPct(r.netoPct) + '</span>). ' +
    'Comprando y aguantando sin hacer nada: <b>' + money(r.holdFinal) + '</b> (<span class="' + cls(r.hold) + '">' + sPct(r.hold) + '</span>). ' + verdict + '</p>' +
    (n ? '<p>Acertó <b>' + ganC + ' de cada 10</b> planes (' + nf(n) + ' en total). <b>' + pct(T.t1) + '</b> llegaron al objetivo 1 y <b>' + pct(T.t3) + '</b> al objetivo 3. Cuando ganó, ganó en promedio <span class="up">' + sPct(T.promGan, 2) + '</span>; cuando perdió, perdió <span class="dn">' + sPct(T.promPer, 2) + '</span>. ' +
      'En el peor momento la cuenta cayó <span class="dn">' + sPct(-r.maxDD, 0) + '</span> desde su punto más alto.</p>' : '') + est;
}
function kpi(k, v, s, c){ return '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>'; }
function renderKpis(){
  const r = result.resumen, T = r.todas;
  $('#mxKpis').innerHTML =
    kpi('Ganancia neta', sMoney(r.final - 1000), sPct(r.netoPct) + ' de $1.000', cls(r.netoPct)) +
    kpi('Planes', nf(T.ops), T.ganadas + ' ganados · ' + (T.ops - T.ganadas) + ' perdidos') +
    kpi('% de acierto', pct(T.acierto), 'planes con ganancia', T.acierto >= 0.5 ? 'up' : 'dn') +
    kpi('Factor de beneficio', pf(T.pf), 'ganado ÷ perdido (más de 1 = gana)', T.pf >= 1 ? 'up' : 'dn') +
    kpi('Llegaron al objetivo', pct(T.t1) + ' · ' + pct(T.t3), 'objetivo 1 · objetivo 3') +
    kpi('Caída máxima', sPct(-r.maxDD, 1), 'llegó a perder ' + money(r.maxDDabs) + ' desde el máximo', 'dn') +
    kpi('Comprar y aguantar', sPct(r.hold), money(r.holdFinal) + ' sin hacer nada', cls(r.hold));
}
const chartOpts = (h) => ({
  autoSize: true,
  layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#8891ad', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } },
  rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.08, bottom: 0.06 } },
  timeScale: { borderColor: '#1f2850', timeVisible: false, visible: h },
  localization: { locale: 'es', timeFormatter: t => fdate(t) },
  crosshair: { vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' } },
  handleScroll: false, handleScale: false,
});
let eqChart = null, ddChart = null, eqSeries = null, holdSeries = null, ddSeries = null;
function ensureEq(){
  if(eqChart || !LW) return;
  eqChart = LW.createChart($('#mxEq'), Object.assign(chartOpts(true), { rightPriceScale: { borderVisible: false, mode: 1, scaleMargins: { top: 0.08, bottom: 0.06 } } }));
  eqChart.applyOptions({ localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => money(v) } });
  holdSeries = eqChart.addSeries(LW.LineSeries, { color: 'rgba(136,145,173,.75)', lineWidth: 1.5, priceLineVisible: false, lastValueVisible: true, visible: !!state.hold, crosshairMarkerVisible: false });
  eqSeries = eqChart.addSeries(LW.AreaSeries, { lineColor: '#86abff', topColor: 'rgba(91,141,239,.35)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false });
  eqSeries.createPriceLine({ price: 1000, color: 'rgba(233,237,247,.35)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' });
  ddChart = LW.createChart($('#mxDd'), chartOpts(false));
  ddChart.applyOptions({ localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => nf(v, 0) + ' %' } });
  ddSeries = ddChart.addSeries(LW.AreaSeries, { lineColor: '#ff2e63', topColor: 'rgba(255,46,99,.05)', bottomColor: 'rgba(255,46,99,.4)', lineWidth: 1.5, priceLineVisible: false, invertFilledArea: true });
  let syncing = false;
  const sync = (src, dst) => src.timeScale().subscribeVisibleLogicalRangeChange(rg => { if(syncing || !rg) return; syncing = true; dst.timeScale().setVisibleLogicalRange(rg); syncing = false; });
  sync(eqChart, ddChart); sync(ddChart, eqChart);
}
function renderEq(){
  ensureEq(); if(!eqChart) return;
  const E = result.eq;
  eqSeries.setData(E.map(p => ({ time: p[0], value: Math.max(1, p[1]) })));
  holdSeries.setData(E.map(p => ({ time: p[0], value: Math.max(1, p[2]) })));
  ddSeries.setData(E.map(p => ({ time: p[0], value: p[3] * 100 })));
  eqChart.timeScale().fitContent(); ddChart.timeScale().fitContent();
}
function renderYears(){
  const A = result.anual, mx = Math.max(0.05, ...A.map(y => Math.abs(y.est)), ...A.map(y => Math.abs(y.hold)));
  const bar = (v, k) => { const w = Math.min(50, Math.abs(v) / mx * 50); return '<div class="vm-yb ' + k + '"><span class="' + (v < 0 ? 'neg' : '') + '" style="' + (v < 0 ? 'right:50%' : 'left:50%') + ';width:' + w + '%"></span></div>'; };
  $('#mxYears').innerHTML = A.map(y => '<div class="vm-year"><b>' + y.y + '</b><div class="vm-year-bars" title="Matrix ' + sPct(y.est) + ' · Comprar y aguantar ' + sPct(y.hold) + '">' + bar(y.est, 'est') + bar(y.hold, 'hold') + '</div>' +
    '<div class="vm-year-v ' + cls(y.est) + '">' + sPct(y.est, 0) + '<small>aguantar ' + sPct(y.hold, 0) + '</small></div></div>').join('') +
    '<div class="vm-years-note">Barra de color = Matrix ese año · barra gris = comprar y aguantar.</div>';
}
function renderPerf(){
  const r = result.resumen, cols = result.q.dirs === 'LS' ? [['Todos', r.todas], ['Compras', r.largos], ['Ventas', r.cortos]] : [['Todos', r.todas]];
  const F = result.porFuente; for(const k of Object.keys(F)) cols.push([NAME(k)[0], F[k]]);
  const row = (k, f, c) => '<tr><th>' + k + '</th>' + cols.map(([, s]) => '<td class="' + (c ? c(s) : '') + '">' + f(s) + '</td>').join('') + '</tr>';
  $('#mxPerf').innerHTML = '<thead><tr><th></th>' + cols.map(c => '<th>' + esc(c[0]) + '</th>').join('') + '</tr></thead><tbody>' +
    row('Ganancia', s => sMoney(s.neto), s => cls(s.neto)) +
    row('Factor de beneficio', s => pf(s.pf), s => s.pf >= 1 ? 'up' : 'dn') +
    row('Planes', s => nf(s.ops)) +
    row('% de acierto', s => pct(s.acierto)) +
    row('Llegaron al objetivo 1', s => pct(s.t1)) +
    row('Llegaron al objetivo 2', s => pct(s.t2)) +
    row('Llegaron al objetivo 3', s => pct(s.t3)) +
    row('Promedio por plan', s => sPct(s.prom, 2), s => cls(s.prom)) +
    row('Promedio de los ganadores', s => sPct(s.promGan, 2), () => 'up') +
    row('Promedio de los perdedores', s => sPct(s.promPer, 2), () => 'dn') +
    '</tbody>';
  const O = result.omit, ks = Object.keys(O);
  $('#mxOmit').innerHTML = ks.length ? 'Señales que <b>no</b> se convirtieron en plan: ' + ks.map(k => esc(k) + ' (' + nf(O[k]) + ')').join(' · ') + '.' : '';
}

/* ------------------------------------------------ planes ------------------------------------------------ */
function renderOps(){
  const O = result.ops, ab = result.abierta, M = result.motivos || {};
  $('#mxOpsCount').textContent = nf(result.opsTotal) + ' planes' + (result.opsTotal > O.length ? ' (se muestran los últimos ' + nf(O.length) + ')' : '');
  const tag = p => '<span class="vm-tag ' + (p.d > 0 ? 'buy' : 'sell') + '">' + (p.d > 0 ? 'Compra' : 'Venta') + '</span> <span class="mx-src">' + esc(NAME(p.src)[0]) + '</span>';
  const objs = p => p.T.map((t, k) => '<span class="' + (p.hits > k ? 'up' : 'mx-dim') + '">' + priceFmt(t) + (p.hits > k ? ' ✓' : '') + '</span>').join('<br>');
  let html = '<thead><tr><th>#</th><th>Plan</th><th>Entrada</th><th>Stop</th><th>Objetivos</th><th>Salida</th><th>Resultado</th><th>Capital</th></tr></thead><tbody>';
  if(ab) html += '<tr class="is-open"><td>' + nf(result.opsTotal + 1) + '</td><td>' + tag(ab) + '</td><td>' + fdt(ab.ta) + '<small>' + priceFmt(ab.e) + '</small></td><td class="dn">' + priceFmt(ab.st != null ? ab.st : ab.s) + '</td><td>' + objs(ab) + '</td>' +
    '<td>Abierto<small>' + dur(ab.v) + '</small></td><td class="' + cls(ab.pnl) + '">' + sMoney(ab.pnl) + '<small>' + sPct(ab.pct, 2) + '</small></td><td>–</td></tr>';
  const base = result.opsTotal - O.length;
  for(let k = O.length - 1; k >= 0; k--){
    const p = O[k];
    html += '<tr><td>' + nf(base + k + 1) + '</td><td>' + tag(p) + '</td><td>' + fdt(p.ta) + '<small>' + priceFmt(p.e) + '</small></td><td class="dn">' + priceFmt(p.s) + '<small>' + sPct(-Math.abs(p.s / p.e - 1), 2) + '</small></td><td>' + objs(p) + '</td>' +
      '<td>' + fdt(p.tb) + '<small>' + esc(M[p.m] || p.m) + ' · ' + dur(p.v) + '</small></td>' +
      '<td class="' + cls(p.pnl) + '">' + sMoney(p.pnl) + '<small>' + sPct(p.pct, 2) + '</small></td><td>' + money(p.cap) + '</td></tr>';
  }
  if(!O.length && !ab) html += '<tr><td colspan="8" class="dim">Sin planes en este periodo.</td></tr>';
  $('#mxOps').innerHTML = html + '</tbody>';
}

/* ------------------------------------------------ ¿dónde funciona? ------------------------------------------------ */
async function loadMapa(){
  if(mapa){ renderMapa(); return; }
  try { const r = await api('/mapa', {}); if(r && r.ok){ mapa = r; renderMapa(); } }
  catch(e){ $('#mxMapa').innerHTML = '<p class="bc-dim">No se pudo traer el estudio (' + esc(e.message || 'error') + ').</p>'; }
}
function renderMapa(){
  const M = mapa.mapa, tfs = Object.keys(TFS);
  const color = m => { if(!m) return 'transparent'; const f = Math.max(-1, Math.min(1, (m.fb - 1) / 0.5)); return f >= 0 ? 'rgba(0,229,160,' + (0.1 + f * 0.55).toFixed(2) + ')' : 'rgba(255,46,99,' + (0.1 - f * 0.5).toFixed(2) + ')'; };
  let html = '<thead><tr><th></th>' + tfs.map(t => '<th>' + TF_LBL[t] + '</th>').join('') + '</tr></thead><tbody>';
  for(const a of Object.keys(ASSETS)){
    html += '<tr><th>' + esc(ASSETS[a].name) + '</th>';
    for(const t of tfs){
      const m = M[a + '_' + t];
      if(!m){ html += '<td class="mx-cell is-empty">–</td>'; continue; }
      const tip = ASSETS[a].name + ' ' + TF_LBL[t] + ': $1.000 → ' + money(1000 * (1 + m.neto)) + ' · factor ' + pf(m.fb) + ' · ' + nf(m.ops) + ' planes · acierto ' + pct(m.acierto) +
        ' · caída máx. ' + pct(-m.dd) + ' · azar ' + pf(m.azar) + ' · antes de 2023 ' + pf(m.antes) + ' · después ' + pf(m.despues) + ' · sin comisiones ' + pf(m.sinCom) + ' · comprar y aguantar ' + sPct(m.hold);
      html += '<td class="mx-cell' + (m.reco ? ' is-reco' : '') + (a === state.asset && t === state.tf ? ' is-cur' : '') + '" style="background:' + color(m) + '" data-a="' + a + '" data-t="' + t + '" title="' + esc(tip) + '">' +
        '<b>' + pf(m.fb) + '</b><small class="' + cls(m.neto) + '">' + sPct(m.neto, 0) + '</small>' + (m.reco ? '<i>★</i>' : '') + '</td>';
    }
    html += '</tr>';
  }
  $('#mxMapa').innerHTML = '<table class="mx-map">' + html + '</tbody></table>';
}
$('#mxMapa').addEventListener('click', e => {
  const td = e.target.closest('td[data-a]'); if(!td) return;
  Object.assign(state, { asset: td.dataset.a, tf: td.dataset.t, tab: 'indicador' }); save(); resetChart = true; renderControls(); showTab(); run();
});

/* ------------------------------------------------ dibujar ------------------------------------------------ */
function renderTab(){
  if(state.tab === 'indicador') renderChart();
  else if(state.tab === 'resultados') renderEq();
  else if(state.tab === 'planes') renderOps();
  else if(state.tab === 'mapa') loadMapa();
}
function renderAll(){
  renderRead(); renderKpis(); renderYears(); renderPerf();
  $('#mxSub').textContent = ASSETS[result.asset].name + ' ' + TF_LBL[result.tf] + ' · ' + lecturaPeriodo();
  renderTab();
}

// para las pruebas automáticas
window.MATRIX = { get result(){ return result; }, get mapa(){ return mapa; }, bars, state, get hits(){ return overlay ? overlay.hits : []; } };
renderControls(); showTab(); run();
})();
