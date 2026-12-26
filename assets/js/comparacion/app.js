/* COMPARACIÓN DE INDICADORES - PAGINA (26-dic-2026, pedido de Juan: "si están en el Laboratorio es para que se prueben"). Laboratorio de La Guarida, caja
   Indicadores. Solo DIBUJA: las cuentas de mentira, las operaciones, la prueba con el pasado y los textos los manda el servidor de SkillCash con la
   sesion de quien tiene acceso. Lo vivo y lo del pasado van en pestañas aparte y nunca se mezclan.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido, $ = s => document.querySelector(s);
const UNLOCKED = ['e4309251-6078-4233-aab3-6ab8d6c624e1', '7fc2bf39-44e5-4055-aacb-e9f88bff6adc'];
let uid = null; try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); uid = j && j.user && j.user.id; } catch(e){}
if(!UNLOCKED.includes(uid)){ $('#bcLock').hidden = false; document.body.classList.add('bc-locked'); return; }

/* ------------------------------------------------ estado y formato ------------------------------------------------ */
const STORE = 'skc-comparacion-v1', MEM = 'comparacion-v1', TABS = ['vivo', 'pasado', 'como'];
const COLOR = { brujula: '#86abff', barreras: '#4fd8ff', ojo: '#b394ff', vmc: '#f58ac7', matrix: '#ff9f6b', estela: '#dfe6f7' };
const state = { tab: 'vivo', sel: null }; try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!TABS.includes(state.tab)) state.tab = 'vivo';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let D = null, E = null, EP = null, guardado = 0; // D = las cinco cuentas; E y EP = la Estela (en vivo y su prueba con el pasado), que tiene su propio servidor
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hay = v => v != null && isFinite(v);
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (v, d) => !hay(v) ? '–' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), d == null ? (Math.abs(v) >= 10000 ? 0 : 2) : d);
const sMoney = v => !hay(v) ? '–' : (v > 0 ? '+' : '') + money(v);
const sPct = (v, d) => { if(!hay(v)) return '–'; const a = Math.abs(v * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d == null ? (a >= 100 ? 0 : a && a < 1 ? 2 : 1) : d) + ' %'; };
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const precio = v => !hay(v) ? '–' : nf(v, v >= 1000 ? 1 : v >= 10 ? 2 : v >= 0.1 ? 4 : 8);
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const dia = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short' });
const diaA = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const cuando = t => (new Date(t * 1000).toDateString() === new Date().toDateString() ? 'hoy' : dia(t)) + ', ' + hora(t);
const TF = { '2h': '2 horas', '4h': '4 horas', '6h': '6 horas', '8h': '8 horas', '12h': '12 horas', '1d': '1 día' };
const pon = (sel, html) => { const e = $(sel); if(e && e.__h !== html){ e.__h = html; e.innerHTML = html; } }; // no repinta si no cambió
const SI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const NO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg>';

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-examen.juanchodigital86.workers.dev', EST = 'https://skillcash-estela.juanchodigital86.workers.dev';
async function api(url){
  const tok = await RAP.sesion(); if(!tok) throw Object.assign(new Error('sesion'), { code: 'sesion' });
  try { return await RAP.pideJSON(url, { method: 'POST', limite: 25000, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: '{}' }); }
  catch(e){ if(e.status === 401 || e.status === 403) e.code = 'sesion'; else if(e.status === 503) e.code = 'preparando'; throw e; }
}
const statusEl = $('#cpStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }
let pidiendo = null; const pide = () => pidiendo || (pidiendo = trae().finally(() => { pidiendo = null; }));
async function trae(){
  try {
    if(!D){ const u = await RAP.ultimo(MEM, 'todo', 12 * 36e5); if(u && u.v && u.v.D){ ({ D, E, EP } = u.v); guardado = u.at; pinta(); status('Esto es de las ' + hora(u.at / 1000) + '. Actualizando…'); RAP.listo(); } else status('Abriendo…'); }
    // si la Estela no contesta, las otras cinco se ven igual
    const [d, e, i] = await Promise.all([api(SRV + '/vivo'), api(EST + '/vivo').catch(x => { if(x.code === 'sesion') throw x; return null; }), EP ? null : api(EST + '/info').catch(() => null)]);
    if(!d || !d.ok) throw new Error('servidor');
    D = d; E = e && e.ok ? e : null; if(i && i.ok){ const { lista, ...p } = i.prueba; EP = p; } guardado = 0;
    RAP.recuerda(MEM, 'todo', { D, E, EP }); status(''); pinta(); RAP.listo();
  } catch(e){
    RAP.listo();
    if(e.code === 'sesion'){ RAP.olvida(MEM); D = E = EP = null; document.querySelectorAll('.vm-view').forEach(x => { x.hidden = true; }); status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para ver la comparación.', true); return; }
    if(e.code === 'preparando') status('El robot está dando su primera vuelta. En unos minutos aparece aquí.');
    else status((guardado ? 'Esto es de las ' + hora(guardado / 1000) + '. ' : D ? 'Esto es de las ' + hora(D.visto) + '. ' : '') + 'No se pudo actualizar. Revisa tu conexión y <button type="button" class="bc-btn" id="cpRetry">reintenta</button>', true);
    const b = $('#cpRetry'); if(b) b.onclick = () => { status('Actualizando…'); pide(); };
  }
}

/* la Estela, con la misma forma que las otras cinco (opera distinto: 5x y una parte de la cuenta; la suerte no se le mide) */
function estela(){
  if(!E) return null; const M = D.meta, v = E.caja + E.pos.reduce((s, p) => s + p.mar + p.q * (p.px - p.e), 0), d = Math.floor((D.ahora - E.inicio) / 86400);
  return { id: 'estela', nombre: 'Estela del Tiburón', href: '/herramientas/estela-del-tiburon', plata: 'Usa 5x con una parte de la cuenta', nace: E.inicio, valor: v, dd: E.dd, n: E.cerradas, ganadas: E.ganadas, eq: [...E.eq.filter(p => p[0] < D.ahora), [D.ahora, v]], casillas: null,
    abiertas: E.pos.length, metas: [['dias', d >= M.dias, d, M.dias], ['ops', E.cerradas >= M.ops, E.cerradas, M.ops], ['gana', v > 1000, v - 1000, 0]],
    ops: [...E.pos.map(p => ({ n: p.n, c: '', tf: '4h', t: p.t, d: 1, e: p.e, px: p.px, b: null, neto: p.q * (p.px - p.e) - p.pag, pct: (p.q * (p.px - p.e) - p.pag) / p.eq, visto: p.t })), ...E.ops.map(o => ({ n: o.n, c: '', tf: '4h', t: o.ta, d: 1, e: o.e, b: o.tb, s: o.s, m: o.txt, neto: o.neto, pct: o.pct, visto: o.ta }))] };
}
const todas = () => { const l = D.her.map(h => ({ ...h, abiertas: h.casillas.filter(c => c.abierta).length })), e = estela(); if(e) l.push(e); return l.sort((a, b) => b.valor - a.valor); };
const paso = h => h.metas.every(m => m[1]);

/* ------------------------------------------------ en vivo ------------------------------------------------ */
const base = () => ({ autoSize: true, layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false }, grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(43,68,130,.35)' } },
  rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.12, bottom: 0.08 } }, timeScale: { borderVisible: false, timeVisible: false }, localization: { locale: 'es', priceFormatter: v => money(v, 0) }, handleScroll: { vertTouchDrag: false }, crosshair: { mode: 0 } });
const linea = (id, w) => ({ color: COLOR[id], lineWidth: w, priceLineVisible: false, lastValueVisible: false, priceFormat: { type: 'custom', minMove: 1, formatter: v => money(v, 0) } });
// un punto por día (el último), para que las fechas de abajo no se repitan
const puntos = eq => { const m = new Map(eq.map(p => [Math.floor(p[0] / 86400) * 86400, p[1]])); return [...m].sort((a, b) => a[0] - b[0]).map(p => ({ time: p[0], value: p[1] })); };
const META = {
  dias: m => [m[3] + ' días en vivo', nf(m[2]) + ' de ' + m[3], m[2] / m[3]], ops: m => [m[3] + ' operaciones cerradas', nf(m[2]) + ' de ' + m[3], m[2] / m[3]],
  gana: m => ['Va ganando', m[1] ? 'Sí' : 'Todavía no', null], suerte: m => ['Le gana a la suerte', m[2] == null ? 'Faltan operaciones' : nf(m[2]) + ' de 100 veces', m[2] == null ? null : m[2] / m[3]],
};
let vChart = null, vSeries = {};
function pintaVivo(){
  const L = todas(), H = L.find(h => h.id === state.sel) || L[0], g = L.filter(h => h.valor > 1000.005), p = L.filter(paso); state.sel = H.id;
  pon('#cpRead', '<p>' + (g.length ? '<b>' + g.length + ' de ' + L.length + '</b> van ganando. Va de primera <b>' + esc(L[0].nombre) + '</b>: sus $1.000 de mentira van en <b class="up">' + money(L[0].valor) + '</b>.' : 'Por ahora <b>ninguna va ganando</b>.') + '</p><p>' + (p.length ? 'Ya cumplió la prueba: <b>' + p.map(h => esc(h.nombre)).join(', ') + '</b>.' : 'Todavía ninguna cumple la prueba para salir del Laboratorio. Con tan pocos días, estos números pueden ser pura suerte.') + '</p>');
  pon('#cpCards', L.map(h => '<button type="button" class="cp-card" data-sel="' + h.id + '" aria-pressed="' + (h === H) + '" style="--c:' + COLOR[h.id] + '"><span class="cp-h"><i></i><b>' + esc(h.nombre) + '</b>' + (paso(h) ? '<em>Cumplió</em>' : '') + '</span>' +
    '<span class="cp-v"><strong>' + money(h.valor) + '</strong><span class="' + cls(Math.round((h.valor - 1000) * 100)) + '">' + (h.n || h.abiertas ? sPct(h.valor / 1000 - 1) : 'Sin operar todavía') + '</span></span>' +
    '<span class="cp-s">Desde el ' + dia(h.nace) + ' · peor caída ' + sPct(h.dd) + '<br>' + (h.n ? nf(h.n) + (h.n === 1 ? ' cerrada' : ' cerradas') + ', ganó ' + nf(h.ganadas) : 'Ninguna cerrada') + ' · ' + (h.abiertas ? nf(h.abiertas) + (h.abiertas === 1 ? ' abierta' : ' abiertas') : 'ninguna abierta') + '</span>' +
    '<span class="cp-metas" role="list">' + h.metas.map(m => { const [t, v, k] = META[m[0]](m); return '<li' + (m[1] ? ' class="is-ok"' : '') + '>' + (m[1] ? SI : NO) + '<span>' + t + '</span><b>' + v + '</b>' + (k == null ? '' : '<u><s style="width:' + Math.max(0, Math.min(100, k * 100)).toFixed(0) + '%"></s></u>') + '</li>'; }).join('') + '</span></button>').join(''));
  pon('#cpLeg', L.map(h => '<span style="--c:' + COLOR[h.id] + '"><i></i>' + esc(h.nombre) + '</span>').join(''));
  if(!vChart) vChart = LW.createChart($('#cpEq'), base());
  for(const h of L){ const s = vSeries[h.id] || (vSeries[h.id] = vChart.addSeries(LW.LineSeries, linea(h.id, 2))); s.applyOptions({ lineWidth: h === H ? 4 : 2 }); s.setData(puntos(h.eq)); }
  if(!vChart.__ya){ vChart.__ya = 1; vChart.timeScale().fitContent(); }
  // la escogida
  $('#cpDetTit').textContent = H.nombre; pon('#cpDetSub', esc(H.plata) + '. <a href="' + H.href + '" style="color:var(--bc-accent-hi)">Abrir el indicador</a>');
  pon('#cpCas', H.casillas ? '<thead><tr><th>Moneda</th><th>Velas</th><th>$1.000 van en</th><th>Cerradas</th></tr></thead><tbody>' + H.casillas.map(c => '<tr' + (c.abierta ? ' class="is-open"' : '') + '><td><b>' + esc(c.n) + '</b></td><td>' + TF[c.tf] + '</td><td class="' + cls(Math.round((c.valor - 1000) * 100)) + '">' + money(c.valor) + '</td><td>' + (c.ops ? nf(c.ops) + '<small class="dim" style="display:block;font-size:11px">ganó ' + nf(c.ganadas) + '</small>' : '–') + '</td></tr>').join('') + '</tbody>'
    : '<tbody><tr><td class="dim" style="white-space:normal">Escoge sola entre el oro, la plata y las monedas de más volumen. En su página se ven todas.</td></tr></tbody>');
  $('#cpOpsN').textContent = H.n ? nf(H.n) + (H.n === 1 ? ' cerrada' : ' cerradas') : '';
  pon('#cpOps', '<thead><tr><th>Moneda</th><th>Resultado</th><th>Entrada</th><th>Salida</th><th>¿En vivo?</th></tr></thead><tbody>' + (H.ops.map(o => { const ab = o.b == null; return '<tr' + (ab ? ' class="is-open"' : '') + '><td><b>' + esc(o.n) + '</b> <span class="vm-tag ' + (o.d > 0 ? 'buy">COMPRA' : 'sell">VENTA') + '</span><small>velas de ' + TF[o.tf] + '</small></td><td class="' + cls(o.neto) + '">' + sMoney(o.neto) + '<small>' + sPct(o.pct) + (H.casillas ? ' de su parte' : ' de la cuenta') + '</small></td><td>' + precio(o.e) + '<small>' + cuando(o.t) + '</small></td><td>' + (ab ? precio(o.px) + '<small>abierta, precio de ahora</small>' : precio(o.s) + '<small>' + cuando(o.b) + ' · ' + esc(o.m) + '</small>') + '</td><td>' + (o.visto ? 'Sí<small>la vio ' + cuando(o.visto) + '</small>' : 'Rellenada<small>antes del robot</small>') + '</td></tr>'; }).join('') || '<tr><td colspan="5" class="dim" style="white-space:normal">Todavía no ha dado ninguna señal. Apenas dé una, aparece aquí.</td></tr>') + '</tbody>');
}

/* ------------------------------------------------ con el pasado ------------------------------------------------ */
let pChart = null, pSerie = null;
function pintaPasado(){
  const L = D.her.map(h => ({ id: h.id, nombre: h.nombre, ...h.pasado, sirve: h.pasado.azar })), H = L.find(h => h.id === state.sel) || L[0], T = EP && EP.tramos && EP.tramos[1];
  pon('#cpPRead', '<p>Esto es lo que habría pasado con <b>$1.000 desde enero de 2023</b> hasta el día en que nació cada indicador, con las reglas que usa hoy.</p><p><b>No es lo mismo que en vivo:</b> estas monedas y temporalidades se escogieron porque ganaron en ese pasado, así que es normal que se vean bien. Lo que vale es lo que hagan de ahora en adelante.</p>');
  pon('#cpPTabla', '<thead><tr><th>Indicador</th><th>$1.000 →</th><th>Peor caída</th><th>Operaciones</th><th>Ganó</th><th>Le gana a la suerte</th></tr></thead><tbody>' + L.sort((a, b) => b.valor - a.valor).map(h => '<tr data-sel="' + h.id + '" tabindex="0"' + (h.id === H.id ? ' class="is-cur"' : '') + ' style="--c:' + COLOR[h.id] + '"><td><i></i><b>' + esc(h.nombre) + '</b></td><td class="' + cls(h.valor - 1000) + '">' + money(h.valor, 0) + '</td><td class="dn">' + sPct(h.dd) + '</td><td>' + nf(h.n) + '</td><td>' + nf(h.ganadas / h.n * 100) + ' %</td><td>' + nf(h.azar.gana * 100) + ' de 100 veces</td></tr>').join('') +
    (T ? '<tr style="--c:' + COLOR.estela + '"><td><i></i><b>Estela del Tiburón</b> <span class="dim">con 5x</span></td><td class="up">' + money(T[1], 0) + '</td><td class="dn">' + sPct(T[2]) + '</td><td colspan="3" class="dim">Usa apalancamiento: detalle en su página</td></tr>' : '') + '</tbody>');
  const sel = $('#cpPSel'); if(!sel.options.length) sel.innerHTML = D.her.map(h => '<option value="' + h.id + '">' + esc(h.nombre) + '</option>').join(''); sel.value = H.id;
  if(!pChart){ pChart = LW.createChart($('#cpPEq'), base()); pSerie = pChart.addSeries(LW.LineSeries, linea(H.id, 2)); }
  pSerie.applyOptions({ color: COLOR[H.id] }); if(pChart.__id !== H.id){ pChart.__id = H.id; pSerie.setData(puntos(H.eq)); pChart.timeScale().fitContent(); }
  const mx = Math.max(...H.anos.map(y => Math.abs(y[1]))) || 1;
  pon('#cpPAnos', H.anos.map(y => '<div class="vm-year' + (y[0] < 2023 ? ' cp-viejo' : '') + '"><b>' + y[0] + '</b><div class="vm-year-bars"><div class="vm-yb est"><span class="' + (y[1] < 0 ? 'neg' : '') + '" style="' + (y[1] < 0 ? 'right:50%' : 'left:50%') + ';width:' + (Math.abs(y[1]) / mx * 50).toFixed(1) + '%"></span></div></div><div class="vm-year-v ' + cls(y[1]) + '">' + sPct(y[1]) + '<small>' + nf(y[2]) + ' operaciones</small></div></div>').join('') +
    '<p class="cp-nota">Los años apagados (hasta 2022; en el oro, también 2023) se usaron para ajustar el indicador: sirven de historia, no de prueba. 2026 va hasta el día en que nació.</p>');
  pon('#cpPCas', '<thead><tr><th>Moneda</th><th>Velas</th><th>$1.000 →</th><th>Operaciones</th></tr></thead><tbody>' + H.casillas.map(c => '<tr><td><b>' + esc(c[0]) + '</b></td><td>' + TF[c[1]] + '</td><td class="' + cls(c[2] - 1000) + '">' + money(c[2], 0) + '</td><td>' + nf(c[3]) + ' <span class="dim">(ganó ' + nf(c[4]) + ')</span></td></tr>').join('') + '</tbody>');
}

/* ------------------------------------------------ arranque ------------------------------------------------ */
function pintaComo(){
  const M = D.meta; pon('#cpComo', '<li><b>Qué tiene que cumplir para salir a La Guarida</b>Cuatro cosas a la vez: ' + M.dias + ' días en vivo, ' + M.ops + ' operaciones cerradas, ir ganando después de comisiones y ganarle a la suerte en ' + nf(M.suerte * 100) + ' de cada 100 intentos. La regla quedó escrita antes de empezar.</li>' +
    D.textos.ayuda.map(x => '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>').join('') + '<li><b>La Estela del Tiburón</b>Tiene su propio robot y opera distinto: usa 5x con una parte de la cuenta. Por eso sus subidas y bajadas son más grandes, y a ella no se le mide la suerte.</li>' +
    (D.fantasmas ? '<li><b>Señales que se borraron</b>' + nf(D.fantasmas) + ' señales salieron en vivo y desaparecieron al llegar los precios definitivos del día. No cuentan en ninguna cuenta.</li>' : ''));
}
function pinta(){ if(!D) return; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab; }); (state.tab === 'vivo' ? pintaVivo : state.tab === 'pasado' ? pintaPasado : pintaComo)(); $('#cpVisto').textContent = 'Última revisión del robot: ' + cuando(D.visto); }
function ve(tab){ state.tab = tab; save(); document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab))); pinta(); }
const elige = id => { state.sel = id; save(); pinta(); };
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => ve(b.dataset.tab)));
document.addEventListener('click', e => { const s = e.target.closest('[data-sel]'); if(!s) return; elige(s.dataset.sel);
  if(s.classList.contains('cp-card')) $('.cp-dos').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
document.addEventListener('keydown', e => { const s = e.key === 'Enter' && e.target.closest && e.target.closest('tr[data-sel]'); if(s) elige(s.dataset.sel); });
$('#cpPSel').addEventListener('change', e => elige(e.target.value));
document.addEventListener('visibilitychange', () => { if(!document.hidden) pide(); }); setInterval(() => { if(!document.hidden) pide(); }, 60000);
window.COMPARACION = { get D(){ return D; }, state }; // para las pruebas automáticas
document.querySelectorAll('.vm-view').forEach(v => { v.hidden = true; }); ve(state.tab); pide();
})();
