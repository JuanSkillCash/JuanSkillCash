/* CRUCE DE AROON EN ORO - PAGINA (23-dic-2026). Laboratorio de La Guarida, Historial de pruebas: estrategia que NO funciono, contada en palabras y en dólares.
   Solo DIBUJA: las reglas, las operaciones, los textos y los resultados los manda el servidor de SkillCash con la sesion de quien
   tiene acceso. Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido, $ = s => document.querySelector(s);
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
let uid = null; try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); uid = j && j.user && j.user.id; } catch(e){}
if(!UNLOCKED.includes(uid)){ $('#bcLock').hidden = false; document.body.classList.add('bc-locked'); return; }

/* ------------------------------------------------ estado ------------------------------------------------ */
const STORE = 'skc-oro-estado-v2', BASE = { activo: 'xau', costo: 'mkt', dirs: 'LS', obj: '2', giro: '1', min: '70', hora: 'ny' };
const CAMPOS = [['activo', 'Oro'], ['costo', 'Comisión'], ['dirs', 'Operar'], ['obj', 'Objetivo'], ['giro', 'Stop'], ['min', 'Línea mínima'], ['hora', 'Horario']];
const state = { ...BASE, tab: 'ficha' };
try { const g = JSON.parse(localStorage.getItem(STORE) || '{}'); for(const k in state) if(typeof g[k] === 'string') state[k] = g[k]; } catch(e){}
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
const opts = () => { const o = {}; for(const [k] of CAMPOS) if(k !== 'activo') o[k] = state[k]; return o; };
const clave = () => CAMPOS.map(([k]) => state[k]).join('|');
let R = null, verT = null;

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const dec = v => Math.abs(v) >= 100 || v === 0 ? 0 : 2;
const money = v => '$' + nf(Math.abs(v), dec(v)), sMoney = v => (v > 0 ? '+' : v < 0 ? '−' : '') + money(v);
const pct = (v, d = 0) => nf(v * 100, d) + ' %', sPct = (v, d = 0) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v * 100), d) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '', cien = v => Math.round(v * 100);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/New_York' });
const fhora = t => new Date(t * 1000).toLocaleTimeString('es', { hour: 'numeric', minute: '2-digit', hour12: false, timeZone: 'America/New_York' });
const dur = m => m < 90 ? nf(m) + ' min' : m < 2880 ? nf(m / 60, m < 600 ? 1 : 0) + ' h' : nf(m / 1440, 1) + ' días';
const precio = v => nf(v, 2);

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-oro.juanchodigital86.workers.dev';
async function api(path, body){
  const falla = c => Object.assign(new Error(c), { code: c }), tok = await RAP.sesion();
  if(!tok) throw falla('sesion');
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 45000);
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
  : 'No se pudo hacer la prueba. Revisa tu conexión y <button type="button" class="bc-btn" data-reintenta>reintenta</button>.';
stEl.addEventListener('click', e => { if(e.target.closest('[data-reintenta]')) run(); });

let vuelta = 0;
async function run(){
  const my = ++vuelta, k = clave();
  const u = await RAP.ultimo('oro', k, 7 * 864e5).catch(() => null);
  if(my !== vuelta) return;
  if(u){ R = u.v; pinta(); status('Resultado guardado del ' + new Date(u.at).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) + ', ' + new Date(u.at).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + '. Actualizando…'); }
  else { document.body.classList.add('or-espera'); status(R ? 'Probando con esos cambios…' : 'Probando la estrategia…'); }
  try {
    const r = await api('/bt', { activo: state.activo, opts: opts() });
    if(my !== vuelta) return;
    R = r; Object.assign(state, r.q); save(); RAP.recuerda('oro', k, r); status(''); pinta();
  } catch(e){
    if(my !== vuelta) return;
    if(e.code === 'sesion'){ RAP.olvida('oro'); R = null; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; }); }
    status(errorDe(e), true);
  } finally { if(my === vuelta){ document.body.classList.remove('or-espera'); RAP.listo(); } }
}

/* ------------------------------------------------ controles ------------------------------------------------ */
const bar = $('#orBar'); let reglas = false;
function controles(){
  const M = R.menus;
  bar.innerHTML = CAMPOS.map(([k, n]) => { const L = Array.isArray(M[k]) ? M[k] : Object.entries(M[k]);
    return '<label class="vm-field or-f-' + k + '"><span>' + n + '</span><select data-k="' + k + '">' + L.map(([v, t]) => '<option value="' + esc(v) + '"' + (String(v) === state[k] ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></label>'; }).join('') +
    '<button type="button" class="bc-btn or-mas" id="orMas" aria-expanded="' + reglas + '">' + (reglas ? 'Ocultar reglas' : 'Cambiar reglas') + '</button>' + // solo se ve en celular
    '<button type="button" class="bc-btn or-video" id="orVideo"' + (igualVideo() ? ' hidden' : '') + '>Volver a las reglas del video</button>';
  $('#orRule').textContent = R.textos.regla;
}
const igualVideo = () => ['dirs', 'obj', 'giro', 'min', 'hora'].every(k => state[k] === BASE[k]);
bar.addEventListener('change', e => { const k = e.target.dataset.k; if(k){ state[k] = e.target.value; verT = null; save(); run(); } });
bar.addEventListener('click', e => { if(e.target.id === 'orMas'){ reglas = !reglas; bar.classList.toggle('or-abierto', reglas); e.target.setAttribute('aria-expanded', String(reglas)); e.target.textContent = reglas ? 'Ocultar reglas' : 'Cambiar reglas'; } else if(e.target.id === 'orVideo'){ for(const k of ['dirs', 'obj', 'giro', 'min', 'hora']) state[k] = BASE[k]; verT = null; save(); run(); } });
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => abre(b.dataset.tab)));
function abre(tab){
  state.tab = tab; save();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = !R || v.dataset.view !== tab; });
  document.body.classList.toggle('or-lee', tab === 'ficha'); // en la explicacion no salen los selectores
  if(R) ({ ficha: () => {}, resumen: curva, grafico: grafico, ops: operaciones, comparar: comparar })[tab]();
}

/* ------------------------------------------------ resultado ------------------------------------------------ */
function lectura(){
  const r = R.resumen, n = r.todas.ops, z = R.azar, sin = R.costos.find(c => c.k === 'cero').final;
  if(!n){ $('#orRead').innerHTML = '<p>Con estos ajustes no salió ninguna operación.</p>'; return; }
  let v;
  if(r.final < 1000) v = '<b class="dn">No funciona: pierde plata.</b>';
  else if(z && z.gana >= 0.9) v = '<b class="up">Gana, y le gana al azar.</b>';
  else v = '<b class="dn">Gana, pero no se distingue de entrar al azar: puede ser suerte.</b>';
  $('#orRead').innerHTML = '<p class="or-ver">' + v + '</p><p>Del ' + fdate(r.desde) + ' al ' + fdate(r.hasta) + ', <b>$1.000</b> se habrían convertido en <b class="' + cls(r.final - 1000) + '">' + money(r.final) + '</b> con ' + nf(n) + ' operaciones.' +
    (state.costo !== 'cero' ? ' Sin pagar ninguna comisión habrían quedado en <b class="' + cls(sin - 1000) + '">' + money(sin) + '</b>.' : '') + '</p>' +
    '<p>De cada 100 operaciones, <b>' + cien(r.objetivo) + '</b> llegaron al objetivo. Para no perder hacían falta <b>' + cien(r.tablas) + '</b>' + (state.costo !== 'cero' ? ' sin comisiones y <b>' + cien(r.tablasCosto) + '</b> con las que elegiste' : '') + '.' +
    (z ? ' Entrando en cualquier momento, sin mirar la señal, el resultado es ' + (z.gana >= 0.9 ? 'peor: la señal le ganó a <b>' : z.gana <= 0.1 ? 'mejor: la señal solo le ganó a <b>' : 'parecido: la señal le ganó a <b>') + cien(z.gana) + '</b> de 100 pruebas al azar.' : '') + '</p>';
}
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div><div class="vm-kpi-s">' + s + '</div></div>';
function tarjetas(){
  const r = R.resumen, T = r.todas, z = R.azar, meta = state.costo === 'cero' ? r.tablas : r.tablasCosto;
  $('#orKpis').innerHTML = kpi('Resultado', sMoney(r.final - 1000), sPct(r.netoPct) + ' de $1.000', cls(r.netoPct)) +
    kpi('Llegó al objetivo', cien(r.objetivo) + ' de 100', 'necesitaba ' + cien(meta) + ' para no perder', r.objetivo > meta ? 'up' : 'dn') +
    kpi('Contra el azar', z ? cien(z.gana) + ' de 100' : '–', z ? (z.gana >= 0.9 ? 'la señal tiene ventaja' : 'hacen falta 90 para creerle') : 'muy pocas operaciones', z && z.gana >= 0.9 ? 'up' : '') +
    kpi('Comisiones pagadas', money(T.costos), 'de los $1.000 con que empezó', T.costos > 0 ? 'dn' : '') +
    kpi('Caída máxima', sPct(-r.maxDD), 'desde su punto más alto', 'dn') +
    kpi('Peor racha', nf(r.maxRacha) + ' seguidas', 'operaciones perdidas') +
    kpi('Operaciones', nf(T.ops), 'duran ' + dur(r.minProm) + ' en promedio');
}
let eqC = null, eqS = null;
function curva(){
  if(!LW || !R) return;
  if(!eqC){
    eqC = LW.createChart($('#orEq'), { autoSize: true, layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#8891ad', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
      grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } }, rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.08, bottom: 0.06 } }, timeScale: { borderColor: '#1d3060' },
      localization: { locale: 'es', timeFormatter: t => fdate(t), priceFormatter: v => money(Math.max(0, v)) }, crosshair: { vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' } }, handleScroll: false, handleScale: false });
    eqS = eqC.addSeries(LW.BaselineSeries, { baseValue: { type: 'price', price: 1000 }, topLineColor: '#00e5a0', topFillColor1: 'rgba(0,229,160,.28)', topFillColor2: 'rgba(0,229,160,.02)', bottomLineColor: '#ff2e63', bottomFillColor1: 'rgba(255,46,99,.02)', bottomFillColor2: 'rgba(255,46,99,.28)', lineWidth: 2, priceLineVisible: false });
    eqS.createPriceLine({ price: 1000, color: 'rgba(233,237,247,.4)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' });
  }
  eqS.setData(R.eq.map(p => ({ time: p[0], value: p[1] }))); eqC.timeScale().fitContent();
  $('#orRango').textContent = 'arriesgando 1 % en cada operación';
}
function costos(){
  const mx = Math.max(1000, ...R.costos.map(c => c.final));
  $('#orCostos').innerHTML = R.costos.map(c => '<button type="button" class="or-costo' + (c.k === state.costo ? ' is-cur' : '') + '" data-c="' + c.k + '"><span class="or-costo-n">' + esc(R.menus.costo[c.k]) + '</span><b class="' + cls(c.final - 1000) + '">' + money(c.final) + '</b>' +
    '<span class="or-pista"><i class="' + (c.final >= 1000 ? 'g' : 'p') + '" style="width:' + Math.max(1, c.final / mx * 100) + '%"></i><em style="left:' + 1000 / mx * 100 + '%"></em></span></button>').join('') + '<p class="vm-years-note">En qué se convierten $1.000. La rayita marca dónde empezó.</p>';
}
$('#orCostos').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if(b && b.dataset.c !== state.costo){ state.costo = b.dataset.c; save(); run(); } });
function aciertos(){
  const t = R.resumen.tablas, mx = 0.6, fila = (n, x) => '<div class="or-ac"><b>' + n + '</b><span class="or-pista"><i class="' + (x.objetivo >= t ? 'g' : 'p') + '" style="width:' + Math.min(100, x.objetivo / mx * 100) + '%"></i><em style="left:' + Math.min(100, t / mx * 100) + '%"></em></span><span>' + cien(x.objetivo) + ' de 100<small>' + nf(x.ops) + ' op.</small></span></div>';
  $('#orAciertos').innerHTML = '<div class="or-sub">Por año</div>' + R.anual.map(x => fila(x.y, x)).join('') + '<div class="or-sub">Por hora de Nueva York</div>' + R.horas.map(x => fila(x.h + ':00', x)).join('') +
    '<p class="vm-years-note">La rayita marca ' + cien(t) + ' de 100: lo mínimo para no perder, todavía sin comisiones.</p>';
}
function detalle(){
  const r = R.resumen, C = [['Todas', r.todas], ['Compras', r.largos], ['Ventas', r.cortos]].filter(c => c[1].ops);
  const f = (k, g, c) => '<tr><th>' + k + '</th>' + C.map(([, s]) => '<td class="' + (c ? c(s) : '') + '">' + g(s) + '</td>').join('') + '</tr>';
  $('#orPerf').innerHTML = '<thead><tr><th></th>' + C.map(c => '<th>' + c[0] + '</th>').join('') + '</tr></thead><tbody>' + f('Operaciones', s => nf(s.ops)) + f('Llegaron al objetivo', s => cien(s.objetivo / s.ops) + ' de 100') + f('Ganancia o pérdida', s => sMoney(s.neto), s => cls(s.neto)) +
    f('Total ganado', s => money(s.ganado), () => 'up') + f('Total perdido', s => money(s.perdido), () => 'dn') + f('Comisiones (ya incluidas)', s => money(s.costos)) + f('Promedio cuando gana', s => sPct(s.promGan, 2), () => 'up') + f('Promedio cuando pierde', s => sPct(s.promPer, 2), () => 'dn') + '</tbody>';
}

/* ------------------------------------------------ gráfico de una operación ------------------------------------------------ */
let pC = null, pS = null, pM = null, lin = [], up = null, dn = null, verId = 0, minL = null;
function base(){
  if(pC || !LW) return;
  pC = LW.createChart($('#orPrice'), { autoSize: true, layout: { background: { type: 'solid', color: '#101131' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true, panes: { separatorColor: '#263563' } },
    grid: { vertLines: { color: '#1a1f45' }, horzLines: { color: '#1a1f45' } }, rightPriceScale: { borderColor: '#263563' }, timeScale: { borderColor: '#263563', timeVisible: true, tickMarkFormatter: t => fhora(t) },
    localization: { locale: 'es', timeFormatter: t => fdate(t) + ' ' + fhora(t) }, crosshair: { mode: LW.CrosshairMode.Normal } });
  pS = pC.addSeries(LW.CandlestickSeries, { upColor: '#b7d8e7', downColor: '#3e5e8d', borderUpColor: '#b7d8e7', borderDownColor: '#3e5e8d', wickUpColor: '#b7d8e7', wickDownColor: '#3e5e8d', priceLineVisible: false });
  pM = LW.createSeriesMarkers(pS, []);
  const L = c => ({ color: c, lineWidth: 2, priceLineVisible: false, lastValueVisible: false, priceFormat: { type: 'price', precision: 0, minMove: 1 } });
  up = pC.addSeries(LW.LineSeries, L('#00e5a0'), 1); dn = pC.addSeries(LW.LineSeries, L('#ff2e63'), 1);
  const p = pC.panes(); if(p[1]){ p[0].setStretchFactor(3); p[1].setStretchFactor(1); }
}
async function grafico(){
  const my = ++verId, L = R.ops, nav = $('#orNav'), sub = $('#orVerSub');
  if(!L.length){ nav.innerHTML = ''; sub.textContent = 'Con estos ajustes no salió ninguna operación.'; return; }
  if(verT == null) verT = state.activo === 'xau' && igualVideo() && R.ejemplos.length ? R.ejemplos[0][1] : L[L.length - 1].ta;
  const i = L.findIndex(o => o.ta === verT);
  nav.innerHTML = '<button type="button" class="bc-btn" data-ir="' + (i > 0 ? L[i - 1].ta : '') + '"' + (i > 0 ? '' : ' disabled') + '>‹ Anterior</button><button type="button" class="bc-btn" data-ir="' + (i >= 0 && i < L.length - 1 ? L[i + 1].ta : '') + '"' + (i >= 0 && i < L.length - 1 ? '' : ' disabled') + '>Siguiente ›</button>' +
    (igualVideo() ? R.ejemplos : []).map(([n, t], k) => '<button type="button" class="bc-btn' + (t === verT ? ' bc-primary' : '') + '" data-ir="' + t + '" title="' + esc(n) + '">Ejemplo ' + (k + 1) + ' del video</button>').join('');
  sub.textContent = 'Cargando…';
  try {
    const v = await api('/ver', { activo: state.activo, opts: opts(), t: verT });
    if(my !== verId) return;
    base(); const o = v.op, c = o.d > 0;
    lin.forEach(s => pC.removeSeries(s)); lin = [];
    pS.setData(v.t.map((t, k) => ({ time: t, open: v.o[k], high: v.h[k], low: v.l[k], close: v.c[k] })));
    up.setData(v.t.map((t, k) => ({ time: t, value: v.up[k] }))); dn.setData(v.t.map((t, k) => ({ time: t, value: v.dn[k] })));
    if(minL){ up.removePriceLine(minL); minL = null; }
    if(v.min > 0) minL = up.createPriceLine({ price: v.min, color: 'rgba(233,237,247,.45)', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: '' });
    const fin = o.tb || v.t[v.t.length - 1], raya = (p, col, desde) => { const s = pC.addSeries(LW.LineSeries, { color: col, lineWidth: 2, lineStyle: 0, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false }); s.setData(v.t.filter(t => t >= desde && t <= fin).map(t => ({ time: t, value: p }))); lin.push(s); };
    raya(o.e, '#86abff', o.ta); raya(o.s, '#ff2e63', o.tg); raya(o.T, '#00e5a0', o.ta);
    const gano = o.m === 'OBJ', mk = [{ time: o.tg, position: c ? 'belowBar' : 'aboveBar', shape: 'circle', color: '#ff2e63', text: 'Último giro' }, { time: o.ta, position: c ? 'belowBar' : 'aboveBar', shape: c ? 'arrowUp' : 'arrowDown', color: c ? '#00e5a0' : '#ff2e63', text: c ? 'Compra' : 'Venta' }];
    if(o.tb) mk.push({ time: o.tb, position: c === gano ? 'aboveBar' : 'belowBar', shape: 'circle', color: gano ? '#00e5a0' : '#ff2e63', text: gano ? 'Objetivo' : o.m === 'HORA' ? 'Cierre por hora' : 'Stop' });
    pM.setMarkers(mk.sort((a, b) => a.time - b.time)); pC.timeScale().fitContent();
    const f = L[i];
    $('#orVerTit').textContent = (c ? 'Compra' : 'Venta') + ' del ' + fdate(o.ta);
    sub.innerHTML = 'Entró a las ' + fhora(o.ta) + ' en ' + precio(o.e) + ', stop en ' + precio(o.s) + ' y objetivo en ' + precio(o.T) + '. ' + (f ? 'Resultado con comisión: <b class="or-' + (f.pnl > 0 ? 'g' : 'p') + '">' + sMoney(f.pnl) + '</b> (pagó ' + money(f.pago) + ' de comisión; la posición era ' + nf(f.pal, 1) + ' veces la cuenta).' : o.tb ? '' : 'Sigue abierta.');
  } catch(e){ if(my === verId) sub.innerHTML = e.code === 'sesion' ? errorDe(e) : 'No se pudo traer el gráfico. <button type="button" class="bc-btn" data-ir="' + verT + '">Reintentar</button>'; }
}
document.querySelector('[data-view="grafico"]').addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if(b && b.dataset.ir){ verT = +b.dataset.ir; grafico(); } });

/* ------------------------------------------------ operaciones y comparar ------------------------------------------------ */
const MOT = { OBJ: 'Objetivo', STOP: 'Stop', HORA: 'Cierre por hora' };
function operaciones(){
  const L = R.ops.slice(-400).reverse(), A = R.abierta;
  $('#orOpsN').textContent = R.opsTotal > L.length ? 'Las últimas ' + L.length + ' de ' + nf(R.opsTotal) : nf(R.opsTotal) + ' en total';
  const tag = d => '<span class="vm-tag ' + (d > 0 ? 'buy">Compra' : 'sell">Venta') + '</span>';
  $('#orOps').innerHTML = '<thead><tr><th>Entrada (Nueva York)</th><th>Tipo</th><th>Precio</th><th>Stop</th><th>Objetivo</th><th>Terminó en</th><th>Duró</th><th>Comisión</th><th>Resultado</th><th>Cuenta</th></tr></thead><tbody>' +
    (A ? '<tr class="is-open" data-t="' + A.ta + '"><td>' + fdate(A.ta) + '<small>' + fhora(A.ta) + '</small></td><td>' + tag(A.d) + '</td><td>' + precio(A.e) + '</td><td>' + precio(A.s) + '</td><td>' + precio(A.T) + '</td><td>Abierta</td><td>–</td><td>–</td><td>–</td><td>–</td></tr>' : '') +
    L.map(o => '<tr data-t="' + o.ta + '"><td>' + fdate(o.ta) + '<small>' + fhora(o.ta) + '</small></td><td>' + tag(o.d) + '</td><td>' + precio(o.e) + '</td><td>' + precio(o.s) + '</td><td>' + precio(o.T) + '</td><td>' + MOT[o.m] + '</td><td>' + dur((o.tb - o.ta) / 60 + 5) + '</td><td>' + money(o.pago) + '</td><td class="' + cls(o.pnl) + '">' + sMoney(o.pnl) + '</td><td>' + money(o.cap) + '</td></tr>').join('') + '</tbody>';
}
$('#orOps').addEventListener('click', e => { const f = e.target.closest('tr[data-t]'); if(f){ verT = +f.dataset.t; abre('grafico'); scrollTo({ top: 0, behavior: 'smooth' }); } });
function comparar(){
  const act = CAMPOS.filter(([k]) => k !== 'activo').map(([k]) => state[k]).join('|');
  $('#orCmpSub').textContent = R.menus.activo[state.activo] + ' · ' + R.menus.costo[state.costo];
  $('#orCmp').innerHTML = '<thead><tr><th>Cambio</th><th>Operaciones</th><th>Llegó al objetivo</th><th>$1.000 sin comisiones</th><th>$1.000 con tu comisión</th><th>Caída máx.</th></tr></thead><tbody>' +
    R.comparar.map((x, i) => '<tr data-i="' + i + '" class="' + (CAMPOS.filter(([k]) => k !== 'activo').map(([k]) => x.opts[k]).join('|') === act ? 'is-cur' : '') + '"><th>' + esc(x.nombre) + '</th><td>' + nf(x.ops) + '</td><td>' + cien(x.objetivo) + ' de 100</td><td class="' + cls(x.finalSin - 1000) + '">' + money(x.finalSin) + '</td><td class="' + cls(x.final - 1000) + '">' + money(x.final) + '</td><td class="dn">' + sPct(-x.dd) + '</td></tr>').join('') + '</tbody>';
}
$('#orCmp').addEventListener('click', e => { const f = e.target.closest('tr[data-i]'); if(f){ Object.assign(state, R.comparar[+f.dataset.i].opts); verT = null; state.tab = 'resumen'; save(); run(); scrollTo({ top: 0, behavior: 'smooth' }); } });

/* ------------------------------------------------ explicación (la escribe el servidor) ------------------------------------------------ */
function ficha(){
  const F = R.textos.ficha; if(!F) return;
  const cel = (v, meta) => typeof v === 'number' ? '<td class="' + (v >= meta ? 'up' : 'dn') + '">' + money(v) + '</td>' : '<th>' + v + '</th>';
  const tabla = T => '<div class="vm-table-wrap"><table class="vm-table or-tabla' + (T.fin ? ' or-fin' : '') + '"><thead><tr>' + T.cab.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + T.filas.map(f => '<tr>' + f.map(v => cel(v, 1000)).join('') + '</tr>').join('') + '</tbody></table></div>';
  $('#orFicha').innerHTML = '<div class="vm-read or-cab"><p class="or-ver"><b class="dn">' + F.veredicto + '</b></p><p>' + F.resumen + '</p><dl>' + F.datos.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl></div>' +
    F.partes.map((x, i) => '<div class="vm-card' + (x.tabla && x.tabla.fin || i === F.partes.length - 1 ? ' or-ancha' : '') + '"><h2>' + x.t + '</h2>' + (x.p ? '<p>' + x.p + '</p>' : '') + (x.l ? '<ul>' + x.l.map(y => '<li>' + y + '</li>').join('') + '</ul>' : '') + (x.tabla ? tabla(x.tabla) : '') + (x.n ? '<p class="or-nota">' + x.n + '</p>' : '') + '</div>').join('') +
    '<div class="or-sigue"><button type="button" class="bc-btn bc-primary" data-ve="resumen">Ver la prueba completa</button><button type="button" class="bc-btn" data-ve="grafico">Ver los ejemplos del video</button></div>';
}
$('#orFicha').addEventListener('click', e => { const b = e.target.closest('[data-ve]'); if(b){ abre(b.dataset.ve); scrollTo({ top: 0 }); } });

function pinta(){ controles(); ficha(); lectura(); tarjetas(); costos(); aciertos(); detalle(); $('#orAyuda').innerHTML = R.textos.ayuda.map(x => '<li>' + x + '</li>').join(''); abre(state.tab); }
window.ORO = { get r(){ return R; }, state }; // para las pruebas automáticas
document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; });
run();
})();
