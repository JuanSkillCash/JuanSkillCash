// El color elegido en el sitio (window.SKC_THEMES, index.html) tambien manda aqui. Todo se diseño en azul; con cualquier otro tema, UNA sola funcion
// (tinta) pasa cada azul al color del tema: la hoja de estilos y los dibujos de las pantallas. El PAISAJE (ciudad, salas, animales) NO cambia de color: sigue azul
// y encima lleva una "pelicula" del tema, igual que el fondo de la portada (.skc-ocean en app.css). Pedido de Juan (22-dic-2026): antes se recoloreaba entero y se veia brusco.
// Con el tema Original no se toca nada. Un color nuevo en estilo.css o pantallas.js no necesita nada especial: se traduce solo.
import * as T from 'three';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, gam = v => 255 * cl(v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
// luz, viveza y tono (OKLCH): cambia el tono sin que el color se vea mas claro o mas oscuro
function aLCH(r, g, b) { r = lin(r); g = lin(g); b = lin(b); const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b), A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)]; }
function aRGB(L, C, h) { for (let i = 0; ; i++) { const A = C * Math.cos(h), B = C * Math.sin(h), l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.291485548 * B) ** 3, c = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; if (i > 14 || c.every(v => v > -.002 && v < 1.002)) return c.map(gam); C *= .9; } }
const hex = s => { s = s.trim(); if (/^#[0-9a-f]{3}$/i.test(s)) s = '#' + [...s.slice(1)].map(c => c + c).join(''); return /^#[0-9a-f]{6}$/i.test(s) ? [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)) : null; };
const mez = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), brillo = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);

// la pelicula: [cuanto se acerca el azul al tema, cuanto tapa]. En los temas claros se SUMA como luz: agua iluminada, AZUL, con un toque del tema (tapar parejo con coral o lila da gris)
const PEL = { oscuro: [.24, .30], claro: [.05, 0], agua: [160, 198, 230], toque: .26 };
let pel = null, t = null, firma = '', memo = new Map(); // t = null: tema Original
export const claro = () => !!t && t.claro;
const n3 = (x, y, z) => ({ value: new T.Vector3(x, y, z) });
// para la tarjeta grafica: tFil = color de la pelicula; tPel = cuanto se acerca el azul al tema, cuanto tapa la pelicula; tFon/tAce = el tema en lo oscuro y en lo luminoso;
// tRay = la ruta en los temas claros; tCfg = encendido, claro, resto de color; tUmb = desde que luz manda el color principal
const G = { tFon: n3(0, 0, 0), tAce: n3(0, 0, 0), tFil: n3(0, 0, 0), tRay: n3(0, 0, 0), tCfg: n3(0, 0, 0), tUmb: { value: new T.Vector2(.16, .62) }, tPel: { value: new T.Vector2() } }, sumas = [];
export const fondo = new T.Color(0x07152b);

export function lee() { // devuelve true si el tema cambio
  const c = getComputedStyle(document.documentElement), v = k => hex(c.getPropertyValue(k)) || null, bg = v('--bg'), ac = v('--accent'), cla = document.documentElement.dataset.tono === 'claro';
  const f = !bg || !ac || c.getPropertyValue('--accent').trim().toLowerCase() === '#5b8def' ? '' : [bg, ac, cla, c.getPropertyValue('--tema-a')].join(); if (f === firma) return false;
  firma = f; memo = new Map(); t = null;
  if (f) {
    const A = aLCH(...ac), S = aLCH(...mez(v('--card') || bg, v('--tema-a') || bg, cla ? .7 : .5)); if (cla && S[1] < .03) S[2] = A[2];
    const W = aLCH(...(v('--white') || [255, 255, 255])); t = { claro: cla, A, S, W, kA: A[1] / .135, kS: S[1] / .075, oscuro: brillo(ac) > .22 };
  }
  const p = c3 => { const y = Math.max(.02, .3 * c3[0] + .55 * c3[1] + .15 * c3[2]); return c3.map(q => q / y - 1); }, u = (g, c3) => g.value.set(...c3);
  if (t) {
    const { A, S } = t, gris = A[1] < .02, fo = aRGB(cla ? .55 : .34, cla ? Math.max(.06, A[1] * .8) : Math.max(S[1] * .92, gris ? 0 : .04), cla ? A[2] : S[2]).map(q => q / 255), otro = !gris && !cla && Math.cos(A[2] - S[2]) < .5, ace = aRGB(.74, gris ? 0 : otro ? .095 : Math.max(.09, A[1]), A[2]).map(q => q / 255);
    otro ? G.tUmb.value.set(.40, 1.05) : G.tUmb.value.set(.16, .62); u(G.tFon, p(fo)); u(G.tAce, p(ace)); u(G.tRay, aRGB(cla ? .50 : .8, A[1], A[2]).map(q => q / 255)); G.tCfg.value.set(1, cla ? 1 : 0, gris ? .35 : .8);
    pel = cla ? mez(PEL.agua, aRGB(.80, cl(A[1] * .8, .05, .11), A[2]), PEL.toque) : mez(bg, v('--tema-a') || bg, .12); u(G.tFil, pel.map(q => q / 255)); G.tPel.value.set(...(cla ? PEL.claro : PEL.oscuro));
  } else G.tCfg.value.set(0, 0, 1);
  const [r, g, b] = paisaje(7, 21, 43); fondo.setRGB(r / 255, g / 255, b / 255, T.LinearSRGBColorSpace);
  for (const m of sumas) m.blendDst = cla && t ? T.OneMinusSrcAlphaFactor : T.OneFactor;
  return true;
}
// un azul del paisaje con la pelicula encima (el agua que se ve mientras carga y el fondo del lienzo)
export const paisaje = (r, g, b) => { if (!t) return [r, g, b]; const [a, k] = PEL.oscuro; return t.claro ? [r, g, b].map((v, i) => v + pel[i] * (1 - v / 255)) : mez(mez([r, g, b], tinta(r, g, b), a), pel, k); };
// un color del diseño azul -> [r, g, b, cuanto se conserva de su transparencia]
function tinta(r, g, b) {
  if (!t) return [r, g, b, 1]; const [L, C, h] = aLCH(r, g, b), H = (h * 180 / Math.PI + 360) % 360, azul = C > .012 && H > 205 && H < 290, { A, S, W } = t;
  if (r === 4 && g === 16 && b === 31) return t.oscuro ? [r, g, b, 1] : [255, 255, 255, 1]; // letra encima del color principal
  if (L < .165) return t.claro ? [...aRGB(.32, Math.min(.05, A[1] * .4), A[2]), .30] : [...aRGB(L, C * Math.min(1, t.kS), S[2]), 1]; // sombras
  if (r === 200 && g === 232) return t.claro ? [255, 255, 255, 3] : [...aRGB(L, C * Math.min(1, t.kA), A[2]), 1]; // reflejo del vidrio
  if (!t.claro) {
    if (!azul) return [r, g, b, 1];
    const w = sm(.44, .60, L) * sm(.045, .085, C), a = [cl(A[0] + (L - .70) * .75, 0, .97), C * t.kA, A[2]], s = L > .6 ? [L, C * Math.min(1, t.kA), A[2]] : [L, C * cl(t.kS, 0, 1.25), S[2]]; return [...mez(aRGB(...s), aRGB(...a), w), 1];
  }
  if (!azul && C > .03) return [...aRGB(Math.min(L * .74, H > 55 && H < 115 ? .50 : .56), C, h), 1]; // verde, rojo y ambar: mas oscuros, para leerse sobre claro
  if (L < .5) { const l = .988 - Math.max(0, L - .2) * .66; return [...aRGB(l, Math.min(C * .62, .062) * cl(t.kA, .5, 1), A[2]), 1]; }
  if (C > .058) return [...(L > .76 ? aRGB(Math.min(A[0] - .12, .50), Math.max(A[1], .07), A[2]) : aRGB(cl(A[0] + (L - .70) * .4, .3, .9), A[1], A[2])), 1];
  return [...aRGB(W[0] + (1 - L) * 1.15, Math.max(W[1], C * .5), A[2]), 1];
}
// traduce un color escrito como en CSS
export function color(s) {
  if (!t) return s; let r = memo.get(s); if (r) return r; const h = hex(s), m = h ? [...h, 1] : (s.match(/rgba?\(([^)]*)\)/) || [])[1]?.split(',').map(Number); if (!m || m.length < 3 || m.some(isNaN)) return s;
  const q = tinta(m[0], m[1], m[2]), a = m[3] ?? 1; r = `rgba(${q.slice(0, 3).map(v => Math.round(v)).join(',')},${+Math.min(1, a * q[3]).toFixed(3)})`; if (memo.size > 900) memo.clear(); memo.set(s, r); return r;
}
const agua = s => s.replace(/#[0-9a-f]{6}/gi, x => `rgb(${paisaje(...hex(x)).map(Math.round)})`); // el agua que se ve mientras carga es paisaje, no interfaz
export const hoja = css => t ? css.replace(/#agua\{[^}]*\}|#[0-9a-f]{6}\b|#fff\b|rgba?\([\d., ]+\)/gi, s => s.startsWith('#agua') ? agua(s) : color(s)) : css;
// lienzo 2D cuyos colores pasan solos por el tema
export function pincel(cv) {
  const g = cv.getContext('2d'); if (g._tema) return g; g._tema = 1; const P = Object.getPrototypeOf(g);
  for (const k of ['fillStyle', 'strokeStyle', 'shadowColor']) { const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(g, k, { get() { return d.get.call(g); }, set(v) { d.set.call(g, typeof v === 'string' ? color(v) : v); } }); }
  for (const k of ['createLinearGradient', 'createRadialGradient']) g[k] = (...a) => { const d = P[k].apply(g, a), f = d.addColorStop; d.addColorStop = (x, c) => f.call(d, x, color(c)); return d; };
  return g;
}
// material de la escena. bruma: cuanta pelicula recibe (1 = paisaje; menos = animales, para verse naturales); linea: lo que suma luz se dibuja con el color del tema y no en blanco
const GL = `uniform vec3 tFon, tAce, tFil, tRay, tCfg; uniform vec2 tUmb, tPel;
vec3 temaC(vec3 c, float an){ float Y = dot(c, vec3(.3, .55, .15)); vec3 o = c - Y, b = vec3(-.495, .044, .776); float k = max(0., dot(o, b) / .849); vec3 d = mix(mix(tFon, tAce, smoothstep(tUmb.x, tUmb.y, Y)), tFon * .55, an); return max(vec3(0.), Y + (o - k * b) * tCfg.z + k * d); }`;
export function material({ bruma = 1, animal = bruma < 1, linea = false, ...p }) {
  const suma = p.blending === T.CustomBlending, m = new T.ShaderMaterial(p); Object.assign(m.uniforms, G);
  const fin = suma ? `if(tCfg.y > .5){ float a = clamp(max(q.r, max(q.g, q.b)), 0., 1.)${linea ? '; q = vec4(tRay * a, a)' : ' * .55; q = vec4(vec3(a), a)'}; } else q.rgb = ${linea ? 'temaC(q.rgb, 0.)' : 'mix(q.rgb, temaC(q.rgb, 0.), tPel.x)'};` : `q.rgb = mix(q.rgb, temaC(q.rgb, ${animal ? '1.' : '0.'}), tPel.x); if(tCfg.y > .5) q.rgb += tFil * ${bruma.toFixed(2)} * (q.a - q.rgb); else q.rgb = mix(q.rgb, tFil * q.a, tPel.y * ${bruma.toFixed(2)});`;
  m.fragmentShader = m.fragmentShader.replace(/void main\(\)\s*\{/, `${GL}\nvoid main0(){`) + `\nvoid main(){ main0(); if(tCfg.x > .5){ vec4 q = gl_FragColor; ${fin} gl_FragColor = q; } }`;
  if (suma) { sumas.push(m); if (claro()) m.blendDst = T.OneMinusSrcAlphaFactor; } return m;
}
