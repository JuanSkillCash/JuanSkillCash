/* Grafico Pro - PANEL LATERAL (dic-2026, expansion). Riel de iconos a la derecha (como TradingView) que cambia el
   contenido del panel: Lista de seguimiento (la de siempre, en app.js), Alertas de precio, Arbol de objetos,
   Calendario economico (el MISMO del sitio: assets/js/calendario-economico.js) y Notificaciones.
   - Alertas: 100 % locales y gratis. Se revisan con los precios en vivo que ya usa la lista, solo mientras Grafico Pro
     esta abierto en alguna pestana de este navegador (una sola pestana las revisa: navigator.locks). Sin servidor.
   - Arbol de objetos: usa el modelo de dibujos del motor (window.gpDraw); no guarda nada aparte.
   - Notificaciones: solo cosas que de verdad pasaron aqui (alertas disparadas, avisos del grafico y del sistema).
   Depende de window.GPApp (puente que crea app.js). */
(function(){
'use strict';
const A = window.GPApp; if(!A) return;
const $ = s => document.querySelector(s);
const esc = A.escapeHtml, state = A.state;
const aside = $('#gpWatch'), rail = $('#gpSideRail');
if(!aside || !rail) return;
const SIDES = ['lista', 'alertas', 'arbol', 'operaciones', 'calendario', 'noticias', 'notif'];
const SIDE_NAME = { lista: 'Lista', alertas: 'Alertas', arbol: 'Objetos', operaciones: 'Bitácora', calendario: 'Agenda', noticias: 'Noticias', notif: 'Avisos' };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const draw = () => (window.GPMulti && window.GPMulti.on() && window.GPMulti.activeDraw()) || window.gpDraw; // con varios paneles: el del panel activo
const TOUCH = window.matchMedia ? matchMedia('(hover: none)').matches : false;
state.side = SIDES.includes(state.side) ? state.side : 'lista';

/* ============================== cambiar de panel ============================== */
function panelShown(){ return A.wide() ? !state.watchHidden : document.body.classList.contains('gp-watch-open'); }
function showPanel(on){ if(A.wide()) A.setWatchHidden(!on); else document.body.classList.toggle('gp-watch-open', !!on); paintRail(); }
function applySide(){
  aside.dataset.side = state.side;
  aside.querySelectorAll('[data-pane-side]').forEach(p => { p.hidden = p.dataset.paneSide !== state.side; });
}
function setSide(k, toggle){
  if(toggle && state.side === k && panelShown()){ showPanel(false); return; }
  state.side = k; A.saveState(); applySide(); showPanel(true); onShow(k);
}
/* boton de la barra de arriba (Noticias): abre su panel y, al tocarlo otra vez, deja todo como estaba */
let antes = null;
function toggleSide(k){
  const shown = panelShown();
  if(shown && state.side === k){ const a = antes; antes = null; if(a && a.shown) setSide(a.side, false); else { if(a) state.side = a.side; showPanel(false); A.saveState(); applySide(); } return; }
  antes = { side: state.side === k ? 'lista' : state.side, shown }; setSide(k, false);
}
function onShow(k){
  if(k === 'arbol') renderTree();
  else if(k === 'alertas') renderAlerts();
  else if(k === 'notif') renderNotifs();
  else if(k === 'noticias'){ if(window.GPNoticias) window.GPNoticias.show(); }
  else if(k === 'operaciones'){ if(window.GPOperaciones) window.GPOperaciones.show(); }
  else if(k === 'calendario' && typeof window.ensureEventsCalendarLoaded === 'function' && !calAsked){ calAsked = true; setTimeout(() => window.ensureEventsCalendarLoaded(), 50); }
}
let calAsked = false;
const tabs = $('#gpSideTabs');
if(tabs) tabs.innerHTML = SIDES.map(k => '<button type="button" role="tab" data-side="' + k + '">' + rail.querySelector('[data-side="' + k + '"]').innerHTML.replace(/<i class="gp-rail-badge"[^>]*><\/i>/g, '') + '<span>' + SIDE_NAME[k] + '</span></button>').join('');
function paintRail(){
  const shown = panelShown();
  [rail, tabs].forEach(box => box && box.querySelectorAll('[data-side]').forEach(b => { const on = b.dataset.side === state.side && (box === tabs || shown); b.classList.toggle('is-on', on); b.setAttribute(box === tabs ? 'aria-selected' : 'aria-pressed', on); }));
  const nb = $('#gpNewsBtn'), non = shown && state.side === 'noticias'; if(nb){ nb.classList.toggle('is-on', non); nb.setAttribute('aria-pressed', non); }
}
rail.addEventListener('click', e => { const b = e.target.closest('[data-side]'); if(b){ e.stopPropagation(); setSide(b.dataset.side, true); } });
if(tabs) tabs.addEventListener('click', e => { const b = e.target.closest('[data-side]'); if(b) setSide(b.dataset.side, false); });
aside.addEventListener('click', e => { if(e.target.closest('.gp-sp-close')) showPanel(false); });
new MutationObserver(paintRail).observe(document.body, { attributes: true, attributeFilter: ['class'] });
applySide(); paintRail();

/* ============================== notificaciones ============================== */
const NKEY = 'skc-gp-notificaciones';
let notifs = []; try { notifs = JSON.parse(localStorage.getItem(NKEY) || '[]'); if(!Array.isArray(notifs)) notifs = []; } catch(e){ notifs = []; }
let nFilter = 'all';
function saveN(){ try { localStorage.setItem(NKEY, JSON.stringify(notifs.slice(0, 200))); } catch(e){} }
/* kind: alert (alerta disparada) | chart (avisos del grafico y de los dibujos) | system (conexion, permisos, espacio) */
function notify(kind, title, body, extra){
  const n = Object.assign({ id: uid(), t: Date.now(), kind, title: String(title).slice(0, 160), body: body ? String(body).slice(0, 400) : '', read: false }, extra || {});
  notifs.unshift(n); notifs = notifs.slice(0, 200); saveN(); paintBadges();
  if(state.side === 'notif' && panelShown()) renderNotifs();
  if(state.side === 'alertas' && aTab === 'log' && panelShown()) renderAlerts();
  return n;
}
const fmtWhen = t => { const d = new Date(t), now = new Date(), same = d.toDateString() === now.toDateString();
  return (same ? '' : d.toLocaleDateString('es', { day: 'numeric', month: 'short' }) + ' ') + d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' }); };
const KIND = { alert: ['Alerta', '#f5c542'], chart: ['Gráfico', '#5b8def'], system: ['Sistema', '#9598a1'] };
function notifRow(n){
  const k = KIND[n.kind] || KIND.system;
  return '<div class="gp-nf-row' + (n.read ? '' : ' is-new') + '" data-nid="' + n.id + '"' + (n.sym ? ' data-sym="' + esc(n.sym) + '"' : '') + '>' +
    '<i class="gp-nf-dot" style="background:' + k[1] + '"></i><div class="gp-nf-txt"><b>' + esc(n.title) + '</b>' + (n.body ? '<span>' + esc(n.body) + '</span>' : '') +
    '<small>' + k[0] + ' · ' + fmtWhen(n.t) + (n.sym ? ' · tocar para abrir el gráfico' : '') + '</small></div>' +
    '<button type="button" class="gp-nf-del" data-ndel="' + n.id + '" title="Quitar">×</button></div>';
}
function renderNotifs(){
  const box = $('#gpNotifList'); if(!box) return;
  const list = notifs.filter(n => nFilter === 'all' || n.kind === nFilter);
  box.innerHTML = list.length ? list.map(notifRow).join('') : '<p class="gp-sp-empty">' + (notifs.length ? 'Nada en este filtro.' : 'Sin notificaciones todavía. Aquí quedan las alertas que se disparen y los avisos de Gráfico Pro.') + '</p>';
  paintPerm();
}
function paintPerm(){
  const el = $('#gpNotifPerm'); if(!el) return;
  if(!('Notification' in window)){ el.innerHTML = 'Este navegador no permite avisos del sistema: las alertas se ven aquí y con sonido.'; return; }
  const p = Notification.permission;
  el.innerHTML = p === 'granted' ? 'Avisos del sistema activados: las alertas también salen como notificación del aparato (con la página abierta).'
    : p === 'denied' ? 'Bloqueaste los avisos del sistema para este sitio (se cambia en la configuración del navegador). Las alertas se ven aquí y con sonido.'
    : 'Las alertas se ven aquí y con sonido. <button type="button" class="gp-link" data-perm>Activar también los avisos del sistema</button>';
}
function askPerm(){
  if(!('Notification' in window) || Notification.permission !== 'default') return Promise.resolve(window.Notification ? Notification.permission : 'denied');
  return Notification.requestPermission().then(p => { notify('system', p === 'granted' ? 'Avisos del sistema activados' : 'Avisos del sistema no permitidos', p === 'granted' ? 'Las alertas también saldrán como notificación del aparato mientras la página esté abierta.' : 'Las alertas se seguirán viendo aquí y con sonido.'); paintPerm(); return p; });
}
$('#gpNotifTabs').addEventListener('click', e => { const b = e.target.closest('[data-nf]'); if(!b) return; nFilter = b.dataset.nf; $('#gpNotifTabs').querySelectorAll('[data-nf]').forEach(x => x.classList.toggle('is-on', x === b)); renderNotifs(); });
$('#gpNotifList').addEventListener('click', e => {
  const del = e.target.closest('[data-ndel]');
  if(del){ notifs = notifs.filter(n => n.id !== del.dataset.ndel); saveN(); renderNotifs(); paintBadges(); return; }
  const r = e.target.closest('[data-nid]'); if(!r) return;
  const n = notifs.find(x => x.id === r.dataset.nid); if(!n) return;
  if(!n.read){ n.read = true; saveN(); paintBadges(); r.classList.remove('is-new'); }
  if(n.sym && n.sym !== state.symbol){ A.openSymbol(n.sym); if(!A.wide()) document.body.classList.remove('gp-watch-open'); }
});
$('#gpNotifRead').addEventListener('click', () => { notifs.forEach(n => { n.read = true; }); saveN(); renderNotifs(); paintBadges(); });
$('#gpNotifClear').addEventListener('click', () => { if(notifs.length && confirm('¿Borrar todo el historial de notificaciones?')){ notifs = []; saveN(); renderNotifs(); paintBadges(); } });
$('#gpNotifPerm').addEventListener('click', e => { if(e.target.closest('[data-perm]')) askPerm(); });
function paintBadges(){
  const u = notifs.filter(n => !n.read).length, b = $('#gpNotifBadge');
  if(b){ b.hidden = !u; b.textContent = u > 99 ? '99+' : u; }
  const act = alerts.filter(a => a.on).length, ab = $('#gpAlertBadge');
  if(ab){ ab.hidden = !act; ab.textContent = act; ab.classList.add('is-soft'); }
}
// avisos reales del sistema: conexion del aparato
window.addEventListener('offline', () => notify('system', 'Sin conexión a internet', 'Los precios en vivo y las alertas se detienen hasta que vuelva la conexión.'));
window.addEventListener('online', () => notify('system', 'Conexión restablecida', 'Los precios en vivo y las alertas siguen funcionando.'));

/* ============================== alertas ============================== */
const AKEY = 'skc-gp-alertas';
let alerts = loadAlerts();
function loadAlerts(){ try { const a = JSON.parse(localStorage.getItem(AKEY) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id && A.parseSymbolId(x.sym)) : []; } catch(e){ return []; } }
/* recarga lo guardado (otra pestana, u otro aparato a traves de la cuenta) */
function recargaAlertas(){ alerts = loadAlerts(); subKey = ''; resubscribe(); paintBadges(); pintaLineas(); if(state.side === 'alertas' && panelShown() && !editing) renderAlerts(); }
const pintaLineas = () => A.setAlertLines && A.setAlertLines(alerts.filter(a => a.on && a.sym === state.symbol && a.cond !== 'rule'));

/* --- alertas por Telegram con la pagina cerrada (dic-2026): las vigila el servidor (workers/grafico) con lo que va DENTRO de la alerta:
   el texto, la linea dibujada (geo) y los ajustes del indicador (inds). completaAlertas() lo mantiene al dia si la linea se mueve. --- */
const nube = () => window.GPNube || (() => { try { return A.embed ? window.parent.GPNube : null; } catch(e){ return null; } })();
const TG_TF = ['1m', '3m', '5m', '15m', '30m', '1h', '2h', '4h', '6h', '12h', '1d', '1w'];
function specDe(id){ const ap = chartApp(); return (ap && ap.indSpec && ap.indSpec(id)) || (A.indSpec && A.indSpec(id)) || null; }
function completa(a){
  if(!a.tg){ ['geo', 'inds', 'nat', 'txt', 'nombre', 'ref', 'refT'].forEach(k => { delete a[k]; }); return a; }
  a.txt = condText(a).slice(0, 220); a.nombre = A.shortLabel(a.sym);
  const m = A.symMeta(a.sym); if(m && m.nat) a.nat = m.nat;
  if(a.cond === 'line'){ const d = drawingOf(a); if(d && d.points) a.geo = { type: d.type, points: d.points.slice(0, 2).map(p => ({ t: p.t, p: p.p })), extL: !!(d.style && d.style.extL), extR: !!(d.style && d.style.extR) }; }
  if(a.cond === 'rule') (a.rules || []).forEach(r => { if(r.t !== 'sig' && r.t !== 'line') return; const s = specDe(r.ind); if(s) (a.inds = a.inds || {})[r.ind] = { type: s.type, params: s.params }; });
  return a;
}
function completaAlertas(){ const antes_ = JSON.stringify(alerts); alerts.forEach(a => { if(a.tg && a.on) completa(a); }); const s = JSON.stringify(alerts); if(s !== antes_) try { localStorage.setItem(AKEY, s); } catch(e){} }
/* por que esta alerta no se puede vigilar con la pagina cerrada ('' = si se puede) */
function noTg(a){
  const p = A.parseSymbolId(a.sym); if(!p || p.adapter && p.adapter.dataKind || ['CCAP', 'MACRO', 'FX'].includes(p.ex)) return 'Este gráfico no tiene un precio en vivo de exchange: solo avisa con Gráfico Pro abierto.';
  if(a.cond === 'rule'){
    if(!TG_TF.includes(a.tf || state.tf)) return 'Con la página cerrada se revisan velas de 1m, 3m, 5m, 15m, 30m, 1H, 2H, 4H, 6H, 12H, 1D y 1 semana. En esta temporalidad solo avisa con Gráfico Pro abierto.';
    if((a.rules || []).some(r => { const s = (r.t === 'sig' || r.t === 'line') && specDe(r.ind); return s && s.deriv; })) return 'Interés abierto, liquidaciones, funding y flujo solo se revisan con Gráfico Pro abierto.';
  }
  return '';
}
function tgHtml(f){
  const N = nube(), t = N ? N.tg() : { estado: 'no' }, no = noTg(f), puede = t.estado === 'ok' && t.chat && !no;
  let nota = no;
  if(!nota) nota = t.estado === 'espera' ? 'Revisando tu cuenta…' : t.estado === 'no' ? '<a class="gp-link" href="/" target="_blank">Inicia sesión</a> en SkillCash para que te lleguen por Telegram.' : t.estado === 'falla' ? 'Ahora no se pudo revisar tu cuenta. Intenta en un rato.'
    : !t.chat ? 'Primero <a class="gp-link" href="/?abrir=telegram" target="_blank">conecta tu Telegram</a> y vuelve aquí.' : t.si ? 'Te llega aunque tengas la página cerrada.' + (f.freq === 'every' ? ' Máximo una cada 5 minutos.' : '') : 'Te preguntamos antes de escribirte.';
  return '<div id="gpAlTg"><label class="gp-set-check"><span><input type="checkbox" name="tg"' + (puede && t.si && f.tg ? ' checked' : '') + (puede ? '' : ' disabled') + '> Telegram</span></label><p class="gp-muted gp-al-note">' + nota + '</p></div>';
}
const TG_PREGUNTA = '<div class="gp-al-perm" role="group" aria-label="Permiso de Telegram"><b>¿Te escribo por Telegram cuando se cumplan las alertas que marques?</b><span>Solo esas alertas, nada más. Lo apagas cuando quieras, aquí o en tu perfil.</span><div><button type="button" class="gp-primary" data-tgsi>Sí, avísame</button><button type="button" class="gp-set-reset" data-tgno>No, gracias</button></div></div>';
/* la fila de Telegram encima de la lista: encendido / apagado, y probar */
function tgFila(){
  const N = nube(), t = N ? N.tg() : null; if(!t || t.estado !== 'ok') return '';
  const nota = !t.chat ? '<a class="gp-link" href="/?abrir=telegram" target="_blank">Conecta tu Telegram</a> para que te lleguen con la página cerrada.' : t.nota === 'bloqueado' ? 'Telegram no nos deja escribirte: abre el chat del bot, toca “Iniciar” y enciéndelo otra vez.' : t.si ? 'Encendido. <button type="button" class="gp-link" data-tgprueba>Enviar una prueba</button>' : 'Apagado: no te escribimos.';
  return '<div class="gp-al-tg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4L3 11l6 2.5L11.5 20 21 4z"/><path d="M9 13.5L21 4"/></svg><div><b>Alertas por Telegram</b><span>' + nota + '</span></div>' +
    (t.chat ? '<label class="gp-switch" title="' + (t.si ? 'Apagar' : 'Encender') + '"><input type="checkbox" data-tgon' + (t.si ? ' checked' : '') + '><i></i></label>' : '') + '</div>';
}
async function ponPermiso(si){ try { await nube().permiso(si); return true; } catch(e){ A.toast('No se pudo guardar. Revisa tu conexión e intenta otra vez.'); return false; } }
function saveAlerts(){ alerts.forEach(a => { if(a.tg || a.txt) completa(a); }); try { localStorage.setItem(AKEY, JSON.stringify(alerts)); } catch(e){ A.toast('⚠ No se pudieron guardar las alertas: el navegador no tiene más espacio.'); } paintBadges(); pintaLineas(); const N = nube(); if(N) N.cambio(); }
const COND = {
  crossUp: 'Cruza hacia arriba', crossDown: 'Cruza hacia abajo', cross: 'Cruza (cualquier dirección)', above: 'Mayor que', below: 'Menor que',
  enter: 'Entra en el rango', exit: 'Sale del rango', pctUp: 'Sube un % (desde que se crea)', pctDown: 'Baja un % (desde que se crea)', line: 'Cruza el dibujo',
  rule: 'Indicador, volumen o combinada (Y / O)',
};
const LINE_T = ['hline', 'hray', 'trend', 'ray', 'extline', 'infoline', 'trendangle', 'crossline'];
const fmtP = (v, sym) => A.fmtPx(v, sym);
function condText(a){
  const P = v => fmtP(v, a.sym);
  if(a.cond === 'enter' || a.cond === 'exit') return COND[a.cond] + ' ' + P(Math.min(a.p1, a.p2)) + ' – ' + P(Math.max(a.p1, a.p2));
  if(a.cond === 'pctUp' || a.cond === 'pctDown') return COND[a.cond].replace(' un %', ' ' + a.p1 + ' %') + ' (desde ' + P(a.base) + ')';
  if(a.cond === 'line') return 'Cruza ' + (a.dname || 'el dibujo');
  if(a.cond === 'rule') return rulesText(a);
  return COND[a.cond] + ' ' + P(a.p1);
}
/* precio de una linea dibujada AHORA (interpolando en el tiempo; con velas regulares es lo mismo que por velas) */
function drawingOf(a){
  let list = null;
  if(a.sym === state.symbol && draw() && !(a.dk && window.GPMulti && window.GPMulti.on())) list = draw().all();
  else { try { list = JSON.parse(localStorage.getItem(a.dk || 'skc-gp-dibujos:' + a.sym) || '[]'); } catch(e){ list = []; } } // dk: dibujo de un panel del multigrafico
  return (list || []).find(d => d && d.id === a.did) || null;
}
function linePrice(d, now){
  if(!d || !d.points || !d.points.length) return null;
  const [p0, p1] = d.points;
  if(d.type === 'hline' || d.type === 'crossline') return p0.p;
  if(d.type === 'hray') return now >= p0.t ? p0.p : null;
  if(!p1 || p1.t === p0.t) return null;
  const st = d.style || {}, k = (now - p0.t) / (p1.t - p0.t), v = p0.p + (p1.p - p0.p) * k;
  const fwd = p1.t > p0.t;
  if(d.type === 'ray') return (fwd ? now >= p0.t : now <= p0.t) ? v : null;
  if(d.type === 'extline') return v;
  // tendencia / informacion / angulo: el tramo dibujado, o mas alla si esta extendida
  const lo = Math.min(p0.t, p1.t), hi = Math.max(p0.t, p1.t);
  if((now >= lo && now <= hi) || (st.extR && now > hi) || (st.extL && now < lo)) return v;
  return null;
}
/* --- alertas con REGLAS (dic-2026): senales de indicadores, lineas de indicadores (cruces y niveles, tambien cruces
   de medias), volumen alto y precio, combinadas con Y / O. Se revisan AL CIERRE de cada vela (sin repintado), con
   los valores que el grafico ya calculo, y solo mientras ese par y esa temporalidad estan abiertos en un grafico de
   esta pagina (cualquier panel del multigrafico). Una vez por vela como maximo. */
const R_TYPES = { price: 'Precio de cierre', sig: 'Señal de indicador', line: 'Línea de indicador', vol: 'Volumen alto' };
const R_OPS = { crossUp: 'cruza hacia arriba', crossDown: 'cruza hacia abajo', cross: 'cruza', above: 'mayor que', below: 'menor que' };
/* graficos de donde salen los indicadores: con varios paneles, el del panel activo */
function chartApp(){ try { if(window.GPMulti && window.GPMulti.on() && window.GPMulti.activeApp) return window.GPMulti.activeApp() || A; } catch(e){} return A; }
function outsOf(app){ try { return app.indOutputs(); } catch(e){ return []; } }
function ruleText(r, outs){
  const ind = id => { const o = (outs || []).find(x => x.id === id); return o ? o.name : 'indicador'; };
  const plot = (id, k) => { const o = (outs || []).find(x => x.id === id), p = o && o.plots.find(x => x.key === k); return p ? p.name : k; };
  if(r.t === 'price') return 'Cierre ' + R_OPS[r.op] + ' ' + r.v;
  if(r.t === 'sig'){ const o = (outs || []).find(x => x.id === r.ind), s = o && o.alerts.find(x => x.key === r.key); return ind(r.ind) + ': ' + (s ? s.name : r.key); }
  if(r.t === 'line') return ind(r.ind) + ' ' + plot(r.ind, r.a) + ' ' + R_OPS[r.op] + ' ' + (r.b ? plot(r.ind, r.b) : r.lvl);
  if(r.t === 'vol') return 'Volumen > ' + r.mult + '× su media de 20 velas';
  return '';
}
function rulesText(a){
  const outs = a.names ? null : outsOf(chartApp());
  const txt = (a.rules || []).map((r, i) => (a.names && a.names[i]) || ruleText(r, outs));
  return txt.join(a.join === 'or' ? ' O ' : ' Y ') + ' · ' + (A.tfLabel ? A.tfLabel(a.tf) : a.tf) + ' al cierre';
}
function valAt(arr, t){
  if(!Array.isArray(arr)) return null;
  for(let i = arr.length - 1; i >= 0 && i >= arr.length - 400; i--){ const x = arr[i]; if(!x) continue; if(x.time === t) return x.value != null && isFinite(x.value) ? x.value : null; if(x.time < t) return null; }
  return null;
}
/* null = no se puede evaluar (indicador quitado / sin datos); true / false */
function ruleHit(r, bars, j){
  const t = bars[j].time, tp = j > 0 ? bars[j - 1].time : null;
  const cmp = (prev, cur, lvPrev, lv) => {
    if(cur == null || lv == null) return null;
    if(r.op === 'above') return cur > lv;
    if(r.op === 'below') return cur < lv;
    if(prev == null || lvPrev == null) return null;
    const up = prev <= lvPrev && cur > lv, dn = prev >= lvPrev && cur < lv;
    return r.op === 'crossUp' ? up : r.op === 'crossDown' ? dn : (up || dn);
  };
  if(r.t === 'price') return cmp(j > 0 ? bars[j - 1].close : null, bars[j].close, +r.v, +r.v);
  if(r.t === 'vol'){
    if(j < 20) return null;
    let s = 0; for(let i = j - 20; i < j; i++) s += bars[i].volume || 0;
    const avg = s / 20; if(!(avg > 0)) return null;
    return (bars[j].volume || 0) > avg * (+r.mult || 2);
  }
  const out = A.reales.out(r.ind); if(!out) return null;
  if(r.t === 'sig'){ const L = out._sig && out._sig[r.key]; if(!Array.isArray(L)) return null; return L.includes(t); }
  if(r.t === 'line'){
    const a1 = valAt(out[r.a], t), a0 = tp != null ? valAt(out[r.a], tp) : null;
    const b1 = r.b ? valAt(out[r.b], t) : +r.lvl, b0 = r.b ? (tp != null ? valAt(out[r.b], tp) : null) : +r.lvl;
    return cmp(a0, a1, b0, b1);
  }
  return null;
}
let ruleBusy = false;
function checkRules(){
  if(ruleBusy || (A.replaying && A.replaying())) return; // en Bar Replay no se disparan alertas
  const list = alerts.filter(a => a.on && a.cond === 'rule' && a.sym === state.symbol && a.tf === state.tf);
  if(!list.length) return;
  const bars = A.reales.bars(); if(!bars || bars.length < 3) return; // las velas, aunque en pantalla haya Renko o Kagi
  const j = bars.length - 2, t = bars[j].time; // ultima vela CERRADA (la ultima esta en formacion)
  ruleBusy = true;
  try {
    list.forEach(a => {
      if(a.lastBar != null && a.lastBar >= t) return;
      const res = (a.rules || []).map(r => ruleHit(r, bars, j));
      if(!res.length || res.some(x => x === null)){ a.lastBar = t; return; }
      const hit = a.join === 'or' ? res.some(Boolean) : res.every(Boolean);
      a.lastBar = t;
      if(!hit) return;
      const fresh = loadAlerts().find(x => x.id === a.id); // otro panel / pestana ya aviso esta vela?
      if(fresh && fresh.lastBar != null && fresh.lastBar >= t && fresh.lastFired && Date.now() - fresh.lastFired < 120000) return;
      fire(a, bars[j].close);
    });
  } finally { ruleBusy = false; }
}
if(Array.isArray(A._onIndicators)) A._onIndicators.push(checkRules);
function defaultRule(outs){
  const s = outs.find(o => o.alerts.length);
  if(s) return { t: 'sig', ind: s.id, key: s.alerts[0].key };
  const l = outs.find(o => o.plots.length);
  if(l) return { t: 'line', ind: l.id, a: l.plots[0].key, op: 'crossUp', lvl: 50, b: '' };
  return { t: 'vol', mult: 2 };
}
function ruleRowHtml(r, i, outs, n){
  const opt = (v, cur, txt) => '<option value="' + esc(v) + '"' + (String(v) === String(cur) ? ' selected' : '') + '>' + esc(txt) + '</option>';
  const indSel = (filter) => '<select name="ri' + i + '">' + outs.filter(filter).map(o => opt(o.id, r.ind, o.name)).join('') + '</select>';
  let f = '';
  if(r.t === 'price') f = '<select name="ro' + i + '">' + Object.keys(R_OPS).map(k => opt(k, r.op, R_OPS[k])).join('') + '</select><input type="number" step="any" name="rv' + i + '" value="' + (r.v != null ? r.v : '') + '" placeholder="Precio" required>';
  else if(r.t === 'sig'){
    const o = outs.find(x => x.id === r.ind) || outs.find(x => x.alerts.length);
    f = indSel(x => x.alerts.length) + '<select name="rk' + i + '">' + (o ? o.alerts.map(s => opt(s.key, r.key, s.name)).join('') : '') + '</select>';
  } else if(r.t === 'line'){
    const o = outs.find(x => x.id === r.ind) || outs.find(x => x.plots.length);
    const pl = o ? o.plots : [];
    f = indSel(x => x.plots.length) + '<select name="ra' + i + '">' + pl.map(p => opt(p.key, r.a, p.name)).join('') + '</select>' +
      '<select name="ro' + i + '">' + Object.keys(R_OPS).map(k => opt(k, r.op, R_OPS[k])).join('') + '</select>' +
      '<select name="rb' + i + '">' + opt('', r.b || '', 'un nivel…') + pl.filter(p => p.key !== r.a).map(p => opt(p.key, r.b, p.name)).join('') + '</select>' +
      (r.b ? '' : '<input type="number" step="any" name="rl' + i + '" value="' + (r.lvl != null ? r.lvl : '') + '" placeholder="Nivel" required>');
  } else if(r.t === 'vol') f = '<span class="gp-al-rtxt">mayor que</span><input type="number" step="0.1" min="1" name="rm' + i + '" value="' + (r.mult || 2) + '" required><span class="gp-al-rtxt">× la media de 20 velas</span>';
  return '<div class="gp-al-rule" data-ri="' + i + '"><select name="rt' + i + '">' + Object.keys(R_TYPES).filter(k => (k !== 'sig' || outs.some(o => o.alerts.length)) && (k !== 'line' || outs.some(o => o.plots.length))).map(k => opt(k, r.t, R_TYPES[k])).join('') + '</select>' + f +
    (n > 1 ? '<button type="button" class="gp-icon-btn" data-rdel="' + i + '" title="Quitar esta condición">✕</button>' : '') + '</div>';
}
function rulesFormHtml(f){
  const outs = outsOf(chartApp());
  if(!f.rules || !f.rules.length) f.rules = [defaultRule(outs)];
  const sameChart = f.sym === state.symbol;
  return '<div class="gp-al-rules">' + f.rules.map((r, i) => ruleRowHtml(r, i, outs, f.rules.length)).join('') + '</div>' +
    '<div class="gp-al-rbar">' + (f.rules.length > 1 ? '<label class="gp-al-f gp-al-join"><span>Unir con</span><select name="join"><option value="and"' + (f.join !== 'or' ? ' selected' : '') + '>Y (todas a la vez)</option><option value="or"' + (f.join === 'or' ? ' selected' : '') + '>O (cualquiera)</option></select></label>' : '') +
    (f.rules.length < 6 ? '<button type="button" class="gp-link" data-radd>+ Añadir condición</button>' : '') + '</div>' +
    '<p class="gp-muted gp-al-note">Se revisa al <b>cierre de cada vela de ' + esc(A.tfLabel ? A.tfLabel(f.tf || state.tf) : (f.tf || state.tf)) + '</b> (sin repintado). En la página avisa mientras <b>' + esc(A.shortLabel(f.sym)) +
    '</b> esté abierto en esa temporalidad; con Telegram, siempre.' + (sameChart ? '' : ' <b>Ahora no es el gráfico abierto.</b>') +
    (outs.length ? '' : ' Agrega indicadores al gráfico para usar sus señales y líneas.') + '</p>';
}
function readRules(fd, n){
  const out = [];
  for(let i = 0; i < n; i++){
    const t = fd.get('rt' + i); if(!t) continue;
    const prev = (editing && editing.rules && editing.rules[i]) || {};
    const r = { t };
    if(t !== prev.t){ // cambio de tipo: valores por defecto de ese tipo
      const outs = outsOf(chartApp());
      if(t === 'price'){ r.op = 'above'; const cp = curPriceOf(editing.sym); r.v = cp != null ? +(+cp).toPrecision(8) : ''; }
      else if(t === 'sig'){ const o = outs.find(x => x.alerts.length); if(o){ r.ind = o.id; r.key = o.alerts[0].key; } }
      else if(t === 'line'){ const o = outs.find(x => x.plots.length); if(o){ r.ind = o.id; r.a = o.plots[0].key; } r.op = 'crossUp'; r.b = ''; r.lvl = 50; }
      else r.mult = 2;
      out.push(r); continue;
    }
    if(t === 'price'){ r.op = fd.get('ro' + i) || 'above'; r.v = parseFloat(fd.get('rv' + i)); }
    else if(t === 'sig'){ r.ind = fd.get('ri' + i); r.key = fd.get('rk' + i); if(r.ind !== prev.ind){ const o = outsOf(chartApp()).find(x => x.id === r.ind); r.key = o && o.alerts[0] ? o.alerts[0].key : ''; } }
    else if(t === 'line'){ r.ind = fd.get('ri' + i); r.a = fd.get('ra' + i); r.op = fd.get('ro' + i) || 'crossUp'; r.b = fd.get('rb' + i) || ''; r.lvl = fd.has('rl' + i) ? parseFloat(fd.get('rl' + i)) : (prev.lvl != null ? prev.lvl : 50);
      if(r.ind !== prev.ind){ const o = outsOf(chartApp()).find(x => x.id === r.ind); r.a = o && o.plots[0] ? o.plots[0].key : ''; r.b = ''; } }
    else if(t === 'vol') r.mult = parseFloat(fd.get('rm' + i)) || 2;
    out.push(r);
  }
  return out;
}
function rulesValid(o){
  if(!o.rules || !o.rules.length) return 'Agrega al menos una condición.';
  for(const r of o.rules){
    if(r.t === 'price' && !isFinite(r.v)) return 'Escribe un precio válido.';
    if(r.t === 'sig' && (!r.ind || !r.key)) return 'Elige el indicador y su señal.';
    if(r.t === 'line' && (!r.ind || !r.a || (!r.b && !isFinite(r.lvl)))) return 'Completa la línea del indicador y el nivel.';
    if(r.t === 'vol' && !(r.mult >= 1)) return 'El volumen debe ser al menos 1× su media.';
  }
  return '';
}
/* --- revision de precios --- */
const last = {};        // sym -> ultimo precio visto
const armed = {};       // id -> se puede volver a disparar (alertas "cada vez")
const lastHit = {};     // id -> hora del ultimo aviso en esta pestana (limite de 1 por minuto)
let unsubs = [], leader = !navigator.locks, subKey = '';
function resubscribe(){
  const syms = [...new Set(alerts.filter(a => a.on && a.cond !== 'rule').map(a => a.sym))].sort(), key = syms.join(',');
  if(key === subKey) return; subKey = key;
  unsubs.forEach(f => { try { f(); } catch(e){} }); unsubs = [];
  if(!leader) return;
  const byEx = {};
  syms.forEach(id => { const p = A.parseSymbolId(id); if(p) (byEx[p.ex] = byEx[p.ex] || []).push(p.sym); });
  Object.keys(byEx).forEach(ex => {
    try { unsubs.push(A.subscribe(ex, byEx[ex], t => { const id = ex + ':' + t.sym; const real = alerts.find(a => A.parseSymbolId(a.sym) && A.parseSymbolId(a.sym).ex === ex && A.parseSymbolId(a.sym).sym === t.sym); onPrice(real ? real.sym : id, +t.price); })); } catch(e){}
  });
}
function check(a, prev, cur){
  const now = Date.now() / 1000;
  switch(a.cond){
    case 'crossUp': return prev != null && prev < a.p1 && cur >= a.p1;
    case 'crossDown': return prev != null && prev > a.p1 && cur <= a.p1;
    case 'cross': return prev != null && ((prev < a.p1 && cur >= a.p1) || (prev > a.p1 && cur <= a.p1));
    case 'above': return cur > a.p1;
    case 'below': return cur < a.p1;
    case 'enter': { const lo = Math.min(a.p1, a.p2), hi = Math.max(a.p1, a.p2), inn = v => v >= lo && v <= hi; return prev != null && !inn(prev) && inn(cur); }
    case 'exit': { const lo = Math.min(a.p1, a.p2), hi = Math.max(a.p1, a.p2), inn = v => v >= lo && v <= hi; return prev != null && inn(prev) && !inn(cur); }
    case 'pctUp': return cur >= a.base * (1 + a.p1 / 100);
    case 'pctDown': return cur <= a.base * (1 - a.p1 / 100);
    case 'line': { const d = drawingOf(a); if(!d){ a.on = false; a.gone = true; saveAlerts(); notify('alert', A.shortLabel(a.sym) + ': la alerta se apagó', 'El dibujo de la alerta ya no existe.', { sym: a.sym }); return false; }
      const L = linePrice(d, now); if(L == null || prev == null) return false; return (prev < L && cur >= L) || (prev > L && cur <= L); }
  }
  return false;
}
const LEVEL_T = ['above', 'below', 'pctUp', 'pctDown'];
function onPrice(sym, cur){
  if(!isFinite(cur)) return;
  const prev = last[sym]; last[sym] = cur;
  alerts.forEach(a => {
    if(!a.on || a.sym !== sym || a.cond === 'rule') return;
    const hit = check(a, prev, cur);
    if(LEVEL_T.includes(a.cond) && !hit){ armed[a.id] = true; return; } // "mayor que" vuelve a avisar solo despues de dejar de cumplirse
    if(!hit) return;
    if(LEVEL_T.includes(a.cond) && armed[a.id] === false) return;
    if(a.freq === 'every' && lastHit[a.id] && Date.now() - lastHit[a.id] < 60000) return; // maximo un aviso por minuto
    armed[a.id] = false;
    fire(a, cur);
  });
}
let audioCtx = null;
document.addEventListener('pointerdown', () => { if(!audioCtx && (window.AudioContext || window.webkitAudioContext)){ try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){} } }, { once: true, capture: true });
function beep(){
  if(!audioCtx) return;
  try { const t = audioCtx.currentTime; [0, 0.18].forEach((dt, i) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sine'; o.frequency.value = i ? 1046 : 784;
    g.gain.setValueAtTime(0.0001, t + dt); g.gain.exponentialRampToValueAtTime(0.25, t + dt + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.16); o.connect(g).connect(audioCtx.destination); o.start(t + dt); o.stop(t + dt + 0.18); }); } catch(e){}
}
function fire(a, price){
  a.fired = (a.fired || 0) + 1; a.lastFired = lastHit[a.id] = Date.now();
  if(a.freq !== 'every') a.on = false;
  const N = nube(); if(a.tg && N) N.disparo(a.id, price, a.cond === 'rule' ? a.lastBar : undefined); // Telegram sale de una; el servidor no la repite
  saveAlerts(); resubscribe();
  const title = '🔔 ' + A.shortLabel(a.sym) + ': ' + condText(a);
  const body = (a.msg ? a.msg + ' · ' : '') + 'Precio: ' + fmtP(price, a.sym) + (a.freq === 'every' ? '' : ' · La alerta quedó apagada (era de una vez).');
  notify('alert', title, body, { sym: a.sym, aid: a.id, price });
  A.toast(title + ' · ' + fmtP(price, a.sym), 9000);
  if(a.sound !== false) beep();
  if('Notification' in window && Notification.permission === 'granted'){ try { new Notification('Gráfico Pro · ' + A.shortLabel(a.sym), { body: condText(a) + ' · ' + fmtP(price, a.sym) + (a.msg ? '\n' + a.msg : ''), tag: a.id }); } catch(e){} }
  if(state.side === 'alertas' && panelShown()) renderAlerts();
}
// una sola pestana revisa las alertas (las demas esperan su turno): asi no suenan dos veces
if(navigator.locks){ navigator.locks.request('skc-gp-alertas', () => new Promise(() => { leader = true; subKey = ''; resubscribe(); })).catch(() => { leader = true; resubscribe(); }); }
window.addEventListener('storage', e => { if(e.key === AKEY) recargaAlertas();
  if(e.key === NKEY){ try { notifs = JSON.parse(e.newValue || '[]') || []; } catch(_){} paintBadges(); if(state.side === 'notif' && panelShown()) renderNotifs(); } });

/* --- interfaz de alertas --- */
let aTab = 'list', editing = null; // editing: alerta en el formulario (nueva o existente)
function alertRow(a){
  const st = a.on ? 'Activa' : a.gone ? 'Sin dibujo' : a.fired ? 'Disparada' : 'Pausada';
  const base = A.baseOf(a.sym), p = A.parseSymbolId(a.sym);
  return '<div class="gp-al-row' + (a.on ? '' : ' is-off') + '" data-aid="' + a.id + '"><span class="gp-w-logo">' + A.coinLogo(base, 'gp-logo-sm') + A.exLogo(p.ex, 'gp-w-exbadge') + '</span>' +
    '<div class="gp-al-txt"><b>' + esc(A.shortLabel(a.sym)) + ' <small>' + esc(A.exLabel(p.ex)) + '</small></b><span>' + esc(condText(a)) + '</span>' + (a.msg ? '<em>' + esc(a.msg) + '</em>' : '') +
    '<small class="gp-al-st">' + st + (a.freq === 'every' ? ' · cada vez' : ' · una vez') + (a.fired ? ' · avisó ' + a.fired + (a.fired === 1 ? ' vez' : ' veces') + ' (última ' + fmtWhen(a.lastFired) + ')' : '') + (a.tg ? (nube() && nube().sinPrecio().includes(a.id) ? ' · <i class="gp-al-mal">Telegram: no hay precio de este par con la página cerrada</i>' : ' · <i class="gp-al-si">Telegram</i>') : '') + '</small></div>' +
    '<label class="gp-switch" title="' + (a.on ? 'Pausar' : 'Activar') + '"><input type="checkbox" data-aon' + (a.on ? ' checked' : '') + (a.gone ? ' disabled' : '') + '><i></i></label>' +
    '<button type="button" class="gp-icon-btn" data-aedit title="Editar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg></button>' +
    '<button type="button" class="gp-icon-btn" data-adel title="Eliminar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></div>';
}
function curPriceOf(sym){ return sym === state.symbol ? A.lastPrice() : last[sym] != null ? last[sym] : null; }
function formHtml(f){
  const p = A.parseSymbolId(f.sym), base = A.baseOf(f.sym), cp = curPriceOf(f.sym);
  const two = f.cond === 'enter' || f.cond === 'exit', pct = f.cond === 'pctUp' || f.cond === 'pctDown', line = f.cond === 'line';
  const condOpts = Object.keys(COND).filter(k => k !== 'line' || f.did).map(k => '<option value="' + k + '"' + (k === f.cond ? ' selected' : '') + '>' + COND[k] + '</option>').join('');
  return '<form class="gp-al-form" id="gpAlertForm" autocomplete="off">' +
    '<div class="gp-al-sym"><span class="gp-w-logo">' + A.coinLogo(base, 'gp-logo-sm') + A.exLogo(p.ex, 'gp-w-exbadge') + '</span><b>' + esc(A.shortLabel(f.sym)) + '</b><small>' + esc(A.exLabel(p.ex)) + '</small>' +
      (f.did ? '' : '<button type="button" class="gp-set-reset" data-achsym>Cambiar</button>') + '</div>' +
    '<label class="gp-al-f"><span>Condición</span><select name="cond">' + condOpts + '</select></label>' +
    (f.cond === 'rule' ? rulesFormHtml(f) : line ? '<p class="gp-muted gp-al-note">Avisa cuando el precio cruce <b>' + esc(f.dname || 'el dibujo') + '</b>. Si mueves el dibujo, la alerta lo sigue.</p>'
      : '<label class="gp-al-f"><span>' + (two ? 'Desde' : pct ? 'Porcentaje (%)' : 'Precio') + '</span><input type="number" step="any" inputmode="decimal" name="p1" value="' + (f.p1 != null ? f.p1 : '') + '" required></label>' +
        (two ? '<label class="gp-al-f"><span>Hasta</span><input type="number" step="any" inputmode="decimal" name="p2" value="' + (f.p2 != null ? f.p2 : '') + '" required></label>' : '')) +
    (cp != null && !pct && !line && f.cond !== 'rule' ? '<p class="gp-muted gp-al-note">Precio actual: <button type="button" class="gp-link" data-ause="' + cp + '">' + esc(fmtP(cp, f.sym)) + '</button></p>' : '') +
    (pct ? '<p class="gp-muted gp-al-note">Se mide desde el precio al crearla' + (cp != null ? ' (' + esc(fmtP(cp, f.sym)) + ')' : '') + '.</p>' : '') +
    '<label class="gp-al-f"><span>Frecuencia</span><select name="freq"><option value="once"' + (f.freq !== 'every' ? ' selected' : '') + '>Una sola vez (después se apaga)</option><option value="every"' + (f.freq === 'every' ? ' selected' : '') + '>Cada vez (máx. 1 aviso por minuto)</option></select></label>' + tgHtml(f) +
    '<label class="gp-al-f"><span>Mensaje</span><input type="text" name="msg" maxlength="120" value="' + esc(f.msg || '') + '" placeholder="Opcional (ej.: revisar entrada)"></label>' +
    '<label class="gp-set-check"><span><input type="checkbox" name="sound"' + (f.sound !== false ? ' checked' : '') + '> Sonido</span></label>' +
    '<label class="gp-set-check"><span><input type="checkbox" name="sysn"' + ('Notification' in window && Notification.permission === 'granted' ? ' checked' : '') + '> Aviso del sistema (notificación del aparato)</span></label>' +
    '<p class="gp-al-err" id="gpAlertErr" hidden></p>' +
    '<div class="gp-al-btns"><button type="button" class="gp-set-reset" data-acancel>Cancelar</button><button type="submit" class="gp-primary">' + (f.id ? 'Guardar' : 'Crear alerta') + '</button></div></form>';
}
function renderAlerts(){
  const body = $('#gpAlertBody'); if(!body) return;
  $('#gpAlertTabs').querySelectorAll('[data-atab]').forEach(b => b.classList.toggle('is-on', b.dataset.atab === aTab));
  { const f = $('#gpAlertFoot'); if(f) f.innerHTML = 'Con Gráfico Pro abierto avisan aquí. Las que marques con <b>Telegram</b> avisan también con la página cerrada.'; }
  if(editing){ body.innerHTML = formHtml(editing); return; }
  if(aTab === 'log'){
    const L = notifs.filter(n => n.kind === 'alert');
    body.innerHTML = L.length ? L.map(notifRow).join('') : '<p class="gp-sp-empty">Todavía no se ha disparado ninguna alerta.</p>';
    return;
  }
  const mine = alerts.slice().sort((a, b) => (b.on - a.on) || (b.created - a.created));
  body.innerHTML = tgFila() + (mine.length ? mine.map(alertRow).join('') :
    '<div class="gp-sp-empty"><p>No tienes alertas.</p><button type="button" class="gp-primary" data-anew>+ Crear alerta de ' + esc(A.shortLabel(state.symbol)) + '</button>' +
    '<p class="gp-muted">También ' + (TOUCH ? 'manteniendo presionada' : 'con clic derecho en') + ' una línea horizontal o de tendencia, el gráfico o una fila de tu lista.</p></div>');
}
function newAlert(sym, preset){
  sym = A.parseSymbolId(sym) ? sym : state.symbol;
  const cp = curPriceOf(sym);
  editing = Object.assign({ sym, cond: 'cross', p1: cp != null ? +(+cp).toPrecision(8) : null, freq: 'once', sound: true, tg: state.alTg !== false }, preset || {});
  aTab = 'list';
  if(state.side !== 'alertas' || !panelShown()) setSide('alertas', false); else renderAlerts();
  setTimeout(() => { const i = document.querySelector('#gpAlertForm [name="p1"]'); if(i){ i.focus(); i.select(); } }, 60);
}
function readForm(){
  const f = $('#gpAlertForm'), fd = new FormData(f);
  const o = Object.assign({}, editing, { cond: fd.get('cond'), freq: fd.get('freq'), msg: String(fd.get('msg') || '').trim(), sound: fd.get('sound') != null });
  { const c = f.querySelector('[name="tg"]'); if(c && !c.disabled) o.tg = c.checked; }
  if(fd.has('p1')) o.p1 = parseFloat(fd.get('p1'));
  if(fd.has('p2')) o.p2 = parseFloat(fd.get('p2'));
  if(o.cond === 'rule'){ o.rules = readRules(fd, (editing && editing.rules || []).length); o.join = fd.get('join') === 'or' ? 'or' : 'and'; if(!o.tf) o.tf = state.tf; }
  return { o, sysn: fd.get('sysn') != null };
}
$('#gpAlertBody').addEventListener('change', e => {
  if(editing && /^r[tiako]\d+$/.test(e.target.name || '')){ editing = readForm().o; renderAlerts(); return; }
  if(e.target.name === 'cond' && editing){ const { o } = readForm(); editing = o; if((o.cond === 'enter' || o.cond === 'exit') && o.p2 == null){ const cp = curPriceOf(o.sym); if(cp != null){ editing.p1 = +(cp * 0.99).toPrecision(8); editing.p2 = +(cp * 1.01).toPrecision(8); } }
    if((o.cond === 'pctUp' || o.cond === 'pctDown') && !(o.p1 > 0 && o.p1 < 100)) editing.p1 = 5; renderAlerts(); return; }
  if(e.target.name === 'tg'){ const t = nube() && nube().tg(), q = document.querySelector('.gp-al-perm');
    if(e.target.checked && t && !t.si){ if(!q) $('#gpAlTg').insertAdjacentHTML('beforeend', TG_PREGUNTA); } else { if(q) q.remove(); state.alTg = e.target.checked; A.saveState(); } return; }
  if(e.target.closest('[data-tgon]')){ const c = e.target; c.disabled = true; ponPermiso(c.checked).then(ok => { if(ok) A.toast(nube().tg().si ? 'Listo: las alertas que marques con Telegram te llegan aunque cierres la página.' : 'Apagado: no te escribimos por Telegram.'); renderAlerts(); }); return; }
  const on = e.target.closest('[data-aon]');
  if(on){ const a = alerts.find(x => x.id === on.closest('[data-aid]').dataset.aid); if(!a) return;
    a.on = on.checked; if(a.on && (a.cond === 'pctUp' || a.cond === 'pctDown')){ const cp = curPriceOf(a.sym); if(cp != null) a.base = cp; }
    delete armed[a.id]; delete lastHit[a.id]; if(a.on && a.tg){ a.ref = curPriceOf(a.sym); a.refT = Date.now(); a.created = Date.now(); } saveAlerts(); resubscribe(); renderAlerts(); }
});
$('#gpAlertBody').addEventListener('click', e => {
  const sn = e.target.closest('[data-tgsi],[data-tgno]');
  if(sn){ const si = sn.hasAttribute('data-tgsi'), c = $('#gpAlertForm [name="tg"]'); sn.parentNode.querySelectorAll('button').forEach(b => { b.disabled = true; });
    ponPermiso(si).then(ok => { const q = document.querySelector('.gp-al-perm'); if(q) q.remove(); const c2 = $('#gpAlertForm [name="tg"]') || c; if(c2) c2.checked = ok && si; state.alTg = ok && si; A.saveState(); }); return; }
  const pr = e.target.closest('[data-tgprueba]');
  if(pr){ pr.disabled = true; nube().prueba().then(r => A.toast(r.ok ? 'Te mandé un mensaje de prueba por Telegram.' : r.error === 'espera' ? 'Ya te mandé una prueba. Espera un minuto para pedir otra.' : 'Telegram no contestó. Intenta en un rato.')).catch(() => A.toast('No se pudo enviar la prueba. Intenta en un rato.')).finally(() => { pr.disabled = false; }); return; }
  if(e.target.closest('[data-anew]')){ newAlert(state.symbol); return; }
  if(e.target.closest('[data-acancel]')){ editing = null; renderAlerts(); return; }
  if(e.target.closest('[data-radd]') && editing){ const o = readForm().o; o.rules = (o.rules || []).concat([defaultRule(outsOf(chartApp()))]); editing = o; renderAlerts(); return; }
  const rd = e.target.closest('[data-rdel]'); if(rd && editing){ const o = readForm().o; o.rules.splice(+rd.dataset.rdel, 1); editing = o; renderAlerts(); return; }
  const use = e.target.closest('[data-ause]'); if(use){ const i = $('#gpAlertForm [name="p1"]'); if(i) i.value = use.dataset.ause; return; }
  if(e.target.closest('[data-achsym]')){ const keep = readForm().o; A.pickSymbol(id => { editing = Object.assign(keep, { sym: id }); const cp = curPriceOf(id); if(cp != null && keep.cond !== 'pctUp' && keep.cond !== 'pctDown') editing.p1 = +(+cp).toPrecision(8); renderAlerts(); }); return; }
  const row = e.target.closest('[data-aid]'); if(!row) return;
  const a = alerts.find(x => x.id === row.dataset.aid); if(!a) return;
  if(e.target.closest('[data-adel]')){ alerts = alerts.filter(x => x !== a); saveAlerts(); resubscribe(); renderAlerts(); A.toast('Alerta eliminada.'); return; }
  if(e.target.closest('[data-aedit]')){ editing = JSON.parse(JSON.stringify(a)); renderAlerts(); return; }
  if(e.target.closest('.gp-switch')) return;
  if(a.sym !== state.symbol) A.openSymbol(a.sym);
});
$('#gpAlertBody').addEventListener('click', e => { const r = e.target.closest('[data-nid]'); if(r){ const n = notifs.find(x => x.id === r.dataset.nid); if(n){ n.read = true; saveN(); paintBadges(); if(n.sym && n.sym !== state.symbol) A.openSymbol(n.sym); } } });
$('#gpAlertBody').addEventListener('submit', e => {
  e.preventDefault();
  const { o, sysn } = readForm(), err = $('#gpAlertErr');
  const bad = m => { err.textContent = m; err.hidden = false; };
  if(o.cond === 'rule'){ const m = rulesValid(o); if(m) return bad(m); const outs = outsOf(chartApp()); o.names = o.rules.map(r => ruleText(r, outs)); const bs = A.reales.bars();
    if(!o.id && o.sym === state.symbol && bs && bs.length > 2) o.lastBar = bs[bs.length - 2].time; } // no avisa por la vela ya cerrada al crearla
  else if(o.cond !== 'line'){
    if(!isFinite(o.p1)) return bad('Escribe un ' + (o.cond.startsWith('pct') ? 'porcentaje' : 'precio') + ' válido.');
    if(o.cond.startsWith('pct') && !(o.p1 > 0 && o.p1 < 1000)) return bad('El porcentaje debe ser mayor que 0.');
    if((o.cond === 'enter' || o.cond === 'exit') && (!isFinite(o.p2) || o.p2 === o.p1)) return bad('El rango necesita dos precios distintos.');
  }
  if(o.cond.startsWith('pct')){ const cp = curPriceOf(o.sym); if(cp == null) return bad('Todavía no hay precio de ' + A.shortLabel(o.sym) + ' para medir el %. Espera unos segundos.'); if(!o.id || o.base == null) o.base = cp; }
  const isNew = !o.id;
  if(isNew){ o.id = uid(); o.created = Date.now(); }
  if(o.tg && (!nube() || !nube().tg().si || noTg(o))) o.tg = false;
  if(o.tg){ const cp = curPriceOf(o.sym); o.ref = cp; o.refT = o.created = Date.now(); }
  o.on = true; delete o.gone; delete armed[o.id]; delete lastHit[o.id];
  alerts = alerts.filter(x => x.id !== o.id).concat(o);
  editing = null; saveAlerts(); resubscribe(); renderAlerts();
  A.toast((isNew ? 'Alerta creada: ' : 'Alerta guardada: ') + A.shortLabel(o.sym) + ' · ' + condText(o) + (o.tg ? '. Te avisa aquí y por Telegram.' : '. Avisa mientras Gráfico Pro esté abierto.'), 6000);
  if(sysn) askPerm();
});
$('#gpAlertAdd').addEventListener('click', () => newAlert(state.symbol));
$('#gpAlertTabs').addEventListener('click', e => { const b = e.target.closest('[data-atab]'); if(!b) return; aTab = b.dataset.atab; editing = null; renderAlerts(); });

/* ============================== arbol de objetos ============================== */
state.treeMode = state.treeMode === 'type' ? 'type' : 'order';
const TYPE_SEC = {};
(A.toolGroups() || []).forEach(g => (g.sections || [{ name: g.name, tools: g.tools }]).forEach(s => s.tools.forEach(t => { TYPE_SEC[t] = s.name || g.name || 'Otros'; })));
let treeAnchor = null, treeRaf = 0, dragId = null, collapsed = new Set();
const SV = inner => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
const TI = {
  eye: SV('<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: SV('<path d="M3 3l18 18"/><path d="M10.6 6.1A9.7 9.7 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6C3.9 8.4 2 12 2 12s4 6 10 6a9.6 9.6 0 0 0 4.4-1"/>'),
  lock: SV('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  unlock: SV('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>'),
};
function treeName(d){ return d.name || A.toolLabel(d.type).replace(/ \(.*\)$/, ''); }
function treeRow(d, selIds){
  const on = selIds.has(d.id);
  return '<div class="gp-tr-row' + (on ? ' is-sel' : '') + (d.hidden ? ' is-hidden' : '') + '" role="treeitem" aria-selected="' + on + '" data-did="' + d.id + '"' + (state.treeMode === 'order' ? ' draggable="true"' : '') + '>' +
    '<span class="gp-tr-ic">' + A.toolIcon(d.type) + '</span><span class="gp-tr-name" title="' + esc(A.toolLabel(d.type)) + '">' + esc(treeName(d)) + '</span>' +
    '<button type="button" class="gp-tr-btn' + (d.hidden ? ' is-on' : '') + '" data-tvis title="' + (d.hidden ? 'Mostrar' : 'Ocultar') + '">' + (d.hidden ? TI.eyeOff : TI.eye) + '</button>' +
    '<button type="button" class="gp-tr-btn' + (d.locked ? ' is-on' : '') + '" data-tlock title="' + (d.locked ? 'Desbloquear' : 'Bloquear') + '">' + (d.locked ? TI.lock : TI.unlock) + '</button></div>';
}
function renderTree(){
  const box = $('#gpTree'), tools = $('#gpTreeTools'); if(!box || !draw()) return;
  if(box.querySelector('.gp-tr-rename')) return; // renombrando: no se repinta encima
  const all = draw().all(), selIds = new Set(draw().selected().map(d => d.id));
  const front = all.slice().reverse(); // arriba = al frente (como TradingView)
  const n = selIds.size;
  tools.innerHTML = '<span class="gp-tr-count">' + all.length + (all.length === 1 ? ' dibujo' : ' dibujos') + ' en ' + esc(A.shortLabel(state.symbol)) + (n ? ' · <b>' + n + ' seleccionado' + (n > 1 ? 's' : '') + '</b>' : '') + '</span>' +
    (all.length ? '<span class="gp-tr-acts">' +
      '<button type="button" class="gp-icon-btn" data-tract="all" title="Seleccionar todos">' + SV('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>') + '</button>' +
      (n ? '<button type="button" class="gp-icon-btn" data-tract="up" title="Traer adelante">' + SV('<path d="M12 19V5M6 11l6-6 6 6"/>') + '</button>' +
        '<button type="button" class="gp-icon-btn" data-tract="down" title="Enviar atrás">' + SV('<path d="M12 5v14M6 13l6 6 6-6"/>') + '</button>' +
        '<button type="button" class="gp-icon-btn" data-tract="clone" title="Duplicar">' + SV('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>') + '</button>' +
        '<button type="button" class="gp-icon-btn" data-tract="del" title="Eliminar seleccionados">' + SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>') + '</button>' : '') + '</span>' : '');
  if(!all.length){ box.innerHTML = '<p class="gp-sp-empty">No hay dibujos en este par. Usa la barra de herramientas de la izquierda: aquí aparecen solos.</p>'; return; }
  if(state.treeMode === 'type'){
    const groups = {};
    front.forEach(d => { const k = TYPE_SEC[d.type] || 'Otros'; (groups[k] = groups[k] || []).push(d); });
    box.innerHTML = Object.keys(groups).map(k => '<div class="gp-tr-grp' + (collapsed.has(k) ? ' is-col' : '') + '" role="group"><button type="button" class="gp-tr-gh" data-tgrp="' + esc(k) + '" aria-expanded="' + !collapsed.has(k) + '"><i></i>' + esc(k) + '<small>' + groups[k].length + '</small></button>' +
      (collapsed.has(k) ? '' : groups[k].map(d => treeRow(d, selIds)).join('')) + '</div>').join('');
  } else box.innerHTML = front.map(d => treeRow(d, selIds)).join('');
  const s = box.querySelector('.gp-tr-row.is-sel'); if(s && treeAnchor == null) s.scrollIntoView({ block: 'nearest' });
}
function refreshTree(){ if(state.side !== 'arbol' || !panelShown() || treeRaf) return; treeRaf = requestAnimationFrame(() => { treeRaf = 0; renderTree(); }); }
$('#gpTreeMode').addEventListener('click', () => { state.treeMode = state.treeMode === 'type' ? 'order' : 'type'; A.saveState(); renderTree(); A.toast(state.treeMode === 'type' ? 'Árbol agrupado por tipo de herramienta.' : 'Árbol en orden visual (arriba = al frente).', 2500); });
$('#gpTree').addEventListener('click', e => {
  const D = draw(); if(!D) return;
  const g = e.target.closest('[data-tgrp]'); if(g){ const k = g.dataset.tgrp; if(collapsed.has(k)) collapsed.delete(k); else collapsed.add(k); renderTree(); return; }
  const row = e.target.closest('[data-did]'); if(!row) return;
  const id = row.dataset.did, d = D.get(id); if(!d) return;
  if(e.target.closest('[data-tvis]')){ D.update([id], x => { if(x.hidden) delete x.hidden; else x.hidden = true; }); return; }
  if(e.target.closest('[data-tlock]')){ D.update([id], x => { if(x.locked) delete x.locked; else x.locked = true; }); return; }
  const cur = D.selected().map(x => x.id);
  if(e.shiftKey && treeAnchor){
    const order = [...$('#gpTree').querySelectorAll('[data-did]')].map(r => r.dataset.did), a = order.indexOf(treeAnchor), b = order.indexOf(id);
    if(a >= 0 && b >= 0){ D.select(order.slice(Math.min(a, b), Math.max(a, b) + 1)); return; }
  }
  if(e.ctrlKey || e.metaKey){ D.select(cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id)); treeAnchor = id; return; }
  treeAnchor = id; D.select([id]);
});
$('#gpTree').addEventListener('dblclick', e => {
  const nm = e.target.closest('.gp-tr-name'); if(!nm) return;
  const row = nm.closest('[data-did]'), D = draw(), d = D && D.get(row.dataset.did); if(!d) return;
  const inp = document.createElement('input'); inp.className = 'gp-tr-rename'; inp.value = d.name || ''; inp.placeholder = A.toolLabel(d.type); inp.maxLength = 80;
  nm.replaceWith(inp); inp.focus(); inp.select();
  let done = false;
  const commit = ok => { if(done) return; done = true; const v = inp.value.trim(); inp.remove(); if(ok && v !== (d.name || '')) D.update([d.id], x => { if(v) x.name = v; else delete x.name; }); else renderTree(); };
  inp.addEventListener('keydown', ev => { ev.stopPropagation(); if(ev.key === 'Enter') commit(true); if(ev.key === 'Escape') commit(false); });
  inp.addEventListener('blur', () => commit(true));
});
$('#gpTreeTools').addEventListener('click', e => {
  const b = e.target.closest('[data-tract]'), D = draw(); if(!b || !D) return;
  const a = b.dataset.tract;
  if(a === 'all') D.select(D.all().map(d => d.id));
  else if(a === 'up') D.order('up');
  else if(a === 'down') D.order('down');
  else if(a === 'clone') D.clone();
  else if(a === 'del') D.deleteSelected();
  renderTree();
});
// arrastrar para cambiar el orden visual (vista en orden)
const tree = $('#gpTree');
tree.addEventListener('dragstart', e => { const r = e.target.closest('[data-did]'); if(!r) return; dragId = r.dataset.did; r.classList.add('is-drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch(_){} });
tree.addEventListener('dragover', e => { if(!dragId) return; const r = e.target.closest('[data-did]'); if(!r) return; e.preventDefault(); const b = r.getBoundingClientRect();
  tree.querySelectorAll('.drop-before,.drop-after').forEach(x => x.classList.remove('drop-before', 'drop-after')); r.classList.add(e.clientY < b.top + b.height / 2 ? 'drop-before' : 'drop-after'); });
tree.addEventListener('drop', e => {
  if(!dragId) return; e.preventDefault();
  const r = e.target.closest('[data-did]'), D = draw(), id = dragId; dragId = null;
  if(r && D && r.dataset.did !== id){
    const arr = D.all(), b = r.getBoundingClientRect(), before = e.clientY < b.top + b.height / 2;
    // la lista esta al reves (arriba = ultimo del arreglo): "antes" en la lista = mas al frente
    const ti = arr.findIndex(d => d.id === r.dataset.did), fi = arr.findIndex(d => d.id === id);
    let k = before ? ti + 1 : ti; if(fi < k) k--;
    D.moveTo(id, k);
  }
  tree.querySelectorAll('.drop-before,.drop-after,.is-drag').forEach(x => x.classList.remove('drop-before', 'drop-after', 'is-drag'));
});
tree.addEventListener('dragend', () => { dragId = null; tree.querySelectorAll('.drop-before,.drop-after,.is-drag').forEach(x => x.classList.remove('drop-before', 'drop-after', 'is-drag')); });

/* ============================== al cambiar de par / temporalidad ============================== */
let lastSym = state.symbol;
function onSymbol(){ if(state.symbol !== lastSym){ lastSym = state.symbol; treeAnchor = null;  if(window.GPOperaciones) window.GPOperaciones.onSymbol(); } refreshTree(); A.setAlertLines && A.setAlertLines(alerts.filter(a => a.on && a.sym === state.symbol && a.cond !== 'rule')); if(state.side === 'noticias') onShow('noticias'); }

window.GPPanel = {
  setSide: k => setSide(k, false), toggleSide, shown: () => panelShown(), notify, newAlert,
  alertFromDrawing(d, dk){
    if(A.visita){ A.toast('Para poner alertas, primero copia este gráfico al tuyo.'); return; }
    if(!d || !LINE_T.includes(d.type)){ A.toast('Las alertas de dibujo funcionan con líneas horizontales y de tendencia, rayos y líneas extendidas.'); return; }
    newAlert(state.symbol, { cond: 'line', did: d.id, dk: dk && /@p\d:/.test(dk) ? dk : undefined, dname: d.name || A.toolLabel(d.type).replace(/ \(.*\)$/, '') + (d.type === 'hline' ? ' ' + A.fmtPx(d.points[0].p, state.symbol) : '') });
  },
  alertAtPrice(p){ newAlert(state.symbol, { cond: 'cross', p1: +(+p).toPrecision(8) }); },
  refreshTree, onSymbol, alerts: () => alerts, notifs: () => notifs, recargaAlertas, completaAlertas,
  _debug: { onPrice, linePrice, check, ruleHit, checkRules, rulesText, leader: () => leader, subs: () => subKey },
};
paintBadges(); resubscribe(); pintaLineas();
/* cuenta.js carga despues: cuando sabe de Telegram, se repinta la fila (y solo esa parte del formulario, para no perder lo escrito) */
window.addEventListener('load', () => { const N = nube(); if(!N) return;
  N.on(() => { if(state.side !== 'alertas' || !panelShown()) return; if(!editing){ if(aTab === 'list') renderAlerts(); return; } const c = $('#gpAlTg'); if(c && !c.querySelector('.gp-al-perm')) c.outerHTML = tgHtml(readForm().o); });
  document.addEventListener('visibilitychange', () => { const t = N.tg(); if(!document.hidden && t.estado === 'ok' && !t.chat && state.side === 'alertas') N.relee().catch(() => {}); }); }); // volvio de conectar su Telegram
if(panelShown()) onShow(state.side);
})();
