// El mapa: la ciudad submarina como una escena viva. Es una foto con su mapa de profundidad, recorrida con una camara de verdad, y encima
// lo que se mueve: la superficie del agua, los rayos de luz, las ventanas, el reflejo del lago, el trafico, las naves, los cardumenes y la ballena.
import * as T from 'three';
import { crearCriatura, RUIDO } from './criatura.js';
import { FICHAS } from './fichas.js';
import { crearManta } from './manta.js';
import { material } from './tema.js';
export const N = 9;
const SUMA = { transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
const CAPA = { transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false };
// q = pantalla en anchos del recuadro libre; P = punto de la foto (0 = centro)
const PROY = `uniform sampler2D mapa; uniform float A, Z, tt, ds, t; uniform vec2 C, off, par; uniform vec4 marco;
float D(vec2 P){ return .12 + .88 * texture2D(mapa, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
vec2 sale(vec2 P, float d){ return (P - C) * Z * (1. - tt * ds) / (1. - tt * d) + off + par * (d - ds); }
vec4 clip(vec2 q){ return vec4((q + marco.zw) / marco.xy * 2., 0., 1.); }`;
const VERT = `varying vec2 q; uniform vec4 marco; void main(){ q = position.xy * .5 * marco.xy - marco.zw; gl_Position = vec4(position.xy, 0., 1.); }`;
const FRAG = `precision highp float; varying vec2 q; uniform sampler2D foto; uniform float brillo, hondo, bruma, pasos, velo; uniform vec3 tinte; ${PROY}
uniform vec4 zona[${N}]; uniform vec3 luz[${N}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
${RUIDO}
vec2 esp(vec2 u){ return 1. - abs(1. - mod(u + 2., 2.)); }
vec3 F(vec2 u){ return texture2D(foto, clamp(esp(u), .0015, .9985)).rgb; }
void main(){
  vec2 P = en(q, .12); float ant = 1., dAnt = 0.;
  for(int i = 0; i < 28; i++){ if(float(i) >= pasos) break; float d = 1. - float(i) / (pasos - 1.) * .88; vec2 p = en(q, d); float s = D(p);
    if(s >= d){ float a = s - d, b = max(ant - dAnt, 1e-4); P = en(q, d + .88 / (pasos - 1.) * a / (a + b)); break; } ant = d; dAnt = s; }
  float d = D(P); vec2 uv = vec2(P.x + .5, P.y * A + .5); vec4 m = texture2D(mapa, clamp(esp(uv), .002, .998)); float sup = max(m.g, smoothstep(.985, 1.02, uv.y)), lago = m.b;
  // superficie: el oleaje avanza y se deforma en dos fases que se relevan, asi fluye sin que se vea el salto
  vec3 c; float per = 1. + (1. - uv.y) * 5.;
  if(sup > .01){ vec2 g = vec2(uv.x * 17., uv.y * 30.); vec2 w = vec2(ns(g + vec2(t * .10, -t * .16)) - .5, ns(g * 1.3 + vec2(5.2 - t * .12, t * .14)) - .5); w += .5 * vec2(ns(g * 2.7 - t * .28) - .5, ns(g * 2.9 + t * .24) - .5);
    vec2 v = (w * vec2(.022, .012) + vec2(.008, -.003)) * sup; float f1 = fract(t * .16), f2 = fract(t * .16 + .5), k = abs(f1 - .5) * 2.; c = mix(F(uv + v * (f1 - .5)), F(uv + v * (f2 - .5)), k);
    vec2 gb = vec2(uv.x * 46., uv.y * 60. * (.6 + per * .25)); float br = ns(gb + w * 2. + vec2(-t * .22, t * .15)) * .6 + ns(gb * 2.1 - w * 2. + vec2(t * .26, 1.7)) * .4; float Lc = dot(c, vec3(.3, .55, .15)); c *= 1. + sup * (br - .5) * (.35 + .9 * smoothstep(.25, .8, Lc)); }
  else { vec2 w = lago * vec2((ns(vec2(uv.x * 30., uv.y * 210. + t * .55)) - .5) * .0028 + (ns(vec2(uv.x * 9., uv.y * 70. - t * .3)) - .5) * .0022, 0.); c = F(uv + w + .00035 * vec2(sin(uv.y * 80. + t * .8), 0.)); }
  float L = dot(c, vec3(.3, .55, .15));
  float mag = clamp((c.r + c.b) * .5 - c.g, 0., 1.) * smoothstep(.0, .12, c.r - c.g); c = mix(c, vec3(L) * vec3(.62, .92, 1.25), clamp(mag * 5., 0., .75));
  // ventanas: cada una se apaga y se prende a su ritmo
  float vent = smoothstep(.22, .5, L) * smoothstep(.0, .10, c.r - c.b + .04) * (1. - sup) * (1. - lago); if(vent > .01){ vec2 ce = floor(uv * vec2(420., 236.)); float r = h1(ce), s = ns(vec2(r * 91., t * (.05 + r * .10))); c *= 1. - vent * .72 * smoothstep(.60, .70, s) + vent * .10 * sin(t * (1. + r * 2.) + r * 40.); }
  float enc = 0., res = 0.;
  for(int i = 0; i < ${N}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float mm = 1. - smoothstep(.55, 1.45, length(e)); mm *= (1. - smoothstep(.10, .26, abs(d - luz[i].z))) * smoothstep(.135, .19, d); enc = max(enc, mm * luz[i].x); res = max(res, mm * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05); vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc); col = mix(col, c * 1.05, .42 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.8 + .2 * sin(t * 1.6));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = P.x * A / max(.22, 1.32 - uv.y); float ray = pow(ns(vec2(ang * 11. + t * .045, t * .07)), 2.) * .7 + pow(ns(vec2(ang * 27. - t * .06, t * .09 + 4.)), 2.) * .3; ray *= smoothstep(.18, .92, uv.y); // rayos que entran por la superficie
  col += ray * vec3(.09, .25, .37) * (.40 + .60 * lejos) * (1. - hondo) * (1. - sup * .6);
  vec3 abismo = vec3(.027, .082, .169); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(1.0, 1.22, uv.y) * .8); col = mix(col, abismo * .55, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = q * vec2(1., 1.1); col *= 1. - .30 * smoothstep(.30, .95, length(w)); col = mix(col * brillo, tinte * 1.15, velo); gl_FragColor = vec4(col, 1.);
}`;
const RV = `attribute vec4 pd; attribute vec2 ld; attribute vec3 sig; attribute float s; varying float vs, vl, vd; varying vec2 P; uniform float ancho; ${PROY}
void main(){ vec2 a = sale(pd.xy, pd.z), b = sale(sig.xy, sig.z), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = clip(a); }`;
const RF = `precision highp float; varying float vs, vl, vd; varying vec2 P; uniform float abierto, sel, ver; ${PROY}
void main(){ float tapa = smoothstep(.10, .02, D(P) - vd); float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 34.), halo = exp(-vl * vl * 3.6), pul = pow(max(0., sin(vs * 7. - t * 1.7)), 18.); float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.25, .70, .95), on); float a = on * (nuc * .75 + halo * .20 + pul * halo * .8 + tramo * halo * .28) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, 1.); }`;
// luces que recorren los puentes: k = donde va cada una (0..1) por su linea
const LV = `attribute vec4 a, b; attribute vec2 d; uniform float px, vivo; varying float br; varying vec3 co; ${PROY}
void main(){ vec2 P = a.xy + 0. * b.xy; float k = fract(d.x + t * d.y); P = mix(a.xy, b.xy, k); float dd = mix(a.z, b.z, k); br = smoothstep(0., .04, k) * smoothstep(1., .96, k) * vivo; co = d.y > 0. ? vec3(1., .93, .78) : vec3(1., .52, .30); gl_Position = clip(sale(P, dd)); gl_PointSize = px * b.w * Z; }`;
const LF = `precision highp float; varying float br; varying vec3 co; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(co * (pow(max(0., 1. - r), 3.) * .42 + smoothstep(.30, .05, r) * .7) * br, 1.); }`;
// cardumenes: cada pez sigue la misma curva que su grupo, con su retraso y su lugar, y colea al avanzar. Son siluetas suaves, comidas por la distancia
const PV = `attribute vec4 grupo; attribute vec4 pez; varying float so, br; varying vec2 b0; uniform float vivo; ${PROY}
vec2 ruta(float g, float s, vec4 G){ float dir = G.w; vec2 c = vec2(mod(s * .013 * dir + G.x + 1.6, 2.) - 1., G.y); c.y += .020 * sin(s * .13 + g * 9.) + .010 * sin(s * .29 + g * 3.); c.x += .016 * sin(s * .19 + g * 5.); return c; }
void main(){ float g = grupo.x * 7.; float s = t - pez.z; vec2 p = ruta(g, s, grupo), p2 = ruta(g, s + .25, grupo), v = normalize(p2 - p + 1e-6); float ab = 1. + .35 * sin(t * .17 + g); vec2 o = pez.xy * vec2(.056, .013) * ab * (1. + .25 * sin(t * .23 + pez.z * 2.)); o.y += o.x * .16 * sin(t * .11 + g); p += o + .0025 * vec2(sin(t * .7 + pez.w * 40.), cos(t * .5 + pez.w * 50.));
  float d = grupo.z, e = (.0026 + .0026 * pez.w * pez.w) * mix(.8, 1.5, d); b0 = position.xy; vec2 b = position.xy * vec2(1., .30 + .08 * sin(pez.w * 90.)); float ro = .78 + .22 * sin(t * .4 + pez.w * 30.); b.x *= ro; b.y += sin(t * (5. + pez.w * 3.) + pez.w * 60. + b0.x * 2.4) * .10 * (.6 - b0.x) * .5; vec2 q = p + (v * b.x + vec2(-v.y, v.x) * b.y) * e; br = pez.w; so = (.35 + .35 * pez.w) * vivo * smoothstep(-.99, -.8, p.x) * smoothstep(.99, .8, p.x); so *= smoothstep(.03, .0, D(p) - d); gl_Position = clip(sale(q, d)); }`;
const PF = `precision highp float; varying float so, br; varying vec2 b0; void main(){ float x = b0.x, y = abs(b0.y); float cu = .62 * sqrt(max(0., 1. - pow(abs(x - .12) / .88, 2.))) * mix(1., .55, smoothstep(.1, -.7, x)); float co = smoothstep(-.62, -.98, x) * .55; float m = smoothstep(.16, -.16, y - max(cu, co)) * smoothstep(1., .85, abs(x)); vec3 k = mix(vec3(.030, .125, .215), vec3(.014, .070, .135), smoothstep(-.3, .4, b0.y)) * (1. + .5 * br); float a = m * so; gl_FragColor = vec4(k * a, a); }`;
const NV = `uniform vec4 sitio; uniform vec2 tam; varying vec2 u; varying vec2 P; ${PROY} void main(){ u = uv; float g = sitio.w; vec2 b = position.xy * tam; b = vec2(b.x * cos(g) - b.y * sin(g), b.x * sin(g) + b.y * cos(g)); P = sitio.xy + b; gl_Position = clip(sale(P, sitio.z)); }`;
const NF = `precision highp float; varying vec2 u; varying vec2 P; uniform sampler2D tex; uniform float ver, motor; uniform vec4 sitio; ${PROY} void main(){ vec4 c = texture2D(tex, u); float v = c.a * ver * smoothstep(.06, .0, D(P) - sitio.z); vec3 k = c.rgb * vec3(.82, .95, 1.05); float r = distance(vec2(u.x, (u.y - .5) * .34 + .5), vec2(motor, .5)); vec3 lu = vec3(.12, .45, .95) * pow(max(0., 1. - r * 5.), 3.) * (.75 + .25 * sin(t * 9.)) * ver * smoothstep(.06, .0, D(P) - sitio.z); gl_FragColor = vec4(k * v + lu * .5, v); }`;

// lineas de los puentes en la foto de 1920x1080: puntos, profundidad, cuantas luces, tamaño, vuelta por segundo
const VIAS = [[[[212, 900], [262, 868], [330, 846], [430, 833], [560, 832], [700, 840], [860, 858], [1010, 874], [1150, 890], [1215, 900]], 17, 2.9, .017], [[[1405, 764], [1500, 772], [1620, 784], [1720, 795]], 9, 2.2, .040], [[[1150, 938], [1290, 965], [1420, 990], [1560, 1016], [1700, 1040], [1880, 1072]], 8, 3.6, .034], [[[180, 802], [300, 806], [400, 808], [520, 806]], 7, 1.9, .030]];

// aletas de la ballena: donde va cada una en su foto, donde nace y donde termina (la de lejos va detras del cuerpo)
const ALETAS = [{ caja: [674, 350, 370, 120], en: [0, 0], raiz: [1014, 374], punta: [690, 446], fuera: .07, orden: 1, amp: .30, sesgo: .13 }, { caja: [934, 452, 150, 100], en: [370, 0], raiz: [1024, 472], punta: [955, 536], fuera: -.05, orden: -1, amp: .26, sesgo: .02, desfase: .35 }];

export function crearCiudad(cargar, ligero) {
  const g = { t: { value: 0 }, mapa: { value: null }, A: { value: 1.78 }, Z: { value: 1 }, tt: { value: 0 }, ds: { value: .3 }, C: { value: new T.Vector2() }, off: { value: new T.Vector2() }, par: { value: new T.Vector2() }, marco: { value: new T.Vector4(1, 1, 0, 0) } };
  const u = { ...g, foto: { value: null }, brillo: { value: 1 }, hondo: { value: 0 }, bruma: { value: .2 }, velo: { value: 0 }, pasos: { value: ligero ? 12 : 20 }, tinte: { value: new T.Vector3(.02, .11, .21) },
    zona: { value: Array.from({ length: N }, () => new T.Vector4(9, 9, 1, 1)) }, luz: { value: Array.from({ length: N }, () => new T.Vector3(0, 0, .3)) }, ancho: { value: .012 }, abierto: { value: 0 }, sel: { value: 0 }, ver: { value: 1 } };
  const vivo = { value: 1 }, cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), escena = new T.Scene(), ruta = new T.Scene(), vida = new T.Scene(), libre = o => { o.frustumCulled = false; return o; };
  escena.add(libre(new T.Mesh(new T.PlaneGeometry(2, 2), material({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, depthTest: false, depthWrite: false }))));
  const cinta = libre(new T.Mesh(new T.BufferGeometry(), material({ ...SUMA, linea: true, vertexShader: RV, fragmentShader: RF, uniforms: u, side: T.DoubleSide }))); ruta.add(cinta);
  // peces
  const nG = ligero ? 5 : 8, nP = ligero ? 40 : 70, gp = new T.InstancedBufferGeometry(), az = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); gp.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 0, -1, 0, 1, -1, 0, -1, 1, 0, 0, 1, 0, 1, 1, 0], 3)); gp.setIndex([0, 1, 3, 1, 4, 3, 1, 2, 4, 2, 5, 4]);
  { const a = [], b = [], Y = [.13, .055, .16, -.01, .20, .085, .03, .175]; for (let i = 0; i < nG; i++) for (let j = 0; j < nP; j++) { const an = az() * 6.283, ra = Math.sqrt(az()); a.push(i / 7 * 1.37 % 2, Y[i], [.16, .3, .14, .26, .2, .34, .17, .24][i], i % 2 ? -1 : 1); b.push(Math.cos(an) * ra * (1 + az() * .5), Math.sin(an) * ra, az() * 1.4, az()); } gp.setAttribute('grupo', new T.InstancedBufferAttribute(new Float32Array(a), 4)); gp.setAttribute('pez', new T.InstancedBufferAttribute(new Float32Array(b), 4)); }
  vida.add(libre(new T.Mesh(gp, material({ ...CAPA, vertexShader: PV, fragmentShader: PF, uniforms: { ...g, vivo }, side: T.DoubleSide }))));
  // trafico de luces
  const gl = new T.BufferGeometry(), luces = libre(new T.Points(gl, material({ ...SUMA, vertexShader: LV, fragmentShader: LF, uniforms: { ...g, px: { value: 1 }, vivo } }))); vida.add(luces);
  // naves
  const naves = [{ k: 'nave1', w: .105, y: .075, d: .30, v: .0125, dir: 1, t0: 6, motor: .06, espera: 34 }, { k: 'nave2', w: .110, y: -.012, d: .33, v: .0105, dir: -1, t0: 20, motor: .92, espera: 41 }].map(n => { const uu = { ...g, tex: { value: null }, sitio: { value: new T.Vector4(9, 0, n.d, 0) }, tam: { value: new T.Vector2(n.w, n.w * .3) }, ver: { value: 0 }, motor: { value: n.motor } }; const m = libre(new T.Mesh(new T.PlaneGeometry(1, 1), material({ ...CAPA, vertexShader: NV, fragmentShader: NF, uniforms: uu }))); m.visible = false; vida.add(m); return { ...n, m, uu }; });
  const manta = crearManta(g, PROY, CAPA); let bal = null; const escB = new T.Scene().add(manta.m), camB = new T.OrthographicCamera(-.5, .5, .5, -.5, -5, 5);
  (async () => { const [a, b, i, v, al] = await Promise.all([cargar('nave1.webp'), cargar('nave2.webp'), cargar('ballena.webp'), cargar('vol-orca.png'), cargar('ballena-aletas.webp')]); [a, b].forEach((x, i) => { x.colorSpace = T.NoColorSpace; naves[i].uu.tex.value = x; naves[i].uu.tam.value.y = naves[i].w * x.image.height / x.image.width; naves[i].m.visible = true; });
    bal = crearCriatura('orca', i, v.image, FICHAS.orca, ligero ? .5 : .8, `${PROY} varying vec2 vq;`, { tex: al, lista: ALETAS }); Object.assign(bal.u, g, { cauE: { value: .16 }, brillo: { value: .98 } }); bal.u.tono.value.setRGB(.88, .98, 1.04); bal.u.sat.value = .82; escB.add(bal.malla); })().catch(() => {});
  let sem = 11; const azar = () => (sem = (sem * 16807) % 2147483647) / 2147483647; const conj = {}; let act = null, pos = [], tB = 12;
  async function usar(modo, lugares, ids) {
    if (!conj[modo]) conj[modo] = Promise.all([cargar(modo === 'alto' ? 'ciudad-movil.webp' : 'ciudad.webp'), cargar(modo === 'alto' ? 'mapa-movil.png' : 'mapa.png')]);
    const [f, p] = await conj[modo]; for (const x of [f, p]) { x.colorSpace = T.NoColorSpace; x.generateMipmaps = false; x.minFilter = T.LinearFilter; }
    u.foto.value = f; g.mapa.value = p; const A = g.A.value = f.image.width / f.image.height;
    const c = document.createElement('canvas'); c.width = p.image.width; c.height = p.image.height; const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(p.image, 0, 0); const px = k.getImageData(0, 0, c.width, c.height).data;
    const dd = (x, y) => .12 + .88 * px[(Math.max(0, Math.min(c.height - 1, y * c.height | 0)) * c.width + Math.max(0, Math.min(c.width - 1, x * c.width | 0))) * 4] / 255;
    act = lugares; pos = ids.map((id, i) => { const l = lugares[id], P = { x: l.x - .5, y: (.5 - l.y) / A, d: dd(l.x, l.y) }; u.zona.value[i].set(P.x, P.y, l.rx, l.ry / A); u.luz.value[i].z = P.d; return P; });
    // ruta: pasa por los 8 sectores de rango (el laboratorio queda fuera)
    const cur = new T.CatmullRomCurve3(pos.slice(0, 8).map(p => new T.Vector3(p.x, p.y, p.d * .4)), false, 'centripetal'), M = 60, pd = [], sig = [], ld = [], s = [], ix = [], pt = k => { const q = cur.getPoint(Math.min(1, Math.max(0, k / (M * 7)))); return [q.x, q.y - .012 * Math.sin(Math.PI * ((k / M) % 1)), q.z / .4]; };
    for (let k = 0; k <= M * 7; k++) { const a = pt(k), b = k < M * 7 ? pt(k + 1) : pt(k).map((v, i) => 2 * v - pt(k - 1)[i]); for (const l of [-1, 1]) { pd.push(...a, 1); sig.push(...b); ld.push(l, 0); s.push(k / M); } if (k < M * 7) { const o = k * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
    const G = cinta.geometry; G.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(s.length * 3), 3)); G.setAttribute('pd', new T.Float32BufferAttribute(pd, 4)); G.setAttribute('sig', new T.Float32BufferAttribute(sig, 3)); G.setAttribute('ld', new T.Float32BufferAttribute(ld, 2)); G.setAttribute('s', new T.Float32BufferAttribute(s, 1)); G.setIndex(ix);
    // vias: en celular la foto es un recorte (x 824..1499 de 1920)
    const X = x => modo === 'alto' ? (x - 824) / 675 - .5 : x / 1920 - .5, Y = y => (.5 - y / 1080) / A, a = [], b = [], d = []; for (const [pts, n, tm, vel] of VIAS) { const L = pts.map((p, i) => i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), T0 = L.reduce((x, y) => x + y, 0); pts.slice(1).forEach((p, i) => { const q = pts[i], m = Math.max(1, Math.round(n * L[i + 1] / T0)); for (let j = 0; j < m; j++) for (const w of [1, -1]) { a.push(X(q[0]), Y(q[1]) + w * .0011, dd(X(q[0]) + .5, q[1] / 1080), 0); b.push(X(p[0]), Y(p[1]) + w * .0011, dd(X(p[0]) + .5, p[1] / 1080), tm); d.push((j + azar()) / m, w * vel * T0 / L[i + 1] / 1.6); } }); }
    gl.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(a.length / 4 * 3), 3)); gl.setAttribute('a', new T.Float32BufferAttribute(a, 4)); gl.setAttribute('b', new T.Float32BufferAttribute(b, 4)); gl.setAttribute('d', new T.Float32BufferAttribute(d, 2)); luces.material.uniforms.px.value = 1;
  }
  const esc = (P, d) => { const k = g.Z.value * (1 - g.tt.value * g.ds.value) / (1 - g.tt.value * d); return [(P.x - g.C.value.x) * k + g.off.value.x + g.par.value.x * (d - g.ds.value), (P.y - g.C.value.y) * k + g.off.value.y + g.par.value.y * (d - g.ds.value), k]; };
  const proyecta = i => { const p = pos[i]; if (!p) return { x: 0, y: 0 }; const [x, y] = esc(p, p.d), m = g.marco.value; return { x: (x + m.z) / m.x + .5, y: .5 - (y + m.w) / m.y }; };
  function anima(t, dt, px) {
    g.t.value = t; const M = g.A.value < 1; vivo.value = Math.max(0, 1 - u.hondo.value * 1.3) * (1 - u.velo.value); luces.material.uniforms.px.value = px;
    for (const n of naves) { const ciclo = 1.5 / n.v / 10 + n.espera, k = ((t + n.t0) % ciclo) * n.v * 10 * (M ? 1.3 : 1), x = -.62 + k * 1.0; n.uu.sitio.value.set(n.dir * (x * (M ? 1.4 : 1)), n.y / (M ? .62 : 1) * (M ? 1 : 1) + Math.sin(t * .5 + n.t0) * .0016 + Math.sin(k * 3) * .006 * n.dir, n.d, Math.sin(t * .35 + n.t0) * .012 + Math.cos(k * 3) * .02); n.uu.tam.value.x = n.w * (M ? 1.7 : 1); n.uu.tam.value.y = n.uu.tam.value.x * (n.uu.tex.value ? n.uu.tex.value.image.height / n.uu.tex.value.image.width : .3); n.uu.ver.value = vivo.value * (Math.abs(n.uu.sitio.value.x) < .6 ? 1 : 0) || 0; }
    manta.nadar(t, dt, M ? [.15, .345, .23] : [.27, .150, .150], M ? .27 : .125, vivo.value);
    if (bal) { // la ballena cruza, sale y vuelve a pasar al rato
      const L = M ? .62 : .345, vel = .0135 * (M ? 1.5 : 1), ciclo = 152; tB += dt; const s = tB % ciclo, x = -.5 - L * .62 + s * vel, y = (M ? .305 : .152) + Math.sin(s * .055 + .6) * .016 - s * .00022; const d = .36, [sx, sy, k] = esc({ x, y }, d);
      bal.nadar(t, dt, .95 + .15 * Math.sin(t * .11), .10 * Math.sin(t * .07)); bal.malla.position.set(sx, sy, 0); bal.malla.scale.setScalar(L * k); bal.malla.rotation.z = .06 + Math.cos(s * .055 + .6) * .035; bal.malla.rotation.y = -.08 + .06 * Math.sin(t * .09); bal.dOcl.value = d; bal.u.ver.value = vivo.value; bal.u.velo.value = .20; bal.u.agua.value.setRGB(.035, .20, .36); bal.malla.visible = x < .5 + L * .7 && vivo.value > .01;
      const m = g.marco.value; camB.left = -m.x / 2 - m.z; camB.right = m.x / 2 - m.z; camB.top = m.y / 2 - m.w; camB.bottom = -m.y / 2 - m.w; camB.updateProjectionMatrix(); }
  }
  return { u, usar, proyecta, anima, lugar: id => act[id], salta: s => { tB = s; }, listo: () => !!bal,
    pinta(r, conRuta) { r.render(escena, cam); if (vivo.value > .01) { r.render(vida, cam); r.clearDepth(); r.render(escB, camB); } if (conRuta) r.render(ruta, cam); } };
}
