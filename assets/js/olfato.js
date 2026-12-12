/* Olfato del Cazador (dic-2026) - mapa del RSI de todo el mercado de futuros perpetuos USDT.
   Todo se calcula en el navegador de quien lo abre (como Grafico Pro): lista de monedas por volumen de 24 h y
   velas de cada una -> RSI 14 (Wilder, contando la vela en curso). Fuente: Binance Futuros; si no responde
   (p. ej. bloqueado en el pais), Bybit. Primero se carga la temporalidad elegida y despues, de fondo, las demas
   (para "Monedas con RSI > 50" por temporalidad y el detalle). Se guarda 4 min en localStorage para no repetir
   cientos de pedidos al recargar. */
(function(){
'use strict';

const TFS = {
  '15m': { label: '15m', bin: '15m', byb: '15',  back: 96 },
  '1h':  { label: '1H',  bin: '1h',  byb: '60',  back: 24 },
  '4h':  { label: '4H',  bin: '4h',  byb: '240', back: 6 },
  '1d':  { label: '1D',  bin: '1d',  byb: 'D',   back: 1 },
};
const TF_ORDER = ['15m', '1h', '4h', '1d'];
const TOPN = 200, LIMIT = 200, CONC = 6, CACHE_MS = 4 * 60e3, AUTO_MS = 5 * 60e3, KEEP = 60;
const STABLES = /^(USDC|FDUSD|TUSD|USDE|DAI|BUSD|USD1|RLUSD|PYUSD|USDP|XUSD|EURI|EUR|USDS)$/;
const ZONES = [
  { id: 'ob', name: 'Sobrecomprado', min: 70, color: '#ff4d6a' },
  { id: 'st', name: 'Fuerte',        min: 60, color: '#f5a524' },
  { id: 'ne', name: 'Neutral',       min: 40, color: '#7d859e' },
  { id: 'wk', name: 'Débil',         min: 30, color: '#2bc4b4' },
  { id: 'os', name: 'Sobrevendido',  min: -1, color: '#22c77a' },
];
const zoneOf = r => ZONES.find(z => r >= z.min) || ZONES[ZONES.length - 1];
const $ = id => document.getElementById(id);
const fmt1 = v => (v == null || !isFinite(v)) ? '—' : v.toFixed(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------------------------------------- red ---------------------------------------------- */
async function getJSON(url, ms = 12000){
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { signal: ac.signal, cache: 'no-store' });
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

const SOURCES = {
  binance: {
    name: 'Binance Futuros', gp: 'BINANCEF',
    async tickers(){
      const d = await getJSON('https://fapi.binance.com/fapi/v1/ticker/24hr');
      const now = Date.now();
      return d.filter(t => /USDT$/.test(t.symbol) && now - (+t.closeTime || 0) < 3 * 36e5 && +t.quoteVolume > 0)
        .map(t => ({ sym: t.symbol, base: t.symbol.slice(0, -4), price: +t.lastPrice, chg: +t.priceChangePercent, vol: +t.quoteVolume }));
    },
    async klines(sym, tf){
      const d = await getJSON('https://fapi.binance.com/fapi/v1/klines?symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].bin + '&limit=' + LIMIT);
      return d.map(k => ({ t: +k[0], h: +k[2], l: +k[3], c: +k[4] }));
    },
  },
  bybit: {
    name: 'Bybit', gp: 'BYBIT',
    async tickers(){
      const d = await getJSON('https://api.bybit.com/v5/market/tickers?category=linear');
      return ((d && d.result && d.result.list) || []).filter(t => /USDT$/.test(t.symbol) && +t.turnover24h > 0)
        .map(t => ({ sym: t.symbol, base: t.symbol.slice(0, -4), price: +t.lastPrice, chg: +t.price24hPcnt * 100, vol: +t.turnover24h }));
    },
    async klines(sym, tf){
      const d = await getJSON('https://api.bybit.com/v5/market/kline?category=linear&symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].byb + '&limit=' + LIMIT);
      return ((d && d.result && d.result.list) || []).map(k => ({ t: +k[0], h: +k[2], l: +k[3], c: +k[4] })).reverse();
    },
  },
};

/* -------------------------------------------- calculos -------------------------------------------- */
function rsiSeries(c, n = 14){
  const out = new Array(c.length).fill(null);
  if(c.length <= n) return out;
  let g = 0, l = 0;
  for(let i = 1; i <= n; i++){ const d = c[i] - c[i - 1]; if(d > 0) g += d; else l -= d; }
  g /= n; l /= n;
  const val = () => l === 0 ? (g === 0 ? 50 : 100) : 100 - 100 / (1 + g / l);
  out[n] = val();
  for(let i = n + 1; i < c.length; i++){
    const d = c[i] - c[i - 1];
    g = (g * (n - 1) + Math.max(d, 0)) / n;
    l = (l * (n - 1) + Math.max(-d, 0)) / n;
    out[i] = val();
  }
  return out;
}
/* divergencia con pivotes confirmados (3 velas a cada lado) dentro de las ultimas 40 velas */
function divergence(k, rsi){
  const n = k.length, P = 3, from = Math.max(P, n - 40), to = n - 1 - P;
  const piv = (arr, low) => {
    const out = [];
    for(let i = from; i <= to; i++){
      let ok = true;
      for(let j = 1; j <= P && ok; j++){
        if(low ? (arr[i] >= arr[i - j] || arr[i] > arr[i + j]) : (arr[i] <= arr[i - j] || arr[i] < arr[i + j])) ok = false;
      }
      if(ok && rsi[i] != null) out.push(i);
    }
    return out;
  };
  const lows = piv(k.map(x => x.l), true), highs = piv(k.map(x => x.h), false);
  const lastTwo = a => { if(a.length < 2) return null; const b = a[a.length - 1]; for(let i = a.length - 2; i >= 0; i--) if(b - a[i] >= 5) return [a[i], b]; return null; };
  const lo = lastTwo(lows), hi = lastTwo(highs);
  const bull = lo && k[lo[1]].l < k[lo[0]].l && rsi[lo[1]] > rsi[lo[0]] && rsi[lo[1]] < 50 ? lo[1] : -1;
  const bear = hi && k[hi[1]].h > k[hi[0]].h && rsi[hi[1]] < rsi[hi[0]] && rsi[hi[1]] > 50 ? hi[1] : -1;
  if(bull < 0 && bear < 0) return null;
  return bull > bear ? 'bull' : 'bear'; // si hay las dos, la mas reciente
}
function analyze(k, tf){
  if(!k || k.length < 30) return null;
  const closes = k.map(x => x.c), rs = rsiSeries(closes), last = rs.length - 1;
  if(rs[last] == null) return null;
  const pi = last - TFS[tf].back;
  const r1 = v => Math.round(v * 10) / 10;
  return {
    rsi: r1(rs[last]),
    prev: pi >= 0 && rs[pi] != null ? r1(rs[pi]) : null,
    div: divergence(k, rs),
    rs: rs.slice(-KEEP).map(v => v == null ? null : r1(v)),
    cs: closes.slice(-KEEP).map(v => +v.toPrecision(6)),
  };
}
const median = a => { if(!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/* --------------------------------------------- estado --------------------------------------------- */
const LS_PREFS = 'skc-olfato-prefs-v1', LS_DATA = 'skc-olfato-datos-v1';
const prefs = (() => { try { return JSON.parse(localStorage.getItem(LS_PREFS) || '{}') || {}; } catch(e){ return {}; } })();
const state = {
  tf: TFS[prefs.tf] ? prefs.tf : '4h',
  top: [50, 100, 200].includes(+prefs.top) ? +prefs.top : 200,
  src: null,            // 'binance' | 'bybit'
  coins: [],            // [{sym, base, price, chg, vol}] ordenadas por volumen
  data: { '15m': {}, '1h': {}, '4h': {}, '1d': {} }, // tf -> sym -> analisis
  stamp: {},            // tf -> hora del calculo
  sel: prefs.sel || 'BTCUSDT',
  hidden: new Set(),    // zonas ocultas
  hl: null,             // {label, set} resaltado (divergencias o busqueda)
  q: '',
  loading: {}, err: null, gen: 0,
};
const savePrefs = () => { try { localStorage.setItem(LS_PREFS, JSON.stringify({ tf: state.tf, top: state.top, sel: state.sel })); } catch(e){} };
function saveCache(){
  try { localStorage.setItem(LS_DATA, JSON.stringify({ t: Date.now(), src: state.src, coins: state.coins, data: state.data, stamp: state.stamp })); } catch(e){}
}
function loadCache(){
  try {
    const c = JSON.parse(localStorage.getItem(LS_DATA) || 'null');
    if(!c || !c.coins || !c.coins.length || !SOURCES[c.src]) return false;
    state.src = c.src; state.coins = c.coins; state.stamp = c.stamp || {};
    TF_ORDER.forEach(tf => { state.data[tf] = (c.data && c.data[tf]) || {}; });
    return true;
  } catch(e){ return false; }
}
const fresh = tf => state.stamp[tf] && Date.now() - state.stamp[tf] < CACHE_MS && Object.keys(state.data[tf]).length >= Math.min(state.coins.length, TOPN) * 0.8;

/* -------------------------------------------- carga -------------------------------------------- */
async function loadCoins(){
  const order = state.src ? [state.src, ...Object.keys(SOURCES).filter(s => s !== state.src)] : ['binance', 'bybit'];
  let lastErr;
  for(const s of order){
    try {
      const list = (await SOURCES[s].tickers()).filter(c => !STABLES.test(c.base)).sort((a, b) => b.vol - a.vol).slice(0, TOPN);
      if(list.length < 20) throw new Error('lista corta');
      if(s !== state.src){ TF_ORDER.forEach(tf => { state.data[tf] = {}; }); state.stamp = {}; }
      state.src = s; state.coins = list;
      return;
    } catch(e){ lastErr = e; }
  }
  throw lastErr || new Error('sin datos');
}
async function loadTf(tf, gen){
  if(state.loading[tf]) return state.loading[tf];
  const run = (async () => {
    const coins = state.coins.slice(), src = SOURCES[state.src], out = {};
    let i = 0, done = 0, fails = 0;
    const work = async () => {
      while(i < coins.length){
        if(gen !== state.gen) return;
        const c = coins[i++];
        try {
          const a = analyze(await src.klines(c.sym, tf), tf);
          if(a) out[c.sym] = a; else fails++;
        } catch(e){ fails++; }
        done++;
        if(tf === state.tf){ state.data[tf] = Object.assign({}, state.data[tf], out); progress(done / coins.length); scheduleRender(); }
      }
    };
    await Promise.all(Array.from({ length: CONC }, work));
    if(gen !== state.gen) return;
    if(fails > coins.length * 0.5 && Object.keys(out).length < 20) throw new Error('fallaron las velas');
    state.data[tf] = out; state.stamp[tf] = Date.now();
    saveCache();
  })();
  state.loading[tf] = run;
  try { await run; } finally { delete state.loading[tf]; }
}
let busy = false;
async function refresh(force){
  if(busy) return;
  busy = true; $('ofRefresh').disabled = true;
  const gen = ++state.gen;
  state.err = null;
  setStatus('load', 'Buscando monedas…');
  try {
    if(force || !state.coins.length || !fresh(state.tf)) await loadCoins();
    const order = [state.tf, ...['1h', '4h', '1d'].filter(t => t !== state.tf)];
    for(const tf of order){
      if(gen !== state.gen) return;
      if(!force && fresh(tf)) continue;
      if(tf === state.tf){ showLoading(!Object.keys(state.data[tf]).length); setStatus('load', 'Calculando ' + TFS[tf].label + '…'); }
      else setStatus('load', 'Calculando ' + TFS[tf].label + ' de fondo…');
      await loadTf(tf, gen);
      if(tf === state.tf) showLoading(false);
      render();
    }
    if(state.tf === '15m' && !fresh('15m')) await loadTf('15m', gen);
    setStatus('ok');
    ensureCoinTfs(state.sel);
  } catch(e){
    state.err = e;
    showLoading(false);
    setStatus('err', Object.keys(state.data[state.tf]).length ? 'No se pudo actualizar, se muestran los últimos datos' : 'No se pudieron traer los datos. Revisa tu conexión y toca Actualizar.');
  } finally {
    if(gen === state.gen){ busy = false; $('ofRefresh').disabled = false; render(); }
  }
}
/* al cambiar de temporalidad: si no esta calculada, se calcula (sin cancelar lo que corre de fondo) */
async function ensureTf(tf){
  if(fresh(tf) || !state.coins.length){ render(); if(!state.coins.length) refresh(); return; }
  showLoading(!Object.keys(state.data[tf]).length);
  setStatus('load', 'Calculando ' + TFS[tf].label + '…');
  try { await loadTf(tf, state.gen); setStatus('ok'); }
  catch(e){ setStatus('err', 'No se pudo calcular ' + TFS[tf].label); }
  showLoading(false); render();
}
/* detalle: completa las temporalidades que falten SOLO de la moneda elegida */
async function ensureCoinTfs(sym){
  const c = state.coins.find(x => x.sym === sym); if(!c || !state.src) return;
  const miss = TF_ORDER.filter(tf => !state.data[tf][sym]);
  await Promise.all(miss.map(async tf => {
    try { const a = analyze(await SOURCES[state.src].klines(sym, tf), tf); if(a) state.data[tf][sym] = a; } catch(e){}
  }));
  if(miss.length && state.sel === sym) renderDetail();
}

/* ------------------------------------------ interfaz ------------------------------------------ */
function setStatus(kind, txt){
  const el = $('ofStatus');
  el.className = 'of-status' + (kind === 'ok' ? ' ok' : kind === 'err' ? ' err' : '');
  if(kind === 'ok'){
    const t = state.stamp[state.tf];
    txt = 'En vivo · ' + (SOURCES[state.src] ? SOURCES[state.src].name : '') + (t ? ' · ' + agoTxt(t) : '');
  }
  el.querySelector('span').textContent = txt;
}
const agoTxt = t => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'hace un momento' : 'hace ' + Math.round(s / 60) + ' min'; };
function showLoading(on){ $('ofLoading').hidden = !on; if(on) progress(0); }
function progress(f){ $('ofProg').style.width = Math.round(f * 100) + '%'; $('ofProgT').textContent = 'Olfateando el mercado… ' + Math.round(f * 100) + '%'; }
let rq = 0;
function scheduleRender(){ if(rq) return; rq = setTimeout(() => { rq = 0; render(); }, 250); }

/* las monedas visibles del tf elegido (con su analisis) */
function rows(tf = state.tf){
  const d = state.data[tf];
  return state.coins.slice(0, state.top).map((c, i) => d[c.sym] ? Object.assign({ i }, c, d[c.sym]) : null).filter(Boolean);
}
function render(){
  document.querySelectorAll('.tfl').forEach(el => { el.textContent = TFS[state.tf].label; });
  document.querySelectorAll('#ofTfs button').forEach(b => b.classList.toggle('on', b.dataset.tf === state.tf));
  const rs = rows();
  renderCards(rs); renderChips(rs); renderMap(rs); renderDetail();
}
function renderCards(rs){
  const vals = rs.map(r => r.rsi);
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  const prevs = rs.filter(r => r.prev != null).map(r => r.prev);
  const avgPrev = prevs.length ? prevs.reduce((a, b) => a + b, 0) / prevs.length : null;
  $('ofAvg').textContent = fmt1(avg);
  $('ofMed').textContent = vals.length ? 'Mediana ' + fmt1(median(vals)) : '';
  const z = avg != null ? zoneOf(avg) : null;
  const pill = $('ofAvgZone');
  pill.textContent = z ? 'Zona ' + z.name.toLowerCase() : '—';
  pill.style.color = z ? z.color : ''; pill.style.borderColor = z ? z.color + '66' : '';
  const dEl = $('ofAvgDelta');
  if(avg != null && avgPrev != null){ const d = avg - avgPrev; dEl.textContent = (d >= 0 ? '+' : '') + d.toFixed(1) + ' vs. hace 24 h'; dEl.className = 'of-delta ' + (d > 0.05 ? 'up' : d < -0.05 ? 'dn' : ''); }
  else { dEl.textContent = ''; dEl.className = 'of-delta'; }
  const n = vals.length || 1, os = vals.filter(v => v <= 30).length, ob = vals.filter(v => v >= 70).length, ne = vals.length - os - ob;
  const bars = $('ofDist').children;
  bars[0].style.flexGrow = os; bars[1].style.flexGrow = ne; bars[2].style.flexGrow = ob;
  $('ofDistL').innerHTML = '<span>Sobrevendido <b class="z-os">' + Math.round(os / n * 100) + '%</b></span><span>Neutral <b>' + Math.round(ne / n * 100) + '%</b></span><span>Sobrecomprado <b class="z-ob">' + Math.round(ob / n * 100) + '%</b></span>';
  drawGauge(avg);

  const above = vals.filter(v => v > 50).length;
  $('ofAbove').textContent = vals.length ? Math.round(above / vals.length * 100) + '%' : '—';
  $('ofAboveN').textContent = vals.length ? above + ' / ' + vals.length : '';
  $('ofTfBars').innerHTML = ['1h', '4h', '1d', '15m'].filter(tf => tf !== '15m' || state.tf === '15m').map(tf => {
    const v = rows(tf).map(r => r.rsi);
    const p = v.length ? Math.round(v.filter(x => x > 50).length / v.length * 100) : null;
    return '<div class="of-tfbar' + (tf === state.tf ? ' cur' : '') + '"><span>' + TFS[tf].label + '</span><div class="tr"><i style="width:' + (p || 0) + '%"></i></div><em>' + (p == null ? '…' : p + '%') + '</em></div>';
  }).join('');

  const sorted = [...rs].sort((a, b) => b.rsi - a.rsi);
  const li = (r, cls) => '<li><button data-sym="' + esc(r.sym) + '"><span>' + esc(r.base) + '</span><em class="' + cls + '">' + fmt1(r.rsi) + '</em></button></li>';
  $('ofStrong').innerHTML = sorted.slice(0, 3).map(r => li(r, 'z-ob')).join('') || '<li>—</li>';
  $('ofWeak').innerHTML = sorted.slice(-3).reverse().map(r => li(r, 'z-os')).join('') || '<li>—</li>';

  const bull = rs.filter(r => r.div === 'bull'), bear = rs.filter(r => r.div === 'bear');
  $('ofDivBull').querySelector('b').textContent = rs.length ? bull.length : '—';
  $('ofDivBear').querySelector('b').textContent = rs.length ? bear.length : '—';
  $('ofDivBull').classList.toggle('on', !!(state.hl && state.hl.kind === 'bull'));
  $('ofDivBear').classList.toggle('on', !!(state.hl && state.hl.kind === 'bear'));
}
function arc(cx, cy, r, a0, a1){
  const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return 'M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2);
}
function drawGauge(v){
  const A0 = Math.PI * 0.75, SPAN = Math.PI * 1.5, ang = x => A0 + SPAN * Math.max(0, Math.min(100, x)) / 100;
  const segs = [[0, 30, '#22c77a'], [30, 40, '#2bc4b4'], [40, 60, '#3a4262'], [60, 70, '#f5a524'], [70, 100, '#ff4d6a']];
  let s = segs.map(([a, b, c]) => '<path d="' + arc(60, 60, 46, ang(a) + 0.02, ang(b) - 0.02) + '" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="butt" opacity=".9"/>').join('');
  if(v != null){
    const a = ang(v), x = 60 + 46 * Math.cos(a), y = 60 + 46 * Math.sin(a);
    s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.5" fill="#fff" stroke="#090b16" stroke-width="2.5"/>';
  }
  s += '<text x="60" y="62" text-anchor="middle" font-size="26" font-weight="700" fill="#e8ecf7" font-family="Space Mono,monospace">' + (v == null ? '—' : Math.round(v)) + '</text>';
  s += '<text x="60" y="80" text-anchor="middle" font-size="10" fill="#8b93ad" letter-spacing="1.5">RSI</text>';
  $('ofGauge').innerHTML = s;
}
function renderChips(rs){
  $('ofChips').innerHTML = ZONES.map(z => {
    const n = rs.filter(r => zoneOf(r.rsi) === z).length;
    return '<button class="of-chip' + (state.hidden.has(z.id) ? ' off' : '') + '" data-zone="' + z.id + '" title="Mostrar u ocultar en el mapa"><i style="background:' + z.color + '"></i><span>' + z.name + '</span><em>' + n + '</em></button>';
  }).join('');
  const f = $('ofFilter');
  f.hidden = !state.hl;
  if(state.hl) f.querySelector('span').textContent = state.hl.label;
}

/* ------------------------------------------- el mapa ------------------------------------------- */
let mapPts = [];
function renderMap(rs){
  const box = $('ofMap');
  const W = box.clientWidth || 800, H = box.clientHeight || 480, small = W < 560;
  const L = 34, R = small ? 10 : 16, T = 14, B = 14;
  let svg = box.querySelector('svg');
  if(!svg){ svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); box.appendChild(svg); }
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  if(!rs.length){ svg.innerHTML = ''; mapPts = []; return; }
  const vals = rs.map(r => r.rsi);
  const lo = Math.max(0, Math.min(20, Math.floor(Math.min(...vals) / 5) * 5 - 5));
  const hi = Math.min(100, Math.max(80, Math.ceil(Math.max(...vals) / 5) * 5 + 5));
  const y = v => T + (hi - Math.max(lo, Math.min(hi, v))) / (hi - lo) * (H - T - B);
  const n = state.top, x = i => L + (i + 0.5) / n * (W - L - R);
  let s = '';
  // franjas de zona
  const band = (a, b, c, op) => { const y0 = y(Math.min(b, hi)), y1 = y(Math.max(a, lo)); if(y1 > y0) s += '<rect x="' + L + '" y="' + y0 + '" width="' + (W - L - R) + '" height="' + (y1 - y0) + '" fill="' + c + '" opacity="' + op + '"/>'; };
  band(70, 100, '#ff4d6a', .10); band(60, 70, '#f5a524', .07); band(30, 40, '#2bc4b4', .06); band(0, 30, '#22c77a', .10);
  for(let g = Math.ceil(lo / 10) * 10; g <= hi; g += 10){
    const key = g === 70 || g === 30;
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="' + (key ? (g === 70 ? '#ff4d6a' : '#22c77a') : '#ffffff') + '" stroke-opacity="' + (key ? .45 : .06) + '"' + (key ? '' : ' stroke-dasharray="3 4"') + '/>';
    s += '<text class="ax" x="' + (L - 7) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + '</text>';
  }
  // nombre de la zona a la derecha
  const zl = (v, txt, c) => { if(v > lo + 2 && v < hi - 2) s += '<text class="zl" x="' + (W - R - 8) + '" y="' + (y(v) + 6) + '" text-anchor="end" fill="' + c + '">' + txt + '</text>'; };
  zl(Math.min(hi - 4, 80), 'Sobrecomprado', '#ff4d6a'); zl(65, 'Fuerte', '#f5a524'); zl(50, 'Neutral', '#7d859e'); zl(35, 'Débil', '#2bc4b4'); zl(Math.max(lo + 4, 20), 'Sobrevendido', '#22c77a');

  const vis = rs.filter(r => !state.hidden.has(zoneOf(r.rsi).id));
  const hl = state.hl ? state.hl.set : null;
  const sel = vis.find(r => r.sym === state.sel);
  // rastro de la moneda elegida: de donde estaba hace 24 h a donde esta
  if(sel && sel.prev != null){
    const sx = x(sel.i);
    s += '<line x1="' + sx + '" x2="' + sx + '" y1="' + y(sel.prev) + '" y2="' + y(sel.rsi) + '" stroke="#ffffff" stroke-opacity=".55" stroke-dasharray="3 3"/>';
    s += '<circle cx="' + sx + '" cy="' + y(sel.prev) + '" r="3.5" fill="none" stroke="#ffffff" stroke-opacity=".6"/>';
  }
  mapPts = [];
  const dots = [], order = [...vis].sort((a, b) => b.i - a.i); // los grandes encima
  order.forEach(r => {
    const z = zoneOf(r.rsi), cx = x(r.i), cy = y(r.rsi);
    const rad = (small ? 2.6 : 3.2) + (small ? 3 : 4.2) * Math.pow(1 - r.i / n, 2.2);
    const dim = hl && !hl.has(r.sym);
    dots.push('<circle class="dot' + (dim ? ' dim' : '') + '" data-sym="' + esc(r.sym) + '" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + rad.toFixed(1) + '" fill="' + z.color + '"' + (r.sym === state.sel ? ' stroke="#fff" stroke-width="2"' : ' stroke="#0b0f1e" stroke-width="1"') + '/>');
    mapPts.push({ r, cx, cy, rad });
  });
  s += dots.join('');
  // etiquetas sin encimarse: primero la elegida, luego resaltadas, extremas y las de mas volumen
  const placed = [], fs = small ? 10.5 : 11.5;
  const prio = r => (r.sym === state.sel ? 0 : hl && hl.has(r.sym) ? 1 : (r.rsi >= 70 || r.rsi <= 30) ? 2 : r.i < (small ? 8 : 20) ? 3 : 9);
  vis.filter(r => prio(r) < 9 && !(hl && !hl.has(r.sym) && r.sym !== state.sel)).sort((a, b) => prio(a) - prio(b) || Math.abs(b.rsi - 50) - Math.abs(a.rsi - 50))
    .slice(0, small ? 26 : 70).forEach(r => {
      const p = mapPts.find(m => m.r === r), w = r.base.length * fs * 0.62 + 4, h = fs + 2;
      const tries = [[p.cx - w / 2, p.cy - p.rad - h - 2], [p.cx - w / 2, p.cy + p.rad + 2], [p.cx + p.rad + 3, p.cy - h / 2], [p.cx - p.rad - 3 - w, p.cy - h / 2]];
      for(const [bx, by] of tries){
        if(bx < L || bx + w > W - 2 || by < 2 || by + h > H - 2) continue;
        if(r.sym !== state.sel && placed.some(q => bx < q[0] + q[2] && bx + w > q[0] && by < q[1] + q[3] && by + h > q[1])) continue;
        placed.push([bx, by, w, h]);
        s += '<text class="lbl' + (r.sym === state.sel ? ' sel' : '') + '" x="' + (bx + w / 2).toFixed(1) + '" y="' + (by + h - 3).toFixed(1) + '" text-anchor="middle">' + esc(r.base) + '</text>';
        break;
      }
    });
  svg.innerHTML = s;
}
function nearest(ev){
  const box = $('ofMap'), rc = box.getBoundingClientRect();
  const mx = (ev.clientX - rc.left) * ((box.clientWidth || rc.width) / rc.width), my = (ev.clientY - rc.top);
  let best = null, bd = 1e9;
  for(const p of mapPts){ const d = Math.hypot(p.cx - mx, p.cy - my); if(d < bd){ bd = d; best = p; } }
  return best && bd <= Math.max(12, best.rad + 6) ? best : null;
}

/* ------------------------------------------ detalle ------------------------------------------ */
const ICO_COLORS = ['#5b8def', '#f5a524', '#22c77a', '#ff7a59', '#b07cff', '#2bc4b4', '#ff4d6a', '#e8c547'];
const icoColor = s => ICO_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % ICO_COLORS.length];
function fmtPx(p){
  if(!isFinite(p)) return '—';
  const d = p >= 1000 ? 1 : p >= 100 ? 2 : p >= 1 ? 3 : p >= 0.01 ? 5 : 7;
  return '$' + p.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d });
}
function spark(cs, rs){
  const W = 300, H1 = 92, H2 = 58, G = 10, H = H1 + G + H2;
  const c = cs.filter(v => v != null), n = cs.length;
  if(c.length < 2) return '';
  const cmin = Math.min(...c), cmax = Math.max(...c), cr = (cmax - cmin) || 1;
  const xs = i => 2 + i / (n - 1) * (W - 40);
  const pl = cs.map((v, i) => xs(i).toFixed(1) + ',' + (4 + (cmax - v) / cr * (H1 - 8)).toFixed(1)).join(' ');
  const ry = v => H1 + G + (100 - v) / 100 * H2;
  const rp = rs.map((v, i) => v == null ? null : xs(i).toFixed(1) + ',' + ry(v).toFixed(1)).filter(Boolean).join(' ');
  const lastR = rs[rs.length - 1], z = zoneOf(lastR);
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
  s += '<polyline points="' + pl + '" fill="none" stroke="#e8ecf7" stroke-width="1.6" stroke-linejoin="round"/>';
  s += '<text class="cl" x="' + (W - 2) + '" y="12" text-anchor="end">Precio</text>';
  s += '<rect x="2" y="' + ry(100) + '" width="' + (W - 40) + '" height="' + (ry(70) - ry(100)) + '" fill="#ff4d6a" opacity=".12"/>';
  s += '<rect x="2" y="' + ry(30) + '" width="' + (W - 40) + '" height="' + (ry(0) - ry(30)) + '" fill="#22c77a" opacity=".12"/>';
  [70, 50, 30].forEach(g => { s += '<line x1="2" x2="' + (W - 38) + '" y1="' + ry(g) + '" y2="' + ry(g) + '" stroke="#fff" stroke-opacity="' + (g === 50 ? .08 : .2) + '" stroke-dasharray="2 3"/>'; });
  s += '<polyline points="' + rp + '" fill="none" stroke="' + z.color + '" stroke-width="1.6" stroke-linejoin="round"/>';
  s += '<text class="cl" x="' + (W - 2) + '" y="' + (ry(lastR) + 4) + '" text-anchor="end" fill="' + z.color + '" style="fill:' + z.color + '">' + fmt1(lastR) + '</text>';
  s += '<text class="cl" x="2" y="' + (H1 + G - 1) + '">RSI 14 · ' + TFS[state.tf].label + '</text>';
  return s + '</svg>';
}
function renderDetail(){
  const el = $('ofDetail');
  const c = state.coins.find(x => x.sym === state.sel);
  const a = c && state.data[state.tf][c.sym];
  if(!c || !a){ el.innerHTML = '<div class="of-d-empty">' + (state.coins.length ? 'Toca una moneda del mapa para ver su detalle.' : 'Cargando…') + '</div>'; return; }
  const z = zoneOf(a.rsi), ch = c.chg;
  let txt = 'RSI ' + TFS[state.tf].label + ' de <b style="color:' + z.color + '">' + fmt1(a.rsi) + '</b>: zona <b style="color:' + z.color + '">' + z.name.toLowerCase() + '</b>.';
  if(a.prev != null){ const d = a.rsi - a.prev; txt += ' Hace 24 h estaba en ' + fmt1(a.prev) + ' (' + (d >= 0 ? '+' : '') + d.toFixed(1) + ').'; }
  const tfRows = TF_ORDER.map(tf => {
    const d = state.data[tf][c.sym];
    const zz = d ? zoneOf(d.rsi) : null;
    return '<div class="of-d-tf' + (tf === state.tf ? ' cur' : '') + '"><span>' + TFS[tf].label + '</span><div class="tr"><i style="width:' + (d ? d.rsi : 0) + '%;background:' + (zz ? zz.color : 'transparent') + '"></i></div><em style="color:' + (zz ? zz.color : '#8b93ad') + '">' + (d ? fmt1(d.rsi) : '…') + '</em></div>';
  }).join('');
  const src = SOURCES[state.src];
  const gpOk = /^[A-Z0-9]+$/.test(c.sym);
  const href = '/herramientas/grafico-pro?s=' + encodeURIComponent(src.gp + ':' + c.sym + '.P') + '&tf=' + state.tf;
  el.innerHTML =
    '<div class="of-d-head"><div class="of-d-ico" style="background:' + icoColor(c.base) + '">' + esc(c.base.slice(0, 3)) + '</div>' +
    '<div class="of-d-name"><b>' + esc(c.base) + '</b><small>#' + (state.coins.indexOf(c) + 1) + ' en volumen</small></div>' +
    '<div class="of-d-px"><b>' + fmtPx(c.price) + '</b><small class="' + (ch >= 0 ? 'up' : 'dn') + '">' + (ch >= 0 ? '+' : '') + (isFinite(ch) ? ch.toFixed(2) : '—') + '% 24h</small></div></div>' +
    '<div class="of-d-chart">' + spark(a.cs, a.rs) + '</div>' +
    (a.div ? '<span class="of-d-badge ' + a.div + '">' + (a.div === 'bull' ? '↗ Divergencia alcista' : '↘ Divergencia bajista') + ' en ' + TFS[state.tf].label + '</span>' : '') +
    '<p class="of-d-txt">' + txt + '</p>' +
    '<div class="of-d-tfs"><h3>RSI por temporalidad</h3>' + tfRows + '</div>' +
    '<a class="of-d-go' + (gpOk ? '' : ' off') + '" href="' + (gpOk ? href : '#') + '">' + (gpOk ? 'Abrir en Gráfico Pro →' : 'No disponible en Gráfico Pro') + '</a>';
}
function select(sym){
  if(!sym) return;
  state.sel = sym; savePrefs(); render();
  ensureCoinTfs(sym);
  if(window.innerWidth <= 900) $('ofDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ------------------------------------------- eventos ------------------------------------------- */
$('ofTfs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tf]'); if(!b || b.dataset.tf === state.tf) return;
  state.tf = b.dataset.tf; savePrefs();
  if(state.hl && state.hl.kind) state.hl = null;
  render(); ensureTf(state.tf);
});
$('ofTop').value = String(state.top);
$('ofTop').addEventListener('change', e => { state.top = +e.target.value; savePrefs(); render(); });
$('ofRefresh').addEventListener('click', () => refresh(true));
$('ofHelpBtn').addEventListener('click', e => { const h = $('ofHelp'); h.hidden = !h.hidden; e.currentTarget.setAttribute('aria-expanded', String(!h.hidden)); });
$('ofChips').addEventListener('click', e => {
  const b = e.target.closest('[data-zone]'); if(!b) return;
  const z = b.dataset.zone; state.hidden.has(z) ? state.hidden.delete(z) : state.hidden.add(z); render();
});
const divToggle = kind => {
  if(state.hl && state.hl.kind === kind){ state.hl = null; render(); return; }
  const set = new Set(rows().filter(r => r.div === kind).map(r => r.sym));
  state.hl = { kind, set, label: 'Divergencias ' + (kind === 'bull' ? 'alcistas' : 'bajistas') + ' (' + set.size + ')' };
  render();
};
$('ofDivBull').addEventListener('click', () => divToggle('bull'));
$('ofDivBear').addEventListener('click', () => divToggle('bear'));
$('ofFilter').querySelector('button').addEventListener('click', () => { state.hl = null; $('ofSearch').value = ''; render(); });
document.querySelector('.of-cards').addEventListener('click', e => { const b = e.target.closest('button[data-sym]'); if(b) select(b.dataset.sym); });
const norm = s => s.toUpperCase().replace(/[^A-Z0-9\u0080-￿]/g, '');
$('ofSearch').addEventListener('input', e => {
  const q = norm(e.target.value);
  if(!q){ if(state.hl && !state.hl.kind) state.hl = null; render(); return; }
  const set = new Set(rows().filter(r => norm(r.base).includes(q)).map(r => r.sym));
  state.hl = { set, label: 'Búsqueda "' + e.target.value.trim() + '" (' + set.size + ')' };
  render();
});
$('ofSearch').addEventListener('keydown', e => {
  if(e.key === 'Enter'){
    const q = norm(e.target.value); if(!q) return;
    const rs = rows(), hit = rs.find(r => norm(r.base) === q) || rs.find(r => norm(r.base).startsWith(q)) || rs.find(r => norm(r.base).includes(q));
    if(hit) select(hit.sym);
  } else if(e.key === 'Escape'){ e.target.value = ''; e.target.dispatchEvent(new Event('input')); }
});
const tip = $('ofTip'), map = $('ofMap');
map.addEventListener('pointermove', e => {
  if(e.pointerType === 'touch') return;
  const p = nearest(e);
  if(!p){ tip.hidden = true; map.style.cursor = ''; return; }
  map.style.cursor = 'pointer';
  const r = p.r, z = zoneOf(r.rsi);
  tip.innerHTML = '<b>' + esc(r.base) + '</b> · <span style="color:' + z.color + '">' + z.name + '</span><br>RSI ' + fmt1(r.rsi) + (r.prev != null ? ' · hace 24 h ' + fmt1(r.prev) : '') + '<br>' + fmtPx(r.price) + ' <span class="' + (r.chg >= 0 ? 'up' : 'dn') + '">' + (r.chg >= 0 ? '+' : '') + r.chg.toFixed(2) + '%</span>' + (r.div ? '<br>' + (r.div === 'bull' ? '↗ Divergencia alcista' : '↘ Divergencia bajista') : '');
  tip.hidden = false;
  const tx = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8), ty = Math.min(e.clientY + 14, window.innerHeight - tip.offsetHeight - 8);
  tip.style.left = tx + 'px'; tip.style.top = ty + 'px';
});
map.addEventListener('pointerleave', () => { tip.hidden = true; });
map.addEventListener('click', e => { const p = nearest(e); if(p){ tip.hidden = true; select(p.r.sym); } });
let rz = 0;
window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => renderMap(rows()), 120); });
document.addEventListener('visibilitychange', () => { if(!document.hidden && state.stamp[state.tf] && Date.now() - state.stamp[state.tf] > AUTO_MS) refresh(); });
setInterval(() => {
  if(document.hidden) return;
  if(state.stamp[state.tf] && Date.now() - state.stamp[state.tf] > AUTO_MS) refresh();
  else if(!busy && !state.err) setStatus('ok');
}, 30e3);

/* ------------------------------------------- arranque ------------------------------------------- */
if(loadCache()){ showLoading(false); render(); if(state.sel) ensureCoinTfs(state.sel); }
else render();
refresh();
window.SKCOlfato = { state, rsiSeries, divergence, analyze, zoneOf }; // para las pruebas
})();
