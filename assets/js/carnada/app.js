/* Zonas de Carnada - PAGINA (dic-2026). Solo DIBUJA: el mapa lo calcula el servidor de SkillCash con la sesion de
   quien tiene acceso. Esta pagina trae lo que el servidor no puede pedir, se lo manda y pinta lo que vuelve.
   Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#zcLock').hidden = false; $('#zcApp').classList.add('bc-locked'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const SYM = 'BTCUSDT';
const RANGOS = { '3d': { tf: '15m', ms: 9e5, n: 288 }, '7d': { tf: '30m', ms: 18e5, n: 336 }, '30d': { tf: '1h', ms: 36e5, n: 696 } };
const PESOS0 = { 5: 10, 10: 25, 25: 30, 50: 20, 100: 15 };
const PALETA = [[15,11,24],[45,28,88],[58,72,140],[42,120,142],[72,172,118],[180,215,70],[255,250,40]];
const C_L = '#3ddc97', C_S = '#ff9a3d', ZONA = 250, TIMEOUT = 9000, REFRESCO = 60e3;
const STORE = 'skc-zc-v1';
let state = { rango: '7d', brillo: 45, filtro: 5, orden: 'fuerza', pesos: Object.assign({}, PESOS0) };
try { const s = JSON.parse(localStorage.getItem(STORE) || '{}'); Object.assign(state, s); state.pesos = Object.assign({}, PESOS0, s.pesos || {}); } catch(e){}
if(!RANGOS[state.rango]) state.rango = '7d';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ formato (es-CO) ------------------------------------------------ */
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fP = v => v == null || !isFinite(v) ? '–' : nf0.format(Math.round(v));
const fUSD = v => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v);
  return a >= 1e6 ? '$' + nf1.format(v / 1e6) + ' M' : a >= 1e3 ? '$' + nf1.format(v / 1e3) + ' mil' : '$' + nf0.format(v); };
const fPct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + nf1.format(Math.abs(v)) + ' %';
const pad = n => String(n).padStart(2, '0');
const hhmm = d => { const h = d.getHours(), h12 = h % 12 || 12; return h12 + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };
const fFecha = t => { const d = new Date(t); return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) + ', ' + hhmm(d); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------ red ------------------------------------------------ */
async function getJSON(url, opt){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), TIMEOUT);
  try { const r = await fetch(url, Object.assign({ signal: ac.signal, cache: 'no-store' }, opt || {}));
    if(!r.ok){ const e = new Error('http ' + r.status); e.status = r.status; try { e.body = await r.json(); } catch(x){} throw e; }
    return await r.json(); } finally { clearTimeout(t); }
}
/* Binance (el servidor no puede pedirle: bloquea a Cloudflare) */
async function binanceVelas(R){
  const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${R.tf}&limit=${R.n}`);
  return j.map(r => [r[0], +r[1], +r[2], +r[3], +r[4]]);
}
async function binanceOI(R){
  const fin = Date.now(), ini = Math.floor(fin / R.ms) * R.ms - (R.n - 1) * R.ms, out = [], ped = [];
  for(let a = ini; a <= fin; a += 500 * R.ms){
    const b = Math.min(fin, a + 500 * R.ms - 1);
    ped.push(getJSON(`https://fapi.binance.com/futures/data/openInterestHist?symbol=${SYM}&period=${R.tf}&limit=500&startTime=${a}&endTime=${b}`));
  }
  for(const j of await Promise.all(ped)) for(const r of j) out.push([+r.timestamp, +r.sumOpenInterest]);
  return out;
}
async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try {
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    let cur = null; try { cur = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
const SRV = 'https://skillcash-liquidaciones.juanchodigital86.workers.dev';
async function servidor(body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 25000);
  try {
    const r = await fetch(SRV + '/mapa', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ const e = new Error(j.error || 'http ' + r.status); e.code = j.error || 'servidor'; e.fuentes = j.fuentes; throw e; }
    return j;
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ carga ------------------------------------------------ */
let data = null, seq = 0, cargando = false, bnCache = null, ultimoIntento = 0;
async function cargar(opt){
  opt = opt || {};
  const my = ++seq, rango = state.rango, R = RANGOS[rango];
  cargando = true; ultimoIntento = Date.now();
  if(!data || opt.nuevo) estado('cargando', 'Cargando datos reales…');
  try {
    let bn = bnCache && bnCache.rango === rango && Date.now() - bnCache.at < 55e3 ? bnCache : null;
    if(!bn){
      const [v, o] = await Promise.allSettled([binanceVelas(R), binanceOI(R)]);
      bn = { rango, at: Date.now(), velas: v.status === 'fulfilled' ? v.value : null, oi: o.status === 'fulfilled' ? o.value : null };
      if(my === seq) bnCache = bn;
    }
    if(my !== seq) return; // el usuario cambio de rango: se ignora
    const j = await servidor({ sym: SYM, rango, pesos: state.pesos, bn: { velas: bn.velas, oi: bn.oi } });
    if(my !== seq) return;
    data = decodifica(j);
    const f = j.fuentes || {}, fallas = f.fallas || [];
    const parcial = (f.oi || []).length < 2;
    estado(parcial ? 'parcial' : 'ok', `<b>Datos reales</b> · Velas ${esc(f.velas || '–')} · Interés abierto ${esc((f.oi || []).join(' + '))} · ${hhmm(new Date(j.hechoEn || Date.now()))}` +
      (parcial ? ` · <span>Falla parcial: no llegó ${esc(fallas.filter(x => x.startsWith('OI')).map(x => 'el interés abierto de ' + x.slice(3)).join(' ni ') || 'una fuente')}; se usa solo ${esc((f.oi || []).join(''))}.</span>` : ''));
    dibujaTodo();
  } catch(e){
    if(my !== seq) return;
    if(e.code === 'sesion' || e.code === 'sin-sesion') estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.', true);
    else if(e.code === 'sin-acceso') estado('error', 'Tu cuenta todavía no tiene acceso a esta herramienta.');
    else if(data && data.rango === rango) estado('viejo', `No se pudo actualizar. Se muestran los datos de las ${hhmm(new Date(data.hechoEn))}: <b>no son nuevos</b>.`, true);
    else { data = null; dibujaTodo(); estado('error', e.code === 'oi' ? 'No llegó el interés abierto de ningún exchange (Binance ni Bybit). Intenta de nuevo en un momento.' : 'No se pudieron traer los datos. Revisa tu conexión e intenta de nuevo.', true); }
  } finally { if(my === seq) cargando = false; }
}
function b64u16(s){ const bin = atob(s), u8 = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new Uint16Array(u8.buffer); }
function decodifica(j){
  const W = j.velas.length, h = j.h, qL = b64u16(j.qL), qS = b64u16(j.qS), top = j.top;
  const L = new Float32Array(W * h), S = new Float32Array(W * h);
  for(let i = 0; i < W * h; i++){ const a = qL[i] / 65535, b = qS[i] / 65535; L[i] = a * a * top; S[i] = b * b * top; }
  const velas = j.velas.map(v => ({ t: v[0], o: v[1], h: v[2], l: v[3], c: v[4] }));
  return { rango: j.rango, bin: j.bin, lo: j.lo, a: j.a, h, W, L, S, velas, ultL: j.ultL, ultS: j.ultS, hechoEn: j.hechoEn,
    pMin: (j.lo + j.a) * j.bin, pMax: (j.lo + j.a + h) * j.bin, precio: velas[W - 1].c };
}

/* ------------------------------------------------ estado ------------------------------------------------ */
const estEl = $('#zcEstado');
function estado(k, html, reintentar){
  estEl.dataset.k = k;
  estEl.innerHTML = '<span class="zc-dot"></span><span>' + html + '</span>' + (reintentar ? '<button type="button" class="bc-btn" id="zcRetry">Reintentar</button>' : '');
  $('#zcCargando').hidden = k !== 'cargando' || !!data;
  if(k === 'cargando' && !data){ $('#zcCargando').hidden = false; $('#zcCargando').textContent = 'Cargando el mapa…'; }
  if(k === 'error' && !data){ $('#zcCargando').hidden = false; $('#zcCargando').textContent = 'Sin datos'; }
  const b = $('#zcRetry'); if(b) b.onclick = () => { bnCache = null; cargar({ nuevo: true }); };
}

/* ------------------------------------------------ heatmap ------------------------------------------------ */
const cv = $('#zcCanvas'), box = $('#zcMapa'), tip = $('#zcTip');
let geo = null, img = null, imgKey = '';
function color(t){
  t = Math.max(0, Math.min(1, t)) * (PALETA.length - 1);
  const i = Math.min(PALETA.length - 2, Math.floor(t)), f = t - i, a = PALETA[i], b = PALETA[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
function techo(){
  const vals = [];
  for(let i = 0; i < data.L.length; i++){ const v = data.L[i] + data.S[i]; if(v > 0) vals.push(v); }
  if(!vals.length) return 1;
  vals.sort((x, y) => x - y);
  const p = 1 - 0.002 - 0.15 * state.brillo / 100;
  return vals[Math.min(vals.length - 1, Math.floor(p * (vals.length - 1)))] || 1;
}
function imagen(){
  const key = data.hechoEn + '|' + data.rango + '|' + state.brillo + '|' + data.W;
  if(img && imgKey === key) return img;
  const W = data.W, h = data.h, c = document.createElement('canvas'); c.width = W; c.height = h;
  const g = c.getContext('2d'), id = g.createImageData(W, h), top = techo();
  for(let i = 0; i < W; i++) for(let k = 0; k < h; k++){
    const v = data.L[i * h + k] + data.S[i * h + k], col = color(Math.pow(Math.min(1, v / top), 0.75)), p = ((h - 1 - k) * W + i) * 4;
    id.data[p] = col[0]; id.data[p + 1] = col[1]; id.data[p + 2] = col[2]; id.data[p + 3] = 255;
  }
  g.putImageData(id, 0, 0); img = c; imgKey = key; return c;
}
function niceStep(range, n){ const raw = range / n, m = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / m; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * m; }
function dibujaMapa(){
  const dpr = window.devicePixelRatio || 1, Wc = box.clientWidth, Hc = box.clientHeight;
  cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr);
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wc, Hc);
  if(!data){ geo = null; return; }
  const movil = Wc < 640, axW = movil ? 50 : 62, axH = 22, prW = Math.round((Wc - axW) * 0.16), plW = Wc - axW - prW, plH = Hc - axH;
  const y = p => plH - (p - data.pMin) / (data.pMax - data.pMin) * plH, colW = plW / data.W;
  geo = { plW, plH, prW, axW, colW, y, Wc };
  // matriz
  g.imageSmoothingEnabled = false; g.drawImage(imagen(), 0, 0, plW, plH);
  // velas
  const bw = Math.max(1, Math.min(8, colW * 0.6));
  data.velas.forEach((v, i) => {
    const x = (i + 0.5) * colW, up = v.c >= v.o; g.strokeStyle = g.fillStyle = up ? 'rgba(0,229,160,.95)' : 'rgba(255,46,99,.95)';
    g.lineWidth = 1; g.beginPath(); g.moveTo(Math.round(x) + 0.5, y(v.h)); g.lineTo(Math.round(x) + 0.5, y(v.l)); g.stroke();
    const t = y(Math.max(v.o, v.c)), b = y(Math.min(v.o, v.c)); g.fillRect(x - bw / 2, t, bw, Math.max(1, b - t));
  });
  // perfil (ultima columna, solo la ventana visible)
  g.fillStyle = '#0c1126'; g.fillRect(plW, 0, prW, plH);
  const last = data.W - 1; let mx = 0;
  for(let k = 0; k < data.h; k++) mx = Math.max(mx, data.L[last * data.h + k] + data.S[last * data.h + k]);
  const binH = plH / data.h;
  if(mx > 0) for(let k = 0; k < data.h; k++){
    const l = data.L[last * data.h + k], s = data.S[last * data.h + k]; if(l + s <= 0) continue;
    const yy = plH - (k + 1) * binH, wl = l / mx * (prW - 4), ws = s / mx * (prW - 4), hh = Math.max(1, binH - (binH > 3 ? 1 : 0));
    g.fillStyle = C_L; g.fillRect(plW + 2, yy, wl, hh); g.fillStyle = C_S; g.fillRect(plW + 2 + wl, yy, ws, hh);
  }
  g.strokeStyle = '#1f2850'; g.beginPath(); g.moveTo(plW + 0.5, 0); g.lineTo(plW + 0.5, plH); g.moveTo(0, plH + 0.5); g.lineTo(Wc, plH + 0.5); g.stroke();
  // eje de precios
  g.font = (movil ? 10 : 11) + 'px "Space Mono", monospace'; g.textBaseline = 'middle'; g.fillStyle = '#8891ad';
  const st = niceStep(data.pMax - data.pMin, movil ? 6 : 9);
  for(let p = Math.ceil(data.pMin / st) * st; p < data.pMax; p += st){
    const yy = Math.round(y(p)) + 0.5; g.strokeStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(0, yy); g.lineTo(plW + prW, yy); g.stroke();
    if(Math.abs(yy - y(data.precio)) > 14) g.fillText(fP(p), plW + prW + 6, yy);
  }
  // precio actual
  const yp = y(data.precio); g.setLineDash([5, 4]); g.strokeStyle = '#e9edf7'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, Math.round(yp) + 0.5); g.lineTo(plW + prW, Math.round(yp) + 0.5); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#e9edf7'; g.fillRect(plW + prW + 1, yp - 9, axW - 2, 18); g.fillStyle = '#0a0e1c'; g.font = 'bold ' + (movil ? 10 : 11) + 'px "Space Mono", monospace'; g.fillText(fP(data.precio), plW + prW + 4, yp);
  // eje de fechas (hora local)
  g.font = (movil ? 10 : 11) + 'px "Space Grotesk", sans-serif'; g.fillStyle = '#8891ad'; g.textBaseline = 'alphabetic';
  const nl = movil ? 2 : 5;
  for(let j = 0; j < nl; j++){
    const i = Math.round((j + 0.5) / nl * (data.W - 1)), x = (i + 0.5) * colW, s = fFecha(data.velas[i].t), w = g.measureText(s).width;
    g.fillText(s, Math.max(0, Math.min(plW - w, x - w / 2)), Hc - 6);
  }
}
function tocar(ev){
  if(!data || !geo) return;
  const r = cv.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev, x = pt.clientX - r.left, yy = pt.clientY - r.top;
  if(x < 0 || x > geo.plW || yy < 0 || yy > geo.plH){ tip.hidden = true; return; }
  const i = Math.min(data.W - 1, Math.floor(x / geo.colW)), k = Math.min(data.h - 1, Math.floor((geo.plH - yy) / geo.plH * data.h));
  const precio = data.pMin + (k + 0.5) * data.bin, l = data.L[i * data.h + k], s = data.S[i * data.h + k];
  tip.innerHTML = `<b>${esc(fFecha(data.velas[i].t))}</b><br>Precio: <b>${fP(precio)}</b><br><span class="zc-l">Longs: ${fUSD(l)}</span><br><span class="zc-s">Shorts: ${fUSD(s)}</span>`;
  tip.hidden = false;
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  tip.style.left = Math.max(4, Math.min(geo.Wc - tw - 4, x + (x > geo.plW / 2 ? -tw - 14 : 14))) + 'px';
  tip.style.top = Math.max(4, Math.min(geo.plH - th - 4, yy - th / 2)) + 'px';
}
cv.addEventListener('mousemove', tocar); cv.addEventListener('mouseleave', () => { tip.hidden = true; });
cv.addEventListener('touchstart', tocar, { passive: true }); cv.addEventListener('touchmove', tocar, { passive: true });
document.addEventListener('touchstart', e => { if(!box.contains(e.target)) tip.hidden = true; }, { passive: true });

/* ------------------------------------------------ zonas, tarjetas y tabla ------------------------------------------------ */
function zonas(){
  const m = new Map();
  for(let k = 0; k < data.ultL.length; k++){
    const l = data.ultL[k], s = data.ultS[k]; if(!(l + s > 0)) continue;
    const p = (data.lo + k) * data.bin, z = Math.floor(p / ZONA), e = m.get(z) || { z, L: 0, S: 0 };
    e.L += l; e.S += s; m.set(z, e);
  }
  const P = data.precio;
  return Array.from(m.values()).map(e => { const desde = e.z * ZONA, mid = desde + ZONA / 2;
    return { desde, hasta: desde + ZONA, L: e.L, S: e.S, v: e.L + e.S, lado: e.L >= e.S ? 'l' : 's', dist: (mid - P) / P * 100 }; });
}
function tarjetas(zs){
  const P = data.precio;
  const sh = zs.filter(z => z.dist > 0 && z.dist <= 5).sort((a, b) => b.S - a.S)[0];
  const lg = zs.filter(z => z.dist < 0 && z.dist >= -5).sort((a, b) => b.L - a.L)[0];
  let s3 = 0, l3 = 0;
  for(let k = 0; k < data.ultL.length; k++){ const p = (data.lo + k + 0.5) * data.bin, d = (p - P) / P * 100;
    if(d > 0 && d <= 3) s3 += data.ultS[k]; if(d < 0 && d >= -3) l3 += data.ultL[k]; }
  const tot = s3 + l3 || 1;
  const zona = (z, lado) => z ? `<div class="zc-big">${fP(z.desde)} – ${fP(z.hasta)}</div><div class="zc-small">${fUSD(lado === 's' ? z.S : z.L)} · a ${fPct(z.dist)}</div>` : '<div class="zc-big">–</div><div class="zc-small">Sin zonas en ±5 %</div>';
  $('#zcCards').innerHTML =
    `<div class="zc-card"><h3>Precio BTC</h3><div class="zc-big">${fP(P)}</div><div class="zc-small">Última vela · ${esc(hhmm(new Date(data.velas[data.W - 1].t)))}</div></div>` +
    `<div class="zc-card is-s"><h3>Short más fuerte arriba</h3>${zona(sh, 's')}</div>` +
    `<div class="zc-card is-l"><h3>Long más fuerte abajo</h3>${zona(lg, 'l')}</div>` +
    `<div class="zc-card"><h3>Hasta ±3 %</h3><div class="zc-split"><span style="width:${s3 / tot * 100}%"></span><span style="width:${l3 / tot * 100}%"></span></div>` +
    `<div class="zc-small"><span style="color:${C_S}">Shorts arriba ${fUSD(s3)}</span> · <span style="color:${C_L}">Longs abajo ${fUSD(l3)}</span></div></div>`;
}
function tabla(zs){
  const max = zs.reduce((a, z) => Math.max(a, z.v), 0) || 1, f = +state.filtro;
  let rows = zs.filter(z => !f || Math.abs(z.dist) <= f).sort((a, b) => b.v - a.v).slice(0, 14);
  if(state.orden === 'cerca') rows.sort((a, b) => Math.abs(a.dist) - Math.abs(b.dist));
  else if(state.orden === 'precio') rows.sort((a, b) => b.desde - a.desde);
  const head = '<thead><tr><th>Zona</th><th>Lado</th><th class="num">Distancia</th><th>Intensidad</th><th class="num">USD estimado</th></tr></thead>';
  const body = rows.length ? rows.map(z => { const it = Math.round(z.v / max * 100);
    return `<tr><td>${fP(z.desde)} – ${fP(z.hasta)}</td><td><span class="zc-lado is-${z.lado}">${z.lado === 'l' ? 'Long' : 'Short'}</span></td>` +
      `<td class="num">${fPct(z.dist)}</td><td><span class="zc-int" style="--w:${it}"><i></i>${it}</span></td><td class="num">${fUSD(z.v)}</td></tr>`; }).join('')
    : '<tr class="is-empty"><td colspan="5">No hay zonas en este filtro.</td></tr>';
  $('#zcTabla').innerHTML = head + '<tbody>' + body + '</tbody>';
}
function dibujaTodo(){
  dibujaMapa();
  if(!data){ $('#zcCards').innerHTML = ''; $('#zcTabla').innerHTML = ''; return; }
  $('#zcCargando').hidden = true;
  const zs = zonas(); tarjetas(zs); tabla(zs);
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function marcaSeg(sel, attr, val){ document.querySelectorAll(sel + ' button').forEach(b => b.setAttribute('aria-checked', String(b.dataset[attr] === String(val)))); }
marcaSeg('#zcRangos', 'r', state.rango); marcaSeg('#zcFiltro', 'f', state.filtro);
$('#zcRangos').addEventListener('click', e => { const b = e.target.closest('button'); if(!b || b.dataset.r === state.rango) return;
  state.rango = b.dataset.r; save(); marcaSeg('#zcRangos', 'r', state.rango); data = null; img = null; dibujaTodo(); cargar({ nuevo: true }); });
$('#zcFiltro').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; state.filtro = +b.dataset.f; save(); marcaSeg('#zcFiltro', 'f', state.filtro); if(data) tabla(zonas()); });
$('#zcOrden').value = state.orden;
$('#zcOrden').addEventListener('change', e => { state.orden = e.target.value; save(); if(data) tabla(zonas()); });
const br = $('#zcBrillo'); br.value = state.brillo; $('#zcBrilloV').textContent = state.brillo;
br.addEventListener('input', () => { state.brillo = +br.value; $('#zcBrilloV').textContent = state.brillo; save(); dibujaMapa(); });
$('#zcPesosBtn').addEventListener('click', () => { const p = $('#zcPesos'); p.hidden = !p.hidden; $('#zcPesosBtn').setAttribute('aria-expanded', String(!p.hidden)); });
function pintaPesos(){
  const sum = Object.values(state.pesos).reduce((a, b) => a + (+b || 0), 0) || 1;
  $('#zcPesosGrid').innerHTML = Object.keys(PESOS0).map(x => `<label><b>${x}x</b><input type="number" min="0" max="100" step="1" inputmode="numeric" data-x="${x}" value="${state.pesos[x]}"><small>${Math.round(state.pesos[x] / sum * 100)} %</small></label>`).join('');
}
pintaPesos();
let tPesos = 0;
$('#zcPesosGrid').addEventListener('input', e => { const x = e.target.dataset.x; if(!x) return;
  const v = Math.max(0, Math.min(100, Math.round(+e.target.value || 0))); state.pesos[x] = v; save();
  clearTimeout(tPesos); tPesos = setTimeout(() => { pintaPesos(); cargar(); }, 600); });
$('#zcPesosReset').addEventListener('click', () => { state.pesos = Object.assign({}, PESOS0); save(); pintaPesos(); cargar(); });

/* ------------------------------------------------ arranque y refresco ------------------------------------------------ */
let tRes = 0;
window.addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(dibujaMapa, 120); });
setInterval(() => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }, 5000);
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); });
cargar({ nuevo: true });
})();
