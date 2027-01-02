/* COMPRA NOCTURNA DE ORO CON CCI - PAGINA (2-ene-2027). Laboratorio de La Guarida, Historial de pruebas: estrategia que NO funciono, contada en palabras y en dólares.
   Solo DIBUJA: las reglas, las operaciones, los textos y los resultados los manda el servidor de SkillCash. Laboratorio: solo entra Juan (assets/js/acceso.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido, $ = s => document.querySelector(s);
if(window.SKCAcceso.entra('noche') !== true) return;

/* ------------------------------------------------ estado ------------------------------------------------ */
const STORE = 'skc-noche-estado-v1', CAMPOS = [['periodo', 'Periodo'], ['linea', 'Línea que se mira'], ['costo', 'Lo que pagas']];
const state = { periodo: 'video', linea: 'media', costo: 'bro2', tab: 'ficha' };
try { const g = JSON.parse(localStorage.getItem(STORE) || '{}'); for(const k in state) if(typeof g[k] === 'string') state[k] = g[k]; } catch(e){}
if(!document.querySelector('.bc-tab[data-tab="' + CSS.escape(state.tab) + '"]')) state.tab = 'ficha';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} }, clave = () => CAMPOS.map(([k]) => state[k]).join('|');
let R = null, hora = null, ej = 0;

/* ------------------------------------------------ formato ------------------------------------------------ */
const ESP = 'Europe/Madrid', esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const signo = v => v > 0 ? '+' : v < 0 ? '−' : '', money = v => '$' + nf(Math.abs(v), Math.abs(v) >= 100 || v === 0 ? 0 : 2), sMoney = v => signo(v) + money(v);
const sPct = (v, d = 1) => signo(+(v * 100).toFixed(d)) + nf(Math.abs(v * 100), d) + ' %', cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '', cien = v => Math.round(v * 100);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: ESP });
const fhora = t => new Date(t * 1000).toLocaleTimeString('es', { hour: 'numeric', minute: '2-digit', hour12: false, timeZone: ESP });
const enEsp = t => Date.parse(new Date(t * 1000).toLocaleString('sv', { timeZone: ESP }).replace(' ', 'T') + 'Z') / 1000; // para que el eje del gráfico corra con el reloj de España
const reloj = h => (h % 12 || 12) + ':00 ' + (h < 12 ? 'a. m.' : 'p. m.');

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-noche.juanchodigital86.workers.dev';
async function api(path, body){
  const falla = c => Object.assign(new Error(c), { code: c }), tok = await RAP.sesion();
  if(!tok) throw falla('sesion');
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
  try {
    const r = await fetch(SRV + path, { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if(r.status === 401 || r.status === 403) throw falla('sesion');
    const j = await r.json().catch(() => null);
    if(!r.ok || !j || !j.ok) throw falla(j && j.error || 'HTTP ' + r.status);
    return j;
  } finally { clearTimeout(t); }
}
const stEl = $('#orStatus');
function status(html, err){ stEl.hidden = !html; stEl.classList.toggle('is-err', !!err); stEl.innerHTML = html || ''; }
const errorDe = e => e.code === 'sesion' ? 'Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a>.'
  : 'No se pudo traer la prueba. Revisa tu conexión y <button type="button" class="bc-btn" data-reintenta>reintenta</button>.';
stEl.addEventListener('click', e => { if(e.target.closest('[data-reintenta]')) run(); });

let vuelta = 0;
async function run(){
  const my = ++vuelta, k = clave(), u = await RAP.ultimo('noche', k, 7 * 864e5).catch(() => null);
  if(my !== vuelta) return;
  if(u){ R = u.v; pinta(); status('Resultado guardado del ' + new Date(u.at).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) + ', ' + new Date(u.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + '. Actualizando…'); }
  else { document.body.classList.add('or-espera'); status('Trayendo la prueba…'); }
  try {
    const r = await api('/bt', { periodo: state.periodo, linea: state.linea, costo: state.costo });
    if(my !== vuelta) return;
    R = r; Object.assign(state, r.q); save(); RAP.recuerda('noche', clave(), r); status(''); pinta();
  } catch(e){
    if(my !== vuelta) return;
    if(e.code === 'sesion'){ RAP.olvida('noche'); R = null; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; }); }
    status(errorDe(e), true);
  } finally { if(my === vuelta){ document.body.classList.remove('or-espera'); RAP.listo(); } }
}

/* ------------------------------------------------ controles ------------------------------------------------ */
const bar = $('#orBar'); bar.classList.add('no-bar');
const pon = (k, v) => { if(v && v !== state[k]){ state[k] = v; save(); run(); } };
const nombre = (k, v = state[k]) => (R.menus[k].find(x => x[0] === v) || [, ''])[1];
function controles(){
  bar.innerHTML = CAMPOS.map(([k, n]) => '<label class="vm-field vm-field-' + k + '"><span>' + n + '</span><select data-k="' + k + '">' + R.menus[k].map(([v, t]) => '<option value="' + esc(v) + '"' + (v === state[k] ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></label>').join('');
  $('#orRule').textContent = R.textos.regla;
}
bar.addEventListener('change', e => { if(e.target.dataset.k) pon(e.target.dataset.k, e.target.value); });
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => abre(b.dataset.tab)));
function abre(tab){
  state.tab = tab; save();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = !R || v.dataset.view !== tab; });
  document.body.classList.toggle('or-lee', tab === 'ficha' || tab === 'grafico'); // ahí no cambian nada los selectores
  document.body.classList.toggle('no-hora', tab === 'hora'); // esas dos tablas van siempre con el bróker normal
  if(R) ({ ficha: () => {}, resumen: curva, hora: horas, grafico: ejemplo, ops: operaciones })[tab]();
}

/* ------------------------------------------------ resultado ------------------------------------------------ */
function lectura(){
  const r = R.resumen, z = r.azar, v = r.final < 1000 ? 'No funciona: pierde plata.' : r.final < r.guardar ? 'Gana algo, pero menos que comprar oro y guardarlo.' : 'Gana más que comprar oro y guardarlo.';
  $('#orRead').innerHTML = '<p class="or-ver"><b class="' + (r.final < r.guardar ? 'dn' : 'up') + '">' + v + '</b></p><p>Del ' + fdate(r.desde) + ' al ' + fdate(r.ultima) + ', <b>$1.000</b> se habrían convertido en <b class="' + cls(r.final - 1000) + '">' + money(r.final) + '</b> con ' + nf(r.n) + ' compras. Comprando oro una sola vez y guardándolo, en <b class="' + cls(r.guardar - 1000) + '">' + money(r.guardar) + '</b>.</p>' +
    '<p>Antes de pagar comisiones, cada compra dejó en promedio <b>' + sMoney(r.porOnza) + '</b> por onza.' + (z == null ? '' : ' Escogiendo las noches al azar, la línea le ganó a <b>' + cien(z) + '</b> de cada 100 sorteos' + (z >= 0.9 ? ': algo ayuda.' : ': no hay diferencia con la suerte.')) + '</p>';
}
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div><div class="vm-kpi-s">' + s + '</div></div>';
function tarjetas(){
  const r = R.resumen;
  $('#orKpis').innerHTML = kpi('Resultado', sMoney(r.final - 1000), sPct(r.final / 1000 - 1) + ' de $1.000', cls(r.final - 1000)) + kpi('Guardando el oro', sMoney(r.guardar - 1000), sPct(r.guardar / 1000 - 1) + ' de $1.000', cls(r.guardar - 1000)) +
    kpi('Noches ganadas', cien(r.gana) + ' de 100', 'ya con la comisión') + kpi('Comisiones pagadas', money(r.pagado), 'con una cuenta de $1.000', r.pagado > 0 ? 'dn' : '') +
    kpi('Peor noche', sPct(r.peor), 'no hay stop que la corte', 'dn') + kpi('Caída máxima', sPct(-r.caida), 'desde su punto más alto', 'dn') + kpi('Peor racha', nf(r.racha) + ' seguidas', 'noches perdidas');
}
let eqC = null, eqS = null;
const CAPA = { autoSize: true, layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#8891ad', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false }, grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } } };
function curva(){
  if(!LW || !R) return;
  if(!eqC){
    eqC = LW.createChart($('#orEq'), { ...CAPA, rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.08, bottom: 0.06 } }, timeScale: { borderColor: '#1d3060' }, localization: { locale: 'es', timeFormatter: t => fdate(t), priceFormatter: v => money(Math.max(0, v)) },
      crosshair: { vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' } }, handleScroll: false, handleScale: false });
    eqS = eqC.addSeries(LW.BaselineSeries, { baseValue: { type: 'price', price: 1000 }, topLineColor: '#00e5a0', topFillColor1: 'rgba(0,229,160,.28)', topFillColor2: 'rgba(0,229,160,.02)', bottomLineColor: '#ff2e63', bottomFillColor1: 'rgba(255,46,99,.02)', bottomFillColor2: 'rgba(255,46,99,.28)', lineWidth: 2, priceLineVisible: false });
    eqS.createPriceLine({ price: 1000, color: 'rgba(233,237,247,.4)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' });
  }
  eqS.setData(R.eq.map(p => ({ time: p[0], value: p[1] }))); eqC.timeScale().fitContent();
}
function barras(el, L, actual, k){
  const mx = Math.max(1000, ...L.map(c => c.final));
  el.innerHTML = L.map(c => '<button type="button" class="or-costo' + (c.k === actual ? ' is-cur' : '') + '" data-v="' + c.k + '"><span class="or-costo-n">' + esc(c.n) + '</span><b class="' + cls(c.final - 1000) + '">' + money(c.final) + '</b><span class="or-pista"><i class="' + (c.final >= 1000 ? 'g' : 'p') + '" style="width:' + Math.max(1, c.final / mx * 100) + '%"></i><em style="left:' + 1000 / mx * 100 + '%"></em></span></button>').join('') + '<p class="vm-years-note">En qué se convierten $1.000. La rayita marca dónde empezó.</p>';
  el.onclick = e => { const b = e.target.closest('[data-v]'); if(b) pon(k, b.dataset.v); };
}
function anual(){
  const mx = Math.max(0.02, ...R.anual.map(a => Math.abs(a.r)));
  $('#orAnual').innerHTML = R.anual.map(a => '<div class="or-ac"><b>' + a.y + '</b><span class="or-pista"><i class="' + (a.r >= 0 ? 'g' : 'p') + '" style="width:' + Math.max(1, Math.abs(a.r) / mx * 100) + '%"></i></span><span class="or-' + (a.r >= 0 ? 'g' : 'p') + '">' + sPct(a.r) + '<small>' + nf(a.n) + ' op.</small></span></div>').join('');
}

/* ------------------------------------------------ la hora ------------------------------------------------ */
function horas(){
  const L = R.horas, V = R.horaVideo, mx = Math.max(1000, ...L.map(h => h[2])) * 1.06, alto = v => 'height:' + (v / mx * 100).toFixed(2) + '%';
  if(hora === null) hora = V;
  $('#noHoras').innerHTML = L.map((h, i) => '<button type="button" data-h="' + i + '" class="' + (i === hora ? 'is-cur' : '') + '" aria-label="' + reloj(i) + ': ' + money(h[2]) + '"><i class="' + (h[2] >= 1000 ? 'g' : '') + '" style="' + alto(h[2]) + '"></i><span>' + i + '</span></button>').join('') + '<hr style="bottom:calc(20px + (100% - 20px) * ' + (1000 / mx).toFixed(4) + ')">';
  const h = L[hora]; $('#noDice').innerHTML = '<b>' + reloj(hora) + (hora === V ? ' (la del video)' : '') + ':</b> ' + nf(h[0]) + ' compras, y $1.000 terminan en <b class="' + cls(h[2] - 1000) + '">' + money(h[2]) + '</b>. Guardando el oro, en <b class="' + cls(R.resumen.guardar - 1000) + '">' + money(R.resumen.guardar) + '</b>.';
  $('#noPaises').innerHTML = '<thead><tr><th>' + reloj(V) + ' de</th><th>Compras</th><th>$1.000 terminan en</th></tr></thead><tbody>' + R.paises.map((p, i) => '<tr class="' + (i ? '' : 'is-cur') + '"><th>' + esc(p[0]) + (i ? '' : ' (la del video)') + '</th><td>' + nf(p[1]) + '</td><td class="' + cls(p[3] - 1000) + '">' + money(p[3]) + '</td></tr>').join('') + '</tbody>';
}
$('#noHoras').addEventListener('click', e => { const b = e.target.closest('[data-h]'); if(b){ hora = +b.dataset.h; horas(); $('#noHoras [data-h="' + hora + '"]').focus({ preventScroll: true }); } });

/* ------------------------------------------------ los ejemplos del video ------------------------------------------------ */
let pC = null, pS, pM, az, am;
function ejemplo(){
  const L = R.ejemplos, o = L[ej], g = o.x - o.e;
  $('#orNav').innerHTML = L.map((x, i) => '<button type="button" class="bc-btn' + (i === ej ? ' bc-primary' : '') + '" data-ej="' + i + '">Ejemplo ' + (i + 1) + '</button>').join('');
  $('#orVerTit').textContent = 'Compra del ' + fdate(o.ta);
  $('#orVerSub').innerHTML = 'Compró a la ' + fhora(o.ta) + ' en ' + nf(o.e, 2) + '. ' + (o.tb - o.ta) / 3600 + ' horas después el oro estaba en ' + nf(o.x, 2) + ': <b class="or-' + (g > 0 ? 'g' : 'p') + '">' + (g > 0 ? 'ganaba ' : 'perdía ') + money(g) + ' por onza</b>, sin contar la comisión.' + (g > 0 ? '' : ' El video lo muestra como si hubiera ganado: la subida llegó después.');
  if(!LW) return;
  if(!pC){
    pC = LW.createChart($('#orPrice'), { autoSize: true, layout: { background: { type: 'solid', color: '#101131' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true, panes: { separatorColor: '#263563' } }, grid: { vertLines: { color: '#1a1f45' }, horzLines: { color: '#1a1f45' } },
      rightPriceScale: { borderColor: '#263563' }, timeScale: { borderColor: '#263563', timeVisible: true, tickMarkFormatter: (t, tipo) => new Date(t * 1000).toLocaleString('es', tipo < 3 ? { day: 'numeric', month: 'short', timeZone: 'UTC' } : { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }) },
      localization: { locale: 'es', timeFormatter: t => new Date(t * 1000).toLocaleString('es', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }), priceFormatter: v => nf(v, Math.abs(v) < 1000 ? 0 : 2) }, crosshair: { mode: LW.CrosshairMode.Normal } });
    pS = pC.addSeries(LW.CandlestickSeries, { upColor: '#b7d8e7', downColor: '#3e5e8d', borderUpColor: '#b7d8e7', borderDownColor: '#3e5e8d', wickUpColor: '#b7d8e7', wickDownColor: '#3e5e8d', priceLineVisible: false });
    pM = LW.createSeriesMarkers(pS, []);
    const l = c => ({ color: c, lineWidth: 2, priceLineVisible: false, lastValueVisible: false, priceFormat: { type: 'price', precision: 0, minMove: 1 } });
    az = pC.addSeries(LW.LineSeries, l('#5b9dff'), 1); am = pC.addSeries(LW.LineSeries, l('#ffd34d'), 1);
    const p = pC.panes(); if(p[1]){ p[0].setStretchFactor(3); p[1].setStretchFactor(1); }
  }
  const pon2 = (s, v) => s.setData(o.t.map((t, i) => ({ time: enEsp(t), value: v[i] })));
  pS.setData(o.t.map((t, i) => ({ time: enEsp(t), open: o.o[i], high: o.h[i], low: o.l[i], close: o.c[i] }))); pon2(az, o.azul); pon2(am, o.ama);
  pM.setMarkers([{ time: enEsp(o.ta), position: 'belowBar', shape: 'arrowUp', color: '#00e5a0', text: 'Compra ' + fhora(o.ta) }, { time: enEsp(o.tb), position: 'aboveBar', shape: 'circle', color: g > 0 ? '#00e5a0' : '#ff2e63', text: 'Cierre ' + fhora(o.tb) }]); pC.timeScale().fitContent();
}
$('#orNav').addEventListener('click', e => { const b = e.target.closest('[data-ej]'); if(b){ ej = +b.dataset.ej; ejemplo(); } });

function operaciones(){
  const L = R.ops.slice().reverse(), n = R.resumen.n;
  $('#orOpsN').textContent = n > L.length ? 'Las últimas ' + L.length + ' de ' + nf(n) : nf(n) + ' en total';
  $('#orOps').innerHTML = '<thead><tr><th>Noche</th><th>Compró en</th><th>Cerró en</th><th>Resultado</th><th>Cuenta</th></tr></thead><tbody>' + L.map(o => '<tr><td>' + fdate(o.t) + '</td><td>' + nf(o.e, 2) + '</td><td>' + nf(o.x, 2) + '</td><td class="' + cls(o.pnl) + '">' + sMoney(o.pnl) + '<small>' + sPct(o.r, 2) + '</small></td><td>' + money(o.cap) + '</td></tr>').join('') + '</tbody>';
}

/* ------------------------------------------------ explicación (la escribe el servidor) ------------------------------------------------ */
function ficha(){
  const F = R.textos.ficha, cel = v => typeof v === 'number' ? '<td class="' + (v >= 1000 ? 'up' : 'dn') + '">' + money(v) + '</td>' : '<th>' + v + '</th>';
  const tabla = T => '<div class="vm-table-wrap"><table class="vm-table or-tabla' + (T.fin ? ' or-fin' : '') + '"><thead><tr>' + T.cab.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + T.filas.map(f => '<tr>' + f.map(cel).join('') + '</tr>').join('') + '</tbody></table></div>';
  $('#orFicha').innerHTML = '<div class="vm-read or-cab"><p class="or-ver"><b class="dn">' + F.veredicto + '</b></p><p>' + F.resumen + '</p><dl>' + F.datos.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl></div>' +
    F.partes.map((x, i) => '<div class="vm-card' + (x.tabla || i === F.partes.length - 1 && F.partes.filter(y => !y.tabla).length % 2 ? ' or-ancha' : '') + '"><h2>' + x.t + '</h2>' + (x.p ? '<p>' + x.p + '</p>' : '') + (x.l ? '<ul>' + x.l.map(y => '<li>' + y + '</li>').join('') + '</ul>' : '') + (x.tabla ? tabla(x.tabla) : '') + (x.n ? '<p class="or-nota">' + x.n + '</p>' : '') + '</div>').join('') +
    '<div class="or-sigue"><button type="button" class="bc-btn bc-primary" data-ve="resumen">Ver la prueba completa</button><button type="button" class="bc-btn" data-ve="grafico">Ver los ejemplos del video</button></div>';
}
$('#orFicha').addEventListener('click', e => { const b = e.target.closest('[data-ve]'); if(b){ abre(b.dataset.ve); scrollTo({ top: 0 }); } });

function pinta(){ controles(); ficha(); lectura(); tarjetas(); barras($('#orCostos'), R.costos, state.costo, 'costo'); barras($('#orLineas'), R.lineas, state.linea, 'linea'); anual(); $('#orAyuda').innerHTML = R.textos.ayuda.map(x => '<li>' + x + '</li>').join(''); abre(state.tab); }
window.NOCHE = { get r(){ return R; }, state }; // para las pruebas automáticas
document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; });
run();
})();
