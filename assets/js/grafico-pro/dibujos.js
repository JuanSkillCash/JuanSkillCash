/* Grafico Pro - DIBUJOS (dic-2026). Herramientas propias (no un paquete externo: los que hay para
   Lightweight Charts v5 son de una sola persona, version 0.x y sin licencia confirmada).
   Se dibujan con una "primitiva" de Lightweight Charts pegada a la serie principal, asi se mueven y
   escalan solas con el grafico. Cada dibujo guarda sus puntos en TIEMPO (seg UTC) + PRECIO, no en
   pixeles: siguen en su lugar al cambiar de temporalidad o de zoom.
   Tipos: trend (linea), ray (rayo), hline (horizontal), rect (rectangulo), fib (retroceso de
   Fibonacci), fibext (extension de Fibonacci basada en tendencia, 3 puntos), regression (tendencia
   de regresion lineal con canal de +-2 desviaciones), long / short (posicion con riesgo/beneficio), text (texto), measure (medir, temporal).

   Uso: const d = GPDibujos.create({ chart, series, container, getBars, tfSec, fmt, onChange, onToolDone })
        d.setTool('trend') | d.setDrawings([...]) | d.deleteSelected() | d.clear() */
(function(){
'use strict';

const COLOR = '#5b8def';
const FIB_LEVELS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
const FIB_COLORS = ['#787b86', '#f23645', '#ff9800', '#4caf50', '#089981', '#00bcd4', '#787b86'];
const EXT_LEVELS = [0, 0.382, 0.5, 0.618, 1, 1.272, 1.618, 2, 2.618];
const EXT_COLORS = ['#787b86', '#ff9800', '#4caf50', '#089981', '#5b8def', '#00bcd4', '#f23645', '#9c27b0', '#e91e63'];
const POINTS_NEEDED = { trend: 2, ray: 2, hline: 1, rect: 2, fib: 2, fibext: 3, regression: 2, long: 2, short: 2, text: 1, measure: 2,
  // dic-2026: el resto de la barra de TradingView. 'multi' = varios toques (se termina con doble toque o el boton
  // Terminar); 'free' = a mano alzada (arrastrar)
  vline: 1, hray: 1, forecast: 2, barpattern: 2, ghost: 'multi', sector: 3, avwap: 1, fixedvp: 2, anchoredvp: 1,
  pricerange: 2, daterange: 2, datepricerange: 2, brush: 'free', highlighter: 'free', arrowmarker: 2, arrow: 2,
  arrowup: 1, arrowdown: 1, rotrect: 3, path: 'multi', circle: 2, ellipse: 2, polyline: 'multi', triangle: 3, arc: 3,
  curve: 3, dcurve: 3 };
const TOOL_NAMES = { trend: 'Línea de tendencia', ray: 'Rayo', hline: 'Línea horizontal', rect: 'Rectángulo',
  fib: 'Retroceso de Fibonacci', fibext: 'Extensión de Fibonacci (3 clics: inicio, fin del impulso, fin del retroceso)',
  regression: 'Tendencia de regresión', vline: 'Línea vertical', hray: 'Rayo horizontal',
  forecast: 'Previsión de la posición', barpattern: 'Patrón de barras', ghost: 'Ghost feed', sector: 'Sector',
  avwap: 'VWAP anclado', fixedvp: 'Perfil de volumen de rango fijo', anchoredvp: 'Perfil de volumen anclado',
  pricerange: 'Rango de precios', daterange: 'Rango de fechas', datepricerange: 'Rango de fecha y precio',
  brush: 'Pincel', highlighter: 'Resaltador', arrowmarker: 'Marcador de flecha', arrow: 'Flecha',
  arrowup: 'Marca de flecha hacia arriba', arrowdown: 'Marca de flecha hacia abajo', rotrect: 'Rectángulo rotado',
  path: 'Ruta', circle: 'Círculo', ellipse: 'Elipse', polyline: 'Polilínea', triangle: 'Triángulo', arc: 'Arco',
  curve: 'Curva', dcurve: 'Doble curva', long: 'Posición larga', short: 'Posición corta', text: 'Texto', measure: 'Medir' };

function distToSeg(px, py, x1, y1, x2, y2){
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function uid(){ return Math.random().toString(36).slice(2, 10); }

function create(opts){
  const { chart, container } = opts;
  let series = opts.series;
  let drawings = [];
  let selectedId = null;
  let tool = 'cursor';
  let placing = null;   // dibujo en construccion
  let measure = null;   // medicion temporal
  let drag = null;      // {id, handle:-1 (todo)|n, startX, startY, orig}
  let requestUpdate = () => {};

  /* ---------- tiempo <-> x (via indice "logico" de vela, permite el espacio futuro) ---------- */
  function timeToLogical(t){
    const bars = opts.getBars();
    if(!bars.length) return null;
    const step = opts.tfSec();
    if(t <= bars[0].time) return (t - bars[0].time) / step;
    const last = bars.length - 1;
    if(t >= bars[last].time) return last + (t - bars[last].time) / step;
    let lo = 0, hi = last;
    while(hi - lo > 1){ const mid = (lo + hi) >> 1; if(bars[mid].time <= t) lo = mid; else hi = mid; }
    return lo + (t - bars[lo].time) / (bars[hi].time - bars[lo].time);
  }
  function timeToX(t){
    const l = timeToLogical(t);
    return l == null ? null : chart.timeScale().logicalToCoordinate(l);
  }
  function xToTime(x){
    const bars = opts.getBars();
    const l = chart.timeScale().coordinateToLogical(x);
    if(l == null || !bars.length) return null;
    const step = opts.tfSec(), last = bars.length - 1;
    const i = Math.round(l); // se pega a la vela mas cercana (como TradingView)
    if(i < 0) return bars[0].time + i * step;
    if(i > last) return bars[last].time + (i - last) * step;
    return bars[i].time;
  }
  const yOf = p => series.priceToCoordinate(p);
  const pOf = y => series.coordinateToPrice(y);

  /* ---------- geometria en pantalla de cada dibujo ---------- */
  function screenPts(d){ return d.points.map(pt => ({ x: timeToX(pt.t), y: yOf(pt.p) })); }

  /* ---------- herramientas nuevas (dic-2026): geometria en pixeles ---------- */
  const CUP = '#b7d8e7', CDN = '#3e5e8d';
  const barsNow = () => opts.getBars();
  function idxAtOrAfter(t){ const b = barsNow(); let lo = 0, hi = b.length - 1, r = -1; while(lo <= hi){ const m = (lo + hi) >> 1; if(b[m].time >= t){ r = m; hi = m - 1; } else lo = m + 1; } return r; }
  function idxAtOrBefore(t){ const b = barsNow(); let lo = 0, hi = b.length - 1, r = -1; while(lo <= hi){ const m = (lo + hi) >> 1; if(b[m].time <= t){ r = m; lo = m + 1; } else hi = m - 1; } return r; }
  function barW(){ const o = chart.timeScale().options(); return Math.max(1, (o.barSpacing || 6) * 0.65); }
  const qpt = (a, c, b, t) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });
  const cpt = (a, c1, c2, b, t) => { const u = 1 - t; return { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y }; };
  function sample(fn, n){ const out = []; for(let i = 0; i <= n; i++) out.push(fn(i / n)); return out; }
  /* control de la curva para que pase por el tercer punto */
  const ctrlThrough = (a, b, m) => ({ x: 2 * m.x - (a.x + b.x) / 2, y: 2 * m.y - (a.y + b.y) / 2 });
  function rotCorners(s){
    const [a, b, c] = s, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, h = c ? (c.x - a.x) * nx + (c.y - a.y) * ny : 0;
    return [a, b, { x: b.x + nx * h, y: b.y + ny * h }, { x: a.x + nx * h, y: a.y + ny * h }];
  }
  /* contorno de cada figura nueva: {pts, closed, fill} para dibujar y para "tocarla" */
  function outline(d, s){
    switch(d.type){
      case 'path': case 'ghost': case 'brush': case 'highlighter': return { pts: s, closed: false };
      case 'polyline': return { pts: s, closed: s.length > 2, fill: s.length > 2 };
      case 'triangle': return { pts: s, closed: true, fill: s.length > 2 };
      case 'rotrect': return { pts: rotCorners(s), closed: true, fill: true };
      case 'circle': { const r = Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y); return { pts: sample(t => ({ x: s[0].x + r * Math.cos(t * 2 * Math.PI), y: s[0].y + r * Math.sin(t * 2 * Math.PI) }), 48), closed: true, fill: true }; }
      case 'ellipse': { const cx = (s[0].x + s[1].x) / 2, cy = (s[0].y + s[1].y) / 2, rx = Math.abs(s[1].x - s[0].x) / 2, ry = Math.abs(s[1].y - s[0].y) / 2;
        return { pts: sample(t => ({ x: cx + rx * Math.cos(t * 2 * Math.PI), y: cy + ry * Math.sin(t * 2 * Math.PI) }), 48), closed: true, fill: true }; }
      case 'arc': case 'curve': { if(s.length < 3) return { pts: s, closed: false };
        const c = ctrlThrough(s[0], s[1], s[2]); return { pts: sample(t => qpt(s[0], c, s[1], t), 32), closed: d.type === 'arc', fill: d.type === 'arc' }; }
      case 'dcurve': { if(s.length < 3) return { pts: s, closed: false };
        const c2 = { x: s[0].x + s[1].x - s[2].x, y: s[0].y + s[1].y - s[2].y }; return { pts: sample(t => cpt(s[0], s[2], c2, s[1], t), 40), closed: false }; }
      case 'sector': { if(s.length < 3) return { pts: s, closed: false };
        const r = Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y), a1 = Math.atan2(s[1].y - s[0].y, s[1].x - s[0].x);
        let a2 = Math.atan2(s[2].y - s[0].y, s[2].x - s[0].x), da = a2 - a1;
        while(da > Math.PI) da -= 2 * Math.PI; while(da < -Math.PI) da += 2 * Math.PI;
        return { pts: [s[0]].concat(sample(t => ({ x: s[0].x + r * Math.cos(a1 + da * t), y: s[0].y + r * Math.sin(a1 + da * t) }), 32)), closed: true, fill: true }; }
      case 'arrow': case 'arrowmarker': case 'forecast': return { pts: [s[0], s[1]], closed: false };
    }
    return null;
  }
  function segHit(pts, closed, x, y, tol){
    for(let i = 0; i < pts.length - 1; i++) if(distToSeg(x, y, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y) <= tol) return true;
    if(closed && pts.length > 2) return distToSeg(x, y, pts[pts.length - 1].x, pts[pts.length - 1].y, pts[0].x, pts[0].y) <= tol;
    return false;
  }
  function inPoly(pts, x, y){
    let inside = false;
    for(let i = 0, j = pts.length - 1; i < pts.length; j = i++){
      const a = pts[i], b = pts[j];
      if((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
    }
    return inside;
  }
  function arrowHead(c, from, to, size){
    const ang = Math.atan2(to.y - from.y, to.x - from.x);
    c.beginPath(); c.moveTo(to.x, to.y);
    c.lineTo(to.x - size * Math.cos(ang - 0.45), to.y - size * Math.sin(ang - 0.45));
    c.lineTo(to.x - size * Math.cos(ang + 0.45), to.y - size * Math.sin(ang + 0.45));
    c.closePath(); c.fill();
  }
  function fmtDur(sec){
    const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60);
    return (d ? d + 'd ' : '') + (h ? h + 'h ' : '') + (!d && m ? m + 'm' : '') || '0m';
  }
  function fmtVolS(v){ return v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : v.toFixed(0); }
  /* velas "fantasma" a lo largo de los puntos (ghost feed) */
  function ghostBars(d){
    const step = opts.tfSec(), pts = d.points.slice().sort((a, b) => a.t - b.t), out = [];
    for(let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round((b.t - a.t) / step));
      let prev = out.length ? out[out.length - 1].c : a.p;
      for(let k = 1; k <= n; k++){
        const base = a.p + (b.p - a.p) * k / n;
        const wob = Math.sin((a.t + k * step) / step * 1.7) * Math.abs(b.p - a.p) / n * 0.8;
        const cl = k === n ? b.p : base + wob;
        const span = Math.abs(cl - prev) * 0.35 + Math.abs(a.p) * 0.0008;
        out.push({ t: a.t + k * step, o: prev, c: cl, h: Math.max(prev, cl) + span * 0.6, l: Math.min(prev, cl) - span * 0.6 });
        prev = cl;
      }
    }
    return out;
  }
  function patternBars(d){
    if(!d.pattern) return [];
    const a = d.points[0], step = opts.tfSec();
    return d.pattern.map((r, i) => ({ t: a.t + i * step, o: a.p + r[0], h: a.p + r[1], l: a.p + r[2], c: a.p + r[3] }));
  }
  function drawCandles(c, list, alpha){
    const w = barW();
    list.forEach(b => {
      const x = timeToX(b.t), yo = yOf(b.o), yc = yOf(b.c), yh = yOf(b.h), yl = yOf(b.l);
      if([x, yo, yc, yh, yl].some(v => v == null)) return;
      const col = b.c >= b.o ? CUP : CDN;
      c.globalAlpha = alpha; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1;
      c.beginPath(); c.moveTo(x, yh); c.lineTo(x, yl); c.stroke();
      c.fillRect(x - w / 2, Math.min(yo, yc), w, Math.max(1, Math.abs(yc - yo)));
      c.globalAlpha = 1;
    });
  }
  function vpDraw(c, d, i0, i1, xa, xb){
    const VP = window.GPIndicadores && window.GPIndicadores.volumeProfile;
    if(!VP) return;
    const vp = VP(barsNow(), i0, i1, { rows: 40, vaPct: 70 });
    if(!vp || !vp.max) return;
    const W = Math.max(20, (xb - xa)) * 0.7;
    for(let r = 0; r < vp.n; r++){
      const tot = vp.up[r] + vp.dn[r]; if(!tot) continue;
      const y1 = yOf(vp.lo + (r + 1) * vp.step), y0 = yOf(vp.lo + r * vp.step);
      if(y1 == null || y0 == null) continue;
      const top = Math.min(y0, y1) + 0.5, h = Math.max(1, Math.abs(y0 - y1) - 1);
      const a = r >= vp.vaLo && r <= vp.vaHi ? 0.6 : 0.28;
      const wu = vp.up[r] / vp.max * W, wd = vp.dn[r] / vp.max * W;
      c.globalAlpha = a; c.fillStyle = CUP; c.fillRect(xa, top, wu, h); c.fillStyle = CDN; c.fillRect(xa + wu, top, wd, h); c.globalAlpha = 1;
    }
    const yp = yOf(vp.lo + (vp.poc + 0.5) * vp.step);
    if(yp != null){ c.strokeStyle = '#f5c542'; c.lineWidth = 1; c.beginPath(); c.moveTo(xa, yp); c.lineTo(Math.max(xb, xa + W), yp); c.stroke(); }
    const yt = yOf(vp.lo + vp.n * vp.step), yb2 = yOf(vp.lo);
    if(yt != null && yb2 != null){ c.strokeStyle = '#787b8666'; c.setLineDash([3, 3]); c.strokeRect(xa, yt, Math.max(xb, xa + W) - xa, yb2 - yt); c.setLineDash([]); }
  }
  function drawExtra(c, d, s, W, H, color, selected){
    const fill = color + '26';
    switch(d.type){
      case 'vline': c.beginPath(); c.moveTo(s[0].x, 0); c.lineTo(s[0].x, H); c.stroke(); return true;
      case 'hray': c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(W, s[0].y); c.stroke();
        label(c, opts.fmt(d.points[0].p), W - 4, s[0].y - 12, color, '#fff', 'right'); return true;
      case 'forecast': {
        const [a, b] = d.points, up = b.p >= a.p;
        c.strokeStyle = '#5b8def'; c.fillStyle = '#5b8def';
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); arrowHead(c, s[0], s[1], 11);
        c.setLineDash([3, 3]); c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[0].y); c.stroke(); c.setLineDash([]);
        const bars = barsNow(), last = bars.length ? bars[bars.length - 1].time : 0;
        let status = 'En curso', bg = '#2a2e39';
        if(d.points.length === 2 && bars.length){
          const i0 = idxAtOrAfter(Math.min(a.t, b.t)), i1 = idxAtOrBefore(Math.max(a.t, b.t));
          let hit = false;
          for(let i = Math.max(0, i0); i >= 0 && i <= i1; i++){ const k = bars[i]; if(up ? k.high >= b.p : k.low <= b.p){ hit = true; break; } }
          if(hit){ status = 'Éxito ✓'; bg = '#089981'; } else if(last >= b.t){ status = 'Falló ✗'; bg = '#f23645'; }
        }
        const nb = Math.round((b.t - a.t) / opts.tfSec());
        label(c, (up ? '+' : '') + opts.fmt(b.p - a.p) + ' (' + fmtPct(pct(a.p, b.p)) + ') · ' + nb + ' velas', s[1].x, s[1].y + (up ? -14 : 14), '#5b8def', '#fff', 'center');
        label(c, status, s[1].x, s[1].y + (up ? -34 : 34), bg, '#fff', 'center');
        return true;
      }
      case 'barpattern': {
        if(!d.pattern){ // eligiendo las velas: rectangulo de seleccion
          const x = Math.min(s[0].x, s[1].x), w = Math.abs(s[1].x - s[0].x);
          c.fillStyle = fill; c.fillRect(x, 0, w, H); return true;
        }
        drawCandles(c, patternBars(d), 0.6);
        if(selected){ const pb = patternBars(d), xa = timeToX(pb[0].t), xb = timeToX(pb[pb.length - 1].t);
          const hi = Math.max(...pb.map(b => b.h)), lo = Math.min(...pb.map(b => b.l));
          if(xa != null && xb != null){ c.setLineDash([3, 3]); c.strokeRect(xa - 6, yOf(hi) - 4, xb - xa + 12, yOf(lo) - yOf(hi) + 8); c.setLineDash([]); } }
        return true;
      }
      case 'ghost': {
        c.globalAlpha = 0.35; c.setLineDash([3, 3]); c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
        drawCandles(c, ghostBars(d), 0.55); return true;
      }
      case 'avwap': {
        // como el "VWAP anclado" de TradingView: linea VWAP + banda de 1 desviacion estandar
        const bars = barsNow(), i0 = idxAtOrAfter(d.points[0].t);
        if(i0 < 0) return true;
        let pv = 0, vv = 0, pv2 = 0;
        const pts = [];
        for(let i = i0; i < bars.length; i++){
          const b = bars[i], tp = (b.high + b.low + b.close) / 3, vol = b.volume || 0;
          pv += tp * vol; vv += vol; pv2 += tp * tp * vol;
          const v = vv ? pv / vv : tp, sd = vv ? Math.sqrt(Math.max(0, pv2 / vv - v * v)) : 0;
          const x = timeToX(b.time), y = yOf(v), yu = yOf(v + sd), yd = yOf(v - sd);
          if(x == null || y == null || yu == null || yd == null) continue;
          pts.push({ x, y, yu, yd, v });
        }
        if(!pts.length) return true;
        c.fillStyle = 'rgba(76,175,80,0.08)'; c.beginPath();
        pts.forEach((q, k) => k ? c.lineTo(q.x, q.yu) : c.moveTo(q.x, q.yu));
        for(let k = pts.length - 1; k >= 0; k--) c.lineTo(pts[k].x, pts[k].yd);
        c.closePath(); c.fill();
        const line = (key, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach((q, k) => k ? c.lineTo(q.x, q[key]) : c.moveTo(q.x, q[key])); c.stroke(); };
        line('yu', '#4caf50', 1); line('yd', '#4caf50', 1);
        line('y', '#2962ff', selected ? 2.5 : 2);
        const lq = pts[pts.length - 1];
        if(lq.x + 110 > W) label(c, 'VWAP ' + opts.fmt(lq.v), lq.x - 6, lq.y - 14, '#2962ff', '#fff', 'right'); // pegado al borde: la etiqueta va por dentro
        else label(c, 'VWAP ' + opts.fmt(lq.v), lq.x + 6, lq.y, '#2962ff', '#fff', 'left');
        return true;
      }
      case 'fixedvp': case 'anchoredvp': {
        const bars = barsNow(); if(!bars.length) return true;
        const ta = d.type === 'fixedvp' ? Math.min(d.points[0].t, d.points[1].t) : d.points[0].t;
        const tb = d.type === 'fixedvp' ? Math.max(d.points[0].t, d.points[1].t) : bars[bars.length - 1].time;
        const i0 = idxAtOrAfter(ta), i1 = idxAtOrBefore(tb);
        if(i0 < 0 || i1 < i0) return true;
        const xa = timeToX(bars[i0].time), xb = timeToX(bars[i1].time);
        if(xa == null || xb == null) return true;
        vpDraw(c, d, i0, i1, xa, xb);
        if(d.type === 'anchoredvp'){ c.strokeStyle = color; c.beginPath(); c.moveTo(xa, s[0].y - 8); c.lineTo(xa, s[0].y + 8); c.stroke(); }
        return true;
      }
      case 'pricerange': case 'daterange': case 'datepricerange': {
        const [a, b] = d.points, up = b.p >= a.p, col = d.type === 'daterange' ? '#5b8def' : up ? '#2962ff' : '#f23645';
        const x = Math.min(s[0].x, s[1].x), y = Math.min(s[0].y, s[1].y), w = Math.abs(s[1].x - s[0].x), h = Math.abs(s[1].y - s[0].y);
        c.fillStyle = col + '2b'; c.fillRect(x, y, w, h);
        c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1.5;
        const mx = x + w / 2, my = y + h / 2;
        const nb = Math.round((b.t - a.t) / opts.tfSec());
        let vol = 0; const bars = barsNow(), i0 = idxAtOrAfter(Math.min(a.t, b.t)), i1 = idxAtOrBefore(Math.max(a.t, b.t));
        for(let i = Math.max(0, i0); i0 >= 0 && i <= i1; i++) vol += bars[i].volume || 0;
        const priceTxt = (b.p - a.p >= 0 ? '+' : '') + opts.fmt(b.p - a.p) + ' (' + fmtPct(pct(a.p, b.p)) + ')';
        const dateTxt = nb + ' velas, ' + fmtDur(Math.abs(b.t - a.t)) + (vol ? ' · Vol ' + fmtVolS(vol) : '');
        if(d.type !== 'daterange'){ c.beginPath(); c.moveTo(mx, s[0].y); c.lineTo(mx, s[1].y); c.stroke(); arrowHead(c, { x: mx, y: s[0].y }, { x: mx, y: s[1].y }, 8); }
        if(d.type !== 'pricerange'){ c.beginPath(); c.moveTo(s[0].x, my); c.lineTo(s[1].x, my); c.stroke(); arrowHead(c, { x: s[0].x, y: my }, { x: s[1].x, y: my }, 8); }
        const txt = d.type === 'pricerange' ? priceTxt : d.type === 'daterange' ? dateTxt : priceTxt + ' · ' + dateTxt;
        label(c, txt, mx, (up || d.type === 'daterange' ? y - 14 : y + h + 14), col, '#fff', 'center');
        return true;
      }
      case 'brush': case 'highlighter': {
        c.lineCap = 'round'; c.lineJoin = 'round';
        if(d.type === 'highlighter'){ c.strokeStyle = (d.color || '#f5c542') + '59'; c.lineWidth = 14; } else c.lineWidth = selected ? 3 : 2.2;
        c.beginPath(); s.forEach((p, i) => { if(!i) c.moveTo(p.x, p.y); else { const m = s[i - 1]; c.quadraticCurveTo(m.x, m.y, (m.x + p.x) / 2, (m.y + p.y) / 2); } });
        if(s.length > 1) c.lineTo(s[s.length - 1].x, s[s.length - 1].y);
        c.stroke(); c.lineCap = 'butt'; return true;
      }
      case 'arrow': c.fillStyle = color; c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); arrowHead(c, s[0], s[1], 12); return true;
      case 'arrowmarker': {
        const ang = Math.atan2(s[1].y - s[0].y, s[1].x - s[0].x), L = Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y);
        c.save(); c.translate(s[0].x, s[0].y); c.rotate(ang);
        const hw = 5, hl = Math.min(22, L * 0.45), hh = 13;
        c.fillStyle = color; c.beginPath(); c.moveTo(0, -hw); c.lineTo(L - hl, -hw); c.lineTo(L - hl, -hh); c.lineTo(L, 0); c.lineTo(L - hl, hh); c.lineTo(L - hl, hw); c.lineTo(0, hw); c.closePath(); c.fill();
        c.restore(); return true;
      }
      case 'arrowup': case 'arrowdown': {
        const up = d.type === 'arrowup', col = up ? '#26a69a' : '#f23645', x = s[0].x, y = s[0].y, k = up ? 1 : -1;
        c.fillStyle = col; c.beginPath();
        c.moveTo(x, y); c.lineTo(x + 10, y + 12 * k); c.lineTo(x + 4, y + 12 * k); c.lineTo(x + 4, y + 26 * k); c.lineTo(x - 4, y + 26 * k); c.lineTo(x - 4, y + 12 * k); c.lineTo(x - 10, y + 12 * k); c.closePath(); c.fill();
        return true;
      }
    }
    const o = outline(d, s);
    if(!o) return false;
    if(o.fill){ c.fillStyle = fill; c.beginPath(); o.pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.fill(); }
    c.beginPath(); o.pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); if(o.closed) c.closePath(); c.stroke();
    if(d.type === 'path' && s.length > 1){ c.fillStyle = color; arrowHead(c, s[s.length - 2], s[s.length - 1], 11); }
    if(d.type === 'dcurve' || d.type === 'curve' || d.type === 'arc'){ /* sin extras */ }
    return true;
  }
  function hitExtra(d, s, x, y, tol){
    switch(d.type){
      case 'vline': return Math.abs(x - s[0].x) <= tol;
      case 'hray': return x >= s[0].x - tol && Math.abs(y - s[0].y) <= tol;
      case 'arrowup': return Math.abs(x - s[0].x) <= 11 && y >= s[0].y - 2 && y <= s[0].y + 28;
      case 'arrowdown': return Math.abs(x - s[0].x) <= 11 && y <= s[0].y + 2 && y >= s[0].y - 28;
      case 'avwap': case 'anchoredvp': return Math.hypot(x - s[0].x, y - s[0].y) <= tol + 6 || (d.type === 'anchoredvp' && Math.abs(x - s[0].x) <= tol);
      case 'barpattern': {
        if(!d.pattern) return false;
        const pb = patternBars(d), xa = timeToX(pb[0].t), xb = timeToX(pb[pb.length - 1].t);
        const hi = yOf(Math.max(...pb.map(b => b.h))), lo = yOf(Math.min(...pb.map(b => b.l)));
        return xa != null && xb != null && x >= xa - tol && x <= xb + tol && y >= hi - tol && y <= lo + tol;
      }
      case 'fixedvp': case 'pricerange': case 'daterange': case 'datepricerange': {
        const x1 = Math.min(s[0].x, s[1].x), x2 = Math.max(s[0].x, s[1].x);
        if(d.type === 'fixedvp'){
          if(x < x1 - tol || x > x2 + tol) return false;
          const bars = barsNow(), i0 = idxAtOrAfter(Math.min(d.points[0].t, d.points[1].t)), i1 = idxAtOrBefore(Math.max(d.points[0].t, d.points[1].t));
          if(i0 < 0 || i1 < i0) return false;
          let hi = -Infinity, lo = Infinity; for(let i = i0; i <= i1; i++){ hi = Math.max(hi, bars[i].high); lo = Math.min(lo, bars[i].low); }
          return y >= yOf(hi) - tol && y <= yOf(lo) + tol;
        }
        const y1 = Math.min(s[0].y, s[1].y), y2 = Math.max(s[0].y, s[1].y);
        return x >= x1 - tol && x <= x2 + tol && y >= y1 - tol && y <= y2 + tol;
      }
      case 'ghost': { if(segHit(s, false, x, y, tol)) return true;
        return ghostBars(d).some(b => { const bx = timeToX(b.t); return bx != null && Math.abs(bx - x) <= tol && y >= yOf(b.h) - tol && y <= yOf(b.l) + tol; }); }
    }
    const o = outline(d, s);
    if(!o) return null;
    if(o.fill && inPoly(o.pts, x, y)) return true;
    return segHit(o.pts, o.closed, x, y, d.type === 'highlighter' ? tol + 6 : tol);
  }

  function hitTest(d, x, y, tol){
    const s = screenPts(d);
    if(s.some(p => p.x == null || p.y == null)) return false;
    const W = container.clientWidth;
    const ex = hitExtra(d, s, x, y, tol);
    if(ex != null) return ex;
    switch(d.type){
      case 'hline': return Math.abs(y - s[0].y) <= tol;
      case 'trend': return distToSeg(x, y, s[0].x, s[0].y, s[1].x, s[1].y) <= tol;
      case 'ray': {
        const dx = s[1].x - s[0].x, dy = s[1].y - s[0].y;
        const k = dx ? (W + 50 - s[0].x) / dx : 0;
        const ex = dx ? (dx > 0 ? s[0].x + dx * Math.max(1, k) : s[1].x) : s[1].x;
        const ey = dx > 0 ? s[0].y + dy * Math.max(1, k) : s[1].y;
        return distToSeg(x, y, s[0].x, s[0].y, ex, ey) <= tol;
      }
      case 'rect': case 'measure': {
        const x1 = Math.min(s[0].x, s[1].x), x2 = Math.max(s[0].x, s[1].x), y1 = Math.min(s[0].y, s[1].y), y2 = Math.max(s[0].y, s[1].y);
        return x >= x1 - tol && x <= x2 + tol && y >= y1 - tol && y <= y2 + tol;
      }
      case 'fib': {
        const x1 = Math.min(s[0].x, s[1].x) - tol, x2 = Math.max(s[0].x, s[1].x) + tol;
        if(x < x1 || x > x2) return false;
        return FIB_LEVELS.some(l => Math.abs(y - yOf(fibPrice(d, l))) <= tol);
      }
      case 'fibext': {
        if(s.length < 3) return false;
        if(distToSeg(x, y, s[0].x, s[0].y, s[1].x, s[1].y) <= tol || distToSeg(x, y, s[1].x, s[1].y, s[2].x, s[2].y) <= tol) return true;
        const { x1, x2 } = extX(d);
        if(x < x1 - tol || x > x2 + tol) return false;
        return EXT_LEVELS.some(l => Math.abs(y - yOf(extPrice(d, l))) <= tol);
      }
      case 'regression': {
        const g = regGeom(d); if(!g) return false;
        const xa = timeToX(g.t0), xb = timeToX(g.t1);
        return [0, g.dev, -g.dev].some(o => { const ya = yOf(g.p0 + o), yb = yOf(g.p1 + o); return ya != null && yb != null && distToSeg(x, y, xa, ya, xb, yb) <= tol; });
      }
      case 'long': case 'short': {
        if(d.points.length < 3) return false;
        const g = posGeom(d);
        return x >= g.x1 - tol && x <= g.x2 + tol && y >= Math.min(g.yTp, g.ySl) - tol && y <= Math.max(g.yTp, g.ySl) + tol;
      }
      case 'text': {
        const w = (d.text || '').length * 7.5 + 10;
        return x >= s[0].x - 4 && x <= s[0].x + w && y >= s[0].y - 18 && y <= s[0].y + 6;
      }
    }
    return false;
  }
  /* extension: A = inicio del impulso, B = fin del impulso, C = fin del retroceso; nivel = C + (B - A) * n */
  function extPrice(d, level){ const [a, b, c] = d.points; return c.p + (b.p - a.p) * level; }
  function extX(d){
    const s = screenPts(d);
    const x1 = s[2].x, span = Math.max(80, Math.abs(s[1].x - s[0].x));
    return { x1, x2: x1 + span };
  }
  /* regresion lineal del cierre entre las dos velas elegidas */
  function regGeom(d){
    const bars = opts.getBars();
    if(!bars.length) return null;
    const ta = Math.min(d.points[0].t, d.points[1].t), tb = Math.max(d.points[0].t, d.points[1].t);
    let i0 = bars.findIndex(b => b.time >= ta), i1 = -1;
    for(let i = bars.length - 1; i >= 0; i--) if(bars[i].time <= tb){ i1 = i; break; }
    if(i0 < 0 || i1 < 0 || i1 - i0 < 1) return null;
    const n = i1 - i0 + 1;
    let sx = 0, sy = 0, sxy = 0, sxx = 0;
    for(let k = 0; k < n; k++){ const y = bars[i0 + k].close; sx += k; sy += y; sxy += k * y; sxx += k * k; }
    const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx || 1), icpt = (sy - slope * sx) / n;
    let ss = 0, syy = 0;
    const my = sy / n;
    for(let k = 0; k < n; k++){ const y = bars[i0 + k].close, f = icpt + slope * k; ss += (y - f) * (y - f); syy += (y - my) * (y - my); }
    const dev = Math.sqrt(ss / n) * 2;
    const r = syy ? Math.sign(slope) * Math.sqrt(Math.max(0, 1 - ss / syy)) : 0;
    return { t0: bars[i0].time, t1: bars[i1].time, p0: icpt, p1: icpt + slope * (n - 1), dev, r };
  }
  function fibPrice(d, level){ return d.points[1].p + (d.points[0].p - d.points[1].p) * level; }
  /* posicion: points[0] = entrada (t inicio), points[1] = objetivo (t fin), points[2] = stop */
  function posGeom(d){
    const [e, tp, sl] = d.points;
    return { x1: timeToX(e.t), x2: timeToX(tp.t), yE: yOf(e.p), yTp: yOf(tp.p), ySl: yOf(sl.p) };
  }
  function handlesOf(d){
    if(d.type === 'hline') { const s = screenPts(d); return [{ x: container.clientWidth / 2, y: s[0].y }]; }
    if(d.type === 'regression'){
      const g = regGeom(d); if(!g) return screenPts(d);
      // los puntos de agarre van sobre la linea central, en el orden en que se guardaron
      const ends = [{ x: timeToX(g.t0), y: yOf(g.p0) }, { x: timeToX(g.t1), y: yOf(g.p1) }];
      return d.points[0].t <= d.points[1].t ? ends : [ends[1], ends[0]];
    }
    return screenPts(d);
  }

  /* ---------- dibujo en el canvas ---------- */
  function label(c, text, x, y, bg, fg, align){
    c.font = '600 11px "Space Grotesk", sans-serif';
    const w = c.measureText(text).width + 10;
    const lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    c.fillStyle = bg;
    c.beginPath();
    if(c.roundRect) c.roundRect(lx, y - 9, w, 18, 4); else c.rect(lx, y - 9, w, 18);
    c.fill();
    c.fillStyle = fg;
    c.textBaseline = 'middle';
    c.fillText(text, lx + 5, y + 0.5);
  }
  function pct(a, b){ return ((b - a) / a * 100); }
  function fmtPct(v){ return (v >= 0 ? '+' : '') + v.toFixed(2) + '%'; }

  function drawOne(c, d, W, H, selected){
    const s = screenPts(d);
    if(s.some(p => p.y == null) || (d.type !== 'hline' && s.some(p => p.x == null))) return;
    if(!s.length) return;
    const color = d.color || COLOR;
    c.lineWidth = selected ? 2.5 : 2;
    c.strokeStyle = color;
    c.setLineDash([]);
    if(drawExtra(c, d, s, W, H, color, selected)){ drawHandles(c, d, color, selected); return; }
    switch(d.type){
      case 'trend':
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); break;
      case 'ray': {
        const dx = s[1].x - s[0].x, dy = s[1].y - s[0].y;
        let ex = s[1].x, ey = s[1].y;
        if(dx || dy){
          const k = 4000 / Math.max(1, Math.hypot(dx, dy));
          ex = s[0].x + dx * k; ey = s[0].y + dy * k;
        }
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(ex, ey); c.stroke(); break;
      }
      case 'hline':
        c.beginPath(); c.moveTo(0, s[0].y); c.lineTo(W, s[0].y); c.stroke();
        label(c, opts.fmt(d.points[0].p), W - 4, s[0].y - 12, color, '#fff', 'right');
        break;
      case 'rect': {
        const x = Math.min(s[0].x, s[1].x), y = Math.min(s[0].y, s[1].y), w = Math.abs(s[1].x - s[0].x), h = Math.abs(s[1].y - s[0].y);
        c.fillStyle = color + '26'; c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h); break;
      }
      case 'fib': {
        const x1 = Math.min(s[0].x, s[1].x), x2 = Math.max(s[0].x, s[1].x);
        c.lineWidth = 1;
        FIB_LEVELS.forEach((l, i) => {
          const price = fibPrice(d, l), y = yOf(price);
          if(y == null) return;
          if(i < FIB_LEVELS.length - 1){
            const yn = yOf(fibPrice(d, FIB_LEVELS[i + 1]));
            if(yn != null){ c.fillStyle = FIB_COLORS[i + 1] + '1f'; c.fillRect(x1, Math.min(y, yn), x2 - x1, Math.abs(yn - y)); }
          }
          c.strokeStyle = FIB_COLORS[i];
          c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke();
          c.font = '600 11px "Space Grotesk", sans-serif';
          c.fillStyle = FIB_COLORS[i]; c.textBaseline = 'bottom';
          c.fillText(l + ' (' + opts.fmt(price) + ')', x1 + 3, y - 2);
        });
        c.setLineDash([4, 4]); c.strokeStyle = '#787b86';
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); c.setLineDash([]);
        break;
      }
      case 'fibext': {
        c.lineWidth = 1; c.setLineDash([4, 4]); c.strokeStyle = '#787b86';
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); if(d.points.length > 2) c.lineTo(s[2].x, s[2].y); c.stroke(); c.setLineDash([]);
        if(d.points.length < 3) break; // aun colocando el segundo punto
        const { x1, x2 } = extX(d);
        EXT_LEVELS.forEach((l, i) => {
          const price = extPrice(d, l), y = yOf(price);
          if(y == null) return;
          if(i < EXT_LEVELS.length - 1){
            const yn = yOf(extPrice(d, EXT_LEVELS[i + 1]));
            if(yn != null){ c.fillStyle = EXT_COLORS[i + 1] + '1a'; c.fillRect(x1, Math.min(y, yn), x2 - x1, Math.abs(yn - y)); }
          }
          c.strokeStyle = EXT_COLORS[i];
          c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke();
          c.font = '600 11px "Space Grotesk", sans-serif';
          c.fillStyle = EXT_COLORS[i]; c.textBaseline = 'bottom';
          c.fillText(l + ' (' + opts.fmt(price) + ')', x1 + 3, y - 2);
        });
        break;
      }
      case 'regression': {
        const g = regGeom(d);
        if(!g){ c.setLineDash([4, 4]); c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); c.setLineDash([]); break; }
        const xa = timeToX(g.t0), xb = timeToX(g.t1);
        const ya = yOf(g.p0), yb = yOf(g.p1), yua = yOf(g.p0 + g.dev), yub = yOf(g.p1 + g.dev), yla = yOf(g.p0 - g.dev), ylb = yOf(g.p1 - g.dev);
        if([xa, xb, ya, yb, yua, yub, yla, ylb].some(v => v == null)) break;
        c.fillStyle = color + '1c';
        c.beginPath(); c.moveTo(xa, yua); c.lineTo(xb, yub); c.lineTo(xb, ylb); c.lineTo(xa, yla); c.closePath(); c.fill();
        c.lineWidth = selected ? 2 : 1.5; c.strokeStyle = color;
        c.beginPath(); c.moveTo(xa, yua); c.lineTo(xb, yub); c.moveTo(xa, yla); c.lineTo(xb, ylb); c.stroke();
        c.strokeStyle = '#f23645'; c.setLineDash([6, 4]);
        c.beginPath(); c.moveTo(xa, ya); c.lineTo(xb, yb); c.stroke(); c.setLineDash([]);
        label(c, 'R ' + g.r.toFixed(2), xb + 6, yb, '#2a2e39', '#fff', 'left');
        break;
      }
      case 'long': case 'short': {
        if(d.points.length < 3){ c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); break; } // colocando
        const g = posGeom(d);
        if([g.x1, g.x2, g.yE, g.yTp, g.ySl].some(v => v == null)) return;
        const x = Math.min(g.x1, g.x2), w = Math.max(24, Math.abs(g.x2 - g.x1));
        c.fillStyle = 'rgba(8,153,129,0.22)'; c.fillRect(x, Math.min(g.yE, g.yTp), w, Math.abs(g.yTp - g.yE));
        c.fillStyle = 'rgba(242,54,69,0.22)'; c.fillRect(x, Math.min(g.yE, g.ySl), w, Math.abs(g.ySl - g.yE));
        c.lineWidth = 1.5; c.strokeStyle = '#d1d4dc';
        c.beginPath(); c.moveTo(x, g.yE); c.lineTo(x + w, g.yE); c.stroke();
        const [e, tp, sl] = d.points;
        const reward = Math.abs(tp.p - e.p), risk = Math.abs(e.p - sl.p);
        const rr = risk ? reward / risk : 0;
        const cx = x + w / 2;
        label(c, 'Objetivo ' + opts.fmt(tp.p) + '  ' + fmtPct(pct(e.p, tp.p)), cx, g.yTp + (g.yTp < g.yE ? -12 : 12), '#089981', '#fff', 'center');
        label(c, 'Stop ' + opts.fmt(sl.p) + '  ' + fmtPct(pct(e.p, sl.p)), cx, g.ySl + (g.ySl > g.yE ? 12 : -12), '#f23645', '#fff', 'center');
        label(c, (d.type === 'long' ? 'Largo' : 'Corto') + ' · Entrada ' + opts.fmt(e.p) + ' · R:B ' + rr.toFixed(2), cx, g.yE, '#2a2e39', '#fff', 'center');
        break;
      }
      case 'text':
        c.font = '600 14px "Space Grotesk", sans-serif';
        c.fillStyle = color; c.textBaseline = 'alphabetic';
        c.fillText(d.text || '', s[0].x, s[0].y);
        break;
      case 'measure': {
        const [a, b] = d.points;
        const up = b.p >= a.p;
        const col = up ? '#2962ff' : '#f23645';
        const x = Math.min(s[0].x, s[1].x), y = Math.min(s[0].y, s[1].y), w = Math.abs(s[1].x - s[0].x), h = Math.abs(s[1].y - s[0].y);
        c.fillStyle = col + '33'; c.fillRect(x, y, w, h);
        c.strokeStyle = col; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke();
        const bars = Math.round((b.t - a.t) / opts.tfSec());
        const diff = b.p - a.p;
        label(c, (diff >= 0 ? '+' : '') + opts.fmt(diff) + ' (' + fmtPct(pct(a.p, b.p)) + ') · ' + bars + ' velas',
          x + w / 2, s[1].y + (up ? -16 : 16), col, '#fff', 'center');
        break;
      }
    }
    drawHandles(c, d, color, selected);
  }
  function drawHandles(c, d, color, selected){
    if(selected && !(d.type === 'brush' || d.type === 'highlighter' || d.pattern)){
      handlesOf(d).forEach(h => {
        if(h.x == null || h.y == null) return;
        c.fillStyle = '#131722'; c.strokeStyle = color; c.lineWidth = 2;
        c.beginPath(); c.arc(h.x, h.y, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
      });
    }
  }

  const renderer = {
    draw(target){
      target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
        const W = mediaSize.width, H = mediaSize.height;
        c.save();
        drawings.forEach(d => drawOne(c, d, W, H, d.id === selectedId));
        if(placing) drawOne(c, placing, W, H, true);
        if(measure) drawOne(c, measure, W, H, false);
        c.restore();
      });
    },
  };
  const paneView = { zOrder: () => 'top', renderer: () => renderer };
  const primitive = {
    attached(p){ requestUpdate = p.requestUpdate; },
    detached(){ requestUpdate = () => {}; },
    updateAllViews(){},
    paneViews(){ return [paneView]; },
  };
  series.attachPrimitive(primitive);

  /* ---------- interaccion con mouse / dedo ---------- */
  function local(e){
    const r = container.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function insideMainPane(y){
    const pane = chart.panes()[0];
    const el = pane && pane.getHTMLElement && pane.getHTMLElement();
    const h = el ? el.getBoundingClientRect().height : container.clientHeight;
    return y >= 0 && y <= h;
  }
  function insidePlotX(x){ return x >= 0 && x <= container.clientWidth - chart.priceScale('right').width(); }
  function pointAt(x, y){
    const t = xToTime(x), p = pOf(y);
    if(t == null || p == null) return null;
    return { t, p };
  }
  /* para el pincel: tiempo con fraccion de vela (trazo suave, no a saltos de vela) */
  function pointAtFree(x, y){
    const bars = opts.getBars(), l = chart.timeScale().coordinateToLogical(x), p = pOf(y);
    if(l == null || p == null || !bars.length) return null;
    const step = opts.tfSec(), last = bars.length - 1, i = Math.floor(l), f = l - i;
    let t;
    if(i < 0) t = bars[0].time + l * step;
    else if(i >= last) t = bars[last].time + (l - last) * step;
    else t = bars[i].time + f * (bars[i + 1].time - bars[i].time);
    return { t, p };
  }
  function lockChart(lock){ chart.applyOptions({ handleScroll: !lock, handleScale: !lock }); }

  function newDrawing(type, pt){
    const d = { id: uid(), type, points: [{ ...pt }] };
    if(POINTS_NEEDED[type] >= 2) d.points.push({ ...pt });
    return d;
  }
  /* la posicion larga/corta se arma con 2 toques: entrada y objetivo; el stop sale a la mitad
     de la distancia (R:B 2) y despues se ajusta arrastrando */
  function finishPosition(d){
    const [e, tp] = d.points;
    if(tp.t <= e.t) tp.t = e.t + 20 * opts.tfSec();
    let dist = Math.abs(tp.p - e.p);
    if(!dist) dist = e.p * 0.02;
    const dir = d.type === 'long' ? 1 : -1;
    tp.p = e.p + dir * dist;
    d.points = [e, tp, { t: tp.t, p: e.p - dir * dist / 2 }];
  }

  let downInfo = null;
  let lastTap = null, lastFree = null;
  function finishMulti(){
    if(!placing || POINTS_NEEDED[placing.type] !== 'multi') return;
    const d = placing;
    // el ultimo punto es la "vista previa" que sigue al mouse
    if(d.points.length > 2) d.points.pop();
    const pts = d.points.filter((p, i, a) => !i || p.t !== a[i - 1].t || p.p !== a[i - 1].p);
    d.points = pts;
    opts.onMulti && opts.onMulti(false);
    if(pts.length < 2){ placing = null; requestUpdate(); return; }
    commitPlacing();
  }
  let stopNext = false; // tapar el mousedown/touchstart que sigue al pointerdown "nuestro"

  function onPointerDown(e){
    if(e.button != null && e.button !== 0) return;
    const { x, y } = local(e);
    if(!insideMainPane(y) || !insidePlotX(x)) return;
    const tol = e.pointerType === 'touch' ? 14 : 7;

    if(tool !== 'cursor'){
      const pt = pointAt(x, y);
      if(!pt) return;
      e.stopPropagation(); stopNext = true;
      if(tool === 'measure'){
        if(measure && !measure._done){ measure._done = true; downInfo = null; requestUpdate(); return; }
        measure = newDrawing('measure', pt);
        downInfo = { x, y, kind: 'place' };
        requestUpdate();
        return;
      }
      const need = POINTS_NEEDED[tool];
      if(need === 'free'){
        placing = { id: uid(), type: tool, points: [{ ...pt }], _free: true };
        lastFree = { x, y }; requestUpdate(); return;
      }
      if(need === 'multi'){
        const now = Date.now();
        if(placing && lastTap && now - lastTap.time < 400 && Math.hypot(x - lastTap.x, y - lastTap.y) < 14){ lastTap = null; finishMulti(); return; }
        lastTap = { time: now, x, y };
        if(!placing){ placing = newDrawing(tool, pt); opts.onMulti && opts.onMulti(true); }
        else {
          // tocar cerca del primer punto cierra la polilinea
          const f = screenPts({ points: [placing.points[0]] })[0];
          if(tool === 'polyline' && placing.points.length > 3 && f.x != null && Math.hypot(x - f.x, y - f.y) < 14){ finishMulti(); return; }
          placing.points[placing.points.length - 1] = pt; placing.points.push({ ...pt });
        }
        requestUpdate(); return;
      }
      if(!placing){
        placing = newDrawing(tool, pt);
        if(POINTS_NEEDED[tool] === 1){ commitPlacing(); return; }
        downInfo = { x, y, kind: 'place' };
      } else {
        placing.points[placing.points.length - 1] = pt;
        advancePlacing(pt);
        if(placing) downInfo = { x, y, kind: 'place' };
      }
      requestUpdate();
      return;
    }

    // cursor: agarrar un punto del dibujo seleccionado, o un dibujo entero
    const sel = drawings.find(d => d.id === selectedId);
    if(sel){
      const hs = handlesOf(sel);
      const hi = hs.findIndex(h => h.x != null && Math.hypot(h.x - x, h.y - y) <= tol + 3);
      if(hi >= 0){
        drag = { id: sel.id, handle: hi, startX: x, startY: y, orig: JSON.parse(JSON.stringify(sel.points)) };
        e.stopPropagation(); stopNext = true; lockChart(true);
        return;
      }
    }
    const hit = [...drawings].reverse().find(d => hitTest(d, x, y, tol));
    if(hit){
      selectedId = hit.id;
      opts.onSelect && opts.onSelect(hit);
      drag = { id: hit.id, handle: -1, startX: x, startY: y, orig: JSON.parse(JSON.stringify(hit.points)) };
      e.stopPropagation(); stopNext = true; lockChart(true);
      requestUpdate();
      return;
    }
    if(selectedId){ selectedId = null; opts.onSelect && opts.onSelect(null); requestUpdate(); }
    if(measure){ measure = null; requestUpdate(); }
  }

  function onPointerMove(e){
    const { x, y } = local(e);
    if(drag){
      const d = drawings.find(dd => dd.id === drag.id);
      if(!d) return;
      if(drag.handle === -1){
        // mover todo: desplazamiento en tiempo (velas) y precio
        const t0 = xToTime(drag.startX), t1 = xToTime(x), p0 = pOf(drag.startY), p1 = pOf(y);
        if(t0 == null || t1 == null || p0 == null || p1 == null) return;
        d.points = drag.orig.map(pt => ({ t: pt.t + (t1 - t0), p: pt.p + (p1 - p0) }));
      } else {
        const pt = pointAt(x, y);
        if(!pt) return;
        const i = drag.handle;
        if(d.type === 'hline') d.points[0].p = pt.p;
        else if(d.type === 'long' || d.type === 'short'){
          if(i === 0){ d.points[0] = pt; }
          else { d.points[i].p = pt.p; d.points[1].t = d.points[2].t = Math.max(pt.t, d.points[0].t + opts.tfSec()); }
        } else d.points[i] = pt;
      }
      requestUpdate();
      return;
    }
    if(placing && placing._free){
      if(!lastFree || Math.hypot(x - lastFree.x, y - lastFree.y) >= 3){ const pt = pointAtFree(x, y); if(pt){ placing.points.push(pt); lastFree = { x, y }; requestUpdate(); } }
      return;
    }
    const active = placing || (measure && !measure._done ? measure : null);
    if(active){
      const pt = pointAt(x, y);
      if(!pt) return;
      active.points[active.points.length - 1] = pt;
      requestUpdate();
    }
  }

  function onPointerUp(e){
    stopNext = false;
    if(placing && placing._free){
      const d = placing; delete d._free; lastFree = null;
      if(d.points.length < 2){ placing = null; requestUpdate(); return; }
      commitPlacing(); return;
    }
    if(drag){
      const moved = drag.handle !== -1 || Math.hypot(local(e).x - drag.startX, local(e).y - drag.startY) > 3;
      drag = null; lockChart(tool !== 'cursor');
      if(moved) save();
      return;
    }
    // "tocar, arrastrar y soltar" tambien sirve para terminar un dibujo de 2 puntos (comodo en celular)
    if(downInfo && downInfo.kind === 'place'){
      const { x, y } = local(e);
      const far = Math.hypot(x - downInfo.x, y - downInfo.y) > 12;
      downInfo = null;
      if(far){
        if(placing){ const pt = pointAt(x, y); if(pt) placing.points[placing.points.length - 1] = pt; advancePlacing(pt || placing.points[placing.points.length - 1]); }
        else if(measure){ measure._done = true; requestUpdate(); }
      }
    }
  }

  /* termina el dibujo, o (en los de 3 puntos) agrega el siguiente punto */
  function advancePlacing(pt){
    if(placing.points.length < POINTS_NEEDED[placing.type]){ placing.points.push({ ...pt }); requestUpdate(); return; }
    commitPlacing();
  }
  function commitPlacing(){
    const d = placing;
    placing = null;
    if(d.type === 'text'){
      const txt = window.prompt('Texto:', '');
      if(!txt){ requestUpdate(); return; }
      d.text = txt.slice(0, 120);
    }
    if(d.type === 'long' || d.type === 'short') finishPosition(d);
    if(d.type === 'barpattern'){
      // copia las velas elegidas y la deja justo a la derecha de la ultima, lista para arrastrar
      const bars = opts.getBars(), i0 = idxAtOrAfter(Math.min(d.points[0].t, d.points[1].t)), i1 = idxAtOrBefore(Math.max(d.points[0].t, d.points[1].t));
      if(i0 < 0 || i1 < i0){ requestUpdate(); return; }
      const base = bars[i0].open;
      d.pattern = bars.slice(i0, i1 + 1).map(b => [b.open - base, b.high - base, b.low - base, b.close - base]);
      d.points = [{ t: bars[i1].time + opts.tfSec(), p: bars[i1].close }];
    }
    drawings.push(d);
    selectedId = d.id;
    save();
    requestUpdate();
    setTool('cursor');
    opts.onToolDone && opts.onToolDone();
  }

  function swallow(e){ if(stopNext || drag || tool !== 'cursor'){ if(insideMainPane(local(e.touches ? e.touches[0] : e).y)) e.stopPropagation(); } }
  container.addEventListener('pointerdown', onPointerDown, true);
  container.addEventListener('mousedown', swallow, true);
  container.addEventListener('touchstart', swallow, { capture: true, passive: true });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('keydown', e => {
    if(/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    if((e.key === 'Delete' || e.key === 'Backspace') && selectedId){ deleteSelected(); e.preventDefault(); }
    if(e.key === 'Enter' && placing && POINTS_NEEDED[placing.type] === 'multi'){ finishMulti(); e.preventDefault(); return; }
    if(e.key === 'Escape' && placing && POINTS_NEEDED[placing.type] === 'multi' && placing.points.length > 2){ finishMulti(); return; }
    if(e.key === 'Escape'){ opts.onMulti && opts.onMulti(false); placing = null; measure = null; setTool('cursor'); opts.onToolDone && opts.onToolDone(); requestUpdate(); }
  });

  function save(){ opts.onChange && opts.onChange(drawings.map(d => ({ id: d.id, type: d.type, points: d.points, text: d.text, color: d.color, pattern: d.pattern }))); }
  function setTool(t){
    tool = t || 'cursor';
    if(placing && POINTS_NEEDED[placing.type] === 'multi') opts.onMulti && opts.onMulti(false);
    placing = null;
    if(tool !== 'measure') measure = null;
    lockChart(tool !== 'cursor');
    container.style.cursor = tool === 'cursor' ? '' : 'crosshair';
    requestUpdate();
  }
  function deleteSelected(){
    if(!selectedId) return;
    drawings = drawings.filter(d => d.id !== selectedId);
    selectedId = null;
    opts.onSelect && opts.onSelect(null);
    save(); requestUpdate();
  }

  return {
    setSeries(s){ try { series.detachPrimitive(primitive); } catch(e){} series = s; series.attachPrimitive(primitive); },
    setTool,
    getTool: () => tool,
    setDrawings(list){ drawings = (list || []).filter(d => d && POINTS_NEEDED[d.type] && Array.isArray(d.points)); selectedId = null; placing = null; measure = null; requestUpdate(); },
    deleteSelected,
    clear(){ drawings = []; selectedId = null; save(); requestUpdate(); },
    count: () => drawings.length,
    hasSelection: () => !!selectedId,
    refresh: () => requestUpdate(),
    finish: () => finishMulti(),
  };
}

window.GPDibujos = { create, TOOL_NAMES, POINTS_NEEDED };
})();
