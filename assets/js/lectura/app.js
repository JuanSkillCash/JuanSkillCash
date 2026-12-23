/* LECTURA DEL MERCADO - PAGINA (dic-2026). La Guarida, tarjeta 2 (gratis). Solo DIBUJA: la lectura, los textos, lo medido y lo que abre cada
   tiburon los manda el servidor de SkillCash con la sesion de quien tiene acceso (lo cerrado ni siquiera llega a la pagina).
   Candado: igual que La Guarida (WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const RAP = window.SKCRapido, $ = s => document.querySelector(s);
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

const MON = { btc: ['BTC', '#f7931a'], eth: ['ETH', '#8ea2ff'], sol: ['SOL', '#b07bff'], bnb: ['BNB', '#f0b90b'], xrp: ['XRP', '#9fb3c8'] };
const STORE = 'skc-lectura-estado-v1', state = { asset: 'btc', nivel: 'gratis' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!MON[state.asset]) state.asset = 'btc';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let R = null, deAntes = false; const vivo = {};

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const precio = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, v >= 10000 ? 0 : v >= 100 ? 2 : v >= 1 ? 3 : 4);
const sPct = v => v == null || !isFinite(v) ? '' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v * 100), 1) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : 'ig';
const fdia = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short' });
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const faltan = s => s < 0 ? 'acaba de salir' : s < 5400 ? 'en ' + Math.max(1, Math.round(s / 60)) + ' min' : s < 129600 ? 'en ' + Math.round(s / 3600) + ' horas' : 'en ' + Math.round(s / 86400) + ' días';
const LADO = { 1: 'Para arriba', 0: 'Sin rumbo claro', '-1': 'Para abajo' };
const FLECHA = { 1: '<path d="M12 19V5"/><path d="M5.5 11.5L12 5l6.5 6.5"/>', 0: '<path d="M4 12h16"/><path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/>', '-1': '<path d="M12 5v14"/><path d="M5.5 12.5L12 19l6.5-6.5"/>' };
const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const flecha = l => '<span class="lm-f ' + cls(l || 0) + '">' + svg(FLECHA[l || 0]) + '</span>';
const CANDADO = svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), CAMPANA = svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>'), OJO = svg('<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17v.2"/>');

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-lectura.juanchodigital86.workers.dev/lectura';
async function api(nivel){
  const tok = await RAP.sesion(), falla = c => { const e = new Error(c); e.code = c; return e; };
  if(!tok) throw falla('sesion');
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
  try {
    const r = await fetch(SRV, { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ nivel }) });
    if(r.status === 401 || r.status === 403) throw falla('sesion');
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); if(!j || !j.ok) throw new Error('servidor'); return j;
  } finally { clearTimeout(t); }
}
const stEl = $('#lmStatus');
function status(html, err){ stEl.hidden = !html; stEl.classList.toggle('is-err', !!err); stEl.innerHTML = html || ''; }
let runId = 0;
async function run(){
  const my = ++runId, nivel = state.nivel;
  try {
    if(!R){
      const u = await RAP.ultimo('lectura', nivel, 12 * 36e5);
      if(my !== runId) return;
      if(u && !R){ R = u.v; deAntes = true; status('Lectura guardada de las ' + hora(u.at / 1000) + '. Actualizando…'); pinta(); RAP.listo(); } else status('Leyendo el mercado…');
    }
    const r = await api(nivel);
    if(my !== runId) return;
    R = r; deAntes = false; state.nivel = r.nivel; save(); RAP.recuerda('lectura', r.nivel, r); status(''); pinta(); RAP.listo();
  } catch(e){
    if(my !== runId) return;
    RAP.listo();
    if(e.code === 'sesion'){ RAP.olvida('lectura'); R = null; $('#lmView').hidden = true; status('Tu sesión venció. <a href="/herramientas/rangos">Vuelve a La Guarida</a>, inicia sesión y entra otra vez.', true); return; }
    status((R ? 'No se pudo actualizar: lo que ves es de las ' + hora(R.at) + '. ' : 'No se pudo leer el mercado ahora. ') + 'Revisa tu conexión y <button type="button" class="bc-btn" id="lmRetry">reintenta</button>', true);
    const b = $('#lmRetry'); if(b) b.onclick = run;
  }
}

/* ------------------------------------------------ pintar ------------------------------------------------ */
const M = () => R && (R.monedas.find(x => x.k === state.asset) || R.monedas[0]);
function pintaPrecio(){
  const m = M(), v = vivo[state.asset], c = v ? v.d : m && m.cambio;
  $('#lmPrecio').textContent = precio(v ? v.p : m && m.precio); $('#lmCambio').textContent = c == null ? '' : sPct(c) + ' en 24 h'; $('#lmCambio').className = cls(c);
}
function tarjeta(p, tit, sub){
  const l = p.l, igual = l > 0 ? p.arriba : l < 0 ? p.abajo : 0;
  let pie = l == null ? '' : p.de === 1 ? 'Lo dice la tendencia del precio.' : l ? '<b>' + igual + ' de ' + p.de + '</b> datos dicen lo mismo.' : '<b>' + p.arriba + '</b> para arriba, <b>' + p.abajo + '</b> para abajo y <b>' + (p.de - p.arriba - p.abajo) + '</b> sin decidirse.';
  if(p.de > 1) pie = '<span class="lm-pts" aria-hidden="true">' + Array.from({ length: p.de }, (_, i) => '<i class="' + (i < p.arriba ? 'up' : i >= p.de - p.abajo ? 'dn' : 'ig') + '"></i>').join('') + '</span><span>' + pie + '</span>';
  return '<div class="lm-pl ' + cls(l || 0) + '"><div class="lm-pl-k">' + esc(tit) + '</div><div class="lm-pl-m">' + flecha(l) + '<div><div class="lm-pl-v">' + esc(p.txt) + '</div><div class="lm-pl-s">' + esc(sub) + '</div></div></div><div class="lm-pl-p">' + pie + '</div></div>';
}
const celda = (v, t) => '<div class="lm-cel ' + cls(v || 0) + '">' + flecha(v) + '<span>' + esc(t) + '</span></div>';
function pinta(){
  if(!R) return;
  $('#lmView').hidden = false;
  const m = M(), T = R.textos, ahora = Date.now() / 1000, N = R.noticias, prox = N && N.lista.find(e => e.t > ahora - 1800), cerca = prox && prox.t - ahora < 86400 ? prox : null;
  pintaPrecio();
  $('#lmFrase').innerHTML = '<p class="lm-fr">' + esc(m.frase) + '</p>' + (m.choca ? '<p class="lm-av">' + OJO + '<span>Cuando los plazos chocan, lo prudente es ir con más cuidado o esperar a que se pongan de acuerdo.</span></p>' : '') +
    (cerca ? '<p class="lm-av">' + CAMPANA + '<span><b>' + esc(cerca.n) + '</b> (EE. UU.) ' + (cerca.t < ahora ? 'acaba de salir' : 'sale ' + faltan(cerca.t - ahora)) + '. Puede mover el precio de golpe.</span></p>' : '');
  $('#lmPlazos').innerHTML = tarjeta(m.dias, T.dias[0], T.dias[1]) + tarjeta(m.semanas, T.semanas[0], T.semanas[1]);
  $('#lmDatos').innerHTML = '<div class="lm-tab" role="table"><div class="lm-tr lm-th" role="row"><span></span><span>' + esc(T.dias[0]) + '</span><span>' + esc(T.semanas[0]) + '</span></div>' +
    m.datos.map(d => '<div class="lm-tr" role="row"><b>' + esc(d.n) + '</b><div data-k="' + esc(T.dias[0]) + '">' + celda(d.d, d.td) + '</div><div data-k="' + esc(T.semanas[0]) + '">' + celda(d.s, d.ts) + '</div></div>').join('') +
    '<div class="lm-tr lm-news" role="row"><b>Noticias que vienen</b><div class="lm-ancha"><div class="lm-cel">' + '<span class="lm-f">' + CAMPANA + '</span><span>' + esc(T.noticias) + '</span></div></div></div>' +
    R.cerrados.map(c => '<div class="lm-tr lm-cerr" role="row"><b>' + esc(c.n) + '</b><div class="lm-ancha"><div class="lm-cel"><span class="lm-f">' + CANDADO + '</span><span>Se abre al llegar a <b>' + esc(c.tiburon) + '</b></span></div></div></div>').join('') + '</div>';
  $('#lmNoticias').innerHTML = !N ? '<p class="bc-dim lm-nada">No se pudo leer el calendario ahora. Se vuelve a intentar solo.</p>' : !N.lista.length ? '<p class="bc-dim lm-nada">No hay noticias fuertes de Estados Unidos en los próximos 7 días.</p>' :
    '<ul class="lm-not">' + N.lista.map(e => '<li' + (e.t - ahora < 86400 ? ' class="is-cerca"' : '') + '><span class="lm-not-t"><b>' + esc(fdia(e.t)) + '</b>' + esc(hora(e.t)) + '</span><span>' + esc(e.n) + '</span><span class="lm-not-f">' + faltan(e.t - ahora) + '</span></li>').join('') + '</ul><p class="bc-dim lm-nota">Estados Unidos, en la hora de tu aparato.</p>';
  $('#lmTodas').innerHTML = '<div class="lm-todas"><div class="lm-to lm-to-h"><span></span><span>Días</span><span>Semanas</span></div>' + R.monedas.map(x => '<button type="button" class="lm-to' + (x.k === m.k ? ' is-cur' : '') + '" data-k="' + x.k + '"><span class="lm-to-n"><i style="background:' + MON[x.k][1] + '"></i>' + esc(x.nombre) + '</span>' + [x.dias, x.semanas].map(p => '<span class="lm-to-v ' + cls(p.l || 0) + '">' + flecha(p.l) + '<em>' + esc(p.txt) + '</em></span>').join('') + '</button>').join('') + '</div>';
  $('#lmTodas').querySelectorAll('button').forEach(b => { b.onclick = () => { cambia(b.dataset.k); window.scrollTo({ top: 0, behavior: 'smooth' }); }; });
  $('#lmUso').innerHTML = '<ol>' + T.uso.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  $('#lmSerio').innerHTML = '<p class="lm-ojo">' + T.ojo + '</p><p>' + T.medido + '</p><p>' + T.medidoDias + '</p>';
  $('#lmPie').textContent = 'Lectura con datos cerrados a las ' + hora(R.hasta) + ' del ' + fdia(R.hasta) + '. Se renueva sola.' + (ahora - R.hasta > 6 * 3600 ? ' Viene atrasada: todavía no llega la siguiente.' : '');
  if(!$('#lmNiveles').children.length || $('#lmNiveles').dataset.de !== R.nivel){ $('#lmNiveles').dataset.de = R.nivel; seg($('#lmNiveles'), R.niveles.map(x => [x[0], esc(x[1])]), R.nivel, k => { state.nivel = k; save(); run(); }); $('#lmComo').hidden = R.niveles.length < 2; aLaVista($('#lmNiveles')); }
  hist(m);
}

/* precio de los ultimos meses pintado del color que tenia la lectura de semanas, y dos franjas abajo (dias y semanas) */
function hist(m){
  const el = $('#lmHist'), H = m.hist, W = Math.max(300, el.clientWidth || 900), A = W < 560 ? 230 : 280, iz = 6, de = 58, ar = 10, ab = 64, n = H.p.length; if(n < 2) return;
  const lo = Math.min(...H.p), hi = Math.max(...H.p), X = i => iz + i * (W - iz - de) / (n - 1), Y = p => ar + (hi - p) * (A - ar - ab) / (hi - lo || 1), col = { 1: 'var(--bc-buy)', 0: '#8891ad', '-1': 'var(--bc-sell)' };
  $('#lmHistTit').textContent = 'Cómo venía ' + m.nombre;
  let g = '';
  for(const p of [hi, (hi + lo) / 2, lo]) g += '<line x1="' + iz + '" x2="' + (W - de) + '" y1="' + Y(p).toFixed(1) + '" y2="' + Y(p).toFixed(1) + '" class="lm-g"/><text x="' + (W - de + 7) + '" y="' + (Y(p) + 4).toFixed(1) + '">' + precio(p >= 1000 ? Math.round(p) : p).replace(/,\d+$/, p >= 1000 ? '' : '$&') + '</text>';
  for(let i = 1; i < n; i++) g += '<line x1="' + X(i - 1).toFixed(1) + '" y1="' + Y(H.p[i - 1]).toFixed(1) + '" x2="' + X(i).toFixed(1) + '" y2="' + Y(H.p[i]).toFixed(1) + '" class="lm-l" style="stroke:' + col[H.s[i - 1] || 0] + '"/>';
  const an = (W - iz - de) / (n - 1), franja = (k, y) => H[k].map((l, i) => '<rect x="' + (X(i) - an / 2).toFixed(1) + '" y="' + y + '" width="' + (an + .4).toFixed(1) + '" height="9" fill="' + (l == null ? 'transparent' : l ? col[l] : '#46506f') + '"/>').join('');
  g += franja('d', A - 46) + franja('s', A - 31) + '<text x="' + (W - de + 7) + '" y="' + (A - 38) + '">Días</text><text x="' + (W - de + 7) + '" y="' + (A - 23) + '">Semanas</text>';
  for(const f of W < 560 ? [0, .5] : [0, .25, .5, .75]) { const i = Math.round(f * (n - 1)); g += '<text x="' + X(i).toFixed(1) + '" y="' + (A - 5) + '">' + esc(fdia(H.t[i])) + '</text>'; }
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + A + '" width="' + W + '" height="' + A + '" role="img" aria-label="Precio de los últimos ' + n + ' días con el color de la lectura">' + g + '<line id="lmCur" class="lm-cur" y1="' + ar + '" y2="' + (A - 20) + '" x1="-9" x2="-9"/></svg><div class="lm-tip" id="lmTip" hidden></div>';
  const tip = $('#lmTip'), mueve = e => { const b = el.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round((e.clientX - b.left - iz) / an))), x = X(i);
    $('#lmCur').setAttribute('x1', x); $('#lmCur').setAttribute('x2', x); tip.hidden = false; tip.innerHTML = '<b>' + esc(fdia(H.t[i])) + ' · ' + precio(H.p[i]) + '</b><span>Días: <em class="' + cls(H.d[i] || 0) + '">' + (H.d[i] == null ? 'sin dato' : LADO[H.d[i]]) + '</em></span><span>Semanas: <em class="' + cls(H.s[i] || 0) + '">' + (H.s[i] == null ? 'sin dato' : LADO[H.s[i]]) + '</em></span>';
    tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px'; };
  el.onpointermove = mueve; el.onpointerdown = mueve; el.onpointerleave = () => { tip.hidden = true; $('#lmCur').setAttribute('x1', -9); $('#lmCur').setAttribute('x2', -9); };
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function seg(el, items, cur, cb){
  el.innerHTML = items.map(([k, h]) => '<button type="button" role="radio" data-k="' + esc(k) + '" aria-checked="' + (k === cur) + '">' + h + '</button>').join('');
  el.onclick = e => { const b = e.target.closest('button'); if(!b || b.getAttribute('aria-checked') === 'true') return; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); cb(b.dataset.k); };
}
const aLaVista = el => { const b = el.querySelector('[aria-checked="true"]'); if(b && el.scrollWidth > el.clientWidth) el.scrollLeft = b.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2; };
function cambia(k){ state.asset = k; save(); $('#lmAssets').querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x.dataset.k === k))); aLaVista($('#lmAssets')); pinta(); }
seg($('#lmAssets'), Object.entries(MON).map(([k, x]) => [k, '<i style="background:' + x[1] + '"></i>' + x[0]]), state.asset, cambia);

/* precio en vivo (solo para verlo: la lectura no cambia con esto) */
async function late(){
  if(document.hidden) return;
  try {
    const s = Object.keys(MON).map(k => '"' + k.toUpperCase() + 'USDT"').join(','), j = await RAP.pideJSON('https://data-api.binance.vision/api/v3/ticker/24hr?type=MINI&symbols=' + encodeURIComponent('[' + s + ']'), { limite: 8000 });
    for(const x of j){ const k = String(x.symbol).replace('USDT', '').toLowerCase(); if(MON[k] && +x.lastPrice > 0) vivo[k] = { p: +x.lastPrice, d: +x.lastPrice / +x.openPrice - 1 }; }
    pintaPrecio();
  } catch(e){}
}
let ultima = Date.now(); const renueva = () => { if(!document.hidden && Date.now() - ultima > 5 * 6e4){ ultima = Date.now(); run(); } };
setInterval(late, 20000); setInterval(renueva, 60000);
document.addEventListener('visibilitychange', () => { if(!document.hidden){ late(); renueva(); } });
let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if(R) hist(M()); }, 150); });
late(); run();
})();
