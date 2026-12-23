/* TRAMPAS DEL OCEANO - PAGINA (dic-2026). Semaforo de rupturas. Laboratorio de La Guarida, caja Indicadores. Solo DIBUJA: las luces, las
   trampas, los textos y las cuentas los manda el servidor de SkillCash con la sesion de quien tiene acceso. La pagina trae las velas, se las
   manda una vez y pinta lo que vuelve. Candado: igual que La Guarida (WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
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
const STORE = 'skc-trampas-estado-v2';
const state = { asset: 'btc', tf: '4h', tab: 'trampas', verLuces: true, verTrampas: true, verNiveles: true, obs: 'btc', hold: false };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS[state.tf]) state.tf = '4h';
const OBS_A = ['btc', 'eth', 'sol', 'bnb'], OBS_TF = '4h';
if(!OBS_A.includes(state.obs)) state.obs = 'btc';
if(!document.querySelector('.bc-tab[data-tab="' + state.tab + '"]')) state.tab = 'trampas';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let result = null, estudio = null;
const AZ = '#86abff', LUZ = ['#ff2e63', '#ffc042', '#00e5a0'];

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => v == null || !isFinite(v) ? '–' : v >= 0 && v < 1 ? '$0' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sMoney = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + '$' + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : nf(v * 100, d) + ' %';
const sPct = (v, d) => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d == null ? (a >= 10 ? 0 : 1) : d) + ' %'; };
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const precio = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, v >= 10000 ? 0 : v >= 100 ? 2 : v >= 1 ? 3 : 5);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const fdt = (t, seg) => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: '2-digit' }) + ((seg || TFS[state.tf][0]) < 86400 ? ' ' + hora(t) : '');
const punto = t => /\.$/.test(t) ? t : t + '.'; // "4:00 p. m." ya trae su punto
const diez = c => Math.round(c / 10), deDiez = c => diez(c) ? diez(c) + ' de cada 10' : 'menos de 1 de cada 10';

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
const claveR = () => state.asset + '|' + state.tf;
let runId = 0, deAntes = false, verGraf = '';
async function muestraUltimo(my){
  const u = await RAP.ultimo('trampas', claveR(), Math.max(2 * 36e5, Math.min(12 * 36e5, TFS[state.tf][0] * 3000)));
  if(!u || my !== runId || result) return;
  result = u.v; deAntes = true;
  status('Resultado guardado de las ' + new Date(u.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + '. Actualizando…');
  renderAll(); RAP.listo();
}
// manda las velas una sola vez; despues basta con su referencia
async function calcula(ruta, asset, tf, d){
  let r; const send = () => { const x = { asset, tf, bars: {} }; for(const k of CAMPOS) x.bars[k] = d[k]; return api(ruta, x); };
  if(d.ref){ try { r = await api(ruta, { asset, tf, ref: d.ref }); } catch(e){ if(e.code !== 'faltan') throw e; r = await send(); } } else r = await send();
  if(!r || !r.ok) throw new Error(r && r.error || 'servidor');
  if(d.ref !== r.ref){ d.ref = r.ref; RAP.guardaRef(claveV(asset, tf), r.ref); }
  return r;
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
    if(!deAntes && !mismo) status('Mirando ' + nf(d.t.length) + ' velas…');
    const r = await calcula('/bt', asset, tf, d);
    if(my !== runId) return;
    r.asset = asset; result = r; deAntes = false; RAP.recuerda('trampas', claveR(), r);
    status(''); renderAll(); RAP.listo(); if(!viva) late();
  } catch(e){
    if(my !== runId) return;
    RAP.listo();
    if(e.code === 'sesion'){
      RAP.olvida('trampas'); result = null; deAntes = false; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; });
      status(vencio, true);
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
for(const [id, k] of [['#trVerLuces', 'verLuces'], ['#trVerTrampas', 'verTrampas'], ['#trVerNiveles', 'verNiveles']]){
  const el = $(id); el.checked = !!state[k]; el.addEventListener('change', () => { state[k] = el.checked; save(); if(overlay) overlay.refresh(); });
}
$('#trHold').checked = !!state.hold;
$('#trHold').addEventListener('change', e => { state.hold = e.target.checked; save(); if(obs[state.obs]) renderEq(obs[state.obs]); });
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; save(); showTab(); }));
function showTab(){
  const t = state.tab;
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
  $('#trBar').hidden = t !== 'trampas';
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== t || (t === 'trampas' && !result) || (t === 'donde' && !estudio) || (t === 'obs' && !obs[state.obs]); });
  if(t === 'donde') loadEstudio(); else if(t === 'obs') loadObs(); else if(result) renderTrampas();
}
function renderAll(){ pintaViva(); showTab(); }
function renderTrampas(){ renderAhora(); renderChart(); renderProb(); }

/* ------------------------------------------------ ahora ------------------------------------------------ */
const semaforo = g => '<span class="tr-sem" role="img" aria-label="' + (g == null ? 'Semáforo apagado' : 'Luz ' + esc(result.textos.luces[g][0].toLowerCase())) + '">' + [0, 1, 2].map(i => '<i class="tr-luz l' + i + (i === g ? ' on' : '') + '"></i>').join('') + '</span>';
function escalera(z, techo){
  const L = result.luces, verbo = techo ? 'por encima de' : 'por debajo de', fila = (g, txt) => '<li><i class="tr-luz l' + g + ' on"></i><span>' + txt + '</span><span class="tr-c' + g + '">' + deDiez(L[g].de100) + '<br>trampa</span></li>';
  return '<ul class="tr-esc">' + fila(0, 'Lo pasa apenas, hasta <b>' + precio(z.roja) + '</b>') + fila(1, 'Cierra entre <b>' + precio(z.roja) + '</b> y <b>' + precio(z.verde) + '</b>') + fila(2, 'Cierra ' + verbo + ' <b>' + precio(z.verde) + '</b>') + '</ul>';
}
function renderAhora(){
  const A = result.ahora, a = ASSETS[result.asset], T = result.textos, p = A.pend[0], u = A.ultima, C = A.cerca; let h = '', g = null;
  if(p){
    g = p.g; const n = diez(result.luces[g].de100);
    h = '<h2 class="tr-ah-h tr-c' + g + '">Luz ' + esc(T.luces[g][0].toLowerCase()) + ': ' + esc(T.luces[g][1].toLowerCase()) + '</h2>' +
      '<p>Rompió el ' + (p.d > 0 ? 'techo' : 'piso') + ' de <b>' + precio(p.p) + '</b> y cerró en <b>' + precio(p.c) + '</b> (' + fdt(p.t) + '). De cada 10 así, <b>' + (n === 0 ? 'menos de 1 termina' : n === 1 ? '1 termina' : n + ' terminan') + ' en trampa</b>.</p>' +
      '<p>' + esc(T.luces[g][2]) + ' Si en las próximas velas vuelve a cerrar ' + (p.d > 0 ? 'por debajo' : 'por encima') + ' de ' + precio(p.p) + ', era trampa.</p>';
  } else if(u && u.reciente){
    h = '<h2 class="tr-ah-h">Se confirmó una trampa en ' + precio(u.p) + '</h2><p>Rompió el ' + (u.d > 0 ? 'piso' : 'techo') + ' y se devolvió: quedaron atrapados los que ' + (u.d > 0 ? 'vendieron' : 'compraron') + ' (' + fdt(u.t) + '). Ojo: eso <b>no es una señal para entrar</b> al otro lado.</p>';
  } else {
    h = '<h2 class="tr-ah-h">' + esc(a.name) + ' no está rompiendo nada ahora</h2><p>' + (C.piso && C.techo ? 'Está entre el piso de <b>' + precio(C.piso.p) + '</b> y el techo de <b>' + precio(C.techo.p) + '</b>. ' : '') + 'Cuando una vela cierre por fuera, aquí se prende la luz.</p>' +
      (u ? '<p>La última trampa fue el ' + fdt(u.t) + ' en ' + precio(u.p) + ': quedaron atrapados los que ' + (u.d > 0 ? 'vendieron' : 'compraron') + '.</p>' : '');
  }
  const lado = (z, techo) => '<div class="tr-ah"><div class="tr-ah-top"><span class="tr-ah-k">' + (techo ? 'Si rompe el techo' : 'Si rompe el piso') + '</span><span class="tr-ah-d">' + (z ? 'a ' + pct(Math.abs(z.dist), 2) + ' del precio' : '') + '</span></div>' +
    (z ? '<div class="tr-ah-p">' + precio(z.p) + '</div>' + escalera(z, techo) : '<p>No hay ninguno sin romper en este historial.</p>') + '</div>';
  $('#trAhora').innerHTML = '<div class="tr-ah tr-ah-main' + (g == null ? '' : ' is-l' + g) + '"><div class="tr-ah-sem">' + semaforo(g) + '<div><span class="tr-ah-k">' + esc(a.name) + ' en ' + TFS[result.tf][1] + ' · ahora</span>' + h + '</div></div></div>' + lado(C.techo, true) + lado(C.piso, false);
}

/* ------------------------------------------------ gráfico ------------------------------------------------ */
let pChart = null, pSeries = null, overlay = null;
const DEDO = matchMedia('(pointer:coarse)').matches, TOL = DEDO ? 9 : 0; // con el dedo se acepta tocar cerca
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
        const x0 = a - paso / 2, x1 = b + paso / 2, top = Math.min(y1, y2), hh = Math.max(3, Math.abs(y2 - y1));
        if(j != null) linea(j, a, y1, 'rgba(232,240,255,.5)', 1, [4, 3]);
        c.fillStyle = 'rgba(232,240,255,.16)'; c.fillRect(x0, top, x1 - x0, hh);
        c.strokeStyle = 'rgba(232,240,255,.9)'; c.lineWidth = 1.2; c.strokeRect(x0 + .5, top + .5, x1 - x0 - 1, hh - 1);
        hits.push({ x0: x0 - 3, y0: top - 4, w: x1 - x0 + 6, h: hh + 8, z });
      }
      const L = N - 1;
      if(state.verLuces) for(const r of result.rup){
        const tal = r.f < 0, i = idxOf(r.t), a = x(i), j = x(idxOf(r.tj)); if(a == null || !dentro(j == null ? a : j, a)) continue;
        const yy = y(r.p); if(yy == null) continue; const col = LUZ[r.g];
        if(j != null && (tal || r.f === 0)){ c.globalAlpha = tal ? .95 : .4; linea(j, tal ? x(L) + paso : a, yy, col, tal ? 1.5 : 1, tal ? [5, 3] : null); c.globalAlpha = 1; }
        // la luz va afuera de la vela que rompio, del lado de la ruptura
        const ye = r.d > 0 ? y(result.graf.h[i]) - 10 : y(result.graf.l[i]) + 10, q = Math.max(DEDO ? 4 : 3, Math.min(5.5, paso * .6));
        c.beginPath(); c.arc(a, ye, q, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = '#0b1228'; c.lineWidth = 1.2; c.stroke();
        if(tal){ c.beginPath(); c.arc(a, ye, q + 3.5, 0, 7); c.strokeStyle = col; c.lineWidth = 1.4; c.stroke(); }
        hits.push({ x0: a - 9, y0: ye - 9, w: 18, h: 18, r });
      }
      // nombre de la zona solo cuando hay espacio, sin montarse uno sobre otro
      if(state.verTrampas && paso >= 5){
        c.font = '600 11px "Space Grotesk",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const puestos = [];
        for(let k = hits.length - 1; k >= 0; k--){ const q = hits[k]; if(!q.z) continue;
          const t = q.z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados', w = c.measureText(t).width + 12, cx = Math.max(w / 2 + 4, Math.min(M.width - w / 2 - 4, q.x0 + q.w / 2)), cy = q.z.d > 0 ? q.y0 + q.h + 21 : q.y0 - 21;
          if(cy < 10 || cy > M.height - 10 || puestos.some(o => Math.abs(o[0] - cx) < (o[2] + w) / 2 + 4 && Math.abs(o[1] - cy) < 20)) continue; puestos.push([cx, cy, w]);
          c.fillStyle = '#0b1228'; c.beginPath(); if(c.roundRect) c.roundRect(cx - w / 2, cy - 9, w, 18, 4); else c.rect(cx - w / 2, cy - 9, w, 18); c.fill(); c.strokeStyle = 'rgba(232,240,255,.5)'; c.lineWidth = 1; c.stroke();
          c.fillStyle = '#eef3ff'; c.fillText(t, cx, cy + .5); }
      }
    });
  } };
  const v = { renderer: () => zonas, zOrder: () => 'top' };
  pSeries.attachPrimitive({ attached(p){ apiP = p; }, detached(){ apiP = null; }, paneViews(){ return [v]; }, updateAllViews(){} });
  return { refresh(){ if(apiP && apiP.requestUpdate) apiP.requestUpdate(); }, hits };
}
function cuenta(h){
  const T = result.textos;
  if(h.z){ const z = h.z; return '<b>' + (z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados') + '</b><br>Rompió el ' + (z.d > 0 ? 'piso' : 'techo') + ' de <b>' + precio(z.p) + '</b> el ' + fdt(z.tb) + ', llegó hasta <b>' + precio(z.x) + '</b> y se devolvió el ' + punto(fdt(z.t)); }
  const r = h.r;
  return '<b class="tr-c' + r.g + '">Luz ' + esc(T.luces[r.g][0].toLowerCase()) + ': ' + esc(T.luces[r.g][1].toLowerCase()) + '</b><br>Rompió el ' + (r.d > 0 ? 'techo' : 'piso') + ' de <b>' + precio(r.p) + '</b> el ' + punto(fdt(r.t)) + '<br>' +
    (r.f < 0 ? 'Todavía no se sabe si es trampa: ' + deDiez(result.luces[r.g].de100) + ' así lo son.' : r.f > 0 ? 'Al final <b>era trampa</b>: se devolvió.' : 'No fue trampa: no se devolvió.');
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
      const { x, y } = prm.point, h = overlay.hits.filter(r => x >= r.x0 - TOL && x <= r.x0 + r.w + TOL && y >= r.y0 - TOL && y <= r.y0 + r.h + TOL).sort((a, b) => a.w * a.h - b.w * b.h)[0];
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
  pintaViva(); overlay.refresh();
}

/* ------------------------------------------------ qué tanto acierta ------------------------------------------------ */
function renderProb(){
  const T = result.textos, L = result.luces, A = result.todas;
  $('#trProb').innerHTML = '<p class="tr-note" style="margin-top:0">En ' + esc(ASSETS[result.asset].name) + ' de ' + TFS[result.tf][1] + ', <b>' + deDiez(A.de100) + '</b> rupturas terminan en trampa. Medido en ' + nf(A.n) + ' rupturas desde ' + fdate(A.desde) + ':</p>' +
    L.map((x, g) => { const k = diez(x.de100); return '<div class="tr-pb"><div class="tr-pb-n"><i class="tr-luz l' + g + ' on"></i><span>' + esc(T.luces[g][0]) + '<small>' + esc(T.luces[g][1]) + '</small></span></div><div class="tr-pb-v">' + x.de100 + ' de cada 100<small>terminaron en trampa · ' + nf(x.n) + ' casos</small></div><div class="tr-diez" aria-hidden="true">' + Array.from({ length: 10 }, (_, j) => '<i class="' + (j < k ? 't' : '') + '"></i>').join('') + '</div></div>'; }).join('');
  $('#trUso').innerHTML = '<ol>' + T.uso.map(x => '<li>' + x + '</li>').join('') + '</ol><p>' + esc(T.ojo) + '</p><h3>¿Qué es una trampa?</h3><p>' + esc(T.que) + '</p><p>' + T.quien + '</p>';
}

/* ------------------------------------------------ dónde engañan más ------------------------------------------------ */
const vencio = 'Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar esta herramienta.';
function fallo(e, t, otra){
  if(state.tab !== t) return;
  if(e.code === 'sesion'){ status(vencio, true); return; }
  status('No se pudo cargar. Revisa tu conexión y <button type="button" class="bc-btn" id="trRetry2">reintenta</button>.', true); $('#trRetry2').onclick = () => { status(''); otra(); };
}
let pidiendo = null;
function loadEstudio(){
  if(estudio){ renderDonde(); return; }
  if(pidiendo) return; if(!deAntes) status('Cargando…');
  pidiendo = api('/estudio').then(r => { if(!r || !r.ok) throw new Error('servidor'); estudio = r; if(state.tab === 'donde'){ status(''); showTab(); } RAP.listo(); }).catch(e => fallo(e, 'donde', loadEstudio)).finally(() => { pidiendo = null; });
}
function renderDonde(){
  const M = estudio.mapa, tfs = Object.keys(TFS), T = Object.values(M).flatMap(m => Object.values(m).map(x => x.todas)), lo = Math.min(...T), hi = Math.max(...T);
  $('#trMapaTxt').textContent = estudio.texto;
  $('#trMapa').innerHTML = '<table class="tr-map"><thead><tr><th></th>' + tfs.map(t => '<th>' + TFS[t][2] + '</th>').join('') + '</tr></thead><tbody>' + Object.keys(ASSETS).map(a => '<tr><th>' + esc(ASSETS[a].name) + '</th>' + tfs.map(t => { const x = M[a] && M[a][t]; if(!x) return '<td>–</td>';
    return '<td data-a="' + a + '" data-t="' + t + '"' + (a === state.asset && t === state.tf ? ' class="is-cur"' : '') + ' title="' + nf(x.n) + ' rupturas" style="background:rgb(255 46 99 / ' + (.08 + .3 * (x.todas - lo) / Math.max(1, hi - lo)).toFixed(2) + ')"><b>' + x.todas + '</b><small>' + (x.verdes == null ? 'pocas verdes' : '<i class="tr-luz l2 on"></i>' + x.verdes) + '</small></td>'; }).join('') + '</tr>').join('') + '</tbody></table>';
  const caja = $('#trMapa'), cur = caja.querySelector('.is-cur'); if(cur && caja.scrollWidth > caja.clientWidth) caja.scrollLeft = cur.offsetLeft - caja.clientWidth / 2; // en celular abre en la columna elegida
}
$('#trMapa').addEventListener('click', e => { const c = e.target.closest('td[data-a]'); if(!c) return; state.tab = 'trampas'; save(); showTab(); window.scrollTo(0, 0); if(c.dataset.a !== state.asset || c.dataset.t !== state.tf) cambia(c.dataset.a, c.dataset.t); });

/* ------------------------------------------------ en observación ------------------------------------------------ */
const chartOpts = () => ({ autoSize: true,
  layout: { background: { type: 'solid', color: '#0f1c3b' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(43,68,130,.35)' } }, rightPriceScale: { borderVisible: false, scaleMargins: { top: .08, bottom: .06 } }, timeScale: { borderColor: '#1d3060', fixLeftEdge: true, fixRightEdge: true },
  localization: { locale: 'es', timeFormatter: t => new Date(t * 1000).toLocaleDateString('es', { month: 'short', year: 'numeric' }), priceFormatter: v => money(v) }, handleScroll: false, handleScale: false });
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>';
const obs = {}; let obsId = 0;
seg($('#trObsSeg'), OBS_A.map(k => [k, '<i style="background:' + ASSETS[k].col + '"></i>' + esc(ASSETS[k].short)]), state.obs, k => { state.obs = k; save(); marca($('#trObsSeg'), k); loadObs(); });
async function loadObs(){
  const k = state.obs, my = ++obsId, c = bars[k + '_' + OBS_TF];
  if(obs[k]){ renderObs(obs[k]); if(c && !cerro(c, OBS_TF)) return; }
  try {
    if(!obs[k]) status('Buscando las luces verdes de ' + esc(ASSETS[k].name) + '…');
    const d = await loadBars(k, OBS_TF), r = await calcula('/obs', k, OBS_TF, d); obs[k] = r;
    if(my !== obsId || state.tab !== 'obs') return;
    status(''); document.querySelector('[data-view="obs"]').hidden = false; renderObs(r); RAP.listo();
  } catch(e){ if(my === obsId) fallo(e, 'obs', loadObs); }
}
let eqChart = null, eqS = null, eqH = null;
function renderEq(r){
  if(!LW) return; const E = r.antes.curva;
  if(!eqChart){ eqChart = LW.createChart($('#trEq'), chartOpts());
    eqH = eqChart.addSeries(LW.LineSeries, { color: 'rgba(152,161,189,.8)', lineWidth: 1.5, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false });
    eqS = eqChart.addSeries(LW.AreaSeries, { lineColor: AZ, topColor: 'rgba(91,141,239,.32)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false });
    eqS.createPriceLine({ price: 1000, color: 'rgba(247,246,251,.4)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' }); }
  eqS.setData(E.map(p => ({ time: p[0], value: p[1] }))); eqH.setData(state.hold ? E.map(p => ({ time: p[0], value: p[2] })) : []); eqChart.timeScale().fitContent();
}
function renderObs(r){
  const A = r.antes, N = r.nuevo, nom = ASSETS[r.asset].name, g = N.final - 1000;
  $('#trObsTxt').innerHTML = r.textos.obs; $('#trObsNota').textContent = r.textos.nota;
  $('#trNueTit').textContent = nom + ': lo que va saliendo desde el ' + fdate(r.inicio);
  const viva = N.abierta ? '<p class="tr-note"><b>Hay una en curso</b>' + (N.abierta === 'vieja' ? ', pero empezó antes de la observación y no cuenta' : '') + '. El resultado sale cuando cierre.</p>' : '';
  $('#trNue').innerHTML = !N.n ? '<p class="tr-vacio">Todavía no ha terminado ninguna. En ' + esc(nom) + ' salen unas ' + nf(A.alAño) + ' al año, así que toca tener paciencia.</p>' + viva :
    '<div class="vm-kpis">' + kpi('$1.000 van en', money(N.final), sMoney(g), cls(g)) + kpi('Operaciones', nf(N.n), 'terminadas') + kpi('Ganadas', nf(N.ganadas), 'de ' + nf(N.n)) + '</div>' + viva +
    '<div class="vm-table-wrap"><table class="vm-table vm-ops tr-nue-t"><thead><tr><th>Terminó</th><th>A favor de</th><th>Por cada $1.000</th></tr></thead><tbody>' + N.ops.slice().reverse().map(o => '<tr><td>' + fdate(o.t) + '</td><td>' + (o.d > 0 ? 'La subida' : 'La bajada') + '</td><td class="' + cls(o.usd) + '">' + sMoney(o.usd) + '</td></tr>').join('') + '</tbody></table></div>';
  $('#trAntTit').textContent = nom + ': lo que habría pasado antes';
  $('#trKpis').innerHTML = kpi('$1.000 habrían quedado en', money(A.final), 'desde ' + new Date(A.desde * 1000).toLocaleDateString('es', { month: 'short', year: 'numeric' }), cls(A.final - 1000)) + kpi('Promedio al año', sPct(A.anual, 1), nf(A.alAño) + ' operaciones al año', cls(A.anual)) + kpi('Ganadas', deDiez(100 * A.acierto), nf(A.n) + ' operaciones') +
    kpi('Peor caída', pct(A.caida), 'aguantando: ' + pct(A.caidaAguantar), 'dn') + kpi('Peor racha', nf(A.racha), 'pérdidas seguidas') + kpi('Comprar y aguantar', money(A.aguantar), 'en el mismo tiempo');
  renderEq(r);
  const Y = A.años, mx = Math.max(.05, ...Y.map(y => Math.abs(y.est)));
  $('#trYears').innerHTML = Y.map(y => '<div class="vm-year"><b>' + y.y + '</b><div class="vm-year-bars"><div class="vm-yb est"><span class="' + (y.est < 0 ? 'neg' : '') + '" style="' + (y.est < 0 ? 'right:50%' : 'left:50%') + ';width:' + Math.min(50, Math.abs(y.est) / mx * 50) + '%"></span></div></div><div class="vm-year-v ' + cls(y.est) + '">' + sPct(y.est) + '<small>' + nf(y.ops) + ' op.</small></div></div>').join('');
}

showTab(); run();
})();
