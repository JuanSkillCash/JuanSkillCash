/* Grafico Pro - la camara (dic-2026, pedido de Juan): descargar o copiar la imagen, y compartir el grafico con un enlace que lleva los
   dibujos y los indicadores. Tambien abre los graficos que otra persona compartio.
   - Con sesion el enlace es corto (?g=<id>, lo guarda workers/grafico); sin sesion el grafico viaja comprimido dentro del enlace (#g=...).
   - NUNCA se comparte lo privado: ni el tamano de la cuenta de una caja de operacion (style.pos), ni imagenes, ni alertas, ni operaciones.
   - Lo que llega de un enlace lo pudo escribir cualquiera: limpia() solo deja pasar piezas conocidas (tipos, numeros, colores). */
(function(){
'use strict';
const A = window.GPApp; if(!A) return; // tambien en los paneles del multigrafico: cada uno comparte lo suyo
const $ = s => document.querySelector(s), esc = A.escapeHtml, state = A.state, I = window.GPIndicadores;
const BASE = 'https://juanskillcash.com/herramientas/grafico-pro', API = window.GP_GRAFICO_API || 'https://skillcash-grafico.juanchodigital86.workers.dev';

/* ---- limpiar lo que llega ---- */
const num = (v, a, b) => { const n = +v; return v == null || !isFinite(n) ? null : Math.min(b, Math.max(a, n)); };
function limpiaObj(o, hondo){ // estilos: numeros, si/no, colores y palabras cortas sin simbolos
  const r = {}; if(!o || typeof o !== 'object' || Array.isArray(o)) return r;
  Object.keys(o).slice(0, 80).forEach(k => {
    if(!/^[\w.:-]{1,40}$/.test(k) || k === '__proto__' || k === 'constructor' || k === 'prototype') return; const v = o[k];
    if(typeof v === 'number' && isFinite(v)) r[k] = v; else if(typeof v === 'boolean') r[k] = v;
    else if(typeof v === 'string'){ if(I.COLOR_OK(v) || /^[\w .,:%+-]{0,40}$/.test(v)) r[k] = v; }
    else if(Array.isArray(v)){ if(hondo > 0) r[k] = v.slice(0, 60).map(x => typeof x === 'object' && x ? limpiaObj(x, hondo - 1) : typeof x === 'string' ? (I.COLOR_OK(x) || /^[\w .,:%+-]{0,40}$/.test(x) ? x : null) : typeof x === 'number' && isFinite(x) || typeof x === 'boolean' ? x : null).filter(x => x !== null); }
    else if(v && typeof v === 'object' && hondo > 0) r[k] = limpiaObj(v, hondo - 1);
  });
  return r;
}
const texto = (s, n) => String(s).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').slice(0, n);
function limpiaDibujo(d, i){
  if(!d || typeof d !== 'object' || d.type === 'image' || !Array.isArray(d.points)) return null;
  const o = { v: 2, id: 'c' + i.toString(36) + Math.random().toString(36).slice(2, 7), type: String(d.type), points: d.points.slice(0, 3000).map(p => ({ t: num(p && p.t, 0, 1e11), p: num(p && p.p, -1e15, 1e15) })).filter(p => p.t != null && p.p != null) };
  if(d.text != null) o.text = texto(d.text, 2000); if(d.name != null) o.name = texto(d.name, 80).replace(/\n/g, ' ');
  if(d.style) o.style = limpiaObj(d.style, 3); if(o.style) delete o.style.pos;
  if(d.vis) o.vis = limpiaObj(d.vis, 2); if(d.pattern && typeof d.pattern === 'object') o.pattern = JSON.parse(JSON.stringify(d.pattern, (k, v) => typeof v === 'string' ? undefined : v));
  if(d.locked) o.locked = true;
  return window.GPDibujos.migrate(o);
}
function limpiaInd(x, i){
  if(!x || typeof x !== 'object') return null; const params = I.limpiaParams(x.type, x.params); if(!params) return null;
  const o = { id: 'c' + i + Math.random().toString(36).slice(2, 6), type: x.type, params }; if(x.hidden) o.hidden = true;
  if(x.style) o.style = limpiaObj(x.style, 3); if(x.vis) o.vis = limpiaObj(x.vis, 2); return o;
}
/* Renko y los que se le parecen: sus ajustes, solo los conocidos y dentro de sus limites. fix = el alto exacto que veia quien lo compartio */
function limpiaForma(tipo, f, s){
  const T = window.GPTipos, def = T.esForma(tipo) && T.DEFS[tipo], g = {}; if(!def || !f || typeof f !== 'object') return null;
  def.params.forEach(p => { const v = f[p.key]; if(v == null) return;
    if(p.key === 'fix'){ const n = num(v, 0, 1e15); if(n > 0) g.fix = { [s]: n }; } else if(p.type === 'bool') g[p.key] = v === true;
    else if(p.type === 'select'){ if(p.options.some(o => o[0] === v)) g[p.key] = v; } else { const n = num(v, p.min, p.max); if(n != null) g[p.key] = p.type === 'int' ? Math.round(n) : n; } });
  return { [tipo]: g };
}
function limpia(d){
  if(!d || typeof d !== 'object' || !A.parseSymbolId(d.s)) return null;
  const tf = String(d.tf || ''), o = { s: A.parseSymbolId(d.s).id, tf: /^[1-9]\d{0,2}[smhdw]$|^1M$/.test(tf) ? tf : '1h', type: window.GPTipos.valido(d.type) ? d.type : 'candles', scale: ['normal', 'log', 'pct'].includes(d.scale) ? d.scale : 'normal' };
  const f = limpiaForma(o.type, d.forma, o.s); if(f) o.shape = f;
  o.dib = (Array.isArray(d.dib) ? d.dib : []).slice(0, 400).map(limpiaDibujo).filter(Boolean); o.ind = (Array.isArray(d.ind) ? d.ind : []).slice(0, 25).map(limpiaInd).filter(Boolean);
  if(d.r){ const a = num(d.r.a, 0, 1e11), b = num(d.r.b, 0, 1e11); if(a != null && b > a) o.r = { a, b }; }
  return o;
}

/* ---- armar el enlace ---- */
const b64u = u => { let s = ''; for(let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deB64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function pasa(u, flujo, tope){ const r = new Blob([u]).stream().pipeThrough(flujo).getReader(), L = []; let n = 0; for(;;){ const { done, value } = await r.read(); if(done) break; n += value.length; if(tope && n > tope) throw new Error('muy grande'); L.push(value); } const o = new Uint8Array(n); let i = 0; L.forEach(x => { o.set(x, i); i += x.length; }); return o; }
const aHash = async s => b64u(await pasa(new TextEncoder().encode(s), new CompressionStream('deflate-raw')));
const deHash = async h => JSON.parse(new TextDecoder().decode(await pasa(deB64u(h), new DecompressionStream('deflate-raw'), 2e6)));
function arma(conDib, conInd){
  const o = { s: state.symbol, tf: state.tf, type: state.type, scale: state.scale }, D = window.gpDraw ? window.gpDraw.all() : [];
  const f = A.forma(); if(f) o.forma = f;
  const red = p => ({ t: Math.round(p.t), p: +(+p.p).toPrecision(9) });
  if(conDib) o.dib = D.filter(d => !d.hidden && !d.img && d.type !== 'image').map(d => { const x = { type: d.type, points: d.points.map(red) }; ['text', 'name', 'vis', 'pattern', 'locked'].forEach(k => { if(d[k]) x[k] = d[k]; }); if(d.style){ x.style = Object.assign({}, d.style); delete x.style.pos; } return x; });
  if(conInd) o.ind = state.indicators.filter(i => !i.hidden).map(i => { const x = { type: i.type, params: i.params || {} }; if(i.style) x.style = i.style; if(i.vis) x.vis = i.vis; return x; });
  try { const B = A.bars(), v = A.chart.timeScale().getVisibleLogicalRange(); if(v && B.length){ const at = i => B[Math.max(0, Math.min(B.length - 1, Math.round(i)))].time; o.r = { a: at(v.from), b: at(v.to) }; if(o.r.a >= o.r.b) delete o.r; } } catch(e){}
  return o;
}
async function creaEnlace(datos){
  let N = window.GPNube; try { if(A.embed) N = window.parent.GPNube; } catch(e){}
  if(N && N.listo()){ try { const r = await N.pide('/compartir', { datos }); if(r.id) return BASE + '?g=' + r.id; } catch(e){ if(e.status === 429) throw new Error('Hoy ya creaste muchos enlaces. Mañana puedes crear más.'); if(e.status === 400) throw new Error('Este gráfico tiene demasiados dibujos para compartirlo. Quita los que no hagan falta.'); } }
  if(!window.CompressionStream) throw new Error('Tu navegador no puede crear el enlace sin iniciar sesión.');
  const h = await aHash(JSON.stringify(datos)); if(h.length > 12000) throw new Error('Con tantos dibujos el enlace necesita que inicies sesión.');
  return BASE + '#g=' + h;
}
/* ---- la ventana ---- */
const modal = document.createElement('div'); modal.className = 'gp-modal'; modal.id = 'gpShareModal'; modal.hidden = true; document.body.appendChild(modal);
modal.addEventListener('click', e => { if(e.target === modal || e.target.closest('[data-close]')) A.closeModal(modal); });
let enlace = '';
function abre(){
  const D = window.gpDraw ? window.gpDraw.all() : [], n = D.filter(d => !d.hidden && !d.img && d.type !== 'image').length, img = D.some(d => d.img || d.type === 'image'), m = state.indicators.filter(i => !i.hidden).length; enlace = '';
  modal.innerHTML = '<div class="gp-dialog gp-dialog-sm gp-share" role="dialog" aria-modal="true" aria-labelledby="gpShareT"><div class="gp-dialog-head"><b id="gpShareT">Compartir ' + esc(A.shortLabel(state.symbol)) + '</b><button type="button" class="gp-icon-btn" data-close title="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<p>Quien abra el enlace ve este gráfico en vivo, tal como está. No puede cambiar el tuyo.</p>' +
    '<label class="gp-set-check"><span><input type="checkbox" name="dib"' + (n ? ' checked' : ' disabled') + '> Mis dibujos (' + n + ')</span></label><label class="gp-set-check"><span><input type="checkbox" name="ind"' + (m ? ' checked' : ' disabled') + '> Mis indicadores (' + m + ')</span></label>' +
    (img ? '<p class="gp-muted">Las imágenes pegadas no se comparten.</p>' : '') + '<p class="gp-muted">No se comparten tus alertas, tus operaciones ni el tamaño de tu cuenta.</p>' +
    '<div class="gp-share-out" hidden><input type="text" readonly aria-label="Enlace"><div class="gp-share-b"><button type="button" class="gp-primary" data-sh="copia">Copiar enlace</button><a class="gp-set-reset" data-sh="wa" target="_blank" rel="noopener">WhatsApp</a><a class="gp-set-reset" data-sh="tg" target="_blank" rel="noopener">Telegram</a><a class="gp-set-reset" data-sh="x" target="_blank" rel="noopener">X</a></div></div>' +
    '<p class="gp-al-err" hidden></p><button type="button" class="gp-primary" data-sh="crea">Crear enlace</button></div>';
  A.openModal(modal); modal.querySelector('[data-sh="crea"]').focus();
}
async function copia(t){ try { await navigator.clipboard.writeText(t); return true; } catch(e){ const i = modal.querySelector('.gp-share-out input'); if(i && !modal.hidden){ i.focus(); i.select(); try { return document.execCommand('copy'); } catch(_){} } return false; } }
modal.addEventListener('change', e => { if(e.target.name){ enlace = ''; modal.querySelector('.gp-share-out').hidden = true; modal.querySelector('[data-sh="crea"]').hidden = false; } });
modal.addEventListener('click', async e => {
  const b = e.target.closest('[data-sh]'); if(!b) return;
  if(b.dataset.sh === 'copia'){ const ok = await copia(enlace); A.toast(ok ? 'Enlace copiado.' : 'Mantén presionado el enlace para copiarlo.'); return; }
  if(b.dataset.sh !== 'crea') return;
  const err = modal.querySelector('.gp-al-err'), q = n => { const c = modal.querySelector('[name="' + n + '"]'); return c && c.checked; }; err.hidden = true; b.disabled = true; b.textContent = 'Creando…';
  try {
    enlace = await creaEnlace(arma(q('dib'), q('ind')));
    const out = modal.querySelector('.gp-share-out'), t = 'Mira este gráfico de ' + A.shortLabel(state.symbol), u = encodeURIComponent; out.querySelector('input').value = enlace;
    out.querySelector('[data-sh="wa"]').href = 'https://wa.me/?text=' + u(t + ': ' + enlace); out.querySelector('[data-sh="tg"]').href = 'https://t.me/share/url?url=' + u(enlace) + '&text=' + u(t); out.querySelector('[data-sh="x"]').href = 'https://x.com/intent/post?text=' + u(t) + '&url=' + u(enlace);
    out.hidden = false; b.hidden = true; out.querySelector('[data-sh="copia"]').focus();
  } catch(ex){ err.textContent = ex.message && /[a-z] /.test(ex.message) ? ex.message : 'No se pudo crear el enlace. Intenta otra vez.'; err.hidden = false; }
  b.disabled = false; b.textContent = 'Crear enlace';
});
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.hidden) A.closeModal(modal); });
/* ---- el menu de la camara ---- */
const menu = $('#gpShotMenu');
if(menu){
  if(!(navigator.clipboard && window.ClipboardItem)) menu.querySelector('[data-foto="copia"]').hidden = true;
  menu.addEventListener('click', e => {
    const b = e.target.closest('[data-foto]'); if(!b) return; menu.hidden = true; $('#gpShot').setAttribute('aria-expanded', 'false');
    if(b.dataset.foto === 'enlace'){ abre(); return; }
    const c = A.foto(), nombre = 'grafico-' + state.symbol.replace(/[^\w]+/g, '-') + '.png';
    if(b.dataset.foto === 'baja'){ const a = document.createElement('a'); a.download = nombre; a.href = c.toDataURL('image/png'); a.click(); return; }
    navigator.clipboard.write([new ClipboardItem({ 'image/png': new Promise((ok, no) => c.toBlob(x => x ? ok(x) : no(new Error('foto')), 'image/png')) })]).then(() => A.toast('Imagen copiada: pégala donde quieras.'), () => A.toast('Tu navegador no dejó copiar la imagen. Usa "Descargar imagen".'));
  });
}
window.GPCompartir = { abre, arma, limpia, creaEnlace, aHash, deHash };

/* ---- abrir un grafico compartido ---- */
if(!window.GPVisita) return;
const V = window.GPVisita; document.body.classList.add('gp-visita');
const barra = document.createElement('div'); barra.className = 'gp-visita-bar'; barra.setAttribute('role', 'status'); barra.innerHTML = '<span>Abriendo el gráfico compartido…</span>';
document.querySelector('.gp-body').before(barra);
const pinta = (t, botones) => { barra.innerHTML = '<span>' + t + '</span>' + botones; };
const MIO = '<a class="gp-set-reset" href="' + location.pathname + '">Ir a mi gráfico</a>';
(async () => {
  let d = null, falta = false;
  try {
    const h = /^#g=([\w-]+)$/.exec(location.hash);
    if(h) d = await deHash(h[1]);
    else { const r = await fetch(API + '/compartido?id=' + encodeURIComponent(new URLSearchParams(location.search).get('g')), { signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined }); if(r.status === 404) falta = true; else { const j = await r.json(); d = j && j.datos; } }
  } catch(e){ console.warn('Gráfico compartido', e); }
  const g = limpia(d);
  if(!g){ pinta(falta ? 'Este gráfico compartido ya no existe.' : 'No se pudo abrir el gráfico compartido.', (falta ? '' : '<button type="button" class="gp-primary" onclick="location.reload()">Reintentar</button>') + MIO); A.abreVisita({ s: 'BINANCE:BTCUSDT', tf: '1h', dib: [], ind: [] }); return; }
  V.g = g; pinta('Estás viendo un gráfico compartido. Lo que muevas aquí no se guarda.', '<button type="button" class="gp-primary" data-vcopia>Copiar a mi gráfico</button>' + MIO);
  await A.abreVisita(JSON.parse(JSON.stringify(g)));
  if(g.r){ const t0 = Date.now(); while(!A.bars().length && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 150)); if(A.bars().length) await A.goTo(g.r.a, g.r.b, 2).catch(() => {}); }
})();
/* copiar: los dibujos se SUMAN a los que ya tiene en ese par y los indicadores que no tenga; nunca borra nada suyo */
barra.addEventListener('click', e => {
  if(!e.target.closest('[data-vcopia]') || !V.g) return; const g = V.g;
  try {
    const k = 'skc-gp-dibujos:' + g.s; let L = []; try { L = JSON.parse(localStorage.getItem(k) || '[]'); } catch(_){} if(!Array.isArray(L)) L = [];
    const firma = d => JSON.stringify([d.type, d.points]), ya = new Set(L.map(firma)), nuevos = g.dib.filter(d => !ya.has(firma(d))); // copiarlo dos veces no lo duplica
    if(nuevos.length) localStorage.setItem(k, JSON.stringify(L.concat(nuevos)));
    let st = {}; try { st = JSON.parse(localStorage.getItem(A.STORE) || '{}') || {}; } catch(_){}
    if(Array.isArray(st.indicators) || g.ind.length){ const base = Array.isArray(st.indicators) ? st.indicators : [], f = i => i.type + JSON.stringify(i.params || {}), hay = new Set(base.map(f)), tipos = new Set(base.map(i => i.type)), mas = g.ind.filter(i => !hay.has(f(i)) && !(tipos.has(i.type) && !Object.keys(i.params).length)); st.indicators = base.concat(mas); if(mas.length) st._t = Date.now(); }
    st.symbol = g.s; st.tf = g.tf; delete st.multi; localStorage.setItem(A.STORE, JSON.stringify(st));
    try { localStorage.setItem('skc-gp-guia', '1'); } catch(_){}
    location.href = location.pathname + '?s=' + encodeURIComponent(g.s) + '&tf=' + encodeURIComponent(g.tf);
  } catch(ex){ A.toast('⚠ No se pudo copiar: el navegador no tiene más espacio.'); }
});
})();
