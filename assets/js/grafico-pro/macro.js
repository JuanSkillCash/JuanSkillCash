/* Grafico Pro - datos propios del sitio como graficos (dic-2026).
   Tres fuentes nuevas, todas gratis:
   - CCAP  "Cripto · capitalización": TOTAL, TOTAL2, TOTAL3, OTHERS, dominancias (BTC.D, ETH.D, USDT.D, USDC.D) y
           capitalizacion de BTC / ETH. Velas DIARIAS reales (TradingView, simbolos CRYPTOCAP) que el robot
           update-cryptocap-*.yml guarda en la tabla cryptocap_history de Supabase. Historial completo.
   - MACRO "Macro EE. UU.": PMI, CPI, nominas, desempleo, tasa de la Fed, M2, liquidez... las mismas series
           (FRED y TradingView) que ya usa la seccion de indicadores macro del sitio (tablas fred_series_history y
           macro_tv_history). Un dato por publicacion (mensual, semanal o diario).
   - FX    "Gráfico combinado": formulas como ETH.D/BTC.D o (TOTAL3-USDT)/ETH, igual que en TradingView. Cada vela
           se calcula con las velas de cada simbolo (apertura con aperturas, cierre con cierres...).
   Solo lectura con la clave publica del sitio (la misma de app.js): nada de pago, nada inventado. */
(function(){
'use strict';
const D = window.GPDatos, EXCHANGES = D.EXCHANGES;
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_KEY = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz';
const DAY = 864e5;

/* ---------- lectura de tablas (paginas de 1000 filas, con reintento) ---------- */
async function sbRows(table, select, filter, order, opts){
  const out = [], page = 1000;
  for(let from = 0; from < 50000; from += page){
    const url = SB_URL + '/rest/v1/' + table + '?select=' + select + '&' + filter + '&order=' + order + '&limit=' + page + '&offset=' + from;
    const rows = await D.withRetry(() => D.getJSON(url, { headers: { apikey: SB_KEY } }), 3, 600);
    if(!Array.isArray(rows) || !rows.length) break;
    out.push(...rows);
    if(rows.length < page || (opts && opts.onePage)) break;
  }
  return out;
}
/* fechas sin zona horaria = UTC (el robot guarda en UTC); se lleva al inicio del dia */
const dayOf = s => { const t = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(s) || s.length <= 10 ? s : s + 'Z'); return isFinite(t) ? Math.floor(t / DAY) * DAY / 1000 : NaN; };

/* serie cruda en memoria: { pts:[{t,o,h,l,c}] } ; se recarga entera cada cierto tiempo (son pocas filas) */
const raw = new Map();
function rawSeries(key, loader, ttl){
  const e = raw.get(key);
  if(e && (Date.now() - e.at < ttl || e.loading)) return e.loading || Promise.resolve(e.pts);
  const n = { at: Date.now(), pts: e ? e.pts : null, loading: null };
  n.loading = loader().then(pts => { n.pts = pts; n.loading = null; n.at = Date.now(); return pts; }, err => { n.loading = null; n.at = 0; if(n.pts) return n.pts; raw.delete(key); throw err; });
  raw.set(key, n);
  return n.loading;
}
const ccapRaw = sym => rawSeries('cc|' + sym, async () => {
  const rows = await sbRows('cryptocap_history', 'datetime,open,high,low,close', 'symbol=eq.' + encodeURIComponent('CRYPTOCAP:' + sym), 'datetime.asc');
  return dedupe(rows.map(r => ({ t: dayOf(r.datetime), o: +r.open, h: +r.high, l: +r.low, c: +r.close })));
}, 10 * 6e4);
const fredRaw = id => rawSeries('fr|' + id, async () => {
  const rows = await sbRows('fred_series_history', 'date,value', 'series_id=eq.' + encodeURIComponent(id), 'date.asc');
  return dedupe(rows.map(r => { const v = +r.value; return { t: dayOf(r.date), o: v, h: v, l: v, c: v }; }));
}, 30 * 6e4);
const tvRaw = sym => rawSeries('tv|' + sym, async () => {
  const rows = await sbRows('macro_tv_history', 'datetime,value', 'symbol=eq.' + encodeURIComponent(sym), 'datetime.asc');
  return dedupe(rows.map(r => { const v = +r.value; return { t: dayOf(new Date(Date.parse(r.datetime) + 4 * 36e5).toISOString()), o: v, h: v, l: v, c: v }; })); // +4 h: la vela del lunes abre el domingo en la noche
}, 30 * 6e4);
function dedupe(pts){
  const m = new Map(); pts.forEach(p => { if(isFinite(p.t) && isFinite(p.c)) m.set(p.t, p); });
  return [...m.values()].sort((a, b) => a.t - b.t);
}
/* series de un solo valor: la vela abre en el dato anterior (asi el color dice si subio o bajo) */
function asSteps(pts){
  let prev = null;
  return pts.map(p => { const o = prev == null ? p.c : prev; prev = p.c; return { t: p.t, o, h: Math.max(o, p.c), l: Math.min(o, p.c), c: p.c }; });
}
const scale = (pts, k) => pts.map(p => ({ t: p.t, o: p.o * k, h: p.h * k, l: p.l * k, c: p.c * k }));
/* % contra el mismo mes del año anterior (por mes calendario, como la seccion de indicadores) */
function yoy(pts){
  const byM = new Map(); pts.forEach(p => { const d = new Date(p.t * 1000); byM.set(d.getUTCFullYear() * 12 + d.getUTCMonth(), p.c); });
  const out = [];
  pts.forEach(p => { const d = new Date(p.t * 1000), pv = byM.get(d.getUTCFullYear() * 12 + d.getUTCMonth() - 12); if(pv) out.push({ t: p.t, c: (p.c / pv - 1) * 100 }); });
  return out;
}
const diff = pts => pts.slice(1).map((p, i) => ({ t: p.t, c: p.c - pts[i].c }));
/* combina varias series por fecha arrastrando el ultimo valor conocido de cada una (empieza cuando todas existen) */
function ffill(lists, fn){
  const times = [...new Set([].concat(...lists.map(l => l.map(p => p.t))))].sort((a, b) => a - b);
  const ix = lists.map(() => -1), out = [];
  times.forEach(t => {
    lists.forEach((l, k) => { while(ix[k] + 1 < l.length && l[ix[k] + 1].t <= t) ix[k]++; });
    if(ix.some(i => i < 0)) return;
    const v = fn(lists.map((l, k) => l[ix[k]]));
    if(v && isFinite(v.c)) out.push(Object.assign({ t }, v));
  });
  return out;
}

/* ================================ CCAP: cripto - capitalizacion ================================ */
const CC = [
  // [sym, etiqueta, nombre, palabras, en millones?, decimales]
  ['TOTAL', 'TOTAL', 'Capitalización total del mercado cripto', 'total cap capitalizacion mercado total1 marketcap', true],
  ['TOTAL2', 'TOTAL2', 'Capitalización cripto sin Bitcoin', 'total2 altcoins sin btc', true],
  ['TOTAL3', 'TOTAL3', 'Capitalización cripto sin Bitcoin ni Ethereum', 'total3 altcoins sin btc eth', true],
  ['OTHERS', 'OTHERS', 'Altcoins fuera de las 10 más grandes', 'others otras altcoins pequenas', true],
  ['BTCD', 'BTC.D', 'Dominancia de Bitcoin (%)', 'btc.d btcd dominancia bitcoin dominance', false, 2],
  ['ETHD', 'ETH.D', 'Dominancia de Ethereum (%)', 'eth.d ethd dominancia ethereum dominance', false, 2],
  ['USDTD', 'USDT.D', 'Dominancia de Tether USDT (%)', 'usdt.d usdtd dominancia tether stablecoin', false, 2],
  ['USDCD', 'USDC.D', 'Dominancia de USDC (%)', 'usdc.d usdcd dominancia usdc stablecoin', false, 2],
  ['BTC', 'BTC', 'Capitalización de Bitcoin', 'btc bitcoin capitalizacion marketcap', true],
  ['ETH', 'ETH', 'Capitalización de Ethereum', 'eth ethereum capitalizacion marketcap', true],
  ['USDT', 'USDT', 'Capitalización de Tether USDT (calculada)', 'usdt tether capitalizacion stablecoin', true],
  ['USDC', 'USDC', 'Capitalización de USDC (calculada)', 'usdc capitalizacion stablecoin', true],
];
const CC_DOT = { BTCD: 'BTC.D', ETHD: 'ETH.D', USDTD: 'USDT.D', USDCD: 'USDC.D' };
async function ccapPts(sym){
  // USDT / USDC no estan guardadas: = dominancia x TOTAL / 100 (misma vela)
  if(sym === 'USDT' || sym === 'USDC'){
    const [d, t] = await Promise.all([ccapRaw(sym + '.D'), ccapRaw('TOTAL')]);
    const tm = new Map(t.map(p => [p.t, p]));
    return d.filter(p => tm.has(p.t)).map(p => { const x = tm.get(p.t); return { t: p.t, o: p.o * x.o / 100, h: p.h * x.h / 100, l: p.l * x.l / 100, c: p.c * x.c / 100 }; });
  }
  return ccapRaw(CC_DOT[sym] || sym);
}
const ccList = CC.map(([sym, label, name, words, big, prec]) => ({
  id: 'CCAP:' + sym, ex: 'CCAP', sym, base: label, quote: '', label, name, words, market: 'index', cat: 'crypto', big: !!big, prec,
  tag: 'ÍNDICE CRIPTO · DIARIO', kind: 'Índice cripto', freq: 'Diaria', letter: true,
  upd: 'Una vez al día (robot del sitio, ~00:30 UTC)', src: 'TradingView (CRYPTOCAP:' + label + ')',
  desc: sym === 'USDT' || sym === 'USDC' ? 'Calculada: dominancia × capitalización total / 100.' : null,
}));

/* ================================ MACRO: economia de EE. UU. ================================ */
const M = {}; // sym -> meta + loader
function mac(sym, label, name, words, freq, unit, loader, extra){
  M[sym] = Object.assign({ id: 'MACRO:' + sym, ex: 'MACRO', sym, base: label, quote: '', label, name, words, market: 'index', cat: 'macro',
    tag: 'ECONOMÍA · ' + freq.toUpperCase(), kind: 'Dato económico de EE. UU.', freq, unit, letter: true, load: loader }, extra || {});
}
const fr = (id, k) => () => fredRaw(id).then(p => k ? scale(p, k) : p);
const fromVals = vals => vals.map(p => ({ t: p.t, o: p.c, h: p.c, l: p.c, c: p.c }));
mac('PMI', 'PMI', 'PMI manufacturero ISM', 'usbcoi ism pmi manufacturero manufactura industria', 'Mensual', 'puntos (50 = sin cambio)', () => tvRaw('ECONOMICS:USBCOI'), { prec: 1, src: 'TradingView (ECONOMICS:USBCOI)' });
mac('CPIYOY', 'CPI %', 'Inflación anual (CPI, % interanual)', 'usiryy inflacion anual cpi ipc yoy', 'Mensual', '% anual', () => fredRaw('CPIAUCSL').then(p => fromVals(yoy(p))), { prec: 2, src: 'FRED (CPIAUCSL), % calculado' });
mac('CORECPIYOY', 'CPI núcleo %', 'Inflación subyacente anual (CPI núcleo, % interanual)', 'uscir nucleo subyacente core inflacion anual', 'Mensual', '% anual', () => fredRaw('CPILFESL').then(p => fromVals(yoy(p))), { prec: 2, src: 'FRED (CPILFESL), % calculado' });
mac('CPI', 'CPI', 'Índice de precios al consumidor (CPI)', 'cpiaucsl uscpi ipc indice precios consumidor inflacion', 'Mensual', 'índice (1982-84 = 100)', fr('CPIAUCSL'), { prec: 3, src: 'FRED (CPIAUCSL)' });
mac('CORECPI', 'CPI núcleo', 'CPI núcleo (sin alimentos ni energía)', 'cpilfesl core nucleo subyacente', 'Mensual', 'índice', fr('CPILFESL'), { prec: 3, src: 'FRED (CPILFESL)' });
mac('PCEYOY', 'PCE %', 'Inflación PCE anual (% interanual)', 'pce inflacion anual gasto consumo yoy', 'Mensual', '% anual', () => fredRaw('PCEPI').then(p => fromVals(yoy(p))), { prec: 2, src: 'FRED (PCEPI), % calculado' });
mac('PCE', 'PCE', 'Índice de precios PCE', 'pcepi pce gasto consumo personal', 'Mensual', 'índice', fr('PCEPI'), { prec: 3, src: 'FRED (PCEPI)' });
mac('PPIYOY', 'PPI %', 'Inflación al productor anual (PPI, % interanual)', 'ppi productor inflacion anual yoy', 'Mensual', '% anual', () => fredRaw('PPIACO').then(p => fromVals(yoy(p))), { prec: 2, src: 'FRED (PPIACO), % calculado' });
mac('PPI', 'PPI', 'Índice de precios al productor (PPI)', 'ppiaco ppi productor', 'Mensual', 'índice', fr('PPIACO'), { prec: 3, src: 'FRED (PPIACO)' });
mac('NFP', 'Nóminas', 'Nóminas no agrícolas: empleos creados en el mes', 'usnfp nfp nominas no agricolas empleo payrolls trabajos', 'Mensual', 'miles de empleos', () => fredRaw('PAYEMS').then(p => fromVals(diff(p))), { prec: 0, src: 'FRED (PAYEMS), cambio mensual calculado' });
mac('PAYROLLS', 'Empleo total', 'Empleo total no agrícola (nivel)', 'payems nominas empleo total', 'Mensual', 'miles de personas', fr('PAYEMS'), { prec: 0, src: 'FRED (PAYEMS)' });
mac('UNRATE', 'Desempleo', 'Tasa de desempleo', 'usur unrate desempleo paro', 'Mensual', '%', fr('UNRATE'), { prec: 1, src: 'FRED (UNRATE)' });
mac('CLAIMS', 'Subsidios', 'Solicitudes semanales de subsidio por desempleo', 'icsa usijc solicitudes subsidio desempleo claims', 'Semanal', 'personas', fr('ICSA'), { prec: 0, src: 'FRED (ICSA)' });
mac('FEDRATE', 'Tasa Fed', 'Tasa de fondos federales (efectiva)', 'dff usintr tasa interes fed fondos federales', 'Diaria', '%', fr('DFF'), { prec: 2, src: 'FRED (DFF)' });
mac('M2', 'M2', 'Oferta monetaria M2', 'm2sl usm2 oferta monetaria dinero', 'Mensual', 'USD', fr('M2SL', 1e9), { big: true, src: 'FRED (M2SL)' });
mac('M2YOY', 'M2 %', 'Crecimiento anual de M2 (% interanual)', 'm2 crecimiento anual oferta monetaria yoy', 'Mensual', '% anual', () => fredRaw('M2SL').then(p => fromVals(yoy(p))), { prec: 2, src: 'FRED (M2SL), % calculado' });
mac('FEDBAL', 'Balance Fed', 'Balance de la Reserva Federal', 'walcl balance fed activos reserva federal', 'Semanal', 'USD', fr('WALCL', 1e6), { big: true, src: 'FRED (WALCL)' });
mac('TGA', 'TGA', 'Cuenta General del Tesoro (TGA)', 'wtregen tga cuenta tesoro', 'Semanal', 'USD', fr('WTREGEN', 1e6), { big: true, src: 'FRED (WTREGEN)' });
mac('RRP', 'RRP', 'Reverse Repo (RRP)', 'rrpontsyd rrp reverse repo', 'Diaria', 'USD', fr('RRPONTSYD', 1e9), { big: true, src: 'FRED (RRPONTSYD)' });
mac('NETLIQ', 'Liquidez neta', 'Liquidez neta (Balance Fed − TGA − RRP)', 'liquidez neta net liquidity fed tga rrp', 'Diaria', 'USD',
  async () => { const [w, t, r] = await Promise.all([fredRaw('WALCL'), fredRaw('WTREGEN'), fredRaw('RRPONTSYD')]);
    return fromVals(ffill([w, t, r], ([a, b, c]) => ({ c: a.c * 1e6 - b.c * 1e6 - c.c * 1e9 }))); }, { big: true, src: 'FRED (WALCL, WTREGEN, RRPONTSYD), calculada' });
mac('GDP', 'PIB', 'Crecimiento real del PIB (anualizado)', 'a191rl1q225sbea usgdpqq pib gdp crecimiento economia', 'Trimestral', '% anualizado', fr('A191RL1Q225SBEA'), { prec: 1, src: 'FRED (A191RL1Q225SBEA)' });
mac('VIX', 'VIX', 'Índice de volatilidad VIX', 'vixcls vix volatilidad miedo', 'Diaria', 'puntos', fr('VIXCLS'), { prec: 2, src: 'TradingView (TVC:VIX)' });
mac('DXY', 'DXY', 'Índice del dólar (DXY)', 'dxy indice dolar dollar index', 'Diaria', 'puntos', () => tvRaw('TVC:DXY'), { prec: 3, src: 'TradingView (TVC:DXY)' });
const macList = Object.values(M).map(m => { const c = Object.assign({}, m); delete c.load; c.upd = c.freq === 'Diaria' ? 'Cada día hábil (robot del sitio)' : 'Cuando se publica el dato (robot del sitio)'; return c; });
async function macroPts(sym){
  const m = M[sym]; if(!m) throw new Error('dato desconocido');
  return rawSeries('mc|' + sym, async () => asSteps(dedupe((await m.load()).map(p => ({ t: p.t, o: p.c, h: p.c, l: p.c, c: p.c })))), 30 * 6e4);
}

/* ---------- adaptador comun de las dos fuentes de datos guardados (solo velas diarias) ---------- */
function storedAdapter(id, name, list, ptsOf, pollMs, source){
  const meta = new Map(list.map(s => [s.sym, s]));
  const toBar = p => ({ time: p.t, open: p.o, high: p.h, low: p.l, close: p.c, volume: 0 });
  return {
    id, name, brand: name, market: 'index', tfs: ['1d'], maxLimit: 20000, fullHistory: true, dataKind: id === 'CCAP' ? 'ccap' : 'macro', source,
    logo: '/assets/img/exchanges/datos.svg',
    getSymbols: () => Promise.resolve(list),
    metaOf: sym => meta.get(sym) || null,
    pageLimit: () => 20000,
    async getBars(sym, tf, endMs, limit){
      const pts = await ptsOf(sym);
      // todo el historial de una vez (son pocas filas): asi el grafico no lo pide por partes
      return pts.filter(p => !endMs || p.t * 1000 < endMs).map(toBar);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      // el dato lo sube un robot: se vuelve a mirar cada cierto tiempo y se entregan las velas nuevas o cambiadas
      let dead = false, last = lastBar ? lastBar.time : 0;
      const tick = async () => {
        if(dead || document.hidden) return;
        try {
          raw.forEach((e, k) => { if(e.pts && Date.now() - e.at > pollMs) e.at = 0; });
          const pts = await ptsOf(sym);
          pts.filter(p => p.t >= last).forEach(p => { if(!dead) onBar(toBar(p)); });
          if(pts.length) last = pts[pts.length - 1].t;
        } catch(e){}
      };
      const iv = setInterval(tick, pollMs);
      return () => { dead = true; clearInterval(iv); };
    },
    subscribeTickers(syms, onTick){
      let dead = false;
      const tick = () => syms.forEach(sym => ptsOf(sym).then(p => { if(dead || !p.length) return; const a = p[p.length - 1], b = p[p.length - 2]; onTick({ sym, price: a.c, open: b ? b.c : a.o }); }).catch(() => {}));
      tick(); const iv = setInterval(tick, pollMs);
      return () => { dead = true; clearInterval(iv); };
    },
    async getStats(sym){
      const p = await ptsOf(sym); if(!p.length) throw new Error('sin datos');
      const a = p[p.length - 1], b = p[p.length - 2];
      return { last: a.c, open: b ? b.c : a.o, high: a.h, low: a.l, date: a.t, prevDate: b ? b.t : null };
    },
  };
}
const CCAP = storedAdapter('CCAP', 'Cripto · capitalización', ccList, ccapPts, 10 * 6e4, 'TradingView (CRYPTOCAP), guardado a diario por el robot del sitio');
const MACRO = storedAdapter('MACRO', 'Macro EE. UU.', macList, macroPts, 30 * 6e4, 'FRED y TradingView, guardado por el robot del sitio');

/* ================================ FX: graficos combinados (formulas) ================================ */
const FORMULAS_KEY = 'skc-gp-formulas';
const EXAMPLES = [
  ['CRYPTOCAP:BTC.D+CRYPTOCAP:ETH.D+CRYPTOCAP:USDT.D+CRYPTOCAP:USDC.D', 'Dominancia BTC + ETH + USDT + USDC', 'descompresion dominancia suma'],
  ['CRYPTOCAP:ETH.D/CRYPTOCAP:BTC.D', 'Dominancia ETH frente a BTC', 'eth.d/btc.d ethd btcd'],
  ['CRYPTOCAP:OTHERS/(CRYPTOCAP:TOTAL3-CRYPTOCAP:OTHERS)', 'Altcoins pequeñas frente a las medianas', 'others total3'],
  ['(CRYPTOCAP:TOTAL3-CRYPTOCAP:USDT)/CRYPTOCAP:ETH', 'TOTAL3 sin USDT frente a Ethereum', 'total3 usdt eth'],
  ['CRYPTOCAP:TOTAL3/CRYPTOCAP:BTC', 'Altcoins frente a Bitcoin', 'total3 btc altseason'],
  ['BINANCE:BTCUSDT/HLX:GOLD.P', 'Bitcoin medido en oro (BTCXAU)', 'btcxau btc oro gold xau'],
];
/* texto de formula -> forma guardada (mayusculas, sin espacios) */
const normExpr = s => String(s || '').toUpperCase().replace(/\s+/g, '').replace(/[×]/g, '*').replace(/[÷]/g, '/');
const prettyExpr = s => s.replace(/CRYPTOCAP:/g, '').replace(/(?:ECONOMICS|TVC|FRED|MACRO):/g, '').replace(/([+\-*/])/g, ' $1 ').replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();
function tokenize(s){
  const out = []; let i = 0;
  while(i < s.length){
    const ch = s[i];
    if('+-*/()'.includes(ch)){ out.push({ op: ch }); i++; continue; }
    let m = /^\d+(\.\d+)?(?![A-Z])/.exec(s.slice(i));
    if(m){ out.push({ num: +m[0] }); i += m[0].length; continue; }
    m = /^[A-Z0-9][A-Z0-9_.!]*(:[A-Z0-9_.!]+)?/.exec(s.slice(i));
    if(m){ out.push({ sym: m[0].replace(/\.$/, '') }); i += m[0].length; continue; }
    throw new Error('carácter no válido: ' + ch);
  }
  return out;
}
/* arbol: {n} numero, {s:indice} simbolo, {u:nodo} negativo, {op,a,b} */
function parse(s){
  const toks = tokenize(s), syms = []; let p = 0;
  const peek = () => toks[p], eat = op => { if(toks[p] && toks[p].op === op){ p++; return true; } return false; };
  const factor = () => {
    const t = toks[p++];
    if(!t) throw new Error('fórmula incompleta');
    if(t.op === '-') return { u: factor() };
    if(t.op === '('){ const e = expr(); if(!eat(')')) throw new Error('falta un paréntesis'); return e; }
    if(t.num != null) return { n: t.num };
    if(t.sym){ let k = syms.indexOf(t.sym); if(k < 0){ k = syms.length; syms.push(t.sym); } return { s: k }; }
    throw new Error('fórmula mal escrita');
  };
  const term = () => { let a = factor(); while(peek() && (peek().op === '*' || peek().op === '/')){ const op = toks[p++].op; a = { op, a, b: factor() }; } return a; };
  const expr = () => { let a = term(); while(peek() && (peek().op === '+' || peek().op === '-')){ const op = toks[p++].op; a = { op, a, b: term() }; } return a; };
  const tree = expr();
  if(p !== toks.length) throw new Error('fórmula mal escrita');
  return { tree, syms };
}
function evalTree(n, v){
  if(n.n != null) return n.n;
  if(n.s != null) return v[n.s];
  if(n.u) return -evalTree(n.u, v);
  const a = evalTree(n.a, v), b = evalTree(n.b, v);
  if(n.op === '+') return a + b; if(n.op === '-') return a - b; if(n.op === '*') return a * b;
  return b === 0 ? NaN : a / b;
}
/* ¿es una formula? (tiene un operador y se puede leer) */
function isFormula(s){
  const e = normExpr(s);
  if(!/[+*/()]|.-./.test(e) || /^[A-Z]+:[A-Z0-9]+\.P$/.test(e)) return false;
  try { const r = parse(e); return r.syms.length >= 1 && (r.syms.length >= 2 || /[*/+]/.test(e)); } catch(err){ return false; }
}
/* nombre de un simbolo de la formula -> id de Grafico Pro (sin pedir nada a la red si se puede) */
const TV_EX = { BINANCE: s => /\.P$/.test(s) ? 'BINANCEF:' + s : 'BINANCE:' + s, BYBIT: s => /\.P$/.test(s) ? 'BYBIT:' + s : 'BYBITS:' + s, BITGET: s => /\.P$/.test(s) ? 'BITGET:' + s : 'BITGETS:' + s };
const MAC_WORDS = new Map();
macList.forEach(m => { [m.sym].concat(m.words.split(' ')).forEach(w => { const k = w.toUpperCase().replace(/[^A-Z0-9]/g, ''); if(k.length >= 3 && !MAC_WORDS.has(k)) MAC_WORDS.set(k, m.sym); }); });
function quickResolve(tok){
  const [pfx, rest] = tok.includes(':') ? tok.split(':') : [null, tok];
  const flat = rest.replace(/\./g, '');
  if(pfx === 'CRYPTOCAP' || pfx === 'CCAP') return CCAP.metaOf(flat) ? 'CCAP:' + flat : null;
  if(['ECONOMICS', 'TVC', 'FRED', 'MACRO'].includes(pfx)){ const k = M[flat] ? flat : MAC_WORDS.get(flat); return k ? 'MACRO:' + k : null; }
  if(pfx && TV_EX[pfx]) return TV_EX[pfx](rest);
  if(pfx && EXCHANGES[pfx]) return pfx + ':' + rest;
  if(pfx) return null;
  // sin prefijo: TOTAL3, BTC.D, OTHERS... y los datos macro por su nombre (CPI, USBCOI, DXY...)
  if(CCAP.metaOf(flat) && !['BTC', 'ETH', 'USDT', 'USDC'].includes(flat)) return 'CCAP:' + flat; // BTC sola = el precio; su capitalizacion es CRYPTOCAP:BTC
  if(M[flat]) return 'MACRO:' + flat;
  if(MAC_WORDS.has(flat)) return 'MACRO:' + MAC_WORDS.get(flat);
  return null;
}
async function resolve(tok){
  const q = quickResolve(tok);
  if(q){ if(!D.parseSymbolId(q)) throw new Error('no se reconoce ' + tok); return q; }
  if(tok.includes(':')) throw new Error('no se reconoce ' + tok);
  // sin prefijo: el primer exchange (en el orden del buscador) que tenga ese par o ese activo
  const order = (D.EX_ORDER || Object.keys(EXCHANGES)).filter(k => !['CCAP', 'MACRO', 'FX'].includes(k));
  for(const ex of order){
    let list = []; try { list = await EXCHANGES[ex].getSymbols(); } catch(e){ continue; }
    const hit = list.find(s => s.sym === tok || s.sym === tok.replace(/\.P$/, '')) || list.find(s => s.tradfi && s.base === tok) ||
      list.find(s => s.base === tok && s.quote === 'USDT' && s.market === 'spot'); // BTC -> BTCUSDT
    if(hit) return hit.id;
  }
  throw new Error('no se encontró ' + tok + ' en ninguna fuente');
}
const parsedCache = new Map();
function compile(expr){
  let c = parsedCache.get(expr);
  if(!c){
    const r = parse(expr);
    c = { tree: r.tree, toks: r.syms, ids: null, idsP: null };
    c.idsP = Promise.all(r.syms.map(resolve)).then(ids => (c.ids = ids), err => { parsedCache.delete(expr); throw err; });
    parsedCache.set(expr, c);
  }
  return c;
}
/* forma unica de una formula: TOTAL3 -> CRYPTOCAP:TOTAL3, CPI -> MACRO:CPI (asi "ETH.D/BTC.D" y
   "CRYPTOCAP:ETH.D/CRYPTOCAP:BTC.D" son el mismo grafico, con los mismos dibujos) */
function canonical(src){
  try {
    const toks = tokenize(normExpr(src)); parse(normExpr(src));
    return toks.map(t => {
      if(t.op) return t.op;
      if(t.num != null) return String(t.num);
      const q = quickResolve(t.sym);
      if(q && q.startsWith('CCAP:')){ const m = CCAP.metaOf(q.slice(5)); return 'CRYPTOCAP:' + m.label; }
      if(q && q.startsWith('MACRO:')) return q;
      return t.sym;
    }).join('');
  } catch(e){ return null; }
}
const dailyOnly = id => /^(CCAP|MACRO):/.test(id);
function tfsFor(expr){
  try { const r = parse(normExpr(expr)); if(r.syms.some(t => { const q = quickResolve(t); return q && dailyOnly(q); })) return ['1d']; } catch(e){}
  return D.NATIVE_TFS.slice();
}
/* velas combinadas: se recorre el calendario de todas, con el ultimo valor conocido de cada una */
function combine(tree, lists){
  const pick = k => b => b[k];
  return ffill(lists.map(l => l.map(b => ({ t: b.time, b }))), cur => {
    const bs = cur.map(x => x.b);
    const o = evalTree(tree, bs.map(pick('open'))), c = evalTree(tree, bs.map(pick('close')));
    const h1 = evalTree(tree, bs.map(pick('high'))), l1 = evalTree(tree, bs.map(pick('low')));
    if(![o, c].every(isFinite)) return null;
    const hs = [o, c, h1, l1].filter(isFinite);
    return { c, o, h: Math.max(...hs), l: Math.min(...hs) };
  }).map(p => ({ time: p.t, open: p.o, high: p.h, low: p.l, close: p.c, volume: 0 }));
}
const live = new Map(); // expr|tf -> listas de velas de cada simbolo (para la vela en vivo)
const FXMETA = new Map();
function fxMeta(expr){
  let m = FXMETA.get(expr);
  if(!m){
    const ex = EXAMPLES.find(e => e[0] === expr);
    const lbl = prettyExpr(expr);
    m = { id: 'FX:' + expr, ex: 'FX', sym: expr, base: lbl, quote: '', label: lbl, name: ex ? ex[1] : 'Gráfico combinado', words: (ex ? ex[2] + ' ' : '') + lbl.toLowerCase(),
      market: 'index', cat: 'formula', tag: 'GRÁFICO COMBINADO', kind: 'Fórmula', letter: true, formula: expr };
    FXMETA.set(expr, m);
  }
  return m;
}
const savedFormulas = () => { try { const v = JSON.parse(localStorage.getItem(FORMULAS_KEY) || '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch(e){ return []; } };
function remember(expr){
  if(EXAMPLES.some(e => e[0] === expr)) return;
  const l = [expr].concat(savedFormulas().filter(x => x !== expr)).slice(0, 30);
  try { localStorage.setItem(FORMULAS_KEY, JSON.stringify(l)); } catch(e){}
  if(fxList.every(s => s.sym !== expr)) fxList.push(fxMeta(expr));
}
const fxList = EXAMPLES.map(e => fxMeta(e[0])).concat(savedFormulas().map(fxMeta));
const FX = {
  id: 'FX', name: 'Gráfico combinado', brand: 'Gráfico combinado', market: 'index', tfs: D.NATIVE_TFS.slice(), maxLimit: 300, dataKind: 'formula',
  source: 'Calculado en tu navegador con las velas de cada símbolo', logo: '/assets/img/exchanges/formula.svg',
  getSymbols: () => Promise.resolve(fxList),
  metaOf: sym => fxMeta(sym), tfsFor, isFormula, normExpr, remember, prettyExpr, canonical,
  pageLimit: () => 300,
  async getBars(expr, tf, endMs, limit){
    const c = compile(expr); const ids = c.ids || await c.idsP;
    const lists = await Promise.all(ids.map(async id => {
      const p = D.parseSymbolId(id); if(!p) throw new Error('no se reconoce ' + id);
      if(p.adapter.tfs && !p.adapter.tfs.includes(tf)){
        const nm = p.adapter.metaOf && p.adapter.metaOf(p.sym) ? p.adapter.metaOf(p.sym).label : p.sym;
        throw new Error(dailyOnly(id) ? nm + ' solo tiene datos diarios: elige 1D, 1S o 1M' : nm + ' (' + p.adapter.name + ') no tiene velas de esta temporalidad');
      }
      const lim = dailyOnly(id) ? 0 : Math.min(limit || 300, (p.adapter.pageLimit ? p.adapter.pageLimit(endMs) : p.adapter.maxLimit) || 300);
      return p.adapter.getBars(p.sym, tf, endMs, lim);
    }));
    if(!endMs) live.set(expr + '|' + tf, lists.map(l => l.slice(-3)));
    const out = combine(c.tree, lists).filter(b => !endMs || b.time * 1000 < endMs);
    remember(expr);
    // solo con datos diarios guardados: todo el historial de una vez; con precios de exchanges, por paginas
    return limit && !ids.every(dailyOnly) ? out.slice(-limit) : out;
  },
  subscribeBars(expr, tf, lastBar, onBar){
    let dead = false; const offs = [];
    const c = compile(expr);
    (c.ids ? Promise.resolve(c.ids) : c.idsP).then(ids => {
      if(dead) return;
      const key = expr + '|' + tf;
      if(!live.has(key)) live.set(key, ids.map(() => []));
      ids.forEach((id, k) => {
        const p = D.parseSymbolId(id); if(!p) return;
        offs.push(p.adapter.subscribeBars(p.sym, tf, null, b => {
          const L = live.get(key); if(!L) return;
          const l = L[k], i = l.findIndex(x => x.time === b.time);
          if(i >= 0) l[i] = b; else { l.push(b); l.sort((x, y) => x.time - y.time); if(l.length > 5) l.shift(); }
          const out = combine(c.tree, L);
          if(out.length && !dead) onBar(out[out.length - 1]);
        }));
      });
    }).catch(() => {});
    return () => { dead = true; offs.forEach(f => { try { f(); } catch(e){} }); };
  },
  subscribeTickers(syms, onTick){
    let dead = false;
    const tick = () => syms.forEach(expr => FX.getBars(expr, '1d', null, 2).then(b => {
      if(dead || !b.length) return; const a = b[b.length - 1], p = b[b.length - 2]; onTick({ sym: expr, price: a.close, open: p ? p.close : a.open });
    }).catch(() => {}));
    tick(); const iv = setInterval(tick, 6e4);
    return () => { dead = true; clearInterval(iv); };
  },
  async getStats(expr){
    const b = await FX.getBars(expr, '1d', null, 2); if(!b.length) throw new Error('sin datos');
    const a = b[b.length - 1], p = b[b.length - 2];
    return { last: a.close, open: p ? p.close : a.open, high: a.high, low: a.low, date: a.time, comps: (compile(expr).ids || []).slice() };
  },
};

EXCHANGES.CCAP = CCAP; EXCHANGES.MACRO = MACRO; EXCHANGES.FX = FX;
D.EX_ORDER = (D.EX_ORDER || Object.keys(EXCHANGES)).filter(k => !['CCAP', 'MACRO', 'FX'].includes(k)).concat(['CCAP', 'MACRO', 'FX']);
D.FX = FX;
D.Macro = { canonical, parse, evalTree, combine, tokenize, normExpr, isFormula, quickResolve, yoy, asSteps, ffill };
})();
