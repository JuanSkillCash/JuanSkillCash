/* Grafico Pro - DATOS DE DERIVADOS (dic-2026): interes abierto, liquidaciones, funding, largos contra cortos y compras
   contra ventas. Son datos publicos de los exchanges, pedidos directo desde el navegador (sin servidor propio):
   - Gate (perpetuos USDT): una sola consulta trae todo por intervalo; las ultimas 2000 filas de 1m a 12h y, en 1D, desde 2023.
   - Binance Futuros: interes abierto, largos/cortos (solo da los ultimos 30 dias) y funding (completo).
   - Bybit: interes abierto. El grafico usa la fuente del exchange abierto y, si no la tiene, Gate.
   - Compras / ventas (delta): velas de Binance, que separan el volumen de quien compro a mercado.
   Cada indicador DICE de que exchange salen sus datos (no se suman exchanges entre si).
   ext(kind, src) lo piden los indicadores (indicadores-mas.js) a traves de ctx.ext (app.js): devuelve
   { state: 'ok' | 'loading' | 'none' | 'error', rows: [{ t, ...}], from: 'Gate' } y al llegar datos avisa con onData. */
(function(){
'use strict';
const D = window.GPDatos; if(!D) return;
const { getJSON, withRetry, serverNow } = D;
const GATE = 'https://api.gateio.ws/api/v4/futures/usdt/', BNF = 'https://fapi.binance.com', BNS = 'https://data-api.binance.vision', BYB = 'https://api.bybit.com';
const MIN = 6e4, H = 36e5, DIA = 864e5;
/* intervalos que da cada fuente (ms -> como se llama ahi) */
const IV = {
  gate: [[MIN, '1m'], [5 * MIN, '5m'], [15 * MIN, '15m'], [30 * MIN, '30m'], [H, '1h'], [2 * H, '2h'], [4 * H, '4h'], [6 * H, '6h'], [8 * H, '8h'], [12 * H, '12h'], [DIA, '1d']],
  bnd: [[5 * MIN, '5m'], [15 * MIN, '15m'], [30 * MIN, '30m'], [H, '1h'], [2 * H, '2h'], [4 * H, '4h'], [6 * H, '6h'], [12 * H, '12h'], [DIA, '1d']],
  bnk: [[MIN, '1m'], [3 * MIN, '3m'], [5 * MIN, '5m'], [15 * MIN, '15m'], [30 * MIN, '30m'], [H, '1h'], [2 * H, '2h'], [4 * H, '4h'], [6 * H, '6h'], [8 * H, '8h'], [12 * H, '12h'], [DIA, '1d']],
  byb: [[5 * MIN, '5min'], [15 * MIN, '15min'], [30 * MIN, '30min'], [H, '1h'], [4 * H, '4h'], [DIA, '1d']],
};
/* el intervalo mas grande que cabe entero en la vela del grafico (3D y 1S salen de 1D, 45m de 15m...) */
function pickIv(list, ms){ let best = null; for(const x of list) if(x[0] <= ms && ms % x[0] === 0) best = x; return best || (ms > DIA ? list[list.length - 1] : null); }
/* 1000PEPE, 1MBABYDOGE...: Gate y los precios spot usan la moneda sola */
const pelada = b => String(b || '').toUpperCase().replace(/^(1000000|10000|1000|1M)(?=[A-Z])/, '');
const MIL = new Set(['PEPE', 'SHIB', 'BONK', 'FLOKI', 'LUNC', 'XEC', 'SATS', 'RATS', 'CAT', 'WHY', 'CHEEMS']);
const enFut = b => { const p = pelada(b); return (MIL.has(p) ? '1000' + p : p) + 'USDT'; };
const num = v => { const x = +v; return isFinite(x) ? x : null; };

/* ---- cada fuente: pide desde "since" (ms) y devuelve filas ordenadas { t: segundos, ... } ---- */
async function gateStats(base, ms, since){
  const iv = pickIv(IV.gate, ms); if(!iv) return null;
  const want = Math.min(2000, Math.max(5, Math.ceil((serverNow() - since) / iv[0]) + 2));
  const r = await withRetry(() => getJSON(GATE + 'contract_stats?contract=' + pelada(base) + '_USDT&interval=' + iv[1] + '&limit=' + want), 2);
  return { step: iv[0], full: want >= 2000 || (Array.isArray(r) && r.length < want), rows: (Array.isArray(r) ? r : []).map(x => ({ t: +x.time, oi: num(x.open_interest_usd), long: num(x.long_liq_usd_new != null ? x.long_liq_usd_new : x.long_liq_usd) || 0,
    short: num(x.short_liq_usd_new != null ? x.short_liq_usd_new : x.short_liq_usd) || 0, ls: num(x.lsr_account), fund: x.last_funding_rate == null || x.last_funding_rate === '' ? null : num(x.last_funding_rate) })) };
}
async function bnData(path, base, ms, since, map){
  const iv = pickIv(IV.bnd, ms); if(!iv) return null;
  const tope = serverNow() - 29.5 * DIA, ini = Math.max(since, tope); let rows = [], from = ini;
  for(let k = 0; k < 6; k++){
    const to = Math.min(serverNow(), from + 499 * iv[0]);
    const r = await withRetry(() => getJSON(BNF + '/futures/data/' + path + '?symbol=' + enFut(base) + '&period=' + iv[1] + '&limit=500&startTime=' + Math.floor(from) + '&endTime=' + Math.floor(to)), 2);
    if(!Array.isArray(r)) break;
    rows = rows.concat(r.map(x => Object.assign({ t: Math.floor(+x.timestamp / 1000) }, map(x))));
    if(to >= serverNow() - iv[0]) break;
    from = to + iv[0];
  }
  return { step: iv[0], full: since < tope, rows };
}
async function bnFunding(base, since){
  let rows = [], from = Math.floor(since);
  for(let k = 0; k < 5; k++){
    const r = await withRetry(() => getJSON(BNF + '/fapi/v1/fundingRate?symbol=' + enFut(base) + '&limit=1000&startTime=' + from), 2);
    if(!Array.isArray(r) || !r.length) break;
    rows = rows.concat(r.map(x => ({ t: Math.floor(+x.fundingTime / 1000), fund: num(x.fundingRate) })));
    if(r.length < 1000) break;
    from = +r[r.length - 1].fundingTime + 1;
  }
  return { step: 0, full: false, rows };
}
async function bybOi(base, ms, since){
  const iv = pickIv(IV.byb, ms); if(!iv) return null;
  let rows = [], end = Math.floor(serverNow());
  for(let k = 0; k < 8; k++){
    const j = await withRetry(() => getJSON(BYB + '/v5/market/open-interest?category=linear&symbol=' + enFut(base) + '&intervalTime=' + iv[1] + '&limit=200&startTime=' + Math.floor(since) + '&endTime=' + end), 2);
    const L = (j && j.result && j.result.list) || []; if(!L.length) break;
    rows = rows.concat(L.map(x => ({ t: Math.floor(+x.timestamp / 1000), oiq: num(x.openInterest) })));
    const old = +L[L.length - 1].timestamp; if(L.length < 200 || old <= since) break;
    end = old - 1;
  }
  return { step: iv[0], full: false, rows };
}
async function bnTaker(sym, base, fut, ms, since){
  const iv = pickIv(IV.bnk, ms); if(!iv) return null;
  let rows = [], end = null; const url = fut ? BNF + '/fapi/v1/klines' : BNS + '/api/v3/klines', lim = 1000, pages = Math.min(5, Math.ceil((serverNow() - since) / iv[0] / lim) || 1);
  for(let k = 0; k < pages; k++){
    const r = await withRetry(() => getJSON(url + '?symbol=' + sym + '&interval=' + iv[1] + '&limit=' + lim + (end ? '&endTime=' + end : '')), 2);
    if(!Array.isArray(r) || !r.length) break;
    rows = r.map(x => ({ t: Math.floor(+x[0] / 1000), vol: num(x[5]), buy: num(x[9]) })).concat(rows);
    if(r.length < lim || +r[0][0] <= since) break;
    end = +r[0][0] - 1;
  }
  return { step: iv[0], full: rows.length >= pages * lim && pages === 5, rows };
}

/* ---- que fuentes sirven para cada dato y en que orden se prueban ---- */
const NOMBRE = { gate: 'Gate', bn: 'Binance Futuros', bns: 'Binance Spot', byb: 'Bybit' };
function fuentes(kind, src, ctx){
  const ex = ctx.ex, own = ex === 'BINANCEF' ? 'bn' : ex === 'BYBIT' ? 'byb' : ex === 'GATE' || ex === 'GATEF' ? 'gate' : null;
  if(kind === 'delta') return src && src !== 'auto' ? [src] : ex === 'BINANCE' ? ['bns', 'bn'] : ex === 'BINANCEF' ? ['bn', 'bns'] : ctx.perp ? ['bn', 'bns'] : ['bns', 'bn'];
  const hay = kind === 'oi' ? ['gate', 'bn', 'byb'] : kind === 'liq' ? ['gate'] : ['gate', 'bn'];
  if(src && src !== 'auto' && hay.includes(src)) return [src];
  return own && own !== 'gate' && hay.includes(own) && kind !== 'fund' ? [own, 'gate'] : hay[0] === 'gate' ? ['gate'].concat(kind === 'fund' ? ['bn'] : []) : hay;
}
function pide(kind, f, ctx, since){
  if(f === 'gate') return gateStats(ctx.base, ctx.ms, since);
  if(kind === 'oi') return f === 'bn' ? bnData('openInterestHist', ctx.base, ctx.ms, since, x => ({ oi: num(x.sumOpenInterestValue) })) : bybOi(ctx.base, ctx.ms, since);
  if(kind === 'ls') return bnData('globalLongShortAccountRatio', ctx.base, ctx.ms, since, x => ({ ls: num(x.longShortRatio) }));
  if(kind === 'fund') return bnFunding(ctx.base, since);
  return bnTaker(f === 'bn' ? enFut(ctx.base) : pelada(ctx.base) + 'USDT', ctx.base, f === 'bn', ctx.ms, since);
}
/* un solo guardado por dato, fuente, moneda y temporalidad; lo de Gate trae todo junto y se comparte entre los cuatro */
const cache = new Map();
const llave = (kind, f, ctx) => (f === 'gate' ? 'stats' : kind) + '|' + f + '|' + ctx.base + '|' + ctx.ms;
function junta(viejas, nuevas){
  if(!viejas || !viejas.length) return nuevas; if(!nuevas.length) return viejas;
  const m = new Map(viejas.map(r => [r.t, r])); nuevas.forEach(r => m.set(r.t, r));
  return [...m.values()].sort((a, b) => a.t - b.t);
}
let onData = () => {};
/* ctx: { ex, base, quote, perp, ms (de la vela), from (segundos de la primera vela) } */
function ext(kind, src, ctx){
  if(!ctx || !ctx.base) return { state: 'none', rows: [] };
  const lista = fuentes(kind, src, ctx);
  let ultimo = null;
  for(const f of lista){
    const k = llave(kind, f, ctx); let c = cache.get(k);
    if(!c){ c = { rows: [], at: 0, desde: Infinity, loading: false, bad: 0, listo: false }; cache.set(k, c); if(cache.size > 40) cache.delete(cache.keys().next().value); }
    const ahora = Date.now(), fromMs = ctx.from * 1000, cada = Math.min(60000, Math.max(20000, ctx.ms / 6));
    const falta = !c.full && fromMs < c.desde - ctx.ms, viejo = ahora - c.at > cada;
    if(!c.loading && c.bad < 3 && (falta || (viejo && (!document.hidden || !c.listo)) || (c.err && ahora - c.at > 15000))){
      c.loading = true;
      const since = falta || !c.rows.length ? fromMs - ctx.ms : c.rows[c.rows.length - 1].t * 1000 - 2 * ctx.ms;
      pide(kind, f, ctx, since).then(r => {
        if(!r){ c.bad = 9; c.err = true; return; }
        c.rows = junta(c.rows, r.rows.sort((a, b) => a.t - b.t)); c.step = r.step; c.err = false; c.bad = 0; c.listo = true;
        if(falta){ c.desde = fromMs; if(r.full) c.full = true; }
      }).catch(e => { c.err = true; c.bad++; if(!c.rows.length && e && e.status && e.status !== 429 && e.status < 500) c.bad = 9; }) // esa moneda no existe ahi
        .finally(() => { c.loading = false; c.at = Date.now(); onData(); });
    }
    if(c.rows.length) return { state: 'ok', rows: c.rows, from: NOMBRE[f], src: f };
    if(c.loading || (!c.listo && c.bad < 3)) return { state: 'loading', rows: [], from: NOMBRE[f], src: f };
    ultimo = f;
  }
  return { state: 'none', rows: [], from: ultimo ? NOMBRE[ultimo] : '' };
}
/* filas -> una por vela: las que caen dentro de la vela (suma) o la ultima conocida (last). Nada de velas futuras */
function porVela(bars, ms, rows, keys, how){
  const out = keys.map(() => new Array(bars.length).fill(null)); let q = 0; const cur = keys.map(() => null);
  for(let i = 0; i < bars.length; i++){
    const t0 = bars[i].time, t1 = i + 1 < bars.length ? bars[i + 1].time : t0 + ms / 1000, sum = keys.map(() => null);
    while(q < rows.length && rows[q].t < t1){
      const r = rows[q++];
      keys.forEach((k, j) => { if(r[k] == null) return; cur[j] = r[k]; if(r.t >= t0) sum[j] = (sum[j] || 0) + r[k]; });
    }
    keys.forEach((k, j) => { out[j][i] = how === 'sum' ? sum[j] : cur[j]; });
  }
  return out;
}
window.GPDerivados = { ext, porVela, onData: fn => { onData = fn; }, util: { pickIv, IV, pelada, enFut, junta, fuentes }, _cache: cache };
})();
