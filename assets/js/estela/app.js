/* ESTELA DEL TIBURÓN - PAGINA (25-dic-2026). Laboratorio de La Guarida, caja Indicadores. Solo DIBUJA: las señales, el contador, los
   resultados, los ajustes y las explicaciones los manda el servidor de SkillCash con la sesion de quien tiene acceso. La pagina trae
   las velas de Binance, se las manda al servidor una vez y pinta lo que vuelve.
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
const SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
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
// las del mapa: las de arriba (se abren en el gráfico) y otras que solo están medidas en el estudio
const TFM = { ...TFS, '4m': [240, '4 minutos'], '8m': [480, '8 minutos'], '10m': [600, '10 minutos'], '45m': [2700, '45 minutos'], '65m': [3900, '65 minutos'], '130m': [7800, '130 minutos'], '3h': [10800, '3 horas'], '1M': [2592000, '1 mes'], '2M': [5184000, '2 meses'] };
const MINOPS = 10; // con menos operaciones la casilla no dice nada: sale en gris y no se cuenta
const MAXB = 50000; // velas que se bajan como máximo (en 1 minuto son ~35 días; de 2 horas para arriba, todo el historial)
const STORE = 'skc-estela-estado-v1';
const chico = !!(window.matchMedia && matchMedia('(max-width:720px)').matches);
const state = { asset: 'btc', tf: '1d', opts: {}, tab: 'indicador', hold: true, ver: '5', tablero: true };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS[state.tf]) state.tf = '1d';
if(!state.opts || typeof state.opts !== 'object') state.opts = {};
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let result = null, info = null, holdSeries = null;

/* colores del indicador (los de la captura): alcista azul, bajista magenta; caja del objetivo verde y del stop roja */
const UP = '10,168,241', DN = '238,26,210', C_T = '#c8e6c9', C_S = '#ffcdd2';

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
const priceEx = v => v == null || !isFinite(v) ? '–' : nf(v, v >= 1000 ? 2 : 4);

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-estela.juanchodigital86.workers.dev';
const sbToken = () => window.SKCRapido.sesion(); // el token (si venció, lo renueva una sola ventana): assets/js/rapido.js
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
/* 22-dic-2026: el historial queda guardado en este navegador; en cada visita solo se piden las velas nuevas (assets/js/rapido.js) */
const RAP = window.SKCRapido, CAMPOS = ['t', 'o', 'h', 'l', 'c', 'v'], claveV = (a, tf) => 'estela|' + (ASSETS[a].fut ? 'f' : 's') + ASSETS[a].sym + '|' + tf;
async function loadBars(asset, tf, onProg){
  const key = asset + '_' + tf, c = bars[key], TF = TFS[tf][0] * 1000;
  if(c && Date.now() - c.at < Math.max(60e3, Math.min(30 * 60e3, TF))) return c;
  const A = ASSETS[asset], por = A.fut ? 1500 : 1000, from = Math.max(A.start, Math.floor((Date.now() - MAXB * TF) / TF) * TF);
  const url = s => A.fut ? 'https://fapi.binance.com/fapi/v1/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=' + por + '&startTime=' + s
    : 'https://data-api.binance.vision/api/v3/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=' + por + '&startTime=' + s;
  const d = await RAP.bajaColumnas({ clave: claveV(asset, tf), campos: CAMPOS, desde: from, ms: TF, por, maximo: MAXB, onProg, url, previo: c && c.t.length ? c : null });
  if(d.t.length < 60) throw new Error('muy pocas velas');
  bars[key] = d;
  return d;
}
/* lo último que se vio con estos mismos ajustes: se muestra de una, con su hora, mientras se pone al día */
const claveR = () => JSON.stringify([state.asset, state.tf, optsNow()]);
let deAntes = false;
async function muestraUltimo(my){
  const u = await RAP.ultimo('estela', claveR(), Math.max(2 * 36e5, Math.min(12 * 36e5, TFS[state.tf][0] * 3000)));
  if(!u || my !== runId || result) return;
  result = u.v; deAntes = true;
  status('Resultado guardado de las ' + new Date(u.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + '. Actualizando…');
  renderAll(); RAP.listo();
}

/* ajustes, textos y estudio: los manda el servidor. Se recuerdan (por usuario) para no esperar en la siguiente visita */
async function traeInfo(){
  const u = await RAP.ultimo('estela-info', 'v1', 30 * 864e5);
  if(u && u.v && u.v.controles){ info = u.v; pintaInfo(); }
  const r = await api('/info', {});
  if(!r || !r.ok) throw new Error('servidor');
  info = r; RAP.recuerda('estela-info', 'v1', r); pintaInfo();
}

/* ------------------------------------------------ estado en pantalla ------------------------------------------------ */
const statusEl = $('#emStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }
const optsNow = () => { const o = {}; for(const c of (info ? info.controles : [])) o[c.id] = state.opts[c.id] != null ? String(state.opts[c.id]) : c.def; return o; };

let runId = 0, infoFresca = true;
async function run(){
  const my = ++runId, asset = state.asset, tf = state.tf;
  try {
    if(!info){ status('Abriendo…'); await traeInfo(); status(''); if(my !== runId) return; }
    else if(!infoFresca){ infoFresca = true; traeInfo().catch(() => {}); }
    if(result) deAntes = false; else await muestraUltimo(my);
    if(my !== runId) return;
    let d = bars[asset + '_' + tf];
    if(!d || Date.now() - d.at > 30 * 60e3){
      if(!deAntes) status('Bajando las velas de ' + esc(TFS[tf][1]) + ' de ' + esc(ASSETS[asset].name) + '… <span class="bc-progress-bar"><span id="emProg" style="width:0%"></span></span>');
      d = await loadBars(asset, tf, p => { const b = document.getElementById('emProg'); if(b) b.style.width = Math.round(p * 100) + '%'; });
      if(my !== runId) return;
    }
    if(!deAntes) status('Calculando en ' + nf(d.t.length) + ' velas…');
    const opts = optsNow();
    let r;
    const send = () => api('/bt', { asset, tf, opts, bars: { t: d.t, o: d.o, h: d.h, l: d.l, c: d.c, v: d.v } });
    if(d.ref){
      try { r = await api('/bt', { asset, tf, opts, ref: d.ref }); }
      catch(e){ if(e.code !== 'faltan') throw e; r = await send(); }
    } else r = await send();
    if(my !== runId) return;
    if(!r || !r.ok) throw new Error(r && r.error || 'servidor');
    d.ref = r.ref; r.asset = asset; RAP.guardaRef(claveV(asset, tf), r.ref);
    result = r; deAntes = false; RAP.recuerda('estela', claveR(), r);
    status('');
    renderAll(); RAP.listo();
  } catch(e){
    if(my !== runId) return;
    RAP.listo();
    if(e.code === 'sesion'){ RAP.olvida('estela'); RAP.olvida('estela-info'); if(deAntes){ deAntes = false; result = null; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; }); } }
    if(e.code === 'sesion') status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar Estela del Tiburón.', true);
    else status('No se pudo calcular (' + esc(e.message || 'error') + '). Revisa tu conexión y <button type="button" class="bc-btn" id="emRetry">reintenta</button>.', true);
    const b = document.getElementById('emRetry'); if(b) b.onclick = run;
  }
}

/* ------------------------------------------------ controles ------------------------------------------------ */
const selA = $('#emAsset'), selT = $('#emTf'), selV = $('#emVer');
selA.innerHTML = Object.keys(ASSETS).map(k => '<option value="' + k + '">' + esc(ASSETS[k].name) + ' (' + esc(ASSETS[k].short) + ')</option>').join('');
selT.innerHTML = Object.keys(TFS).map(k => '<option value="' + k + '">' + TF_LBL[k] + ' · ' + esc(TFS[k][1]) + '</option>').join('');
selA.value = state.asset; selT.value = state.tf; selV.value = state.ver;
selA.addEventListener('change', () => { state.asset = selA.value; save(); resetChart = true; run(); });
selT.addEventListener('change', () => { state.tf = selT.value; save(); resetChart = true; run(); });
selV.addEventListener('change', () => { state.ver = selV.value; save(); if(result && overlay) overlay.refresh(); });
const campo = c => '<label class="vm-field"><span>' + esc(c.nombre) + '</span><select data-o="' + esc(c.id) + '">' + c.op.map(o => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>').join('') + '</select></label>';
function pintaInfo(){
  $('#emCtrl').innerHTML = info.controles.filter(c => !c.mas).map(campo).join('');
  $('#emMas').innerHTML = info.controles.filter(c => c.mas).map(campo).join('') + '<button type="button" class="bc-btn em-reset" id="emReset">Volver a los ajustes del indicador</button>';
  sincroniza();
  $('#emAyuda').innerHTML = info.textos.ayuda.map(x => '<li>' + x + '</li>').join('');
  $('#emComo').innerHTML = info.textos.como.map(x => '<li>' + x + '</li>').join('');
  if(state.tab === 'mapa') renderMapa();
}
function sincroniza(){
  const o = optsNow();
  document.querySelectorAll('.vm-bar select[data-o]').forEach(s => { s.value = o[s.dataset.o]; });
  const cu = document.querySelector('.vm-bar select[data-o="cuando"]'); if(cu) cu.disabled = o.conf === 'no'; // sin confirmación no hay nada que esperar
}
document.querySelector('.vm-bar').addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.o; if(!k) return; state.opts[k] = e.target.value; save(); sincroniza(); run(); });
document.querySelector('.vm-bar').addEventListener('click', e => { if(e.target.id !== 'emReset') return; state.opts = {}; save(); sincroniza(); $('.mx-more').open = false; run(); });
{ const el = $('#emShowTab'); el.checked = !!state.tablero; el.addEventListener('change', () => { state.tablero = el.checked; save(); if(result) renderTablero(); }); }
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; save(); showTab(); }));
// "Más ajustes": el cuadro se corre lo necesario para no salirse de la pantalla
document.querySelector('.mx-more').addEventListener('toggle', e => {
  const b = e.target.querySelector('.mx-more-body'); b.style.left = '0'; b.style.right = 'auto';
  const r = b.getBoundingClientRect(), ancho = document.documentElement.clientWidth;
  if(r.right > ancho - 8) b.style.left = Math.round(Math.max(8 - r.left, ancho - 8 - r.right)) + 'px';
});
document.addEventListener('click', e => { const m = $('.mx-more'); if(m.open && !m.contains(e.target)) m.open = false; });
function showTab(){
  if(!['indicador', 'resultados', 'ops', 'mapa'].includes(state.tab)) state.tab = 'indicador';
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab; });
  if(state.tab === 'mapa') renderMapa(); else if(result) renderTab();
}
$('#emShowHold').checked = !!state.hold;
$('#emShowHold').addEventListener('change', e => { state.hold = e.target.checked; save(); if(holdSeries) holdSeries.applyOptions({ visible: state.hold }); });

/* ------------------------------------------------ gráfico del indicador ------------------------------------------------ */
let pChart = null, pSeries = null, resetChart = true, overlay = null;
function crearOverlay(){
  let apiP = null;
  const ts = () => pChart.timeScale(), G = () => result && result.graf, y = p => pSeries.priceToCoordinate(p), x = i => ts().logicalToCoordinate(i);
  const idxOf = t => { const T = G().t; let lo = 0, hi = T.length - 1; while(lo < hi){ const m = (lo + hi) >> 1; if(T[m] < t) lo = m + 1; else hi = m; } return lo; };
  // debajo de las velas: fondo del color de la tendencia, degradado entre la línea y el precio, y la línea
  const fondo = { draw(target){
    const g = G(); if(!g) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const vr = ts().getVisibleLogicalRange(); if(!vr) return;
      const i0 = Math.max(1, Math.floor(vr.from) - 1), i1 = Math.min(g.t.length - 1, Math.ceil(vr.to) + 1);
      for(let i = i0; i <= i1;){ let j = i; while(j < i1 && g.dir[j + 1] === g.dir[i]) j++;
        const a = x(i - .5 < 0 ? 0 : i), b = x(j), s = ts().options().barSpacing / 2; if(a != null && b != null){ c.fillStyle = 'rgba(' + (g.dir[i] > 0 ? UP : DN) + ',.055)'; c.fillRect(a - s, 0, b - a + 2 * s, mediaSize.height); } i = j + 1; }
      const capas = [[g.g[0], g.g[1], .08], [g.g[1], g.g[2], .18], [g.g[2], g.st, .3], [g.st, g.c, .18]];
      for(const [A, B, al] of capas) for(let i = i0; i <= i1; i++){
        if(A[i] == null || B[i] == null || A[i - 1] == null || B[i - 1] == null || g.dir[i] !== g.dir[i - 1]) continue;
        const xa = x(i - 1), xb = x(i); if(xa == null || xb == null) continue;
        c.fillStyle = 'rgba(' + (g.dir[i] > 0 ? UP : DN) + ',' + al + ')';
        c.beginPath(); c.moveTo(xa, y(A[i - 1])); c.lineTo(xb, y(A[i])); c.lineTo(xb, y(B[i])); c.lineTo(xa, y(B[i - 1])); c.closePath(); c.fill();
      }
      c.lineWidth = 2.6; c.lineJoin = 'round';
      for(let i = i0; i <= i1; i++){ if(g.st[i] == null || g.st[i - 1] == null) continue; const xa = x(i - 1), xb = x(i); if(xa == null || xb == null) continue;
        c.strokeStyle = 'rgb(' + (g.dir[i] > 0 ? UP : DN) + ')'; c.beginPath(); c.moveTo(xa, y(g.st[i - 1])); c.lineTo(xb, y(g.st[i])); c.stroke(); }
    });
  } };
  const caja = (c, txt, xx, yy, bg, fg, lado) => { // lado: 1 = cuelga hacia abajo del punto, -1 = hacia arriba, 0 = centrada
    c.font = '700 11px "Space Grotesk",sans-serif';
    const w = c.measureText(txt).width + 14, h = 19, x0 = xx - w / 2, y0 = lado > 0 ? yy + 8 : lado < 0 ? yy - h - 8 : yy - h / 2;
    c.fillStyle = bg; c.beginPath(); c.roundRect ? c.roundRect(x0, y0, w, h, 3) : c.rect(x0, y0, w, h); c.fill();
    if(lado){ c.beginPath(); const b = lado > 0 ? y0 : y0 + h; c.moveTo(xx - 5, b); c.lineTo(xx + 5, b); c.lineTo(xx, b - lado * 6); c.fill(); }
    c.fillStyle = fg; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText(txt, xx, y0 + h / 2 + .5);
    return { x0, y0, w, h };
  };
  const hits = [];
  const encima = { draw(target){
    const g = G(); if(!g) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      hits.length = 0;
      const N = g.t.length, paso = ts().options().barSpacing, W = mediaSize.width;
      // operaciones: de la entrada a la salida, con su resultado
      const ops = state.ver === '0' ? [] : result.ops.slice(state.ver === 'todas' ? 0 : -(+state.ver || 5));
      for(const p of ops){
        if(p.tb < g.t[0]) continue;
        const a = x(idxOf(p.ta)), ib = idxOf(p.tb), b = x(ib); if(a == null || b == null || b < -40 || a > W + 40) continue;
        const f = p.sal[p.sal.length - 1], ye = y(p.e), ys = y(f[1]); if(ye == null || ys == null) continue;
        const col = p.pct > 0 ? '56,255,139' : '255,61,113';
        c.setLineDash([4, 4]); c.lineWidth = 1.2; c.strokeStyle = 'rgba(' + col + ',.8)'; c.beginPath(); c.moveTo(a, ye); c.lineTo(b, ys); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgb(' + col + ')'; c.beginPath(); c.arc(b, ys, 3, 0, 7); c.fill();
        if(paso >= 1.6){ const r = caja(c, sPct(p.pct, 1), b, ys, p.pct > 0 ? 'rgba(14,44,28,.94)' : 'rgba(54,14,26,.94)', p.pct > 0 ? '#7dffb6' : '#ff9db4', p.m === 'GIRO' ? (p.d > 0 ? 1 : -1) : p.d > 0 === p.pct > 0 ? -1 : 1); hits.push(Object.assign(r, { p })); }
      }
      // etiquetas BUY / SELL
      if(paso >= .8) for(const [t, d] of g.sn){ const i = idxOf(t), xx = x(i); if(xx == null || xx < -30 || xx > W + 30) continue; const yy = y(d > 0 ? g.l[i] : g.h[i]); if(yy == null) continue;
        caja(c, d > 0 ? 'BUY' : 'SELL', xx, yy, 'rgb(' + (d > 0 ? UP : DN) + ')', d > 0 ? '#04121c' : '#fff', d); }
      // objetivo y stop de la última señal, a la derecha de la última vela
      const u = result.ultima; if(u && u.T != null){
        const xf = x(N - 1); if(xf != null){ const x0 = xf + 6 * Math.max(paso, 5), xl = Math.max(x(idxOf(u.t)) ?? xf, xf - 40 * paso);
          for(const [v, n, bg, bd, fg] of [[u.T, 'TP', 'rgba(30,77,50,.92)', '#2e7d4f', C_T], [u.s, 'SL', 'rgba(90,36,40,.92)', '#8b3a3a', C_S]]){
            const yy = y(v); if(yy == null) continue; const txt = n + ' : ' + priceEx(v); c.font = '600 11px "Space Grotesk",sans-serif'; const w = c.measureText(txt).width + 16, x1 = Math.min(x0, W - w - 3); // en celular se corre para no salirse
            c.setLineDash([5, 4]); c.lineWidth = 1; c.strokeStyle = bd; c.beginPath(); c.moveTo(xl, yy); c.lineTo(x1, yy); c.stroke(); c.setLineDash([]);
            c.fillStyle = bg; c.strokeStyle = bd; c.beginPath(); c.rect(x1, yy - 10, w, 20); c.fill(); c.stroke(); c.fillStyle = fg; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(txt, x1 + 8, yy + .5); } } }
    });
  } };
  const vB = { renderer: () => fondo, zOrder: () => 'bottom' }, vT = { renderer: () => encima, zOrder: () => 'top' };
  pSeries.attachPrimitive({ attached(p){ apiP = p; }, detached(){ apiP = null; }, paneViews(){ return [vB, vT]; }, updateAllViews(){},
    // la escala siempre deja ver el objetivo y el stop de la última señal cuando se está viendo el final del gráfico
    autoscaleInfo(a, b){ const u = result && result.ultima, g = G(); if(!u || !g || u.T == null || b < g.t.length - 2) return null; return { priceRange: { minValue: Math.min(u.T, u.s), maxValue: Math.max(u.T, u.s) } }; } });
  return { refresh(){ if(apiP && apiP.requestUpdate) apiP.requestUpdate(); }, hits };
}
const motivo = m => (info && info.motivos[m]) || m;
function opTexto(p){
  return '<b>' + (p.d > 0 ? 'Compra' : 'Venta') + '</b> · ' + fdt(p.ta) + ' → ' + fdt(p.tb) + '<br>Entró en ' + priceFmt(p.e) + ' y salió en ' + priceFmt(p.sal[p.sal.length - 1][1]) +
    '<br>' + esc(motivo(p.m)) + ' · <span class="' + cls(p.pct) + '">' + sPct(p.pct, 2) + '</span>';
}
function renderChart(){
  if(!LW) return;
  if(!pChart){
    pChart = LW.createChart($('#emPrice'), {
      autoSize: true,
      layout: { background: { type: 'solid', color: '#0b0c10' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
      grid: { vertLines: { color: '#15171d' }, horzLines: { color: '#15171d' } },
      rightPriceScale: { borderColor: '#263563', scaleMargins: { top: .08, bottom: .08 } }, timeScale: { borderColor: '#263563', rightOffset: 24, barSpacing: 8, timeVisible: true },
      localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => priceFmt(v) },
      crosshair: { mode: LW.CrosshairMode.Normal },
    });
    pSeries = pChart.addSeries(LW.CandlestickSeries, { upColor: '#8fe6e8', downColor: '#b46fd6', borderVisible: false, wickUpColor: '#c4d3d8', wickDownColor: '#9d8bab', priceLineVisible: true });
    overlay = crearOverlay();
    const tip = $('#emTip');
    pChart.subscribeCrosshairMove(prm => {
      if(!prm || !prm.point || !result){ tip.hidden = true; return; }
      const h = overlay.hits.find(r => prm.point.x >= r.x0 - 2 && prm.point.x <= r.x0 + r.w + 2 && prm.point.y >= r.y0 - 4 && prm.point.y <= r.y0 + r.h + 4);
      if(!h){ tip.hidden = true; return; }
      tip.innerHTML = opTexto(h.p); tip.hidden = false;
      const box = $('#emPrice').getBoundingClientRect(), tw = tip.offsetWidth;
      tip.style.left = Math.min(box.width - tw - 8, Math.max(8, prm.point.x + 14)) + 'px'; tip.style.top = Math.max(8, prm.point.y - tip.offsetHeight - 10) + 'px';
    });
  }
  const g = result.graf;
  pSeries.setData(g.t.map((t, i) => ({ time: t, open: g.o[i], high: g.h[i], low: g.l[i], close: g.c[i] })));
  if(resetChart){ const v = chico ? 70 : 210; pChart.timeScale().setVisibleLogicalRange({ from: g.t.length - v, to: g.t.length + (chico ? 20 : 26) }); resetChart = false; }
  renderTablero(); overlay.refresh();
}
function renderTablero(){
  const el = $('#emBoard'); el.hidden = !state.tablero; if(!state.tablero) return;
  const b = result.tablero, p = result.panel, d = (k, v, c) => '<span class="em-d">' + k + ' <b class="' + c + '">' + v + '</b></span>';
  el.innerHTML = '<div class="em-b-g"><i>Lo que muestra el indicador</i>' + d('Tendencia', b.dir > 0 ? 'ALCISTA' : 'BAJISTA', b.dir > 0 ? 'em-up' : 'em-dn') + d('Acierto', pct(p.acierto, 1), 'em-ok') + d('Ganadas', nf(p.ganadas), 'em-ok') + d('Perdidas', nf(p.perdidas), 'em-mal') + d('Total', nf(p.total), 'em-gris') + '</div>' +
    '<div class="em-b-g em-b-no"><i>Lo que no muestra</i>' + d('Borradas sin contar', nf(p.borradas), 'em-mal') + d('Acierto de verdad', pct(p.real, 1), p.real >= .5 ? 'em-ok' : 'em-mal') + '</div>';
}

/* ------------------------------------------------ resultados ------------------------------------------------ */
function lecturaPeriodo(){ return 'de ' + fdate(result.desde) + ' a ' + fdate(result.hasta) + ' (' + nf(result.n) + ' velas de ' + TFS[result.tf][1] + ')'; }
const opNombre = (id, v) => { const c = info && info.controles.find(x => x.id === id), o = c && c.op.find(x => x[0] === v); return o ? o[1] : v; };
const esBase = q => info && info.controles.every(c => c.id === 'conf' || c.id === 'salida' || q[c.id] === c.def);
const version = (cell, conf, salida) => { const m = info && info.mapa[cell], x = m && m.v[conf + '|' + salida]; return x ? { ops: x[0], neto: x[1], fb: x[2], acierto: x[3], dd: x[4], antes: x[5], despues: x[6], reco: !!x[7], desde: m.desde, hold: m.hold } : null; };
function renderRead(){
  const r = result.resumen, a = ASSETS[result.asset], T = r.todas, n = T.ops, p = result.panel, q = result.q, conf = q.conf !== 'no';
  let verdict;
  if(!n) verdict = 'En este periodo no salió ninguna operación.';
  else if(r.netoPct < 0) verdict = '<b class="dn">Veredicto: pierde plata.</b>';
  else if(r.netoPct < r.hold) verdict = '<b>Veredicto: gana, pero menos que comprar y aguantar.</b>';
  else verdict = '<b class="up">Veredicto: le ganó a comprar y aguantar.</b>';
  const m = esBase(q) ? version(result.asset + '_' + result.tf, q.conf, q.salida) : null;
  let est = '';
  if(m && m.ops) est = '<p>' + (result.desde > m.desde + 90 * 86400 ? 'En el <b>estudio largo</b> (todo el historial de ' + esc(a.name) + ' ' + TF_LBL[result.tf] + ' desde ' + fdate(m.desde) + '): $1.000 → <b class="' + cls(m.neto) + '">' + money(1000 * (1 + m.neto)) + '</b>. ' : '') +
    (m.reco ? '<b class="up">★ Pasó la prueba dura</b>: ganó antes y después de 2023 y le ganó al azar.' : m.neto < 0 ? '<b class="dn">No se recomienda</b> así.' : m.antes == null ? 'Tiene muy poca historia para confiar.' : 'Resultado dudoso: no pasó la prueba dura (ganar antes y después de 2023, y ganarle al azar).') + ' Mira la pestaña <b>¿Dónde funciona?</b></p>';
  $('#emRead').innerHTML =
    (result.aviso ? '<p class="em-aviso">' + esc(result.aviso) + '</p>' : '') +
    '<p>Siguiendo las señales' + (conf ? ' <b>confirmadas con ' + esc(opNombre('conf', q.conf)) + '</b>' : ' <b>tal cual</b>') + ' en <b>' + esc(a.name) + ' ' + TF_LBL[result.tf] + '</b>, ' + lecturaPeriodo() +
    ', <b>$1.000</b> se habrían convertido en <b class="' + cls(r.netoPct) + '">' + money(r.final) + '</b> (<span class="' + cls(r.netoPct) + '">' + sPct(r.netoPct) + '</span>). ' +
    'Comprando y aguantando sin hacer nada: <b>' + money(r.holdFinal) + '</b> (<span class="' + cls(r.hold) + '">' + sPct(r.hold) + '</span>). ' + verdict + '</p>' +
    (n ? '<p>Acertó <b>' + Math.round(T.acierto * 10) + ' de cada 10</b> operaciones (' + nf(n) + ' en total' + (conf ? '; ' + nf(r.filtradas) + ' señales no pasaron la confirmación' : '') + '). Cuando ganó, ganó en promedio <span class="up">' + sPct(T.promGan, 2) + '</span>; cuando perdió, perdió <span class="dn">' + sPct(T.promPer, 2) + '</span>. ' +
      'En el peor momento la cuenta cayó <span class="dn">' + sPct(-r.maxDD, 0) + '</span> desde su punto más alto.</p>' : '') + est +
    '<div class="em-ojo"><b>Ojo con el ' + pct(p.acierto) + ' de acierto que muestra el indicador.</b> Contó ' + nf(p.total) + ' operaciones, pero <b>borró otras ' + nf(p.borradas) + '</b> porque salió la señal contraria antes de tocar el objetivo o el stop' +
      (p.borradas ? ', y <b class="dn">' + (p.borradasMalas === p.borradas ? 'todas' : nf(p.borradasMalas) + ' de esas') + ' iban perdiendo</b>' : '') + '. Contándolas todas, el acierto de verdad es <b>' + pct(p.real) + '</b>.</div>';
}
function kpi(k, v, s, c){ return '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>'; }
function renderKpis(){
  const r = result.resumen, T = r.todas;
  $('#emKpis').innerHTML =
    kpi('Ganancia neta', sMoney(r.final - 1000), sPct(r.netoPct) + ' de $1.000', cls(r.netoPct)) +
    kpi('Operaciones', nf(T.ops), nf(T.ganadas) + ' ganadas · ' + nf(T.ops - T.ganadas) + ' perdidas') +
    kpi('% de acierto', pct(T.acierto), 'el indicador dice ' + pct(result.panel.acierto), T.acierto >= 0.5 ? 'up' : 'dn') +
    kpi('Factor de beneficio', pf(T.pf), 'ganado ÷ perdido (más de 1 = gana)', T.pf >= 1 ? 'up' : 'dn') +
    kpi('Duración promedio', dur(r.velasProm), nf(r.velasProm, 0) + ' velas por operación') +
    kpi('Caída máxima', sPct(-r.maxDD, 1), 'llegó a perder ' + money(r.maxDDabs) + ' desde el máximo', 'dn') +
    kpi('Comprar y aguantar', sPct(r.hold), money(r.holdFinal) + ' sin hacer nada', cls(r.hold));
}
const chartOpts = (h) => ({
  autoSize: true,
  layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#8891ad', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } },
  rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.08, bottom: 0.06 } },
  timeScale: { borderColor: '#1d3060', timeVisible: false, visible: h },
  localization: { locale: 'es', timeFormatter: t => fdate(t) },
  crosshair: { vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' } },
  handleScroll: false, handleScale: false,
});
let eqChart = null, ddChart = null, eqSeries = null, ddSeries = null;
function ensureEq(){
  if(eqChart || !LW) return;
  eqChart = LW.createChart($('#emEq'), Object.assign(chartOpts(true), { rightPriceScale: { borderVisible: false, mode: 1, scaleMargins: { top: 0.08, bottom: 0.06 } } }));
  eqChart.applyOptions({ localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => money(v) } });
  holdSeries = eqChart.addSeries(LW.LineSeries, { color: 'rgba(136,145,173,.75)', lineWidth: 1.5, priceLineVisible: false, lastValueVisible: true, visible: !!state.hold, crosshairMarkerVisible: false });
  eqSeries = eqChart.addSeries(LW.AreaSeries, { lineColor: '#86abff', topColor: 'rgba(91,141,239,.35)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false });
  eqSeries.createPriceLine({ price: 1000, color: 'rgba(233,237,247,.35)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' });
  ddChart = LW.createChart($('#emDd'), chartOpts(false));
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
  $('#emYears').innerHTML = A.map(y => '<div class="vm-year"><b>' + y.y + '</b><div class="vm-year-bars" title="Siguiendo las señales ' + sPct(y.est) + ' · Comprar y aguantar ' + sPct(y.hold) + '">' + bar(y.est, 'est') + bar(y.hold, 'hold') + '</div>' +
    '<div class="vm-year-v ' + cls(y.est) + '">' + sPct(y.est, 0) + '<small>aguantar ' + sPct(y.hold, 0) + '</small></div></div>').join('') +
    '<div class="vm-years-note">Barra de color = siguiendo las señales ese año · barra gris = comprar y aguantar.</div>';
}
function renderPerf(){
  const r = result.resumen, cols = result.q.dirs === 'LS' ? [['Todas', r.todas], ['Compras', r.largos], ['Ventas', r.cortos]] : [['Todas', r.todas]];
  const row = (k, f, c) => '<tr><th>' + k + '</th>' + cols.map(([, s]) => '<td class="' + (c && s.ops ? c(s) : '') + '">' + (s.ops ? f(s) : '–') + '</td>').join('') + '</tr>';
  $('#emPerf').innerHTML = '<thead><tr><th></th>' + cols.map(c => '<th>' + esc(c[0]) + '</th>').join('') + '</tr></thead><tbody>' +
    row('Ganancia', s => sMoney(s.neto), s => cls(s.neto)) +
    row('Factor de beneficio', s => pf(s.pf), s => s.pf >= 1 ? 'up' : 'dn') +
    row('Operaciones', s => nf(s.ops)) +
    row('% de acierto', s => pct(s.acierto)) +
    row('Llegaron al objetivo', s => pct(s.tp)) +
    row('Tocaron el stop', s => pct(s.stop)) +
    row('Cerradas por señal contraria', s => pct(s.giro)) +
    row('Promedio por operación', s => sPct(s.prom, 2), s => cls(s.prom)) +
    row('Promedio de las ganadoras', s => sPct(s.promGan, 2), () => 'up') +
    row('Promedio de las perdedoras', s => sPct(s.promPer, 2), () => 'dn') + '</tbody>';
}

/* ------------------------------------------------ operaciones ------------------------------------------------ */
function renderOps(){
  const O = result.ops, ab = result.abierta;
  $('#emOpsCount').textContent = nf(result.opsTotal) + ' operaciones' + (result.opsTotal > O.length ? ' (se muestran las últimas ' + nf(O.length) + ')' : '');
  const tag = p => '<span class="vm-tag ' + (p.d > 0 ? 'buy' : 'sell') + '">' + (p.d > 0 ? 'Compra' : 'Venta') + '</span>', conS = result.q.salida !== 'giro', conT = conS && result.q.salida !== 'stopgiro';
  const st = (p, v) => conS ? '<td class="dn">' + priceFmt(v) + '<small>' + sPct(-Math.abs(p.s / p.e - 1), 2) + '</small></td>' : '', ob = p => conT ? '<td class="' + (p.hit ? 'up' : '') + '">' + priceFmt(p.T) + (p.hit ? ' ✓' : '') + '</td>' : '';
  const base = result.opsTotal - O.length, H = ['<thead><tr><th>#</th><th>Lado</th><th>Entrada</th>' + (conS ? '<th>Stop</th>' : '') + (conT ? '<th>Objetivo</th>' : '') + '<th>Salida</th><th>Resultado</th><th>Capital</th></tr></thead><tbody>'];
  if(ab) H.push('<tr class="is-open"><td>' + nf(result.opsTotal + 1) + '</td><td>' + tag(ab) + '</td><td>' + fdt(ab.ta) + '<small>' + priceFmt(ab.e) + '</small></td>' + st(ab, ab.st) + ob(ab) +
    '<td>Abierta<small>' + dur(ab.v) + '</small></td><td class="' + cls(ab.pnl) + '">' + sMoney(ab.pnl) + '<small>' + sPct(ab.pct, 2) + '</small></td><td>–</td></tr>');
  for(let k = O.length - 1; k >= 0; k--){
    const p = O[k];
    H.push('<tr><td>' + nf(base + k + 1) + '</td><td>' + tag(p) + '</td><td>' + fdt(p.ta) + '<small>' + priceFmt(p.e) + '</small></td>' + st(p, p.s) + ob(p) +
      '<td>' + fdt(p.tb) + '<small>' + esc(motivo(p.m)) + ' · ' + dur(p.v) + '</small></td><td class="' + cls(p.pnl) + '">' + sMoney(p.pnl) + '<small>' + sPct(p.pct, 2) + '</small></td><td>' + money(p.cap) + '</td></tr>');
  }
  if(!O.length && !ab) H.push('<tr><td colspan="8" class="dim">Sin operaciones en este periodo.</td></tr>');
  $('#emOps').innerHTML = H.join('') + '</tbody>';
}

/* ------------------------------------------------ ¿dónde funciona? ------------------------------------------------ */
const selMC = $('#emMapConf'), selMS = $('#emMapSal');
for(const s of [selMC, selMS]) s.addEventListener('change', () => renderMapa());
function renderMapa(){
  if(!info) return;
  if(!selMC.options.length){
    const pon = (s, id, solo) => { s.innerHTML = info.controles.find(c => c.id === id).op.filter(o => !solo || solo.includes(o[0])).map(o => '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>').join(''); };
    pon(selMC, 'conf'); pon(selMS, 'salida', ['plan', 'giro']);
    const o = optsNow(); selMC.value = o.conf; selMS.value = o.salida === 'giro' ? 'giro' : 'plan';
  }
  $('#emMapNota').innerHTML = info.textos.mapa;
  const as = Object.keys(ASSETS), tfs = Object.keys(TFM).filter(t => as.some(a => info.mapa[a + '_' + t])).sort((p, q) => TFM[p][0] - TFM[q][0]), conf = selMC.value, sal = selMS.value; let gana = 0, tot = 0;
  const color = m => { const f = Math.max(-1, Math.min(1, Math.log2(Math.max(.05, 1 + m.neto)) / 3)); return f >= 0 ? 'rgba(0,229,160,' + (0.12 + f * 0.5).toFixed(2) + ')' : 'rgba(255,46,99,' + (0.12 - f * 0.45).toFixed(2) + ')'; };
  let html = '<thead><tr><th></th>' + as.map(a => '<th>' + esc(chico && a !== 'oro' ? ASSETS[a].short : ASSETS[a].name) + '</th>').join('') + '<th>Ganó en</th></tr></thead><tbody>';
  for(const t of tfs){
    let g = 0, n = 0; const abrible = !!TFS[t];
    html += '<tr><th>' + TFM[t][1] + '</th>';
    for(const a of as){
      const m = version(a + '_' + t, conf, sal);
      if(!m || !m.ops){ html += '<td class="mx-cell is-empty">–</td>'; continue; }
      if(m.ops < MINOPS){ html += '<td class="mx-cell is-empty em-pocas" title="Muy pocas operaciones para sacar una conclusión">' + m.ops + ' oper.</td>'; continue; }
      n++; if(m.neto > 0) g++;
      const tip = ASSETS[a].name + ' · ' + TFM[t][1] + ': $1.000 → ' + money(1000 * (1 + m.neto)) + ' · factor ' + pf(m.fb) + ' · ' + nf(m.ops) + ' operaciones · acierto ' + pct(m.acierto) + ' · caída máx. ' + pct(-m.dd) +
        (m.antes != null ? ' · antes de 2023 ' + sPct(m.antes) : '') + (m.despues != null ? ' · después ' + sPct(m.despues) : '') + ' · comprar y aguantar ' + sPct(m.hold);
      html += '<td class="mx-cell' + (m.reco ? ' is-reco' : '') + (a === state.asset && t === state.tf ? ' is-cur' : '') + (abrible ? '' : ' em-solo') + '" style="background:' + color(m) + '" data-' + (abrible ? 'a' : 'solo') + '="' + a + '" data-t="' + t + '" title="' + esc(tip) + '">' +
        '<b>' + (chico && m.neto >= 10 ? '×' + nf(1 + m.neto) : sPct(m.neto, 0)) + '</b><small><span>caída </span>' + pct(-m.dd) + '</small>' + (m.reco ? '<i>★</i>' : '') + '</td>';
    }
    tot += n; gana += g; html += '<td class="em-gano">' + (n ? '<b class="' + (g * 2 > n ? 'up' : g ? '' : 'dn') + '">' + g + '</b> de ' + n : '–') + '</td></tr>';
  }
  $('#emMapa').innerHTML = '<table class="mx-map em-map">' + html + '</tbody></table>';
  $('#emMapRes').innerHTML = 'Así, $1.000 terminan con ganancia en <b class="' + (gana * 2 >= tot ? 'up' : 'dn') + '">' + gana + ' de ' + tot + '</b> casillas.';
  // las que pasaron la prueba dura, de cualquier combinación
  const E = info.estudio, L = [];
  for(const [cell, m] of Object.entries(info.mapa)) for(const [k, x] of Object.entries(m.v)) if(x[7]){ const [a, t] = cell.split('_'), [c, s] = k.split('|'); L.push({ a, t, c, s, x, hold: m.hold }); }
  const ord = Object.keys(ASSETS); L.sort((p, q) => ord.indexOf(p.a) - ord.indexOf(q.a) || TFM[p.t][0] - TFM[q.t][0] || p.x[1] - q.x[1]);
  $('#emStar').innerHTML = '<thead><tr><th>Dónde y cómo</th><th>$1.000 →</th><th>Aguantando</th><th>Caída máx.</th><th>Antes de 2023</th><th>Después</th></tr></thead><tbody>' +
    L.map(o => '<tr' + (TFS[o.t] ? ' class="em-star" data-a="' + o.a + '" data-t="' + o.t + '" data-c="' + esc(o.c) + '" data-s="' + o.s + '" tabindex="0"' : '') + '><td><b>' + esc(ASSETS[o.a].name) + ' ' + (TF_LBL[o.t] || TFM[o.t][1]) + '</b> · ' + esc(o.c === 'no' ? 'Tal cual' : opNombre('conf', o.c)) + '<small>' + esc(opNombre('salida', o.s)) + '</small></td>' +
      '<td class="' + (o.x[1] > o.hold ? 'up' : '') + '">' + money(1000 * (1 + o.x[1])) + '</td><td>' + money(1000 * (1 + o.hold)) + '</td><td class="dn">' + sPct(o.x[4], 0) + '</td><td>' + sPct(o.x[5], 0) + '</td><td>' + sPct(o.x[6], 0) + '</td></tr>').join('') + '</tbody>';
  $('#emStarNota').innerHTML = 'Se probaron <b>' + nf(E.probadas) + '</b> combinaciones y solo <b>' + E.estrellas + '</b> pasaron; en verde, las <b>' + L.filter(o => o.x[1] > o.hold).length + '</b> que además le ganaron a comprar y aguantar. Con tantas pruebas, algunas pudieron pasar por pura suerte: son para seguirlas mirando, no para operar a ciegas.';
}
function abre(a, t, c, s){
  Object.assign(state, { asset: a, tf: t, tab: 'indicador' }); state.opts = { conf: c, salida: s };
  save(); resetChart = true; selA.value = a; selT.value = t; sincroniza(); showTab(); scrollTo(0, 0); run();
}
$('#emMapa').addEventListener('click', e => { const td = e.target.closest('td[data-a]'); if(td) abre(td.dataset.a, td.dataset.t, selMC.value, selMS.value); });
{ const f = e => { const r = e.target.closest('tr[data-a]'); if(r) abre(r.dataset.a, r.dataset.t, r.dataset.c, r.dataset.s); };
  $('#emStar').addEventListener('click', f); $('#emStar').addEventListener('keydown', e => { if(e.key === 'Enter') f(e); }); }

/* ------------------------------------------------ dibujar ------------------------------------------------ */
function renderTab(){
  if(state.tab === 'indicador') renderChart();
  else if(state.tab === 'resultados') renderEq();
  else if(state.tab === 'ops') renderOps();
}
function renderAll(){
  renderRead(); renderKpis(); renderYears(); renderPerf();
  const q = result.q, extra = [q.conf === 'no' ? 'tal cual' : 'con ' + opNombre('conf', q.conf)].concat(esBase(q) ? [] : ['ajustes cambiados']);
  $('#emTit').textContent = ASSETS[result.asset].name + ' ' + TF_LBL[result.tf] + ' · ' + extra.join(' · ');
  $('#emSub').textContent = ASSETS[result.asset].name + ' ' + TF_LBL[result.tf] + ' · ' + lecturaPeriodo();
  renderTab();
}

// para las pruebas automáticas
window.ESTELA = { get result(){ return result; }, get info(){ return info; }, bars, state, get hits(){ return overlay ? overlay.hits : []; } };
showTab(); run();
})();
