// La sala de cada tiburon: un salon inundado. La camara viaja al lado del animal, como en un documental: el tiburon nada de verdad y la
// arquitectura pasa por detras. Sin aros ni jaulas. El salon es el mismo para todos; el protagonista es el tiburon.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { crearCriatura, NADO, RUIDO, CAUSTICA } from './criatura.js';
import { FICHAS } from './fichas.js';
import { material } from './tema.js';
const lerp = (a, b, k) => a + (b - a) * k, sua = (v, m, dt, k) => v + (m - v) * (1 - Math.exp(-dt * k)), PI = Math.PI;
const SUMA = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
const PISO = -.86, FONDO = -2.7, CY = .10; // CY = altura de la camara

/* ---------- El salon: UNO solo, el mismo para todos los tiburones (Juan, 22-dic-2026). Un restaurante con vista a la ciudad: vidrio de piso a techo con marcos
   delgados, luz calida escondida en el techo, piso de marmol oscuro que refleja las luces. MUCHO mas vidrio que piso. Costoso pero sobrio: sin dorados, sin muebles y
   sin lamparas (las de alabastro se quitaron: no le gustaron). La ciudad es co-protagonista. Es un tramo que se repite cada P ---------- */
const P = 1.62, TE = 1.43, VIN = { cada: 5, n: 3, w: 1.16, h: .51 }; // TE = techo; VIN = vinilos del cristal: uno cada tantos vidrios, cuantos hay y su tamaño
const MARCO = 0, FILO = 1, TIRA = 2;
const caja = (w, h, d, x, y, z, m = MARCO) => { const g = new T.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed(); g.deleteAttribute('uv'); if (w >= P) for (const k of ['position', 'normal']) g.setAttribute(k, new T.BufferAttribute(g.attributes[k].array.slice(36), 3)); /* las piezas de tramo a tramo van sin tapas: se veia una rayita en la union */ g.setAttribute('em', new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(m), 1)); return g; };
const tramo = () => { const F = FONDO, Y = PISO, me = (Y + TE) / 2, al = TE - Y, PL = P + .004; return [
  caja(.036, al, .09, 0, me, F), caja(.012, al - .10, .03, 0, me, F + .055), // marco delgado con su nervio al frente
  caja(PL, .044, .09, 0, Y + .022, F), caja(PL, .005, .03, 0, Y + .046, F + .028, FILO), caja(PL, .007, .02, 0, Y + .004, F + .058, TIRA), // riel de abajo con un hilo de luz contra el piso
  caja(PL, .024, .09, 0, TE - .012, F), // riel de arriba
]; };
const n2 = v => v.toFixed(3);
const AGUA = `uniform vec3 agua; uniform float abre, t; uniform vec2 niebla; const vec3 CAL = vec3(1., .70, .40); vec3 mar(vec3 c, vec3 W){ float f = 1. - exp(-max(0., cameraPosition.z - W.z - niebla.x) * niebla.y); vec3 a = agua * (.72 + .55 * smoothstep(-.6, 2.2, W.y)); return mix(c, a, clamp(f, 0., 1.)) * mix(.50, 1., abre); }`;
// la ciudad detras del cristal, vista desde un punto del salon en una direccion; borr = que tan desenfocada
const CIUDAD = `uniform sampler2D foto; uniform vec4 vista; uniform float corre; vec3 ciudad(vec3 O, vec3 D, float borr){ vec3 H = O + D * ((${n2(FONDO - 1.2)} - O.z) / D.z); vec2 u = vec2(H.x * vista.y + vista.x + corre, (H.y - ${n2(PISO)}) * vista.w + vista.z); return texture2D(foto, vec2(u.x, clamp(u.y, .003, .997)), borr).rgb; }`;
const FV = 'varying vec3 vW; void main(){ vec4 W = modelMatrix * vec4(position, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }';
const LF = `precision highp float; varying vec3 vW; uniform vec4 detras; ${AGUA} ${CIUDAD} ${RUIDO}
void main(){ vec3 W = vW; W.x += (ns(vec2(vW.x * 3., vW.y * 4. + t * .2)) - .5) * .003; vec3 c = ciudad(W, vec3(0., 0., -1.), 0.);
  float ca = smoothstep(.02, .30, c.r - c.b * .75), ti = ns(vec2(vW.x - corre * 7., vW.y) * 34. + t * vec2(.21, .13)) + ns(vec2(vW.x - corre * 7., vW.y) * 61. - t * vec2(.16, .24)); c *= 1. + ca * (ti - .92) * .85; // las luces titilan suave, como de lejos
  vec2 de = (vW.xy - detras.xy) * vec2(.80, 1.75); c *= 1. - detras.z * exp(-dot(de, de)); // detras del tiburon la ciudad baja un poco: el es el protagonista
  float an = (vW.x + 1.) / (4.2 - vW.y), ray = pow(ns(vec2(an * 13. + t * .05, t * .07)), 2.) * smoothstep(-.2, 2., vW.y); c += ray * vec3(.06, .18, .30) * .55; gl_FragColor = vec4((c * 1.06 + agua * .03) * mix(.50, 1., abre), 1.); }`;
const OV = 'attribute float em; attribute float ix; uniform float P, avance, total; varying vec3 vN, vW, vL; varying float vE; void main(){ vec3 p = position; p.x += mod(ix * P - avance + total * .5, total) - total * .5; vL = position; vN = normal; vE = em; vec4 W = modelMatrix * vec4(p, 1.); vW = W.xyz; gl_Position = projectionMatrix * viewMatrix * W; }';
const OF = `precision highp float; varying vec3 vN, vW, vL; varying float vE; ${AGUA} ${RUIDO}
void main(){ vec3 N = normalize(vN); float fr = max(0., N.z), lat = abs(N.x), arr = max(0., N.y), y = vL.y, ce = exp(-max(0., ${n2(TE)} - y) * 1.25), zo = exp(-(y - ${n2(PISO)}) * 7.); // metal grafito: arriba lo baña la luz del techo, a los lados le pega la ciudad
  vec3 azul = vec3(.13, .30, .50) * (.30 * fr + 1.25 * lat + .6 * arr) * (.7 + .5 * smoothstep(-.8, 1.2, y)), cal = CAL * abre * ((ce * 1.5 + zo * .55 + .07) * (fr + .7 * lat) + arr * .55); vec3 col = vec3(.21, .215, .235) * (.9 + .16 * ns(vL.xy * vec2(140., 3.))) * (azul + cal);
  if(vE > .5 && vE < 1.5) col = vec3(.40, .42, .46) * (azul + cal * .8); vec3 c = mar(col, vW); if(vE > 1.5) c = mix(vec3(.08, .13, .19), vec3(1., .78, .52), abre); gl_FragColor = vec4(c, 1.); }`;
// piso: marmol oscuro pulido, losas con filete de piedra clara y rombos en los cruces; refleja la ciudad y el hilo de luz del riel
const PF = `precision highp float; varying vec3 vW; uniform float avance, P, sombra; uniform vec2 sitio; ${AGUA} ${CIUDAD} ${RUIDO}
float fil(float d, float a, float w){ return smoothstep(a + w, a - w * .2, abs(d)) * min(1., a / w * 1.6 + .25); }
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${n2(FONDO)})); vec3 V = normalize(vW - cameraPosition); float L = P * .5; vec2 g = vec2((fract(p.x / L + .5) - .5) * L, (fract((p.y - .42) / L + .5) - .5) * L), id = floor(vec2(p.x / L, (p.y - .42) / L));
  vec2 fw = max(fwidth(p), vec2(.0005)), q = mat2(.83, .56, -.56, .83) * p * vec2(1., 1.25) + id * 5.3; float nu = ns(q * 2.1) * .6 + ns(q * 5.3) * .3, ve = nu, fi = smoothstep(.05, .015, fw.y); // vetas largas en diagonal, finas y pocas
  float hi = pow(1. - abs(ns(vec2(q.x * .55, q.y * 2.3) + nu * .75) - .5) * 2., 30.) * .75 * fi * ns(q * 1.3 + 4.) + pow(1. - abs(ns(vec2(q.x * 1.1, q.y * 4.6) + 7. + nu * .9) - .5) * 2., 34.) * .28 * fi; float tono = .82 + .30 * h1(id + 4.); vec3 b = vec3(.052, .070, .100) * tono * (.75 + .6 * ve) + vec3(.150, .165, .185) * hi;
  float an = abs(g.x) + abs(g.y), ro = smoothstep(.080 + max(fw.x, fw.y), .078, an), li = max(max(fil(g.x, .0050, fw.x), fil(g.y, .0050, fw.y)), fil(an - .098, .0045, max(fw.x, fw.y))) * (1. - ro), bo = max(fil(p.y - .235, .010, fw.y), fil(p.y - .285, .004, fw.y)); float cl = max(max(ro * .82, li * .75), bo); vec3 pie = vec3(.31, .37, .46) * (.80 + .35 * ns(p * 21.)); b = mix(b, pie, cl);
  float cx = (fract(p.x / P + .5) - .5) * P, zo = exp(-max(0., p.y - .07) * 5.), foco = exp(-(cx * cx * 4. + (p.y - .95) * (p.y - .95) * 2.2)); vec3 col = b * (vec3(.42, .72, .98) * .85 + CAL * abre * (zo * 3.6 + foco * 2.2 + 1.5));
  // reflejo: la ciudad entera, borrosa y alargada, como en un piso recien pulido; los marcos la cortan
  float k = (${n2(FONDO)} - vW.z) / V.z, on = ns(vec2(p.x * 7., p.y * 3.)) - .5; vec3 H = vW + vec3(V.x, -V.y, V.z) * k; float hy = H.y - ${n2(PISO)}, hx = H.x + avance + on * .012, dx = (fract(hx / P + .5) - .5) * P, mar1 = smoothstep(.055 + .03 * p.y, .02, abs(dx)); vec3 re = vec3(0.);
  for(int i = 0; i < 5; i++){ float q = float(i) - 2.; re += ciudad(vec3(H.x + on * .02, ${n2(PISO)} + .10 + max(0., hy * 1.9 + q * (.05 + .10 * p.y)), ${n2(FONDO)}), vec3(V.x, 0., V.z), 2.2); } re *= .2; re = pow(re, vec3(1.25)) * vec3(1.5, 1.35, 1.35) * (1. - .75 * mar1);
  re += CAL * abre * exp(-pow((hy - .01) * 16., 2.)) * .5; float fre = .26 + .74 * pow(1. - max(0., -V.y), 4.); col += re * fre * 1.05 * (1. - .30 * cl);
  float so = exp(-dot((vW.xz - sitio) * vec2(1.7, 3.4), (vW.xz - sitio) * vec2(1.7, 3.4))) * sombra; col *= 1. - .5 * so; gl_FragColor = vec4(mar(col, vW), 1.); }`;
// techo: contra el vidrio, una ranura con la luz escondida; despues, listones de nogal con focos pequeños
const TF = `precision highp float; varying vec3 vW; uniform float avance, P; ${AGUA} ${RUIDO}
void main(){ vec2 p = vec2(vW.x + avance, vW.z - (${n2(FONDO)})); float R = .20, a = smoothstep(R, R - .012, p.y), li = abs(fract(p.x / .108) - .5) * 2.; vec2 g = vec2((fract(p.x / P) - .5) * P, p.y - .46); float d = length(g), w = fwidth(d) + .002, fl = fwidth(p.x / .108) * 2.;
  float ve = ns(vec2(p.x * 60., p.y * 3.) + floor(p.x / .108) * 7.); vec3 no = vec3(.215, .140, .095) * (.75 + .5 * ve) * mix(1., .35, smoothstep(.90 - fl, .97, li)); vec3 col = no * (vec3(.10, .20, .34) + CAL * abre * (1.0 + 3.4 * exp(-max(0., p.y - R) * 5.) + 2.6 * exp(-d * 8.)));
  float ra = p.y / R; col = mix(col, mix(vec3(.10, .15, .21), mix(vec3(.74, .47, .28), vec3(1., .90, .74), ra * ra), abre), a); col *= 1. - .55 * smoothstep(.014, 0., abs(p.y - R - .008)); vec3 c = mix(mar(col, vW), col, .92 * a * abre); gl_FragColor = vec4(mix(c, mix(vec3(.12, .16, .2), vec3(1., .88, .68), abre), smoothstep(.026 + w, .026 - w, d)), 1.); }`;
// cristal: la luz del techo que se queda en el agua, los focos reflejados y los vinilos (assets/img/guarida3d/vinilos.webp, ver vinilos.js)
const VF = `precision highp float; varying vec3 vW; uniform float avance, P, viY, viA; uniform sampler2D vinilo; ${AGUA} ${CIUDAD} ${RUIDO}
void main(){ float X = vW.x + avance, k = floor(X / P), lx = X - (k + .5) * P, bo = P * .5 - .02 - abs(lx); vec3 V = vW - cameraPosition; float al = ${n2(TE)} - vW.y;
  vec3 c = CAL * abre * (exp(-al * 2.6) * .24 + exp(-al * 12.) * .24 + exp(-(vW.y - ${n2(PISO)}) * 8.) * .07) + vec3(.30, .60, .95) * exp(-bo * 26.) * .05; // la luz del techo que se queda en el agua y el canto del vidrio. Sin rayitas: se veian pegadas
  vec2 rf = vec2(mod(X + V.x * .35, P) - P * .5, vW.y - .98); c += CAL * abre * (exp(-dot(rf * vec2(1., 2.2), rf * vec2(1., 2.2)) * 900.) * .30 + exp(-dot(rf, rf) * 60.) * .035); // reflejo de los focos del salon en el cristal
  float a = 0.; vec2 u = vec2(lx / ${n2(VIN.w)}, (vW.y - viY) / ${n2(VIN.h)}) + .5; float cu = mod(floor(k / ${VIN.cada}.), ${VIN.n}.); vec3 m = texture2D(vinilo, vec2(u.x, (clamp(u.y, 0., 1.) + ${VIN.n - 1}. - cu) / ${VIN.n}.)).rgb;
  if(mod(k, ${VIN.cada}.) == 2. && u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.){ // pelicula esmerilada: deja pasar la luz de la ciudad, pero borrosa
    vec3 f = mix(ciudad(vW, V, 5.2), vec3(.66, .84, .98), .40) + (ns(vW.xy * 160.) - .5) * .018; f = mix(f, vec3(.97, .985, 1.), m.g); f = mix(f, cu > 1.5 ? vec3(.07, .96, .90) : vec3(.70, .97, .16), m.b); a = max(m.r, max(m.g, m.b)) * viA; c = c * (1. - a * .7) + f * a * mix(.50, 1., abre); }
  gl_FragColor = vec4(c, a); }`;
// haces de luz azul en el agua, muy tenues
const RAV = 'attribute float ix; uniform float P, avance, total, paso, vel; varying vec2 v; varying float vx; void main(){ v = uv; vec3 p = position; float x = mod(ix * P * paso - avance * vel + total * .5, total * paso) - total * .5; vx = x; p.x += x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }';
const RAF = `precision highp float; varying vec2 v; varying float vx; uniform float t, abre; ${RUIDO} void main(){ float a = pow(max(0., sin(v.x * 3.1416)), 2.) * pow(v.y, 1.4) * (.35 + .9 * ns(vec2(v.x * 7. + vx * 3., t * .13)) * ns(vec2(v.x * 15. - t * .1, vx))); gl_FragColor = vec4(vec3(.50, .78, .98) * a * .06 * (.25 + .75 * abre), 1.); }`;
// particulas en suspension, arrastradas por la corriente
const NV = 'attribute float s; uniform float px, avance, t, foco; varying float a; void main(){ vec3 p = position; p.x = mod(p.x - avance * 1. + 5., 10.) - 5.; p.y += .05 * sin(t * .5 + s * 40.); p.y = mod(p.y - t * .012 * s + .7, 2.6) - .7; vec4 m = viewMatrix * vec4(p, 1.); float d = -m.z, b = abs(d - foco); gl_PointSize = px * (.010 + .006 * s + b * .0085) / d; a = (.30 + .5 * s) / (1. + b * b * 5.) * smoothstep(.3, .9, d) * smoothstep(5., 3.6, abs(p.x)); gl_Position = projectionMatrix * m; }';
const NF = 'precision highp float; varying float a; uniform float abre; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.50, .78, .95) * smoothstep(1., .25, r) * a * mix(.35, 1., abre), 1.); }';
// banco de peces plateados (sala gratis y siluetas del fondo)
const BV = `attribute vec4 f; uniform float t, avance, aba, esc; uniform vec3 cen; varying vec3 vN, vW; varying float vs, vb;
vec3 cam(float s){ return vec3(.52 * sin(s * .30) + .10 * sin(s * .67 + 1.), .13 * sin(s * .43 + .6) + .04 * sin(s * 1.0), .50 * cos(s * .30) - .10); }
void main(){ float s = t * .8 - f.w * 1.25; vec3 c = cam(s), d = normalize(cam(s + .06) - c + vec3(.05, 0., 0.)); d.y *= .7; d = normalize(d); vec3 l = normalize(cross(vec3(0., 1., 0.), d)), u = cross(d, l); float ap = aba * (1. + .30 * sin(t * .37)); vec3 o = f.xyz * vec3(.33, .23, .30) * ap + .012 * vec3(sin(t * 1.3 + f.w * 50.), sin(t * 1.1 + f.w * 70.), cos(t * 1.2 + f.w * 60.));
  vec3 p = position; float w = sin(p.x * 3.2 - t * (11. + f.w * 4.) + f.w * 90.) * .16 * (.55 - p.x); p.z += w; float e = esc * (.75 + .5 * fract(f.w * 17.)); vec3 W = cen + c + l * o.x + u * o.y + d * o.z + (d * p.x + u * p.y + l * p.z) * e; vec3 n = normal; vN = normalize(d * n.x + u * n.y + l * n.z); vW = W; vs = p.x; vb = p.y; gl_Position = projectionMatrix * viewMatrix * vec4(W, 1.); }`;
const BF = `precision highp float; varying vec3 vN, vW; varying float vs, vb; ${AGUA} void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if(dot(N, V) < 0.) N = -N; float lo = smoothstep(.12, -.10, vb); vec3 b = mix(vec3(.050, .150, .235), vec3(.50, .74, .88), lo * .85); float br = pow(max(0., dot(reflect(-V, N), normalize(vec3(.1, 1., .35)))), 9.); vec3 c = b * (.45 + .75 * max(0., N.y) + .25 * abs(N.z)) + vec3(.60, .85, 1.) * br * .70 + CAL * abre * (br * .45 + pow(max(0., N.y), 2.) * .16); c = mix(c, vec3(.02), smoothstep(.03, .02, length(vec2(vs - .36, vb - .02)))); gl_FragColor = vec4(mar(c, vW), 1.); }`;
function pezGeo() { const R = [], n = 9, m = 8, P = [], I = []; for (let i = 0; i <= n; i++) { const k = i / n, x = .5 - k * .82, r = Math.pow(Math.sin(PI * Math.min(1, .06 + k * .90)), .8) * .135; for (let j = 0; j < m; j++) { const a = j / m * 2 * PI; P.push(x, Math.sin(a) * r, Math.cos(a) * r * .46); } } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; I.push(a, a + m, b, b, a + m, b + m); } const o = P.length / 3; P.push(-.29, 0, 0, -.50, .15, 0, -.42, 0, 0, -.50, -.15, 0, .10, .125, 0, -.12, .10, 0, -.10, .185, 0); I.push(o, o + 1, o + 2, o, o + 2, o + 3, o + 4, o + 6, o + 5); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }

export function crearGaleria(cargar, ligero) {
  const es = new T.Scene(), cam = new T.PerspectiveCamera(33, 1, .05, 60), nt = 20, v1 = (x, y, z) => ({ value: new T.Vector3(x, y, z) }), c = { t: { value: 0 }, abre: { value: 1 }, avance: { value: 0 }, corre: { value: 0 }, agua: { value: new T.Color(.040, .205, .375) }, niebla: { value: new T.Vector2(2.1, .11) }, foto: { value: null }, vista: { value: new T.Vector4(.68, .135, .165, .24) }, P: { value: P }, total: { value: nt * P } };
  const libre = o => { o.frustumCulled = false; return o; }, ix = n => new T.InstancedBufferAttribute(Float32Array.from({ length: n }, (_, i) => i), 1), inst = (g, n) => { const q = new T.InstancedBufferGeometry(); q.index = g.index; for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setAttribute('ix', ix(n)); q.instanceCount = n; return q; };
  const pon = (g, x, y, z, m, orden = 0) => { const o = libre(new T.Mesh(g, m)); o.position.set(x, y, z); o.renderOrder = orden; es.add(o); return o; }, mat = (fragmentShader, uniforms = {}, mas = {}) => material({ uniforms: { ...c, ...uniforms }, vertexShader: FV, fragmentShader, ...mas });
  const detras = { value: new T.Vector4(0, 0, 0, 0) }; pon(new T.PlaneGeometry(34, 9), 0, 2.6, FONDO - 1.2, mat(LF, { detras }, { depthWrite: false }), .3); // la ciudad se pinta despues de lo macizo: solo donde hay ventana
  const piso = pon(new T.PlaneGeometry(34, 9).rotateX(-PI / 2), 0, PISO, FONDO + 4.5, mat(PF, { sombra: { value: 1 }, sitio: { value: new T.Vector2() } }), .1); pon(new T.PlaneGeometry(34, 9).rotateX(PI / 2), 0, TE, FONDO + 4.5, mat(TF), .2);
  pon(inst(mergeGeometries(tramo()), nt), 0, 0, 0, material({ uniforms: c, vertexShader: OV, fragmentShader: OF }));
  const vi = { vinilo: { value: null }, viY: { value: .9 }, viA: { value: 1 } }; pon(new T.PlaneGeometry(34, TE - PISO), 0, (TE + PISO) / 2, FONDO + .012, mat(VF, vi, { bruma: .74, animal: false, transparent: true, premultipliedAlpha: true, depthWrite: false }));
  pon(inst(new T.PlaneGeometry(.62, 4.6).applyMatrix4(new T.Matrix4().makeShear(0, 0, .28, 0, 0, 0)).translate(.2, 1.35, -.9), 9), 0, 0, 0, material({ ...SUMA, uniforms: { ...c, total: { value: 9 * P }, paso: { value: 1.31 }, vel: { value: .82 } }, vertexShader: RAV, fragmentShader: RAF, side: T.DoubleSide }), 1);
  const np = ligero ? 150 : 320, gp = new T.BufferGeometry(), a1 = new Float32Array(np * 3), a2 = new Float32Array(np); for (let i = 0; i < np; i++) { a1.set([Math.random() * 10 - 5, Math.random() * 2.6 - .7, Math.random() * 3.6 - 1.9], i * 3); a2[i] = Math.random(); } gp.setAttribute('position', new T.BufferAttribute(a1, 3)); gp.setAttribute('s', new T.BufferAttribute(a2, 1));
  const nieve = libre(new T.Points(gp, material({ ...SUMA, uniforms: { ...c, px: { value: 800 }, foco: { value: 2.4 } }, vertexShader: NV, fragmentShader: NF }))); nieve.renderOrder = 6; es.add(nieve);
  const nb = ligero ? 90 : 170, gz = inst(pezGeo(), nb), ff = new Float32Array(nb * 4); for (let i = 0; i < nb; i++) { let x, y, z; do { x = Math.random() * 2 - 1; y = Math.random() * 2 - 1; z = Math.random() * 2 - 1; } while (x * x + y * y + z * z > 1); ff.set([x, y, z, Math.random()], i * 4); } gz.setAttribute('f', new T.InstancedBufferAttribute(ff, 4));
  const banco = libre(new T.Mesh(gz, material({ bruma: .3, uniforms: { ...c, aba: { value: 1 }, esc: { value: .085 }, cen: { value: new T.Vector3() } }, vertexShader: BV, fragmentShader: BF, side: T.DoubleSide }))); banco.visible = false; es.add(banco);

  const AIRE = .84; // aire alrededor del tiburon: con todo el vaiven, el nado y el mouse en los extremos, la nariz y la cola quedan lejos del borde (Juan: "casi que se sale"). Si se cambia, volver a medir
  const TAM = { cria: .96, explorador: 1.0, cazador: 1.04, depredador: 1.02, gran_blanco: 1.05, ballena: 1.10, alfa: 1.13 }, hechos = {}; let tib = null, W = 1, H = 1, foso = null, f0 = null, e = null, abreM = 1, turno = 0;
  const est = { x: -2.4, vel: 1, ars: 0 }, lejos = new T.Vector3(), cerca = new T.Vector3(), dir = new T.Vector3(); let sitio = '';
  const LEJOS = -1.5, meta = t => -.012 + .036 * Math.sin(t * .19) + .018 * Math.sin(t * .41 + 2); // LEJOS = que tan atras descansa el tiburon mientras se ven las herramientas; meta = su vaiven cuando esta al frente
  async function animal(id) { if (hechos[id]) return hechos[id]; const [x, v] = await Promise.all([cargar(`tib-${id}.webp`), cargar(`vol-${id}.png`)]); const k = crearCriatura(id, x, v.image, FICHAS[id], ligero ? .62 : 1); k.malla.visible = false; k.malla.renderOrder = 3; k.u.agua.value.copy(c.agua.value); k.u.niebla.value.set(2.2, .16); k.u.salon.value.set(1, 0, P); es.add(k.malla); return hechos[id] = k; }
  return {
    c, est, cam, get tib() { return tib; }, get listo() { return !!foso; },
    async prepara(s) { if (!c.foto.value) { const [f, v] = await Promise.all([cargar('salon.webp'), cargar('vinilos.webp')]); f.colorSpace = v.colorSpace = T.NoColorSpace; v.anisotropy = 8; f.wrapS = T.MirroredRepeatWrapping; c.foto.value = f; vi.vinilo.value = v; } if (s.animal) await animal(s.animal); },
    // entrada: el animal llega nadando desde la oscuridad, y por la derecha viene entrando un vinilo (cada sala empieza con el que sigue)
    // herr: se entra directo a las herramientas (el tiburon ya esta en su sitio del fondo); sinMov: la persona pidio menos movimiento
    async entrar(s, abierto, herr = false, sinMov = false) { await this.prepara(s); for (const k in hechos) hechos[k].malla.visible = false; tib = s.animal ? hechos[s.animal] : null; if (tib) { tib.malla.visible = true; tib.u.escan.value = s.id === 'lab' ? 1 : 0; tib.tam = (TAM[s.animal] || 1) * AIRE; tib.id = s.animal; } banco.visible = s.id === 'gratis'; est.x = herr || sinMov ? meta(c.t.value) : -2.7; est.ars = herr ? 1 : 0; e = null; c.avance.value = (VIN.cada * turno++ + 2.5) * P - 2.1; abreM = abierto ? 1 : 0; c.abre.value = abreM; if (tib) tib.u.luzT.value = abierto ? 1 : 0; },
    abrir(si) { abreM = si ? 1 : 0; }, abierto: () => c.abre.value,
    tam(w, h, pr) { W = w; H = h; cam.aspect = w / h; nieve.material.uniforms.px.value = h * pr; e = null; },
    // foso: recuadro de la pantalla (px) donde va el animal; ars: 1 = se estan viendo las pantallas (el tiburon descansa al fondo, en `des`). dt = tiempo real, para llegar
    // a su sitio; vida = tiempo de la escena (0 = congelada, ver "Ritmo" en principal.js). Devuelve true mientras algo no haya llegado
    cuadro(t, dt, vida, q, ars, mira, des) {
      if (q && q.w) foso = q; if (!foso) return false; let falta = false; const va = (v, m, k, min = .0015) => { if (Math.abs(m - v) < min) return m; falta = true; return sua(v, m, dt, k); };
      if (!f0) f0 = { ...foso }; for (const k of ['x', 'y', 'w', 'h']) f0[k] = Math.abs(f0[k] - foso[k]) > 400 ? foso[k] : va(f0[k], foso[k], 5, .4);
      est.ars = va(est.ars, ars, 2.2); const A = est.ars, tm = tib ? tib.tam : .95 * AIRE, tan = Math.tan(cam.fov * PI / 360), dW = 1.34 * tm / (2 * tan * cam.aspect * f0.w / W), dH = .95 * tm / (2 * tan * f0.h / H), z = Math.min(5.2, Math.max(1.55, dW, dH)) * lerp(1, .92, A); if (!e) { const y = f0.y + 6 + VIN.h * H / (4 * tan * (z - FONDO)); vi.viY.value = Math.min(TE - .12 - VIN.h / 2, Math.max(.10, CY + ((f0.y + f0.h / 2 - y) / H * 2 * tan + (.035 - CY) / z) * (z - FONDO))); } e = va(e || z, z, 4); est.z = e;
      const cx = ((f0.x + f0.w / 2) / W * 2 - 1) * (1 - A), cy = (1 - (f0.y + f0.h / 2) / H * 2) * (1 - A * .5); cam.position.set(mira.x * .16, CY - mira.y * .07 + A * .06, e); cam.lookAt(mira.x * .04, .035 + A * .05, 0); cam.updateProjectionMatrix(); cam.projectionMatrix.elements[8] = -cx; cam.projectionMatrix.elements[9] = -cy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
      vi.viA.value = Math.max(0, 1 - A * 1.6); c.vista.value.x = lerp(cam.aspect < 1 ? .575 : .68, .50, A); // al ver las pantallas, los vinilos se desvanecen para no chocar con los titulos
      c.niebla.value.x = e - .35; nieve.material.uniforms.foco.value = e; c.t.value = t; c.abre.value = va(c.abre.value, abreM, 1.1);
      const n = tib ? NADO[tib.id] : { f: .5 }; let fz = tib ? .80 + .30 * Math.sin(t * .23) * Math.sin(t * .37 + 1) + .12 * Math.sin(t * .9) : .7; const v = n.f * .62 * tm * (.45 + .55 * fz) * (1 - .55 * A); est.vel = sua(est.vel, v, vida, 1.4); c.avance.value += est.vel * vida; c.corre.value = .06 * Math.sin(c.avance.value * .045);
      if (tib) { const m = tib.malla, esc = .85, d = e - LEJOS; est.x = sua(est.x, meta(t), vida, est.x < -.4 ? 1.5 : .8); fz += Math.max(0, -.25 - est.x) * .35;
        // al frente (sala) y al fondo (herramientas): va de un sitio al otro sin cortes, y al volver sigue nadando donde iba
        cerca.set(est.x * tm, .015 + .030 * Math.sin(t * .31) + .012 * Math.sin(t * .77), 0);
        const an = tm * esc * H / (2 * tan * d), px = des.der - (W > H ? 84 : 30) - an * .54; dir.set(px / W * 2 - 1, 1 - des.y / H * 2, .5).unproject(cam).sub(cam.position); lejos.copy(cam.position).addScaledVector(dir, (LEJOS - cam.position.z) / dir.z); const si = [px | 0, des.y | 0].join(); if (si !== sitio) { sitio = si; falta = true; }
        m.position.lerpVectors(cerca, lejos, A); m.rotation.set(m.rotation.x + .03 * Math.sin(t * .27), lerp(-.10 + .07 * Math.sin(t * .21) + mira.x * .05, -.16, A), lerp(.022 * Math.cos(t * .31), .05, A)); m.scale.setScalar(tm * lerp(1, esc, A)); tib.u.velo.value = Math.max(Math.min(.9, Math.max(0, -.5 - est.x) * .5), .46 * A);
        tib.nadar(t, vida, Math.max(.25, Math.min(1.35, fz)), .12 * Math.sin(t * .21 + .8)); tib.u.luzT.value = c.abre.value; tib.u.niebla.value.x = e - .15; tib.u.salon.value.set(c.abre.value, c.avance.value, P); piso.material.uniforms.sitio.value.set(m.position.x + .05, m.position.z); piso.material.uniforms.sombra.value = .85 * c.abre.value; }
      else piso.material.uniforms.sombra.value = 0;
      { const q = tib ? tib.malla.position : { x: -.04, y: .02, z: 0 }, k = (e - FONDO + 1.2) / (e - q.z), cp = cam.position; detras.value.set(cp.x + (q.x - cp.x) * k, cp.y + (q.y - cp.y) * k, .42 * (1 - A), 0); }
      if (banco.visible) { const u = banco.material.uniforms; u.cen.value.set(-.04, .02 + A * .25, -.1 - A * 1.4); u.aba.value = 1.15; u.esc.value = .076; }
      return falta;
    },
    pinta(r) { r.render(es, cam); },
  };
}
