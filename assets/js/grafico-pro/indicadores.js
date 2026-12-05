/* Grafico Pro - INDICADORES (dic-2026). Calculo propio en JS puro, sin limite de cantidad.
   Cada definicion: { name, pane:'main'|'own', params:[{key,label,def,min,max,step}],
     plots:[{key, type:'line'|'histogram', color, width?}], levels?:[valores],
     calc(bars, p) -> { <plotKey>: [{time, value, color?}], ... } }
   Para agregar uno nuevo basta con sumarlo a DEFS: el menu, la leyenda y la ventana de ajustes
   salen solos de esta descripcion. */
(function(){
'use strict';

function sma(values, n){
  const out = new Array(values.length).fill(null);
  let sum = 0;
  for(let i = 0; i < values.length; i++){
    sum += values[i];
    if(i >= n) sum -= values[i - n];
    if(i >= n - 1) out[i] = sum / n;
  }
  return out;
}
function ema(values, n){
  const out = new Array(values.length).fill(null);
  const k = 2 / (n + 1);
  let prev = null, sum = 0;
  for(let i = 0; i < values.length; i++){
    const v = values[i];
    if(prev == null){ // semilla = SMA de los primeros n valores
      sum += v;
      if(i === n - 1){ prev = sum / n; out[i] = prev; }
      continue;
    }
    prev = v * k + prev * (1 - k);
    out[i] = prev;
  }
  return out;
}
/* EMA que tolera nulls al principio (para la senal del MACD) */
function emaSparse(values, n){
  const firstIdx = values.findIndex(v => v != null);
  if(firstIdx < 0) return values.map(() => null);
  const tail = ema(values.slice(firstIdx), n);
  return values.slice(0, firstIdx).map(() => null).concat(tail);
}
function rma(values, n){ // media de Wilder (RSI, ATR)
  const out = new Array(values.length).fill(null);
  let prev = null, sum = 0;
  for(let i = 0; i < values.length; i++){
    if(prev == null){
      sum += values[i];
      if(i === n - 1){ prev = sum / n; out[i] = prev; }
      continue;
    }
    prev = (prev * (n - 1) + values[i]) / n;
    out[i] = prev;
  }
  return out;
}
function stdev(values, n, means){
  return values.map((_, i) => {
    if(means[i] == null) return null;
    let s = 0;
    for(let j = i - n + 1; j <= i; j++) s += (values[j] - means[i]) ** 2;
    return Math.sqrt(s / n);
  });
}
function src(bars, kind){
  switch(kind){
    case 'hl2': return bars.map(b => (b.high + b.low) / 2);
    case 'hlc3': return bars.map(b => (b.high + b.low + b.close) / 3);
    default: return bars.map(b => b.close);
  }
}
function toSeries(bars, values){
  const out = [];
  for(let i = 0; i < bars.length; i++) if(values[i] != null && isFinite(values[i])) out.push({ time: bars[i].time, value: values[i] });
  return out;
}

const UP = '#26a69a', DOWN = '#ef5350';

const DEFS = {
  sma: {
    name: 'Media móvil simple (SMA)', short: 'SMA', pane: 'main',
    params: [{ key: 'length', label: 'Periodo', def: 20, min: 1, max: 500 }],
    plots: [{ key: 'v', type: 'line', color: '#f5c542', width: 2 }],
    calc: (bars, p) => ({ v: toSeries(bars, sma(src(bars), p.length)) }),
  },
  ema: {
    name: 'Media móvil exponencial (EMA)', short: 'EMA', pane: 'main',
    params: [{ key: 'length', label: 'Periodo', def: 21, min: 1, max: 500 }],
    plots: [{ key: 'v', type: 'line', color: '#5b8def', width: 2 }],
    calc: (bars, p) => ({ v: toSeries(bars, ema(src(bars), p.length)) }),
  },
  bb: {
    name: 'Bandas de Bollinger', short: 'BB', pane: 'main',
    params: [{ key: 'length', label: 'Periodo', def: 20, min: 2, max: 500 }, { key: 'mult', label: 'Desviaciones', def: 2, min: 0.5, max: 5, step: 0.1 }],
    plots: [{ key: 'mid', type: 'line', color: '#f39c4a', width: 1 }, { key: 'up', type: 'line', color: '#4aa8f3', width: 1 }, { key: 'lo', type: 'line', color: '#4aa8f3', width: 1 }],
    calc(bars, p){
      const c = src(bars), m = sma(c, p.length), sd = stdev(c, p.length, m);
      return {
        mid: toSeries(bars, m),
        up: toSeries(bars, m.map((v, i) => v == null ? null : v + p.mult * sd[i])),
        lo: toSeries(bars, m.map((v, i) => v == null ? null : v - p.mult * sd[i])),
      };
    },
  },
  vwap: {
    name: 'VWAP (se reinicia cada día UTC)', short: 'VWAP', pane: 'main',
    params: [],
    plots: [{ key: 'v', type: 'line', color: '#c77dff', width: 2 }],
    calc(bars){
      let day = null, pv = 0, vol = 0;
      const vals = bars.map(b => {
        const d = Math.floor(b.time / 86400);
        if(d !== day){ day = d; pv = 0; vol = 0; }
        const tp = (b.high + b.low + b.close) / 3;
        pv += tp * b.volume; vol += b.volume;
        return vol > 0 ? pv / vol : tp;
      });
      return { v: toSeries(bars, vals) };
    },
  },
  rsi: {
    name: 'RSI (fuerza relativa)', short: 'RSI', pane: 'own',
    params: [{ key: 'length', label: 'Periodo', def: 14, min: 2, max: 200 }],
    plots: [{ key: 'v', type: 'line', color: '#b388ff', width: 2 }],
    levels: [70, 30],
    calc(bars, p){
      const c = src(bars);
      const gains = c.map((v, i) => i ? Math.max(0, v - c[i - 1]) : 0).slice(1);
      const losses = c.map((v, i) => i ? Math.max(0, c[i - 1] - v) : 0).slice(1);
      const ag = rma(gains, p.length), al = rma(losses, p.length);
      const vals = [null].concat(ag.map((g, i) => g == null ? null : (al[i] === 0 ? 100 : 100 - 100 / (1 + g / al[i]))));
      return { v: toSeries(bars, vals) };
    },
  },
  macd: {
    name: 'MACD', short: 'MACD', pane: 'own',
    params: [{ key: 'fast', label: 'Rápida', def: 12, min: 1, max: 200 }, { key: 'slow', label: 'Lenta', def: 26, min: 2, max: 400 }, { key: 'signal', label: 'Señal', def: 9, min: 1, max: 100 }],
    plots: [{ key: 'hist', type: 'histogram', color: UP }, { key: 'macd', type: 'line', color: '#2962ff', width: 2 }, { key: 'sig', type: 'line', color: '#ff6d00', width: 2 }],
    calc(bars, p){
      const c = src(bars), f = ema(c, p.fast), s = ema(c, p.slow);
      const m = c.map((_, i) => f[i] == null || s[i] == null ? null : f[i] - s[i]);
      const sig = emaSparse(m, p.signal);
      const h = m.map((v, i) => v == null || sig[i] == null ? null : v - sig[i]);
      const hist = [];
      for(let i = 0; i < bars.length; i++){
        if(h[i] == null) continue;
        const prev = h[i - 1];
        const color = h[i] >= 0 ? (prev != null && h[i] < prev ? '#26a69a88' : UP) : (prev != null && h[i] > prev ? '#ef535088' : DOWN);
        hist.push({ time: bars[i].time, value: h[i], color });
      }
      return { hist, macd: toSeries(bars, m), sig: toSeries(bars, sig) };
    },
  },
  atr: {
    name: 'ATR (rango verdadero medio)', short: 'ATR', pane: 'own',
    params: [{ key: 'length', label: 'Periodo', def: 14, min: 1, max: 200 }],
    plots: [{ key: 'v', type: 'line', color: '#ef5350', width: 2 }],
    calc(bars, p){
      const tr = bars.map((b, i) => i ? Math.max(b.high - b.low, Math.abs(b.high - bars[i - 1].close), Math.abs(b.low - bars[i - 1].close)) : b.high - b.low);
      return { v: toSeries(bars, rma(tr, p.length)) };
    },
  },
  stoch: {
    name: 'Estocástico', short: 'Stoch', pane: 'own',
    params: [{ key: 'k', label: '%K', def: 14, min: 1, max: 200 }, { key: 'smooth', label: 'Suavizado K', def: 3, min: 1, max: 50 }, { key: 'd', label: '%D', def: 3, min: 1, max: 50 }],
    plots: [{ key: 'k', type: 'line', color: '#2962ff', width: 2 }, { key: 'd', type: 'line', color: '#ff6d00', width: 1 }],
    levels: [80, 20],
    calc(bars, p){
      const raw = bars.map((b, i) => {
        if(i < p.k - 1) return null;
        let hi = -Infinity, lo = Infinity;
        for(let j = i - p.k + 1; j <= i; j++){ hi = Math.max(hi, bars[j].high); lo = Math.min(lo, bars[j].low); }
        return hi === lo ? 50 : (b.close - lo) / (hi - lo) * 100;
      });
      const smaSparse = (vals, n) => {
        const f = vals.findIndex(v => v != null);
        if(f < 0) return vals;
        return vals.slice(0, f).concat(sma(vals.slice(f), n));
      };
      const k = smaSparse(raw, p.smooth), d = smaSparse(k, p.d);
      return { k: toSeries(bars, k), d: toSeries(bars, d) };
    },
  },
};

window.GPIndicadores = { DEFS, UP, DOWN };
})();
