// La mantarraya del fondo: una silueta oscura y lejana. Es un cuerpo de verdad (no una foto): las alas se doblan en arco desde el cuerpo hasta
// la punta con una onda que viaja hacia afuera y hacia atras, planea a ratos, y al dar la vuelta se inclina hacia adentro de la curva.
import { material } from './tema.js';
import * as T from 'three';
const VERT = PROY => `attribute vec4 q; attribute float tipo; uniform vec3 sitio; uniform mat3 giro; uniform float esc, fase, fuerza, cola; varying vec3 vN; varying vec2 vP; varying float vb; ${PROY}
vec3 disco(float s, float c, float lado){ float a = abs(s), f = a * a, x0 = .43 - .10 * a - .47 * pow(a, 2.3) - .05 * smoothstep(.20, .0, a), x1 = -.50 + .36 * pow(a, .75) - .06 * a * (1. - a) * 4. * .5; float x = mix(x0, x1, c); // borde de adelante y de atras
  float th = 0., y = 0., z = 0., ds = a / 8.; for(int i = 0; i < 8; i++){ float k = (float(i) + .5) * ds; th = fuerza * (.16 + .94 * k) * sin(fase - 1.7 * k - .75 * c * k) + .10 * k + .10 * fuerza * k; y += sin(th) * ds; z += cos(th) * ds; }
  float g = (.115 * pow(1. - a, 1.5) + .020 * (1. - a)) * pow(c, .55) * pow(1. - c, .75) * 1.9; return vec3(x - .05 * y * a, y * 1.12 + cos(th) * g * lado * (lado > 0. ? 1. : .75) , (z * 1.12 - sin(th) * g * lado * .5) * sign(s)); }
vec3 punto(vec4 v){ if(tipo < .5) return disco(v.x, v.y, v.z);
  if(tipo < 1.5){ float k = v.x; return vec3(.385 + .20 * k, -.012 - .05 * k * k + v.z * .030 * (1. - .55 * k) , v.w * (.155 - .035 * k * k) + v.y * .016); } // cuernos de la cabeza
  float k = v.x; return vec3(-.47 - .85 * k, .03 * k * sin(cola - 2.2 * k) + v.y * .016 * (1. - .85 * k), .07 * k * sin(cola * .8 - 2.6 * k + 1.) + v.z * .016 * (1. - .85 * k)); } // cola fina
void main(){ vec3 p = punto(q); vec3 n = vec3(0., 1., 0.); if(tipo < .5){ float e = .012, sg = q.x < 0. ? -1. : 1.; vec3 a = disco(q.x + e * sg, q.y, q.z) - p, b = disco(q.x, min(.995, q.y + e), q.z) - disco(q.x, max(.005, q.y - e), q.z); n = normalize(cross(a, b) * sg * q.z + vec3(0., 1e-6, 0.)); }
  vb = tipo < .5 ? min(q.y, 1. - q.y) : .3; vN = giro * n; vec3 w = giro * p * esc; vP = sitio.xy + w.xy * (1. + w.z * .9); vec4 c = clip(sale(vP, sitio.z)); c.z = .75 - w.z; gl_Position = c; }`;
const FRAG = PROY => `precision highp float; varying vec3 vN; varying vec2 vP; varying float vb; uniform vec3 sitio; uniform float ver, bruma; ${PROY}
void main(){ vec3 n = normalize(vN); float ar = smoothstep(-.15, 1., n.y), ca = pow(1. - abs(n.z), 2.5); vec3 k = mix(vec3(.004, .032, .070), vec3(.018, .105, .185), ar) + vec3(.03, .13, .20) * ca * smoothstep(.1, .9, n.y); // luz que baja de la superficie
  float a = ver * mix(.88, .50, bruma) * smoothstep(.06, .0, D(vP) - sitio.z); gl_FragColor = vec4(k * a, a); }`;
export function crearManta(g, PROY, CAPA) {
  const q = [], tp = [], ix = [], NS = 44, NC = 14; let b = 0;
  for (const l of [1, -1]) { for (let i = 0; i <= NS; i++) for (let j = 0; j <= NC; j++) { const s = i / NS * 2 - 1, c = .5 - .5 * Math.cos(j / NC * Math.PI); q.push(Math.sign(s || 1) * Math.pow(Math.abs(s), .9) * .995, c, l, 0); tp.push(0); } for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) { const o = b + i * (NC + 1) + j, p = o + NC + 1; ix.push(o, p, o + 1, o + 1, p, p + 1); } b = tp.length; }
  const tubo = (t, lado, n) => { b = tp.length; for (let i = 0; i <= n; i++) for (let j = 0; j < 6; j++) { const a = j / 6 * 6.2832; q.push(i / n, Math.cos(a), Math.sin(a), lado); tp.push(t); } for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const o = b + i * 6 + j, p = b + i * 6 + (j + 1) % 6; ix.push(o, o + 6, p, p, o + 6, p + 6); } };
  tubo(1, 1, 6); tubo(1, -1, 6); tubo(2, 0, 16);
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(tp.length * 3), 3)); G.setAttribute('q', new T.Float32BufferAttribute(q, 4)); G.setAttribute('tipo', new T.Float32BufferAttribute(tp, 1)); G.setIndex(ix);
  const u = { ...g, sitio: { value: new T.Vector3() }, giro: { value: new T.Matrix3() }, esc: { value: .05 }, fase: { value: 0 }, fuerza: { value: .6 }, cola: { value: 0 }, ver: { value: 1 }, bruma: { value: .4 } };
  const m = new T.Mesh(G, material({ bruma: .70, ...CAPA, depthTest: true, depthWrite: true, vertexShader: VERT(PROY), fragmentShader: FRAG(PROY), uniforms: u, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = -5;
  const X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), M = new T.Matrix4(), R = new T.Matrix4(); let a = 4.1, fz = .7;
  // da vueltas amplias y lentas alla al fondo; r = [centro x, centro y, radio x], tam = ancho de punta a punta (en anchos de foto)
  function nadar(t, dt, r, tam, ver) {
    const quiere = .34 + .40 * Math.max(0, Math.sin(t * .13) * .6 + Math.sin(t * .31 + 1) * .5 + .45); fz += (quiere - fz) * Math.min(1, dt * .7); // a ratos aletea, a ratos planea
    const w = 6.2832 * (.12 + .11 * fz); u.fase.value += w * dt; u.cola.value += dt * 1.3; u.fuerza.value = fz; a += dt * (.055 + .035 * fz);
    const px = Math.cos(a), pz = Math.sin(a), sube = .16 * Math.sin(a * 2 + 1); X.set(-Math.sin(a) * 1.0, sube, Math.cos(a) * .62).normalize(); Y.set(0, 1, 0); Z.crossVectors(X, Y).normalize(); Y.crossVectors(Z, X);
    M.makeBasis(X, Y, Z); R.makeRotationX(.42 + .10 * Math.sin(t * .17)); M.multiply(R); R.makeRotationX(-.46); M.premultiply(R); u.giro.value.setFromMatrix4(M); // se inclina en la curva; la vemos un poco desde abajo
    const cer = .5 + .5 * pz, aleteo = Math.sin(u.fase.value - .6) * -.05 * fz; u.esc.value = tam / 2.1 * (.90 + .22 * cer); u.bruma.value = .58 - .36 * cer; u.sitio.value.set(r[0] + px * r[2], r[1] + .014 * Math.sin(a * 2 - .6) + aleteo * u.esc.value - .012 * pz, .30); u.ver.value = ver; m.visible = ver > .01; }
  return { m, nadar };
}
