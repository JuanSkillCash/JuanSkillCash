/* Grafico Pro - DIBUJOS: catalogo ampliado de herramientas (dic-2026, "expansion total").
   Se carga ANTES de dibujos.js. Cada herramienta declara:
     points  numero de puntos de anclaje (o 'multi')
     name    nombre que ve el usuario
     caps    que opciones tiene en la ventana de propiedades (line, fill, text, levels, labels, ext...)
     style(s) valores por defecto propios (niveles, etiquetas, colores)
     draw(h) dibujo en el canvas (h = ayudas que da el motor: puntos en pantalla, estilo, escalas...)
     shapes(h) contornos para "tocarla" (lineas/poligonos en pantalla); o hit(h, x, y, tol)
     reach   'right' (se extiende a la derecha sin limite) | 'full' (ocupa todo el ancho): no se recorta
     askText la herramienta pide un texto al crearla
     pointNames nombres de cada punto (ventana de propiedades)
   dibujos.js usa este catalogo sin cambiar lo que ya habia (los tipos existentes siguen igual, salvo
   Fibonacci, que ahora tiene niveles editables con los mismos valores por defecto de antes). */
(function(){
'use strict';
const T = {};
const PHI = (1 + Math.sqrt(5)) / 2;

/* ---------- niveles (Fibonacci, Gann, tridentes): [valor, color, encendido] ---------- */
const lv = list => list.map(([v, color, on]) => ({ v, color, on: on !== 0 }));
const FIB_RET = lv([[0, '#787b86'], [0.236, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.786, '#00bcd4'], [1, '#787b86'],
  [1.272, '#9c27b0', 0], [1.618, '#2962ff', 0], [2.618, '#f23645', 0], [3.618, '#9c27b0', 0], [4.236, '#e91e63', 0]]);
const FIB_EXT = lv([[0, '#787b86'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [1, '#5b8def'], [1.272, '#00bcd4'], [1.618, '#f23645'],
  [2, '#9c27b0'], [2.618, '#e91e63'], [3.618, '#ff9800', 0], [4.236, '#4caf50', 0]]);
const FIB_CH = lv([[0, '#787b86'], [0.236, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.786, '#00bcd4'], [1, '#787b86'],
  [1.618, '#2962ff'], [2.618, '#f23645', 0], [3.618, '#9c27b0', 0], [4.236, '#e91e63', 0]]);
const FIB_TZ = lv([[0, '#787b86'], [1, '#5b8def'], [2, '#5b8def'], [3, '#4caf50'], [5, '#4caf50'], [8, '#089981'], [13, '#00bcd4'], [21, '#2962ff'],
  [34, '#9c27b0'], [55, '#e91e63'], [89, '#f23645'], [144, '#ff9800', 0], [233, '#ff9800', 0]]);
const FIB_FAN = lv([[0, '#787b86'], [0.25, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.75, '#00bcd4'], [1, '#787b86']]);
const FIB_TE = lv([[0, '#787b86'], [0.382, '#f23645'], [0.5, '#ff9800'], [0.618, '#4caf50'], [1, '#089981'], [1.382, '#00bcd4'], [1.618, '#2962ff'],
  [2, '#9c27b0'], [2.382, '#e91e63'], [2.618, '#f23645'], [3, '#ff9800', 0], [3.618, '#4caf50', 0], [4.236, '#089981', 0]]);
const FIB_CIRC = lv([[0.236, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.786, '#00bcd4'], [1, '#787b86'],
  [1.618, '#2962ff'], [2.618, '#9c27b0'], [3.618, '#e91e63', 0], [4.236, '#f23645', 0]]);
const FIB_ARC = lv([[0.236, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.786, '#00bcd4'], [1, '#787b86'],
  [1.618, '#2962ff', 0], [2.618, '#9c27b0', 0]]);
const FIB_WEDGE = lv([[0.236, '#f23645'], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.786, '#00bcd4'], [1, '#787b86']]);
const PITCHFAN = lv([[0, '#787b86'], [0.25, '#f23645', 0], [0.382, '#ff9800'], [0.5, '#4caf50'], [0.618, '#089981'], [0.75, '#00bcd4', 0], [1, '#787b86']]);
const PF_LEVELS = lv([[0.25, '#ff9800', 0], [0.382, '#f23645', 0], [0.5, '#4caf50'], [0.618, '#089981', 0], [0.75, '#00bcd4', 0], [1, '#5b8def'],
  [1.5, '#9c27b0', 0], [1.75, '#e91e63', 0], [2, '#f23645', 0]]);
const GANN_BOX = lv([[0, '#787b86'], [0.25, '#ff9800'], [0.382, '#4caf50'], [0.5, '#089981'], [0.618, '#00bcd4'], [0.75, '#2962ff'], [1, '#787b86']]);
const GANN_SQ = lv([[0, '#787b86'], [0.25, '#f23645'], [0.333, '#ff9800'], [0.5, '#4caf50'], [0.667, '#089981'], [0.75, '#00bcd4'], [1, '#787b86']]);
const GANN_FAN = lv([[1 / 8, '#ff9800'], [1 / 4, '#4caf50'], [1 / 3, '#089981'], [1 / 2, '#00bcd4'], [1, '#5b8def'], [2, '#2962ff'], [3, '#9c27b0'], [4, '#e91e63'], [8, '#f23645']]);
const GANN_FAN_LBL = { 0.125: '1×8', 0.25: '1×4', 0.3333333333333333: '1×3', 0.5: '1×2', 1: '1×1', 2: '2×1', 3: '3×1', 4: '4×1', 8: '8×1' };

/* ---------- etiquetas de Elliott por grado ---------- */
const EW_DEG = {
  impulse: [['1', '2', '3', '4', '5'], ['(1)', '(2)', '(3)', '(4)', '(5)'], ['[1]', '[2]', '[3]', '[4]', '[5]'], ['i', 'ii', 'iii', 'iv', 'v'], ['(i)', '(ii)', '(iii)', '(iv)', '(v)'], ['I', 'II', 'III', 'IV', 'V']],
  correction: [['A', 'B', 'C'], ['(A)', '(B)', '(C)'], ['[A]', '[B]', '[C]'], ['a', 'b', 'c'], ['(a)', '(b)', '(c)'], ['w', 'x', 'y']],
  triangle: [['A', 'B', 'C', 'D', 'E'], ['(A)', '(B)', '(C)', '(D)', '(E)'], ['[A]', '[B]', '[C]', '[D]', '[E]'], ['a', 'b', 'c', 'd', 'e'], ['(a)', '(b)', '(c)', '(d)', '(e)'], ['A', 'B', 'C', 'D', 'E']],
  double: [['W', 'X', 'Y'], ['(W)', '(X)', '(Y)'], ['[W]', '[X]', '[Y]'], ['w', 'x', 'y'], ['(w)', '(x)', '(y)'], ['W', 'X', 'Y']],
  triple: [['W', 'X', 'Y', 'X', 'Z'], ['(W)', '(X)', '(Y)', '(X)', '(Z)'], ['[W]', '[X]', '[Y]', '[X]', '[Z]'], ['w', 'x', 'y', 'x', 'z'], ['(w)', '(x)', '(y)', '(x)', '(z)'], ['W', 'X', 'Y', 'X', 'Z']],
};
const EW_DEG_NAMES = [['0', '1 2 3 / A B C'], ['1', '(1) (2) (3) / (A) (B) (C)'], ['2', '[1] [2] [3] / [A] [B] [C]'], ['3', 'i ii iii / a b c'], ['4', '(i) (ii) (iii) / (a) (b) (c)'], ['5', 'I II III / w x y']];

/* ---------- geometria de apoyo ---------- */
const far = (a, b, k) => { const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, m = (k || 6000) / L; return { x: a.x + dx * m, y: a.y + dy * m }; };
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const mid = (a, b) => lerp(a, b, 0.5);
const seg = (a, b) => ({ pts: [a, b] });
const ok = s => s.every(p => p && p.x != null && p.y != null);
function arcPts(cx, cy, rx, ry, a0, a1, n){ const out = []; n = n || 48; for(let i = 0; i <= n; i++){ const a = a0 + (a1 - a0) * i / n; out.push({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) }); } return out; }
const fmtR = v => isFinite(v) ? (Math.round(v * 1000) / 1000).toString() : '—';

/* ---------- registro ---------- */
function def(type, spec){ T[type] = spec; }

/* ======================================== LINEAS ======================================== */
def('infoline', { points: 2, name: 'Línea de información', caps: { line: true, ext: true, text: 'line' }, group: 'lineas',
  draw(h){ const [a, b] = h.lineExt(h.s[0], h.s[1]); h.stroke(); h.line(a, b); h.lineText(h.s[0], h.s[1]);
    if(h.d.points.length < 2) return;
    const [p0, p1] = h.d.points, dp = p1.p - p0.p, nb = h.barsBetween(p0.t, p1.t), ang = -Math.atan2(h.s[1].y - h.s[0].y, h.s[1].x - h.s[0].x) * 180 / Math.PI;
    const lines = [(dp >= 0 ? '+' : '') + h.fmt(dp) + ' (' + h.fmtPct(h.pct(p0.p, p1.p)) + ')', nb + ' velas, ' + h.fmtDur(Math.abs(p1.t - p0.t)), ang.toFixed(1) + '°'];
    h.infoBox(lines, h.s[1].x + 10, h.s[1].y + 8); },
  shapes(h){ const [a, b] = h.lineExt(h.s[0], h.s[1]); return [seg(a, b)]; } });
def('extline', { points: 2, name: 'Línea extendida', caps: { line: true, text: 'line' }, group: 'lineas', reach: 'full',
  style(s){ s.extL = true; s.extR = true; },
  draw(h){ h.stroke(); h.line(far(h.s[1], h.s[0], 9000), far(h.s[0], h.s[1], 9000)); h.lineText(h.s[0], h.s[1]); },
  shapes(h){ return [seg(far(h.s[1], h.s[0], 9000), far(h.s[0], h.s[1], 9000))]; } });
def('trendangle', { points: 2, name: 'Ángulo de tendencia', caps: { line: true, ext: true, text: 'line' }, group: 'lineas',
  draw(h){ const [a, b] = h.lineExt(h.s[0], h.s[1]); h.stroke(); h.line(a, b);
    const s0 = h.s[0], s1 = h.s[1], ang = Math.atan2(s1.y - s0.y, s1.x - s0.x), deg = -ang * 180 / Math.PI;
    const R = Math.min(60, Math.max(24, Math.hypot(s1.x - s0.x, s1.y - s0.y) * 0.35));
    h.c.setLineDash([3, 3]); h.c.beginPath(); h.c.moveTo(s0.x, s0.y); h.c.lineTo(s0.x + R + 14, s0.y); h.c.stroke();
    h.c.setLineDash([]); h.c.beginPath(); h.c.arc(s0.x, s0.y, R, Math.min(0, ang), Math.max(0, ang)); h.c.stroke();
    h.text(deg.toFixed(1) + '°', s0.x + R + 6, s0.y + (deg >= 0 ? -10 : 10), { color: h.lineColor, size: 12, bold: true, align: 'left' });
    h.lineText(s0, s1); },
  shapes(h){ const [a, b] = h.lineExt(h.s[0], h.s[1]); return [seg(a, b)]; } });
def('crossline', { points: 1, name: 'Cruce de líneas', caps: { line: true, plabel: true, tlabel: true }, group: 'lineas', reach: 'full',
  style(s){ s.plabel = true; s.tlabel = true; },
  draw(h){ h.stroke(); const p = h.s[0]; h.line({ x: 0, y: p.y }, { x: h.W, y: p.y }); h.line({ x: p.x, y: 0 }, { x: p.x, y: h.H }); },
  hit(h, x, y, tol){ return Math.abs(x - h.s[0].x) <= tol || Math.abs(y - h.s[0].y) <= tol; } });

/* ======================================== CANALES ======================================== */
/* canal paralelo: A-B es la linea base; C da el ancho (en PRECIO, asi no cambia con el zoom) */
function chanOffset(h){ const [a, b, c] = h.d.points; if(!c) return 0; const la = h.lOf(a.t), lb = h.lOf(b.t), lc = h.lOf(c.t); const k = lb !== la ? (lc - la) / (lb - la) : 0; return c.p - (a.p + (b.p - a.p) * k); }
function chanLines(h){
  const [s0, s1] = h.s, off = chanOffset(h), dy = h.yOf(h.d.points[0].p + off) - s0.y;
  const A = [s0, s1], B = [{ x: s0.x, y: s0.y + dy }, { x: s1.x, y: s1.y + dy }];
  return { A, B, M: [mid(A[0], B[0]), mid(A[1], B[1])] };
}
def('parchannel', { points: 3, name: 'Canal paralelo', caps: { line: true, fill: true, mid: true, ext: true }, group: 'canales',
  pointNames: ['Inicio', 'Final', 'Ancho del canal'],
  style(s){ s.mid.on = true; },
  draw(h){ if(h.s.length < 3) return h.preview();
    const { A, B, M } = chanLines(h), ea = h.lineExt(A[0], A[1]), eb = h.lineExt(B[0], B[1]);
    h.fillPoly([ea[0], ea[1], eb[1], eb[0]]); h.stroke(); h.line(ea[0], ea[1]); h.line(eb[0], eb[1]);
    if(h.S.mid && h.S.mid.on){ const em = h.lineExt(M[0], M[1]); h.stroke(h.S.mid); h.line(em[0], em[1]); } },
  shapes(h){ if(h.s.length < 3) return [seg(h.s[0], h.s[1])]; const { A, B } = chanLines(h), ea = h.lineExt(A[0], A[1]), eb = h.lineExt(B[0], B[1]); return [{ pts: [ea[0], ea[1], eb[1], eb[0]], closed: true, fill: true }]; } });
def('flattop', { points: 3, name: 'Plano superior/inferior', caps: { line: true, fill: true, ext: true }, group: 'canales',
  pointNames: ['Inicio de la tendencia', 'Final de la tendencia', 'Nivel plano'],
  draw(h){ if(h.s.length < 3) return h.preview();
    const [s0, s1, s2] = h.s, ea = h.lineExt(s0, s1), fa = { x: ea[0].x, y: s2.y }, fb = { x: ea[1].x, y: s2.y };
    h.fillPoly([ea[0], ea[1], fb, fa]); h.stroke(); h.line(ea[0], ea[1]); h.line(fa, fb); },
  shapes(h){ if(h.s.length < 3) return [seg(h.s[0], h.s[1])]; const [s0, s1, s2] = h.s, ea = h.lineExt(s0, s1); return [{ pts: [ea[0], ea[1], { x: ea[1].x, y: s2.y }, { x: ea[0].x, y: s2.y }], closed: true, fill: true }]; } });
def('disjoint', { points: 4, name: 'Canal desconectado', caps: { line: true, fill: true, ext: true }, group: 'canales',
  pointNames: ['Línea 1: inicio', 'Línea 1: final', 'Línea 2: inicio', 'Línea 2: final'],
  draw(h){ if(h.s.length < 4) return h.preview();
    const [a, b, c, d] = h.s, e1 = h.lineExt(a, b), e2 = h.lineExt(c, d);
    h.fillPoly([e1[0], e1[1], e2[1], e2[0]]); h.stroke(); h.line(e1[0], e1[1]); h.line(e2[0], e2[1]); },
  shapes(h){ if(h.s.length < 4) return [{ pts: h.s }]; const [a, b, c, d] = h.s, e1 = h.lineExt(a, b), e2 = h.lineExt(c, d); return [{ pts: [e1[0], e1[1], e2[1], e2[0]], closed: true, fill: true }]; } });

/* ======================================== TRIDENTES ======================================== */
/* el origen cambia segun la variante; la mediana va del origen al punto medio de B-C; las puntas salen de B y C */
function pfGeom(h, kind){
  const [a, b, c] = h.s, m = mid(b, c);
  let o = a;
  if(kind === 'schiff') o = { x: a.x, y: (a.y + b.y) / 2 };
  else if(kind === 'mschiff') o = mid(a, b);
  else if(kind === 'insidepf') o = mid(a, m);
  const dx = m.x - o.x, dy = m.y - o.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const ray = (p) => [p, { x: p.x + ux * 8000, y: p.y + uy * 8000 }];
  return { o, m, b, c, ray, ux, uy };
}
function pfDraw(h, kind){
  if(h.s.length < 3) return h.preview();
  const g = pfGeom(h, kind), S = h.S;
  const offs = h.levels().map(l => l.v);
  // lineas paralelas a la mediana: nivel 1 = las puntas (B y C); otros niveles en proporcion
  const at = k => ({ x: g.m.x + (g.b.x - g.m.x) * k, y: g.m.y + (g.b.y - g.m.y) * k });
  const lines = h.levels().map(l => ({ l, up: g.ray(at(l.v)), dn: g.ray(at(-l.v)) }));
  if(S.fill && S.fill.on){
    const sorted = [0].concat(offs).sort((x, y) => x - y);
    for(let i = 0; i < sorted.length - 1; i++){
      [1, -1].forEach(sg => { const r1 = g.ray(at(sg * sorted[i])), r2 = g.ray(at(sg * sorted[i + 1])); h.fillPoly([r1[0], r1[1], r2[1], r2[0]], h.levelColor(sorted[i + 1]), 8); });
    }
  }
  h.stroke(); h.c.setLineDash([3, 3]); h.line(g.b, g.c); h.line(h.s[0], g.o); h.c.setLineDash([]);
  const med = g.ray(g.o); h.line(med[0], med[1]);
  lines.forEach(x => { h.strokeLevel(x.l); h.line(x.up[0], x.up[1]); h.line(x.dn[0], x.dn[1]); });
}
function pfShapes(h, kind){ if(h.s.length < 3) return [{ pts: h.s }]; const g = pfGeom(h, kind), out = [{ pts: g.ray(g.o) }, seg(g.b, g.c)];
  h.levels().forEach(l => { const at = k => ({ x: g.m.x + (g.b.x - g.m.x) * k, y: g.m.y + (g.b.y - g.m.y) * k }); out.push({ pts: g.ray(at(l.v)) }, { pts: g.ray(at(-l.v)) }); }); return out; }
[['pitchfork', 'Tridente'], ['schiff', 'Tridente de Schiff'], ['mschiff', 'Tridente de Schiff modificado'], ['insidepf', 'Tridente interior']].forEach(([k, name]) =>
  def(k, { points: 3, name, caps: { line: true, fill: true, levels: true }, group: 'tridentes', reach: 'right', pointNames: ['Origen', 'Punta superior', 'Punta inferior'],
    style(s){ s.levels = JSON.parse(JSON.stringify(PF_LEVELS)); s.fill.on = true; s.fill.op = 8; },
    draw: h => pfDraw(h, k), shapes: h => pfShapes(h, k) }));

/* ======================================== FIBONACCI ======================================== */
/* texto de cada nivel: "0.618 (92 744,05)" segun las opciones de la herramienta */
function fibTxt(h, l, price){ const S = h.S, a = S.lblOn !== false ? fmtR(l.v) : '', b = S.prOn !== false && price != null ? '(' + h.fmt(price) + ')' : ''; return (a + ' ' + b).trim(); }
function fibLevelsH(h, getY, x1, x2){
  const L = h.levels(), S = h.S, c = h.c;
  if(S.zfill !== false) for(let i = 0; i < L.length - 1; i++){ const ya = getY(L[i]), yb = getY(L[i + 1]); if(ya != null && yb != null){ c.fillStyle = h.rgba(L[i + 1].color, S.zop == null ? 12 : S.zop); c.fillRect(x1, Math.min(ya, yb), x2 - x1, Math.abs(yb - ya)); } }
  L.forEach(l => { const y = getY(l); if(y == null) return; h.strokeLevel(l); h.line({ x: x1, y }, { x: x2, y });
    const t = fibTxt(h, l, l._price); if(t) h.text(t, S.lblPos === 'right' ? x2 - 3 : x1 + 3, y - 2, { color: l.color, size: 11, bold: true, align: S.lblPos === 'right' ? 'right' : 'left', base: 'bottom' }); });
}
function fibRange(h, a, b){ let x1 = Math.min(a.x, b.x), x2 = Math.max(a.x, b.x); if(h.S.extL) x1 = 0; if(h.S.extR) x2 = h.W; return [x1, x2]; }
const fibCaps = { levels: true, ext: true, fiblbl: true, line: true };
def('fib', { points: 2, name: 'Retroceso de Fibonacci', caps: fibCaps, group: 'fib', pointNames: ['Inicio del movimiento', 'Final del movimiento'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_RET)); s.line = { color: '#787b86', op: 100, width: 1, dash: 'dashed' }; s.zfill = true; s.zop = 12; s.prOn = true; s.rev = false; s.lblPos = 'left'; },
  draw(h){ const [a, b] = h.d.points, [x1, x2] = fibRange(h, h.s[0], h.s[1] || h.s[0]);
    const pr = l => { const k = h.S.rev ? 1 - l.v : l.v; l._price = b.p + (a.p - b.p) * k; return h.yOf(l._price); };
    fibLevelsH(h, pr, x1, x2); h.stroke(); h.line(h.s[0], h.s[1]); },
  shapes(h){ const [a, b] = h.d.points, [x1, x2] = fibRange(h, h.s[0], h.s[1]); return h.levels().map(l => { const y = h.yOf(b.p + (a.p - b.p) * (h.S.rev ? 1 - l.v : l.v)); return seg({ x: x1, y }, { x: x2, y }); }).concat([seg(h.s[0], h.s[1])]); } });
def('fibext', { points: 3, name: 'Extensión de Fibonacci en función de las tendencias', caps: fibCaps, group: 'fib',
  pointNames: ['Inicio del impulso', 'Fin del impulso', 'Fin del retroceso'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_EXT)); s.line = { color: '#787b86', op: 100, width: 1, dash: 'dashed' }; s.zfill = true; s.zop = 10; s.prOn = true; s.rev = false; s.lblPos = 'left'; },
  draw(h){ h.stroke(); h.c.setLineDash([4, 4]); h.c.beginPath(); h.s.forEach((p, i) => i ? h.c.lineTo(p.x, p.y) : h.c.moveTo(p.x, p.y)); h.c.stroke(); h.c.setLineDash([]);
    if(h.s.length < 3) return;
    const [a, b, c] = h.d.points, x1 = h.S.extL ? 0 : h.s[2].x, x2 = h.S.extR ? h.W : h.s[2].x + Math.max(80, Math.abs(h.s[1].x - h.s[0].x));
    fibLevelsH(h, l => { l._price = c.p + (b.p - a.p) * (h.S.rev ? -l.v : l.v); return h.yOf(l._price); }, x1, x2); },
  shapes(h){ if(h.s.length < 3) return [{ pts: h.s }]; const [a, b, c] = h.d.points, x1 = h.s[2].x, x2 = h.s[2].x + Math.max(80, Math.abs(h.s[1].x - h.s[0].x));
    return [{ pts: h.s }].concat(h.levels().map(l => { const y = h.yOf(c.p + (b.p - a.p) * l.v); return seg({ x: x1, y }, { x: x2, y }); })); },
  reachX(h){ return h.s.length > 2 ? h.s[2].x + Math.max(80, Math.abs(h.s[1].x - h.s[0].x)) : null; } });
def('fibchannel', { points: 3, name: 'Canal de Fibonacci', caps: fibCaps, group: 'fib', pointNames: ['Inicio', 'Final', 'Ancho (nivel 1)'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_CH)); s.zfill = true; s.zop = 10; },
  draw(h){ if(h.s.length < 3) return h.preview();
    const off = chanOffset(h), [p0] = h.d.points, dy = h.yOf(p0.p + off) - h.s[0].y, L = h.levels(), S = h.S;
    const lineAt = k => h.lineExt({ x: h.s[0].x, y: h.s[0].y + dy * k }, { x: h.s[1].x, y: h.s[1].y + dy * k });
    if(S.zfill !== false) for(let i = 0; i < L.length - 1; i++){ const A = lineAt(L[i].v), B = lineAt(L[i + 1].v); h.fillPoly([A[0], A[1], B[1], B[0]], L[i + 1].color, S.zop == null ? 10 : S.zop); }
    L.forEach(l => { const e = lineAt(l.v); h.strokeLevel(l); h.line(e[0], e[1]); if(S.lblOn !== false) h.text(fmtR(l.v), e[0].x + 3, e[0].y - 2, { color: l.color, size: 11, bold: true, align: 'left', base: 'bottom' }); }); },
  shapes(h){ if(h.s.length < 3) return [seg(h.s[0], h.s[1])]; const off = chanOffset(h), dy = h.yOf(h.d.points[0].p + off) - h.s[0].y;
    return h.levels().map(l => { const e = h.lineExt({ x: h.s[0].x, y: h.s[0].y + dy * l.v }, { x: h.s[1].x, y: h.s[1].y + dy * l.v }); return seg(e[0], e[1]); }); } });
/* zona horaria: lineas verticales en las velas inicio + n * (distancia entre los 2 puntos), n de la serie de Fibonacci */
function vLines(h, xs, labels){ const c = h.c; h.levels().forEach((l, i) => { const x = xs(l); if(x == null) return; h.strokeLevel(l); h.line({ x, y: 0 }, { x, y: h.H }); if(h.S.lblOn !== false) h.text(labels ? labels(l) : fmtR(l.v), x + 3, h.H - 6, { color: l.color, size: 11, bold: true, align: 'left', base: 'bottom' }); }); void c; }
def('fibtime', { points: 2, name: 'Zona horaria de Fibonacci', caps: { levels: true, fiblbl: true }, group: 'fib', reach: 'right', pointNames: ['Inicio (0)', 'Unidad de tiempo (1)'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_TZ)); },
  draw(h){ const [a, b] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t); if(la == null || lb == null) return;
    vLines(h, l => h.xOfL(la + (lb - la) * l.v)); h.stroke(); h.c.setLineDash([3, 3]); h.line(h.s[0], h.s[1]); h.c.setLineDash([]); },
  shapes(h){ const [a, b] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t); return h.levels().map(l => { const x = h.xOfL(la + (lb - la) * l.v); return seg({ x, y: 0 }, { x, y: h.H }); }); } });
def('fibtimeext', { points: 3, name: 'Proyección temporal de Fibonacci en función de las tendencias', caps: { levels: true, fiblbl: true }, group: 'fib', reach: 'right',
  pointNames: ['Inicio de la tendencia', 'Final de la tendencia', 'Punto de partida de la proyección'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_TE)); },
  draw(h){ h.stroke(); h.c.setLineDash([4, 4]); h.c.beginPath(); h.s.forEach((p, i) => i ? h.c.lineTo(p.x, p.y) : h.c.moveTo(p.x, p.y)); h.c.stroke(); h.c.setLineDash([]);
    if(h.s.length < 3) return; const [a, b, c] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t), lc = h.lOf(c.t);
    vLines(h, l => h.xOfL(lc + (lb - la) * l.v)); },
  shapes(h){ if(h.s.length < 3) return [{ pts: h.s }]; const [a, b, c] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t), lc = h.lOf(c.t);
    return [{ pts: h.s }].concat(h.levels().map(l => { const x = h.xOfL(lc + (lb - la) * l.v); return seg({ x, y: 0 }, { x, y: h.H }); })); } });
/* abanico de resistencia de velocidad: rayos desde A hacia los niveles de precio (en la vela de B) y de tiempo (en el precio de B) */
function fanRays(h){ const [a, b] = h.s, out = []; h.levels().forEach(l => { out.push({ l, to: { x: b.x, y: b.y + (a.y - b.y) * l.v }, kind: 'p' }); if(h.S.timeFan !== false && l.v > 0 && l.v < 1) out.push({ l, to: { x: b.x + (a.x - b.x) * l.v, y: b.y }, kind: 't' }); }); return out; }
def('fibfan', { points: 2, name: 'Abanico de Fibonacci de resistencia de velocidad', caps: { levels: true, fiblbl: true, line: true }, group: 'fib', reach: 'right',
  pointNames: ['Origen', 'Final'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_FAN)); s.line = { color: '#787b86', op: 60, width: 1, dash: 'solid' }; s.timeFan = true; s.grid = true; },
  draw(h){ if(h.s.length < 2) return h.preview(); const [a, b] = h.s, R = fanRays(h);
    if(h.S.grid){ h.stroke(); h.c.globalAlpha = 0.5; h.levels().forEach(l => { const y = b.y + (a.y - b.y) * l.v, x = b.x + (a.x - b.x) * l.v; h.line({ x: a.x, y }, { x: b.x, y }); h.line({ x, y: a.y }, { x, y: b.y }); }); h.c.globalAlpha = 1; }
    R.forEach(r => { h.strokeLevel(r.l); const e = far(a, r.to); h.line(a, e); if(h.S.lblOn !== false && r.kind === 'p') h.text(fmtR(r.l.v), r.to.x + 4, r.to.y, { color: r.l.color, size: 11, bold: true, align: 'left', base: 'middle' }); }); },
  shapes(h){ const [a] = h.s; return fanRays(h).map(r => seg(a, far(a, r.to))).concat([seg(h.s[0], h.s[1])]); } });
def('fibcircles', { points: 2, name: 'Círculos de Fibonacci', caps: { levels: true, fiblbl: true, line: true }, group: 'fib', pointNames: ['Centro', 'Radio (nivel 1)'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_CIRC)); s.line = { color: '#787b86', op: 60, width: 1, dash: 'dashed' }; },
  draw(h){ const [a, b] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y); h.stroke(); h.line(a, b || a);
    h.levels().forEach(l => { h.strokeLevel(l); h.c.beginPath(); h.c.arc(a.x, a.y, R * l.v, 0, Math.PI * 2); h.c.stroke(); if(h.S.lblOn !== false) h.text(fmtR(l.v), a.x + R * l.v + 3, a.y, { color: l.color, size: 11, bold: true, align: 'left', base: 'middle' }); }); },
  shapes(h){ const [a, b] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y); return h.levels().map(l => ({ pts: arcPts(a.x, a.y, R * l.v, R * l.v, 0, Math.PI * 2, 40), closed: true })); },
  extent(h){ const [a, b] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y) * Math.max(1, ...h.levels().map(l => l.v)); return [a.x - R, a.x + R]; } });
/* espiral aurea: pasa por B; crece x phi cada cuarto de vuelta */
function spiralPts(h){ const [a, b] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y), a0 = Math.atan2(b.y - a.y, b.x - a.x), dir = h.S.ccw ? -1 : 1, out = [];
  for(let th = -6 * Math.PI; th <= 2.5 * Math.PI; th += Math.PI / 48){ const r = R * Math.pow(PHI, th / (Math.PI / 2)); out.push({ x: a.x + r * Math.cos(a0 + dir * th), y: a.y + r * Math.sin(a0 + dir * th) }); }
  return out; }
def('fibspiral', { points: 2, name: 'Espiral de Fibonacci', caps: { line: true }, group: 'fib', pointNames: ['Centro', 'Radio inicial'], reach: 'full',
  style(s){ s.ccw = false; },
  draw(h){ h.stroke(); h.c.setLineDash([3, 3]); h.line(h.s[0], h.s[1]); h.c.setLineDash((h.S.line.dash === 'solid' ? [] : [6, 4])); h.poly(spiralPts(h)); },
  shapes(h){ return [{ pts: spiralPts(h) }, seg(h.s[0], h.s[1])]; } });
/* arcos de resistencia de velocidad: centro en B, radios = nivel x |AB|, del lado de A */
function arcsGeom(h){ const [a, b] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y), up = a.y < b.y; return { a, b, R, a0: up ? Math.PI : 0, a1: up ? 2 * Math.PI : Math.PI }; }
def('fibarcs', { points: 2, name: 'Arcos de Fibonacci de resistencia de velocidad', caps: { levels: true, fiblbl: true, line: true }, group: 'fib', pointNames: ['Inicio de la tendencia', 'Final de la tendencia (centro)'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_ARC)); s.line = { color: '#787b86', op: 60, width: 1, dash: 'dashed' }; s.full = false; },
  draw(h){ const g = arcsGeom(h); h.stroke(); h.line(g.a, g.b);
    h.levels().forEach(l => { h.strokeLevel(l); h.c.beginPath(); if(h.S.full) h.c.arc(g.b.x, g.b.y, g.R * l.v, 0, Math.PI * 2); else h.c.arc(g.b.x, g.b.y, g.R * l.v, g.a0, g.a1); h.c.stroke();
      if(h.S.lblOn !== false) h.text(fmtR(l.v), g.b.x, g.b.y + (g.a0 === Math.PI ? -g.R * l.v - 3 : g.R * l.v + 3), { color: l.color, size: 11, bold: true, align: 'center', base: g.a0 === Math.PI ? 'bottom' : 'top' }); }); },
  shapes(h){ const g = arcsGeom(h); return [seg(g.a, g.b)].concat(h.levels().map(l => ({ pts: h.S.full ? arcPts(g.b.x, g.b.y, g.R * l.v, g.R * l.v, 0, 2 * Math.PI, 40) : arcPts(g.b.x, g.b.y, g.R * l.v, g.R * l.v, g.a0, g.a1, 24) }))); },
  extent(h){ const g = arcsGeom(h), R = g.R * Math.max(1, ...h.levels().map(l => l.v)); return [g.b.x - R, g.b.x + R]; } });
/* cuna: centro A, B y C marcan los dos lados; arcos en nivel x |AB| entre los dos lados */
function wedgeGeom(h){ const [a, b, c] = h.s, R = Math.hypot(b.x - a.x, b.y - a.y), a1 = Math.atan2(b.y - a.y, b.x - a.x); let a2 = Math.atan2(c.y - a.y, c.x - a.x), da = a2 - a1;
  while(da > Math.PI) da -= 2 * Math.PI; while(da < -Math.PI) da += 2 * Math.PI; return { a, R, a1, da }; }
def('fibwedge', { points: 3, name: 'Cuña de Fibonacci', caps: { levels: true, fiblbl: true, line: true }, group: 'fib', pointNames: ['Centro', 'Lado 1 (radio)', 'Lado 2'],
  style(s){ s.levels = JSON.parse(JSON.stringify(FIB_WEDGE)); s.line = { color: '#787b86', op: 80, width: 1, dash: 'solid' }; },
  draw(h){ if(h.s.length < 3) return h.preview(); const g = wedgeGeom(h), Rm = g.R * Math.max(1, ...h.levels().map(l => l.v));
    h.stroke(); h.line(g.a, { x: g.a.x + Rm * Math.cos(g.a1), y: g.a.y + Rm * Math.sin(g.a1) }); h.line(g.a, { x: g.a.x + Rm * Math.cos(g.a1 + g.da), y: g.a.y + Rm * Math.sin(g.a1 + g.da) });
    h.levels().forEach(l => { h.strokeLevel(l); h.poly(arcPts(g.a.x, g.a.y, g.R * l.v, g.R * l.v, g.a1, g.a1 + g.da, 28));
      if(h.S.lblOn !== false){ const e = { x: g.a.x + g.R * l.v * Math.cos(g.a1), y: g.a.y + g.R * l.v * Math.sin(g.a1) }; h.text(fmtR(l.v), e.x + 3, e.y, { color: l.color, size: 11, bold: true, align: 'left', base: 'middle' }); } }); },
  shapes(h){ if(h.s.length < 3) return [{ pts: h.s }]; const g = wedgeGeom(h); return h.levels().map(l => ({ pts: arcPts(g.a.x, g.a.y, g.R * l.v, g.R * l.v, g.a1, g.a1 + g.da, 20) })).concat([seg(g.a, h.s[1]), seg(g.a, h.s[2])]); } });
/* abanico (pitchfan): rayos desde A hacia los niveles a lo largo de B-C (0,5 = mediana) */
def('pitchfan', { points: 3, name: 'Herramienta abanico', caps: { levels: true, fiblbl: true, line: true, fill: true }, group: 'fib', reach: 'right', pointNames: ['Origen', 'Punto 1', 'Punto 2'],
  style(s){ s.levels = JSON.parse(JSON.stringify(PITCHFAN)); s.fill.on = true; s.fill.op = 6; },
  draw(h){ if(h.s.length < 3) return h.preview(); const [a, b, c] = h.s, L = h.levels();
    if(h.S.fill && h.S.fill.on) for(let i = 0; i < L.length - 1; i++){ const p1 = lerp(b, c, L[i].v), p2 = lerp(b, c, L[i + 1].v); h.fillPoly([a, far(a, p1), far(a, p2)], L[i + 1].color, h.S.fill.op); }
    h.stroke(); h.c.setLineDash([3, 3]); h.line(b, c); h.c.setLineDash([]);
    L.forEach(l => { const p = lerp(b, c, l.v); h.strokeLevel(l); h.line(a, far(a, p)); if(h.S.lblOn !== false) h.text(fmtR(l.v), p.x + 4, p.y, { color: l.color, size: 11, bold: true, align: 'left', base: 'middle' }); }); },
  shapes(h){ if(h.s.length < 3) return [{ pts: h.s }]; const [a, b, c] = h.s; return h.levels().map(l => seg(a, far(a, lerp(b, c, l.v)))).concat([seg(b, c)]); } });

/* ======================================== GANN ======================================== */
function gannGrid(h, x0, y0, x1, y1, L, diag, arcs){
  const c = h.c, S = h.S;
  if(S.zfill !== false) for(let i = 0; i < L.length - 1; i++){ const ya = y0 + (y1 - y0) * L[i].v, yb = y0 + (y1 - y0) * L[i + 1].v; c.fillStyle = h.rgba(L[i + 1].color, S.zop == null ? 8 : S.zop); c.fillRect(Math.min(x0, x1), Math.min(ya, yb), Math.abs(x1 - x0), Math.abs(yb - ya)); }
  L.forEach(l => { h.strokeLevel(l); const y = y0 + (y1 - y0) * l.v, x = x0 + (x1 - x0) * l.v; h.line({ x: x0, y }, { x: x1, y }); h.line({ x, y: y0 }, { x, y: y1 });
    if(S.lblOn !== false){ h.text(fmtR(l.v), Math.min(x0, x1) - 4, y, { color: l.color, size: 10, align: 'right', base: 'middle' }); h.text(fmtR(l.v), x, Math.max(y0, y1) + 3, { color: l.color, size: 10, align: 'center', base: 'top' }); } });
  if(diag){ h.stroke(); c.globalAlpha = 0.8; h.line({ x: x0, y: y0 }, { x: x1, y: y1 }); h.line({ x: x0, y: y1 }, { x: x1, y: y0 }); c.globalAlpha = 1; }
  if(arcs){ h.stroke(); c.globalAlpha = 0.6; const rx = Math.abs(x1 - x0), ry = Math.abs(y1 - y0), sx = Math.sign(x1 - x0) || 1, sy = Math.sign(y1 - y0) || 1;
    [0.25, 0.5, 0.75, 1].forEach(k => { const a0 = sx > 0 ? (sy > 0 ? 0 : -Math.PI / 2) : (sy > 0 ? Math.PI / 2 : Math.PI); h.poly(arcPts(x0, y0, rx * k, ry * k, a0, a0 + Math.PI / 2, 24)); }); c.globalAlpha = 1; }
}
def('gannbox', { points: 2, name: 'Cuadrícula de Gann', caps: { levels: true, fiblbl: true, line: true }, group: 'gann', pointNames: ['Esquina 1', 'Esquina 2'],
  style(s){ s.levels = JSON.parse(JSON.stringify(GANN_BOX)); s.line = { color: '#787b86', op: 80, width: 1, dash: 'solid' }; s.diag = true; s.zfill = true; s.zop = 8; },
  draw(h){ const [a, b] = h.s; gannGrid(h, a.x, a.y, b.x, b.y, h.levels(), h.S.diag !== false, false); },
  shapes(h){ const [a, b] = h.s; return [{ pts: [a, { x: b.x, y: a.y }, b, { x: a.x, y: b.y }], closed: true, fill: true }]; } });
/* cuadrado fijo: el alto sale del ancho (en velas) x precio por vela (ratio, guardado al crearlo para que se vea cuadrado) */
function liveRatio(h){ const bw = h.barSpacing(), p0 = h.pOf(100), p1 = h.pOf(100 + bw); return p0 != null && p1 != null && Math.abs(p1 - p0) > 0 ? Math.abs(p1 - p0) : h.tick(); }
function sqFixedPts(h){ const [a, b] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t); const n = lb - la, r = h.S.ratio || liveRatio(h), pB = a.p + Math.abs(n) * r * (b.p >= a.p ? 1 : -1); return { a: h.s[0], b: { x: h.s[1].x, y: h.yOf(pB) } }; }
def('gannsqfixed', { points: 2, name: 'Cuadrado de Gann fijo', caps: { levels: true, fiblbl: true, line: true }, group: 'gann', pointNames: ['Esquina', 'Tamaño (velas)'],
  style(s){ s.levels = JSON.parse(JSON.stringify(GANN_SQ)); s.line = { color: '#787b86', op: 80, width: 1, dash: 'solid' }; s.diag = true; s.arcs = true; s.ratio = 0; s.zfill = true; s.zop = 6; },
  finish(d, h){ d.style = d.style || {}; d.style.ratio = liveRatio(h); }, // precio por vela: se ve cuadrado con la escala de ese momento
  handles(h){ const g = sqFixedPts(h); return [{ x: g.a.x, y: g.a.y, i: 0 }, { x: g.b.x, y: g.b.y, i: 1 }]; },
  draw(h){ if(h.s.length < 2) return; const g = sqFixedPts(h); if(g.b.y == null) return; gannGrid(h, g.a.x, g.a.y, g.b.x, g.b.y, h.levels(), h.S.diag !== false, h.S.arcs !== false); },
  shapes(h){ const g = sqFixedPts(h); return [{ pts: [g.a, { x: g.b.x, y: g.a.y }, g.b, { x: g.a.x, y: g.b.y }], closed: true, fill: true }]; } });
def('gannsquare', { points: 2, name: 'Cuadrado de Gann', caps: { levels: true, fiblbl: true, line: true }, group: 'gann', pointNames: ['Esquina 1', 'Esquina 2'],
  style(s){ s.levels = JSON.parse(JSON.stringify(GANN_SQ)); s.line = { color: '#787b86', op: 80, width: 1, dash: 'solid' }; s.diag = true; s.arcs = true; s.fan = true; s.zfill = true; s.zop = 6; },
  draw(h){ const [a, b] = h.s; gannGrid(h, a.x, a.y, b.x, b.y, h.levels(), h.S.diag !== false, h.S.arcs !== false);
    if(h.S.fan !== false){ h.stroke(); h.c.globalAlpha = 0.55; [0.25, 0.333, 0.5, 0.667, 0.75].forEach(k => { h.line(a, { x: b.x, y: a.y + (b.y - a.y) * k }); h.line(a, { x: a.x + (b.x - a.x) * k, y: b.y }); }); h.c.globalAlpha = 1; } },
  shapes(h){ const [a, b] = h.s; return [{ pts: [a, { x: b.x, y: a.y }, b, { x: a.x, y: b.y }], closed: true, fill: true }]; } });
def('gannfan', { points: 2, name: 'Abanico de Gann', caps: { levels: true, fiblbl: true, line: true, fill: true }, group: 'gann', reach: 'right', pointNames: ['Origen', 'Punto 1×1'],
  style(s){ s.levels = JSON.parse(JSON.stringify(GANN_FAN)); s.fill.on = true; s.fill.op = 6; },
  draw(h){ if(h.s.length < 2) return h.preview(); const [a, b] = h.s, dx = b.x - a.x, dy = b.y - a.y, L = h.levels();
    const to = l => ({ x: a.x + dx, y: a.y + dy * l.v });
    if(h.S.fill && h.S.fill.on) for(let i = 0; i < L.length - 1; i++) h.fillPoly([a, far(a, to(L[i])), far(a, to(L[i + 1]))], L[i + 1].color, h.S.fill.op);
    L.forEach(l => { h.strokeLevel(l); const e = far(a, to(l)); h.line(a, e); if(h.S.lblOn !== false){ const q = lerp(a, e, Math.min(0.9, 260 / (Math.hypot(e.x - a.x, e.y - a.y) || 1))); h.text(GANN_FAN_LBL[l.v] || fmtR(l.v), q.x + 3, q.y, { color: l.color, size: 11, bold: true, align: 'left', base: 'middle' }); } }); },
  shapes(h){ const [a, b] = h.s, dx = b.x - a.x, dy = b.y - a.y; return h.levels().map(l => seg(a, far(a, { x: a.x + dx, y: a.y + dy * l.v }))); } });

/* ======================================== PATRONES ======================================== */
function patLabels(h, names){ h.s.forEach((p, i) => { const nm = h.lbl(i, names[i]); if(!nm) return; const up = isHigh(h, i); h.badge(nm, p.x, p.y + (up ? -14 : 14)); }); }
// el punto i es un maximo local (su etiqueta va arriba)
function isHigh(h, i){ const s = h.s, p = s[i], a = s[i - 1], b = s[i + 1]; if(a && b) return p.y <= Math.min(a.y, b.y) + 0.001 || p.y < (a.y + b.y) / 2; if(b) return p.y < b.y; if(a) return p.y < a.y; return true; }
function ratio(h, i0, i1, j0, j1){ const P = h.d.points; if(!P[j1]) return null; const r = Math.abs(P[j1].p - P[j0].p) / (Math.abs(P[i1].p - P[i0].p) || 1); return r; }
function ratioLine(h, i, j, r){ if(r == null || !h.s[j]) return; h.c.save(); h.c.setLineDash([4, 3]); h.stroke(null, 0.7); h.line(h.s[i], h.s[j]); h.c.restore(); const m = mid(h.s[i], h.s[j]); h.label(fmtR(r), m.x, m.y, h.lineColor, '#fff', 'center'); }
function polyFill(h, idx){ const pts = idx.map(i => h.s[i]).filter(Boolean); if(pts.length === 3 && h.S.fill && h.S.fill.on) h.fillPoly(pts); }
const patCaps = { line: true, fill: true, labels: true };
function patternDef(type, name, n, names, extra){
  def(type, Object.assign({ points: n, name, caps: patCaps, group: 'patrones', pointNames: names,
    style(s){ s.lbls = names.slice(); s.fill.on = true; s.fill.op = 15; },
    shapes(h){ return [{ pts: h.s }]; } }, extra));
}
patternDef('xabcd', 'Patrón XABCD', 5, ['X', 'A', 'B', 'C', 'D'], {
  draw(h){ polyFill(h, [0, 1, 2]); polyFill(h, [2, 3, 4]); h.stroke(); h.poly(h.s);
    ratioLine(h, 0, 2, ratio(h, 0, 1, 1, 2)); ratioLine(h, 1, 3, ratio(h, 1, 2, 2, 3)); ratioLine(h, 2, 4, ratio(h, 2, 3, 3, 4)); ratioLine(h, 0, 4, ratio(h, 0, 1, 1, 4) != null ? Math.abs(h.d.points[4] ? (h.d.points[1].p - h.d.points[4].p) / ((h.d.points[1].p - h.d.points[0].p) || 1) : 0) : null);
    patLabels(h, ['X', 'A', 'B', 'C', 'D']); } });
patternDef('cypher', 'Patrón de cifrado', 5, ['X', 'A', 'B', 'C', 'D'], {
  draw(h){ polyFill(h, [0, 1, 2]); polyFill(h, [2, 3, 4]); h.stroke(); h.poly(h.s); const P = h.d.points;
    ratioLine(h, 0, 2, ratio(h, 0, 1, 1, 2)); // B como retroceso de XA
    if(P[3]) ratioLine(h, 0, 3, Math.abs(P[3].p - P[0].p) / (Math.abs(P[1].p - P[0].p) || 1)); // C como extension de XA
    if(P[4]) ratioLine(h, 2, 4, Math.abs(P[3].p - P[4].p) / (Math.abs(P[3].p - P[0].p) || 1)); // D como retroceso de XC
    patLabels(h, ['X', 'A', 'B', 'C', 'D']); } });
patternDef('headshoulders', 'Cabeza y hombros', 7, ['', 'Hombro izq.', '', 'Cabeza', '', 'Hombro der.', ''], {
  draw(h){ const s = h.s; polyFill(h, [0, 1, 2]); polyFill(h, [2, 3, 4]); polyFill(h, [4, 5, 6]); h.stroke(); h.poly(s);
    if(s[4]){ h.c.save(); h.stroke(null, 1); h.c.setLineDash([6, 4]); const e = h.lineExt(s[2], s[4], true, true); h.line(e[0], e[1]); h.c.restore(); h.text('Línea de cuello', s[4].x + 6, s[4].y + 4, { color: h.lineColor, size: 11, align: 'left', base: 'top' }); }
    patLabels(h, ['', 'Hombro izq.', '', 'Cabeza', '', 'Hombro der.', '']); } });
patternDef('abcd', 'Patrón ABCD', 4, ['A', 'B', 'C', 'D'], {
  style(s){ s.lbls = ['A', 'B', 'C', 'D']; s.fill.on = false; s.fill.op = 15; },
  draw(h){ h.stroke(); h.poly(h.s); ratioLine(h, 0, 2, ratio(h, 0, 1, 1, 2)); ratioLine(h, 1, 3, ratio(h, 1, 2, 2, 3)); patLabels(h, ['A', 'B', 'C', 'D']); } });
patternDef('trianglepat', 'Patrón de triángulo', 4, ['A', 'B', 'C', 'D'], {
  draw(h){ const s = h.s; h.stroke(); h.poly(s);
    if(s.length === 4){ // lineas de los maximos (A-C) y de los minimos (B-D) hasta que se cruzan
      const X = lineX(s[0], s[2], s[1], s[3]), endX = X && X.x > s[3].x ? X : null;
      const e1 = endX ? [s[0], endX] : h.lineExt(s[0], s[2], false, true), e2 = endX ? [s[1], endX] : h.lineExt(s[1], s[3], false, true);
      if(h.S.fill && h.S.fill.on) h.fillPoly(endX ? [s[0], endX, s[1]] : [e1[0], e1[1], e2[1], e2[0]]);
      h.line(e1[0], e1[1]); h.line(e2[0], e2[1]); }
    patLabels(h, ['A', 'B', 'C', 'D']); } });
function lineX(a, b, c, d){ const den = (a.x - b.x) * (c.y - d.y) - (a.y - b.y) * (c.x - d.x); if(Math.abs(den) < 1e-9) return null; const t = ((a.x - c.x) * (c.y - d.y) - (a.y - c.y) * (c.x - d.x)) / den; return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) }; }
patternDef('threedrives', 'Patrón de tres impulsos', 7, ['', 'Impulso 1', '', 'Impulso 2', '', 'Impulso 3', ''], {
  style(s){ s.lbls = ['', 'Impulso 1', '', 'Impulso 2', '', 'Impulso 3', '']; s.fill.on = false; s.fill.op = 15; },
  draw(h){ h.stroke(); h.poly(h.s); ratioLine(h, 1, 3, ratio(h, 2, 1, 2, 3)); ratioLine(h, 3, 5, ratio(h, 4, 3, 4, 5)); patLabels(h, ['', 'Impulso 1', '', 'Impulso 2', '', 'Impulso 3', '']); } });

/* ======================================== ONDAS DE ELLIOTT ======================================== */
function ewDef(type, name, n, set){
  def(type, { points: n, name, caps: { line: true, labels: true, ewdeg: true }, group: 'elliott',
    pointNames: ['Inicio'].concat(EW_DEG[set][0]),
    style(s){ s.deg = '0'; s.lbls = [''].concat(EW_DEG[set][0]); s.line = { color: '#2962ff', op: 100, width: 2, dash: 'solid' }; s.lblColor = '#2962ff'; },
    labelsFor(S){ const base = [''].concat(EW_DEG[set][+S.deg || 0] || EW_DEG[set][0]); return base; },
    draw(h){ h.stroke(); h.poly(h.s); const base = [''].concat(EW_DEG[set][+h.S.deg || 0] || EW_DEG[set][0]);
      h.s.forEach((p, i) => { const nm = h.lbl(i, base[i], true); if(!nm) return; const up = isHigh(h, i); h.ewBadge(nm, p.x, p.y + (up ? -16 : 16)); }); },
    shapes(h){ return [{ pts: h.s }]; } });
}
ewDef('ewimpulse', 'Onda de impulso de Elliott (12345)', 6, 'impulse');
ewDef('ewcorrection', 'Onda de corrección de Elliott (ABC)', 4, 'correction');
ewDef('ewtriangle', 'Onda triangular de Elliott (ABCDE)', 6, 'triangle');
ewDef('ewdouble', 'Onda doble combinada de Elliott (WXY)', 4, 'double');
ewDef('ewtriple', 'Onda triple combinada de Elliott (WXYXZ)', 6, 'triple');

/* ======================================== CICLOS ======================================== */
function cycleXs(h){ const [a, b] = h.d.points, la = h.lOf(a.t), lb = h.lOf(b.t); if(la == null || lb == null || Math.abs(lb - la) < 0.5) return []; const st = lb - la, out = [];
  const xa = h.xOfL(la), xb = h.xOfL(lb), px = Math.abs(xb - xa); if(px < 3) return [];
  const kMin = Math.ceil((0 - xa) / (xb - xa) * 1) - 1, kMax = Math.floor((h.W - xa) / (xb - xa)) + 1;
  for(let k = Math.max(-400, Math.min(kMin, kMax)); k <= Math.min(400, Math.max(kMin, kMax)); k++){ const x = h.xOfL(la + st * k); if(x != null) out.push({ k, x }); }
  return out; }
def('cyclelines', { points: 2, name: 'Líneas cíclicas', caps: { line: true }, group: 'ciclos', reach: 'full', pointNames: ['Inicio del ciclo', 'Fin del ciclo'],
  style(s){ s.line = { color: '#5b8def', op: 80, width: 1, dash: 'solid' }; },
  draw(h){ h.stroke(); cycleXs(h).forEach(c => h.line({ x: c.x, y: 0 }, { x: c.x, y: h.H })); h.c.setLineDash([3, 3]); h.line(h.s[0], h.s[1]); },
  shapes(h){ return cycleXs(h).map(c => seg({ x: c.x, y: 0 }, { x: c.x, y: h.H })); } });
def('timecycles', { points: 2, name: 'Ciclos de tiempo', caps: { line: true, fill: true }, group: 'ciclos', reach: 'full', pointNames: ['Inicio del ciclo', 'Fin del ciclo'],
  style(s){ s.fill.on = true; s.fill.op = 8; },
  draw(h){ const y0 = h.s[0].y, xs = cycleXs(h); h.stroke();
    for(let i = 0; i < xs.length - 1; i++){ const cx = (xs[i].x + xs[i + 1].x) / 2, r = Math.abs(xs[i + 1].x - xs[i].x) / 2, up = h.s[1].y <= y0;
      const pts = arcPts(cx, y0, r, r, up ? Math.PI : 0, up ? 2 * Math.PI : Math.PI, 30); if(h.S.fill && h.S.fill.on) h.fillPoly(pts); h.poly(pts); } },
  shapes(h){ const y0 = h.s[0].y, xs = cycleXs(h), out = []; for(let i = 0; i < xs.length - 1; i++){ const cx = (xs[i].x + xs[i + 1].x) / 2, r = Math.abs(xs[i + 1].x - xs[i].x) / 2, up = h.s[1].y <= y0; out.push({ pts: arcPts(cx, y0, r, r, up ? Math.PI : 0, up ? 2 * Math.PI : Math.PI, 16) }); } return out; } });
/* linea del seno: A = cresta, B = valle (medio periodo) */
function sinePts(h){ const [a, b] = h.s, half = b.x - a.x; if(Math.abs(half) < 2) return [a, b]; const midY = (a.y + b.y) / 2, amp = (a.y - b.y) / 2, out = [];
  for(let x = -10; x <= h.W + 10; x += 3) out.push({ x, y: midY + amp * Math.cos(Math.PI * (x - a.x) / half) }); return out; }
def('sineline', { points: 2, name: 'Línea del seno', caps: { line: true }, group: 'ciclos', reach: 'full', pointNames: ['Cresta', 'Valle'],
  draw(h){ h.stroke(); h.poly(sinePts(h)); }, shapes(h){ return [{ pts: sinePts(h) }]; } });

/* ======================================== ANOTACIONES ======================================== */
const noteStyle = (bg, col) => s => { s.txt = { color: col || '#ffffff', op: 100, size: 13, bold: false, italic: false, bg: { on: true, color: bg, op: 95 }, border: { on: false, color: bg, op: 100 } }; s.line = { color: bg, op: 100, width: 2, dash: 'solid' }; };
const annCaps = { color: true, text: 'free' };
/* nota anclada: un icono; el texto se ve al pasar el mouse o con el dibujo seleccionado (o siempre, si se elige) */
def('note', { points: 1, name: 'Nota', caps: annCaps, group: 'texto', askText: true,
  style(s){ noteStyle('#2962ff')(s); s.always = false; },
  draw(h){ const p = h.s[0], c = h.c; c.fillStyle = h.lineColor; c.beginPath(); h.rr(p.x - 11, p.y - 11, 22, 22, 4); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(p.x - 5, p.y - 4); c.lineTo(p.x + 5, p.y - 4); c.moveTo(p.x - 5, p.y); c.lineTo(p.x + 5, p.y); c.moveTo(p.x - 5, p.y + 4); c.lineTo(p.x + 2, p.y + 4); c.stroke();
    if(h.sel || h.hov || h.S.always) h.bubble(p.x + 16, p.y - 12, 'left'); },
  hit(h, x, y){ const p = h.s[0]; return Math.abs(x - p.x) <= 12 && Math.abs(y - p.y) <= 12; } });
def('pin', { points: 1, name: 'Fijar', caps: annCaps, group: 'texto', askText: true,
  style(s){ noteStyle('#f23645')(s); s.always = false; },
  draw(h){ const p = h.s[0], c = h.c; c.fillStyle = h.lineColor; c.beginPath(); c.arc(p.x, p.y - 18, 9, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(p.x - 6, p.y - 12); c.lineTo(p.x, p.y); c.lineTo(p.x + 6, p.y - 12); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y - 18, 3.5, 0, Math.PI * 2); c.fill();
    if(h.sel || h.hov || h.S.always) h.bubble(p.x + 14, p.y - 30, 'left'); },
  hit(h, x, y){ const p = h.s[0]; return Math.abs(x - p.x) <= 10 && y >= p.y - 28 && y <= p.y + 2; } });
def('comment', { points: 1, name: 'Comentario', caps: annCaps, group: 'texto', askText: true,
  style: noteStyle('#2a2e39', '#e6e9f2'),
  draw(h){ const p = h.s[0], b = h.bubble(p.x - 14, p.y - 18, 'left', true); if(!b) return; const c = h.c; c.fillStyle = h.bgColor(); c.beginPath(); c.moveTo(p.x - 4, b.y + b.h - 1); c.lineTo(p.x, p.y); c.lineTo(p.x + 8, b.y + b.h - 1); c.closePath(); c.fill(); },
  hit(h, x, y){ const b = h.bubbleBox(h.s[0].x - 14, h.s[0].y - 18, 'left', true); return b && x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 2 && y <= h.s[0].y + 2; } });
/* leyenda (callout): A = a donde apunta, B = la caja de texto */
def('callout', { points: 2, name: 'Leyenda', caps: annCaps, group: 'texto', askText: true, pointNames: ['Punto señalado', 'Caja de texto'],
  style: noteStyle('#2962ff'),
  draw(h){ const [a, b] = h.s; if(!b) return; const box = h.bubbleBox(b.x, b.y, 'center'); if(!box) return; const c = h.c;
    c.fillStyle = h.bgColor(); const cx = box.x + box.w / 2, cy = box.y + box.h / 2, w = Math.min(14, box.w / 3);
    c.beginPath(); if(Math.abs(a.y - cy) > Math.abs(a.x - cx) * box.h / box.w){ const yy = a.y < cy ? box.y + 1 : box.y + box.h - 1; c.moveTo(cx - w, yy); c.lineTo(a.x, a.y); c.lineTo(cx + w, yy); } else { const xx = a.x < cx ? box.x + 1 : box.x + box.w - 1; c.moveTo(xx, cy - w / 2); c.lineTo(a.x, a.y); c.lineTo(xx, cy + w / 2); } c.closePath(); c.fill();
    h.bubble(b.x, b.y, 'center'); },
  hit(h, x, y, tol){ const [a, b] = h.s, box = h.bubbleBox(b.x, b.y, 'center'); return (box && x >= box.x - 2 && x <= box.x + box.w + 2 && y >= box.y - 2 && y <= box.y + box.h + 2) || h.distSeg(x, y, a, b) <= tol; } });
/* nota de precio: A = el precio que se anota, B = donde va la etiqueta */
def('pricenote', { points: 2, name: 'Nota de precio', caps: { color: true, text: 'free' }, group: 'texto', pointNames: ['Precio', 'Etiqueta'],
  style: noteStyle('#2962ff'),
  draw(h){ const [a, b] = h.s, c = h.c; c.fillStyle = h.lineColor; c.beginPath(); c.arc(a.x, a.y, 3.5, 0, Math.PI * 2); c.fill(); if(!b) return;
    h.stroke(null, 1); h.line(a, b); const txt = (h.d.text ? h.d.text + ' ' : '') + h.fmt(h.d.points[0].p); h.label(txt, b.x, b.y, h.bgColor(), h.txtColor(), b.x >= a.x ? 'left' : 'right'); },
  hit(h, x, y, tol){ const [a, b] = h.s; return Math.hypot(x - a.x, y - a.y) <= tol + 4 || h.distSeg(x, y, a, b) <= tol || (Math.abs(y - b.y) <= 10 && (b.x >= a.x ? x >= b.x && x <= b.x + 160 : x <= b.x && x >= b.x - 160)); } });
def('pricelabel', { points: 1, name: 'Etiqueta de precio', caps: { color: true, text: 'free' }, group: 'texto',
  style: noteStyle('#089981'),
  draw(h){ const p = h.s[0], c = h.c, txt = (h.d.text ? h.d.text + ' ' : '') + h.fmt(h.d.points[0].p);
    c.font = '600 12px "Space Grotesk", sans-serif'; const w = c.measureText(txt).width + 14, x = p.x + 8;
    c.fillStyle = h.bgColor(); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(x, p.y - 11); c.lineTo(x + w, p.y - 11); c.lineTo(x + w, p.y + 11); c.lineTo(x, p.y + 11); c.closePath(); c.fill();
    c.fillStyle = h.txtColor(); c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(txt, x + 7, p.y + 0.5); },
  hit(h, x, y){ const p = h.s[0]; return x >= p.x - 2 && x <= p.x + 180 && Math.abs(y - p.y) <= 12; } });
/* senal (signpost): un poste desde la vela hacia arriba con un cartel */
def('signpost', { points: 1, name: 'Señal', caps: annCaps, group: 'texto', askText: true,
  style(s){ noteStyle('#2962ff')(s); s.postH = 46; },
  draw(h){ const p = h.s[0], c = h.c, H0 = h.S.postH || 46; h.stroke(null, 1.5); h.line(p, { x: p.x, y: p.y - H0 }); c.fillStyle = h.lineColor; c.beginPath(); c.arc(p.x, p.y, 3, 0, Math.PI * 2); c.fill();
    h.bubble(p.x, p.y - H0 - 2, 'center', false, 'bottom'); },
  hit(h, x, y){ const p = h.s[0], H0 = h.S.postH || 46, b = h.bubbleBox(p.x, p.y - H0 - 2, 'center', false, 'bottom'); return (Math.abs(x - p.x) <= 6 && y <= p.y + 4 && y >= p.y - H0) || (b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h); } });
def('flagmark', { points: 1, name: 'Marca con bandera', caps: { color: true }, group: 'texto',
  style(s){ s.line = { color: '#f23645', op: 100, width: 2, dash: 'solid' }; },
  draw(h){ const p = h.s[0], c = h.c; c.strokeStyle = h.lineColor; c.lineWidth = 2; c.setLineDash([]); h.line(p, { x: p.x, y: p.y - 26 }); c.fillStyle = h.lineColor; c.beginPath(); c.moveTo(p.x, p.y - 26); c.lineTo(p.x + 16, p.y - 21); c.lineTo(p.x, p.y - 15); c.closePath(); c.fill(); },
  hit(h, x, y){ const p = h.s[0]; return x >= p.x - 4 && x <= p.x + 17 && y >= p.y - 27 && y <= p.y + 3; } });
/* tabla: filas separadas por salto de linea, columnas por "|". La primera fila va en negrita */
function tableGeom(h){ const rows = String(h.d.text || '').split('\n').filter(r => r.trim() !== '').map(r => r.split('|').map(c => c.trim())); if(!rows.length) return null;
  const T = h.S.txt, cx = h.measure(), cols = Math.max(...rows.map(r => r.length)), widths = new Array(cols).fill(0), fs = T.size, padX = 8, rh = fs + 10;
  rows.forEach((r, ri) => r.forEach((cell, ci) => { cx.font = (ri === 0 ? '700 ' : '500 ') + fs + 'px "Space Grotesk", sans-serif'; widths[ci] = Math.max(widths[ci], cx.measureText(cell).width + padX * 2); }));
  const p = h.s[0]; return { rows, widths, rh, x: p.x, y: p.y, w: widths.reduce((a, b) => a + b, 0), h: rh * rows.length, fs }; }
def('table', { points: 1, name: 'Tabla', caps: { text: 'free' }, group: 'texto', askText: true,
  style(s){ s.txt = { color: '#e6e9f2', op: 100, size: 12, bold: false, italic: false, bg: { on: true, color: '#1e222d', op: 95 }, border: { on: true, color: '#434651', op: 100 } }; },
  draw(h){ const g = tableGeom(h), c = h.c, T = h.S.txt; if(!g){ c.strokeStyle = '#787b86'; c.setLineDash([3, 3]); c.strokeRect(h.s[0].x, h.s[0].y, 80, 24); c.setLineDash([]); return; }
    if(T.bg.on){ c.fillStyle = h.rgba(T.bg.color, T.bg.op); c.fillRect(g.x, g.y, g.w, g.h); }
    c.fillStyle = h.rgba(T.bg.on ? '#ffffff' : T.color, 6); c.fillRect(g.x, g.y, g.w, g.rh);
    c.strokeStyle = h.rgba(T.border.color, T.border.on ? T.border.op : 40); c.lineWidth = 1; c.setLineDash([]);
    c.strokeRect(g.x + 0.5, g.y + 0.5, g.w, g.h); let xx = g.x; g.widths.slice(0, -1).forEach(w => { xx += w; h.line({ x: Math.round(xx) + 0.5, y: g.y }, { x: Math.round(xx) + 0.5, y: g.y + g.h }); });
    for(let r = 1; r < g.rows.length; r++) h.line({ x: g.x, y: g.y + r * g.rh + 0.5 }, { x: g.x + g.w, y: g.y + r * g.rh + 0.5 });
    c.fillStyle = h.rgba(T.color, T.op); c.textBaseline = 'middle'; c.textAlign = 'left';
    g.rows.forEach((row, ri) => { let x = g.x; row.forEach((cell, ci) => { c.font = (ri === 0 ? '700 ' : '500 ') + g.fs + 'px "Space Grotesk", sans-serif'; c.fillText(cell, x + 8, g.y + ri * g.rh + g.rh / 2 + 0.5); x += g.widths[ci]; }); }); },
  hit(h, x, y){ const g = tableGeom(h) || { x: h.s[0].x, y: h.s[0].y, w: 80, h: 24 }; return x >= g.x - 3 && x <= g.x + g.w + 3 && y >= g.y - 3 && y <= g.y + g.h + 3; },
  extent(h){ const g = tableGeom(h); return g ? [g.x, g.x + g.w] : null; } });
/* emoji / sticker: un caracter grande en el punto */
def('emoji', { points: 1, name: 'Emoji / sticker', caps: { text: 'emoji' }, group: 'texto', askText: true,
  style(s){ s.size = 28; },
  draw(h){ const p = h.s[0], c = h.c, z = h.S.size || 28; c.font = z + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(h.d.text || '⭐').slice(0, 8), p.x, p.y);
    if(h.sel || h.hov){ c.strokeStyle = 'rgba(91,141,239,.6)'; c.setLineDash([3, 3]); c.strokeRect(p.x - z * 0.7, p.y - z * 0.7, z * 1.4, z * 1.4); c.setLineDash([]); } },
  hit(h, x, y){ const p = h.s[0], z = (h.S.size || 28) * 0.7; return Math.abs(x - p.x) <= z && Math.abs(y - p.y) <= z; } });
/* imagen: se elige un archivo; se guarda achicada dentro del dibujo (d.img). A y B son dos esquinas */
const IMG_CACHE = new Map();
function imgOf(src){ if(!src) return null; let im = IMG_CACHE.get(src); if(!im){ im = new Image(); im.src = src; IMG_CACHE.set(src, im); if(IMG_CACHE.size > 60) IMG_CACHE.delete(IMG_CACHE.keys().next().value); } return im.complete && im.naturalWidth ? im : null; }
def('image', { points: 2, name: 'Imagen', caps: { line: true }, group: 'texto', pointNames: ['Esquina 1', 'Esquina 2'],
  style(s){ s.line = { color: '#787b86', op: 0, width: 1, dash: 'solid' }; s.imgOp = 100; },
  draw(h){ const [a, b] = h.s; if(!b) return; const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y), w = Math.abs(b.x - a.x), hh = Math.abs(b.y - a.y), c = h.c, im = imgOf(h.d.img);
    if(im){ c.globalAlpha = (h.S.imgOp == null ? 100 : h.S.imgOp) / 100; c.drawImage(im, x, y, w, hh); c.globalAlpha = 1; } else { c.fillStyle = 'rgba(120,123,134,.15)'; c.fillRect(x, y, w, hh); h.text(h.d.img ? 'Cargando imagen…' : 'Sin imagen', x + w / 2, y + hh / 2, { color: '#9598a1', size: 12, align: 'center', base: 'middle' }); if(h.d.img) h.later(); }
    if(h.S.line.op > 0){ h.stroke(); c.strokeRect(x, y, w, hh); } },
  hit(h, x, y, tol){ const [a, b] = h.s; return x >= Math.min(a.x, b.x) - tol && x <= Math.max(a.x, b.x) + tol && y >= Math.min(a.y, b.y) - tol && y <= Math.max(a.y, b.y) + tol; } });

window.GPDibujosExt = { tools: T, EW_DEG, EW_DEG_NAMES, imgOf };
})();
