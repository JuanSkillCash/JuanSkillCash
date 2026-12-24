// El muñequito de Zoomex en 3D, medido sobre las imagenes que ellos mandaron (1 = medio ancho de la cabeza). Mueve la cabeza, parpadea, sigue el mouse con
// los ojos y respira. `opc`: { gorro: navidad, feliz: ojos de risa fijos }. Dos formas de moverlo: pose(p) = el cuerpo entero (actuacion.js), o solo los
// brazos con brazo(lado, {abre, sube, codo, giro}). La cara (ojos y sonrisa) es una pantalla dibujada con un programita, por eso cambia de gesto suave.
import * as T from 'three';
import { PI, V, lerp, lim, sua, mat, luz, brillo, tubo, cierra, torno, une, malla, grupo, infinito, INF } from './formas.js';
export const AGUA = 0x0fd9c9, FOSFO = 0x12f7e8;
const CAB = [1, .86, .93]; // medios anchos de la cabeza
const enCabeza = (lo, la, fuera = 0) => { const c = Math.cos(la), n = V(Math.sin(lo) * c * CAB[0], Math.sin(la) * CAB[1], Math.cos(lo) * c * CAB[2]); return n.addScaledVector(V(Math.sin(lo) * c / CAB[0], Math.sin(la) / CAB[1], Math.cos(lo) * c / CAB[2]).normalize(), fuera); };
// visor: el borde es un ovalo ancho con un hundido suave arriba en el centro
const GIRO = new T.Matrix4(), CERO = V(), ARRIBA = V(0, 1, 0), ABAJO = V(0, -1, 0), H = V(), F = V(), CAD = 1.62;
const VIS = { cy: -.13, borde(a) { const c = Math.cos(a), s = Math.sin(a), n = 2.35, r = 1 / Math.pow(Math.pow(Math.abs(c) / .99, n) + Math.pow(Math.abs(s) / (s > 0 ? .665 : .60), n), 1 / n); const d = Math.atan2(c, s); return r * (s > 0 ? 1 - .215 * Math.exp(-d * d * 7.5) : 1); } };
const PERFIL = [[-1.80, 0], [-1.79, .16], [-1.72, .36], [-1.60, .48], [-1.42, .545], [-1.22, .53], [-1.02, .465], [-.86, .375], [-.76, .24], [-.72, 0]];
const cu = new T.SplineCurve(PERFIL.map(([y, r]) => new T.Vector2(r, y))).getPoints(120);
const ancho = y => { let i = 1; while (i < cu.length - 1 && cu[i].y < y) i++; const a = cu[i - 1], b = cu[i]; return lerp(a.x, b.x, lim((y - a.y) / (b.y - a.y || 1))); };
const enPecho = (x, y, f = 0) => V(x, y, Math.sqrt(Math.max(0, ancho(y) ** 2 - x * x)) * .94 + f);
// lamina pegada a una superficie: borde(a) da el radio, `pon` proyecta
function lamina(borde, pon, na = 72, nr = 9) { const P = [], I = []; for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const a = j / na * 2 * PI, r = i / nr * borde(a), q = pon(r * Math.cos(a), r * Math.sin(a), i / nr); P.push(q.x, q.y, q.z); } for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + na + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } return cierra(P, I, na + 1); }

function mano(tipo, M) { // derecha, apuntando hacia -y desde la muñeca
  const g = [torno([[.055, .150], [.050, .188], [.02, .196], [-.16, .184], [-.19, .16], [-.20, 0]], 32)];
  if (tipo === 'puño') { g.push(new T.SphereGeometry(.205, 28, 20).scale(1, .95, .92).translate(0, -.31, 0)); for (let i = 0; i < 3; i++) g.push(tubo([[-.15, -.20 - i * .115, .10], [-.02, -.21 - i * .115, .215], [.14, -.20 - i * .115, .12]], [.062, .070, .060], { n: 12, m: 12 })); g.push(tubo([[.13, -.16, .02], [.20, -.25, .12], [.14, -.34, .20]], [.06, .068, .06], { n: 10, m: 12 })); }
  else { g.push(new T.SphereGeometry(.185, 28, 20).scale(1.02, 1.05, .66).translate(0, -.30, 0)); for (const [x, y] of [[-.13, -.525], [0, -.565], [.13, -.525]]) g.push(tubo([[x * .7, -.34, 0], [x, -.44, .015], [x * 1.14, y, .05]], [.094, .092, .080], { n: 12, m: 14 })); g.push(tubo([[.08, -.24, .02], [.20, -.30, .04], [.27, -.39, .08]], [.086, .086, .074], { n: 12, m: 14 })); }
  return malla(une(g), M.agua);
}

// la pantalla de la cara: luz blanca con halo aguamarina. ojo: a = abierto, f = de risa (arco), g = guiño. boca: a = sonrisa, f = abierta
const CARA = `precision highp float; varying vec2 p; uniform float a, f, g;
float caja(vec2 q, vec2 h){ float r = min(h.x, h.y); q = abs(q) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float arco(vec2 q, float ap, float r, float w){ vec2 s = vec2(sin(ap), cos(ap)); q.x = abs(q.x); return (s.y * q.x > s.x * q.y ? length(q - s * r) : abs(length(q) - r)) - w; }
void luz(float d, float k){ float n = smoothstep(.007, -.007, d), h = exp(-max(d, 0.) * 17.) * .42 * k; h *= smoothstep(.0, .06, .32 - max(abs(p.x), abs(p.y) * .98)); gl_FragColor = vec4(mix(vec3(.10, .97, .92) * h, vec3(.93, 1., 1.) * (.93 + .07 * smoothstep(.2, .5, abs(fract(p.y * 34.) - .5))), n), 1.); }`,
OJO = `void main(){ float k = max(f, g), ab = caja(p, vec2(.112 + .018 * (1. - min(a, 1.)), max(.022, .168 * a))), ar = arco(p + vec2(0., .055), 1.25, .125, .036); luz(mix(ab, ar, smoothstep(0., 1., k)), 1.); }`,
BOCA = `void main(){ vec2 q = vec2(p.x, -p.y + .02); float s = arco(q + vec2(0., .13), .72 * a, .235, .024), b = max(length(q * vec2(1., 1.02) + vec2(0., .055)) - .175, -(q.y + .055)) - .022; luz(mix(s, b, smoothstep(0., 1., f)), .8); }`;

export function crearRobot(opc = {}) {
  const M = { blanco: mat(0xf1f0ee, { rug: .42, barniz: .55, env: .95 }), agua: mat(AGUA, { rug: .36, barniz: .6 }), negro: mat(0x040607, { rug: .10, barniz: 1, env: 1.25 }), rojo: mat(0xc4101c, { rug: .62, env: .8 }), felpa: mat(0xf6f3ee, { rug: .95, env: .9 }), oro: mat(0xf0b840, { rug: .28, met: 1 }) };
  const raiz = grupo(), todo = grupo(), cadera = grupo(), tronco = grupo(); raiz.add(todo); todo.position.y = 2.43; // los pies quedan en y = 0
  cadera.position.y = -CAD; tronco.position.y = CAD; cadera.add(tronco); todo.add(cadera); // tronco = todo menos las piernas: se dobla, baja y se aplasta desde la cadera

  /* cabeza */
  const cuello = grupo(); cuello.position.y = -.74; const cab = grupo(); cab.position.y = .74; cuello.add(cab); tronco.add(cuello);
  cab.add(malla(new T.SphereGeometry(1, 72, 54).scale(...CAB), M.blanco));
  const borde = []; for (let i = 0; i < 120; i++) { const a = i / 120 * 2 * PI, r = VIS.borde(a); borde.push(enCabeza(r * Math.cos(a), VIS.cy + r * Math.sin(a), .004)); }
  cab.add(malla(new T.TubeGeometry(new T.CatmullRomCurve3(borde, true), 160, .026, 10, true), M.agua)); // filo aguamarina del visor
  cab.add(malla(lamina(VIS.borde, (x, y, k) => enCabeza(x, VIS.cy + y, .005 + .022 * (1 - k * k)), 96, 14), M.negro));
  for (const s of [-1, 1]) { const o = grupo(malla(torno([[-.10, 0], [-.10, .30], [-.06, .335], [.07, .335], [.135, .31], [.165, .27], [.168, .235], [.152, .215], [.150, .20], [.170, .185], [.182, .10], [.185, 0]], 48), M.blanco), malla(new T.TorusGeometry(.335, .012, 8, 60).rotateX(PI / 2).translate(0, -.03, 0), M.agua)); o.position.set(s * .985, -.10, -.03); o.rotation.z = -s * PI / 2; cab.add(o); }
  /* cara: dos ojos grandes encendidos y una sonrisa, dibujados en el visor */
  const pieza = (w, h, forma) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending, uniforms: { a: { value: 1 }, f: { value: opc.feliz ? 1 : 0 }, g: { value: 0 } }, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: CARA + forma })); cab.add(m); return m; };
  const ojos = [-1, 1].map(s => { const o = pieza(.62, .66, OJO); o.userData = { s }; return o; }), boca = pieza(.74, .52, BOCA); boca.material.uniforms.a.value = 1; boca.material.uniforms.f.value = opc.feliz ? .45 : .2;
  const mira = { x: 0, y: 0, mx: 0, my: 0 }, pega = (o, lo, la) => { o.position.copy(enCabeza(lo, la, .036)); o.quaternion.setFromRotationMatrix(GIRO.lookAt(V(Math.sin(lo) * Math.cos(la) / CAB[0], Math.sin(la) / CAB[1], Math.cos(lo) * Math.cos(la) / CAB[2]), CERO, ARRIBA)); }, ponOjos = () => { ojos.forEach(o => pega(o, o.userData.s * .385 + mira.x * .17, VIS.cy + .075 + mira.y * .11)); pega(boca, mira.x * .14, VIS.cy - .275 + mira.y * .07); };
  /* copete en espiral, o gorro de navidad */
  let borla = null;
  const cop = grupo(); cop.position.set(-.18, .92, .04); cab.add(cop);
  if (!opc.gorro) cop.add(malla(tubo([[-.52, .66, .05], [-.515, .90, .05], [-.38, 1.035, .05], [-.20, 1.005, .05], [-.02, .945, .05], [.15, .985, .03], [.262, 1.13, .02], [.215, 1.30, .02], [.05, 1.345, .04], [-.075, 1.245, .07], [-.055, 1.12, .10], [.035, 1.085, .12]], [.052, .066, .080, .096, .120, .146, .158, .158, .150, .138, .120, .10], { n: 110, m: 22 }), M.agua, .18, -.92, -.04));
  else { const go = grupo(); go.position.set(-.05, .44, -.02); go.rotation.set(-.10, 0, .20); const ar = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI; ar.push(new T.IcosahedronGeometry(.165 + .02 * Math.sin(i * 7.3), 2).translate(Math.cos(a) * .83, .03 * Math.sin(i * 5.1), Math.sin(a) * .79)); } go.add(malla(une(ar), M.felpa), malla(tubo([[0, -.02, 0], [-.02, .32, 0], [-.18, .62, -.02], [-.52, .72, -.04], [-.86, .52, -.02], [-1.02, .20, .04]], [.80, .66, .47, .31, .20, .10], { n: 60, m: 40 }), M.rojo)); const bo = []; for (let i = 0; i < 40; i++) { const y = 1 - (i + .5) / 20, r = Math.sqrt(1 - y * y), a = i * 2.4; bo.push(new T.IcosahedronGeometry(.075, 1).translate(Math.cos(a) * r * .13, y * .13, Math.sin(a) * r * .13)); } bo.push(new T.IcosahedronGeometry(.15, 2)); borla = malla(une(bo), M.felpa, -1.03, .06, .06); go.add(borla); cab.add(go); }

  /* cuerpo, insignia y (navidad) capita con cinturon */
  const cuerpo = grupo(malla(torno(PERFIL, 56, 60).scale(1, 1, .94), M.blanco)); tronco.add(cuerpo);
  const ey = -1.12, er = .235, insig = grupo(malla(lamina(() => er, (x, y) => enPecho(x, ey + y, .014), 48, 7), M.negro), malla(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => enPecho(Math.cos(i / 24 * PI) * er, ey + Math.sin(i / 24 * PI) * er, .010)), true), 72, .021, 8, true), M.agua));
  { const c = infinito(40), P = [], I = [], k = .150, w = INF.w / 2; c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * w, ny = (b[0] - a[0]) / L * w; for (const s of [1, -1]) { const q = enPecho((x + nx * s) * k, ey + (y + ny * s) * k, .024); P.push(q.x, q.y, q.z); } if (i) { const j = i * 2; I.push(j - 2, j - 1, j, j, j - 1, j + 1); } }); const m = mat(FOSFO, { rug: .5, emissive: FOSFO, emissiveIntensity: .55, side: T.DoubleSide }); insig.add(malla(cierra(P, I), m)); }
  tronco.add(insig);
  if (opc.gorro) { const cint = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * PI; cint.push(V(Math.sin(a) * (ancho(-1.50) + .012), -1.50, Math.cos(a) * (ancho(-1.50) + .012) * .94)); } const co = new T.TubeGeometry(new T.CatmullRomCurve3(cint.slice(0, 64), true), 80, .055, 8, true); tronco.add(malla(co, mat(0x17120f, { rug: .5 }))); const he = grupo(malla(une([[0, .10, .26, .05], [0, -.10, .26, .05], [-.11, 0, .05, .25], [.11, 0, .05, .25]].map(([x, y, w, h]) => new T.BoxGeometry(w, h, .05).translate(x, y, 0))), M.oro)); he.position.copy(enPecho(0, -1.50, .06)); tronco.add(he);
    const bf = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI; bf.push(new T.IcosahedronGeometry(.115 + .015 * Math.sin(i * 4.7), 2).translate(Math.sin(a) * .47, -.93 + .02 * Math.sin(i * 3.3), Math.cos(a) * .43)); } tronco.add(malla(une(bf), M.felpa), malla(torno([[-.95, .47], [-.86, .43], [-.76, .33], [-.68, .20]], 40), M.rojo)); }

  /* brazos: hombro > codo > mano */
  const brazos = {}; for (const [k, s] of [['i', -1], ['d', 1]]) { const h = grupo(), c = grupo(), m = grupo(mano(opc['mano_' + k] || 'abierta', M)); h.position.set(s * .40, -1.0, 0); h.add(malla(tubo([[0, .02, 0], [0, -.2, 0], [0, -.43, 0]], [.175, .168, .160], { n: 12, m: 24 }), M.blanco)); c.position.y = -.43; c.add(malla(tubo([[0, 0, 0], [0, -.2, 0], [0, -.37, 0]], [.160, .152, .142], { n: 12, m: 24 }), M.blanco)); m.position.y = -.38; m.scale.x = s > 0 ? -1 : 1; if (opc.gorro) { const pu = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; pu.push(new T.IcosahedronGeometry(.085, 1).translate(Math.cos(a) * .165, .02, Math.sin(a) * .165)); } c.add(malla(une(pu), M.felpa, 0, -.33, 0)); } c.add(m); h.add(c); tronco.add(h); brazos[k] = { h, c, m, s }; }
  const brazo = (k, { abre = .5, sube = 0, codo = .3, giro = 0, muneca = 0 }) => { const b = brazos[k]; b.h.rotation.set(-sube, 0, b.s * abre, 'ZXY'); b.c.rotation.set(-codo, 0, b.s * giro, 'ZXY'); b.m.rotation.set(0, muneca * b.s, 0); };

  /* piernas y botas */
  const patas = {}; for (const s of [-1, 1]) { const a = opc.paso ? opc.paso[s < 0 ? 0 : 1] : [s * .40, 0, s * .55]; const pi = malla(tubo([[s * .22, -1.50, 0], [lerp(s * .22, a[0], .6), -1.70, a[1] * .5], [a[0], -1.92, a[1]]], [.275, .262, .250], { n: 16, m: 26 }), M.blanco); todo.add(pi); const b = grupo(); b.position.set(a[0], -1.80, a[1]); b.rotation.y = a[2];
    const pie = new T.SphereGeometry(1, 40, 30).scale(.345, .30, .47); { const p = pie.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -.17) p.setY(i, -.17); pie.computeVertexNormals(); }
    const suela = new T.ExtrudeGeometry(new T.Shape(new T.EllipseCurve(0, 0, .335, .455, 0, 2 * PI).getPoints(48)), { depth: .05, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 3 }).rotateX(PI / 2);
    b.add(malla(torno([[.0, .245], [.015, .272], [-.01, .288], [-.20, .282], [-.42, .285], [-.55, .24]], 40), M.agua), malla(pie, M.agua, 0, -.38, .17), malla(suela, M.agua, 0, -.545, .17)); todo.add(b); patas[s < 0 ? 'i' : 'd'] = { s, a, pi, b, suelta: false }; }

  // cuerpo entero de una vez (ver BASE en actuacion.js). La pierna se estira entre la cadera y la bota, asi los pies se quedan en el piso cuando el cuerpo baja o se mece
  let gesto = null; const muelle = { a: 0, v: 0, z: 0, x: 0, zv: 0 };
  const pose = p => { gesto = p; brazo('d', { abre: p.dA, sube: p.dS, codo: p.dC, giro: p.dG, muneca: p.dM }); brazo('i', { abre: p.iA, sube: p.iS, codo: p.iC, giro: p.iG, muneca: p.iM });
    todo.position.y = 2.43 + p.alto; todo.rotation.y = p.giro; cadera.position.set(p.x, -CAD + p.y, p.z); cadera.rotation.set(p.rx, p.ry, p.rz, 'YXZ'); cadera.scale.set(1 + p.sq * .55, 1 - p.sq, 1 + p.sq * .55); cadera.updateMatrix();
    for (const k of ['i', 'd']) { const q = patas[k], X = q.a[0] + p['p' + k + 'X'], Y = -1.80 + p['p' + k + 'Y'], R = p['p' + k + 'R']; q.b.position.set(X, Y, q.a[1]); q.b.rotation.set(R, q.a[2], 0, 'YXZ'); if (!q.suelta) { q.suelta = true; q.pi.geometry.dispose(); q.pi.geometry = tubo([[0, 0, 0], [0, -.5, 0], [0, -1, 0]], [.272, .262, .252], { n: 10, m: 26 }); }
      H.set(q.s * .22, -1.50 + CAD, 0).applyMatrix4(cadera.matrix); F.set(X, Y - .12, q.a[1]).sub(H); const L = F.length(); q.pi.position.copy(H); q.pi.quaternion.setFromUnitVectors(ABAJO, F.multiplyScalar(1 / L)); q.pi.scale.set(1, L, 1); } };
  ponOjos(); let par = 2;
  return { raiz, todo, cab: cuello, brazos, brazo, pose, M, mira, insig,
    // t = tiempo; mx, my = mouse (-1 a 1); gx, gy = hacia donde gira la cabeza de base (con pose() ya vienen en la pose)
    vive(t, dt, mx = 0, my = 0, gx = 0, gy = 0, gz = 0) { const p = gesto; if (p) { gx = p.gx; gy = p.gy; gz = p.gz; }
      mira.x = sua(mira.x, lim(mx * .9 + (p ? p.vx * (1 - Math.min(1, Math.abs(mx) * 2)) : .18 * Math.sin(t * .43) * Math.sin(t * .19 + 1)), -1, 1), dt, p ? 9 : 5); mira.y = sua(mira.y, lim(my + (p ? p.vy : 0), -1, 1) * .8, dt, 5); mira.mx = sua(mira.mx, mx, dt, 2.6); mira.my = sua(mira.my, my, dt, 2.6);
      cuello.rotation.set(-gy - mira.my * .14 + .018 * Math.sin(t * 1.3), gx + mira.mx * .26 + .05 * Math.sin(t * .5), gz + .035 * Math.sin(t * .8 + 1), 'YXZ'); cuello.position.y = -.74 + .012 * Math.sin(t * 1.9); cuerpo.scale.set(1 + .008 * Math.sin(t * 1.9 + .6), 1, 1 + .008 * Math.sin(t * 1.9 + .6));
      // el copete rebota: se queda atras cuando el cuerpo cambia de rumbo
      const z = cuello.rotation.z + cadera.rotation.z + cadera.position.x * .8, y = cadera.position.y + todo.position.y * 1.4; if (dt > 0) { const n = Math.max(1, Math.round(dt / .017)), h = dt / n; muelle.zv = sua(muelle.zv, lim(((z - muelle.z) + (y - muelle.x) * .55) / dt, -5, 5), dt, 30); for (let i = 0; i < n; i++) { muelle.v += (-150 * muelle.a - 9 * muelle.v - muelle.zv * 20) * h; muelle.a = lim(muelle.a + muelle.v * h, -.34, .34); } } muelle.z = z; muelle.x = y; cop.rotation.z = muelle.a;
      par -= dt; if (par < -.16) par = 1.8 + Math.random() * 2.8; const c = par < 0 ? Math.abs((par + .08) / .08) : 1; ojos.forEach(o => { const u = o.material.uniforms; u.a.value = Math.max(.08, c) * (p ? p.ojo : 1); u.g.value = p ? (o.userData.s > 0 ? p.gD : p.gI) : 0; if (p) u.f.value = p.fel; }); if (p) { boca.material.uniforms.a.value = p.son; boca.material.uniforms.f.value = p.boca; }
      ponOjos(); if (borla) borla.rotation.z = .1 * Math.sin(t * 1.4); } };
}
