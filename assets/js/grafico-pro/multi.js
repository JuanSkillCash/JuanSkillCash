/* Grafico Pro - MULTIGRAFICO Y ESPACIOS DE TRABAJO (dic-2026). Se carga despues de panel.js, solo en la pagina principal.

   Multigrafico: 1, 2 (columnas o filas) o 4 paneles. Cada panel es ESTA MISMA pagina en un iframe
   (grafico-pro.html?embed=1&panel=N): todo lo de un grafico (velas, indicadores, dibujos, escala, reproduccion...)
   funciona igual que con un panel y queda aislado. Datos: los paneles NO abren conexiones propias; mercados.js
   comparte desde esta pagina una sola suscripcion por par y temporalidad (y una sola consulta REST en vuelo).
   Mientras hay varios paneles, el grafico propio de esta pagina se pausa (no consume datos).
   - Guardado por panel: el panel 1 usa el estado normal (skc-gp-estado-v1) y sus dibujos normales; los paneles 2-4
     usan skc-gp-estado-v1@pN y skc-gp-dibujos@pN:<par> (dibujos independientes por panel).
   - Sincronizacion opcional e independiente: simbolo, temporalidad, cruz, rango de tiempo, zoom y desplazamiento.
     Solo se reenvia lo que hizo el usuario en un panel (app.js lo detecta); lo recibido no se reenvia: sin bucles.
   - Celular (<=720 px): como mucho 2 paneles, uno encima del otro.

   Espacios de trabajo: guardan la distribucion, los paneles (par, temporalidad, tipo, escala, indicadores con sus
   entradas y estilos), sus dibujos y la sincronizacion. Abrir uno NUNCA borra dibujos: se combinan por id.
   Plantillas iniciales de solo lectura (se pueden duplicar). Todo en este navegador (localStorage). */
(function(){
'use strict';
const A = window.GPApp; if(!A || A.embed) return;
const state = A.state, $ = s => document.querySelector(s), esc = A.escapeHtml;
const { PANEL_KEYS, STORE, slotKey, readJSON } = A;
const N_OF = { '1': 1, '2h': 2, '2v': 2, '4': 4 };
const DEF_SYNC = { symbol: false, tf: false, cross: true, range: false, zoom: false, scroll: false };
const LAY_NAME = { '1': '1 gráfico', '2h': '2 columnas', '2v': '2 filas', '4': 'Cuadrícula de 4' };
const pick = (o, keys) => { const r = {}; keys.forEach(k => { if(o && o[k] !== undefined) r[k] = o[k]; }); return r; };
const clone = o => JSON.parse(JSON.stringify(o));
function normMulti(m){
  m = Object.assign({ layout: '1', c: 0.5, r: 0.5, active: 1, max: 0 }, m || {});
  if(!N_OF[m.layout]) m.layout = '1';
  m.c = Math.min(0.85, Math.max(0.15, +m.c || 0.5)); m.r = Math.min(0.85, Math.max(0.15, +m.r || 0.5));
  m.sync = Object.assign({}, DEF_SYNC, m.sync || {});
  return m;
}
state.multi = normMulti(state.multi);
const MOBILE = () => window.matchMedia('(max-width: 720px)').matches;
const effLayout = () => { const l = state.multi.layout; return MOBILE() && (l === '2h' || l === '4') ? '2v' : l; };
const count = () => N_OF[effLayout()];

let on = false;
const frames = {};      // n -> iframe
const lastSt = {};      // n -> { sym, tf } conocido de cada panel
const wrap = document.querySelector('.gp-chart-wrap');
const box = document.createElement('div'); box.className = 'gp-mc'; box.id = 'gpMulti'; box.hidden = true;
if(wrap) wrap.appendChild(box);
const emb = n => { const f = frames[n]; try { return f && f.contentWindow && f.contentWindow.GPEmbed || null; } catch(e){ return null; } };
const others = n => Object.keys(frames).map(Number).filter(i => i !== n && i <= count());

/* casilla de un panel nuevo: copia del panel 1 con otra temporalidad */
const TF_DEF = { 2: '4h', 3: '15m', 4: '1d' };
function ensureSlot(n){
  if(n < 2) return;
  try { if(localStorage.getItem(slotKey(n))) return; } catch(e){ return; }
  const base = pick(readJSON(STORE), PANEL_KEYS);
  base.tf = TF_DEF[n] || base.tf;
  try { localStorage.setItem(slotKey(n), JSON.stringify(base)); } catch(e){}
}
function rects(l){
  const { c, r } = state.multi;
  if(l === '2h') return [[0, 0, c, 1], [c, 0, 1 - c, 1]];
  if(l === '2v') return [[0, 0, 1, r], [0, r, 1, 1 - r]];
  if(l === '4') return [[0, 0, c, r], [c, 0, 1 - c, r], [0, r, c, 1 - r], [c, r, 1 - c, 1 - r]];
  return [[0, 0, 1, 1]];
}
function build(){
  const l = effLayout(), n = N_OF[l];
  for(let i = 1; i <= 4; i++){
    if(i <= n && !frames[i]){
      ensureSlot(i);
      const cell = document.createElement('div'); cell.className = 'gp-mc-cell'; cell.dataset.n = i;
      const f = document.createElement('iframe');
      f.title = 'Gráfico ' + i; f.loading = 'eager';
      f.src = location.pathname + '?embed=1&panel=' + i;
      f.addEventListener('load', () => { paintActive(); const e = emb(i); if(e){ const st = e.state(); lastSt[i] = { sym: st.symbol, tf: st.tf }; if(i === state.multi.active) syncShellSymbol(); } });
      cell.appendChild(f); box.appendChild(cell); frames[i] = f;
    } else if(i > n && frames[i]){ try { frames[i].contentWindow.GPDatos.releaseAll(); } catch(e){} frames[i].parentNode.remove(); delete frames[i]; delete lastSt[i]; }
  }
  if(state.multi.active > n) state.multi.active = 1;
  if(state.multi.max > n) state.multi.max = 0;
  box.dataset.layout = l;
  rects(l).forEach((rc, k) => { const cell = frames[k + 1].parentNode; Object.assign(cell.style, { left: rc[0] * 100 + '%', top: rc[1] * 100 + '%', width: rc[2] * 100 + '%', height: rc[3] * 100 + '%' }); });
  box.querySelectorAll('.gp-mc-split').forEach(s => s.remove());
  if(l === '2h' || l === '4') addSplit('c');
  if(l === '2v' || l === '4') addSplit('r');
  paintActive();
}
function addSplit(axis){
  const s = document.createElement('div');
  s.className = 'gp-mc-split gp-mc-split-' + axis; s.title = 'Arrastra para cambiar el tamaño · doble clic: mitad y mitad';
  s.style[axis === 'c' ? 'left' : 'top'] = state.multi[axis] * 100 + '%';
  s.addEventListener('pointerdown', e => {
    e.preventDefault(); s.setPointerCapture(e.pointerId); box.classList.add('is-resizing');
    const r = box.getBoundingClientRect();
    const move = ev => {
      const v = axis === 'c' ? (ev.clientX - r.left) / r.width : (ev.clientY - r.top) / r.height;
      state.multi[axis] = Math.min(0.85, Math.max(0.15, v)); build();
    };
    const up = () => { s.removeEventListener('pointermove', move); s.removeEventListener('pointerup', up); s.removeEventListener('pointercancel', up); box.classList.remove('is-resizing'); A.saveState(); };
    s.addEventListener('pointermove', move); s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  });
  s.addEventListener('dblclick', () => { state.multi[axis] = 0.5; build(); A.saveState(); });
  box.appendChild(s);
}
function paintActive(){
  const a = state.multi.active, mx = state.multi.max;
  box.classList.toggle('has-max', !!mx);
  Object.keys(frames).forEach(k => {
    const n = +k, cell = frames[n].parentNode;
    cell.classList.toggle('is-active', n === a && count() > 1);
    cell.classList.toggle('is-max', n === mx);
    const e = emb(n); if(e){ e.setActive(n === a && count() > 1); e.setMax(n === mx); }
  });
}
/* la lista, el detalle, las alertas y el arbol de objetos de esta pagina siguen al panel activo */
function syncShellSymbol(){
  const e = emb(state.multi.active); if(!e) return;
  const st = e.state();
  if(st.symbol && st.symbol !== state.symbol){ state.symbol = st.symbol; }
  if(st.tf) state.tf = st.tf;
  A.renderWatchlist(); A.refreshDetail();
  const ex = (A.parseSymbolId(state.symbol) || {}).ex; if(ex) A.loadSymbols(ex).then(() => { A.refreshDetail(); A.renderWatchlist(); });
  if(window.GPPanel){ window.GPPanel.onSymbol(); window.GPPanel.refreshTree(); }
}
function enter(skipSave){
  if(on) return;
  if(!skipSave) A.saveState(); // el grafico actual queda como panel 1
  on = true;
  A.pauseChart();
  document.body.classList.add('gp-multi-on');
  box.hidden = false;
  build();
}
function removeFrames(){ Object.keys(frames).forEach(k => { try { frames[k].contentWindow.GPDatos.releaseAll(); } catch(e){} frames[k].parentNode.remove(); delete frames[k]; delete lastSt[k]; }); }
function leave(){
  if(!on) return;
  removeFrames();
  on = false; box.hidden = true;
  document.body.classList.remove('gp-multi-on');
  A.resumeChart();
}
function setLayout(l){
  if(!N_OF[l]) return;
  state.multi.layout = l; state.multi.max = 0;
  if(l === '1') leave(); else if(!on) enter(); else build();
  A.saveState(); paintMenu();
  if(l !== '1' && MOBILE() && (l === '2h' || l === '4')) A.toast('En el celular se muestran 2 paneles, uno encima del otro.', 3500);
}
/* ---- sincronizacion ---- */
let crossRaf = 0, crossFrom = 0, crossT = null;
window.GPMulti = {
  on: () => on,
  layout: () => effLayout(),
  activeApp(){ const f = frames[state.multi.active]; try { return f && f.contentWindow.GPApp || null; } catch(e){ return null; } },
  activeDraw(){ const e = emb(state.multi.active); return e ? e.draw() : null; },
  activate(n){ if(!on || n === state.multi.active) return; state.multi.active = n; paintActive(); syncShellSymbol(); A.saveState(); },
  toggleMax(n){ state.multi.max = state.multi.max === n ? 0 : n; state.multi.active = n; paintActive(); A.saveState(); },
  changed(n, sym, tf){
    const prev = lastSt[n] || {}; lastSt[n] = { sym, tf };
    const S = state.multi.sync;
    if(S.symbol && sym !== prev.sym) others(n).forEach(i => { const e = emb(i); if(e){ e.setSymbol(sym, null); lastSt[i] = Object.assign({}, lastSt[i], { sym }); } });
    if(S.tf && tf !== prev.tf) others(n).forEach(i => { const e = emb(i); if(e){ e.setSymbol(null, tf); lastSt[i] = Object.assign({}, lastSt[i], { tf }); } });
    if(n === state.multi.active) syncShellSymbol();
  },
  openInActive(id){
    const n = state.multi.active, e = emb(n); if(!e) return;
    e.setSymbol(id, null); lastSt[n] = Object.assign({}, lastSt[n], { sym: id });
    if(state.multi.sync.symbol) others(n).forEach(i => { const o = emb(i); if(o){ o.setSymbol(id, null); lastSt[i] = Object.assign({}, lastSt[i], { sym: id }); } });
  },
  cross(n, t){
    if(!state.multi.sync.cross) return;
    crossFrom = n; crossT = t;
    if(crossRaf) return;
    crossRaf = requestAnimationFrame(() => { crossRaf = 0; others(crossFrom).forEach(i => { const e = emb(i); if(e) e.setCross(crossT); }); });
  },
  range(n, r){
    const S = state.multi.sync, what = { range: S.range, zoom: S.zoom, scroll: S.scroll };
    if(!what.range && !what.zoom && !what.scroll) return;
    others(n).forEach(i => { const e = emb(i); if(e) e.setRange(r, what); });
  },
  drawChanged(n){ if(n === state.multi.active && window.GPPanel) window.GPPanel.refreshTree(); },
  setLayout,
  frames: () => frames,
};
/* precio actual para las alertas nuevas: el del panel activo */
const origLast = A.lastPrice;
A.lastPrice = () => { if(on){ const e = emb(state.multi.active); return e ? e.lastPrice() : null; } return origLast(); };

/* ---- menu de distribucion ---- */
function paintMenu(){
  const l = state.multi.layout;
  document.querySelectorAll('#gpLayGrid [data-lay]').forEach(b => b.classList.toggle('is-on', b.dataset.lay === l));
  document.querySelectorAll('#gpLaySync [data-sync]').forEach(i => { i.checked = !!state.multi.sync[i.dataset.sync]; i.disabled = l === '1'; });
  const note = $('#gpLayNote');
  if(note) note.textContent = l === '1' ? 'Elige 2 o 4 paneles: cada uno con su propio par, temporalidad, indicadores y dibujos.' :
    (MOBILE() && l !== '2v' ? 'En el celular se ven 2 paneles, uno encima del otro. ' : '') + 'Toca un panel para activarlo: la lista y el buscador abren ahí. Arrastra la línea entre paneles para cambiar su tamaño.';
  const btn = $('#gpLayoutBtn'); if(btn) btn.classList.toggle('is-on', l !== '1');
}
const lb = $('#gpLayoutBtn'); if(lb) lb.addEventListener('click', paintMenu);
const lg = $('#gpLayGrid'); if(lg) lg.addEventListener('click', e => { const b = e.target.closest('[data-lay]'); if(b){ e.stopPropagation(); setLayout(b.dataset.lay); } });
const ls = $('#gpLaySync');
if(ls){
  ls.addEventListener('click', e => e.stopPropagation());
  ls.addEventListener('change', e => { const i = e.target.closest('[data-sync]'); if(!i) return; state.multi.sync[i.dataset.sync] = i.checked;
    if(i.dataset.sync === 'range' && i.checked){ state.multi.sync.zoom = false; state.multi.sync.scroll = false; }
    if((i.dataset.sync === 'zoom' || i.dataset.sync === 'scroll') && i.checked) state.multi.sync.range = false;
    A.saveState(); paintMenu(); });
}
let wasMobile = MOBILE();
window.addEventListener('resize', () => { const m = MOBILE(); if(m !== wasMobile){ wasMobile = m; if(on) build(); paintMenu(); } });
paintMenu();
if(state.multi.layout !== '1') enter(true);

/* ============================== espacios de trabajo ============================== */
const WS_KEY = 'skc-gp-espacios-v1';
const uid = () => 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
function loadWs(){ try { const v = JSON.parse(localStorage.getItem(WS_KEY) || '[]'); return Array.isArray(v) ? v.filter(w => w && w.id && w.data && Array.isArray(w.data.panels)) : []; } catch(e){ return []; } }
function saveWs(list){ try { localStorage.setItem(WS_KEY, JSON.stringify(list)); return true; } catch(e){ A.toast('⚠ No se pudo guardar el espacio de trabajo: el navegador no tiene más espacio. Borra espacios o dibujos que no uses.', 8000); return false; } }
const P = (symbol, tf) => ({ st: { symbol, tf } });
const TEMPLATES = [
  { id: 'tpl-1', tpl: true, name: 'Cripto · 1 gráfico', desc: 'Bitcoin en 1 hora, el gráfico de siempre.', data: { multi: { layout: '1' }, panels: [P('BINANCE:BTCUSDT', '1h')] } },
  { id: 'tpl-mtf', tpl: true, name: 'Bitcoin en 4 temporalidades', desc: '15m · 1H · 4H · 1D, con el mismo símbolo y la cruz sincronizados.',
    data: { multi: { layout: '4', sync: { symbol: true, cross: true } }, panels: [P('BINANCE:BTCUSDT', '15m'), P('BINANCE:BTCUSDT', '1h'), P('BINANCE:BTCUSDT', '4h'), P('BINANCE:BTCUSDT', '1d')] } },
  { id: 'tpl-cmp', tpl: true, name: 'Comparar BTC y ETH', desc: 'Dos columnas con la temporalidad, la cruz y el rango sincronizados.',
    data: { multi: { layout: '2h', sync: { tf: true, cross: true, range: true } }, panels: [P('BINANCE:BTCUSDT', '1h'), P('BINANCE:ETHUSDT', '1h')] } },
  { id: 'tpl-macro', tpl: true, name: 'Mercados globales', desc: 'Bitcoin, oro, S&P 500 y EUR/USD (contratos perpetuos de Hyperliquid) en 1 hora.',
    data: { multi: { layout: '4', sync: { tf: true, cross: true } }, panels: [P('BINANCE:BTCUSDT', '1h'), P('HLX:GOLD.P', '1h'), P('HLX:SP500.P', '1h'), P('HLX:EUR.P', '1h')] } },
];
function capture(){
  if(!on) A.saveState();
  const n = on ? N_OF[state.multi.layout] : 1, panels = [];
  for(let i = 1; i <= n; i++){
    const st = pick(i === 1 ? readJSON(STORE) : readJSON(slotKey(i)), PANEL_KEYS);
    let dr = [];
    try { dr = JSON.parse(localStorage.getItem(A.drawingsKeyFor(i, st.symbol)) || '[]'); } catch(e){ dr = []; }
    panels.push({ st, dr });
  }
  const m = state.multi;
  return { multi: { layout: on ? m.layout : '1', c: m.c, r: m.r, sync: clone(m.sync) }, panels };
}
function restore(ws){
  const d = clone(ws.data);
  // 1) el estado del grafico de esta pagina se toma de lo guardado (asi ningun guardado posterior pisa lo restaurado)
  Object.assign(state, pick(readJSON(STORE), PANEL_KEYS));
  // 2) casillas de cada panel y dibujos (se combinan por id: nunca se borra un dibujo existente)
  let ok = true;
  d.panels.forEach((p, k) => {
    const i = k + 1;
    try {
      if(i === 1){ const cur = readJSON(STORE); Object.assign(cur, p.st); localStorage.setItem(STORE, JSON.stringify(cur)); }
      else { const cur = Object.keys(readJSON(slotKey(i))).length ? readJSON(slotKey(i)) : pick(readJSON(STORE), PANEL_KEYS); Object.assign(cur, p.st); localStorage.setItem(slotKey(i), JSON.stringify(cur)); }
      if(Array.isArray(p.dr) && p.dr.length && p.st.symbol){
        const key = A.drawingsKeyFor(i, p.st.symbol);
        let ex = []; try { ex = JSON.parse(localStorage.getItem(key) || '[]'); } catch(e){ ex = []; }
        const ids = new Set(ex.map(x => x && x.id));
        const merged = ex.concat(p.dr.filter(x => x && !ids.has(x.id)));
        if(merged.length !== ex.length) localStorage.setItem(key, JSON.stringify(merged));
      }
    } catch(e){ ok = false; }
  });
  Object.assign(state, pick(readJSON(STORE), PANEL_KEYS));
  // 3) distribucion y sincronizacion
  const m = normMulti(Object.assign({}, d.multi, { active: 1, max: 0 }));
  state.multi = m;
  removeFrames();
  if(m.layout === '1'){
    if(on){ on = false; box.hidden = true; document.body.classList.remove('gp-multi-on'); }
    A.resumeChart();
  } else {
    if(!on){ on = true; A.pauseChart(); document.body.classList.add('gp-multi-on'); box.hidden = false; }
    build();
  }
  state.wsActive = ws.tpl ? null : ws.id;
  A.saveState(); paintMenu();
  A.toast((ok ? 'Espacio abierto: ' : '⚠ Se abrió con avisos (falta espacio en el navegador): ') + ws.name, 3000);
}
function wsSummary(w){
  const ps = w.data.panels.map(p => A.shortLabel(p.st.symbol || '') + ' ' + (p.st.tf || '')).join(' · ');
  const nd = w.data.panels.reduce((s, p) => s + (Array.isArray(p.dr) ? p.dr.length : 0), 0);
  return LAY_NAME[w.data.multi.layout] + ' · ' + ps + (nd ? ' · ' + nd + ' dibujo' + (nd === 1 ? '' : 's') : '');
}
const fmtDate = t => t ? new Date(t).toLocaleString('es', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
function renderWs(){
  const body = $('#gpWsBody'); if(!body) return;
  const mine = loadWs(), act = mine.find(w => w.id === state.wsActive);
  const row = (w, tpl) => '<div class="gp-ws-row' + (w.id === state.wsActive ? ' is-on' : '') + '" data-wid="' + esc(w.id) + '">' +
    '<span class="gp-ws-ic" data-l="' + esc(w.data.multi.layout) + '"></span>' +
    '<span class="gp-ws-main"><b>' + esc(w.name) + (w.id === state.wsActive ? ' <em>· abierto</em>' : '') + '</b><small>' + esc(tpl ? w.desc : wsSummary(w)) + (tpl ? '' : ' · ' + esc(fmtDate(w.t))) + '</small></span>' +
    '<span class="gp-ws-acts"><button type="button" class="gp-btn gp-btn-sm gp-btn-primary" data-wact="open">Abrir</button>' +
    (tpl ? '' : '<button type="button" class="gp-btn gp-btn-sm" data-wact="ren" title="Cambiar nombre">Renombrar</button>') +
    '<button type="button" class="gp-btn gp-btn-sm" data-wact="dup" title="Hacer una copia">Duplicar</button>' +
    (tpl ? '' : '<button type="button" class="gp-btn gp-btn-sm gp-ws-del" data-wact="del" title="Eliminar">Eliminar</button>') + '</span></div>';
  body.innerHTML =
    '<form class="gp-ws-new" id="gpWsNew"><input name="n" maxlength="60" placeholder="Nombre del espacio (ej. Mi análisis diario)" autocomplete="off" aria-label="Nombre del espacio">' +
    '<button type="submit" class="gp-btn gp-btn-primary">Guardar actual como nuevo</button></form>' +
    (act ? '<div class="gp-ws-act">Abierto: <b>' + esc(act.name) + '</b> <button type="button" class="gp-btn gp-btn-sm" data-wsave="' + esc(act.id) + '">Guardar cambios en este espacio</button></div>' : '') +
    '<div class="gp-sym-sec">Mis espacios</div>' +
    (mine.length ? mine.map(w => row(w, false)).join('') :
      '<div class="gp-empty"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="36" height="28" rx="4"/><path d="M24 10v28M6 24h36"/></svg><b>Todavía no tienes espacios guardados</b>' +
      '<p>Arma tus gráficos (paneles, pares, indicadores, dibujos) y guárdalos con un nombre para volver a ellos con un clic.</p></div>') +
    '<div class="gp-sym-sec">Plantillas <span>· de solo lectura: ábrelas o duplícalas para editarlas</span></div>' + TEMPLATES.map(w => row(w, true)).join('') +
    '<p class="gp-muted gp-ws-foot">Se guardan en este navegador. Abrir un espacio no borra dibujos: los del espacio se suman a los que ya tengas.</p>';
}
function openWs(){ renderWs(); A.openModal($('#gpWsModal')); setTimeout(() => { const i = document.querySelector('#gpWsNew input'); if(i && !('ontouchstart' in window)) i.focus(); }, 40); }
const wb = $('#gpWsBtn'); if(wb) wb.addEventListener('click', e => { e.stopPropagation(); openWs(); });
const body = $('#gpWsBody');
if(body){
  body.addEventListener('submit', e => {
    e.preventDefault();
    const inp = e.target.querySelector('input'), name = (inp.value || '').trim();
    if(!name){ inp.focus(); A.toast('Escribe un nombre para el espacio.'); return; }
    const list = loadWs();
    if(list.some(w => w.name.toLowerCase() === name.toLowerCase()) && !confirm('Ya tienes un espacio llamado «' + name + '». ¿Guardar otro con el mismo nombre?')) return;
    const w = { id: uid(), name, t: Date.now(), data: capture() };
    list.unshift(w);
    if(saveWs(list)){ state.wsActive = w.id; A.saveState(); A.toast('Espacio guardado: ' + name, 2500); renderWs(); }
  });
  body.addEventListener('click', e => {
    const sv = e.target.closest('[data-wsave]');
    if(sv){
      const list = loadWs(), w = list.find(x => x.id === sv.dataset.wsave); if(!w) return;
      if(!confirm('¿Reemplazar lo guardado en «' + w.name + '» por la distribución actual?')) return;
      w.data = capture(); w.t = Date.now();
      if(saveWs(list)){ A.toast('Cambios guardados en ' + w.name, 2500); renderWs(); }
      return;
    }
    const b = e.target.closest('[data-wact]'); if(!b) return;
    const id = b.closest('[data-wid]').dataset.wid, list = loadWs();
    const w = list.find(x => x.id === id) || TEMPLATES.find(x => x.id === id); if(!w) return;
    const act = b.dataset.wact;
    if(act === 'open'){
      if(!confirm('Abrir «' + w.name + '» cambia la distribución y los gráficos que ves ahora' + (state.wsActive ? '' : ' (si quieres conservarlos, guárdalos primero como espacio)') + '. Los dibujos no se borran. ¿Continuar?')) return;
      A.closeModal($('#gpWsModal')); restore(w);
    } else if(act === 'ren'){
      const n = prompt('Nuevo nombre:', w.name); if(n == null || !n.trim()) return;
      w.name = n.trim().slice(0, 60); if(saveWs(list)) renderWs();
    } else if(act === 'dup'){
      const c = { id: uid(), name: (w.name + ' (copia)').slice(0, 60), t: Date.now(), data: clone(w.data) };
      list.unshift(c); if(saveWs(list)){ A.toast('Copia creada: ' + c.name, 2500); renderWs(); }
    } else if(act === 'del'){
      if(!confirm('¿Eliminar el espacio «' + w.name + '»? Los gráficos y dibujos que tienes abiertos no se tocan.')) return;
      if(saveWs(list.filter(x => x.id !== id))){ if(state.wsActive === id){ state.wsActive = null; A.saveState(); } renderWs(); }
    }
  });
}
window.GPEspacios = { capture, restore, list: loadWs, templates: TEMPLATES, open: openWs };
})();
