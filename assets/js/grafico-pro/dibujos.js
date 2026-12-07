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
const POINTS_NEEDED = { trend: 2, ray: 2, hline: 1, rect: 2, fib: 2, fibext: 3, regression: 2, long: 2, short: 2, text: 1, measure: 2 };
const TOOL_NAMES = { trend: 'Línea de tendencia', ray: 'Rayo', hline: 'Línea horizontal', rect: 'Rectángulo',
  fib: 'Retroceso de Fibonacci', fibext: 'Extensión de Fibonacci (3 clics: inicio, fin del impulso, fin del retroceso)',
  regression: 'Tendencia de regresión', long: 'Posición larga', short: 'Posición corta', text: 'Texto', measure: 'Medir' };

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

  function hitTest(d, x, y, tol){
    const s = screenPts(d);
    if(s.some(p => p.x == null || p.y == null)) return false;
    const W = container.clientWidth;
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
    const color = d.color || COLOR;
    c.lineWidth = selected ? 2.5 : 2;
    c.strokeStyle = color;
    c.setLineDash([]);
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
    if(selected){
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
    if(e.key === 'Escape'){ placing = null; measure = null; setTool('cursor'); opts.onToolDone && opts.onToolDone(); requestUpdate(); }
  });

  function save(){ opts.onChange && opts.onChange(drawings.map(d => ({ id: d.id, type: d.type, points: d.points, text: d.text, color: d.color }))); }
  function setTool(t){
    tool = t || 'cursor';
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
  };
}

window.GPDibujos = { create, TOOL_NAMES };
})();
