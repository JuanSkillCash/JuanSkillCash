// Datos de la maqueta. Nombres, descripciones, rangos y requisitos: los que hoy muestra La Guarida (22-dic-2026).
// Lo SIMULADO (volumen del visitante, fechas, herramientas ya reclamadas) vive en `demo`.
export const SECTORES = [
  { id: 'gratis', corto: 'Gratis', nombre: 'Galería de entrada', animal: null, min: null, req: 'Sin operar nada', rango: '',
    lema: 'La primera compuerta está abierta para todos.', ambiente: 'Muelle de llegada. Desde aquí se ve toda la ciudad que falta por explorar.' },
  { id: 'cria', corto: 'Tigre', nombre: 'Tiburón Tigre', animal: 'cria', min: 0, req: 'Tu primera operación', rango: 'Hasta $9.999 en el mes',
    lema: 'Rayado y curioso: come casi de todo. Así empieza todo tiburón de la manada.', ambiente: 'Primera instalación: pequeña, clara y fácil de recorrer.' },
  { id: 'explorador', corto: 'Martillo', nombre: 'Tiburón Martillo', animal: 'explorador', min: 10000, req: '$10.000 operados en el mes', rango: '$10.000 a $49.999',
    lema: 'Su cabeza en forma de martillo le deja ver casi 360°: ya detectas oportunidades.', ambiente: 'Puente de observación ancho, con vista a los dos lados.' },
  { id: 'cazador', corto: 'Mako', nombre: 'Tiburón Mako', animal: 'cazador', min: 50000, req: '$50.000 operados en el mes', rango: '$50.000 a $149.999',
    lema: 'El tiburón más rápido del océano: pasa de 0 a 70 km/h en segundos.', ambiente: 'Torre de instrumentos, alta y afilada.' },
  { id: 'depredador', corto: 'Toro', nombre: 'Tiburón Toro', animal: 'depredador', min: 150000, req: '$150.000 operados en el mes', rango: '$150.000 a $299.999',
    lema: 'Macizo y agresivo: no le teme a nada, ni al agua dulce.', ambiente: 'Fortaleza de muros gruesos y vigas dobles.' },
  { id: 'gran_blanco', corto: 'Gran Blanco', nombre: 'Gran Tiburón Blanco', animal: 'gran_blanco', min: 300000, req: '$300.000 operados en el mes', rango: '$300.000 a $399.999',
    lema: 'El depredador más famoso del océano. Pocos llegan hasta aquí.', ambiente: 'Gran cúpula de cristal tallado.' },
  { id: 'ballena', corto: 'Ballena', nombre: 'Tiburón Ballena', animal: 'ballena', min: 400000, req: '$400.000 operados en el mes', rango: '$400.000 a $499.999',
    lema: 'El pez más grande que existe hoy: un gigante que se mueve con calma.', ambiente: 'Bóveda monumental sostenida por costillas de acero.' },
  { id: 'alfa', corto: 'Megalodón', nombre: 'Megalodón', animal: 'alfa', min: 500000, req: '$500.000 operados en el mes', rango: '$500.000 o más',
    lema: 'El tiburón más grande que ha existido. La cima de la manada.', ambiente: 'El corazón de la ciudad, detrás de una mandíbula de acero.' },
  { id: 'lab', corto: 'Laboratorio', nombre: 'Laboratorio Submarino', animal: null, min: null, req: 'Solo el equipo de SkillCash', rango: 'Fuera de la ruta de rangos',
    lema: 'Cada herramienta se prueba aquí antes de pasar a su tiburón.', ambiente: 'Muelle de pruebas, separado de la ruta principal.' },
];
// real: lista = terminada | sitio = seccion gratis que ya existe | pruebas = existe, en el Laboratorio | construir = solo la idea
const h = (id, s, nombre, real, desc, sirve) => ({ id, s, nombre, real, desc, sirve });
const RESERVA = 'Indicador en pruebas. Su descripción todavía no se ha publicado.';
export const HERRAMIENTAS = [
  h('gp', 'gratis', 'Gráfico Pro', 'lista', 'Gráfico de trading con varias monedas, exchanges, indicadores y dibujos.', 'Para analizar el precio sin pagar otra plataforma.'),
  h('lectura', 'gratis', 'Lectura del Mercado', 'construir', 'Dice en palabras si el mercado va para arriba o para abajo.', 'Para ubicarte rápido antes de mirar un gráfico.'),
  h('banco', 'gratis', 'El Banco', 'sitio', 'Portafolio, listados, perfil de riesgo y otras herramientas de inversión.', 'Para planear tu inversión. Ya es una sección gratis del sitio.'),
  h('caza', 'gratis', 'Zona de Caza', 'sitio', 'Calculadoras de futuros, rentabilidad y compras por partes.', 'Para sacar tus cuentas antes de operar. Ya es una sección gratis del sitio.'),
  h('olfato', 'cria', 'Olfato del Cazador', 'lista', 'Mapa del RSI de todo el mercado, en vivo.', 'Para ver qué monedas están sobrecompradas o sobrevendidas.'),
  h('panel', 'cria', 'Panel de La Guarida', 'lista', 'Tu propio tablero con las herramientas de La Guarida.', 'Para ver todo en una sola pantalla.'),
  h('bitacora', 'explorador', 'Bitácora del Cazador', 'lista', 'Registra tus operaciones o conéctalas desde Bitunix.', 'Para ver tus ganancias, tu porcentaje de aciertos y tu calendario.'),
  h('errores', 'explorador', 'Tus Errores', 'construir', 'Avisa si operas sin stop, por revancha o demasiado.', 'Para corregir hábitos. Irá dentro de la Bitácora.'),
  h('alertas', 'explorador', 'Alertas de Precio', 'construir', 'Avisos por Telegram cuando el precio llega a donde digas.', 'Para no estar pegado a la pantalla.'),
  h('brujula', 'cazador', 'Brújula del Océano', 'pruebas', 'La tendencia de todas las temporalidades de un vistazo.', 'Para saber si vas a favor o en contra de la tendencia.'),
  h('atrapado', 'cazador', 'Quién Está Atrapado', 'construir', 'Muestra si entra dinero nuevo y qué lado va perdiendo.', 'Para entender quién está bajo presión.'),
  h('fuerza', 'cazador', 'Fuerza de las Monedas', 'construir', 'Cuáles monedas están más fuertes y más débiles.', 'Para elegir en qué moneda fijarte.'),
  h('barreras', 'depredador', 'Barreras de Coral', 'pruebas', 'Pisos y techos del precio en cualquier moneda.', 'Para ubicar zonas donde el precio puede frenar.'),
  h('liqreales', 'depredador', 'Liquidaciones Reales', 'construir', 'Círculos sobre las velas donde liquidaron a la gente.', 'Para ver dónde hubo ventas o compras forzadas.'),
  h('ballenas', 'depredador', 'Ballenas del Mercado', 'construir', 'Qué tienen abierto los más grandes y dónde entraron.', 'Para saber de qué lado está el dinero grande.'),
  h('mapa', 'gran_blanco', 'Mapa de Liquidación', 'pruebas', 'Dónde se acumulan las liquidaciones.', 'Aquí quedará el mapa que gane la prueba.'),
  h('dinero', 'gran_blanco', 'Dinero Cerca del Precio', 'construir', 'Cuánto hay por liquidar a 2 %, 5 % y 10 % del precio.', 'Para comparar lo que hay arriba y abajo.'),
  h('vmc', 'gran_blanco', 'VMC', 'pruebas', RESERVA, ''),
  h('movimientos', 'gran_blanco', 'Movimientos de Ballenas', 'construir', 'Cuándo una ballena abre, aumenta o cierra.', 'Para seguir los cambios del dinero grande.'),
  h('ojo', 'ballena', 'Ojo del Depredador', 'pruebas', RESERVA, ''),
  h('matrix', 'ballena', 'Matrix', 'pruebas', RESERVA, ''),
  h('traders', 'ballena', 'Mejores Traders', 'construir', 'Quiénes ganan de forma constante, con sus resultados.', 'Para estudiarlos y seguirlos.'),
  h('vela', 'ballena', 'La Vela por Dentro', 'construir', 'Cuánto se compró y se vendió en cada precio.', 'Para ver qué pasó dentro de cada vela.'),
  h('mordida', 'alfa', 'Mordida Final', 'construir', 'El súper indicador máximo, con botón para abrir la operación en Bitunix.', 'La herramienta más completa de La Guarida.'),
  h('completa', 'alfa', 'Lectura Completa', 'construir', 'La Lectura del Mercado con todos los datos juntos.', 'Para tener una conclusión con todo a la vista.'),
  h('alertasb', 'alfa', 'Alertas de Ballenas', 'construir', 'Aviso cuando se mueve una ballena o hay una liquidación grande.', 'Para enterarte sin tener la página abierta.'),
  h('labind', 'lab', 'Indicadores', 'pruebas', 'Brújula, Barreras, Ojo, VMC y Matrix, en pruebas.', 'Aquí se decide si pasan a su tiburón.'),
  h('labmap', 'lab', 'Mapas de Liquidación', 'pruebas', 'Zonas de Carnada, Marea, Corrientes y Ecosonda.', 'Cuatro formas de ver lo mismo, para quedarnos con la mejor.'),
  h('labcmp', 'lab', 'Comparación de Mapas', 'pruebas', 'Los 4 mapas contra las liquidaciones reales.', 'Para saber cuál acierta más.'),
];
export const demo = () => ({ volumen: 7400, opero: true, futuro: false,
  mias: { gp: '2 dic', banco: '2 dic', caza: '2 dic', olfato: '5 dic', panel: '9 dic' } });
// Edificio de la foto que ocupa cada sector (0..1 desde arriba a la izquierda), tamaño de su zona de luz y acercamiento de su camara.
const e = (x, y, rx, ry, cx, cy, z, lado) => ({ x, y, rx, ry, cx, cy, z, lado });
export const LUGARES = {
  ancho: {
    gratis: e(.097, .695, .075, .07, .22, .46, 1.75, 'ab'), cria: e(.243, .625, .065, .085, .27, .60, 2.7, 'ab'), explorador: e(.176, .405, .04, .24, .20, .47, 2.5, 'ar'),
    cazador: e(.346, .47, .03, .20, .36, .50, 2.7, 'ar'), depredador: e(.482, .42, .035, .26, .49, .50, 2.7, 'ar'), gran_blanco: e(.548, .665, .09, .13, .55, .66, 2.6, 'ab'),
    ballena: e(.925, .375, .10, .30, .86, .42, 2.0, 'iz'), alfa: e(.571, .24, .045, .32, .572, .36, 2.3, 'de'), lab: e(.81, .835, .15, .12, .80, .78, 2.1, 'ab'),
  },
  alto: {
    gratis: e(.17, .835, .22, .06, .30, .74, 1.5, 'de'), cria: e(.33, .675, .24, .10, .33, .66, 1.7, 'de'), explorador: e(.905, .60, .09, .12, .80, .56, 1.9, 'iz'),
    cazador: e(.145, .50, .07, .20, .22, .48, 1.9, 'de'), depredador: e(.73, .455, .07, .24, .70, .46, 1.9, 'iz'), gran_blanco: e(.32, .375, .05, .14, .34, .38, 2.0, 'iz'),
    ballena: e(.61, .425, .09, .06, .64, .40, 2.1, 'ar'), alfa: e(.40, .245, .07, .25, .40, .32, 1.7, 'de'), lab: e(.84, .81, .2, .08, .74, .76, 1.8, 'ab'),
  },
};
