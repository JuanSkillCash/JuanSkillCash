// Modulo "core-02-buscador" de lo que antes era assets/js/app.js (lineas 1761-2421), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= BUSCADOR + FAVORITOS ========= */
const FAVORITES_STORAGE_KEY = 'skillcash_favorites_v1';

function loadFavorites(){
  try{
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch(err){ return []; }
}
function saveFavorites(list){
  try{ localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list)); } catch(err){ /* almacenamiento no disponible */ }
}
function isFavorite(tool){
  return loadFavorites().includes(tool);
}
function toggleFavorite(tool){
  let favs = loadFavorites();
  if(favs.includes(tool)) favs = favs.filter(t => t !== tool);
  else favs.push(tool);
  saveFavorites(favs);
  refreshAllStarIcons();
  renderFavoritesSection();
}
function refreshAllStarIcons(){
  document.querySelectorAll('.fav-star[data-tool]').forEach(star => {
    const active = isFavorite(star.dataset.tool);
    star.textContent = active ? '★' : '☆';
    star.classList.toggle('active', active);
    star.setAttribute('aria-label', active ? 'Quitar de favoritos' : 'Agregar a favoritos');
  });
}

function createFavStar(tool){
  const star = document.createElement('span');
  star.className = 'fav-star';
  star.dataset.tool = tool;
  const active = isFavorite(tool);
  star.textContent = active ? '★' : '☆';
  if(active) star.classList.add('active');
  star.setAttribute('role', 'button');
  star.setAttribute('tabindex', '0');
  star.setAttribute('aria-label', active ? 'Quitar de favoritos' : 'Agregar a favoritos');
  star.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(tool);
  });
  star.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){
      e.stopPropagation();
      e.preventDefault();
      toggleFavorite(tool);
    }
  });
  return star;
}

/* ---- inyectar estrellas en el sidebar y en las tarjetas de la cuadrícula ---- */
document.querySelectorAll('.sb-item[data-tool]').forEach(item => {
  item.appendChild(createFavStar(item.dataset.tool));
});
document.querySelectorAll('.tool-card[data-tool]').forEach(card => {
  const actions = document.createElement('div');
  actions.className = 'tool-card-actions';
  actions.appendChild(createFavStar(card.dataset.tool));
  card.appendChild(actions);
});
// cada indicador (dentro de la herramienta "Indicadores de Mercado") también se puede marcar
// como favorito por separado, con la misma estrellita — usa su propio id (ej. 'domall') como
// clave, que no choca con ningún data-tool porque son namespaces separados
document.querySelectorAll('.sb-item[data-indic-jump]').forEach(item => {
  item.appendChild(createFavStar(item.dataset.indicJump));
});
// indicadores que Juan sigue y revisa personalmente — insignia combinada: borde dorado
// giratorio + cinta "JUAN" + punto en vivo (sin estrella, para no confundirse con favoritos).
// Va en las cajitas de la guía de Panorama, NO en el menú lateral (ese queda normal)
const CURATED_INDICATORS = ['pisomercado', 'ciclosoporte', 'rsimensual', 'picycle', 'btcxau', 'domratio', 'domall', 'ethlogreg', 'ethvwap', 'total2', 'others', 'altfever', 'ma4y', 'ethvsalt'];
// descripcion corta (1 linea) de cada indicador para el Indice de Indicadores - ver renderIndicIndexList()
const INDIC_DESC = {
  whitepaper: 'El documento original de Satoshi Nakamoto, de 2008, donde se presentó Bitcoin por primera vez. Para quien quiera ir a la fuente en vez de quedarse con la versión de segunda mano.',
  halving: 'Cada 4 años (cada 210.000 bloques) la recompensa de minar un bloque se parte a la mitad, lo que reduce la nueva oferta de BTC. Históricamente, después de cada halving ha venido una subida fuerte de precio, aunque con meses de rezago.',
  btcmacro: 'Pone el precio de BTC al lado de las decisiones de la Fed y los datos económicos de EEUU, para ver si realmente se mueve junto con ellos. Útil para saber si BTC se está comportando como "oro digital" o más como un activo de riesgo tradicional.',
  pisomercado: 'El ritmo de fondo del mercado, pensado para no confundir un rebote de corto plazo con un verdadero cambio de tendencia. Ayuda a separar el ruido diario del movimiento real de fondo.',
  rsimensual: 'Qué tan sobrecomprado o sobrevendido está BTC, calculado mes a mes en vez de día a día. Al ser mensual, filtra el ruido de corto plazo y suele marcar mejor los extremos de ciclo.',
  ciclosoporte: 'El techo del ciclo alcista anterior, que en ciclos pasados ha terminado actuando como soporte una vez el precio lo vuelve a tocar desde arriba. Sirve como referencia de "piso" en la siguiente fase del mercado.',
  rainbow: 'Bandas de colores (del rojo al verde) que ubican el precio dentro de su tendencia histórica de largo plazo. Cuando el precio entra en las bandas rojas se ha asociado con zonas de euforia; en las azules/verdes, con zonas de oportunidad.',
  picycle: 'Un cruce entre dos medias móviles (111 y 350 días) que ha coincidido con los techos de los ciclos alcistas anteriores de Bitcoin con buena puntería histórica. No predice el futuro, pero es una señal de alerta que vale la pena vigilar cerca de máximos.',
  ma4y: 'La media móvil de 4 años, que suaviza por completo el ruido diario y muestra la tendencia de fondo real de Bitcoin. Al cubrir un ciclo completo de halving, ayuda a ver si el precio sigue por encima o por debajo de su propia tendencia de largo plazo.',
  ema200: 'La media móvil exponencial de 200 semanas, el soporte de largo plazo más vigilado de Bitcoin. En toda su historia, el precio casi nunca ha cerrado una semana por debajo de esta línea — cuando se acerca, suele generar atención de compradores de largo plazo.',
  treasuries: 'Cuánto BTC acumulan las empresas que lo guardan como parte de su tesorería (balance corporativo), con el ranking de las que más tienen. Es una forma de medir la adopción institucional real, no solo el discurso.',
  govtreasuries: 'Cuánto BTC tienen acumulado los gobiernos del mundo, ya sea por compra directa o por decomisos. Un monto grande "dormido" en manos de un gobierno puede convertirse en oferta repentina si deciden venderlo.',
  btcxau: 'El precio de Bitcoin medido en onzas de oro, en vez de en dólares. Sirve para ver si BTC le está ganando o perdiendo terreno al activo de refugio más tradicional, sin que la inflación del dólar distorsione la comparación.',
  btcaapl: 'Compara el desempeño de BTC contra el de una acción tradicional de referencia como Apple, en el mismo periodo de tiempo. Útil para ver si Bitcoin realmente le ha ganado a "quedarse en acciones" o si es más percepción que realidad.',
  btcreturns: 'Los retornos históricos de BTC, organizados mes a mes y año a año, para ver patrones estacionales (por ejemplo, si septiembre tiende a ser flojo). No es garantía de que se repita, pero da contexto antes de operar.',
  sthmvrv: 'Mide si los compradores recientes (semanas o meses, no años) están en ganancia o en pérdida en promedio sobre lo que pagaron. Cuando la mayoría está en pérdida profunda suele coincidir con capitulación; en ganancia extrema, con euforia de corto plazo.',
  treascb: 'El precio promedio al que compraron las instituciones que hoy tienen BTC en su balance — su "costo base" real. Sirve como un soporte psicológico: muchas instituciones no sueltan sus posiciones si el precio sigue por encima de lo que pagaron.',
  epochpl: 'Qué porcentaje de todas las monedas en circulación están en pérdida ahora mismo, comparado con el mismo punto de ciclos pasados. Un porcentaje alto suele coincidir con fondos de mercado; uno muy bajo, con euforia.',
  ethlogreg: 'Un canal de precio dibujado en escala logarítmica (no lineal), que ayuda a ubicar los extremos históricos de ETH sin que los movimientos antiguos se vean aplastados por los recientes. Útil para ver qué tan "caro" o "barato" está el precio dentro de su propia historia.',
  ethvwap: 'El precio promedio de ETH ponderado por volumen, calculado desde un punto de referencia clave (como un máximo o mínimo importante). Muestra a qué precio promedio se ha estado operando realmente desde ese punto, no solo dónde cerró el precio.',
  ethpmi: 'Pone el precio de ETH al lado del PMI manufacturero global, el indicador que mide si la actividad industrial del mundo está creciendo o contrayéndose. Sirve para ver si ETH reacciona a la economía real tanto como reacciona a las noticias cripto.',
  ethreturns: 'Los retornos históricos de ETH, mes a mes y año a año, para detectar patrones estacionales propios (distintos a los de BTC). Da contexto histórico antes de tomar una posición.',
  cbpremium: 'La diferencia entre el precio de BTC en Coinbase (más usado por inversionistas de EEUU) y en exchanges internacionales. Cuando Coinbase paga más, suele leerse como una señal de demanda institucional entrando desde EEUU.',
  longshort: 'Cuántos traders tienen posiciones apostando al alza (long) contra cuántos apuestan a la baja (short) en ese momento. Una proporción muy desbalanceada de un lado suele preceder una liquidación en cadena hacia el lado contrario.',
  optionsoi: 'Cuánto dinero hay abierto en contratos de opciones y en qué precios (strikes) se concentra. Los precios con mayor interés abierto suelen actuar como imanes o barreras para el precio cerca de su vencimiento.',
  delistradar: 'Qué monedas están siendo retiradas de los exchanges grandes, para enterarte antes de que te tome por sorpresa con fondos atrapados. Se revisa constantemente contra los anuncios oficiales de cada exchange.',
  newlistradar: 'Las monedas más recientes en listarse en los exchanges grandes, para detectar oportunidades (y riesgos) apenas se abren a trading. Un listado nuevo suele traer volatilidad fuerte en ambas direcciones.',
  fng: 'Qué tan extremo está el sentimiento del mercado hoy, en una escala de miedo extremo a codicia extrema. Los extremos (en cualquiera de los dos lados) históricamente han sido mejores momentos para actuar en contra de la multitud que para seguirla.',
  btctrends: 'Cuánta gente está buscando "Bitcoin" en Google ahora mismo, comparado con su propio promedio histórico. Picos de búsqueda suelen coincidir con el público general entrando tarde a un movimiento que ya lleva rato corriendo.',
  cryptobubbles: 'Todo el mercado cripto de un vistazo, donde el tamaño de cada burbuja representa su capitalización de mercado y el color su desempeño reciente. Rápido para ver qué está liderando el mercado hoy sin revisar moneda por moneda.',
  dxy: 'La fuerza del dólar estadounidense frente a una canasta de otras monedas fuertes. Cuando el dólar sube con fuerza, suele presionar a la baja a los activos de riesgo (incluido cripto), y viceversa.',
  pmius: 'Si la industria manufacturera de EEUU está creciendo o contrayéndose, medido con encuestas a gerentes de compra. Por debajo de 50 se considera contracción; por encima, expansión — un termómetro adelantado de la economía real.',
  payrolls: 'Cuántos empleos nuevos (fuera del sector agrícola) creó EEUU el mes pasado. Es uno de los datos que más mueve los mercados: sorpresas fuertes en cualquier dirección suelen generar volatilidad inmediata en cripto también.',
  unrate: 'El porcentaje de la fuerza laboral de EEUU que está sin empleo mientras lo busca activamente. Una tasa que sube rápido suele ser señal temprana de que la economía se está enfriando.',
  icsa: 'Las solicitudes nuevas de desempleo en EEUU, reportadas cada semana — un dato más rápido de reaccionar que el reporte mensual de empleo. Varias semanas seguidas al alza suelen anticipar un deterioro mayor en el mercado laboral.',
  cpi: 'La inflación oficial de EEUU, mostrada tanto general como "núcleo" (sin alimentos ni energía, que son más volátiles). Es uno de los datos que más mueve las expectativas de tasas de interés de la Fed.',
  cpiyoy: 'Cuánto ha subido el costo de vida en EEUU comparado con el mismo mes del año anterior. Es la forma más común de hablar de "la inflación" en las noticias.',
  pce: 'La medida de inflación que más vigila la Reserva Federal para decidir sobre las tasas de interés, incluso por encima del CPI. Suele moverse parecido al CPI pero con metodología distinta, así que a veces discrepan.',
  ppi: 'La inflación que pagan las empresas por sus insumos, antes de que ese costo (si se traslada) llegue al consumidor final. Sirve como un adelanto de hacia dónde podría ir el CPI en los meses siguientes.',
  fedfundsrate: 'La tasa de interés de referencia que fija la Reserva Federal, el dato individual que más mueve todos los mercados financieros del mundo. Tasas más altas suelen presionar a la baja a los activos de riesgo; tasas más bajas, al alza.',
  m2supply: 'Cuánto dinero en sentido amplio (efectivo, cuentas corrientes, ahorros, fondos de corto plazo) hay circulando en la economía de EEUU. Más M2 creciendo rápido suele ser un viento a favor para los activos de riesgo, incluido cripto.',
  vixindex: 'El "índice del miedo" de los mercados tradicionales, que mide la volatilidad esperada del S&P 500. Picos fuertes del VIX suelen coincidir con ventas de pánico en todos los mercados de riesgo, cripto incluido.',
  netliquidity: 'Una estimación de cuánto efectivo real tiene disponible el sistema financiero de EEUU para fluir hacia activos de riesgo (balance de la Fed menos cuentas del Tesoro y repos inversos). Cuando esta liquidez sube, históricamente ha coincidido con subidas en cripto y acciones.',
  gdpgrowth: 'Si la economía de EEUU está creciendo o encogiéndose, medido trimestre a trimestre. Dos trimestres seguidos en contracción es la definición técnica más común de recesión.',
  fedbalance: 'Cuántos activos (bonos, hipotecas) tiene acumulados la Reserva Federal en su balance. Cuando el balance crece, se está inyectando liquidez al sistema; cuando se reduce (quantitative tightening), se está retirando.',
  econcalendar: 'Las próximas publicaciones económicas importantes de EEUU y la Eurozona, con fecha y hora exacta, para saber qué dato viene y cuándo puede mover el mercado. Filtrado a los eventos que más suelen afectar a cripto.',
  domratio: 'Si el dinero dentro de cripto está rotando hacia ETH o hacia BTC en este momento, comparando sus dominancias. Suele usarse para detectar los cambios de "temporada" entre Bitcoin y el resto del mercado.',
  domall: 'Qué tan repartido está el mercado entre BTC, ETH y el resto de las monedas (un mapa de descompresión de dominancia). Cuando BTC y ETH pierden dominancia a la vez, suele ser señal de que el dinero se está esparciendo hacia altcoins.',
  dombtc: 'Qué porcentaje de toda la capitalización del mercado cripto representa Bitcoin. Cuando sube, el mercado suele estar en "temporada de Bitcoin"; cuando baja con fuerza, suele ser temporada de altcoins.',
  domusdt: 'Qué tanto dinero dentro de cripto está parqueado en stablecoins como USDT, en vez de en BTC, ETH u otras monedas. Un aumento fuerte puede significar que hay capital esperando a entrar (o que acaba de salir asustado).',
  ethbtc: 'Si ETH le está ganando o perdiendo terreno a Bitcoin, midiendo el precio de uno en términos del otro directamente. Es la forma más simple de ver cuál de los dos lidera el mercado en un periodo dado.',
  othersbtc: 'Cómo le va al resto de altcoins (sin contar BTC ni ETH) frente a Bitcoin. Sirve para ver si el apetito por riesgo dentro de cripto se está moviendo más allá de las dos monedas más grandes.',
  altfever: 'Qué tan caliente está la temporada de altcoins en este momento, combinando varias señales de rotación de capital. Entre más alto, más probable que el dinero esté saliendo de BTC/ETH hacia monedas más pequeñas y volátiles.',
  ethvsalt: 'Si ETH está caro o barato comparado con el resto de altcoins en este momento, no solo contra BTC. Ayuda a decidir si conviene rotar capital hacia ETH o hacia otras monedas más pequeñas.',
  total2: 'La capitalización de todo el mercado cripto, sin contar a Bitcoin — una forma de ver "el resto del mercado" como un solo bloque. Su media móvil de 200 ayuda a ver la tendencia de fondo de las altcoins en conjunto.',
  others: 'La capitalización del resto de altcoins, sin contar ni BTC ni ETH — el mercado "small-cap" de cripto como un solo bloque. Suele ser la parte más volátil del mercado, en ambas direcciones.',
  macroguia: 'Qué significa cada indicador macro cuando sube o cuando baja, con una tarjeta por indicador y un combinador para cruzar dos a la vez ("¿qué pasa si el dólar sube y la Fed baja tasas?"). Pensada para entender la relación entre estos datos antes de solo mirar el número.',
};
// descripcion cortita (4-5 palabras) para cuando la tarjeta esta cerrada - la de arriba
// (INDIC_DESC) se usa como la descripcion larga, al desplegar
const INDIC_SHORT = {
  whitepaper: 'El documento original de Satoshi',
  halving: 'Dónde vamos en el ciclo',
  btcmacro: 'BTC frente a la Fed',
  pisomercado: 'El ritmo de fondo real',
  rsimensual: 'Sobrecompra o sobreventa mensual',
  ciclosoporte: 'El techo de ayer, soporte hoy',
  rainbow: 'Bandas de precio por tendencia',
  picycle: 'El cruce que marca techos',
  ma4y: 'Tendencia de fondo, sin ruido',
  ema200: 'El soporte más vigilado de BTC',
  treasuries: 'BTC en balances corporativos',
  govtreasuries: 'BTC acumulado por gobiernos',
  btcxau: 'BTC medido en oro',
  btcaapl: 'BTC contra una acción real',
  btcreturns: 'Retornos históricos mes a mes',
  sthmvrv: 'Compradores recientes, ¿ganan o pierden?',
  treascb: 'Precio promedio institucional de BTC',
  epochpl: '% de supply en pérdida',
  ethlogreg: 'Canal logarítmico de precio',
  ethvwap: 'Precio promedio ponderado de ETH',
  ethpmi: 'ETH frente a manufactura global',
  ethreturns: 'Retornos históricos de ETH',
  cbpremium: 'Pista de demanda institucional',
  longshort: 'Alcistas contra bajistas, en vivo',
  optionsoi: 'Dinero abierto en opciones',
  delistradar: 'Monedas saliendo de exchanges',
  newlistradar: 'Las monedas más nuevas listadas',
  fng: 'Qué tan extremo está el sentimiento',
  btctrends: 'Búsquedas de Bitcoin en Google',
  cryptobubbles: 'Todo el mercado, de un vistazo',
  dxy: 'La fuerza del dólar',
  pmius: 'Industria de EEUU, ¿crece o no?',
  payrolls: 'Empleos nuevos del mes pasado',
  unrate: 'Porcentaje de gente sin empleo',
  icsa: 'Solicitudes de desempleo, semanales',
  cpi: 'Inflación oficial de EEUU',
  cpiyoy: 'Costo de vida, año contra año',
  pce: 'La inflación que vigila la Fed',
  ppi: 'Inflación que pagan las empresas',
  fedfundsrate: 'La tasa que mueve todo',
  m2supply: 'Dinero circulando en la economía',
  vixindex: 'El índice del miedo tradicional',
  netliquidity: 'Efectivo real disponible del sistema',
  gdpgrowth: 'La economía de EEUU, ¿crece?',
  fedbalance: 'Activos acumulados por la Fed',
  econcalendar: 'Qué publicación económica viene',
  domratio: 'Rotación de dinero ETH o BTC',
  domall: 'Qué tan repartido está el mercado',
  dombtc: '% del mercado que es Bitcoin',
  domusdt: 'Dinero parqueado en stablecoins',
  ethbtc: 'ETH, ¿gana o pierde terreno?',
  othersbtc: 'El resto de altcoins contra BTC',
  altfever: 'Qué tan caliente está la temporada',
  ethvsalt: 'ETH, ¿caro o barato hoy?',
  total2: 'Capitalización cripto sin Bitcoin',
  others: 'Capitalización sin BTC ni ETH',
  macroguia: 'Cómo leer y combinar lo macro',
};
// 2-3 etiquetas cortas por indicador, mismo espiritu que las de cryptobruj ("Gráficos",
// "Alertas", "Cualquier mercado") - categorizan de un vistazo sin repetir el titulo
const INDIC_TAGS = {
  whitepaper: ['Bitcoin', 'Lectura'],
  halving: ['Bitcoin', 'Ciclos', 'Historial'],
  btcmacro: ['Bitcoin', 'Macro'],
  pisomercado: ['Bitcoin', 'Tendencia'],
  rsimensual: ['Bitcoin', 'Momentum'],
  ciclosoporte: ['Bitcoin', 'Soporte/Resistencia'],
  rainbow: ['Bitcoin', 'Largo plazo'],
  picycle: ['Bitcoin', 'Techos de ciclo'],
  ma4y: ['Bitcoin', 'Tendencia', 'Largo plazo'],
  ema200: ['Bitcoin', 'Soporte/Resistencia'],
  treasuries: ['Bitcoin', 'Institucional'],
  govtreasuries: ['Bitcoin', 'Institucional'],
  btcxau: ['Bitcoin', 'Oro'],
  btcaapl: ['Bitcoin', 'Comparativa'],
  btcreturns: ['Bitcoin', 'Historial'],
  sthmvrv: ['Bitcoin', 'On-chain'],
  treascb: ['Bitcoin', 'Institucional'],
  epochpl: ['Bitcoin', 'On-chain', 'Ciclos'],
  ethlogreg: ['Ethereum', 'Largo plazo'],
  ethvwap: ['Ethereum', 'Precio'],
  ethpmi: ['Ethereum', 'Macro'],
  ethreturns: ['Ethereum', 'Historial'],
  cbpremium: ['Trading', 'Institucional'],
  longshort: ['Trading', 'Derivados'],
  optionsoi: ['Trading', 'Derivados'],
  delistradar: ['Trading', 'Alertas', 'Exchanges'],
  newlistradar: ['Trading', 'Alertas', 'Exchanges'],
  fng: ['Sentimiento'],
  btctrends: ['Sentimiento', 'Búsquedas'],
  cryptobubbles: ['Sentimiento', 'Mercado completo'],
  dxy: ['Macro', 'Dólar'],
  pmius: ['Macro', 'EEUU'],
  payrolls: ['Macro', 'Empleo', 'EEUU'],
  unrate: ['Macro', 'Empleo', 'EEUU'],
  icsa: ['Macro', 'Empleo', 'EEUU'],
  cpi: ['Macro', 'Inflación', 'EEUU'],
  cpiyoy: ['Macro', 'Inflación', 'EEUU'],
  pce: ['Macro', 'Inflación', 'EEUU'],
  ppi: ['Macro', 'Inflación', 'EEUU'],
  fedfundsrate: ['Macro', 'Tasas', 'Fed'],
  m2supply: ['Macro', 'Liquidez'],
  vixindex: ['Macro', 'Volatilidad'],
  netliquidity: ['Macro', 'Liquidez'],
  gdpgrowth: ['Macro', 'EEUU'],
  fedbalance: ['Macro', 'Fed'],
  econcalendar: ['Macro', 'Calendario', 'EEUU'],
  domratio: ['Dominancia', 'Rotación'],
  domall: ['Dominancia', 'Mercado completo'],
  dombtc: ['Dominancia', 'Bitcoin'],
  domusdt: ['Dominancia', 'Stablecoins'],
  ethbtc: ['Dominancia', 'Ethereum', 'Bitcoin'],
  othersbtc: ['Altcoins', 'Comparativa'],
  altfever: ['Altcoins', 'Sentimiento'],
  ethvsalt: ['Altcoins', 'Ethereum', 'Comparativa'],
  total2: ['Altcoins', 'Mercado completo'],
  others: ['Altcoins', 'Mercado completo'],
  macroguia: ['Macro', 'Guía', 'Combinador'],
};
// ---- Índice de Indicadores: lista generada a partir de INDIC_GROUPS (la misma fuente que ya
// maneja las pestañas) en vez de ~70 tarjetas escritas a mano - con tantas categorías ya no cabía
// como grilla de cajas grandes, y escribirlas a mano garantizaba que alguna quedara desactualizada
// (como pasó con la guía de Macro, que se registró en todos lados MENOS en esta lista). Los iconos
// se toman de la barra lateral (ya tiene uno por cada indicador) para no mantener un segundo mapa
// de icono por id a mano.
const INDIC_INDEX_CATEGORY_ORDER = [
  { group: 'bitcoin', label: '₿ BTC' },
  { group: 'ethereum', label: 'Ξ ETH' },
  { group: 'trading', label: '💹 Trading' },
  { group: 'sentimiento', label: 'Sentimiento' },
  { group: 'dominancia', label: 'Dominancia' },
  { group: 'altcoins', label: '🪙 Altcoins' },
  { group: 'onchain', label: '⛓️ On-Chain' },
  { group: 'macro', label: '🏛 Macro' },
];
function indicRowIconHtml(key, color){
  const svg = ICON_SVG[key] || ICON_SVG.target;
  return `<span class="indic-index-row-icon" style="box-shadow:inset 0 0 0 3px var(--bg2), inset 0 0 0 4px ${color}59"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></span>`;
}
function renderIndicIndexList(){
  const grid = document.getElementById('indicGuideGrid');
  if(!grid) return;
  const visibleGroups = INDIC_INDEX_CATEGORY_ORDER.filter(cat => (INDIC_GROUPS[cat.group] || []).length);
  const totalRows = 1 + visibleGroups.reduce((sum, cat) => sum + INDIC_GROUPS[cat.group].length, 0);
  let rowIndex = 0;
  const nextColor = () => indicDepthColor(totalRows > 1 ? rowIndex++ / (totalRows - 1) : (rowIndex++, 0));

  let html = `
    <div class="cat-hero-plate"><span class="hp-rv hp-rv-t1" aria-hidden="true"></span><span class="hp-rv hp-rv-t2" aria-hidden="true"></span><span class="hp-rv hp-rv-t3" aria-hidden="true"></span><span class="hp-rv hp-rv-t4" aria-hidden="true"></span><span class="hp-rv hp-rv-b1" aria-hidden="true"></span><span class="hp-rv hp-rv-b2" aria-hidden="true"></span><span class="hp-rv hp-rv-b3" aria-hidden="true"></span><span class="hp-rv hp-rv-b4" aria-hidden="true"></span><span class="hp-rv hp-rv-l2" aria-hidden="true"></span><span class="hp-rv hp-rv-r2" aria-hidden="true"></span>
    <div class="indic-index-banner">
      <div class="indic-index-banner-text">
        <div class="indic-index-banner-title">Sonar de Mercado</div>
      </div>
    </div>
    <p class="indic-index-caption">Haz clic en cualquiera de la lista para abrir su gráfico en vivo. Están agrupadas por categoría.</p>
    </div>
    <button type="button" class="indic-index-standalone" data-jump="predicciones">
      ${indicRowIconHtml('target', nextColor())}
      <span class="indic-index-card-title">Predicciones de Precio</span>
    </button>
  `;
  visibleGroups.forEach((cat) => {
    const items = INDIC_GROUPS[cat.group];
    const headerColor = indicDepthColor(totalRows > 1 ? rowIndex / (totalRows - 1) : 0);
    html += `<div class="glass-plate indic-index-plate indic-index-group-plate">
      <span class="mo-bolt mo-bolt-tl" aria-hidden="true"></span>
      <span class="mo-bolt mo-bolt-tr" aria-hidden="true"></span>
      <span class="mo-bolt mo-bolt-bl" aria-hidden="true"></span>
      <span class="mo-bolt mo-bolt-br" aria-hidden="true"></span>
      <div class="indic-index-header"><span class="indic-index-header-label" style="color:${headerColor}">${cat.label}</span><span class="indic-index-header-zone">${INDIC_DEPTH_ZONES[cat.group] || ''}</span></div>`;
    html += `<div class="indic-index-cards">`;
    items.forEach(it => {
      const key = INDIC_ICON_KEY[it.id] || 'target';
      const short = INDIC_SHORT[it.id] || '';
      const long = INDIC_DESC[it.id] || '';
      const tags = INDIC_TAGS[it.id] || [];
      html += `
        <div class="indic-index-card">
          <div class="indic-index-card-top">
            <button type="button" class="indic-index-card-main" data-jump="${it.id}">
              ${indicRowIconHtml(key, nextColor())}
              <span class="indic-index-card-text">
                <span class="indic-index-card-title">${it.label}</span>
                ${short ? `<span class="indic-index-card-short">${short}</span>` : ''}
              </span>
            </button>
            <button type="button" class="indic-index-card-chevron" aria-label="Ver más" aria-expanded="false">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>
          <div class="indic-index-card-detail">
            ${tags.length ? `<div class="indic-index-card-tags">${tags.map(t => `<span class="indic-index-card-tag">${t}</span>`).join('')}</div>` : ''}
            ${long ? `<p class="indic-index-card-long">${long}</p>` : ''}
            <button type="button" class="indic-index-card-cta" data-jump="${it.id}">Ver indicador →</button>
          </div>
        </div>
      `;
    });
    html += `</div></div>`;
  });
  grid.innerHTML = html;
  grid.querySelectorAll('[data-jump]').forEach(el => {
    el.addEventListener('click', () => jumpToIndicator(el.dataset.jump));
  });
  // el chevron NO salta al indicador - solo abre/cierra el detalle de SU tarjeta. Varias
  // tarjetas pueden quedar abiertas a la vez (no es un acordeon exclusivo); al volver a entrar
  // a esta pestaña se vuelve a llamar renderIndicIndexList() y arrancan todas cerradas otra vez.
  grid.querySelectorAll('.indic-index-card-chevron').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.indic-index-card');
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}
renderIndicIndexList();

/* ---- marcar en el menú lateral y en las pastillas de celular cuál herramienta está abierta ahora mismo ----
   ojo: el selector debe ser específico (no '[data-tool]' a secas) porque el .modal-overlay de cada
   herramienta también trae data-tool, y un click en su botón de cerrar burbujea hasta el overlay y
   volvería a marcar esa herramienta como activa justo después de cerrarla */
// extraída a función (22-nov-2026) para poder reusarla también desde el desplegable del botón
// "?" de la topbar (helpOpenGlossaryBtn y hermanos) - ese menú no tiene un elemento [data-tool]
// que el usuario "clickee" de verdad (son botones propios con onclick directo a
// openGlossaryModal/etc.), así que sin esto el resaltado del sidebar se quedaba pegado en
// "Guías" cuando Glosario/Errores/Manual se abrían desde ahí en vez de desde el sidebar.
function markSidebarToolActive(tool){
  document.querySelectorAll('.sb-item[data-tool]').forEach(item => {
    item.classList.toggle('active', item.dataset.tool === tool);
  });
  document.querySelectorAll('.cat-pill[data-tool]').forEach(pill => {
    const active = pill.dataset.tool === tool;
    pill.classList.toggle('active', active);
    if(active) pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
  document.querySelectorAll('[data-cat-home]').forEach(item => item.classList.remove('active'));
}
document.querySelectorAll('.sb-item[data-tool], .tool-card[data-tool]').forEach(el => {
  el.addEventListener('click', () => { markSidebarToolActive(el.dataset.tool); });
});

// "Panorama": vuelve a la portada de la categoría (grilla + intro) sin salir de ella —
// antes no había forma de regresar ahí una vez abrías una herramienta, solo saltar a otra
// herramienta o salir por completo con "Volver a categorías"
function showCategoryGrid(cat){
  closeAnyOpenToolInline();
  document.querySelectorAll('.sb-item[data-tool]').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.cat-pill[data-tool]').forEach(pill => pill.classList.remove('active'));
  document.querySelectorAll('[data-cat-home]').forEach(item => {
    item.classList.toggle('active', item.dataset.catHome === cat);
  });
  const grid = document.querySelector('.tool-section[data-category="' + cat + '"] .tool-grid');
  if(grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
// Aliados de Manada / Rango de Manada en el menu: hacen exactamente lo mismo que tocar su caja
// del inicio (candado de "proximamente", estado de rango, etc.)
document.querySelectorAll('[data-sb-open-card]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = document.querySelector('.cat-overview-card[data-category="' + btn.dataset.sbOpenCard + '"]');
    if(card) card.click();
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sbBackdrop').classList.remove('show');
  });
});
// ---- Guías: índice de tarjetas (#guiasIndexGrid) + un .guia-panel por artículo, ambos dentro
// de .tool-section[data-category="guias"] - solo uno visible a la vez. data-guia-jump en cada
// tarjeta del índice abre su guía; data-guia-back en cada guía vuelve al índice; data-guia-link
// son los enlaces cruzados DENTRO del texto de una guía hacia otra (ej. "ver apalancamiento").
// El primer caracter del id se pone en mayúscula para armar el id real del panel
// (data-guia-jump="spotFuturos" -> #guiaPanelSpotFuturos).
function showGuia(id){
  const section = document.querySelector('.tool-section[data-category="guias"]');
  if(!section) return;
  const grid = document.getElementById('guiasIndexGrid');
  if(grid) grid.style.display = 'none';
  section.querySelectorAll('.guia-panel').forEach(p => { p.style.display = 'none'; });
  const panel = document.getElementById('guiaPanel' + id.charAt(0).toUpperCase() + id.slice(1));
  if(panel){
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
function showGuiasIndex(){
  const section = document.querySelector('.tool-section[data-category="guias"]');
  if(!section) return;
  section.querySelectorAll('.guia-panel').forEach(p => { p.style.display = 'none'; });
  const grid = document.getElementById('guiasIndexGrid');
  if(grid) grid.style.display = '';
}
// delegados en document (no uno por elemento) porque el contenido de Guias llega "dormido" y
// todavia no existe cuando corre este codigo - ver hydrateLazySection
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-guia-jump], [data-guia-back], [data-guia-link]');
  if(!t) return;
  if(t.hasAttribute('data-guia-jump')) showGuia(t.dataset.guiaJump);
  else if(t.hasAttribute('data-guia-back')) showGuiasIndex();
  else showGuia(t.dataset.guiaLink);
});
// "Aliados" en Comunidad: ya no tiene tarjeta propia en el inicio (esa tarjeta ahora es
// "Inversión") - abre la categoria "partners" directo, sin depender de que exista una
// cat-overview-card para encontrar y simularle el clic (a diferencia de data-sb-open-card).
document.querySelectorAll('[data-sb-open-category]').forEach(btn => {
  btn.addEventListener('click', () => {
    showCategoryDetail(btn.dataset.sbOpenCategory);
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sbBackdrop').classList.remove('show');
  });
});
document.querySelectorAll('[data-cat-home]').forEach(btn => {
  btn.addEventListener('click', () => {
    // Juan (dic-2026): "estoy en La Guarida y voy a Mi Arrecife desde el menu y no sirve" - este
    // item ("Panorama"/"Dashboard" de cada categoria) asumia que YA estabas dentro de esa categoria
    // (solo bajaba a su cuadricula); desde el inicio u otra categoria no hacia nada. Ahora primero
    // abre la categoria si no es la que se esta viendo.
    const cat = btn.dataset.catHome;
    const viendo = categoryDetailView.style.display === 'block' && categoryDetailView.dataset.activeCategory === cat;
    if(!viendo) showCategoryDetail(cat);
    showCategoryGrid(cat);
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sbBackdrop').classList.remove('show');
  });
});
// Los 3 ítems de "Noticias" (Conferencias en Vivo / Calendario Económico / Noticias) son los
// únicos del menú lateral que SÍ necesitan abrir su categoría desde cero (no solo "ya estando
// adentro", como data-cat-home/showCategoryGrid asumen) porque ninguno tiene una cajita propia
// en "Tus Herramientas" - sin una cajita no hay un .cat-flip-outer con su click que llame a
// showCategoryDetail(), así que se llama directo aquí para cada uno.
[
  ['sbEventosYoutubeLink', 'eventos-youtube'],
  ['sbEventosCalendarioLink', 'eventos-calendario'],
  ['sbEventosNoticiasLink', 'eventos-noticias'],
].forEach(([id, cat]) => {
  document.getElementById(id).addEventListener('click', () => {
    showCategoryDetail(cat);
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sbBackdrop').classList.remove('show');
  });
});

/* ---- sección de favoritos, arriba de todo, debajo de la publicidad de Bitunix ---- */
function renderFavoritesSection(){
  // pedido de Juan: quitar la seccion de "Favoritos" de la pagina principal (la estrellita
  // para marcar favoritos en otros lados del sitio se deja tal cual, solo esta vitrina se quita)
  const section0 = document.getElementById('favoritesSection');
  if(section0) section0.innerHTML = '';
  return;
  const section = document.getElementById('favoritesSection');
  const favs = loadFavorites();
  if(favs.length === 0){ section.innerHTML = ''; return; }

  const grid = document.createElement('div');
  grid.className = 'tool-grid';

  favs.forEach(tool => {
    // un favorito puede ser una herramienta completa (.tool-card) o un indicador individual
    // (.indic-guide-card, dentro de la herramienta "Indicadores de Mercado") — cada uno tiene
    // su propia tarjeta de origen de la que se clonan ícono/título/texto
    const original = document.querySelector('.tool-card[data-tool="' + tool + '"]');
    const guideCard = original ? null : document.querySelector('.indic-guide-card[data-indic-jump="' + tool + '"]');
    const source = original || guideCard;
    if(!source) return;
    const icon = source.querySelector(original ? '.tool-icon' : '.indic-guide-icon');
    const title = source.querySelector(original ? 'h3' : '.indic-guide-card-title');
    const desc = source.querySelector(original ? 'p' : '.indic-guide-card-text');
    if(!icon || !title || !desc) return;

    const clone = document.createElement('button');
    clone.className = 'tool-card';
    clone.type = 'button';
    clone.innerHTML =
      '<div class="tool-icon">' + icon.innerHTML + '</div>' +
      '<h3>' + title.textContent + '</h3>' +
      '<p>' + desc.textContent + '</p>';
    const actions = document.createElement('div');
    actions.className = 'tool-card-actions';
    actions.appendChild(createFavStar(tool));
    clone.appendChild(actions);
    clone.addEventListener('click', () => {
      if(original) original.click();
      else { showCategoryDetail('indicadores'); jumpToIndicator(tool); }
    });
    grid.appendChild(clone);
  });

  const collapsed = loadFavCollapsed();
  grid.style.display = collapsed ? 'none' : '';
  section.innerHTML =
    '<div class="tool-section">' +
      '<div class="fav-collapse-row' + (collapsed ? ' collapsed' : '') + '" id="favCollapseRow">' +
        '<div class="tool-cat-label">⭐ Favoritos</div>' +
        '<span class="fav-collapse-chevron"></span>' +
      '</div>' +
    '</div>';
  section.querySelector('.tool-section').appendChild(grid);
  document.getElementById('favCollapseRow').addEventListener('click', () => {
    const row = document.getElementById('favCollapseRow');
    const nowCollapsed = !row.classList.contains('collapsed');
    row.classList.toggle('collapsed', nowCollapsed);
    grid.style.display = nowCollapsed ? 'none' : '';
    saveFavCollapsed(nowCollapsed);
  });
  applyIconSet();
}
const FAV_COLLAPSED_KEY = 'skillcash_favorites_collapsed_v1';
function loadFavCollapsed(){
  try{ return localStorage.getItem(FAV_COLLAPSED_KEY) === '1'; } catch(err){ return false; }
}
function saveFavCollapsed(collapsed){
  try{ localStorage.setItem(FAV_COLLAPSED_KEY, collapsed ? '1' : '0'); } catch(err){ /* almacenamiento no disponible */ }
}
renderFavoritesSection();

/* ---- buscador del sidebar ---- */
/* ---- categorías del sidebar plegables — clic en el título muestra/oculta sus herramientas.
   Mismo mecanismo para los dos niveles: .sb-cat-label (categorías de primer nivel, ej.
   "Indicadores de Mercado") y .indic-cat-label (sub-grupos dentro de Indicadores, ej. "₿ BTC") —
   #indicNavTitle es el único .indic-cat-label que NO es un sub-grupo plegable (es solo el título
   fijo del nav móvil de indicadores), así que se excluye ---- */
function wireCollapsibleLabel(label){
  label.addEventListener('click', () => {
    const collapsing = !label.classList.contains('collapsed');
    label.classList.toggle('collapsed', collapsing);
    const isSubLabel = label.classList.contains('indic-cat-label');
    if(isSubLabel){
      let sib = label.nextElementSibling;
      while(sib && !sib.classList.contains('sb-cat-label') && !sib.classList.contains('indic-cat-label')){
        sib.style.display = collapsing ? 'none' : '';
        sib = sib.nextElementSibling;
      }
    } else {
      const items = [];
      let sib = label.nextElementSibling;
      while(sib && !sib.classList.contains('sb-cat-label')){ items.push(sib); sib = sib.nextElementSibling; }
      setGroupItemsVisibility(items, !collapsing);
    }
    syncCatToggleAllState();
  });
}
document.querySelectorAll('.sb-cat-label').forEach(label => {
  if(label.classList.contains('sb-cat-label-static')) return; // Comunidad/Noticias: siempre abiertos, no se pliegan
  wireCollapsibleLabel(label); // empiezan desplegadas - el usuario las puede plegar a mano
});
document.querySelectorAll('.indic-cat-label').forEach(label => {
  if(label.id === 'indicNavTitle') return;
  wireCollapsibleLabel(label); // empiezan desplegadas - el usuario las puede plegar a mano
});

/* ---- recuadro fijo arriba del sidebar para expandir/contraer TODO el sidebar de una: las 7
   categorías principales (.sb-cat-label, ej. "Zona de Caza") y, dentro de Indicadores, sus
   sub-grupos (.indic-cat-label, ej. "₿ BTC") — tanto en el nav de escritorio como en el nav
   móvil de indicadores, sin importar cuál esté visible en ese momento ---- */
function setAllIndicCatLabelsCollapsed(collapsed){
  document.querySelectorAll('.sb-cat-label').forEach(label => {
    if(label.classList.contains('sb-cat-label-static')) return; // Comunidad/Noticias: nunca se pliegan, ni con "Contraer categorías"
    label.classList.toggle('collapsed', collapsed);
    const items = [];
    let sib = label.nextElementSibling;
    while(sib && !sib.classList.contains('sb-cat-label')){ items.push(sib); sib = sib.nextElementSibling; }
    setGroupItemsVisibility(items, !collapsed);
  });
  document.querySelectorAll('.indic-cat-label').forEach(label => {
    if(label.id === 'indicNavTitle') return;
    label.classList.toggle('collapsed', collapsed);
    let sib = label.nextElementSibling;
    while(sib && !sib.classList.contains('sb-cat-label') && !sib.classList.contains('indic-cat-label')){
      sib.style.display = collapsed ? 'none' : '';
      sib = sib.nextElementSibling;
    }
  });
}
const sbCatToggleAll = document.getElementById('sbCatToggleAll');
let allIndicCatsExpanded = true; // todas las categorías empiezan desplegadas
function syncCatToggleAllState(){
  sbCatToggleAll.classList.toggle('all-expanded', allIndicCatsExpanded);
  const label = allIndicCatsExpanded ? 'Contraer categorías' : 'Expandir categorías';
  sbCatToggleAll.title = label;
  sbCatToggleAll.setAttribute('aria-label', label);
}
sbCatToggleAll.addEventListener('click', () => {
  allIndicCatsExpanded = !allIndicCatsExpanded;
  setAllIndicCatLabelsCollapsed(!allIndicCatsExpanded);
  syncCatToggleAllState();
});
syncCatToggleAllState();

const sbSearchInput = document.getElementById('sbSearchInput');
sbSearchInput.addEventListener('input', () => {
  const query = sbSearchInput.value.trim().toLowerCase();
  const nav = document.getElementById('sidebar').classList.contains('indic-active')
    ? document.querySelector('.indic-mobile-nav')
    : document.querySelector('.sb-nav');
  let currentLabel = null;
  let currentCollapsed = false;
  let labelHasVisibleItem = false;
  let currentSubLabel = null;
  let currentSubCollapsed = false;
  let subLabelHasVisibleItem = false;

  Array.from(nav.children).forEach(el => {
    if(el.classList.contains('sb-cat-label')){
      if(currentSubLabel) currentSubLabel.style.display = subLabelHasVisibleItem ? '' : 'none';
      currentSubLabel = null;
      if(currentLabel) currentLabel.style.display = labelHasVisibleItem ? '' : 'none';
      currentLabel = el;
      currentCollapsed = el.classList.contains('collapsed');
      labelHasVisibleItem = false;
    } else if(el.classList.contains('indic-cat-label')){
      // sub-encabezado dentro de Indicadores (ej. "₿ BTC") — se oculta/muestra según si alguno
      // de los items que le siguen coincide con la búsqueda. #indicNavTitle es el título fijo
      // del nav móvil, no un sub-grupo plegable de verdad, así que nunca cuenta como plegado
      if(currentSubLabel) currentSubLabel.style.display = subLabelHasVisibleItem ? '' : 'none';
      currentSubLabel = el;
      currentSubCollapsed = el.id !== 'indicNavTitle' && el.classList.contains('collapsed');
      subLabelHasVisibleItem = false;
    } else if(el.classList.contains('sb-item')){
      const label = el.querySelector('.sb-item-label');
      const text = label ? label.textContent.toLowerCase() : '';
      const match = query === '' || text.includes(query);
      // si la categoría (o el sub-grupo) está plegada y no hay búsqueda activa, se queda oculto
      const shouldShow = match && !(currentCollapsed && query === '') && !(currentSubCollapsed && query === '');
      el.style.display = shouldShow ? '' : 'none';
      if(shouldShow){ labelHasVisibleItem = true; subLabelHasVisibleItem = true; }
    }
  });
  if(currentSubLabel) currentSubLabel.style.display = subLabelHasVisibleItem ? '' : 'none';
  if(currentLabel) currentLabel.style.display = labelHasVisibleItem ? '' : 'none';
});

