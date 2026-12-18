/* VMC - PAGINA (dic-2026). Probador de estrategias del VMC en 2H, como el de TradingView pero en palabras normales.
   Solo DIBUJA: las reglas, las operaciones y los resultados los calcula el servidor de SkillCash con la sesion de quien
   tiene acceso. La pagina trae las velas de 2H, se las manda al servidor una vez y pinta lo que vuelve.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', sym: 'BTCUSDT' },
  eth: { name: 'Ethereum', short: 'ETH', sym: 'ETHUSDT' },
  sol: { name: 'Solana', short: 'SOL', sym: 'SOLUSDT' },
  bnb: { name: 'BNB', short: 'BNB', sym: 'BNBUSDT' },
  xrp: { name: 'XRP', short: 'XRP', sym: 'XRPUSDT' },
  ada: { name: 'Cardano', short: 'ADA', sym: 'ADAUSDT' },
  doge: { name: 'Dogecoin', short: 'DOGE', sym: 'DOGEUSDT' },
  ltc: { name: 'Litecoin', short: 'LTC', sym: 'LTCUSDT' },
  link: { name: 'Chainlink', short: 'LINK', sym: 'LINKUSDT' },
  dot: { name: 'Polkadot', short: 'DOT', sym: 'DOTUSDT' },
  avax: { name: 'Avalanche', short: 'AVAX', sym: 'AVAXUSDT' },
  trx: { name: 'TRON', short: 'TRX', sym: 'TRXUSDT' },
  bch: { name: 'Bitcoin Cash', short: 'BCH', sym: 'BCHUSDT' },
  atom: { name: 'Cosmos', short: 'ATOM', sym: 'ATOMUSDT' },
  etc: { name: 'Ethereum Classic', short: 'ETC', sym: 'ETCUSDT' },
  xlm: { name: 'Stellar', short: 'XLM', sym: 'XLMUSDT' },
  near: { name: 'NEAR', short: 'NEAR', sym: 'NEARUSDT' },
  uni: { name: 'Uniswap', short: 'UNI', sym: 'UNIUSDT' },
};
const DIRS = { L: 'Solo compras', S: 'Solo ventas', LS: 'Compras y ventas' };
const PERIODOS = { todo: 'Todo el historial', '3a': 'Últimos 3 años', '1a': 'Último año', '6m': 'Últimos 6 meses' };
const TF_MS = 2 * 3600e3, START = Date.UTC(2017, 7, 1);
const STORE = 'skc-vmc-estado-v1';
const state = { asset: 'btc', regla: 'p2', dirs: 'L', periodo: 'todo', sl: '0', tab: 'resumen', hold: true };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
let nombres = null, result = null;

/* ------------------------------------------------ formato ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => v == null || !isFinite(v) ? '–' : (v < 0 ? '−$' : '$') + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sMoney = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + '$' + nf(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2);
const sPct = (v, d) => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v * 100); d = d == null ? (a >= 100 ? 0 : 1) : d;
  return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(a, d) + ' %'; };
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : nf(v * 100, d) + ' %';
const cls = v => v > 0 ? 'up' : v < 0 ? 'dn' : '';
const pf = v => v == null ? '–' : v >= 99 ? '∞' : nf(v, 2);
const fdate = t => new Date(t * 1000).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const fdt = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit' }) + ' ' + String(d.getHours()).padStart(2, '0') + ':00'; };
const dur = v => { const h = v * 2; if(h < 48) return nf(h) + ' h'; const d = h / 24; return nf(d, d < 10 ? 1 : 0) + ' días'; };
const priceFmt = v => v == null || !isFinite(v) ? '–' : nf(v, v >= 1000 ? 0 : v >= 10 ? 2 : 4);

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-vmc.juanchodigital86.workers.dev';
async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try { // la sesion vencio: se renueva igual que lo hace el resto del sitio
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    let cur = null; try { cur = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
async function api(path, body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 60000);
  try {
    const r = await fetch(SRV_BASE + path, { method: 'POST', signal: ac.signal, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(r.status === 409){ const e = new Error('faltan'); e.code = 'faltan'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ velas de 2H (Binance) ------------------------------------------------ */
const bars = {}; // asset -> { t,o,h,l,c, at, ref }
async function loadBars(asset, onProg){
  const c = bars[asset];
  if(c && Date.now() - c.at < 30 * 60e3) return c;
  const sym = ASSETS[asset].sym, now = Date.now(), starts = [];
  for(let s = START; s < now; s += 1000 * TF_MS) starts.push(s);
  const chunks = new Array(starts.length); let done = 0, next = 0;
  const one = async k => {
    for(let tries = 0; ; tries++){
      try {
        const r = await fetch('https://data-api.binance.vision/api/v3/klines?symbol=' + sym + '&interval=2h&limit=1000&startTime=' + starts[k]);
        if(!r.ok) throw new Error('HTTP ' + r.status);
        chunks[k] = await r.json(); break;
      } catch(e){ if(tries >= 2) throw e; await new Promise(res => setTimeout(res, 800 * (tries + 1))); }
    }
    onProg && onProg(++done / starts.length);
  };
  await Promise.all(Array.from({ length: 6 }, async () => { while(next < starts.length) await one(next++); }));
  const d = { t: [], o: [], h: [], l: [], c: [] }; let last = -1;
  for(const ch of chunks) for(const k of ch || []){
    const t = Math.floor(k[0] / 1000);
    if(t <= last || k[0] + TF_MS > now) continue;
    last = t; d.t.push(t); d.o.push(+k[1]); d.h.push(+k[2]); d.l.push(+k[3]); d.c.push(+k[4]);
  }
  if(d.t.length < 400) throw new Error('sin velas');
  d.at = Date.now(); bars[asset] = d;
  return d;
}

/* ------------------------------------------------ estado en pantalla ------------------------------------------------ */
const statusEl = $('#vmStatus');
function status(html, err){ statusEl.hidden = !html; statusEl.classList.toggle('is-err', !!err); statusEl.innerHTML = html || ''; }

let runId = 0;
async function run(){
  const my = ++runId, asset = state.asset;
  try {
    let d = bars[asset];
    if(!d || Date.now() - d.at > 30 * 60e3){
      status('Bajando todas las velas de 2 horas de ' + esc(ASSETS[asset].name) + '… <span class="bc-progress-bar"><span id="vmProg" style="width:0%"></span></span>');
      d = await loadBars(asset, p => { const b = document.getElementById('vmProg'); if(b) b.style.width = Math.round(p * 100) + '%'; });
      if(my !== runId) return;
    }
    status('Probando la estrategia en ' + nf(d.t.length) + ' velas…');
    const opts = { regla: state.regla, dirs: state.dirs, periodo: state.periodo, sl: +state.sl };
    let r;
    const send = () => api('/bt', { asset, opts, bars: { t: d.t, o: d.o, h: d.h, l: d.l, c: d.c } });
    if(d.ref){
      try { r = await api('/bt', { asset, opts, ref: d.ref }); }
      catch(e){ if(e.code !== 'faltan') throw e; r = await send(); }
    } else r = await send();
    if(my !== runId) return;
    if(!r || !r.ok) throw new Error(r && r.error || 'servidor');
    d.ref = r.ref;
    result = r; nombres = r.nombres || nombres;
    if(r.regla !== state.regla || r.dirs !== state.dirs){ state.regla = r.regla; state.dirs = r.dirs; save(); }
    status('');
    renderControls(); renderAll();
  } catch(e){
    if(my !== runId) return;
    if(e.code === 'sesion') status('Tu sesión venció. <a href="/login" style="color:inherit">Vuelve a iniciar sesión</a> para usar el VMC.', true);
    else status('No se pudo hacer la prueba (' + esc(e.message || 'error') + '). Revisa tu conexión y <button type="button" class="bc-btn" id="vmRetry">reintenta</button>.', true);
    const b = document.getElementById('vmRetry'); if(b) b.onclick = run;
  }
}

/* ------------------------------------------------ controles ------------------------------------------------ */
const selAsset = $('#vmAsset'), selRegla = $('#vmRegla'), selDirs = $('#vmDirs'), selPer = $('#vmPeriodo'), selSl = $('#vmSl');
selAsset.innerHTML = Object.keys(ASSETS).map(k => '<option value="' + k + '">' + esc(ASSETS[k].name) + ' (' + ASSETS[k].short + ')</option>').join('');
function renderControls(){
  selAsset.value = state.asset; selDirs.value = state.dirs;
  selDirs.disabled = !!(result && result.fijo);
  selDirs.title = selDirs.disabled ? 'Esta estrategia ya trae su dirección' : ''; selPer.value = state.periodo; selSl.value = String(state.sl);
  if(nombres){
    selRegla.innerHTML = Object.keys(nombres).map(k => '<option value="' + k + '">' + esc(nombres[k][0]) + '</option>').join('');
    selRegla.value = state.regla;
    $('#vmRule').textContent = nombres[state.regla] ? nombres[state.regla][1] : '';
  }
}
const onSel = (el, key) => el.addEventListener('change', () => { state[key] = el.value; save(); if(key === 'regla' && nombres) $('#vmRule').textContent = nombres[el.value][1]; run(); });
onSel(selAsset, 'asset'); onSel(selRegla, 'regla'); onSel(selDirs, 'dirs'); onSel(selPer, 'periodo'); onSel(selSl, 'sl');

document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.tab; save(); showTab(); }));
function showTab(){
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === state.tab)));
  document.querySelectorAll('.vm-view').forEach(v => { v.hidden = v.dataset.view !== state.tab; });
  if(result) renderTab();
}
$('#vmShowHold').checked = !!state.hold;
$('#vmShowHold').addEventListener('change', e => { state.hold = e.target.checked; save(); if(holdSeries) holdSeries.applyOptions({ visible: state.hold }); });

/* ------------------------------------------------ resumen ------------------------------------------------ */
const nameOf = () => nombres && nombres[result.regla] ? nombres[result.regla][0] : result.regla;
function renderRead(){
  const r = result.resumen, a = ASSETS[state.asset], T = r.todas;
  const n = T.ops, ganC = n ? Math.round(T.acierto * 10) : 0;
  const z = result.azar, cien = z ? Math.round(z.gana * 100) : 0;
  let verdict;
  if(!n) verdict = 'En este periodo la estrategia no hizo ninguna operación.';
  else if(r.netoPct < 0) verdict = '<b class="dn">Veredicto: pierde plata' + (z ? '; operar al azar le fue mejor en ' + (100 - cien) + ' de cada 100 pruebas' : '') + '.</b>';
  else if(!z) verdict = '<b>Veredicto: gana plata.</b>';
  else if(z.gana >= 0.9) verdict = '<b class="up">Veredicto: gana y tiene ventaja: le ganó a operar al azar en ' + cien + ' de cada 100 pruebas.</b>';
  else if(z.gana >= 0.7) verdict = '<b>Veredicto: gana, con algo de ventaja sobre operar al azar (le ganó en ' + cien + ' de cada 100 pruebas), pero no del todo segura.</b>';
  else verdict = '<b class="dn">Veredicto: gana, pero no se distingue de operar al azar (le ganó solo en ' + cien + ' de cada 100 pruebas): puede ser suerte.</b>';
  $('#vmRead').innerHTML =
    '<p>Con <b>' + esc(nameOf()) + '</b> (' + esc(DIRS[result.dirs].toLowerCase()) + (result.sl ? ', stop de ' + pct(result.sl) : '') + ') en <b>' + esc(a.name) + ' 2H</b>, del ' + fdate(r.desde) + ' al ' + fdate(r.hasta) +
    ', <b>$1.000</b> se habrían convertido en <b class="' + cls(r.netoPct) + '">' + money(r.final) + '</b> (<span class="' + cls(r.netoPct) + '">' + sPct(r.netoPct) + '</span>). ' +
    (z && n ? 'Operando al azar (las mismas ' + nf(n) + ' operaciones, del mismo largo y con los mismos costos, pero en momentos al azar), $1.000 terminaban normalmente en <b>' + money(z.med) + '</b>. ' : '') + verdict + '</p>' +
    (n ? '<p>Acertó <b>' + ganC + ' de cada 10</b> operaciones (' + nf(n) + ' en total). Cuando ganó, ganó en promedio <span class="up">' + sPct(T.promGan) + '</span>; cuando perdió, perdió <span class="dn">' + sPct(T.promPer) + '</span>. ' +
      'En el peor momento la cuenta llegó a caer <span class="dn">' + sPct(-r.maxDD, 0) + '</span> desde su punto más alto.' +
      (result.abierta ? ' Ahora mismo hay una ' + (result.abierta.d > 0 ? 'compra' : 'venta') + ' abierta desde el ' + fdate(result.abierta.ta) + ' (' + sPct(result.abierta.pct) + ').' : '') + '</p>' : '');
}
function kpi(k, v, s, c){ return '<div class="vm-kpi"><div class="vm-kpi-k">' + k + '</div><div class="vm-kpi-v ' + (c || '') + '">' + v + '</div>' + (s ? '<div class="vm-kpi-s">' + s + '</div>' : '') + '</div>'; }
function renderKpis(){
  const r = result.resumen, T = r.todas;
  $('#vmKpis').innerHTML =
    kpi('Ganancia neta', sMoney(r.final - 1000), sPct(r.netoPct) + ' de $1.000' + (result.abierta ? ' · con la operación abierta' : ''), cls(r.netoPct)) +
    kpi('Operaciones', nf(T.ops), T.ganadas + ' ganadas · ' + (T.ops - T.ganadas) + ' perdidas') +
    kpi('% de acierto', pct(T.acierto), 'operaciones ganadoras', T.acierto >= 0.5 ? 'up' : 'dn') +
    kpi('Factor de beneficio', pf(T.pf), 'ganado ÷ perdido (más de 1 = gana)', T.pf >= 1 ? 'up' : 'dn') +
    kpi('Caída máxima', sPct(-r.maxDD, 1), 'llegó a perder ' + money(r.maxDDabs) + ' desde el máximo', 'dn') +
    kpi('Promedio por operación', sPct(T.prom, 2), 'duran ' + dur(r.velasProm) + ' en promedio', cls(T.prom)) +
    (result.azar ? kpi('Contra el azar', Math.round(result.azar.gana * 100) + ' de 100', 'pruebas en que le ganó a operar al azar (al azar: ' + money(result.azar.med) + ')', result.azar.gana >= 0.9 ? 'up' : result.azar.gana < 0.7 ? 'dn' : '')
      : kpi('Contra el azar', '—', 'sin operaciones para comparar'));
}

/* curva de capital + caída (dos graficos sincronizados) */
const chartOpts = (h) => ({
  autoSize: true,
  layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#8891ad', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: false },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(31,40,80,.6)' } },
  rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.08, bottom: 0.06 } },
  timeScale: { borderColor: '#1f2850', timeVisible: false, visible: h },
  localization: { locale: 'es', timeFormatter: t => fdate(t) },
  crosshair: { vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' } },
  handleScroll: false, handleScale: false,
});
let eqChart = null, ddChart = null, eqSeries = null, holdSeries = null, ddSeries = null;
function ensureEq(){
  if(eqChart || !LW) return;
  eqChart = LW.createChart($('#vmEq'), Object.assign(chartOpts(true), { rightPriceScale: { borderVisible: false, mode: 1, scaleMargins: { top: 0.08, bottom: 0.06 } } }));
  eqChart.applyOptions({ localization: { locale: 'es', timeFormatter: t => fdate(t), priceFormatter: v => money(v) } });
  holdSeries = eqChart.addSeries(LW.LineSeries, { color: 'rgba(136,145,173,.75)', lineWidth: 1.5, priceLineVisible: false, lastValueVisible: true, visible: !!state.hold, crosshairMarkerVisible: false });
  eqSeries = eqChart.addSeries(LW.AreaSeries, { lineColor: '#86abff', topColor: 'rgba(91,141,239,.35)', bottomColor: 'rgba(91,141,239,.02)', lineWidth: 2, priceLineVisible: false });
  eqSeries.createPriceLine({ price: 1000, color: 'rgba(233,237,247,.35)', lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: '$1.000' });
  ddChart = LW.createChart($('#vmDd'), chartOpts(false));
  ddChart.applyOptions({ localization: { locale: 'es', timeFormatter: t => fdate(t), priceFormatter: v => nf(v, 0) + ' %' } });
  ddSeries = ddChart.addSeries(LW.AreaSeries, { lineColor: '#ff2e63', topColor: 'rgba(255,46,99,.05)', bottomColor: 'rgba(255,46,99,.4)', lineWidth: 1.5, priceLineVisible: false, invertFilledArea: true });
  let syncing = false;
  const sync = (src, dst) => src.timeScale().subscribeVisibleLogicalRangeChange(rg => { if(syncing || !rg) return; syncing = true; dst.timeScale().setVisibleLogicalRange(rg); syncing = false; });
  sync(eqChart, ddChart); sync(ddChart, eqChart);
}
function renderEq(){
  ensureEq(); if(!eqChart) return;
  const E = result.eq;
  eqSeries.setData(E.map(p => ({ time: p[0], value: Math.max(1, p[1]) })));
  holdSeries.setData(E.map(p => ({ time: p[0], value: Math.max(1, p[2]) })));
  ddSeries.setData(E.map(p => ({ time: p[0], value: p[3] * 100 })));
  eqChart.timeScale().fitContent(); ddChart.timeScale().fitContent();
}
function renderYears(){
  const A = result.anual, mx = Math.max(0.05, ...A.map(y => Math.abs(y.est)), ...A.map(y => Math.abs(y.hold)));
  const bar = (v, k) => { const w = Math.min(50, Math.abs(v) / mx * 50); return '<div class="vm-yb ' + k + '"><span class="' + (v < 0 ? 'neg' : '') + '" style="' + (v < 0 ? 'right:50%' : 'left:50%') + ';width:' + w + '%"></span></div>'; };
  $('#vmYears').innerHTML = A.map(y => '<div class="vm-year"><b>' + y.y + '</b><div class="vm-year-bars" title="Estrategia ' + sPct(y.est) + ' · Comprar y aguantar ' + sPct(y.hold) + '">' + bar(y.est, 'est') + bar(y.hold, 'hold') + '</div>' +
    '<div class="vm-year-v ' + cls(y.est) + '">' + sPct(y.est, 0) + '<small>aguantar ' + sPct(y.hold, 0) + '</small></div></div>').join('') +
    '<div class="vm-years-note">Barra de color = la estrategia ese año · barra gris = comprar y aguantar.</div>';
}
function renderPerf(){
  const r = result.resumen, cols = result.dirs === 'LS' ? [['Todas', r.todas], ['Compras', r.largos], ['Ventas', r.cortos]] : [['Todas', r.todas]];
  const row = (k, f, c) => '<tr><th>' + k + '</th>' + cols.map(([, s]) => { const v = f(s); return '<td class="' + (c ? c(s) : '') + '">' + v + '</td>'; }).join('') + '</tr>';
  $('#vmPerf').innerHTML = '<thead><tr><th></th>' + cols.map(c => '<th>' + c[0] + '</th>').join('') + '</tr></thead><tbody>' +
    row('Ganancia de las cerradas', s => sMoney(s.neto), s => cls(s.neto)) +
    row('Total ganado', s => money(s.ganado), () => 'up') +
    row('Total perdido', s => money(s.perdido), () => 'dn') +
    row('Factor de beneficio', s => pf(s.pf)) +
    row('Operaciones', s => nf(s.ops)) +
    row('Ganadoras', s => nf(s.ganadas)) +
    row('% de acierto', s => pct(s.acierto)) +
    row('Promedio por operación', s => sPct(s.prom, 2), s => cls(s.prom)) +
    row('Promedio de las ganadoras', s => sPct(s.promGan, 2), () => 'up') +
    row('Promedio de las perdedoras', s => sPct(s.promPer, 2), () => 'dn') +
    (result.abierta ? '<tr><th>Operación abierta ahora</th><td class="' + cls(result.abierta.pnl) + '" colspan="' + cols.length + '">' + sMoney(result.abierta.pnl) + ' (' + sPct(result.abierta.pct, 1) + ')</td></tr>' : '') +
    '<tr><th>Mejor operación</th><td class="up" colspan="' + cols.length + '">' + sPct(r.mejor) + '</td></tr>' +
    '<tr><th>Peor operación</th><td class="dn" colspan="' + cols.length + '">' + sPct(r.peor) + '</td></tr>' +
    '<tr><th>Más perdidas seguidas</th><td colspan="' + cols.length + '">' + nf(r.rachaPerd) + '</td></tr>' +
    '<tr><th>Duración promedio</th><td colspan="' + cols.length + '">' + dur(r.velasProm) + '</td></tr>' +
    '</tbody>';
}

/* ------------------------------------------------ operaciones ------------------------------------------------ */
const MOTIVO = { 'señal': 'Señal', stop: 'Stop' };
function renderOps(){
  const O = result.ops, ab = result.abierta;
  $('#vmOpsCount').textContent = nf(result.opsTotal) + ' operaciones' + (result.opsTotal > O.length ? ' (se muestran las últimas ' + nf(O.length) + ')' : '');
  let html = '<thead><tr><th>#</th><th>Tipo</th><th>Entrada</th><th>Salida</th><th>Resultado</th><th>Capital</th><th>Duración</th><th>Lo mejor / lo peor</th></tr></thead><tbody>';
  const tag = d => '<span class="vm-tag ' + (d > 0 ? 'buy' : 'sell') + '">' + (d > 0 ? 'Compra' : 'Venta') + '</span>';
  if(ab) html += '<tr class="is-open"><td>' + nf(result.opsTotal + 1) + '</td><td>' + tag(ab.d) + '</td><td>' + fdt(ab.ta) + '<small>' + priceFmt(ab.e) + '</small></td><td>Abierta<small>' + dur(ab.v) + '</small></td>' +
    '<td class="' + cls(ab.pnl) + '">' + sMoney(ab.pnl) + '<small>' + sPct(ab.pct, 2) + '</small></td><td>–</td><td>' + dur(ab.v) + '</td><td>–</td></tr>';
  const base = result.opsTotal - O.length;
  for(let k = O.length - 1; k >= 0; k--){
    const o = O[k];
    html += '<tr><td>' + nf(base + k + 1) + '</td><td>' + tag(o.d) + '</td><td>' + fdt(o.ta) + '<small>' + priceFmt(o.e) + '</small></td><td>' + fdt(o.tb) + '<small>' + priceFmt(o.s) + ' · ' + (MOTIVO[o.m] || o.m) + '</small></td>' +
      '<td class="' + cls(o.pnl) + '">' + sMoney(o.pnl) + '<small>' + sPct(o.pct, 2) + '</small></td><td>' + money(o.cap) + '</td><td>' + dur(o.v) + '</td>' +
      '<td><span class="up">' + sPct(o.mfe, 1) + '</span> / <span class="dn">' + sPct(o.mae, 1) + '</span></td></tr>';
  }
  if(!O.length && !ab) html += '<tr><td colspan="8" class="dim">Sin operaciones en este periodo.</td></tr>';
  $('#vmOps').innerHTML = html + '</tbody>';
}

/* ------------------------------------------------ grafico de precio ------------------------------------------------ */
let pChart = null, pSeries = null, pMarkers = null, pAsset = null;
function renderPrice(){
  if(!LW) return;
  if(!pChart){
    pChart = LW.createChart($('#vmPrice'), {
      autoSize: true,
      layout: { background: { type: 'solid', color: '#101418' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
      grid: { vertLines: { color: '#1b2027' }, horzLines: { color: '#1b2027' } },
      rightPriceScale: { borderColor: '#262d3a' }, timeScale: { borderColor: '#262d3a', rightOffset: 8, barSpacing: 7, timeVisible: true },
      localization: { locale: 'es', timeFormatter: t => fdt(t), priceFormatter: v => priceFmt(v) },
      crosshair: { mode: LW.CrosshairMode.Normal },
    });
    pSeries = pChart.addSeries(LW.CandlestickSeries, { upColor: '#b7d8e7', downColor: '#3e5e8d', borderUpColor: '#b7d8e7', borderDownColor: '#3e5e8d', wickUpColor: '#b7d8e7', wickDownColor: '#3e5e8d' });
    pMarkers = LW.createSeriesMarkers ? LW.createSeriesMarkers(pSeries, []) : null;
  }
  const d = bars[state.asset]; if(!d) return;
  if(pAsset !== state.asset){
    pSeries.setData(d.t.map((t, i) => ({ time: t, open: d.o[i], high: d.h[i], low: d.l[i], close: d.c[i] })));
    pAsset = state.asset;
    pChart.timeScale().setVisibleLogicalRange({ from: d.t.length - 360, to: d.t.length + 8 });
  }
  const mk = [];
  for(const o of result.ops){
    mk.push({ time: o.ta, position: o.d > 0 ? 'belowBar' : 'aboveBar', shape: o.d > 0 ? 'arrowUp' : 'arrowDown', color: o.d > 0 ? '#00e5a0' : '#ff2e63', text: o.d > 0 ? 'Compra' : 'Venta' });
    mk.push({ time: o.tb, position: o.d > 0 ? 'aboveBar' : 'belowBar', shape: 'circle', color: '#ffe600', text: sPct(o.pct, 1) });
  }
  if(result.abierta){ const o = result.abierta; mk.push({ time: o.ta, position: o.d > 0 ? 'belowBar' : 'aboveBar', shape: o.d > 0 ? 'arrowUp' : 'arrowDown', color: o.d > 0 ? '#00e5a0' : '#ff2e63', text: (o.d > 0 ? 'Compra' : 'Venta') + ' (abierta)' }); }
  mk.sort((a, b) => a.time - b.time);
  if(pMarkers) pMarkers.setMarkers(mk);
}

/* ------------------------------------------------ comparar ------------------------------------------------ */
function renderCmp(){
  const C = result.comparar.slice(), order = nombres ? Object.keys(nombres) : [];
  C.sort((a, b) => (order.indexOf(a.regla) - order.indexOf(b.regla)) || (a.dirs < b.dirs ? -1 : 1));
  const best = C.reduce((m, x) => x.neto > m.neto ? x : m, C[0]);
  $('#vmCmpSub').textContent = ASSETS[state.asset].name + ' 2H · ' + PERIODOS[result.periodo] + (result.sl ? ' · stop ' + pct(result.sl) : '');
  $('#vmCmp').innerHTML = '<thead><tr><th>Estrategia</th><th>Operar</th><th>$1.000 →</th><th>Neto</th><th>Acierto</th><th>Factor</th><th>Caída máx.</th><th>Ops</th></tr></thead><tbody>' +
    C.map(x => '<tr data-r="' + x.regla + '" data-d="' + x.dirs + '" class="' + (x.regla === result.regla && x.dirs === result.dirs ? 'is-cur' : '') + '"><th>' + esc(nombres && nombres[x.regla] ? nombres[x.regla][0] : x.regla) + (x === best && x.neto > 0 ? '<span class="vm-best">MEJOR</span>' : '') + '</th>' +
      '<td>' + DIRS[x.dirs] + '</td><td class="' + cls(x.neto) + '">' + money(Math.max(0, 1000 * (1 + x.neto))) + '</td><td class="' + cls(x.neto) + '">' + sPct(x.neto) + '</td><td>' + pct(x.acierto) + '</td>' +
      '<td class="' + (x.pf >= 1 ? 'up' : 'dn') + '">' + pf(x.pf) + '</td><td class="dn">' + sPct(-Math.min(1, x.dd), 0) + '</td><td>' + nf(x.ops) + '</td></tr>').join('') + '</tbody>';
}
$('#vmCmp').addEventListener('click', e => {
  const tr = e.target.closest('tr[data-r]'); if(!tr) return;
  state.regla = tr.dataset.r; state.dirs = tr.dataset.d; state.tab = 'resumen'; save(); renderControls(); showTab(); run();
});

/* ------------------------------------------------ dibujar ------------------------------------------------ */
function renderTab(){
  if(state.tab === 'resumen'){ renderEq(); }
  else if(state.tab === 'ops') renderOps();
  else if(state.tab === 'grafico') renderPrice();
  else if(state.tab === 'comparar') renderCmp();
}
function renderAll(){ renderRead(); renderKpis(); renderYears(); renderPerf(); renderTab(); }

// para las pruebas automáticas
window.VMC = { get result(){ return result; }, bars, state };
renderControls(); showTab(); run();
})();
