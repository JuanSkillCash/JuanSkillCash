/* ESTELA DEL TIBURÓN - PAGINA (versión nueva, 26-dic-2026). Laboratorio de La Guarida, caja Indicadores. Solo DIBUJA: las señales, la
   cuenta de mentira, la prueba con el pasado y las explicaciones las manda el servidor de SkillCash con la sesion de quien tiene acceso.
   Del navegador salen únicamente las velas y el precio del gráfico.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}

/* ------------------------------------------------ estado y formato ------------------------------------------------ */
const H4 = 14400, STORE = 'skc-estela-estado-v2', TABS = ['senales', 'cuenta', 'prueba', 'como'];
const chico = !!(window.matchMedia && matchMedia('(max-width:720px)').matches);
const state = { tab: 'senales', sym: null, viejas: true };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!TABS.includes(state.tab)) state.tab = 'senales';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let vivo = null, info = null, guardado = 0; // guardado = hora de lo que se muestra si viene de la memoria del navegador
const px = {}; // precio de ahora por símbolo

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hay = v => v != null && isFinite(v);
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (v, d) => !hay(v) ? '–' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), d == null ? (Math.abs(v) >= 10000 ? 0 : 2) : d);
const sMoney = (v, d) => !hay(v) ? '–' : (v > 0 ? '+' : '') + money(v, d);
const sPct = (v, d) => { if(!hay(v)) return '–'; const a = Math.abs(v * 100); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d == null ? (a >= 100 ? 0 : a && a < 0.1 ? 2 : 1) : d) + ' %'; };
const pct = (v, d = 0) => !hay(v) ? '–' : nf(v * 100, d) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const precio = v => !hay(v) ? '–' : nf(v, v >= 1000 ? 1 : v >= 10 ? 2 : v >= 0.1 ? 4 : 8);
const hora = t => new Date(t * 1000).toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
const dia = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short' });
const diaA = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const cuando = t => (new Date(t * 1000).toDateString() === new Date().toDateString() ? 'hoy' : dia(t)) + ', ' + hora(t);
const falta = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ' h ' + m + ' min' : m + ' min'; };
const dur = s => s < 172800 ? nf(s / 3600) + ' h' : nf(s / 86400, 1) + ' días';
const lista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
const kpi = (k, v, s, c) => '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>';
const pon = (sel, html) => { const e = $(sel); if(e && e.__h !== html){ e.__h = html; e.innerHTML = html; } }; // no repinta si no cambió

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-estela.juanchodigital86.workers.dev';
async function api(path){
  const tok = await RAP.sesion();
  if(!tok) throw Object.assign(new Error('sesion'), { code: 'sesion' });
  try { return await RAP.pideJSON(SRV + path, { method: 'POST', limite: 25000, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: '{}' }); }
  catch(e){ if(e.status === 401 || e.status === 403) e.code = 'sesion'; else if(e.status === 503) e.code = 'preparando'; throw e; }
}
const statusEl = $('#emStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }
let pidiendo = null;
const pideVivo = () => pidiendo || (pidiendo = trae().finally(() => { pidiendo = null; }));
async function trae(){
  try {
    if(!info){ const u = await RAP.ultimo('estela-v3', 'info', 7 * 864e5); if(u && u.v && u.v.prueba){ info = u.v; pintaInfo(); } }
    if(!vivo){ const u = await RAP.ultimo('estela-v3', 'vivo', 12 * 36e5); if(u && u.v && u.v.tabla){ vivo = u.v; guardado = u.at; pinta(); status('Esto es de las ' + hora(u.at / 1000) + '. Actualizando…'); RAP.listo(); } else status('Abriendo…'); }
    const [v, i] = await Promise.all([api('/vivo'), trae.info ? null : api('/info')]);
    if(i && i.ok){ info = i; trae.info = true; RAP.recuerda('estela-v3', 'info', i); pintaInfo(); }
    if(!v || !v.ok) throw new Error('servidor');
    vivo = v; guardado = 0; RAP.recuerda('estela-v3', 'vivo', v); for(const p of v.pos) if(!hay(px[p.sym])) px[p.sym] = p.px;
    status(''); pinta(); RAP.listo();
  } catch(e){
    RAP.listo();
    if(e.code === 'sesion'){ RAP.olvida('estela-v3'); vivo = info = null; document.querySelectorAll('.vm-view').forEach(x => { x.hidden = true; }); status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar Estela del Tiburón.', true); return; }
    if(e.code === 'preparando') status('El robot está dando su primera vuelta. En unos minutos aparece aquí.');
    else status((guardado ? 'Esto es de las ' + hora(guardado / 1000) + '. ' : vivo ? 'Esto es de las ' + hora(vivo.visto) + '. ' : '') + 'No se pudo actualizar. Revisa tu conexión y <button type="button" class="bc-btn" id="emRetry">reintenta</button>', true);
    const b = $('#emRetry'); if(b) b.onclick = () => { status('Actualizando…'); pideVivo(); };
  }
}

/* ------------------------------------------------ señales ------------------------------------------------ */
const deCuenta = () => vivo.caja + vivo.pos.reduce((s, p) => s + p.mar + p.q * ((px[p.sym] || p.px) - p.e), 0);
const ganaPos = p => p.q * ((px[p.sym] || p.px) - p.e) - p.pag;
function pintaAhora(){
  const n = vivo.pos.length, ahora = Date.now() / 1000, prox = vivo.prox + 60, t = Math.max(0, prox - ahora);
  $('#emAhora').hidden = false; $('#emAhora').className = 'em-ahora ' + (n ? 'is-dentro' : 'is-fuera');
  pon('#emAhora', '<div class="em-a-t"><b>' + (n ? 'COMPRADA' : 'ESPERANDO') + '</b><span>' + (n ? esc(lista(vivo.pos.map(p => p.n))) : 'Ninguna moneda da señal de compra') + '</span></div>' +
    '<div class="em-a-d"><span>Última revisión: <b>' + hora(vivo.visto) + '</b></span><span>Próxima decisión: <b>' + hora(prox) + '</b> ' + (t > 30 ? '(en ' + falta(t) + ')' : '(ya casi)') + '</span><span>Cuenta de mentira: <b>' + money(deCuenta()) + '</b></span></div>');
  pon('#emPos', vivo.pos.map(p => { const g = ganaPos(p), x = px[p.sym] || p.px;
    return '<button type="button" class="em-p" data-ver="' + esc(p.sym) + '"><div class="em-p-h"><b>' + esc(p.n) + '</b><span class="vm-tag buy">COMPRA ' + vivo.palanca + 'x</span><strong class="' + cls(g) + '">' + sMoney(g) + ' <small>' + sPct(g / p.eq) + ' de la cuenta</small></strong></div>' +
      '<dl><div><dt>Entró</dt><dd>' + precio(p.e) + '<small>' + cuando(p.t) + '</small></dd></div><div><dt>Ahora</dt><dd>' + precio(x) + '<small class="' + cls(x - p.e) + '">' + sPct(x / p.e - 1) + '</small></dd></div>' +
      '<div><dt>Stop</dt><dd>' + precio(p.st) + '<small>' + sPct(p.st / p.e - 1) + '</small></dd></div><div><dt>Plata usada</dt><dd>' + money(p.mar) + '<small>' + pct(p.parte) + ' de la cuenta</small></dd></div></dl></button>'; }).join(''));
}
function pintaTabla(){
  const V = vivo.votos, orden = [...vivo.tabla].sort((a, b) => (b.por === 'dentro') - (a.por === 'dentro') || (b.favor ?? -1) - (a.favor ?? -1));
  pon('#emTabla', '<div class="em-lista">' + orden.map(x => '<button type="button" class="em-m' + (x.sym === state.sym ? ' is-cur' : '') + (x.por === 'dentro' ? ' is-in' : '') + '" data-ver="' + esc(x.sym) + '"><span class="em-m-h"><b>' + esc(x.n) + '</b><span>' + (x.favor == null ? '–' : x.favor + ' de ' + V) + '</span></span>' +
    '<span class="em-bar"><i class="' + (x.favor >= vivo.entra ? 'ok' : '') + '" style="width:' + (100 * (x.favor || 0) / V).toFixed(1) + '%"></i><u style="left:' + (100 * vivo.entra / V).toFixed(1) + '%"></u></span>' +
    '<span class="em-m-d">' + esc(x.txt) + (hay(x.f) ? ' <em class="' + cls(x.f) + '">' + sPct(x.f) + ' en 14 días</em>' : '') + '</span></button>').join('') + '</div><p class="bc-dim em-pie">Votos a favor de la tendencia. La rayita marca los ' + vivo.entra + ' que hacen falta para comprar.</p>');
}
const etiqueta = s => s.tipo === 'COMPRA' ? '<span class="vm-tag buy">COMPRA</span>' : '<span class="vm-tag sell">SALIDA</span>';
function pintaSenales(){
  pon('#emSen', vivo.sen.length ? '<ul class="em-sen">' + vivo.sen.slice(0, 12).map(s => '<li>' + etiqueta(s) + '<div><b>' + esc(s.n) + '</b> a ' + precio(s.precio) + '<small>' + cuando(s.t) + ' · ' + (s.tipo === 'COMPRA' ? 'stop en ' + precio(s.stop) + ' · ' + pct(s.parte) + ' de la cuenta con ' + vivo.palanca + 'x' : esc(s.txt) + ' · <span class="' + cls(s.neto) + '">' + sMoney(s.neto) + '</span>') + '</small></div></li>').join('') + '</ul>'
    : '<p class="bc-dim em-pie">Todavía no hay señales en vivo. El robot empezó ' + cuando(vivo.inicio) + ' y avisa aquí apenas compre.</p>');
}

/* ------------------------------------------------ gráfico ------------------------------------------------ */
let chart = null, serie = null, votos = null, marcas = null, lineas = [], velas = null, pedidoG = 0, fijo = null; // fijo = operación vieja que se está mirando
const fecha = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: 'numeric', month: 'short', year: '2-digit' }) + ' ' + hora(t); };
const base = alto => ({ autoSize: true, layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#98a1bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false, panes: { separatorColor: '#1d3060', enableResize: false } },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } }, rightPriceScale: { borderVisible: false }, crosshair: { mode: LW.CrosshairMode.Normal }, localization: { locale: 'es', timeFormatter: alto ? fecha : t => diaA(t) },
  timeScale: { borderColor: '#1d3060', timeVisible: alto, secondsVisible: false, tickMarkFormatter: (t, k) => { const d = new Date(t * 1000); return k === 0 ? String(d.getUTCFullYear()) : k === 1 ? d.toLocaleDateString('es', { month: 'short', timeZone: 'UTC' }) : k === 2 ? String(d.getUTCDate()) : hora(t); } } });
function armaGrafico(){
  if(chart) return;
  chart = LW.createChart($('#emPrice'), base(true));
  serie = chart.addSeries(LW.CandlestickSeries, { upColor: '#00c98d', downColor: '#d6365c', borderVisible: false, wickUpColor: '#4fe0b6', wickDownColor: '#e8718c' });
  votos = chart.addSeries(LW.LineSeries, { color: '#86abff', lineWidth: 2, lineType: 1, priceLineVisible: false, lastValueVisible: true, priceFormat: { type: 'custom', minMove: 1, formatter: v => String(Math.round(v)) }, autoscaleInfoProvider: () => ({ priceRange: { minValue: 0, maxValue: vivo ? vivo.votos : 27 } }) }, 1);
  chart.panes()[1].setHeight(chico ? 84 : 110); marcas = LW.createSeriesMarkers(serie, []);
  votos.createPriceLine({ price: vivo.entra, color: 'rgba(0,229,160,.7)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: 'compra' }); votos.createPriceLine({ price: vivo.sale, color: 'rgba(255,46,99,.7)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: 'sale' });
}
const activos = () => { const m = new Map(); for(const x of [...vivo.pos, ...vivo.tabla]) m.set(x.sym, x); if(fijo && !m.has(fijo.sym)) m.set(fijo.sym, fijo); return [...m.values()]; };
const symDe = c => c === 'ORO' ? 'PAXGUSDT' : c.split('#')[0] + 'USDT';
/* si la primera dirección no abre en este navegador, se usa la otra */
const BYB = 'https://api.bybit.com/v5/market/'; let sinBybit = 0;
async function bybit(ruta){ const j = await RAP.pideJSON(BYB + ruta, { limite: 7000 }); if(j.retCode !== 0) throw new Error('bybit ' + j.retCode); return j.result.list; }
const conBybit = () => Date.now() - sinBybit > 6e5; // si no abrió, no se le insiste por 10 minutos
async function traeVelas(sym, fin){
  if(!fin && conBybit()) try { const l = await bybit('kline?category=linear&symbol=' + encodeURIComponent(sym) + '&interval=240&limit=1000'); if(l.length) return l.map(x => ({ time: x[0] / 1000, open: +x[1], high: +x[2], low: +x[3], close: +x[4] })).reverse(); } catch(e){ sinBybit = Date.now(); }
  const k = await RAP.pideJSON('https://data-api.binance.vision/api/v3/klines?symbol=' + encodeURIComponent(sym) + '&interval=4h&limit=1000' + (fin ? '&endTime=' + fin * 1000 : ''));
  return k.map(x => ({ time: x[0] / 1000, open: +x[1], high: +x[2], low: +x[3], close: +x[4] }));
}
async function grafico(){
  if(!vivo || state.tab !== 'senales') return;
  const L = activos(); if(!L.some(x => x.sym === state.sym)) state.sym = (vivo.pos[0] || [...vivo.tabla].sort((a, b) => (b.favor || 0) - (a.favor || 0))[0]).sym;
  pon('#emSel', L.map(x => '<option value="' + esc(x.sym) + '">' + esc(x.n) + '</option>').join('')); $('#emSel').value = state.sym; $('#emHoy').hidden = !fijo; $('#emViejas').checked = !!state.viejas;
  armaGrafico(); const sym = state.sym, clave = sym + '|' + (fijo ? fijo.tb : ''); const A = L.find(x => x.sym === sym);
  $('#emTit').textContent = A.n + ' · velas de 4 horas';
  if(!velas || velas.clave !== clave){
    const my = ++pedidoG; $('#emSub').textContent = 'Cargando…';
    try { const d = await traeVelas(sym, fijo ? Math.min(Math.floor(Date.now() / 1000), fijo.tb + 60 * H4) : 0); if(my !== pedidoG) return; if(!d.length) throw new Error('vacío'); velas = { clave, sym, d }; }
    catch(e){ if(my !== pedidoG) return; velas = null; serie.setData([]); votos.setData([]); marcas.setMarkers([]); $('#emSub').innerHTML = 'No llegaron las velas. <button type="button" class="bc-btn" id="emReG">Reintentar</button>'; $('#emReG').onclick = grafico; return; }
    const u = velas.d[velas.d.length - 1].close, dec = u >= 1000 ? 1 : u >= 10 ? 2 : u >= 0.1 ? 4 : 8;
    serie.applyOptions({ priceFormat: { type: 'price', precision: dec, minMove: Math.pow(10, -dec) } }); serie.setData(velas.d); if(!fijo) px[sym] = u;
    const n = velas.d.length, i = fijo ? velas.d.findIndex(v => v.time + H4 > fijo.ta) : -1; chart.timeScale().setVisibleLogicalRange(fijo ? { from: Math.max(0, i - 30), to: Math.min(n + 2, Math.max(i + 60, n - 40)) } : { from: n - (chico ? 70 : 170), to: n + 4 });
  }
  const d = velas.d, t0 = d[0].time, t1 = d[d.length - 1].time, b = t => Math.floor(t / H4) * H4;
  const G = Object.entries(vivo.graf || {}).find(([m]) => symDe(m.toUpperCase()) === sym); votos.setData(G && !fijo ? G[1].n.map((v, i) => ({ time: G[1].t0 + i * H4, value: v })).filter(p => p.time >= t0) : []);
  const M = [], pone = (t, tipo, color, text) => { if(t >= t0 && t <= t1 + H4) M.push({ time: Math.min(b(t), t1), position: tipo > 0 ? 'belowBar' : 'aboveBar', shape: tipo > 0 ? 'arrowUp' : 'arrowDown', color, text }); };
  if(state.viejas && info) for(const o of info.prueba.lista) if(symDe(o[0]) === sym && o[1] < vivo.inicio){ pone(o[1], 1, '#8891ad', chico ? '' : 'compra'); pone(o[2], -1, '#8891ad', sPct(o[5])); }
  for(const s of vivo.sen) if(s.sym === sym) s.tipo === 'COMPRA' ? pone(s.t, 1, '#00e5a0', 'COMPRA') : pone(s.t, -1, s.neto > 0 ? '#ffd166' : '#ff2e63', 'SALIDA ' + sPct(s.pct));
  marcas.setMarkers(M.sort((x, y) => x.time - y.time));
  lineas.forEach(l => serie.removePriceLine(l)); lineas = []; const P = !fijo && vivo.pos.find(p => p.sym === sym);
  if(P){ lineas.push(serie.createPriceLine({ price: P.e, color: '#00e5a0', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: 'entró' }), serie.createPriceLine({ price: P.st, color: '#ff2e63', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: 'stop' })); }
  if(fijo){ lineas.push(serie.createPriceLine({ price: fijo.e, color: '#8891ad', lineWidth: 1, lineStyle: 2, axisLabelVisible: true, title: 'entró' })); }
  $('#emSub').textContent = fijo ? 'Operación de la prueba: entró el ' + diaA(fijo.ta) + ' y salió el ' + diaA(fijo.tb) + ' (' + sPct(fijo.r) + ' de la cuenta)' : (A.txt || (P ? 'Comprada' : ''));
}
/* precio al momento: el de la moneda del gráfico y el de lo que está comprado */
async function pulso(){
  if(document.hidden || !vivo) return; const S = [...new Set([...vivo.pos.map(p => p.sym), ...(state.tab === 'senales' && !fijo && velas ? [velas.sym] : [])])]; if(!S.length) return;
  try {
    let ya = false; if(conBybit()) try { for(const l of await Promise.all(S.map(s => bybit('tickers?category=linear&symbol=' + encodeURIComponent(s))))) if(+l[0].lastPrice > 0) px[l[0].symbol] = +l[0].lastPrice; ya = true; } catch(e){ sinBybit = Date.now(); }
    if(!ya) for(const x of await RAP.pideJSON('https://data-api.binance.vision/api/v3/ticker/price?symbols=' + encodeURIComponent(JSON.stringify(S)))) px[x.symbol] = +x.price;
    if(velas && !fijo && hay(px[velas.sym])){ const u = velas.d[velas.d.length - 1], now = Math.floor(Date.now() / 1000 / H4) * H4, p = px[velas.sym]; if(now > u.time){ velas = null; grafico(); } else { u.close = p; u.high = Math.max(u.high, p); u.low = Math.min(u.low, p); serie.update(u); } }
    if(vivo){ pintaAhora(); if(state.tab === 'cuenta') pintaCuenta(); }
  } catch(e){}
}

/* ------------------------------------------------ cuenta en vivo ------------------------------------------------ */
let cChart = null, cSerie = null;
function pintaCuenta(){
  const v = deCuenta(), g = v / vivo.capital - 1, n = vivo.cerradas;
  pon('#emCtaRead', '<p>El robot empezó el <b>' + diaA(vivo.inicio) + '</b> con <b>$1.000 de mentira</b> y hoy tiene <b class="' + cls(g) + '">' + money(v) + '</b> (' + sPct(g) + ').</p><p>' + (n < 30 ? 'Van ' + nf(n) + ' operaciones cerradas. Con menos de 30 todavía no dice nada: puede ser pura suerte, buena o mala.' : 'Ya van ' + nf(n) + ' operaciones cerradas.') + '</p>');
  pon('#emCtaKpis', kpi('Cuenta', money(v), 'empezó con $1.000', cls(g)) + kpi('Resultado', sMoney(v - vivo.capital), sPct(g), cls(g)) + kpi('Abiertas', nf(vivo.pos.length), 'máximo 2 a la vez') + kpi('Cerradas', nf(n), n ? 'ganó ' + nf(vivo.ganadas) + ' · perdió ' + nf(n - vivo.ganadas) : 'todavía ninguna') + kpi('Peor caída', sPct(vivo.dd), 'desde el punto más alto', vivo.dd < 0 ? 'dn' : ''));
  if(!cChart){ cChart = LW.createChart($('#emCtaEq'), base(true)); cSerie = cChart.addSeries(LW.AreaSeries, { lineColor: '#86abff', topColor: 'rgba(91,141,239,.35)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false }); }
  const E = vivo.eq.map(p => ({ time: p[0], value: p[1] })), t = Math.floor(Date.now() / 1000); if(!E.length || t > E[E.length - 1].time) E.push({ time: t, value: +v.toFixed(2) }); cSerie.setData(E); if(!cChart.__ya){ cChart.__ya = 1; cChart.timeScale().fitContent(); }
  $('#emCtaN').textContent = n ? nf(n) + ' cerradas' : '';
  const fila = (o, ab) => '<tr class="' + (ab ? 'is-open' : '') + '"><td><b>' + esc(o.n) + '</b><small>' + (ab ? 'abierta' : esc(o.txt)) + '</small></td><td>' + precio(o.e) + '<small>' + cuando(ab ? o.t : o.ta) + '</small></td><td>' + (ab ? precio(px[o.sym] || o.px) + '<small>ahora</small>' : precio(o.s) + '<small>' + cuando(o.tb) + '</small>') + '</td><td>' + money(o.mar) + '</td><td class="' + cls(ab ? ganaPos(o) : o.neto) + '">' + sMoney(ab ? ganaPos(o) : o.neto) + '<small>' + sPct(ab ? ganaPos(o) / o.eq : o.pct) + ' de la cuenta</small></td></tr>';
  pon('#emCtaOps', '<thead><tr><th>Moneda</th><th>Entrada</th><th>Salida</th><th>Plata usada</th><th>Resultado</th></tr></thead><tbody>' + (vivo.pos.map(p => fila(p, true)).join('') + vivo.ops.map(o => fila(o)).join('') || '<tr><td colspan="5" class="dim">Todavía no ha hecho ninguna operación.</td></tr>') + '</tbody>');
}

/* ------------------------------------------------ prueba con el pasado ------------------------------------------------ */
let pChart = null;
function pintaPrueba(){
  if(!info) return; const P = info.prueba, T = P.tramos;
  pon('#emPruRead', '<p>$1.000 en enero de 2018 habrían terminado en <b class="up">' + money(P.final, 0) + '</b>, con una caída máxima de <b class="dn">' + pct(-P.dd) + '</b> en el camino. Comprar Bitcoin y aguantar: <b>' + money(P.btc.final, 0) + '</b>.</p><p>Es una prueba con el pasado, hasta el ' + diaA(P.hasta) + '. No es lo que vas a ganar.</p>');
  pon('#emPruKpis', T.map(t => kpi(t[0], money(1000, 0) + ' → ' + money(t[1], 0), t[3] ? 'aguantar Bitcoin: ' + money(t[3], 0) : 'caída máxima ' + pct(-t[2]), 'up')).join('') + kpi('Caída máxima', sPct(P.dd, 0), 'Bitcoin: ' + sPct(P.btc.dd, 0), 'dn') + kpi('Operaciones', nf(P.ops), 'gana ' + pct(P.gan) + ' de las veces') + kpi('Stops', nf(P.stops), nf(P.liq) + ' liquidaciones'));
  if(!pChart){ pChart = LW.createChart($('#emPruEq'), Object.assign(base(false), { rightPriceScale: { borderVisible: false, mode: 1, scaleMargins: { top: 0.12, bottom: 0.06 } } })); const o = { priceLineVisible: false, priceFormat: { type: 'custom', minMove: 1, formatter: v => money(v, 0) } };
    pChart.addSeries(LW.LineSeries, { ...o, color: 'rgba(136,145,173,.8)', lineWidth: 1.5, crosshairMarkerVisible: false }).setData(P.eq.map(p => ({ time: p[0], value: p[2] }))); pChart.addSeries(LW.AreaSeries, { ...o, lineColor: '#86abff', topColor: 'rgba(91,141,239,.35)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2 }).setData(P.eq.map(p => ({ time: p[0], value: Math.max(1, p[1]) }))); pChart.timeScale().fitContent(); }
  const mx = Math.max(...P.anos.map(y => Math.max(Math.abs(y[1]), Math.abs(y[2])))), w = v => Math.min(50, Math.sqrt(Math.abs(v) / mx) * 50).toFixed(1), bar = (v, k) => '<div class="vm-yb ' + k + '"><span class="' + (v < 0 ? 'neg' : '') + '" style="' + (v < 0 ? 'right:50%' : 'left:50%') + ';width:' + w(v) + '%"></span></div>';
  pon('#emYears', P.anos.map(y => '<div class="vm-year"><b>' + y[0] + '</b><div class="vm-year-bars">' + bar(y[1], 'est') + bar(y[2], 'hold') + '</div><div class="vm-year-v ' + cls(y[1]) + '">' + sPct(y[1], 0) + '<small>BTC ' + sPct(y[2], 0) + '</small></div></div>').join('') + '<div class="vm-years-note">Barra de color = Estela del Tiburón · barra gris = comprar Bitcoin y aguantar.</div>');
  pon('#emPal', '<thead><tr><th>Apalancamiento</th><th>$1.000 →</th><th>Caída</th><th>' + (chico ? 'Liquid.' : 'Liquidaciones') + '</th></tr></thead><tbody>' + Object.entries(P.palanca).map(([k, z], i) => '<tr' + (i ? '' : ' class="is-open"') + '><td><b>' + esc(k) + '</b>' + (i ? '' : '<small class="dim"> la que usa</small>') + '</td><td class="' + (z[0] > 1000 ? 'up' : 'dn') + '">' + (z[3] ? 'La cuenta muere' : money(z[0], 0)) + '</td><td class="dn">' + sPct(z[1], 0) + '</td><td>' + nf(z[2]) + '</td></tr>').join('') + '</tbody>');
  pon('#emPruNotas', info.textos.prueba.map(x => '<li>' + x + '</li>').join('')); $('#emPruN').textContent = nf(P.lista.length) + ' operaciones · toca una para verla en el gráfico';
  pon('#emPruOps', '<thead><tr><th>Moneda</th><th>Entrada</th><th>Salida</th><th>Duró</th><th>Resultado</th></tr></thead><tbody>' + P.lista.map((o, i) => '<tr data-op="' + i + '" tabindex="0"><td><b>' + esc(o[0].split('#')[0]) + '</b><small>' + esc(info.motivos[o[6]] || '') + '</small></td><td>' + precio(o[3]) + '<small>' + diaA(o[1]) + '</small></td><td>' + precio(o[4]) + '<small>' + diaA(o[2]) + '</small></td><td>' + dur(o[2] - o[1]) + '</td><td class="' + cls(o[5]) + '">' + sPct(o[5]) + '<small>de la cuenta</small></td></tr>').reverse().join('') + '</tbody>');
}
function verOp(i){ const o = info.prueba.lista[i], c = o[0].split('#')[0]; fijo = { sym: symDe(o[0]), n: c === 'ORO' ? 'Oro' : c, ta: o[1], tb: o[2], e: o[3], s: o[4], r: o[5] }; state.sym = fijo.sym; ve('senales'); $('.em-graf').scrollIntoView({ block: 'start' }); }

/* ------------------------------------------------ arranque ------------------------------------------------ */
function pintaInfo(){ pon('#emAyuda', info.textos.ayuda.map(x => '<li>' + x + '</li>').join('')); pon('#emComo', info.textos.como.map(x => '<li>' + x + '</li>').join('')); if(state.tab === 'prueba') pintaPrueba(); if(vivo) grafico(); }
function pinta(){
  if(!vivo) return; document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab; });
  if(state.tab === 'senales'){ grafico(); pintaAhora(); pintaTabla(); pintaSenales(); } else if(state.tab === 'cuenta') pintaCuenta(); else if(state.tab === 'prueba') pintaPrueba();
}
function ve(tab){ state.tab = tab; save(); document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab))); document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== tab; }); pinta(); }
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => ve(b.dataset.tab)));
const elige = s => { fijo = null; state.sym = s; save(); velas = velas && velas.clave === s + '|' ? velas : null; pintaTabla(); grafico(); };
$('#emSel').addEventListener('change', e => { if(!fijo || e.target.value !== fijo.sym) elige(e.target.value); });
$('#emHoy').addEventListener('click', () => elige(state.sym)); $('#emViejas').addEventListener('change', e => { state.viejas = e.target.checked; save(); grafico(); });
document.addEventListener('click', e => { const v = e.target.closest('[data-ver]'), o = e.target.closest('[data-op]'); if(v){ elige(v.dataset.ver); if(chico || v.classList.contains('em-p')) $('.em-graf').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } else if(o) verOp(+o.dataset.op); });
document.addEventListener('keydown', e => { const o = e.key === 'Enter' && e.target.closest && e.target.closest('[data-op]'); if(o) verOp(+o.dataset.op); });
document.addEventListener('visibilitychange', () => { if(!document.hidden){ pideVivo(); pulso(); } });
setInterval(() => { if(!document.hidden) pideVivo(); }, 60000); setInterval(pulso, 15000);
window.ESTELA = { get vivo(){ return vivo; }, get info(){ return info; }, get velas(){ return velas; }, get marcas(){ return marcas ? marcas.markers() : []; }, state, px }; // para las pruebas automáticas
ve(state.tab); pideVivo();
})();
