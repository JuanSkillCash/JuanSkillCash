/* Grafico Pro - NOTICIAS de la moneda abierta (29-dic-2026, pedido de Juan): boton "Noticias" junto a la camara; se ven en el
   panel de la derecha, al lado del grafico. Dos clases, siempre separadas: Medios (prensa) y Redes (canales publicos y el oficial
   del proyecto: sin verificar). Lo entrega el servidor de noticias del sitio (workers/rss-news/moneda.js) ya en espanol; el texto
   original siempre se puede ver. Se revisa cada minuto SOLO con el panel a la vista; no avisa ni suena.
   X (Twitter) cobra por leer: va un boton que abre su busqueda en vivo. Depende de GPApp (app.js) y GPPanel (panel.js). */
(function(){
'use strict';
const A = window.GPApp, P = window.GPPanel; if(!A || !P) return;
const $ = s => document.querySelector(s), esc = A.escapeHtml, state = A.state;
const box = $('#gpNewsList'), stat = $('#gpNewsStat'), links = $('#gpNewsX'), tabs = $('#gpNewsTabs'), titulo = $('#gpNewsSym');
if(!box) return;
const URL_N = 'https://skillcash-noticias.juanchodigital86.workers.dev/', CADA = 60e3, NUEVA = 10 * 60e3;
const cache = new Map(); // moneda -> { d, t, vistas: Map(id -> cuando aparecio) }
let filtro = 'todo', pidiendo = null, falla = null;

/* que noticias le tocan al grafico abierto. macro = no es cripto (oro, acciones, indices...): no hay Redes y "Mercado" es Economia */
function tema(){
  const id = state.symbol, p = A.parseSymbolId(id); if(!p) return null;
  const base = String(A.baseOf(id) || '').toUpperCase().replace(/^1000+(?=[A-Z])/, ''), meta = A.symMeta(id) || {};
  if(p.ex === 'CCAP' || meta.cat === 'crypto' && meta.tradfi) return { s: 'BTC', n: 'Bitcoin', ver: 'Mercado cripto', x: '$BTC' };
  if(p.adapter.dataKind) return { s: 'FED', n: 'Fed', macro: true, ver: 'Economía' };
  if(meta.tradfi || /^HL[XP]:/.test(id)){
    const n = String(A.nameFor(id) || base).replace(/\s*\(.*$/, '');
    return { s: base, n, macro: true, ver: n, x: meta.cat === 'stock' ? '$' + base : n };
  }
  return { s: base, n: A.coinName(base) || '', ver: base, x: '$' + base };
}
const llave = t => (t.macro ? 'm:' : 'c:') + t.s;
const aLaVista = () => state.side === 'noticias' && P.shown() && !document.hidden;

function hace(t){
  const m = Math.max(0, Math.round((Date.now() - t) / 60e3));
  if(m < 1) return 'ahora'; if(m < 60) return 'hace ' + m + ' min';
  if(m < 24 * 60) return 'hace ' + Math.floor(m / 60) + ' h';
  const d = Math.floor(m / 1440); if(d < 7) return 'hace ' + d + (d === 1 ? ' día' : ' días');
  return new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'short' });
}
const url = l => /^https:\/\//.test(l || '') ? esc(l) : '#';
const SENT = { alcista: ['up', 'Alcista'], bajista: ['dn', 'Bajista'] };
function fila(x, red, vistas){
  const s = SENT[x.sentimiento], nueva = vistas && Date.now() - (vistas.get(x.id) || 0) < NUEVA;
  return '<article class="gp-nw-row' + (nueva ? ' is-new' : '') + '"><a href="' + url(x.link) + '" target="_blank" rel="noopener noreferrer">' +
    '<span class="gp-nw-meta"><b>' + esc(x.fuente) + '</b>' + (x.oficial ? '<i class="gp-nw-of">Canal oficial</i>' : red ? '<i class="gp-nw-red">Redes</i>' : '') +
    '<time title="' + esc(new Date(x.fecha).toLocaleString('es')) + '">' + hace(x.fecha) + '</time>' + (nueva ? '<i class="gp-nw-new">Nueva</i>' : '') +
    (s ? '<em class="' + s[0] + '">' + s[1] + '</em>' : '') + '</span>' +
    '<span class="gp-nw-t' + (red ? ' is-red' : '') + '">' + esc(red ? x.texto : x.titulo) + '</span>' + (x.resumen ? '<span class="gp-nw-r">' + esc(x.resumen) + '</span>' : '') + '</a>' +
    (x.original ? '<button type="button" class="gp-nw-orig" aria-expanded="false">Ver original</button><p class="gp-nw-otxt" lang="en" hidden>' + esc(x.original) + '</p>' : '') + '</article>';
}
function pintaEstado(){
  const t = tema(), c = t && cache.get(llave(t));
  stat.classList.toggle('is-bad', !!falla);
  if(falla) stat.innerHTML = '<i></i>' + (c ? 'Sin conexión con las noticias. Lo de abajo es de ' + hace(c.t) + '. ' : 'No se pudieron traer las noticias. ') + '<button type="button" class="gp-link" data-nw-retry>Reintentar</button>';
  else stat.innerHTML = c ? '<i></i>En vivo · revisado ' + hace(c.t) : 'Buscando noticias…';
}
function pinta(){
  const t = tema(); if(!t) return;
  titulo.textContent = t.ver;
  const f = t.macro && filtro === 'redes' ? 'todo' : filtro;
  tabs.querySelectorAll('[data-nw]').forEach(b => { const on = b.dataset.nw === f; if(b.dataset.nw === 'redes') b.hidden = !!t.macro; if(b.dataset.nw === 'mercado') b.textContent = t.macro ? 'Economía' : 'Mercado'; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  const c = cache.get(llave(t)), d = c && c.d;
  links.innerHTML = t.x ? '<a href="https://x.com/search?q=' + encodeURIComponent(t.x) + '&src=typed_query&f=live" target="_blank" rel="noopener noreferrer">Ver ' + esc(t.x) + ' en X, en vivo ↗</a>' +
    (d && d.x && !t.macro && t.ver === t.s ? '<a href="https://x.com/' + encodeURIComponent(d.x) + '" target="_blank" rel="noopener noreferrer">@' + esc(d.x) + ' ↗</a>' : '') : '';
  links.hidden = !t.x;
  pintaEstado();
  if(!d){ box.innerHTML = falla ? '' : '<div class="gp-nw-skel"></div>'.repeat(5); return; }
  const abiertas = new Set([...box.querySelectorAll('.gp-nw-orig[aria-expanded="true"]')].map(b => b.nextElementSibling.textContent)), alto = box.scrollTop;
  const M = d.medios.map(x => [x, false]), R = d.redes.map(x => [x, true]);
  const lista = f === 'mercado' ? d.general.map(x => [x, false]) : (f === 'medios' ? M : f === 'redes' ? R : M.concat(R)).sort((a, b) => b[0].fecha - a[0].fecha);
  let h = lista.map(([x, red]) => fila(x, red, c.vistas)).join('');
  if(!lista.length) h = '<div class="gp-sp-empty"><p>' + (f === 'mercado' ? 'No hay noticias del mercado en este momento.' : (f === 'redes' ? 'En los canales que seguimos no han hablado de ' : 'No hay noticias recientes de ') + esc(t.ver) + '.') + '</p>' +
    (f !== 'mercado' && d.general.length ? '<button type="button" class="gp-link" data-nw-ir="mercado">Ver las del mercado</button>' : '') + '</div>';
  box.innerHTML = h;
  box.querySelectorAll('.gp-nw-orig').forEach(b => { if(abiertas.has(b.nextElementSibling.textContent)) abre(b); });
  box.scrollTop = alto;
}
function abre(b){ const p = b.nextElementSibling, on = p.hidden; p.hidden = !on; b.setAttribute('aria-expanded', on); b.textContent = on ? 'Ocultar original' : 'Ver original'; }

async function pide(){
  const t = tema(); if(!t) return;
  const k = llave(t); if(pidiendo === k) return;
  pidiendo = k;
  try {
    const d = await window.SKCRapido.pideJSON(URL_N + '?moneda=' + encodeURIComponent(t.s) + '&nombre=' + encodeURIComponent(t.n) + (t.macro ? '&tipo=macro' : ''), { limite: 25000, cache: 'no-store' });
    if(!d || !Array.isArray(d.medios) || !Array.isArray(d.redes)) throw new Error('respuesta inesperada');
    d.general = Array.isArray(d.general) ? d.general : [];
    const c = cache.get(k), vistas = c ? c.vistas : new Map(), ahora = Date.now();
    d.medios.concat(d.redes).forEach(x => { if(!vistas.has(x.id)) vistas.set(x.id, c ? ahora : 0); }); // lo de la primera carga no es "nuevo"
    cache.set(k, { d, t: ahora, vistas });
    if(pidiendo === k) falla = null;
  } catch(e){ if(pidiendo === k) falla = e; }
  if(pidiendo === k){ pidiendo = null; if(state.side === 'noticias') pinta(); }
}
function revisa(){
  if(!aLaVista()) return;
  const t = tema(), c = t && cache.get(llave(t));
  if(t && (!c || Date.now() - c.t >= CADA)) pide(); else pintaEstado();
}
let ultimo = null, simbolo = null;
function muestra(){ simbolo = state.symbol; const t = tema(), k = t && llave(t); if(k !== ultimo){ ultimo = k; pidiendo = null; falla = null; box.scrollTop = 0; } pinta(); revisa(); }

tabs.addEventListener('click', e => { const b = e.target.closest('[data-nw]'); if(!b) return; filtro = b.dataset.nw; box.scrollTop = 0; pinta(); });
box.addEventListener('click', e => { const b = e.target.closest('.gp-nw-orig'); if(b) abre(b); else if(e.target.closest('[data-nw-ir]')){ filtro = 'mercado'; pinta(); } });
stat.addEventListener('click', e => { if(e.target.closest('[data-nw-retry]')){ falla = null; pidiendo = null; pinta(); pide(); } });
$('#gpNewsBtn').addEventListener('click', e => { e.stopPropagation(); P.toggleSide('noticias'); });
document.addEventListener('visibilitychange', revisa);
setInterval(revisa, 10e3);
setInterval(() => { if(aLaVista() && state.symbol !== simbolo) muestra(); }, 700); // sin esperar al grafico: si sus velas tardan o fallan, las noticias cambian igual
window.GPNoticias = { show: muestra, _debug: { tema, pide, pinta, cache } };
if(state.side === 'noticias' && P.shown()) muestra();
})();
