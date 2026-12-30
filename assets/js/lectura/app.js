/* LECTURA DEL MERCADO - PAGINA (dic-2026; rehecha el 30-dic-2026 como tablero de instrumentos, pedido de Juan). La Guarida, tarjeta 2: se abre completa
   con un solo tiburon, el Tigre. Solo DIBUJA: la lectura, los textos y lo medido los manda el servidor de SkillCash con la sesion de quien tiene acceso.
   Candado: igual que La Guarida (WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const RAP = window.SKCRapido, $ = s => document.querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}

/* todas las monedas que se pueden leer (monedas.js, generado): id -> { c: sigla, n: nombre, v: de donde sale el precio en vivo, f: logo si no es nuestro } */
const MON = {}, ORDEN = []; for(const [id, c, n, v, f] of window.SKC_LECTURA_MONEDAS || []){ MON[id] = { c, n, v: v || c, f }; ORDEN.push(id); }
const INICIO = ['btc', 'eth', 'sol', 'bnb', 'xrp'], TOPE = 12; // la barra de quien entra por primera vez / maximo de monedas en la barra
const LOGOS = ['btc', 'eth', 'sol', 'bnb', 'xrp', 'ada', 'doge', 'ltc', 'link', 'avax', 'trx', 'dot']; // orden de assets/img/lectura/monedas.webp
const STORE = 'skc-lectura-estado-v2', state = { asset: 'btc', h: 's', barra: INICIO.slice() };
try { const g = JSON.parse(localStorage.getItem(STORE) || '{}'); if(Array.isArray(g.barra)){ const b = [...new Set(g.barra)].filter(k => MON[k]).slice(0, TOPE); if(b.length) state.barra = b; } if(g.h === 'd') state.h = 'd'; state.asset = state.barra.includes(g.asset) ? g.asset : state.barra[0]; } catch(e){}
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let R = null; const vivo = {};
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const cifras = (v, n) => Math.min(14, Math.max(4, n - 1 - Math.floor(Math.log10(v || 1)))); // las monedas de fracciones de centavo necesitan mas decimales
const precio = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, v >= 10000 ? 0 : v >= 100 ? 2 : v >= 1 ? 3 : cifras(v, 4));
const corto = v => '$' + (v >= 1000 ? nf(Math.round(v)) : nf(v, v >= 100 ? 0 : v >= 1 ? 2 : cifras(v, 3)));
const sPct = v => v == null || !isFinite(v) ? '' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v * 100), 1) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : 'ig';
const fdia = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short' });
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const dias = n => n + (n === 1 ? ' día' : ' días');
const faltan = s => s < 0 ? 'acaba de salir' : s < 5400 ? 'en ' + Math.max(1, Math.round(s / 60)) + ' min' : s < 129600 ? 'en ' + Math.round(s / 3600) + ' horas' : 'en ' + Math.round(s / 86400) + ' días';
const LADO = { 1: 'Para arriba', 0: 'Sin rumbo claro', '-1': 'Para abajo' }, TINTA = { up: '#00e5a0', dn: '#ff2e63', ig: '#8ea0cf' }, tinta = v => TINTA[cls(v || 0)];
const HN = { d: 'dias', s: 'semanas' }, HI = { d: 0, s: 1 }; // plazo -> nombre en la respuesta / posicion en los pares
const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const FLECHA = { 1: '<path d="M12 19V5"/><path d="M5.5 11.5L12 5l6.5 6.5"/>', 0: '<path d="M4 12h16"/><path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/>', '-1': '<path d="M12 5v14"/><path d="M5.5 12.5L12 19l6.5-6.5"/>' };
const flecha = l => '<span class="lm-f ' + cls(l || 0) + '">' + svg(FLECHA[l || 0]) + '</span>';
const CAMPANA = svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'), OJO = svg('<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17v.2"/>'), RELOJ = svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>');
const ICO = { // un dibujo por pista
  tendencia: svg('<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>'),
  fuerza: svg('<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'),
  plazos: svg('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>'),
  mercado: svg('<circle cx="8" cy="8" r="4"/><circle cx="17" cy="10" r="3"/><circle cx="11" cy="17.5" r="3"/>'),
  gente: svg('<circle cx="9" cy="8" r="3.4"/><path d="M3 20c0-3.6 2.6-6 6-6s6 2.4 6 6"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.6"/><path d="M17.5 14.5c2.2.8 3.5 2.8 3.5 5.5"/>'),
};
const logo = (k, t) => { const i = LOGOS.indexOf(k); if(i >= 0) return '<i class="lm-logo" style="--t:' + t + 'px;--i:' + i + '" aria-hidden="true"></i>';
  const m = MON[k] || { c: k.toUpperCase() }; return '<i class="lm-logo lm-logo-i" style="--t:' + t + 'px" aria-hidden="true"><s>' + esc(m.c.slice(0, 3)) + '</s><img src="' + (m.f ? 'https://coin-images.coingecko.com/coins/images/' + esc(m.f) : '/assets/img/lectura/m/' + k + '.webp') + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></i>'; };
document.addEventListener('error', e => { const t = e.target; if(t && t.tagName === 'IMG' && t.closest('.lm-logo-i')) t.remove(); }, true); // sin logo queda la sigla
const f1 = x => (+x).toFixed(1);
/* arco de torta: circulo con guiones, para que el cambio se vea girar */
const arco = (cx, cy, r, w, col, ini, tam, extra) => { const c = 2 * Math.PI * r; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-dasharray="' + f1(Math.max(0, tam) * c) + ' ' + f1(c) + '" transform="rotate(' + f1(ini * 360 - 90) + ' ' + cx + ' ' + cy + ')"' + (extra || '') + '/>'; };

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-lectura.juanchodigital86.workers.dev/lectura';
async function api(ids){
  const tok = await RAP.sesion(), falla = c => { const e = new Error(c); e.code = c; return e; };
  if(!tok) throw falla('sesion');
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
  try {
    const r = await fetch(SRV, { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ monedas: ids }) });
    if(r.status === 401 || r.status === 403) throw falla('sesion');
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); if(!j || !j.ok || !j.veces) throw new Error('servidor'); return j;
  } finally { clearTimeout(t); }
}
const stEl = $('#lmStatus');
function status(html, err){ stEl.hidden = !html; stEl.classList.toggle('is-err', !!err); stEl.innerHTML = html || ''; }
let runId = 0;
const lista = r => { r.m = {}; for(const x of r.monedas) if(!x.falla) r.m[x.k] = x; return r; }; // por id; lo que no se pudo leer no entra
async function run(){
  const my = ++runId;
  try {
    if(!R){
      const u = await RAP.ultimo('lectura', 'v3', 12 * 36e5);
      if(my !== runId) return;
      if(u && !R && state.barra.some(k => u.v.m[k])){ R = u.v; status('Lectura guardada de las ' + hora(u.at / 1000) + '. Actualizando…'); pinta(); RAP.listo(); } else status('Leyendo el mercado…');
    }
    const pide = state.barra.slice(), r = lista(await api(pide));
    if(my !== runId) return;
    if(R) for(const k of state.barra) if(!r.m[k] && R.m[k]) r.m[k] = R.m[k]; // una que se agrego mientras llegaba, o que esta vez no contesto
    malas.clear(); for(const k of pide) if(!r.m[k]) malas.add(k);
    R = r; RAP.recuerda('lectura', 'v3', r); status(''); pinta(); RAP.listo();
  } catch(e){
    if(my !== runId) return;
    RAP.listo();
    if(e.code === 'sesion'){ RAP.olvida('lectura'); R = null; $('#lmView').hidden = true; status('Tu sesión venció. <a href="/herramientas/rangos">Vuelve a La Guarida</a>, inicia sesión y entra otra vez.', true); return; }
    status((R ? 'No se pudo actualizar: lo que ves es de las ' + hora(R.at) + '. ' : 'No se pudo leer el mercado ahora. ') + 'Revisa tu conexión y <button type="button" class="bc-btn" id="lmRetry">reintenta</button>', true);
    const b = $('#lmRetry'); if(b) b.onclick = run;
  }
}

/* ------------------------------------------------ la barra de monedas: cada quien pone las suyas ------------------------------------------------ */
const malas = new Set(); // las que no se pudieron leer
async function traeUna(k){ // la recien agregada, sin volver a pedir las demas
  malas.delete(k); const tarda = setTimeout(() => { if(!R || !R.m[k]) avisoCarga(k); }, 0);
  try { const r = lista(await api([k])); if(!R) return; if(r.m[k]){ R.m[k] = r.m[k]; RAP.recuerda('lectura', 'v3', R); } else malas.add(k); }
  catch(e){ if(e.code === 'sesion') return run(); malas.add(k); }
  finally { clearTimeout(tarda); }
  if(state.barra.includes(k)){ fichas(); if(state.asset === k) pinta(true); pintaPrecio(); }
}
function avisoCarga(k){ const el = $('#lmCarga'), mal = malas.has(k); $('#lmView').classList.add('is-carga'); el.hidden = false;
  el.innerHTML = logo(k, 54) + '<p><b>' + (mal ? 'No se pudo leer ' + esc(MON[k].n) + ' ahora.' : 'Leyendo ' + esc(MON[k].n) + '…') + '</b>' + (mal ? '<button type="button" class="bc-btn" id="lmOtraVez">Reintentar</button>' : '<span>Es cosa de un segundo.</span>') + '</p>';
  const b = $('#lmOtraVez'); if(b) b.onclick = () => { malas.delete(k); avisoCarga(k); traeUna(k); }; }
function abre(k){ // ver una moneda; si no estaba en la barra, se suma
  if(!state.barra.includes(k)){ if(state.barra.length >= TOPE) return false; state.barra.push(k); }
  state.asset = k; save(); if(!R) return true; fichas(); if(R.m[k]) pinta(true); else { avisoCarga(k); traeUna(k); } late(); aLaVista(); return true;
}
function quita(k){ const i = state.barra.indexOf(k); if(i < 0 || state.barra.length < 2) return; state.barra.splice(i, 1); if(state.asset === k){ state.asset = state.barra[Math.min(i, state.barra.length - 1)]; } save(); if(!R) return; fichas(); if(R.m[state.asset]) pinta(true); else { avisoCarga(state.asset); traeUna(state.asset); } }
const aLaVista = () => { const el = $('#lmAssets'), b = el.querySelector('[aria-checked="true"]'); if(b && el.scrollWidth > el.clientWidth + 2) el.scrollTo({ left: b.parentNode.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2, behavior: QUIETO.matches ? 'auto' : 'smooth' }); };

/* buscador de monedas */
const limpio = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''), ALIAS = { gram: 'ton toncoin', sky: 'mkr maker', pol: 'matic', render: 'rndr', s: 'ftm fantom', a: 'eos vaulta', kaia: 'klay klaytn', ron: 'ronin', beam: 'beamx', btt: 'bttc bittorrent', trx: 'tron', babydoge: '1mbabydoge' };
const indice = ORDEN.map(k => [k, limpio(MON[k].c), limpio(MON[k].n), (ALIAS[k] || '').split(' ')]);
function busca(q){ const t = limpio(q); if(!t) return ORDEN; const p = ([, c, n, a]) => c === t || a.includes(t) ? 0 : c.startsWith(t) ? 1 : n.startsWith(t) || a.some(x => x && x.startsWith(t)) ? 2 : c.includes(t) || n.includes(t) ? 3 : 9; return indice.map(x => [x[0], p(x)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1]).map(x => x[0]); } // a igual parecido, primero la mas grande
const pop = $('#lmPop'), qEl = $('#lmQ'), bMas = $('#lmMas'), EQUIS = svg('<path d="M6 6l12 12"/><path d="M18 6L6 18"/>'), CHULO = svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), MASI = svg('<path d="M12 5v14"/><path d="M5 12h14"/>');
function pintaPop(){
  const L = busca(qEl.value), B = state.barra, llena = B.length >= TOPE;
  $('#lmTuya').innerHTML = B.map(k => '<span>' + logo(k, 20) + esc(MON[k].c) + (B.length > 1 ? '<button type="button" data-x="' + k + '" aria-label="Quitar ' + esc(MON[k].n) + ' de tu barra">' + EQUIS + '</button>' : '') + '</span>').join('');
  $('#lmTuyaN').innerHTML = 'Tu barra <b>' + B.length + ' de ' + TOPE + '</b>' + (llena ? '<em>Está llena: quita una para sumar otra.</em>' : '');
  $('#lmOps').innerHTML = L.length ? L.map(k => { const ya = B.includes(k); return '<button type="button" data-a="' + k + '" class="' + (k === state.asset ? 'is-cur' : '') + '"' + (llena && !ya ? ' disabled' : '') + '>' + logo(k, 30) + '<span><b>' + esc(MON[k].c) + '</b><small>' + esc(MON[k].n) + '</small></span><i class="' + (ya ? 'ya' : '') + '">' + (ya ? CHULO : MASI) + '</i></button>'; }).join('') : '<p class="lm-nada">«' + esc(qEl.value) + '» no está entre las ' + ORDEN.length + ' criptos que lee esta herramienta.</p>';
}
function abrePop(v){ if(v === !pop.hidden) return; pop.hidden = !v; bMas.setAttribute('aria-expanded', String(v)); document.documentElement.classList.toggle('lm-pop-on', v); if(v){ qEl.value = ''; pintaPop(); $('#lmOps').scrollTop = 0; qEl.focus({ preventScroll: true }); } else bMas.focus({ preventScroll: true }); }
bMas.onclick = () => abrePop(pop.hidden); $('#lmPopX').onclick = () => abrePop(false); qEl.oninput = () => { pintaPop(); $('#lmOps').scrollTop = 0; };
qEl.onkeydown = e => { if(e.key === 'Enter' && qEl.value.trim()){ const k = busca(qEl.value)[0]; if(k && abre(k)) abrePop(false); } };
pop.addEventListener('click', e => { const x = e.target.closest('[data-x]'), a = e.target.closest('[data-a]'); if(x){ quita(x.dataset.x); pintaPop(); } else if(a && abre(a.dataset.a)) abrePop(false); });
document.addEventListener('pointerdown', e => { if(!pop.hidden && !pop.contains(e.target) && !bMas.contains(e.target)) abrePop(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !pop.hidden) abrePop(false); });
$('#lmCuantas').textContent = ORDEN.length; qEl.placeholder = 'Nombre o sigla: pepe, sui, kaspa…';

/* ------------------------------------------------ cuentas de lo que se ve ------------------------------------------------ */
const M = () => R && R.m[state.asset];
const ahoraP = m => vivo[m.k] ? vivo[m.k].p : m.precio, ahoraD = m => vivo[m.k] ? vivo[m.k].d : m.cambio;
const saldo = p => p.de && p.l != null ? (p.arriba - p.abajo) / p.de : 0; // hacia donde apuntan las pistas: -1 todas abajo .. 1 todas arriba
function racha(m, h){ // cuantos dias seguidos lleva diciendo lo mismo
  const l = m[HN[h]].l, H = m.hist[h]; if(l == null) return ''; let n = 0; for(let i = H.length - 1; i >= 0 && H[i] === l; i--) n++;
  return n === 0 ? 'Cambió hoy' : 'Lleva ' + (n === H.length ? 'más de ' : '') + dias(n) + ' así';
}
const dicen = p => p.l == null ? 'Faltan datos' : p.l ? '<b>' + (p.l > 0 ? p.arriba : p.abajo) + ' de ' + p.de + '</b> pistas dicen lo mismo' : '<b>' + p.arriba + '</b> arriba, <b>' + p.abajo + '</b> abajo, <b>' + (p.de - p.arriba - p.abajo) + '</b> sin decidirse';

/* ------------------------------------------------ movimiento: un solo reloj para todo lo que se mueve ------------------------------------------------ */
const LIENZOS = []; let andando = false, tAnt = 0;
const ojoV = 'IntersectionObserver' in window ? new IntersectionObserver(es => { es.forEach(e => { const L = LIENZOS.find(x => x.c === e.target); if(L) L.ve = e.isIntersecting; }); arranca(); }) : null;
function lienzo(c, dibuja){ const L = { c, g: c.getContext('2d'), dibuja, ve: !ojoV, w: 0, h: 0, t: 0 }; LIENZOS.push(L); if(ojoV) ojoV.observe(c); return L; }
function mide(L){ const w = L.c.clientWidth, h = L.c.clientHeight, k = Math.min(2, devicePixelRatio || 1); if(!w || !h) return false; if(L.w !== w || L.h !== h || L.k !== k){ L.w = w; L.h = h; L.k = k; L.c.width = w * k; L.c.height = h * k; } L.g.setTransform(k, 0, 0, k, 0, 0); return true; }
function cuadro(t){
  const vivos = LIENZOS.filter(L => L.ve); if(document.hidden || !vivos.length || QUIETO.matches){ andando = false; return; }
  requestAnimationFrame(cuadro); if(t - tAnt < 30) return; const dt = Math.min(.1, (t - tAnt) / 1000); tAnt = t; // ~30 cuadros por segundo
  for(const L of vivos) if(mide(L)){ L.t += dt; L.dibuja(L, dt); }
}
function arranca(){ if(QUIETO.matches){ for(const L of LIENZOS) if(mide(L)) L.dibuja(L, 0); return; } if(!andando && !document.hidden){ andando = true; tAnt = performance.now(); requestAnimationFrame(cuadro); } }

/* la corriente: rayitas que suben, bajan o van de lado segun la lectura */
function corriente(c){
  const N = 46, P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), v: .5 + Math.random(), s: .4 + Math.random() * .6 })), L = lienzo(c, (L, dt) => {
    const g = L.g; L.v += (L.a - L.v) * Math.min(1, dt * 2); g.clearRect(0, 0, L.w, L.h); g.lineCap = 'round';
    const vy = Math.abs(L.a) < .5 ? 0 : -Math.sign(L.a) * (.05 + .11 * Math.abs(L.v)), vx = vy ? 0 : .035, col = L.a >= .5 ? '0,229,160' : L.a <= -.5 ? '255,46,99' : '142,160,207';
    for(const p of P){ p.y = (p.y + vy * p.v * dt + 1) % 1; p.x = (p.x + vx * p.v * dt * (p.s > .7 ? 1 : -1) + 1) % 1; const x = p.x * L.w, y = p.y * L.h, l = (10 + 20 * p.v) * p.s, borde = Math.min(1, p.y * 5, (1 - p.y) * 5);
      g.strokeStyle = 'rgba(' + col + ',' + (.5 * p.s * borde).toFixed(3) + ')'; g.lineWidth = 1.2 + p.s; g.beginPath(); g.moveTo(x, y); vy ? g.lineTo(x, y - Math.sign(vy) * l) : g.lineTo(x + l, y); g.stroke(); } });
  L.a = 0; L.v = 0; return L;
}
/* el mar: olas mas altas mientras mas movido este el precio, con una aleta */
function mar(c){
  const L = lienzo(c, (L, dt) => { const g = L.g, W = L.w, H = L.h; L.n += (L.a - L.n) * Math.min(1, dt * 1.6 || 1); g.clearRect(0, 0, W, H);
    const A = 3 + L.n * H * .19, q = .55 + L.n * 1.3, y = (x, k) => H * (.4 + k * .17) + A * (1 - k * .18) * (Math.sin(x / (74 - k * 9) + L.t * q * (1 + k * .25) + k * 2) * .68 + Math.sin(x / (31 + k * 5) - L.t * q * .8 + k) * .32);
    for(let k = 0; k < 3; k++){
      if(k === 1){ const X = W * (.5 + .3 * Math.sin(L.t * .16)), dir = Math.cos(L.t * .16) >= 0 ? 1 : -1, Y = y(X, 1), inc = Math.atan2(y(X + 8, 1) - y(X - 8, 1), 16), e = Math.min(1.7, H / 105); g.save(); g.translate(X, Y - 1); g.rotate(inc * .8); g.scale(dir * e, e); g.fillStyle = '#0b1336'; g.strokeStyle = '#9dbaff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-22, 6); g.quadraticCurveTo(-6, -8, 4, -32); g.quadraticCurveTo(8, -14, 18, 6); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      g.beginPath(); g.moveTo(0, H); for(let x = 0; x <= W + 6; x += 6) g.lineTo(x, y(x, k)); g.lineTo(W, H); g.closePath(); g.fillStyle = ['#1b3a86', '#17307a', '#122664'][k]; g.fill();
      g.beginPath(); for(let x = 0; x <= W + 6; x += 6) x ? g.lineTo(x, y(x, k)) : g.moveTo(x, y(x, k)); g.strokeStyle = ['#5b8def', '#3f6bd0', '#2f53a8'][k]; g.lineWidth = 1.6; g.stroke();
    } });
  L.n = 0; L.a = 0; L.t = 6; return L;
}

/* ------------------------------------------------ medidor grande ------------------------------------------------ */
const mezcla = (a, b, k) => 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(' ') + ')', ROJO = [255, 46, 99], GRIS = [112, 132, 186], VERDE = [0, 229, 160], colorDe = v => { const k = Math.min(1, Math.max(0, (Math.abs(v) - .12) / .5)); return mezcla(GRIS, v < 0 ? ROJO : VERDE, k); };
const ANG = 105, NT = 22; // medio giro del medidor y rayas por lado
const MED = {};
function medidor(h, tit, sub){
  const el = $(h === 'd' ? '#lmGd' : '#lmGs'); let ray = '';
  for(let i = -NT; i <= NT; i++){ const v = i / NT; ray += '<line x1="170" x2="170" y1="' + (i % 11 ? 27 : 23) + '" y2="51" transform="rotate(' + f1(v * ANG) + ' 170 160)" stroke="' + colorDe(v) + '" data-i="' + i + '" style="transition-delay:' + Math.abs(i) * 22 + 'ms"/>'; }
  el.innerHTML = '<canvas aria-hidden="true"></canvas><span class="lm-gz-k">' + esc(tit) + '</span><svg class="lm-gz-s" viewBox="0 0 340 222" role="img"><defs><linearGradient id="lmgD' + h + '" x1="0" y1="64" x2="0" y2="214" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1b2f74"/><stop offset=".62" stop-color="#0e1536"/><stop offset="1" stop-color="#0e1536" stop-opacity="0"/></linearGradient><linearGradient id="lmgE' + h + '" x1="0" y1="64" x2="0" y2="205" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4b69c4"/><stop offset="1" stop-color="#4b69c4" stop-opacity="0"/></linearGradient></defs><g class="lm-ray">' + ray + '</g><circle cx="170" cy="160" r="98" fill="url(#lmgD' + h + ')" stroke="url(#lmgE' + h + ')" stroke-width="1.6"/><path d="M78.6 135.5A94.6 94.6 0 0 1 261.4 135.5" class="lm-dial2"/>' +
    '<text x="42" y="219" text-anchor="middle">Abajo</text><text x="298" y="219" text-anchor="middle">Arriba</text>' +
    '<g class="lm-aguja"><path d="M170 66 L176.5 160 L163.5 160 Z"/></g><circle cx="170" cy="160" r="17" class="lm-eje"/><circle cx="170" cy="160" r="6" class="lm-eje2"/></svg>' +
    '<span class="lm-gz-v"></span><span class="lm-gz-d"></span><span class="lm-chs"></span><span class="lm-gz-r"></span>';
  el.title = sub; el.onclick = () => plazo(h);
  MED[h] = { el, c: corriente(el.querySelector('canvas')), ray: $$('[data-i]', el), ag: el.querySelector('.lm-aguja'), v: el.querySelector('.lm-gz-v'), d: el.querySelector('.lm-gz-d'), ch: el.querySelector('.lm-chs'), r: el.querySelector('.lm-gz-r'), s: el.querySelector('svg') };
}
function ponMedidor(h, m){
  const G = MED[h], p = m[HN[h]], x = saldo(p); G.el.className = 'lm-gz ' + cls(p.l || 0) + (state.h === h ? ' is-cur' : ''); G.el.setAttribute('aria-pressed', String(state.h === h));
  G.ag.style.transform = 'rotate(' + f1(x * ANG) + 'deg)'; G.c.a = x;
  for(const r of G.ray){ const i = +r.dataset.i, on = x === 0 ? Math.abs(i) <= 1 : i * Math.sign(x) >= 0 && Math.abs(i) <= Math.abs(x) * NT + .01; r.classList.toggle('on', on); }
  G.s.setAttribute('aria-label', p.txt); G.v.textContent = p.txt; G.d.innerHTML = dicen(p); G.r.innerHTML = p.l == null ? '' : RELOJ + '<span>' + racha(m, h) + '</span>';
  G.ch.innerHTML = m.datos.map(q => '<i class="' + (q[h] == null ? 'no' : cls(q[h])) + '" title="' + esc(q.n + ': ' + (q[h] == null ? 'sin dato' : LADO[q[h]])) + '">' + ICO[q.k] + '</i>').join('');
}

/* ------------------------------------------------ las 5 pistas, cada una con su dibujo ------------------------------------------------ */
const SIN = '<p class="lm-sin">Sin dato por ahora</p>';
function linea(p, w, h, col, id){ // precio con relleno
  const lo = Math.min(...p), hi = Math.max(...p), X = i => i * (w - 10) / (p.length - 1) + 2, Y = v => 10 + (hi - v) * (h - 22) / (hi - lo || 1), L = p.map((v, i) => (i ? 'L' : 'M') + f1(X(i)) + ' ' + f1(Y(v))).join(''), n = p.length - 1;
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" class="lm-lin" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".42"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs><path d="' + L + 'L' + f1(X(n)) + ' ' + h + 'L2 ' + h + 'Z" fill="url(#' + id + ')"/><path d="' + L + '" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><b class="lm-pto" style="--c:' + col + ';left:' + f1(X(n) / w * 100) + '%;top:' + f1(Y(p[n]) / h * 100) + '%"></b>';
}
const DIB = {
  tendencia(m, h, v){ const p = h === 'd' ? m.dib && m.dib.p4 : m.hist.p.slice(-60); if(!p || p.length < 5) return SIN; const s = [...p.slice(0, -1), ahoraP(m)], d = s[s.length - 1] / (v < 0 ? Math.max(...s) : v > 0 ? Math.min(...s) : s[0]) - 1; // cuanto lleva bajando desde lo mas alto (o subiendo desde lo mas bajo)
    return '<div class="lm-v-lin">' + linea(s, 260, 118, tinta(v), 'lmgT') + '</div><div class="lm-v-pie"><span>' + (h === 'd' ? '7 días' : '60 días') + (v < 0 ? ', desde lo más alto' : v > 0 ? ', desde lo más bajo' : '') + '</span><b class="' + cls(d) + '">' + sPct(d) + '</b></div>'; },
  fuerza(m, h, v){ const a = m.dib && m.dib.fuerza[HI[h]]; if(a == null) return SIN; const k = 50 + a * .42; // cuerda: el nudo se corre hacia el que empuja mas
    return '<div class="lm-cuerda ' + cls(v) + '" style="--k:' + f1(k) + '%"><div class="lm-cu-n"><b class="dn">Vendedores</b><b class="up">Compradores</b></div><div class="lm-cu-b"><i class="a"></i><i class="b"></i><u></u></div><div class="lm-cu-f" aria-hidden="true">' + Array.from({ length: 5 }, (_, i) => '<s style="--n:' + i + '">' + svg(v > 0 ? '<path d="M8 5l8 7-8 7"/>' : v < 0 ? '<path d="M16 5l-8 7 8 7"/>' : '<path d="M7 12h10"/>') + '</s>').join('') + '</div></div>'; },
  plazos(m, h){ const f = m.dib && m.dib.plazos[HI[h]]; if(!f) return SIN; return '<div class="lm-esc">' + ['Corto', 'Medio', 'Largo'].map((n, i) => '<div class="' + cls(f[i]) + '"><span class="lm-esc-c"><i></i>' + svg(FLECHA[f[i]]) + '</span><em>' + n + '</em></div>').join('') + '</div>'; },
  mercado(m, h){ const q = m.dib && m.dib.mercado; if(!q || !q.length) return SIN; const n = q.length, o = [...q].sort((a, b) => (b[1 + HI[h]] || 0) - (a[1 + HI[h]] || 0)), s = o.filter(x => x[1 + HI[h]] === 1).length, g = .012;
    return '<div class="lm-aro"><svg viewBox="0 0 160 160" aria-hidden="true">' + o.map((x, i) => arco(80, 80, 47, 13, x[1 + HI[h]] == null ? '#33406b' : x[1 + HI[h]] ? TINTA.up : TINTA.dn, i / n + g / 2, 1 / n - g)).join('') + '</svg>' + o.map((x, i) => { const a = (i + .5) / n * 2 * Math.PI - Math.PI / 2; return '<span title="' + x[0].toUpperCase() + '" style="left:' + f1(50 + 43.5 * Math.cos(a)) + '%;top:' + f1(50 + 43.5 * Math.sin(a)) + '%">' + logo(x[0], 19) + '</span>'; }).join('') + '<div class="lm-aro-c"><b>' + s + '<small>/' + n + '</small></b><em>suben</em></div></div>'; },
  gente(m, h){ const g = m.dib && m.dib.gente; if(!g) return SIN; const x = g[HI[h]], a = g[2] / 100 * 2 * Math.PI - Math.PI / 2, P = r => f1(80 + r * Math.cos(a)) + ' ' + f1(80 + r * Math.sin(a));
    return '<div class="lm-gen"><div class="lm-aro lm-aro-g"><svg viewBox="0 0 160 160" aria-hidden="true">' + arco(80, 80, 58, 20, TINTA.dn, x / 100 + .006, 1 - x / 100 - .012) + arco(80, 80, 58, 20, TINTA.up, .006, x / 100 - .012) + '<path d="M' + P(43) + 'L' + P(74) + '" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><div class="lm-aro-c">' + ICO.gente + '</div></div><ul><li><i class="up"></i><b>' + x + '</b> de 100 creen que sube</li><li><i class="dn"></i><b>' + (100 - x) + '</b> de 100 creen que baja</li><li><i class="ra"></i>Lo normal: ' + g[2] + ' y ' + (100 - g[2]) + '</li></ul></div>'; },
};
function pistas(m){
  const h = state.h; $('#lmPisSub').innerHTML = 'Lo que dice cada una en <b>' + (h === 'd' ? 'estos días' : 'estas semanas') + '</b>. Con ellas se mueve la aguja.';
  $('#lmPistas').innerHTML = m.datos.map(q => { const v = q[h]; return '<article class="lm-pi ' + cls(v || 0) + '" data-p="' + q.k + '"><header><span class="lm-pi-i">' + ICO[q.k] + '</span><h3>' + esc(q.n) + '</h3></header><div class="lm-pi-d">' + DIB[q.k](m, h, v) + '</div><footer>' + flecha(v) + '<span>' + esc(h === 'd' ? q.td : q.ts) + '</span></footer></article>'; }).join('');
}

/* ------------------------------------------------ pintar ------------------------------------------------ */
const BN = 'https://data-api.binance.vision/api/v3/', GT = 'https://api.gateio.ws/api/v4/', OK = 'https://www.okx.com/api/v5/market/'; // solo para el precio que se ve moverse
const hoy24 = {}; // las ultimas 24 horas de cada moneda, en vivo (solo para verlas)
async function trae24(k){
  const g = hoy24[k]; if(g && Date.now() - g.at < 6e4) return; const [q, c] = MON[k].v.includes(':') ? MON[k].v.split(':') : ['', MON[k].v];
  try { const j = await RAP.pideJSON(q === 'f' ? GT + 'futures/usdt/candlesticks?contract=' + c + '_USDT&interval=15m&limit=97' : q === 's' ? GT + 'spot/candlesticks?currency_pair=' + c + '_USDT&interval=15m&limit=97' : q ? OK + 'candles?instId=' + c + '-USDT-SWAP&bar=15m&limit=97' : BN + 'klines?symbol=' + c + 'USDT&interval=15m&limit=97', { limite: 8000 }),
      p = (q === 'o' ? j.data.slice().reverse() : j).map(x => +(q === 'f' ? x.c : q === 's' ? x[2] : x[4])).filter(x => x > 0); if(p.length > 20){ hoy24[k] = { at: Date.now(), p }; if(state.asset === k && R && R.m[k]) pinta24(); } } catch(e){}
}
function pinta24(){
  const el = $('#lm24'), m = M(); if(!el || !m) return; const g = hoy24[m.k]; el.classList.toggle('no', !g); if(!g) return;
  const p = [...g.p.slice(0, -1), ahoraP(m)], d = p[p.length - 1] / p[0] - 1; el.style.setProperty('--m', Math.max(78, 26 + 6.8 * corto(Math.max(...p)).length) + 'px'); el.innerHTML = '<span>Últimas 24 horas</span><div class="lm-v-lin">' + linea(p, 460, 110, tinta(d), 'lmg24') + '</div><i>' + corto(Math.max(...p)) + '</i><i>' + corto(Math.min(...p)) + '</i>';
}
function fichas(){ // las monedas de la barra: aro de afuera = semanas, aro de adentro = dias, un pedazo por pista
  const el = $('#lmAssets'), aro = (x, h, r) => { const o = x ? x.datos.map(q => q[h]).sort((a, b) => (b || 0) - (a || 0)) : [0, 0, 0, 0, 0]; return o.map((v, i) => arco(32, 32, r, 4.5, v ? tinta(v) : '#4a5a8c', i / 5 + .012, .176)).join(''); }, izq = el.scrollLeft, sola = state.barra.length < 2;
  el.innerHTML = state.barra.map(k => { const x = R.m[k], c = MON[k], l = p => '<i class="' + cls(x[p].l || 0) + '">' + (p === 'dias' ? 'Días ' : 'Semanas ') + (x[p].l == null ? '–' : svg(FLECHA[x[p].l])) + '</i>';
    return '<div class="lm-mo-w"><button type="button" role="radio" class="lm-mo' + (x ? '' : malas.has(k) ? ' no' : ' va') + '" data-k="' + k + '" aria-checked="' + (k === state.asset) + '"><span class="lm-mo-a"><svg viewBox="0 0 64 64" aria-hidden="true">' + aro(x, 's', 29) + aro(x, 'd', 22.5) + '</svg>' + logo(k, 30) + '</span><span class="lm-mo-t"><b><em>' + esc(c.n) + '</em><em class="c">' + esc(c.c) + '</em></b><span class="lm-mo-p"></span><span class="lm-mo-c"></span></span><span class="lm-mo-l">' + (x ? l('dias') + l('semanas') : '') + '</span></button>' + (sola ? '' : '<button type="button" class="lm-mo-x" data-x="' + k + '" title="Quitar de tu barra" aria-label="Quitar ' + esc(c.n) + ' de tu barra">' + EQUIS + '</button>') + '</div>'; }).join('');
  el.scrollLeft = izq; el.onclick = e => { const x = e.target.closest('[data-x]'), b = e.target.closest('[data-k]'); if(x) quita(x.dataset.x); else if(b && (b.dataset.k !== state.asset || !R.m[b.dataset.k])) abre(b.dataset.k); }; precios();
}
function precios(){ for(const k of state.barra){ const b = $('#lmAssets [data-k="' + k + '"]'), x = R.m[k] || { k, precio: null, cambio: null }; if(!b) continue; const p = precio(ahoraP(x)), e = b.querySelector('.lm-mo-p'); e.textContent = p; e.classList.toggle('lg', p.length > 9); const c = b.querySelector('.lm-mo-c'), v = ahoraD(x); c.textContent = sPct(v); c.className = 'lm-mo-c ' + cls(v); } }
function pintaPrecio(){
  if(!R) return; precios(); const m = M(); if(!m) return; const p = ahoraP(m), d = ahoraD(m), e = $('#lmPrecio');
  if(e){ const an = +e.dataset.v; if(an && an !== p && e.dataset.k === m.k && !QUIETO.matches){ e.classList.remove('sb', 'bj'); void e.offsetWidth; e.classList.add(p > an ? 'sb' : 'bj'); } e.dataset.v = p; e.dataset.k = m.k; e.textContent = precio(p); e.classList.toggle('lg', precio(p).length > 9); $('#lmCambio').textContent = d == null ? '' : sPct(d) + ' en 24 h'; $('#lmCambio').className = cls(d); }
  profundidad(m); pinta24();
}
function centro(m){
  const ahora = Date.now() / 1000, N = R.noticias, prox = N && N.lista.find(e => e.t > ahora - 1800), cerca = prox && prox.t - ahora < 86400 ? prox : null;
  $('#lmCen').innerHTML = '<div class="lm-cen-a"><div class="lm-cen-t">' + logo(m.k, 54) + '<div><span>' + esc(m.nombre) + '</span><b id="lmPrecio"></b></div><em id="lmCambio"></em></div><p class="lm-fr" id="lmFrase" aria-live="polite">' + esc(m.frase) + '</p>' +
    (m.choca ? '<p class="lm-av">' + OJO + '<span>Cuando los plazos chocan, lo prudente es ir con más cuidado o esperar a que se pongan de acuerdo.</span></p>' : '') +
    (cerca ? '<p class="lm-av">' + CAMPANA + '<span><b>' + esc(cerca.n) + '</b> (EE. UU.) ' + (cerca.t < ahora ? 'acaba de salir' : 'sale ' + faltan(cerca.t - ahora)) + '. Puede mover el precio de golpe.</span></p>' : '') + '</div><div class="lm-24 no" id="lm24"></div>';
  pinta24(); trae24(m.k);
}
function torta(m){
  const h = state.h, H = m.hist[h], c = { 1: 0, 0: 0, '-1': 0 }; let n = 0; for(const x of H) if(x != null){ c[x]++; n++; } if(!n) return;
  const gana = [1, 0, -1].reduce((a, b) => c[b] > c[a] ? b : a, 1), g = .008; let ini = 0, s = '';
  for(const l of [1, 0, -1]){ const k = c[l] / n; if(c[l]) s += arco(100, 100, 74, l === gana ? 30 : 22, l ? tinta(l) : '#5a6ba3', ini + g / 2, Math.max(.004, k - g), ' class="lm-gira"'); ini += k; }
  $('#lmTorN').textContent = n; $('#lmTorSub').innerHTML = 'Qué dijo la lectura de <b>' + (h === 'd' ? 'los días' : 'las semanas') + '</b>';
  $('#lmTorta').innerHTML = '<div class="lm-to-g"><svg viewBox="0 0 200 200" role="img" aria-label="' + c[1] + ' días para arriba, ' + c[0] + ' sin rumbo claro y ' + c[-1] + ' para abajo">' + s + '</svg><div class="lm-aro-c"><b class="' + cls(gana) + '">' + Math.round(c[gana] / n * 100) + ' %</b><em>' + (gana ? LADO[gana].toLowerCase() : 'sin rumbo') + '</em></div></div><ul>' + [1, 0, -1].map(l => '<li><i class="' + cls(l) + '"></i><span>' + LADO[l] + '</span><b>' + dias(c[l]) + '</b></li>').join('') + '</ul>';
}
let MAR = null;
function pintaMar(m){
  const el = $('#lmMar'), v = m.movido; if(!MAR){ el.innerHTML = '<div class="lm-mar-t"><b></b><span></span></div><canvas aria-hidden="true"></canvas><div class="lm-mar-e"><u></u><i>Quieto</i><i>Normal</i><i>Movido</i></div>'; MAR = mar(el.querySelector('canvas')); }
  const b = el.querySelector('b'), s = el.querySelector('span'), u = el.querySelector('u'); if(!v){ b.textContent = 'Sin dato'; s.textContent = ''; u.style.left = '50%'; return; }
  b.textContent = v.txt; s.innerHTML = esc(v.sub) + ' <strong>' + nf(v.dia * 100, 1) + ' % por día</strong> esta semana.'; MAR.a = v.n / 100; u.style.left = Math.max(2, Math.min(98, v.n)) + '%';
}
function profundidad(m){ // columna de agua: arriba el techo del mes, abajo el piso; al lado, cuanto ha cambiado
  const el = $('#lmProf'), p = ahoraP(m), H = m.hist, n = H.p.length, mes = m.dib && m.dib.mes || [Math.min(...H.p.slice(-30)), Math.max(...H.p.slice(-30))], lo = Math.min(mes[0], p), hi = Math.max(mes[1], p), k = (p - lo) / (hi - lo || 1), hace = d => H.p[n - 1 - d] ? p / H.p[n - 1 - d] - 1 : null;
  const F = [['24 h', ahoraD(m)], ['7 días', hace(7)], ['30 días', hace(30)], ['90 días', hace(90)]].filter(x => x[1] != null), mx = Math.max(.02, ...F.map(x => Math.abs(x[1])));
  if(!el.children.length) el.innerHTML = '<div class="lm-col"><span class="t"></span><div class="lm-agua"><u></u></div><span class="p"></span></div><div class="lm-pr-d"><p></p><ul></ul></div>';
  el.querySelector('.t').innerHTML = 'Techo <b>' + corto(hi) + '</b>'; el.querySelector('.p').innerHTML = 'Piso <b>' + corto(lo) + '</b>'; el.querySelector('u').style.bottom = f1(k * 100) + '%';
  el.querySelector('p').innerHTML = k > .8 ? '<b>Cerca del techo</b> del mes' : k < .2 ? '<b>Cerca del piso</b> del mes' : k > .55 ? 'En la <b>parte de arriba</b> del mes' : k < .45 ? 'En la <b>parte de abajo</b> del mes' : 'En la <b>mitad</b> del mes';
  const ul = el.querySelector('ul'); if(ul.children.length !== F.length) ul.innerHTML = F.map(() => '<li><span></span><div><i></i></div><b></b></li>').join('');
  F.forEach(([t, v], i) => { const li = ul.children[i], b = li.querySelector('i'), a = Math.abs(v) / mx * 50; li.querySelector('span').textContent = t; li.querySelector('b').textContent = sPct(v); li.querySelector('b').className = cls(v); b.className = cls(v); b.style.width = f1(Math.max(1, a)) + '%'; b.style.left = v < 0 ? f1(50 - Math.max(1, a)) + '%' : '50%'; });
}
function veces(m){ // de cada 100 veces: cuantas trajeron una subida fuerte y cuantas una caida fuerte
  const l = m.semanas.l; if(l == null){ $('#lmVecesSub').textContent = ''; $('#lmVeces').innerHTML = SIN; return; } const V = (m.grande ? R.veces : R.vecesOtras)[l], cua = (n, c) => '<div class="lm-cien ' + c + '" aria-hidden="true">' + Array.from({ length: 100 }, (_, i) => '<i' + (i < n ? ' class="on" style="--d:' + i * 9 + 'ms"' : '') + '></i>').join('') + '</div>';
  $('#lmVecesSub').textContent = V.tit; $('#lmVeces').innerHTML = '<div class="lm-ve"><div>' + cua(V.sube, 'up') + '<p><b class="up">' + V.sube + ' de cada 100</b>subida fuerte</p></div><div>' + cua(V.cae, 'dn') + '<p><b class="dn">' + V.cae + ' de cada 100</b>caída fuerte</p></div></div><p class="lm-ve-f">' + esc(V.fin) + '</p><p class="lm-nota">' + esc(m.grande ? R.textos.vecesNota : R.textos.vecesNotaOtras) + '</p>';
}
function noticias(){
  const N = R.noticias, el = $('#lmNoticias'), ahora = Date.now() / 1000; $('#lmNotSub').textContent = 'No cuentan como pista: solo avisan. Una noticia fuerte puede mover el precio de golpe para cualquier lado.';
  if(!N){ el.innerHTML = '<p class="lm-nada">No se pudo leer el calendario ahora. Se vuelve a intentar solo.</p>'; return; }
  const D = N.dias || 7, L = N.lista.filter(e => e.t > ahora - 1800), hoy = new Date(); hoy.setHours(0, 0, 0, 0); const t0 = hoy.getTime() / 1000, X = t => Math.max(0, Math.min(100, (t - t0) / ((D + 1) * 86400) * 100)), px = L.find(e => e.t > ahora);
  const col = Array.from({ length: D + 1 }, (_, i) => { const d = new Date(hoy); d.setDate(d.getDate() + i); return '<span' + (i ? '' : ' class="hoy"') + '><em>' + (i ? d.toLocaleDateString('es', { weekday: 'short' }).replace('.', '') : 'hoy') + '</em>' + d.getDate() + '</span>'; }).join('');
  el.innerHTML = '<div class="lm-caja lm-cta">' + (px ? '<div class="lm-aro lm-aro-n"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="68" fill="none" stroke="#22315f" stroke-width="10"/><g id="lmCtaA"></g></svg><div class="lm-aro-c"><b id="lmCta" data-t="' + px.t + '"></b><em>para la próxima</em></div></div>' : '<div class="lm-calma">' + CAMPANA + '<b>Semana tranquila</b></div>') + '</div>' +
    '<div class="lm-caja lm-tl"><div class="lm-tl-d" style="--n:' + (D + 1) + '">' + col + '<u style="left:' + f1(X(ahora)) + '%"></u>' + L.map(e => '<i style="left:' + f1(X(e.t)) + '%"' + (e.t - ahora < 86400 ? ' class="ya"' : '') + ' title="' + esc(e.n) + '">' + CAMPANA + '</i>').join('') + '</div>' +
    (L.length ? '<ul class="lm-not">' + L.map(e => '<li' + (e.t - ahora < 86400 ? ' class="ya"' : '') + '><span><b>' + esc(fdia(e.t)) + '</b> ' + esc(hora(e.t)) + '</span><strong>' + esc(e.n) + '</strong><em>' + faltan(e.t - ahora) + '</em></li>').join('') + '</ul><p class="lm-nota">Estados Unidos, en la hora de tu aparato.</p>' : '<p class="lm-nada">No hay noticias fuertes de Estados Unidos en los próximos ' + D + ' días.</p>') + '</div>';
  cuenta();
}
function cuenta(){ // la cuenta regresiva
  const b = $('#lmCta'); if(!b) return; const s = +b.dataset.t - Date.now() / 1000; if(s <= 0){ noticias(); return; }
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), q = Math.floor(s % 3600 / 60), z = x => String(x).padStart(2, '0'); b.textContent = d ? d + ' d ' + h + ' h' : h + ':' + z(q) + ':' + z(Math.floor(s % 60)); b.classList.toggle('ya', !d);
  const k = 1 - Math.min(1, s / (d ? 7 * 86400 : 86400)); $('#lmCtaA').innerHTML = arco(80, 80, 68, 10, d ? '#5b8def' : '#ffc042', 0, Math.max(.01, k), ' stroke-linecap="round"');
}
function plazos(){ $$('.lm-sel').forEach(el => { if(!el.children.length){ el.innerHTML = '<button type="button" role="radio" data-h="d">Días</button><button type="button" role="radio" data-h="s">Semanas</button>'; el.onclick = e => { const b = e.target.closest('button'); if(b) plazo(b.dataset.h); }; } $$('button', el).forEach(b => b.setAttribute('aria-checked', String(b.dataset.h === state.h))); }); }
function plazo(h){ const m = M(); if(h === state.h || !m) return; state.h = h; save(); plazos(); ponMedidor('d', m); ponMedidor('s', m); pistas(m); torta(m); hist(m); }
function pinta(soloMoneda){
  if(!R) return; const primera = $('#lmView').hidden; $('#lmView').hidden = false; const m = M(), T = R.textos, ahora = Date.now() / 1000;
  if(!m){ fichas(); avisoCarga(state.asset); if(!soloMoneda && !malas.has(state.asset)) traeUna(state.asset); return; }
  $('#lmView').classList.remove('is-carga'); $('#lmCarga').hidden = true;
  if(!MED.d){ medidor('d', T.dias[0], T.dias[1]); medidor('s', T.semanas[0], T.semanas[1]); void $('#lmGd').offsetWidth; }
  if(!soloMoneda || !$('#lmAssets').children.length) fichas(); else $$('#lmAssets [data-k]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.k === state.asset)));
  centro(m); pintaPrecio(); plazos(); const agujas = () => { ponMedidor('d', m); ponMedidor('s', m); }; primera ? requestAnimationFrame(() => requestAnimationFrame(agujas)) : agujas(); pistas(m); torta(m); pintaMar(m); veces(m); hist(m);
  if(primera) aLaVista();
  if(!soloMoneda || !$('#lmUso').children.length){ noticias(); $('#lmUso').innerHTML = '<ol>' + T.uso.map((x, i) => '<li><i>' + (i + 1) + '</i><p>' + x + '</p></li>').join('') + '</ol>'; $('#lmOjo').innerHTML = OJO + '<span>' + T.ojo + '</span>'; }
  $('#lmPie').textContent = 'Lectura con datos cerrados a las ' + hora(m.hasta) + ' del ' + fdia(m.hasta) + '. Se renueva sola.' + (ahora - m.hasta > 6 * 3600 ? ' Viene atrasada: todavía no llega la siguiente.' : ''); arranca();
}

/* precio de los ultimos meses con el color de la lectura del plazo elegido, y dos franjas abajo (dias y semanas) */
function hist(m){
  const el = $('#lmHist'), H = m.hist, W = Math.max(280, el.clientWidth || 900), A = Math.max(W < 560 ? 250 : 320, el.clientHeight), iz = 8, de = Math.max(68, 16 + 6.7 * Math.max(...[Math.min(...m.hist.p), Math.max(...m.hist.p)].map(v => corto(v).length))), ar = 16, ab = 76, n = H.p.length, B = A - ab; if(n < 2) return;
  const lo = Math.min(...H.p), hi = Math.max(...H.p), X = i => iz + i * (W - iz - de) / (n - 1), Y = p => ar + (hi - p) * (B - ar) / (hi - lo || 1), Q = H[state.h], an = (W - iz - de) / (n - 1), c0 = l => l ? tinta(l) : '#8ea0cf';
  $('#lmHistTit').textContent = 'Cómo venía ' + m.nombre;
  let g = '<defs>' + [1, 0, -1].map(l => '<linearGradient id="lmgH' + (l + 1) + '" x1="0" y1="' + ar + '" x2="0" y2="' + B + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="' + c0(l) + '" stop-opacity=".42"/><stop offset="1" stop-color="' + c0(l) + '" stop-opacity=".03"/></linearGradient>').join('') + '</defs>';
  for(const p of [hi, (hi + lo) / 2, lo]) g += '<line x1="' + iz + '" x2="' + (W - de) + '" y1="' + f1(Y(p)) + '" y2="' + f1(Y(p)) + '" class="lm-g"/><text x="' + (W - de + 8) + '" y="' + f1(Y(p) + 4) + '">' + corto(p) + '</text>';
  for(let i = 0; i < n - 1;){ const l = Q[i] || 0; let j = i; while(j < n - 1 && (Q[j] || 0) === l) j++; let d = ''; for(let k = i; k <= j; k++) d += (k > i ? 'L' : 'M') + f1(X(k)) + ' ' + f1(Y(H.p[k])); // un tramo por color
    g += '<path d="' + d + 'L' + f1(X(j)) + ' ' + B + 'L' + f1(X(i)) + ' ' + B + 'Z" fill="url(#lmgH' + (l + 1) + ')"/><path d="' + d + '" fill="none" stroke="' + c0(l) + '" class="lm-l"/>'; i = j; }
  const franja = (k, y) => { let s = ''; for(let i = 0; i < n;){ const l = H[k][i]; let j = i; while(j < n && H[k][j] === l) j++; if(l != null) s += '<rect x="' + f1(X(i) - (i ? an / 2 : 0)) + '" y="' + y + '" width="' + f1(Math.max(1, (j - i) * an - 1.2)) + '" height="13" rx="3" fill="' + (l ? tinta(l) : '#46568c') + '"' + (k === state.h ? '' : ' opacity=".55"') + '/>'; i = j; } return s; };
  g += franja('d', A - 58) + franja('s', A - 39) + '<text x="' + (W - de + 8) + '" y="' + (A - 47) + '">Días</text><text x="' + (W - de + 8) + '" y="' + (A - 28) + '">Semanas</text>';
  for(const f of W < 560 ? [0, .5] : [0, .25, .5, .75]){ const i = Math.round(f * (n - 1)); g += '<text x="' + f1(X(i)) + '" y="' + (A - 7) + '">' + esc(fdia(H.t[i])) + '</text>'; }
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + A + '" width="' + W + '" height="' + A + '" role="img" aria-label="Precio de los últimos ' + n + ' días con el color de la lectura">' + g + '<line class="lm-cur" y1="' + ar + '" y2="' + (A - 24) + '" x1="-9" x2="-9"/></svg><b class="lm-pto" style="--c:' + c0(m[HN[state.h]].l) + ';left:' + f1(X(n - 1)) + 'px;top:' + f1(Y(H.p[n - 1])) + 'px"></b><div class="lm-tip" id="lmTip" hidden></div>';
  const tip = $('#lmTip'), cur = el.querySelector('.lm-cur'), pon = x => { cur.setAttribute('x1', x); cur.setAttribute('x2', x); }, mueve = e => { const b = el.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round((e.clientX - b.left - iz) / an))), x = X(i); pon(x); tip.hidden = false;
    tip.innerHTML = '<b>' + esc(fdia(H.t[i])) + ' · ' + precio(H.p[i]) + '</b>' + ['d', 's'].map(k => '<span>' + (k === 'd' ? 'Días' : 'Semanas') + ': <em class="' + cls(H[k][i] || 0) + '">' + (H[k][i] == null ? 'sin dato' : LADO[H[k][i]]) + '</em></span>').join(''); tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px'; };
  el.onpointermove = mueve; el.onpointerdown = mueve; el.onpointerleave = () => { tip.hidden = true; pon(-9); };
}

/* precio en vivo (solo para verlo: la lectura no cambia con esto) */
const muertos = new Set(); // si una ya no se vende con ese nombre, no se vuelve a pedir junto con las demas
async function late(){
  if(document.hidden) return; const B = state.barra.filter(k => !MON[k].v.includes(':')), otras = state.barra.filter(k => MON[k].v.includes(':')), pon = (k, p, a) => { if(p > 0) vivo[k] = { p, d: a > 0 ? p / a - 1 : null }; };
  const bn = async l => { const j = await RAP.pideJSON(BN + 'ticker/24hr?type=MINI&symbols=' + encodeURIComponent(JSON.stringify(l.map(k => MON[k].v + 'USDT'))), { limite: 8000 }), q = Object.fromEntries(l.map(k => [MON[k].v + 'USDT', k])); for(const x of j) if(q[x.symbol]) pon(q[x.symbol], +x.lastPrice, +x.openPrice); };
  const una = async k => { const [q, c] = MON[k].v.split(':'); if(q === 'o'){ const x = (await RAP.pideJSON(OK + 'ticker?instId=' + c + '-USDT-SWAP', { limite: 8000 })).data[0]; pon(k, +x.last, +x.open24h); return; } const x = (await RAP.pideJSON(q === 'f' ? GT + 'futures/usdt/tickers?contract=' + c + '_USDT' : GT + 'spot/tickers?currency_pair=' + c + '_USDT', { limite: 8000 }))[0]; pon(k, +x.last, +x.last / (1 + x.change_percentage / 100)); };
  const vivas = B.filter(k => !muertos.has(k));
  await Promise.all([vivas.length ? bn(vivas).catch(e => e.status === 400 ? Promise.all(vivas.map(k => bn([k]).catch(x => { if(x.status === 400) muertos.add(k); }))) : 0) : 0, ...otras.map(k => una(k).catch(() => {}))]);
  pintaPrecio(); if(R && M()) trae24(state.asset);
}
let ultima = Date.now(); const renueva = () => { if(!document.hidden && Date.now() - ultima > 5 * 6e4){ ultima = Date.now(); run(); } };
setInterval(late, 15000); setInterval(renueva, 60000); setInterval(() => { if(!document.hidden && R) cuenta(); }, 1000);
document.addEventListener('visibilitychange', () => { if(!document.hidden){ late(); renueva(); arranca(); } });
let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if(R && M()){ hist(M()); arranca(); } }, 150); });
late(); run();
})();
