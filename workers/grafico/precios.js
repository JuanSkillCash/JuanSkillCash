// De donde saca el servidor los precios de cada grafico. Binance Futuros y Bitget no le contestan a Cloudflare, y OKX le corta: para esos se
// usa el mismo par en otro exchange y SIEMPRE se dice cual ("de"). null = ese grafico no se puede vigilar con la pagina cerrada.
const AGUARDA = 9000;
const pide = async (u, o) => { const r = await fetch(u, { ...o, signal: AbortSignal.timeout(AGUARDA), headers: { 'User-Agent': 'SkillCash/1.0', Accept: 'application/json', ...(o && o.headers) } }); if (!r.ok) throw new Error(new URL(u).host + ' ' + r.status); return r.json(); };
const USD = /(USDT|USDC|USD|FDUSD)$/;
/* de donde se puede sacar el precio de este grafico, en orden: { f: fuente, s: su simbolo, de: nombre que lee la persona, otro: no es el exchange del grafico } */
export function fuentes(sym, nat) {
  const i = sym.indexOf(':'), ex = sym.slice(0, i), p = sym.slice(i + 1).replace(/\.P$/, '').replace(/[-_/]/g, ''), usdt = p.replace(USD, 'USDT');
  const bn = (s, otro) => ({ f: 'bn', s, de: 'Binance', otro }), byl = (s, otro) => ({ f: 'byl', s, de: 'Bybit Futuros', otro }), bys = (s, otro) => ({ f: 'bys', s, de: 'Bybit', otro });
  switch (ex) {
    case 'BINANCE': return [bn(p)];
    case 'BYBIT': return [byl(p)];
    case 'BYBITS': return [bys(p)];
    case 'BINANCEF': case 'BITGET': case 'OKXF': case 'GATEF': case 'CDCF': case 'BITUNIX': return [byl(usdt, true), bn(usdt, true)];
    case 'BITGETS': case 'OKX': case 'GATE': case 'HTX': case 'CDC': case 'COINBASE': case 'KRAKEN': return [bn(usdt, true), bys(usdt, true), byl(usdt, true)];
    case 'HL': return [{ f: 'hl', s: nat || p.replace(/USDC$/, ''), de: 'Hyperliquid' }];
    case 'HLX': return [{ f: 'hl', s: nat || 'xyz:' + p, de: 'Hyperliquid' }];
    case 'HLP': return [{ f: 'hl', s: nat || 'para:' + p, de: 'Hyperliquid' }];
  }
  return [];
}
const dexDe = s => s.includes(':') ? s.split(':')[0] : '';
/* precios de muchos simbolos de una fuente: Map(simbolo -> precio). Lo que no existe, no sale */
export async function precios(f, syms) {
  const out = new Map(), pon = (s, v) => { if (+v > 0) out.set(s, +v); };
  if (f === 'bn') {
    if (syms.length === 1) { try { const j = await pide('https://data-api.binance.vision/api/v3/ticker/price?symbol=' + syms[0]); pon(j.symbol, j.price); } catch (e) { if (!/ 400$/.test(e.message)) throw e; } } // 400 = ese par no existe
    else { const q = new Set(syms); (await pide('https://data-api.binance.vision/api/v3/ticker/price')).forEach(x => { if (q.has(x.symbol)) pon(x.symbol, x.price); }); } // todos juntos: uno que no exista no tumba a los demas
  } else if (f === 'byl' || f === 'bys') {
    const c = f === 'byl' ? 'linear' : 'spot', q = new Set(syms), j = await pide('https://api.bybit.com/v5/market/tickers?category=' + c + (syms.length === 1 ? '&symbol=' + syms[0] : ''));
    if (j.retCode && syms.length === 1) return out; (j.result && j.result.list || []).forEach(x => { if (q.has(x.symbol)) pon(x.symbol, x.lastPrice); });
  } else if (f === 'hl') {
    for (const dex of new Set(syms.map(dexDe))) { const j = await pide('https://api.hyperliquid.xyz/info', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dex ? { type: 'allMids', dex } : { type: 'allMids' }) }); syms.forEach(s => { if (dexDe(s) === dex && j[s] != null) pon(s, j[s]); }); }
  }
  return out;
}
const TB = { '1m': '1', '3m': '3', '5m': '5', '15m': '15', '30m': '30', '1h': '60', '2h': '120', '4h': '240', '6h': '360', '12h': '720', '1d': 'D', '1w': 'W' };
/* velas, de la mas vieja a la mas nueva; la ultima esta en formacion */
export async function velas(f, s, tf, n, desde) {
  if (f === 'bn') return (await pide(`https://data-api.binance.vision/api/v3/klines?symbol=${s}&interval=${tf}&limit=${Math.min(1000, n)}${desde ? '&startTime=' + desde : ''}`)).map(k => ({ time: k[0] / 1000, open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] }));
  if (f === 'byl' || f === 'bys') { const j = await pide(`https://api.bybit.com/v5/market/kline?category=${f === 'byl' ? 'linear' : 'spot'}&symbol=${s}&interval=${TB[tf]}&limit=${Math.min(1000, n)}${desde ? '&start=' + desde : ''}`); return (j.result && j.result.list || []).map(k => ({ time: +k[0] / 1000, open: +k[1], high: +k[2], low: +k[3], close: +k[4], volume: +k[5] })).reverse(); }
  const ms = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5, '12h': 432e5, '1d': 864e5, '1w': 6048e5 }[tf]; if (!ms) throw new Error('hyperliquid sin ' + tf);
  return (await pide('https://api.hyperliquid.xyz/info', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'candleSnapshot', req: { coin: s, interval: tf, startTime: desde || Date.now() - n * ms, endTime: Date.now() } }) })).map(k => ({ time: k.t / 1000, open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v }));
}
