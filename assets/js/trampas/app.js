/* TRAMPAS DEL OCEANO - PAGINA (dic-2026). Semaforo de rupturas. La Guarida, tiburon Mako. Solo DIBUJA: las luces, las
   trampas, los textos y las cuentas los manda el servidor de SkillCash con la sesion de quien tiene acceso. La pagina trae las velas, se las
   manda una vez y pinta lo que vuelve. Rediseño del 29-dic-2026 (pedido de Juan): semaforo grande y "regla" de precios a la izquierda, grafico a lo
   ancho con las zonas de color pintadas adelante del precio, y precio en vivo. Lo que se ve ANTES de que cierre la vela es siempre "si cierra asi":
   la luz de verdad solo la prende el servidor con la vela cerrada. Candado: igual que La Guarida (WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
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
/* La lista sale de activos.js (generado): oro, Nasdaq, S&P 500 y las 100 criptomonedas más grandes. Los índices son contratos que los siguen las 24 horas */
const ASSETS = {}, ORDEN = [], CONTRATO = 'xyz:';
window.SKC_TRAMPAS_ACTIVOS.forEach(([id, short, name, sym, desde, sin], i) => { ORDEN.push(id); ASSETS[id] = { id, short, name, sym, start: desde * 1000, sin: sin || [], i, hl: sym.startsWith(CONTRATO) }; });
const FIJOS = ['btc', 'eth', 'sol', 'bnb', 'oro', 'ndx', 'spx'], INDICES = ['oro', 'ndx', 'spx'];
const ico = (id, t = 18) => { const n = ASSETS[id].i; return '<i class="tr-ico" aria-hidden="true" style="--t:' + t + 'px;--x:' + n % 12 + ';--y:' + Math.floor(n / 12) + '"></i>'; };
const TFS = { '5m': [300, '5 minutos', '5m'], '15m': [900, '15 minutos', '15m'], '30m': [1800, '30 minutos', '30m'], '1h': [3600, '1 hora', '1H'], '2h': [7200, '2 horas', '2H'], '4h': [14400, '4 horas', '4H'], '8h': [28800, '8 horas', '8H'], '1d': [86400, '1 día', '1D'] };
const MAXB = 50000, MINB = 120; // velas que se bajan como máximo, y las mínimas para poder medir
// ¿se ofrece esa temporalidad? No, si ahí las luces no sirven para ese activo o si todavía tiene muy pocas velas
const porque = (a, tf) => ASSETS[a].sin.includes(tf) ? 'En velas de ' + TFS[tf][1] + ' las luces no funcionan bien para ' + ASSETS[a].name : (Date.now() - ASSETS[a].start) / 1000 < TFS[tf][0] * (MINB + 10) ? ASSETS[a].name + ' todavía tiene muy pocas velas de ' + TFS[tf][1] : '';
const laQueHaya = (a, tf) => { const K = Object.keys(TFS); let i = K.indexOf(tf); while(i > 0 && porque(a, K[i])) i--; return K[i]; };
const STORE = 'skc-trampas-estado-v2';
const DEDO = matchMedia('(pointer:coarse)').matches, TOL = DEDO ? 9 : 0; // con el dedo se acepta tocar cerca
const state = { asset: 'btc', tf: '4h', tab: 'trampas', verLuces: true, verTrampas: true, verNiveles: true, verZonas: true, fijos: FIJOS.slice(), obs: 'btc', hold: false, mapa: 'fijos' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS[state.tf]) state.tf = '4h';
state.tf = laQueHaya(state.asset, state.tf); state.fijos = (Array.isArray(state.fijos) ? state.fijos : FIJOS).filter(k => ASSETS[k]);
const OBS_A = ['btc', 'eth', 'sol', 'bnb'], OBS_TF = '4h';
if(!OBS_A.includes(state.obs)) state.obs = 'btc';
if(!document.querySelector('.bc-tab[data-tab="' + state.tab + '"]')) state.tab = 'trampas';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let result = null, estudio = null;
const AZ = '#86abff', LUZ = ['#ff2e63', '#ffc042', '#00e5a0'], RGB = ['255,46,99', '255,192,66', '0,229,160'], CLARO = ['#ff8aa6', '#ffd27a', '#5ff0c4'];

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => v == null || !isFinite(v) ? '–' : v >= 0 && v < 1 ? '$0' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sMoney = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + '$' + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : nf(v * 100, d) + ' %';
const sPct = (v, d) => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d == null ? (a >= 10 ? 0 : 1) : d) + ' %'; };
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const decis = v => v >= 10000 ? 0 : v >= 100 ? 2 : v >= 1 ? 3 : v > 0 ? Math.min(12, 3 - Math.floor(Math.log10(v))) : 2; // en las monedas de fracciones de centavo, 4 cifras que digan algo
const precio = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, decis(Math.abs(v)));
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const fdt = (t, seg) => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: '2-digit' }) + ((seg || TFS[state.tf][0]) < 86400 ? ' ' + hora(t) : '');
const punto = t => /\.$/.test(t) ? t : t + '.'; // "4:00 p. m." ya trae su punto
const reloj = q => q >= 3600 ? Math.floor(q / 3600) + ' h ' + Math.floor(q % 3600 / 60) + ' min' : Math.floor(q / 60) + ':' + String(Math.floor(q % 60)).padStart(2, '0');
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
  if(ASSETS[asset].hl) return bars[key] = await bajaContrato(asset, tf, c);
  const A = ASSETS[asset], from = Math.max(A.start, Math.floor((Date.now() - MAXB * TF) / TF) * TF);
  const url = s => 'https://data-api.binance.vision/api/v3/klines?symbol=' + A.sym + '&interval=' + tf + '&limit=1000&startTime=' + s;
  const d = await RAP.bajaColumnas({ clave: claveV(asset, tf), campos: CAMPOS, desde: from, ms: TF, por: 1000, maximo: MAXB, onProg, url, previo: c && c.t.length ? c : null });
  if(d.t.length < MINB) throw new Error('muy pocas velas');
  bars[key] = d;
  return d;
}
/* índices: una sola respuesta con las últimas 5.000 velas; después solo se piden las que faltan */
const CON = 'https://api.hyperliquid.xyz/info', TOPE = 5000;
const pideCon = (a, tf, desde) => RAP.pideJSON(CON, { method: 'POST', headers: { 'Content-Type': 'application/json' }, limite: 15000, body: JSON.stringify({ type: 'candleSnapshot', req: { coin: ASSETS[a].sym, interval: tf, startTime: desde, endTime: Date.now() } }) });
async function bajaContrato(a, tf, previo){
  const s = TFS[tf][0], n = previo ? previo.t.length : 0, corte = n > 10 ? n - 3 : 0; let r;
  // si se cambia de activo o temporalidad muy seguido piden esperar un momento: se espera y se vuelve a pedir, sin molestar a nadie
  for(let i = 0; ; i++) try { r = await pideCon(a, tf, corte ? previo.t[corte] * 1000 : Date.now() - TOPE * s * 1000); break; } catch(e){ if(e.status !== 429 || i > 3) throw e; await new Promise(ok => setTimeout(ok, e.retryAfter || 4000 * (i + 1))); if(a !== state.asset || tf !== state.tf) throw e; }
  const ya = Date.now() / 1000;
  if(!Array.isArray(r)) throw new Error('sin velas');
  const d = {}; for(const k of CAMPOS) d[k] = corte ? previo[k].slice(0, corte) : []; let ult = corte ? d.t[corte - 1] : -1;
  for(const x of r){ const t = Math.floor(x.t / 1000); if(t <= ult || t + s > ya) continue; ult = t; d.t.push(t); for(const k of 'ohlcv') d[k].push(+x[k]); }
  if(d.t.length < MINB) throw new Error('muy pocas velas');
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
    status(''); renderAll(); RAP.listo(); conecta(); if(!viva) late();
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
/* precio de la vela que se está formando: por WebSocket y, si se calla, preguntando cada 15 s. Cuando la vela cierra se vuelve a calcular solo */
let viva = null, ultMsg = 0, ultAuto = 0;
async function late(){
  if(document.hidden || !result) return;
  const asset = state.asset, tf = state.tf, d = bars[asset + '_' + tf];
  if(d && cerro(d, tf)){ if(Date.now() - ultAuto > 12000){ ultAuto = Date.now(); run(); } return; }
  if(Date.now() - ultMsg < 12000) return;
  try {
    if(ASSETS[asset].hl){ const r = await pideCon(asset, tf, Date.now() - 2 * TFS[tf][0] * 1000), q = r && r[r.length - 1]; if(q) vela(asset, tf, q.t, q.o, q.h, q.l, q.c); return; }
    const k = await RAP.pideJSON('https://data-api.binance.vision/api/v3/klines?symbol=' + ASSETS[asset].sym + '&interval=' + tf + '&limit=1', { limite: 8000 });
    if(k && k[0]) vela(asset, tf, k[0][0], k[0][1], k[0][2], k[0][3], k[0][4]);
  } catch(e){}
}
function vela(a, tf, t, o, h, l, c){
  if(a !== state.asset || tf !== state.tf || ![t, o, h, l, c].every(x => isFinite(+x))) return;
  viva = { a, tf, t: t / 1000, o: +o, h: +h, l: +l, c: +c }; pintaViva();
}
let ws = null, wsK = '', wsT = 0, wsP = 0, wsEspera = 3000;
function cierraWs(){ clearTimeout(wsT); clearInterval(wsP); if(ws){ ws.onclose = ws.onmessage = ws.onerror = null; try { ws.close(); } catch(e){} ws = null; } wsK = ''; }
function conecta(){
  const a = state.asset, tf = state.tf, k = a + '|' + tf;
  if(document.hidden || state.tab !== 'trampas' || !result){ cierraWs(); return; }
  if(ws && wsK === k) return;
  cierraWs(); wsK = k; ultMsg = 0;
  const otra = () => { clearTimeout(wsT); clearInterval(wsP); ws = null; wsK = ''; wsT = setTimeout(conecta, wsEspera); wsEspera = Math.min(60000, wsEspera * 2); };
  try {
    if(ASSETS[a].hl){ ws = new WebSocket('wss://api.hyperliquid.xyz/ws'); const w = ws; ws.onopen = () => { w.send(JSON.stringify({ method: 'subscribe', subscription: { type: 'candle', coin: ASSETS[a].sym, interval: tf } })); wsP = setInterval(() => { try { w.send('{"method":"ping"}'); } catch(e){} }, 40000); }; }
    else ws = new WebSocket('wss://data-stream.binance.vision/ws/' + ASSETS[a].sym.toLowerCase() + '@kline_' + tf);
    ws.onmessage = e => { try { const j = JSON.parse(e.data), q = ASSETS[a].hl ? j.channel === 'candle' && j.data : j.k; if(!q) return; ultMsg = Date.now(); wsEspera = 3000; vela(a, tf, q.t, q.o, q.h, q.l, q.c); } catch(x){} };
    ws.onclose = otra;
  } catch(e){ otra(); }
}
const segDe = () => TFS[state.tf][0], esViva = () => !!viva && viva.a === state.asset && viva.tf === state.tf, esMio = () => !!result && result.asset === state.asset && result.tf === state.tf;
// el precio en vivo solo se compara con el techo y el piso si son los de ESTA vela (nada guardado de antes ni de una vela ya cerrada)
const enVivo = () => esMio() && esViva() && !deAntes && viva.t === result.hasta + segDe() ? viva.c : null;
function pintaViva(){
  const ok = esViva(), L = esMio() ? result.hasta : 0, s = segDe(), v = ok ? viva.c : L ? result.ahora.precio : null;
  $('#trPrecio').textContent = precio(v); document.querySelectorAll('[data-vivo]').forEach(x => { x.textContent = precio(v); });
  if(ok && pSeries && verGraf === state.asset + state.tf && viva.t > L) pSeries.update({ time: viva.t + corr, open: viva.o, high: viva.h, low: viva.l, close: viva.c });
  pintaReloj(); if(L && state.tab === 'trampas'){ renderAhora(); renderRegla(); if(overlay && verGraf === state.asset + state.tf){ marcaEjes(); overlay.refresh(); } }
  return s;
}
function pintaReloj(){
  const s = segDe(), q = Math.max(0, (Math.floor(Date.now() / 1000 / s) + 1) * s - Date.now() / 1000), txt = q < 2 ? 'cerrando…' : reloj(q);
  $('#trHora').textContent = q < 2 ? 'la vela está cerrando' : 'la vela cierra en ' + txt;
  const b = $('#trFalta'); if(b){ b.textContent = txt; $('#trFaltaB').style.transform = 'scaleX(' + (1 - q / s).toFixed(4) + ')'; }
}
setInterval(() => { if(document.hidden) return; pintaReloj(); if(overlay && enVivo() != null && zonaDe(viva.c)) overlay.refresh(); const d = bars[state.asset + '_' + state.tf]; if(result && d && cerro(d, state.tf)) late(); }, 1000);
setInterval(late, 15000);
document.addEventListener('visibilitychange', () => { if(!document.hidden) late(); conecta(); });

/* ------------------------------------------------ controles ------------------------------------------------ */
function seg(el, items, cur, cb){
  el.innerHTML = items.map(([k, h]) => '<button type="button" role="radio" data-k="' + esc(k) + '" aria-checked="' + (k === cur) + '">' + h + '</button>').join('');
  el.onclick = e => { const b = e.target.closest('button'); if(!b || b.getAttribute('aria-checked') === 'true') return; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); cb(b.dataset.k); };
}
const marca = (el, k) => el.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x.dataset.k === k)));
const aLaVista = el => { const b = el.querySelector('[aria-checked="true"]'); if(b && el.scrollWidth > el.clientWidth) el.scrollLeft = b.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2; };
function cambia(a, tf){ state.asset = a; state.tf = laQueHaya(a, tf); save(); pintaActivos(); pintaTfs(); viva = null; foco = null; $('#trTip').hidden = true; cierraWs(); pintaViva(); run(); }
/* los fijados van a la vista; el resto, en "Más activos" con su buscador */
function pintaActivos(){
  const F = state.fijos.includes(state.asset) ? state.fijos : [state.asset, ...state.fijos];
  seg($('#trAssets'), F.map(k => [k, ico(k) + esc(ASSETS[k].short)]), state.asset, k => cambia(k, state.tf)); aLaVista($('#trAssets'));
}
function pintaTfs(){
  const el = $('#trTfs'); seg(el, Object.keys(TFS).map(k => [k, TFS[k][2]]), state.tf, k => cambia(state.asset, k));
  el.querySelectorAll('button').forEach(b => { const p = porque(state.asset, b.dataset.k); b.disabled = !!p; if(p) b.title = p; }); aLaVista(el);
}
const limpio = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''), ALIAS = { ndx: 'nasdaq100us100nq', spx: 'sp500us500es', oro: 'gold xau', gram: 'ton toncoin', sky: 'mkr maker', pol: 'matic', render: 'rndr', s: 'ftm fantom', kaia: 'klay' };
const busca = q => { const t = limpio(q); return ORDEN.filter(k => !t || limpio(k + ' ' + ASSETS[k].short + ' ' + ASSETS[k].name + ' ' + (ALIAS[k] || '')).includes(t)).sort((a, b) => !t ? 0 : (limpio(ASSETS[b].short).startsWith(t) - limpio(ASSETS[a].short).startsWith(t)) || (limpio(ASSETS[b].name).startsWith(t) - limpio(ASSETS[a].name).startsWith(t))); };
const popEl = $('#trPop'), bMas = $('#trMas'), qEl = $('#trBusca');
function pintaPop(){
  const R = busca(qEl.value), fila = k => '<div class="tr-op' + (k === state.asset ? ' is-cur' : '') + '"><button type="button" data-a="' + k + '">' + ico(k, 24) + '<span><b>' + esc(ASSETS[k].short) + '</b>' + (ASSETS[k].short === ASSETS[k].name ? '' : '<small>' + esc(ASSETS[k].name) + '</small>') + '</span></button><button type="button" class="tr-pin" data-pin="' + k + '" aria-pressed="' + state.fijos.includes(k) + '" title="' + (state.fijos.includes(k) ? 'Quitar de la barra' : 'Dejar fijo en la barra') + '" aria-label="' + (state.fijos.includes(k) ? 'Quitar ' : 'Fijar ') + esc(ASSETS[k].name) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/></svg></button></div>';
  const g = (t, l) => l.length ? '<h3>' + t + '</h3><div class="tr-ops">' + l.map(fila).join('') + '</div>' : '';
  $('#trOps').innerHTML = R.length ? g('Bolsa y oro', R.filter(k => INDICES.includes(k))) + g('Criptomonedas', R.filter(k => !INDICES.includes(k))) : '<p class="tr-vacio">No está "' + esc(qEl.value) + '" en la lista.</p>';
}
function abrePop(v){ popEl.hidden = !v; bMas.setAttribute('aria-expanded', String(v)); if(v){ qEl.value = ''; pintaPop(); $('#trOps').scrollTop = 0; if(!DEDO) qEl.focus(); } }
bMas.addEventListener('click', () => abrePop(popEl.hidden)); $('#trPopX').addEventListener('click', () => { abrePop(false); bMas.focus(); }); qEl.addEventListener('input', pintaPop);
qEl.addEventListener('keydown', e => { if(e.key === 'Enter'){ const k = busca(qEl.value)[0]; if(k && qEl.value.trim()){ abrePop(false); cambia(k, state.tf); } } });
document.addEventListener('pointerdown', e => { if(!popEl.hidden && !popEl.contains(e.target) && !bMas.contains(e.target)) abrePop(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !popEl.hidden){ abrePop(false); bMas.focus(); } });
$('#trOps').addEventListener('click', e => { const p = e.target.closest('[data-pin]'), a = e.target.closest('[data-a]');
  if(p){ const k = p.dataset.pin, F = state.fijos; state.fijos = F.includes(k) ? F.filter(x => x !== k) : F.concat(k); save(); pintaActivos(); p.setAttribute('aria-pressed', String(state.fijos.includes(k))); p.title = state.fijos.includes(k) ? 'Quitar de la barra' : 'Dejar fijo en la barra'; }
  else if(a){ abrePop(false); if(a.dataset.a !== state.asset) cambia(a.dataset.a, state.tf); } });
$('#trCuantos').textContent = ORDEN.length;
pintaActivos(); pintaTfs();
for(const [id, k] of [['#trVerLuces', 'verLuces'], ['#trVerTrampas', 'verTrampas'], ['#trVerNiveles', 'verNiveles'], ['#trVerZonas', 'verZonas']]){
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
  conecta();
}
function renderAll(){ pintaViva(); showTab(); }
function renderTrampas(){ renderAhora(1); renderRegla(1); renderChart(); renderUltimas(); renderProb(); }

/* ------------------------------------------------ zonas ------------------------------------------------ */
/* d = 1: hacia arriba (techos), -1: hacia abajo (pisos). El servidor dice los precios donde cambia la luz del techo y del piso más cercanos */
const lejosDe = d => { const C = result.ahora.cerca; return d > 0 ? C.techo : C.piso; };
const otros = d => result.vivos.filter(q => q.s === -d).map(q => q.p);
/* precios donde la luz de ese techo (o piso) pasa a amarilla y a verde */
function cortes(d, p){ const z = lejosDe(d), q = result.vivos.find(q => q.s === -d && q.p === p), m = p - z.p; return q && q.r != null && p !== z.p ? { roja: q.r, verde: q.v } : { roja: z.roja + m, verde: z.verde + m }; }
/* zona en la que cae un precio, o null si está entre el piso y el techo. Si pasó varios techos a la vez, cuenta el último que pasó */
function zonaDe(v){
  for(const d of [1, -1]){
    const z = lejosDe(d); if(!z || d * (v - z.p) <= 0) continue;
    let p = z.p; for(const q of otros(d)) if(d * (v - q) > 0 && d * (q - p) > 0) p = q;
    const k = cortes(d, p); return { d, p, g: d * (v - k.roja) < 0 ? 0 : d * (v - k.verde) < 0 ? 1 : 2 };
  }
  return null;
}
/* el techo (o piso) que toca mirar ahora: el más cercano o, si el precio en vivo ya lo pasó, el último que pasó */
function nivel(d){
  const z = lejosDe(d); if(!z) return null;
  const v = enVivo(), q = v == null ? null : zonaDe(v), p = q && q.d === d ? q.p : z.p;
  return { p, dist: v == null ? z.dist : p / v - 1 };
}
const nomb = d => d > 0 ? 'techo' : 'piso', lado = d => d > 0 ? 'por encima' : 'por debajo';
/* las zonas de color hacia un lado, desde el techo (o piso) que toca mirar hasta la primera verde. Si hay otro techo antes de llegar a la verde, ahí vuelve a
   empezar la roja: la luz se mide contra el último que se rompa. a = donde empieza, b = donde termina (null = sigue de largo), nivel = ahí hay un techo o piso */
function zonas(d){
  const n0 = nivel(d); if(!n0) return [];
  const P = [n0.p, ...otros(d).filter(x => d * (x - n0.p) > 0).sort((a, b) => d * (a - b))], S = [];
  for(let i = 0; i < P.length; i++){
    const p = P[i], sig = i + 1 < P.length ? P[i + 1] : null, k = cortes(d, p), fino = Math.abs(k.verde - p) * .12, corta = x => sig != null && d * (x - sig) > 0 ? sig : x, c = [p, corta(k.roja), corta(k.verde), sig];
    for(let g = 0; g < 3; g++){ const a = c[g], b = c[g + 1]; if(b != null && d * (b - a) <= 0) continue; const u = S[S.length - 1];
      if(u && g !== 0 && b != null && Math.abs(b - a) < fino) u.b = b; else if(u && !g && u.g === 0) u.b = b; else S.push({ d, g, a, b, p, nivel: !g }); }
    if(sig == null || d * (sig - k.verde) > 0) break;
  }
  return S;
}
/* en la regla van solo las del techo (o piso) que toca mirar: si más allá hay otro, se dice en una línea. El dibujo completo está en el gráfico */
function cerquita(d){ const S = zonas(d), k = S.findIndex((q, i) => i && q.nivel); return k < 0 ? { S, otro: null } : { S: S.slice(0, k), otro: S[k].a }; }
const zonaEn = (d, v) => zonas(d).findIndex(q => d * (v - q.a) > 0 && (q.b == null || d * (v - q.b) <= 0));
let foco = null; // zona señalada con el mouse, en la regla o en el gráfico
function ponFoco(f){
  if((foco && foco.d + '|' + foco.i) === (f && f.d + '|' + f.i)) return; foco = f;
  document.querySelectorAll('.tr-z[data-z]').forEach(x => x.classList.toggle('is-foco', !!f && x.dataset.z === f.d + '|' + f.i)); if(overlay) overlay.refresh();
}
const barra = c => { const k = diez(c); return '<span class="tr-diez" aria-hidden="true">' + Array.from({ length: 10 }, (_, j) => '<i class="' + (j < k ? 't' : '') + '"></i>').join('') + '</span>'; };

/* ------------------------------------------------ ahora (el semáforo) ------------------------------------------------ */
const semaforo = (g, asoma) => '<span class="tr-sem' + (asoma ? ' is-asoma' : '') + '" role="img" aria-label="' + (g == null ? 'Semáforo apagado' : (asoma ? 'Si cierra así: luz ' : 'Luz ') + esc(result.textos.luces[g][0].toLowerCase())) + '">' + [0, 1, 2].map(i => '<i class="tr-luz l' + i + (i === g ? ' on' : '') + '"></i>').join('') + '</span>';
let verAhora = '', verAviso = '';
const btnVer = (t, txt) => '<button type="button" class="tr-ver" data-ir="' + t + '">' + txt + '</button>';
function renderAhora(fuerza){
  const A = result.ahora, a = ASSETS[result.asset], T = result.textos, p = A.pend[0], u = A.ultima, C = A.cerca, v = enVivo(), z = v == null ? null : zonaDe(v), dentro = !!p && v != null && p.d * (v - p.p) < 0;
  const k = [result.asset, result.tf, result.hasta, deAntes, v == null, dentro, z && [z.d, z.g, z.p].join()].join('|');
  if(!fuerza && k === verAhora) return; verAhora = k;
  let h = '', g = null, asoma = false, clase = 'is-calma';
  const pasa = z && ('Va en <b data-vivo></b>, ' + lado(z.d) + ' del ' + nomb(z.d) + ' de <b>' + precio(z.p) + '</b>. ' + (z.g === 0 ? 'Si la vela cierra así, apenas lo pasa: <b class="tr-c0">huele a trampa</b>.' : 'Si la vela cierra así, sale <b class="tr-c' + z.g + '">luz ' + esc(T.luces[z.g][0].toLowerCase()) + ': ' + esc(T.luces[z.g][1].toLowerCase()) + '</b>.'));
  if(p){
    g = p.g; clase = 'is-l' + g; const c = result.luces[g].de100;
    h = '<h2 class="tr-ah-h tr-c' + g + '">' + esc(T.luces[g][1]) + '</h2><p>Rompió el ' + nomb(p.d) + ' de <b>' + precio(p.p) + '</b> y cerró en <b>' + precio(p.c) + '</b>.</p>' +
      '<div class="tr-ah-pr"><b class="tr-n">' + deDiez(c) + '</b> así son trampa' + barra(c) + '</div><p>' + esc(T.luces[g][2]) + '</p>' +
      (v == null ? '' : '<p class="tr-vivo' + (dentro ? ' is-dentro' : '') + '">Ahora va en <b data-vivo></b>: ' + (dentro ? '<b>volvió a meterse</b>. Si la vela cierra así, era trampa.' : 'sigue por fuera.') + '</p>') +
      (z ? '<p class="tr-vivo">Y está pasando otro ' + nomb(z.d) + '. ' + pasa + '</p>' : '');
  } else if(z){
    g = z.g; asoma = true; clase = 'is-asoma is-l' + g;
    h = '<h2 class="tr-ah-h">' + (g === 0 ? 'Se está asomando ' + (z.d > 0 ? 'por encima del techo' : 'por debajo del piso') : 'Está rompiendo el ' + nomb(z.d)) + '</h2><p>' + pasa + '</p><p class="tr-espera">Espera el cierre: antes de eso no cuenta.</p>';
  } else if(u && u.reciente){
    clase = 'is-trampa';
    h = '<h2 class="tr-ah-h">Era una trampa</h2><p>Rompió el ' + (u.d > 0 ? 'piso' : 'techo') + ' de <b>' + precio(u.p) + '</b> y se devolvió: quedaron atrapados los que ' + (u.d > 0 ? 'vendieron' : 'compraron') + '.</p><p>Ojo: eso <b>no es una señal para entrar</b> al otro lado.</p>' + btnVer(u.t, 'Verla en el gráfico');
  } else {
    h = '<h2 class="tr-ah-h">Todo tranquilo</h2><p>' + esc(a.name) + (C.piso && C.techo ? ' está entre su piso y su techo.' : ' no está rompiendo nada ahora.') + ' Cuando una vela cierre por fuera, aquí se prende la luz.</p>' +
      (u ? btnVer(u.t, 'Última trampa: ' + punto(fdt(u.t))) : '');
  }
  const box = $('#trAhora'); box.className = 'vm-card tr-hero ' + clase;
  box.innerHTML = '<div class="tr-hero-in">' + semaforo(g, asoma) + '<div class="tr-hero-t"><span class="tr-ah-k">' + esc(a.name) + ' · ' + TFS[result.tf][1] + '</span>' + h + '</div></div>' +
    '<div class="tr-vela"><span>La vela cierra en <b id="trFalta">–</b></span><i><b id="trFaltaB"></b></i></div>';
  if(v != null) box.querySelectorAll('[data-vivo]').forEach(x => { x.textContent = precio(v); });
  pintaReloj();
  // para lectores de pantalla solo lo que ya es seguro (velas cerradas), no cada movimiento
  const av = p ? 'Luz ' + T.luces[p.g][0].toLowerCase() + ': ' + T.luces[p.g][1].toLowerCase() : u && u.reciente ? 'Se confirmó una trampa' : ''; if(av !== verAviso){ verAviso = av; $('#trAviso').textContent = av; }
}

/* ------------------------------------------------ la regla de precios ------------------------------------------------ */
let verRegla = '', tramos = [];
function renderRegla(fuerza){
  const v = enVivo(), N = { 1: nivel(1), '-1': nivel(-1) }, L = result.luces, T = result.textos, z = v == null ? null : zonaDe(v), k = [result.asset, result.tf, result.hasta, deAntes, N[1] && N[1].p, N[-1] && N[-1].p].join('|');
  if(fuerza || k !== verRegla){
    verRegla = k; const Z = { 1: cerquita(1), '-1': cerquita(-1) };
    const fila = (q, i) => { const d = q.d, desde = precio(q.a), dice = q.b == null || q.g === 2 ? 'cierra ' + lado(d) + ' de ' + desde : 'cierra entre ' + desde + ' y ' + precio(q.b);
      return '<div class="tr-z l' + q.g + (d > 0 ? ' arriba' : ' abajo') + '" data-z="' + d + '|' + i + '" title="Si ' + dice + '"><span class="tr-z-p' + (q.nivel ? ' es-nivel' : '') + '">' + desde + '</span><i class="tr-z-c"></i><div class="tr-z-t"><b>' + esc(T.luces[q.g][1]) + '</b><span>' + (diez(L[q.g].de100) || 'menos de 1') + ' de 10<em> son trampa</em></span>' + barra(L[q.g].de100) + '</div></div>'; };
    const no = d => '<p class="tr-z-no">No hay ningún ' + nomb(d) + ' sin romper en este historial.</p>', otro = d => Z[d].otro == null ? '' : '<p class="tr-z-otro"><b>' + precio(Z[d].otro) + '</b><span>Aquí hay otro ' + nomb(d) + ': la cuenta vuelve a empezar</span></p>', cab = d => '<div class="tr-z-cab">' + (d > 0 ? '▲ Si rompe el techo' : '▼ Si rompe el piso') + '</div>';
    const largo = Math.max(...[N[1], N[-1]].map(n => n ? precio(n.p).length : 0), precio(result.ahora.precio).length); $('#trRegla').style.setProperty('--eje', Math.max(76, Math.round(largo * 7.9 + 17)) + 'px'); // el precio más largo cabe sin pisar los colores
    $('#trRegla').innerHTML = cab(1) + (N[1] ? otro(1) + Z[1].S.map(fila).reverse().join('') : no(1)) +
      '<div class="tr-z calma"><i class="tr-z-c"></i><div class="tr-z-t">' + (N[1] ? '<span>Techo <em data-dist="1"></em></span>' : '<span></span>') + '<b>Aquí no pasa nada</b>' + (N[-1] ? '<span>Piso <em data-dist="-1"></em></span>' : '<span></span>') + '</div></div>' +
      (N[-1] ? Z[-1].S.map(fila).join('') + otro(-1) : no(-1)) + cab(-1) + '<div class="tr-yo" id="trYo"><b data-yo></b></div>';
    mide();
  }
  document.querySelectorAll('[data-dist]').forEach(x => { const n = N[x.dataset.dist]; if(n) x.textContent = (n.dist * x.dataset.dist < 0 ? 'ya pasado ' : 'a ') + pct(Math.abs(n.dist), 2); });
  const en = z ? z.d + '|' + zonaEn(z.d, v) : ''; document.querySelectorAll('.tr-z[data-z]').forEach(x => x.classList.toggle('is-on', x.dataset.z === en));
  $('#trRegla .calma').classList.toggle('is-on', !z); ponYo();
}
/* tramos de la regla: qué precio va en cada borde de cada caja. Adentro de cada una el precio se mueve en proporción */
function mide(){
  tramos = []; const box = $('#trRegla'), U = cerquita(1).S, D = cerquita(-1).S, c = result.ahora.precio, u = U[0], w = D[0], aire = u && w ? u.a - w.a : c * .01, pon = (el, arriba, abajo) => { if(el) tramos.push([arriba, abajo, el.offsetTop, el.offsetTop + el.offsetHeight]); };
  const caja = (d, i) => box.querySelector('[data-z="' + d + '|' + i + '"]'), fin = (q, d) => q.b == null ? q.a + d * Math.abs(lejosDe(d).verde - lejosDe(d).p) : q.b;
  U.map((q, i) => [q, i]).reverse().forEach(([q, i]) => pon(caja(1, i), fin(q, 1), q.a)); pon(box.querySelector('.calma'), u ? u.a : c + aire, w ? w.a : c - aire); D.forEach((q, i) => pon(caja(-1, i), q.a, fin(q, -1)));
}
function ponYo(){
  const yo = $('#trYo'); if(!yo || !tramos.length) return; const v = esViva() ? viva.c : result.ahora.precio, t = tramos.find(x => v >= x[1]) || tramos[tramos.length - 1];
  const f = Math.max(0, Math.min(1, (t[0] - v) / ((t[0] - t[1]) || 1))), alto = t[3] - t[2], aire = Math.min(alto / 2, 22); // sin tapar el número del techo ni el del piso
  yo.style.transform = 'translateY(' + Math.round(t[2] + Math.max(aire, Math.min(alto - aire, f * alto))) + 'px)'; yo.querySelector('[data-yo]').textContent = precio(v);
}
new ResizeObserver(() => { if(esMio() && verRegla && $('#trRegla').offsetHeight){ mide(); ponYo(); } }).observe($('#trRegla'));
{ const R = $('#trRegla'), de = e => { const x = e.target.closest('.tr-z[data-z]'); if(!x) return null; const [d, i] = x.dataset.z.split('|'); return { d: +d, i: +i }; };
  R.addEventListener('pointerover', e => ponFoco(de(e))); R.addEventListener('pointerleave', () => ponFoco(null));
  R.addEventListener('click', e => { const f = de(e); if(f){ hoy(); ponFoco(f); } }); }

/* ------------------------------------------------ gráfico ------------------------------------------------ */
const corre = () => TFS[state.tf][0] < 86400 ? -new Date().getTimezoneOffset() * 60 : 0; // el gráfico escribe horas mundiales: se corre a la hora de quien mira
let corr = 0;
let pChart = null, pSeries = null, overlay = null, ejes = [], marcado = null;
const ultimaX = () => { const N = result.graf.t.length; return esViva() && viva.t > result.hasta ? N : N - 1; }; // posición de la última vela dibujada
const idxOf = t => { const T = result.graf.t; let lo = 0, hi = T.length - 1; while(lo < hi){ const m = (lo + hi) >> 1; if(T[m] < t) lo = m + 1; else hi = m; } return lo; };
const espacio = () => { const w = $('#trPrice').clientWidth; return w >= 900 ? 210 : w >= 560 ? 150 : 84; }; // lugar para las zonas de color, adelante del precio
function crearOverlay(){
  let apiP = null; const hits = [], ts = () => pChart.timeScale(), info = { x: Infinity };
  const x = i => ts().logicalToCoordinate(i), y = p => pSeries.priceToCoordinate(p);
  const pintor = { draw(target){
    if(!result) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize: M }) => {
      hits.length = 0;
      const N = result.graf.t.length, paso = ts().options().barSpacing, dentro = (a, b) => b > -20 && a < M.width + 20;
      const linea = (x1, x2, yy, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, yy); c.lineTo(x2, yy); c.stroke(); c.setLineDash([]); };
      const cerca = { 1: nivel(1), '-1': nivel(-1) }, xf = (x(ultimaX()) ?? Infinity) + paso; info.x = xf;
      // 1) las zonas de color, adelante del precio: dónde tendría que cerrar la vela para que salga cada luz
      if(state.verZonas && xf < M.width - 14) for(const d of [1, -1]){
        const w = M.width - xf; if(!cerca[d]) continue;
        zonas(d).forEach((zz, n) => {
          const { a, b, g } = zz;
          const ya = Math.max(0, Math.min(M.height, y(a))), yb = b == null ? (d > 0 ? 0 : M.height) : Math.max(0, Math.min(M.height, y(b))), top = Math.min(ya, yb), hh = Math.abs(yb - ya); if(hh < 1) return;
          const on = foco && foco.d === d && foco.i === n;
          if(b == null){ const q = c.createLinearGradient(0, ya, 0, yb); q.addColorStop(0, 'rgba(' + RGB[g] + ',' + (on ? .42 : .2) + ')'); q.addColorStop(1, 'rgba(' + RGB[g] + ',' + (on ? .2 : .06) + ')'); c.fillStyle = q; } else c.fillStyle = 'rgba(' + RGB[g] + ',' + (on ? .42 : .2) + ')';
          c.fillRect(xf, top, w, hh); c.fillStyle = LUZ[g]; c.fillRect(xf, top, 3, hh);
          if(hh >= 15 && w >= 62){
            const k = (diez(result.luces[g].de100) || '<1') + ' de 10', nom = result.textos.luces[g][1], larga = nom + ' · ' + k; c.font = '600 12px "Space Grotesk",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = CLARO[g];
            const cabe = x => c.measureText(x).width + 18 < w, son = k + ' son trampa', dos = !cabe(larga) && cabe(nom) && cabe(son) && hh >= 36, yt = b == null ? (d > 0 ? Math.max(dos ? 20 : 12, ya - Math.min(hh / 2, 26)) : Math.min(M.height - (dos ? 20 : 12), ya + Math.min(hh / 2, 26))) : top + hh / 2 + .5;
            if(dos){ c.fillText(nom, xf + 10, yt - 8); c.fillText(son, xf + 10, yt + 8); } else c.fillText(cabe(larga) ? larga : k, xf + 10, yt); // el nombre largo va en dos renglones
          }
        });
      }
      // 2) techos y pisos: los dos que tocan ahora van con nombre; los demás, apenas
      if(state.verNiveles){
        for(const z of [1, -1].flatMap(s => result.vivos.filter(q => q.s === s).slice(0, 5))){ if([1, -1].some(d => cerca[d] && cerca[d].p === z.p)) continue; const a = x(idxOf(z.t)), yy = y(z.p); if(a == null || yy == null) continue; linea(Math.max(0, a), state.verZonas ? Math.min(xf, M.width) : M.width, yy, 'rgba(207,214,232,.34)', 1, [2, 4]); }
        for(const d of [1, -1]){ const n = cerca[d]; if(!n) continue; const yy = y(n.p), q = result.vivos.find(z => z.p === n.p), a = q ? x(idxOf(q.t)) : 0; if(yy == null || a == null) continue;
          linea(Math.max(0, a), M.width, yy, 'rgba(238,243,255,.85)', 1.4); c.font = '700 11px "Space Grotesk",sans-serif'; c.textBaseline = 'middle'; c.fillStyle = '#eef3ff'; c.textAlign = 'right'; c.fillText(d > 0 ? 'TECHO' : 'PISO', M.width - 8, yy + d * 11); }
      }
      // 3) lo que terminó en trampa
      if(state.verTrampas) for(const z of result.trampas){
        const a = x(idxOf(z.tb)), b = x(idxOf(z.t)), j = x(idxOf(z.tj)); if(a == null || b == null || !dentro(Math.min(a, j == null ? a : j), b)) continue;
        const y1 = y(z.p), y2 = y(z.x); if(y1 == null || y2 == null) continue;
        const x0 = a - paso / 2, x1 = b + paso / 2, top = Math.min(y1, y2), hh = Math.max(3, Math.abs(y2 - y1));
        if(j != null) linea(j, a, y1, 'rgba(232,240,255,.4)', 1, [4, 3]);
        c.fillStyle = 'rgba(232,240,255,.14)'; c.fillRect(x0, top, x1 - x0, hh);
        c.strokeStyle = 'rgba(232,240,255,.8)'; c.lineWidth = 1.2; c.strokeRect(x0 + .5, top + .5, x1 - x0 - 1, hh - 1);
        hits.push({ x0: x0 - 3, y0: top - 4, w: x1 - x0 + 6, h: hh + 8, z });
      }
      // 4) las luces que salieron: ✕ = terminó en trampa, ✓ = no era trampa
      if(state.verLuces) for(const r of result.rup){
        const tal = r.f < 0, i = idxOf(r.t), a = x(i), j = x(idxOf(r.tj)); if(a == null || !dentro(j == null ? a : j, a)) continue;
        const yy = y(r.p); if(yy == null) continue; const col = LUZ[r.g];
        if(j != null && (tal || r.f === 0)){ c.globalAlpha = tal ? .95 : .4; linea(j, tal ? xf : a, yy, col, tal ? 1.5 : 1, tal ? [5, 3] : null); c.globalAlpha = 1; }
        // la luz va afuera de la vela que rompió, del lado de la ruptura
        const q = Math.max(DEDO ? 4 : 3, Math.min(7.5, paso * .85)), ye = r.d > 0 ? y(result.graf.h[i]) - q - 6 : y(result.graf.l[i]) + q + 6;
        c.beginPath(); c.arc(a, ye, q, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = '#0b1228'; c.lineWidth = 1.2; c.stroke();
        if(!tal && q >= 5){ const m = q * .4; c.strokeStyle = '#0b1228'; c.lineWidth = 1.8; c.lineCap = 'round'; c.beginPath();
          if(r.f > 0){ c.moveTo(a - m, ye - m); c.lineTo(a + m, ye + m); c.moveTo(a + m, ye - m); c.lineTo(a - m, ye + m); } else { c.moveTo(a - m * 1.15, ye + m * .1); c.lineTo(a - m * .25, ye + m); c.lineTo(a + m * 1.2, ye - m * .85); } c.stroke(); c.lineCap = 'butt'; }
        if(tal || (marcado === r.t)){ c.beginPath(); c.arc(a, ye, q + 3.5, 0, 7); c.strokeStyle = tal ? col : '#fff'; c.lineWidth = 1.5; c.stroke(); }
        hits.push({ x0: a - 9, y0: ye - 9, w: 18, h: 18, r });
      }
      // 5) la vela que se está formando ya está por fuera: aro que titila (todavía no es una luz)
      const v = enVivo(), zv = v == null ? null : zonaDe(v);
      if(zv){ const a = x(N), ye = zv.d > 0 ? y(viva.h) - 13 : y(viva.l) + 13; if(a != null){ c.globalAlpha = Math.floor(Date.now() / 1000) % 2 ? 1 : .45; c.beginPath(); c.arc(a, ye, 6, 0, 7); c.strokeStyle = LUZ[zv.g]; c.lineWidth = 2.2; c.stroke(); c.globalAlpha = 1; } }
      // nombre de la zona solo cuando hay espacio, sin montarse uno sobre otro
      if(state.verTrampas && paso >= 5){
        c.font = '600 11px "Space Grotesk",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const puestos = hits.filter(q => q.r).map(q => [q.x0 + 9, q.y0 + 9, 16]).concat([[28, M.height - 22, 50]]);
        for(let k = hits.length - 1; k >= 0; k--){ const q = hits[k]; if(!q.z) continue;
          const t = q.z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados', w = c.measureText(t).width + 12, cx = Math.max(w / 2 + 4, Math.min(M.width - w / 2 - 4, q.x0 + q.w / 2)), cy = q.z.d > 0 ? q.y0 + q.h + 32 : q.y0 - 32;
          if(cy < 10 || cy > M.height - 10 || cx + w / 2 > xf || puestos.some(o => Math.abs(o[0] - cx) < (o[2] + w) / 2 + 4 && Math.abs(o[1] - cy) < 20)) continue; puestos.push([cx, cy, w]);
          c.fillStyle = '#0b1228'; c.beginPath(); if(c.roundRect) c.roundRect(cx - w / 2, cy - 9, w, 18, 4); else c.rect(cx - w / 2, cy - 9, w, 18); c.fill(); c.strokeStyle = 'rgba(232,240,255,.5)'; c.lineWidth = 1; c.stroke();
          c.fillStyle = '#eef3ff'; c.fillText(t, cx, cy + .5); }
      }
    });
  } };
  const v = { renderer: () => pintor, zOrder: () => 'top' };
  pSeries.attachPrimitive({ attached(p){ apiP = p; }, detached(){ apiP = null; }, paneViews(){ return [v]; }, updateAllViews(){} });
  return { refresh(){ if(apiP && apiP.requestUpdate) apiP.requestUpdate(); }, hits, info };
}
function cuenta(h){
  const T = result.textos;
  if(h.z){ const z = h.z; return '<b>' + (z.d > 0 ? 'Vendedores atrapados' : 'Compradores atrapados') + '</b><br>Rompió el ' + (z.d > 0 ? 'piso' : 'techo') + ' de <b>' + precio(z.p) + '</b> el ' + fdt(z.tb) + ', llegó hasta <b>' + precio(z.x) + '</b> y se devolvió el ' + punto(fdt(z.t)); }
  const r = h.r;
  return '<b class="tr-c' + r.g + '">Luz ' + esc(T.luces[r.g][0].toLowerCase()) + ': ' + esc(T.luces[r.g][1].toLowerCase()) + '</b><br>Rompió el ' + nomb(r.d) + ' de <b>' + precio(r.p) + '</b> el ' + punto(fdt(r.t)) + '<br>' +
    (r.f < 0 ? 'Todavía no se sabe si es trampa: ' + deDiez(result.luces[r.g].de100) + ' así lo son.' : r.f > 0 ? 'Al final <b>era trampa</b>: se devolvió.' : 'No fue trampa: no se devolvió.');
}
/* "¿y si la vela cierra aquí?": al pasar el mouse (o tocar) adelante del precio */
function supone(v, z){
  const T = result.textos; if(!z) return '<b>Si la vela cierra en ' + precio(v) + '</b><br>No pasa nada: sigue entre el piso y el techo.';
  return '<b class="tr-c' + z.g + '">' + esc(T.luces[z.g][1]) + '</b><br>Si la vela cierra en <b>' + precio(v) + '</b>, ' + (z.g ? 'queda ' + lado(z.d) + ' del ' : 'apenas pasa el ') + nomb(z.d) + ' de ' + precio(z.p) + '. <b>' + deDiez(result.luces[z.g].de100) + '</b> así son trampa.';
}
/* que las zonas de color del techo y del piso quepan en la pantalla, si no aplastan las velas */
function escala(orig){
  const r = orig(); if(!r || !r.priceRange || !result || !state.verZonas) return r;
  const vis = pChart.timeScale().getVisibleLogicalRange(); if(!vis || vis.to < result.graf.t.length - 1) return r;
  let { minValue: lo, maxValue: hi } = r.priceRange; const alto = hi - lo;
  for(const d of [1, -1]){ const S = zonas(d); if(!S.length) continue; const u = S[S.length - 1], anc = Math.abs(lejosDe(d).verde - lejosDe(d).p), borde = d > 0 ? r.priceRange.maxValue : r.priceRange.minValue;
    // lo mejor es que se vea hasta la verde; si queda muy lejos, por lo menos el techo o el piso con su roja
    for(const q of [u.a + d * anc * .9, u.a, S[0].a + d * anc * .4]){ const sobra = d * (q - borde); if(sobra <= 0) break; if(sobra < alto * .62){ if(d > 0) hi = Math.max(hi, q); else lo = Math.min(lo, q); break; } } }
  return Object.assign({}, r, { priceRange: { minValue: lo, maxValue: hi } });
}
function renderChart(){
  if(!LW) return;
  $('#trChartTit').innerHTML = esc(ASSETS[result.asset].name) + '<small>cada vela es de ' + TFS[result.tf][1] + '</small>';
  if(!pChart){
    pChart = LW.createChart($('#trPrice'), {
      autoSize: true,
      layout: { background: { type: 'solid', color: '#101131' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
      grid: { vertLines: { color: 'rgba(43,68,130,.18)' }, horzLines: { color: 'rgba(43,68,130,.22)' } },
      rightPriceScale: { borderColor: '#2b4482', scaleMargins: { top: .06, bottom: .06 } }, timeScale: { borderColor: '#2b4482', rightOffset: 20, timeVisible: true },
      localization: { locale: 'es', timeFormatter: t => fdt(t - corr), priceFormatter: v => precio(v) }, crosshair: { mode: LW.CrosshairMode.Normal },
    });
    pSeries = pChart.addSeries(LW.CandlestickSeries, { upColor: '#9fb4e0', downColor: '#34436f', borderUpColor: '#9fb4e0', borderDownColor: '#6a7cab', wickUpColor: '#9fb4e0', wickDownColor: '#6a7cab', autoscaleInfoProvider: escala, priceLineColor: '#5b8def', priceLineStyle: 2 });
    overlay = crearOverlay();
    const tip = $('#trTip'), nada = () => { tip.hidden = true; if(foco && foco.graf) ponFoco(null); }, mira = prm => {
      if(!prm || !prm.point || !result){ nada(); return; }
      const { x, y } = prm.point, h = overlay.hits.filter(r => x >= r.x0 - TOL && x <= r.x0 + r.w + TOL && y >= r.y0 - TOL && y <= r.y0 + r.h + TOL).sort((a, b) => a.w * a.h - b.w * b.h)[0];
      let html = '';
      if(h){ html = cuenta(h); if(foco && foco.graf) ponFoco(null); }
      else if(state.verZonas && !deAntes && x > overlay.info.x){ const v = pSeries.coordinateToPrice(y), z = zonaDe(v), n = z ? zonaEn(z.d, v) : -1; html = supone(v, z); ponFoco(n >= 0 ? { d: z.d, i: n, graf: 1 } : null); }
      if(!html){ nada(); return; }
      tip.innerHTML = html; tip.hidden = false;
      const box = $('#trPrice').getBoundingClientRect(), w = tip.offsetWidth, hh = tip.offsetHeight, izq = !h; // en las zonas de color el globo va a la izquierda, para no taparlas
      tip.style.left = Math.max(8, Math.min(box.width - w - 8, izq ? x - w - 18 : x + 16)) + 'px'; tip.style.top = (y - hh - 12 > 6 ? y - hh - 12 : Math.min(box.height - hh - 8, y + 16)) + 'px';
    };
    pChart.subscribeCrosshairMove(mira); pChart.subscribeClick(mira);
    pChart.timeScale().subscribeVisibleLogicalRangeChange(r => { $('#trHoy').hidden = !r || !result || r.to >= result.graf.t.length - 1; });
  }
  const g = result.graf, k = result.asset + result.tf, otro = verGraf !== k, dec = decis(result.ahora.precio);
  if(otro) pSeries.applyOptions({ priceFormat: { type: 'price', precision: dec, minMove: +(10 ** -dec).toFixed(dec) } });
  corr = corre();
  pSeries.setData(g.t.map((t, i) => ({ time: t + corr, open: g.o[i], high: g.h[i], low: g.l[i], close: g.c[i] })));
  if(otro){ verGraf = k; marcado = null; hoy(); }
  for(const e of ejes) pSeries.removePriceLine(e);
  ejes = []; marcaEjes();
  if(esViva() && viva.t > result.hasta) pSeries.update({ time: viva.t + corr, open: viva.o, high: viva.h, low: viva.l, close: viva.c });
  overlay.refresh();
}
/* el precio del techo y del piso, marcado en la escala de la derecha. Cambia si el precio en vivo pasa a otro */
function marcaEjes(){
  const P = [1, -1].map(d => nivel(d)).filter(Boolean).map(n => n.p); if(ejes.length === P.length && P.every((p, i) => ejes[i].options().price === p)) return;
  for(const e of ejes) pSeries.removePriceLine(e);
  ejes = P.map(p => pSeries.createPriceLine({ price: p, color: '#e8f0ff', lineVisible: false, axisLabelVisible: true, axisLabelColor: '#2b4482', axisLabelTextColor: '#ffffff', title: '' }));
}
/* encuadra lo último, dejando lugar adelante para las zonas de color */
function hoy(){
  if(!pChart || !result) return; const w = Math.max(280, $('#trPrice').clientWidth - 70), libre = espacio(), n = Math.max(38, Math.min(160, (w - libre) / (w > 700 ? 8 : 6.5))), paso = (w - libre) / n, L = result.graf.t.length;
  pChart.priceScale('right').applyOptions({ autoScale: true }); pChart.timeScale().applyOptions({ rightOffset: libre / paso }); pChart.timeScale().setVisibleLogicalRange({ from: L - n, to: L + libre / paso }); $('#trHoy').hidden = true;
}
/* lleva el gráfico a una fecha y la señala */
function irA(t){
  if(!pChart || !result) return; const i = idxOf(t), v = pChart.timeScale().getVisibleLogicalRange(), n = v ? Math.min(160, v.to - v.from) : 120, L = result.graf.t.length; marcado = t;
  pChart.priceScale('right').applyOptions({ autoScale: true }); if(i > L - n * .55) hoy(); else pChart.timeScale().setVisibleLogicalRange({ from: i - n * .55, to: i + n * .45 });
  const c = $('#trPrice').getBoundingClientRect(); if(c.top < 0 || c.bottom > innerHeight + 60) $('.tr-chart-card').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); overlay.refresh();
}
$('#trHoy').addEventListener('click', hoy);
$('[data-view="trampas"]').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if(b) irA(+b.dataset.ir); });

/* ------------------------------------------------ las últimas luces ------------------------------------------------ */
function renderUltimas(){
  const T = result.textos, R = result.rup.slice(-6).reverse(); $('#trUltCard').hidden = !R.length;
  $('#trUlt').innerHTML = R.map(r => '<button type="button" class="tr-ult" data-ir="' + r.t + '"><i class="tr-luz l' + r.g + ' on"></i><span><b>Rompió el ' + nomb(r.d) + ' de ' + precio(r.p) + '</b><small>' + fdt(r.t) + '</small></span>' +
    (r.f < 0 ? '<em>Esperando…</em>' : r.f > 0 ? '<em class="es-trampa">✕ Era trampa</em>' : '<em class="es-seria">✓ No era trampa</em>') + '</button>').join('');
}

/* ------------------------------------------------ qué tanto acierta ------------------------------------------------ */
function renderProb(){
  const T = result.textos, L = result.luces, A = result.todas, a = ASSETS[result.asset], nom = esc(a.name) + ' de ' + TFS[result.tf][1];
  $('#trProb').innerHTML = L.map((x, g) => '<div class="tr-pb"><i class="tr-luz l' + g + ' on"></i><div class="tr-pb-n"><b>' + esc(T.luces[g][1]) + '</b><small>' + esc(T.luces[g][2]) + '</small></div><div class="tr-pb-v"><b class="tr-c' + g + '">' + x.de100 + ' de cada 100</b><small>terminaron en trampa</small></div>' + barra(x.de100) + '</div>').join('') +
    '<p class="tr-note">' + (A.comun ? 'En ' + nom + ' todavía hay pocos casos, así que estas cifras son el promedio de ' + (a.hl ? 'los índices' : 'todos los activos') + ' en esa temporalidad: ' + nf(A.n) + ' rupturas.' : 'Medido en ' + nf(A.n) + ' rupturas de ' + nom + ' desde ' + fdate(A.desde) + '. Contando todas las luces, <b>' + deDiez(A.de100) + '</b> son trampa.') +
    (a.hl ? ' Este es un contrato que sigue al ' + esc(a.name) + ' las 24 horas: el precio puede variar un poco del oficial.' : '') + '</p>';
  $('#trUso').innerHTML = '<ol>' + T.uso.map(x => '<li><span>' + x + '</span></li>').join('') + '</ol><p class="tr-note">' + esc(T.ojo) + '</p>';
  $('#trQue').innerHTML = '<p>' + esc(T.que) + '</p><p>' + T.quien + '</p>';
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
const qMapa = $('#trMapaQ');
seg($('#trMapaSeg'), [['fijos', 'Mis fijados'], ['bolsa', 'Bolsa y oro'], ['todo', 'Todos (' + ORDEN.length + ')']], state.mapa, k => { state.mapa = k; save(); qMapa.value = ''; renderDonde(); });
qMapa.addEventListener('input', () => { if(estudio) renderDonde(); });
function renderDonde(){
  const M = estudio.mapa, tfs = Object.keys(TFS), T = Object.values(M).flatMap(m => Object.values(m).map(x => x.todas)), lo = Math.min(...T), hi = Math.max(...T), q = qMapa.value.trim();
  const F = (q ? busca(q) : state.mapa === 'todo' ? ORDEN : state.mapa === 'bolsa' ? INDICES : state.fijos.length ? state.fijos : FIJOS).filter(a => M[a]);
  $('#trMapaTxt').textContent = estudio.texto;
  $('#trMapa').innerHTML = !F.length ? '<p class="tr-vacio">No está en la lista.</p>' : '<table class="tr-map"><thead><tr><th></th>' + tfs.map(t => '<th>' + TFS[t][2] + '</th>').join('') + '</tr></thead><tbody>' + F.map(a => '<tr><th><span>' + ico(a, 22) + esc(ASSETS[a].name) + '</span></th>' + tfs.map(t => { const x = M[a][t]; if(!x || porque(a, t)) return '<td class="is-no" title="' + esc(porque(a, t)) + '">–</td>';
    return '<td data-a="' + a + '" data-t="' + t + '" tabindex="0" class="' + (a === state.asset && t === state.tf ? 'is-cur' : '') + (x.comun ? ' is-comun' : '') + '" title="' + (x.comun ? 'Pocos casos propios: promedio de todos' : nf(x.n) + ' rupturas') + '" style="--k:' + (.08 + .34 * (x.todas - lo) / Math.max(1, hi - lo)).toFixed(2) + '"><b>' + x.todas + '</b><small><i class="tr-luz l2 on"></i>' + x.verdes + '</small></td>'; }).join('') + '</tr>').join('') + '</tbody></table>';
  const caja = $('#trMapa'), cur = caja.querySelector('.is-cur'); if(cur && caja.scrollWidth > caja.clientWidth) caja.scrollLeft = cur.offsetLeft - caja.clientWidth / 2; // en celular abre en la columna elegida
}
const abreCuadro = e => { const c = e.target.closest('td[data-a]'); if(!c) return; state.tab = 'trampas'; save(); showTab(); window.scrollTo(0, 0); if(c.dataset.a !== state.asset || c.dataset.t !== state.tf) cambia(c.dataset.a, c.dataset.t); };
$('#trMapa').addEventListener('click', abreCuadro); $('#trMapa').addEventListener('keydown', e => { if(e.key === 'Enter') abreCuadro(e); });

/* ------------------------------------------------ en observación ------------------------------------------------ */
const chartOpts = () => ({ autoSize: true,
  layout: { background: { type: 'solid', color: '#0f1c3b' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(43,68,130,.35)' } }, rightPriceScale: { borderVisible: false, scaleMargins: { top: .08, bottom: .06 } }, timeScale: { borderColor: '#1d3060', fixLeftEdge: true, fixRightEdge: true },
  localization: { locale: 'es', timeFormatter: t => new Date(t * 1000).toLocaleDateString('es', { month: 'short', year: 'numeric' }), priceFormatter: v => money(v) }, handleScroll: false, handleScale: false });
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>';
const obs = {}; let obsId = 0;
seg($('#trObsSeg'), OBS_A.map(k => [k, ico(k) + esc(ASSETS[k].short)]), state.obs, k => { state.obs = k; save(); marca($('#trObsSeg'), k); loadObs(); });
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
