/* Cloudflare Worker: calendario económico PROPIO de SkillCash (reemplaza el iframe de
 * sslecal2.investing.com y el componente <tv-economic-calendar> de TradingView).
 *
 * REDISEÑO DE FUENTES (14-nov-2026) - verificado en navegador, no re-investigar:
 *
 * TradingView (la fuente principal de la primera versión de este Worker) quedó DESCARTADA.
 * Causa confirmada del error 403: el endpoint `economic-calendar.tradingview.com/events` tiene
 * una lista blanca por la cabecera `Origin` - solo acepta peticiones que digan venir de su
 * propia página (tradingview.com). No es bloqueo por IP de Cloudflare ni límite de peticiones.
 * Usarlo exigiría fingir esa cabecera (simular que la petición viene de su propio sitio cuando
 * no es así) - decisión explícita de Juan: NO hacerlo.
 *
 * Arquitectura nueva, 3 fuentes combinadas:
 *
 * A) Forex Factory (horario/importancia/previsión/anterior) - GET
 *    https://nfs.faireconomy.media/ff_calendar_thisweek.json . Solo trae la semana en curso y
 *    NUNCA trae el dato "actual". Responde 429 seguido si se le pide en cada visita (límite por
 *    las IPs compartidas de Cloudflare).
 *
 *    CAMBIO 17-nov-2026: Forex Factory empezó a devolver 429 de forma SOSTENIDA a las IPs de
 *    Cloudflare Workers (confirmado en vivo con Juan - "el calendario no sirve" + diagnóstico con
 *    ?debug=1&forzar=1 más abajo) - no por tráfico nuestro (una petición cada 30 min, nunca había
 *    sido el problema), sino porque ese rango de IPs se comparte entre miles de clientes de
 *    Cloudflare. El refresco se movió a GitHub Actions (scripts/update_economic_calendar_ff.py,
 *    corre cada 30 min desde un rango de IPs totalmente distinto) que deja el resultado en
 *    Supabase (tabla economic_calendar_ff_cache, lectura pública, ver
 *    scripts/sql/create_economic_calendar_ff_cache.sql). Este Worker ahora lee PRIMERO de ahí
 *    (leerFFDesdeSupabase) y solo si eso falla cae al camino viejo: KV (que el Cron Trigger de
 *    abajo sigue refrescando como respaldo) o, si el KV también está vacío, un fetch directo.
 *
 * B) Nasdaq (dato "actual" + consenso, de TODOS los países) - GET
 *    https://api.nasdaq.com/api/calendar/economicevents?date=YYYY-MM-DD . Sin llave, sin
 *    cabecera Origin (confirmado abriendo la URL directo en el navegador) - por eso NO se le
 *    manda Origin/Referer fingido, solo un User-Agent descriptivo normal.
 *    Rarezas verificadas (OJO si algo no cuadra en el futuro):
 *      - El parámetro `date` viene DESFASADO 1 día: pedir date=D+1 para los eventos del día D.
 *      - El campo `gmt` de cada fila en realidad está en hora de Nueva York, no en GMT de verdad.
 *      - `country` viene en texto largo ("United States", "Euro Zone", "Germany"...), no en código.
 *      - Puede haber 2 filas con el mismo nombre de evento sin distinguir m/m de y/y (ej. 2 filas
 *        "PPI") - se desambigua comparando magnitud contra el forecast/previous de Forex Factory.
 *      - No trae importancia (esa sigue viniendo de Forex Factory).
 *
 * C) FRED (respaldo oficial, solo EE.UU., opcional) - GET
 *    https://api.stlouisfed.org/fred/series/observations?series_id=<ID>&api_key=<KEY>&file_type=json
 *    Necesita el secreto `FRED_API_KEY` configurado en el Worker (Settings → Variables and
 *    Secrets). Si no está configurado, este Worker simplemente no intenta FRED - Nasdaq ya cubre
 *    la mayoría de los casos. Solo se usa cuando Nasdaq no trajo el dato, y solo después de pasado
 *    el tiempo de publicación típico medido para cada serie (ver FRED_MAP) - así nunca se muestra
 *    por error el dato del mes/trimestre ANTERIOR como si fuera el actual recién publicado.
 *
 * Descartadas (verificado, no reinvestigar): Trading Economics (cuenta de invitado discontinuada),
 * y Europa entera (22-dic-2026, pedido de Juan: el calendario es SOLO de EE.UU.).
 *
 * Caché en 2 capas igual que antes: Cache API (caches.default) por petición completa, con TTL
 * de 60s si hay algún evento de importancia alta dentro de [0, 30min] después de su hora sin
 * dato "actual" todavía (para no tardar en mostrarlo apenas se publique), 15 min el resto del
 * tiempo; y KV (binding CALENDARIO_KV) para la copia semanal de Forex Factory que mantiene el
 * Cron Trigger.
 */

const CACHE_VERSION = '5'; // ver comentario en fetch()
const CACHE_SECONDS_DEFAULT = 900;
const BROWSER_MAX_AGE = 60; // el navegador nunca guarda más de 1 min (la página pide cada minuto)
const CACHE_SECONDS_NEAR_EVENT = 60;
const NEAR_EVENT_WINDOW_MS = 30 * 60 * 1000; // [hora del evento, hora del evento + 30 min]
// 9-dic-2026 (Juan: "que a la hora pactada empiece a buscar el dato hasta que lo obtenga"): los
// eventos CON previsión (datos, no discursos) se siguen buscando cada minuto hasta 6 h después
const NEAR_EVENT_WINDOW_DATOS_MS = 6 * 60 * 60 * 1000;
const MAX_RANGE_DAYS = 31;
const FETCH_TIMEOUT_MS = 8000;
const FF_KV_KEY = 'ff_cache_semana';
const FF_STALE_AFTER_MS = 70 * 60 * 1000; // el cron corre cada 30 min - más de 70 min sin refrescar = algo falló
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// 22-dic-2026 (Juan): SOLO Estados Unidos. Europa se quitó del todo: ni se muestra ni se guarda
// (Supabase, KV y las copias de Nasdaq guardan únicamente filas de EE.UU.).
const COUNTRY_WHITELIST = ['US'];
const PAIS_A_DIVISA_FF = { US: 'USD' };
const soloEEUU = (filasNasdaq) => (filasNasdaq || []).filter((f) => String(f.country || '').trim().toLowerCase() === 'united states');

const FF_URL = 'https://nfs.faireconomy.media/ff_calendar_thisweek.json';
// llave publica (anon/publishable) de Supabase - la misma que ya viaja a cada navegador dentro
// de index.html (SUPABASE_KEY ahi), segura de tener aca: la tabla solo permite lectura publica,
// nunca escritura, via RLS (ver scripts/sql/create_economic_calendar_ff_cache.sql)
const SUPABASE_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz';
const FF_SUPABASE_TABLE = 'economic_calendar_ff_cache';
const NASDAQ_URL = 'https://api.nasdaq.com/api/calendar/economicevents';
const FRED_URL = 'https://api.stlouisfed.org/fred/series/observations';

// ===== Traducción al español de los títulos de eventos (reescrita 4-dic-2026) =====
// Juan: "me sale en inglés, ¿podemos poner la información en español?". La versión anterior
// buscaba SUBCADENAS en una lista de 20 frases (y por eso "German Prelim CPI m/m" salía "IPC m/m"
// perdiendo el país, y "Core CPI Flash Estimate y/y" salía "IPC subyacente m/m" - con el periodo
// equivocado). Ahora el título se desarma en partes: país (German/French/...), etapa (Flash/
// Prelim/Final/Revised), periodo (m/m, y/y, q/q) y el indicador en sí, y se arma de nuevo en
// español. Sirve igual para los títulos de Forex Factory y para los nombres de Nasdaq (que se
// usan para la semana siguiente). Si el indicador no está en el diccionario se deja en inglés
// (mejor eso que una traducción inventada) - para agregar uno, solo añadirlo a INDICADORES_ES.
const PAISES_PREFIJO_ES = [
  [/^(us|u\.s\.)\s+/i, 'EE.UU.'],
];
const ETAPAS_ES = [
  [/\bprelim(inary)?\s+flash\b/i, 'preliminar'], [/\bflash estimate\b/i, 'preliminar'],
  [/\bflash\b/i, 'preliminar'], [/\bprelim(inary)?\b/i, 'preliminar'], [/\badvance\b/i, 'adelantado'],
  [/\bfinal\b/i, 'final'], [/\brevised\b/i, 'revisado'],
];
const PERIODOS_ES = [[/\s+m\/m$/i, 'm/m'], [/\s+y\/y$/i, 'a/a'], [/\s+q\/q$/i, 't/t'], [/\s+3m\/3m$/i, '3m/3m'], [/\s+q\/q annualized$/i, 't/t anualizado']];
// indicador (minúsculas, ya sin país/etapa/periodo) -> español. Incluye los nombres de Forex
// Factory y los de Nasdaq para el mismo indicador.
const INDICADORES_ES = {
  'cpi': 'IPC', 'core cpi': 'IPC subyacente', 'hicp': 'IPCA', 'cpi, n.s.a': 'IPC (sin ajuste estacional)',
  'hicp ex energy & food': 'IPCA sin energía ni alimentos', 'hicp ex energy and food': 'IPCA sin energía ni alimentos',
  'inflation rate': 'Inflación', 'core inflation rate': 'Inflación subyacente',
  'ppi': 'IPP', 'core ppi': 'IPP subyacente', 'import prices': 'Precios de importación', 'import price index': 'Precios de importación',
  'export prices': 'Precios de exportación', 'wpi': 'Precios mayoristas',
  'pce price index': 'Índice de precios PCE', 'core pce price index': 'Índice de precios PCE subyacente',
  'gdp': 'PIB', 'gdp growth rate': 'PIB', 'gdp price index': 'Índice de precios del PIB', 'gdp annualized': 'PIB anualizado',
  'retail sales': 'Ventas minoristas', 'core retail sales': 'Ventas minoristas subyacentes',
  'non-farm employment change': 'Nóminas no agrícolas', 'nonfarm payrolls': 'Nóminas no agrícolas',
  'private nonfarm payrolls': 'Nóminas privadas no agrícolas', 'government payrolls': 'Nóminas del gobierno', 'manufacturing payrolls': 'Nóminas manufactureras',
  'adp non-farm employment change': 'Empleo privado ADP', 'adp nonfarm employment change': 'Empleo privado ADP',
  'adp weekly employment change': 'Empleo privado ADP semanal', 'adp employment change weekly': 'Empleo privado ADP semanal',
  'unemployment rate': 'Tasa de desempleo', 'monthly unemployment rate': 'Tasa de desempleo mensual', 'u6 unemployment rate': 'Tasa de desempleo U6',
  'unemployment change': 'Variación del desempleo', 'unemployment claims': 'Solicitudes de subsidio por desempleo',
  'initial jobless claims': 'Solicitudes de subsidio por desempleo', 'continuing jobless claims': 'Solicitudes continuas de subsidio por desempleo',
  'jobless claims 4-week avg.': 'Solicitudes de subsidio (promedio 4 semanas)',
  'average hourly earnings': 'Salario promedio por hora', 'average weekly hours': 'Horas semanales promedio', 'participation rate': 'Tasa de participación laboral',
  'employment cost index': 'Índice de costo laboral', 'unit labor costs': 'Costos laborales unitarios', 'nonfarm productivity': 'Productividad no agrícola',
  'challenger job cuts': 'Despidos Challenger', 'jolts job openings': 'Vacantes de empleo JOLTS',
  'ism manufacturing pmi': 'PMI manufacturero ISM', 'ism manufacturing prices': 'Precios manufactureros ISM',
  'ism manufacturing employment': 'Empleo manufacturero ISM', 'ism manufacturing new orders index': 'Nuevos pedidos manufactureros ISM',
  'ism services pmi': 'PMI de servicios ISM', 'ism services prices': 'Precios de servicios ISM',
  'ism non-manufacturing pmi': 'PMI de servicios ISM', 'ism non-manufacturing prices': 'Precios de servicios ISM',
  'ism non-manufacturing employment': 'Empleo de servicios ISM', 'ism non-manufacturing new orders': 'Nuevos pedidos de servicios ISM',
  'ism non-manufacturing business activity': 'Actividad de servicios ISM',
  'manufacturing pmi': 'PMI manufacturero', 'services pmi': 'PMI de servicios', 'composite pmi': 'PMI compuesto', 'construction pmi': 'PMI de construcción',
  's&p global manufacturing pmi': 'PMI manufacturero S&P Global', 's&p global services pmi': 'PMI de servicios S&P Global', 's&p global composite pmi': 'PMI compuesto S&P Global',
  'chicago pmi': 'PMI de Chicago', 'philly fed manufacturing index': 'Índice manufacturero de la Fed de Filadelfia',
  'philadelphia fed manufacturing index': 'Índice manufacturero de la Fed de Filadelfia', 'empire state manufacturing index': 'Índice manufacturero Empire State (NY)',
  'ny empire state manufacturing index': 'Índice manufacturero Empire State (NY)', 'richmond manufacturing index': 'Índice manufacturero de Richmond',
  'dallas fed mfg business index': 'Índice manufacturero de la Fed de Dallas', 'dallas fed services revenues': 'Ingresos de servicios de la Fed de Dallas',
  'industrial production': 'Producción industrial', 'capacity utilization rate': 'Utilización de la capacidad instalada',
  'factory orders': 'Pedidos de fábrica', 'factory orders ex transportation': 'Pedidos de fábrica sin transporte',
  'durable goods orders': 'Pedidos de bienes duraderos', 'core durable goods orders': 'Pedidos de bienes duraderos subyacentes',
  'durables excluding defense': 'Bienes duraderos sin defensa', 'durables excluding transport': 'Bienes duraderos sin transporte',
  'business inventories': 'Inventarios empresariales', 'wholesale inventories': 'Inventarios mayoristas', 'construction spending': 'Gasto en construcción',
  'personal income': 'Ingresos personales', 'personal spending': 'Gasto personal', 'consumer credit': 'Crédito al consumo',
  'uom consumer sentiment': 'Confianza del consumidor (U. de Michigan)', 'michigan consumer sentiment': 'Confianza del consumidor (U. de Michigan)',
  'uom inflation expectations': 'Expectativas de inflación (U. de Michigan)', 'michigan 1-year inflation expectations': 'Expectativas de inflación a 1 año (U. de Michigan)',
  'michigan 5-year inflation expectations': 'Expectativas de inflación a 5 años (U. de Michigan)', 'michigan consumer expectations': 'Expectativas del consumidor (U. de Michigan)',
  'michigan current conditions': 'Condiciones actuales (U. de Michigan)', 'cb consumer confidence': 'Confianza del consumidor (Conference Board)',
  'consumer confidence': 'Confianza del consumidor', 'business confidence': 'Confianza empresarial', 'economic sentiment': 'Sentimiento económico',
  'rcm/tipp economic optimism': 'Optimismo económico RCM/TIPP', 'ibd/tipp economic optimism': 'Optimismo económico IBD/TIPP',
  'cleveland fed inflation expectations': 'Expectativas de inflación (Fed de Cleveland)', 'atlanta fed gdpnow': 'GDPNow de la Fed de Atlanta',
  'building permits': 'Permisos de construcción', 'housing starts': 'Inicios de viviendas', 'new home sales': 'Ventas de viviendas nuevas',
  'existing home sales': 'Ventas de viviendas usadas', 'pending home sales': 'Ventas de viviendas pendientes', 'nahb housing market index': 'Índice del mercado de vivienda NAHB',
  'hpi': 'Precios de la vivienda', 's&p/cs composite-20 hpi': 'Precios de la vivienda S&P/Case-Shiller 20',
  'crude oil inventories': 'Inventarios de petróleo crudo', 'cushing crude oil inventories': 'Inventarios de crudo en Cushing',
  'gasoline inventories': 'Inventarios de gasolina', 'natural gas storage': 'Almacenamiento de gas natural',
  'api weekly statistical bulletin': 'Inventarios de petróleo API', 'api weekly crude oil stock': 'Inventarios de petróleo API',
  'trade balance': 'Balanza comercial', 'goods trade balance': 'Balanza comercial de bienes', 'current account': 'Cuenta corriente',
  'federal budget balance': 'Balance presupuestario federal', 'gov budget balance': 'Balance presupuestario del gobierno', 'government budget balance': 'Balance presupuestario del gobierno',
  'tic long-term purchases': 'Compras de largo plazo TIC', 'total vehicle sales': 'Ventas totales de vehículos', 'omdia total vehicle sales': 'Ventas totales de vehículos',
  'federal funds rate': 'Decisión de tasas de la Fed', 'fomc statement': 'Comunicado del FOMC', 'fomc press conference': 'Rueda de prensa del FOMC',
  'fomc meeting minutes': 'Actas de la reunión del FOMC', 'fomc economic projections': 'Proyecciones económicas del FOMC', 'beige book': 'Libro Beige',
      'parliamentary election': 'Elecciones parlamentarias', 'general election': 'Elecciones generales', 'bank holiday': 'Feriado bancario',
  'car registration': 'Matriculación de autos', 'treasury currency report': 'Informe de divisas del Tesoro',
  'opec meeting': 'Reunión de la OPEP', 'fed interest rate decision': 'Decisión de tasas de la Fed',
  'employment change': 'Variación del empleo', 'exports': 'Exportaciones', 'imports': 'Importaciones',
  'nfib small business optimism': 'Optimismo de pequeñas empresas NFIB', 'real earnings': 'Ingresos reales',
  'ny fed 1-year consumer inflation expectations': 'Expectativas de inflación a 1 año (Fed de Nueva York)',
  'cb employment trends index': 'Tendencias de empleo (Conference Board)', 'wholesale trade sales': 'Ventas mayoristas', 'texas services sector outlook': 'Perspectivas de servicios de Texas',
};
// personas/cargos en "X Speaks" -> "Discurso de X"
const CARGOS_ES = [
  [/^fed chair(man)?\s+/i, 'del presidente de la Fed '], [/^fomc member\s+/i, 'del miembro del FOMC '],
  [/^treasury secretary\s+/i, 'del secretario del Tesoro '], [/^fed\s+/i, 'de la Fed: '], [/^president\s+/i, 'del presidente '],
];

function traduceEvento(tituloIngles) {
  const original = String(tituloIngles || '').replace(/\s+/g, ' ').trim();
  if (!original) return original;
  let t = original;

  // discursos
  const mHabla = t.match(/^(.*)\s+speaks$/i);
  if (mHabla) {
    let quien = mHabla[1];
    for (const [re, es] of CARGOS_ES) { if (re.test(quien)) { quien = quien.replace(re, es); return 'Discurso ' + quien.trim(); } }
    return 'Discurso: ' + quien;
  }
  // subastas de bonos/letras ("10-y Bond Auction", "3-Month Bill Auction")
  const mSub = t.match(/^(\d+)[-\s]?(y|year|month|week)s?\b.*\b(bond|note|bill)\b.*auction$/i);
  if (mSub) {
    const unidad = /^y/i.test(mSub[2]) ? 'años' : /^m/i.test(mSub[2]) ? 'meses' : 'semanas';
    return 'Subasta de deuda a ' + mSub[1] + ' ' + unidad;
  }

  let pais = null, etapa = null, periodo = null;
  for (const [re, es] of PERIODOS_ES) { if (re.test(t)) { periodo = es; t = t.replace(re, ''); break; } }
  for (const [re, es] of PAISES_PREFIJO_ES) { if (re.test(t)) { pais = es; t = t.replace(re, ''); break; } }
  for (const [re, es] of ETAPAS_ES) { if (re.test(t)) { etapa = es; t = t.replace(re, '').replace(/\s+/g, ' ').trim(); break; } }

  const clave = t.toLowerCase().trim();
  const base = INDICADORES_ES[clave];
  if (!base) return original; // indicador desconocido: mejor en inglés que inventado
  // "preliminar"/"m/m" van antes de cualquier paréntesis que ya traiga el indicador, ej.
  // "Confianza del consumidor preliminar (U. de Michigan)"
  let mods = '';
  if (etapa) mods += ' ' + etapa;
  if (periodo) mods += ' ' + periodo;
  const iPar = base.indexOf(' (');
  let out = iPar >= 0 ? base.slice(0, iPar) + mods + base.slice(iPar) : base + mods;
  if (pais) out += ' (' + pais + ')';
  return out;
}

// indicadores donde SUBIR es una mala señal - para estos se invierte el color verde/rojo
const INDICADORES_INVERTIDOS = ['unemployment', 'jobless claims', 'crude oil inventories', 'inventories'];

// --- alias Forex Factory -> nombre de evento en Nasdaq (match exacto, en minúsculas) ---
const ALIAS_FF_A_NASDAQ = {
  'cpi m/m': 'cpi',
  'core cpi m/m': 'core cpi',
  'ppi m/m': 'ppi',
  'core ppi m/m': 'core ppi',
  'unemployment claims': 'initial jobless claims',
  'existing home sales': 'existing home sales',
  'crude oil inventories': 'crude oil inventories',
  'retail sales m/m': 'retail sales',
  'core retail sales m/m': 'core retail sales',
  'non-farm employment change': 'nonfarm payrolls',
  'unemployment rate': 'unemployment rate',
  // agregados 19-nov-2026: encontrados con ?debug=1 (debug.nasdaq.<fecha>.nombres), comparando
  // los nombres REALES que manda Nasdaq esa semana contra los títulos de Forex Factory que se
  // quedaban en "Pendiente..." para siempre pese a ya tener prevision/anterior reales (el
  // síntoma que reportó Juan con "Philly Fed Manufacturing Index") - no son adivinados, se
  // verificaron contra datos reales de producción antes de agregarlos.
  'philly fed manufacturing index': 'philadelphia fed manufacturing index',
  'empire state manufacturing index': 'ny empire state manufacturing index',
  'building permits': 'building permits',
  'housing starts': 'housing starts',
  'capacity utilization rate': 'capacity utilization rate',
  'nahb housing market index': 'nahb housing market index',
  'industrial production m/m': 'industrial production',
  'business inventories m/m': 'business inventories',
  'import prices m/m': 'import price index',
  'adp weekly employment change': 'adp employment change weekly',
  'final core cpi y/y': 'core cpi',
  // 9-dic-2026: nombre real visto con ?debug=1 el día de la decisión (única fila con ese nombre)
  'federal funds rate': 'fed interest rate decision',
  // agregados 4-dic-2026: Juan reportó que casi toda la semana 30-nov/4-dic decía "Pendiente..."
  // (ISM, JOLTS, PMIs, ADP, Michigan...) aunque Nasdaq ya tenía el dato - estos títulos de Forex
  // Factory no estaban aquí. Sacados de los nombres REALES de Nasdaq de esa semana (?debug=1).
  'final manufacturing pmi': 's&p global manufacturing pmi',
  'flash manufacturing pmi': 's&p global manufacturing pmi',
  'final services pmi': 's&p global services pmi',
  'flash services pmi': 's&p global services pmi',
  'ism services pmi': 'ism non-manufacturing pmi',
  'ism services prices': 'ism non-manufacturing prices',
  'rcm/tipp economic optimism': 'ibd/tipp economic optimism',
  'api weekly statistical bulletin': 'api weekly crude oil stock',
  'adp non-farm employment change': 'adp nonfarm employment change',
  'challenger job cuts y/y': 'challenger job cuts',
  'prelim uom consumer sentiment': 'michigan consumer sentiment',
  'revised uom consumer sentiment': 'michigan consumer sentiment',
  'prelim uom inflation expectations': 'michigan 1-year inflation expectations',
  'revised uom inflation expectations': 'michigan 1-year inflation expectations',
  'omdia total vehicle sales': 'total vehicle sales',
  // NO agregados a propósito (mismo chequeo del 19-nov-2026) - Nasdaq trae MÁS DE UNA fila con
  // un nombre parecido para estos y no hay forma de saber cuál es la correcta sin adivinar (ej.
  // "Pending Home Sales" vs "Pending Home Sales Index" - ¿cuál es el % de cambio que manda FF?):
  // si alguno de estos sigue en "Pendiente..." después de este cambio, es resultado de NO haber
  // adivinado mal a propósito, no un descuido - "pending home sales m/m" (Pending Home Sales /
  // Pending Home Sales Index),
  // "tic long-term purchases" (TIC Net Long-Term Transactions / ...including Swaps).
  // "Cleveland Fed Inflation Expectations" ni siquiera aparece en
  // los nombres de Nasdaq esa semana - no es un alias faltante, Nasdaq simplemente no lo cubre.
};

// --- respaldo FRED: título FF (minúsculas) -> serie + cómo calcular el "actual" ---
// recien (22-dic-2026) = solo se acepta si FRED actualizó la serie DESPUÉS de la hora del evento (campo last_updated de
// la propia serie). Reemplaza la espera a ciegas de antes (15 a 140 min): el dato sale apenas FRED lo tiene (casi
// siempre 3 a 25 min) y nunca se muestra el del periodo anterior como si fuera el nuevo.
const FRED_MAP = {
  // mesAnterior (10-dic-2026): solo se acepta la observación si es la del MES ANTERIOR al anuncio
  // (el IPC de diciembre publica noviembre). Con ese candado ya no hace falta esperar 50 min por
  // miedo a mostrar el dato viejo: se prueba desde los 3 min. Ese día Nasdaq tardó >15 min en
  // poner el IPC y el calendario se quedaba en "Pendiente...".
  'cpi m/m': { serie: 'CPIAUCSL', calc: 'pctMoM', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'core cpi m/m': { serie: 'CPILFESL', calc: 'pctMoM', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'cpi y/y': { serie: 'CPIAUCNS', calc: 'pctYoY', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'core cpi y/y': { serie: 'CPILFENS', calc: 'pctYoY', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'ppi m/m': { serie: 'PPIFIS', calc: 'pctMoM', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'core ppi m/m': { serie: 'PPIFES', calc: 'pctMoM', latenciaMin: 3, decimales: 1, mesAnterior: true },
  'unemployment claims': { serie: 'ICSA', calc: 'ultimoEntreMilK', recien: true, decimales: 0 },
  'non-farm employment change': { serie: 'PAYEMS', calc: 'diferenciaK', recien: true, decimales: 0 },
  'unemployment rate': { serie: 'UNRATE', calc: 'ultimoDirectoPct', recien: true, decimales: 1 },
  'average hourly earnings m/m': { serie: 'CES0500000003', calc: 'pctMoM', recien: true, decimales: 1 },
  'retail sales m/m': { serie: 'RSAFS', calc: 'pctMoM', recien: true, decimales: 1 },
  'core retail sales m/m': { serie: 'RSFSXMV', calc: 'pctMoM', recien: true, decimales: 1 },
  'gdp growth rate q/q': { serie: 'A191RL1Q225SBEA', calc: 'ultimoDirectoPct', recien: true, decimales: 1 },
  'core pce price index m/m': { serie: 'PCEPILFE', calc: 'pctMoM', recien: true, decimales: 1 },
  'building permits': { serie: 'PERMIT', calc: 'ultimoEntreMilM', recien: true, decimales: 2 },
  'housing starts': { serie: 'HOUST', calc: 'ultimoEntreMilM', recien: true, decimales: 2 },
  'existing home sales': { serie: 'EXHOSLUSM495S', calc: 'ultimoEntreMillonM', recien: true, decimales: 2 },
  'jolts job openings': { serie: 'JTSJOL', calc: 'ultimoEntreMilM', recien: true, decimales: 2 },
  'industrial production m/m': { serie: 'INDPRO', calc: 'pctMoM', recien: true, decimales: 1 },
  // soloFechaPosterior (9-dic-2026): DFEDTARU es diaria y la tasa nueva rige desde el día SIGUIENTE
  // a la decisión - mientras FRED no tenga una observación posterior al día del anuncio, su último
  // valor es la tasa VIEJA y no se debe mostrar como si fuera el resultado.
  'federal funds rate': { serie: 'DFEDTARU', calc: 'ultimoDirectoPct', latenciaMin: 15, decimales: 2, soloFechaPosterior: true },
  // 22-dic-2026: lo que Forex Factory lista y Nasdaq ya no entrega. Cada serie se comparó con el "anterior" de Forex Factory.
  ...Object.fromEntries(['advance', 'prelim', 'final'].flatMap((e) => [
    [e + ' gdp q/q', { serie: 'A191RL1Q225SBEA', calc: 'ultimoDirectoPct', recien: true, decimales: 1 }],
    [e + ' gdp price index q/q', { serie: 'GDPCTPI', calc: 'pctAnual', recien: true, decimales: 1 }],
  ])),
  'pce price index m/m': { serie: 'PCEPI', calc: 'pctMoM', recien: true, decimales: 1 },
  'pce price index y/y': { serie: 'PCEPI', calc: 'pctYoY', recien: true, decimales: 1 },
  'core pce price index y/y': { serie: 'PCEPILFE', calc: 'pctYoY', recien: true, decimales: 1 },
  'personal income m/m': { serie: 'PI', calc: 'pctMoM', recien: true, decimales: 1 },
  'personal spending m/m': { serie: 'PCE', calc: 'pctMoM', recien: true, decimales: 1 },
  'durable goods orders m/m': { serie: 'DGORDER', calc: 'pctMoM', recien: true, decimales: 1 },
  'core durable goods orders m/m': { serie: 'ADXTNO', calc: 'pctMoM', recien: true, decimales: 1 },
  'factory orders m/m': { serie: 'AMTMNO', calc: 'pctMoM', recien: true, decimales: 1 },
  'new home sales': { serie: 'HSN1F', calc: 'ultimoK', recien: true, decimales: 0 },
  'construction spending m/m': { serie: 'TTLCONS', calc: 'pctMoM', recien: true, decimales: 1 },
  'business inventories m/m': { serie: 'BUSINV', calc: 'pctMoM', recien: true, decimales: 1 },
  'final wholesale inventories m/m': { serie: 'WHLSLRIMSA', calc: 'pctMoM', recien: true, decimales: 1 },
  'trade balance': { serie: 'BOPGSTB', calc: 'ultimoEntreMilB', recien: true, decimales: 1 },
  'goods trade balance': { serie: 'AITGCBS', calc: 'ultimoEntreMilB', recien: true, decimales: 1 },
  'current account': { serie: 'IEABC', calc: 'ultimoEntreMilB', recien: true, decimales: 0 },
  'federal budget balance': { serie: 'MTSDS133FMS', calc: 'ultimoEntreMilB', recien: true, decimales: 1 },
  'consumer credit m/m': { serie: 'TOTALSL', calc: 'diferenciaB', recien: true, decimales: 1 },
  'import prices m/m': { serie: 'IR', calc: 'pctMoM', recien: true, decimales: 1 },
  'capacity utilization rate': { serie: 'TCU', calc: 'ultimoDirectoPct', recien: true, decimales: 1 },
  'philly fed manufacturing index': { serie: 'GACDFSA066MSFRBPHI', calc: 'ultimoNumero', recien: true, decimales: 1 },
  'empire state manufacturing index': { serie: 'GACDISA066MSFRBNY', calc: 'ultimoNumero', recien: true, decimales: 1 },
  'hpi m/m': { serie: 'HPIPONM226S', calc: 'pctMoM', recien: true, decimales: 1 },
  's&p/cs composite-20 hpi y/y': { serie: 'SPCS20RNSA', calc: 'pctYoY', recien: true, decimales: 1 },
  'adp non-farm employment change': { serie: 'ADPMNUSNERSA', calc: 'diferenciaPersonasK', recien: true, decimales: 0 },
  'employment cost index q/q': { serie: 'ECIALLCIV', calc: 'pctMoM', recien: true, decimales: 1 },
  ...Object.fromEntries(['prelim', 'revised'].flatMap((e) => [
    [e + ' nonfarm productivity q/q', { serie: 'OPHNFB', calc: 'pctAnual', recien: true, decimales: 1 }],
    [e + ' unit labor costs q/q', { serie: 'ULCNFB', calc: 'pctAnual', recien: true, decimales: 1 }],
  ])),
};
// Sin equivalente en FRED (confirmado 14-nov-2026): ISM/S&P Global PMIs, CB Consumer Confidence,
// UoM Consumer Sentiment (FRED UMCSENT va atrasado meses), Crude Oil/Natural Gas Inventories (son
// de la EIA, no de FRED), ADP, discursos y subastas del Tesoro.


function esIndicadorInvertido(tituloIngles) {
  const t = String(tituloIngles || '').toLowerCase();
  return INDICADORES_INVERTIDOS.some((k) => t.includes(k));
}

function toNum(v) {
  if (v == null || v === '') return null;
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/,/g, ''));
  return Number.isNaN(n) ? null : n;
}

function formatValorFF(texto) {
  if (texto == null || texto === '') return null;
  return String(texto).replace('.', ',');
}

function formatNumero(n, decimales) {
  if (n == null || Number.isNaN(n)) return null;
  return n.toFixed(decimales).replace('.', ',');
}

function calculaTendencia(actualNum, previsionNum, invertido) {
  if (actualNum == null || previsionNum == null || actualNum === previsionNum) return 'neutral';
  const subio = actualNum > previsionNum;
  const esBueno = invertido ? !subio : subio;
  return esBueno ? 'bueno' : 'malo';
}

function calculaDireccion(actualNum, previsionNum) {
  if (actualNum == null || previsionNum == null) return null;
  if (actualNum > previsionNum) return 'arriba';
  if (actualNum < previsionNum) return 'abajo';
  return null;
}

function hashCorto(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; }
  return (h >>> 0).toString(36);
}

function fetchConTimeout(url, opts, ms) {
  const signal = AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined;
  return fetch(url, { ...opts, signal });
}

// fecha YYYY-MM-DD de un instante, en una zona horaria dada
function fechaEnZona(fechaUTC, zona) {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: zona, year: 'numeric', month: '2-digit', day: '2-digit' });
  return fmt.format(new Date(fechaUTC));
}

function sumaDias(fechaStr, dias) {
  const [y, m, d] = fechaStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + dias);
  return dt.toISOString().slice(0, 10);
}

// ===== Forex Factory vía Supabase (ver comentario grande al inicio del archivo) =====
// Lee la fila unica (id=1) que scripts/update_economic_calendar_ff.py mantiene al dia desde
// GitHub Actions. Devuelve null si la tabla todavia no existe (Juan no ha corrido el SQL) o si
// Supabase no responde - el llamador cae al camino viejo (KV) en ese caso, nunca lanza.
async function leerFFDesdeSupabase(env) {
  try {
    const url = `${SUPABASE_URL}/rest/v1/${FF_SUPABASE_TABLE}?id=eq.1&select=eventos,actualizado`;
    const resp = await fetchConTimeout(url, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    }, FETCH_TIMEOUT_MS);
    if (!resp.ok) return null;
    const filas = await resp.json();
    const fila = Array.isArray(filas) ? filas[0] : null;
    if (!fila || !Array.isArray(fila.eventos)) return null;
    return { eventos: fila.eventos, actualizado: fila.actualizado };
  } catch (err) {
    return null;
  }
}

// ===== Forex Factory (horario/importancia/previsión/anterior - la base de cada evento) =====
// Forma real de un item (verificada): { title, country:"USD", date:"2026-11-10T08:30:00-05:00",
// impact:"High", forecast:"0.2%", previous:"0.3%" }. country YA es el código de divisa, no el país.
// Respaldo directo (ver leerFFDesdeSupabase, que es ahora la fuente principal).
async function obtenerDeForexFactory() {
  const resp = await fetchConTimeout(FF_URL, { headers: { 'User-Agent': UA } }, FETCH_TIMEOUT_MS);
  if (!resp.ok) throw new Error('Forex Factory respondió ' + resp.status);
  const items = await resp.json();
  const impactMap = { Low: 1, Medium: 2, High: 3 };
  return (Array.isArray(items) ? items : []).filter((it) => it.country === 'USD').map((it) => {
    const esFeriado = it.impact === 'Holiday';
    const previsionNum = toNum(String(it.forecast || '').replace(/[%KMB]/gi, ''));
    const anteriorNum = toNum(String(it.previous || '').replace(/[%KMB]/gi, ''));
    return {
      id: 'ff-' + hashCorto(it.title + '|' + it.date),
      fechaUTC: new Date(it.date).toISOString(),
      divisa: it.country || '',
      pais: it.country || '',
      importancia: esFeriado ? 1 : (impactMap[it.impact] || 1),
      evento: it.title,
      eventoES: traduceEvento(it.title),
      actual: null,
      prevision: formatValorFF(it.forecast),
      anterior: formatValorFF(it.previous),
      actualNum: null,
      previsionNum,
      anteriorNum,
      tendencia: 'neutral',
      direccion: null,
      unidad: '',
      escala: '',
      fuente: 'Forex Factory',
      fuenteActual: null,
      consenso: null,
      esFeriado,
    };
  });
}

async function refrescaCacheFF(env) {
  const eventos = await obtenerDeForexFactory();
  if (env.CALENDARIO_KV) {
    await env.CALENDARIO_KV.put(FF_KV_KEY, JSON.stringify({ eventos, actualizado: new Date().toISOString() }));
  }
  return eventos;
}

// ===== Nasdaq (dato "actual" + consenso) =====
// OJO: el parámetro `date` viene desfasado 1 día - para los eventos del día D hay que pedir D+1.
// 9-dic-2026: Nasdaq a ratos responde 403 a las IPs compartidas de Cloudflare (ese día bloqueó
// todos los días de la semana y luego se liberó solo). Para que un bloqueo no deje el calendario
// en "Pendiente...": 1) se reintenta una vez; 2) cada respuesta buena se guarda en KV
// (`nasdaq:<día>`, solo si trae MÁS datos "actual" que la guardada, para no gastar escrituras) y
// si Nasdaq falla se usa esa última copia buena.
const NASDAQ_KV_PREFIX = 'nasdaq:';
function cuentaActuales(filas) {
  return (filas || []).filter((f) => limpiaValorNasdaq(f.actual) != null).length;
}
// 22-dic-2026: si Nasdaq falla, no se le vuelve a preguntar en 10 min (cada intento podía demorar la respuesta 16 s)
const NASDAQ_CAIDO = 'https://skillcash-calendario.juanchodigital86.workers.dev/__nasdaq-caido';
let nasdaqCaidoHasta = 0;
async function obtenerDeNasdaq(fechaObjetivoStr, debug, env) {
  const kv = env && env.CALENDARIO_KV;
  const caido = Date.now() < nasdaqCaidoHasta || !!(await caches.default.match(NASDAQ_CAIDO));
  const filas = caido ? null : await obtenerDeNasdaqDirecto(fechaObjetivoStr, debug);
  if (debug && caido) debug[fechaObjetivoStr] = { enPausa: true };
  if (!filas && !caido) nasdaqCaidoHasta = Date.now() + 600000;
  if (!filas && !caido) await caches.default.put(NASDAQ_CAIDO, new Response('1', { headers: { 'Cache-Control': 'public, max-age=600' } }));
  if (filas) {
    if (kv) {
      try {
        const guardada = await kv.get(NASDAQ_KV_PREFIX + fechaObjetivoStr, 'json');
        // Nasdaq a veces manda un "actual" y en la siguiente respuesta lo vuelve a mandar vacío
        // (visto 9-dic-2026 con la tasa de la Fed): si una fila llega sin dato pero la copia
        // guardada sí lo tenía, se conserva el guardado.
        if (guardada && Array.isArray(guardada.filas)) {
          const clave = (f) => (f.eventName || '') + '|' + (f.country || '') + '|' + (f.gmt || '');
          const previas = new Map(guardada.filas.filter((f) => limpiaValorNasdaq(f.actual) != null).map((f) => [clave(f), f.actual]));
          for (const f of filas) {
            if (limpiaValorNasdaq(f.actual) == null && previas.has(clave(f))) f.actual = previas.get(clave(f));
          }
        }
        if (!guardada || cuentaActuales(filas) > cuentaActuales(guardada.filas)) {
          await kv.put(NASDAQ_KV_PREFIX + fechaObjetivoStr, JSON.stringify({ filas, guardado: new Date().toISOString() }), { expirationTtl: 10 * 86400 });
        }
      } catch (_) { /* KV es solo respaldo */ }
    }
    return filas;
  }
  if (kv) {
    try {
      const guardada = await kv.get(NASDAQ_KV_PREFIX + fechaObjetivoStr, 'json');
      if (guardada && Array.isArray(guardada.filas)) {
        if (debug && debug[fechaObjetivoStr]) debug[fechaObjetivoStr].respaldoKV = guardada.guardado;
        return soloEEUU(guardada.filas);
      }
    } catch (_) { /* sin respaldo */ }
  }
  return [];
}

// devuelve las filas, o null si Nasdaq no respondió bien (ni al reintento)
async function obtenerDeNasdaqDirecto(fechaObjetivoStr, debug) {
  const fechaParam = sumaDias(fechaObjetivoStr, 1);
  const url = `${NASDAQ_URL}?date=${fechaParam}`;
  try {
    const pedir = () => fetchConTimeout(url, {
      headers: { 'User-Agent': UA, 'Accept': 'application/json, text/plain, */*', 'Accept-Language': 'en-US,en;q=0.9' },
    }, 5000);
    let resp = await pedir();
    if (resp.status === 403) {
      await new Promise((r) => setTimeout(r, 600));
      resp = await pedir();
    }
    if (debug) debug[fechaObjetivoStr] = { status: resp.status };
    if (!resp.ok) return null;
    const data = await resp.json();
    const filas = soloEEUU(data && data.data && Array.isArray(data.data.rows) ? data.data.rows : []);
    if (debug) {
      debug[fechaObjetivoStr].filas = filas.length;
      // volcado de nombres+país tal cual los manda Nasdaq (solo con ?debug=1) - para poder ver
      // de un vistazo qué string exacto hay que meter en ALIAS_FF_A_NASDAQ sin tener que
      // adivinarlo (ej. "Philly Fed Manufacturing Index" de Forex Factory vs. como sea que
      // Nasdaq lo llame de verdad)
      debug[fechaObjetivoStr].nombres = filas.map((f) => (f.eventName || '') + ' | ' + (f.country || ''));
    }
    return filas;
  } catch (err) {
    if (debug) debug[fechaObjetivoStr] = { error: String(err) };
    return null;
  }
}

function limpiaValorNasdaq(v) {
  if (v == null) return null;
  const s = String(v).replace(/&nbsp;/g, '').trim();
  return s === '' ? null : s;
}

function numeroDesdeTextoNasdaq(v) {
  const limpio = limpiaValorNasdaq(v);
  if (limpio == null) return null;
  return toNum(limpio.replace(/[%KMB]/gi, ''));
}

// busca, entre las filas de Nasdaq de la fecha correcta, la que corresponde a este evento de
// Forex Factory - por alias de nombre + país, desambiguando por magnitud si hay varias filas con
// el mismo nombre (ej. 2 filas "PPI": una mensual y otra anual)
// nombre de evento normalizado para comparar FF vs Nasdaq: minúsculas, sin espacios dobles ni
// los sufijos de periodo que Forex Factory agrega y Nasdaq no (" m/m", " q/q", " y/y")
function normalizaNombreEvento(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim()
    .replace(/\s+(m\/m|q\/q|y\/y|3m\/3m)$/, '').trim();
}

// alias explícito de ALIAS_FF_A_NASDAQ o null
function aliasNasdaqPara(evFF) {
  const claveFF = String(evFF.evento || '').trim().toLowerCase();
  return ALIAS_FF_A_NASDAQ[claveFF] || null;
}

function buscaFilaNasdaq(evFF, filasDelDia) {
  // 1) alias explícito del diccionario; 2) si no hay, el mismo nombre de Forex Factory sin el
  // sufijo m/m-y/y (cambio 4-dic-2026: antes SOLO se usaba el diccionario y cualquier evento que
  // no estuviera ahí se quedaba en "Pendiente..." para siempre aunque Nasdaq lo llamara igual,
  // ej. "ISM Manufacturing PMI", "JOLTS Job Openings", "Chicago PMI", "Factory Orders m/m")
  const aliasNasdaq = aliasNasdaqPara(evFF) || normalizaNombreEvento(evFF.evento);
  if (!aliasNasdaq) return null;
  const candidatas = filasDelDia.filter((f) => {
    const nombre = normalizaNombreEvento(f.eventName);
    const pais = String(f.country || '').trim().toLowerCase();
    return nombre === aliasNasdaq && pais === 'united states';
  });
  if (candidatas.length === 0) return null;
  if (candidatas.length === 1) return candidatas[0];
  // varias filas con el mismo nombre - la que más se parezca en magnitud al forecast/previous de FF
  const refFF = evFF.previsionNum != null ? evFF.previsionNum : evFF.anteriorNum;
  if (refFF == null) return candidatas[0];
  let mejor = candidatas[0], mejorDist = Infinity;
  for (const c of candidatas) {
    const refNasdaq = numeroDesdeTextoNasdaq(c.consensus) != null ? numeroDesdeTextoNasdaq(c.consensus) : numeroDesdeTextoNasdaq(c.previous);
    if (refNasdaq == null) continue;
    const dist = Math.abs(refNasdaq - refFF);
    if (dist < mejorDist) { mejorDist = dist; mejor = c; }
  }
  return mejor;
}

// ===== FRED (respaldo oficial, solo si Nasdaq no trajo el dato) =====
async function obtieneObservacionesFred(serie, apiKey) {
  const url = `${FRED_URL}?series_id=${serie}&api_key=${apiKey}&file_type=json&sort_order=desc&limit=14`;
  const resp = await fetchConTimeout(url, { headers: { 'Accept': 'application/json' } }, FETCH_TIMEOUT_MS);
  if (!resp.ok) throw new Error('FRED respondió ' + resp.status + ' (serie ' + serie + ')');
  const data = await resp.json();
  const obs = (data && data.observations) || [];
  // solo observaciones numéricas válidas, ya en orden del más nuevo al más viejo
  return obs.filter((o) => toNum(o.value) != null).map((o) => ({ fecha: o.date, valor: toNum(o.value) }));
}

// cuándo actualizó FRED la serie por última vez (ms) - viene como "2026-11-25 07:42:53-06"
async function obtieneActualizacionFred(serie, apiKey) {
  const url = `${FRED_URL.replace('/observations', '')}?series_id=${serie}&api_key=${apiKey}&file_type=json`;
  const resp = await fetchConTimeout(url, { headers: { 'Accept': 'application/json' } }, FETCH_TIMEOUT_MS);
  if (!resp.ok) throw new Error('FRED respondió ' + resp.status + ' (serie ' + serie + ')');
  const data = await resp.json();
  return leeFechaFred(data && data.seriess && data.seriess[0] && data.seriess[0].last_updated);
}
function leeFechaFred(txt) {
  const m = String(txt || '').match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2})([+-]\d{2})$/);
  return m ? Date.parse(m[1] + 'T' + m[2] + m[3] + ':00') : null;
}

// Días que puede tener el último dato. FRED le pone a cada dato la fecha en que EMPIEZA su periodo: el tercer trimestre es
// "1 de julio" y su cifra final sale el 23 de diciembre, 175 días después. Con el tope de 110 (bueno para lo mensual) ningún
// dato trimestral del PIB, la cuenta corriente, los costos laborales o la productividad pasaba (24-dic-2026).
function diasMaxFred(obs) {
  const trimestral = obs.length > 1 && (Date.parse(obs[0].fecha) - Date.parse(obs[1].fecha)) / 86400000 > 80;
  return trimestral ? 200 : 110;
}

function calculaActualFred(calc, obs, decimales) {
  if (!obs.length) return null;
  if (calc === 'ultimoDirectoPct' ) return formatoPct(obs[0].valor, decimales);
  if (calc === 'ultimoEntreMilK') return Math.round(obs[0].valor / 1000) + 'K';
  if (calc === 'ultimoEntreMilM') return formatNumero(obs[0].valor / 1000, decimales) + 'M';
  if (calc === 'ultimoEntreMillonM') return formatNumero(obs[0].valor / 1000000, decimales) + 'M';
  if (calc === 'ultimoK') return Math.round(obs[0].valor) + 'K';
  if (calc === 'ultimoEntreMilB') return formatNumero(obs[0].valor / 1000, decimales) + 'B';
  if (calc === 'ultimoNumero') return formatNumero(obs[0].valor, decimales);
  if (calc === 'diferenciaPersonasK' || calc === 'diferenciaB') {
    if (obs.length < 2) return null;
    const dif = (obs[0].valor - obs[1].valor) / 1000;
    return calc === 'diferenciaB' ? formatNumero(dif, decimales) + 'B' : Math.round(dif) + 'K';
  }
  if (calc === 'pctAnual') { // trimestre contra trimestre, llevado a un año (así se publica el PIB)
    if (obs.length < 2) return null;
    return formatoPct((Math.pow(obs[0].valor / obs[1].valor, 4) - 1) * 100, decimales);
  }
  if (calc === 'diferenciaK') {
    if (obs.length < 2) return null;
    return Math.round(obs[0].valor - obs[1].valor) + 'K';
  }
  if (calc === 'pctMoM') {
    if (obs.length < 2) return null;
    const pct = (obs[0].valor - obs[1].valor) / obs[1].valor * 100;
    return formatoPct(pct, decimales);
  }
  if (calc === 'pctYoY') {
    if (obs.length < 13) return null;
    const pct = (obs[0].valor - obs[12].valor) / obs[12].valor * 100;
    return formatoPct(pct, decimales);
  }
  return null;
}
function formatoPct(n, decimales) {
  const f = formatNumero(n, decimales);
  return f == null ? null : f.replace(/^-(0(,0+)?)$/, '$1') + '%'; // nunca "-0,0%"
}
function numeroDesdeActualFred(texto) {
  if (texto == null) return null;
  return toNum(String(texto).replace(/[%KMB]/gi, '').replace(',', '.'));
}

async function intentaFred(evFF, env, debug) {
  const clave = String(evFF.evento || '').trim().toLowerCase();
  const cfg = FRED_MAP[clave];
  if (!cfg) return null;
  if (!env.FRED_API_KEY) return null;
  const minutosDesdePublicacion = (Date.now() - Date.parse(evFF.fechaUTC)) / 60000;
  if (minutosDesdePublicacion < (cfg.latenciaMin || 0)) return null; // aún muy pronto
  try {
    if (cfg.recien) {
      const act = await obtieneActualizacionFred(cfg.serie, env.FRED_API_KEY);
      if (act == null || act < Date.parse(evFF.fechaUTC)) {
        if (debug) debug[clave] = { serie: cfg.serie, esperando: 'FRED aun no actualiza la serie', actualizada: act && new Date(act).toISOString() };
        return null;
      }
    }
    const obs = await obtieneObservacionesFred(cfg.serie, env.FRED_API_KEY);
    // seguridad extra: si la observación más nueva es demasiado vieja, FRED probablemente no se ha
    // actualizado todavía para este periodo, mejor no mostrar nada que mostrar algo viejo
    if (!obs.length || (Date.now() - Date.parse(obs[0].fecha)) / 86400000 > diasMaxFred(obs)) {
      if (debug) debug[clave] = { serie: cfg.serie, esperando: 'el ultimo dato de FRED es muy viejo', obsMasNueva: obs[0] && obs[0].fecha };
      return null;
    }
    if (cfg.mesAnterior) {
      const [y, m] = fechaEnZona(evFF.fechaUTC, 'America/New_York').split('-').map(Number);
      const esperado = (m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0')) + '-01';
      if (obs[0].fecha !== esperado) {
        if (debug) debug[clave] = { serie: cfg.serie, esperando: 'FRED aun sin el mes ' + esperado, obsMasNueva: obs[0].fecha };
        return null;
      }
    }
    if (cfg.soloFechaPosterior && obs[0].fecha <= fechaEnZona(evFF.fechaUTC, 'America/New_York')) {
      if (debug) debug[clave] = { serie: cfg.serie, esperando: 'aun sin observacion posterior al anuncio', obsMasNueva: obs[0].fecha };
      return null;
    }
    const actual = calculaActualFred(cfg.calc, obs, cfg.decimales);
    if (debug) debug[clave] = { serie: cfg.serie, actual, obsMasNueva: obs[0] && obs[0].fecha };
    return actual;
  } catch (err) {
    if (debug) debug[clave] = { error: String(err) };
    return null;
  }
}

// ===== BLS, fuente oficial (IPC, nóminas, desempleo, salarios, PPI) (10-dic-2026) =====
// El BLS publica a las 8:30 de Nueva York en su API (api.bls.gov). Nasdaq y FRED tardan más (con el
// IPC del 10-dic, ~45 min). Los % se calculan desde los índices publicados, igual que el BLS. Solo
// se acepta el MES ANTERIOR al anuncio. Lo normal es que el dato lo traiga el ROBOT de GitHub (ver
// "Robot del BLS" más abajo) porque el BLS casi nunca contesta a Cloudflare (límite por segundo por
// IP compartida); el Worker además lo intenta él mismo como mucho 1 vez/min.
// Esta tabla la usa también el robot (la lee de /robot-ipc-estado): un solo lugar para editarla.
// calc: pct = % de cambio contra hace `meses` meses; difK = diferencia en miles (nóminas); directo = el valor tal cual (tasa).
const BLS_URL = 'https://api.bls.gov/publicAPI/v2/timeseries/data/';
const BLS_KV_PREFIX = 'blscpi:';
const BLS_MAP = {
  'cpi m/m': { serie: 'CUSR0000SA0', calc: 'pct', meses: 1 },
  'core cpi m/m': { serie: 'CUSR0000SA0L1E', calc: 'pct', meses: 1 },
  'cpi y/y': { serie: 'CUUR0000SA0', calc: 'pct', meses: 12 },
  'core cpi y/y': { serie: 'CUUR0000SA0L1E', calc: 'pct', meses: 12 },
  'non-farm employment change': { serie: 'CES0000000001', calc: 'difK', meses: 1 },
  'unemployment rate': { serie: 'LNS14000000', calc: 'directo', meses: 0 },
  'average hourly earnings m/m': { serie: 'CES0500000003', calc: 'pct', meses: 1 },
  'ppi m/m': { serie: 'WPSFD4', calc: 'pct', meses: 1 },
  'core ppi m/m': { serie: 'WPSFD49104', calc: 'pct', meses: 1 },
};
function formatoBls(clave, v) {
  const cfg = BLS_MAP[clave];
  if (!cfg || typeof v !== 'number') return null;
  return cfg.calc === 'difK' ? Math.round(v) + 'K' : formatNumero(v, 1) + '%';
}
function valorBlsValido(clave, v) {
  const cfg = BLS_MAP[clave];
  if (!cfg || typeof v !== 'number' || !Number.isFinite(v)) return false;
  if (cfg.calc === 'difK') return Math.abs(v) < 5000;
  if (cfg.calc === 'directo') return v >= 0 && v < 40;
  return Math.abs(v) < 30;
}
function mesAnteriorDe(fechaNY) {
  const [y, m] = fechaNY.split('-').map(Number);
  return m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0');
}
async function guardaBlsEnKv(env, fechaNY, mes, valores, fuente) {
  const kv = env && env.CALENDARIO_KV;
  if (!kv) return;
  const claveKV = BLS_KV_PREFIX + fechaNY;
  const previo = (await kv.get(claveKV, 'json').catch(() => null)) || {};
  const todos = { ...(previo.valores || {}) };
  for (const [k, v] of Object.entries(valores)) if (valorBlsValido(k, v)) todos[k] = v;
  await kv.put(claveKV, JSON.stringify({ valores: todos, mes, leido: new Date().toISOString(), fuente }), { expirationTtl: 30 * 86400 });
}
const blsEnVuelo = {};
// devuelve { clave: número } del mes anterior; usa KV primero (lo que dejó el robot)
async function obtieneDatosBls(fechaNY, claveEvento, env, debug) {
  const kv = env && env.CALENDARIO_KV;
  const claveKV = BLS_KV_PREFIX + fechaNY;
  if (kv) {
    try {
      const g = await kv.get(claveKV, 'json');
      if (g && g.valores && g.valores[claveEvento] != null) { if (debug) debug.bls = { kv: g }; return g.valores; }
      const ultimoIntento = await kv.get(claveKV + ':intento');
      if (ultimoIntento && Date.now() - Number(ultimoIntento) < 55000) { if (debug) debug.bls = { esperando: 'ultimo intento hace <1 min' }; return (g && g.valores) || null; }
      await kv.put(claveKV + ':intento', String(Date.now()), { expirationTtl: 3600 });
    } catch (_) { /* sigue */ }
  }
  const mesRef = mesAnteriorDe(fechaNY);
  const yRef = Number(mesRef.slice(0, 4));
  try {
    const pedirBls = () => fetchConTimeout(BLS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({ seriesid: [...new Set(Object.values(BLS_MAP).map((c) => c.serie))], startyear: String(yRef - 1), endyear: String(yRef), ...(env && env.BLS_API_KEY ? { registrationkey: env.BLS_API_KEY } : {}) }),
    }, FETCH_TIMEOUT_MS);
    // el BLS limita consultas POR SEGUNDO por IP (y Cloudflare comparte IPs): reintenta con pausa
    let resp = await pedirBls();
    for (let i = 0; i < 3 && resp.status === 429; i++) {
      await new Promise((r) => setTimeout(r, 700 + Math.random() * 900));
      resp = await pedirBls();
    }
    const texto = await resp.text();
    let data = null;
    try { data = JSON.parse(texto); } catch (_) { if (debug) debug.bls = { status: resp.status, conLlave: !!(env && env.BLS_API_KEY), respuesta: texto.slice(0, 300) }; return null; }
    if (debug) debug.bls = { status: resp.status, conLlave: !!(env && env.BLS_API_KEY), estado: data && data.status, mensaje: data && data.message };
    const valores = calculaValoresBls((data && data.Results && data.Results.series) || [], mesRef);
    if (debug) debug.bls.valores = valores;
    if (Object.keys(valores).length) { try { await guardaBlsEnKv(env, fechaNY, mesRef, valores, 'Worker'); } catch (_) { /* solo respaldo */ } }
    return valores;
  } catch (err) {
    if (debug) debug.bls = { error: String(err) };
    return null;
  }
}
// series de la respuesta del BLS -> { clave: número } para el mes `mesRef` (AAAA-MM)
function calculaValoresBls(series, mesRef) {
  const indice = {};
  for (const se of series) {
    indice[se.seriesID] = {};
    for (const d of se.data || []) {
      const v = Number(d.value);
      if (/^M(0[1-9]|1[0-2])$/.test(d.period) && Number.isFinite(v)) indice[se.seriesID][d.year + '-' + d.period.slice(1)] = v;
    }
  }
  const clave = (yy, mm) => { while (mm < 1) { mm += 12; yy--; } return yy + '-' + String(mm).padStart(2, '0'); };
  const [yR, mR] = mesRef.split('-').map(Number);
  const valores = {};
  for (const [ev, cfg] of Object.entries(BLS_MAP)) {
    const s2 = indice[cfg.serie] || {};
    const ahora = s2[mesRef];
    if (ahora == null) continue;
    if (cfg.calc === 'directo') { valores[ev] = ahora; continue; }
    const antes = s2[clave(yR, mR - cfg.meses)];
    if (antes == null) continue;
    valores[ev] = cfg.calc === 'difK' ? Math.round(ahora - antes) : Math.round((ahora / antes - 1) * 1000) / 10;
  }
  return valores;
}

// ===== Reserva Federal, fuente oficial para "Federal Funds Rate" (9-dic-2026) =====
// El comunicado del FOMC sale en federalreserve.gov a la hora exacta del anuncio, en
// /newsevents/pressreleases/monetaryAAAAMMDDa.htm (fecha del anuncio, hora de Nueva York). Trae la
// frase "...target range for the federal funds rate ... to/at 3-3/4 to 4 percent": el "actual" que
// usa Forex Factory es el TOPE del rango. Una vez leído se guarda en KV (no se vuelve a pedir).
const FED_OFICIAL_KV_PREFIX = 'fedoficial:';
function fraccionFed(txt) {
  const t = String(txt).replace(/\u00bc/g, '-1/4').replace(/\u00bd/g, '-1/2').replace(/\u00be/g, '-3/4').replace(/^-/, '0-');
  const m = t.match(/^(\d+)(?:-(\d)\/(\d))?$/);
  if (!m) return null;
  return Number(m[1]) + (m[2] ? Number(m[2]) / Number(m[3]) : 0);
}
function leeTasaDelComunicado(html) {
  const texto = String(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
  const m = texto.match(/target range for the federal funds rate[^.]*?\b(?:to|at)\s+(\d+(?:-\d\/\d)?|\d*[\u00bc\u00bd\u00be])\s+to\s+(\d+(?:-\d\/\d)?|\d*[\u00bc\u00bd\u00be])\s+percent/i);
  if (!m) return null;
  const desde = fraccionFed(m[1]), hasta = fraccionFed(m[2]);
  if (desde == null || hasta == null || hasta < desde || hasta - desde > 0.5) return null;
  return { desde, hasta };
}
async function obtieneTasaFedOficial(fechaNY, env, debug) {
  const kv = env && env.CALENDARIO_KV;
  const claveKV = FED_OFICIAL_KV_PREFIX + fechaNY;
  if (kv) {
    try {
      const guardada = await kv.get(claveKV, 'json');
      if (guardada && guardada.hasta != null) { if (debug) debug.fedOficial = { kv: guardada }; return guardada; }
    } catch (_) { /* sigue */ }
  }
  const url = 'https://www.federalreserve.gov/newsevents/pressreleases/monetary' + fechaNY.replace(/-/g, '') + 'a.htm';
  try {
    const resp = await fetchConTimeout(url, { headers: { 'User-Agent': UA, 'Accept': 'text/html' } }, FETCH_TIMEOUT_MS);
    if (debug) debug.fedOficial = { url, status: resp.status };
    if (!resp.ok) return null;
    const tasa = leeTasaDelComunicado(await resp.text());
    if (debug) debug.fedOficial.tasa = tasa;
    if (!tasa) return null;
    const dato = { ...tasa, url, leido: new Date().toISOString() };
    if (kv) { try { await kv.put(claveKV, JSON.stringify(dato), { expirationTtl: 30 * 86400 }); } catch (_) { /* solo respaldo */ } }
    return dato;
  } catch (err) {
    if (debug) debug.fedOficial = { url, error: String(err) };
    return null;
  }
}

// ===== Fuentes oficiales directas (22-dic-2026) =====
// Nasdaq dejó de contestar (520 a Cloudflare, sin respuesta a GitHub) y con él se fueron todos los "actual" y la semana
// siguiente entera. Desde entonces cada dato se le pide PRIMERO a quien lo publica, en su página pública: sale en el
// mismo minuto y no depende de un intermediario. Cada lector es una función pura (texto de la página, evento) -> número o
// null, y SOLO acepta el dato si la página dice que es del periodo esperado (si aún muestra el anterior, null).
// Probadas con páginas reales en scripts/test_calendario_worker.mjs.
const MESES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ENTIDADES = { nbsp: ' ', minus: '-', ndash: '-', mdash: '-', amp: '&', rsquo: "'", lsquo: "'", quot: '"', reg: '', trade: '', lt: '<', gt: '>' };
function textoPlano(html) {
  return String(html).replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&([a-z]+);/gi, (t, n) => (n.toLowerCase() in ENTIDADES ? ENTIDADES[n.toLowerCase()] : t))
    .replace(/[\u2212\u2013\u2014]/g, '-').replace(/[\u00ae\u2122]/g, '').replace(/\s+/g, ' ');
}
// mes del evento (hora de Nueva York) corrido `delta` meses -> { mes: 'November', n: 11, anio: 2026 }
function mesDelEvento(evFF, delta) {
  const [y, m] = fechaEnZona(evFF.fechaUTC, 'America/New_York').split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return { mes: MESES_EN[d.getUTCMonth()], n: d.getUTCMonth() + 1, anio: d.getUTCFullYear() };
}
// "increased 0.3 percent" -> 0.3; "decreased 0.2 percent" -> -0.2; "was unchanged" / "less than 0.1 percent" -> 0
function cambioEnPalabras(verbo, cifra, menosDe) {
  if (/unchanged/i.test(verbo)) return 0;
  const n = parseFloat(cifra);
  if (Number.isNaN(n)) return null;
  if (menosDe) return 0;
  return /decreas|fell|declin|down/i.test(verbo) ? -n : n;
}
const CAMBIO = '(increased|decreased|rose|fell|declined|was unchanged|remained unchanged|were unchanged)(?: (less than )?([\\d.]+) percent)?';

function leeConfianzaCB(t, ev) {
  const m = t.match(/(-?[\d.]+) \(1985=100\) in (\w+)/);
  return m && m[2] === mesDelEvento(ev, 0).mes ? parseFloat(m[1]) : null;
}
function leeRichmond(t, ev) {
  const m = t.match(/composite manufacturing index [^.]{0,80}?\b(?:to|at) (-?\d+) in (\w+)/i);
  return m && m[2] === mesDelEvento(ev, 0).mes ? Number(m[1]) : null;
}
function leeMichigan(t, ev) {
  const etapa = /^prelim/i.test(ev.evento) ? 'Preliminary' : 'Final';
  const { mes, anio } = mesDelEvento(ev, 0);
  const m = t.match(/(Preliminary|Final) Results for (\w+) (\d{4})[\s\S]{0,160}?Index of Consumer Sentiment (\d[\d.]*)/i);
  return m && m[1].toLowerCase() === etapa.toLowerCase() && m[2] === mes && Number(m[3]) === anio ? parseFloat(m[4]) : null;
}
const TRIMESTRES_EN = ['first', 'second', 'third', 'fourth'];
function leePIB(t, ev) {
  const m = t.match(/Real gross domestic product \(GDP\) (increased|decreased|was unchanged)(?: at an annual rate of ([\d.]+) percent)? in the (\w+) quarter of (\d{4})[^.]{0,120}?according to the (advance|second|third|initial|updated) estimate/i);
  if (!m) return null;
  const { n, anio } = mesDelEvento(ev, -3); // el PIB que sale en un trimestre es el del trimestre anterior
  if (m[3].toLowerCase() !== TRIMESTRES_EN[Math.floor((n - 1) / 3)] || Number(m[4]) !== anio) return null;
  const esperada = { advance: /advance|initial/i, prelim: /second|updated/i, final: /third|updated/i }[ev.evento.split(' ')[0].toLowerCase()];
  return esperada && esperada.test(m[5]) ? cambioEnPalabras(m[1], m[2]) : null;
}
function lectorPCE(cual) { // cual: 0 = total m/m, 1 = subyacente m/m, 2 = total a/a, 3 = subyacente a/a
  return (t, ev) => {
    const mes = mesDelEvento(ev, -1).mes;
    const re = cual < 2
      ? new RegExp('From the preceding month, the PCE price index for (\\w+) (?:also )?' + CAMBIO + ' ?\\. Excluding food and energy, the PCE price index (?:also )?' + CAMBIO, 'i')
      : new RegExp('From the same month one year ago, the PCE price index for (\\w+) (?:also )?' + CAMBIO + ' ?\\. Excluding food and energy, the PCE price index (?:also )?' + CAMBIO, 'i');
    const m = t.match(re);
    if (!m || m[1] !== mes) return null;
    return cual % 2 === 0 ? cambioEnPalabras(m[2], m[4], m[3]) : cambioEnPalabras(m[5], m[7], m[6]);
  };
}
function leeIngresos(t, ev) {
  const m = t.match(/Personal income (increased|decreased) \$[\d.,]+ (?:b|tr)illion \((?:less than )?([\d.]+) percent at a monthly rate\) in (\w+)/i);
  return m && m[3] === mesDelEvento(ev, -1).mes ? cambioEnPalabras(m[1], m[2]) : null;
}
function leeGasto(t, ev) {
  if (leeIngresos(t, ev) == null) return null; // misma página: el mes se comprueba con la frase de ingresos
  const m = t.match(/personal consumption expenditures \(PCE\) (increased|decreased) \$[\d.,]+ (?:b|tr)illion \((?:less than )?([\d.]+) percent/i);
  return m ? cambioEnPalabras(m[1], m[2]) : null;
}
function lectorISM(cual) { // el título del comunicado ya trae la cifra: "Services PMI at 55.8%; November 2026 ISM ..."
  return (t, ev) => {
    const { mes, anio } = mesDelEvento(ev, -1);
    const m = t.match(new RegExp(cual + ' PMI\\S* at ([\\d.]+)%; ' + mes + ' ' + anio + ' ISM'));
    return m ? parseFloat(m[1]) : null;
  };
}
function leeGas(t, ev) {
  const m = t.match(/Working gas in storage was [\d,]+ Bcf as of \w+, (\w+) (\d+), (\d{4})[\s\S]{0,120}?net (increase|decrease) of (\d+) Bcf/i);
  if (!m) return null;
  const dias = (Date.parse(ev.fechaUTC) - Date.UTC(Number(m[3]), MESES_EN.indexOf(m[1]), Number(m[2]))) / 86400000;
  return dias > 3 && dias < 9 ? (m[4].toLowerCase() === 'decrease' ? -Number(m[5]) : Number(m[5])) : null;
}
function leeViviendaPendiente(t, ev) {
  const m = t.match(/Pending home sales (increased|decreased|rose|fell|declined|were unchanged)(?: by)?(?: ([\d.]+)%)?(?: month[- ]over[- ]month)? in (\w+)/i);
  return m && m[3] === mesDelEvento(ev, -1).mes ? cambioEnPalabras(m[1], m[2]) : null;
}

const URL_BEA_INGRESOS = 'https://www.bea.gov/data/income-saving/personal-income';
const URL_PRN_ISM = 'https://www.prnewswire.com/news/institute-for-supply-management/';
const urlComunicadoPCE = (ev) => {
  const { mes, anio } = mesDelEvento(ev, -1);
  return `https://www.bea.gov/news/${fechaEnZona(ev.fechaUTC, 'America/New_York').slice(0, 4)}/personal-income-and-outlays-${mes.toLowerCase()}-${anio}`;
};
const pct1 = (n) => formatoPct(n, 1), num1 = (n) => formatNumero(n, 1), entero = (n) => String(Math.round(n));
const OFICIALES = {
  'cb consumer confidence': { url: 'https://www.conference-board.org/topics/consumer-confidence', lee: leeConfianzaCB, txt: num1, fuente: 'Conference Board' },
  'richmond manufacturing index': { url: 'https://www.richmondfed.org/region_communities/regional_data_analysis/surveys/manufacturing', lee: leeRichmond, txt: entero, fuente: 'Fed de Richmond' },
  'prelim uom consumer sentiment': { url: 'https://www.sca.isr.umich.edu/', lee: leeMichigan, txt: num1, fuente: 'U. de Michigan' },
  'revised uom consumer sentiment': { url: 'https://www.sca.isr.umich.edu/', lee: leeMichigan, txt: num1, fuente: 'U. de Michigan' },
  ...Object.fromEntries(['advance', 'prelim', 'final'].map((e) => [e + ' gdp q/q', { url: 'https://www.bea.gov/data/gdp/gross-domestic-product', lee: leePIB, txt: pct1, fuente: 'BEA' }])),
  'pce price index m/m': { url: urlComunicadoPCE, lee: lectorPCE(0), txt: pct1, fuente: 'BEA' },
  'core pce price index m/m': { url: urlComunicadoPCE, lee: lectorPCE(1), txt: pct1, fuente: 'BEA' },
  'pce price index y/y': { url: urlComunicadoPCE, lee: lectorPCE(2), txt: pct1, fuente: 'BEA' },
  'core pce price index y/y': { url: urlComunicadoPCE, lee: lectorPCE(3), txt: pct1, fuente: 'BEA' },
  'personal income m/m': { url: URL_BEA_INGRESOS, lee: leeIngresos, txt: pct1, fuente: 'BEA' },
  'personal spending m/m': { url: URL_BEA_INGRESOS, lee: leeGasto, txt: pct1, fuente: 'BEA' },
  'ism manufacturing pmi': { url: URL_PRN_ISM, lee: lectorISM('Manufacturing'), txt: num1, fuente: 'ISM' },
  'ism services pmi': { url: URL_PRN_ISM, lee: lectorISM('Services'), txt: num1, fuente: 'ISM' },
  'natural gas storage': { url: 'https://ir.eia.gov/ngs/ngs.html', lee: leeGas, txt: (n) => entero(n) + 'B', fuente: 'EIA' },
  'pending home sales m/m': { url: 'https://www.nar.realtor/research-and-statistics/housing-statistics/pending-home-sales', lee: leeViviendaPendiente, txt: pct1, fuente: 'NAR' },
};

// una sola descarga por página y por visita (varios eventos salen de la misma). `ctx` vive lo que dura el pedido.
function pideTexto(url, ctx) {
  if (!ctx.paginas.has(url)) {
    ctx.paginas.set(url, fetchConTimeout(url, { headers: { 'User-Agent': UA, 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' } }, FETCH_TIMEOUT_MS)
      .then(async (r) => ({ status: r.status, texto: r.ok ? textoPlano(await r.text()) : '' }))
      .catch((err) => ({ status: 0, texto: '', error: String(err) })));
  }
  return ctx.paginas.get(url);
}
async function intentaOficial(evFF, ctx, debug) {
  const clave = String(evFF.evento || '').trim().toLowerCase();
  const cfg = OFICIALES[clave];
  const msDesde = Date.now() - Date.parse(evFF.fechaUTC);
  if (!cfg || msDesde < 0 || msDesde > 6 * 86400000) return null; // las páginas solo muestran lo último
  const url = typeof cfg.url === 'function' ? cfg.url(evFF) : cfg.url;
  const { status, texto, error } = await pideTexto(url, ctx);
  let num = null;
  try { num = texto ? cfg.lee(texto, evFF) : null; } catch (_) { /* página con otra forma: siguen las demás fuentes */ }
  if (debug) debug['oficial ' + clave] = { url, status, error, num };
  return num == null || !Number.isFinite(num) ? null : { txt: cfg.txt(num), num, fuente: cfg.fuente + ' (oficial)' };
}

// Datos ya encontrados en una fuente oficial o en FRED: se guardan para no volver a pedirlos y para que no desaparezcan
// si la fuente se cae después. Una sola clave de KV; se escribe solo cuando aparece un dato nuevo.
const ACTUALES_KV = 'actuales:v1';
async function leeActuales(env) {
  try { return (env.CALENDARIO_KV && await env.CALENDARIO_KV.get(ACTUALES_KV, 'json')) || {}; } catch (_) { return {}; }
}
async function guardaActuales(env, ctx) {
  if (!env.CALENDARIO_KV || !ctx.nuevos) return;
  const limite = Date.now() - 21 * 86400000;
  const todos = Object.fromEntries(Object.entries({ ...await leeActuales(env), ...ctx.actuales }).filter(([, v]) => v && v.t > limite));
  try { await env.CALENDARIO_KV.put(ACTUALES_KV, JSON.stringify(todos)); } catch (_) { /* solo respaldo */ }
}

// ===== Agenda oficial (22-dic-2026): los días que Forex Factory todavía no trae =====
// Forex Factory solo publica la semana en curso y Nasdaq, que cubría la siguiente, dejó de responder. La agenda sale de
// los calendarios oficiales: FRED (fechas de publicación de cada informe), la Reserva Federal (reuniones y actas) y la regla
// pública del ISM (primer y tercer día hábil del mes). Trae fecha, hora y dato anterior; la previsión aparece cuando
// Forex Factory publica la semana (el domingo).
// id de FRED -> [hora de Nueva York, [[título como en Forex Factory, importancia], ...], condición opcional sobre el día]
const AGENDA_FRED = {
  50: ['08:30', [['Non-Farm Employment Change', 3], ['Unemployment Rate', 3], ['Average Hourly Earnings m/m', 3]]],
  10: ['08:30', [['CPI m/m', 3], ['Core CPI m/m', 3], ['CPI y/y', 3]]],
  46: ['08:30', [['PPI m/m', 3], ['Core PPI m/m', 3]]],
  9: ['08:30', [['Retail Sales m/m', 3], ['Core Retail Sales m/m', 3]]],
  53: ['08:30', [['GDP q/q', 3]]],
  54: ['08:30', [['Core PCE Price Index m/m', 3], ['Personal Income m/m', 1], ['Personal Spending m/m', 1]]],
  180: ['08:30', [['Unemployment Claims', 3]]],
  194: ['08:15', [['ADP Non-Farm Employment Change', 2]]],
  192: ['10:00', [['JOLTS Job Openings', 2]]],
  97: ['10:00', [['New Home Sales', 2]]],
  291: ['10:00', [['Existing Home Sales', 2]]],
  27: ['08:30', [['Building Permits', 2], ['Housing Starts', 2]], (dia, d) => d < 22 && !dia.has(97)],
  13: ['09:15', [['Industrial Production m/m', 2], ['Capacity Utilization Rate', 1]]],
  51: ['08:30', [['Trade Balance', 2]]],
  321: ['08:30', [['Empire State Manufacturing Index', 2]]],
  351: ['08:30', [['Philly Fed Manufacturing Index', 2]]],
  11: ['08:30', [['Employment Cost Index q/q', 2]]],
  435: ['08:30', [['Goods Trade Balance', 1]]],
  229: ['10:00', [['Construction Spending m/m', 1]]],
  25: ['10:00', [['Business Inventories m/m', 1]]],
  188: ['08:30', [['Import Prices m/m', 1]]],
  171: ['09:00', [['HPI m/m', 1]]],
  199: ['09:00', [['S&P/CS Composite-20 HPI y/y', 1]]],
  14: ['15:00', [['Consumer Credit m/m', 1]]],
  363: ['14:00', [['Federal Budget Balance', 1]]],
};
// el informe 95 (fábricas) sale dos veces al mes: a fin de mes los bienes duraderos y a principio los pedidos completos
const AGENDA_DURADEROS = ['08:30', [['Durable Goods Orders m/m', 2], ['Core Durable Goods Orders m/m', 2]]];
const AGENDA_FABRICAS = ['10:00', [['Factory Orders m/m', 1]]];

function feriadosFed(anio) { // días en que la Reserva Federal cierra (si cae domingo pasa al lunes; si cae sábado no se mueve)
  const f = (m, d) => new Date(Date.UTC(anio, m - 1, d));
  const enesimo = (m, dow, n) => { const p = f(m, 1); return f(m, 1 + ((dow - p.getUTCDay() + 7) % 7) + (n - 1) * 7); };
  const ultimoLunes = (m) => { const u = new Date(Date.UTC(anio, m, 0)); return f(m, u.getUTCDate() - ((u.getUTCDay() + 6) % 7)); };
  const fijos = [[1, 1], [6, 19], [7, 4], [11, 11], [12, 25]].map(([m, d]) => { const x = f(m, d); if (x.getUTCDay() === 0) x.setUTCDate(d + 1); return x; });
  return [...fijos, enesimo(1, 1, 3), enesimo(2, 1, 3), ultimoLunes(5), enesimo(9, 1, 1), enesimo(10, 1, 2), enesimo(11, 4, 4)].map((x) => x.toISOString().slice(0, 10));
}
function diaHabil(anio, mes, n) { // n-ésimo día hábil del mes -> AAAA-MM-DD
  const cerrados = feriadosFed(anio);
  for (let d = 1, k = 0; d < 32; d++) {
    const x = new Date(Date.UTC(anio, mes - 1, d)), txt = x.toISOString().slice(0, 10);
    if (x.getUTCDay() % 6 && !cerrados.includes(txt) && ++k === n) return txt;
  }
  return null;
}
// fechas: Map(AAAA-MM-DD -> Set de ids de FRED). Devuelve [{ dia, hora, evento, importancia }]
function armaAgenda(dias, fechas, fed) {
  const out = [];
  const suma = (dia, [hora, evs]) => { for (const [evento, importancia] of evs) out.push({ dia, hora, evento, importancia }); };
  for (const dia of dias) {
    const [y, m, d] = dia.split('-').map(Number);
    const ids = fechas.get(dia) || new Set();
    for (const id of ids) {
      const a = AGENDA_FRED[id];
      if (id === 95) suma(dia, d >= 20 ? AGENDA_DURADEROS : AGENDA_FABRICAS);
      else if (id === 53) suma(dia, [a[0], [[['Advance', 'Prelim', 'Final'][(m - 1) % 3] + ' GDP q/q', 3]]]);
      else if (a && (!a[2] || a[2](ids, d))) suma(dia, a);
    }
    if (diaHabil(y, m, 1) === dia) suma(dia, ['10:00', [['ISM Manufacturing PMI', 3]]]);
    if (diaHabil(y, m, 3) === dia) suma(dia, ['10:00', [['ISM Services PMI', 3]]]);
    if (feriadosFed(y).includes(dia)) out.push({ dia, hora: '08:00', evento: 'Bank Holiday', importancia: 1, esFeriado: true });
    for (const e of fed) if (e.dia === dia) out.push(e);
  }
  return out;
}
// calendario de la Fed (federalreserve.gov/json/calendar.json): actas y último día de cada reunión del FOMC
function agendaFed(eventos) {
  const out = [];
  for (const e of eventos || []) {
    const titulo = String(e.title || ''), dias = String(e.days || '').match(/\d+/g);
    if (!/FOMC/.test(titulo) || !dias || !/^\d{4}-\d{2}$/.test(e.month)) continue;
    const dia = e.month + '-' + dias[dias.length - 1].padStart(2, '0');
    if (/minutes/i.test(titulo)) out.push({ dia, hora: '14:00', evento: 'FOMC Meeting Minutes', importancia: 3 });
    else if (/press conference/i.test(titulo)) out.push({ dia, hora: '14:30', evento: 'FOMC Press Conference', importancia: 3 });
    else if (/meeting/i.test(titulo) && !/minutes/i.test(String(e.description))) {
      out.push({ dia, hora: '14:00', evento: 'Federal Funds Rate', importancia: 3 }, { dia, hora: '14:00', evento: 'FOMC Statement', importancia: 3 });
    }
  }
  return out;
}
const AGENDA_KV_PREFIX = 'agenda:v1:';
async function agendaOficial(dias, env, debug) {
  const kv = env.CALENDARIO_KV;
  const clave = AGENDA_KV_PREFIX + dias[0] + ':' + dias[dias.length - 1];
  const cercana = dias.length <= 8 && Math.abs(Date.parse(dias[0]) - Date.now()) < 21 * 86400000; // lo único que se guarda
  if (kv && cercana) {
    try { const g = await kv.get(clave, 'json'); if (g) { if (debug) debug.agenda = { kv: true, eventos: g.length }; return g; } } catch (_) { /* sigue */ }
  }
  const info = {};
  const pedirFred = async () => {
    const url = `https://api.stlouisfed.org/fred/releases/dates?api_key=${env.FRED_API_KEY}&file_type=json&realtime_start=${dias[0]}&realtime_end=${dias[dias.length - 1]}&include_release_dates_with_no_data=true&limit=1000&sort_order=asc`;
    const r = await fetchConTimeout(url, { headers: { 'Accept': 'application/json' } }, FETCH_TIMEOUT_MS);
    info.fred = r.status;
    return r.ok ? ((await r.json()).release_dates || []) : [];
  };
  const pedirFed = async () => {
    const r = await fetchConTimeout('https://www.federalreserve.gov/json/calendar.json', { headers: { 'User-Agent': UA, 'Accept': 'application/json' } }, FETCH_TIMEOUT_MS);
    info.fed = r.status;
    return r.ok ? agendaFed(JSON.parse((await r.text()).replace(/^\uFEFF/, '')).events) : [];
  };
  const [filas, fed] = await Promise.all([env.FRED_API_KEY ? pedirFred().catch((e) => { info.fredError = String(e); return []; }) : [], pedirFed().catch((e) => { info.fedError = String(e); return []; })]);
  const fechas = new Map();
  for (const f of filas) { if (!fechas.has(f.date)) fechas.set(f.date, new Set()); fechas.get(f.date).add(Number(f.release_id)); }
  const agenda = armaAgenda(dias, fechas, fed);
  const series = {};
  const eventos = await Promise.all(agenda.map(async (a) => {
    const cfg = FRED_MAP[a.evento.toLowerCase()];
    let anterior = null;
    if (cfg && env.FRED_API_KEY) {
      try { anterior = calculaActualFred(cfg.calc, await (series[cfg.serie] ||= obtieneObservacionesFred(cfg.serie, env.FRED_API_KEY)), cfg.decimales); } catch (_) { /* sin anterior */ }
    }
    const fechaUTC = horaNYaUtc(a.dia, a.hora);
    return {
      id: 'ag-' + hashCorto(a.evento + '|' + fechaUTC), pais: 'USD', divisa: 'USD', evento: a.evento, eventoES: traduceEvento(a.evento),
      fuente: 'Agenda oficial', fechaUTC, importancia: importanciaFinal(a), esFeriado: !!a.esFeriado,
      prevision: null, previsionNum: null, anterior, anteriorNum: numeroDesdeActualFred(anterior), consenso: null,
      actual: null, actualNum: null, fuenteActual: null, escala: '', unidad: '', tendencia: 'neutral', direccion: null,
    };
  }));
  if (debug) debug.agenda = { ...info, eventos: eventos.length };
  if (kv && cercana && filas.length && info.fed === 200) {
    try { await kv.put(clave, JSON.stringify(eventos), { expirationTtl: 3 * 3600 }); } catch (_) { /* solo respaldo */ }
  }
  return eventos;
}

// enriquece un evento de Forex Factory con el dato "actual" de Nasdaq (primero) o FRED (si
// Nasdaq no lo trajo) y recalcula tendencia/dirección ya con el actual real
async function enriqueceConActual(evFF, filasNasdaqPorDia, env, debugNasdaq, debugFred, ctx) {
  const diaNY = fechaEnZona(evFF.fechaUTC, 'America/New_York');
  const filasDelDia = filasNasdaqPorDia[diaNY] || [];
  const filaNasdaq = buscaFilaNasdaq(evFF, filasDelDia);
  let actualTxt = null, actualNum = null, consensoTxt = null, fuenteActual = null;

  if (debugNasdaq) {
    debugNasdaq._emparejes = debugNasdaq._emparejes || [];
    debugNasdaq._emparejes.push(diaNY + ' ' + evFF.divisa + ' ' + evFF.evento + ' -> ' + (filaNasdaq ? (filaNasdaq.eventName + ' = ' + (limpiaValorNasdaq(filaNasdaq.actual) || '(sin dato aún)')) : '(sin fila Nasdaq)'));
  }
  // tasa de la Fed: primero el comunicado oficial (sale en el mismo minuto del anuncio)
  const claveEvento = String(evFF.evento || '').trim().toLowerCase();
  if (claveEvento === 'federal funds rate' && evFF.divisa === 'USD') {
    const msDesde = Date.now() - Date.parse(evFF.fechaUTC);
    if (msDesde >= 0 && msDesde < 3 * 86400000) {
      const oficial = await obtieneTasaFedOficial(diaNY, env, debugFred);
      if (oficial) {
        actualTxt = formatNumero(oficial.hasta, 2) + '%';
        actualNum = oficial.hasta;
        fuenteActual = 'Reserva Federal (oficial)';
      }
    }
  }
  // datos del BLS (IPC, nóminas, desempleo, salarios, PPI): primero el BLS oficial (sale a la hora
  // exacta; Nasdaq/FRED tardan). Si el BLS no lo tiene, sigue Nasdaq y después FRED: el primero que
  // tenga el dato es el que se muestra.
  if (BLS_MAP[claveEvento] && evFF.divisa === 'USD' && actualTxt == null) {
    const msDesde = Date.now() - Date.parse(evFF.fechaUTC);
    if (msDesde >= 0 && msDesde < 3 * 86400000) {
      const llaveVuelo = diaNY + '|' + claveEvento;
      if (!blsEnVuelo[llaveVuelo]) blsEnVuelo[llaveVuelo] = obtieneDatosBls(diaNY, claveEvento, env, debugFred).finally(() => { setTimeout(() => { delete blsEnVuelo[llaveVuelo]; }, 0); });
      const valores = await blsEnVuelo[llaveVuelo];
      if (valores && valores[claveEvento] != null) {
        actualTxt = formatoBls(claveEvento, valores[claveEvento]);
        actualNum = valores[claveEvento];
        fuenteActual = 'BLS (oficial)';
      }
    }
  }
  // lo demás: lo ya guardado y, si no, la página de quien lo publica (ver OFICIALES)
  if (actualTxt == null) {
    const guardado = ctx.actuales[evFF.id];
    const oficial = guardado || await intentaOficial(evFF, ctx, debugFred);
    if (oficial) {
      actualTxt = oficial.txt; actualNum = oficial.num; fuenteActual = oficial.fuente;
      if (!guardado) { ctx.actuales[evFF.id] = { ...oficial, t: Date.now() }; ctx.nuevos = true; }
    }
  }
  if (filaNasdaq) {
    const valorActual = actualTxt == null ? limpiaValorNasdaq(filaNasdaq.actual) : null;
    if (valorActual != null) {
      actualTxt = formatValorFF(valorActual);
      actualNum = numeroDesdeTextoNasdaq(valorActual);
      fuenteActual = 'Nasdaq';
    }
    const valorConsenso = limpiaValorNasdaq(filaNasdaq.consensus);
    if (valorConsenso != null) consensoTxt = formatValorFF(valorConsenso);
  }

  if (actualTxt == null) {
    const actualFred = await intentaFred(evFF, env, debugFred);
    if (actualFred != null) {
      actualTxt = actualFred;
      actualNum = numeroDesdeActualFred(actualFred);
      fuenteActual = 'FRED (oficial)';
      ctx.actuales[evFF.id] = { txt: actualTxt, num: actualNum, fuente: fuenteActual, t: Date.now() };
      ctx.nuevos = true;
    }
  }

  // evento de importancia alta, ya pasó su hora, y seguimos sin "actual" de ninguna fuente -
  // vale la pena dejarlo en los logs (Cloudflare → pestaña Logs) para ir ampliando el diccionario
  if (actualTxt == null && evFF.importancia === 3 && Date.parse(evFF.fechaUTC) <= Date.now()) {
    console.log('[calendario] sin "actual" para evento de importancia alta:', evFF.evento, '|', evFF.fechaUTC, '| fila Nasdaq esperada:', aliasNasdaqPara(evFF) || normalizaNombreEvento(evFF.evento));
  }

  const invertido = esIndicadorInvertido(evFF.evento);
  return {
    ...evFF,
    // la traducción se recalcula aquí siempre (no se confía en el eventoES que viene guardado
    // en Supabase/KV, que lo arma el traductor viejo de scripts/update_economic_calendar_ff.py)
    eventoES: traduceEvento(evFF.evento),
    importancia: importanciaFinal(evFF),
    actual: actualTxt,
    actualNum,
    consenso: consensoTxt,
    fuenteActual,
    tendencia: calculaTendencia(actualNum, evFF.previsionNum, invertido),
    direccion: calculaDireccion(actualNum, evFF.previsionNum),
  };
}

// ===== Importancia =====
// Juan (4-dic-2026, con captura del ISM Manufacturing PMI en 2 estrellas): quiere que el ISM sea
// SIEMPRE de 3 estrellas, diga lo que diga Forex Factory (FF a veces lo baja a "Medium").
// Clave = título de Forex Factory o nombre de Nasdaq, en minúsculas.
const IMPORTANCIA_FORZADA = {
  'ism manufacturing pmi': 3,
  'ism services pmi': 3,
  'ism non-manufacturing pmi': 3,
};
function importanciaFinal(ev) {
  const forzada = IMPORTANCIA_FORZADA[String(ev.evento || '').trim().toLowerCase()];
  return forzada || ev.importancia;
}

// ===== Semana siguiente desde Nasdaq =====
// Juan: "cuando pongo la siguiente semana no me aparece nada, siempre me toca esperar al domingo
// en la noche". Forex Factory (ff_calendar_thisweek.json) SOLO trae la semana en curso y rueda a
// la siguiente el fin de semana - antes de eso no existe ninguna fuente FF para esos días. Nasdaq
// en cambio YA publica los eventos de días futuros (con consenso y dato anterior, sin "actual"
// todavía). Así que: para los días pedidos que quedan DESPUÉS del último día que trae Forex
// Factory, los eventos se arman directamente desde Nasdaq. Apenas FF rueda de semana (domingo),
// esos días pasan a salir de FF como siempre y esto deja de usarse solo.
// Nasdaq no trae importancia - se asigna por nombre con las listas de abajo (mismo criterio que
// usa FF para los indicadores más conocidos); lo que no está en ninguna lista queda en 1 estrella.
const PAIS_NASDAQ_A_DIVISA = {
  'united states': 'USD',
};
const NASDAQ_IMPORTANCIA_3 = {
  USD: ['nonfarm payrolls', 'unemployment rate', 'average hourly earnings', 'cpi', 'core cpi', 'ppi', 'core ppi',
    'retail sales', 'core retail sales', 'initial jobless claims', 'ism manufacturing pmi', 'ism non-manufacturing pmi',
    'gdp', 'gdp growth rate', 'pce price index', 'core pce price index', 'fed interest rate decision',
    'interest rate decision', 'fomc statement', 'fomc press conference', 'cb consumer confidence'],
};
const NASDAQ_IMPORTANCIA_2_PATRONES = [/pmi/, /jolts/, /\badp\b/, /michigan/, /durable/, /housing starts/, /building permits/,
  /home sales/, /speaks/, /industrial production/, /philadelphia fed/, /empire state/, /crude oil inventories/,
  /consumer confidence/, /trade balance/, /fomc meeting minutes/, /\bcpi\b/, /\bgdp\b/, /unemployment/, /retail sales/, /\bppi\b/];
// ruido que Nasdaq trae y Forex Factory no muestra (posiciones CFTC, IPC de cada estado alemán,
// subastas de letras, hipotecas MBA, detalle de la EIA, etc.) - no se muestra
const NASDAQ_EXCLUIR = [/^cftc /, /auction/, /^mba /, /mortgage/, /redbook/, /baker hughes/, /balance sheet/, /reserve balances/,
  /^(baden|bavaria|brandenburg|hesse|north rhine|saxony)/, /car registration/, /passenger cars/, /all (car|truck) sales/,
  /distillate|gasoline|heating oil|refinery|crude oil imports|cushing/, /hicp ex energy/, /n\.s\.a/, /gdpnow/,
  /thomson reuters/, /interest rate projection/, /cpi index/, /wasde/, /iea monthly/, /short-term energy outlook/,
  /reserve assets/, /employment overall/, /cpi nsa/, /ex-tobacco/, /cleveland cpi/];

function importanciaNasdaq(nombreMin, divisa) {
  if (IMPORTANCIA_FORZADA[nombreMin]) return IMPORTANCIA_FORZADA[nombreMin];
  if ((NASDAQ_IMPORTANCIA_3[divisa] || []).includes(nombreMin)) return 3;
  if (/^fed chair/.test(nombreMin) && /speaks/.test(nombreMin)) return 3;
  if (NASDAQ_IMPORTANCIA_2_PATRONES.some((re) => re.test(nombreMin))) return 2;
  return 1;
}

// hora de Nueva York ("08:30", "8:30 AM"...) de un día YYYY-MM-DD -> ISO UTC. Sin hora válida
// ("All Day", "Tentative") -> medianoche de Nueva York.
function horaNYaUtc(dia, horaTxt) {
  let h = 0, m = 0;
  const mt = String(horaTxt || '').match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);
  if (mt) {
    h = Number(mt[1]); m = Number(mt[2]);
    if (mt[3]) { const pm = /pm/i.test(mt[3]); if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; }
  }
  const [y, mo, d] = dia.split('-').map(Number);
  // Nueva York es UTC-5 (invierno) o UTC-4 (verano) - se prueba cuál de los dos da la hora correcta
  for (const off of [5, 4]) {
    const cand = new Date(Date.UTC(y, mo - 1, d, h + off, m));
    const horaNY = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false }).format(cand);
    if (horaNY === String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') && fechaEnZona(cand.toISOString(), 'America/New_York') === dia) return cand.toISOString();
  }
  return new Date(Date.UTC(y, mo - 1, d, h + 5, m)).toISOString();
}

function eventosDesdeNasdaq(dia, filas) {
  const vistos = {};
  const out = [];
  for (const f of filas) {
    const divisa = PAIS_NASDAQ_A_DIVISA[String(f.country || '').trim().toLowerCase()];
    if (!divisa) continue;
    const nombre = String(f.eventName || '').replace(/\s+/g, ' ').trim();
    const nombreMin = nombre.toLowerCase();
    if (!nombre || NASDAQ_EXCLUIR.some((re) => re.test(nombreMin))) continue;
    const fechaUTC = horaNYaUtc(dia, f.gmt);
    const actual = limpiaValorNasdaq(f.actual);
    const consenso = limpiaValorNasdaq(f.consensus);
    const anterior = limpiaValorNasdaq(f.previous);
    const actualNum = numeroDesdeTextoNasdaq(actual);
    const previsionNum = numeroDesdeTextoNasdaq(consenso);
    const base = 'nq|' + fechaUTC + '|' + divisa + '|' + nombre;
    vistos[base] = (vistos[base] || 0) + 1;
    out.push({
      id: 'nq-' + hashCorto(base + '|' + vistos[base]),
      pais: divisa, divisa,
      evento: nombre,
      eventoES: traduceEvento(nombre),
      fuente: 'Nasdaq',
      fechaUTC,
      importancia: importanciaNasdaq(nombreMin, divisa),
      esFeriado: false,
      prevision: formatValorFF(consenso), previsionNum,
      anterior: formatValorFF(anterior), anteriorNum: numeroDesdeTextoNasdaq(anterior),
      consenso: formatValorFF(consenso),
      actual: formatValorFF(actual), actualNum,
      fuenteActual: actual != null ? 'Nasdaq' : null,
      escala: '', unidad: '',
      tendencia: calculaTendencia(actualNum, previsionNum, esIndicadorInvertido(nombre)),
      direccion: calculaDireccion(actualNum, previsionNum),
    });
  }
  // Nasdaq manda a veces 2 filas con el MISMO nombre y hora (ej. 2x "CPI": la mensual y la
  // anual) sin decir cuál es cuál - si ambas son porcentajes, la de magnitud menor es la del
  // periodo corto (m/m, o t/t para el PIB) y la mayor la anual, para que no salgan dos "IPC"
  // idénticos en la tabla
  const grupos = {};
  for (const ev of out) (grupos[ev.fechaUTC + '|' + ev.divisa + '|' + ev.evento] ||= []).push(ev);
  for (const g of Object.values(grupos)) {
    if (g.length !== 2) continue;
    // una fila en % y la otra no (ej. "Existing Home Sales": 3,75M y -5,5%) - la de % es la
    // variación mensual
    const esPct = g.map((e) => /%$/.test(e.anterior || e.prevision || ''));
    if (esPct[0] !== esPct[1]) {
      const pct = esPct[0] ? g[0] : g[1];
      pct.eventoES = traduceEvento(pct.evento + ' m/m');
      continue;
    }
    const ref = (e) => (e.anteriorNum != null ? e.anteriorNum : e.previsionNum);
    if (g.some((e) => ref(e) == null || !/%$/.test(e.anterior || e.prevision || ''))) continue;
    const [corto, largo] = Math.abs(ref(g[0])) <= Math.abs(ref(g[1])) ? [g[0], g[1]] : [g[1], g[0]];
    const sufijoCorto = /gdp/i.test(corto.evento) ? ' q/q' : ' m/m';
    corto.eventoES = traduceEvento(corto.evento + sufijoCorto);
    largo.eventoES = traduceEvento(largo.evento + ' y/y');
  }
  return out;
}

function calculaTtlSegundos(eventos, ahoraMs) {
  let ttl = CACHE_SECONDS_DEFAULT;
  for (const e of eventos) {
    const t = Date.parse(e.fechaUTC);
    if (Number.isNaN(t) || e.actual != null) continue;
    if (t > ahoraMs) { // que la copia no pase de largo la hora del próximo evento
      ttl = Math.min(ttl, Math.max(20, Math.ceil((t - ahoraMs) / 1000) + 5));
    } else if (ahoraMs <= t + (e.prevision != null ? NEAR_EVENT_WINDOW_DATOS_MS : NEAR_EVENT_WINDOW_MS)) {
      ttl = Math.min(ttl, e.importancia === 3 ? CACHE_SECONDS_NEAR_EVENT : 4 * CACHE_SECONDS_NEAR_EVENT);
    }
  }
  return ttl;
}

// ===== Robot del BLS (10-dic-2026; antes solo IPC, ahora todo lo de BLS_MAP) =====
// El BLS limita consultas por segundo por IP y Cloudflare comparte IPs con miles de sitios, así
// que desde aquí casi nunca contesta. Solución: a las 8:20 de Nueva York (cron de abajo, Cloudflare
// es puntual; el "schedule" de GitHub llega horas tarde) este Worker LANZA el workflow
// .github/workflows/ipc-bls-rapido.yml (necesita el secreto GITHUB_TOKEN: token fino con permiso
// "Actions: Read and write" sobre el repo). El robot espera a las 8:30, le pregunta al BLS cada
// 3 s y entrega el dato con POST /bls-ipc (autenticado con la misma BLS_API_KEY, que también está
// como secreto en GitHub). El dato queda en KV blscpi:<día> y enriqueceConActual lo usa primero.
// Dos horas UTC porque 8:20 NY = 13:20 UTC en invierno y 12:20 UTC en verano: lanzaRobotIpc solo
// actúa si FALTAN entre 3 y 20 min para un dato de BLS_MAP de EE.UU. de hoy.
const CRON_ROBOT_IPC = '20 12,13 * * *';
const ROBOT_KV_PREFIX = 'robotipc:';
const GITHUB_REPO = 'JuanSkillCash/JuanSkillCash';
const GITHUB_WORKFLOW = 'ipc-bls-rapido.yml';

// ¿hay hoy (Nueva York) algún dato del BLS de EE.UU.? -> { hora, claves } o null
async function buscaBlsDelDia(env, diaNY) {
  let ff = await leerFFDesdeSupabase(env).catch(() => null);
  if (!ff && env.CALENDARIO_KV) ff = await env.CALENDARIO_KV.get(FF_KV_KEY, 'json').catch(() => null);
  const evs = ((ff && ff.eventos) || []).filter((e) => e.divisa === 'USD' && BLS_MAP[String(e.evento).trim().toLowerCase()]
    && fechaEnZona(e.fechaUTC, 'America/New_York') === diaNY);
  if (!evs.length) return null;
  const hora = evs.map((e) => e.fechaUTC).sort()[0];
  return { hora, claves: [...new Set(evs.map((e) => String(e.evento).trim().toLowerCase()))] };
}

async function lanzaRobotIpc(env, opciones = {}) {
  const hoy = fechaEnZona(new Date().toISOString(), 'America/New_York');
  const blsHoy = await buscaBlsDelDia(env, hoy);
  const fechaUTC = blsHoy && blsHoy.hora;
  if (!opciones.forzar) {
    if (!fechaUTC) return { lanzado: false, motivo: 'hoy no hay datos del BLS' };
    const faltanMin = (Date.parse(fechaUTC) - Date.now()) / 60000;
    if (faltanMin < 3 || faltanMin > 20) return { lanzado: false, motivo: 'fuera de la ventana', faltanMin };
    if (env.CALENDARIO_KV && await env.CALENDARIO_KV.get(ROBOT_KV_PREFIX + hoy)) return { lanzado: false, motivo: 'ya lanzado hoy' };
  }
  if (!env.GITHUB_TOKEN) { console.log('[calendario] robot IPC: falta el secreto GITHUB_TOKEN'); return { lanzado: false, motivo: 'falta GITHUB_TOKEN' }; }
  const resp = await fetchConTimeout(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/${GITHUB_WORKFLOW}/dispatches`, {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.GITHUB_TOKEN, 'Accept': 'application/vnd.github+json', 'User-Agent': 'skillcash-calendario', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ref: 'main', inputs: { prueba: opciones.prueba ? 'si' : 'no' } }),
  }, FETCH_TIMEOUT_MS);
  const ok = resp.status === 204;
  const res = { lanzado: ok, status: resp.status, detalle: ok ? null : (await resp.text()).slice(0, 300) };
  if (ok && !opciones.prueba && env.CALENDARIO_KV) await env.CALENDARIO_KV.put(ROBOT_KV_PREFIX + hoy, new Date().toISOString(), { expirationTtl: 3 * 86400 });
  console.log('[calendario] robot IPC:', JSON.stringify(res));
  return res;
}

async function recibeIpcDelRobot(request, env, url) {
  const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });
  if (!env.BLS_API_KEY || request.headers.get('X-Clave') !== env.BLS_API_KEY) return json({ error: 'no autorizado' }, 401);
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: 'json inválido' }, 400); }
  const { dia, mes, valores } = body || {};
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dia)) || !/^\d{4}-\d{2}$/.test(String(mes)) || !valores || typeof valores !== 'object') return json({ error: 'faltan datos' }, 400);
  const limpio = {};
  for (const [k, v] of Object.entries(valores)) {
    if (!BLS_MAP[k]) continue;
    if (!valorBlsValido(k, v)) return json({ error: 'valor inválido: ' + k }, 400);
    limpio[k] = v;
  }
  if (!Object.keys(limpio).length) return json({ error: 'ningún dato reconocido' }, 400);
  if (url.searchParams.get('prueba') === '1') return json({ ok: true, prueba: true, recibido: { dia, mes, valores: limpio } });
  if (!env.CALENDARIO_KV) return json({ error: 'sin KV' }, 500);
  if (mes !== mesAnteriorDe(dia)) return json({ error: 'mes inesperado: ' + mes }, 400);
  await guardaBlsEnKv(env, dia, mes, limpio, 'robot GitHub');
  return json({ ok: true });
}

export default {
  // Cron Trigger (configurado en el Worker, cada 30 min) - refresca la copia de Forex Factory en
  // KV. Pedirle esto a Forex Factory en cada visita del sitio es lo que causaba los 429.
  async scheduled(event, env, ctx) {
    if (event.cron === CRON_ROBOT_IPC) {
      ctx.waitUntil(lanzaRobotIpc(env).catch((err) => console.log('[calendario] robot IPC: falló -', String(err))));
      return;
    }
    ctx.waitUntil(refrescaCacheFF(env).catch((err) => console.log('[calendario] cron: falló refrescar Forex Factory -', String(err))));
  },

  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': 'https://juanskillcash.com',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (request.method === 'POST' && url.pathname === '/bls-ipc') return recibeIpcDelRobot(request, env, url);
    if (url.pathname === '/robot-ipc-estado') {
      // diagnóstico sin secretos: ¿hay día de IPC hoy?, ¿hay llaves puestas?, ¿qué guardó el robot?
      const kv = env.CALENDARIO_KV;
      const hoy = fechaEnZona(new Date().toISOString(), 'America/New_York');
      const info = {
        hoyNY: hoy,
        blsHoy: await buscaBlsDelDia(env, hoy),
        mesEsperado: mesAnteriorDe(hoy),
        series: BLS_MAP,
        blsApiKey: !!env.BLS_API_KEY, githubToken: !!env.GITHUB_TOKEN,
        lanzado: kv ? await kv.get(ROBOT_KV_PREFIX + hoy) : null,
        guardado: kv ? await kv.get(BLS_KV_PREFIX + hoy, 'json') : null,
      };
      if (url.searchParams.get('lanzar') === '1' && url.searchParams.get('clave') && url.searchParams.get('clave') === env.BLS_API_KEY) {
        info.lanzamiento = await lanzaRobotIpc(env, { forzar: true, prueba: true });
      }
      return new Response(JSON.stringify(info, null, 1), { headers: { 'Content-Type': 'application/json' } });
    }
    const cache = caches.default;
    // CACHE_VERSION: subirla en cada cambio de formato/traducciones para descartar de golpe las
    // copias viejas que cada centro de datos de Cloudflare tiene guardadas (caches.default es
    // POR centro de datos - se vio el 4-dic-2026: el servidor ya respondía en español pero a
    // Juan le seguía llegando la copia vieja en inglés de su centro de datos más cercano)
    const cacheUrl = new URL(url.toString());
    cacheUrl.searchParams.set('_cv', CACHE_VERSION);
    const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const h = new Headers(cached.headers);
      h.set('Cache-Control', `public, max-age=${BROWSER_MAX_AGE}`);
      return new Response(cached.body, { status: cached.status, headers: h });
    }

    const ahora = new Date();
    // sin "desde"/"hasta" (filtro "Esta semana" del frontend) NO se calcula una semana propia
    // (lunes-domingo en Bogotá) para filtrar - se descubrió en vivo (15-nov-2026, domingo, Juan:
    // "el calendario ya no sirve") que ff_calendar_thisweek.json de Forex Factory YA "rueda" a la
    // semana siguiente desde el fin de semana (su propio corte de "semana actual" no es
    // lunes-domingo Bogotá), así que nuestra semana calculada (9-15 nov) no coincidía con la
    // semana real que traía el feed (16-22 nov) y el filtro dejaba CERO eventos pasando, todos
    // los fines de semana, sin que Forex Factory ni el cron fallaran en lo absoluto. Mejor
    // confiar en el corte de semana que YA trae el propio feed (para eso existe
    // "thisweek.json") en vez de recalcularlo nosotros con una definición distinta.
    let desdeUtc = null, hastaUtc = null;
    const desdeParam = url.searchParams.get('desde');
    const hastaParam = url.searchParams.get('hasta');
    if (desdeParam && hastaParam) {
      desdeUtc = new Date(desdeParam + 'T00:00:00Z');
      hastaUtc = new Date(hastaParam + 'T23:59:59Z');
      if (Number.isNaN(desdeUtc.getTime()) || Number.isNaN(hastaUtc.getTime()) || hastaUtc < desdeUtc) {
        return new Response(JSON.stringify({ error: '"desde"/"hasta" inválidos (formato YYYY-MM-DD)' }), {
          status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }
      const rangoDias = (hastaUtc.getTime() - desdeUtc.getTime()) / 86400000;
      if (rangoDias > MAX_RANGE_DAYS) {
        return new Response(JSON.stringify({ error: 'el rango máximo entre "desde" y "hasta" es de ' + MAX_RANGE_DAYS + ' días' }), {
          status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }
    }

    const paisesParam = url.searchParams.get('paises');
    const paises = paisesParam
      ? paisesParam.split(',').map((p) => p.trim().toUpperCase()).filter((p) => COUNTRY_WHITELIST.includes(p))
      : COUNTRY_WHITELIST.slice();
    if (paises.length === 0) {
      return new Response(JSON.stringify({ error: '"paises" inválido - usa alguno de: ' + COUNTRY_WHITELIST.join(', ') }), {
        status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }
    const divisasPermitidas = new Set(paises.map((p) => PAIS_A_DIVISA_FF[p]).filter(Boolean));

    const debugWanted = url.searchParams.get('debug') === '1';
    // fredApiKeyConfigurado: solo dice SI/NO hay secreto puesto (nunca el valor) - para poder
    // diagnosticar desde afuera por qué el respaldo FRED nunca entra en acción, sin tener que
    // adivinar entre "no hay alias de Nasdaq" y "falta el secreto FRED_API_KEY"
    const debugInfo = debugWanted ? { nasdaq: {}, fred: {}, fredApiKeyConfigurado: !!env.FRED_API_KEY } : null;
    // ?debug=1&probarFred=1 (9-dic-2026): prueba la clave de FRED con una consulta real (serie DFEDTARU)
    // aunque ningún evento la necesite en ese momento - responde solo OK/error, nunca la clave
    if (debugInfo && url.searchParams.get('probarFred') === '1' && env.FRED_API_KEY) {
      try {
        const obs = await obtieneObservacionesFred('DFEDTARU', env.FRED_API_KEY);
        debugInfo.pruebaFred = { ok: true, obsMasNueva: obs[0] || null };
      } catch (err) {
        debugInfo.pruebaFred = { ok: false, error: String(err) };
      }
    }

    // 1) Forex Factory - PRIMERO Supabase (GitHub Actions la mantiene al día, ver comentario
    // grande al inicio del archivo); si no está disponible todavía (Juan no ha corrido el SQL,
    // o Supabase no respondió) o también está vieja, cae al camino viejo: KV (que el Cron
    // Trigger de abajo sigue refrescando como respaldo) y, si el KV también está vacío, un
    // fetch directo de arranque.
    let ffCache = null;
    let ffDesactualizado = false;
    let ffFuente = null;

    const ffSupabase = await leerFFDesdeSupabase(env);
    if (ffSupabase) {
      ffCache = ffSupabase;
      ffFuente = 'supabase';
      ffDesactualizado = Date.now() - Date.parse(ffCache.actualizado) > FF_STALE_AFTER_MS;
    }

    if (!ffCache || ffDesactualizado) {
      const ffKv = env.CALENDARIO_KV ? await env.CALENDARIO_KV.get(FF_KV_KEY, 'json') : null;
      if (ffKv && (!ffCache || Date.parse(ffKv.actualizado) > Date.parse(ffCache.actualizado))) {
        ffCache = ffKv;
        ffFuente = 'kv';
        ffDesactualizado = Date.now() - Date.parse(ffCache.actualizado) > FF_STALE_AFTER_MS;
      }
      if (!ffCache) {
        try {
          const eventos = await refrescaCacheFF(env);
          ffCache = { eventos, actualizado: new Date().toISOString() };
          ffFuente = 'directo';
          ffDesactualizado = false;
        } catch (err) {
          if (debugInfo) debugInfo.ffError = String(err);
          return new Response(JSON.stringify({
            error: 'No se pudo obtener el calendario (Forex Factory, Supabase y KV fallaron - no hay ninguna copia guardada)',
            ...(debugWanted ? { debug: debugInfo } : {}),
          }), { status: 503, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
        }
      }
    }
    // ?debug=1&forzar=1 - fuerza un refresco real de Forex Factory ahora mismo (sin esperar al
    // cron) y reporta el error EXACTO si falla - para diagnosticar en el momento por que la
    // copia en KV quedo vieja (ej. Forex Factory devolviendo 429/403 a las IPs de Cloudflare)
    // en vez de tener que esperar hasta 30 min al siguiente tick del cron para verlo.
    if (debugWanted && url.searchParams.get('forzar') === '1') {
      try {
        const eventosFrescos = await refrescaCacheFF(env);
        ffCache = { eventos: eventosFrescos, actualizado: new Date().toISOString() };
        ffDesactualizado = false;
        if (debugInfo) debugInfo.forzado = { ok: true };
      } catch (err) {
        if (debugInfo) debugInfo.forzado = { ok: false, error: String(err) };
      }
    }
    if (debugInfo) debugInfo.ff = { fuente: ffFuente, actualizado: ffCache.actualizado, eventos: ffCache.eventos.length, desactualizado: ffDesactualizado };

    // 2) filtra por rango de fechas (si se pidió uno explícito) y países pedidos - sin
    // "desde"/"hasta" (desdeUtc/hastaUtc quedan null) no se filtra por fecha en absoluto, se
    // confía en el corte de semana que ya trae el propio ff_calendar_thisweek.json
    const filtrados = ffCache.eventos.filter((e) => {
      const t = Date.parse(e.fechaUTC);
      if (Number.isNaN(t)) return false;
      if (desdeUtc && t < desdeUtc.getTime()) return false;
      if (hastaUtc && t > hastaUtc.getTime()) return false;
      return divisasPermitidas.has(e.divisa);
    });

    // 3) trae de Nasdaq SOLO los días (en hora de Nueva York) que de verdad hacen falta
    const diasNecesarios = [...new Set(filtrados.map((e) => fechaEnZona(e.fechaUTC, 'America/New_York')))];
    const filasNasdaqPorDia = {};
    const ctx = { paginas: new Map(), actuales: await leeActuales(env), nuevos: false };
    await Promise.all(diasNecesarios.map(async (dia) => {
      filasNasdaqPorDia[dia] = await obtenerDeNasdaq(dia, debugInfo && debugInfo.nasdaq, env);
    }));

    // 4) enriquece cada evento con el "actual" (Nasdaq primero, FRED de respaldo si aplica)
    const eventos = await Promise.all(filtrados.map((e) => enriqueceConActual(e, filasNasdaqPorDia, env, debugInfo && debugInfo.nasdaq, debugInfo && debugInfo.fred, ctx)));

    await guardaActuales(env, ctx);

    // 5) días pedidos que Forex Factory todavía no cubre (la semana que viene, antes de que su
    // feed ruede el domingo) - se arman desde Nasdaq (ver eventosDesdeNasdaq) y, si Nasdaq no contesta, desde la agenda
    // oficial (ver agendaOficial)
    let preliminar = false;
    if (desdeUtc && hastaUtc) {
      const ultimoDiaFF = ffCache.eventos.reduce((max, e) => {
        const d = Date.parse(e.fechaUTC) ? fechaEnZona(e.fechaUTC, 'America/New_York') : null;
        return d && d > max ? d : max;
      }, '0000-00-00');
      const diasFaltantes = [];
      for (let d = desdeParam; d <= hastaParam; d = sumaDias(d, 1)) {
        if (d > ultimoDiaFF) diasFaltantes.push(d);
      }
      if (debugInfo) debugInfo.semanaSiguiente = { ultimoDiaFF, diasDesdeNasdaq: diasFaltantes };
      const porDia = await Promise.all(diasFaltantes.map(async (dia) => {
        const filas = filasNasdaqPorDia[dia] || await obtenerDeNasdaq(dia, debugInfo && debugInfo.nasdaq, env);
        if (debugInfo && filas[0]) debugInfo.semanaSiguiente.ejemploFila = filas[0];
        return eventosDesdeNasdaq(dia, filas);
      }));
      let nuevos = porDia.flat();
      if (!nuevos.length && diasFaltantes.length) {
        nuevos = await agendaOficial(diasFaltantes, env, debugInfo);
        preliminar = nuevos.length > 0;
      }
      for (const ev of nuevos) {
        const t = Date.parse(ev.fechaUTC);
        if (t < desdeUtc.getTime() || t > hastaUtc.getTime()) continue;
        if (!divisasPermitidas.has(ev.divisa)) continue;
        eventos.push(ev);
      }
    }
    eventos.sort((a, b) => Date.parse(a.fechaUTC) - Date.parse(b.fechaUTC));

    const ttlSegundos = calculaTtlSegundos(eventos, ahora.getTime());
    const body = JSON.stringify({
      fuente: ffDesactualizado ? 'Forex Factory (copia desactualizada)' : 'Forex Factory',
      actualizado: ahora.toISOString(),
      desactualizado: ffDesactualizado,
      preliminar, // true = fechas de la agenda oficial, todavía sin previsión
      eventos,
      ...(debugWanted ? { debug: debugInfo } : {}),
    });
    // el caché de Cloudflare guarda la copia por ttlSegundos; al navegador se le dice máximo
    // BROWSER_MAX_AGE - antes también guardaba 15 min y no se enteraba de nada nuevo en ese tiempo
    const headersBase = { 'Content-Type': 'application/json', ...corsHeaders };
    if (!debugWanted) {
      await cache.put(cacheKey, new Response(body, { headers: { ...headersBase, 'Cache-Control': `public, max-age=${ttlSegundos}` } }));
    }
    return new Response(body, { headers: { ...headersBase, 'Cache-Control': `public, max-age=${Math.min(ttlSegundos, BROWSER_MAX_AGE)}` } });
  },
};
