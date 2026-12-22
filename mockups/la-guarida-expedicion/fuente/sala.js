// La camara de cada tiburon (arquitectura propia en metal y cristal) y las capsulas del arsenal.
// Todo se acomoda sobre recuadros de la pagina (rect), asi el mismo codigo sirve en computador y celular.
import * as T from 'three';
import { holograma, relojHolo, SUMA } from './hologramas.js';
const PI = Math.PI, lerp = (a, b, k) => a + (b - a) * k, sua = (v, m, dt, k) => v + (m - v) * (1 - Math.exp(-dt * k));
const HIELO = new T.Color('#8CCCF4'), ELEC = new T.Color('#36A9E8'), AMBAR = new T.Color('#F0B23D'), BLANCO = new T.Color('#ffffff');
const TS = `varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; float cola = pow(1. - uv.x, 1.6);
  p.z += sin(uv.x * 5. + t * 1.5) * .34 * cola; p.y += sin(uv.x * 3. + t * .8) * .03; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`;
const FS = `precision highp float; varying vec2 v; uniform sampler2D m; uniform float t, abre, ver; uniform vec3 tono;
void main(){ vec4 c = texture2D(m, v); if(c.a < .01) discard; vec3 k = c.rgb; float L = dot(k, vec3(.3, .59, .11));
  float marca = clamp((k.g - k.r * 1.05) * 4. - .12, 0., 1.) * step(.2, k.g); k.r = min(k.r, k.g * .92 + .01); k.b = min(k.b, k.g * 1.32 + .03);
  float ca = pow(.5 + .5 * sin(v.x * 34. + sin(v.y * 21. + t) * 2.4 + t * 1.1), 6.) * smoothstep(.45, .95, v.y);
  float ap = min(min(texture2D(m, v + vec2(0., .012)).a, texture2D(m, v - vec2(.004, .010)).a), texture2D(m, v + vec2(.006, .004)).a), rim = clamp(c.a - ap, 0., 1.) * (.35 + .65 * smoothstep(.2, .8, v.y));
  vec3 viva = k * vec3(1.35, 1.5, 1.62) + L * tono * .28 + rim * tono * .5 + ca * tono * .22 + marca * vec3(.10, .30, .38);
  vec3 sombra = vec3(.012, .036, .072) + L * vec3(.03, .07, .12) + marca * tono * (.55 + .35 * sin(t * 1.4 + v.x * 8.)) + rim * tono * .75;
  gl_FragColor = vec4(mix(sombra, viva, abre), c.a * ver); }`;
const luzPlana = (col, a = .5) => new T.ShaderMaterial({ ...SUMA, uniforms: { c: { value: new T.Color(col) }, a: { value: a } }, vertexShader: 'varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float a; void main(){ float r = max(0., 1. - length(v) * 2.); gl_FragColor = vec4(c * pow(r, 2.2) * a, 1.); }' });
const haz = () => new T.ShaderMaterial({ ...SUMA, side: T.DoubleSide, uniforms: { c: { value: HIELO.clone() }, a: { value: .3 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float a; void main(){ gl_FragColor = vec4(c * pow(1. - v.y, 1.8) * a, 1.); }' });

export function crearSala(lienzo, cargar) {
  const r = new T.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.setClearColor(0, 0); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const es = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60); cam.position.z = 14;
  { const s = new T.Scene(); s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: '#1a2c42', side: T.BackSide })));
    for (const [x, y, z, w, h, c, k] of [[0, 9, 2, 9, 2.4, '#bfe4ff', 5], [-9, 2, 4, 1, 9, '#5bb4ea', 5], [9, 3, 1, .8, 8, '#b4dcf6', 5], [5, -8, 5, 7, 1, '#1d5f96', 3], [-3, 4, 10, 4, .5, '#ffffff', 6]]) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }
    const p = new T.PMREMGenerator(r); es.environment = p.fromScene(s, .02).texture; p.dispose(); }
  const sol = new T.DirectionalLight('#cfeaff', 2.4); sol.position.set(-3, 8, 6); const contra = new T.DirectionalLight('#36A9E8', 3); contra.position.set(5, 2, -6); es.add(sol, contra);
  const metal = new T.MeshStandardMaterial({ color: '#8296ab', metalness: 1, roughness: .27 }), oscuro = new T.MeshStandardMaterial({ color: '#46586c', metalness: .95, roughness: .4 });
  const vidrio = (o = .16) => new T.MeshPhysicalMaterial({ color: '#9fd4f5', metalness: 0, roughness: .06, transparent: true, opacity: o, side: T.DoubleSide, depthWrite: false, envMapIntensity: 2.2, clearcoat: 1 });
  const V1 = vidrio(.13); const luz = c => new T.MeshBasicMaterial({ color: new T.Color(c), toneMapped: false });
  const M = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
  const caja = (w, h, d) => new T.BoxGeometry(w, h, d), aro = (R, g, a = PI * 2, n = 80) => new T.TorusGeometry(R, g, 12, n, a), cil = (a, b, h, n = 48) => new T.CylinderGeometry(a, b, h, n);

  // ---------- Arquitectura de cada sector (centrada en 0, ~7 x 4.5) ----------
  const PLATA = (g, L, R = 2.9) => g.add(M(cil(R, R * 1.05, .16, 72), oscuro, 0, -2.25, 0), M(cil(R * .72, R * .72, .06, 72), metal, 0, -2.14, 0), M(aro(R * .985, .022), L, 0, -2.16, 0, PI / 2), M(aro(R * .73, .012), L, 0, -2.1, 0, PI / 2));
  const ARQ = {
    gratis(g, L) { for (let i = 0; i < 4; i++) { const R = 2.5 - i * .28, z = 1 - i * 1.7; g.add(M(aro(R, .11), i % 2 ? oscuro : metal, 0, 0, z), M(aro(R - .13, .018), L, 0, 0, z + .04)); } g.add(M(caja(1.7, .06, 7), oscuro, 0, -1.72, -1.4)); for (let i = 0; i < 7; i++) for (const x of [-.8, .8]) g.add(M(caja(.05, .03, .4), L, x, -1.67, 1.6 - i)); g.add(M(cil(2.45, 2.0, 5.2, 48).rotateX(PI / 2).clone(), V1, 0, 0, -1.6)); },
    cria(g, L) { PLATA(g, L); g.add(M(aro(2.35, .09), metal, 0, .1, -1), M(aro(2.22, .02), L, 0, .1, -.94), M(new T.CircleGeometry(2.3, 64), V1, 0, .1, -1)); for (const x of [-1, 1]) g.add(M(cil(.05, .07, 2.4), metal, x * 1.7, -1.6, -1, 0, 0, x * .35)); },
    explorador(g, L) { PLATA(g, L, 2.5); g.add(M(caja(8.2, .42, .7), metal, 0, 1.75, -1.2), M(caja(7.8, .035, .05), L, 0, 1.52, -.84)); for (const x of [-1, 1]) g.add(M(cil(.62, .62, .9, 40), oscuro, x * 4.1, 1.75, -1.2, PI / 2), M(aro(.5, .035), L, x * 4.1, 1.75, -.73), M(new T.CircleGeometry(.48, 40), V1, x * 4.1, 1.75, -.72), M(caja(.2, 3.6, .3), oscuro, x * 1.9, 0, -1.5)); const w = new T.CylinderGeometry(6, 6, 2.6, 60, 1, true, PI - .62, 1.24); g.add(M(w, V1, 0, .1, 4.2)); for (let i = -4; i <= 4; i++) g.add(M(caja(.035, 2.6, .05), metal, i * .82, .1, -1.75 + Math.abs(i) * .06)); },
    cazador(g, L) { PLATA(g, L, 2.3); for (let i = -5; i <= 5; i++) { if (!i) continue; const a = Math.abs(i), h = 6.2 - a * .62; const s = new T.Shape(); s.moveTo(0, -h / 2); s.quadraticCurveTo(.42, 0, .05, h / 2); s.lineTo(0, h / 2); s.quadraticCurveTo(.1, 0, 0, -h / 2); g.add(M(new T.ExtrudeGeometry(s, { depth: .16, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 20 }), a % 2 ? metal : oscuro, i * .66, .35, -1.6 + a * .1, 0, i < 0 ? PI : 0, -.16)); if (a % 2) g.add(M(caja(.018, h * .55, .02), L, i * .66 + (i < 0 ? -.16 : .22), .35, -1.35 + a * .1, 0, 0, -.16)); } },
    depredador(g, L) { PLATA(g, L, 3.1); for (const x of [-1, 1]) for (const k of [0, 1]) { const X = x * (2.55 + k * .85), z = -1.3 - k * .5; g.add(M(caja(.2, 4.9, .7), metal, X - .24, .1, z), M(caja(.2, 4.9, .7), metal, X + .24, .1, z), M(caja(.3, 4.9, .16), oscuro, X, .1, z), M(caja(.03, 3.9, .03), L, X, .1, z + .1)); for (let i = 0; i < 5; i++) g.add(M(cil(.055, .055, .74, 6), oscuro, X - .24, -1.9 + i, z, PI / 2), M(cil(.055, .055, .74, 6), oscuro, X + .24, -1.9 + i, z, PI / 2)); } for (const y of [2.35, 1.85]) g.add(M(caja(7.6, .28, .75), y > 2 ? metal : oscuro, 0, y, -1.5)); g.add(M(caja(5, .03, .05), L, 0, 2.1, -1.1), M(caja(4.6, 3.9, .04), V1, 0, -.1, -1.9)); },
    gran_blanco(g, L) { PLATA(g, L, 2.7); const geo = new T.IcosahedronGeometry(2.75, 1), ed = new T.EdgesGeometry(geo, 1).attributes.position, A = new T.Vector3(), Bb = new T.Vector3(); for (let i = 0; i < ed.count; i += 2) { A.fromBufferAttribute(ed, i); Bb.fromBufferAttribute(ed, i + 1); if (A.y + Bb.y < -3.4) continue; const m = M(cil(.035, .035, A.distanceTo(Bb), 8), metal); m.position.copy(A).add(Bb).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), Bb.clone().sub(A).normalize()); if (m.position.z > .9) continue; g.add(m); if (i % 6 === 0) g.add(M(new T.SphereGeometry(.05, 10, 8), L, A.x, A.y, A.z)); } const f = geo.clone(), v = V1.clone(); v.flatShading = true; v.opacity = .15; v.side = T.BackSide; g.add(M(f, v)); },
    ballena(g, L) { PLATA(g, L, 3.6); for (let i = 0; i < 8; i++) { const R = 3.9 - Math.abs(i - 2) * .16, z = 1.4 - i * 1.15; for (const x of [-1, 1]) { const o = M(aro(R, .14 - i * .006, PI * .47), i % 2 ? oscuro : metal, 0, -.9, z); if (x < 0) o.rotation.y = PI; o.scale.y = .92; g.add(o); } if (i % 2) g.add(M(aro(R - .17, .014, PI), L, 0, -.9, z + .05)); } g.add(M(cil(.12, .12, 9.4).rotateX(PI / 2), metal, 0, 2.68, -2.6), M(new T.SphereGeometry(3.7, 40, 20, 0, PI * 2, 0, PI / 2), V1, 0, -.9, -2.6)); },
    alfa(g, L) { PLATA(g, L, 3.2); g.add(M(aro(3.5, .3, PI * .92), metal, 0, -.2, -1.1, 0, 0, PI * .04), M(aro(3.18, .03, PI * .9), L, 0, -.2, -.86, 0, 0, PI * .05), M(aro(3.5, .22, PI * .8), oscuro, 0, .5, -1.6, 0, 0, PI * 1.1)); for (let i = 0; i < 15; i++) { const a = PI * (.07 + i * .0614), gr = 1 - Math.abs(i - 7) * .055, k = new T.ConeGeometry(.2 * gr, .95 * gr, 5), o = M(k, i % 2 ? oscuro : metal, Math.cos(a) * 2.86, Math.sin(a) * 2.86 - .2, -1, 0, 0, a + PI / 2); o.scale.z = .5; g.add(o); } for (let i = 0; i < 11; i++) { const a = PI * (1.14 + i * .072), o = M(new T.ConeGeometry(.17, .7, 5), metal, Math.cos(a) * 3.0, Math.sin(a) * 3.0 + .5, -1.5, 0, 0, a + PI / 2); o.scale.z = .5; g.add(o); } },
    lab(g, L) { PLATA(g, L, 2.5); g.add(M(new T.SphereGeometry(2, 48, 32), vidrio(.2), 0, .1, 0)); for (const y of [-1.35, 1.55]) g.add(M(cil(1.5, 1.7, .22, 48), metal, 0, y, 0)); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; g.add(M(cil(.035, .035, 4.6), oscuro, Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6 - .4)); } for (const y of [-.9, .6, 2]) g.add(M(aro(2.6, .028), y > 0 && y < 1 ? L : metal, 0, y, -.4, PI / 2)); g.userData.esp = ['labind']; },
  };
  // Salon: piso, ventanal curvo hacia la ciudad y techo. Cambia de altura, ritmo y peso con la profundidad.
  const SALON = { gratis: [13, 3.4, .07], cria: [13, 3.6, .07], explorador: [11, 3.3, .1], cazador: [21, 4.6, .06], depredador: [9, 3.6, .24], gran_blanco: [15, 4.6, .08], ballena: [11, 5.6, .15], alfa: [9, 5.2, .3], lab: [17, 3.4, .05] };
  const piso = new T.MeshStandardMaterial({ color: '#22364d', metalness: .85, roughness: .3, transparent: true, opacity: .96 });
  function salon(id, L) {
    const g = new T.Group(), [n, h, w] = SALON[id], R = 13, z0 = 6.5, yb = -2.36; g.add(M(new T.CircleGeometry(R, 80), piso, 0, yb, z0 - 0, -PI / 2));
    for (const q of [4.2, 6.6, 9.4]) g.add(M(aro(q, .012, PI, 90), L, 0, yb + .02, z0 - 6.5, -PI / 2)); for (let i = 0; i <= n; i++) { const a = PI * (.12 + .76 * i / n), x = Math.cos(a) * R, z = z0 - Math.sin(a) * R; g.add(M(caja(w, h * 2, .3), i % 2 ? metal : oscuro, x, yb + h, z, 0, a - PI / 2)); if (i < n && i % 2 === 0) { const b = PI * (.12 + .76 * (i + .5) / n); g.add(M(caja(.03, h * .9, .03), L, Math.cos(b) * (R - .1), yb + h * .45 + .15, z0 - Math.sin(b) * (R - .1))); } }
    for (const [y, k, m] of [[yb + .18, .2, metal], [yb + h * 2, .3, metal], [yb + h * 1.25, .05, oscuro]]) g.add(M(aro(R, k, PI, 90), m, 0, y, z0, -PI / 2)); g.add(M(aro(R - .24, .025, PI, 90), L, 0, yb + .42, z0, -PI / 2), M(aro(R - .32, .03, PI, 90), L, 0, yb + h * 2 - .3, z0, -PI / 2)); g.add(M(new T.PlaneGeometry(13, 9), luzPlana(HON[id], .34), 0, yb + .015, .6, -PI / 2)); for (let i = 0; i < 9; i++) { const a = PI * (.1 + i * .1); g.add(M(caja(.018, .01, 5), L, Math.cos(a) * 6.8, yb + .012, -Math.sin(a) * 6.8, 0, a + PI / 2)); } return g;
  }
  const HON = { gratis: '#a9dcff', cria: '#8CCCF4', explorador: '#6fc0f2', cazador: '#5cb9f0', depredador: '#4bb1ec', gran_blanco: '#a4dbff', ballena: '#3f9fe0', alfa: '#36A9E8', lab: '#F0B23D' };

  // ---------- Camara ----------
  const sala = new T.Group(); es.add(sala); const hechas = {}; let act = null;
  const gT = new T.PlaneGeometry(4.6, 2.49, 64, 1);
  async function hacer(s) {
    if (hechas[s.id]) return hechas[s.id];
    const g = new T.Group(), L = luz(HON[s.id]); ARQ[s.id](g, L); g.add(salon(s.id, L)); const o = hechas[s.id] = { g, L, abre: 0, meta: 0, base: new T.Color(HON[s.id]) };
    const res = o.res = luzPlana(HON[s.id], .55); g.add(M(new T.PlaneGeometry(9, 7), res, 0, .1, -2.4));
    if (s.animal) { o.mt = new T.ShaderMaterial({ vertexShader: TS, fragmentShader: FS, transparent: true, side: T.DoubleSide, uniforms: { m: { value: null }, t: { value: 0 }, abre: { value: 0 }, ver: { value: 1 }, tono: { value: o.base } } }); o.tib = M(gT, o.mt, 0, 0, .7); const k = { cria: .95, explorador: 1, cazador: 1.02, depredador: 1.08, gran_blanco: 1.14, ballena: 1.42, alfa: 1.36 }[s.id]; o.tib.scale.setScalar(k); g.add(o.tib);
      const sello = o.sello = new T.Group(); sello.position.set(0, 0, 1.6); const mb = new T.MeshBasicMaterial({ color: ELEC, transparent: true, toneMapped: false }); o.ms = mb;
      for (let i = 0; i < 6; i++) sello.add(M(aro(1.72, .022, .82, 24), mb, 0, 0, 0, 0, 0, i * PI / 3), M(new T.TorusGeometry(1.52, .055, 8, 14, .5), metal, 0, 0, 0, 0, 0, i * PI / 3 + .16)); g.add(sello);
      const x = await cargar(s.animal); x.colorSpace = T.NoColorSpace; o.mt.uniforms.m.value = x; }
    if (s.id === 'lab') { o.esp = holograma('labind'); o.esp.scale.setScalar(1.5); o.esp.position.y = .15; g.add(o.esp); }
    if (s.id === 'gratis') { o.esp = holograma('brujula'); o.esp.visible = false; }
    g.visible = false; sala.add(g); return o;
  }

  // ---------- Capsulas ----------
  const caps = new T.Group(); es.add(caps); let lista = [];
  const gBase = new T.LatheGeometry([[0, -1.62], [1.0, -1.62], [1.06, -1.56], [1.06, -1.42], [.96, -1.36], [.9, -1.2], [.86, -1.18], [0, -1.18]].map(p => new T.Vector2(...p)), 56), gTapa = new T.LatheGeometry([[0, 1.42], [.6, 1.42], [.78, 1.36], [.94, 1.22], [.94, 1.1], [.86, 1.06], [0, 1.06]].map(p => new T.Vector2(...p)), 56);
  const gVid = cil(.86, .86, 2.26, 56).clone(); const gVid2 = new T.CylinderGeometry(.86, .86, 2.26, 56, 1, true), gHoja = new T.CylinderGeometry(.92, .92, 2.24, 24, 1, true, -.5, 2.45), gNerv = caja(.05, 2.24, .05), gHaz = new T.CylinderGeometry(.78, .5, 2.2, 40, 1, true); gVid.dispose();
  const oscuro2 = oscuro.clone(); oscuro2.side = T.DoubleSide;
  function capsula(h, estado) {
    const g = new T.Group(), hilo = estado === 'construir' || estado === 'pruebas', o = { h, g, estado, k: 0, hov: 0, luzv: 0, baja: estado === 'desbloqueado' ? 1 : 0, cie: estado === 'bloqueado' ? 1 : 0 };
    o.aro = luz(hilo ? AMBAR : HIELO); o.tapa = M(gTapa, metal); o.tapa.add(M(cil(.045, .045, 9, 12), oscuro, 0, 5.9, 0), M(cil(.16, .24, .22, 24), oscuro, 0, 1.52, 0)); g.add(M(gBase, metal), M(aro(.99, .018), o.aro, 0, -1.39, 0, PI / 2));
    o.hz = haz(); o.hz.uniforms.c.value.copy(hilo ? AMBAR : HIELO); g.add(M(gHaz, o.hz, 0, -.06, 0));
    o.holo = holograma(h.id, hilo); o.holo.scale.setScalar(.82); g.add(o.holo);
    if (estado === 'construir') { g.add(M(cil(.03, .03, 9, 10), oscuro, 0, 5.9, 0), M(cil(.1, .92, .16, 4), oscuro, 0, 1.34, 0, 0, .78)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; g.add(M(cil(.022, .022, 2.5, 8), oscuro, Math.cos(a) * .92, 0, Math.sin(a) * .92)); } for (const y of [-.4, .5, 1.22]) g.add(M(aro(.92, .016), oscuro, 0, y, 0, PI / 2)); }
    else { g.add(o.tapa); o.vid = M(gVid2, vidrio(estado === 'bloqueado' ? .26 : .15), 0, -.05, 0); g.add(o.vid); }
    if (estado === 'bloqueado') { o.hojas = [1, -1].map(x => { const p = new T.Group(); p.add(M(gHoja, oscuro2, 0, -.05, 0)); for (let i = 0; i < 4; i++) { const a = -.5 + i * .78; p.add(M(gNerv, metal, Math.sin(a) * .94, -.05, Math.cos(a) * .94, 0, a)); } if (x < 0) p.scale.x = -1; g.add(p); return p; }); g.add(o.cand = M(aro(.2, .03), luz(ELEC), 0, -.98, .98)); }
    if (estado === 'desbloqueado') { o.cor = M(aro(1.2, .014), luz(BLANCO), 0, -1.3, 0, PI / 2); g.add(o.cor); }
    g.traverse(q => { q.userData.cap = o; }); g.visible = false; return o;
  }
  function limpiar() { for (const o of lista) { caps.remove(o.g); } lista = []; }

  // ---------- Particulas ----------
  const NP = 90, pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) { pp[i * 3] = (Math.random() - .5) * 16; pp[i * 3 + 1] = (Math.random() - .5) * 9; pp[i * 3 + 2] = Math.random() * 8 - 4; }
  const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.BufferAttribute(pp, 3));
  const pts = new T.Points(gp, new T.ShaderMaterial({ ...SUMA, uniforms: { px: { value: 1 } }, vertexShader: 'uniform float px; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = 34. * px / -p.z; gl_Position = projectionMatrix * p; }', fragmentShader: 'void main(){ float a = pow(max(0., 1. - length(gl_PointCoord - .5) * 2.), 2.); gl_FragColor = vec4(vec3(.55, .8, .96) * a * .26, 1.); }' })); es.add(pts);

  let W = 1, H = 1; const altoZ0 = () => 2 * cam.position.z * Math.tan(cam.fov * PI / 360);
  const mundo = q => { const k = altoZ0() / H; return { x: (q.x + q.w / 2 - W / 2) * k, y: (H / 2 - q.y - q.h / 2) * k, w: q.w * k, h: q.h * k }; };
  let ars = 0, arsM = 0, prep = 0; const ray = new T.Raycaster(), raton = new T.Vector2();
  return {
    r, get lista() { return lista; },
    tam(w, h, pr) { W = w; H = h; r.setPixelRatio(pr); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); pts.material.uniforms.px.value = pr; },
    async entrar(s, abierto) { const o = await hacer(s); for (const k in hechas) hechas[k].g.visible = false; o.g.visible = true; act = o; o.meta = abierto ? 1 : 0; o.abre = o.meta; prep = 0; },
    abrir(si) { if (act) act.meta = si ? 1 : 0; },
    arsenal(hs, estadoDe) { limpiar(); lista = hs.map(h => { const o = capsula(h, estadoDe(h)); caps.add(o.g); return o; }); },
    cambiar(id, estado) { const i = lista.findIndex(o => o.h.id === id); if (i < 0) return; const v = lista[i], n = capsula(v.h, estado); n.k = 1; n.desde = v.estado; if (estado === 'desbloqueado') n.baja = 0; if (v.estado === 'bloqueado' && !n.hojas) n.dest = 1; caps.remove(v.g); caps.add(n.g); lista[i] = n; },
    modo(a) { arsM = a ? 1 : 0; if (a) lista.forEach((o, i) => { o.k = -.35 * i; }); },
    encima(x, y) { raton.set(x / W * 2 - 1, 1 - y / H * 2); ray.setFromCamera(raton, cam); const c = ray.intersectObjects(lista.map(o => o.g), true)[0]; return c ? c.object.userData.cap : null; },
    cuadro(t, dt, foso, huecos, mira, sobre) {
      relojHolo(t); ars = sua(ars, arsM, dt, 4.5); prep = sua(prep, 1, dt, 2.2);
      cam.position.x = mira.x * .55; cam.position.y = -mira.y * .32; cam.lookAt(0, 0, 0);
      if (act) { const g = act.g; g.visible = ars < .97; if (foso && foso.w) act.f = mundo(foso); const f = act.f; if (f) { const k = Math.min(f.w / 5.9, f.h / 5); g.scale.setScalar(k * lerp(.8, 1, prep) * lerp(1, .82, ars)); g.position.set(f.x, f.y + ars * 13 - .12 * k, -1.2 - ars * 3); g.rotation.y = lerp(-.42, -.16, prep) + mira.x * .1; }
        act.abre = sua(act.abre, act.meta, dt, 1.5); const a = act.abre; act.L.color.copy(act.base).multiplyScalar(lerp(.26, 1.25, a)); act.res.uniforms.a.value = lerp(.2, .62, a) * (1 - ars);
        if (act.mt) { act.mt.uniforms.t.value = t; act.mt.uniforms.abre.value = a; act.tib.position.y = Math.sin(t * .6) * .07; act.tib.position.x = Math.sin(t * .3) * .1; const s = act.sello; s.visible = a < .985; s.rotation.z = t * .06 + a * 2.6; s.scale.setScalar(1 + a * a * 1.9); act.ms.opacity = 1 - a; }
        if (act.esp) { act.esp.rotation.y = t * .3; act.esp.userData.fuerza(.62); } }
      caps.visible = ars > .02;
      lista.forEach((o, i) => { const q = huecos && huecos[i]; if (arsM) o.k = Math.min(1, o.k + dt * 1.5); const k = 1 - Math.pow(1 - Math.max(0, o.k), 3); if (!q) { o.g.visible = false; return; } const m = mundo(q); o.g.visible = k > 0 && q.y < H + 60 && q.y + q.h > -60;
        o.hov = sua(o.hov, sobre === o ? 1 : 0, dt, 8); const e = Math.min(m.w / 2.5, m.h / 3.5) * ars; o.g.scale.setScalar(Math.max(.001, e * (1 + o.hov * .045))); o.g.position.set(m.x, m.y - (1 - k) * 3 + o.hov * .12 * e + Math.sin(t * .7 + i * 1.7) * .03 * e, 0); o.g.rotation.x = .1; o.g.rotation.y = -m.x * .05;
        o.holo.rotation.y = o.estado === 'bloqueado' ? Math.sin(t * .3 + i) * .3 : -.35 + Math.sin(t * .5 + i) * .55 + o.hov * .3; o.holo.position.y = -.02 + Math.sin(t * .9 + i) * .03;
        const B = { disponible: .95, desbloqueado: 1.25, bloqueado: .26, construir: .5, pruebas: .72 }[o.estado]; o.luzv = sua(o.luzv, B * (1 + o.hov * .5), dt, 4); o.holo.userData.fuerza(o.luzv * k); o.hz.uniforms.a.value = { disponible: .2, desbloqueado: .3, bloqueado: .05, construir: .07, pruebas: .12 }[o.estado] * (1 + o.hov * .8) * k;
        o.aro.color.copy(o.estado === 'construir' || o.estado === 'pruebas' ? AMBAR : o.estado === 'desbloqueado' ? BLANCO : HIELO).multiplyScalar(o.estado === 'bloqueado' ? .25 + o.hov * .5 : .85 + o.hov * .5);
        if (o.estado === 'desbloqueado') { o.baja = sua(o.baja, 1, dt, 1.6); o.vid.scale.y = Math.max(.02, 1 - o.baja * .97); o.vid.position.y = -.05 - 1.1 * o.baja; o.tapa.position.y = Math.sin(o.baja * PI) * .22 + o.baja * .1; o.cor.rotation.z = t; o.cor.scale.setScalar(1 + Math.sin(o.baja * PI) * .5); o.cor.position.y = -1.3 + Math.sin(o.baja * PI) * 1.6; o.holo.scale.setScalar(.82 + o.baja * .14); }
        if (o.hojas) { o.cie = sua(o.cie, 1 - o.hov * .14, dt, 5); o.hojas[0].rotation.y = lerp(1.7, .78, o.cie); o.hojas[1].rotation.y = -lerp(1.7, .78, o.cie); } });
      const a = gp.attributes.position; for (let i = 0; i < NP; i++) { a.array[i * 3 + 1] += dt * (.05 + (i % 5) * .02); a.array[i * 3] += Math.sin(t * .3 + i) * dt * .03; if (a.array[i * 3 + 1] > 4.6) a.array[i * 3 + 1] = -4.6; } a.needsUpdate = true;
      r.render(es, cam);
    },
  };
}
