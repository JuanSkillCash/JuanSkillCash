// Animales con volumen y nado real. Cada uno sale de una imagen + su mapa de volumen (vol-*.png: R,G = relieve de 16 bits, B = que
// tan lejos del cuerpo esta cada punto de una aleta). El cuerpo se dobla por su columna con la onda que recorre a un pez de cabeza a
// cola (amplitud minima detras de la cabeza y maxima en la cola); las aletas son flexibles y llegan un poco tarde, como en el agua. La ballena nada distinto: su cola golpea de arriba a abajo y las aletas del pecho reman aparte.
import { material } from './tema.js';
import * as T from 'three';
const N = 32; // nudos de la columna
export const RUIDO = `float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`;
// redes de luz que hace la superficie del agua sobre lo que hay debajo
export const CAUSTICA = `float cau(vec2 p, float t){ mat2 m = mat2(.80, .60, -.60, .80); vec2 q = p; float c = 0., a = 1.; for(int i = 0; i < 3; i++){ q = m * q * 1.35 + vec2(1.7, 9.2); vec2 w = q + vec2(ns(q * .9 + t * .35), ns(q * .9 + 7.7 - t * .30)) * 1.6; float r = abs(ns(w + t * .12) - .5) * 2.; c += a * pow(1. - r, 5.); a *= .55; } return c / 1.85; }`;
const VERT = `attribute float aleta; uniform vec4 E[${N + 1}]; uniform vec2 V[${N + 1}]; uniform vec3 eA, eU, eL; uniform float L, flex, t; uniform vec2 cola;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
void col(float s, out vec2 p, out vec2 c, out vec2 vel){ float k = clamp((s / L + .5) * ${N}., 0., ${N}. - .001), f = fract(k); int i = int(k); vec4 a = E[i], b = E[i + 1]; float h = L / ${N}.; float f2 = f * f, f3 = f2 * f;
  p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2); c = normalize(mix(a.zw, b.zw, f)); vel = mix(V[i], V[i + 1], f); }
vec3 doblar(vec3 r, float w, out vec2 c){ float s = dot(r, eA), l = dot(r, eL), u = dot(r, eU); vec2 p, vel; col(s, p, c, vel); float sb = .5 - s / L; l = mix(l, (l - cola.y) * (1. + cola.x * abs(c.y + vel.x * .6)) + cola.y, smoothstep(.82, .90, sb) * step(.001, cola.x)); w *= smoothstep(.10, .24, sb);
  float ret = w * w * flex; float ll = l - vel.x * ret + sin(t * .55 + s * 3.) * .010 * w * (1. - smoothstep(.75, .9, sb)); u += sin(t * .43 + 1.) * .007 * w * (1. - smoothstep(.75, .9, sb));
  return eA * (p.x - c.y * ll) + eL * (p.y + c.x * ll) + eU * u; }
void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal; vs = .5 - dot(r, eA) / L;
  float na = dot(n0, eA), nl = dot(n0, eL), nu = dot(n0, eU); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * nu;
  vN0 = n0; vN = normalize(mat3(modelMatrix) * n); vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; vP = r; vec4 mv = viewMatrix * W; gl_Position = projectionMatrix * mv; }`;
// aleta suelta: rema sobre su raiz (la punta llega tarde y se dobla) y sigue pegada al cuerpo, que tambien se mueve
const REMO = VERT.replace('void main(){ vu = uv; vec2 c; vec3 r = position, p = doblar(r, aleta, c), n0 = normal;', `uniform vec3 raiz; uniform vec4 remo;
void main(){ vu = uv; vec2 c; vec3 r = position, n0 = normal, v = r - raiz; vec3 p0 = doblar(raiz, 0., c); float d = aleta, fi = remo.y - 1.15 * d, an = remo.z + remo.x * (.45 + .55 * d) * sin(fi), gi = remo.w * cos(fi) * (.4 + .6 * d);
  v = vec3(v.x * cos(an) - v.y * sin(an), v.x * sin(an) + v.y * cos(an), v.z + d * .05 * abs(an)); n0 = normalize(vec3(n0.x, n0.y * cos(gi) + n0.z * sin(gi), n0.z * cos(gi) - n0.y * sin(gi)));
  float a = dot(v, eA), l = dot(v, eL); vec3 p = p0 + eA * (c.x * a - c.y * l) + eL * (c.y * a + c.x * l) + eU * dot(v, eU);`);
const FRAG = `precision highp float; uniform sampler2D tex; uniform float t, luzT, ver, velo, brillo, cauE, marcas, gama, sat, esp, escan; uniform vec3 agua, luzC, eA; uniform vec2 niebla; uniform vec3 tono, salon;
varying vec2 vu; varying vec3 vN, vN0, vW, vP; varying float vs;
${RUIDO}
${CAUSTICA}
float dif(vec3 n){ return .34 + .52 * smoothstep(-.55, 1., n.y) + .30 * max(0., dot(n, normalize(vec3(.35, .55, .75)))); }
void main(){ vec4 c = texture2D(tex, vu); if(c.a < .03) discard; vec3 k = c.rgb; float lum = dot(k, vec3(.3, .55, .15));
  float neon = smoothstep(.10, .30, k.g - k.r) * smoothstep(.25, .55, k.g) * marcas; float oro = smoothstep(.12, .3, k.r - k.b) * smoothstep(.35, .6, k.r) * marcas;
  k.r = mix(k.r, min(k.r, k.g * .93 + .012), .85 * marcas); k.b = mix(k.b, min(k.b, k.g * 1.42 + .03), .8 * marcas); k = pow(k, vec3(gama)); k = mix(vec3(dot(k, vec3(.3, .55, .15))), k, sat); vec3 N = normalize(vN); if((gl_FrontFacing ? 1. : -1.) * esp < 0.) N = -N;
  float re = clamp(dif(N) / dif(normalize(vN0)), .35, 1.9); vec3 col = k * tono * re * brillo;
  float up = smoothstep(-.15, .85, N.y); float ca = cau(vec2(vW.x * 3.1 + vW.z * .8, vW.z * 3.1 - vW.y * 1.2), t); col += (k * 2.4 + .02) * luzC * ca * up * cauE; col *= 1. - .10 * (1. - up);
  col += luzC * (.018 + lum * .16) * pow(1. - abs(N.z), 3.) * smoothstep(-.1, .8, N.y);
  if(salon.x > 0.){ float fo = .5 + .5 * cos(6.2832 * (vW.x + salon.y) / salon.z); vec3 ca2 = (k * 1.5 + .04) * vec3(1., .66, .38) * salon.x * (.32 + .80 * fo * fo) * smoothstep(-.1, .95, N.y); col += ca2 * max(vec3(0.), .92 - col); } // luz calida del salon: focos del techo que le van pasando por el lomo
  float pulso = .62 + .38 * sin(vs * 9. - t * 1.5) ; col = mix(col, vec3(.16, .80, .82) * (.55 + .75 * pulso) * (.35 + c.g), neon * .75); col = mix(col, vec3(1., .74, .30) * (.7 + .3 * pulso), oro * .7);
  float f = 1. - exp(-max(0., cameraPosition.z - vW.z - niebla.x) * niebla.y); col = mix(col, agua, clamp(f + velo, 0., 1.)); col = mix(agua * .13 + col * .10, col, luzT); // cerrado: silueta a contraluz
  if(escan > .5){ float b = mod(t * .16, 1.5) - .25, li = exp(-abs(vs - b) * 60.), ma = smoothstep(.42, .5, abs(fract(vP.x * 34.) - .5)) + smoothstep(.42, .5, abs(fract(vP.y * 34.) - .5)); float bor = pow(1. - abs(N.z), 1.6); float pasa = smoothstep(.02, .0, vs - b) ; vec3 hol = vec3(.20, .62, .95) * (.10 + bor * .9 + ma * .16 + lum * .5) + vec3(.7, .92, 1.) * li; col = mix(hol, col * .55 + hol * .45, pasa * .0 + .22); neon = 1.; }
  float a = smoothstep(.10, .80, c.a) * ver; gl_FragColor = vec4(col * a, a); }`;

// Nado de cada especie: f = aletazos por segundo, lam = largo de la onda (en cuerpos), amp = barrido de la cola, rig = que tanto del cuerpo va rigido
export const NADO = {
  cria: { f: .62, lam: 1.02, amp: .092, rig: 1.0 }, explorador: { f: .56, lam: 1.05, amp: .092, rig: 1.05 }, cazador: { f: .80, lam: 1.35, amp: .078, rig: 1.7 }, depredador: { f: .52, lam: 1.12, amp: .088, rig: 1.2 },
  gran_blanco: { f: .46, lam: 1.25, amp: .084, rig: 1.5 }, ballena: { f: .28, lam: 1.15, amp: .088, rig: 1.25 }, alfa: { f: .33, lam: 1.25, amp: .084, rig: 1.45 }, orca: { f: .150, lam: 1.55, amp: .125, rig: 1.45, base: -.045 },
};
// extra: (opcional) aletas sueltas { tex, lista: [{ caja: [x, y, w, h] en la imagen del animal, en: [x, y] en su textura, raiz, punta, fuera, orden, amp, sesgo }] }
// ocl: (opcional) proyeccion de la ciudad, para que el animal pase POR DETRAS de los edificios que estan mas cerca
export function crearCriatura(id, tex, vol, F, calidad = 1, ocl = '', extra = null) {
  tex.colorSpace = T.NoColorSpace; tex.anisotropy = 4;
  const asp = F.h / F.w, vert = id === 'orca', A = new T.Vector3(1, F.y[0], F.p[0]), Lg = A.length() * 1.0; A.normalize();
  const arriba = new T.Vector3(0, 1, 0).addScaledVector(A, -A.y).normalize(), lado = new T.Vector3().crossVectors(A, arriba).normalize(); if (lado.z < 0) lado.negate();
  const E = Array.from({ length: N + 1 }, () => new T.Vector4(0, 0, 1, 0)), V = Array.from({ length: N + 1 }, () => new T.Vector2());
  const u = { tex: { value: tex }, E: { value: E }, V: { value: V }, eA: { value: A }, eU: { value: vert ? lado : arriba }, eL: { value: vert ? arriba : lado }, L: { value: Lg }, flex: { value: vert ? .30 : .16 }, cola: { value: new T.Vector2(0, 0) }, t: { value: 0 },
    luzT: { value: 1 }, ver: { value: 1 }, velo: { value: 0 }, brillo: { value: 1.34 }, cauE: { value: .72 }, marcas: { value: vert ? 0 : 1 }, esp: { value: 1 }, escan: { value: 0 }, gama: { value: .92 }, sat: { value: .9 }, agua: { value: new T.Color(.03, .13, .25) }, luzC: { value: new T.Color(.45, .82, 1) }, niebla: { value: new T.Vector2(2, .12) }, tono: { value: new T.Color(.92, 1.04, 1.16) }, salon: { value: new T.Vector3(0, 0, 1) } };
  // malla: solo las celdas que tocan al animal, con el relieve leido de su mapa de volumen
  const nx = Math.round(200 * calidad), ny = Math.round(nx * asp), g = new T.PlaneGeometry(1, 1, nx, ny), cv = document.createElement('canvas'); cv.width = nx + 1; cv.height = ny + 1; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(tex.image, 0, 0, nx + 1, ny + 1); const px = cx.getImageData(0, 0, nx + 1, ny + 1).data, ix = [], v = (x, y) => y * (nx + 1) + x, al = (x, y) => px[(Math.min(ny, Math.max(0, y)) * (nx + 1) + Math.min(nx, Math.max(0, x))) * 4 + 3] > 4;
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) if (al(x, y) || al(x + 1, y) || al(x, y + 1) || al(x + 1, y + 1)) ix.push(v(x, y), v(x, y + 1), v(x + 1, y), v(x, y + 1), v(x + 1, y + 1), v(x + 1, y)); g.setIndex(ix);
  const vw = vol.width, vh = vol.height, vc = document.createElement('canvas'); vc.width = vw; vc.height = vh; const vg = vc.getContext('2d', { willReadFrequently: true }); vg.drawImage(vol, 0, 0); const vd = vg.getImageData(0, 0, vw, vh).data;
  const lee = (a, b, f) => { a = Math.min(vw - 1.001, Math.max(0, a * vw - .5)); b = Math.min(vh - 1.001, Math.max(0, b * vh - .5)); const i = a | 0, j = b | 0, p = a - i, q = b - j, o = (x, y) => f((y * vw + x) * 4); return (o(i, j) * (1 - p) + o(i + 1, j) * p) * (1 - q) + (o(i, j + 1) * (1 - p) + o(i + 1, j + 1) * p) * q; };
  const rel = (a, b) => lee(a, b, i => (vd[i] * 256 + vd[i + 1]) / 65535) * F.z, P = g.attributes.position, Nn = g.attributes.normal, W = new Float32Array(P.count), e = .006, n1 = new T.Vector3();
  for (let i = 0; i < P.count; i++) { const a = (i % (nx + 1)) / nx, b = Math.floor(i / (nx + 1)) / ny, eb = e / asp; P.setXYZ(i, a - .5, (.5 - b) * asp - F.y[1], rel(a, b) - F.p[1]); n1.set(-(rel(a + e, b) - rel(a - e, b)) / (2 * e), -(rel(a, b - eb) - rel(a, b + eb)) / (2 * e), 1).normalize(); Nn.setXYZ(i, n1.x, n1.y, n1.z); W[i] = lee(a, b, i => vd[i + 2] / 255); }
  if (!vert) { // la aleta de la cola es una lamina: se alisa para que de canto no salga dentada
    const p1 = new T.Vector3(), sb = i => .5 - p1.fromBufferAttribute(P, i).dot(A) / Lg, us = new Set(ix); let l0 = 0, n0 = 0; for (const i of us) { const b = sb(i); if (b > .80 && b < .87) { l0 += p1.dot(lado); n0++; } } l0 /= n0 || 1;
    for (const i of us) { const k = Math.min(1, Math.max(0, (sb(i) - .74) / .12)), q = k * k * (3 - 2 * k), l = p1.dot(lado); if (q <= 0) continue; p1.addScaledVector(lado, (l0 - l) * q); P.setXYZ(i, p1.x, p1.y, p1.z); n1.fromBufferAttribute(Nn, i).lerp(lado, q * .85).normalize(); Nn.setXYZ(i, n1.x, n1.y, n1.z); } }
  g.setAttribute('aleta', new T.BufferAttribute(W, 1));
  if (vert) { const p1 = new T.Vector3(); let l0 = 0, n0 = 0; for (const i of new Set(ix)) { const b = .5 - p1.fromBufferAttribute(P, i).dot(A) / Lg; if (b > .88 && b < .96) { l0 += p1.dot(arriba); n0++; } } u.cola.value.set(3.2, l0 / (n0 || 1)); }
  const dOcl = { value: 0 }; if (ocl) u.dOcl = dOcl;
  const conQ = V => ocl ? V.replace('void main(){', 'varying vec2 vQ; void main(){').replace(/\}$/, ' vQ = W.xy; }') : V, VS = conQ(VERT), FS = ocl ? FRAG.replace('uniform sampler2D tex; uniform float t,', ocl.replace('varying vec2 vq;', '') + ' varying vec2 vQ; uniform float dOcl; uniform sampler2D tex; uniform float').replace('* ver; gl_FragColor', '* ver * smoothstep(.10, .03, D(en(vQ, dOcl)) - dOcl); gl_FragColor') : FRAG;
  const m = material({ bruma: ocl ? .78 : .16, vertexShader: VS, fragmentShader: FS, uniforms: u, transparent: true, premultipliedAlpha: true, side: T.DoubleSide });
  const malla = new T.Mesh(g, m); malla.frustumCulled = false; const remos = [];
  if (extra) { extra.tex.colorSpace = T.NoColorSpace; extra.tex.anisotropy = 4; const tw = extra.tex.image.width, th = extra.tex.image.height, cu = (x, y, z) => new T.Vector3(x / F.w - .5, (.5 - y / F.h) * asp - F.y[1], z);
    for (const a of extra.lista) { const [x0, y0, w, h] = a.caja, G = new T.PlaneGeometry(1, 1, 36, 12), Q = G.attributes.position, U = G.attributes.uv, D = new Float32Array(Q.count), z0 = rel(a.raiz[0] / F.w, a.raiz[1] / F.h) - F.p[1], ex = a.punta[0] - a.raiz[0], ey = a.punta[1] - a.raiz[1], ee = ex * ex + ey * ey;
      for (let i = 0; i < Q.count; i++) { const x = x0 + (Q.getX(i) + .5) * w, y = y0 + (.5 - Q.getY(i)) * h, d = Math.min(1, Math.max(0, ((x - a.raiz[0]) * ex + (y - a.raiz[1]) * ey) / ee)), v = cu(x, y, z0 + a.fuera * (.1 + d)); D[i] = d; Q.setXYZ(i, v.x, v.y, v.z); U.setXY(i, (a.en[0] + x - x0) / tw, 1 - (a.en[1] + y - y0) / th); G.attributes.normal.setXYZ(i, 0, .45, .89); }
      G.setAttribute('aleta', new T.BufferAttribute(D, 1)); const re = new T.Vector4(0, 0, 0, .5), k = new T.Mesh(G, material({ bruma: .78, vertexShader: conQ(REMO), fragmentShader: FS, uniforms: Object.assign(Object.create(u), { tex: { value: extra.tex }, raiz: { value: cu(a.raiz[0], a.raiz[1], z0) }, remo: { value: re } }), transparent: true, premultipliedAlpha: true, side: T.DoubleSide, depthTest: false, depthWrite: false })); k.frustumCulled = false; k.renderOrder = a.orden; malla.add(k); remos.push({ re, a }); } }
  const q = NADO[id]; let fase = Math.random() * 6, sua = 1, giro = 0;
  // un paso del nado. fuerza: 1 = crucero, 0 = planea; vira: curva del cuerpo al girar
  function nadar(t, dt, fuerza = 1, vira = 0) {
    sua += (fuerza - sua) * Math.min(1, dt * 1.6); giro += (vira - giro) * Math.min(1, dt * 1.2); const w = q.f * 6.2832 * (.55 + .45 * sua); fase += w * dt; const k = 6.2832 / q.lam, am = q.amp * (.25 + .75 * sua);
    const y = sb => { const e = .16 + (.84) * Math.pow(Math.max(0, sb), 1.45 * q.rig) - .55 * Math.exp(-Math.pow((sb - .26) / .2, 2)) * .16; return am * e * Math.sin(k * sb - fase); };
    const yv = sb => { const e = .16 + (.84) * Math.pow(Math.max(0, sb), 1.45 * q.rig); return -am * e * w * Math.cos(k * sb - fase); };
    const curva = sb => giro * (sb - .4) * (sb - .4) + (q.base || 0) * sb * sb; let x = 0; const d = 1 / N, X = []; for (let i = N; i >= 0; i--) { const sb = 1 - i * d, yy = y(sb) + curva(sb), y2 = y(sb + .004) + curva(sb + .004), th = -Math.atan((y2 - yy) / .004); if (i < N) x -= Math.cos(th) * d; X[i] = [x, yy, th, yv(sb)]; }
    const c = X[Math.round(N * .6)][0] - (.6 - .5); for (let i = 0; i <= N; i++) { const a = X[i]; E[i].set((a[0] - c) * Lg, a[1] * Lg, Math.cos(a[2]), Math.sin(a[2])); V[i].set(a[3], 0); }
    for (const { re, a } of remos) re.set(a.amp * (.6 + .4 * sua), fase * .5 + (a.desfase || 0), a.sesgo, a.giro || .5); u.t.value = t; malla.rotation.x = Math.sin(fase + .6) * .018 * sua; }
  return { malla, u, dOcl, nadar, asp, get fase() { return fase; } };
}
