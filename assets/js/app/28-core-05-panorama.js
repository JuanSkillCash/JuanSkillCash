// Modulo "core-05-panorama" de lo que antes era assets/js/app.js (lineas 17889-18471), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ---- dominancia BTC / USDT ---- */
let lastDominanceUpdate = null; // guarda cuándo llegó el último dato exitoso, para el relojito
let dominanceFallo = false;      // la última consulta no contestó: se dice, y se vuelve a intentar en 1 minuto

async function loadMarketDominance(){
  const btcValueEl = document.getElementById('btcDomValue');
  const btcSubEl = document.getElementById('btcDomSub');
  const usdtValueEl = document.getElementById('usdtDomValue');
  const usdtSubEl = document.getElementById('usdtDomSub');
  try{
    const res = await skcFetch(cgUrl('https://api.coingecko.com/api/v3/global'));
    const json = await res.json();
    const pct = json.data && json.data.market_cap_percentage;
    if(!pct) throw new Error('sin datos');
    const btcPct = pct.btc;
    const usdtPct = pct.usdt;
    if(typeof btcPct === 'number'){
      btcValueEl.classList.remove('skeleton');
      animateNumber(btcValueEl, btcPct, { decimals: 1, suffix: '%' });
      btcSubEl.textContent = 'del market cap total cripto';
    } else {
      btcValueEl.classList.remove('skeleton');
      btcValueEl.textContent = '—';
      btcSubEl.textContent = 'No disponible';
    }
    if(typeof usdtPct === 'number'){
      usdtValueEl.classList.remove('skeleton');
      animateNumber(usdtValueEl, usdtPct, { decimals: 1, suffix: '%' });
      usdtSubEl.textContent = 'del market cap total cripto';
    } else {
      usdtValueEl.classList.remove('skeleton');
      usdtValueEl.textContent = '—';
      usdtSubEl.textContent = 'No disponible';
    }
    lastDominanceUpdate = Date.now();
    dominanceFallo = false;
  } catch(err){
    dominanceFallo = true;
    setTimeout(loadMarketDominance, 60000);
    // si ya había un dato bueno, se queda (el relojito dice de cuándo es)
    if(lastDominanceUpdate){ updateDominanceTimestampLabel(); return; }
    btcValueEl.classList.remove('skeleton');
    btcValueEl.textContent = '😶';
    btcSubEl.textContent = 'No disponible ahora';
    usdtValueEl.classList.remove('skeleton');
    usdtValueEl.textContent = '😶';
    usdtSubEl.textContent = 'No disponible ahora';
  }
  updateDominanceTimestampLabel();
}
// este tablero solo se ve en la portada: en las paginas propias no se pide nada
const skcEnPortada = !window.SKC_PAGE || !!window.SKC_PAGE.home;
if(skcEnPortada) loadMarketDominance();
if(skcEnPortada) setInterval(loadMarketDominance, 1800000); // se refresca solo cada 30 minutos

/* ---- minigráficos de 30 días + variación % de Dominancia BTC/USDT (duodécima vuelta,
   28-nov-2026: Juan pidió que el % y el gráfico de ambas Dominancias fueran de 30 días en vez
   de 7) ----
   Reutiliza fetchCryptocapSeries (ya definida más arriba, misma fuente - tabla Supabase
   cryptocap_history - que ya usan los paneles de detalle de Dominancia BTC/USDT), así que no
   hay ninguna API nueva ni dependencia nueva. Se pide una sola vez (el histórico diario no
   cambia dentro de la sesión) en vez de cada 30 min como el valor de hoy. Si falla, el
   minigráfico simplemente se queda vacío - nunca se dibuja con datos inventados. */
// Monótona cúbica (Fritsch-Carlson, el mismo método que d3.curveMonotoneX) en vez de Catmull-Rom:
// con 31 puntos diarios y un zigzag real (sube-baja-sube), Catmull-Rom puede "pasarse" más
// allá del valor real entre dos puntos (overshoot) - como el SVG recorta lo que sale del
// viewBox, eso se veía con la curva cortada/rara en los picos ("se sigue viendo feo" - Juan).
// Monótona garantiza que la curva NUNCA se pase del valor real entre dos puntos consecutivos,
// sigue pasando exactamente por cada dato real, y se ve igual de suave.
function monotoneSvgPath(points){
  const n = points.length;
  if(n < 2) return '';
  if(n === 2) return 'M' + points[0][0].toFixed(1) + ',' + points[0][1].toFixed(1) + ' L' + points[1][0].toFixed(1) + ',' + points[1][1].toFixed(1);
  const dx = [], d = [];
  for(let i = 0; i < n - 1; i++){
    dx[i] = points[i + 1][0] - points[i][0];
    d[i] = (points[i + 1][1] - points[i][1]) / dx[i];
  }
  const m = new Array(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for(let i = 1; i < n - 1; i++){
    m[i] = (d[i - 1] < 0) !== (d[i] < 0) ? 0 : (d[i - 1] + d[i]) / 2;
  }
  for(let i = 0; i < n - 1; i++){
    if(d[i] === 0){ m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i];
    if(a < 0) m[i] = 0;
    if(b < 0) m[i + 1] = 0;
    const s = a * a + b * b;
    if(s > 9){
      const tau = 3 / Math.sqrt(s);
      m[i] = tau * a * d[i];
      m[i + 1] = tau * b * d[i];
    }
  }
  let path = 'M' + points[0][0].toFixed(1) + ',' + points[0][1].toFixed(1);
  for(let i = 0; i < n - 1; i++){
    const x0 = points[i][0], y0 = points[i][1];
    const x1 = points[i + 1][0], y1 = points[i + 1][1];
    const c1x = x0 + dx[i] / 3, c1y = y0 + m[i] * dx[i] / 3;
    const c2x = x1 - dx[i] / 3, c2y = y1 - m[i + 1] * dx[i] / 3;
    path += ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + x1.toFixed(1) + ',' + y1.toFixed(1);
  }
  return path;
}
// solo los ultimos `n` dias de una serie (minigraficos de 30 dias de la portada: antes bajaban los ~8 años completos)
async function fetchCryptocapRecent(symbolFull, n){
  const r = await sbClient.from('cryptocap_history').select('datetime,close').eq('symbol', symbolFull).order('datetime', { ascending: false }).limit(n);
  if(r.error) throw r.error;
  return (r.data || []).reverse().map(p => ({ t: Date.parse(p.datetime), c: Number(p.close) })).filter(p => isFinite(p.t) && isFinite(p.c));
}
async function renderDomSparkline(svgId, changeElId, symbolFull){
  const svgEl = document.getElementById(svgId);
  const changeEl = document.getElementById(changeElId);
  if(!svgEl || !changeEl) return;
  try{
    const series = await fetchCryptocapRecent(symbolFull, 31);
    if(!series || series.length < 2) return;
    // 31 puntos diarios = 30 días de variación (de hoy a hace 30 días) - antes eran 8 puntos (7d),
    // Juan pidió que tanto el % como el minigráfico reflejen los últimos 30 días (28-nov-2026)
    const last31 = series.slice(-31);
    const vals = last31.map(p => p.c);
    const minV = Math.min(...vals), maxV = Math.max(...vals);
    const range = (maxV - minV) || 1;
    const w = 100, h = 34, pad = 3;
    const points = vals.map((v, i) => [
      pad + (i / (vals.length - 1)) * (w - pad * 2),
      pad + (1 - (v - minV) / range) * (h - pad * 2)
    ]);
    const pathEl = svgEl.querySelector('path');
    if(pathEl) pathEl.setAttribute('d', monotoneSvgPath(points));
    const first = vals[0], last = vals[vals.length - 1];
    const changePct = first !== 0 ? ((last - first) / first) * 100 : 0;
    const sign = changePct > 0 ? '+' : '';
    changeEl.textContent = sign + changePct.toFixed(2) + '% (30d)';
    changeEl.classList.remove('up', 'down', 'flat');
    changeEl.classList.add(changePct > 0.01 ? 'up' : changePct < -0.01 ? 'down' : 'flat');
  } catch(err){
    // sin histórico disponible ahora mismo - el minigráfico/variación se quedan vacíos, nunca inventados
  }
}
function loadDominanceSparklines(){
  renderDomSparkline('btcDomSpark', 'btcDomChange', 'CRYPTOCAP:BTC.D');
  renderDomSparkline('usdtDomSpark', 'usdtDomChange', 'CRYPTOCAP:USDT.D');
}
if(skcEnPortada) loadDominanceSparklines();

/* ---- logos reales de BTC/USDT (una sola vez - no cambian, así que no hace falta refrescarlos) ----
   Mismo endpoint de CoinGecko que ya usa el resto del sitio (coins/markets), pidiendo solo estos
   2 ids puntuales - no es una API nueva, es la misma que loadMarketDominance/fetchCryptoPriceUSD. */
async function loadDominanceLogos(){
  try{
    const byId = await skcCoinLogos(['bitcoin', 'tether']);
    [['bitcoin', 'btcLogoImg'], ['tether', 'usdtLogoImg']].forEach(([coinId, imgId]) => {
      const logo = byId[coinId];
      const img = document.getElementById(imgId);
      if(logo && img){
        img.addEventListener('load', () => {
          img.classList.add('loaded');
          const wrap = img.closest('.dom-card-logo-wrap');
          if(wrap) wrap.classList.add('has-img');
        }, { once: true });
        img.src = logo.replace('/small/', '/large/');
      }
    });
  } catch(err){
    // sin logos reales disponibles ahora - se queda el ícono de contorno ya existente
  }
}
if(skcEnPortada) loadDominanceLogos();

/* ---- relojito "actualizado hace X min" — matemática pura, no vuelve a pedir el dato ---- */
function updateDominanceTimestampLabel(){
  const el = document.getElementById('dominanceUpdatedText');
  if(!el) return;
  if(!lastDominanceUpdate){
    el.textContent = dominanceFallo ? 'Dominancia sin respuesta · reintentando' : 'Dominancia — cargando…';
    return;
  }
  const elapsedSec = Math.floor((Date.now() - lastDominanceUpdate) / 1000);
  let when;
  if(elapsedSec < 60) when = 'justo ahora';
  else if(elapsedSec < 3600) when = 'hace ' + Math.floor(elapsedSec / 60) + ' min';
  else when = 'hace ' + Math.floor(elapsedSec / 3600) + ' h';
  el.textContent = 'Dominancia actualizada ' + when + ' · cada 30 min';
}
setInterval(updateDominanceTimestampLabel, 15000); // el texto se refresca cada 15s, sin volver a pedir nada a la API

/* ---- countdown al próximo halving de Bitcoin (matemática de bloques, sin API) ---- */
// Referencia real: bloque 840.000 minado el 20 abr 2024 00:09:27 UTC (fuente: mempool.space)
// Próximo halving: bloque 1.050.000 (840.000 + 210.000), con el tiempo objetivo de 10 min/bloque de la red.
// Esto da como estimado el 17 abr 2028 — coincide con la proyección pública de CoinGecko.
const HALVING_REF_DATE = new Date('2024-04-20T00:09:27Z');
const HALVING_REF_BLOCK = 840000;
const HALVING_TARGET_BLOCK = 1050000;
const HALVING_AVG_BLOCK_SECONDS = 600;
const HALVING_PROJECTED_DATE = new Date(HALVING_REF_DATE.getTime() + (HALVING_TARGET_BLOCK - HALVING_REF_BLOCK) * HALVING_AVG_BLOCK_SECONDS * 1000);

function updateHalvingCountdown(){
  // hay dos copias de este widget en la página (el dashboard principal y dentro de la
  // herramienta de Ciclos de Halving) — se actualizan ambas a la vez por clase compartida
  const valueEls = document.querySelectorAll('.halving-countdown-value');
  const subEls = document.querySelectorAll('.halving-countdown-sub');
  const barEls = document.querySelectorAll('.halving-countdown-bar');
  const now = new Date();
  const msRemaining = HALVING_PROJECTED_DATE.getTime() - now.getTime();

  const pctEl = document.getElementById('halvingPct');
  if(msRemaining <= 0){
    valueEls.forEach(el => el.textContent = '¡Ya pasó! 🎉');
    subEls.forEach(el => el.textContent = 'Bloque 1.050.000 alcanzado (estimado)');
    barEls.forEach(el => el.style.width = '100%');
    if(pctEl) pctEl.textContent = '100%';
    return;
  }

  const totalSeconds = Math.floor(msRemaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const valueText = days + 'd ' + String(hours).padStart(2, '0') + 'h ' + String(minutes).padStart(2, '0') + 'm ' + String(seconds).padStart(2, '0') + 's';
  valueEls.forEach(el => el.textContent = valueText);

  const secondsSinceRef = (now.getTime() - HALVING_REF_DATE.getTime()) / 1000;
  const estimatedBlock = Math.min(HALVING_TARGET_BLOCK, HALVING_REF_BLOCK + Math.floor(secondsSinceRef / HALVING_AVG_BLOCK_SECONDS));
  const progressPct = Math.min(100, Math.max(0, ((estimatedBlock - HALVING_REF_BLOCK) / (HALVING_TARGET_BLOCK - HALVING_REF_BLOCK)) * 100));
  barEls.forEach(el => el.style.width = progressPct + '%');
  const subText = 'Bloque ≈' + estimatedBlock.toLocaleString('es-ES') + ' de 1.050.000 (estimado)';
  subEls.forEach(el => el.textContent = subText);
  if(pctEl) pctEl.textContent = progressPct.toFixed(1) + '%';
}
updateHalvingCountdown();
setInterval(updateHalvingCountdown, 1000);

document.getElementById('halvingSectionBox').addEventListener('click', () => {
  showCategoryDetail('indicadores');
  jumpToIndicator('halving');
});
document.getElementById('btcDomCard').addEventListener('click', () => {
  showCategoryDetail('indicadores');
  jumpToIndicator('dombtc');
});
document.getElementById('usdtDomCard').addEventListener('click', () => {
  showCategoryDetail('indicadores');
  jumpToIndicator('domusdt');
});

/* ---- reloj de sesiones de mercado (sin API, matemática de horarios) ---- */
// Horarios de apertura/cierre en la hora LOCAL de cada plaza (con su propio horario de verano
// resuelto automáticamente por Intl — nunca hay que actualizar esto a mano).
// "name" (con continente, ej. "Asia (Tokio)") sigue usándose en aria-label/title del botón de
// campana - ahí sí ayuda al lector de pantalla a ubicar la sesión. "city" (Juan, 27-nov-2026:
// "uno ya sabe" el continente, quítalo) es SOLO para el texto visible de la tarjeta.
const MARKET_SESSIONS = [
  { id: 'tokyo', name: 'Asia (Tokio)', city: 'Tokio', flagAlt: 'Bandera de Japón', tz: 'Asia/Tokyo', openSec: 9 * 3600, closeSec: 15.5 * 3600 },
  { id: 'london', name: 'Europa (Londres)', city: 'Londres', flagAlt: 'Bandera del Reino Unido', tz: 'Europe/London', openSec: 8 * 3600, closeSec: 16.5 * 3600 },
  { id: 'ny', name: 'EE. UU. (N. York)', city: 'Nueva York', flagAlt: 'Bandera de Estados Unidos', tz: 'America/New_York', openSec: 9.5 * 3600, closeSec: 16 * 3600 }
];

// Dibujadas a mano en SVG en vez de usar el emoji de bandera (🇯🇵🇬🇧🇺🇸): en Windows (y otros
// sistemas sin fuente de emoji de banderas instalada) el navegador no tiene cómo dibujar esos
// emojis y cae de vuelta al código de 2 letras del país ("JP","GB","US") en texto plano - Juan
// lo reportó con una captura real de su pantalla. Con SVG propio se ve igual en cualquier lado.
const MARKET_FLAG_SVG = {
  tokyo: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.6" fill="#bc002d"/></svg>',
  london: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0 24 16M24 0 0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" stroke-width="1.3"/><path d="M12 0V16M0 8H24" stroke="#fff" stroke-width="5.2"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.1"/></svg>',
  ny: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><g fill="#B22234"><rect y="0" width="24" height="1.23"/><rect y="2.46" width="24" height="1.23"/><rect y="4.92" width="24" height="1.23"/><rect y="7.38" width="24" height="1.23"/><rect y="9.84" width="24" height="1.23"/><rect y="12.3" width="24" height="1.23"/><rect y="14.77" width="24" height="1.23"/></g><rect width="10" height="8.6" fill="#3C3B6E"/></svg>'
};

// Horario de apertura/cierre de cada bolsa, en SU PROPIA hora local (no convertida a la
// del visitante) - pedido explícito de Juan: "que aparezca a qué horas va a estar abierta".
function sessionLocalHoursLabel(session, closeSec){
  closeSec = closeSec || session.closeSec;
  const openHour = Math.floor(session.openSec / 3600);
  const openMin = Math.round((session.openSec % 3600) / 60);
  const closeHour = Math.floor(closeSec / 3600);
  const closeMin = Math.round((closeSec % 3600) / 60);
  return formatTime12h(openHour, openMin) + ' – ' + formatTime12h(closeHour, closeMin);
}

// Festivos y cierres temprano de cada bolsa, CALCULADOS para cualquier año con la regla oficial de cada una (22-dic-2026:
// antes era una lista escrita a mano que se acababa el 31-dic-2026). Comprobado contra las listas oficiales en
// scripts/test_festivos_bolsas.js. Lo único que no se puede calcular son los cierres extraordinarios (un duelo nacional).
// Devuelve { cerrado: Set('AAAA-MM-DD'), temprano: { 'AAAA-MM-DD': segundos de cierre } }.
const marketHolidaysCache = {};
function marketHolidays(id, year){
  const key = id + year;
  if(marketHolidaysCache[key]) return marketHolidaysCache[key];
  const D = (m, d) => new Date(Date.UTC(year, m - 1, d));
  const add = (date, days) => new Date(date.getTime() + days * 86400000);
  const iso = date => date.toISOString().slice(0, 10);
  const dow = date => date.getUTCDay(); // 0 = domingo ... 6 = sábado
  const nth = (m, wd, n) => D(m, 1 + ((wd - dow(D(m, 1)) + 7) % 7) + (n - 1) * 7);
  const lastMon = m => { const end = new Date(Date.UTC(year, m, 0)); return add(end, -((dow(end) + 6) % 7)); };
  const isWeekday = date => dow(date) % 6 !== 0;
  const easter = (() => { // domingo de Pascua (calendario gregoriano)
    const a = year % 19, b = Math.floor(year / 100), c = year % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return D(Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
  })();
  const cerrado = new Set(), temprano = {};
  const close = date => cerrado.add(iso(date));

  if(id === 'ny'){
    // si cae domingo pasa al lunes; si cae sábado, al viernes - menos Año Nuevo, que en sábado no se corre
    const observed = (date, satToFri) => { if(dow(date) === 0) close(add(date, 1)); else if(dow(date) !== 6) close(date); else if(satToFri) close(add(date, -1)); };
    observed(D(1, 1), false);
    [D(6, 19), D(7, 4), D(12, 25)].forEach(d => observed(d, true));
    [nth(1, 1, 3), nth(2, 1, 3), add(easter, -2), lastMon(5), nth(9, 1, 1), nth(11, 4, 4)].forEach(close);
    // cierre a la 1 p.m.: víspera del 4 de julio, viernes de Acción de Gracias y Nochebuena
    [D(7, 3), add(nth(11, 4, 4), 1), D(12, 24)].forEach(d => { if(isWeekday(d) && !cerrado.has(iso(d))) temprano[iso(d)] = 13 * 3600; });
  } else if(id === 'london'){
    const substitute = date => { let d = date; while(!isWeekday(d) || cerrado.has(iso(d))) d = add(d, 1); close(d); };
    substitute(D(1, 1));
    [add(easter, -2), add(easter, 1), nth(5, 1, 1), lastMon(5), lastMon(8)].forEach(close);
    if(isWeekday(D(12, 26))) close(D(12, 26)); // si San Esteban cae entre semana es suyo; el de Navidad se corre después
    substitute(D(12, 25));
    if(!isWeekday(D(12, 26))) substitute(D(12, 26));
    // cierre 12:30 el último día hábil antes de Navidad y de Año Nuevo
    [24, 31].forEach(day => { let d = D(12, day); while(!isWeekday(d) || cerrado.has(iso(d))) d = add(d, -1); temprano[iso(d)] = 12.5 * 3600; });
  } else if(id === 'tokyo'){
    const leap = Math.floor((year - 1980) / 4), equinox = base => Math.floor(base + 0.242194 * (year - 1980)) - leap;
    const national = [D(1, 1), nth(1, 1, 2), D(2, 11), D(2, 23), D(3, equinox(20.8431)), D(4, 29), D(5, 3), D(5, 4), D(5, 5), nth(7, 1, 3), D(8, 11), nth(9, 1, 3), D(9, equinox(23.2488)), nth(10, 1, 2), D(11, 3), D(11, 23)];
    const set = new Set(national.map(iso));
    national.forEach(d => { if(set.has(iso(add(d, 2))) && !set.has(iso(add(d, 1)))) set.add(iso(add(d, 1))); }); // un día entre dos festivos
    national.forEach(d => { if(dow(d) !== 0) return; let n = add(d, 1); while(set.has(iso(n))) n = add(n, 1); set.add(iso(n)); }); // si cae domingo
    set.forEach(d => cerrado.add(d));
    [D(1, 2), D(1, 3), D(12, 31)].forEach(close); // la bolsa además descansa en Año Nuevo
  }
  return marketHolidaysCache[key] = { cerrado, temprano };
}

function getZoneDateStr(timeZone, date){
  // 'en-CA' da directamente el formato AAAA-MM-DD, cómodo para comparar contra la lista de festivos
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}
function getZoneWeekday(timeZone, date){
  return new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(date); // 'Mon','Tue'...'Sat','Sun'
}
function isMarketDayOpen(session, date){
  const weekday = getZoneWeekday(session.tz, date);
  if(weekday === 'Sat' || weekday === 'Sun') return false;
  const dateStr = getZoneDateStr(session.tz, date);
  return !marketHolidays(session.id, Number(dateStr.slice(0, 4))).cerrado.has(dateStr);
}
// hora de cierre de HOY en esa bolsa (los días de cierre temprano es otra)
function marketCloseSec(session, date){
  const dateStr = getZoneDateStr(session.tz, date);
  return marketHolidays(session.id, Number(dateStr.slice(0, 4))).temprano[dateStr] || session.closeSec;
}
function computeSecondsUntilNextOpen(session, now, totalSecondsToday, todayIsValid){
  if(todayIsValid && totalSecondsToday < session.openSec){
    return session.openSec - totalSecondsToday;
  }
  for(let daysAhead = 1; daysAhead <= 10; daysAhead++){
    const candidateDate = new Date(now.getTime() + daysAhead * 86400000);
    if(isMarketDayOpen(session, candidateDate)){
      const dateStr = getZoneDateStr(session.tz, candidateDate);
      const [yy, mo, dd] = dateStr.split('-').map(n => parseInt(n, 10));
      const openHour = Math.floor(session.openSec / 3600);
      const openMin = Math.round((session.openSec % 3600) / 60);
      const asUTC = Date.UTC(yy, mo - 1, dd, openHour, openMin, 0);
      const offset = getTzOffsetMinutes(session.tz, candidateDate);
      const openInstant = new Date(asUTC - offset * 60000);
      return Math.max(1, Math.round((openInstant.getTime() - now.getTime()) / 1000));
    }
  }
  return session.openSec; // resguardo por seguridad, no debería llegar aquí
}

function getZoneSecondsSinceMidnight(timeZone, date){
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const parts = fmt.formatToParts(date);
  const get = (type) => parseInt(parts.find(p => p.type === type).value, 10);
  const hour = get('hour') % 24;
  const minute = get('minute');
  const second = get('second');
  return { hour, minute, second, totalSeconds: hour * 3600 + minute * 60 + second };
}

function formatCountdown(totalSeconds){
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  return String(h).padStart(2, '0') + 'h ' + String(m).padStart(2, '0') + 'm ' + String(s).padStart(2, '0') + 's';
}

function renderMarketSessions(){
  const row = document.getElementById('marketSessionsRow');
  if(row.children.length === 0){
    MARKET_SESSIONS.forEach(session => {
      const card = document.createElement('div');
      // "has-photo session-card--<id>" (Juan, 27-nov-2026): foto real de fondo por ciudad - ver
      // CSS, todo queda bajo .has-photo para no afectar el OTRO uso de .session-card (reloj
      // mundial "Ciudad A/B", sin fotos)
      card.className = 'session-card has-photo session-card--' + session.id;
      card.innerHTML =
        '<button type="button" class="session-bell-btn" id="bell-' + session.id + '" aria-label="Avisarme cuando ' + session.name + ' abra o cierre" title="Sonido solo cuando ' + session.name + ' abre o cierra">' +
          '<svg id="bellIcon-' + session.id + '" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8a5 5 0 0110 0c0 4 1.5 5 1.5 5h-13S5 12 5 8z"/><path d="M8.3 16a1.8 1.8 0 003.4 0"/></svg>' +
        '</button>' +
        '<div class="session-card-label"><span class="session-dot" id="dot-' + session.id + '"></span><span class="session-flag" role="img" aria-label="' + session.flagAlt + '">' + MARKET_FLAG_SVG[session.id] + '</span>' + session.city + '</div>' +
        '<div class="session-main">' +
          '<div class="session-stats">' +
            '<div class="session-stat">' +
              '<div class="session-stat-label">Hora local</div>' +
              '<div class="session-time" id="time-' + session.id + '">—</div>' +
            '</div>' +
            '<div class="session-stat">' +
              '<div class="session-stat-label">Horario</div>' +
              '<div class="session-hours" id="hours-' + session.id + '">' + sessionLocalHoursLabel(session) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="session-status-row"><span class="session-status" id="status-' + session.id + '">—</span><span class="session-countdown" id="countdown-' + session.id + '">—</span></div>' +
        '</div>';
      row.appendChild(card);

      const bellBtn = card.querySelector('#bell-' + session.id);
      bellBtn.addEventListener('click', () => {
        setBellEnabled(session.id, !isBellEnabled(session.id));
        refreshBellButton(session.id);
        if(isBellEnabled(session.id)) playBellChime(5); // probadita corta al activarla, para que sepas cómo suena
      });
      refreshBellButton(session.id);
    });
  }
  updateMarketSessions();
}

function formatTime12h(hour, minute){
  const period = hour >= 12 ? 'PM' : 'AM';
  let h12 = hour % 12;
  if(h12 === 0) h12 = 12;
  return h12 + ':' + String(minute).padStart(2, '0') + ' ' + period;
}
function formatTime12hWithSeconds(hour, minute, second){
  const period = hour >= 12 ? 'PM' : 'AM';
  let h12 = hour % 12;
  if(h12 === 0) h12 = 12;
  return h12 + ':' + String(minute).padStart(2, '0') + ':' + String(second).padStart(2, '0') + ' ' + period;
}

/* ---- campana de apertura/cierre de mercado (audio real incrustado) ----
   Una campana POR sesión (Asia/Europa/EE.UU.), no un interruptor único global - pedido
   explícito: a alguien solo le importa Nueva York, no tiene sentido que le suene con
   las otras dos. Se guardan como un objeto {tokyo:bool, london:bool, ny:bool} en una
   sola llave de localStorage. */
const BELL_STORAGE_KEY = 'skillcash_bell_enabled_sessions';
const marketSessionPrevState = {}; // recuerda si cada sesión estaba abierta o cerrada en el último chequeo

function _readBellPrefs(){
  try{
    const raw = localStorage.getItem(BELL_STORAGE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return (obj && typeof obj === 'object') ? obj : {};
  } catch(err){ return {}; }
}
function isBellEnabled(sessionId){
  return !!_readBellPrefs()[sessionId];
}
function setBellEnabled(sessionId, enabled){
  try{
    const obj = _readBellPrefs();
    obj[sessionId] = enabled;
    localStorage.setItem(BELL_STORAGE_KEY, JSON.stringify(obj));
  } catch(err){ /* sin almacenamiento */ }
}
function refreshBellButton(sessionId){
  const btn = document.getElementById('bell-' + sessionId);
  const icon = document.getElementById('bellIcon-' + sessionId);
  if(!btn) return;
  const enabled = isBellEnabled(sessionId);
  btn.classList.toggle('active', enabled);
  btn.setAttribute('aria-label', (enabled ? 'Desactivar' : 'Activar') + ' sonido para esta sesión');
  if(icon){
    icon.innerHTML = enabled
      ? '<path d="M5 8a5 5 0 0110 0c0 4 1.5 5 1.5 5h-13S5 12 5 8z"/><path d="M8.3 16a1.8 1.8 0 003.4 0"/>'
      : '<path d="M5 8a5 5 0 0110 0c0 4 1.5 5 1.5 5h-13S5 12 5 8z"/><path d="M8.3 16a1.8 1.8 0 003.4 0"/><line x1="2.5" y1="2.5" x2="17.5" y2="17.5"/>';
  }
}

let bellAudioCtx = null;

function playBellStrikeNoise(ctx, t){
  // el "tink" seco del badajo golpeando el metal, justo antes de que suene el tono
  const duration = 0.045;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for(let i = 0; i < bufferSize; i++){
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(3200, t);
  filter.Q.value = 1.1;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.22, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(t);
  noise.stop(t + duration + 0.01);
}

function playBellChime(ringCount){
  ringCount = ringCount || 5;
  try{
    if(!bellAudioCtx) bellAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = bellAudioCtx;
    const schedule = () => {
      const now = ctx.currentTime;
      const spacing = 0.17; // un poco más rápido
      const baseFreq = 1250; // frecuencia base más aguda, tipo campanita brillante
      // una campana de verdad no suena en una sola nota pura: son varios armónicos
      // "desafinados" entre sí (no múltiplos exactos) sonando juntos, cada uno apagándose
      // a su propio ritmo — eso es lo que le da el timbre metálico característico.
      const partials = [
        { ratio: 1,    gain: 0.30, decay: 1.1 },
        { ratio: 2.01, gain: 0.20, decay: 0.9 },
        { ratio: 2.42, gain: 0.16, decay: 0.7 },
        { ratio: 3.06, gain: 0.11, decay: 0.5 },
        { ratio: 4.18, gain: 0.07, decay: 0.35 }
      ];
      for(let i = 0; i < ringCount; i++){
        const t = now + i * spacing;
        playBellStrikeNoise(ctx, t);
        partials.forEach(p => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq * p.ratio, t);
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(p.gain, t + 0.003);
          gain.gain.exponentialRampToValueAtTime(0.001, t + p.decay);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + p.decay + 0.05);
        });
      }
    };
    // en una pestaña que estuvo mucho rato en reposo, el navegador suspende el AudioContext
    // solo - antes esto se "reanudaba" sin esperar la promesa, asi que a veces se programaban
    // los osciladores sobre un contexto que TODAVIA no estaba corriendo de verdad y no sonaba
    // nada. Ahora se espera a que resume() realmente termine antes de programar la campana.
    if(ctx.state === 'suspended'){
      ctx.resume().then(schedule).catch(() => {});
    } else {
      schedule();
    }
  } catch(err){ /* navegador sin soporte de Web Audio — se ignora en silencio */ }
}

function updateMarketSessions(){
  const now = new Date();

  MARKET_SESSIONS.forEach(session => {
    const { hour, minute, totalSeconds } = getZoneSecondsSinceMidnight(session.tz, now);
    const todayIsValid = isMarketDayOpen(session, now); // ya revisa fin de semana Y festivos de esa bolsa
    const closeSec = marketCloseSec(session, now);
    const isOpen = todayIsValid && totalSeconds >= session.openSec && totalSeconds < closeSec;

    if(marketSessionPrevState[session.id] !== undefined && marketSessionPrevState[session.id] !== isOpen && isBellEnabled(session.id)){
      playBellChime(7);
    }
    marketSessionPrevState[session.id] = isOpen;

    let secondsRemaining;
    if(isOpen){
      secondsRemaining = closeSec - totalSeconds;
    } else {
      secondsRemaining = computeSecondsUntilNextOpen(session, now, totalSeconds, todayIsValid);
    }

    document.getElementById('time-' + session.id).textContent = formatTime12h(hour, minute);
    const hoursEl = document.getElementById('hours-' + session.id);
    const hoursText = sessionLocalHoursLabel(session, closeSec);
    if(hoursEl.textContent !== hoursText) hoursEl.textContent = hoursText;
    hoursEl.title = closeSec !== session.closeSec ? 'Hoy cierra más temprano' : '';
    document.getElementById('dot-' + session.id).className = 'session-dot ' + (isOpen ? 'open' : 'closed');
    document.getElementById('status-' + session.id).className = 'session-status ' + (isOpen ? 'open' : 'closed');
    document.getElementById('status-' + session.id).textContent = isOpen ? 'Abierto' : 'Cerrado';
    document.getElementById('countdown-' + session.id).textContent = (isOpen ? 'Cierra en ' : 'Abre en ') + formatCountdown(secondsRemaining);
  });

  // hora local del usuario, con segundos, detectada automáticamente (sin pedirle el país)
  const footer = document.getElementById('marketSessionsFooter');
  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const cityLabel = userTz.split('/').pop().replace(/_/g, ' ');
  let offsetLabel = '';
  try{
    const offsetParts = new Intl.DateTimeFormat('en-US', { timeZone: userTz, timeZoneName: 'shortOffset' }).formatToParts(now);
    const found = offsetParts.find(p => p.type === 'timeZoneName');
    if(found) offsetLabel = found.value.replace('GMT', 'UTC');
  } catch(err){ /* algunos navegadores viejos no soportan shortOffset */ }
  const { hour: uh, minute: um, second: us } = getZoneSecondsSinceMidnight(userTz, now);
  const userTimeStr = formatTime12hWithSeconds(uh, um, us);
  footer.innerHTML = '🕐 Tu hora — <b>' + cityLabel + (offsetLabel ? ' (' + offsetLabel + ')' : '') + '</b> · ' + userTimeStr;
}

renderMarketSessions();
setInterval(updateMarketSessions, 1000);
// si la pestaña estuvo mucho rato en segundo plano, el navegador frena/congela este setInterval
// para ahorrar bateria - al volver a la pestaña se revisa de una vez (en vez de esperar a que
// el intervalo retome su ritmo normal), para que la campana de una transicion que paso mientras
// no se miraba suene apenas se vuelve a la pestaña, no varios segundos/minutos despues
document.addEventListener('visibilitychange', () => {
  if(!document.hidden) updateMarketSessions();
});

/* si Google/Supabase regresan con un error en la URL (el intento de login con
   Google se hizo desde /login/, con redirectTo de vuelta a esta misma página),
   avisar en vez de quedar en silencio: se manda a /login/ con el motivo para
   que lo muestre ahí mismo, en vez de abrir el modal viejo que ya no existe. */
(function checkOAuthReturnError(){
  const raw = window.location.hash || window.location.search;
  if(!raw || raw.indexOf('error') === -1) return;
  const params = new URLSearchParams(raw.replace(/^[#?]/, ''));
  const errDesc = params.get('error_description') || params.get('error');
  if(errDesc){
    const next = window.location.pathname;
    window.location.href = '/login/?next=' + encodeURIComponent(next) + '&error=' + encodeURIComponent('Google: ' + errDesc.replace(/\+/g, ' '));
  }
})();

// (movida desde 22-tzclock.js: la usa el reloj de sesiones de la portada, que es comun)
function getTzOffsetMinutes(timeZone, date){
  const dtf = new Intl.DateTimeFormat('en-US', { timeZone, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const parts = dtf.formatToParts(date);
  const get = (type) => parseInt(parts.find(p => p.type === type).value, 10);
  const asUTC = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'), get('second'));
  return (asUTC - date.getTime()) / 60000;
}
