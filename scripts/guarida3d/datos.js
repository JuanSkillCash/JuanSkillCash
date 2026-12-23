// Sectores de La Guarida 3D. Lo que cambia seguido (nombre, numero, descripcion y estado de cada herramienta) NO esta aqui: se lee de las
// tarjetas de la version simple, asi las dos versiones siempre dicen lo mismo. Aqui solo va lo propio del 3D.
export const SECTORES = [
  { id: 'gratis', gz: 'gz-gratis', corto: 'Gratis', nombre: 'Entrada libre', animal: null, i: null, req: 'Sin operar nada', rango: '',
    lema: 'La primera compuerta está abierta para todos.', ambiente: 'Desde aquí se ve toda la ciudad que falta por explorar.' },
  { id: 'cria', gz: 'gz-tigre', corto: 'Tigre', nombre: 'Tiburón Tigre', animal: 'cria', i: 0, req: 'Tu primera operación', rango: 'Hasta $9.999 en el mes',
    lema: 'Rayado y curioso: come casi de todo. Así empieza todo tiburón de la manada.', ambiente: 'Aguas claras y tranquilas, cerca de la superficie.' },
  { id: 'explorador', gz: 'gz-martillo', corto: 'Martillo', nombre: 'Tiburón Martillo', animal: 'explorador', i: 1, req: '$10.000 operados en el mes', rango: '$10.000 a $49.999',
    lema: 'Su cabeza en forma de martillo le deja ver casi 360°: ya detectas oportunidades.', ambiente: 'Desde su salón se alcanzan a ver los dos lados de la ciudad.' },
  { id: 'cazador', gz: 'gz-mako', corto: 'Mako', nombre: 'Tiburón Mako', animal: 'cazador', i: 2, req: '$50.000 operados en el mes', rango: '$50.000 a $149.999',
    lema: 'El tiburón más rápido del océano: pasa de 0 a 70 km/h en segundos.', ambiente: 'Aquí la ciudad pasa más rápido por el ventanal: nadie nada como él.' },
  { id: 'depredador', gz: 'gz-toro', corto: 'Toro', nombre: 'Tiburón Toro', animal: 'depredador', i: 3, req: '$150.000 operados en el mes', rango: '$150.000 a $299.999',
    lema: 'Macizo y agresivo: no le teme a nada, ni al agua dulce.', ambiente: 'A mitad de camino hacia lo más profundo de la ciudad.' },
  { id: 'gran_blanco', gz: 'gz-gran-blanco', corto: 'Gran Blanco', nombre: 'Gran Tiburón Blanco', animal: 'gran_blanco', i: 4, req: '$300.000 operados en el mes', rango: '$300.000 a $399.999',
    lema: 'El depredador más famoso del océano. Pocos llegan hasta aquí.', ambiente: 'El salón se queda en silencio cuando pasa por el ventanal.' },
  { id: 'ballena', gz: 'gz-ballena', corto: 'Ballena', nombre: 'Tiburón Ballena', animal: 'ballena', i: 5, req: '$400.000 operados en el mes', rango: '$400.000 a $499.999',
    lema: 'El pez más grande que existe hoy: un gigante que se mueve con calma.', ambiente: 'Aquí todo va más despacio, al ritmo de un gigante.' },
  { id: 'alfa', gz: 'gz-megalodon', corto: 'Megalodón', nombre: 'Megalodón', animal: 'alfa', i: 6, req: '$500.000 operados en el mes', rango: '$500.000 o más',
    lema: 'El tiburón más grande que ha existido. La cima de la manada.', ambiente: 'Lo más profundo de la ciudad. Aquí no llega casi nadie.' },
  { id: 'lab', gz: 'gz-laboratorio', corto: 'Laboratorio', nombre: 'Laboratorio Submarino', animal: 'cazador', i: null, req: 'En pruebas', rango: 'Fuera de la ruta de rangos',
    lema: 'Cada herramienta se prueba aquí antes de pasar a su tiburón.', ambiente: 'Lo que ves nadando es un modelo que todavía se está escaneando.' },
];
export const MINIMOS = [0, 10000, 50000, 150000, 300000, 400000, 500000];
const sec = () => document.querySelector('.tool-section[data-category="rangos"]');
const txt = (e, q) => { const x = e.querySelector(q); return x ? x.textContent.trim().replace(/\s+/g, ' ') : ''; };
// una herramienta por tarjeta; `abre` es la tarjeta DE VERDAD: abrirla desde el 3D es darle clic a ella (mismos candados de siempre)
export function leerHerramientas() {
  const S = sec(), out = []; if (!S) return out; const lab = [...S.querySelectorAll('.guarida-vista .guarida-tool[data-tool]')], norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const uno = (el, s, est, extra) => { const nombre = txt(el, 'h3'); let desc = [...el.children].filter(c => c.tagName === 'P' && !c.classList.contains('g-nota')).map(c => c.textContent.trim().replace(/\s+/g, ' ')).join(' '); if (/^Indicador XX/i.test(desc)) desc = ''; return { id: s + ':' + norm(nombre).replace(/[^a-z0-9]+/g, '-'), s, nombre, num: txt(el, '.tool-card-num'), desc, real: est, ...extra }; };
  for (const s of SECTORES) { if (s.id === 'lab') continue; const g = document.getElementById(s.gz); if (!g) continue;
    for (const el of g.querySelectorAll('.guarida-tool')) { if (el.classList.contains('guarida-lista')) out.push(uno(el, s.id, 'lista', { abre: el })); else if (el.classList.contains('guarida-prueba')) { const n = norm(txt(el, 'h3')), v = lab.find(x => norm(txt(x, 'h3')) === n); out.push(uno(el, s.id, 'pruebas', { abre: v || null })); } else out.push(uno(el, s.id, 'construir', { abre: null })); } }
  for (const el of lab) out.push(uno(el, 'lab', el.classList.contains('guarida-nofunciono') ? 'fallida' : el.classList.contains('guarida-lista') ? 'lista' : 'pruebas', { abre: el })); return out;
}
// Edificio de la foto que ocupa cada sector (0..1 desde arriba a la izquierda), tamaño de su zona de luz y acercamiento de su camara
const e = (x, y, rx, ry, cx, cy, z, lado) => ({ x, y, rx, ry, cx, cy, z, lado });
export const LUGARES = {
  ancho: {
    gratis: e(.097, .695, .075, .07, .22, .46, 1.75, 'ab'), cria: e(.243, .625, .065, .085, .27, .60, 2.7, 'ab'), explorador: e(.176, .405, .04, .24, .20, .47, 2.5, 'ar'),
    cazador: e(.346, .47, .03, .20, .36, .50, 2.7, 'ar'), depredador: e(.482, .42, .035, .26, .49, .50, 2.7, 'ar'), gran_blanco: e(.548, .665, .09, .13, .55, .66, 2.6, 'ab'),
    ballena: e(.925, .375, .10, .30, .86, .42, 2.0, 'iz'), alfa: e(.571, .24, .045, .32, .572, .36, 2.3, 'de'), lab: e(.81, .835, .15, .12, .80, .78, 2.1, 'ar'),
  },
  alto: {
    gratis: e(.17, .835, .22, .06, .30, .74, 1.5, 'de'), cria: e(.33, .675, .24, .10, .33, .66, 1.7, 'de'), explorador: e(.905, .60, .09, .12, .80, .56, 1.9, 'iz'),
    cazador: e(.145, .50, .07, .20, .22, .48, 1.9, 'de'), depredador: e(.73, .455, .07, .24, .70, .46, 1.9, 'iz'), gran_blanco: e(.32, .375, .05, .14, .34, .38, 2.0, 'iz'),
    ballena: e(.61, .425, .09, .06, .64, .40, 2.1, 'ar'), alfa: e(.40, .245, .07, .25, .40, .32, 1.7, 'de'), lab: e(.84, .81, .2, .08, .74, .76, 1.8, 'ab'),
  },
};
