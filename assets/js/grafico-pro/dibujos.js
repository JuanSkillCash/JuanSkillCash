/* Grafico Pro - DIBUJOS (dic-2026). Herramientas propias (no un paquete externo: los que hay para
   Lightweight Charts v5 son de una sola persona, version 0.x y sin licencia confirmada).
   Se dibujan con una "primitiva" de Lightweight Charts pegada a la serie principal, asi se mueven y
   escalan solas con el grafico. Cada dibujo guarda sus puntos en TIEMPO (seg UTC) + PRECIO, no en
   pixeles: siguen en su lugar al cambiar de temporalidad o de zoom.

   FASE 3 (dic-2026, ver docs/plan-dibujos-grafico-pro.md), etapas 1-3:
   - Modelo v2: { v:2, id, type, points:[{t,p}], text, pattern, style, locked, hidden, vis }.
     Los dibujos viejos ({color}) se migran solos al leerlos (migrate()).
   - style: lo que el usuario cambio sobre los valores por defecto de la herramienta (defStyle()).
     CAPS dice que se puede configurar en cada herramienta (linea, relleno, texto, linea media...).
   - Seleccion de uno o varios (Ctrl/Cmd+clic, Ctrl/Cmd+arrastrar un area), umbral antes de mover,
     en tactil el primer toque solo selecciona (asi se puede desplazar el grafico tocando un dibujo),
     Shift (45 grados / cuadrado / mover solo en horizontal o vertical), flechas del teclado (1 vela /
     1 tick), deshacer/rehacer (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z), clonar (Ctrl+arrastrar), copiar/pegar
     (Ctrl+C / Ctrl+V, tambien a otro par), bloquear, ocultar, orden visual.
   - Mover y contar velas por INDICE de vela (no sumando segundos): no se deforma en mensual ni con huecos.
   - Etiquetas en los ejes (precio y fecha de cada punto) del dibujo seleccionado.
   La barra flotante, el menu del clic derecho y la ventana de propiedades estan en dibujos-ui.js.

   Uso: const d = GPDibujos.create({ chart, series, container, getBars, tfSec, fmt, fmtTime, tick, isVisible,
          symbol, lastPrice, defaultStyle, onChange, onSelect, onToolDone, onMulti, onEdit, onContext, onTextNew }) */
(function(){
'use strict';

const COLOR = '#5b8def';
const FIB_LEVELS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
const FIB_COLORS = ['#787b86', '#f23645', '#ff9800', '#4caf50', '#089981', '#00bcd4', '#787b86'];
const EXT_LEVELS = [0, 0.382, 0.5, 0.618, 1, 1.272, 1.618, 2, 2.618];
const EXT_COLORS = ['#787b86', '#ff9800', '#4caf50', '#089981', '#5b8def', '#00bcd4', '#f23645', '#9c27b0', '#e91e63'];
const POINTS_NEEDED = { trend: 2, ray: 2, hline: 1, rect: 2, fib: 2, fibext: 3, regression: 2, long: 2, short: 2, text: 1, measure: 2,
  // 'multi' = varios toques (se termina con doble toque o el boton Terminar); 'free' = a mano alzada (arrastrar)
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

/* ---------- que se puede configurar de cada herramienta ----------
   line: color/opacidad/grosor/tipo de linea; color: solo color; fill: relleno; text: 'line' (a lo largo de
   la linea) | 'vline' | 'box' (dentro del rectangulo) | 'free' (herramienta Texto); mid: linea media;
   ext: extender a izquierda/derecha; plabel: etiqueta de precio en la escala; tlabel: etiqueta de tiempo. */
const CAPS = {};
const capsSet = (list, c) => list.forEach(t => { CAPS[t] = Object.assign({}, CAPS[t], c); });
const FILL_T = ['rect', 'rotrect', 'circle', 'ellipse', 'triangle', 'polyline', 'arc', 'sector'];
capsSet(['trend', 'ray', 'hline', 'hray', 'vline', 'path', 'curve', 'dcurve', 'arrow', 'regression', 'ghost', 'forecast', 'brush', 'highlighter'].concat(FILL_T), { line: true });
capsSet(['arrowmarker', 'arrowup', 'arrowdown'], { color: true });
capsSet(FILL_T.concat(['brush']), { fill: true });
capsSet(['trend', 'ray', 'hline', 'hray'], { text: 'line' });
capsSet(['vline'], { text: 'vline', tlabel: true });
capsSet(['rect'], { text: 'box', mid: true, ext: true });
capsSet(['trend'], { ext: true });
capsSet(['text'], { text: 'free' });
capsSet(['hline', 'hray'], { plabel: true });
/* catalogo ampliado (dibujos-mas.js, se carga antes): agrega herramientas y reemplaza Fibonacci por la version con
   niveles editables. Cada una trae su dibujo, su forma para "tocarla" y sus opciones */
const EXT = (window.GPDibujosExt && window.GPDibujosExt.tools) || {};
Object.keys(EXT).forEach(t => { const X = EXT[t]; POINTS_NEEDED[t] = X.points; TOOL_NAMES[t] = X.name; CAPS[t] = Object.assign({}, X.caps); });
Object.keys(POINTS_NEEDED).forEach(t => { if(!CAPS[t]) CAPS[t] = {}; });

function defStyle(type){
  const s = { line: { color: COLOR, op: 100, width: 2, dash: 'solid' } };
  if(type === 'highlighter') s.line = { color: '#f5c542', op: 35, width: 14, dash: 'solid' };
  if(type === 'arrowup') s.line.color = '#26a69a';
  if(type === 'arrowdown') s.line.color = '#f23645';
  const c = CAPS[type] || {};
  if(c.fill) s.fill = { on: type !== 'brush', color: COLOR, op: 15 };
  if(c.mid) s.mid = { on: false, color: COLOR, op: 100, width: 1, dash: 'dashed' };
  if(c.ext){ s.extL = false; s.extR = false; }
  if(c.plabel) s.plabel = true;
  if(c.tlabel) s.tlabel = false;
  if(c.text === 'free') s.txt = { color: COLOR, op: 100, size: 14, bold: true, italic: false, bg: { on: false, color: '#131722', op: 85 }, border: { on: false, color: COLOR, op: 100 } };
  else if(c.text === 'box') s.txt = { color: '#e6e9f2', op: 100, size: 13, bold: false, italic: false, pos: 'mc' };
  else if(c.text === 'vline') s.txt = { color: '#e6e9f2', op: 100, size: 13, bold: false, italic: false, pos: 'top', orient: 'vertical' };
  else if(c.text) s.txt = { color: '#e6e9f2', op: 100, size: 13, bold: false, italic: false, pos: 'middle', side: 'above' };
  if(c.fiblbl){ s.lblOn = true; }
  if(EXT[type] && EXT[type].style) EXT[type].style(s);
  return s;
}
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
function merge(base, over){
  const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
  if(!isObj(over)) return out;
  Object.keys(over).forEach(k => { out[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k], over[k]) : over[k]; });
  return out;
}
/* rediseno (dic-2026, solo apariencia): en el tema Blanco un color casi blanco se pinta oscuro para que se lea
   (window.gpThemeInk lo pone app.js; en los temas oscuros devuelve el mismo color). El color guardado no cambia. */
const themeInk = c => (typeof window !== 'undefined' && window.gpThemeInk) ? window.gpThemeInk(c) : c;
function rgba(hex, op){ return themeInk(rgba0(hex, op)); }
function rgba0(hex, op){
  if(!hex) return hex;
  if(op == null || op >= 100) return hex;
  const m = /^#?([0-9a-f]{6})/i.exec(hex); if(!m) return hex;
  const n = parseInt(m[1], 16);
  return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + Math.max(0, op) / 100 + ')';
}
const DASH = { solid: [], dashed: [6, 4], dotted: [1.5, 3] };
/* ---------- precios y ticks (exacto tambien con ticks que no son potencia de 10: 0,25 / 0,125 / 0,05) ---------- */
/* decimales que tiene el tick: 0.25 -> 2, 0.125 -> 3, 1e-10 -> 10, 2.5e-7 -> 8, 5 -> 0 */
function tickDecimals(t){
  if(!(t > 0) || !isFinite(t)) return 2;
  const m = /^(\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(String(t).toLowerCase());
  if(!m) return 12;
  return Math.max(0, Math.min(20, (m[2] || '').length - (m[3] ? +m[3] : 0)));
}
/* precio redondeado al multiplo de tick mas cercano: n * tick, recortado a los decimales del tick (sin "ruido" de coma flotante) */
function roundToTick(p, t){
  if(!isFinite(p) || !(t > 0) || !isFinite(t)) return p;
  /* p/t sale con ruido binario (1,00375/0,0025 = 401,49999999999994): se limpia a 14 cifras antes de redondear para
     que un empate decimal real suba, y el redondeo es simetrico (-1,25 y 1,25 van igual de lejos del cero) */
  const q = p / t, a = Math.abs(q), n = Math.round(a < 1e12 ? +a.toPrecision(14) : a);
  return +((q < 0 ? -n : n) * t).toFixed(tickDecimals(t)) || 0;
}
/* el mismo precio como texto con todos sus decimales (nunca "1e-10"): para los campos de la ventana de propiedades */
function tickStr(p, t){ return isFinite(p) ? roundToTick(p, t).toFixed(t > 0 ? tickDecimals(t) : 2) : ''; }
/* quita el ruido de coma flotante de una suma (92744.05 + 0.01 = 92744.06000000001) sin cambiar el valor real */
const cleanNum = v => isFinite(v) ? +v.toPrecision(15) : v;

/* ---------- velas mensuales: meses de calendario (UTC), no "30 dias" ---------- */
function addMonths(t, k){
  const d = new Date(t * 1000), y = d.getUTCFullYear(), m = d.getUTCMonth() + k;
  const dim = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); // dias de ese mes
  return Date.UTC(y, m, Math.min(d.getUTCDate(), dim), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()) / 1000;
}
/* t0 + m meses (m con fraccion: la fraccion es del largo de ESE mes) */
function monthsToTime(t0, m){
  const k = Math.floor(m), f = m - k, a = addMonths(t0, k);
  return f ? a + f * (addMonths(t0, k + 1) - a) : a;
}
/* inversa: cuantos meses (con fraccion) hay de t0 a t */
function timeToMonths(t0, t){
  const a = new Date(t0 * 1000), b = new Date(t * 1000);
  let k = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  while(k > -24000 && addMonths(t0, k) > t) k--;
  while(k < 24000 && addMonths(t0, k + 1) <= t) k++;
  const s = addMonths(t0, k), e = addMonths(t0, k + 1);
  return k + (t - s) / (e - s);
}
/* tiempo <-> indice "logico" de vela. Dentro del historial usa las velas reales; antes/despues, extrapola con el
   paso de la temporalidad (o con meses de calendario en la mensual) */
function tToL(bars, step, monthly, t){
  if(!bars || !bars.length || !isFinite(t)) return null;
  const last = bars.length - 1;
  if(t <= bars[0].time) return monthly ? timeToMonths(bars[0].time, t) : (t - bars[0].time) / step;
  if(t >= bars[last].time) return last + (monthly ? timeToMonths(bars[last].time, t) : (t - bars[last].time) / step);
  let lo = 0, hi = last;
  while(hi - lo > 1){ const mid = (lo + hi) >> 1; if(bars[mid].time <= t) lo = mid; else hi = mid; }
  return lo + (t - bars[lo].time) / (bars[hi].time - bars[lo].time);
}
function lToT(bars, step, monthly, l){
  if(!bars || !bars.length || l == null || !isFinite(l)) return null;
  const last = bars.length - 1;
  if(l <= 0) return monthly ? monthsToTime(bars[0].time, l) : bars[0].time + l * step;
  if(l >= last) return monthly ? monthsToTime(bars[last].time, l - last) : bars[last].time + (l - last) * step;
  const i = Math.floor(l), f = l - i;
  return f ? bars[i].time + f * (bars[i + 1].time - bars[i].time) : bars[i].time;
}

/* ---------- porcentajes: sin referencia valida (precio 0) no hay porcentaje ---------- */
/* variacion % de a hacia b. Se divide por |a| para que el signo sea siempre el de la variacion (sube = +, baja = -),
   tambien con precios negativos. null si a = 0 o algo no es un numero */
function pctChange(a, b){ return isFinite(a) && isFinite(b) && a !== 0 ? (b - a) / Math.abs(a) * 100 : null; }
function fmtPct(v){
  if(v == null || !isFinite(v)) return '—%'; // sin referencia: no se inventa un porcentaje
  const r = +v.toFixed(2);
  return (r > 0 ? '+' : '') + (r === 0 ? '0.00' : r.toFixed(2)) + '%';
}
/* posicion larga/corta: objetivo y stop a partir de la entrada y el objetivo tocados. La distancia SIEMPRE es positiva
   (con entrada 0 o negativa tambien) y el lado lo decide el tipo: larga = objetivo arriba, corta = objetivo abajo */
function positionPrices(type, entry, target, fallback){
  let dist = Math.abs(target - entry);
  if(!(dist > 0)) dist = Math.abs(entry) * 0.02;
  if(!(dist > 0)) dist = fallback > 0 ? fallback : 1;
  const dir = type === 'short' ? -1 : 1;
  return { tp: cleanNum(entry + dir * dist), sl: cleanNum(entry - dir * dist / 2) };
}

/* posicion en dinero (dic-2026): cuanto comprar para arriesgar SOLO lo elegido (la perdida en el stop, comisiones incluidas),
   cuanto se gana en el objetivo y donde liquidan (margen aislado, la misma cuenta de la Calculadora de Futuros).
   c = { acct: cuenta, risk: % que se arriesga, lev: apalancamiento, mm: % de mantenimiento, fee: % de comision por lado } */
const POS_DEF = { on: true, acct: 1000, risk: 1, lev: 10, mm: 0.5, fee: 0.05 };
function positionMoney(type, entry, tp, sl, c){
  const o = Object.assign({}, POS_DEF, c), dir = type === 'short' ? -1 : 1, dist = (entry - sl) * dir;
  if(!(entry > 0) || !(dist > 0) || !(o.acct > 0) || !(o.risk > 0) || !(o.lev > 0)) return null;
  const f = Math.max(0, o.fee) / 100, riskUsd = o.acct * o.risk / 100, qty = riskUsd / (dist + f * (entry + Math.max(0, sl))), size = qty * entry, margin = size / o.lev;
  const move = Math.max(0, 1 / o.lev - Math.max(0, o.mm) / 100), liq = dir > 0 && move >= 1 ? 0 : entry * (1 - dir * move);
  return { qty, size, margin, loss: -riskUsd, gain: qty * (tp - entry) * dir - f * qty * (entry + Math.max(0, tp)), fees: f * qty * (entry + Math.max(0, tp)), liq,
    antes: liq > 0 && (dir > 0 ? liq >= sl : liq <= sl), // liquidan antes de llegar al stop
    falta: margin > o.acct * 1.0000001, minLev: size / o.acct, maxLev: 1 / (dist / entry + Math.max(0, o.mm) / 100) };
}
/* dinero corto: $12.40, $1,250, $1.2M */
function fmtMoney(v, unit){
  const a = Math.abs(v), s = a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1000 ? Math.round(a).toLocaleString('en-US') : a >= 100 ? a.toFixed(1) : a >= 0.01 || !a ? a.toFixed(2) : a.toPrecision(2);
  return (v < 0 ? '−' : '') + (unit && unit !== '$' ? s + ' ' + unit : '$' + s);
}
const fmtQty = q => { const a = Math.abs(q); return a >= 1e6 ? (q / 1e6).toFixed(2) + 'M' : a >= 1000 ? Math.round(q).toLocaleString('en-US') : a >= 1 ? String(+q.toFixed(a >= 100 ? 1 : 3)) : String(+q.toPrecision(3)); };

/* ---------- trazos a mano alzada: simplificacion (Ramer-Douglas-Peucker en pixeles) ---------- */
/* devuelve los indices que se conservan: ningun punto quitado queda a mas de eps px del trazo simplificado */
function simplifyIdx(pts, eps){
  const n = pts.length; if(n < 3) return pts.map((_, i) => i);
  const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while(stack.length){
    const [a, b] = stack.pop(); let far = -1, dmax = eps;
    for(let i = a + 1; i < b; i++){ const d = distToSeg(pts[i].x, pts[i].y, pts[a].x, pts[a].y, pts[b].x, pts[b].y); if(d > dmax){ dmax = d; far = i; } }
    if(far >= 0){ keep[far] = 1; stack.push([a, far], [far, b]); }
  }
  const out = []; for(let i = 0; i < n; i++) if(keep[i]) out.push(i);
  return out;
}

/* ---------- validacion del modelo ---------- */
/* minimo de puntos para poder dibujarlo sin errores. Se es tolerante: con 2 puntos todas las herramientas de 2 o mas
   ya se dibujan (las de 3 se ven "a medio colocar", como mientras se dibujan) */
function minPoints(type, hasPattern){
  if(type === 'barpattern' && hasPattern) return 1;
  const n = POINTS_NEEDED[type];
  return typeof n === 'number' ? Math.min(n, 2) : 2;
}
const validPattern = pat => Array.isArray(pat) && pat.length > 0 && pat.every(r => Array.isArray(r) && r.length === 4 && r.every(v => typeof v === 'number' && isFinite(v)));
/* dibujos guardados antes de la fase 3: { color } -> style.line.color. Devuelve null si el dibujo no se puede
   dibujar (tipo desconocido, sin puntos suficientes, tiempo o precio que no es un numero) */
function migrate(d){
  if(!d || typeof d !== 'object' || !POINTS_NEEDED[d.type] || !Array.isArray(d.points)) return null;
  const free = POINTS_NEEDED[d.type] === 'free';
  let points = d.points.map(p => p && typeof p === 'object' ? { t: +p.t, p: +p.p } : { t: NaN, p: NaN });
  const bad = points.some(p => !isFinite(p.t) || !isFinite(p.p));
  if(bad){ if(!free) return null; points = points.filter(p => isFinite(p.t) && isFinite(p.p)); } // en un trazo a mano alzada sobra un punto suelto
  const pat = d.pattern && validPattern(d.pattern) ? d.pattern : null;
  if(points.length < minPoints(d.type, !!pat)) return null;
  const o = { v: 2, id: d.id != null && d.id !== '' ? String(d.id) : uid(), type: d.type, points };
  if(d.text != null) o.text = String(d.text);
  if(pat) o.pattern = pat;
  if(isObj(d.style)) o.style = d.style;
  else if(d.color && d.color !== COLOR) o.style = { line: { color: d.color } };
  if(d.locked) o.locked = true;
  if(d.hidden) o.hidden = true;
  if(isObj(d.vis)) o.vis = d.vis;
  if(d.name != null && String(d.name).trim()) o.name = String(d.name).slice(0, 80);
  if(typeof d.img === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,/.test(d.img)) o.img = d.img;
  return o;
}
function clean(d){
  const o = { v: 2, id: d.id, type: d.type, points: d.points.map(p => ({ t: p.t, p: p.p })) };
  if(d.text != null && d.text !== '') o.text = d.text;
  if(d.pattern) o.pattern = d.pattern;
  if(d.style && Object.keys(d.style).length) o.style = d.style;
  if(d.locked) o.locked = true;
  if(d.hidden) o.hidden = true;
  if(d.vis) o.vis = d.vis;
  if(d.name != null && String(d.name).trim()) o.name = String(d.name).slice(0, 80);
  if(d.img) o.img = d.img;
  return o;
}

function distToSeg(px, py, x1, y1, x2, y2){
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function uid(){ return Math.random().toString(36).slice(2, 10); }
const CLIP_KEY = 'skc-gp-dibujos-copiados';
let measureCtx = null;
function textCtx(){ if(!measureCtx) measureCtx = document.createElement('canvas').getContext('2d'); return measureCtx; }
const fontOf = T => (T.italic ? 'italic ' : '') + (T.bold ? '700 ' : '500 ') + T.size + 'px "Space Grotesk", sans-serif';

function create(opts){
  const { chart, container } = opts;
  let series = opts.series;
  let drawings = [];
  let sel = [];           // ids seleccionados (en orden de seleccion)
  let hoverId = null;
  let tool = 'cursor';
  let placing = null;     // dibujo en construccion
  let measure = null;     // medicion temporal
  let drag = null;        // { ids, handle (-1 = todo), startX, startY, orig, started, clone, snap, touch }
  let area = null;        // seleccion por area { x0, y0, x1, y1 }
  let tapCand = null;     // tactil: toque sobre un dibujo NO seleccionado (si no se mueve, lo selecciona)
  let pressTimer = null;  // tactil: pulsacion larga = menu
  let lastDown = null;    // doble clic / doble toque sobre un dibujo
  let hideAll = false;
  let snap45 = false;     // boton de 45 grados (tactil, como en la app de TradingView)
  let undoStack = [], redoStack = [];
  let requestUpdate = () => {};
  let invalid = [];       // dibujos guardados que no se pueden dibujar: se conservan tal cual (no se borran) y se vuelven a guardar
  const PERF = { draw: [], hit: [] }; // tiempos (ms) para scripts/perf_dibujos_grafico_pro.js
  /* todos los listeners pasan por aqui para poder quitarlos (destroy) */
  const offs = [];
  function on(target, type, fn, o){ target.addEventListener(type, fn, o); offs.push(() => target.removeEventListener(type, fn, o)); }
  // una sola instancia por grafico: si se vuelve a crear, la anterior suelta sus listeners
  if(container.__gpDraw && typeof container.__gpDraw.destroy === 'function') container.__gpDraw.destroy();
  const tf = () => opts.tfSec();
  const isTouch = e => e.pointerType === 'touch' || e.pointerType === 'pen';

  /* ---------- tiempo <-> x (via indice "logico" de vela, permite el espacio futuro) ---------- */
  // mensual = meses de calendario (P2 de la auditoria): opts.monthly() lo dice app.js; si no, se deduce del paso
  const monthly = () => opts.monthly ? !!opts.monthly() : tf() >= 27 * 86400;
  const timeToLogical = t => tToL(opts.getBars(), tf(), monthly(), t);
  const logicalToTime = l => lToT(opts.getBars(), tf(), monthly(), l);
  const barsBetween = (t1, t2) => { const a = timeToLogical(t1), b = timeToLogical(t2); return a == null || b == null ? 0 : Math.round(b - a); };
  function timeToX(t){
    const l = timeToLogical(t);
    return l == null ? null : lToX(l);
  }
  /* logicalToCoordinate solo responde bien con posiciones enteras (entre dos velas devuelve 0): se interpola */
  function lToX(l){
    const ts = chart.timeScale(), i = Math.floor(l), f = l - i, a = ts.logicalToCoordinate(i);
    if(!f || a == null) return a;
    const b = ts.logicalToCoordinate(i + 1);
    return b == null ? a : a + f * (b - a);
  }
  function xToTime(x){
    const l = chart.timeScale().coordinateToLogical(x);
    if(l == null || !opts.getBars().length) return null;
    return logicalToTime(Math.round(l)); // se pega a la vela mas cercana (como TradingView)
  }
  const yOf = p => series.priceToCoordinate(p);
  const pOf = y => series.coordinateToPrice(y);
  const tick = () => { const t = opts.tick ? +opts.tick() : 0; return t > 0 ? t : 0.01; };
  const roundTick = p => roundToTick(p, tick());

  const byId = id => drawings.find(d => d.id === id);
  const isPos = t => t === 'long' || t === 'short';
  const styleOf = d => { const S = merge(defStyle(d.type), d.style); if(isPos(d.type)) S.pos = Object.assign({}, POS_DEF, opts.posCfg ? opts.posCfg() : null, (d.style || {}).pos); return S; };
  /* unidad del dinero de este grafico: '$', la moneda del par ("BTC") o null (indices y datos: ahi no hay cuenta que sacar) */
  const moneyUnit = () => opts.moneyUnit ? opts.moneyUnit() : '$';
  function positionOf(d){ const u = moneyUnit(); if(!isPos(d.type) || d.points.length < 3 || !u) return null; const [e, tp, sl] = d.points, c = styleOf(d).pos; const m = positionMoney(d.type, e.p, tp.p, sl.p, c); return m ? Object.assign(m, { unit: u, base: opts.baseCoin ? opts.baseCoin() : '', cfg: c }) : null; }
  const shown = d => !hideAll && !d.hidden && (!opts.isVisible || opts.isVisible(d.vis));
  const single = () => sel.length === 1 ? byId(sel[0]) : null;
  let lockAllFlag = false; // "bloquear todos los dibujos" (barra de herramientas)
  const isLocked = d => !!(d && (d.locked || lockAllFlag));

  /* ---------- historial (deshacer / rehacer) ---------- */
  const snapshot = () => JSON.stringify(drawings.map(clean));
  function pushHistory(snap){
    undoStack.push(snap == null ? snapshot() : snap);
    if(undoStack.length > 100) undoStack.shift();
    redoStack = [];
  }
  function restore(json){
    drawings = JSON.parse(json).map(migrate).filter(Boolean);
    sel = sel.filter(id => byId(id));
    notifySel(); save(); requestUpdate();
  }
  function undo(){ if(!undoStack.length) return false; redoStack.push(snapshot()); restore(undoStack.pop()); return true; }
  function redo(){ if(!redoStack.length) return false; undoStack.push(snapshot()); restore(redoStack.pop()); return true; }

  /* ---------- geometria en pantalla de cada dibujo ---------- */
  function screenPts(d){ return d.points.map(pt => ({ x: timeToX(pt.t), y: yOf(pt.p) })); }

  const CUP = '#b7d8e7', CDN = '#3e5e8d';
  const barsNow = () => opts.getBars();
  function idxAtOrAfter(t){ const b = barsNow(); let lo = 0, hi = b.length - 1, r = -1; while(lo <= hi){ const m = (lo + hi) >> 1; if(b[m].time >= t){ r = m; hi = m - 1; } else lo = m + 1; } return r; }
  function idxAtOrBefore(t){ const b = barsNow(); let lo = 0, hi = b.length - 1, r = -1; while(lo <= hi){ const m = (lo + hi) >> 1; if(b[m].time <= t){ r = m; lo = m + 1; } else hi = m - 1; } return r; }
  function barW(){ const o = chart.timeScale().options(); return Math.max(1, (o.barSpacing || 6) * 0.65); }
  const qpt = (a, c, b, t) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });
  const cpt = (a, c1, c2, b, t) => { const u = 1 - t; return { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y }; };
  function sample(fn, n){ const out = []; for(let i = 0; i <= n; i++) out.push(fn(i / n)); return out; }
  const ctrlThrough = (a, b, m) => ({ x: 2 * m.x - (a.x + b.x) / 2, y: 2 * m.y - (a.y + b.y) / 2 });
  function rotCorners(s){
    const [a, b, c] = s, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, h = c ? (c.x - a.x) * nx + (c.y - a.y) * ny : 0;
    return [a, b, { x: b.x + nx * h, y: b.y + ny * h }, { x: a.x + nx * h, y: a.y + ny * h }];
  }
  /* contorno de cada figura: {pts, closed, fill} para dibujar y para "tocarla" */
  function outline(d, s){
    switch(d.type){
      case 'path': case 'ghost': case 'highlighter': return { pts: s, closed: false };
      case 'brush': { const f = styleOf(d).fill; return { pts: s, closed: !!(f && f.on), fill: !!(f && f.on) }; }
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
    const pts = d.points.slice().sort((a, b) => a.t - b.t), out = [];
    for(let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1], la = timeToLogical(a.t), lb = timeToLogical(b.t);
      if(la == null || lb == null) continue;
      const n = Math.max(1, Math.round(lb - la)), l0 = Math.round(la);
      let prev = out.length ? out[out.length - 1].c : a.p;
      for(let k = 1; k <= n; k++){
        const base = a.p + (b.p - a.p) * k / n;
        const wob = Math.sin((l0 + k) * 1.7) * Math.abs(b.p - a.p) / n * 0.8;
        const cl = k === n ? b.p : base + wob;
        const span = Math.abs(cl - prev) * 0.35 + Math.abs(a.p) * 0.0008;
        out.push({ t: logicalToTime(l0 + k), o: prev, c: cl, h: Math.max(prev, cl) + span * 0.6, l: Math.min(prev, cl) - span * 0.6 });
        prev = cl;
      }
    }
    return out;
  }
  function patternBars(d){
    if(!d.pattern) return [];
    const a = d.points[0], l0 = timeToLogical(a.t);
    return d.pattern.map((r, i) => ({ t: logicalToTime(l0 + i), o: a.p + r[0], h: a.p + r[1], l: a.p + r[2], c: a.p + r[3] }));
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
    const vp = cached(d, 'vp', i0 + ':' + i1, () => VP(barsNow(), i0, i1, { rows: 40, vaPct: 70 }));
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

  /* ---------- texto ---------- */
  function textBlock(d, T){
    const cx = textCtx(); cx.font = fontOf(T);
    const lines = String(d.text || '').split('\n');
    const w = Math.max(...lines.map(l => cx.measureText(l).width), 0);
    return { lines, w, lh: T.size * 1.25, h: lines.length * T.size * 1.25 };
  }
  /* texto suelto (herramienta Texto): el punto es el inicio de la PRIMERA linea, sobre su base (igual que
     antes de la fase 3, asi los textos ya guardados no se mueven) */
  function textBox(d, s){
    const T = styleOf(d).txt, b = textBlock(d, T), pad = (T.bg.on || T.border.on) ? 6 : 0, top = s[0].y - T.size * 0.95;
    return { x: s[0].x - pad, y: top - pad, w: b.w + pad * 2, h: b.h + pad * 2, pad, b, T, top };
  }
  function drawLines(c, lines, x, y, lh, align){
    c.textAlign = align; c.textBaseline = 'top';
    lines.forEach((l, i) => c.fillText(l, x, y + i * lh));
    c.textAlign = 'left';
  }
  /* texto a lo largo de una linea (de a hacia b) */
  function lineText(c, d, S, a, b){
    if(!d.text || !S.txt) return;
    const T = S.txt, blk = textBlock(d, T);
    let ang = Math.atan2(b.y - a.y, b.x - a.x);
    let p0 = a, p1 = b;
    if(ang > Math.PI / 2 || ang < -Math.PI / 2){ ang += Math.PI; p0 = b; p1 = a; } // que no quede de cabeza
    const f = T.pos === 'start' ? 0 : T.pos === 'end' ? 1 : 0.5;
    const x = p0.x + (p1.x - p0.x) * f, y = p0.y + (p1.y - p0.y) * f;
    c.save(); c.translate(x, y); c.rotate(ang);
    c.font = fontOf(T); c.fillStyle = rgba(T.color, T.op);
    const align = T.pos === 'start' ? 'left' : T.pos === 'end' ? 'right' : 'center';
    const ox = T.pos === 'start' ? 4 : T.pos === 'end' ? -4 : 0;
    const oy = T.side === 'below' ? 5 : -5 - blk.h;
    drawLines(c, blk.lines, ox, oy, blk.lh, align);
    c.restore();
  }
  function boxText(c, d, S, x, y, w, h){
    if(!d.text || !S.txt) return;
    const T = S.txt, blk = textBlock(d, T), pos = T.pos || 'mc', pad = 6;
    const v = pos[0], hz = pos[1];
    const tx = hz === 'l' ? x + pad : hz === 'r' ? x + w - pad : x + w / 2;
    const ty = v === 't' ? y + pad : v === 'b' ? y + h - pad - blk.h : y + h / 2 - blk.h / 2;
    c.font = fontOf(T); c.fillStyle = rgba(T.color, T.op);
    drawLines(c, blk.lines, tx, ty, blk.lh, hz === 'l' ? 'left' : hz === 'r' ? 'right' : 'center');
  }

  function setStroke(c, L, selected, hovered){
    c.strokeStyle = rgba(L.color, L.op);
    c.lineWidth = L.width + (selected || hovered ? 0.6 : 0);
    c.setLineDash((DASH[L.dash] || []).map(v => v * Math.max(1, L.width / 1.5)));
  }

  function drawExtra(c, d, s, W, H, S, selected, hovered){
    const color = rgba(S.line.color, S.line.op);
    const fill = S.fill ? rgba(S.fill.color, S.fill.op) : rgba(COLOR, 15);
    switch(d.type){
      case 'vline': {
        c.beginPath(); c.moveTo(s[0].x, 0); c.lineTo(s[0].x, H); c.stroke();
        if(d.text && S.txt){
          const T = S.txt, blk = textBlock(d, T);
          c.save(); c.font = fontOf(T); c.fillStyle = rgba(T.color, T.op);
          if(T.orient === 'horizontal'){
            const ty = T.pos === 'top' ? 8 : T.pos === 'bottom' ? H - 8 - blk.h : H / 2 - blk.h / 2;
            drawLines(c, blk.lines, s[0].x + 6, ty, blk.lh, 'left');
          } else {
            c.translate(s[0].x, T.pos === 'top' ? 8 : T.pos === 'bottom' ? H - 8 : H / 2); c.rotate(-Math.PI / 2);
            drawLines(c, blk.lines, 0, -5 - blk.h, blk.lh, T.pos === 'top' ? 'right' : T.pos === 'bottom' ? 'left' : 'center');
          }
          c.restore();
        }
        return true;
      }
      case 'hray': c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(W, s[0].y); c.stroke();
        c.setLineDash([]); lineText(c, d, S, s[0], { x: W, y: s[0].y }); return true;
      case 'forecast': {
        const [a, b] = d.points, up = b.p >= a.p;
        c.fillStyle = color;
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); c.setLineDash([]); arrowHead(c, s[0], s[1], 11);
        c.setLineDash([3, 3]); c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[0].y); c.stroke(); c.setLineDash([]);
        const bars = barsNow(), last = bars.length ? bars[bars.length - 1].time : 0;
        let status = 'En curso', bg = '#2a2e39';
        if(d.points.length === 2 && bars.length){
          const i0 = idxAtOrAfter(Math.min(a.t, b.t)), i1 = idxAtOrBefore(Math.max(a.t, b.t));
          let hit = false;
          for(let i = Math.max(0, i0); i >= 0 && i <= i1; i++){ const k = bars[i]; if(up ? k.high >= b.p : k.low <= b.p){ hit = true; break; } }
          if(hit){ status = 'Éxito ✓'; bg = '#089981'; } else if(last >= b.t){ status = 'Falló ✗'; bg = '#f23645'; }
        }
        const nb = barsBetween(a.t, b.t);
        label(c, (up ? '+' : '') + opts.fmt(b.p - a.p) + ' (' + fmtPct(pct(a.p, b.p)) + ') · ' + nb + ' velas', s[1].x, s[1].y + (up ? -14 : 14), S.line.color, '#fff', 'center');
        label(c, status, s[1].x, s[1].y + (up ? -34 : 34), bg, '#fff', 'center');
        return true;
      }
      case 'barpattern': {
        if(!d.pattern){ // eligiendo las velas: rectangulo de seleccion
          const x = Math.min(s[0].x, s[1].x), w = Math.abs(s[1].x - s[0].x);
          c.fillStyle = fill; c.fillRect(x, 0, w, H); return true;
        }
        drawCandles(c, patternBars(d), 0.6);
        if(selected || hovered){ const pb = patternBars(d), xa = timeToX(pb[0].t), xb = timeToX(pb[pb.length - 1].t);
          const hi = Math.max(...pb.map(b => b.h)), lo = Math.min(...pb.map(b => b.l));
          if(xa != null && xb != null){ c.strokeStyle = COLOR; c.lineWidth = 1; c.setLineDash([3, 3]); c.strokeRect(xa - 6, yOf(hi) - 4, xb - xa + 12, yOf(lo) - yOf(hi) + 8); c.setLineDash([]); } }
        return true;
      }
      case 'ghost': {
        c.globalAlpha = 0.35; c.setLineDash([3, 3]); c.beginPath(); s.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
        drawCandles(c, ghostBars(d), 0.55); return true;
      }
      case 'avwap': {
        // linea VWAP + banda de 1 desviacion estandar
        const bars = barsNow(), A = avwapSeries(d);
        if(!A) return true;
        // solo las velas que se ven (los valores vienen guardados; antes se recalculaba todo en cada repintado)
        const [va, vb] = visibleIdx(), ia = Math.max(A.i0, va), ib = Math.min(bars.length - 1, vb);
        const pts = [], ts = chart.timeScale();
        for(let i = ia; i <= ib; i++){
          const v = A.v[i - A.i0], sd = A.sd[i - A.i0];
          const x = ts.logicalToCoordinate(i), y = yOf(v), yu = yOf(v + sd), yd = yOf(v - sd);
          if(x == null || y == null || yu == null || yd == null) continue;
          pts.push({ x, y, yu, yd, v });
        }
        // la etiqueta va en la ULTIMA vela (como antes), aunque este fuera de la vista
        const iL = bars.length - 1, vL = A.v[iL - A.i0], xL = ts.logicalToCoordinate(iL), yL = yOf(vL);
        if(!pts.length) return true;
        c.setLineDash([]);
        c.fillStyle = 'rgba(76,175,80,0.08)'; c.beginPath();
        pts.forEach((q, k) => k ? c.lineTo(q.x, q.yu) : c.moveTo(q.x, q.yu));
        for(let k = pts.length - 1; k >= 0; k--) c.lineTo(pts[k].x, pts[k].yd);
        c.closePath(); c.fill();
        const line = (key, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach((q, k) => k ? c.lineTo(q.x, q[key]) : c.moveTo(q.x, q[key])); c.stroke(); };
        line('yu', '#4caf50', 1); line('yd', '#4caf50', 1);
        line('y', '#2962ff', selected || hovered ? 2.5 : 2);
        const lq = xL != null && yL != null ? { x: xL, y: yL, v: vL } : pts[pts.length - 1];
        if(lq.x + 110 > W) label(c, 'VWAP ' + opts.fmt(lq.v), lq.x - 6, lq.y - 14, '#2962ff', '#fff', 'right');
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
        c.setLineDash([]);
        vpDraw(c, d, i0, i1, xa, xb);
        if(d.type === 'anchoredvp'){ c.strokeStyle = COLOR; c.beginPath(); c.moveTo(xa, s[0].y - 8); c.lineTo(xa, s[0].y + 8); c.stroke(); }
        return true;
      }
      case 'pricerange': case 'daterange': case 'datepricerange': {
        const [a, b] = d.points, up = b.p >= a.p, col = d.type === 'daterange' ? '#5b8def' : up ? '#2962ff' : '#f23645';
        const x = Math.min(s[0].x, s[1].x), y = Math.min(s[0].y, s[1].y), w = Math.abs(s[1].x - s[0].x), h = Math.abs(s[1].y - s[0].y);
        c.setLineDash([]);
        c.fillStyle = col + '2b'; c.fillRect(x, y, w, h);
        c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1.5;
        const mx = x + w / 2, my = y + h / 2;
        const nb = barsBetween(a.t, b.t);
        let vol = 0; const bars = barsNow(), i0 = idxAtOrAfter(Math.min(a.t, b.t)), i1 = idxAtOrBefore(Math.max(a.t, b.t));
        for(let i = Math.max(0, i0); i0 >= 0 && i <= i1; i++) vol += bars[i].volume || 0;
        const ticks = Math.round((b.p - a.p) / tick());
        const priceTxt = (b.p - a.p >= 0 ? '+' : '') + opts.fmt(b.p - a.p) + ' (' + fmtPct(pct(a.p, b.p)) + ') ' + ticks + ' ticks';
        const dateTxt = nb + ' velas, ' + fmtDur(Math.abs(b.t - a.t)) + (vol ? ' · Vol ' + fmtVolS(vol) : '');
        if(d.type !== 'daterange'){ c.beginPath(); c.moveTo(mx, s[0].y); c.lineTo(mx, s[1].y); c.stroke(); arrowHead(c, { x: mx, y: s[0].y }, { x: mx, y: s[1].y }, 8); }
        if(d.type !== 'pricerange'){ c.beginPath(); c.moveTo(s[0].x, my); c.lineTo(s[1].x, my); c.stroke(); arrowHead(c, { x: s[0].x, y: my }, { x: s[1].x, y: my }, 8); }
        const txt = d.type === 'pricerange' ? priceTxt : d.type === 'daterange' ? dateTxt : priceTxt + ' · ' + dateTxt;
        label(c, txt, mx, (up || d.type === 'daterange' ? y - 14 : y + h + 14), col, '#fff', 'center');
        return true;
      }
      case 'brush': case 'highlighter': {
        c.lineCap = 'round'; c.lineJoin = 'round';
        const o = outline(d, s);
        c.beginPath(); s.forEach((p, i) => { if(!i) c.moveTo(p.x, p.y); else { const m = s[i - 1]; c.quadraticCurveTo(m.x, m.y, (m.x + p.x) / 2, (m.y + p.y) / 2); } });
        if(s.length > 1) c.lineTo(s[s.length - 1].x, s[s.length - 1].y);
        if(o && o.fill && s.length > 2){ c.closePath(); c.fillStyle = fill; c.fill(); }
        c.stroke(); c.lineCap = 'butt'; c.lineJoin = 'miter'; return true;
      }
      case 'arrow': c.fillStyle = color; c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); c.setLineDash([]); arrowHead(c, s[0], s[1], 12); return true;
      case 'arrowmarker': {
        const ang = Math.atan2(s[1].y - s[0].y, s[1].x - s[0].x), L = Math.hypot(s[1].x - s[0].x, s[1].y - s[0].y);
        c.save(); c.translate(s[0].x, s[0].y); c.rotate(ang);
        const hw = 5, hl = Math.min(22, L * 0.45), hh = 13;
        c.fillStyle = color; c.beginPath(); c.moveTo(0, -hw); c.lineTo(L - hl, -hw); c.lineTo(L - hl, -hh); c.lineTo(L, 0); c.lineTo(L - hl, hh); c.lineTo(L - hl, hw); c.lineTo(0, hw); c.closePath(); c.fill();
        c.restore(); return true;
      }
      case 'arrowup': case 'arrowdown': {
        const up = d.type === 'arrowup', x = s[0].x, y = s[0].y, k = up ? 1 : -1;
        c.fillStyle = color; c.beginPath();
        c.moveTo(x, y); c.lineTo(x + 10, y + 12 * k); c.lineTo(x + 4, y + 12 * k); c.lineTo(x + 4, y + 26 * k); c.lineTo(x - 4, y + 26 * k); c.lineTo(x - 4, y + 12 * k); c.lineTo(x - 10, y + 12 * k); c.closePath(); c.fill();
        return true;
      }
    }
    const o = outline(d, s);
    if(!o) return false;
    if(o.fill && (!S.fill || S.fill.on)){ c.fillStyle = fill; c.beginPath(); o.pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.fill(); }
    c.beginPath(); o.pts.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); if(o.closed) c.closePath(); c.stroke();
    if(d.type === 'path' && s.length > 1){ c.setLineDash([]); c.fillStyle = color; arrowHead(c, s[s.length - 2], s[s.length - 1], 11); }
    return true;
  }
  /* rectangulo (con extender a izquierda/derecha) en pantalla */
  function rectBox(d, s, W){
    const S = styleOf(d);
    let x1 = Math.min(s[0].x, s[1].x), x2 = Math.max(s[0].x, s[1].x);
    if(S.extL) x1 = 0;
    if(S.extR) x2 = W;
    return { x: x1, y: Math.min(s[0].y, s[1].y), w: x2 - x1, h: Math.abs(s[1].y - s[0].y) };
  }
  /* linea de tendencia con extender */
  function trendEnds(d, s, W){
    const S = styleOf(d);
    let a = s[0], b = s[1];
    const dx = b.x - a.x, dy = b.y - a.y;
    if(!dx && !dy) return [a, b];
    const far = 4 * Math.max(W, 2000) / Math.max(1, Math.hypot(dx, dy));
    if(S.extL) a = { x: s[0].x - dx * far, y: s[0].y - dy * far };
    if(S.extR) b = { x: s[1].x + dx * far, y: s[1].y + dy * far };
    return [a, b];
  }
  function rayEnd(s){
    const dx = s[1].x - s[0].x, dy = s[1].y - s[0].y;
    if(!dx && !dy) return s[1];
    const k = 8000 / Math.max(1, Math.hypot(dx, dy));
    return { x: s[0].x + dx * k, y: s[0].y + dy * k };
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
          const { hi, lo } = cached(d, 'hilo', i0 + ':' + i1, () => { let hi = -Infinity, lo = Infinity; for(let i = i0; i <= i1; i++){ hi = Math.max(hi, bars[i].high); lo = Math.min(lo, bars[i].low); } return { hi, lo }; });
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
    const S = styleOf(d);
    return segHit(o.pts, o.closed, x, y, tol + (S.line && d.type === 'highlighter' ? S.line.width / 2 : 0));
  }

  function hitTest(d, x, y, tol){
    try { return hitTest0(d, x, y, tol); } catch(e){ reportBad(d, e); return false; }
  }
  function hitTest0(d, x, y, tol){
    if(!shown(d)) return false;
    const s = screenPts(d);
    if(s.some(p => p.y == null) || (d.type !== 'hline' && s.some(p => p.x == null))) return false;
    const W = paneW();
    if(EXT[d.type]) return extHit(EXT[d.type], d, s, x, y, tol);
    const ex = hitExtra(d, s, x, y, tol);
    if(ex != null) return ex;
    switch(d.type){
      case 'hline': return Math.abs(y - s[0].y) <= tol;
      case 'trend': { const [a, b] = trendEnds(d, s, W); return distToSeg(x, y, a.x, a.y, b.x, b.y) <= tol; }
      case 'ray': { const e = rayEnd(s); return distToSeg(x, y, s[0].x, s[0].y, e.x, e.y) <= tol; }
      case 'rect': { const r = rectBox(d, s, W); return x >= r.x - tol && x <= r.x + r.w + tol && y >= r.y - tol && y <= r.y + r.h + tol; }
      case 'measure': {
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
        const b = textBox(d, s);
        return x >= b.x - 4 && x <= b.x + Math.max(b.w, 20) + 4 && y >= b.y - 4 && y <= b.y + Math.max(b.h, 14) + 4;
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
  function regGeom(d){ return cached(d, 'reg', '', () => regGeom0(d)); }
  function regGeom0(d){
    const bars = opts.getBars();
    if(!bars.length) return null;
    const ta = Math.min(d.points[0].t, d.points[1].t), tb = Math.max(d.points[0].t, d.points[1].t);
    const i0 = idxAtOrAfter(ta), i1 = idxAtOrBefore(tb);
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
  /* puntos de agarre. El rectangulo tiene 8 (4 esquinas + 4 lados, como TradingView): los de los lados
     solo mueven ese lado. kind: 'pt' (punto guardado i) | 'side' */
  function handlesOf(d){
    const s = screenPts(d);
    if(EXT[d.type] && EXT[d.type].handles && s.every(p => p.x != null && p.y != null)) return EXT[d.type].handles(extH(d, s));
    if(d.type === 'hline'){
      const W = paneW(), x = s[0].x != null && s[0].x > 20 && s[0].x < W - 20 ? s[0].x : W / 2;
      return [{ x, y: s[0].y, i: 0 }];
    }
    if(d.type === 'regression'){
      const g = regGeom(d); if(!g) return s.map((p, i) => ({ ...p, i }));
      const ends = [{ x: timeToX(g.t0), y: yOf(g.p0) }, { x: timeToX(g.t1), y: yOf(g.p1) }];
      return (d.points[0].t <= d.points[1].t ? ends : [ends[1], ends[0]]).map((p, i) => ({ ...p, i }));
    }
    if(d.type === 'rect' && s.length === 2 && s[0].x != null && s[1].x != null){
      const a = s[0], b = s[1], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      return [{ x: a.x, y: a.y, i: 0 }, { x: b.x, y: b.y, i: 1 }, { x: a.x, y: b.y, c: [0, 1] }, { x: b.x, y: a.y, c: [1, 0] },
        { x: mx, y: a.y, side: 'p0' }, { x: mx, y: b.y, side: 'p1' }, { x: a.x, y: my, side: 't0' }, { x: b.x, y: my, side: 't1' }];
    }
    return s.map((p, i) => ({ ...p, i }));
  }

  /* ---------- dibujo en el canvas ---------- */
  function label(c, text, x, y, bg, fg, align){
    c.setLineDash([]);
    c.font = '600 11px "Space Grotesk", sans-serif';
    const w = c.measureText(text).width + 10;
    const lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    c.fillStyle = bg;
    c.beginPath();
    if(c.roundRect) c.roundRect(lx, y - 9, w, 18, 4); else c.rect(lx, y - 9, w, 18);
    c.fill();
    c.fillStyle = fg;
    c.textBaseline = 'middle'; c.textAlign = 'left';
    c.fillText(text, lx + 5, y + 0.5);
  }
  const pct = pctChange;

  /* ---------- ayudas que reciben las herramientas del catalogo (dibujos-mas.js) ---------- */
  let laterT = 0;
  function mkH(c, d, s, W, H, S, selected, hovered){
    const h = {
      c, d, s, S, W, H, sel: selected, hov: hovered,
      lineColor: rgba(S.line.color, S.line.op),
      rgba, yOf, pOf, fmt: v => opts.fmt(v), fmtPct, pct: pctChange, fmtDur, tick, barsBetween,
      lOf: t => timeToLogical(t), xOfL: l => l == null || !isFinite(l) ? null : lToX(l),
      barSpacing: () => chart.timeScale().options().barSpacing || 6,
      measure: textCtx,
      distSeg: (x, y, a, b) => distToSeg(x, y, a.x, a.y, b.x, b.y),
      later(){ if(!laterT) laterT = setTimeout(() => { laterT = 0; requestUpdate(); }, 150); },
      stroke(L, w){ setStroke(c, L || S.line, selected, hovered); if(w != null) c.lineWidth = w; },
      strokeLevel(l){ c.setLineDash([]); c.strokeStyle = rgba(l.color, S.lvlOp == null ? 100 : S.lvlOp); c.lineWidth = (S.lvlW || 1) + (selected || hovered ? 0.5 : 0); },
      line(a, b){ if(!a || !b || a.x == null || b.x == null || a.y == null || b.y == null) return; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); },
      poly(pts){ const q = pts.filter(p => p && p.x != null && p.y != null); if(q.length < 2) return; c.beginPath(); q.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); },
      fillPoly(pts, col, op){ const q = pts.filter(p => p && p.x != null && p.y != null); if(q.length < 3) return;
        c.fillStyle = col ? rgba(col, op == null ? 12 : op) : (S.fill ? rgba(S.fill.color, S.fill.op) : rgba(COLOR, 15));
        c.beginPath(); q.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.fill(); },
      lineExt(a, b, eL, eR){
        eL = eL == null ? S.extL : eL; eR = eR == null ? S.extR : eR;
        const dx = b.x - a.x, dy = b.y - a.y; if(!dx && !dy) return [a, b];
        const k = 8000 / Math.max(1, Math.hypot(dx, dy));
        return [eL ? { x: a.x - dx * k, y: a.y - dy * k } : a, eR ? { x: b.x + dx * k, y: b.y + dy * k } : b];
      },
      lineText(a, b){ c.setLineDash([]); lineText(c, d, S, a, b); },
      label(txt, x, y, bg, fg, align){ label(c, txt, x, y, bg, fg, align); },
      text(str, x, y, o){ o = o || {}; c.save(); c.setLineDash([]); c.font = (o.bold ? '700 ' : '500 ') + (o.size || 11) + 'px "Space Grotesk", sans-serif';
        c.fillStyle = o.color || '#d1d4dc'; c.textAlign = o.align || 'left'; c.textBaseline = o.base || 'alphabetic'; c.fillText(str, x, y); c.restore(); },
      badge(txt, x, y){ label(c, txt, x, y, S.line.color, '#fff', 'center'); },
      ewBadge(txt, x, y){ c.save(); c.setLineDash([]); c.font = '700 13px "Space Grotesk", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineWidth = 3; c.strokeStyle = 'rgba(19,23,34,.85)'; c.strokeText(txt, x, y); c.fillStyle = rgba(S.lblColor || S.line.color, 100); c.fillText(txt, x, y); c.restore(); },
      lbl(i, def){ const L = S.lblx; return L && L[i] != null && String(L[i]) !== '' ? String(L[i]) : def; },
      levels(){ return (Array.isArray(S.levels) ? S.levels : []).filter(l => l && l.on !== false && isFinite(l.v)).map(l => ({ v: +l.v, color: l.color || COLOR, on: true })).sort((a, b) => a.v - b.v); },
      levelColor(v){ const l = (S.levels || []).find(x => +x.v === v); return l ? l.color : COLOR; },
      rr(x, y, w, hh, r){ if(c.roundRect) c.roundRect(x, y, w, hh, r); else c.rect(x, y, w, hh); },
      preview(){ c.save(); setStroke(c, S.line, selected, hovered); c.setLineDash([4, 4]); h.poly(s); c.restore(); },
      infoBox(lines, x, y){ c.save(); c.setLineDash([]); c.font = '600 11px "Space Grotesk", sans-serif';
        const w = Math.max(...lines.map(l => c.measureText(l).width)) + 14, hh = lines.length * 15 + 8;
        const bx = x + w > W ? x - w - 20 : x; c.fillStyle = 'rgba(30,34,45,.92)'; c.beginPath(); h.rr(bx, y, w, hh, 4); c.fill();
        c.fillStyle = '#e6e9f2'; c.textBaseline = 'top'; lines.forEach((l, i) => c.fillText(l, bx + 7, y + 5 + i * 15)); c.restore(); },
      bgColor(){ const T = S.txt; return T && T.bg ? rgba(T.bg.color, T.bg.op) : 'rgba(41,98,255,.95)'; },
      txtColor(){ const T = S.txt; return T ? rgba(T.color, T.op) : '#fff'; },
      /* caja de texto de las notas: align horizontal; above/vbase = la caja queda ARRIBA de y; 'center' sin above = centrada */
      bubbleBox(x, y, align, above, vbase){
        const T = S.txt; if(!T) return null;
        const blk = textBlock({ text: d.text || '…' }, T), pad = 6, w = blk.w + pad * 2, hh = blk.h + pad * 2;
        const bx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
        const by = above || vbase === 'bottom' ? y - hh : align === 'center' ? y - hh / 2 : y;
        return { x: bx, y: by, w, h: hh, blk, pad, T };
      },
      bubble(x, y, align, above, vbase){
        const b = h.bubbleBox(x, y, align, above, vbase); if(!b) return null;
        c.save(); c.setLineDash([]);
        if(b.T.bg && b.T.bg.on){ c.fillStyle = rgba(b.T.bg.color, b.T.bg.op); c.beginPath(); h.rr(b.x, b.y, b.w, b.h, 5); c.fill(); }
        if(b.T.border && b.T.border.on){ c.strokeStyle = rgba(b.T.border.color, b.T.border.op); c.lineWidth = 1; c.beginPath(); h.rr(b.x, b.y, b.w, b.h, 5); c.stroke(); }
        c.font = fontOf(b.T); c.fillStyle = rgba(b.T.color, b.T.op); drawLines(c, b.blk.lines, b.x + b.pad, b.y + b.pad, b.blk.lh, 'left');
        c.restore(); return b;
      },
    };
    return h;
  }
  function extH(d, s){ return mkH(null, d, s, paneW(), container.clientHeight, styleOf(d), false, false); }
  function extHit(X, d, s, x, y, tol){
    const h = extH(d, s);
    if(X.hit) return !!X.hit(h, x, y, tol);
    const list = X.shapes ? X.shapes(h) || [] : [{ pts: s }];
    return list.some(o => { const pts = (o.pts || []).filter(p => p && p.x != null && p.y != null && isFinite(p.x) && isFinite(p.y)); return (o.fill && pts.length > 2 && inPoly(pts, x, y)) || segHit(pts, o.closed, x, y, tol); });
  }

  function drawOne(c, d, W, H, selected, hovered){
    const s = screenPts(d);
    if(s.some(p => p.y == null) || (d.type !== 'hline' && s.some(p => p.x == null))) return;
    if(!s.length) return;
    const S = styleOf(d);
    setStroke(c, S.line, selected, hovered);
    const X = EXT[d.type];
    if(X){ X.draw(mkH(c, d, s, W, H, S, selected, hovered)); c.setLineDash([]); drawHandles(c, d, selected, hovered); return; }
    if(drawExtra(c, d, s, W, H, S, selected, hovered)){ drawHandles(c, d, selected, hovered); return; }
    switch(d.type){
      case 'trend': {
        const [a, b] = trendEnds(d, s, W);
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
        c.setLineDash([]); lineText(c, d, S, s[0], s[1]); break;
      }
      case 'ray': {
        const e = rayEnd(s);
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(e.x, e.y); c.stroke();
        c.setLineDash([]); lineText(c, d, S, s[0], s[1]); break;
      }
      case 'hline':
        c.beginPath(); c.moveTo(0, s[0].y); c.lineTo(W, s[0].y); c.stroke();
        c.setLineDash([]); lineText(c, d, S, { x: 0, y: s[0].y }, { x: W, y: s[0].y });
        break;
      case 'rect': {
        const r = rectBox(d, s, W);
        if(!S.fill || S.fill.on){ c.fillStyle = rgba(S.fill.color, S.fill.op); c.fillRect(r.x, r.y, r.w, r.h); }
        c.strokeRect(r.x, r.y, r.w, r.h);
        if(S.mid && S.mid.on){ setStroke(c, S.mid, false, false); c.beginPath(); c.moveTo(r.x, r.y + r.h / 2); c.lineTo(r.x + r.w, r.y + r.h / 2); c.stroke(); }
        c.setLineDash([]);
        boxText(c, d, S, r.x, r.y, r.w, r.h);
        break;
      }
      case 'fib': {
        const x1 = Math.min(s[0].x, s[1].x), x2 = Math.max(s[0].x, s[1].x);
        c.lineWidth = 1; c.setLineDash([]);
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
        c.fillStyle = rgba(S.line.color, 11);
        c.beginPath(); c.moveTo(xa, yua); c.lineTo(xb, yub); c.lineTo(xb, ylb); c.lineTo(xa, yla); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(xa, yua); c.lineTo(xb, yub); c.moveTo(xa, yla); c.lineTo(xb, ylb); c.stroke();
        c.strokeStyle = '#f23645'; c.setLineDash([6, 4]); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(xa, ya); c.lineTo(xb, yb); c.stroke(); c.setLineDash([]);
        label(c, 'R ' + g.r.toFixed(2), xb + 6, yb, '#2a2e39', '#fff', 'left');
        break;
      }
      case 'long': case 'short': {
        if(d.points.length < 3){ c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke(); break; } // colocando
        const g = posGeom(d);
        if([g.x1, g.x2, g.yE, g.yTp, g.ySl].some(v => v == null)) return;
        const x = Math.min(g.x1, g.x2), w = Math.max(24, Math.abs(g.x2 - g.x1));
        c.setLineDash([]);
        c.fillStyle = 'rgba(8,153,129,0.22)'; c.fillRect(x, Math.min(g.yE, g.yTp), w, Math.abs(g.yTp - g.yE));
        c.fillStyle = 'rgba(242,54,69,0.22)'; c.fillRect(x, Math.min(g.yE, g.ySl), w, Math.abs(g.ySl - g.yE));
        c.lineWidth = 1.5; c.strokeStyle = '#d1d4dc';
        c.beginPath(); c.moveTo(x, g.yE); c.lineTo(x + w, g.yE); c.stroke();
        const [e, tp, sl] = d.points;
        const reward = Math.abs(tp.p - e.p), risk = Math.abs(e.p - sl.p);
        const rr = risk ? reward / risk : 0;
        const cx = x + w / 2, M = S.pos && S.pos.on ? positionOf(d) : null, usd = v => fmtMoney(v, M.unit);
        // los letreros se corren hacia adentro si la caja queda en el borde (en celular se cortaban los dolares); si la caja ya no se ve, no
        const ve = x < paneW() && x + w > 0, cartel = (t, y, bg) => { c.font = '600 11px "Space Grotesk", sans-serif'; const m = c.measureText(t).width / 2 + 8; label(c, t, ve && m * 2 < paneW() ? Math.max(m, Math.min(paneW() - m, cx)) : cx, y, bg, '#fff', 'center'); };
        if(M && M.liq > 0){ // donde liquidan: rojo si es antes del stop
          const yl = yOf(M.liq), yMid = yl == null ? null : Math.max(8, Math.min((chart.panes && chart.panes()[0] ? chart.panes()[0].getHeight() : container.clientHeight) - 8, yl));
          if(yl != null && yMid === yl){ c.strokeStyle = M.antes ? '#f23645' : '#f5a623'; c.setLineDash([4, 3]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, yl); c.lineTo(x + w, yl); c.stroke(); c.setLineDash([]);
            if(Math.abs(yl - g.ySl) > 24) cartel('Liquidación ' + opts.fmt(M.liq), yl, M.antes ? '#f23645' : '#8a5a00'); }
        }
        cartel('Objetivo ' + opts.fmt(tp.p) + '  ' + fmtPct(pct(e.p, tp.p)) + (M ? '  ·  ' + (M.gain > 0 ? '+' : '') + usd(M.gain) : ''), g.yTp + (g.yTp < g.yE ? -12 : 12), '#089981');
        cartel('Stop ' + opts.fmt(sl.p) + '  ' + fmtPct(pct(e.p, sl.p)) + (M ? '  ·  ' + usd(M.loss) : ''), g.ySl + (g.ySl > g.yE ? 12 : -12), '#f23645');
        cartel((d.type === 'long' ? 'Largo' : 'Corto') + ' · Entrada ' + opts.fmt(e.p) + ' · R:B ' + rr.toFixed(2), M ? g.yE - 10 : g.yE, '#2a2e39');
        if(M) cartel(M.antes ? 'Te liquidan antes del stop (' + opts.fmt(M.liq) + '): baja el apalancamiento' : M.falta ? 'Tu cuenta no alcanza: necesitas ' + Math.ceil(M.minLev) + 'x o arriesgar menos'
          : fmtQty(M.qty) + ' ' + M.base + ' (' + usd(M.size) + ')  ·  ' + S.pos.lev + 'x  ·  pones ' + usd(M.margin), g.yE + 10, M.antes || M.falta ? '#b3261e' : '#2a2e39');
        break;
      }
      case 'text': {
        const b = textBox(d, s), T = b.T;
        c.setLineDash([]);
        if(T.bg.on){ c.fillStyle = rgba(T.bg.color, T.bg.op); c.beginPath(); if(c.roundRect) c.roundRect(b.x, b.y, b.w, b.h, 4); else c.rect(b.x, b.y, b.w, b.h); c.fill(); }
        if(T.border.on){ c.strokeStyle = rgba(T.border.color, T.border.op); c.lineWidth = 1; c.beginPath(); if(c.roundRect) c.roundRect(b.x, b.y, b.w, b.h, 4); else c.rect(b.x, b.y, b.w, b.h); c.stroke(); }
        if((selected || hovered) && !T.bg.on && !T.border.on){ c.strokeStyle = rgba(COLOR, 60); c.lineWidth = 1; c.setLineDash([3, 3]); c.strokeRect(b.x - 3, b.y - 3, b.w + 6, b.h + 6); c.setLineDash([]); }
        c.font = fontOf(T); c.fillStyle = rgba(T.color, T.op);
        drawLines(c, b.b.lines, s[0].x, b.top, b.b.lh, 'left');
        break;
      }
      case 'measure': {
        const [a, b] = d.points;
        const up = b.p >= a.p;
        const col = up ? '#2962ff' : '#f23645';
        const x = Math.min(s[0].x, s[1].x), y = Math.min(s[0].y, s[1].y), w = Math.abs(s[1].x - s[0].x), h = Math.abs(s[1].y - s[0].y);
        c.setLineDash([]);
        c.fillStyle = col + '33'; c.fillRect(x, y, w, h);
        c.strokeStyle = col; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(s[0].x, s[0].y); c.lineTo(s[1].x, s[1].y); c.stroke();
        const nb = barsBetween(a.t, b.t);
        const diff = b.p - a.p;
        label(c, (diff >= 0 ? '+' : '') + opts.fmt(diff) + ' (' + fmtPct(pct(a.p, b.p)) + ') · ' + nb + ' velas',
          x + w / 2, s[1].y + (up ? -16 : 16), col, '#fff', 'center');
        break;
      }
    }
    drawHandles(c, d, selected, hovered);
  }
  function drawHandles(c, d, selected, hovered){
    if(!(selected || hovered) || d.type === 'brush' || d.type === 'highlighter' || d.pattern) return;
    const S = styleOf(d), col = S.line ? S.line.color : COLOR;
    const multi = sel.length > 1;
    c.setLineDash([]);
    handlesOf(d).forEach(h => {
      if(h.x == null || h.y == null) return;
      if(!selected || multi){ // pasando el mouse por encima (o varios seleccionados): puntos tenues
        c.fillStyle = rgba(col, 55); c.beginPath(); c.arc(h.x, h.y, 3.5, 0, Math.PI * 2); c.fill(); return;
      }
      c.fillStyle = document.documentElement.getAttribute('data-gp-theme') === 'blanco' ? '#ffffff' : '#131722'; c.strokeStyle = isLocked(d) ? '#787b86' : col; c.lineWidth = 2;
      c.beginPath();
      if(h.side || h.c){ c.rect(h.x - 4, h.y - 4, 8, 8); } else c.arc(h.x, h.y, 5.5, 0, Math.PI * 2);
      c.fill(); c.stroke();
    });
  }

  /* ---------- rendimiento (auditoria): recorte de lo que no se ve + calculos guardados ---------- */
  let lastCulled = 0;
  const badSeen = new WeakSet();
  function reportBad(d, e){ if(badSeen.has(d)) return; badSeen.add(d); console.warn('Grafico Pro: dibujo ' + d.type + ' (' + d.id + ') no se pudo dibujar:', e && e.message); }
  /* tipos que se extienden sin limite hacia los lados: nunca se recortan (o solo si empiezan a la derecha de la vista) */
  const RIGHTWARD = { hray: 1, avwap: 1, anchoredvp: 1, ray: 1 };
  const SHAPE_T = { circle: 1, ellipse: 1, arc: 1, curve: 1, dcurve: 1, sector: 1, rotrect: 1, triangle: 1, polyline: 1 };
  const CULL_MARGIN = 420; // px: las etiquetas centradas (rangos, posiciones, Fibonacci) pueden salirse del dibujo
  function offscreen(d, W){
    if(d.type === 'hline' || d === placing) return false;
    const S = styleOf(d);
    if(S.extL || S.extR) return false;
    const X = EXT[d.type];
    if(X){
      if(X.reach === 'full') return false;
      const s = screenPts(d); if(s.some(p => p.x == null || p.y == null)) return false;
      let r = X.extent ? X.extent(extH(d, s)) : null;
      const xs = s.map(p => p.x); let x0 = r ? r[0] : Math.min(...xs), x1 = r ? r[1] : Math.max(...xs);
      if(X.reachX){ const rx = X.reachX(extH(d, s)); if(rx != null) x1 = Math.max(x1, rx); }
      if(X.reach === 'right') return x0 > W + CULL_MARGIN && s.every(p => p.x > W + CULL_MARGIN);
      return x1 < -CULL_MARGIN || x0 > W + CULL_MARGIN;
    }
    if(d.type === 'ray'){ // un rayo puede ir hacia la izquierda
      const s = screenPts(d); if(s.length < 2 || s.some(p => p.x == null)) return false;
      return s[1].x >= s[0].x ? s[0].x > W + CULL_MARGIN : s[0].x < -CULL_MARGIN;
    }
    const s = screenPts(d);
    if(s.some(p => p.x == null || p.y == null)) return false;
    // figuras (circulo, arco, curvas...): su contorno puede salirse de los puntos guardados
    const o = SHAPE_T[d.type] ? outline(d, s) : null, xs = (o ? o.pts : s).map(p => p.x);
    let x0 = Math.min(...xs), x1 = Math.max(...xs);
    if(!isFinite(x0) || !isFinite(x1)) return false;
    if(d.pattern){ const pb = patternBars(d); const xb = pb.length ? timeToX(pb[pb.length - 1].t) : null; if(xb == null) return false; x1 = Math.max(x1, xb); }
    if(d.type === 'fibext' && d.points.length > 2) x1 = Math.max(x1, x1 + Math.max(80, x1 - x0)); // los niveles van a la derecha del punto C
    if(d.type === 'text' && d.text){ const T = S.txt || {}; const longest = Math.max(...String(d.text).split('\n').map(l => l.length)); x1 += longest * (T.size || 14) + 20; }
    if(RIGHTWARD[d.type]) return x0 > W + CULL_MARGIN;
    return x1 < -CULL_MARGIN || x0 > W + CULL_MARGIN;
  }
  /* "version" de las velas: cambia si llegan velas nuevas o se mueve la ultima (en vivo) */
  function barsKey(){
    const b = barsNow(); if(!b.length) return '0';
    const l = b[b.length - 1];
    return b.length + ':' + b[0].time + ':' + l.time + ':' + l.close + ':' + l.high + ':' + l.low + ':' + (l.volume || 0);
  }
  const memo = new WeakMap(); // dibujo -> { nombre: { k, v } }
  /* calculo guardado: se repite solo si cambian los puntos del dibujo, las velas o lo que diga extra */
  function cached(d, name, extra, fn){
    const k = d.points.map(p => p.t + ',' + p.p).join(';') + '|' + barsKey() + '|' + (extra || '');
    let m = memo.get(d); if(!m){ m = {}; memo.set(d, m); }
    const e = m[name]; if(e && e.k === k) return e.v;
    const v = fn(); m[name] = { k, v }; return v;
  }
  /* VWAP anclado: valor y desviacion de cada vela desde el ancla (se calcula una vez por cambio de velas) */
  function avwapSeries(d){
    return cached(d, 'avwap', '', () => {
      const bars = barsNow(), i0 = idxAtOrAfter(d.points[0].t);
      if(i0 < 0) return null;
      const v = new Float64Array(bars.length - i0), sd = new Float64Array(bars.length - i0);
      let pv = 0, vv = 0, pv2 = 0;
      for(let i = i0; i < bars.length; i++){
        const b = bars[i], tp = (b.high + b.low + b.close) / 3, vol = b.volume || 0;
        pv += tp * vol; vv += vol; pv2 += tp * tp * vol;
        const m = vv ? pv / vv : tp;
        v[i - i0] = m; sd[i - i0] = vv ? Math.sqrt(Math.max(0, pv2 / vv - m * m)) : 0;
      }
      return { i0, v, sd };
    });
  }
  /* rango de velas visible (con un poco de margen) */
  function visibleIdx(){
    const r = chart.timeScale().getVisibleLogicalRange(), n = barsNow().length;
    if(!r) return [0, n - 1];
    return [Math.max(0, Math.floor(r.from) - 2), Math.min(n - 1, Math.ceil(r.to) + 2)];
  }

  const renderer = {
    draw(target){
      const t0 = performance.now();
      target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
        const W = mediaSize.width, H = mediaSize.height;
        c.save();
        let culled = 0;
        drawings.forEach(d => {
          if(!shown(d)) return;
          const isSel = sel.includes(d.id);
          if(!isSel && offscreen(d, W)){ culled++; return; } // fuera de la vista: no aporta nada al dibujo
          // un dibujo con datos raros no puede tumbar a los demas
          try { c.save(); drawOne(c, d, W, H, isSel, d.id === hoverId); } catch(e){ reportBad(d, e); } finally { c.restore(); }
        });
        lastCulled = culled;
        if(placing) drawOne(c, placing, W, H, true, false);
        if(measure) drawOne(c, measure, W, H, false, false);
        if(trail.length > 1){
          const now = performance.now(); c.setLineDash([]); c.lineCap = 'round'; c.strokeStyle = '#f23645';
          for(let i = 1; i < trail.length; i++){ const a = trail[i - 1], b = trail[i], k = Math.max(0, 1 - (now - b.t) / 700); if(!k) continue; c.globalAlpha = k * 0.9; c.lineWidth = 1 + 3 * k; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
          c.globalAlpha = 1; c.lineCap = 'butt';
        }
        if(area){
          c.setLineDash([4, 3]); c.strokeStyle = COLOR; c.lineWidth = 1; c.fillStyle = rgba(COLOR, 10);
          const x = Math.min(area.x0, area.x1), y = Math.min(area.y0, area.y1), w = Math.abs(area.x1 - area.x0), h = Math.abs(area.y1 - area.y0);
          c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h); c.setLineDash([]);
        }
        c.restore();
      });
      PERF.draw.push(performance.now() - t0); if(PERF.draw.length > 5000) PERF.draw.shift();
    },
  };
  /* etiquetas en los ejes: precio y fecha de cada punto del dibujo seleccionado (como TradingView), y la
     etiqueta de precio de las lineas horizontales */
  let pViews = [], tViews = [];
  const axisView = (coord, text, bg) => ({ coordinate: () => coord, text: () => text, textColor: () => '#ffffff', backColor: () => bg, visible: () => true, tickVisible: () => true });
  function updateAxisViews(){
    pViews = []; tViews = [];
    const seenP = new Set(), seenT = new Set();
    const addP = (p, col) => { const k = p.toPrecision(12); if(seenP.has(k)) return; seenP.add(k); const y = yOf(p); if(y != null && !pViews.some(v => Math.abs(v.coordinate() - y) < 18)) pViews.push(axisView(y, opts.fmt(p), col)); }; // si dos etiquetas se pisan, solo una
    const addT = (t, col) => { if(seenT.has(t)) return; seenT.add(t); const x = timeToX(t); if(x == null) return; const txt = opts.fmtTime ? opts.fmtTime(t) : String(t); if(!tViews.some(v => Math.abs(v.coordinate() - x) < (txt.length + v.text().length) * 3.6 + 14)) tViews.push(axisView(x, txt, col)); };
    drawings.forEach(d => {
      if(!shown(d)) return;
      const S = styleOf(d), col = S.line ? S.line.color : COLOR;
      if(S.plabel) addP(d.points[0].p, col);
      if(S.tlabel) addT(d.points[0].t, col);
    });
    const d = single() || (placing && placing.points.length ? placing : null);
    if(d && shown(d) && !['brush', 'highlighter', 'barpattern', 'ghost'].includes(d.type)){
      const S = styleOf(d), col = S.line ? S.line.color : COLOR;
      d.points.forEach(pt => { addP(pt.p, col); if(d.type !== 'hline') addT(pt.t, col); });
    }
  }
  const paneView = { zOrder: () => 'top', renderer: () => renderer };
  const primitive = {
    attached(p){ requestUpdate = p.requestUpdate; },
    detached(){ requestUpdate = () => {}; },
    updateAllViews(){ try { updateAxisViews(); } catch(e){ pViews = []; tViews = []; } },
    paneViews(){ return [paneView]; },
    priceAxisViews(){ return pViews; },
    timeAxisViews(){ return tViews; },
    /* el grafico pregunta que hay bajo el mouse: asi pone la "manito" o la cruz de mover */
    hitTest(x, y){
      if(tool === 'eraser' && !drag){ const h = topHit(x, y, 7); return h ? { cursorStyle: 'pointer', externalId: h.id, zOrder: 'top' } : null; }
      if(tool !== 'cursor' || drag) return null;
      const s1 = single();
      if(s1 && !isLocked(s1) && handleAt(s1, x, y, 7)) return { cursorStyle: 'pointer', externalId: s1.id, zOrder: 'top' };
      const h = topHit(x, y, 7);
      if(!h) return null;
      return { cursorStyle: sel.includes(h.id) && !isLocked(h) ? 'move' : 'pointer', externalId: h.id, zOrder: 'top' };
    },
  };
  series.attachPrimitive(primitive);

  /* ---------- interaccion con mouse / dedo ---------- */
  function leftW(){ try { return chart.priceScale('left').width() || 0; } catch(e){ return 0; } }
  function rightW(){ try { return chart.priceScale('right').width() || 0; } catch(e){ return 0; } }
  function paneW(){ return Math.max(0, container.clientWidth - leftW() - rightW()); }
  /* coordenadas del panel (el eje de tiempo empieza DESPUES de la escala izquierda, si esta a la izquierda) */
  function local(e){
    const r = container.getBoundingClientRect();
    return { x: e.clientX - r.left - leftW(), y: e.clientY - r.top };
  }
  function insideMainPane(y){
    const pane = chart.panes()[0];
    const el = pane && pane.getHTMLElement && pane.getHTMLElement();
    const h = el ? el.getBoundingClientRect().height : container.clientHeight;
    return y >= 0 && y <= h;
  }
  function insidePlotX(x){ return x >= 0 && x <= paneW(); }
  function pointAt(x, y){
    const t = xToTime(x);
    let p = pOf(y);
    if(t == null || p == null) return null;
    // iman: se pega al maximo, minimo, apertura o cierre de la vela (debil: solo si esta cerca; fuerte: siempre)
    const mg = opts.magnet ? opts.magnet() : 'off';
    if(mg === 'weak' || mg === 'strong'){
      const i = idxAtOrBefore(t), b = i >= 0 ? barsNow()[i] : null;
      if(b && b.time === t){
        let best = null, bd = Infinity;
        [b.open, b.high, b.low, b.close].forEach(v => { const yy = yOf(v); if(yy != null && Math.abs(yy - y) < bd){ bd = Math.abs(yy - y); best = v; } });
        if(best != null && (mg === 'strong' || bd <= 28)) p = best;
      }
    }
    return { t, p };
  }
  /* para el pincel: tiempo con fraccion de vela (trazo suave, no a saltos de vela) */
  function pointAtFree(x, y){
    /* coordinateToLogical da la vela entera; el trazo a mano alzada necesita la posicion exacta dentro de la vela
       (si no, el trazo sale en escalones del ancho de una vela) */
    const ts = chart.timeScale(), l0 = ts.coordinateToLogical(x), p = pOf(y);
    if(l0 == null || p == null || !opts.getBars().length) return null;
    const c0 = ts.logicalToCoordinate(l0), c1 = ts.logicalToCoordinate(l0 + 1), bs = c0 != null && c1 != null ? c1 - c0 : 0;
    const l = bs > 0 ? l0 + (x - c0) / bs : l0;
    return { t: logicalToTime(l), p };
  }
  function lockChart(lock){ chart.applyOptions({ handleScroll: !lock, handleScale: !lock }); }
  function topHit(x, y, tol){
    const t0 = performance.now();
    try { for(let i = drawings.length - 1; i >= 0; i--) if(hitTest(drawings[i], x, y, tol)) return drawings[i]; return null; }
    finally { PERF.hit.push(performance.now() - t0); if(PERF.hit.length > 5000) PERF.hit.shift(); }
  }
  function allHits(x, y, tol){ const out = []; for(let i = drawings.length - 1; i >= 0; i--) if(hitTest(drawings[i], x, y, tol)) out.push(drawings[i]); return out; }
  function handleAt(d, x, y, tol){
    if(!shown(d) || d.type === 'brush' || d.type === 'highlighter' || d.pattern) return null;
    return handlesOf(d).find(h => h.x != null && h.y != null && Math.hypot(h.x - x, h.y - y) <= tol + 3) || null;
  }
  /* Shift o boton 45: la linea queda en multiplos de 45 grados; el rectangulo, cuadrado */
  function constrain(type, from, x, y){
    if(!from || from.x == null) return { x, y };
    const dx = x - from.x, dy = y - from.y;
    if(type === 'rect' || type === 'ellipse' || type === 'pricerange' || type === 'datepricerange' || type === 'gannbox' || type === 'gannsquare' || type === 'image'){
      const m = Math.max(Math.abs(dx), Math.abs(dy));
      return { x: from.x + Math.sign(dx || 1) * m, y: from.y + Math.sign(dy || 1) * m };
    }
    const L = Math.hypot(dx, dy), a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
    return { x: from.x + L * Math.cos(a), y: from.y + L * Math.sin(a) };
  }
  const CONSTRAIN_T = ['trend', 'ray', 'arrow', 'arrowmarker', 'forecast', 'rect', 'ellipse', 'pricerange', 'datepricerange', 'fib', 'regression',
    'infoline', 'extline', 'trendangle', 'gannbox', 'gannsquare', 'fibcircles', 'image'];

  function newDrawing(type, pt){
    const d = { v: 2, id: uid(), type, points: [{ ...pt }] };
    if(POINTS_NEEDED[type] >= 2) d.points.push({ ...pt });
    const st = opts.defaultStyle && opts.defaultStyle(type);
    if(st) d.style = JSON.parse(JSON.stringify(st));
    return d;
  }
  /* la posicion larga/corta se arma con 2 toques: entrada y objetivo; el stop sale a la mitad
     de la distancia (R:B 2) y despues se ajusta arrastrando */
  function finishPosition(d){
    const [e, tp] = d.points;
    if(tp.t <= e.t) tp.t = logicalToTime(timeToLogical(e.t) + 20);
    // si objetivo = entrada y la entrada es 0: distancia de respaldo = 1/10 de lo que se ve en vertical
    const p0 = pOf(0), p1 = pOf(40), fb = p0 != null && p1 != null ? Math.abs(p0 - p1) : tick() * 100;
    const r = positionPrices(d.type, e.p, tp.p, fb);
    tp.p = r.tp;
    d.points = [e, tp, { t: tp.t, p: r.sl }];
    d.style = Object.assign({}, d.style, { pos: styleOf(d).pos }); // cada operacion se queda con su cuenta y su riesgo
  }

  let downInfo = null;
  let lastTap = null, lastFree = null;
  function finishMulti(){
    if(!placing || POINTS_NEEDED[placing.type] !== 'multi') return;
    const d = placing;
    if(d.points.length > 2) d.points.pop(); // el ultimo punto es la "vista previa" que sigue al mouse
    const pts = d.points.filter((p, i, a) => !i || p.t !== a[i - 1].t || p.p !== a[i - 1].p);
    d.points = pts;
    opts.onMulti && opts.onMulti(false);
    if(pts.length < 2){ placing = null; requestUpdate(); return; }
    commitPlacing();
  }
  let stopNext = false; // tapar el mousedown/touchstart que sigue al pointerdown "nuestro"
  const cancelPress = () => { if(pressTimer){ clearTimeout(pressTimer); pressTimer = null; } };
  function notifySel(){ opts.onSelect && opts.onSelect(sel.map(byId).filter(Boolean)); }
  function setSel(ids){ sel = ids.filter((id, i, a) => byId(id) && a.indexOf(id) === i); notifySel(); requestUpdate(); }

  function onPointerDown(e){
    if(e.button != null && e.button !== 0) return;
    const { x, y } = local(e);
    if(!insideMainPane(y) || !insidePlotX(x)) return;
    const touch = isTouch(e), tol = touch ? 14 : 7;
    const mod = e.ctrlKey || e.metaKey;

    if(tool === 'eraser'){ // borrador: toca un dibujo y se borra (los bloqueados no)
      const h = topHit(x, y, tol);
      if(!h) return; // en vacio: el grafico se sigue desplazando
      e.stopPropagation(); stopNext = true;
      if(isLocked(h)){ opts.onLocked && opts.onLocked(); return; }
      pushHistory(); drawings = drawings.filter(d => d !== h); sel = sel.filter(id => id !== h.id); hoverId = null;
      notifySel(); save(); requestUpdate(); opts.onErase && opts.onErase(h);
      return;
    }
    if(tool !== 'cursor'){
      let pt = pointAt(x, y);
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
        placing = newDrawing(tool, pt); placing._free = true;
        lastFree = { x, y }; requestUpdate(); return;
      }
      if(need === 'multi'){
        const now = Date.now();
        if(placing && lastTap && now - lastTap.time < 400 && Math.hypot(x - lastTap.x, y - lastTap.y) < 14){ lastTap = null; finishMulti(); return; }
        lastTap = { time: now, x, y };
        if(!placing){ placing = newDrawing(tool, pt); opts.onMulti && opts.onMulti(true); }
        else {
          const f = screenPts({ points: [placing.points[0]] })[0]; // tocar cerca del primer punto cierra la polilinea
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
        pt = constrainedPoint(placing, placing.points.length - 1, x, y, e.shiftKey) || pt;
        placing.points[placing.points.length - 1] = pt;
        advancePlacing(pt);
        if(placing) downInfo = { x, y, kind: 'place' };
      }
      requestUpdate();
      return;
    }

    // ---- cursor ----
    cancelPress();
    // 1) un punto de agarre del dibujo seleccionado (solo si hay uno solo y no esta bloqueado)
    const s1 = single();
    if(s1 && !isLocked(s1) && !mod){
      const h = handleAt(s1, x, y, tol);
      if(h){
        drag = { ids: [s1.id], handle: h, startX: x, startY: y, orig: JSON.parse(JSON.stringify(s1.points)), started: false, snap: snapshot(), touch };
        e.stopPropagation(); stopNext = true; lockChart(true);
        if(touch) pressTimer = setTimeout(() => { pressTimer = null; if(drag && !drag.started){ drag = null; lockChart(!(tool === 'cursor' || tool === 'eraser')); opts.onContext && opts.onContext(s1, e.clientX, e.clientY); } }, 550);
        return;
      }
    }
    const hits = allHits(x, y, tol), hit = hits[0] || null;
    if(hit){
      if(touch && !sel.includes(hit.id)){
        // tactil: el primer toque solo selecciona; si el dedo se mueve, es el grafico el que se desplaza
        tapCand = { id: hit.id, x, y };
        pressTimer = setTimeout(() => { pressTimer = null; if(tapCand){ const d = byId(tapCand.id); tapCand = null; if(d){ setSel([d.id]); opts.onContext && opts.onContext(d, e.clientX, e.clientY); } } }, 550);
        return;
      }
      const wasSel = sel.includes(hit.id), cycle = !mod && sel.length === 1 && sel[0] === hit.id && hits.length > 1 ? hits : null;
      let ids;
      if(mod) ids = sel.includes(hit.id) ? sel.slice() : sel.concat(hit.id);
      else ids = sel.includes(hit.id) ? sel.slice() : [hit.id];
      if(!mod && !sel.includes(hit.id)) setSel(ids);
      drag = { ids, hit: hit.id, handle: null, startX: x, startY: y, orig: ids.map(id => JSON.parse(JSON.stringify(byId(id).points))), started: false,
        clone: mod, toggle: mod, wasSel, cycle, snap: snapshot(), touch };
      if(touch) pressTimer = setTimeout(() => { pressTimer = null; if(drag && !drag.started){ const d = byId(hit.id); drag = null; lockChart(!(tool === 'cursor' || tool === 'eraser')); if(d) opts.onContext && opts.onContext(d, e.clientX, e.clientY); } }, 550);
      e.stopPropagation(); stopNext = true; lockChart(true);
      requestUpdate();
      return;
    }
    if(mod && !touch){ // Ctrl/Cmd + arrastrar en vacio: seleccionar por area
      area = { x0: x, y0: y, x1: x, y1: y, add: sel.slice() };
      e.stopPropagation(); stopNext = true; lockChart(true);
      return;
    }
    if(sel.length) setSel([]);
    if(measure){ measure = null; requestUpdate(); }
  }

  /* punto nuevo para el agarre i, con Shift / boton 45 */
  function constrainedPoint(d, i, x, y, shift){
    if(!(shift || snap45) || !CONSTRAIN_T.includes(d.type) || d.points.length < 2) return null;
    const other = d.points[i === 0 ? 1 : 0];
    const from = { x: timeToX(other.t), y: yOf(other.p) };
    const q = constrain(d.type, from, x, y);
    return pointAt(q.x, q.y);
  }

  function moveBy(d, orig, dl, dp){
    d.points = orig.map(pt => {
      const l = timeToLogical(pt.t);
      return { t: dl && l != null ? logicalToTime(l + dl) : pt.t, p: dp ? cleanNum(pt.p + dp) : pt.p };
    });
  }

  let trail = [], trailRaf = 0;
  function kickTrail(){
    if(trailRaf) return;
    trailRaf = requestAnimationFrame(function f(){ trailRaf = 0; const now = performance.now(); trail = trail.filter(p => now - p.t < 700); requestUpdate(); if(trail.length) trailRaf = requestAnimationFrame(f); });
  }
  function onPointerMove(e){
    const { x, y } = local(e);
    // cursor de demostracion: deja una estela que se desvanece (para explicar el grafico a otros)
    if(opts.demo && opts.demo() && e.target && container.contains(e.target) && insideMainPane(y)){ trail.push({ x, y, t: performance.now() }); if(trail.length > 160) trail.shift(); kickTrail(); }
    if(tapCand && Math.hypot(x - tapCand.x, y - tapCand.y) > 8){ tapCand = null; cancelPress(); }
    if(area){ area.x1 = x; area.y1 = y; requestUpdate(); return; }
    if(drag){
      if(!drag.started){
        if(Math.hypot(x - drag.startX, y - drag.startY) < (drag.touch ? 6 : 4)) return;
        drag.started = true; cancelPress();
        if(drag.handle == null && !drag.clone && drag.ids.some(id => isLocked(byId(id)))){ drag = null; lockChart(!(tool === 'cursor' || tool === 'eraser')); opts.onLocked && opts.onLocked(); return; }
        if(drag.clone){ // Ctrl/Cmd + arrastrar: se mueve una copia
          const copies = drag.ids.map(id => { const o = JSON.parse(JSON.stringify(clean(byId(id)))); o.id = uid(); delete o.locked; return o; });
          drawings.push(...copies);
          drag.ids = copies.map(c => c.id);
          setSel(drag.ids);
        }
      }
      if(drag.handle){ dragHandle(e, x, y); requestUpdate(); return; }
      // mover todo: desplazamiento en velas (indice) y precio
      const l0 = chart.timeScale().coordinateToLogical(drag.startX), l1 = chart.timeScale().coordinateToLogical(x), p0 = pOf(drag.startY), p1 = pOf(y);
      if(l0 == null || l1 == null || p0 == null || p1 == null) return;
      let dl = Math.round(l1 - l0), dp = p1 - p0;
      if(e.shiftKey){ if(Math.abs(x - drag.startX) >= Math.abs(y - drag.startY)) dp = 0; else dl = 0; } // solo horizontal o vertical
      drag.ids.forEach((id, k) => { const d = byId(id); if(d && !isLocked(d)) moveBy(d, drag.orig[k], dl, dp); });
      requestUpdate();
      return;
    }
    if(placing && placing._free){
      if(!lastFree || Math.hypot(x - lastFree.x, y - lastFree.y) >= 3){ const pt = pointAtFree(x, y); if(pt){ placing.points.push(pt); lastFree = { x, y }; requestUpdate(); } }
      return;
    }
    const active = placing || (measure && !measure._done ? measure : null);
    if(active){
      const pt = constrainedPoint(active, active.points.length - 1, x, y, e.shiftKey) || pointAt(x, y);
      if(!pt) return;
      active.points[active.points.length - 1] = pt;
      requestUpdate();
      return;
    }
    // pasar el mouse por encima: resaltar
    if((tool === 'cursor' || tool === 'eraser') && !isTouch(e) && e.target && container.contains(e.target)){
      const h = insideMainPane(y) && insidePlotX(x) ? topHit(x, y, 7) : null, id = h ? h.id : null;
      if(id !== hoverId){ hoverId = id; requestUpdate(); }
    } else if(hoverId){ hoverId = null; requestUpdate(); }
  }
  function dragHandle(e, x, y){
    const d = byId(drag.ids[0]); if(!d) return;
    const h = drag.handle;
    if(h.side){ // lado del rectangulo: solo cambia el precio o el tiempo de ese lado
      const pt = pointAt(x, y); if(!pt) return;
      const k = +h.side[1];
      if(h.side[0] === 'p') d.points[k].p = pt.p; else d.points[k].t = pt.t;
      return;
    }
    if(h.c){ // esquina "cruzada" del rectangulo: precio de un punto y tiempo del otro
      const pt = pointAt(x, y); if(!pt) return;
      d.points[h.c[0]].t = pt.t; d.points[h.c[1]].p = pt.p;
      return;
    }
    const i = h.i;
    const pt = constrainedPoint(d, i, x, y, e.shiftKey) || pointAt(x, y);
    if(!pt) return;
    if(d.type === 'hline') d.points[0].p = pt.p;
    else if(d.type === 'long' || d.type === 'short'){
      if(i === 0){ d.points[0] = pt; }
      else { d.points[i].p = pt.p; const tMin = logicalToTime(timeToLogical(d.points[0].t) + 1); d.points[1].t = d.points[2].t = Math.max(pt.t, tMin); }
    } else d.points[i] = pt;
  }

  function onPointerUp(e){
    stopNext = false;
    cancelPress();
    if(tapCand){ const id = tapCand.id; tapCand = null; if(byId(id)){ setSel([id]); lastDown = { id, time: Date.now() }; } return; }
    if(area){
      const x0 = Math.min(area.x0, area.x1), x1 = Math.max(area.x0, area.x1), y0 = Math.min(area.y0, area.y1), y1 = Math.max(area.y0, area.y1);
      const inside = drawings.filter(d => shown(d) && screenPts(d).some(p => p.x != null && p.y != null && p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1)).map(d => d.id);
      const add = area.add; area = null; lockChart(!(tool === 'cursor' || tool === 'eraser'));
      setSel(add.concat(inside));
      return;
    }
    if(placing && placing._free){
      const d = placing; delete d._free; lastFree = null;
      if(d.points.length < 2){ placing = null; requestUpdate(); return; }
      simplifyFree(d);
      commitPlacing(); return;
    }
    if(drag){
      const dr = drag; drag = null; lockChart(!(tool === 'cursor' || tool === 'eraser'));
      if(dr.started){ pushHistory(dr.snap); save(); notifySel(); requestUpdate(); return; }
      if(dr.touch && !dr.toggle){ // doble toque sobre el mismo dibujo: propiedades
        const now = Date.now();
        if(lastDown && lastDown.id === dr.hit && now - lastDown.time < 400){ lastDown = null; const d = byId(dr.hit); if(d && opts.onEdit) opts.onEdit(d, d.type === 'text' ? 'text' : null); return; }
        lastDown = { id: dr.hit, time: now };
      }
      if(dr.toggle){ // Ctrl/Cmd + clic: agregar o quitar de la seleccion
        setSel(dr.wasSel ? sel.filter(id => id !== dr.hit) : sel.concat(dr.hit));
        return;
      }
      if(dr.cycle && dr.wasSel){ // clic otra vez sobre el seleccionado con otros debajo: pasa al de abajo
        const i = dr.cycle.findIndex(d => d.id === dr.hit);
        const nx = dr.cycle[(i + 1) % dr.cycle.length];
        if(nx) setSel([nx.id]);
        return;
      }
      if(dr.handle == null && !dr.wasSel) return;
      return;
    }
    // "tocar, arrastrar y soltar" tambien sirve para terminar un dibujo de 2 puntos (comodo en celular)
    if(downInfo && downInfo.kind === 'place'){
      const { x, y } = local(e);
      const far = Math.hypot(x - downInfo.x, y - downInfo.y) > 12;
      downInfo = null;
      if(far){
        if(placing){ const pt = constrainedPoint(placing, placing.points.length - 1, x, y, e.shiftKey) || pointAt(x, y); if(pt) placing.points[placing.points.length - 1] = pt; advancePlacing(pt || placing.points[placing.points.length - 1]); }
        else if(measure){ measure._done = true; requestUpdate(); }
      }
    }
  }

  /* trazo a mano alzada: se quitan los puntos que no cambian la forma (a menos de 0,6 px del trazo). Si aun quedan
     demasiados (garabatos muy largos), se sube la tolerancia de a poco hasta quedar bajo MAX_FREE */
  const MAX_FREE = 1500;
  function simplifyFree(d){
    const s = screenPts(d);
    if(s.length < 3 || s.some(p => p.x == null || p.y == null)) return;
    let eps = 0.6, keep = simplifyIdx(s, eps);
    while(keep.length > MAX_FREE && eps < 50){ eps *= 1.6; keep = simplifyIdx(s, eps); }
    d.points = keep.map(i => d.points[i]);
  }
  /* termina el dibujo, o (en los de 3 puntos) agrega el siguiente punto */
  function advancePlacing(pt){
    if(placing.points.length < POINTS_NEEDED[placing.type]){ placing.points.push({ ...pt }); requestUpdate(); return; }
    commitPlacing();
  }
  function addDrawing(d){
    pushHistory();
    drawings.push(d);
    setSel([d.id]);
    save();
    requestUpdate();
    if(!opts.keepDrawing || !opts.keepDrawing()) setTool('cursor');
    opts.onToolDone && opts.onToolDone();
  }
  function commitPlacing(){
    const d = placing;
    placing = null;
    const X = EXT[d.type];
    if(X && X.finish){ try { X.finish(d, extH(d, screenPts(d))); } catch(e){} }
    if(d.type === 'image'){ // la imagen se elige al terminar de marcar el recuadro; sin imagen no se guarda nada
      requestUpdate();
      const done = src => { if(!src){ setTool('cursor'); opts.onToolDone && opts.onToolDone(); return; } d.img = src; addDrawing(d); };
      if(opts.onImageNew) opts.onImageNew(d, done); else done(null);
      return;
    }
    if(d.type === 'text' || (X && X.askText)){
      requestUpdate();
      const done = (txt, keep) => { if(!keep && (!txt || !String(txt).trim())){ setTool('cursor'); opts.onToolDone && opts.onToolDone(); return; } d.text = String(txt || '').slice(0, 2000); addDrawing(d); };
      if(opts.onTextNew) opts.onTextNew(d, done); else done(window.prompt('Texto:', ''));
      return;
    }
    if(d.type === 'long' || d.type === 'short') finishPosition(d);
    if(d.type === 'barpattern'){
      // copia las velas elegidas y la deja justo a la derecha de la ultima, lista para arrastrar
      const bars = opts.getBars(), i0 = idxAtOrAfter(Math.min(d.points[0].t, d.points[1].t)), i1 = idxAtOrBefore(Math.max(d.points[0].t, d.points[1].t));
      if(i0 < 0 || i1 < i0){ requestUpdate(); return; }
      const base = bars[i0].open;
      d.pattern = bars.slice(i0, i1 + 1).map(b => [b.open - base, b.high - base, b.low - base, b.close - base]);
      d.points = [{ t: logicalToTime(i1 + 1), p: bars[i1].close }];
    }
    addDrawing(d);
  }

  function swallow(e){ if(stopNext || drag || area || tool !== 'cursor'){ if(insideMainPane(local(e.touches ? e.touches[0] : e).y)) e.stopPropagation(); } }
  on(container, 'pointerdown', onPointerDown, true);
  on(container, 'mousedown', swallow, true);
  on(container, 'touchstart', swallow, { capture: true, passive: true });
  /* mientras se arrastra un dibujo (o un trazo a mano alzada) con el dedo, el navegador no debe tomar el gesto para
     desplazar la pagina: si lo toma, cancela el puntero (pointercancel) a mitad del arrastre */
  on(container, 'touchmove', e => { if((drag || area || (placing && placing._free) || downInfo) && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  on(container, 'pointerleave', () => { if(hoverId){ hoverId = null; requestUpdate(); } });
  on(window, 'pointermove', onPointerMove);
  on(window, 'pointerup', onPointerUp);
  on(window, 'pointercancel', onPointerCancel);
  /* el sistema interrumpio el gesto (llamada, notificacion, el navegador tomo el desplazamiento...): NO se confirma
     nada a medias. Un arrastre vuelve a como estaba; un trazo a mano alzada o una seleccion por area se descartan */
  function onPointerCancel(){
    tapCand = null; cancelPress(); stopNext = false; downInfo = null;
    if(drag){
      const dr = drag; drag = null;
      if(dr.started){ drawings = JSON.parse(dr.snap).map(migrate).filter(Boolean); sel = sel.filter(id => byId(id)); notifySel(); }
    }
    if(area) area = null;
    if(placing && placing._free){ placing = null; lastFree = null; }
    lockChart(!(tool === 'cursor' || tool === 'eraser'));
    requestUpdate();
  }
  /* doble clic sobre un dibujo: sus propiedades (el evento real del navegador: asi "clic y enseguida
     arrastrar" sigue siendo mover, no abrir la ventana) */
  on(container, 'dblclick', e => {
    if(tool !== 'cursor') return;
    const { x, y } = local(e);
    if(!insideMainPane(y) || !insidePlotX(x)) return;
    const h = topHit(x, y, 7);
    if(!h) return;
    e.stopPropagation(); e.preventDefault();
    setSel([h.id]);
    opts.onEdit && opts.onEdit(h, h.type === 'text' ? 'text' : null);
  }, true);
  /* clic derecho sobre un dibujo: su menu (sobre la escala de precios sigue el menu de la escala) */
  on(container, 'contextmenu', e => {
    const { x, y } = local(e);
    if(!insideMainPane(y) || !insidePlotX(x) || tool !== 'cursor') return;
    const s1 = single(), hs = allHits(x, y, 7), h = (s1 && handleAt(s1, x, y, 7) ? s1 : null) || hs.find(d => sel.includes(d.id)) || hs[0] || null; // si el seleccionado esta debajo del cursor, se queda ese
    if(h && !sel.includes(h.id)) setSel([h.id]);
    if(opts.onContext && opts.onContext(h, e.clientX, e.clientY) !== false) e.preventDefault();
  });

  const typing = t => t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]');
  on(window, 'keydown', e => {
    if(typing(e.target)) return;
    if(document.querySelector('.gp-modal:not([hidden])')) return;
    const mod = e.ctrlKey || e.metaKey, k = e.key;
    if(mod && !e.altKey && (k === 'z' || k === 'Z')){ e.preventDefault(); if(e.shiftKey) redo(); else undo(); return; }
    if(mod && !e.altKey && (k === 'y' || k === 'Y')){ e.preventDefault(); redo(); return; }
    if(mod && !e.altKey && (k === 'c' || k === 'C') && sel.length){
      const txt = window.getSelection && String(window.getSelection()); if(txt) return;
      e.preventDefault(); const n = copySelected(); opts.onCopy && opts.onCopy(n); return;
    }
    if(mod && !e.altKey && (k === 'v' || k === 'V') && hasClipboard()){ e.preventDefault(); paste(); return; }
    if((k === 'Delete' || k === 'Backspace') && sel.length){ deleteSelected(); e.preventDefault(); return; }
    if(k === 'Enter' && placing && POINTS_NEEDED[placing.type] === 'multi'){ finishMulti(); e.preventDefault(); return; }
    if(k === 'Escape' && placing && POINTS_NEEDED[placing.type] === 'multi' && placing.points.length > 2){ finishMulti(); return; }
    if(k === 'Escape'){
      if(placing || measure || tool !== 'cursor'){ opts.onMulti && opts.onMulti(false); placing = null; measure = null; setTool('cursor'); opts.onToolDone && opts.onToolDone(); requestUpdate(); }
      else if(sel.length) setSel([]);
      return;
    }
    if(sel.length && !mod && !e.altKey && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)){
      // flechas: 1 vela a los lados, 1 tick arriba/abajo (como TradingView)
      e.preventDefault();
      nudge(k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0, k === 'ArrowUp' ? 1 : k === 'ArrowDown' ? -1 : 0);
    }
  });

  function nudge(dl, dticks){
    const list = sel.map(byId).filter(d => d && !isLocked(d));
    if(!list.length){ if(sel.length) opts.onLocked && opts.onLocked(); return; }
    pushHistory();
    list.forEach(d => moveBy(d, d.points, dl, dticks * tick()));
    save(); notifySel(); requestUpdate();
  }

  /* ---------- copiar / pegar / clonar ---------- */
  function hasClipboard(){ try { return !!localStorage.getItem(CLIP_KEY); } catch(e){ return false; } }
  function copySelected(){
    const list = sel.map(byId).filter(Boolean).map(clean);
    if(!list.length) return 0;
    try { localStorage.setItem(CLIP_KEY, JSON.stringify({ symbol: opts.symbol ? opts.symbol() : '', price: opts.lastPrice ? opts.lastPrice() : 0, items: list })); }
    catch(e){ return -1; } // no se pudo copiar (p. ej. el navegador sin espacio): -1, nunca un "copiado" falso
    return list.length;
  }
  /* pegar: en el mismo par, en el mismo lugar; en OTRO par, los precios se pasan en proporcion al precio
     actual de cada uno (si no, un dibujo de BTC quedaria fuera de la pantalla en ETH) */
  function paste(){
    let clip = null;
    try { clip = JSON.parse(localStorage.getItem(CLIP_KEY) || 'null'); } catch(e){}
    if(!clip || !Array.isArray(clip.items) || !clip.items.length) return 0;
    const same = !opts.symbol || clip.symbol === opts.symbol();
    const now = opts.lastPrice ? +opts.lastPrice() : 0, k = !same && clip.price > 0 && now > 0 ? now / clip.price : 1;
    const list = clip.items.map(migrate).filter(Boolean).map(d => {
      d.id = uid(); delete d.locked; delete d.hidden;
      if(k !== 1){ d.points = d.points.map(p => ({ t: p.t, p: p.p * k })); if(d.pattern) d.pattern = d.pattern.map(r => r.map(v => v * k)); }
      return d;
    });
    pushHistory();
    drawings.push(...list);
    setSel(list.map(d => d.id));
    save(); requestUpdate();
    return list.length;
  }
  function cloneSelected(){
    const list = sel.map(byId).filter(Boolean);
    if(!list.length) return;
    pushHistory();
    const copies = list.map(d => { const o = JSON.parse(JSON.stringify(clean(d))); o.id = uid(); delete o.locked; moveBy(o, o.points, 3, 0); return o; });
    drawings.push(...copies);
    setSel(copies.map(c => c.id));
    save(); requestUpdate();
  }

  /* guarda: los danados (invalid) se agregan tal cual, asi nunca se pierden por guardar otra cosa */
  function save(){ return opts.onChange ? opts.onChange(drawings.map(clean).concat(invalid)) : true; }
  function setTool(t){
    tool = t || 'cursor';
    if(placing && POINTS_NEEDED[placing.type] === 'multi') opts.onMulti && opts.onMulti(false);
    placing = null;
    if(tool !== 'measure') measure = null;
    if(tool !== 'cursor' && sel.length) setSel([]);
    lockChart(!(tool === 'cursor' || tool === 'eraser'));
    container.style.cursor = tool === 'cursor' ? '' : tool === 'eraser' ? 'cell' : 'crosshair';
    requestUpdate();
  }
  function deleteSelected(){
    if(!sel.length) return;
    pushHistory();
    drawings = drawings.filter(d => !sel.includes(d.id));
    sel = [];
    notifySel(); save(); requestUpdate();
  }
  /* cambia los dibujos seleccionados (o los ids dados). history:false para la vista previa en vivo */
  function update(ids, fn, history){
    const list = (ids || sel).map(byId).filter(Boolean);
    if(!list.length) return;
    if(history !== false) pushHistory();
    list.forEach(fn);
    save(); notifySel(); requestUpdate();
  }
  function order(op){
    if(!sel.length) return;
    pushHistory();
    const ids = new Set(sel);
    if(op === 'front') drawings = drawings.filter(d => !ids.has(d.id)).concat(drawings.filter(d => ids.has(d.id)));
    else if(op === 'back') drawings = drawings.filter(d => ids.has(d.id)).concat(drawings.filter(d => !ids.has(d.id)));
    else if(op === 'up'){ for(let i = drawings.length - 2; i >= 0; i--) if(ids.has(drawings[i].id) && !ids.has(drawings[i + 1].id)) [drawings[i], drawings[i + 1]] = [drawings[i + 1], drawings[i]]; }
    else if(op === 'down'){ for(let i = 1; i < drawings.length; i++) if(ids.has(drawings[i].id) && !ids.has(drawings[i - 1].id)) [drawings[i], drawings[i - 1]] = [drawings[i - 1], drawings[i]]; }
    save(); requestUpdate();
  }

  function destroy(){
    offs.splice(0).forEach(f => f());
    cancelPress();
    if(trailRaf) cancelAnimationFrame(trailRaf);
    if(laterT) clearTimeout(laterT);
    drag = null; area = null; placing = null; measure = null; tapCand = null;
    try { series.detachPrimitive(primitive); } catch(e){}
    try { chart.applyOptions({ handleScroll: true, handleScale: true }); } catch(e){}
    if(container.__gpDraw === api) container.__gpDraw = null;
  }
  const api = {
    destroy,
    setSeries(s){ try { series.detachPrimitive(primitive); } catch(e){} series = s; series.attachPrimitive(primitive); },
    setTool,
    getTool: () => tool,
    /* sigue = los mismos dibujos llegan cambiados de afuera (otra pestana u otro aparato): se conserva lo seleccionado */
    setDrawings(list, sigue){
      const antes = sigue ? sel.slice() : [];
      drawings = []; invalid = [];
      const ids = new Set();
      (Array.isArray(list) ? list : []).forEach(raw => {
        const d = migrate(raw);
        if(!d){ if(raw != null) invalid.push(raw); return; } // no se puede dibujar: se guarda aparte, sin borrarlo
        if(ids.has(d.id)) d.id = uid(); // id repetido: la seleccion se confundiria
        ids.add(d.id); drawings.push(d);
      });
      sel = []; placing = null; measure = null; undoStack = []; redoStack = []; drag = null; area = null; tapCand = null;
      if(antes.length) sel = antes.filter(id => ids.has(id));
      if(!sigue && invalid.length && opts.onInvalid) opts.onInvalid(invalid.length);
      notifySel(); requestUpdate();
    },
    busy: () => !!(drag || placing || area), // a mitad de un trazo o de un arrastre
    invalidCount: () => invalid.length,
    deleteSelected,
    clear(){ if(!drawings.length && !invalid.length) return; pushHistory(); drawings = []; invalid = []; sel = []; notifySel(); save(); requestUpdate(); }, // "eliminar todos" quita tambien los danados
    count: () => drawings.length,
    hasSelection: () => sel.length > 0,
    refresh: () => requestUpdate(),
    finish: () => finishMulti(),
    // fase 3
    all: () => drawings,
    get: byId,
    selected: () => sel.map(byId).filter(Boolean),
    select: ids => setSel(ids || []),
    styleOf, positionOf, caps: type => CAPS[type] || {}, defStyle,
    update, undo, redo, canUndo: () => undoStack.length > 0, canRedo: () => redoStack.length > 0,
    pushHistory, snapshot, restore,
    discardNew(id){ if(!byId(id)) return; drawings = drawings.filter(d => d.id !== id); undoStack.pop(); sel = sel.filter(x => x !== id); notifySel(); save(); requestUpdate(); },
    copy: copySelected, paste, hasClipboard, clone: cloneSelected, order,
    lock(on){ update(null, d => { if(on) d.locked = true; else delete d.locked; }); },
    hide(){ update(null, d => { d.hidden = true; }); setSel([]); },
    hiddenCount: () => drawings.filter(d => d.hidden).length,
    showHidden(){ if(!drawings.some(d => d.hidden)) return; pushHistory(); drawings.forEach(d => { delete d.hidden; }); save(); requestUpdate(); },
    setHideAll(on){ hideAll = !!on; if(on && sel.length) setSel([]); requestUpdate(); },
    hideAll: () => hideAll,
    setSnap45(on){ snap45 = !!on; }, snap45: () => snap45,
    lockAll(on){ lockAllFlag = !!on; requestUpdate(); }, allLocked: () => lockAllFlag,
    isLocked: id => isLocked(byId(id)),
    /* arbol de objetos: mover un dibujo a la posicion k del orden visual (0 = fondo) */
    moveTo(id, k){ const d = byId(id); if(!d) return; const i = drawings.indexOf(d); k = Math.max(0, Math.min(drawings.length - 1, k)); if(i === k) return; pushHistory(); drawings.splice(i, 1); drawings.splice(k, 0, d); save(); requestUpdate(); },
    remove(ids){ const set = new Set(ids); if(!drawings.some(d => set.has(d.id))) return; pushHistory(); drawings = drawings.filter(d => !set.has(d.id)); sel = sel.filter(id => !set.has(id)); notifySel(); save(); requestUpdate(); },
    nudge,
    // coordenadas (ventana de propiedades)
    timeToLogical, logicalToTime, roundTick, tick,
    barCount: barsBetween,
    screenBox(ids){ // caja en pantalla (coordenadas del contenedor) de los dibujos dados
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      const lw = leftW();
      (ids || sel).map(byId).filter(Boolean).forEach(d => screenPts(d).forEach(p => { if(p.x == null || p.y == null) return; x0 = Math.min(x0, p.x + lw); x1 = Math.max(x1, p.x + lw); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }));
      return isFinite(x0) ? { x0, y0, x1, y1 } : null;
    },
    // para las pruebas automaticas (scripts/test_dibujos_grafico_pro.js)
    _debug: { area: () => area, screenPts, timeToX, yOf, local, leftW, paneW,
      hit: (x, y) => { const h = topHit(x, y, 7); return h ? h.id : null; },
      hover: () => hoverId,
      // diferencia maxima (px) entre nuestra conversion tiempo->x y la del propio grafico, en los puntos que caen en una vela
      verify(){ let max = 0, n = 0; drawings.forEach(d => d.points.forEach(pt => { const a = timeToX(pt.t), b = chart.timeScale().timeToCoordinate(pt.t); if(a != null && b != null){ n++; max = Math.max(max, Math.abs(a - b)); } })); return { max, n }; },
      visibleRange: () => chart.timeScale().getVisibleLogicalRange(),
      shown: id => { const d = byId(id); return !!d && shown(d); },
      // textos de las etiquetas de los ejes (precio y fecha) que el motor esta mostrando ahora
      axisLabels(){ updateAxisViews(); return { p: pViews.map(v => v.text()), t: tViews.map(v => v.text()) }; },
      listeners: () => offs.length,
      opts: () => opts, // para probar que crear otra instancia sobre el mismo grafico suelta la anterior
      perf: () => PERF, perfReset(){ PERF.draw = []; PERF.hit = []; },
      culled: () => lastCulled },
  };
  container.__gpDraw = api;
  return api;
}

window.GPDibujos = { create, TOOL_NAMES, POINTS_NEEDED, CAPS, defStyle, migrate, rgba, EXT,
  // funciones puras (tambien las usa dibujos-ui.js y las prueban los scripts de prueba)
  util: { positionMoney, fmtMoney, fmtQty, POS_DEF, tickDecimals, roundToTick, tickStr, cleanNum, addMonths, monthsToTime, timeToMonths, tToL, lToT, pctChange, fmtPct, positionPrices, simplifyIdx, minPoints } };
})();
