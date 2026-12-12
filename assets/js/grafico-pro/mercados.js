/* Grafico Pro - MERCADOS TRADICIONALES + HYPERLIQUID (dic-2026). Se carga despues de datos-mas.js.

   Por que Hyperliquid: es la UNICA fuente gratuita, sin clave y con CORS abierto (comprobado dic-2026:
   access-control-allow-origin: *) que da velas OHLCV y tiempo real (WebSocket) de acciones, indices, materias
   primas, divisas, ETF y rendimientos de bonos. Yahoo Finance, Stooq y similares no mandan CORS (necesitarian un
   servidor propio = el Worker, que no se toca) y los datos de bolsa con licencia son de pago.

   OJO, lo que SON estos datos (se muestra en la ficha y en el buscador, nunca se presenta como bolsa oficial):
   - Son PERPETUOS on-chain (contratos sin vencimiento) de los mercados "HIP-3" de Hyperliquid: trade.xyz (xyz) y
     Paragon (para). Cada uno SIGUE al precio de su activo (oraculo) pero el precio y el volumen son los del CONTRATO,
     que opera 24/7: con la bolsa cerrada el precio lo forma el propio mercado del perpetuo y puede diferir.
   - Historial: Hyperliquid solo da las ultimas 5000 velas de cada temporalidad (historyLimit) y los mercados xyz
     existen desde nov-2025.
   - El volumen es el del perpetuo (no el de la bolsa): sirve para VWAP / perfil de volumen DEL CONTRATO.
   Tambien se agregan los perpetuos cripto principales de Hyperliquid (HL), en USDC.

   ID propio: HLX:NVDA.P (trade.xyz), HLP:10Y.P (Paragon), HL:BTCUSDC.P (cripto). El nombre nativo (xyz:NVDA,
   para:10Y, BTC, kPEPE...) se guarda en la lista de simbolos (nat). */
(function(){
'use strict';
const D = window.GPDatos; if(!D) return;
const { EXCHANGES, TF_MS, getJSON, withRetry, makeHub } = D;
const API = 'https://api.hyperliquid.xyz/info', WS = 'wss://api.hyperliquid.xyz/ws';
const HL_TF = ['1m', '3m', '5m', '15m', '30m', '1h', '2h', '4h', '8h', '12h', '1d', '3d', '1w', '1M'];
const post = body => withRetry(() => getJSON(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }));

/* ---------------- ficha de cada instrumento (lo que de verdad es) ----------------
   [categoria, nombre, pais, mercado/bolsa del activo que sigue, moneda, descripcion del tipo]
   categorias: stock (accion), index (indice), commodity (materia prima), forex (divisa), etf, bond (renta fija),
   crypto (indice cripto), other (sin ficha verificada: se muestra el ticker tal cual, sin inventar el nombre) */
const US = ['EE. UU.', 'NASDAQ'], NY = ['EE. UU.', 'NYSE'];
const st = (name, where, extra) => ['stock', name, where[0], where[1], 'USD', extra || 'Acción'];
const CATALOG = {
  // acciones EE. UU.
  NVDA: st('NVIDIA', US), AAPL: st('Apple', US), MSFT: st('Microsoft', US), TSLA: st('Tesla', US), AMZN: st('Amazon', US), GOOGL: st('Alphabet (Google) clase A', US),
  META: st('Meta Platforms (Facebook)', US), AMD: st('AMD (Advanced Micro Devices)', US), INTC: st('Intel', US), NFLX: st('Netflix', US), COST: st('Costco', US),
  HOOD: st('Robinhood', US), PLTR: st('Palantir', US), COIN: st('Coinbase', US), ORCL: st('Oracle', NY), MU: st('Micron Technology', US), SNDK: st('Sandisk', US),
  MSTR: st('Strategy (MicroStrategy)', US), STRC: st('Strategy — acción preferente STRC', US, 'Acción preferente'), CRCL: st('Circle Internet', NY), LLY: st('Eli Lilly', NY),
  RIVN: st('Rivian', US), CRWV: st('CoreWeave', US), GME: st('GameStop', NY), HIMS: st('Hims & Hers', NY), DKNG: st('DraftKings', US), LITE: st('Lumentum', US),
  BX: st('Blackstone', NY), MRVL: st('Marvell Technology', US), RKLB: st('Rocket Lab', US), ZM: st('Zoom', US), EBAY: st('eBay', US), DELL: st('Dell', NY), IBM: st('IBM', NY),
  AVGO: st('Broadcom', US), NOW: st('ServiceNow', NY), NBIS: st('Nebius', US), WDC: st('Western Digital', US), BE: st('Bloom Energy', NY), QCOM: st('Qualcomm', US),
  AMAT: st('Applied Materials', US), GEV: st('GE Vernova', NY), IREN: st('IREN', US), NET: st('Cloudflare', NY), CRWD: st('CrowdStrike', US), RDDT: st('Reddit', NY),
  AAOI: st('Applied Optoelectronics', US), MRNA: st('Moderna', US), BMNR: st('BitMine Immersion', ['EE. UU.', 'NYSE American']), CVX: st('Chevron', NY), LRCX: st('Lam Research', US),
  TWST: st('Twist Bioscience', US), GLW: st('Corning', NY), ACN: st('Accenture', NY), TTWO: st('Take-Two Interactive', US), ICE: st('Intercontinental Exchange', NY),
  STX: st('Seagate', US), PANW: st('Palo Alto Networks', US), SNOW: st('Snowflake', NY), SMCI: st('Super Micro Computer', US), RBLX: st('Roblox', NY), WULF: st('TeraWulf', US),
  COHR: st('Coherent', NY), APP: st('AppLovin', US), USAR: st('USA Rare Earth', US), BB: st('BlackBerry', NY), CRDO: st('Credo Technology', US), VST: st('Vistra', NY),
  TER: st('Teradyne', US), CIEN: st('Ciena', NY), SOFI: st('SoFi Technologies', US), CIFR: st('Cipher Mining', US),
  // acciones fuera de EE. UU. (o sus ADR)
  TSM: st('TSMC (Taiwan Semiconductor) — ADR', ['Taiwán', 'NYSE (ADR)']), BABA: st('Alibaba — ADR', ['China', 'NYSE (ADR)']), ASML: st('ASML', ['Países Bajos', 'NASDAQ']),
  ARM: st('Arm Holdings', ['Reino Unido', 'NASDAQ']), NOK: st('Nokia — ADR', ['Finlandia', 'NYSE (ADR)']), UMC: st('United Microelectronics — ADR', ['Taiwán', 'NYSE (ADR)']),
  MELI: st('Mercado Libre', ['Uruguay / Argentina', 'NASDAQ']),
  SMSN: ['stock', 'Samsung Electronics', 'Corea del Sur', 'KRX (Seúl)', 'KRW→USD', 'Acción'], SKHX: ['stock', 'SK Hynix', 'Corea del Sur', 'KRX (Seúl)', 'KRW→USD', 'Acción'],
  HYUNDAI: ['stock', 'Hyundai Motor', 'Corea del Sur', 'KRX (Seúl)', 'KRW→USD', 'Acción'], SOFTBANK: ['stock', 'SoftBank Group', 'Japón', 'TSE (Tokio)', 'JPY→USD', 'Acción'],
  KIOXIA: ['stock', 'Kioxia', 'Japón', 'TSE (Tokio)', 'JPY→USD', 'Acción'], RELIANCE: ['stock', 'Reliance Industries', 'India', 'NSE (Bombay)', 'INR→USD', 'Acción'],
  GIGADEV: ['stock', 'GigaDevice Semiconductor', 'China', 'SSE (Shanghái)', 'CNY→USD', 'Acción'], CAMBRICON: ['stock', 'Cambricon Technologies', 'China', 'SSE STAR (Shanghái)', 'CNY→USD', 'Acción'],
  // indices bursatiles
  SP500: ['index', 'S&P 500', 'EE. UU.', 'Índice (S&P Dow Jones)', 'USD', 'Índice bursátil'],
  XYZ100: ['index', 'Nasdaq 100 (XYZ100: índice de trade.xyz que replica el Nasdaq-100)', 'EE. UU.', 'Índice (NASDAQ)', 'USD', 'Índice bursátil'],
  JP225: ['index', 'Nikkei 225', 'Japón', 'Índice (Tokio)', 'JPY', 'Índice bursátil'], KR200: ['index', 'KOSPI 200', 'Corea del Sur', 'Índice (KRX)', 'KRW', 'Índice bursátil'],
  NIFTY: ['index', 'Nifty 50', 'India', 'Índice (NSE)', 'INR', 'Índice bursátil'],
  // materias primas (el perpetuo sigue al precio de referencia: contado para metales, futuro principal para energia)
  GOLD: ['commodity', 'Oro (XAU/USD)', '—', 'Precio de referencia del oro', 'USD por onza', 'Materia prima · metal precioso'],
  SILVER: ['commodity', 'Plata (XAG/USD)', '—', 'Precio de referencia de la plata', 'USD por onza', 'Materia prima · metal precioso'],
  PLATINUM: ['commodity', 'Platino (XPT/USD)', '—', 'Precio de referencia del platino', 'USD por onza', 'Materia prima · metal precioso'],
  PALLADIUM: ['commodity', 'Paladio (XPD/USD)', '—', 'Precio de referencia del paladio', 'USD por onza', 'Materia prima · metal precioso'],
  COPPER: ['commodity', 'Cobre', '—', 'Referencia: futuros de cobre (COMEX)', 'USD por libra', 'Materia prima · metal industrial'],
  CL: ['commodity', 'Petróleo WTI', 'EE. UU.', 'Referencia: futuros WTI (NYMEX)', 'USD por barril', 'Materia prima · energía'],
  BRENTOIL: ['commodity', 'Petróleo Brent', '—', 'Referencia: futuros Brent (ICE)', 'USD por barril', 'Materia prima · energía'],
  NATGAS: ['commodity', 'Gas natural (Henry Hub)', 'EE. UU.', 'Referencia: futuros de gas natural (NYMEX)', 'USD por MMBtu', 'Materia prima · energía'],
  HO: ['commodity', 'Gasóleo de calefacción (Heating Oil)', 'EE. UU.', 'Referencia: futuros (NYMEX)', 'USD por galón', 'Materia prima · energía'],
  // divisas
  EUR: ['forex', 'Euro / Dólar (EUR/USD)', 'Eurozona', 'Mercado de divisas', 'USD', 'Divisa'],
  GBP: ['forex', 'Libra / Dólar (GBP/USD)', 'Reino Unido', 'Mercado de divisas', 'USD', 'Divisa'],
  JPY: ['forex', 'Dólar / Yen (USD/JPY)', 'Japón', 'Mercado de divisas', 'JPY', 'Divisa'],
  // ETF
  EWY: ['etf', 'iShares MSCI Corea del Sur (EWY)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF de acciones'], EWJ: ['etf', 'iShares MSCI Japón (EWJ)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF de acciones'],
  EWZ: ['etf', 'iShares MSCI Brasil (EWZ)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF de acciones'], EWT: ['etf', 'iShares MSCI Taiwán (EWT)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF de acciones'],
  XLE: ['etf', 'Energy Select Sector SPDR (XLE)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF sectorial'], SMH: ['etf', 'VanEck Semiconductores (SMH)', 'EE. UU.', 'NASDAQ', 'USD', 'ETF sectorial'],
  XBI: ['etf', 'SPDR S&P Biotech (XBI)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF sectorial'], IGV: ['etf', 'iShares Software (IGV)', 'EE. UU.', 'Cboe', 'USD', 'ETF sectorial'],
  GDX: ['etf', 'VanEck Mineras de oro (GDX)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF relacionado con el oro (NO es oro)'],
  URNM: ['etf', 'Sprott Mineras de uranio (URNM)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF relacionado con el uranio (NO es uranio)'],
  TLT: ['etf', 'iShares Bonos del Tesoro 20+ años (TLT)', 'EE. UU.', 'NASDAQ', 'USD', 'ETF de renta fija'],
  SOXL: ['etf', 'Direxion Semiconductores ×3 alcista (SOXL)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF apalancado'], SOXS: ['etf', 'Direxion Semiconductores ×3 bajista (SOXS)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF apalancado inverso'],
  TQQQ: ['etf', 'ProShares Nasdaq-100 ×3 (TQQQ)', 'EE. UU.', 'NASDAQ', 'USD', 'ETF apalancado'], KORU: ['etf', 'Direxion Corea del Sur ×3 (KORU)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF apalancado'],
  MAGS: ['etf', 'Roundhill Magnificent Seven (MAGS)', 'EE. UU.', 'Cboe', 'USD', 'ETF de acciones'], DRV: ['etf', 'Direxion Inmobiliario ×3 bajista (DRV)', 'EE. UU.', 'NYSE Arca', 'USD', 'ETF apalancado inverso'],
  // renta fija (Paragon): rendimiento en %, NO precio del bono
  '10Y': ['bond', 'Rendimiento del bono del Tesoro de EE. UU. a 10 años', 'EE. UU.', 'Tesoro de EE. UU.', '% anual', 'Rendimiento de bono (en %)'],
  '2Y': ['bond', 'Rendimiento del bono del Tesoro de EE. UU. a 2 años', 'EE. UU.', 'Tesoro de EE. UU.', '% anual', 'Rendimiento de bono (en %)'],
  '30Y': ['bond', 'Rendimiento del bono del Tesoro de EE. UU. a 30 años', 'EE. UU.', 'Tesoro de EE. UU.', '% anual', 'Rendimiento de bono (en %)'],
  // indices del mercado cripto (Paragon)
  TOTAL2: ['crypto', 'Capitalización cripto total sin Bitcoin (TOTAL2)', '—', 'Índice del mercado cripto', 'miles de millones USD', 'Índice cripto'],
  OTHERS: ['crypto', 'Capitalización de las altcoins fuera del top 10 (OTHERS)', '—', 'Índice del mercado cripto', 'miles de millones USD', 'Índice cripto'],
  BTCD: ['crypto', 'Dominancia de Bitcoin (BTC.D)', '—', 'Índice del mercado cripto', '%', 'Índice cripto'],
};
/* palabras para encontrarlos (español e ingles); no se muestran */
const WORDS = {
  NVDA: 'nvidia', GOOGL: 'google alphabet goog', META: 'facebook instagram whatsapp', MSTR: 'microstrategy saylor', TSM: 'taiwan semiconductor',
  GOLD: 'oro xau xauusd gold metal precioso onza', SILVER: 'plata xag xagusd silver', PLATINUM: 'platino xpt', PALLADIUM: 'paladio xpd', COPPER: 'cobre hg',
  CL: 'petroleo crudo wti oil usoil', BRENTOIL: 'petroleo crudo brent oil ukoil', NATGAS: 'gas natural ng natgas', HO: 'gasoleo diesel heating oil',
  SP500: 'sp500 spx s&p sandp standard poors us500', XYZ100: 'nasdaq ndx nas100 nasdaq100 us100 tecnologicas', JP225: 'nikkei japon ni225', KR200: 'kospi corea', NIFTY: 'nifty india',
  EUR: 'euro eurusd eur/usd', GBP: 'libra gbpusd cable esterlina', JPY: 'yen usdjpy japon',
  '10Y': 'bono bonos tesoro treasury us10y renta fija tasa', '2Y': 'bono bonos tesoro treasury us02y renta fija tasa', '30Y': 'bono bonos tesoro treasury us30y renta fija tasa',
  TLT: 'bonos tesoro renta fija', GDX: 'mineras oro gold miners', URNM: 'uranio', BTCD: 'dominancia', SMSN: 'samsung', SKHX: 'hynix', SOFTBANK: 'softbank son',
};
const CAT_LABEL = { stock: 'Acción', index: 'Índice', commodity: 'Materia prima', forex: 'Divisa', etf: 'ETF', bond: 'Renta fija', crypto: 'Índice cripto', other: 'Otro' };

/* decimales: Hyperliquid admite hasta 5 cifras significativas y como mucho 6 - szDecimals decimales (perpetuos) */
const decOf = (px, szDec) => { const p = +px; if(!(p > 0)) return 2; return Math.max(0, Math.min(6 - (szDec || 0), 4 - Math.floor(Math.log10(p)))); };

/* ---------------- WebSocket compartido (velas y contexto de cada activo) ---------------- */
const hub = makeHub({
  url: WS, tag: 'HL', batch: 1, pingMs: 30000, ping: { method: 'ping' },
  subMsg: keys => { const [type, coin, interval] = keys[0].split('|'); return { method: 'subscribe', subscription: type === 'candle' ? { type, coin, interval } : { type, coin } }; },
  unsubMsg: k => { const [type, coin, interval] = k.split('|'); return { method: 'unsubscribe', subscription: type === 'candle' ? { type, coin, interval } : { type, coin } }; },
  keyOf: m => !m || !m.data ? null : m.channel === 'candle' ? 'candle|' + m.data.s + '|' + m.data.i : m.channel === 'activeAssetCtx' ? 'activeAssetCtx|' + m.data.coin : null,
  quiet: k => /^candle/.test(k) ? 180000 : 300000, // mercados poco liquidos (algunas acciones fuera de horario)
});
const parseC = k => ({ time: Math.floor(+k.t / 1000), open: +k.o, high: +k.h, low: +k.l, close: +k.c, volume: +k.v });

/* contexto de todos los activos de un mercado (una sola consulta para precio, apertura de 24 h, volumen, interes
   abierto y funding): se guarda 20 s para no repetir consultas */
const ctxCache = {};
function dexCtx(dex){
  const c = ctxCache[dex || ''];
  if(c && Date.now() - c.t < 20000) return c.pr;
  const pr = post(dex ? { type: 'metaAndAssetCtxs', dex } : { type: 'metaAndAssetCtxs' }).then(j => {
    const map = new Map(); (j[0].universe || []).forEach((a, i) => map.set(a.name, { meta: a, ctx: j[1][i] || {} })); return map;
  }).catch(e => { delete ctxCache[dex || '']; throw e; });
  ctxCache[dex || ''] = { t: Date.now(), pr };
  return pr;
}

function hlAdapter(cfg){
  // cfg: id, name, dex ('' = principal cripto), quote
  let symP = null, natMap = new Map();
  const listOf = async () => {
    const map = await dexCtx(cfg.dex);
    const out = [];
    map.forEach(({ meta: a, ctx }, nat) => {
      if(a.isDelisted) return;
      const tick = cfg.dex ? nat.split(':')[1] : nat;
      const sym = (cfg.dex ? tick : tick.toUpperCase() + cfg.quote).replace(/[^A-Z0-9]/gi, '').toUpperCase();
      if(!sym) return;
      const info = cfg.dex ? (CATALOG[tick] || ['other', null, null, null, 'USD', 'Contrato perpetuo']) : null;
      const s = { id: cfg.id + ':' + sym + '.P', ex: cfg.id, sym, base: cfg.dex ? tick.toUpperCase() : tick.replace(/^k/, '').toUpperCase(), quote: cfg.dex ? 'USD' : cfg.quote, market: 'perp', nat,
        prec: decOf(ctx.markPx || ctx.oraclePx, a.szDecimals), vol24: +ctx.dayNtlVlm || 0 };
      if(info){
        Object.assign(s, { cat: info[0], name: info[1], country: info[2], venue: info[3], ccy: info[4], kind: info[5], tradfi: true,
          words: WORDS[tick] || '' });
      }
      out.push(s); natMap.set(sym, s);
    });
    return out.sort((a, b) => b.vol24 - a.vol24);
  };
  const getSymbols = () => { if(!symP) symP = listOf().catch(e => { symP = null; throw e; }); return symP; };
  const nat = async sym => { if(!natMap.size){ try { await getSymbols(); } catch(e){} } const s = natMap.get(sym); return s ? s.nat : (cfg.dex ? cfg.dex + ':' + sym : sym.replace(new RegExp(cfg.quote + '$'), '')); };
  return {
    id: cfg.id, name: cfg.name, brand: 'Hyperliquid', market: 'perp', tfs: HL_TF.slice(), maxLimit: 5000,
    historyLimit: true, // solo las ultimas 5000 velas de cada temporalidad
    tradfi: !!cfg.dex, source: cfg.source,
    getSymbols,
    pageLimit: () => 5000,
    async getBars(sym, tf, endMs, limit){
      const coin = await nat(sym), ms = TF_MS[tf] || 36e5;
      const end = endMs ? endMs - 1 : Date.now() + ms;
      const start = Math.max(0, end - ms * Math.min(5000, limit || 500) - ms);
      const rows = await post({ type: 'candleSnapshot', req: { coin, interval: tf, startTime: start, endTime: end } });
      return (Array.isArray(rows) ? rows : []).map(parseC).filter(b => !endMs || b.time * 1000 < endMs).sort((a, b) => a.time - b.time);
    },
    subscribeBars(sym, tf, lastBar, onBar){
      let off = null, dead = false;
      nat(sym).then(coin => { if(!dead) off = hub.sub('candle|' + coin + '|' + tf, m => onBar(parseC(m.data))); });
      return () => { dead = true; if(off) off(); };
    },
    subscribeTickers(syms, onTick){
      const offs = []; let dead = false;
      syms.forEach(sym => nat(sym).then(coin => {
        if(dead) return;
        offs.push(hub.sub('activeAssetCtx|' + coin, m => { const c = m.data.ctx || {}; const px = +(c.midPx || c.markPx); if(px > 0) onTick({ sym, price: px, open: +c.prevDayPx }); }));
      }));
      return () => { dead = true; offs.forEach(f => f()); };
    },
    async getInfo(sym){
      const coin = await nat(sym), map = await dexCtx(cfg.dex), x = map.get(coin);
      if(!x) return null;
      const now = Date.now();
      return { mark: +x.ctx.markPx, index: +x.ctx.oraclePx, funding: +x.ctx.funding * 100, nextFunding: Math.ceil((now + 1) / 36e5) * 36e5 }; // funding cada hora
    },
    async getStats(sym){
      const coin = await nat(sym);
      const [map, day] = await Promise.all([dexCtx(cfg.dex), post({ type: 'candleSnapshot', req: { coin, interval: '1h', startTime: Date.now() - 864e5, endTime: Date.now() } }).catch(() => [])]);
      const x = map.get(coin); if(!x) throw new Error('sin datos');
      const c = x.ctx, hs = (day || []).map(parseC);
      return { last: +(c.midPx || c.markPx), open: +c.prevDayPx, high: hs.length ? Math.max(...hs.map(b => b.high)) : null, low: hs.length ? Math.min(...hs.map(b => b.low)) : null,
        vol: +c.dayBaseVlm, qvol: +c.dayNtlVlm, oi: +c.openInterest, funding: +c.funding * 100, oracle: +c.oraclePx };
    },
  };
}
const ADD = {
  HL: hlAdapter({ id: 'HL', name: 'Hyperliquid', dex: '', quote: 'USDC', source: 'Hyperliquid (perpetuos cripto en USDC)' }),
  HLX: hlAdapter({ id: 'HLX', name: 'Hyperliquid · trade.xyz', dex: 'xyz', source: 'Hyperliquid · trade.xyz (perpetuos de acciones, índices, materias primas, divisas y ETF)' }),
  HLP: hlAdapter({ id: 'HLP', name: 'Hyperliquid · Paragon', dex: 'para', source: 'Hyperliquid · Paragon (rendimientos de bonos, índices cripto y acciones)' }),
};
// van despues de Bitunix (el orden del buscador lo pidio Juan para los exchanges cripto)
Object.keys(ADD).forEach(k => { EXCHANGES[k] = ADD[k]; });
D.EX_ORDER = Object.keys(EXCHANGES);
D.CAT_LABEL = CAT_LABEL;
D.TRADFI_CATALOG = CATALOG;

/* =====================================================================================================
   PANELES DEL MULTIGRAFICO: una sola conexion y una sola consulta por activo para todos los paneles.
   Cada panel es una pagina (iframe) del mismo sitio. Si esta pagina vive dentro de otra de Grafico Pro, las
   suscripciones de velas / precios y las consultas REST (GET y POST identicos en vuelo) pasan por la pagina
   principal: dos paneles con el mismo par y temporalidad comparten el mismo WebSocket y la misma respuesta.
   ===================================================================================================== */
const shared = {
  bars: new Map(), // ex|sym|tf -> { off, fns:Set, last }
  subBars(ex, sym, tf, lastBar, onBar){
    const k = ex + '|' + sym + '|' + tf;
    let e = shared.bars.get(k);
    if(!e){
      e = { fns: new Set(), last: null, off: null };
      shared.bars.set(k, e);
      e.off = ORIG[ex].subscribeBars(sym, tf, lastBar, b => { e.last = b; e.fns.forEach(fn => { try { fn(b); } catch(err){ console.warn(err); } }); });
    }
    e.fns.add(onBar);
    return () => { e.fns.delete(onBar); if(!e.fns.size && shared.bars.get(k) === e){ shared.bars.delete(k); try { e.off && e.off(); } catch(err){} } };
  },
  tick: new Map(),
  subTickers(ex, syms, onTick){
    const offs = syms.map(sym => {
      const k = ex + '|' + sym;
      let e = shared.tick.get(k);
      if(!e){ e = { fns: new Set(), off: null }; shared.tick.set(k, e); e.off = ORIG[ex].subscribeTickers([sym], t => e.fns.forEach(fn => { try { fn(t); } catch(err){} })); }
      e.fns.add(onTick);
      return () => { e.fns.delete(onTick); if(!e.fns.size && shared.tick.get(k) === e){ shared.tick.delete(k); try { e.off && e.off(); } catch(err){} } };
    });
    return () => offs.forEach(f => f());
  },
  inflight: new Map(),
  getJSON(url, opts){
    const k = url + '|' + (opts && opts.body || '');
    const hit = shared.inflight.get(k);
    if(hit && Date.now() - hit.t < 1500) return hit.pr;
    const pr = RAW_GET(url, opts);
    shared.inflight.set(k, { t: Date.now(), pr });
    pr.catch(() => {}).finally(() => setTimeout(() => { if(shared.inflight.get(k) && shared.inflight.get(k).pr === pr) shared.inflight.delete(k); }, 1500));
    if(shared.inflight.size > 200) shared.inflight.clear();
    return pr;
  },
};
const ORIG = {};
const RAW_GET = D.getJSON;
let host = null;
try { if(window.parent !== window && window.parent.GPDatos && window.parent.GPDatos.shared && window.parent.location.origin === location.origin) host = window.parent.GPDatos.shared; } catch(e){ host = null; }
const S = host || shared;
/* suscripciones de ESTA pagina hechas en la principal: se sueltan al cerrar el panel (cambio de distribucion) */
const mine = new Set();
const track = off => { if(!host) return off; const f = () => { if(mine.delete(f)) off(); }; mine.add(f); return f; };
Object.keys(EXCHANGES).forEach(ex => {
  const a = EXCHANGES[ex];
  ORIG[ex] = { subscribeBars: a.subscribeBars.bind(a), subscribeTickers: a.subscribeTickers ? a.subscribeTickers.bind(a) : null };
  a.subscribeBars = (sym, tf, lastBar, onBar) => track(S.subBars(ex, sym, tf, lastBar, onBar));
  if(a.subscribeTickers) a.subscribeTickers = (syms, onTick) => track(S.subTickers(ex, syms, onTick));
  // la lista de pares se pide una sola vez: los paneles usan la de la principal
  if(host){ let pa = null; try { pa = window.parent.GPDatos.EXCHANGES[ex]; } catch(e){} if(pa && pa.getSymbols) a.getSymbols = () => pa.getSymbols(); }
});
const releaseAll = () => { [...mine].forEach(f => { try { f(); } catch(e){} }); };
D.releaseAll = releaseAll;
if(host) window.addEventListener('pagehide', releaseAll);
if(host){
  // las consultas REST de esta pagina tambien se juntan con las de la principal (misma respuesta en vuelo)
  D.getJSON = (url, opts) => host.getJSON(url, opts);
  // avisos de conexion de la principal (socket reabierto, canal mudo) llegan tambien aqui
  ['gp:ws-reabierto', 'gp:canal-mudo'].forEach(ev => window.parent.addEventListener(ev, e => { try { window.dispatchEvent(new CustomEvent(ev, { detail: e.detail })); } catch(err){} }));
} else D.shared = shared;
D.inPanel = !!host;
})();
