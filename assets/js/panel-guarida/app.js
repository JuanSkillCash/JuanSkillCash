/* Panel de La Guarida - PAGINA (21-dic-2026). Tablero tipo Mi Arrecife SOLO con La Guarida: cada herramienta va en un
   recuadro (la pagina real de la herramienta, en un iframe) que se arrastra y se agranda con gridstack; varios paneles con
   pestañas; todo se guarda en este navegador. Ademas 3 resumenes propios (liquidez de los mapas, precio y Laboratorio)
   que calcula el servidor de SkillCash con la sesion de quien tiene acceso. Candado igual que La Guarida. */
(async function(){
'use strict';
const $ = s => document.querySelector(s);
const PUERTA = window.SKCAcceso.entra('panel-guarida'); // qué tiburón la abre y los días gratis: assets/js/acceso.js (cada herramienta la vuelve a revisar su servidor)
if(PUERTA !== true && !(await PUERTA)) return;

const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', SYM = 'BTCUSDT', STORE = 'skc-panel-guarida-v2';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }), nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fP = v => '$' + nf0.format(v), fPct = v => (v > 0 ? '+' : '') + nf1.format(v) + ' %', fX = v => v == null || !isFinite(v) ? '–' : nf2.format(v) + 'x';
const pad = n => String(n).padStart(2, '0');
const hhmm = t => { const d = new Date(t), h = d.getHours(); return (h % 12 || 12) + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };

/* ------------------------------------------- catálogo ------------------------------------------- */
// tam = [ancho, alto por defecto, ancho mínimo, alto mínimo] en una grilla de 12 columnas y filas de 80 px
const CAT = [
  { id: 'liquidez', grupo: 'Resúmenes', n: '★', name: 'Liquidez cerca del precio', d: 'Las zonas de los 4 mapas de un vistazo.', tam: [12, 4, 6, 3] },
  { id: 'precio', grupo: 'Resúmenes', n: '$', name: 'Precio de Bitcoin', d: 'Precio en vivo y cambio de 24 h.', tam: [3, 2, 2, 2] },
  { id: 'lab', grupo: 'Resúmenes', n: '★', name: 'Laboratorio: quién va ganando', d: 'Qué mapa atrapa más liquidaciones reales.', tam: [5, 2, 3, 2] },
  { id: 'grafico-pro', grupo: 'Herramientas', n: 1, name: 'Gráfico Pro', href: '/herramientas/grafico-pro', d: 'Tu gráfico de trading con indicadores y dibujos.', tam: [8, 8, 4, 5] },
  { id: 'lectura', grupo: 'Herramientas', n: 2, name: 'Lectura del Mercado', href: '/herramientas/lectura-del-mercado', d: 'El tablero del mercado: medidores, tortas y gráficos de si va para arriba o para abajo.', tam: [6, 8, 4, 5] },
  { id: 'olfato', grupo: 'Herramientas', n: 3, name: 'Olfato del Cazador', href: '/herramientas/olfato', d: 'RSI de todo el mercado en vivo.', tam: [6, 8, 4, 5] },
  { id: 'rango', grupo: 'Herramientas', n: 5, name: 'Rango Esperado', href: '/herramientas/rango-esperado', d: 'Entre qué precios lo normal es que se mueva.', tam: [6, 8, 4, 5] },
  { id: 'trampas', grupo: 'Herramientas', n: 7, name: 'Trampas del Océano', href: '/herramientas/trampas-del-oceano', d: 'Semáforo: si una ruptura va en serio o es trampa.', tam: [6, 8, 4, 5] },
  { id: 'barreras', grupo: 'Herramientas', n: 8, name: 'Barreras de Coral', href: '/herramientas/barreras-de-coral', d: 'Pisos y techos del precio.', tam: [6, 8, 4, 5] },
  { id: 'brujula', grupo: 'Indicadores en prueba', n: 1, name: 'Brújula del Océano', href: '/herramientas/brujula-del-oceano', d: 'La tendencia en todas las temporalidades.', tam: [6, 7, 4, 4] },
  { id: 'ojo', grupo: 'Indicadores en prueba', n: 2, name: 'Ojo del Depredador', href: '/herramientas/ojo-del-depredador', d: 'Indicador de La Guarida.', tam: [6, 8, 4, 5] },
  { id: 'vmc', grupo: 'Indicadores en prueba', n: 3, name: 'VMC', href: '/herramientas/vmc', d: 'Probador de estrategias.', tam: [6, 8, 4, 5] },
  { id: 'matrix', grupo: 'Indicadores en prueba', n: 4, name: 'Matrix', href: '/herramientas/matrix', d: 'Planes de operación y dónde funcionan.', tam: [6, 8, 4, 5] },
  { id: 'estela', grupo: 'Indicadores en prueba', n: 5, name: 'Estela del Tiburón', href: '/herramientas/estela-del-tiburon', d: 'Señales de compra y salida, con una cuenta de mentira en vivo.', tam: [6, 8, 4, 5] },
  { id: 'comparacion', grupo: 'Indicadores en prueba', n: '★', name: 'Comparación de indicadores', href: '/herramientas/comparacion-de-indicadores', d: 'Cuál indicador va ganando en vivo, con $1.000 de mentira.', tam: [6, 8, 4, 5] },
  { id: 'carnada', grupo: 'Mapas de liquidación en prueba', n: 1, name: 'Zonas de Carnada', href: '/herramientas/zonas-de-carnada', d: 'Mapa de calor de liquidaciones.', tam: [6, 8, 4, 5] },
  { id: 'marea', grupo: 'Mapas de liquidación en prueba', n: 2, name: 'Marea de Liquidaciones', href: '/herramientas/marea-de-liquidaciones', d: 'Mapa de liquidez y perfil lateral.', tam: [6, 8, 4, 5] },
  { id: 'corrientes', grupo: 'Mapas de liquidación en prueba', n: 3, name: 'Corrientes Cruzadas', href: '/herramientas/corrientes-cruzadas', d: 'Mapa combinado con confluencias.', tam: [6, 8, 4, 5] },
  { id: 'laboratorio', grupo: 'Mapas de liquidación en prueba', n: '★', name: 'Comparación de mapas', href: '/herramientas/laboratorio-submarino', d: 'Cuál de los 4 mapas acierta más.', tam: [6, 7, 4, 4] },
  { id: 'ecosonda', grupo: 'Mapas de liquidación en prueba', n: 4, name: 'Ecosonda de Liquidez', href: '/herramientas/ecosonda-de-liquidez', d: 'Mapa de liquidez medido, con muros.', tam: [6, 8, 4, 5] },
].filter(c => window.SKCAcceso.esDueno() || c.id === 'precio' || c.grupo === 'Herramientas'); // lo del Laboratorio, solo Juan
const DEF = id => CAT.find(c => c.id === id);
// panel con el que arranca quien entra por primera vez (luego lo cambia a su gusto)
const INICIAL = !window.SKCAcceso.esDueno() ? [
  { id: 'grafico-pro', x: 0, y: 0, w: 7, h: 8 }, { id: 'lectura', x: 7, y: 0, w: 5, h: 8 }, { id: 'olfato', x: 0, y: 8, w: 7, h: 8 }, { id: 'precio', x: 7, y: 8, w: 5, h: 2 },
] : [
  { id: 'precio', x: 0, y: 0, w: 3, h: 2 }, { id: 'lab', x: 3, y: 0, w: 9, h: 2 }, { id: 'liquidez', x: 0, y: 2, w: 12, h: 4 },
  { id: 'grafico-pro', x: 0, y: 6, w: 7, h: 8 }, { id: 'marea', x: 7, y: 6, w: 5, h: 8 },
];

/* ------------------------------------------ paneles guardados ------------------------------------------ */
let S; try { S = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch(e){}
if(!S || !Array.isArray(S.boards) || !S.boards.length) S = { boards: [{ id: 'b1', name: 'Mi Guarida', layout: INICIAL }], active: 'b1' };
S.boards.forEach(b => { b.layout = (b.layout || []).filter(i => DEF(i.id)); }); // lo que esta cuenta no tiene no se pide
const board = () => S.boards.find(b => b.id === S.active) || S.boards[0];
let tGuarda = 0;
const guarda = () => { clearTimeout(tGuarda); tGuarda = setTimeout(() => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch(e){} }, 300); };

/* ------------------------------------------------ grilla ------------------------------------------------ */
const grid = GridStack.init({
  column: 12, cellHeight: 80, margin: 8, float: false, animate: true,
  handle: '.pg-w-head', alwaysShowResizeHandle: true, resizable: { handles: 'sw, se' },
  columnOpts: { breakpoints: [{ w: 768, c: 1 }] },
}, '#pgGrid');
let pintando = false;
function leeLayout(){
  if(pintando) return;
  const b = board(), items = grid.getGridItems();
  if(grid.getColumn() === 12) b.layout = items.map(el => { const n = el.gridstackNode; return { id: el.dataset.w, x: n.x, y: n.y, w: n.w, h: n.h }; });
  else { // en celular (1 columna) no se pisa el acomodo de computador: solo se suman o quitan herramientas
    const ids = items.map(el => el.dataset.w), viejo = b.layout || [];
    b.layout = viejo.filter(i => ids.includes(i.id)).concat(ids.filter(id => !viejo.some(i => i.id === id)).map(id => ({ id }))); }
  guarda(); vacio();
}
grid.on('added removed change', leeLayout);
// mientras se mueve o agranda un recuadro, los iframes no deben "comerse" el mouse
grid.on('dragstart resizestart', () => document.body.classList.add('pg-moviendo'));
grid.on('dragstop resizestop', () => document.body.classList.remove('pg-moviendo'));

const ICO_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
const ICO_AB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const ICO_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
/* 22-dic-2026: las herramientas NO arrancan todas a la vez (se quitaban el internet y el procesador entre ellas y todas
   quedaban "pensando"). Van en fila, de a 3: primero las que se ven, de arriba a abajo. Cuando una ya pintó (o lleva 3 s)
   sigue la próxima. Las que están lejos de la pantalla esperan a que uno se acerque. */
const DE_A = 3, PACIENCIA = 3000, abriendo = new Set();
const enFila = () => [...document.querySelectorAll('.pg-w-frame iframe[data-src]')];
function abre(f){
  if(!f.dataset.src) return;
  const caja = f.parentElement, t0 = Date.now(); let fin = false;
  const suelta = () => { if(fin) return; fin = true; clearInterval(mira); clearTimeout(tope); abriendo.delete(f); caja.classList.add('is-lista'); avanza(); };
  const mira = setInterval(() => {
    if(!document.contains(f)) return suelta();
    let d = null; try { d = f.contentDocument; } catch(e){}
    if(d && d.documentElement && d.documentElement.dataset.listo) return suelta();
    if(d && d.readyState === 'complete' && d.body && d.body.childElementCount && !f.contentWindow.SKCRapido) return suelta(); // página que no avisa: basta con que haya cargado
    if(d && d.readyState === 'complete' && d.body && d.body.childElementCount && Date.now() - t0 > 400) caja.classList.add('is-lista'); // ya se ve algo: se quita el letrero
  }, 150), tope = setTimeout(suelta, PACIENCIA);
  abriendo.add(f); caja.classList.add('is-abriendo'); f.src = f.dataset.src; delete f.dataset.src; f.removeAttribute('data-src');
}
function avanza(){
  if(abriendo.size >= DE_A) return;
  const H = innerHeight, cerca = enFila().map(f => { const r = f.parentElement.getBoundingClientRect(); return { f, y: r.top, x: r.left, lejos: r.bottom < 0 ? -r.bottom : r.top > H ? r.top - H : 0 }; })
    .filter(o => o.lejos < H * 0.9).sort((a, b) => a.lejos - b.lejos || a.y - b.y || a.x - b.x);
  for(const o of cerca){ if(abriendo.size >= DE_A) break; abre(o.f); }
}
let avanzaT = 0; const avanzaPronto = () => { if(!avanzaT) avanzaT = setTimeout(() => { avanzaT = 0; avanza(); }, 120); };
addEventListener('scroll', avanzaPronto, { passive: true, capture: true }); addEventListener('resize', avanzaPronto);
function agrega(it){
  const c = DEF(it.id); if(!c) return;
  const el = document.createElement('div'); el.className = 'grid-stack-item'; el.dataset.w = c.id;
  el.innerHTML = `<div class="grid-stack-item-content"><div class="pg-w-head"><span class="pg-n">${esc(c.n)}</span><b>${esc(c.name)}</b>` +
    (c.href ? `<button type="button" class="pg-w-btn" data-recarga title="Volver a cargar" aria-label="Volver a cargar ${esc(c.name)}">${ICO_R}</button><a class="pg-w-btn" href="${c.href}" title="Abrir en grande" aria-label="Abrir ${esc(c.name)} en grande">${ICO_AB}</a>` : '') +
    `<button type="button" class="pg-w-btn pg-w-x" data-quita title="Quitar del panel" aria-label="Quitar ${esc(c.name)} del panel">${ICO_X}</button></div>` +
    `<div class="pg-w-body${c.href ? ' pg-w-frame' : ''}">${c.href ? `<div class="pg-espera"><span></span>Cargando ${esc(c.name)}…</div><iframe data-src="${c.href}.html" title="${esc(c.name)}"></iframe>` : `<div class="pg-res" data-res="${c.id}"></div>`}</div></div>`;
  $('#pgGrid').appendChild(el);
  const uno = grid.getColumn() === 1; // celular: uno debajo del otro, en el orden del computador
  grid.makeWidget(el, Object.assign({ w: it.w || c.tam[0], h: it.h || c.tam[1], minW: uno ? 1 : c.tam[2], minH: c.tam[3], id: c.id }, uno || it.x == null ? { autoPosition: true } : { x: it.x, y: it.y }));
  if(!c.href) pintaRes(); else avanzaPronto();
}
function pintaPanel(){
  pintando = true; grid.removeAll(true);
  for(const it of (board().layout || []).slice().sort((a, b) => (a.y ?? 1e9) - (b.y ?? 1e9) || (a.x ?? 0) - (b.x ?? 0))) agrega(it);
  // en celular (1 columna) los resúmenes necesitan más alto que en computador; no se guarda (ver leeLayout)
  if(grid.getColumn() === 1) for(const el of grid.getGridItems()){ const h = { liquidez: 13, lab: 3 }[el.dataset.w]; if(h) grid.update(el, { h }); }
  pintando = false; vacio(); pintaTabs();
  if(board().layout.some(it => !DEF(it.id)?.href)) cargaDatos();
}
function vacio(){ $('#pgVacio').hidden = grid.getGridItems().length > 0; }
document.addEventListener('click', ev => {
  const q = ev.target.closest('[data-quita]'); if(q){ const el = q.closest('.grid-stack-item'); grid.removeWidget(el); return; }
  const r = ev.target.closest('[data-recarga]'); if(r){ const f = r.closest('.grid-stack-item').querySelector('iframe'); if(f){ if(f.dataset.src) abre(f); else f.src = f.src; } }
});

/* ------------------------------------------------ pestañas ------------------------------------------------ */
function pintaTabs(){
  $('#pgTabs').innerHTML = S.boards.map(b => `<div class="pg-tab${b.id === S.active ? ' on' : ''}" role="tab" aria-selected="${b.id === S.active}" tabindex="0" data-tab="${b.id}">` +
      `<span class="pg-tab-n">${esc(b.name)}</span>` +
      (b.id === S.active ? `<button type="button" class="pg-tab-b" data-ren="${b.id}" title="Cambiar nombre" aria-label="Cambiar nombre del panel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>` : '') +
      (S.boards.length > 1 ? `<button type="button" class="pg-tab-b" data-del="${b.id}" title="Borrar panel" aria-label="Borrar el panel ${esc(b.name)}">${ICO_X}</button>` : '') + '</div>').join('') +
    `<button type="button" class="pg-tab pg-tab-add" id="pgNuevo" title="Panel nuevo" aria-label="Crear un panel nuevo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>`;
}
$('#pgTabs').addEventListener('click', ev => {
  const del = ev.target.closest('[data-del]'), ren = ev.target.closest('[data-ren]'), tab = ev.target.closest('[data-tab]');
  if(ev.target.closest('#pgNuevo')){ const id = 'b' + Date.now().toString(36); S.boards.push({ id, name: 'Panel ' + (S.boards.length + 1), layout: [] }); S.active = id; guarda(); pintaPanel(); return; }
  if(del){ const b = S.boards.find(x => x.id === del.dataset.del); if(!b || !confirm(`¿Borrar el panel "${b.name}"? Las herramientas no se borran, solo este panel.`)) return;
    S.boards = S.boards.filter(x => x !== b); if(S.active === b.id) S.active = S.boards[0].id; guarda(); pintaPanel(); return; }
  if(ren){ const b = board(), n = prompt('Nombre del panel', b.name); if(n && n.trim()){ b.name = n.trim().slice(0, 30); guarda(); pintaTabs(); } return; }
  if(tab && tab.dataset.tab !== S.active){ S.active = tab.dataset.tab; guarda(); pintaPanel(); }
});
$('#pgTabs').addEventListener('keydown', ev => { if((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-tab]')){ ev.preventDefault(); ev.target.click(); } });

/* ------------------------------------------------ catálogo ------------------------------------------------ */
const sinTilde = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pintaCat(){
  const q = sinTilde($('#pgBuscar').value.trim()), ya = new Set((board().layout || []).map(i => i.id));
  const lista = CAT.filter(c => !q || sinTilde(c.name + ' ' + c.d).includes(q));
  const grupos = [...new Set(lista.map(c => c.grupo))];
  $('#pgCat').innerHTML = !lista.length ? '<div class="pg-cat-vacio">No hay herramientas con ese nombre.</div>' : grupos.map(g => `<div class="pg-cat-g">${g}</div>` +
    lista.filter(c => c.grupo === g).map(c => `<button type="button" class="pg-cat-i" data-add="${c.id}"${ya.has(c.id) ? ' disabled' : ''}><span class="pg-n">${esc(c.n)}</span><span class="pg-cat-t"><b>${esc(c.name)}</b><small>${esc(c.d)}</small></span>${ya.has(c.id) ? '<em>Ya está</em>' : '<i>+</i>'}</button>`).join('')).join('');
}
const abreCat = () => { $('#pgModal').hidden = false; $('#pgBuscar').value = ''; pintaCat(); setTimeout(() => $('#pgBuscar').focus(), 30); };
const cierraCat = () => { $('#pgModal').hidden = true; $('#pgAdd').focus(); };
$('#pgAdd').addEventListener('click', abreCat);
$('#pgModalX').addEventListener('click', cierraCat);
$('#pgModal').addEventListener('click', ev => { if(ev.target === $('#pgModal')) cierraCat(); });
document.addEventListener('keydown', ev => { if(ev.key === 'Escape' && !$('#pgModal').hidden) cierraCat(); });
$('#pgBuscar').addEventListener('input', pintaCat);
$('#pgCat').addEventListener('click', ev => {
  const b = ev.target.closest('[data-add]'); if(!b || b.disabled) return;
  agrega({ id: b.dataset.add }); cierraCat();
  const el = [...grid.getGridItems()].find(e => e.dataset.w === b.dataset.add); if(el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  if(!DEF(b.dataset.add).href) cargaDatos();
});

/* =============================== resúmenes propios (datos del servidor) =============================== */
const sbToken = () => window.SKCRapido.sesion(); // el token (si venció, lo renueva una sola ventana): assets/js/rapido.js
async function getJSON(url, ms = 12000){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
  try { const r = await fetch(url, { signal: ac.signal, cache: 'no-store' }); if(!r.ok) throw new Error('http ' + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
async function servidor(body, tok){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 45000);
  try {
    const r = await fetch(SRV + '/panel', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok) return { ok: false, error: j.error || 'servidor' };
    return j;
  } catch(e){ return { ok: false, error: 'red' }; }
  finally { clearTimeout(t); }
}
const RAP = window.SKCRapido, traeReciente = () => RAP.recientes(SYM, 3000); // compartidas con las herramientas: se piden una sola vez

let precio = null, cambio = null, res = {}, lab = null, cargando = false, ultima = 0;
const hay = id => (board().layout || []).some(i => i.id === id);
async function traePrecio(){
  if(!hay('precio') && !hay('liquidez')) return;
  try { const j = await getJSON(`https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=${SYM}`); precio = +j.lastPrice; cambio = +j.priceChangePercent; pintaRes(); } catch(e){}
}
async function cargaDatos(){
  const quiere = hay('liquidez') || hay('lab'); if(!quiere || cargando) return;
  cargando = true; ultima = Date.now();
  try {
    const pideTok = sbToken();
    if(!Object.keys(res).length && !lab){ // lo de la última visita (máximo 30 min; cada cuadro dice de qué hora es), mientras llega lo nuevo
      const u = await RAP.ultimo('panel', 'res', 30 * 6e4);
      if(u && !Object.keys(res).length && !lab){ res = u.v.res || {}; lab = u.v.lab || null; pintaRes(); }
    }
    const tok = await pideTok;
    if(!tok){ res = { carnada: { ok: false, error: 'sin-sesion' }, marea: { ok: false, error: 'sin-sesion' }, corrientes: { ok: false, error: 'sin-sesion' }, ecosonda: { ok: false, error: 'sin-sesion' } }; lab = { ok: false, error: 'sin-sesion' }; return; }
    const tareas = [servidor({ que: 'base' }, tok).then(j => { res.carnada = j.ok ? j.carnada : j; lab = j.ok ? (j.lab || { ok: false }) : j; pintaRes(); })];
    if(hay('liquidez')) tareas.push(servidor({ que: 'ecosonda' }, tok).then(j => { res.ecosonda = j; pintaRes(); }));
    if(hay('liquidez')){ let vivo = null; try { vivo = await traeReciente(); } catch(e){}
      tareas.push(servidor({ que: 'marea', vivo }, tok).then(j => { res.marea = j; pintaRes(); }), servidor({ que: 'corrientes', vivo }, tok).then(j => { res.corrientes = j; pintaRes(); })); }
    await Promise.all(tareas);
    const todo = Object.values(res).concat(lab || []);
    if(todo.some(x => x && x.error === 'sin-acceso')) RAP.olvida('panel');
    else if(!todo.some(x => x && x.ok === false)) RAP.recuerda('panel', 'res', { res, lab });
  } finally { cargando = false; pintaRes(); }
}

const MAPAS = [
  { k: 'carnada', n: 1, nombre: 'Zonas de Carnada' }, { k: 'marea', n: 2, nombre: 'Marea de Liquidaciones' }, { k: 'corrientes', n: 3, nombre: 'Corrientes Cruzadas' },
  { k: 'ecosonda', n: 4, nombre: 'Ecosonda de Liquidez' },
];
const NOM = { carnada: 'Zonas de Carnada', marea: 'Marea de Liquidaciones', corrientes: 'Corrientes Cruzadas', ecosonda: 'Ecosonda de Liquidez' };
const ERR = { 'sin-sesion': 'Tu sesión venció. Vuelve a entrar a SkillCash.', 'sin-acceso': 'Tu cuenta todavía no tiene acceso.', 'preparando': 'El mapa se está preparando. Intenta en unos minutos.', 'sin-datos': 'Todavía no hay foto del mapa.' };
const mid = z => (z.de + z.a) / 2;
function zonaHtml(z, P, lado){
  const t = lado === 'arriba' ? '▲ Arriba · shorts' : '▼ Abajo · longs';
  if(!z) return `<div class="pg-zona"><span class="pg-lado">${t}</span><span class="bc-dim">Sin zonas fuertes cerca</span></div>`;
  const d = (mid(z.cercana) / P - 1) * 100, df = (mid(z.fuerte) / P - 1) * 100, misma = Math.abs(z.cercana.de - z.fuerte.de) < 1;
  return `<div class="pg-zona pg-${lado}"><span class="pg-lado">${t}</span><div class="pg-z1"><b>${fP(z.cercana.de)} – ${fP(z.cercana.a)}</b><em>${fPct(d)}</em></div>` +
    `<div class="pg-z2">${misma ? 'Es también la más fuerte' : `Más fuerte: ${fP(mid(z.fuerte))} <em>${fPct(df)}</em>`}</div></div>`;
}
function coincidencias(){
  const frases = [], hayN = MAPAS.filter(m => res[m.k] && res[m.k].ok).length; // mapas que contestaron
  for(const lado of ['arriba', 'abajo']){
    const zs = MAPAS.map(m => res[m.k] && res[m.k].ok && res[m.k].zonas && res[m.k].zonas[lado] ? { m, x: mid(res[m.k].zonas[lado].cercana) } : null).filter(Boolean);
    let mejor = null;
    for(const a of zs){ const g = zs.filter(b => Math.abs(b.x / a.x - 1) < 0.006); if(g.length >= 2 && (!mejor || g.length > mejor.length)) mejor = g; }
    if(mejor){ const x = mejor.reduce((s, b) => s + b.x, 0) / mejor.length;
      frases.push(`🎯 <b>${mejor.length === hayN ? `Los ${hayN} mapas` : `${mejor.length} de los ${hayN} mapas`}</b> marcan liquidez ${lado} cerca de <b>${fP(x)}</b>${precio ? ` (${fPct((x / precio - 1) * 100)})` : ''}`); }
  }
  return frases.length ? `<div class="pg-coinc">${frases.map(f => `<div>${f}</div>`).join('')}</div>` : '';
}
function pintaRes(){
  for(const el of document.querySelectorAll('[data-res]')){
    const k = el.dataset.res;
    if(k === 'precio') el.innerHTML = precio ? `<div class="pg-precio"><b>${fP(precio)}</b><span class="${cambio >= 0 ? 'is-buy' : 'is-sell'}">${fPct(cambio)} en 24 h</span><small class="bc-dim">BTC perpetuo · en vivo</small></div>` : '<span class="pg-cargando">Cargando precio…</span>';
    else if(k === 'lab'){
      if(!lab){ el.innerHTML = '<span class="pg-cargando">Consultando…</span>'; continue; }
      if(lab.ok === false || lab.error){ el.innerHTML = `<span class="bc-dim">${esc(ERR[lab.error] || 'No se pudo consultar el laboratorio.')}</span>`; continue; }
      const ord = lab.orden || [], p = lab.puntaje || {};
      el.innerHTML = `<div class="pg-lab"><div>${!lab.nDias ? 'Guardando datos. <b>La primera calificación sale mañana</b>.'
        : `Va adelante: <b>${NOM[ord[0]] || '–'}</b> (${fX(p[ord[0]])} mejor que el azar) · ${lab.nDias} día${lab.nDias === 1 ? '' : 's'}`}</div>` +
        (lab.con4 && lab.con4.nDias ? `<small>Con los 4 mapas: va adelante <b>${NOM[(lab.con4.orden || [])[0]] || '–'}</b> (${fX((lab.con4.puntaje || {})[(lab.con4.orden || [])[0]])}) · ${lab.con4.nDias} día${lab.con4.nDias === 1 ? '' : 's'}</small>` : '') +
        `<small class="bc-dim">${nf0.format(lab.nLiq || 0)} liquidaciones reales registradas · investigación activa, sin fecha de fin</small></div>`;
    } else if(k === 'liquidez'){
      el.innerHTML = coincidencias() + `<div class="pg-mapas">${MAPAS.map(m => { const r = res[m.k], P = precio || (r && r.P0);
        const cuerpo = !r ? '<div class="pg-cargando">Calculando…</div>' : !r.ok ? `<div class="bc-dim pg-err">${esc(ERR[r.error] || 'No se pudo consultar. Intenta de nuevo en un momento.')}</div>`
          : zonaHtml(r.zonas.arriba, P, 'arriba') + zonaHtml(r.zonas.abajo, P, 'abajo') + `<div class="pg-pie">${m.k === 'ecosonda' ? `Medido a las ${hhmm(r.hasta)}` : `Vela de las ${hhmm(r.hasta - 9e5)}`}${r.conf != null ? ` · ${r.conf} confluencia${r.conf === 1 ? '' : 's'}` : ''}</div>`;
        return `<div class="pg-mapa"><div class="pg-mapa-h"><span class="pg-n">${m.n}</span><b>${m.nombre}</b></div>${cuerpo}</div>`; }).join('')}</div>`;
    }
  }
}

pintaPanel();
traePrecio();
setInterval(() => { if(!document.hidden) traePrecio(); }, 10e3);
setInterval(() => { if(!document.hidden && Date.now() - ultima > 5 * 60e3) cargaDatos(); }, 30e3);
})();
