/* Grafico Pro - GRUPOS DE INDICADORES (dic-2026, pedido de Juan). Se carga despues de app.js.
   Un grupo = los indicadores que hay en el grafico, con sus ajustes, colores, visibilidad y orden. Se guardan en state.indSets (van a la
   cuenta con lo demas) y se ponen con un clic: "Poner" reemplaza los de ahora (con Deshacer) y "Sumar" los agrega a los que ya hay.
   Salen en la flechita junto a "Indicadores" y en la pestana "Mis grupos" de la biblioteca. window.GPGrupos = { html, clic, guarda, pon } */
(function(){
'use strict';
const A = window.GPApp, state = A.state, esc = A.escapeHtml, $ = s => document.querySelector(s), MAX = 30;
const CAMPOS = ['type', 'params', 'style', 'vis', 'paneLog', 'joinPrev', 'hidden'];
const copia = x => JSON.parse(JSON.stringify(x));
const limpio = i => { const o = {}; CAMPOS.forEach(k => { if(i[k] !== undefined) o[k] = copia(i[k]); }); return o; };
const valido = i => i && (i.type === 'vol' || !!A.defs[i.type]);
/* grupos de inicio: ajustes por defecto, para no empezar de cero */
const linea = (type, len, color) => ({ on: true, type, len, tf: 'chart', color, fill: false });
const LISTOS = [
  { id: '_tend', name: 'Seguir la tendencia', inds: [{ type: 'mas', params: { lines: [linea('EMA', 21, '#4fc3f7'), linea('EMA', 50, '#f5c542'), linea('EMA', 200, '#ec407a')] } }, { type: 'supertrend' }, { type: 'adx' }, { type: 'vol' }] },
  { id: '_mom', name: 'Fuerza del movimiento', inds: [{ type: 'rsi' }, { type: 'macd' }, { type: 'vol' }] },
  { id: '_volat', name: 'Cuánto se mueve', inds: [{ type: 'bb' }, { type: 'atr' }, { type: 'vol' }] },
  { id: '_vol', name: 'Volumen y compradores', inds: [{ type: 'vwap' }, { type: 'volma' }, { type: 'cvd' }] },
];
const todos = () => state.indSets.concat(LISTOS);
const nombres = g => g.inds.filter(valido).map(i => A.ilNombre(i.type)).join(' · ') || 'Sin indicadores';
const igual = (a, b) => JSON.stringify([a.type, a.type === 'vol' ? 0 : A.indicatorParams(a), a.style || 0, a.vis || 0]) === JSON.stringify([b.type, b.type === 'vol' ? 0 : A.indicatorParams(b), b.style || 0, b.vis || 0]);
let n = 0;
/* pone el grupo. Los que ya estaban con los mismos ajustes conservan su identidad (las alertas creadas con ellos siguen sirviendo) */
function pon(g, sumar){
  const antes = state.indicators.slice(), libres = antes.slice(), out = sumar ? antes.slice() : [];
  g.inds.filter(valido).forEach(i => {
    if(sumar && (i.type === 'vol' ? out.some(x => x.type === 'vol') : antes.some(x => igual(x, i)))) return;
    const k = sumar ? -1 : libres.findIndex(x => igual(x, i)), viejo = k >= 0 ? libres.splice(k, 1)[0] : null;
    out.push(Object.assign({}, viejo, copia(limpio(i)), { id: viejo ? viejo.id : i.type + Date.now().toString(36) + (n++).toString(36) }));
    if(!out[out.length - 1].params) out[out.length - 1].params = {};
  });
  const puestos = out.length - (sumar ? antes.length : 0);
  state.indicators = out; A.saveState(); A.rebuildIndicators();
  A.toast(sumar && !puestos ? 'Esos indicadores ya estaban.' : '“' + g.name + '” ' + (sumar ? 'sumado a los que tenías.' : 'puesto.'), 7000, sumar && !puestos ? null : { txt: 'Deshacer', fn(){ state.indicators = antes; A.saveState(); A.rebuildIndicators(); } });
}
function guarda(nombre){
  nombre = String(nombre || '').trim().slice(0, 40); if(!nombre) return null;
  if(!state.indicators.length){ A.toast('Primero pon algún indicador en el gráfico.'); return null; }
  const ya = state.indSets.find(g => g.name.toLowerCase() === nombre.toLowerCase());
  if(!ya && state.indSets.length >= MAX){ A.toast('Ya tienes ' + MAX + ' grupos. Borra uno para guardar otro.'); return null; }
  const g = { id: ya ? ya.id : 'g' + Date.now().toString(36), name: nombre, inds: state.indicators.filter(valido).map(limpio) };
  const lista = ya ? state.indSets.map(x => x === ya ? g : x) : state.indSets.concat(g);
  if(JSON.stringify(lista).length > 1e5){ A.toast('Tus grupos ya ocupan mucho espacio en la cuenta. Borra alguno que no uses para guardar este.', 6000); return null; } // la fila de la cuenta admite 200 KB en total
  state.indSets = lista;
  A.saveState(); A.toast('Grupo “' + nombre + '” ' + (ya ? 'actualizado' : 'guardado') + ' con ' + g.inds.length + (g.inds.length === 1 ? ' indicador.' : ' indicadores.')); return g;
}
const form = () => '<form class="gp-gr-new" data-gr-new><input name="n" maxlength="40" placeholder="Nombre para los que tienes ahora" autocomplete="off" aria-label="Nombre del grupo"><button type="submit" class="gp-btn gp-btn-sm gp-btn-primary">Guardar</button></form>';
const SUMA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';

/* ---- menu de la flechita ---- */
const menu = $('#gpIndSetsMenu');
function pintaMenu(){
  const fila = g => '<div class="gp-gr-row"><button type="button" data-gr="pon:' + g.id + '" title="Reemplaza los indicadores de ahora"><b>' + esc(g.name) + '</b><small>' + esc(nombres(g)) + '</small></button><button type="button" class="gp-gr-mas" data-gr="suma:' + g.id + '" title="Sumar a los que ya tienes" aria-label="Sumar a los que ya tienes">' + SUMA + '</button></div>';
  menu.innerHTML = '<div class="gp-tm-title">Mis grupos</div>' + (state.indSets.length ? state.indSets.map(fila).join('') : '<p class="gp-ty-note">Deja el gráfico con los indicadores que usas, ponle un nombre abajo y guárdalo: después lo pones con un clic.</p>') + form() +
    '<div class="gp-tm-title">Listos para usar</div>' + LISTOS.map(fila).join('') + (state.indSets.length ? '<button type="button" class="gp-gr-admin" data-gr="admin">Cambiar nombres, actualizar o borrar</button>' : '');
}
$('#gpIndSetsBtn').addEventListener('click', pintaMenu, true);
menu.addEventListener('click', e => { const b = e.target.closest('[data-gr]'); if(!b) return; const [a, id] = b.dataset.gr.split(':'); A.closeMenus(); if(a === 'admin'){ A.openIndLib('sets'); return; } const g = todos().find(x => x.id === id); if(g) pon(g, a === 'suma'); });
menu.addEventListener('submit', e => { e.preventDefault(); if(guarda(new FormData(e.target).get('n'))) A.closeMenus(); });

/* ---- pestana "Mis grupos" de la biblioteca ---- */
let editando = null, borrando = null;
function html(){
  const fila = (g, mio) => '<div class="gp-gr-card" data-gid="' + g.id + '">' + (editando === g.id ? '<form class="gp-gr-new" data-gr-ren><input name="n" maxlength="40" value="' + esc(g.name) + '" aria-label="Nombre"><button type="submit" class="gp-btn gp-btn-sm gp-btn-primary">Listo</button></form>' : '<b>' + esc(g.name) + '</b>') +
    '<small>' + esc(nombres(g)) + '</small><div class="gp-gr-acts"><button type="button" class="gp-btn gp-btn-sm gp-btn-primary" data-gr="pon">Poner</button><button type="button" class="gp-btn gp-btn-sm" data-gr="suma">Sumar</button>' +
    (mio ? '<button type="button" class="gp-btn gp-btn-sm" data-gr="act" title="Guarda en este grupo los indicadores que tienes ahora">Actualizar</button><button type="button" class="gp-btn gp-btn-sm" data-gr="ren">Renombrar</button><button type="button" class="gp-btn gp-btn-sm" data-gr="del">' + (borrando === g.id ? '¿Borrar?' : 'Borrar') + '</button>' : '') + '</div></div>';
  return '<div class="gp-il-sec">Guardar los de ahora</div>' + form() + '<div class="gp-il-sec">Mis grupos</div>' + (state.indSets.map(g => fila(g, true)).join('') || '<p class="gp-il-empty">Todavía no has guardado ninguno.</p>') +
    '<div class="gp-il-sec">Listos para usar</div>' + LISTOS.map(g => fila(g)).join('');
}
function clic(e, repinta, cierra){
  const b = e.target.closest('[data-gr]'), card = e.target.closest('[data-gid]'); if(!b || !card) return;
  const g = todos().find(x => x.id === card.dataset.gid), a = b.dataset.gr; if(!g) return;
  if(a !== 'del') borrando = null;
  if(a === 'pon' || a === 'suma'){ cierra(); pon(g, a === 'suma'); return; }
  if(a === 'act') guarda(g.name);
  else if(a === 'ren') editando = g.id;
  else if(a === 'del'){ if(borrando !== g.id) borrando = g.id; else { borrando = null; state.indSets = state.indSets.filter(x => x !== g); A.saveState(); A.toast('Grupo “' + g.name + '” borrado.', 7000, { txt: 'Deshacer', fn(){ state.indSets = state.indSets.concat(g); A.saveState(); } }); } }
  repinta(); if(a === 'ren'){ const i = $('#gpIndList [data-gr-ren] input'); if(i){ i.focus(); i.select(); } }
}
$('#gpIndList').addEventListener('submit', e => {
  e.preventDefault(); const v = String(new FormData(e.target).get('n') || '').trim().slice(0, 40);
  if(e.target.matches('[data-gr-ren]')){ const id = editando; editando = null; if(v) state.indSets = state.indSets.map(g => g.id === id ? Object.assign({}, g, { name: v }) : g); A.saveState(); }
  else guarda(v);
  A.openIndLib('sets');
});
window.GPGrupos = { html, clic, guarda, pon, LISTOS };
})();
