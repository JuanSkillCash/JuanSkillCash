// Funciones puras del servidor de Grafico Pro: se prueban en scripts/test_grafico_servidor.mjs. Las condiciones son las MISMAS de
// assets/js/grafico-pro/panel.js (check, linePrice, ruleHit): si cambian alla, cambian aqui.
export const COND = ['crossUp', 'crossDown', 'cross', 'above', 'below', 'enter', 'exit', 'pctUp', 'pctDown', 'line', 'rule'];
export const NIVEL = ['above', 'below', 'pctUp', 'pctDown']; // se cumplen "mientras": vuelven a avisar solo despues de dejar de cumplirse
const LINEAS = ['hline', 'hray', 'trend', 'ray', 'extline', 'infoline', 'trendangle', 'crossline'];
export const TF = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5, '6h': 216e5, '12h': 432e5, '1d': 864e5, '1w': 6048e5 };
export const TOPES = { alertas: 200, porTelegram: 50, conIndicador: 10, dibujos: 1.5e6, simbolos: 600, enlace: 1.2e5, enlacesDia: 40 };

const num = v => v == null || v === '' || !Number.isFinite(+v) ? null : +v;
const txt = (v, n) => v == null ? '' : String(v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
export const simboloOk = s => typeof s === 'string' && /^[A-Z]{2,12}:[A-Za-z0-9._/:-]{1,40}$/.test(s);
export const llaveOk = k => typeof k === 'string' && k.length <= 160 && /^(@p[2-9])?:[A-Z]{2,12}:.+$/.test(k); // la casilla de los dibujos: ":BINANCE:BTCUSDT" o "@p2:…"

/* lo que el servidor necesita de una alerta para vigilarla; null = no se puede o no pidio Telegram */
export function vigilable(a) {
  if (!a || !a.on || !a.tg || !COND.includes(a.cond) || !simboloOk(a.sym) || !a.id) return null;
  const o = { id: txt(a.id, 40), sym: a.sym, cond: a.cond, p1: num(a.p1), p2: num(a.p2), base: num(a.base), cada: a.freq === 'every', txt: txt(a.txt, 220), nat: /^[A-Za-z0-9:]{1,30}$/.test(a.nat || '') ? a.nat : '', ref: num(a.ref), refT: num(a.refT) || 0, msg: txt(a.msg, 200), nombre: txt(a.nombre, 60) || a.sym.split(':').pop(), desde: num(a.created) || 0 };
  if (a.cond === 'line') {
    const g = a.geo; if (!g || !LINEAS.includes(g.type) || !Array.isArray(g.points)) return null;
    o.geo = { type: g.type, points: g.points.slice(0, 2).map(p => ({ t: num(p && p.t), p: num(p && p.p) })), extL: !!g.extL, extR: !!g.extR };
    if (!o.geo.points.length || o.geo.points.some(p => p.t == null || p.p == null)) return null;
  } else if (a.cond === 'rule') {
    if (!TF[a.tf] || !Array.isArray(a.rules) || !a.rules.length || a.rules.length > 6) return null;
    o.tf = a.tf; o.join = a.join === 'or' ? 'or' : 'and'; o.rules = a.rules; o.inds = a.inds && typeof a.inds === 'object' ? a.inds : {}; o.barra = num(a.lastBar);
    if (a.rules.some(r => (r.t === 'sig' || r.t === 'line') && !(o.inds[r.ind] && typeof o.inds[r.ind].type === 'string'))) return null;
  } else if (o.p1 == null || (a.cond === 'enter' || a.cond === 'exit') && o.p2 == null || /^pct/.test(a.cond) && !(o.base > 0)) return null;
  return o;
}

/* precio de una linea dibujada en el momento "s" (segundos) */
export function precioLinea(g, s) {
  const [a, b] = g.points;
  if (g.type === 'hline' || g.type === 'crossline') return a.p;
  if (g.type === 'hray') return s >= a.t ? a.p : null;
  if (!b || b.t === a.t) return null;
  const v = a.p + (b.p - a.p) * (s - a.t) / (b.t - a.t);
  if (g.type === 'ray') return (b.t > a.t ? s >= a.t : s <= a.t) ? v : null;
  if (g.type === 'extline') return v;
  const lo = Math.min(a.t, b.t), hi = Math.max(a.t, b.t);
  return s >= lo && s <= hi || g.extR && s > hi || g.extL && s < lo ? v : null;
}
/* ¿se cumple al pasar de "antes" a "ahora"? */
export function cumple(a, antes, ahora, seg) {
  const p = a.p1, lo = Math.min(a.p1, a.p2), hi = Math.max(a.p1, a.p2), dentro = v => v >= lo && v <= hi, hay = antes != null;
  switch (a.cond) {
    case 'crossUp': return hay && antes < p && ahora >= p;
    case 'crossDown': return hay && antes > p && ahora <= p;
    case 'cross': return hay && (antes < p && ahora >= p || antes > p && ahora <= p);
    case 'above': return ahora > p;
    case 'below': return ahora < p;
    case 'enter': return hay && !dentro(antes) && dentro(ahora);
    case 'exit': return hay && dentro(antes) && !dentro(ahora);
    case 'pctUp': return ahora >= a.base * (1 + p / 100);
    case 'pctDown': return ahora <= a.base * (1 - p / 100);
    case 'line': { const L = precioLinea(a.geo, seg); return L != null && hay && (antes < L && ahora >= L || antes > L && ahora <= L); }
  }
  return false;
}
/* la vela de 1 minuto que acaba de cerrar: asi no se escapa una mecha entre dos revisiones. Solo cuentan recorridos que SI pasaron:
   de la apertura al maximo y al minimo, y de ahi al cierre. Devuelve el precio que lo cumplio, o null */
export function enVela(a, v) {
  const seg = v.time + 60;
  for (const [x, y] of [[v.open, v.high], [v.open, v.low], [v.low, v.close], [v.high, v.close]]) if (cumple(a, x, y, seg)) return NIVEL.includes(a.cond) || a.cond === 'line' ? y : a.p1 != null && a.p2 == null ? a.p1 : y;
  return null;
}

/* ---- alertas con indicadores: al cierre de la vela j, con lo que dan las mismas formulas de la pagina ---- */
const valor = (L, t) => { if (!Array.isArray(L)) return null; for (let i = L.length - 1; i >= 0; i--) { if (L[i].time === t) return Number.isFinite(L[i].value) ? L[i].value : null; if (L[i].time < t) return null; } return null; };
export function regla(r, bars, j, sale) {
  const t = bars[j].time, tp = j > 0 ? bars[j - 1].time : null;
  const cmp = (p0, p1, l0, l1) => {
    if (p1 == null || l1 == null) return null;
    if (r.op === 'above') return p1 > l1; if (r.op === 'below') return p1 < l1;
    if (p0 == null || l0 == null) return null;
    const up = p0 <= l0 && p1 > l1, dn = p0 >= l0 && p1 < l1; return r.op === 'crossUp' ? up : r.op === 'crossDown' ? dn : up || dn;
  };
  if (r.t === 'price') return cmp(j ? bars[j - 1].close : null, bars[j].close, +r.v, +r.v);
  if (r.t === 'vol') { if (j < 20) return null; let s = 0; for (let i = j - 20; i < j; i++) s += bars[i].volume || 0; return s > 0 ? (bars[j].volume || 0) > s / 20 * (+r.mult || 2) : null; }
  const o = sale[r.ind]; if (!o) return null;
  if (r.t === 'sig') { const L = o._sig && o._sig[r.key]; return Array.isArray(L) ? L.includes(t) : null; }
  if (r.t === 'line') return cmp(tp != null ? valor(o[r.a], tp) : null, valor(o[r.a], t), r.b ? tp != null ? valor(o[r.b], tp) : null : +r.lvl, r.b ? valor(o[r.b], t) : +r.lvl);
  return null;
}
export function reglas(a, bars, j, sale) { const R = a.rules.map(r => regla(r, bars, j, sale)); if (R.some(x => x == null)) return null; return a.join === 'or' ? R.some(Boolean) : R.every(Boolean); }

/* lo compartido: solo las piezas conocidas, sin imagenes y con tope de tamano. La pagina lo vuelve a revisar al abrirlo */
export function limpiaEnlace(d) {
  if (!d || typeof d !== 'object' || !simboloOk(d.s) || !/^\d{0,3}[smhdwM]$|^\d{1,3}[a-zA-Z]{1,2}$/.test(String(d.tf || ''))) return null;
  const o = { v: 1, s: d.s, tf: String(d.tf) };
  if (typeof d.type === 'string') o.type = d.type.slice(0, 12); if (typeof d.scale === 'string') o.scale = d.scale.slice(0, 8);
  if (Array.isArray(d.ind)) o.ind = d.ind.slice(0, 25); if (Array.isArray(d.dib)) o.dib = d.dib.slice(0, 400);
  if (d.forma && typeof d.forma === 'object' && !Array.isArray(d.forma)) { // ajustes de Renko y parecidos: numeros, si/no y palabras cortas
    o.forma = {}; Object.keys(d.forma).slice(0, 12).forEach((k) => { const v = d.forma[k]; if (/^[a-z]{1,8}$/.test(k) && ((typeof v === 'number' && isFinite(v)) || typeof v === 'boolean' || (typeof v === 'string' && /^[a-z]{1,8}$/.test(v)))) o.forma[k] = v; });
  }
  if (d.r && num(d.r.a) != null && num(d.r.b) != null) o.r = { a: +d.r.a, b: +d.r.b };
  const s = JSON.stringify(o); return s.length > TOPES.enlace || /data:image/i.test(s) ? null : s;
}
