/* TRAMPAS DEL OCEANO - PAGINA (dic-2026, EN PRUEBAS). Laboratorio de La Guarida, caja Indicadores. Solo DIBUJA: las trampas, las
   probabilidades, los textos, los menus y los resultados los manda el servidor de SkillCash con la sesion de quien tiene acceso. La
   pagina trae las velas, se las manda una vez y pinta lo que vuelve.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', sym: 'BTCUSDT', start: Date.UTC(2017, 7, 17), col: '#f7931a' },
  eth: { name: 'Ethereum', short: 'ETH', sym: 'ETHUSDT', start: Date.UTC(2017, 7, 17), col: '#8ea2ff' },
  sol: { name: 'Solana', short: 'SOL', sym: 'SOLUSDT', start: Date.UTC(2020, 7, 11), col: '#b07bff' },
  bnb: { name: 'BNB', short: 'BNB', sym: 'BNBUSDT', start: Date.UTC(2017, 10, 6), col: '#f0b90b' },
  oro: { name: 'Oro', short: 'Oro', sym: 'PAXGUSDT', start: Date.UTC(2020, 7, 28), col: '#d9a54a' },
};
const TFS = { '5m': [300, '5 minutos', '5m'], '15m': [900, '15 minutos', '15m'], '30m': [1800, '30 minutos', '30m'], '1h': [3600, '1 hora', '1H'], '2h': [7200, '2 horas', '2H'], '4h': [14400, '4 horas', '4H'], '8h': [28800, '8 horas', '8H'], '1d': [86400, '1 día', '1D'] };
const MAXB = 50000; // velas que se bajan como máximo
const NUEVAS = { sol: 'Solana', bnb: 'BNB', xrp: 'XRP', ada: 'Cardano', doge: 'Dogecoin', ltc: 'Litecoin', link: 'Chainlink', avax: 'Avalanche', trx: 'Tron', dot: 'Polkadot' };
const STORE = 'skc-trampas-estado-v1';
const state = { asset: 'btc', tf: '4h', tab: 'trampas', verTrampas: true, verFuertes: true, verNiveles: true, est: 'fuerte', dirs: 'LS', obj: 'def', com: 'mercado', hold: false, mapa: 'F', video: 'xau' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS[state.tf]) state.tf = '4h';
if(!document.querySelector('.bc-tab[data-tab="' + state.tab + '"]')) state.tab = 'trampas';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let result = null, estudio = null;
const UP = '#00e5a0', DN = '#ff2e63', AZ = '#86abff', AU = '#d9a54a';

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => v == null || !isFinite(v) ? '–' : v >= 0 && v < 1 ? '$0' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sMoney = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + '$' + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : nf(v * 100, d) + ' %';
const sPct = (v, d) => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d == null ? (a >= 10 ? 0 : 1) : d) + ' %'; };
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const pf = v => v == null ? '–' : v >= 99 ? '∞' : nf(v, 2);
const precio = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, v >= 10000 ? 0 : v >= 100 ? 2 : v >= 1 ? 3 : 5);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const fdt = (t, seg) => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: '2-digit' }) + ((seg || TFS[state.tf][0]) < 86400 ? ' ' + hora(t) : '');
const usd = v => v >= 1e9 ? '$' + nf(v / 1e9, 1) + ' mil millones' : v >= 1e6 ? '$' + nf(v / 1e6, v >= 1e7 ? 0 : 1) + ' millones' : '$' + nf(v / 1e3, 0) + ' mil';
const diez = p => p == null ? null : Math.round(p * 10);
const deDiez = p => { const n = diez(p); return n == null ? '–' : n === 0 ? 'menos de 1 de cada 10' : n + ' de cada 10'; };
const velas = n => n === 1 ? '1 vela' : nf(n) + ' velas';

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-trampas.juanchodigital86.workers.dev';
async function api(path, body){
  const tok = await RAP.sesion();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 60000);
  try {
    const r = await fetch(SRV_BASE + path, { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(r.status === 409){ const e = new Error('faltan'); e.code = 'faltan'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ velas ------------------------------------------------ */
const bars = {}, CAMPOS = ['t', 'o', 'h', 'l', 'c', 'v'], claveV = (a, tf) => 'trampas|' + ASSETS[a].sym + '|' + tf;
const cerro = (d, tf) => Date.now() / 1000 >= d.t[d.t.length - 1] + 2 * TFS[tf][0] + 3; // ya cerró otra vela
async function loadBars(asset, tf, onProg){
  const key = asset + '_' + tf, c = bars[key], TF = TFS[tf][0] * 1000;
  if(c && !cerro(c, tf)) return c;
  const A = ASSETS[asset], from = Math.max(A.start, Math.floor((Date.now() - MAXB * TF) / TF) * TF);
  const url = s => 'https://data-api.binance.vision/api/v3/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=1000&startTime=' + s;
  const d = await RAP.bajaColumnas({ clave: claveV(asset, tf), campos: CAMPOS, desde: from, ms: TF, por: 1000, maximo: MAXB, onProg, url, previo: c && c.t.length ? c : null });
  if(d.t.length < 300) throw new Error('muy pocas velas');
  bars[key] = d;
  return d;
}

/* ------------------------------------------------ pedir y pintar ------------------------------------------------ */
const statusEl = $('#trStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }
const optsNow = () => ({ est: state.est, dirs: state.dirs, obj: state.obj, com: state.com });
const claveR = () => JSON.stringify([state.asset, state.tf, optsNow()]);
let runId = 0, deAntes = false, verGraf = '';
async function muestraUltimo(my){
  const u = await RAP.ultimo('trampas', claveR(), Math.max(2 * 36e5, Math.min(12 * 36e5, TFS[state.tf][0] * 3000)));
  if(!u || my !== runId || result) return;
  result = u.v; deAntes = true;
  status('Resultado guardado de las ' + new Date(u.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + '. Actualizando…');
  renderAll(); RAP.listo();
}
async function run(){
  const my = ++runId, asset = state.asset, tf = state.tf;
  try {
    if(!result) await muestraUltimo(my);
    if(my !== runId) return;
    let d = bars[asset + '_' + tf];
    const mismo = result && result.asset === asset && result.tf === tf;
    if(!d || cerro(d, tf)){
      if(!deAntes && !mismo) status('Bajando las velas de ' + esc(TFS[tf][1]) + ' de ' + esc(ASSETS[asset].name) + '… <span class="bc-progress-bar"><span id="trProg"></span></span>');
      d = await loadBars(asset, tf, p => { const b = document.getElementById('trProg'); if(b) b.style.width = Math.round(p * 100) + '%'; });
      if(my !== runId) return;
    }
    if(!deAntes && !mismo) status('Buscando trampas en ' + nf(d.t.length) + ' velas…');
    const opts = optsNow(); let r;
    const send = () => { const x = { asset, tf, opts, bars: {} }; for(const k of CAMPOS) x.bars[k] = d[k]; return api('/bt', x); };
    if(d.ref){ try { r = await api('/bt', { asset, tf, opts, ref: d.ref }); } catch(e){ if(e.code !== 'faltan') throw e; r = await send(); } } else r = await send();
    if(my !== runId) return;
    if(!r || !r.ok) throw new Error(r && r.error || 'servidor');
    if(d.ref !== r.ref){ d.ref = r.ref; RAP.guardaRef(claveV(asset, tf), r.ref); }
    r.asset = asset; result = r; deAntes = false; RAP.recuerda('trampas', claveR(), r);
    status(''); renderAll(); RAP.listo(); if(!viva) late();
  } catch(e){
    if(my !== runId) return;
    RAP.listo();
    if(e.code === 'sesion'){
      RAP.olvida('trampas'); result = null; deAntes = false; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; });
      status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar esta herramienta.', true);
      return;
    }
    status('No se pudo actualizar (' + esc(e.message || 'error') + '). Revisa tu conexión y <button type="button" class="bc-btn" id="trRetry">reintenta</button>.', true);
    const b = document.getElementById('trRetry'); if(b) b.onclick = run;
  }
}
/* precio de la vela que se está formando y, cuando cierra, se vuelve a calcular solo */
let viva = null;
async function late(){
  if(document.hidden || !result) return;
  const asset = state.asset, tf = state.tf, d = bars[asset + '_' + tf];
  if(d && cerro(d, tf)){ run(); return; }
  try {
    const k = await RAP.pideJSON('https://data-api.binance.vision/api/v3/klines?symbol=' + ASSETS[asset].sym + '&interval=' + tf + '&limit=1', { limite: 8000 });
    if(asset !== state.asset || tf !== state.tf || !k || !k[0]) return;
    viva = { a: asset, tf, t: k[0][0] / 1000, o: +k[0][1], h: +k[0][2], l: +k[0][3], c: +k[0][4] }; pintaViva();
  } catch(e){}
}
function pintaViva(){
  const ok = viva && viva.a === state.asset && viva.tf === state.tf, L = result && result.asset === state.asset && result.tf === state.tf ? result.hasta : 0;
  $('#trPrecio').textContent = ok ? precio(viva.c) : L ? precio(result.ahora.precio) : '–';
  const s = TFS[state.tf][0], q = ok ? Math.max(0, Math.round(viva.t + s - Date.now() / 1000)) : 0;
  $('#trHora').textContent = !ok ? '' : q < 90 ? 'la vela está cerrando' : 'la vela cierra en ' + (q < 5400 ? Math.round(q / 60) + ' min' : nf(q / 3600, 1) + ' h');
  if(ok && pSeries && verGraf === state.asset + state.tf && viva.t > L) pSeries.update({ time: viva.t, open: viva.o, high: viva.h, low: viva.l, close: viva.c });
}
setInterval(late, 15000); setInterval(() => { if(!document.hidden) pintaViva(); }, 30000);
document.addEventListener('visibilitychange', () => { if(!document.hidden) late(); });

/* ------------------------------------------------ controles ------------------------------------------------ */
function seg(el, items, cur, cb){
  el.innerHTML = items.map(([k, h]) => '<button type="button" role="radio" data-k="' + esc(k) + '" aria-checked="' + (k === cur) + '">' + h + '</button>').join('');
  el.onclick = e => { const b = e.target.closest('button'); if(!b || b.getAttribute('aria-checked') === 'true') return; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); cb(b.dataset.k); };
}
const marca = (el, k) => el.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x.dataset.k === k)));
const aLaVista = el => { const b = el.querySelector('[aria-checked="true"]'); if(b && el.scrollWidth > el.clientWidth) el.scrollLeft = b.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2; };
function cambia(a, tf){ state.asset = a; state.tf = tf; save(); marca($('#trAssets'), a); marca($('#trTfs'), tf); aLaVista($('#trAssets')); aLaVista($('#trTfs')); viva = null; pintaViva(); run(); }
seg($('#trAssets'), Object.keys(ASSETS).map(k => [k, '<i style="background:' + ASSETS[k].col + '"></i>' + esc(ASSETS[k].short)]), state.asset, k => cambia(k, state.tf));
seg($('#trTfs'), Object.keys(TFS).map(k => [k, TFS[k][2]]), state.tf, k => cambia(state.asset, k));
aLaVista($('#trTfs'));
const SEL = { est: $('#trEst'), dirs: $('#trDirs'), obj: $('#trObj'), com: $('#trCom') };
function menus(M){
  for(const k of Object.keys(SEL)){ if(!SEL[k].options.length) SEL[k].innerHTML = M[k].map(m => '<option value="' + esc(m[0]) + '">' + esc(m[1]) + '</option>').join(''); SEL[k].value = state[k]; if(SEL[k].value !== state[k]){ state[k] = M[k][0][0]; SEL[k].value = state[k]; } }
}
for(const k of Object.keys(SEL)) SEL[k].addEventListener('change', () => { state[k] = SEL[k].value; save(); run(); });
for(const [id, k] of [['#trVerTrampas', 'verTrampas'], ['#trVerFuertes', 'verFuertes'], ['#trVerNiveles', 'verNiveles']]){
  const el = $(id); el.checked = !!state[k]; el.addEventListener('change', () => { state[k] = el.checked; save(); if(overlay){ lineasPlan(); overlay.refresh(); } });
}
$('#trHold').checked = !!state.hold;
$('#trHold').addEventListener('change', e => { state.hold = e.target.checked; save(); if(result) renderEq(); });
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; save(); showTab(); }));
function showTab(){
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
  $('#trBar').hidden = /donde|video/.test(state.tab);
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab || (/trampas|prueba/.test(state.tab) && !result) || (/donde|video/.test(state.tab) && !estudio); });
  if(/donde|video/.test(state.tab)) loadEstudio();
  if(result) renderTab();
}
function renderAll(){ menus(result.menu); pintaViva(); showTab(); }
function renderTab(){
  if(state.tab === 'trampas'){ renderAhora(); renderChart(); renderProb(); renderDos(); }
  if(state.tab === 'prueba') renderPrueba();
  if(state.tab === 'donde' && estudio) renderDonde();
}

/* ------------------------------------------------ ahora ------------------------------------------------ */
function escalera(z, techo){
  const pr = result.prob, g = p => p == null ? '' : p >= 0.6 ? 'dn' : p >= 0.4 ? 'au' : 'up', verbo = techo ? 'por encima de' : 'por debajo de';
  return '<ul class="tr-esc">' +
    '<li><span>Cierra apenas pasando, antes de <b>' + precio(z.pegada) + '</b></span><span class="' + g(pr[0]) + '">' + deDiez(pr[0]) + '<br>trampa</span></li>' +
    '<li><span>Cierra en el medio</span><span class="' + g(pr[1]) + '">' + deDiez(pr[1]) + '<br>trampa</span></li>' +
    '<li><span>Cierra lejos, ' + verbo + ' <b>' + precio(z.fuerte) + '</b></span><span class="' + g(pr[2]) + '">' + deDiez(pr[2]) + '<br>trampa</span></li></ul>';
}
function renderAhora(){
  const A = result.ahora, a = ASSETS[result.asset], G = result.textos.grados, p = A.pend[0], u = A.ultima, F = result.dos.fuerte.abierta; let h = '', tal = false;
  if(p){
    tal = true;
    h = '<h2 class="tr-ah-h">' + (p.d > 0 ? 'Rompió un techo' : 'Rompió un piso') + ' en ' + precio(p.p) + '. Todavía puede ser trampa.</h2>' +
      '<p>Cerró en <b>' + precio(p.c) + '</b> (' + fdt(p.t) + '), una ruptura ' + esc(G[p.g][0].toLowerCase()) + '. De cada 10 así, <b>' + (diez(p.prob) === 0 ? 'menos de 1 termina' : diez(p.prob) + ' terminan') + ' en trampa</b>. ' +
      (p.quedan > 0 ? 'Se sabe en ' + (p.quedan === 1 ? 'la próxima vela' : 'las próximas ' + velas(p.quedan)) + ': si vuelve a cerrar ' + (p.d > 0 ? 'por debajo' : 'por encima') + ' de ' + precio(p.p) + ', era trampa.' : '') + '</p>';
  } else if(u && u.hace <= 5){
    h = '<h2 class="tr-ah-h ' + (u.d > 0 ? 'up' : 'dn') + '">' + (u.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados') + ' en ' + precio(u.p) + '</h2>' +
      '<p>La trampa se confirmó ' + (u.hace === 0 ? 'en la última vela' : 'hace ' + velas(u.hace)) + '. Ojo: por sí sola <b>no es una señal para entrar</b>; abajo están las cuentas.</p>';
  } else {
    h = '<h2 class="tr-ah-h">' + esc(a.name) + ' no está rompiendo nada ahora</h2><p>' + (u ? 'La última trampa fue el ' + fdt(u.t) + ' en ' + precio(u.p) + ' (' + (u.d > 0 ? 'vendedores' : 'compradores') + ' atrapados). ' : '') + 'Mira también el techo y el piso más cercanos, y qué esperar si los rompe.</p>';
  }
  if(F) h += '<p>Hay una <b>ruptura fuerte en marcha</b>: ' + (F.d > 0 ? 'compra' : 'venta') + ' desde ' + precio(F.e) + ' (' + fdt(F.ta) + '), stop en <span class="dn">' + precio(F.s) + '</span> y objetivo en <span class="up">' + precio(F.T) + '</span>.</p>';
  const L = result.largo, dice = { si: '<b class="up">ha funcionado</b>', no: '<b class="dn">pierde plata</b>', duda: '<b class="au">es dudoso</b>', pocas: '<b class="au">tiene muy pocos casos para saber</b>' };
  if(L && L.F.n) h += '<p>Según el historial, aquí entrar en la trampa ' + dice[L.T.ver] + ' y seguir la ruptura fuerte ' + dice[L.F.ver] + '.</p>';
  const lado = (z, techo) => '<div class="tr-ah"><div class="tr-ah-top"><span class="tr-ah-k">' + (techo ? 'Techo más cercano' : 'Piso más cercano') + '</span><span class="tr-ah-d">' + (z ? 'desde el ' + fdt(z.t) : '') + '</span></div>' +
    (z ? '<div class="tr-ah-top" style="margin-top:4px"><span class="tr-ah-p">' + precio(z.p) + '</span><span class="tr-ah-d">a ' + pct(Math.abs(z.dist), 2) + ' del precio</span></div>' + escalera(z, techo) : '<p>No hay ninguno sin romper en este historial.</p>') + '</div>';
  $('#trAhora').innerHTML = '<div class="tr-ah tr-ah-main' + (tal ? ' is-tal' : '') + '"><span class="tr-ah-k">' + esc(a.name) + ' en ' + TFS[result.tf][1] + ' · ahora</span>' + h + '</div>' + lado(A.cerca.techo, true) + lado(A.cerca.piso, false);
}

/* ------------------------------------------------ gráfico ------------------------------------------------ */
let pChart = null, pSeries = null, overlay = null, pLineas = [];
/* operación abierta de la ruptura fuerte: entrada, stop y objetivo en la escala */
function lineasPlan(){
  pLineas.forEach(l => pSeries.removePriceLine(l)); pLineas = []; const o = result.dos.fuerte.abierta; if(!o || !state.verFuertes) return;
  for(const [p, c, t] of [[o.e, AZ, 'Entrada'], [o.s, DN, 'Stop'], [o.T, UP, 'Objetivo']]) if(p != null) pLineas.push(pSeries.createPriceLine({ price: p, color: c, lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: t }));
}
function crearOverlay(){
  let apiP = null; const hits = [], ts = () => pChart.timeScale();
  const idxOf = t => { const T = result.graf.t; let lo = 0, hi = T.length - 1; while(lo < hi){ const m = (lo + hi) >> 1; if(T[m] < t) lo = m + 1; else hi = m; } return lo; };
  const x = i => ts().logicalToCoordinate(i), y = p => pSeries.priceToCoordinate(p);
  const zonas = { draw(target){
    if(!result) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize: M }) => {
      hits.length = 0;
      const N = result.graf.t.length, paso = ts().options().barSpacing, dentro = (a, b) => b > -20 && a < M.width + 20;
      const linea = (x1, x2, yy, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, yy); c.lineTo(x2, yy); c.stroke(); c.setLineDash([]); };
      if(state.verNiveles) for(const z of result.vivos){ const a = x(idxOf(z.t)), yy = y(z.p); if(a == null || yy == null) continue; linea(Math.max(0, a), M.width, yy, 'rgba(207,214,232,.45)', 1, [2, 4]); }
      if(state.verTrampas) for(const z of result.trampas){
        const a = x(idxOf(z.tb)), b = x(idxOf(z.t)), j = x(idxOf(z.tj)); if(a == null || b == null || !dentro(Math.min(a, j == null ? a : j), b)) continue;
        const y1 = y(z.p), y2 = y(z.x); if(y1 == null || y2 == null) continue;
        const col = z.d > 0 ? UP : DN, x0 = a - paso / 2, x1 = b + paso / 2, top = Math.min(y1, y2), hh = Math.max(3, Math.abs(y2 - y1));
        if(j != null) linea(j, a, y1, z.d > 0 ? 'rgba(0,229,160,.5)' : 'rgba(255,46,99,.5)', 1, [4, 3]);
        c.fillStyle = z.d > 0 ? 'rgba(0,229,160,.2)' : 'rgba(255,46,99,.2)'; c.fillRect(x0, top, x1 - x0, hh);
        c.strokeStyle = col; c.lineWidth = 1; c.strokeRect(x0 + .5, top + .5, x1 - x0 - 1, hh - 1);
        hits.push({ x0: x0 - 3, y0: top - 4, w: x1 - x0 + 6, h: hh + 8, z });
      }
      const L = N - 1;
      for(const r of result.rup){
        const tal = r.f < 0; if(!tal && !(state.verFuertes && r.g === 2)) continue;
        const i = idxOf(r.t), a = x(i), j = x(idxOf(r.tj)); if(a == null || !dentro(j == null ? a : j, a)) continue;
        const yy = y(r.p); if(yy == null) continue; const col = tal ? AU : AZ, fallo = r.f > 0;
        c.globalAlpha = fallo ? .5 : 1; if(j != null) linea(j, tal ? x(L) + paso : a, yy, col, tal ? 1.5 : 1.3, tal ? [5, 3] : null);
        // flecha en la vela que rompió: llena = siguió; hueca = al final era trampa
        const ye = r.d > 0 ? y(result.graf.l[i]) + 9 : y(result.graf.h[i]) - 9, s = Math.max(4, Math.min(7, paso)) * r.d;
        c.beginPath(); c.moveTo(a, ye - s * .2); c.lineTo(a - Math.abs(s), ye + s * 1.3); c.lineTo(a + Math.abs(s), ye + s * 1.3); c.closePath();
        if(fallo){ c.strokeStyle = col; c.lineWidth = 1.3; c.stroke(); } else { c.fillStyle = col; c.fill(); }
        c.globalAlpha = 1; hits.push({ x0: a - 9, y0: Math.min(ye - 12, yy - 5), w: 18, h: Math.abs(ye - yy) + 24, r });
      }
      // nombre de la zona solo cuando hay espacio, sin montarse uno sobre otro
      if(state.verTrampas && paso >= 5){
        c.font = '600 11px "Space Grotesk",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const puestos = [];
        for(let k = hits.length - 1; k >= 0; k--){ const q = hits[k]; if(!q.z) continue;
          const t = q.z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados', w = c.measureText(t).width + 12, cx = Math.max(w / 2 + 4, Math.min(M.width - w / 2 - 4, q.x0 + q.w / 2)), cy = q.z.d > 0 ? q.y0 + q.h + 11 : q.y0 - 11;
          if(cy < 10 || cy > M.height - 10 || puestos.some(o => Math.abs(o[0] - cx) < (o[2] + w) / 2 + 4 && Math.abs(o[1] - cy) < 20)) continue; puestos.push([cx, cy, w]);
          c.fillStyle = '#0b1228'; c.beginPath(); if(c.roundRect) c.roundRect(cx - w / 2, cy - 9, w, 18, 4); else c.rect(cx - w / 2, cy - 9, w, 18); c.fill(); c.strokeStyle = q.z.d > 0 ? 'rgba(0,229,160,.55)' : 'rgba(255,46,99,.55)'; c.lineWidth = 1; c.stroke();
          c.fillStyle = q.z.d > 0 ? UP : '#ff8fa8'; c.fillText(t, cx, cy + .5); }
      }
    });
  } };
  const v = { renderer: () => zonas, zOrder: () => 'top' };
  pSeries.attachPrimitive({ attached(p){ apiP = p; }, detached(){ apiP = null; }, paneViews(){ return [v]; }, updateAllViews(){} });
  return { refresh(){ if(apiP && apiP.requestUpdate) apiP.requestUpdate(); }, hits };
}
function cuenta(h){
  const G = result.textos.grados;
  if(h.z){ const z = h.z, n = Math.round((z.t - z.tb) / TFS[result.tf][0]);
    return '<b class="' + (z.d > 0 ? 'up' : 'dn') + '">' + (z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados') + '</b><br>' + (z.d > 0 ? 'Rompió el piso' : 'Rompió el techo') + ' de <b>' + precio(z.p) + '</b> el ' + fdt(z.tb) + ', llegó hasta <b>' + precio(z.x) + '</b> y ' + (n === 1 ? 'a la vela siguiente' : velas(n) + ' después') + ' ya estaba adentro otra vez.' +
      (z.n > 1 ? '<br>Atrapó ' + z.n + ' niveles a la vez.' : '') + (z.usd ? '<br>Se negociaron <b>' + usd(z.usd) + '</b> afuera (solo en Binance).' : ''); }
  const r = h.r;
  return '<b style="color:' + (r.f < 0 ? AU : AZ) + '">' + (r.d > 0 ? 'Rompió el techo' : 'Rompió el piso') + ' de ' + precio(r.p) + '</b><br>' + fdt(r.t) + ' · ruptura ' + esc(G[r.g][0].toLowerCase()) + '.<br>' +
    (r.f < 0 ? 'Todavía no se sabe si es trampa: ' + deDiez(result.prob[r.g]) + ' así lo son.' : r.f > 0 ? 'Al final <b>era trampa</b>: volvió adentro en ' + velas(r.f) + '.' : 'Iba en serio: no volvió adentro.');
}
function renderChart(){
  if(!LW) return;
  $('#trChartTit').textContent = 'Trampas de ' + ASSETS[result.asset].name + ' en ' + TFS[result.tf][1];
  if(!pChart){
    pChart = LW.createChart($('#trPrice'), {
      autoSize: true,
      layout: { background: { type: 'solid', color: '#101131' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
      grid: { vertLines: { color: 'rgba(43,68,130,.22)' }, horzLines: { color: 'rgba(43,68,130,.22)' } },
      rightPriceScale: { borderColor: '#2b4482' }, timeScale: { borderColor: '#2b4482', rightOffset: 8, timeVisible: true },
      localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => precio(v) }, crosshair: { mode: LW.CrosshairMode.Normal },
    });
    pSeries = pChart.addSeries(LW.CandlestickSeries, { upColor: '#8fa3cc', downColor: '#3a4a78', borderUpColor: '#8fa3cc', borderDownColor: '#6a7cab', wickUpColor: '#8fa3cc', wickDownColor: '#6a7cab' });
    overlay = crearOverlay();
    const tip = $('#trTip'), mira = prm => {
      if(!prm || !prm.point || !result){ tip.hidden = true; return; }
      const { x, y } = prm.point, h = overlay.hits.filter(r => x >= r.x0 && x <= r.x0 + r.w && y >= r.y0 && y <= r.y0 + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if(!h){ tip.hidden = true; return; }
      tip.innerHTML = cuenta(h); tip.hidden = false;
      const box = $('#trPrice').getBoundingClientRect(), w = tip.offsetWidth, hh = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(box.width - w - 8, x + 16)) + 'px'; tip.style.top = (y - hh - 12 > 6 ? y - hh - 12 : Math.min(box.height - hh - 8, y + 16)) + 'px';
    };
    pChart.subscribeCrosshairMove(mira); pChart.subscribeClick(mira);
  }
  const g = result.graf, k = result.asset + result.tf;
  pSeries.setData(g.t.map((t, i) => ({ time: t, open: g.o[i], high: g.h[i], low: g.l[i], close: g.c[i] })));
  if(verGraf !== k){ verGraf = k; pChart.priceScale('right').applyOptions({ autoScale: true }); const n = Math.max(60, Math.min(170, $('#trPrice').clientWidth / 7)); pChart.timeScale().setVisibleLogicalRange({ from: g.t.length - n, to: g.t.length + 8 }); }
  lineasPlan(); pintaViva(); overlay.refresh();
}

/* ------------------------------------------------ probabilidad y las dos formas ------------------------------------------------ */
function renderProb(){
  const G = result.textos.grados, L = result.largo, C = L ? L.C : result.aqui, n = C.reduce((a, x) => a + x[0], 0), t = C.reduce((a, x) => a + x[1], 0);
  $('#trProb').innerHTML = '<p class="tr-note" style="margin-top:0">En ' + esc(ASSETS[result.asset].name) + ' de ' + TFS[result.tf][1] + ', <b>' + deDiez(t / n) + '</b> rupturas terminan en trampa (' + nf(n) + ' rupturas desde ' + fdate(L ? L.desde : result.desde) + '). La pista está en qué tan lejos cierra la vela que rompe:</p>' +
    C.map((x, i) => { const p = x[0] ? x[1] / x[0] : null, k = diez(p) || 0; return '<div class="tr-pb"><div class="tr-pb-n">' + esc(G[i][0]) + '<small>' + esc(G[i][1]) + '</small></div><div class="tr-pb-v">' + pct(p) + ' trampa<small>' + nf(x[0]) + ' casos</small></div><div class="tr-diez" aria-hidden="true">' + Array.from({ length: 10 }, (_, j) => '<i class="' + (j < k ? 't' : '') + '"></i>').join('') + '</div></div>'; }).join('') +
    '<p class="bc-dim tr-note">' + esc(result.textos.ojo) + '</p>';
}
const VER = { si: ['up', 'Ha funcionado'], no: ['dn', 'Pierde plata'], duda: ['au', 'Dudoso'], pocas: ['au', 'Muy pocas operaciones'] };
function renderDos(){
  const L = result.largo, T = result.textos, hay = L && L.F.n; if(!hay){ $('#trDos').innerHTML = '<p class="bc-dim">Sin estudio para esta combinación.</p>'; return; }
  const caja = (k, tit, x, txt) => { const v = VER[x.ver]; return '<div class="tr-f"><div class="tr-f-h"><span>' + tit + '</span><span class="' + v[0] + '">' + v[1] + '</span></div><p>' + esc(txt) + '</p><p>$1.000 → <b class="' + (x.f >= 1000 ? 'up' : 'dn') + '">' + money(x.f) + '</b> en ' + nf(x.n) + ' operaciones desde ' + fdate(L.desde) + '. Peor caída: ' + pct(x.dd) + '.</p><button type="button" class="bc-btn" data-est="' + k + '">Ver la prueba</button></div>'; };
  $('#trDos').innerHTML = '<div class="tr-dos">' + caja('trampa', 'Entrar en la trampa', L.T, T.entrar) + caja('fuerte', 'Seguir la ruptura fuerte', L.F, T.fuerte) + '</div><p class="bc-dim tr-note">' + esc(T.cuenta) + '</p>';
  $('#trQue').innerHTML = '<p>' + esc(T.trampa) + '</p><p>' + T.quien + '</p>';
}
$('#trDos').addEventListener('click', e => { const b = e.target.closest('[data-est]'); if(!b) return; const igual = state.est === b.dataset.est && state.obj === 'def' && state.dirs === 'LS' && state.com === 'mercado'; Object.assign(state, { est: b.dataset.est, obj: 'def', dirs: 'LS', com: 'mercado', tab: 'prueba' }); save(); showTab(); window.scrollTo(0, 0); if(!igual) run(); });

/* ------------------------------------------------ la prueba ------------------------------------------------ */
const chartOpts = () => ({ autoSize: true,
  layout: { background: { type: 'solid', color: '#0f1c3b' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(43,68,130,.35)' } }, rightPriceScale: { borderVisible: false, scaleMargins: { top: .08, bottom: .06 } }, timeScale: { borderColor: '#1d3060', fixLeftEdge: true, fixRightEdge: true },
  localization: { locale: 'es', timeFormatter: t => fdate(t), priceFormatter: v => money(v) }, handleScroll: false, handleScale: false });
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>';
let eqChart = null, eqS = null, eqH = null;
function renderEq(){
  if(!LW) return; const E = result.prueba.eq;
  if(!eqChart){ eqChart = LW.createChart($('#trEq'), chartOpts());
    eqH = eqChart.addSeries(LW.LineSeries, { color: 'rgba(152,161,189,.8)', lineWidth: 1.5, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false });
    eqS = eqChart.addSeries(LW.AreaSeries, { lineColor: AZ, topColor: 'rgba(91,141,239,.32)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false });
    eqS.createPriceLine({ price: 1000, color: 'rgba(247,246,251,.4)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' }); }
  eqS.setData(E.map(p => ({ time: p[0], value: p[1] }))); eqH.setData(state.hold ? E.map(p => ({ time: p[0], value: p[2] })) : []); eqChart.timeScale().fitContent();
}
function renderPrueba(){
  const P = result.prueba, R = P.resumen, T = R.todas, a = ASSETS[result.asset], g = R.final - 1000, x = result.textos, fu = P.q.est === 'fuerte';
  const menu = k => (result.menu[k].find(m => m[0] === P.q[k]) || ['', ''])[1];
  const ver = !T.ops ? 'No salió ninguna operación con estos ajustes.' : g < 0 ? '<b class="dn">Pierde plata.</b>' : T.ops < 30 ? '<b class="au">Gana, pero con tan pocas operaciones no se puede confiar.</b>' : T.pf < 1.15 ? '<b class="au">Gana muy poquito: un cambio pequeño lo vuelve pérdida.</b>' : '<b class="up">Gana después de comisiones.</b>';
  $('#trRead').innerHTML = '<p>' + esc(menu('est')) + ' en <b>' + esc(a.name) + ' de ' + TFS[result.tf][1] + '</b>, del ' + fdate(result.desde) + ' al ' + fdate(result.hasta) + ': <b>$1.000</b> se vuelven <b class="' + cls(g) + '">' + money(R.final) + '</b>. ' + ver + '</p>' +
    (T.ops ? '<p>Ganó ' + nf(T.ganadas) + ' de ' + nf(T.ops) + ' (' + deDiez(T.acierto) + '). Con $1.000 en la cuenta, cuando gana son <span class="up">' + sMoney(T.promGan) + '</span> en promedio y cuando pierde <span class="dn">' + sMoney(T.promPer) + '</span>. Comprar y aguantar en ese mismo tiempo: ' + money(R.hold) + '.</p>' : '');
  $('#trKpis').innerHTML = kpi('Ganancia', sMoney(g), 'de $1.000', cls(g)) + kpi('Operaciones', nf(T.ops), nf(R.alMes, R.alMes < 10 ? 1 : 0) + ' al mes') + kpi('Aciertos', pct(T.acierto), T.ganadas + ' ganadas') +
    kpi('Por cada $1 perdido', '$' + pf(T.pf), 'ganó (más de $1 = gana)', T.pf >= 1 ? 'up' : 'dn') + kpi('Peor caída', pct(-R.dd), 'desde el punto más alto', 'dn') + kpi('Peor racha', nf(R.racha), 'pérdidas seguidas') + kpi('Comisiones', money(R.comisiones), 'pagadas en total');
  renderEq();
  const A = P.anual, mx = Math.max(.05, ...A.map(y => Math.abs(y.est)));
  $('#trYears').innerHTML = A.map(y => '<div class="vm-year"><b>' + y.y + '</b><div class="vm-year-bars"><div class="vm-yb est"><span class="' + (y.est < 0 ? 'neg' : '') + '" style="' + (y.est < 0 ? 'right:50%' : 'left:50%') + ';width:' + Math.min(50, Math.abs(y.est) / mx * 50) + '%"></span></div></div><div class="vm-year-v ' + cls(y.est) + '">' + sPct(y.est) + '<small>' + nf(y.ops) + ' op.</small></div></div>').join('');
  const cols = P.q.dirs === 'LS' ? [['Todas', T], ['Compras', R.compras], ['Ventas', R.ventas]] : [['Todas', T]], fila = (k, f, c) => '<tr><th>' + k + '</th>' + cols.map(([, s]) => '<td class="' + (c ? c(s) : '') + '">' + f(s) + '</td>').join('') + '</tr>';
  $('#trPerf').innerHTML = '<thead><tr><th></th>' + cols.map(c => '<th>' + c[0] + '</th>').join('') + '</tr></thead><tbody>' + fila('Ganancia', s => sMoney(s.neto), s => cls(s.neto)) + fila('Operaciones', s => nf(s.ops)) + fila('Aciertos', s => pct(s.acierto)) + fila('Ganó por cada $1 perdido', s => '$' + pf(s.pf), s => s.pf >= 1 ? 'up' : 'dn') + fila('Promedio cuando gana', s => sMoney(s.promGan), () => 'up') + fila('Promedio cuando pierde', s => sMoney(s.promPer), () => 'dn') + '</tbody>';
  $('#trComo').textContent = (P.q.obj === '24' && fu ? x.salida24 : fu ? x.fuerte : x.entrar) + ' ' + x.cuenta;
  const O = P.ops.slice(-200).reverse(), ab = P.abierta; $('#trOpsTit').textContent = 'Operaciones' + (P.opsTotal > 200 ? ' (las últimas 200 de ' + nf(P.opsTotal) + ')' : '');
  const tr = (o, viva) => '<tr' + (viva ? ' class="is-open"' : '') + '><td>' + fdt(o.ta) + '<small>' + (viva ? 'abierta' : velas(o.v)) + '</small></td><td><span class="vm-tag ' + (o.d > 0 ? 'buy">Compra' : 'sell">Venta') + '</span></td><td>' + precio(o.e) + '</td><td>' + precio(o.s) + '</td><td>' + (o.T == null ? '–' : precio(o.T)) + '</td><td>' + (viva ? 'Sigue abierta' : esc(result.motivos[o.m] || o.m)) + '</td><td class="' + cls(o.usd) + '">' + (viva ? '–' : sMoney(o.usd)) + '</td><td>' + (viva ? '–' : money(o.cap)) + '</td></tr>';
  $('#trOps').innerHTML = '<thead><tr><th>Entrada</th><th>Tipo</th><th>Precio</th><th>Stop</th><th>Objetivo</th><th>Cómo cerró</th><th>Por cada $1.000</th><th>Cuenta</th></tr></thead><tbody>' + (ab ? tr(ab, true) : '') + (O.length ? O.map(o => tr(o)).join('') : '<tr><td colspan="8">No hay operaciones.</td></tr>') + '</tbody>';
}

/* ------------------------------------------------ dónde funciona ------------------------------------------------ */
let pidiendo = null;
function loadEstudio(){
  if(estudio){ if(state.tab === 'video') renderVideo(); if(state.tab === 'donde') renderDonde(); return; }
  if(pidiendo) return; if(!deAntes) status('Cargando el estudio…');
  pidiendo = api('/estudio').then(r => { if(!r || !r.ok) throw new Error('servidor'); estudio = r; if(/donde|video/.test(state.tab)){ status(''); showTab(); } RAP.listo(); })
    .catch(e => { if(!/donde|video/.test(state.tab)) return; if(e.code === 'sesion') status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar esta herramienta.', true);
      else { status('No se pudo cargar el estudio. <button type="button" class="bc-btn" id="trRetry2">Reintentar</button>', true); $('#trRetry2').onclick = () => { status(''); loadEstudio(); }; } }).finally(() => { pidiendo = null; });
}
const FONDO = { si: 'rgb(0 229 160 / .22)', no: 'rgb(255 46 99 / .2)', duda: 'rgb(217 165 74 / .18)', pocas: 'rgb(152 161 189 / .1)' };
const celda = (x, extra) => !x || !x.n ? '<td class="bc-dim">–</td>' : '<td style="background:' + FONDO[x.ver] + '" ' + (extra || '') + ' title="' + VER[x.ver][1] + ': ganó $' + pf(x.fb) + ' por cada $1 perdido, peor caída ' + pct(x.dd) + '"><b>' + money(x.f) + '</b><small>' + nf(x.n) + ' op.</small></td>';
function renderDonde(){
  const M = estudio.mapa, tfs = Object.keys(TFS), k = state.mapa;
  seg($('#trMapaSeg'), [['F', 'Seguir la fuerte'], ['T', 'Entrar en la trampa'], ['P', 'Cuántas son trampa']], k, v => { state.mapa = v; save(); renderDonde(); });
  $('#trMapaTxt').innerHTML = k === 'P' ? estudio.textos.cuantas : estudio.textos.mapa;
  $('#trMapa').innerHTML = '<table class="tr-map"><thead><tr><th></th>' + tfs.map(t => '<th>' + TFS[t][2] + '</th>').join('') + '</tr></thead><tbody>' + Object.keys(ASSETS).map(a => '<tr><th>' + esc(ASSETS[a].name) + '</th>' + tfs.map(t => { const x = M[a] && M[a][t], ex = 'data-a="' + a + '" data-t="' + t + '"' + (a === state.asset && t === state.tf ? ' class="is-cur"' : '');
    if(k !== 'P') return celda(x && x[k], ex); if(!x) return '<td>–</td>'; return '<td ' + ex + ' style="background:rgb(91 141 239 / .14)"><b>' + pct(x.todas) + '</b><small>lejos: ' + pct(x.lejos) + '</small></td>'; }).join('') + '</tr>').join('') + '</tbody></table>';
  const caja = $('#trMapa'), cur = caja.querySelector('.is-cur'); if(cur && caja.scrollWidth > caja.clientWidth) caja.scrollLeft = cur.offsetLeft - caja.clientWidth / 2; // en celular abre en la columna elegida
  const X = estudio.examen, tf4 = Object.keys(Object.values(X)[0]);
  $('#trExamenTxt').innerHTML = estudio.textos.examen;
  $('#trExamen').innerHTML = '<table class="tr-map is-ex"><thead><tr><th></th>' + tf4.map(t => '<th>' + TFS[t][2] + '</th>').join('') + '</tr></thead><tbody>' + Object.keys(X).map(c => '<tr><th>' + esc(NUEVAS[c] || c.toUpperCase()) + '</th>' + tf4.map(t => celda(X[c][t])).join('') + '</tr>').join('') + '</tbody></table>';
}
$('#trMapa').addEventListener('click', e => { const c = e.target.closest('td[data-a]'); if(!c) return; if(state.mapa !== 'P') Object.assign(state, { est: state.mapa === 'F' ? 'fuerte' : 'trampa', obj: 'def', dirs: 'LS', com: 'mercado' }); state.tab = state.mapa === 'P' ? 'trampas' : 'prueba'; save(); showTab(); window.scrollTo(0, 0); cambia(c.dataset.a, c.dataset.t); });

/* ------------------------------------------------ el video ------------------------------------------------ */
const COL_COS = ['#98a1bd', UP, AU, DN];
let vChart = null, vS = [];
function renderVideo(){
  const V = estudio.video, X = V.xau, T = estudio.textos; if(!V[state.video]) state.video = 'xau';
  const v = V[state.video], COS = estudio.costos.map(([k, n], i) => [k, n, COL_COS[i]]);
  seg($('#trVSeg'), T.historiales, state.video, k => { state.video = k; save(); renderVideo(); });
  $('#trVRead').innerHTML = T.video;
  $('#trCostos').innerHTML = COS.map(([k, n, c]) => { const x = v.costos[k]; return '<div class="tr-c"><div class="tr-c-k"><i style="background:' + c + '"></i>' + n + '</div><div class="tr-c-v ' + (x.f >= 1000 ? 'up' : 'dn') + '">' + money(x.f) + '</div><div class="tr-c-s">' + (k === 'nada' ? 'solo para comparar' : 'pagó ' + money(x.pago) + ' en costos') + '</div></div>'; }).join('');
  if(LW){
    if(!vChart){ vChart = LW.createChart($('#trVEq'), chartOpts()); vS = COS.map(([k, , c]) => vChart.addSeries(LW.LineSeries, { color: c, lineWidth: k === 'nada' ? 1.5 : 2, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false })); vS[0].createPriceLine({ price: 1000, color: 'rgba(247,246,251,.4)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' }); }
    const C = v.curva.filter((p, i) => !i || p[0] > v.curva[i - 1][0]); vS.forEach((s, i) => s.setData([{ time: v.desde, value: 1000 }].concat(C.filter(p => p[0] > v.desde).map(p => ({ time: p[0], value: p[i + 1] }))))); vChart.timeScale().fitContent();
  }
  $('#trVNote').textContent = 'Del ' + fdate(v.desde) + ' al ' + fdate(v.hasta) + ': ' + T.notas[state.video];
  $('#trVDias').innerHTML = '<thead><tr><th>Entrada</th><th>Tipo</th><th>Precio</th><th>Cómo cerró</th><th>Sin costos</th><th>En exchange</th></tr></thead><tbody>' + X.dias2.map(o => '<tr><td>' + new Date(o.ta * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', timeZone: 'America/New_York' }) + ' ' + new Date(o.ta * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + '</td><td><span class="vm-tag ' + (o.d > 0 ? 'buy">Compra' : 'sell">Venta') + '</span></td><td>' + nf(o.e, 2) + '</td><td>' + (o.m === 'OBJ' ? 'Objetivo' : 'Stop') + '</td><td class="' + cls(o.nada) + '">' + sMoney(o.nada) + '</td><td class="' + cls(o.mercado) + '">' + sMoney(o.mercado) + '</td></tr>').join('') + '</tbody>';
  $('#trVDiasTxt').textContent = T.dias;
  $('#trVAnual').innerHTML = '<thead><tr><th>Año</th><th>Oper.</th><th>Ganó</th><th>Sin costos</th><th>Bróker</th><th>Exchange</th></tr></thead><tbody>' + v.anual.map(y => '<tr><td>' + y[0] + '</td><td>' + nf(y[1]) + '</td><td>' + pct(y[2]) + '</td>' + [3, 4, 5].map(i => '<td class="' + cls(y[i]) + '">' + sPct(y[i]) + '</td>').join('') + '</tr>').join('') + '</tbody>';
}

showTab(); run();
})();
