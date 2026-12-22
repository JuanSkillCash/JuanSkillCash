// Un instrumento holografico propio para cada herramienta (todo con geometria simple, dentro de un cubo de ~1.6).
import * as T from 'three';
const B = (w, h, d = .12) => new T.BoxGeometry(w, h, d), S = r => new T.SphereGeometry(r, 20, 14), Cl = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n), To = (r, g = .025, a = Math.PI * 2, n = 48) => new T.TorusGeometry(r, g, 8, n, a), Co = (r, h, n = 16) => new T.ConeGeometry(r, h, n);
const tubo = (ps, r = .025) => new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(p => new T.Vector3(p[0], p[1], p[2] || 0))), 60, r, 6);
const torno = ps => new T.LatheGeometry(ps.map(p => new T.Vector2(p[0], p[1])), 32);
// [geometria, x, y, z, rotX, rotY, rotZ, tono(0 hielo, 1 electrico, 2 blanco)]
const velas = l => l.flatMap(([x, y, h, k]) => [[B(.03, h + .3, .03), x, y, 0, 0, 0, 0, 1], [B(.16, h, .16), x, y, 0, 0, 0, 0, k]]);
const VELAS = velas([[-.6, -.35, .3, 1], [-.36, -.18, .36, 0], [-.12, -.26, .22, 1], [.12, .02, .42, 0], [.36, -.02, .24, 1], [.6, .3, .42, 0]]);
const cetaceo = (e = 1, y = 0) => [[torno([[0, -.8], [.05, -.7], [.16, -.4], [.27, 0], [.27, .3], [.17, .55], [0, .66]].map(p => [p[0] * e, p[1] * e])), 0, y, 0, 0, 0, -Math.PI / 2, 0], [new T.SphereGeometry(.26 * e, 16, 8), -.8 * e, y + .02, 0, 0, 0, 0, 1, [.55, .12, 1.25]], [new T.SphereGeometry(.2 * e, 12, 8), .12 * e, y - .2 * e, .22 * e, .5, 0, .5, 1, [1, .16, .6]]];
const campana = (y = 0) => [[torno([[.02, .55], [.18, .5], [.27, .3], [.32, 0], [.46, -.3], [.5, -.34], [.44, -.34]]), 0, y, 0, 0, 0, 0, 0], [S(.1), 0, y - .4, 0, 0, 0, 0, 2], [To(.68, .018, 1), 0, y, 0, 0, 0, -.5, 1], [To(.68, .018, 1), 0, y, 0, 0, 0, Math.PI - .5, 1]];
const F = {
  gp: () => [...VELAS, [tubo([[-.75, -.5], [-.3, -.1], [.1, .1], [.75, .65]], .018), 0, 0, .14, 0, 0, 0, 2]],
  lectura: () => [[To(.62, .05, Math.PI), 0, -.2, 0, 0, 0, 0, 1], [To(.46, .015, Math.PI), 0, -.2, 0, 0, 0, 0, 0], [Co(.05, .55), .17, .03, 0, 0, 0, -.6, 2], [S(.09), 0, -.2, 0, 0, 0, 0, 2], ...[-.5, -.17, .17, .5].map((x, i) => [B(.2, .05), x * .8, -.48, 0, 0, 0, 0, i % 2])],
  banco: () => [0, 1, 2].flatMap(i => Array.from({ length: 2 + i * 2 }, (_, k) => [Cl(.21, .21, .09), -.5 + i * .5, -.55 + k * .115, 0, 0, 0, 0, k % 2])),
  caza: () => [[To(.62, .025), 0, 0, 0, 0, 0, 0, 1], [To(.36, .02), 0, 0, 0, 0, 0, 0, 0], ...[0, 1, 2, 3].map(i => [B(.3, .035, .035), Math.cos(i * Math.PI / 2) * .66, Math.sin(i * Math.PI / 2) * .66, 0, 0, 0, i * Math.PI / 2, 2]), [S(.1), 0, 0, 0, 0, 0, 0, 2]],
  olfato: () => [[Cl(.74, .74, .03, 40), 0, -.42, 0, 0, 0, 0, 1], ...[.25, .48, .72].map(r => [To(r, .013), 0, -.38, 0, Math.PI / 2, 0, 0, 0]), ...[[.3, .2, .5], [-.42, .1, .28], [.1, -.5, .8], [-.2, -.25, .42], [.52, -.2, .22]].flatMap(([x, z, a]) => [[B(.02, a, .02), x, -.38 + a / 2, z, 0, 0, 0, 0], [S(.065), x, -.38 + a, z, 0, 0, 0, 2]])],
  panel: () => [[-.36, .3, .62, .5], [.36, .3, .62, .5], [-.36, -.3, .62, .5], [.36, -.3, .62, .5]].map(([x, y, w, a], i) => [B(w, a, .05), x, y, (i % 2) * .14, 0, 0, 0, i % 2]).concat([[tubo([[-.6, .2], [-.4, .36], [-.25, .28], [-.1, .44]], .02), 0, 0, .06, 0, 0, 0, 2], [To(.15, .03, 4), .36, .3, .2, 0, 0, 0, 2], ...[0, 1, 2].map(i => [B(.09, .16 + i * .1, .05), -.52 + i * .17, -.42 + i * .05, .06, 0, 0, 0, 2])]),
  bitacora: () => [[B(1.05, 1.3, .12), 0, 0, -.08, 0, 0, 0, 1], ...Array.from({ length: 16 }, (_, i) => [B(.17, .17, .05), -.34 + (i % 4) * .23, .34 - (i / 4 | 0) * .23, .04, 0, 0, 0, i % 3 ? 0 : 2]), ...[-.4, -.13, .13, .4].map(y => [To(.08, .02), -.55, y, 0, Math.PI / 2, 0, 0, 2])],
  errores: () => [.45, .15, -.15, -.45].flatMap((y, i) => [[B(.2, .2, .06), -.5, y, 0, 0, 0, i === 2 ? .78 : 0, 2], [B(.8 - i * .1, .07, .05), .15 - i * .05, y, 0, 0, 0, 0, i % 2]]),
  alertas: () => campana(),
  brujula: () => [[To(.7, .05), 0, 0, 0, 0, 0, 0, 1], [To(.56, .012), 0, 0, 0, 0, 0, 0, 0], [Co(.12, .55, 4), .19, .19, 0, 0, 0, -.78, 2], [Co(.12, .55, 4), -.19, -.19, 0, 0, 0, 2.36, 1], ...Array.from({ length: 12 }, (_, i) => [B(.02, .09, .03), Math.sin(i * .5236) * .62, Math.cos(i * .5236) * .62, 0, 0, 0, -i * .5236, 0])],
  atrapado: () => [[Cl(.03, .05, 1.2), 0, 0, 0, 0, 0, 0, 1], [B(1.3, .045, .045), 0, .5, 0, 0, 0, .16, 2], [Cl(.3, .12, .12), -.6, -.12, 0, 0, 0, 0, 0], [Cl(.3, .12, .12), .6, .12, 0, 0, 0, 0, 0], [Co(.3, .5, 3), -.6, .15, 0, 0, 0, 0, 1], [Co(.3, .46, 3), .6, .4, 0, 0, 0, 0, 1], [Cl(.34, .4, .07), 0, -.62, 0, 0, 0, 0, 1]],
  fuerza: () => [.6, .42, .22, -.18, -.38, -.62].map((v, i) => [B(Math.abs(v), .13, .13), v / 2, .5 - i * .2, 0, 0, 0, 0, v > 0 ? 0 : 1]).concat([[B(.02, 1.3, .02), 0, 0, 0, 0, 0, 0, 2]]),
  barreras: () => [[tubo([[-.8, .4], [-.4, .55], [0, .42], [.4, .58], [.8, .48]], .035), 0, 0, 0, 0, 0, 0, 1], [tubo([[-.8, -.5], [-.4, -.36], [0, -.48], [.4, -.34], [.8, -.42]], .035), 0, 0, 0, 0, 0, 0, 1], [tubo([[-.8, -.2], [-.55, .36], [-.25, -.3], [.05, .3], [.35, -.2], [.8, .34]], .02), 0, 0, 0, 0, 0, 0, 2], ...[-.6, -.3, 0, .3, .6].map((x, i) => [B(.2, .16 + (i % 3) * .08, .24), x, -.66, 0, 0, 0, 0, 0])],
  liqreales: () => [...VELAS, [S(.17), -.36, -.52, 0, 0, 0, 0, 2], [S(.12), .36, -.3, 0, 0, 0, 0, 2], [S(.2), .6, .72, 0, 0, 0, 0, 2]],
  ballenas: () => cetaceo(1),
  mapa: () => [.5, .32, .14, -.14, -.32, -.5].map((y, i) => [B([.8, 1.25, .6, .9, 1.35, .5][i], .1, .3), ([.8, 1.25, .6, .9, 1.35, .5][i] - 1.35) / 2, y, 0, 0, 0, 0, [0, 2, 1, 1, 2, 0][i]]).concat([[B(1.5, .015, .5), 0, 0, 0, 0, 0, 0, 2]]),
  dinero: () => [[B(1.4, .02, .6), 0, 0, 0, 0, 0, 0, 2], ...[.2, .4, .6].flatMap((y, i) => [[B(.4 + i * .35, .11, .3), 0, y, 0, 0, 0, 0, 0], [B(.55 + i * .2, .11, .3), 0, -y, 0, 0, 0, 0, 1]])],
  vmc: () => [[tubo([[-.8, 0], [-.6, .42], [-.35, 0], [-.1, -.45], [.15, 0], [.4, .5], [.62, .1], [.8, -.2]], .04), 0, 0, 0, 0, 0, 0, 0], [tubo([[-.8, -.15], [-.5, .3], [-.25, 0], [0, -.35], [.25, 0], [.5, .38], [.8, -.05]], .018), 0, 0, -.16, 0, 0, 0, 1], [S(.08), -.1, -.45, 0, 0, 0, 0, 2], [S(.08), .4, .5, 0, 0, 0, 0, 2], [B(1.6, .012, .012), 0, 0, 0, 0, 0, 0, 1]],
  movimientos: () => [...cetaceo(.72, .16), [Co(.12, .24), .5, -.46, 0, 0, 0, -Math.PI / 2, 2], [B(.7, .06, .06), .04, -.46, 0, 0, 0, 0, 2], [Co(.12, .24), -.5, -.7, 0, 0, 0, Math.PI / 2, 1], [B(.7, .06, .06), -.04, -.7, 0, 0, 0, 0, 1]],
  ojo: () => [[tubo([[-.85, 0], [-.4, .36], [0, .48], [.4, .36], [.85, 0]], .035), 0, 0, 0, 0, 0, 0, 1], [tubo([[-.85, 0], [-.4, -.36], [0, -.48], [.4, -.36], [.85, 0]], .035), 0, 0, 0, 0, 0, 0, 1], [To(.33, .045), 0, 0, 0, 0, 0, 0, 0], [S(.17), 0, 0, 0, 0, 0, 0, 2], [To(.24, .01), 0, 0, .06, 0, 0, 0, 0]],
  matrix: () => Array.from({ length: 27 }, (_, i) => [B(.15, .15, .15), (i % 3 - 1) * .42, ((i / 3 | 0) % 3 - 1) * .42, ((i / 9 | 0) - 1) * .42, 0, 0, 0, [0, 1, 1, 2][i * 7 % 4]]),
  traders: () => [[B(.42, .7, .4), 0, -.25, 0, 0, 0, 0, 0], [B(.42, .45, .4), -.46, -.38, 0, 0, 0, 0, 1], [B(.42, .3, .4), .46, -.45, 0, 0, 0, 0, 1], [S(.13), 0, .5, 0, 0, 0, 0, 2], [Co(.19, .3), 0, .26, 0, 0, 0, 0, 2], [S(.1), -.46, .13, 0, 0, 0, 0, 0], [S(.1), .46, -.02, 0, 0, 0, 0, 0]],
  vela: () => [[B(.04, 1.6, .04), 0, 0, 0, 0, 0, 0, 1], ...Array.from({ length: 6 }, (_, i) => [B([.3, .5, .72, .6, .36, .2][i], .13, .3), -[.3, .5, .72, .6, .36, .2][i] / 2 - .02, .42 - i * .17, 0, 0, 0, 0, 1]), ...Array.from({ length: 6 }, (_, i) => [B([.2, .34, .5, .74, .5, .3][i], .13, .3), [.2, .34, .5, .74, .5, .3][i] / 2 + .02, .42 - i * .17, 0, 0, 0, 0, i === 3 ? 2 : 0])],
  mordida: () => [[To(.62, .06, Math.PI), 0, .12, 0, 0, 0, 0, 1], [To(.62, .06, Math.PI), 0, -.12, 0, 0, 0, Math.PI, 1], ...Array.from({ length: 7 }, (_, i) => { const a = .3 + i * .42; return [[Co(.09, .3, 6), Math.cos(a) * .46, Math.sin(a) * .46 + .12, 0, 0, 0, a + Math.PI / 2, 2], [Co(.09, .3, 6), Math.cos(a) * .46, -Math.sin(a) * .46 - .12, 0, 0, 0, -a - Math.PI / 2 + Math.PI * 2, 2]]; }).flat(), [S(.12), 0, 0, 0, 0, 0, 0, 0]],
  completa: () => { const p = [[.6, .4, .1], [-.55, .46, -.2], [.55, -.45, -.2], [-.6, -.36, .2], [0, .72, .1], [0, -.7, .1]]; return [[S(.2), 0, 0, 0, 0, 0, 0, 2], ...p.flatMap((q, i) => [[S(.1), ...q, 0, 0, 0, i % 2], [tubo([[0, 0, 0], q.map(v => v / 2), q], .014), 0, 0, 0, 0, 0, 0, 1]])]; },
  alertasb: () => [...campana(.12).slice(0, 2), ...cetaceo(.5, -.62)],
  labind: () => [[torno([[.12, .72], [.12, .28], [.52, -.5], [.48, -.6], [0, -.6]]), 0, 0, 0, 0, 0, 0, 0], [torno([[0, -.1], [.3, -.1], [.47, -.5], [0, -.55]]), 0, 0, 0, 0, 0, 0, 1], [To(.14, .025), 0, .72, 0, Math.PI / 2, 0, 0, 2], [S(.06), .1, -.25, .1, 0, 0, 0, 2], [S(.04), -.12, -.36, .1, 0, 0, 0, 2]],
  labmap: () => [.45, .15, -.15, -.45].map((y, i) => [B(1.1, .04, .8), 0, y, 0, 0, i * .12, 0, i % 2]).concat([[S(.08), .2, .54, .1, 0, 0, 0, 2], [S(.06), -.25, .24, .1, 0, 0, 0, 2], [S(.07), .1, -.06, -.1, 0, 0, 0, 2]]),
  labcmp: () => [.45, .8, .62, .95].map((v, i) => [B(.24, v, .24), -.54 + i * .36, -.6 + v / 2, 0, 0, 0, 0, i === 3 ? 2 : i % 2]).concat([[B(1.6, .02, .02), 0, -.02, .2, 0, 0, 0, 1], [new T.OctahedronGeometry(.13), .54, .62, 0, 0, 0, 0, 2]]),
};
const TONO = [new T.Color('#8CCCF4'), new T.Color('#36A9E8'), new T.Color('#ffffff')], AMBAR = new T.Color('#F0B23D');
const HV = 'varying vec3 vn, vv; varying float vy; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vn = normalize(normalMatrix * normal); vv = normalize(-p.xyz); vy = (modelMatrix * vec4(position, 1.)).y; gl_Position = projectionMatrix * p; }';
const HF = 'precision highp float; varying vec3 vn, vv; varying float vy; uniform vec3 color; uniform float t, fuerza, hilo; void main(){ float f = pow(1. - abs(dot(normalize(vn), normalize(vv))), 1.6); float s = .86 + .14 * sin(vy * 90. - t * 3.); float a = mix((.26 + .95 * f) * s, .62, hilo) * fuerza; gl_FragColor = vec4(color * a, a); }';
// suma luz sin tapar lo de atras (el lienzo es transparente y deja ver la ciudad)
export const SUMA = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor };
const uni = { t: { value: 0 } };
export const relojHolo = v => { uni.t.value = v; };
const mat = (tono, hilo) => new T.ShaderMaterial({ vertexShader: HV, fragmentShader: HF, ...SUMA, side: T.DoubleSide, wireframe: !!hilo, uniforms: { t: uni.t, color: { value: (hilo && tono !== 2 ? AMBAR.clone().lerp(TONO[0], tono === 0 ? .55 : .1) : TONO[tono]).clone() }, fuerza: { value: 1 }, hilo: { value: hilo ? 1 : 0 } } });
export function holograma(id, hilo) {
  const g = new T.Group(), m = [0, 1, 2].map(i => mat(i, hilo));
  for (const [geo, x, y, z, rx, ry, rz, k, e] of F[id]()) { const o = new T.Mesh(geo, m[k]); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); if (e) o.scale.set(...e); g.add(o); }
  g.userData.fuerza = v => m.forEach(q => { q.uniforms.fuerza.value = v; }); return g;
}
// Foto pequeña de un holograma, para la ficha y el registro
const cache = {};
export function miniatura(r, id, hilo) {
  const k = id + (hilo ? '1' : '0'); if (cache[k]) return cache[k];
  const L = 220, rt = new T.WebGLRenderTarget(L, L, { samples: 4 }), e = new T.Scene(), c = new T.PerspectiveCamera(32, 1, .1, 20), g = holograma(id, hilo); g.rotation.set(.18, -.5, 0); e.add(g); c.position.z = 3.7;
  const col = r.getClearColor(new T.Color()).clone(), al = r.getClearAlpha(), prev = r.getRenderTarget(), ac = r.autoClear; r.setRenderTarget(rt); r.setClearColor(0, 0); r.autoClear = true; r.render(e, c);
  const b = new Uint8Array(L * L * 4); r.readRenderTargetPixels(rt, 0, 0, L, L, b); r.setRenderTarget(prev); r.setClearColor(col, al); r.autoClear = ac; rt.dispose();
  const cv = document.createElement('canvas'); cv.width = cv.height = L; const x = cv.getContext('2d'), im = x.createImageData(L, L);
  for (let y = 0; y < L; y++) for (let i = 0; i < L; i++) { const s = ((L - 1 - y) * L + i) * 4, d = (y * L + i) * 4, a = Math.max(b[s], b[s + 1], b[s + 2]); if (!a) continue; for (let q = 0; q < 3; q++) im.data[d + q] = b[s + q] * 255 / a; im.data[d + 3] = a; }
  x.putImageData(im, 0, 0); return cache[k] = cv.toDataURL();
}
