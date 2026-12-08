// Referencia INDEPENDIENTE (no usa indicadores.js): formulas de Pine Script v5 tal como las documenta
// TradingView (ta.ema, ta.rma, ta.rsi, ta.macd), sobre TODO el historial descargado.
//   ta.ema: alpha = 2/(len+1); sum := na(sum[1]) ? ta.sma(src, len) : alpha*src + (1-alpha)*sum[1]
//   ta.rma: alpha = 1/len;     sum := na(sum[1]) ? ta.sma(src, len) : alpha*src + (1-alpha)*sum[1]
//   ta.rsi(x, len): u = max(x - x[1], 0); d = max(x[1] - x, 0); rs = rma(u)/rma(d); 100 - 100/(1+rs)  (d==0 -> 100)
//   ta.macd(x, f, s, sig): macd = ema(x,f) - ema(x,s); signal = ema(macd, sig); hist = macd - signal
const https = require('https');
function get(url){ return new Promise((res, rej) => https.get(url, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch(e){ rej(e); } }); }).on('error', rej)); }
function refSmaSeed(src, len, alpha){ // implementacion literal de la definicion de Pine (na hasta tener len valores no-na)
  const out = new Array(src.length).fill(null); let prev = null; const win = [];
  for(let i = 0; i < src.length; i++){
    const x = src[i];
    if(x == null){ continue; }
    if(prev == null){ win.push(x); if(win.length > len) win.shift(); if(win.length === len){ prev = win.reduce((a, b) => a + b, 0) / len; out[i] = prev; } continue; }
    prev = alpha * x + (1 - alpha) * prev; out[i] = prev;
  }
  return out;
}
const refEma = (s, n) => refSmaSeed(s, n, 2 / (n + 1));
const refRma = (s, n) => refSmaSeed(s, n, 1 / n);
function refSma(s, n){ const o = new Array(s.length).fill(null); for(let i = 0; i < s.length; i++){ const w = s.slice(Math.max(0, i - n + 1), i + 1); if(w.length === n && w.every(v => v != null)) o[i] = w.reduce((a, b) => a + b, 0) / n; } return o; }
function refRsi(c, n){
  const u = c.map((x, i) => i ? Math.max(x - c[i - 1], 0) : null), d = c.map((x, i) => i ? Math.max(c[i - 1] - x, 0) : null);
  const ru = refRma(u, n), rd = refRma(d, n);
  return c.map((_, i) => ru[i] == null || rd[i] == null ? null : rd[i] === 0 ? 100 : ru[i] === 0 ? 0 : 100 - 100 / (1 + ru[i] / rd[i]));
}
function refMacd(c, f, s, g){
  const ef = refEma(c, f), es = refEma(c, s);
  const m = c.map((_, i) => ef[i] == null || es[i] == null ? null : ef[i] - es[i]);
  const sig = refEma(m, g);
  return { macd: m, signal: sig, hist: m.map((v, i) => v == null || sig[i] == null ? null : v - sig[i]) };
}
const GRAN = { '15m': '15m', '1h': '1H', '4h': '4H', '1d': '1Dutc' };
async function bitgetHistory(tf, maxBars){ // todo lo que se pueda (hasta maxBars), Bitget perpetuo BTCUSDT
  const base = 'https://api.bitget.com/api/v2/mix/market/';
  const first = await get(base + 'candles?symbol=BTCUSDT&productType=usdt-futures&granularity=' + GRAN[tf] + '&limit=1000');
  let rows = first.data.map(k => ({ time: Math.floor(+k[0] / 1000), close: +k[4] }));
  while(rows.length < maxBars){
    const end = rows[0].time * 1000; /* inicio exacto: con -1 Bitget salta una vela */
    const j = await get(base + 'history-candles?symbol=BTCUSDT&productType=usdt-futures&granularity=' + GRAN[tf] + '&limit=200&endTime=' + end);
    const page = (j.data || []).map(k => ({ time: Math.floor(+k[0] / 1000), close: +k[4] })).filter(b => b.time < rows[0].time).sort((a, b) => a.time - b.time);
    if(!page.length) break;
    rows = page.concat(rows);
    await new Promise(r => setTimeout(r, 120));
  }
  return rows;
}
module.exports = { refEma, refRma, refRsi, refMacd, refSma, bitgetHistory };
