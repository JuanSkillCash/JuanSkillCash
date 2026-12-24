// Piezas y materiales que comparten las escenas de Aliados. Todo es geometria hecha con codigo: ni un modelo ni una textura descargada.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import LETRAS from './letras.js';
export const PI = Math.PI, lerp = (a, b, k) => a + (b - a) * k, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sua = (v, m, dt, k) => v + (m - v) * (1 - Math.exp(-dt * k)), paso = (a, b, v) => { v = lim((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);

/* ---------- materiales ---------- */
let fino = true; export const ligero = si => { fino = !si; }; // equipos lentos: sin la capa de barniz
export function mat(color, { rug = .4, met = 0, barniz = 0, env = 1, ...mas } = {}) {
  const p = { color, roughness: rug, metalness: met, envMapIntensity: env, ...mas };
  return fino && barniz ? new T.MeshPhysicalMaterial({ ...p, clearcoat: barniz, clearcoatRoughness: .12 }) : new T.MeshStandardMaterial(barniz ? { ...p, roughness: rug * .8 } : p);
}
export const luz = (color, f = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(f), toneMapped: false });
const punto = (() => { let t; return () => { if (t) return t; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 10; i++) r.addColorStop(i / 10, `rgba(255,255,255,${Math.pow(1 - i / 10, 2.4)})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); t = new T.CanvasTexture(c); return t; }; })();
export function brillo(color, tam, op = 1) { const s = new T.Sprite(new T.SpriteMaterial({ map: punto(), color, opacity: op, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); s.scale.setScalar(tam); return s; }

/* ---------- formas ---------- */
// tubo con grosor distinto en cada punto y puntas redondas: brazos, piernas, copete, gorro
export function tubo(pts, radios, { n = 40, m = 18, plano = 1 } = {}) {
  const cu = new T.CatmullRomCurve3(pts.map(p => Array.isArray(p) ? V(...p) : p)), rr = new T.CatmullRomCurve3(radios.map((r, i) => V(i, r, 0)));
  const fr = cu.computeFrenetFrames(n, false), P = [], I = [], L = cu.getLength(), aros = []; const r0 = radios[0], r1 = radios[radios.length - 1];
  for (let k = 5; k >= 1; k--) { const a = k / 5 * PI / 2; aros.push([0, -Math.sin(a) * r0, Math.cos(a) * r0]); }
  for (let i = 0; i <= n; i++) aros.push([i / n, 0, rr.getPoint(i / n).y]);
  for (let k = 1; k <= 5; k++) { const a = k / 5 * PI / 2; aros.push([1, Math.sin(a) * r1, Math.cos(a) * r1]); }
  aros.forEach(([t, d, r]) => { const i = Math.round(t * n), c = cu.getPointAt(t).addScaledVector(fr.tangents[i], d), N = fr.normals[i], B = fr.binormals[i]; for (let j = 0; j <= m; j++) { const a = j / m * 2 * PI, q = c.clone().addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r * plano); P.push(q.x, q.y, q.z); } });
  for (let i = 0; i < aros.length - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  return cierra(P, I, m + 1);
}
// normales suaves tambien en la costura (primera y ultima columna son el mismo punto)
export function cierra(P, I, w) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); if (w) { const n = g.attributes.normal; for (let i = 0; i < n.count / w; i++) { const a = i * w, b = a + w - 1, v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } } return g; }
export const torno = (perfil, m = 48, suave = 0) => { if (perfil[0][0] > perfil[perfil.length - 1][0]) perfil = perfil.slice().reverse(); let p = perfil.map(([y, r]) => new T.Vector2(Math.max(0, r), y)); if (suave) p = new T.SplineCurve(p).getPoints(suave).map(v => new T.Vector2(Math.max(0, v.x), v.y)); return new T.LatheGeometry(p, m); };
export const une = l => mergeGeometries(l.map(g => { const q = g.index ? g.toNonIndexed() : g; for (const k in q.attributes) if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); return q; }));
export const malla = (g, m, x = 0, y = 0, z = 0, sombra = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sombra; o.receiveShadow = sombra; return o; };
export const grupo = (...h) => { const g = new T.Group(); if (h.length) g.add(...h); return g; };
export function redondo(w, h, r) { const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, 1.5 * PI); return s; }
export const extruye = (s, d, bisel = .02, seg = 3, curvas = 8) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bisel > 0, bevelSize: bisel, bevelThickness: bisel, bevelSegments: seg, curveSegments: curvas });

/* ---------- letras con volumen ---------- */
const memo = {};
function silueta(ch) { if (memo[ch]) return memo[ch]; const p = new T.ShapePath(); for (const m of LETRAS[ch][1].matchAll(/([MLQC])([^MLQC]*)/g)) { const v = m[2].trim().split(' ').map(Number); m[1] === 'M' ? p.moveTo(...v) : m[1] === 'L' ? p.lineTo(...v) : m[1] === 'Q' ? p.quadraticCurveTo(...v) : p.bezierCurveTo(...v); } return memo[ch] = p.toShapes(true); }
export function texto(t, tam, d, bisel = .012, sep = 0) { let x = 0; const g = []; for (const ch of t) { if (ch === ' ') { x += .27; continue; } g.push(extruye(silueta(ch), d / tam, bisel / tam, 2, 6).translate(x, 0, 0)); x += LETRAS[ch][0] + sep; } const q = une(g).scale(tam, tam, tam); q.translate(-(x - sep) * tam / 2, -.351 * tam, 0); return q; }
// el mismo texto repartido en un circulo, para el canto de una moneda (ang = donde queda el centro del texto; dentro = se lee desde abajo)
export function textoAro(t, tam, radio, d, ang = PI / 2, abajo = false, sep = .06) { const an = [...t].map(c => (c === ' ' ? .27 : LETRAS[c][0]) + sep), L = an.reduce((a, b) => a + b, 0); let x = -L / 2; const g = []; [...t].forEach((c, i) => { const w = an[i], m = x + w / 2; x += w; if (c === ' ') return; const a = ang + (abajo ? 1 : -1) * m * tam / radio; g.push(extruye(silueta(c), d / tam, .008 / tam, 1, 4).translate(-LETRAS[c][0] / 2, -.351, 0).scale(tam, tam, tam).rotateZ(abajo ? a + PI / 2 : a - PI / 2).translate(Math.cos(a) * radio, Math.sin(a) * radio, 0)); }); return une(g); }

/* ---------- el infinito de Zoomex: el centro del trazo, con las mismas medidas del logo (logo.py). Medio ancho = 1 ---------- */
export const INF = { c: .4545, r: .3903, w: .3113 };
export function infinito(n = 90, cierre = false) { const { c, r } = INF, b = Math.asin(r / c), P = [], a0 = cierre ? -PI / 2 + b : -45 * PI / 180, a1 = -(1.5 * PI + b); for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); P.push([-c + r * Math.cos(a), r * Math.sin(a)]); } for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, 1 - i / n) + PI; P.push([c + r * Math.cos(a), r * Math.sin(a)]); } return P; }

/* ---------- monedas ---------- */
// cuerpo de moneda: aro grueso, cara hundida y canto estriado. Eje z
export function monedaGeo(R = 1, g = .16, est = 90) {
  const p = [[-g / 2, 0], [-g / 2, .001]], aro = .13 * R; const per = [[0, -g * .30], [R - aro - .03, -g * .30], [R - aro, -g / 2 + .008], [R - aro + .012, -g / 2], [R - .035, -g / 2], [R - .010, -g / 2 + .012], [R, -g / 2 + .035], [R, g / 2 - .035], [R - .010, g / 2 - .012], [R - .035, g / 2], [R - aro + .012, g / 2], [R - aro, g / 2 - .008], [R - aro - .03, g * .30], [0, g * .30]];
  const m = est * 4, P = [], I = []; for (let i = 0; i < per.length; i++) for (let j = 0; j <= m; j++) { const a = j / m * 2 * PI, k = i === 6 || i === 7 ? 1 - .010 * (j % 4 < 2 ? 1 : 0) : 1; P.push(Math.cos(a) * per[i][0] * k, Math.sin(a) * per[i][0] * k, per[i][1]); }
  for (let i = 0; i < per.length - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); gg.setIndex(I); return planas(gg, .6);
}
// normales con filo: solo suaviza entre caras que casi miran a lo mismo
export function planas(g, cos) { const q = g.toNonIndexed(); q.computeVertexNormals(); const p = q.attributes.position, n = q.attributes.normal, M = new Map(), K = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 5000)).join(); for (let i = 0; i < p.count; i++) { const k = K(i); (M.get(k) || M.set(k, []).get(k)).push(i); } const N = new Float32Array(p.count * 3); for (const l of M.values()) for (const i of l) { let x = 0, y = 0, z = 0; for (const j of l) if (n.getX(i) * n.getX(j) + n.getY(i) * n.getY(j) + n.getZ(i) * n.getZ(j) > cos) { x += n.getX(j); y += n.getY(j); z += n.getZ(j); } const L = Math.hypot(x, y, z) || 1; N.set([x / L, y / L, z / L], i * 3); } q.setAttribute('normal', new T.BufferAttribute(N, 3)); return q; }
// signo de bitcoin: la B inclinada con sus cuatro patas
export function btcGeo(tam, d) { const b = texto('B', tam, d, .012), q = [b]; for (const x of [-.13, .07]) for (const y of [.40, -.40]) q.push(extruye(redondo(.095, .20, .012), d / tam, .012 / tam, 2, 3).scale(tam, tam, tam).translate(x * tam, y * tam, 0)); return une(q).rotateZ(-.24); }
