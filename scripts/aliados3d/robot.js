// El muñequito de Zoomex en 3D, medido sobre las imagenes que ellos mandaron (1 = medio ancho de la cabeza). Mueve la cabeza, parpadea, sigue el mouse con
// los ojos y respira. `opc`: { gorro: navidad, feliz: ojos sonrientes }. Las poses de los brazos se ponen con brazo(lado, {abre, sube, codo, giro}).
import * as T from 'three';
import { PI, V, lerp, lim, sua, mat, luz, brillo, tubo, cierra, torno, une, malla, grupo, infinito, INF } from './formas.js';
export const AGUA = 0x0fd9c9, FOSFO = 0x12f7e8;
const CAB = [1, .86, .93]; // medios anchos de la cabeza
const enCabeza = (lo, la, fuera = 0) => { const c = Math.cos(la), n = V(Math.sin(lo) * c * CAB[0], Math.sin(la) * CAB[1], Math.cos(lo) * c * CAB[2]); return n.addScaledVector(V(Math.sin(lo) * c / CAB[0], Math.sin(la) / CAB[1], Math.cos(lo) * c / CAB[2]).normalize(), fuera); };
// visor: el borde es un ovalo ancho con un hundido suave arriba en el centro
const GIRO = new T.Matrix4(), CERO = V(), ARRIBA = V(0, 1, 0);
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

export function crearRobot(opc = {}) {
  const M = { blanco: mat(0xf1f0ee, { rug: .42, barniz: .55, env: .95 }), agua: mat(AGUA, { rug: .36, barniz: .6 }), negro: mat(0x040607, { rug: .10, barniz: 1, env: 1.25 }), rojo: mat(0xc4101c, { rug: .62, env: .8 }), felpa: mat(0xf6f3ee, { rug: .95, env: .9 }), oro: mat(0xf0b840, { rug: .28, met: 1 }) };
  const raiz = grupo(), todo = grupo(); raiz.add(todo); todo.position.y = 2.43; // los pies quedan en y = 0

  /* cabeza */
  const cuello = grupo(); cuello.position.y = -.74; const cab = grupo(); cab.position.y = .74; cuello.add(cab); todo.add(cuello);
  cab.add(malla(new T.SphereGeometry(1, 72, 54).scale(...CAB), M.blanco));
  const borde = []; for (let i = 0; i < 120; i++) { const a = i / 120 * 2 * PI, r = VIS.borde(a); borde.push(enCabeza(r * Math.cos(a), VIS.cy + r * Math.sin(a), .004)); }
  cab.add(malla(new T.TubeGeometry(new T.CatmullRomCurve3(borde, true), 160, .026, 10, true), M.agua)); // filo aguamarina del visor
  cab.add(malla(lamina(VIS.borde, (x, y, k) => enCabeza(x, VIS.cy + y, .005 + .022 * (1 - k * k)), 96, 14), M.negro));
  for (const s of [-1, 1]) { const o = grupo(malla(torno([[-.10, 0], [-.10, .30], [-.06, .335], [.07, .335], [.135, .31], [.165, .27], [.168, .235], [.152, .215], [.150, .20], [.170, .185], [.182, .10], [.185, 0]], 48), M.blanco), malla(new T.TorusGeometry(.335, .012, 8, 60).rotateX(PI / 2).translate(0, -.03, 0), M.agua)); o.position.set(s * .985, -.10, -.03); o.rotation.z = -s * PI / 2; cab.add(o); }
  /* ojos: media luna blanca (o arco cuando sonrie) */
  const ojos = [-1, 1].map(s => { const o = grupo(); let g; const w = .148;
    if (opc.feliz) g = tubo([[-w, -.055, 0], [-w * .62, .055, 0], [0, .095, 0], [w * .62, .055, 0], [w, -.055, 0]], [.036, .042, .045, .042, .036], { n: 24, m: 10, plano: .3 });
    else { const f = new T.Shape(); f.moveTo(-w, .10); f.lineTo(w, .10); f.lineTo(w, .0); f.absarc(0, .0, w, 0, -PI, true); f.lineTo(-w, .10); g = new T.ShapeGeometry(f, 20); g.translate(0, .02, 0); }
    const m = luz(0xffffff, 1); if (!opc.feliz) { m.onBeforeCompile = c => { c.vertexShader = c.vertexShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = position.y;'); c.fragmentShader = c.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY;').replace('#include <opaque_fragment>', 'outgoingLight *= .86 + .14 * smoothstep(.25, .6, abs(fract(vY * 34.) - .5) * 2.);\n#include <opaque_fragment>'); }; }
    const e = new T.Mesh(g, m), h = brillo(0xcfeaff, .62, .34); h.position.z = .02; o.add(e, h); e.rotation.z = opc.feliz ? 0 : s * .05; o.userData = { s, e }; cab.add(o); return o; });
  const mira = { x: 0, y: 0, mx: 0, my: 0 }, ponOjos = () => ojos.forEach(o => { const lo = o.userData.s * .395 + mira.x * .17, la = VIS.cy + .0 + mira.y * .12, p = enCabeza(lo, la, .036); o.position.copy(p); o.quaternion.setFromRotationMatrix(GIRO.lookAt(V(Math.sin(lo) * Math.cos(la) / CAB[0], Math.sin(la) / CAB[1], Math.cos(lo) * Math.cos(la) / CAB[2]), CERO, ARRIBA)); });
  /* copete en espiral, o gorro de navidad */
  let borla = null;
  if (!opc.gorro) cab.add(malla(tubo([[-.52, .66, .05], [-.515, .90, .05], [-.38, 1.035, .05], [-.20, 1.005, .05], [-.02, .945, .05], [.15, .985, .03], [.262, 1.13, .02], [.215, 1.30, .02], [.05, 1.345, .04], [-.075, 1.245, .07], [-.055, 1.12, .10], [.035, 1.085, .12]], [.052, .066, .080, .096, .120, .146, .158, .158, .150, .138, .120, .10], { n: 110, m: 22 }), M.agua));
  else { const go = grupo(); go.position.set(-.05, .44, -.02); go.rotation.set(-.10, 0, .20); const ar = []; for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * PI; ar.push(new T.IcosahedronGeometry(.165 + .02 * Math.sin(i * 7.3), 2).translate(Math.cos(a) * .83, .03 * Math.sin(i * 5.1), Math.sin(a) * .79)); } go.add(malla(une(ar), M.felpa), malla(tubo([[0, -.02, 0], [-.02, .32, 0], [-.18, .62, -.02], [-.52, .72, -.04], [-.86, .52, -.02], [-1.02, .20, .04]], [.80, .66, .47, .31, .20, .10], { n: 60, m: 40 }), M.rojo)); const bo = []; for (let i = 0; i < 40; i++) { const y = 1 - (i + .5) / 20, r = Math.sqrt(1 - y * y), a = i * 2.4; bo.push(new T.IcosahedronGeometry(.075, 1).translate(Math.cos(a) * r * .13, y * .13, Math.sin(a) * r * .13)); } bo.push(new T.IcosahedronGeometry(.15, 2)); borla = malla(une(bo), M.felpa, -1.03, .06, .06); go.add(borla); cab.add(go); }

  /* cuerpo, insignia y (navidad) capita con cinturon */
  const cuerpo = grupo(malla(torno(PERFIL, 56, 60).scale(1, 1, .94), M.blanco)); todo.add(cuerpo);
  const ey = -1.12, er = .235, insig = grupo(malla(lamina(() => er, (x, y) => enPecho(x, ey + y, .014), 48, 7), M.negro), malla(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 48 }, (_, i) => enPecho(Math.cos(i / 24 * PI) * er, ey + Math.sin(i / 24 * PI) * er, .010)), true), 72, .021, 8, true), M.agua));
  { const c = infinito(40), P = [], I = [], k = .150, w = INF.w / 2; c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L * w, ny = (b[0] - a[0]) / L * w; for (const s of [1, -1]) { const q = enPecho((x + nx * s) * k, ey + (y + ny * s) * k, .024); P.push(q.x, q.y, q.z); } if (i) { const j = i * 2; I.push(j - 2, j - 1, j, j, j - 1, j + 1); } }); const m = mat(FOSFO, { rug: .5, emissive: FOSFO, emissiveIntensity: .55, side: T.DoubleSide }); insig.add(malla(cierra(P, I), m)); }
  todo.add(insig);
  if (opc.gorro) { const cint = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * PI; cint.push(V(Math.sin(a) * (ancho(-1.50) + .012), -1.50, Math.cos(a) * (ancho(-1.50) + .012) * .94)); } const co = new T.TubeGeometry(new T.CatmullRomCurve3(cint.slice(0, 64), true), 80, .055, 8, true); todo.add(malla(co, mat(0x17120f, { rug: .5 }))); const he = grupo(malla(une([[0, .10, .26, .05], [0, -.10, .26, .05], [-.11, 0, .05, .25], [.11, 0, .05, .25]].map(([x, y, w, h]) => new T.BoxGeometry(w, h, .05).translate(x, y, 0))), M.oro)); he.position.copy(enPecho(0, -1.50, .06)); todo.add(he);
    const bf = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI; bf.push(new T.IcosahedronGeometry(.115 + .015 * Math.sin(i * 4.7), 2).translate(Math.sin(a) * .47, -.93 + .02 * Math.sin(i * 3.3), Math.cos(a) * .43)); } todo.add(malla(une(bf), M.felpa), malla(torno([[-.95, .47], [-.86, .43], [-.76, .33], [-.68, .20]], 40), M.rojo)); }

  /* brazos: hombro > codo > mano */
  const brazos = {}; for (const [k, s] of [['i', -1], ['d', 1]]) { const h = grupo(), c = grupo(), m = grupo(mano(opc['mano_' + k] || 'abierta', M)); h.position.set(s * .40, -1.0, 0); h.add(malla(tubo([[0, .02, 0], [0, -.2, 0], [0, -.43, 0]], [.175, .168, .160], { n: 12, m: 24 }), M.blanco)); c.position.y = -.43; c.add(malla(tubo([[0, 0, 0], [0, -.2, 0], [0, -.37, 0]], [.160, .152, .142], { n: 12, m: 24 }), M.blanco)); m.position.y = -.38; m.scale.x = s > 0 ? -1 : 1; if (opc.gorro) { const pu = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; pu.push(new T.IcosahedronGeometry(.085, 1).translate(Math.cos(a) * .165, .02, Math.sin(a) * .165)); } c.add(malla(une(pu), M.felpa, 0, -.33, 0)); } c.add(m); h.add(c); todo.add(h); brazos[k] = { h, c, m, s }; }
  const brazo = (k, { abre = .5, sube = 0, codo = .3, giro = 0, muneca = 0 }) => { const b = brazos[k]; b.h.rotation.set(-sube, 0, b.s * abre, 'ZXY'); b.c.rotation.set(-codo, 0, b.s * giro, 'ZXY'); b.m.rotation.set(0, muneca * b.s, 0); };

  /* piernas y botas */
  for (const s of [-1, 1]) { const a = opc.paso ? opc.paso[s < 0 ? 0 : 1] : [s * .40, 0, s * .55]; todo.add(malla(tubo([[s * .22, -1.50, 0], [lerp(s * .22, a[0], .6), -1.70, a[1] * .5], [a[0], -1.92, a[1]]], [.275, .262, .250], { n: 16, m: 26 }), M.blanco)); const b = grupo(); b.position.set(a[0], -1.80, a[1]); b.rotation.y = a[2];
    const pie = new T.SphereGeometry(1, 40, 30).scale(.345, .30, .47); { const p = pie.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -.17) p.setY(i, -.17); pie.computeVertexNormals(); }
    const suela = new T.ExtrudeGeometry(new T.Shape(new T.EllipseCurve(0, 0, .335, .455, 0, 2 * PI).getPoints(48)), { depth: .05, bevelEnabled: true, bevelSize: .018, bevelThickness: .018, bevelSegments: 3 }).rotateX(PI / 2);
    b.add(malla(torno([[.0, .245], [.015, .272], [-.01, .288], [-.20, .282], [-.42, .285], [-.55, .24]], 40), M.agua), malla(pie, M.agua, 0, -.38, .17), malla(suela, M.agua, 0, -.545, .17)); todo.add(b); }

  ponOjos(); let par = 2, fase = 0;
  return { raiz, todo, cab: cuello, brazos, brazo, M, mira, insig,
    // t = tiempo; mx, my = mouse (-1 a 1); gx, gy = hacia donde gira la cabeza de base
    vive(t, dt, mx = 0, my = 0, gx = 0, gy = 0, gz = 0) { mira.x = sua(mira.x, lim(mx * .9 + .18 * Math.sin(t * .43) * Math.sin(t * .19 + 1)), dt, 5); mira.x = lim(mira.x, -1, 1); mira.y = sua(mira.y, lim(my, -1, 1) * .8, dt, 5); mira.mx = sua(mira.mx, mx, dt, 2.6); mira.my = sua(mira.my, my, dt, 2.6);
      cuello.rotation.set(-gy - mira.my * .14 + .018 * Math.sin(t * 1.3), gx + mira.mx * .26 + .05 * Math.sin(t * .5), gz + .035 * Math.sin(t * .8 + 1), 'YXZ'); cuello.position.y = -.74 + .012 * Math.sin(t * 1.9); cuerpo.scale.set(1 + .008 * Math.sin(t * 1.9 + .6), 1, 1 + .008 * Math.sin(t * 1.9 + .6));
      par -= dt; if (par < -.16) par = 2.2 + Math.random() * 3.2; const c = par < 0 ? Math.abs((par + .08) / .08) : 1; ojos.forEach(o => { o.userData.e.scale.y = opc.feliz ? 1 : Math.max(.06, c); }); ponOjos(); if (borla) borla.rotation.z = .1 * Math.sin(t * 1.4); } };
}
