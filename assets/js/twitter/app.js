/* Twitter Screenshot - PAGINA (dic-2026). Solo DIBUJA el resultado del laboratorio que manda el servidor de SkillCash
   (con la sesion de quien tiene acceso). Aqui no se calcula ni se guarda ningun resultado.
   Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#twLock').hidden = false; return; }

const SRV = 'https://skillcash-twitter.juanchodigital86.workers.dev';
const ASSET = { btc: { name: 'Bitcoin', dot: '#f7931a' }, eth: { name: 'Ethereum', dot: '#8c9eff' }, oro: { name: 'Oro', dot: '#e3b341' } };
const TF_LABEL = { '1m': '1m', '3m': '3m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '6h': '6H', '8h': '8H', '12h': '12H', '1d': '1D' };
const TF_MIN = { '1m': 1, '3m': 3, '5m': 5, '15m': 15, '30m': 30, '1h': 60, '2h': 120, '4h': 240, '6h': 360, '8h': 480, '12h': 720, '1d': 1440 };
const V_LABEL = { recomendada: '⭐ Recomendada', prometedora: 'Prometedora', dudosa: 'Gana poco, puede ser suerte', pierde: 'Pierde' };
const V_CLASS = { recomendada: 'ok', prometedora: 'prom', dudosa: 'dud', pierde: 'no' };
const STORE = 'skc-tw-estado-v1';
let state = { asset: 'btc', tf: '5m' }, data = null;
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, d = 2) => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: d, maximumFractionDigits: d });
const sgn = (v, d = 2, suf = ' %') => { if(v == null || !isFinite(v)) return '–'; const z = +v.toFixed(d); return (z > 0 ? '+' : z < 0 ? '−' : '') + num(Math.abs(z), d) + suf; };
const pct = v => v == null ? '–' : num(v * 100, 1) + ' %';
const cls = (v, d = 3) => { const z = v == null ? 0 : +v.toFixed(d); return z > 0 ? 'is-buy' : z < 0 ? 'is-sell' : ''; };
const big = v => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v); return (v > 0 ? '+' : v < 0 ? '−' : '') + (a >= 1000 ? Math.round(a).toLocaleString('es') : num(a, a >= 100 ? 0 : 1)) + ' %'; };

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
async function load(){
  const box = $('#twVerdict');
  try {
    const tok = await sbToken();
    if(!tok) throw Object.assign(new Error('sesion'), { code: 'sesion' });
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000);
    const r = await fetch(SRV + '/estudio', { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store', signal: ac.signal }).finally(() => clearTimeout(t));
    if(r.status === 401 || r.status === 403) throw Object.assign(new Error('sesion'), { code: 'sesion' });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(); if(!j || !j.ok || !j.estudio) throw new Error('respuesta');
    data = j;
  } catch(e){
    box.innerHTML = '<div class="tw-err">' + (e.code === 'sesion' ? 'Tu sesión venció. Vuelve a entrar a SkillCash y abre de nuevo esta página.' : 'No se pudo traer el resultado del laboratorio. Revisa tu conexión y recarga la página.') +
      ' <button type="button" class="bc-btn" id="twRetry">Reintentar</button></div>';
    $('#twRetry').onclick = () => { box.innerHTML = '<div class="tw-loading">Cargando el resultado del laboratorio…</div>'; load(); };
    return;
  }
  if(!data.estudio[state.asset] || !data.estudio[state.asset][state.tf]){ state.asset = 'btc'; state.tf = '5m'; }
  renderVerdict(); renderPickers(); renderCard(); renderGrid();
  $('#twDetail').hidden = false; $('#twGridWrap').hidden = false;
}

function cells(){ const out = []; for(const a of data.assets) for(const tf of data.tfs){ const c = data.estudio[a] && data.estudio[a][tf]; if(c) out.push(Object.assign({ a, tf }, c)); } return out; }
function renderVerdict(){
  const all = cells(), low = all.filter(c => TF_MIN[c.tf] <= 60), hi = all.filter(c => TF_MIN[c.tf] > 60);
  const lowLose = low.filter(c => c.oos.avg < 0).length;
  const wins = all.map(c => c.oos.win).filter(x => x != null), wMin = Math.min(...wins), wMax = Math.max(...wins);
  const rec = all.filter(c => c.v === 'recomendada'), prom = all.filter(c => c.v === 'prometedora');
  const lowGross = low.reduce((s, c) => s + (c.oos.gross || 0), 0) / Math.max(1, low.length);
  const lista = arr => arr.map(c => ASSET[c.a].name + ' ' + TF_LABEL[c.tf]).join(', ');
  const titulo = rec.length ? 'Funciona solo en algunos casos' : 'No: en cripto y oro no es verdad';
  $('#twVerdict').innerHTML = '<div class="tw-v-head ' + (rec.length ? 'prom' : 'no') + '"><span class="tw-v-ico" aria-hidden="true">' + (rec.length ? '⚠️' : '❌') + '</span><div><div class="tw-kicker">VEREDICTO DEL LABORATORIO</div><h2>' + esc(titulo) + '</h2></div></div>' +
    '<div class="tw-v-points">' +
    '<div><b>De 1 minuto a 1 hora pierde siempre</b> (' + lowLose + ' de ' + low.length + ' pruebas en rojo). Antes de comisiones gana en promedio ' + sgn(lowGross, 3) + ' por operación: prácticamente cero. No hay ventaja; la comisión se come la cuenta.</div>' +
    '<div><b>Gana pocas veces:</b> entre ' + pct(wMin) + ' y ' + pct(wMax) + ' de operaciones ganadoras, muy lejos del 56,6 % del tweet. Como sale al primer cierre al otro lado de la EMA, la mayoría de las operaciones terminan en una pérdida pequeña.</div>' +
    '<div><b>En velas grandes (8H, 12H, 1D) sale en verde</b>' + (prom.length ? ' — prometedoras: ' + esc(lista(prom)) : '') + ', pero con pocas operaciones (90-170 en 4 años) y sin pasar la prueba contra el azar con seguridad: puede ser suerte. Además ahí ya no es la estrategia del tweet (que es para operar dentro del día).</div>' +
    '<div><b>Ninguna combinación queda recomendada.</b> No probamos los micro futuros del S&amp;P 500 del tweet: allá la comisión es mucho menor, pero aquí ni sin comisiones aparece la ventaja que muestra la captura.</div>' +
    '</div>';
}
function renderPickers(){
  $('#twAssets').innerHTML = data.assets.map(a => '<button type="button" role="radio" data-a="' + a + '" aria-checked="' + (a === state.asset) + '"><i style="background:' + ASSET[a].dot + '"></i>' + ASSET[a].name + '</button>').join('');
  $('#twTfs').innerHTML = data.tfs.map(tf => { const c = data.estudio[state.asset][tf]; return '<button type="button" role="radio" data-tf="' + tf + '" aria-checked="' + (tf === state.tf) + '" class="v-' + V_CLASS[c.v] + '">' + TF_LABEL[tf] + '</button>'; }).join('');
}
$('#twAssets').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if(!b) return; state.asset = b.dataset.a; save(); renderPickers(); renderCard(); });
$('#twTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b) return; state.tf = b.dataset.tf; save(); renderPickers(); renderCard(); });

function curveSvg(c){
  const pts = c.curva || []; if(pts.length < 2) return '';
  const W = Math.max(300, Math.round(($('#twCard').clientWidth || 640) - 38)), H = W < 500 ? 190 : 240, P = { l: 52, r: 10, t: 10, b: 22 };
  const t0 = pts[0][0], t1 = pts[pts.length - 1][0];
  const lg = v => Math.log10(Math.max(v, 1e-9));
  let lo = Infinity, hi = -Infinity; for(const p of pts){ lo = Math.min(lo, lg(p[1]), lg(p[2])); hi = Math.max(hi, lg(p[1]), lg(p[2])); }
  lo = Math.min(lo, 0); hi = Math.max(hi, 0); if(hi - lo < 0.2){ hi += 0.1; lo -= 0.1; }
  const x = t => P.l + (t - t0) / Math.max(1, t1 - t0) * (W - P.l - P.r), y = v => P.t + (hi - lg(v)) / (hi - lo) * (H - P.t - P.b);
  const path = k => pts.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[k]).toFixed(1)).join('');
  const cut = Date.UTC(2023, 0, 1) / 1000, xc = x(cut);
  /* marcas: potencias de 10 y, si caben, x2 y x5 */
  let ticks = []; for(let e = Math.floor(lo); e <= Math.ceil(hi); e++) for(const m of [1, 2, 5]) { const v = e + Math.log10(m); if(v >= lo && v <= hi) ticks.push(v); }
  if(ticks.length > 7) ticks = ticks.filter(v => Math.abs(v - Math.round(v)) < 1e-9);
  if(ticks.length > 7){ const st = Math.ceil(ticks.length / 6); ticks = ticks.filter(v => Math.round(v) % st === 0); }
  const lab = e => { const v = Math.pow(10, e) * 100 - 100; return Math.abs(v) < 1e-6 ? '0 %' : big(v); };
  const yrs = []; for(let yv = new Date(t0 * 1000).getUTCFullYear() + 1; yv <= new Date(t1 * 1000).getUTCFullYear(); yv++) yrs.push(yv);
  const yStep = W < 420 ? 2 : 1;
  return '<svg class="tw-curve" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Curva de capital">' +
    ticks.map(e => '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(Math.pow(10, e)) + '" y2="' + y(Math.pow(10, e)) + '" class="g' + (Math.abs(e) < 1e-9 ? ' z' : '') + '"/><text x="' + (P.l - 5) + '" y="' + (y(Math.pow(10, e)) + 3.5) + '" class="ty">' + lab(e) + '</text>').join('') +
    yrs.filter((yv, k) => k % yStep === 0).map(yv => { const xx = x(Date.UTC(yv, 0, 1) / 1000); return '<text x="' + xx + '" y="' + (H - 6) + '" class="tx">' + yv + '</text>'; }).join('') +
    (xc > P.l && xc < W - P.r ? '<rect x="' + xc + '" y="' + P.t + '" width="' + (W - P.r - xc) + '" height="' + (H - P.t - P.b) + '" class="oos"/>' : '') +
    '<path d="' + path(2) + '" class="gross"/><path d="' + path(1) + '" class="net"/></svg>' +
    '<div class="tw-legend"><span class="l-net">Con comisiones</span><span class="l-gross">Sin comisiones</span><span class="l-oos">Años de comprobación</span></div>';
}
function renderCard(){
  const c = data.estudio[state.asset][state.tf], o = c.oos, z = c.azar || {};
  const yrs = Object.entries(c.y || {});
  const cmp = (lbl, theirs, ours, good) => '<div class="tw-cmp"><span>' + lbl + '</span><em>Tweet: ' + theirs + '</em><b class="' + (good == null ? '' : good ? 'is-buy' : 'is-sell') + '">' + ours + '</b></div>';
  $('#twCard').innerHTML =
    '<div class="tw-card-head"><h3>' + ASSET[state.asset].name + ' ' + TF_LABEL[state.tf] + '</h3><span class="tw-badge ' + V_CLASS[c.v] + '">' + V_LABEL[c.v] + '</span></div>' +
    '<p class="bc-dim tw-sub">Reglas del tweet tal cual (EMA 11, compras y ventas, una ganadora por jornada, sin stop). Años de comprobación: 2023 → ' + esc(c.hasta) + '.</p>' +
    '<div class="tw-cmps">' +
      cmp('Operaciones', '396', (o.n || 0).toLocaleString('es'), null) +
      cmp('Ganadoras', '56,6 %', pct(o.win), o.win >= 0.5) +
      cmp('Factor de beneficio', '1,92', num(o.pf), o.pf > 1) +
      cmp('Resultado de la cuenta', '+318 %', big(o.tot), o.tot > 0) +
    '</div>' +
    '<div class="tw-kpis">' +
      '<div><span>Por operación</span><b class="' + cls(o.avg) + '">' + sgn(o.avg, 3) + '</b></div>' +
      '<div><span>Sin comisiones</span><b class="' + cls(o.gross) + '">' + sgn(o.gross, 3) + '</b></div>' +
      '<div><span>Contra el azar</span><b class="' + cls(z.exceso) + '">' + sgn(z.exceso, 3) + '</b><small>' + (z.p == null ? '' : z.p < 0.05 ? 'difícil que sea suerte' : 'puede ser suerte') + '</small></div>' +
      '<div><span>Peor caída</span><b class="is-sell">' + sgn(o.dd, 1) + '</b></div>' +
      '<div><span>Duración</span><b>' + (c.dur ? c.dur.med + ' velas' : '–') + '</b><small>' + (c.dur ? 'máx. ' + c.dur.max : '') + '</small></div>' +
      '<div><span>Años viejos (' + esc(c.desde.slice(0, 4)) + '-2022)</span><b class="' + cls(c.is.avg) + '">' + sgn(c.is.avg, 3) + '</b><small>por operación</small></div>' +
    '</div>' +
    curveSvg(c) +
    '<div class="tw-years">' + yrs.map(([y, v]) => '<div class="' + (v[1] > 0 ? 'up' : 'dn') + '"><span>' + y + '</span><b>' + big(v[2]) + '</b><small>' + v[0] + ' op.</small></div>').join('') + '</div>' +
    '<p class="tw-foot bc-dim">Curva: metiendo el 100 % de la cuenta en cada operación (sin apalancamiento), escala logarítmica. Con máximo 15 velas en vez de 100 da casi lo mismo (' + sgn(c.oos15 && c.oos15.avg, 3) + ' por operación).</p>';
}
function renderGrid(){
  let h = '<thead><tr><th></th>' + data.tfs.map(tf => '<th>' + TF_LABEL[tf] + '</th>').join('') + '</tr></thead><tbody>';
  for(const a of data.assets){
    h += '<tr><th><i style="background:' + ASSET[a].dot + '"></i>' + ASSET[a].name + '</th>';
    for(const tf of data.tfs){ const c = data.estudio[a][tf];
      h += '<td class="' + V_CLASS[c.v] + '" data-a="' + a + '" data-tf="' + tf + '" tabindex="0" title="' + esc(V_LABEL[c.v]) + '"><div class="r ' + cls(c.oos.avg, 2) + '">' + sgn(c.oos.avg, 2) + '</div><div class="s">' + pct(c.oos.win) + ' gan.</div></td>'; }
    h += '</tr>';
  }
  $('#twGrid').innerHTML = h + '</tbody>';
}
function pick(td){ state.asset = td.dataset.a; state.tf = td.dataset.tf; save(); renderPickers(); renderCard(); $('#twDetail').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
$('#twGrid').addEventListener('click', e => { const td = e.target.closest('td[data-a]'); if(td) pick(td); });
$('#twGrid').addEventListener('keydown', e => { const td = e.target.closest('td[data-a]'); if(td && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); pick(td); } });
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if(data) renderCard(); }, 150); });
load();
})();
