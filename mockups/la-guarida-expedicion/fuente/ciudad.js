// La ciudad: una foto + su mapa de profundidad. Se recorre con una camara de verdad (lo cercano pasa por los lados y tapa lo de atras)
// y cada edificio tiene su propia luz, que se enciende cuando el sector esta abierto.
import * as T from 'three';
export const N = 9;
const delta = d => .12 + .88 * d;
const VERT = 'varying vec2 v; void main(){ v = position.xy * .5; gl_Position = vec4(position.xy, 0., 1.); }';
const FRAG = `
precision highp float; varying vec2 v;
uniform sampler2D foto, prof; uniform float A, alto, Z, tt, ds, t, brillo, hondo, bruma; uniform vec2 C, off, par; uniform vec3 tinte;
uniform vec4 zona[${N}]; uniform vec3 luz[${N}]; // zona: centro y radios; luz: encendido, resaltado, profundidad
float D(vec2 P){ return .12 + .88 * texture2D(prof, clamp(vec2(P.x + .5, P.y * A + .5), .002, .998)).r; }
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
vec2 en(vec2 q, float d){ return (q - off - par * (d - ds)) * (1. - tt * d) / (Z * (1. - tt * ds)) + C; }
void main(){
  vec2 q = vec2(v.x, v.y * alto); vec2 P = en(q, .12); float ant = 1., dAnt = 0.;
  for(int i = 0; i < 30; i++){ float d = 1. - float(i) / 29. * .88; vec2 p = en(q, d); float s = D(p);
    if(s >= d){ float a = s - d, b = max(ant - dAnt, 1e-4); P = en(q, d + (1./29.) * .88 * a / (a + b)); break; } ant = d; dAnt = s; }
  float d = D(P); vec2 uv = vec2(P.x + .5, P.y * A + .5);
  float arriba = smoothstep(.70, .95, uv.y);
  uv += arriba * .0035 * vec2(sin(uv.y * 60. + t * .7), cos(uv.x * 42. + t * .55)) + .0006 * vec2(sin(uv.y * 90. + t), 0.);
  vec2 cl = clamp(uv, vec2(.002), vec2(.998)); vec3 c = texture2D(foto, cl).rgb;
  float L = dot(c, vec3(.3, .55, .15));
  float mag = clamp((c.r + c.b) * .5 - c.g, 0., 1.) * smoothstep(.0, .12, c.r - c.g); c = mix(c, vec3(L) * vec3(.55, .95, 1.35), clamp(mag * 5., 0., .9));
  float enc = 0., res = 0.;
  for(int i = 0; i < ${N}; i++){ vec2 e = (P - zona[i].xy) / zona[i].zw; float m = 1. - smoothstep(.55, 1.45, length(e)); m *= 1. - smoothstep(.10, .26, abs(d - luz[i].z)); enc = max(enc, m * luz[i].x); res = max(res, m * luz[i].y); }
  vec3 fria = L * vec3(.30, .62, 1.05) + vec3(.006, .022, .05);
  vec3 col = mix(fria * .86, c * vec3(.90, 1.04, 1.12) * 1.28, enc);
  col = mix(col, c * 1.05, .38 * (1. - enc));
  col += res * (pow(L, 1.4) * vec3(.35, .85, 1.25) + vec3(.012, .05, .09)) * (.75 + .25 * sin(t * 2.2));
  float lejos = 1. - smoothstep(.12, .5, d); col = mix(col, tinte, lejos * bruma * (1. - .55 * enc));
  float ang = (q.x + .06) / (1.25 - q.y / max(alto, .3)); float ray = pow(n(vec2(ang * 9. + t * .05, t * .06)), 2.2) * smoothstep(-.35, .55, q.y / alto); // luz que entra al agua
  col += ray * vec3(.10, .26, .38) * (.45 + .55 * lejos) * (1. - hondo);
  float ca = n(P * 38. + vec2(t * .22, 0.)) * n(P * 41. - vec2(0., t * .19)); col *= .94 + ca * .34;
  float bx = smoothstep(0., .02, uv.x) * smoothstep(1., .98, uv.x); vec3 abismo = vec3(.027, .082, .169);
  col = mix(abismo * .55, col, bx); col = mix(col, abismo * vec3(.85, 1.25, 1.45), smoothstep(.93, 1.10, uv.y)); col = mix(col, abismo * .62, smoothstep(.10, -.05, uv.y));
  col *= mix(1., .62, hondo); vec2 w = v * 2.; col *= 1. - .34 * pow(length(w * vec2(.72, .72)), 2.6);
  gl_FragColor = vec4(col * brillo, 1.);
}`;
const RV = `attribute vec4 pd; attribute vec2 ld; attribute float s; varying float vs, vl, vd; varying vec2 P;
uniform float alto, Z, tt, ds, ancho; uniform vec2 C, off, par;
vec2 q(vec3 a){ return (a.xy - C) * Z * (1. - tt * ds) / (1. - tt * a.z) + off + par * (a.z - ds); }
attribute vec3 sig;
void main(){ vec2 a = q(pd.xyz), b = q(sig), dir = normalize(b - a + 1e-6); a += vec2(-dir.y, dir.x) * ld.x * ancho; vs = s; vl = ld.x; vd = pd.z; P = pd.xy; gl_Position = vec4(a.x * 2., a.y / alto * 2., 0., 1.); }`;
const RF = `precision highp float; varying float vs, vl, vd; varying vec2 P; uniform sampler2D prof; uniform float A, t, abierto, sel, ver;
void main(){ float d = .12 + .88 * texture2D(prof, vec2(P.x + .5, P.y * A + .5)).r; float tapa = smoothstep(.10, .02, d - vd);
  float on = 1. - smoothstep(abierto - .02, abierto + .02, vs), prox = (1. - on) * (1. - smoothstep(abierto + 1. - .02, abierto + 1.02, vs));
  float nuc = exp(-vl * vl * 26.), halo = exp(-vl * vl * 3.2), pul = pow(max(0., sin(vs * 9. - t * 2.2)), 16.);
  float raya = step(.45, fract(vs * 26. - t * .4 * prox)); float tramo = 1. - smoothstep(.0, 1.0, abs(vs - sel + .5) - .45);
  vec3 c = mix(vec3(.30, .50, .70), vec3(.21, .66, .91), on);
  float a = on * (nuc * .95 + halo * .30 + pul * halo * .9 + tramo * halo * .35) + prox * raya * (nuc * .9 + halo * .16) + (1. - on - prox) * raya * nuc * .34;
  c += on * nuc * .45; gl_FragColor = vec4(c * a * (.22 + .78 * tapa) * ver, a * ver); }`;

export function crearCiudad(cargar) {
  const u = { foto: { value: null }, prof: { value: null }, A: { value: 1.78 }, alto: { value: 1 }, Z: { value: 1 }, tt: { value: 0 }, ds: { value: .3 }, t: { value: 0 }, brillo: { value: 1 }, hondo: { value: 0 }, bruma: { value: .2 },
    C: { value: new T.Vector2() }, off: { value: new T.Vector2() }, par: { value: new T.Vector2() }, tinte: { value: new T.Vector3(.02, .11, .21) },
    zona: { value: Array.from({ length: N }, () => new T.Vector4()) }, luz: { value: Array.from({ length: N }, () => new T.Vector3(0, 0, .3)) },
    ancho: { value: .012 }, abierto: { value: 0 }, sel: { value: 0 }, ver: { value: 1 } };
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), escena = new T.Scene(), ruta = new T.Scene();
  escena.add(Object.assign(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, depthTest: false, depthWrite: false })), { frustumCulled: false }));
  const cinta = new T.Mesh(new T.BufferGeometry(), new T.ShaderMaterial({ vertexShader: RV, fragmentShader: RF, uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); cinta.frustumCulled = false; ruta.add(cinta);
  const conj = {}; let act = null, pos = [];
  async function usar(modo, lugares, ids) {
    if (!conj[modo]) conj[modo] = Promise.all([cargar(modo === 'alto' ? 'ciudad-movil' : 'ciudad'), cargar(modo === 'alto' ? 'profundidad-movil' : 'profundidad')]);
    const [f, p] = await conj[modo]; for (const x of [f, p]) { x.colorSpace = T.NoColorSpace; x.generateMipmaps = false; x.minFilter = T.LinearFilter; }
    u.foto.value = f; u.prof.value = p; const A = u.A.value = f.image.width / f.image.height;
    const c = document.createElement('canvas'); c.width = p.image.width; c.height = p.image.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(p.image, 0, 0); const px = g.getImageData(0, 0, c.width, c.height).data;
    const dd = (x, y) => delta(px[(Math.min(c.height - 1, y * c.height | 0) * c.width + Math.min(c.width - 1, x * c.width | 0)) * 4] / 255);
    act = lugares; pos = ids.map((id, i) => { const l = lugares[id], P = { x: l.x - .5, y: (.5 - l.y) / A, d: dd(l.x, l.y) }; u.zona.value[i].set(P.x, P.y, l.rx, l.ry / A); u.luz.value[i].z = P.d; return P; });
    // ruta: pasa por los 8 sectores de rango (el laboratorio queda fuera)
    const cur = new T.CatmullRomCurve3(pos.slice(0, 8).map(p => new T.Vector3(p.x, p.y, p.d * .4)), false, 'centripetal'), M = 60, pd = [], sig = [], ld = [], s = [], ix = [], pt = k => { const q = cur.getPoint(Math.min(1, Math.max(0, k / (M * 7)))); return [q.x, q.y - .012 * Math.sin(Math.PI * ((k / M) % 1)), q.z / .4]; };
    for (let k = 0; k <= M * 7; k++) { const a = pt(k), b = k < M * 7 ? pt(k + 1) : pt(k).map((v, i) => 2 * v - pt(k - 1)[i]); for (const l of [-1, 1]) { pd.push(...a, 1); sig.push(...b); ld.push(l, 0); s.push(k / M); } if (k < M * 7) { const o = k * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
    const G = cinta.geometry; G.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(s.length * 3), 3)); G.setAttribute('pd', new T.Float32BufferAttribute(pd, 4)); G.setAttribute('sig', new T.Float32BufferAttribute(sig, 3)); G.setAttribute('ld', new T.Float32BufferAttribute(ld, 2)); G.setAttribute('s', new T.Float32BufferAttribute(s, 1)); G.setIndex(ix);
  }
  const proyecta = i => { const p = pos[i]; if (!p) return { x: 0, y: 0 }; const k = u.Z.value * (1 - u.tt.value * u.ds.value) / (1 - u.tt.value * p.d); return { x: (p.x - u.C.value.x) * k + u.off.value.x + u.par.value.x * (p.d - u.ds.value) + .5, y: .5 - ((p.y - u.C.value.y) * k + u.off.value.y + u.par.value.y * (p.d - u.ds.value)) / u.alto.value }; };
  return { u, usar, proyecta, prof: i => pos[i] ? pos[i].d : .3, lugar: id => act[id], pinta(r, conRuta) { r.render(escena, cam); if (conRuta) r.render(ruta, cam); } };
}
