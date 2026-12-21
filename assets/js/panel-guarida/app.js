/* Panel de La Guarida - PAGINA (21-dic-2026). Toda La Guarida en una pantalla: resumen de los 3 mapas de liquidez y del
   Laboratorio (lo calcula el servidor de SkillCash con la sesion de quien tiene acceso), precio en vivo y acceso a cada
   herramienta (abrirla o verla aqui mismo en un recuadro). Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#pgLock').hidden = false; $('#pgApp').classList.add('bc-locked'); return; }

const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', SYM = 'BTCUSDT', STORE = 'skc-panel-guarida-v1';
const MAPAS = [
  { k: 'carnada', n: 11, nombre: 'Zonas de Carnada', href: '/herramientas/zonas-de-carnada' },
  { k: 'marea', n: 12, nombre: 'Marea de Liquidaciones', href: '/herramientas/marea-de-liquidaciones' },
  { k: 'corrientes', n: 13, nombre: 'Corrientes Cruzadas', href: '/herramientas/corrientes-cruzadas' },
];
const TOOLS = [
  { n: 1, name: 'Gráfico Pro', href: '/herramientas/grafico-pro', d: 'Tu gráfico de trading con indicadores y dibujos.' },
  { n: 2, name: 'Olfato del Cazador', href: '/herramientas/olfato', d: 'RSI de todo el mercado en vivo.' },
  { n: 4, name: 'Brújula del Océano', href: '/herramientas/brujula-del-oceano', d: 'La tendencia en todas las temporalidades.' },
  { n: 5, name: 'Barreras de Coral', href: '/herramientas/barreras-de-coral', d: 'Pisos y techos del precio.' },
  { n: 6, name: 'Laboratorio Submarino', href: '/herramientas/laboratorio-submarino', d: 'Prueba de los 3 mapas de liquidez.' },
  { n: 7, name: 'Ojo del Depredador', href: '/herramientas/ojo-del-depredador', d: 'Indicador de La Guarida.' },
  { n: 9, name: 'VMC', href: '/herramientas/vmc', d: 'Probador de estrategias.' },
  { n: 10, name: 'Matrix', href: '/herramientas/matrix', d: 'Planes de operación y dónde funcionan.' },
  { n: 11, name: 'Zonas de Carnada', href: '/herramientas/zonas-de-carnada', d: 'Mapa de calor de liquidaciones.' },
  { n: 12, name: 'Marea de Liquidaciones', href: '/herramientas/marea-de-liquidaciones', d: 'Mapa de liquidez y perfil lateral.' },
  { n: 13, name: 'Corrientes Cruzadas', href: '/herramientas/corrientes-cruzadas', d: 'Mapa combinado con confluencias.' },
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }), nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fP = v => '$' + nf0.format(v), fPct = v => (v > 0 ? '+' : '') + nf1.format(v) + ' %', fX = v => v == null || !isFinite(v) ? '–' : nf2.format(v) + 'x';
const pad = n => String(n).padStart(2, '0');
const hhmm = t => { const d = new Date(t), h = d.getHours(); return (h % 12 || 12) + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };

async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try {
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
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

/* ------------------------------------------- precio en vivo ------------------------------------------- */
let precio = null;
async function traePrecio(){
  try { const j = await getJSON(`https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=${SYM}`);
    precio = +j.lastPrice; const c = +j.priceChangePercent;
    $('#pgP').textContent = fP(precio);
    const e = $('#pgCambio'); e.textContent = fPct(c) + ' en 24 h'; e.className = 'pg-cambio ' + (c >= 0 ? 'is-buy' : 'is-sell');
    if(res) pintaMapas();
  } catch(e){}
}
/* velas de 1 minuto recientes (el servidor no puede pedirlas): las mismas que usan Marea y Corrientes */
async function traeReciente(){
  const ahora = Date.now(), out = []; let a = ahora - 3000 * 6e4;
  for(let i = 0; i < 3 && a < ahora - 6e4; i++){
    const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=1m&limit=1500&startTime=${a}`);
    if(!Array.isArray(j) || !j.length) break;
    for(const k of j){ const t = +k[0]; if(t + 6e4 > Date.now()) continue; if(out.length && t <= out[out.length - 1][0]) continue; out.push([t, +k[1], +k[2], +k[3], +k[4], +k[7], +k[10]]); }
    a = +j[j.length - 1][0] + 6e4; if(j.length < 1500) break;
  }
  return out;
}

/* ------------------------------------------------ carga ------------------------------------------------ */
let res = null, lab = null, cargando = false;
async function carga(){
  if(cargando) return; cargando = true;
  $('#pgRecargar').disabled = true; $('#pgAct').textContent = 'Actualizando…';
  res = res || {}; for(const m of MAPAS) if(!res[m.k]) res[m.k] = { cargando: true };
  pintaMapas();
  try {
    const tok = await sbToken();
    if(!tok){ for(const m of MAPAS) res[m.k] = { ok: false, error: 'sin-sesion' }; lab = { ok: false, error: 'sin-sesion' }; return; }
    let vivo = null; try { vivo = await traeReciente(); } catch(e){}
    const base = servidor({ que: 'base' }, tok).then(j => { res.carnada = j.ok ? j.carnada : j; lab = j.ok ? (j.lab || { ok: false }) : j; pintaMapas(); pintaLab(); });
    const ma = servidor({ que: 'marea', vivo }, tok).then(j => { res.marea = j; pintaMapas(); });
    const co = servidor({ que: 'corrientes', vivo }, tok).then(j => { res.corrientes = j; pintaMapas(); });
    await Promise.all([base, ma, co]);
  } finally {
    cargando = false; $('#pgRecargar').disabled = false; $('#pgAct').textContent = 'Actualizado ' + hhmm(Date.now());
    pintaMapas(); pintaLab();
  }
}

/* ------------------------------------------------ mapas ------------------------------------------------ */
const ERR = { 'sin-sesion': 'Tu sesión venció. Vuelve a entrar a SkillCash.', 'sin-acceso': 'Tu cuenta todavía no tiene acceso.', 'preparando': 'El mapa se está preparando. Intenta en unos minutos.', 'sin-datos': 'Todavía no hay foto del mapa.' };
const mid = z => (z.de + z.a) / 2;
function zonaHtml(z, P, lado){
  if(!z) return `<div class="pg-zona"><span class="pg-lado">${lado === 'arriba' ? '▲ Arriba' : '▼ Abajo'}</span><span class="bc-dim">Sin zonas fuertes cerca</span></div>`;
  const d = (mid(z.cercana) / P - 1) * 100, df = (mid(z.fuerte) / P - 1) * 100, misma = Math.abs(z.cercana.de - z.fuerte.de) < 1;
  return `<div class="pg-zona pg-${lado}"><span class="pg-lado">${lado === 'arriba' ? '▲ Arriba · shorts' : '▼ Abajo · longs'}</span>
    <div class="pg-z1"><b>${fP(z.cercana.de)} – ${fP(z.cercana.a)}</b><em>${fPct(d)}</em></div>
    <div class="pg-z2">${misma ? 'Es también la más fuerte' : `Más fuerte: ${fP(mid(z.fuerte))} <em>${fPct(df)}</em>`}</div></div>`;
}
function pintaMapas(){
  $('#pgMapas').innerHTML = MAPAS.map(m => {
    const r = res && res[m.k], P = precio || (r && r.P0);
    let cuerpo;
    if(!r || r.cargando) cuerpo = '<div class="pg-cargando">Calculando…</div>';
    else if(!r.ok) cuerpo = `<div class="bc-dim pg-err">${esc(ERR[r.error] || 'No se pudo consultar. Intenta de nuevo en un momento.')}</div>`;
    else cuerpo = zonaHtml(r.zonas.arriba, P, 'arriba') + zonaHtml(r.zonas.abajo, P, 'abajo') +
      `<div class="pg-pie">Vela de las ${hhmm(r.hasta - 9e5)}${r.conf != null ? ` · ${r.conf} confluencia${r.conf === 1 ? '' : 's'}` : ''}</div>`;
    return `<article class="pg-mapa"><div class="pg-mapa-h"><span class="pg-n">${m.n}</span><h3>${m.nombre}</h3><a class="pg-abrir" href="${m.href}">Abrir →</a></div>${cuerpo}</article>`;
  }).join('');
  pintaCoinc();
}
// los mapas que marcan su zona cercana en el mismo sitio (a menos de 0,6 % entre sí)
function pintaCoinc(){
  const C = $('#pgCoinc'), frases = [];
  for(const lado of ['arriba', 'abajo']){
    const zs = MAPAS.map(m => res && res[m.k] && res[m.k].ok && res[m.k].zonas[lado] ? { m, x: mid(res[m.k].zonas[lado].cercana) } : null).filter(Boolean);
    let mejor = null;
    for(const a of zs){ const g = zs.filter(b => Math.abs(b.x / a.x - 1) < 0.006); if(g.length >= 2 && (!mejor || g.length > mejor.length)) mejor = g; }
    if(mejor){ const x = mejor.reduce((s, b) => s + b.x, 0) / mejor.length;
      frases.push(`<b>${mejor.length === 3 ? 'Los 3 mapas' : '2 de los 3 mapas'}</b> marcan liquidez ${lado === 'arriba' ? 'arriba' : 'abajo'} cerca de <b>${fP(x)}</b>${precio ? ` (${fPct((x / precio - 1) * 100)})` : ''} <span class="bc-dim">· ${mejor.map(b => b.m.nombre).join(', ')}</span>`); }
  }
  C.hidden = !frases.length; C.innerHTML = frases.map(f => `<div>🎯 ${f}</div>`).join('');
}

/* --------------------------------------------- laboratorio --------------------------------------------- */
const NOM = { carnada: 'Zonas de Carnada', marea: 'Marea de Liquidaciones', corrientes: 'Corrientes Cruzadas' };
function pintaLab(){
  const L = $('#pgLab');
  if(!lab){ L.innerHTML = '<span class="pg-cargando">Consultando…</span>'; return; }
  if(lab.ok === false || lab.error){ L.innerHTML = `<span class="bc-dim">${esc(ERR[lab.error] || 'No se pudo consultar el laboratorio.')}</span>`; return; }
  const ord = lab.orden || [], p = lab.puntaje || {};
  const txt = !lab.nDias ? 'Ya está guardando liquidaciones y fotos de los mapas. <b>La primera calificación sale mañana</b>; el resultado final, el <b>1 de enero</b>.'
    : `${lab.terminado ? '🏆 Ganador final' : 'Va adelante'}: <b>${NOM[ord[0]] || '–'}</b> (${fX(p[ord[0]])} mejor que el azar) · ${lab.nDias} día${lab.nDias === 1 ? '' : 's'} calificado${lab.nDias === 1 ? '' : 's'}`;
  L.innerHTML = `<div class="pg-lab-txt">${txt}<div class="bc-dim pg-lab-n">${nf0.format(lab.nLiq || 0)} liquidaciones reales registradas</div></div>` +
    (ord.length ? `<ol class="pg-rank">${ord.map(m => `<li><span>${NOM[m]}</span><b>${fX(p[m])}</b></li>`).join('')}</ol>` : '') +
    `<a class="pg-abrir" href="/herramientas/laboratorio-submarino">Abrir →</a>`;
}

/* ---------------------------------------- herramientas + ver aqui ---------------------------------------- */
let abiertas = []; try { abiertas = (JSON.parse(localStorage.getItem(STORE) || '{}').vistas || []).filter(h => TOOLS.some(t => t.href === h)); } catch(e){}
const guarda = () => { try { localStorage.setItem(STORE, JSON.stringify({ vistas: abiertas })); } catch(e){} };
function pintaTools(){
  $('#pgTools').innerHTML = TOOLS.map(t => { const on = abiertas.includes(t.href);
    return `<div class="pg-tool${on ? ' pg-on' : ''}"><div class="pg-tool-h"><span class="pg-n">${t.n}</span><b>${esc(t.name)}</b></div><p>${esc(t.d)}</p>
      <div class="pg-tool-b"><a class="pg-abrir" href="${t.href}">Abrir →</a><button type="button" class="pg-ver" data-ver="${t.href}" aria-pressed="${on}">${on ? 'Quitar de aquí' : 'Ver aquí'}</button></div></div>`; }).join('');
}
function pintaVistas(){
  const V = $('#pgVistas'), ya = new Map([...V.children].map(e => [e.dataset.href, e]));
  for(const [h, e] of ya) if(!abiertas.includes(h)) e.remove();
  abiertas.forEach((h, i) => {
    let e = ya.get(h);
    if(!e){ const t = TOOLS.find(x => x.href === h);
      e = document.createElement('div'); e.className = 'pg-vista'; e.dataset.href = h;
      e.innerHTML = `<div class="pg-vista-h"><span class="pg-n">${t.n}</span><b>${esc(t.name)}</b><a class="pg-abrir" href="${h}">Abrir en grande →</a><button type="button" class="pg-x" data-ver="${h}" aria-label="Quitar ${esc(t.name)} del panel">✕</button></div>` +
        `<iframe src="${h}.html" title="${esc(t.name)}" loading="lazy"></iframe>`; }
    if(V.children[i] !== e) V.insertBefore(e, V.children[i] || null);
  });
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-ver]'); if(!b) return;
  const h = b.dataset.ver, i = abiertas.indexOf(h);
  if(i >= 0) abiertas.splice(i, 1); else abiertas.push(h);
  guarda(); pintaTools(); pintaVistas();
  if(i < 0) { const e = $('#pgVistas').lastElementChild; if(e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});

$('#pgRecargar').addEventListener('click', () => { traePrecio(); carga(); });
pintaTools(); pintaVistas(); pintaLab();
traePrecio(); carga();
setInterval(() => { if(!document.hidden) traePrecio(); }, 10e3);
setInterval(() => { if(!document.hidden) carga(); }, 5 * 60e3);
})();
