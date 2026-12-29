/* Grafico Pro - DIBUJOS: interfaz (fase 3, dic-2026; ver docs/plan-dibujos-grafico-pro.md).
   - Barra flotante al seleccionar un dibujo: color de linea, relleno y texto, grosor, tipo de linea,
     45 grados (tactil), propiedades, bloquear, eliminar y "mas". Se puede arrastrar; recuerda donde se dejo.
   - Menu del clic derecho (o pulsacion larga en tactil) sobre un dibujo y sobre el grafico vacio.
   - Ventana de propiedades con pestanas Estilo / Texto / Coordenadas / Visibilidad (doble clic o el engranaje).
     Los cambios se ven en vivo; Cancelar los deshace. Con varios dibujos: Desplazamiento + Visibilidad.
   - Estilo predeterminado por herramienta ("Guardar como predeterminado").
   El motor (dibujo, seleccion, historial) esta en dibujos.js. */
(function(){
'use strict';
const STYLE_KEY = 'skc-gp-dibujo-estilos';
const BAR_KEY = 'skc-gp-barra-dibujo';
const D = window.GPDibujos, U = D.util;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = inner => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
const IC = {
  grip: svg('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>'),
  pen: svg('<path d="M4 20l4-1 11-11-3-3L5 16z"/>'),
  fill: svg('<path d="M5 12l7-7 7 7-7 7z"/><path d="M19 15s2 2.4 2 3.6a2 2 0 0 1-4 0c0-1.2 2-3.6 2-3.6z"/>'),
  text: svg('<path d="M5 6h14M12 6v12"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>'),
  lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  unlock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>'),
  trash: svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  more: svg('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'),
  a45: svg('<path d="M4 20h16"/><path d="M4 20L18 6"/><path d="M11 20a7 7 0 0 0-2-5"/>'),
  clone: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9"/>'),
  paste: svg('<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5V3h6v2"/>'),
  eyeOff: svg('<path d="M3 3l18 18"/><path d="M10.6 6.1A9.7 9.7 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6C3.9 8.4 2 12 2 12s4 6 10 6a9.6 9.6 0 0 0 4.4-1"/>'),
  eye: svg('<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  layers: svg('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
  undo: svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'),
  redo: svg('<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>'),
  arr: '<svg class="gp-cx-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
};
/* paleta propia (como la de TradingView: grises + tonos, de claro a oscuro) */
const PALETTE = ['#ffffff', '#d1d4dc', '#b2b5be', '#9598a1', '#787b86', '#5d606b', '#434651', '#2a2e39', '#131722', '#000000',
  '#f23645', '#ff9800', '#ffeb3b', '#4caf50', '#089981', '#00bcd4', '#2962ff', '#5b8def', '#9c27b0', '#e91e63',
  '#faa1a4', '#ffcc80', '#fff59d', '#a5d6a7', '#70ccbd', '#80deea', '#90bff9', '#b3c7f7', '#ce93d8', '#f48fb1',
  '#b22833', '#e65100', '#f57f17', '#1b5e20', '#056656', '#006064', '#0c3299', '#283593', '#4a148c', '#880e4f'];
const LINE_W = [1, 2, 3, 4];
const DASHES = [['solid', 'Continua'], ['dashed', 'Guiones'], ['dotted', 'Puntos']];
const dashSvg = k => '<svg viewBox="0 0 40 10" class="gp-db-dash"><line x1="2" y1="5" x2="38" y2="5" stroke="currentColor" stroke-width="2" ' + (k === 'dashed' ? 'stroke-dasharray="7 4"' : k === 'dotted' ? 'stroke-dasharray="2 3"' : '') + '/></svg>';
const POS9 = [['tl', 'Arriba izquierda'], ['tc', 'Arriba al centro'], ['tr', 'Arriba derecha'], ['ml', 'Centro izquierda'], ['mc', 'Centro'], ['mr', 'Centro derecha'], ['bl', 'Abajo izquierda'], ['bc', 'Abajo al centro'], ['br', 'Abajo derecha']];
const POINT_NAMES = { long: ['Entrada', 'Objetivo', 'Stop'], short: ['Entrada', 'Objetivo', 'Stop'], fibext: ['Inicio del impulso', 'Fin del impulso', 'Fin del retroceso'],
  circle: ['Centro', 'Radio'], sector: ['Centro', 'Inicio del arco', 'Fin del arco'], forecast: ['Origen', 'Objetivo'] };

const EXT = D.EXT || {};
const EXTX = window.GPDibujosExt || {};
const pointNames = type => POINT_NAMES[type] || (EXT[type] && EXT[type].pointNames) || [];
/* opciones si/no y numericas propias de algunas herramientas: se muestran solo si la herramienta las tiene */
const OPT_BOOLS = [['rev', 'Invertir'], ['zfill', 'Rellenar las zonas entre niveles'], ['lblOn', 'Mostrar el valor de cada nivel'], ['prOn', 'Mostrar el precio de cada nivel'],
  ['timeFan', 'Rayos de tiempo'], ['grid', 'Cuadrícula'], ['diag', 'Diagonales'], ['arcs', 'Arcos'], ['fan', 'Abanico'], ['full', 'Círculos completos'],
  ['ccw', 'Girar en sentido contrario'], ['always', 'Mostrar el texto siempre (no solo al pasar el mouse)']];
const OPT_NUMS = [['zop', 'Opacidad de las zonas (%)', 0, 100, 1], ['postH', 'Altura del poste (px)', 10, 300, 2], ['size', 'Tamaño (px)', 10, 120, 2], ['imgOp', 'Opacidad de la imagen (%)', 0, 100, 5]];
const getPath = (o, path) => path.split('.').reduce((a, k) => a == null ? a : a[k], o);
function setPath(o, path, v){ const ks = path.split('.'); let a = o; ks.slice(0, -1).forEach(k => { if(!a[k] || typeof a[k] !== 'object') a[k] = {}; a = a[k]; }); a[ks[ks.length - 1]] = v; }
const optHtml = (list, v) => list.map(o => '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + o[1] + '</option>').join('');
const pad = n => String(n).padStart(2, '0');
function toLocalInput(t){ const d = new Date(t * 1000); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function fromLocalInput(v){ const d = new Date(v); return isNaN(d) ? null : Math.round(d.getTime() / 1000); }

function loadDefaults(){ try { return JSON.parse(localStorage.getItem(STYLE_KEY) || '{}') || {}; } catch(e){ return {}; } }
function defaultStyle(type){ const all = loadDefaults(); return all[type] || null; }

function init(o){
  const draw = o.draw, wrap = o.wrap, toast = o.toast || (() => {});
  const touchUI = window.matchMedia ? matchMedia('(hover: none), (pointer: coarse)').matches : false;
  // listeners de window/document y de botones de la pagina: se anotan para poder quitarlos (destroy)
  const offs = [];
  function on(target, type, fn, op){ target.addEventListener(type, fn, op); offs.push(() => target.removeEventListener(type, fn, op)); }
  // una sola interfaz por grafico: si se vuelve a iniciar, la anterior se quita entera
  if(wrap.__gpDrawUI && typeof wrap.__gpDrawUI.destroy === 'function') wrap.__gpDrawUI.destroy();

  /* ================= barra flotante ================= */
  const bar = document.createElement('div');
  bar.className = 'gp-drawbar'; bar.id = 'gpDrawBar'; bar.hidden = true;
  bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Opciones del dibujo');
  wrap.appendChild(bar);
  const pop = document.createElement('div');
  pop.className = 'gp-menu gp-drawpop'; pop.id = 'gpDrawPop'; pop.hidden = true;
  document.body.appendChild(pop);
  const menu = document.createElement('div');
  menu.className = 'gp-menu gp-ctx gp-drawmenu'; menu.id = 'gpDrawMenu'; menu.setAttribute('role', 'menu'); menu.hidden = true;
  document.body.appendChild(menu);

  let barPos = null; try { barPos = JSON.parse(localStorage.getItem(BAR_KEY) || 'null'); } catch(e){}
  const sel = () => draw.selected();
  const capsAll = list => { const c = {}; list.forEach(d => Object.entries(draw.caps(d.type)).forEach(([k, v]) => { if(v) c[k] = c[k] || v; })); return c; };
  const first = list => list[0];

  function renderBar(){
    const list = sel();
    if(!list.length || draw.getTool() !== 'cursor'){ bar.hidden = true; closePop(); return; }
    const d = first(list), S = draw.styleOf(d), C = capsAll(list), locked = list.every(x => x.locked);
    const lineCol = S.line ? S.line.color : '#5b8def';
    let h = '<span class="gp-db-grip" data-db="grip" title="Mover la barra">' + IC.grip + '</span>';
    if(C.line || C.color) h += '<button type="button" data-db="lineColor" title="Color de la línea">' + IC.pen + '<i class="gp-db-sw" style="background:' + esc(lineCol) + '"></i></button>';
    if(C.fill && S.fill) h += '<button type="button" data-db="fillColor" title="Color del relleno">' + IC.fill + '<i class="gp-db-sw" style="background:' + esc(D.rgba(S.fill.color, Math.max(35, S.fill.op))) + '"></i></button>';
    if(C.text && S.txt) h += '<button type="button" data-db="textColor" title="Color del texto">' + IC.text + '<i class="gp-db-sw" style="background:' + esc(S.txt.color) + '"></i></button>';
    if(C.line && S.line) h += '<button type="button" class="gp-db-w" data-db="width" title="Grosor de la línea"><span class="gp-db-wl" style="height:' + Math.min(4, S.line.width) + 'px"></span><b>' + S.line.width + 'px</b></button>' +
      '<button type="button" data-db="dash" title="Tipo de línea">' + dashSvg(S.line.dash) + '</button>';
    if(touchUI) h += '<button type="button" data-db="a45" class="' + (draw.snap45() ? 'is-on' : '') + '" title="Ángulos de 45°" aria-pressed="' + draw.snap45() + '">' + IC.a45 + '</button>';
    h += '<span class="gp-db-sep"></span>' +
      '<button type="button" data-db="props" title="Propiedades">' + IC.gear + '</button>' +
      '<button type="button" data-db="lock" class="' + (locked ? 'is-on' : '') + '" title="' + (locked ? 'Desbloquear' : 'Bloquear') + '" aria-pressed="' + locked + '">' + (locked ? IC.lock : IC.unlock) + '</button>' +
      '<button type="button" data-db="delete" title="Eliminar (Supr)">' + IC.trash + '</button>' +
      '<button type="button" data-db="more" title="Más">' + IC.more + '</button>';
    if(list.length > 1) h += '<span class="gp-db-count">' + list.length + '</span>';
    bar.innerHTML = h;
    bar.hidden = false;
    placeBar();
  }
  function placeBar(){
    if(bar.hidden) return;
    const W = wrap.clientWidth, H = wrap.clientHeight, bw = bar.offsetWidth, bh = bar.offsetHeight;
    let x, y;
    if(barPos && isFinite(barPos.x) && isFinite(barPos.y)){ x = barPos.x * W - bw / 2; y = barPos.y; }
    else { x = (W - bw) / 2; y = touchUI ? 8 : 10; }
    bar.style.left = Math.max(4, Math.min(W - bw - 4, x)) + 'px';
    bar.style.top = Math.max(4, Math.min(H - bh - 4, y)) + 'px';
  }
  on(window, 'resize', placeBar);
  // arrastrar la barra desde el "agarre"
  bar.addEventListener('pointerdown', e => {
    if(!e.target.closest('[data-db="grip"]')) return;
    e.preventDefault();
    const r0 = bar.getBoundingClientRect(), wr = wrap.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top;
    const mv = ev => {
      const x = ev.clientX - wr.left - dx, y = ev.clientY - wr.top - dy;
      bar.style.left = Math.max(4, Math.min(wrap.clientWidth - bar.offsetWidth - 4, x)) + 'px';
      bar.style.top = Math.max(4, Math.min(wrap.clientHeight - bar.offsetHeight - 4, y)) + 'px';
    };
    const up = () => {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      barPos = { x: (bar.offsetLeft + bar.offsetWidth / 2) / wrap.clientWidth, y: bar.offsetTop };
      try { localStorage.setItem(BAR_KEY, JSON.stringify(barPos)); } catch(err){}
    };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
  bar.addEventListener('dblclick', e => { if(e.target.closest('[data-db="grip"]')){ barPos = null; try { localStorage.removeItem(BAR_KEY); } catch(err){} placeBar(); } });
  bar.addEventListener('click', e => {
    e.stopPropagation(); // la pagina cierra todos los .gp-menu con cualquier clic fuera de ellos
    const b = e.target.closest('button[data-db]'); if(!b) return;
    const act = b.dataset.db, list = sel(); if(!list.length) return;
    if(!pop.hidden && pop.dataset.for === act){ closePop(); return; }
    if(act === 'lineColor') openColorPop(b, list, 'line');
    else if(act === 'fillColor') openColorPop(b, list, 'fill');
    else if(act === 'textColor') openColorPop(b, list, 'txt');
    else if(act === 'width') openListPop(b, act, LINE_W.map(w => [w, '<span class="gp-db-wl" style="height:' + w + 'px"></span>' + w + ' px']), first(list), 'line.width');
    else if(act === 'dash') openListPop(b, act, DASHES.map(([k, n]) => [k, dashSvg(k) + n]), first(list), 'line.dash');
    else if(act === 'a45'){ draw.setSnap45(!draw.snap45()); renderBar(); toast(draw.snap45() ? 'Ángulos de 45° activados' : 'Ángulos de 45° desactivados'); }
    else if(act === 'props'){ closePop(); openProps(list.length > 1 ? null : first(list)); }
    else if(act === 'lock'){ const on = !list.every(x => x.locked); draw.lock(on); toast(on ? 'Dibujo bloqueado: no se moverá por accidente' : 'Dibujo desbloqueado'); }
    else if(act === 'delete'){ closePop(); draw.deleteSelected(); }
    else if(act === 'more'){ const r = b.getBoundingClientRect(); openMenu(list[0], r.left, r.bottom + 4, true); }
  });

  /* ---- ventanita de color / grosor / tipo ---- */
  function closePop(){ pop.hidden = true; pop.dataset.for = ''; }
  function placePop(anchor){
    pop.hidden = false;
    const r = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    let top = r.bottom + 6; if(top + h > innerHeight - 8) top = Math.max(8, r.top - h - 6);
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    pop.style.top = top + 'px';
  }
  /* aplica un cambio de estilo a los seleccionados que tienen esa opcion */
  function applyStyle(list, path, value, history){
    const root = path.split('.')[0];
    draw.update(list.map(d => d.id), d => {
      const st = draw.styleOf(d);
      if(getPath(st, root) == null) return;
      d.style = d.style || {};
      setPath(d.style, path, value);
      if(root === 'fill' && path === 'fill.color') setPath(d.style, 'fill.on', true);
    }, history);
  }
  function openColorPop(anchor, list, root){
    const d = first(list), S = draw.styleOf(d), cur = root === 'line' ? S.line : root === 'fill' ? S.fill : S.txt;
    if(!cur) return;
    pop.dataset.for = root === 'line' ? 'lineColor' : root === 'fill' ? 'fillColor' : 'textColor';
    pop.innerHTML = '<div class="gp-pal">' + PALETTE.map(c => '<button type="button" data-col="' + c + '" title="' + c + '" class="' + (c.toLowerCase() === String(cur.color).toLowerCase() ? 'is-on' : '') + '" style="background:' + c + '"></button>').join('') + '</div>' +
      '<label class="gp-pal-row">Personalizado <input type="color" data-colin value="' + esc(cur.color) + '"></label>' +
      '<label class="gp-pal-row">Opacidad <input type="range" min="0" max="100" step="5" data-op value="' + (cur.op == null ? 100 : cur.op) + '"><b data-opv>' + (cur.op == null ? 100 : cur.op) + '%</b></label>' +
      (root === 'fill' ? '<label class="gp-pal-row"><span><input type="checkbox" data-fillon' + (cur.on ? ' checked' : '') + '> Mostrar relleno</span></label>' : '');
    let snap = draw.snapshot(), pushed = false;
    const commit = () => { if(!pushed){ draw.pushHistory(snap); pushed = true; } };
    pop.onclick = e => {
      const b = e.target.closest('[data-col]'); if(!b) return;
      commit(); applyStyle(list, root + '.color', b.dataset.col, false);
      pop.querySelectorAll('[data-col]').forEach(x => x.classList.toggle('is-on', x === b));
      pop.querySelector('[data-colin]').value = b.dataset.col;
      renderBar(); placePop(bar.querySelector('[data-db="' + pop.dataset.for + '"]') || anchor);
    };
    pop.oninput = e => {
      if(e.target.matches('[data-colin]')){ commit(); applyStyle(list, root + '.color', e.target.value, false); }
      if(e.target.matches('[data-op]')){ commit(); applyStyle(list, root + '.op', +e.target.value, false); pop.querySelector('[data-opv]').textContent = e.target.value + '%'; }
      if(e.target.matches('[data-fillon]')){ commit(); applyStyle(list, 'fill.on', e.target.checked, false); }
    };
    pop.onchange = () => renderBarKeepPop();
    placePop(anchor);
  }
  function renderBarKeepPop(){ const f = pop.dataset.for; renderBar(); pop.dataset.for = f; }
  function openListPop(anchor, act, items, d, path){
    const cur = getPath(draw.styleOf(d), path);
    pop.dataset.for = act;
    pop.innerHTML = '<div class="gp-db-list">' + items.map(([v, html]) => '<button type="button" data-v="' + v + '" class="' + (String(v) === String(cur) ? 'is-on' : '') + '">' + html + '</button>').join('') + '</div>';
    pop.onclick = e => {
      const b = e.target.closest('[data-v]'); if(!b) return;
      applyStyle(sel(), path, path === 'line.width' ? +b.dataset.v : b.dataset.v, true);
      closePop(); renderBar();
    };
    pop.oninput = pop.onchange = null;
    placePop(anchor);
  }
  on(document, 'pointerdown', e => {
    if(!pop.hidden && !e.target.closest('#gpDrawPop') && !e.target.closest('#gpDrawBar')) closePop();
    if(!menu.hidden && !e.target.closest('#gpDrawMenu')) closeMenu();
  }, true);
  on(document, 'keydown', e => { if(e.key === 'Escape'){ closePop(); closeMenu(); } });

  /* ================= menu (clic derecho / "mas" / pulsacion larga) ================= */
  const it = (act, label, icon, key, extra) => '<button type="button" data-dm="' + act + '"' + (extra || '') + '>' + (icon ? icon.replace('<svg ', '<svg class="gp-cx-ic" ') : '<span class="gp-ck"></span>') +
    '<span class="gp-cx-l">' + label + '</span>' + (key ? '<kbd>' + key + '</kbd>' : '') + '</button>';
  const sub = (label, icon, inner) => '<div class="gp-cx-sub"><button type="button" class="gp-cx-subbtn">' + icon.replace('<svg ', '<svg class="gp-cx-ic" ') + '<span class="gp-cx-l">' + label + '</span>' + IC.arr + '</button><div class="gp-cx-fly">' + inner + '</div></div>';
  const SEP = '<div class="gp-cx-sep"></div>';
  const ALERT_T = ['hline', 'hray', 'trend', 'ray', 'extline', 'infoline', 'trendangle', 'crossline'];
  const BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>';
  let menuPrice = null;
  function openMenu(d, cx, cy, fromBar){
    const list = sel(), clip = draw.hasClipboard();
    let h = '';
    if(d && list.length){
      const locked = list.every(x => x.locked);
      h += it('props', list.length > 1 ? 'Propiedades de los ' + list.length + ' dibujos…' : 'Propiedades…', IC.gear) + SEP +
        it('clone', 'Clonar', IC.clone, 'Ctrl + arrastrar') +
        it('copy', 'Copiar', IC.copy, 'Ctrl + C') +
        (clip ? it('paste', 'Pegar', IC.paste, 'Ctrl + V') : '') + SEP +
        sub('Orden visual', IC.layers, it('order-front', 'Traer al frente') + it('order-up', 'Subir un nivel') + it('order-down', 'Bajar un nivel') + it('order-back', 'Enviar al fondo')) +
        it('lock', locked ? 'Desbloquear' : 'Bloquear', locked ? IC.unlock : IC.lock) +
        it('hide', 'Ocultar', IC.eyeOff) + SEP +
        (list.length === 1 && window.GPPanel && ALERT_T.includes(list[0].type) ? it('alert', 'Crear alerta en esta línea…', BELL) + SEP : '') +
        it('delete', list.length > 1 ? 'Eliminar los ' + list.length + ' dibujos' : 'Eliminar', IC.trash, 'Supr');
    } else {
      const n = draw.hiddenCount(), any = draw.count() > 0;
      const ap = window.GPPanel && o.priceAt ? o.priceAt(cx, cy) : null;
      if(ap != null && isFinite(ap) && ap > 0){ menuPrice = ap; h += it('alertAt', 'Crear alerta en ' + (o.fmtPrice ? o.fmtPrice(ap) : ap) + '…', BELL) + SEP; }
      if(clip) h += it('paste', 'Pegar dibujo', IC.paste, 'Ctrl + V');
      if(draw.canUndo()) h += it('undo', 'Deshacer', IC.undo, 'Ctrl + Z');
      if(draw.canRedo()) h += it('redo', 'Rehacer', IC.redo, 'Ctrl + Y');
      if(n) h += it('showHidden', 'Mostrar dibujos ocultos (' + n + ')', IC.eye);
      if(any) h += (h ? SEP : '') + it('deleteAll', 'Eliminar todos los dibujos', IC.trash);
      if(h.endsWith(SEP)) h = h.slice(0, -SEP.length);
      if(!h) return false; // nada que ofrecer: menu normal del navegador
    }
    closePop();
    menu.innerHTML = h;
    menu.hidden = false;
    const w = menu.offsetWidth, hh = menu.offsetHeight;
    menu.style.left = Math.max(8, Math.min(cx, innerWidth - w - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(cy, innerHeight - hh - 8)) + 'px';
    menu.classList.toggle('gp-cx-flip', cx + w + 230 > innerWidth);
    void fromBar;
    menuAt = Date.now();
    return true;
  }
  // tras mantener presionado (tactil) el navegador lanza un "clic" al soltar el dedo: sin esto cerraria el menu recien abierto
  let menuAt = 0;
  on(window, 'click', e => { if(menu.contains(e.target)){ menuAt = 0; return; } if(e.pointerType === 'touch' && Date.now() - menuAt < 700){ e.stopPropagation(); e.preventDefault(); menuAt = 0; } }, true);
  function closeMenu(){ menu.hidden = true; }
  menu.addEventListener('click', e => {
    const sb = e.target.closest('.gp-cx-subbtn'); if(sb){ sb.parentElement.classList.toggle('is-open'); return; }
    const b = e.target.closest('[data-dm]'); if(!b) return;
    const act = b.dataset.dm, list = sel();
    closeMenu();
    if(act === 'alert'){ window.GPPanel.alertFromDrawing(list[0]); return; }
    if(act === 'alertAt'){ window.GPPanel.alertAtPrice(menuPrice); return; }
    if(act === 'props') openProps(list.length > 1 ? null : list[0]);
    else if(act === 'clone') draw.clone();
    else if(act === 'copy'){ const n = draw.copy(); toast(n < 0 ? 'No se pudo copiar: el navegador no tiene más espacio.' : n > 1 ? n + ' dibujos copiados (Ctrl + V para pegar, también en otro par)' : 'Dibujo copiado (Ctrl + V para pegar, también en otro par)'); }
    else if(act === 'paste') draw.paste();
    else if(act.startsWith('order-')) draw.order(act.slice(6));
    else if(act === 'lock'){ const on = !list.every(x => x.locked); draw.lock(on); }
    else if(act === 'hide'){ draw.hide(); toast('Dibujo oculto. Para verlo otra vez: clic derecho en el gráfico o el botón del ojo.'); }
    else if(act === 'delete') draw.deleteSelected();
    else if(act === 'undo') draw.undo();
    else if(act === 'redo') draw.redo();
    else if(act === 'showHidden') draw.showHidden();
    else if(act === 'deleteAll'){ if(confirm('¿Borrar todos los dibujos de este par? (Se puede deshacer con Ctrl + Z)')) draw.clear(); }
    o.onChanged && o.onChanged();
  });

  /* ================= ventana de propiedades ================= */
  const modal = document.createElement('div');
  modal.className = 'gp-modal gp-modal-draw'; modal.id = 'gpDrawModal'; modal.hidden = true;
  modal.innerHTML = '<div class="gp-dialog gp-dialog-draw" role="dialog" aria-label="Propiedades del dibujo">' +
    '<div class="gp-dialog-head"><b id="gpDrawTitle">Propiedades</b><button class="gp-icon-btn" type="button" data-dclose title="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<form class="gp-set-form gp-draw-form" id="gpDrawForm" autocomplete="off"></form></div>';
  document.body.appendChild(modal);
  const form = modal.querySelector('#gpDrawForm');
  const dlg = modal.querySelector('.gp-dialog-draw');
  /* la ventana se puede correr (tomandola del titulo) para ver el dibujo mientras se edita */
  modal.querySelector('.gp-dialog-head').addEventListener('pointerdown', e => {
    if(e.target.closest('button') || innerWidth <= 720) return;
    e.preventDefault();
    const r = dlg.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    const mv = ev => { dlg.style.position = 'fixed'; dlg.style.margin = '0';
      dlg.style.left = Math.max(0, Math.min(innerWidth - r.width, ev.clientX - dx)) + 'px'; dlg.style.top = Math.max(0, Math.min(innerHeight - 60, ev.clientY - dy)) + 'px'; };
    const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
  let ed = null; // { ids, multi, snap, isNew, d }

  const colorRow = (name, label, c, withOp, extra) => '<div class="gp-dp-row"><span class="gp-dp-lbl">' + label + '</span><span class="gp-dp-ctl">' + (extra || '') +
    '<input type="color" name="' + name + '.color" value="' + esc(c.color) + '" aria-label="' + label + ': color">' +
    (withOp !== false ? '<label class="gp-pl-op" title="Opacidad"><input type="number" inputmode="numeric" name="' + name + '.op" value="' + (c.op == null ? 100 : c.op) + '" min="0" max="100" step="5" aria-label="' + label + ': opacidad">%</label>' : '') + '</span></div>';
  const lineCtl = (name, L) => '<select name="' + name + '.width" aria-label="Grosor">' + optHtml(LINE_W.map(w => [w, w + ' px']), L.width) + '</select>' +
    '<select name="' + name + '.dash" aria-label="Tipo de línea">' + optHtml(DASHES, L.dash) + '</select>';
  const chk = (name, label, on) => '<label class="gp-set-check"><span><input type="checkbox" name="' + name + '"' + (on ? ' checked' : '') + '> ' + label + '</span></label>';

  function styleTab(d, S, C){
    let h = '';
    if(C.line) h += '<div class="gp-set-group">Línea</div>' + colorRow('line', 'Color', S.line) + '<div class="gp-dp-row"><span class="gp-dp-lbl">Grosor y tipo</span><span class="gp-dp-ctl">' + lineCtl('line', S.line) + '</span></div>';
    else if(C.color) h += '<div class="gp-set-group">Color</div>' + colorRow('line', 'Color', S.line);
    if(C.fill && S.fill) h += '<div class="gp-set-group">Fondo</div>' + colorRow('fill', 'Relleno', S.fill, true, '<input type="checkbox" name="fill.on"' + (S.fill.on ? ' checked' : '') + ' aria-label="Mostrar relleno">');
    if(C.mid && S.mid) h += '<div class="gp-set-group">Línea media</div>' + colorRow('mid', 'Línea media', S.mid, true, '<input type="checkbox" name="mid.on"' + (S.mid.on ? ' checked' : '') + ' aria-label="Mostrar línea media">') +
      '<div class="gp-dp-row"><span class="gp-dp-lbl">Grosor y tipo</span><span class="gp-dp-ctl">' + lineCtl('mid', S.mid) + '</span></div>';
    if(C.ext) h += '<div class="gp-set-group">Extender</div>' + chk('extL', 'Extender a la izquierda', S.extL) + chk('extR', 'Extender a la derecha', S.extR);
    if(C.plabel || C.tlabel) h += '<div class="gp-set-group">Etiquetas</div>' + (C.plabel ? chk('plabel', 'Etiqueta de precio en la escala', S.plabel) : '') + (C.tlabel ? chk('tlabel', 'Etiqueta de tiempo en el eje', S.tlabel) : '');
    if(C.levels && Array.isArray(S.levels)) h += levelsBlock(S.levels);
    const ob = OPT_BOOLS.filter(([k]) => typeof S[k] === 'boolean');
    if(ob.length) h += '<div class="gp-set-group">Opciones</div>' + ob.map(([k, n]) => chk(k, n, S[k])).join('');
    if(S.lblPos) h += '<div class="gp-dp-row"><span class="gp-dp-lbl">Etiquetas de los niveles</span><span class="gp-dp-ctl"><select name="lblPos">' + optHtml([['left', 'A la izquierda'], ['right', 'A la derecha']], S.lblPos) + '</select></span></div>';
    OPT_NUMS.filter(([k]) => typeof S[k] === 'number').forEach(([k, n, a, b, st]) => { h += '<div class="gp-dp-row"><span class="gp-dp-lbl">' + n + '</span><span class="gp-dp-ctl"><input type="number" inputmode="numeric" name="' + k + '" value="' + S[k] + '" min="' + a + '" max="' + b + '" step="' + st + '"></span></div>'; });
    if(C.ewdeg){
      h += '<div class="gp-set-group">Grado de la onda</div><div class="gp-dp-row"><span class="gp-dp-lbl">Etiquetas</span><span class="gp-dp-ctl"><select name="deg">' + optHtml(EXTX.EW_DEG_NAMES || [['0', '1 2 3']], S.deg) + '</select></span></div>' +
        colorRow('lblc', 'Color de las etiquetas', { color: S.lblColor || S.line.color }, false);
    }
    if(C.labels) h += labelsBlock(d, S);
    if(d.type === 'image') h += '<div class="gp-set-group">Imagen</div><div class="gp-dp-row"><span class="gp-dp-lbl">Archivo</span><span class="gp-dp-ctl"><button type="button" class="gp-set-reset" data-imgchange>Cambiar imagen…</button></span></div>';
    if(!h) h = '<p class="gp-muted gp-set-note">Esta herramienta usa sus propios colores (zonas de ganancia/pérdida, velas, etc.).</p>';
    return nameRow(d) + h;
  }
  function nameRow(d){
    return '<div class="gp-dp-row"><span class="gp-dp-lbl">Nombre</span><span class="gp-dp-ctl"><input type="text" name="dname" maxlength="80" value="' + esc(d.name || '') + '" placeholder="' + esc(D.TOOL_NAMES[d.type].replace(/ \(.*\)$/, '')) + '" aria-label="Nombre del dibujo (árbol de objetos)"></span></div>';
  }
  /* niveles (Fibonacci, Gann, tridentes): encendido, valor y color de cada uno; se pueden agregar y quitar */
  function levelsBlock(L){
    return '<div class="gp-set-group">Niveles</div><div class="gp-lv-list" data-lvlist>' + L.map((l, i) => lvRow(l, i)).join('') + '</div>' +
      '<div class="gp-lv-actions"><button type="button" class="gp-set-reset" data-lvadd>+ Agregar nivel</button></div>';
  }
  const lvRow = (l, i) => '<div class="gp-lv-row" data-lv="' + i + '"><input type="checkbox" name="lv.' + i + '.on"' + (l.on !== false ? ' checked' : '') + ' aria-label="Mostrar nivel">' +
    '<input type="number" step="any" inputmode="decimal" name="lv.' + i + '.v" value="' + l.v + '" aria-label="Valor del nivel">' +
    '<input type="color" name="lv.' + i + '.color" value="' + esc(l.color || '#5b8def') + '" aria-label="Color del nivel">' +
    '<button type="button" class="gp-lv-del" data-lvdel="' + i + '" title="Quitar nivel" aria-label="Quitar nivel">×</button></div>';
  /* etiquetas de cada punto (patrones y Elliott): vacio = la de siempre */
  function labelsBlock(d, S){
    const X = EXT[d.type], base = X && X.labelsFor ? X.labelsFor(S) : pointNames(d.type);
    const n = typeof D.POINTS_NEEDED[d.type] === 'number' ? D.POINTS_NEEDED[d.type] : d.points.length, L = S.lblx || [];
    let h = '<div class="gp-set-group">Etiquetas de los puntos</div><p class="gp-muted gp-set-note">Vacío = la etiqueta normal. Escribe un espacio para no mostrar ninguna.</p><div class="gp-lbx">';
    for(let i = 0; i < n; i++) h += '<label class="gp-lbx-it"><small>' + (i + 1) + '</small><input type="text" maxlength="12" name="lbx.' + i + '" value="' + esc(L[i] || '') + '" placeholder="' + esc(base[i] || '—') + '"></label>';
    return h + '</div>';
  }
  function textTab(d, S, C){
    if(C.text === 'emoji') return '<label class="gp-dp-text"><textarea name="text" rows="2" maxlength="16" placeholder="Escribe un emoji: 🚀 ✅ ⚠️ 💰">' + esc(d.text || '') + '</textarea></label>' +
      '<div class="gp-dp-row"><span class="gp-dp-lbl">Rápidos</span><span class="gp-dp-ctl gp-emo-quick">' + ['🚀', '✅', '❌', '⚠️', '💰', '🔥', '📈', '📉', '🎯', '⭐', '🐋', '🦈'].map(x => '<button type="button" data-emo="' + x + '">' + x + '</button>').join('') + '</span></div>';
    const T = S.txt;
    let h = '<label class="gp-dp-text"><textarea name="text" rows="3" maxlength="2000" placeholder="Escribe aquí…">' + esc(d.text || '') + '</textarea></label>' +
      colorRow('txt', 'Color', T) +
      '<div class="gp-dp-row"><span class="gp-dp-lbl">Tamaño y estilo</span><span class="gp-dp-ctl"><select name="txt.size" aria-label="Tamaño">' + optHtml([10, 11, 12, 13, 14, 16, 18, 20, 24, 28, 32, 40].map(n => [n, n + ' px']), T.size) + '</select>' +
      '<label class="gp-dp-tg" title="Negrita"><input type="checkbox" name="txt.bold"' + (T.bold ? ' checked' : '') + '><b>N</b></label>' +
      '<label class="gp-dp-tg" title="Cursiva"><input type="checkbox" name="txt.italic"' + (T.italic ? ' checked' : '') + '><i>K</i></label></span></div>';
    if(C.text === 'box') h += '<div class="gp-dp-row"><span class="gp-dp-lbl">Posición</span><span class="gp-dp-ctl"><select name="txt.pos">' + optHtml(POS9, T.pos) + '</select></span></div>';
    if(C.text === 'line') h += '<div class="gp-dp-row"><span class="gp-dp-lbl">Posición</span><span class="gp-dp-ctl"><select name="txt.pos">' + optHtml([['start', 'Inicio'], ['middle', 'Centro'], ['end', 'Final']], T.pos) + '</select>' +
      '<select name="txt.side">' + optHtml([['above', 'Arriba de la línea'], ['below', 'Debajo de la línea']], T.side) + '</select></span></div>';
    if(C.text === 'vline') h += '<div class="gp-dp-row"><span class="gp-dp-lbl">Posición</span><span class="gp-dp-ctl"><select name="txt.pos">' + optHtml([['top', 'Arriba'], ['middle', 'Centro'], ['bottom', 'Abajo']], T.pos) + '</select>' +
      '<select name="txt.orient">' + optHtml([['vertical', 'Vertical'], ['horizontal', 'Horizontal']], T.orient) + '</select></span></div>';
    if(C.text === 'free') h += '<div class="gp-set-group">Fondo y borde</div>' +
      colorRow('txt.bg', 'Fondo', T.bg, true, '<input type="checkbox" name="txt.bg.on"' + (T.bg.on ? ' checked' : '') + ' aria-label="Mostrar fondo">') +
      colorRow('txt.border', 'Borde', T.border, true, '<input type="checkbox" name="txt.border.on"' + (T.border.on ? ' checked' : '') + ' aria-label="Mostrar borde">');
    return h;
  }
  const FREE = ['brush', 'highlighter'];
  /* ----- operacion en dinero (posicion larga/corta) ----- */
  const isPos = t => t === 'long' || t === 'short';
  const POS_F = [['acct', 'Tu cuenta', 0, 1e9, 'any'], ['risk', 'Arriesgas (% de la cuenta)', 0, 100, 'any'], ['lev', 'Apalancamiento (x)', 1, 500, 1], ['mm', 'Margen de mantenimiento (%)', 0, 50, 'any'], ['fee', 'Comisión por lado (%)', 0, 5, 'any']];
  function posTab(d, S){
    const u = o.moneyUnit();
    return chk('pos.on', 'Mostrar el dinero en el dibujo', S.pos.on) + POS_F.map(([k, n, a, b, st]) => '<div class="gp-dp-row"><span class="gp-dp-lbl">' + (k === 'acct' ? n + ' (' + u + ')' : n) + '</span><span class="gp-dp-ctl"><input type="number" inputmode="decimal" name="pos.' + k + '" value="' + S.pos[k] + '" min="' + a + '" max="' + b + '" step="' + st + '" aria-label="' + n + '"></span></div>').join('') +
      '<div class="gp-dp-info" data-posinfo>' + posInfo(d) + '</div><p class="gp-muted gp-set-note">Es una cuenta aproximada con margen aislado: cada exchange liquida con su propia tabla. La pérdida en el stop ya trae las comisiones; el precio puede saltarse el stop en un movimiento brusco.</p>';
  }
  function posInfo(d){
    const m = draw.positionOf(d); if(!m) return '<span>Revisa los números: la cuenta, el riesgo y el apalancamiento deben ser mayores que cero.</span>';
    const plata = v => U.fmtMoney(v, m.unit), r = (a, b, cls) => '<span>' + a + ': <b' + (cls ? ' class="' + cls + '"' : '') + '>' + b + '</b></span>';
    return r('Si llega al objetivo', (m.gain > 0 ? '+' : '') + plata(m.gain), m.gain > 0 ? 'gp-up' : 'gp-dn') + r('Si toca el stop', plata(m.loss), 'gp-dn') + r('Compras o vendes', U.fmtQty(m.qty) + ' ' + m.base + ' = ' + plata(m.size)) + r('Margen que pones', plata(m.margin)) +
      r('Precio de liquidación', m.liq > 0 ? o.fmt(m.liq) : 'no te liquidan') + (m.antes ? '<b class="gp-dn">Con ' + m.cfg.lev + 'x te liquidan ANTES de tocar el stop. Usa ' + Math.max(1, Math.floor(m.maxLev)) + 'x o menos.</b>' : '') +
      (m.falta ? '<b class="gp-dn">Tu cuenta no alcanza para ese tamaño: necesitas al menos ' + Math.ceil(m.minLev) + 'x, o arriesgar menos.</b>' : '');
  }
  function coordsTab(d){
    if(FREE.includes(d.type)) return '<p class="gp-muted gp-set-note">Los trazos a mano alzada no tienen puntos para escribir a mano: muévelos arrastrándolos o con las flechas del teclado (1 vela / 1 tick).</p>';
    const names = pointNames(d.type), tk = draw.tick(), step = U.tickStr(tk, tk), P = v => U.tickStr(v, tk);
    const onlyPrice = d.type === 'hline', onlyBar = d.type === 'vline';
    let h = '<p class="gp-muted gp-set-note">Precio y vela de cada punto. La fecha es la de esa vela (puedes cambiar cualquiera de las dos).</p>';
    d.points.forEach((pt, i) => {
      if(d.type === 'regression' && i > 1) return;
      const l = draw.timeToLogical(pt.t);
      h += '<div class="gp-set-group">' + (names[i] || (d.points.length > 1 ? 'Punto ' + (i + 1) : 'Punto')) + '</div>' +
        (onlyBar ? '' : '<div class="gp-dp-row"><span class="gp-dp-lbl">Precio</span><span class="gp-dp-ctl"><input type="number" inputmode="decimal" name="pt' + i + '.p" value="' + P(pt.p) + '" step="' + step + '" aria-label="Precio del punto ' + (i + 1) + '"></span></div>') +
        (onlyPrice ? '' : '<div class="gp-dp-row"><span class="gp-dp-lbl">Vela n.º</span><span class="gp-dp-ctl"><input type="number" inputmode="numeric" name="pt' + i + '.b" value="' + (l == null ? '' : Math.round(l)) + '" step="1" aria-label="Vela del punto ' + (i + 1) + '">' +
          '<input type="datetime-local" name="pt' + i + '.d" value="' + toLocalInput(pt.t) + '" aria-label="Fecha del punto ' + (i + 1) + '"></span></div>');
    });
    if(d.type === 'rect'){
      const hi = Math.max(d.points[0].p, d.points[1].p), lo = Math.min(d.points[0].p, d.points[1].p);
      h += '<div class="gp-set-group">Precios del rectángulo</div>' +
        '<div class="gp-dp-row"><span class="gp-dp-lbl">Precio superior</span><span class="gp-dp-ctl"><input type="number" inputmode="decimal" name="rect.top" value="' + P(hi) + '" step="' + step + '"></span></div>' +
        '<div class="gp-dp-row"><span class="gp-dp-lbl">Precio inferior</span><span class="gp-dp-ctl"><input type="number" inputmode="decimal" name="rect.bot" value="' + P(lo) + '" step="' + step + '"></span></div>' +
        '<div class="gp-dp-info" data-rectinfo>' + rectInfo(d) + '</div>';
    }
    return h;
  }
  function rectInfo(d){
    const hi = Math.max(d.points[0].p, d.points[1].p), lo = Math.min(d.points[0].p, d.points[1].p), diff = hi - lo;
    const nb = Math.abs(draw.barCount(d.points[0].t, d.points[1].t)), sec = Math.abs(d.points[1].t - d.points[0].t);
    const dd = Math.floor(sec / 86400), hh = Math.floor(sec % 86400 / 3600), mm = Math.floor(sec % 3600 / 60);
    const dur = (dd ? dd + 'd ' : '') + (hh ? hh + 'h ' : '') + (!dd && mm ? mm + 'm' : '') || '0m';
    // % de la altura respecto del precio inferior; si el inferior es 0 no hay referencia: se muestra "—%" (no un 0 % falso)
    const pc = U.pctChange(lo, hi);
    return '<span>Altura: <b>' + o.fmt(diff) + '</b> · <b>' + (pc == null ? '—%' : pc.toFixed(2) + '%') + '</b> · <b>' + Math.round(diff / draw.tick()) + ' ticks</b></span>' +
      '<span>Duración: <b>' + nb + ' velas</b> · <b>' + dur.trim() + '</b></span>';
  }
  function visTab(vis){
    const v = vis || {};
    return '<p class="gp-muted gp-set-note">Mostrar el dibujo en estas temporalidades:</p><div class="gp-vis-list">' + o.visCats.map(([k, name, max]) => {
      const x = v[k] || {}, on = x.on !== false, from = +x.from || 1, to = +x.to || max;
      return '<div class="gp-vis-row"><label class="gp-vis-name"><input type="checkbox" name="vis.' + k + '.on"' + (on ? ' checked' : '') + '> ' + name + '</label>' +
        '<input type="number" inputmode="numeric" name="vis.' + k + '.from" value="' + from + '" min="1" max="' + max + '" aria-label="' + name + ' desde">' +
        '<span class="gp-vis-dash">—</span><input type="number" inputmode="numeric" name="vis.' + k + '.to" value="' + to + '" min="1" max="' + max + '" aria-label="' + name + ' hasta"></div>';
    }).join('') + '</div>';
  }
  function displaceTab(){
    return '<p class="gp-muted gp-set-note">Mueve todos los dibujos seleccionados a la vez. "=" los lleva todos a ese precio.</p>' +
      '<div class="gp-dp-row"><span class="gp-dp-lbl">Precio</span><span class="gp-dp-ctl"><select name="dis.pop">' + optHtml([['+', '+ sumar'], ['-', '− restar'], ['*', '× multiplicar'], ['/', '÷ dividir'], ['=', '= llevar a']], '+') + '</select>' +
      '<input type="number" inputmode="decimal" name="dis.pv" value="" step="any" placeholder="0"></span></div>' +
      '<div class="gp-dp-row"><span class="gp-dp-lbl">Velas</span><span class="gp-dp-ctl"><select name="dis.bop">' + optHtml([['+', '+ adelante'], ['-', '− atrás']], '+') + '</select>' +
      '<input type="number" inputmode="numeric" name="dis.bv" value="" step="1" min="0" placeholder="0"></span></div>';
  }

  function openProps(d, tab, isNew){
    const list = d ? [d] : sel();
    if(!list.length) return;
    closeMenu(); closePop();
    const multi = !d && list.length > 1;
    const one = multi ? null : (d || list[0]);
    ed = { ids: list.map(x => x.id), multi, snap: draw.snapshot(), isNew: !!isNew, type: one && one.type, applied: false };
    // rectangulo: que punto es el "superior" se decide UNA vez (no en cada tecla). Si no, al escribir 3825 en el
    // superior, el "3" lo dejaba momentaneamente abajo y el resto de las teclas iba a parar al otro punto (bug real)
    if(one && one.type === 'rect' && one.points.length > 1) ed.iHi = one.points[0].p >= one.points[1].p ? 0 : 1;
    $title().textContent = multi ? list.length + ' dibujos' : D.TOOL_NAMES[one.type].replace(/ \(.*\)$/, '');
    let tabs;
    if(multi) tabs = [['dis', 'Desplazamiento', displaceTab()], ['vis', 'Visibilidad', visTab(list[0].vis)]];
    else {
      const S = draw.styleOf(one), C = draw.caps(one.type);
      tabs = [];
      if(isPos(one.type) && o.moneyUnit()) tabs.push(['pos', 'Operación', posTab(one, S)]);
      if(one.type !== 'text') tabs.push(['style', 'Estilo', styleTab(one, S, C)]);
      if(C.text) tabs.push(['text', 'Texto', textTab(one, S, C)]);
      tabs.push(['coords', 'Coordenadas', coordsTab(one)]);
      tabs.push(['vis', 'Visibilidad', visTab(one.vis)]);
    }
    const on = tab && tabs.some(t => t[0] === tab) ? tab : tabs[0][0];
    form.innerHTML = '<div class="gp-set-tabs">' + tabs.map(([k, n]) => '<button type="button" data-tab="' + k + '"' + (k === on ? ' class="is-on"' : '') + '>' + n + '</button>').join('') + '</div>' +
      tabs.map(([k, , html]) => '<div class="gp-set-pane" data-pane="' + k + '"' + (k === on ? '' : ' hidden') + '>' + html + '</div>').join('') +
      '<div class="gp-set-foot gp-dp-foot">' + (multi ? '' : '<div class="gp-dp-tpl"><button type="button" class="gp-set-reset" data-tpl>Plantilla ▾</button><div class="gp-menu gp-dp-tplmenu" hidden>' +
        '<button type="button" data-tplact="save">Guardar como predeterminado</button><button type="button" data-tplact="reset">Volver a los valores de fábrica</button></div></div>') +
      '<button type="button" class="gp-set-reset" data-dcancel>Cancelar</button><button class="gp-primary" type="submit">Aceptar</button></div>';
    modal.hidden = false;
    document.body.classList.add('gp-modal-open');
    const ta = form.querySelector('textarea[name="text"]');
    if(on === 'text' && ta){ setTimeout(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 30); }
  }
  const $title = () => modal.querySelector('#gpDrawTitle');

  /* lee el formulario y lo aplica al dibujo (en vivo, sin historial) */
  function readInto(d, changedName){
    const fd = new FormData(form), st = JSON.parse(JSON.stringify(d.style || {}));
    const S0 = draw.styleOf(d);
    const put = (path, v) => { if(getPath(S0, path) !== undefined || path.startsWith('txt')) setPath(st, path, v); };
    for(const el of form.elements){
      const n = el.name; if(!n || n.startsWith('pt') || n.startsWith('rect.') || n.startsWith('vis.') || n.startsWith('dis.') || n === 'text' || n === 'dname' || n.startsWith('lv.') || n.startsWith('lbx.') || n.startsWith('lblc.')) continue;
      if(el.type === 'checkbox') put(n, el.checked);
      else if(el.type === 'number' || /\.(width|size)$/.test(n)) { const v = parseFloat(el.value); if(isFinite(v)) put(n, n.endsWith('.op') ? Math.max(0, Math.min(100, Math.round(v))) : v); }
      else put(n, el.value);
    }
    // niveles
    const rows = form.querySelectorAll('[data-lv]');
    if(rows.length){
      const L = [];
      rows.forEach(r => { const i = r.dataset.lv, v = parseFloat(fd.get('lv.' + i + '.v')); if(isFinite(v)) L.push({ v, color: fd.get('lv.' + i + '.color') || '#5b8def', on: fd.get('lv.' + i + '.on') != null }); });
      st.levels = L;
    }
    if(form.querySelector('[name^="lbx."]')){
      const L = []; let any = false;
      form.querySelectorAll('[name^="lbx."]').forEach(el => { const i = +el.name.slice(4); L[i] = el.value; if(el.value) any = true; });
      if(any) st.lblx = L; else delete st.lblx;
    }
    if(fd.has('lblc.color')) st.lblColor = fd.get('lblc.color');
    d.style = st;
    if(fd.has('dname')){ const nm = String(fd.get('dname') || '').trim(); if(nm) d.name = nm.slice(0, 80); else delete d.name; }
    if(fd.has('text')) d.text = String(fd.get('text') || '');
    // coordenadas
    const pts = d.points.map(p => ({ ...p }));
    pts.forEach((pt, i) => {
      if(changedName === 'pt' + i + '.p'){ const pv = parseFloat(fd.get(changedName)); if(isFinite(pv)) pt.p = pv; }
      if(changedName === 'pt' + i + '.d'){ const t = fromLocalInput(fd.get('pt' + i + '.d')); if(t != null){ const l = draw.timeToLogical(t); pt.t = draw.logicalToTime(Math.round(l)); } }
      else if(fd.has('pt' + i + '.b')){ const b = parseFloat(fd.get('pt' + i + '.b')); if(isFinite(b)){ const l0 = draw.timeToLogical(pt.t); if(l0 == null || Math.round(l0) !== Math.round(b)) pt.t = draw.logicalToTime(Math.round(b)); } }
    });
    if(d.type === 'rect' && (changedName === 'rect.top' || changedName === 'rect.bot')){
      const v = parseFloat(fd.get(changedName));
      if(isFinite(v)){
        const iHi = rectHi(pts), k = changedName === 'rect.top' ? iHi : 1 - iHi;
        pts[k].p = v; // solo ese punto; el otro no se toca
      }
    }
    // si se escribio el precio de un punto, ahi si se vuelve a ver cual queda arriba
    if(d.type === 'rect' && ed && /^pt[01]\.p$/.test(changedName || '')) ed.iHi = pts[0].p >= pts[1].p ? 0 : 1;
    if(d.type === 'hline') pts.forEach(p => { p.t = d.points[0].t; });
    d.points = pts;
    // visibilidad
    const vis = {};
    o.visCats.forEach(([k, , max]) => {
      if(!fd.has('vis.' + k + '.from')) return;
      const on = fd.get('vis.' + k + '.on') != null;
      let a = Math.round(+fd.get('vis.' + k + '.from')), b = Math.round(+fd.get('vis.' + k + '.to'));
      a = Math.max(1, Math.min(max, isFinite(a) && a ? a : 1)); b = Math.max(1, Math.min(max, isFinite(b) && b ? b : max));
      if(a > b) [a, b] = [b, a];
      if(!on || a !== 1 || b !== max) vis[k] = { on, from: a, to: b };
    });
    if(Object.keys(vis).length) d.vis = vis; else delete d.vis;
  }
  const rectHi = pts => ed && ed.iHi != null ? ed.iHi : (pts[0].p >= pts[1].p ? 0 : 1);
  /* despues de escribir coordenadas: actualiza los demas campos que dependen (fecha <-> vela, precios del rectangulo) */
  function syncCoordFields(d, changedName){
    d.points.forEach((pt, i) => {
      const b = form.elements['pt' + i + '.b'], dt = form.elements['pt' + i + '.d'];
      const l = draw.timeToLogical(pt.t);
      if(b && changedName !== 'pt' + i + '.b' && l != null) b.value = Math.round(l);
      if(dt && changedName !== 'pt' + i + '.d') dt.value = toLocalInput(pt.t);
      const p = form.elements['pt' + i + '.p']; if(p && changedName !== 'pt' + i + '.p' && changedName && changedName.startsWith('rect.')) p.value = U.tickStr(pt.p, draw.tick());
    });
    const pi = form.querySelector('[data-posinfo]'); if(pi) pi.innerHTML = posInfo(d);
    if(d.type === 'rect'){
      const top = form.elements['rect.top'], bot = form.elements['rect.bot'];
      const iHi = rectHi(d.points); // cada campo sigue a SU punto (no "el mayor"/"el menor" de cada momento)
      if(top && changedName !== 'rect.top') top.value = U.tickStr(d.points[iHi].p, draw.tick());
      if(bot && changedName !== 'rect.bot') bot.value = U.tickStr(d.points[1 - iHi].p, draw.tick());
      const info = form.querySelector('[data-rectinfo]'); if(info) info.innerHTML = rectInfo(d);
    }
  }
  function livePreview(e){
    if(!ed || ed.multi) return;
    const name = e && e.target && e.target.name;
    draw.update(ed.ids, d => readInto(d, name), false);
    const d = draw.get(ed.ids[0]); if(d) syncCoordFields(d, name);
    ed.applied = true;
    renderBar();
  }
  form.addEventListener('input', e => { if(e.target.type !== 'datetime-local') livePreview(e); });
  form.addEventListener('change', e => livePreview(e));
  form.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]');
    if(t){ form.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('is-on', b === t)); form.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== t.dataset.tab; }); return; }
    if(e.target.closest('[data-dcancel]')){ cancelProps(); return; }
    const lvAdd = e.target.closest('[data-lvadd]'), lvDel = e.target.closest('[data-lvdel]');
    if(lvAdd || lvDel){
      const list = form.querySelector('[data-lvlist]');
      if(lvDel){ lvDel.closest('[data-lv]').remove(); }
      else { const rows = list.querySelectorAll('[data-lv]'), last = rows.length ? +rows[rows.length - 1].querySelector('[name$=".v"]').value : 0;
        const next = Math.max(-1, ...[...rows].map(r => +r.dataset.lv)) + 1; list.insertAdjacentHTML('beforeend', lvRow({ v: Math.round((last + 0.5) * 1000) / 1000, color: '#5b8def', on: true }, next)); }
      livePreview(null); return;
    }
    const emo = e.target.closest('[data-emo]');
    if(emo){ const ta = form.querySelector('textarea[name="text"]'); ta.value = emo.dataset.emo; livePreview({ target: ta }); return; }
    if(e.target.closest('[data-imgchange]') && ed){ const d0 = draw.get(ed.ids[0]); if(d0) pickImage(src => { if(src){ draw.update([d0.id], x => { x.img = src; }, false); ed.applied = true; } }); return; }
    if(e.target.closest('[data-tpl]')){ e.stopPropagation(); const m = form.querySelector('.gp-dp-tplmenu'); m.hidden = !m.hidden; return; }
    const ta = e.target.closest('[data-tplact]');
    if(ta && ed){
      form.querySelector('.gp-dp-tplmenu').hidden = true;
      const d = draw.get(ed.ids[0]); if(!d) return;
      const all = loadDefaults();
      if(ta.dataset.tplact === 'save'){ all[d.type] = Object.assign(JSON.parse(JSON.stringify(d.style || {})), isPos(d.type) ? { pos: undefined } : null); if(isPos(d.type)) o.onPosCfg(draw.styleOf(d).pos); toast('Los próximos dibujos de "' + D.TOOL_NAMES[d.type].replace(/ \(.*\)$/, '') + '" saldrán con este estilo.'); }
      else { delete all[d.type]; draw.update(ed.ids, x => { delete x.style; }, false); ed.applied = true; const keepTab = (form.querySelector('[data-tab].is-on') || {}).dataset; openPropsKeep(keepTab && keepTab.tab); toast('Estilo de fábrica restablecido.'); }
      try { localStorage.setItem(STYLE_KEY, JSON.stringify(all)); } catch(err){}
      o.onDefaultsChanged && o.onDefaultsChanged();
    }
  });
  function openPropsKeep(tab){ const keep = ed; const d = draw.get(keep.ids[0]); if(!d) return; const snap = keep.snap, isNew = keep.isNew; openProps(d, tab, isNew); ed.snap = snap; ed.applied = true; }
  modal.addEventListener('click', e => { if(e.target === modal || e.target.closest('[data-dclose]')) cancelProps(); });
  modal.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ e.preventDefault(); cancelProps(); }
    if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); form.requestSubmit(); }
  });
  function closeProps(){ modal.hidden = true; document.body.classList.remove('gp-modal-open'); ed = null; renderBar(); o.onChanged && o.onChanged(); }
  function cancelProps(){
    if(!ed) return;
    if(ed.isNew) draw.discardNew(ed.ids[0]);
    else if(ed.applied) draw.restore(ed.snap);
    closeProps();
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if(!ed) return;
    if(ed.multi){
      const fd = new FormData(form);
      const pv = parseFloat(fd.get('dis.pv')), bv = Math.round(parseFloat(fd.get('dis.bv'))), pop_ = fd.get('dis.pop'), bop = fd.get('dis.bop');
      draw.update(ed.ids, d => {
        if(d.locked) return;
        if(isFinite(pv) && (pv !== 0 || pop_ === '=')) d.points = d.points.map(p => ({ t: p.t, p: U.cleanNum(pop_ === '+' ? p.p + pv : pop_ === '-' ? p.p - pv : pop_ === '*' ? p.p * pv : pop_ === '/' ? (pv ? p.p / pv : p.p) : pv) }));
        if(isFinite(bv) && bv) d.points = d.points.map(p => ({ t: draw.logicalToTime(draw.timeToLogical(p.t) + (bop === '-' ? -bv : bv)), p: p.p }));
        readInto(d, null); // visibilidad
      }, true);
      closeProps(); return;
    }
    const d = draw.get(ed.ids[0]);
    if(ed.isNew && d && (d.type === 'text' || (EXT[d.type] && EXT[d.type].askText && d.type !== 'emoji')) && !String(d.text || '').trim()){ draw.discardNew(d.id); closeProps(); return; }
    if(ed.applied && !ed.isNew && draw.snapshot() !== ed.snap) draw.pushHistory(ed.snap);
    if(d && isPos(d.type) && ed.applied) o.onPosCfg(draw.styleOf(d).pos); // la cuenta y el riesgo quedan para la proxima posicion
    closeProps();
  });

  /* ================= botones de la barra de herramientas (deshacer, rehacer, ojo) ================= */
  function onTool(e){
    const b = e.target.closest('#gpUndo, #gpRedo, #gpDrawEye'); if(!b) return;
    if(b.id === 'gpUndo') draw.undo();
    else if(b.id === 'gpRedo') draw.redo();
    else {
      const n = draw.hiddenCount(), on = draw.hideAll();
      pop.dataset.for = 'eye';
      pop.innerHTML = '<div class="gp-db-list gp-db-eye">' +
        '<button type="button" data-eye="all">' + (on ? IC.eye + 'Mostrar los dibujos' : IC.eyeOff + 'Ocultar todos los dibujos') + '</button>' +
        (n ? '<button type="button" data-eye="hidden">' + IC.eye + 'Volver a mostrar los ocultos (' + n + ')</button>' : '') + '</div>';
      pop.onclick = ev => {
        const x = ev.target.closest('[data-eye]'); if(!x) return;
        if(x.dataset.eye === 'all') draw.setHideAll(!draw.hideAll()); else draw.showHidden();
        closePop(); o.onChanged && o.onChanged();
      };
      pop.oninput = pop.onchange = null;
      placePop(b);
      return;
    }
    o.onChanged && o.onChanged();
  }
  // en cada boton (no en document) para que el clic no llegue al cierre general de menus de app.js
  ['gpUndo', 'gpRedo', 'gpDrawEye'].forEach(id => { const el = document.getElementById(id); if(el) on(el, 'click', e => { e.stopPropagation(); onTool(e); }); });

  /* imagen del aparato: se achica (max. 900 px por lado) y se guarda dentro del dibujo, en este navegador */
  function pickImage(done){
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/webp,image/gif';
    let settled = false;
    const finish = v => { if(settled) return; settled = true; done(v); };
    inp.addEventListener('cancel', () => finish(null));
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; if(!f){ finish(null); return; }
      if(f.size > 15e6){ toast('La imagen es muy pesada (máx. 15 MB).'); finish(null); return; }
      const url = URL.createObjectURL(f), im = new Image();
      im.onload = () => {
        const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(im, 0, 0, w, h);
        URL.revokeObjectURL(url);
        let out = cv.toDataURL('image/webp', 0.82); if(!/^data:image\/webp/.test(out)) out = cv.toDataURL('image/jpeg', 0.82);
        if(out.length > 900000){ toast('La imagen sigue muy pesada aun achicada. Prueba con otra más liviana.'); finish(null); return; }
        finish(out);
      };
      im.onerror = () => { URL.revokeObjectURL(url); toast('No se pudo leer esa imagen.'); finish(null); };
      im.src = url;
    });
    inp.click();
  }
  function destroy(){
    offs.splice(0).forEach(f => f());
    [bar, pop, menu, modal].forEach(el => el.remove());
    document.body.classList.remove('gp-modal-open');
    if(wrap.__gpDrawUI === api) wrap.__gpDrawUI = null;
  }
  const api = {
    destroy,
    listeners: () => offs.length,
    onSelect: () => { closePop(); renderBar(); },
    refresh: renderBar,
    openProps: (d, tab, isNew) => openProps(d, tab, isNew),
    openMenu: (d, x, y) => openMenu(d, x, y),
    /* texto nuevo: se agrega vacio y se abre la ventana en la pestana Texto */
    textNew: (d, done) => { done(d.type === 'emoji' ? '⭐' : '', true); const nd = draw.get(d.id); if(nd) openProps(nd, 'text', true); },
    imageNew: (d, done) => pickImage(src => { if(!src) toast('No se agregó ninguna imagen.'); done(src); }),
    pickImage,
    isOpen: () => !modal.hidden,
  };
  wrap.__gpDrawUI = api;
  return api;
}

window.GPDibujosUI = { init, defaultStyle };
})();
