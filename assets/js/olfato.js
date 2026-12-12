/* Olfato del Cazador (dic-2026) - radar del RSI de todo el mercado de futuros perpetuos USDT.
   Tablero por COLUMNAS (una por temporalidad) con las monedas en zona extrema (sobrecompradas / sobrevendidas),
   desde cuando estan ahi, si estan extremas en varias temporalidades a la vez ("triple olfato") y divergencias.
   Todo se calcula en el navegador de quien lo abre (como Grafico Pro): lista de monedas por volumen de 24 h y 99 velas
   de cada moneda por temporalidad (peso 1 en Binance) -> RSI 14 de Wilder contando la vela en curso.
   Fuente: Binance Futuros; si no responde (p. ej. bloqueado en el pais), Bybit. Cada temporalidad se recalcula cuando
   "se vence" (STALE) y lo calculado se guarda en localStorage para que recargar sea instantaneo.
   Logos y nombres: la misma lista de CoinGecko que usa Grafico Pro (llave compartida 'skc-gp-monedas-v1'). */
(function(){
'use strict';

/* candado: igual que La Guarida (solo dueño y probadores), tambien para quien entra con el link directo. Se lee la
   sesion guardada del sitio; mantener esta lista igual a WIP_UNLOCKED_USER_IDS de assets/js/app/01-core-01-base.js */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
let sessionId = null;
try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); sessionId = j && j.user && j.user.id || null; } catch(e){}
if(!UNLOCKED.includes(sessionId)){ document.getElementById('ofLock').hidden = false; document.body.classList.add('of-locked'); return; }

const TFS = {
  '5m':  { label: '5m',  bin: '5m',  byb: '5',   ms: 3e5,   back: 12, backLbl: '1 h',  stale: 2 * 60e3 },
  '15m': { label: '15m', bin: '15m', byb: '15',  ms: 9e5,   back: 16, backLbl: '4 h',  stale: 3 * 60e3 },
  '1h':  { label: '1H',  bin: '1h',  byb: '60',  ms: 36e5,  back: 24, backLbl: '24 h', stale: 5 * 60e3 },
  '4h':  { label: '4H',  bin: '4h',  byb: '240', ms: 144e5, back: 6,  backLbl: '24 h', stale: 10 * 60e3 },
  '1d':  { label: '1D',  bin: '1d',  byb: 'D',   ms: 864e5, back: 1,  backLbl: '24 h', stale: 20 * 60e3 },
};
const TF_ORDER = ['5m', '15m', '1h', '4h', '1d'];
const LIMIT = 99, CONC = 6, KEEP = 40, MAX_MINE = 60, PRESETS = [10, 20, 50, 100, 200];
const STABLES = /^(USDC|FDUSD|TUSD|USDE|DAI|BUSD|USD1|RLUSD|PYUSD|USDP|XUSD|EURI|EUR|USDS)$/;
const ZONES = [
  { id: 'ob', name: 'Sobrecomprado', min: 70, color: '#ff4d6a' },
  { id: 'st', name: 'Fuerte',        min: 60, color: '#f5a524' },
  { id: 'ne', name: 'Neutral',       min: 40, color: '#9aa3bd' },
  { id: 'wk', name: 'Débil',         min: 30, color: '#2bc4b4' },
  { id: 'os', name: 'Sobrevendido',  min: -1, color: '#22c77a' },
];
const zoneOf = r => ZONES.find(z => r >= z.min) || ZONES[ZONES.length - 1];
const $ = id => document.getElementById(id);
const fmt1 = v => (v == null || !isFinite(v)) ? '—' : v.toFixed(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z0-9\u0080-￿]/g, '');

/* ---------------------------------------------- red ---------------------------------------------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJSON(url, ms = 12000){
  for(let a = 0; a < 2; a++){
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch(url, { signal: ac.signal, cache: 'no-store' });
      if(r.status === 429 || r.status === 418){ await sleep(2500); continue; }
      if(!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  throw new Error('limite de pedidos');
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
    async klines(sym, tf, limit = LIMIT){
      const d = await getJSON('https://fapi.binance.com/fapi/v1/klines?symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].bin + '&limit=' + limit);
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
    async klines(sym, tf, limit = LIMIT){
      const d = await getJSON('https://api.bybit.com/v5/market/kline?category=linear&symbol=' + encodeURIComponent(sym) + '&interval=' + TFS[tf].byb + '&limit=' + limit);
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
const r1 = v => Math.round(v * 10) / 10;
function analyze(k, tf){
  if(!k || k.length < 30) return null;
  const rs = rsiSeries(k.map(x => x.c)), last = rs.length - 1;
  if(rs[last] == null) return null;
  const pi = last - TFS[tf].back;
  return {
    at: Date.now(), t0: k[last].t,
    rsi: r1(rs[last]),
    prev: pi >= 0 && rs[pi] != null ? r1(rs[pi]) : null,
    div: divergence(k, rs),
    rs: rs.slice(-KEEP).map(v => v == null ? null : r1(v)),
  };
}
/* zona extrema segun el nivel elegido: 'ob' (>= nivel), 'os' (<= 100 - nivel) o null */
const sideOf = (r, lv = state.level) => r == null ? null : r >= lv ? 'ob' : r <= 100 - lv ? 'os' : null;
/* cuantas velas seguidas (contando la actual) lleva en esa zona */
function barsIn(rec, side, lv = state.level){
  let k = 0;
  for(let i = rec.rs.length - 1; i >= 0; i--){ if(sideOf(rec.rs[i], lv) === side) k++; else break; }
  return k;
}
function sinceTxt(rec, tf, k){
  if(k <= 1) return 'ahora mismo';
  const ms = Date.now() - (rec.t0 - (k - 1) * TFS[tf].ms);
  const m = Math.round(ms / 60e3), more = k >= rec.rs.length ? 'más de ' : '';
  if(m < 60) return 'hace ' + more + m + ' min';
  const h = Math.round(m / 60);
  if(h < 48) return 'hace ' + more + h + ' h';
  return 'hace ' + more + Math.round(h / 24) + ' d';
}

/* --------------------------------------------- estado --------------------------------------------- */
const LS_PREFS = 'skc-olfato-prefs-v2', LS_DATA = 'skc-olfato-datos-v2';
const prefs = (() => { try { return JSON.parse(localStorage.getItem(LS_PREFS) || '{}') || {}; } catch(e){ return {}; } })();
const state = {
  group: /^(top\d+|mine)$/.test(prefs.group || '') ? prefs.group : 'top50',
  mine: Array.isArray(prefs.mine) ? prefs.mine.slice(0, MAX_MINE) : [],
  tfSel: prefs.tfSel === 'all' || TFS[prefs.tfSel] ? prefs.tfSel : 'all',
  mainTf: TFS[prefs.mainTf] ? prefs.mainTf : '4h',
  level: [60, 70, 80].includes(+prefs.level) ? +prefs.level : 70,
  side: ['ob', 'os', 'both'].includes(prefs.side) ? prefs.side : 'both',
  sort: ['new', 'ext', 'vol'].includes(prefs.sort) ? prefs.sort : 'new',
  divOnly: !!prefs.divOnly, sound: !!prefs.sound, q: '',
  src: null, all: [], bySym: {}, tickAt: 0,
  data: { '5m': {}, '15m': {}, '1h': {}, '4h': {}, '1d': {} },
  fresh: {},            // 'tf|sym' -> hora en que entro a zona extrema (para el brillo de "recien llegada")
  drawer: null,         // { sym, tf, k: velas }
  busy: false, err: null, gen: 0, prog: null,
};
const savePrefs = () => { try { localStorage.setItem(LS_PREFS, JSON.stringify({ group: state.group, mine: state.mine, tfSel: state.tfSel, mainTf: state.mainTf, level: state.level, side: state.side, sort: state.sort, divOnly: state.divOnly, sound: state.sound })); } catch(e){} };
function saveCache(){
  try { localStorage.setItem(LS_DATA, JSON.stringify({ src: state.src, all: state.all.slice(0, 400), tickAt: state.tickAt, data: state.data })); }
  catch(e){ try { localStorage.removeItem(LS_DATA); } catch(_){} }
}
function loadCache(){
  try {
    const c = JSON.parse(localStorage.getItem(LS_DATA) || 'null');
    if(!c || !SOURCES[c.src] || !Array.isArray(c.all) || !c.all.length) return false;
    state.src = c.src; setAll(c.all); state.tickAt = c.tickAt || 0;
    TF_ORDER.forEach(tf => { state.data[tf] = (c.data && c.data[tf]) || {}; });
    return true;
  } catch(e){ return false; }
}
function setAll(list){ state.all = list; state.bySym = {}; list.forEach((c, i) => { c.rank = i + 1; state.bySym[c.sym] = c; }); }
function groupCoins(){
  if(state.group === 'mine'){ const g = state.mine.map(s => state.bySym[s]).filter(Boolean); if(g.length) return g; }
  const n = +(state.group.slice(3)) || 50;
  return state.all.slice(0, n);
}
const groupLabel = () => state.group === 'mine' ? 'Mis ' + groupCoins().length : 'Top ' + (+(state.group.slice(3)) || 50);
const visTfs = () => state.tfSel === 'all' ? TF_ORDER : [state.tfSel];

/* ---------------------------------------- logos (CoinGecko) ---------------------------------------- */
const COINS = {};
(function(){
  const KEY = 'skc-gp-monedas-v1';
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  const set = list => (list || []).forEach(c => { const k = String(c.symbol || '').toUpperCase(); if(k && !COINS[k]) COINS[k] = c; });
  if(cached && cached.list) set(cached.list);
  if(cached && Date.now() - cached.t < 12 * 36e5) return;
  fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1')
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(list => {
      const slim = list.map(c => ({ symbol: c.symbol, name: c.name, image: c.image, market_cap: c.market_cap, fully_diluted_valuation: c.fully_diluted_valuation,
        circulating_supply: c.circulating_supply, total_supply: c.total_supply, max_supply: c.max_supply, market_cap_rank: c.market_cap_rank, total_volume: c.total_volume }));
      Object.keys(COINS).forEach(k => delete COINS[k]); set(slim);
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), list: slim })); } catch(e){}
      scheduleRender();
    }).catch(() => {});
})();
const cleanBase = b => String(b || '').replace(/^1000+/, '');
const coinName = b => (COINS[cleanBase(b)] && COINS[cleanBase(b)].name) || '';
function hueOf(s){ let h = 0; for(const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
const letterLogo = b => '<span class="of-logo of-logo-t" style="background:hsl(' + hueOf(b) + ',45%,36%)">' + esc(cleanBase(b).slice(0, 1) || '?') + '</span>';
function logo(base){
  const b = cleanBase(base);
  const cg = COINS[b] && COINS[b].image ? COINS[b].image.replace('/large/', '/small/') : '';
  const cc = /^[A-Z0-9]{1,12}$/.test(b) ? 'https://assets.coincap.io/assets/icons/' + b.toLowerCase() + '@2x.png' : '';
  if(!cg && !cc) return letterLogo(b);
  return '<img class="of-logo" alt="" loading="lazy" decoding="async" src="' + esc(cg || cc) + '"' + (cg && cc ? ' data-alt="' + esc(cc) + '"' : '') + ' data-base="' + esc(b) + '">';
}
// logo que no carga: se prueba el otro y, si tampoco, la letra (sin onerror en linea por la CSP)
document.addEventListener('error', e => {
  const img = e.target;
  if(!(img instanceof HTMLImageElement) || !img.classList.contains('of-logo')) return;
  if(img.dataset.alt){ const a = img.dataset.alt; delete img.dataset.alt; img.src = a; return; }
  img.outerHTML = letterLogo(img.dataset.base || '?');
}, true);
function fmtPx(p){
  if(!isFinite(p)) return '—';
  const d = p >= 1000 ? 1 : p >= 100 ? 2 : p >= 1 ? 3 : p >= 0.01 ? 5 : 7;
  return '$' + p.toLocaleString('en-US', { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d });
}
const fmtChg = c => isFinite(c) ? '<span class="of-chg ' + (c >= 0 ? 'up' : 'dn') + '">' + (c >= 0 ? '+' : '') + c.toFixed(2) + '%</span>' : '';

/* ------------------------------------------- carga ------------------------------------------- */
async function loadTickers(){
  const order = state.src ? [state.src, ...Object.keys(SOURCES).filter(s => s !== state.src)] : ['binance', 'bybit'];
  let lastErr;
  for(const s of order){
    try {
      const list = (await SOURCES[s].tickers()).filter(c => !STABLES.test(c.base)).sort((a, b) => b.vol - a.vol);
      if(list.length < 20) throw new Error('lista corta');
      if(s !== state.src) TF_ORDER.forEach(tf => { state.data[tf] = {}; });
      state.src = s; setAll(list); state.tickAt = Date.now();
      return;
    } catch(e){ lastErr = e; }
  }
  throw lastErr || new Error('sin datos');
}
/* trabajos pendientes: (moneda, temporalidad) sin calcular o vencidos; primero las columnas visibles */
function pendingJobs(force){
  const coins = groupCoins(), now = Date.now(), vis = visTfs();
  const tfs = [...vis, ...TF_ORDER.filter(t => !vis.includes(t))];
  const jobs = [];
  tfs.forEach(tf => coins.forEach(c => {
    const r = state.data[tf][c.sym];
    if(force || !r || now - r.at > TFS[tf].stale) jobs.push({ sym: c.sym, tf });
  }));
  return jobs;
}
const newsQueue = [];
async function cycle(force){
  if(state.busy) return;
  state.busy = true; $('ofRefresh').disabled = true; $('ofRefresh').classList.add('spin');
  const gen = ++state.gen;
  state.err = null;
  try {
    if(force || !state.all.length || Date.now() - state.tickAt > 60e3){ setLive('load', 'Buscando monedas…'); await loadTickers(); render(); }
    const jobs = pendingJobs(force);
    if(jobs.length){
      const visSet = new Set(visTfs());
      const visJobs = jobs.filter(j => visSet.has(j.tf)).length;
      const vis0 = groupCoins().length * visSet.size;
      const visHave = vis0 - visJobs;
      state.prog = visHave < vis0 * 0.5 ? { done: 0, total: visJobs } : null;
      showLoading(!!state.prog);
      setLive('load', 'Olfateando ' + jobs.length + ' gráficos…');
      const src = SOURCES[state.src];
      let i = 0, fails = 0;
      const work = async () => {
        while(i < jobs.length){
          if(gen !== state.gen) return;
          const j = jobs[i++];
          try {
            const a = analyze(await src.klines(j.sym, j.tf), j.tf);
            if(a){
              const old = state.data[j.tf][j.sym];
              const s1 = sideOf(a.rsi), s0 = old ? sideOf(old.rsi) : undefined;
              if(s1 && old && s0 !== s1){ state.fresh[j.tf + '|' + j.sym] = Date.now(); newsQueue.push({ sym: j.sym, tf: j.tf, side: s1, rsi: a.rsi }); }
              state.data[j.tf][j.sym] = a;
            } else fails++;
          } catch(e){ fails++; }
          if(state.prog && visSet.has(j.tf)){ state.prog.done++; progress(state.prog.done / state.prog.total); }
          scheduleRender();
        }
      };
      await Promise.all(Array.from({ length: CONC }, work));
      if(gen !== state.gen) return;
      if(fails > jobs.length * 0.6 && fails > 5) throw new Error('fallaron las velas');
      saveCache();
    }
    setLive('ok');
    flushNews();
  } catch(e){
    state.err = e;
    const have = TF_ORDER.some(tf => Object.keys(state.data[tf]).length);
    setLive('err', have ? 'Sin conexión: se muestran los últimos datos' : 'No se pudieron traer los datos. Revisa tu conexión y toca ⟳');
  } finally {
    if(gen === state.gen){ state.busy = false; state.prog = null; showLoading(false); $('ofRefresh').disabled = false; $('ofRefresh').classList.remove('spin'); render(); }
  }
}
function restart(){ state.gen++; state.busy = false; render(); cycle(); }

/* --------------------------------------- avisos y sonido --------------------------------------- */
let audio = null;
function beep(side){
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine'; o.frequency.value = side === 'ob' ? 880 : 620;
    g.gain.setValueAtTime(0.0001, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.35);
    o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.4);
  } catch(e){}
}
function toast(html, side, sym, tf){
  const box = $('ofToasts');
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'of-toast ' + (side || ''); el.innerHTML = html;
  if(sym) el.addEventListener('click', () => { openDrawer(sym, tf); el.remove(); });
  box.appendChild(el);
  while(box.children.length > 4) box.firstChild.remove();
  setTimeout(() => el.remove(), 7000);
}
function flushNews(){
  const vis = new Set(visTfs());
  const list = newsQueue.splice(0).filter(n => vis.has(n.tf) && (state.side === 'both' || state.side === n.side));
  if(!list.length) return;
  list.slice(0, 3).forEach(n => {
    const c = state.bySym[n.sym]; if(!c) return;
    toast(logo(c.base) + '<span><b>' + esc(c.base) + '</b> entró en ' + (n.side === 'ob' ? 'sobrecompra' : 'sobreventa') + ' en ' + TFS[n.tf].label + ' (RSI ' + fmt1(n.rsi) + ')</span>', n.side, n.sym, n.tf);
  });
  if(list.length > 3) toast('<span>…y <b style="color:var(--glow)">' + (list.length - 3) + ' más</b> recién llegadas</span>');
  if(state.sound) beep(list[0].side);
}

/* ------------------------------------------ interfaz ------------------------------------------ */
const agoTxt = t => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'hace un momento' : 'hace ' + Math.round(s / 60) + ' min'; };
function setLive(kind, txt){
  const el = $('ofLive');
  el.className = 'of-live' + (kind === 'ok' ? ' ok' : kind === 'err' ? ' err' : '');
  if(kind === 'ok') txt = 'En vivo · actualizado ' + agoTxt(lastAt());
  el.querySelector('span').textContent = txt;
  $('ofSrc').textContent = state.src ? 'Datos: ' + SOURCES[state.src].name : '';
}
function lastAt(){ let t = 0; visTfs().forEach(tf => groupCoins().forEach(c => { const r = state.data[tf][c.sym]; if(r && r.at > t) t = r.at; })); return t || Date.now(); }
function showLoading(on){ $('ofLoading').hidden = !on; if(on) progress(0); }
function progress(f){ $('ofProg').style.width = Math.round(f * 100) + '%'; $('ofProgT').textContent = 'Olfateando el mercado… ' + Math.round(f * 100) + '%'; }
let rq = 0;
function scheduleRender(){ if(rq) return; rq = setTimeout(() => { rq = 0; render(); }, 250); }

function recsOf(tf){ return groupCoins().map(c => state.data[tf][c.sym] ? Object.assign({ sym: c.sym, coin: c }, state.data[tf][c.sym]) : null).filter(Boolean); }
function render(){
  $('ofCoinsN').textContent = groupLabel();
  document.querySelectorAll('#ofSide button').forEach(b => b.classList.toggle('on', b.dataset.side === state.side));
  $('ofTfs').innerHTML = TF_ORDER.map(tf => '<button data-tf="' + tf + '"' + (state.tfSel === tf ? ' class="on"' : '') + '>' + TFS[tf].label + '</button>').join('') +
    '<button data-tf="all"' + (state.tfSel === 'all' ? ' class="on"' : '') + '>Todas</button>';
  $('ofLevel').value = String(state.level); $('ofSort').value = state.sort;
  $('ofDivOnly').setAttribute('aria-pressed', String(state.divOnly));
  $('ofSound').setAttribute('aria-pressed', String(state.sound));
  renderPulse(); renderBoard();
  if(state.drawer) renderDrawer();
}

/* --- pulso del mercado --- */
function renderPulse(){
  const tf = state.mainTf, rs = recsOf(tf), vals = rs.map(r => r.rsi);
  const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  const pv = rs.filter(r => r.prev != null).map(r => r.prev);
  const avgPrev = pv.length ? pv.reduce((a, b) => a + b, 0) / pv.length : null;
  drawGauge(avg);
  const z = avg != null ? zoneOf(avg) : null;
  const zEl = $('ofAvgZone');
  zEl.textContent = z ? z.name : '—'; zEl.style.color = z ? z.color : '';
  let txt = 'RSI promedio de tus ' + groupCoins().length + ' monedas en <b>' + TFS[tf].label + '</b>';
  if(avg != null && avgPrev != null){ const d = avg - avgPrev; txt += ': <b style="color:' + (d >= 0 ? 'var(--os)' : 'var(--ob)') + '">' + (d >= 0 ? '+' : '') + d.toFixed(1) + '</b> vs. hace ' + TFS[tf].backLbl; }
  $('ofAvgTxt').innerHTML = txt + '.';
  $('ofMainTf').innerHTML = TF_ORDER.map(t => '<button data-mtf="' + t + '"' + (t === tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('');

  $('ofBreadth').innerHTML = TF_ORDER.map(t => {
    const v = recsOf(t).map(r => r.rsi), n = v.length;
    const ob = v.filter(x => sideOf(x) === 'ob').length, os = v.filter(x => sideOf(x) === 'os').length, ne = n - ob - os;
    const a = n ? v.reduce((p, q) => p + q, 0) / n : null;
    return '<button class="of-brow' + (t === tf ? ' on' : '') + '" data-mtf="' + t + '" title="Ver la temperatura en ' + TFS[t].label + '"><span>' + TFS[t].label + '</span>' +
      '<div class="of-bt3"><i class="b-os" style="flex-grow:' + os + '"></i><i class="b-ne" style="flex-grow:' + (n ? ne : 1) + '"></i><i class="b-ob" style="flex-grow:' + ob + '"></i></div>' +
      '<em>' + (n ? '<span class="z-os">' + os + '</span> · <span class="z-ob">' + ob + '</span>' : '…') + '</em></button>';
  }).join('') + '<p class="of-empty" style="margin:8px 0 0">RSI promedio: ' + TF_ORDER.map(t => { const v = recsOf(t).map(r => r.rsi); return TFS[t].label + ' <b style="color:var(--ink)">' + (v.length ? fmt1(v.reduce((p, q) => p + q, 0) / v.length) : '…') + '</b>'; }).join(' · ') + '</p>';

  const tri = [];
  groupCoins().forEach(c => {
    let ob = 0, os = 0, n = 0;
    TF_ORDER.forEach(t => { const r = state.data[t][c.sym]; if(!r) return; n++; const s = sideOf(r.rsi); if(s === 'ob') ob++; else if(s === 'os') os++; });
    if(ob >= 3 || os >= 3) tri.push({ c, side: ob >= os ? 'ob' : 'os', k: Math.max(ob, os), n });
  });
  tri.sort((a, b) => b.k - a.k || a.c.rank - b.c.rank);
  $('ofTriple').innerHTML = tri.length ? tri.slice(0, 24).map(t => '<button class="of-tchip ' + t.side + '" data-sym="' + esc(t.c.sym) + '" title="' + (t.side === 'ob' ? 'Sobrecomprada' : 'Sobrevendida') + ' en ' + t.k + ' de ' + t.n + ' temporalidades">' + logo(t.c.base) + esc(t.c.base) + '<em>' + (t.side === 'ob' ? '↑' : '↓') + ' ' + t.k + '/' + t.n + '</em></button>').join('')
    : '<p class="of-empty">Ahora ninguna de tus monedas está extrema en 3 o más temporalidades a la vez. Cuando pase, aparece aquí: son los rastros más fuertes.</p>';
}
function arc(cx, cy, r, a0, a1){
  const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return 'M' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2);
}
function drawGauge(v){
  const A0 = Math.PI * 0.75, SPAN = Math.PI * 1.5, ang = x => A0 + SPAN * Math.max(0, Math.min(100, x)) / 100;
  const segs = [[0, 30, '#22c77a'], [30, 40, '#2bc4b4'], [40, 60, '#323a5c'], [60, 70, '#f5a524'], [70, 100, '#ff4d6a']];
  let s = '<circle cx="70" cy="70" r="40" fill="url(#ofGg)" opacity=".9"/><defs><radialGradient id="ofGg"><stop offset="0" stop-color="#4fd1ff" stop-opacity=".16"/><stop offset="1" stop-color="#4fd1ff" stop-opacity="0"/></radialGradient></defs>';
  s += segs.map(([a, b, c]) => '<path d="' + arc(70, 70, 56, ang(a) + 0.025, ang(b) - 0.025) + '" stroke="' + c + '" stroke-width="10" fill="none" opacity=".92"/>').join('');
  for(let t = 0; t <= 100; t += 10){ const a = ang(t); s += '<line x1="' + (70 + 44 * Math.cos(a)).toFixed(1) + '" y1="' + (70 + 44 * Math.sin(a)).toFixed(1) + '" x2="' + (70 + 47 * Math.cos(a)).toFixed(1) + '" y2="' + (70 + 47 * Math.sin(a)).toFixed(1) + '" stroke="#5f6782" stroke-width="1.2"/>'; }
  if(v != null){
    const a = ang(v);
    s += '<line x1="70" y1="70" x2="' + (70 + 40 * Math.cos(a)).toFixed(1) + '" y2="' + (70 + 40 * Math.sin(a)).toFixed(1) + '" stroke="#e8ecf7" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<circle cx="' + (70 + 56 * Math.cos(a)).toFixed(1) + '" cy="' + (70 + 56 * Math.sin(a)).toFixed(1) + '" r="7" fill="#fff" stroke="#080b17" stroke-width="3"/>';
  }
  s += '<circle cx="70" cy="70" r="5" fill="#e8ecf7"/>';
  s += '<text x="70" y="104" text-anchor="middle" font-size="25" font-weight="700" fill="#e8ecf7" font-family="Space Mono,monospace">' + (v == null ? '—' : v.toFixed(1)) + '</text>';
  s += '<text x="70" y="121" text-anchor="middle" font-size="9.5" fill="#8b93ad" letter-spacing="2">RSI</text>';
  $('ofGauge').innerHTML = s;
}

/* --- tablero por columnas --- */
function spark(rs, side){
  const v = rs.slice(-30), n = v.length; if(n < 2) return '';
  const lv = side === 'ob' ? state.level : 100 - state.level;
  const y = x => (2 + (100 - x) / 100 * 18).toFixed(1);
  const pts = v.map((x, i) => x == null ? null : (i / (n - 1) * 100).toFixed(1) + ',' + y(x)).filter(Boolean).join(' ');
  const c = side === 'ob' ? '#ff4d6a' : '#22c77a';
  return '<svg viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="' + y(lv) + '" y2="' + y(lv) + '" stroke="' + c + '" stroke-opacity=".45" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="' + c + '" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
}
function boardItems(tf){
  const q = norm(state.q);
  const out = [];
  recsOf(tf).forEach(r => {
    const side = sideOf(r.rsi); if(!side) return;
    if(state.side !== 'both' && state.side !== side) return;
    if(state.divOnly && !r.div) return;
    if(q && !norm(r.coin.base).includes(q) && !norm(coinName(r.coin.base)).includes(q)) return;
    const k = barsIn(r, side);
    let x = 0; TF_ORDER.forEach(t => { const o = state.data[t][r.sym]; if(o && sideOf(o.rsi) === side) x++; });
    out.push({ r, side, k, x, since: r.t0 - (k - 1) * TFS[tf].ms });
  });
  const ext = it => it.side === 'ob' ? it.r.rsi : 100 - it.r.rsi;
  out.sort(state.sort === 'ext' ? (a, b) => ext(b) - ext(a) : state.sort === 'vol' ? (a, b) => a.r.coin.rank - b.r.coin.rank : (a, b) => b.since - a.since || ext(b) - ext(a));
  return out;
}
function card(it, tf){
  const r = it.r, c = r.coin, isNew = it.k <= 2;
  const fr = state.fresh[tf + '|' + r.sym] && Date.now() - state.fresh[tf + '|' + r.sym] < 10 * 60e3;
  const tags = (isNew ? '<span class="of-tag nw">NUEVA</span>' : '') + (it.x >= 3 ? '<span class="of-tag x3" title="Extrema en ' + it.x + ' temporalidades">×' + it.x + '</span>' : '') +
    (r.div ? '<span class="of-tag dv" title="' + (r.div === 'bull' ? 'Divergencia alcista' : 'Divergencia bajista') + '">Div. ' + (r.div === 'bull' ? '↗' : '↘') + '</span>' : '');
  return '<button class="of-cd ' + it.side + (fr ? ' fresh' : '') + '" data-sym="' + esc(r.sym) + '" data-tf="' + tf + '">' +
    '<div class="of-cd1">' + logo(c.base) + '<div class="of-cdn"><b>' + esc(c.base) + '</b><small>' + fmtPx(c.price) + ' ' + fmtChg(c.chg) + '</small></div>' +
    '<div class="of-rsi"><b>' + (it.side === 'ob' ? '↑' : '↓') + ' ' + fmt1(r.rsi) + '</b><small>' + sinceTxt(r, tf, it.k) + '</small></div></div>' +
    '<div class="of-cd2">' + spark(r.rs, it.side) + (tags ? '<div class="of-tags">' + tags + '</div>' : '') + '</div></button>';
}
function renderBoard(){
  const vis = visTfs();
  let nOb = 0, nOs = 0, nNew = 0;
  const cols = vis.map(tf => {
    const items = boardItems(tf), loaded = recsOf(tf).length, total = groupCoins().length;
    items.forEach(it => { if(it.side === 'ob') nOb++; else nOs++; if(Date.now() - it.since <= 60 * 60e3) nNew++; });
    const ob = items.filter(i => i.side === 'ob').length, os = items.length - ob;
    const body = items.length ? items.map(it => card(it, tf)).join('')
      : '<div class="of-cempty">' + (loaded < total * 0.5 ? 'Olfateando…' : 'Nada en zona extrema ahora mismo en ' + TFS[tf].label + '.<br>Aguas tranquilas 🦈') + '</div>';
    return '<section class="of-col"><header class="of-colh"><b>' + TFS[tf].label.toUpperCase() + '</b>' +
      '<span class="of-mini"><span class="z-ob">↑' + ob + '</span><span class="z-os">↓' + os + '</span></span>' +
      '<span class="of-cnt"><i' + (loaded < total ? ' class="wait"' : '') + '></i>' + items.length + '</span></header>' +
      '<div class="of-colb">' + body + '</div></section>';
  });
  const box = $('ofCols');
  const scrolls = [...box.querySelectorAll('.of-colb')].map(e => e.scrollTop);
  box.innerHTML = cols.join('');
  box.querySelectorAll('.of-colb').forEach((e, i) => { if(scrolls[i]) e.scrollTop = scrolls[i]; });
  box.style.gridAutoColumns = vis.length === 1 ? 'minmax(0,1fr)' : '';
  if(vis.length === 1){ box.querySelector('.of-colb').style.display = 'grid'; box.querySelector('.of-colb').style.gridTemplateColumns = 'repeat(auto-fill,minmax(230px,1fr))'; box.querySelector('.of-colb').style.alignContent = 'start'; }
  $('ofKpis').innerHTML = '<div class="of-kpi ob"><b>' + nOb + '</b>sobrecompradas</div><div class="of-kpi os"><b>' + nOs + '</b>sobrevendidas</div><div class="of-kpi nw"><b>' + nNew + '</b>nuevas última hora</div>';
  $('ofCount').textContent = 'Tus ' + groupCoins().length + ' monedas en zona ' + state.level + '/' + (100 - state.level) + ', agrupadas por temporalidad. Toca una tarjeta para ver el detalle.';
}

/* --------------------------------------- detalle (cajon) --------------------------------------- */
async function openDrawer(sym, tf){
  state.drawer = { sym, tf: tf || state.mainTf, k: null, loading: true };
  $('ofDrawer').hidden = false; $('ofDrawerBg').hidden = false;
  renderDrawer(); loadDrawer();
}
async function loadDrawer(){
  const d = state.drawer; if(!d || !state.src) return;
  const want = d.sym + '|' + d.tf;
  d.loading = true; d.want = want;
  try {
    const k = await SOURCES[state.src].klines(d.sym, d.tf, 99);
    if(!state.drawer || state.drawer.want !== want) return;
    state.drawer.k = k;
    const a = analyze(k, d.tf); if(a) state.data[d.tf][d.sym] = a;
  } catch(e){ if(state.drawer) state.drawer.k = null; }
  if(state.drawer && state.drawer.want === want){ state.drawer.loading = false; renderDrawer(); }
  // completa las temporalidades que le falten a esta moneda (si no esta en el grupo)
  const miss = TF_ORDER.filter(t => !state.data[t][d.sym]);
  if(miss.length){
    await Promise.all(miss.map(async t => { try { const a = analyze(await SOURCES[state.src].klines(d.sym, t), t); if(a) state.data[t][d.sym] = a; } catch(e){} }));
    if(state.drawer && state.drawer.sym === d.sym) renderDrawer();
  }
}
function closeDrawer(){ state.drawer = null; $('ofDrawer').hidden = true; $('ofDrawerBg').hidden = true; }
function bigChart(k){
  if(!k || k.length < 20) return '<div class="of-empty" style="padding:30px 0;text-align:center">' + (state.drawer && state.drawer.loading ? 'Cargando gráfico…' : 'No se pudo cargar el gráfico.') + '</div>';
  const W = 340, H1 = 110, G = 12, H2 = 64, H = H1 + G + H2;
  const rsAll = rsiSeries(k.map(x => x.c)), N = 60, ks = k.slice(-N), rs = rsAll.slice(-N), n = ks.length;
  const hi = Math.max(...ks.map(x => x.h)), lo = Math.min(...ks.map(x => x.l)), cr = (hi - lo) || 1;
  const xs = i => 3 + (i + 0.5) / n * (W - 44), bw = Math.max(1.5, (W - 44) / n * 0.62);
  const py = v => 4 + (hi - v) / cr * (H1 - 8), ry = v => H1 + G + (100 - v) / 100 * H2;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
  ks.forEach((b, i) => {
    const o = i ? ks[i - 1].c : b.c, up = b.c >= o, col = up ? '#22c77a' : '#ff4d6a';
    s += '<line x1="' + xs(i).toFixed(1) + '" x2="' + xs(i).toFixed(1) + '" y1="' + py(b.h).toFixed(1) + '" y2="' + py(b.l).toFixed(1) + '" stroke="' + col + '" stroke-opacity=".55"/>';
    const y0 = py(Math.max(o, b.c)), y1 = py(Math.min(o, b.c));
    s += '<rect x="' + (xs(i) - bw / 2).toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, y1 - y0).toFixed(1) + '" fill="' + col + '"/>';
  });
  s += '<text class="cl" x="' + (W - 2) + '" y="' + (py(ks[n - 1].c) + 4).toFixed(1) + '" text-anchor="end">' + esc(fmtPx(ks[n - 1].c).replace('$', '')) + '</text>';
  const lv = state.level;
  s += '<rect x="3" y="' + ry(100) + '" width="' + (W - 44) + '" height="' + (ry(lv) - ry(100)) + '" fill="#ff4d6a" opacity=".12"/>';
  s += '<rect x="3" y="' + ry(100 - lv) + '" width="' + (W - 44) + '" height="' + (ry(0) - ry(100 - lv)) + '" fill="#22c77a" opacity=".12"/>';
  [lv, 50, 100 - lv].forEach(g => { s += '<line x1="3" x2="' + (W - 41) + '" y1="' + ry(g) + '" y2="' + ry(g) + '" stroke="#fff" stroke-opacity="' + (g === 50 ? .08 : .22) + '" stroke-dasharray="2 3"/><text class="cl" x="' + (W - 2) + '" y="' + (ry(g) + 3.5) + '" text-anchor="end" opacity=".6">' + g + '</text>'; });
  const pts = rs.map((v, i) => v == null ? null : xs(i).toFixed(1) + ',' + ry(v).toFixed(1)).filter(Boolean).join(' ');
  const last = rs[n - 1], zc = zoneOf(last).color;
  s += '<polyline points="' + pts + '" fill="none" stroke="' + zc + '" stroke-width="1.8" stroke-linejoin="round"/>';
  s += '<circle cx="' + xs(n - 1).toFixed(1) + '" cy="' + ry(last).toFixed(1) + '" r="3" fill="' + zc + '"/>';
  s += '<text class="cl" x="3" y="' + (H1 + G - 2) + '">RSI 14 · ' + TFS[state.drawer.tf].label + ' · ' + fmt1(last) + '</text>';
  return s + '</svg>';
}
function renderDrawer(){
  const d = state.drawer, el = $('ofDrawer'); if(!d) return;
  const c = state.bySym[d.sym]; if(!c){ closeDrawer(); return; }
  const a = state.data[d.tf][d.sym];
  let txt = '';
  if(a){
    const z = zoneOf(a.rsi), side = sideOf(a.rsi);
    txt = 'RSI ' + TFS[d.tf].label + ' de <b style="color:' + z.color + '">' + fmt1(a.rsi) + '</b>: zona <b style="color:' + z.color + '">' + z.name.toLowerCase() + '</b>';
    if(side) txt += ' (' + sinceTxt(a, d.tf, barsIn(a, side)).replace('ahora mismo', 'desde esta vela') + ')';
    txt += '.';
    if(a.prev != null){ const dd = a.rsi - a.prev; txt += ' Hace ' + TFS[d.tf].backLbl + ' estaba en ' + fmt1(a.prev) + ' (' + (dd >= 0 ? '+' : '') + dd.toFixed(1) + ').'; }
  }
  let x = 0, xs = null; TF_ORDER.forEach(t => { const o = state.data[t][d.sym]; const s = o && sideOf(o.rsi); if(s){ if(!xs) xs = s; if(s === xs) x++; } });
  const badges = (a && a.div ? '<span class="of-tag dv">' + (a.div === 'bull' ? '↗ Divergencia alcista' : '↘ Divergencia bajista') + ' en ' + TFS[d.tf].label + '</span>' : '') +
    (x >= 3 ? '<span class="of-tag x3">Triple olfato: ' + (xs === 'ob' ? 'sobrecomprada' : 'sobrevendida') + ' en ' + x + ' temporalidades</span>' : '');
  const rows = TF_ORDER.map(t => {
    const o = state.data[t][d.sym], zz = o ? zoneOf(o.rsi) : null;
    return '<div class="of-d-tf' + (t === d.tf ? ' cur' : '') + '"><span>' + TFS[t].label + '</span><div class="tr">' + (o ? '<i style="left:' + o.rsi + '%;background:' + zz.color + '"></i>' : '') + '</div><em style="color:' + (zz ? zz.color : '#8b93ad') + '">' + (o ? fmt1(o.rsi) : '…') + '</em></div>';
  }).join('');
  const gpOk = /^[A-Z0-9]+$/.test(c.sym), src = SOURCES[state.src];
  const href = '/herramientas/grafico-pro?s=' + encodeURIComponent(src.gp + ':' + c.sym + '.P') + '&tf=' + d.tf;
  const mine = state.mine.includes(c.sym);
  el.innerHTML = '<button class="of-ibtn of-d-x" id="ofDrawerX" aria-label="Cerrar">✕</button>' +
    '<div class="of-d-head">' + logo(c.base) + '<div class="of-d-name"><b>' + esc(c.base) + '</b><small>' + esc(coinName(c.base) || 'Perpetuo USDT') + ' · #' + c.rank + ' en volumen</small></div></div>' +
    '<div class="of-d-head" style="margin-top:-6px"><div class="of-d-px" style="text-align:left"><b>' + fmtPx(c.price) + '</b><small>' + fmtChg(c.chg) + ' en 24 h</small></div></div>' +
    '<div class="of-seg of-d-tfsel" role="group">' + TF_ORDER.map(t => '<button data-dtf="' + t + '"' + (t === d.tf ? ' class="on"' : '') + '>' + TFS[t].label + '</button>').join('') + '</div>' +
    '<div class="of-d-chart">' + bigChart(d.k) + '</div>' +
    (badges ? '<div class="of-d-badges">' + badges + '</div>' : '') +
    '<p class="of-d-txt">' + txt + '</p>' +
    '<div class="of-d-tfs"><h3>RSI en cada temporalidad</h3>' + rows + '</div>' +
    '<div class="of-d-acts"><a class="of-d-go' + (gpOk ? '' : ' off') + '" href="' + (gpOk ? href : '#') + '">' + (gpOk ? 'Abrir en Gráfico Pro →' : 'No disponible en Gráfico Pro') + '</a>' +
    '<button class="of-d-star' + (mine ? ' on' : '') + '" id="ofStar" title="' + (mine ? 'Quitar de Mis monedas' : 'Agregar a Mis monedas') + '">' + (mine ? '★' : '☆') + '</button></div>';
}

/* --------------------------------------- selector de monedas --------------------------------------- */
let tmpMine = [];
function openPicker(){ tmpMine = state.mine.slice(); $('ofMineQ').value = ''; $('ofModalBg').hidden = false; renderPicker(); setTimeout(() => $('ofMineQ').focus(), 50); }
function closePicker(){ $('ofModalBg').hidden = true; }
function renderPicker(){
  $('ofPresets').innerHTML = PRESETS.map(n => '<button class="of-preset' + (state.group === 'top' + n ? ' on' : '') + '" data-preset="' + n + '">Top ' + n + '<small>por volumen</small></button>').join('');
  $('ofMineN').textContent = tmpMine.length + ' elegidas' + (tmpMine.length >= MAX_MINE ? ' (máximo)' : '');
  const q = norm($('ofMineQ').value);
  let list = state.all.slice(0, 400);
  if(q) list = list.filter(c => norm(c.base).includes(q) || norm(coinName(c.base)).includes(q));
  const sel = new Set(tmpMine);
  list = [...list.filter(c => sel.has(c.sym)), ...list.filter(c => !sel.has(c.sym))].slice(0, 160);
  $('ofMineList').innerHTML = list.length ? list.map(c => '<label class="of-mrow"><input type="checkbox" data-msym="' + esc(c.sym) + '"' + (sel.has(c.sym) ? ' checked' : '') + '>' + logo(c.base) +
    '<b>' + esc(c.base) + (coinName(c.base) ? ' <small>' + esc(coinName(c.base)) + '</small>' : '') + '</b><small>#' + c.rank + '</small></label>').join('')
    : '<p class="of-empty" style="padding:16px">' + (state.all.length ? 'No hay monedas con ese nombre.' : 'Cargando la lista…') + '</p>';
  $('ofMineUse').disabled = !tmpMine.length;
}

/* ------------------------------------------- eventos ------------------------------------------- */
$('ofTfs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tf]'); if(!b || b.dataset.tf === state.tfSel) return;
  state.tfSel = b.dataset.tf; if(b.dataset.tf !== 'all') state.mainTf = b.dataset.tf; savePrefs(); render();
});
$('ofSide').addEventListener('click', e => { const b = e.target.closest('[data-side]'); if(!b) return; state.side = b.dataset.side; savePrefs(); render(); });
$('ofLevel').addEventListener('change', e => { state.level = +e.target.value; savePrefs(); render(); });
$('ofSort').addEventListener('change', e => { state.sort = e.target.value; savePrefs(); render(); });
$('ofDivOnly').addEventListener('click', () => { state.divOnly = !state.divOnly; savePrefs(); render(); });
$('ofSearch').addEventListener('input', e => { state.q = e.target.value; render(); });
$('ofSearch').addEventListener('keydown', e => { if(e.key === 'Escape'){ e.target.value = ''; state.q = ''; render(); } });
$('ofRefresh').addEventListener('click', () => cycle(true));
$('ofSound').addEventListener('click', () => { state.sound = !state.sound; savePrefs(); render(); if(state.sound) beep('ob'); });
$('ofHelpBtn').addEventListener('click', e => { const h = $('ofHelp'); h.hidden = !h.hidden; e.currentTarget.setAttribute('aria-expanded', String(!h.hidden)); });
document.querySelector('.of-pulse').addEventListener('click', e => {
  const m = e.target.closest('[data-mtf]'); if(m){ state.mainTf = m.dataset.mtf; savePrefs(); render(); return; }
  const s = e.target.closest('[data-sym]'); if(s) openDrawer(s.dataset.sym, state.mainTf);
});
$('ofCols').addEventListener('click', e => { const c = e.target.closest('.of-cd'); if(c) openDrawer(c.dataset.sym, c.dataset.tf); });
$('ofDrawerBg').addEventListener('click', closeDrawer);
$('ofDrawer').addEventListener('click', e => {
  if(e.target.closest('#ofDrawerX')) return closeDrawer();
  const t = e.target.closest('[data-dtf]');
  if(t && state.drawer){ state.drawer.tf = t.dataset.dtf; state.drawer.k = null; renderDrawer(); loadDrawer(); return; }
  if(e.target.closest('#ofStar') && state.drawer){
    const s = state.drawer.sym, i = state.mine.indexOf(s);
    if(i >= 0) state.mine.splice(i, 1); else if(state.mine.length < MAX_MINE) state.mine.push(s);
    savePrefs();
    toast('<span>' + (i >= 0 ? 'Quitada de' : 'Agregada a') + ' <b style="color:var(--st)">Mis monedas</b>' + (state.group === 'mine' ? '' : ' (elígelas en “Monedas”)') + '</span>');
    if(state.group === 'mine') restart(); else renderDrawer();
  }
});
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ if(!$('ofModalBg').hidden) closePicker(); else if(state.drawer) closeDrawer(); } });
$('ofCoinsBtn').addEventListener('click', openPicker);
$('ofModalX').addEventListener('click', closePicker);
$('ofModalBg').addEventListener('click', e => { if(e.target === $('ofModalBg')) closePicker(); });
$('ofPresets').addEventListener('click', e => {
  const b = e.target.closest('[data-preset]'); if(!b) return;
  state.group = 'top' + b.dataset.preset; savePrefs(); closePicker(); restart();
});
$('ofMineQ').addEventListener('input', renderPicker);
$('ofMineList').addEventListener('change', e => {
  const s = e.target.dataset.msym; if(!s) return;
  const i = tmpMine.indexOf(s);
  if(e.target.checked && i < 0){ if(tmpMine.length >= MAX_MINE){ e.target.checked = false; return; } tmpMine.push(s); }
  else if(!e.target.checked && i >= 0) tmpMine.splice(i, 1);
  $('ofMineN').textContent = tmpMine.length + ' elegidas' + (tmpMine.length >= MAX_MINE ? ' (máximo)' : '');
  $('ofMineUse').disabled = !tmpMine.length;
});
$('ofMineClear').addEventListener('click', () => { tmpMine = []; renderPicker(); });
$('ofMineUse').addEventListener('click', () => { if(!tmpMine.length) return; state.mine = tmpMine.slice(); state.group = 'mine'; savePrefs(); closePicker(); restart(); });

setInterval(() => {
  if(document.hidden) return;
  if(!state.busy && (pendingJobs().length || Date.now() - state.tickAt > 60e3)) cycle();
  else if(!state.busy && !state.err) setLive('ok');
}, 30e3);
document.addEventListener('visibilitychange', () => { if(!document.hidden && !state.busy) cycle(); });

/* ------------------------------------------- arranque ------------------------------------------- */
loadCache();
render();
cycle();
window.SKCOlfato = { state, rsiSeries, divergence, analyze, sideOf, barsIn }; // para las pruebas
})();
