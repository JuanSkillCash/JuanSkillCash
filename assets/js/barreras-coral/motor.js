/* Barreras de Coral - MOTOR (dic-2026). Calculo puro: recibe velas CERRADAS y devuelve zonas, senales,
   operaciones (entrada / stop / TP1 / TP2) y estadisticas. No toca la pagina: lo usan el grafico y el
   Laboratorio (assets/js/barreras-coral/app.js) y las pruebas (scripts/test_barreras_coral.js, en Node).

   Como funciona (los valores por defecto son los de la captura que mando Juan):
   1. ZONAS: varias mechas (>= minWicks) que tocan el MISMO nivel (todas dentro de tol x ATR) en las ultimas
      `lookback` velas. Una mecha cuenta si mide al menos minWickPct % del rango de su vela, y dos toques cuentan
      como distintos solo si entre uno y otro el precio se alejo al menos moveAway x ATR del nivel.
      Mechas de abajo = DEMANDA (soporte, compra); mechas de arriba = OFERTA (resistencia, venta).
   2. CONFIRMACION ("salida"): en las siguientes confirmBars velas tiene que salir una vela a favor con cuerpo
      >= depBody x ATR que cierre fuera de la zona, sin pasarse de depMax x ATR (si se pasa o si el precio cierra
      al otro lado antes, la zona se descarta). Recien ahi la zona se dibuja.
   3. SENALES (solo al cierre de vela; nada se repinta):
      - reaction     : la vela que confirma la zona.
      - bounce       : el precio vuelve a la zona (despues de alejarse), la toca y cierra afuera a favor.
      - sweep        : el precio CIERRA al otro lado de la zona y la recupera en <= sweepBars velas (si solo la
                       atraviesa con la mecha y cierra afuera a favor, es un rebote).
      - breakout     : vela que rompe la zona con fuerza (brkPush x ATR mas alla, cuerpo >= brkBody %). Apagada por defecto.
      - continuation : la zona rota cambia de papel (soporte -> resistencia y al reves) y el precio la vuelve a
                       probar desde el otro lado y la rechaza.
      Una zona rota cambia de papel ("Demanda 3x -> resistencia"); si se rompe otra vez, termina.
   4. OPERACION de cada senal: entrada = cierre de la vela; stop = detras de la zona (o de la mecha que barrio)
      + stopBuf x ATR; TP1 / TP2 = tp1R / tp2R veces el riesgo. Si el stop queda a mas de maxStop x ATR, la senal
      no se da. Si en una misma vela se tocan el stop y un objetivo, se cuenta el STOP (lo conservador).
   5. ESTADISTICAS: acierto TP1 = TP1 / (TP1 + stop antes de TP1); acierto TP2 = TP2 / operaciones cerradas.
      Las operaciones abiertas no cuentan. */
(function(root){
'use strict';

const DEFAULTS = {
  // 1 - deteccion de zonas
  minWicks: 3, lookback: 60, tol: 0.25, minWickPct: 15, moveAway: 0.35, atrLen: 14,
  confirmBars: 12, depBody: 0.3, depMax: 1.5, demand: true, supply: true,
  // 2 - senales
  sigReaction: true, sigBounce: true, sigSweep: true, sigBreakout: false, sigFlip: true,
  sweepBars: 3, brkPush: 0.5, brkBody: 50, maxSigPerZone: 3, minBarsBetween: 3, trendOn: false, trendLen: 50,
  // 3 - stop y objetivos
  showLines: true, stopBuf: 0.1, maxStop: 3, tp1R: 1, tp2R: 2, beAfterTp1: false, markTp1: true,
  // 4 - estilo (solo dibujo; el motor usa maxZones y expiry)
  sigSize: 'small', zoneSize: 'tiny', maxZones: 8, expiry: 0, keepFinished: false,
  cBuy: '#00e5a0', cSell: '#ff2e63', cDone: '#787b86', cEntry: '#c0c0c0', cPanel: '#b026ff',
  zoneTransp: 82, statsPanel: true, statsPos: 'tr',
};

const KINDS = ['reaction', 'bounce', 'sweep', 'breakout', 'continuation'];

/* ATR como el de TradingView: media movil "RMA" del rango verdadero; el primer valor es el promedio simple */
function atrRma(bars, len){
  const out = new Array(bars.length).fill(null);
  let sum = 0, prev = null;
  for(let i = 0; i < bars.length; i++){
    const b = bars[i], pc = i ? bars[i - 1].close : null;
    const tr = pc == null ? b.high - b.low : Math.max(b.high - b.low, Math.abs(b.high - pc), Math.abs(b.low - pc));
    if(i < len){ sum += tr; if(i === len - 1){ prev = sum / len; out[i] = prev; } }
    else { prev = (prev * (len - 1) + tr) / len; out[i] = prev; }
  }
  return out;
}
function emaOf(bars, len){
  const out = new Array(bars.length).fill(null), k = 2 / (len + 1);
  let prev = null, sum = 0;
  for(let i = 0; i < bars.length; i++){
    const c = bars[i].close;
    if(i < len){ sum += c; if(i === len - 1){ prev = sum / len; out[i] = prev; } }
    else { prev = c * k + prev * (1 - k); out[i] = prev; }
  }
  return out;
}

/* La logica de cada zona se escribe UNA vez, para un soporte (compra). Para una resistencia se usa la vela
   "en espejo" (precios con signo cambiado: el maximo pasa a ser el minimo), asi las dos se comportan igual. */
const mirror = (b, s) => s > 0 ? b : { open: -b.open, high: -b.low, low: -b.high, close: -b.close };

function run(bars, opts){
  const o = Object.assign({}, DEFAULTS, opts || {});
  const n = bars.length;
  const atr = atrRma(bars, Math.max(1, Math.round(o.atrLen)));
  const ema = o.trendOn ? emaOf(bars, Math.max(1, Math.round(o.trendLen))) : null;
  const zones = [], active = [], pending = [], signals = [], trades = [], open = [];
  let zid = 0;

  const wickOk = (b, side) => {
    const rng = b.high - b.low; if(!(rng > 0)) return false;
    const w = side > 0 ? Math.min(b.open, b.close) - b.low : b.high - Math.max(b.open, b.close);
    return w / rng * 100 >= o.minWickPct;
  };

  /* --- 1. zona nueva: la vela i tiene mecha y, hacia atras, hay suficientes toques al mismo nivel --- */
  function detect(i, side){
    const A = atr[i]; if(!A || !wickOk(bars[i], side)) return;
    const tolA = o.tol * A, awayA = o.moveAway * A;
    // en espejo: siempre "mechas de abajo" y "alejarse = subir"
    const tip = j => side > 0 ? bars[j].low : -bars[j].high;
    const base = j => side > 0 ? Math.min(bars[j].open, bars[j].close) : -Math.max(bars[j].open, bars[j].close);
    const far = j => side > 0 ? bars[j].high : -bars[j].low;
    let lo = tip(i), hi = tip(i), lastTip = tip(i), maxFar = -Infinity, count = 1, first = i, sumTip = tip(i), sumBase = base(i);
    const from = Math.max(0, i - Math.round(o.lookback) + 1);
    for(let j = i - 1; j >= from; j--){
      const t = tip(j);
      if(t < lo - tolA) break; // el precio paso claramente mas alla del nivel: lo de antes es otra historia
      if(wickOk(bars[j], side) && Math.max(hi, t) - Math.min(lo, t) <= tolA && maxFar >= Math.max(t, lastTip) + awayA){
        count++; first = j; lo = Math.min(lo, t); hi = Math.max(hi, t); lastTip = t; maxFar = -Infinity; sumTip += t; sumBase += base(j);
        continue;
      }
      maxFar = Math.max(maxFar, far(j));
    }
    if(count < o.minWicks) return;
    // zona: del PROMEDIO de las puntas de las mechas al promedio de donde nacen (borde del cuerpo), con un alto
    // entre la mitad y el doble de la tolerancia (comparado contra la captura de Juan: BTC 2h, 3-12 dic-2026)
    const aTip = sumTip / count, aBase = sumBase / count;
    const zLo = aTip, zHi = aTip + Math.min(2 * tolA, Math.max(0.5 * tolA, aBase - aTip));
    const bot = side > 0 ? zLo : -zHi, top = side > 0 ? zHi : -zLo;
    // ya hay una zona viva del mismo tipo en ese nivel: no se repite
    const same = z => z.type === (side > 0 ? 'demand' : 'supply') && z.state !== 'finished' && z.bot <= top + tolA && z.top >= bot - tolA;
    if(pending.some(same) || active.some(same)) return;
    pending.push({ id: ++zid, type: side > 0 ? 'demand' : 'supply', side, count, bot, top, firstAt: first, formedAt: i });
  }

  /* --- 2. confirmacion de las zonas pendientes (vela de salida) --- */
  function confirm(i){
    for(let k = pending.length - 1; k >= 0; k--){
      const c = pending[k], A = atr[i];
      if(i - c.formedAt > o.confirmBars){ pending.splice(k, 1); continue; }
      const m = mirror(bars[i], c.side), bot = c.side > 0 ? c.bot : -c.top, top = c.side > 0 ? c.top : -c.bot;
      if(m.close < bot){ pending.splice(k, 1); continue; }               // rota antes de confirmarse
      if(!(m.close > m.open && m.close - m.open >= o.depBody * A && m.close > top)) continue;
      pending.splice(k, 1);
      if(m.close - top > o.depMax * A) continue;                          // salida demasiado lejos: no vale
      const z = Object.assign(c, { confirmedAt: i, startAt: i, role: c.side, flipped: false, flippedAt: null, endAt: null,
        state: 'active', sigCount: 0, lastSig: -1e9, armed: false, sweep: null });
      zones.push(z); active.push(z);
      if(o.sigReaction) signal(z, i, z.role, 'reaction', null);
      trim(z.role, i);
    }
  }

  /* maximo de zonas vivas por lado (soporte / resistencia): se termina la mas vieja */
  function trim(role, i){
    const mine = active.filter(z => z.role === role);
    while(mine.length > Math.max(1, o.maxZones)) finish(mine.shift(), i);
  }
  function finish(z, i){
    z.state = 'finished'; z.endAt = i;
    const k = active.indexOf(z); if(k >= 0) active.splice(k, 1);
  }

  /* --- 3. senal + su operacion --- */
  function signal(z, i, dir, kind, extreme){
    if(i - z.lastSig < o.minBarsBetween) return false;
    if((kind === 'bounce' || kind === 'continuation') && z.sigCount >= o.maxSigPerZone) return false;
    const b = bars[i], A = atr[i];
    if(ema && ema[i] != null && (dir > 0 ? !(b.close > ema[i]) : !(b.close < ema[i]))) return false;
    const entry = b.close;
    const stop = dir > 0 ? Math.min(z.bot, b.low, extreme == null ? Infinity : extreme) - o.stopBuf * A
      : Math.max(z.top, b.high, extreme == null ? -Infinity : extreme) + o.stopBuf * A;
    const risk = dir > 0 ? entry - stop : stop - entry;
    if(!(risk > 0)) return false;
    if(o.maxStop > 0 && risk > o.maxStop * A) return false;
    z.lastSig = i;
    if(kind === 'bounce' || kind === 'continuation') z.sigCount++;
    const s = { i, time: b.time, dir, kind, zone: z.id, entry, stop, tp1: entry + dir * o.tp1R * risk, tp2: entry + dir * o.tp2R * risk, risk };
    signals.push(s);
    const t = { sig: s, i, dir, entry, stop, curStop: stop, tp1: s.tp1, tp2: s.tp2, tp1At: null, endAt: null, outcome: null };
    s.trade = t; trades.push(t); open.push(t);
    return true;
  }

  /* --- 4. lo que hace cada zona viva con la vela i --- */
  function breakZone(z, i, strong){
    const b = bars[i];
    if(strong && o.sigBreakout) signal(z, i, -z.role, 'breakout', z.role > 0 ? b.high : b.low);
    if(!z.flipped){
      z.flipped = true; z.flippedAt = i; z.startAt = i; z.role = -z.role; z.sigCount = 0; z.armed = false; z.sweep = null;
      trim(z.role, i);
    } else finish(z, i);
  }
  function step(z, i){
    const A = atr[i], s = z.role, m = mirror(bars[i], s);
    const bot = s > 0 ? z.bot : -z.top, top = s > 0 ? z.top : -z.bot;
    if(o.expiry > 0 && i - z.startAt > o.expiry){ finish(z, i); return; }
    const rng = m.high - m.low;
    const strong = m.close < m.open && rng > 0 && (m.open - m.close) / rng * 100 >= o.brkBody && bot - m.close >= o.brkPush * A;
    const extremeOf = v => s > 0 ? v : -v; // mecha mas profunda, de vuelta a precio real
    if(z.sweep){
      z.sweep.ext = Math.min(z.sweep.ext, m.low);
      if(strong){ breakZone(z, i, true); return; }
      if(m.close > bot){
        const ext = extremeOf(z.sweep.ext); z.sweep = null;
        if(o.sigSweep) signal(z, i, s, 'sweep', ext);
        return;
      }
      if(i - z.sweep.s >= o.sweepBars) breakZone(z, i, false);
      return;
    }
    if(m.close < bot){
      if(strong){ breakZone(z, i, true); return; }
      if(o.sweepBars <= 0){ breakZone(z, i, false); return; }
      z.sweep = { s: i, ext: m.low };
      return;
    }
    // toca la zona (aunque la mecha la atraviese) y cierra afuera a favor = rebote; el stop va detras de la mecha
    if(z.armed && m.low <= top && m.close > top){
      const kind = z.flipped ? 'continuation' : 'bounce';
      if(z.flipped ? o.sigFlip : o.sigBounce){ if(signal(z, i, s, kind, m.low < bot ? extremeOf(m.low) : null)) z.armed = false; }
      return;
    }
    if(m.low > top && m.high >= top + o.moveAway * A) z.armed = true;
  }

  /* --- 5. seguimiento de las operaciones abiertas --- */
  function track(i){
    const b = bars[i];
    for(let k = open.length - 1; k >= 0; k--){
      const t = open[k]; if(t.i >= i) continue;
      const hitStop = t.dir > 0 ? b.low <= t.curStop : b.high >= t.curStop;
      if(hitStop){ t.outcome = t.tp1At != null ? 'stopAfter' : 'stopBefore'; t.endAt = i; t.exit = t.curStop; open.splice(k, 1); continue; }
      const reach = p => t.dir > 0 ? b.high >= p : b.low <= p;
      if(t.tp1At == null && reach(t.tp1)){ t.tp1At = i; }
      if(t.tp1At != null && reach(t.tp2)){ t.outcome = 'tp2'; t.endAt = i; t.exit = t.tp2; open.splice(k, 1); continue; }
      if(t.tp1At === i && o.beAfterTp1) t.curStop = t.entry; // desde la vela siguiente
    }
  }

  for(let i = 0; i < n; i++){
    track(i);
    if(atr[i] == null) continue;
    active.slice().forEach(z => { if(z.state !== 'finished' && i > z.startAt) step(z, i); });
    if(o.demand) detect(i, 1);
    if(o.supply) detect(i, -1);
    confirm(i);
  }
  return { opts: o, zones, signals, trades, stats: statsOf(trades), atr, ema };
}

function statsOf(trades, filter){
  const st = { signals: 0, tp1: 0, tp2: 0, stopBefore: 0, stopAfter: 0, open: 0, tp1Rate: null, tp2Rate: null };
  trades.forEach(t => {
    if(filter && !filter(t)) return;
    st.signals++;
    if(!t.outcome){ st.open++; return; }
    if(t.outcome === 'tp2'){ st.tp1++; st.tp2++; }
    else if(t.outcome === 'stopAfter'){ st.tp1++; st.stopAfter++; }
    else st.stopBefore++;
  });
  const closed = st.tp2 + st.stopBefore + st.stopAfter;
  if(st.tp1 + st.stopBefore > 0) st.tp1Rate = st.tp1 / (st.tp1 + st.stopBefore);
  if(closed > 0) st.tp2Rate = st.tp2 / closed;
  st.closed = closed;
  return st;
}

/* Resultado esperado en R (riesgo = 1) segun como se cierre la operacion, solo con operaciones cerradas:
   - todo en TP1: gana tp1R si toco TP1, pierde 1 si se fue al stop antes.
   - todo en TP2: gana tp2R si llego, pierde 1 si no (con "stop a la entrada tras TP1" esa perdida es 0).
   - mitad y mitad: la mitad en TP1 y el resto sigue hasta TP2 o su stop. */
function expectancy(trades, o, filter){
  o = Object.assign({}, DEFAULTS, o || {});
  let n = 0, r1 = 0, r2 = 0, rh = 0;
  trades.forEach(t => {
    if(filter && !filter(t)) return;
    if(!t.outcome) return;
    n++;
    const lossAfter = o.beAfterTp1 ? 0 : -1;
    if(t.outcome === 'stopBefore'){ r1 -= 1; r2 -= 1; rh -= 1; }
    else if(t.outcome === 'stopAfter'){ r1 += o.tp1R; r2 += lossAfter; rh += (o.tp1R + lossAfter) / 2; }
    else { r1 += o.tp1R; r2 += o.tp2R; rh += (o.tp1R + o.tp2R) / 2; }
  });
  return n ? { n, tp1: r1 / n, tp2: r2 / n, half: rh / n } : { n: 0, tp1: null, tp2: null, half: null };
}

const api = { DEFAULTS, KINDS, run, statsOf, expectancy, atrRma, emaOf };
if(typeof module === 'object' && module.exports) module.exports = api;
else root.BCMotor = api;
})(typeof window !== 'undefined' ? window : globalThis);
