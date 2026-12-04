// Modulo "indicadores" de lo que antes era assets/js/app.js (lineas 8424-17888), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= ÍNDICE DE MIEDO Y CODICIA (anclado en el header) ========= */
const FNG_LABELS_ES = {
  'Extreme Fear': 'Miedo extremo',
  'Fear': 'Miedo',
  'Neutral': 'Neutral',
  'Greed': 'Codicia',
  'Extreme Greed': 'Codicia extrema'
};
// CoinMarketCap manda la clasificacion con otras mayusculas ("Extreme fear", "EXTREME_FEAR"...) y la
// busqueda exacta en FNG_LABELS_ES fallaba -> se mostraba en ingles (reporte de Juan, 30-nov-2026).
// Se compara sin mayusculas/espacios/guiones; si aun asi no se reconoce, se deduce del numero.
function fngLabelEs(cls, val){
  const norm = String(cls || '').toLowerCase().replace(/[^a-z]/g, '');
  for(const k in FNG_LABELS_ES){ if(k.toLowerCase().replace(/[^a-z]/g, '') === norm) return FNG_LABELS_ES[k]; }
  const v = Number(val);
  if(!isNaN(v)) return FNG_LABELS_ES[v <= 24 ? 'Extreme Fear' : v <= 44 ? 'Fear' : v <= 55 ? 'Neutral' : v <= 75 ? 'Greed' : 'Extreme Greed'];
  return cls || '';
}
function fngEmoji(val){
  if(val <= 24) return '😱';
  if(val <= 44) return '😟';
  if(val <= 55) return '😐';
  if(val <= 75) return '🙂';
  return '🤑';
}
function fngColorClass(val){
  if(val <= 44) return 'fng-red';
  if(val <= 55) return 'fng-gold';
  return 'fng-green';
}

/* ---- control deslizante de rango de fechas (doble manija), pensado para reutilizarse en
   cualquier gráfico del sitio: dos manijas arrastrables sobre una barra, mapeadas linealmente
   entre la fecha más vieja y la más nueva de los datos ya cargados. onChange(fromMs, toMs) se
   llama en vivo mientras se arrastra (no solo al soltar), para que el gráfico se sienta fluido ---- */
function createDateRangeSlider(containerId, minMs, maxMs, fromMs, toMs, onChange){
  const container = document.getElementById(containerId);
  if(!container) return null;
  container.innerHTML = `
    <div class="drs-hint">🖱️ Arrastra para elegir el rango exacto</div>
    <div class="drs-track">
      <div class="drs-range"></div>
      <div class="drs-thumb" data-thumb="from"></div>
      <div class="drs-thumb" data-thumb="to"></div>
    </div>
    <div class="drs-labels">
      <span data-label="from"></span>
      <span data-label="to"></span>
    </div>
  `;
  const track = container.querySelector('.drs-track');
  const rangeEl = container.querySelector('.drs-range');
  const fromThumb = container.querySelector('[data-thumb="from"]');
  const toThumb = container.querySelector('[data-thumb="to"]');
  const fromLabel = container.querySelector('[data-label="from"]');
  const toLabel = container.querySelector('[data-label="to"]');
  const span = (maxMs - minMs) || 1;
  const MIN_GAP_MS = 86400000; // no se deja cerrar el rango a menos de 1 día
  let curFrom = fromMs, curTo = toMs;

  const fmtDate = ms => new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const pctFor = ms => Math.max(0, Math.min(100, ((ms - minMs) / span) * 100));
  function paint(){
    const fromPct = pctFor(curFrom), toPct = pctFor(curTo);
    fromThumb.style.left = fromPct + '%';
    toThumb.style.left = toPct + '%';
    rangeEl.style.left = fromPct + '%';
    rangeEl.style.width = (toPct - fromPct) + '%';
    fromLabel.textContent = fmtDate(curFrom);
    toLabel.textContent = fmtDate(curTo);
  }
  paint();

  function msFromClientX(clientX){
    const rect = track.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1)));
    return Math.round(minMs + pct * span);
  }
  function startDrag(thumbKey){
    function move(clientX){
      const ms = msFromClientX(clientX);
      if(thumbKey === 'from') curFrom = Math.max(minMs, Math.min(ms, curTo - MIN_GAP_MS));
      else curTo = Math.min(maxMs, Math.max(ms, curFrom + MIN_GAP_MS));
      paint();
      onChange(curFrom, curTo);
    }
    function onMouseMove(e){ move(e.clientX); }
    function onTouchMove(e){ if(e.touches[0]) move(e.touches[0].clientX); }
    function stop(){
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stop);
    }
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', stop);
  }
  fromThumb.addEventListener('mousedown', (e) => { e.preventDefault(); startDrag('from'); });
  fromThumb.addEventListener('touchstart', () => startDrag('from'), { passive: true });
  toThumb.addEventListener('mousedown', (e) => { e.preventDefault(); startDrag('to'); });
  toThumb.addEventListener('touchstart', () => startDrag('to'), { passive: true });

  return { setRange(f, t){ curFrom = f; curTo = t; paint(); } };
}

/* ---- panel de detalle del índice, con historial real (gratis, vía alternative.me) ---- */
function fngRecommendationText(val){
  if(val <= 24){
    return '💡 <b>Miedo extremo.</b> Históricamente, estos niveles han coincidido con zonas donde el mercado ya castigó mucho el precio — algunos lo ven como momento de acumular con cautela. No es garantía de que no siga bajando.';
  }
  if(val <= 44){
    return '💡 <b>Miedo.</b> El mercado está nervioso. Algunos inversionistas ven esto como una zona interesante para ir comprando de a poco, sin apurarse.';
  }
  if(val <= 55){
    return '💡 <b>Neutral.</b> No hay una señal fuerte en ningún sentido — ni de euforia ni de pánico. Momento de simplemente seguir tu plan.';
  }
  if(val <= 75){
    return '💡 <b>Codicia.</b> El optimismo está subiendo. Es un buen momento para revisar tu gestión de riesgo — muchos prefieren tener cuidado con comprar más aquí, en vez de perseguir el precio.';
  }
  return '💡 <b>Codicia extrema.</b> Históricamente, estos niveles han precedido correcciones. Muchos toman esto como momento de asegurar ganancias o subir el stop loss — no de comprar más.';
}

let fngCachedData = null; // guarda los 370 días ya traídos, para no pedirle de nuevo a la API al cambiar de rango

// histórico del CMC Fear and Greed Index (CoinMarketCap), respaldado día a día en Supabase por
// update_cmc_fng_daily.py — no se puede pedir directo desde el navegador porque la API de CMC
// exige una llave secreta. Se usa para "pisar" con el valor de CMC (el más reconocido) los días
// que ya tiene calculados; los días más viejos que CMC no cubre siguen viniendo de alternative.me
let cmcFngHistoryCache = null;
async function fetchCmcFngHistory(){
  if(cmcFngHistoryCache) return cmcFngHistoryCache;
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await sbClient
      .from('cmc_fng_history')
      .select('day,value,value_classification')
      .order('day', { ascending: true })
      .range(from, from + pageSize - 1);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  cmcFngHistoryCache = rows;
  return rows;
}

function fngZoneColor(v){
  if(v <= 24) return '#ff2f4f';
  if(v <= 44) return '#f0793d';
  if(v <= 55) return '#f0b23d';
  if(v <= 75) return '#8bc34a';
  return '#2ecc71';
}

// el precio de fondo de BTC usa el mismo histórico diario COMPLETO y real (Coin Metrics /
// blockchain.info, sin límite de 1 año) que ya usan Halving/Rainbow/Pi Cycle/EMA200 — antes se
// pedía aparte a CoinGecko con un tope de 364 días, por lo que en los rangos "5A"/"Todo" del
// índice (que ahora sí llegan hasta 2018) el precio de BTC solo alcanzaba a verse en un pedacito
// reciente del gráfico
function closestBtcPrice(targetMs){
  if(!halvingBtcHistory || !halvingBtcHistory.length) return null;
  let best = halvingBtcHistory[0];
  let bestDiff = Math.abs(best.t - targetMs);
  for(const p of halvingBtcHistory){
    const diff = Math.abs(p.t - targetMs);
    if(diff < bestDiff){ best = p; bestDiff = diff; }
  }
  // si el más cercano queda a más de 2 días, mejor no mostrar nada que mostrar algo engañoso
  return bestDiff <= 2 * 86400000 ? best.c : null;
}

function renderFngChart(fromMs, toMs){
  if(!fngCachedData) return;
  const slice = fngCachedData.filter(d => {
    const ms = parseInt(d.timestamp, 10) * 1000;
    return ms >= fromMs && ms <= toMs;
  }).slice().reverse(); // de más viejo a más nuevo, para dibujar izquierda→derecha
  if(!slice.length) return;
  const values = slice.map(d => parseInt(d.value, 10));
  const timestampsMs = slice.map(d => parseInt(d.timestamp, 10) * 1000);
  const dates = timestampsMs.map(ms => new Date(ms));
  const btcValues = timestampsMs.map(ms => closestBtcPrice(ms));
  const hasBtc = btcValues.some(v => v !== null);

  // en celular el ancho real disponible es mucho menor — se usa un lienzo más angosto y alto
  // para que el mismo tamaño de letra (en unidades del SVG) se vea más grande al escalarlo, sin salirse de la pantalla
  const isMobileChart = window.innerWidth <= 640;
  const totalW = isMobileChart ? 420 : 1100, totalH = isMobileChart ? 460 : 380;
  // en celular los números del eje bajan a un tamaño parecido al de la leyenda de colores,
  // y los márgenes se recortan para que el área del gráfico use casi todo el ancho de la tarjeta
  // (se deja espacio suficiente a la derecha para cuando el precio de Bitcoin llegue a 6 cifras)
  const yAxisFontSize = isMobileChart ? 14 : 20;
  const xAxisFontSize = isMobileChart ? 13 : 18;
  const btcFontSize = isMobileChart ? 13 : 17;
  const lineStrokeWidth = isMobileChart ? 2 : 2.6;
  const marginLeft = isMobileChart ? 32 : 52;
  const marginRight = hasBtc ? (isMobileChart ? 46 : 62) : (isMobileChart ? 6 : 14);
  const marginTop = 14, marginBottom = isMobileChart ? 32 : 40;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;
  const xFor = i => marginLeft + (values.length > 1 ? (i / (values.length - 1)) * drawW : drawW / 2);
  const yFor = v => marginTop + drawH - (v / 100) * drawH;

  // eje Y izquierdo — solo números, grandes, legibles de verdad
  const yGridHtml = [0, 25, 50, 75, 100].map(t => `
    <line x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}" stroke="color-mix(in srgb, var(--white) 8%, transparent)" stroke-width="1.5"/>
    <text x="${marginLeft - 8}" y="${(yFor(t) + 6).toFixed(1)}" text-anchor="end" font-size="${yAxisFontSize}" font-weight="700" fill="#c8cde0" font-family="'Space Mono',monospace">${t}</text>
  `).join('');

  // fechas del eje X, también grandes
  const xLabelCount = Math.min(5, dates.length);
  let xLabelsHtml = '';
  const xTickIdx = [];
  for(let k = 0; k < xLabelCount; k++){
    const idx = xLabelCount === 1 ? 0 : Math.round(k * (dates.length - 1) / (xLabelCount - 1));
    xTickIdx.push(idx);
    const label = dates[idx].toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    xLabelsHtml += `<text x="${xFor(idx).toFixed(1)}" y="${totalH - 12}" text-anchor="middle" font-size="${xAxisFontSize}" fill="#c8cde0" font-family="'Space Mono',monospace">${label}</text>`;
  }

  // línea del índice, dibujada por segmentos de color según la zona en la que está cada tramo
  let segmentsHtml = '';
  for(let i = 0; i < values.length - 1; i++){
    const color = fngZoneColor((values[i] + values[i + 1]) / 2);
    segmentsHtml += `<line x1="${xFor(i).toFixed(1)}" y1="${yFor(values[i]).toFixed(1)}" x2="${xFor(i + 1).toFixed(1)}" y2="${yFor(values[i + 1]).toFixed(1)}" stroke="${color}" stroke-width="${lineStrokeWidth}" stroke-linecap="round"/>`;
  }

  // precio de Bitcoin de fondo, en gris oscuro, con su propia escala independiente (eje derecho)
  let btcHtml = '', btcAxisHtml = '';
  if(hasBtc){
    const validBtc = btcValues.filter(v => v !== null);
    const btcMin = Math.min(...validBtc), btcMax = Math.max(...validBtc);
    const btcRange = (btcMax - btcMin) || 1;
    const btcYFor = v => marginTop + drawH - ((v - btcMin) / btcRange) * drawH;
    let btcPoints = '';
    btcValues.forEach((v, i) => {
      if(v === null) return;
      btcPoints += `${xFor(i).toFixed(1)},${btcYFor(v).toFixed(1)} `;
    });
    btcHtml = `<polyline points="${btcPoints.trim()}" fill="none" stroke="#f2f3f8" stroke-width="2.6" stroke-dasharray="5,4" opacity=".95"/>`;
    const fmtUsd = v => v >= 1000 ? Math.round(v / 1000) + 'K' : Math.round(v);
    btcAxisHtml = [btcMin, (btcMin + btcMax) / 2, btcMax].map(v => `
      <text x="${totalW - marginRight + 8}" y="${(btcYFor(v) + 6).toFixed(1)}" font-size="${btcFontSize}" fill="#a8afc4" font-family="'Space Mono',monospace">$${fmtUsd(v)}</text>
    `).join('');
  }

  document.getElementById('fngChartWrap').innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg" id="fngChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block">
        ${chartWatermarkHtml(totalW, totalH)}
        <defs>
          <linearGradient id="fngBgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2ecc71" stop-opacity=".16"/>
            <stop offset="22%" stop-color="#2ecc71" stop-opacity="0"/>
            <stop offset="78%" stop-color="#ff2f4f" stop-opacity="0"/>
            <stop offset="100%" stop-color="#ff2f4f" stop-opacity=".16"/>
          </linearGradient>
        </defs>
        <rect x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="url(#fngBgGrad)"/>
        ${yGridHtml}
        ${btcHtml}
        ${btcAxisHtml}
        ${segmentsHtml}
        ${xLabelsHtml}
        <line id="fngHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 35%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="fngHoverDot" r="7" fill="var(--white)" style="display:none"/>
        <rect id="fngHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair"/>
      </svg>
      <div id="fngTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>

      <div class="fng-legend-zones">
        <span><i style="background:#ff2f4f"></i>Miedo extremo (0-24)</span>
        <span><i style="background:#f0793d"></i>Miedo (25-44)</span>
        <span><i style="background:#f0b23d"></i>Neutral (45-55)</span>
        <span><i style="background:#8bc34a"></i>Codicia (56-75)</span>
        <span><i style="background:#2ecc71"></i>Codicia extrema (76-100)</span>
      </div>
      <div class="fng-legend-lines">
        <span><i style="background:#f0b23d"></i>Índice de Miedo y Codicia (el color cambia según la zona)</span>
        ${hasBtc ? '<span><i style="background:#f2f3f8;border-radius:0;height:2px"></i>Precio de Bitcoin (referencia, eje derecho)</span>' : ''}
      </div>
    </div>
  `;

  // interactividad: mostrar el valor exacto y la fecha al pasar el mouse
  const svg = document.getElementById('fngChartSvg');
  const catcher = document.getElementById('fngHoverCatcher');
  const hoverLine = document.getElementById('fngHoverLine');
  const hoverDot = document.getElementById('fngHoverDot');
  const tooltip = document.getElementById('fngTooltip');

  function showAt(clientX, clientY){
    const rect = svg.getBoundingClientRect();
    const scaleX = totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    let idx = Math.round((svgX - marginLeft) / drawW * (values.length - 1));
    idx = Math.max(0, Math.min(values.length - 1, idx));

    const px = xFor(idx), py = yFor(values[idx]);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    hoverDot.setAttribute('cx', px); hoverDot.setAttribute('cy', py);
    hoverDot.setAttribute('fill', fngZoneColor(values[idx]));
    hoverDot.style.display = 'block';

    const dateLabel = dates[idx].toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    const btcLine = btcValues[idx] !== null ? `<br>₿ $${Math.round(btcValues[idx]).toLocaleString('es-ES')}` : '';
    tooltip.innerHTML = `<b style="color:${fngZoneColor(values[idx])}">${values[idx]}</b> · ${FNG_LABELS_ES[values[idx] <= 24 ? 'Extreme Fear' : values[idx] <= 44 ? 'Fear' : values[idx] <= 55 ? 'Neutral' : values[idx] <= 75 ? 'Greed' : 'Extreme Greed']}<br>${dateLabel}${btcLine}`;
    tooltip.style.display = 'block';

    const rectWrap = svg.parentElement.getBoundingClientRect();
    const pxPixels = (px / totalW) * rect.width;
    const pyPixels = (py / totalH) * rect.height;
    // recorta el tooltip (centrado en el cursor) para que no se salga del gráfico cerca de los bordes
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max(pxPixels, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = pyPixels + 'px';
  }

  catcher.addEventListener('mousemove', (e) => showAt(e.clientX, e.clientY));
  catcher.addEventListener('touchmove', (e) => { if(e.touches[0]) showAt(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  catcher.addEventListener('mouseleave', () => {
    hoverLine.style.display = 'none';
    hoverDot.style.display = 'none';
    tooltip.style.display = 'none';
  });
}

let fngSlider = null;
function fngFullRangeMs(){
  const maxMs = parseInt(fngCachedData[0].timestamp, 10) * 1000; // más nuevo primero
  const minMs = parseInt(fngCachedData[fngCachedData.length - 1].timestamp, 10) * 1000;
  return { minMs, maxMs };
}
document.querySelectorAll('#fngRangeToggle .mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#fngRangeToggle .mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const days = parseInt(btn.dataset.range, 10);
    const { minMs, maxMs } = fngFullRangeMs();
    const fromMs = Math.max(minMs, maxMs - days * 86400000);
    renderFngChart(fromMs, maxMs);
    if(fngSlider) fngSlider.setRange(fromMs, maxMs);
  });
});

// cmc_fng_latest lo piden tanto el widget resumen de la portada (loadFearGreedIndex) como
// este panel de detalle - cachear la respuesta un ratito corto evita una segunda consulta
// idéntica si se entra al detalle justo después de ver la portada (el dato real solo cambia
// cada hora en el servidor, así que 60s de caché acá no deja ver nada desactualizado)
let cmcFngLatestCache = null, cmcFngLatestFetchedAt = 0;
const CMC_FNG_LATEST_TTL_MS = 60000;
async function fetchCmcFngLatest(){
  if(cmcFngLatestCache !== null && (Date.now() - cmcFngLatestFetchedAt) < CMC_FNG_LATEST_TTL_MS) return cmcFngLatestCache;
  const { data } = await sbClient.from('cmc_fng_latest').select('value,value_classification').eq('id', 1).maybeSingle();
  cmcFngLatestCache = data || null;
  cmcFngLatestFetchedAt = Date.now();
  return cmcFngLatestCache;
}
async function loadFngDetail(){
  document.getElementById('fngDetailLoading').style.display = 'block';
  document.getElementById('fngDetailError').style.display = 'none';
  document.getElementById('fngDetailContent').style.display = 'none';

  try{
    // limit=0 trae el histórico COMPLETO (gratis, sin límite de 1 año) — el índice arrancó el 1 de
    // febrero de 2018, así que esto trae todos los días desde entonces en una sola petición
    const res = await fetch('https://api.alternative.me/fng/?limit=0');
    const json = await res.json();
    const altData = json.data;
    if(!altData || !altData.length) throw new Error('sin datos');

    // se pisa con el valor de CoinMarketCap los días que ya tiene calculados en Supabase — si
    // por lo que sea no se puede cargar (aún no hay respaldo, falla la conexión), se sigue
    // mostrando alternative.me solo, como venía funcionando antes
    let data = altData;
    try{
      const cmcRows = await fetchCmcFngHistory();
      if(cmcRows.length){
        const cmcByDay = new Map(cmcRows.map(r => [r.day, r]));
        data = altData.map(entry => {
          const day = new Date(parseInt(entry.timestamp, 10) * 1000).toISOString().slice(0, 10);
          const cmc = cmcByDay.get(day);
          if(!cmc) return entry;
          return { timestamp: entry.timestamp, value: String(cmc.value), value_classification: cmc.value_classification };
        });
      }
    } catch(e){ console.error('No se pudo cargar el histórico de CoinMarketCap:', e); }

    // el día de hoy todavía no existe en el histórico CERRADO de CMC (recién queda listo cuando
    // termina el día) — se pisa aparte con el valor EN VIVO (mismo que usa el widget de portada),
    // para que el número grande y la punta del gráfico coincidan con lo que se ve ahora mismo en CMC
    try{
      const cmcLatest = await fetchCmcFngLatest();
      if(cmcLatest && data.length){
        data = [
          { timestamp: data[0].timestamp, value: String(cmcLatest.value), value_classification: cmcLatest.value_classification },
          ...data.slice(1),
        ];
      }
    } catch(e){ console.error('No se pudo cargar el valor en vivo de CoinMarketCap:', e); }

    fngCachedData = data;

    // viene del más nuevo al más viejo
    const today = parseInt(data[0].value, 10);
    const yesterday = data[1] ? parseInt(data[1].value, 10) : null;
    const weekAgo = data[7] ? parseInt(data[7].value, 10) : null;
    const monthAgo = data[30] ? parseInt(data[30].value, 10) : null;
    // "del año" = últimos 365 días exactos, no todo el histórico que ahora se trae completo
    const yearValues = data.slice(0, 365).map(d => parseInt(d.value, 10));
    const yearHigh = Math.max(...yearValues);
    const yearLow = Math.min(...yearValues);
    const yearAvg = yearValues.reduce((s, v) => s + v, 0) / yearValues.length;

    document.getElementById('fngDetailValue').textContent = fngEmoji(today) + ' ' + today;
    document.getElementById('fngDetailValue').className = 'fng-big-value ' + fngColorClass(today);
    document.getElementById('fngDetailClass').textContent = fngLabelEs(data[0].value_classification, data[0].value);
    document.getElementById('fngDetailNeedle').style.transform = 'rotate(' + (today / 100 * 180 - 90) + 'deg)';
    document.getElementById('fngDetailRecommendation').innerHTML = fngRecommendationText(today);

    document.getElementById('fngYesterday').textContent = yesterday !== null ? (fngEmoji(yesterday) + ' ' + yesterday) : '—';
    document.getElementById('fngWeekAgo').textContent = weekAgo !== null ? (fngEmoji(weekAgo) + ' ' + weekAgo) : '—';
    document.getElementById('fngMonthAgo').textContent = monthAgo !== null ? (fngEmoji(monthAgo) + ' ' + monthAgo) : '—';
    document.getElementById('fngYearHigh').textContent = fngEmoji(yearHigh) + ' ' + yearHigh;
    document.getElementById('fngYearLow').textContent = fngEmoji(yearLow) + ' ' + yearLow;
    document.getElementById('fngYearAvg').textContent = Math.round(yearAvg);

    // traemos también el precio de Bitcoin (en paralelo no hace falta, ya tenemos el índice) —
    // mismo histórico real y completo que usan Halving/Rainbow/Pi Cycle, sin límite de 1 año
    await fetchHalvingHistory();

    // por defecto se dibuja con todo el histórico (el botón "Todo" ya está activo desde el HTML)
    const { minMs, maxMs } = fngFullRangeMs();
    renderFngChart(minMs, maxMs);
    fngSlider = createDateRangeSlider('fngDateSlider', minMs, maxMs, minMs, maxMs, (fromMs, toMs) => {
      // arrastrar el slider deja de coincidir con ningún botón fijo — se desactivan todos
      document.querySelectorAll('#fngRangeToggle .mode-btn').forEach(b => b.classList.remove('active'));
      renderFngChart(fromMs, toMs);
    });

    document.getElementById('fngDetailLoading').style.display = 'none';
    document.getElementById('fngDetailContent').style.display = 'block';
  } catch(err){
    document.getElementById('fngDetailLoading').style.display = 'none';
    document.getElementById('fngDetailError').style.display = 'block';
  }
}
// antes loadFngDetail() corría sin condición en TODA carga de la portada (consultaba
// cmc_fng_history Y cmc_fng_latest aunque la persona nunca abriera este panel de detalle) -
// cmc_fng_latest además ya la pide por su cuenta el widget resumen de la portada
// (loadFearGreedIndex, más abajo), duplicando esa consulta en cada carga. Ahora, igual que
// el resto de indicadores, solo se carga la primera vez que de verdad se entra a este panel
let fngDetailLoaded = false;
function ensureFngLoaded(){ if(!fngDetailLoaded){ fngDetailLoaded = true; loadFngDetail(); } }
document.getElementById('fngSectionBox').addEventListener('click', () => {
  showCategoryDetail('indicadores');
  jumpToIndicator('fng');
});

/* ---- Halving Cycles: precio de BTC alineado a "días desde el halving", un ciclo a la vez ---- */
// fechas reales de cada halving (la de 2024 coincide con HALVING_REF_DATE, definida más abajo)
const HALVING_CYCLES = [
  { label: '2012', date: new Date('2012-11-28T00:00:00Z') },
  { label: '2016', date: new Date('2016-07-09T00:00:00Z') },
  { label: '2020', date: new Date('2020-05-11T00:00:00Z') },
  { label: '2024', date: new Date('2024-04-20T00:09:27Z') }
];
let halvingActiveCycle = 'all'; // arranca mostrando todo el historial
let halvingBtcHistory = null; // [{t: ms, c: precio}] histórico diario completo, ascendente
let halvingLoadFailed = false;
let halvingHistoryInFlight = null;

// último respaldo de fetchHalvingHistory() si Coin Metrics Y blockchain.info fallan los dos (raro,
// pero posible) - mismo patrón que el respaldo de CoinGecko ya usado en Bandas Log de ETH
// (fetchEthLogRegHistory, arriba): solo ~364 días (límite del plan gratis), mejor que nada. Esta
// función se llamaba sin existir - bug real, nunca se notaba porque el llamador la envuelve en
// try/catch en el camino feliz (cuando SÍ hay historial completo) y solo faltaba manejar el caso
// de "ningún historial en absoluto", que casi nunca ocurre - hasta que un widget de Mi Arrecife
// (OTHERS/BTC) lo disparó con la red bloqueada en un entorno de pruebas y salió
// "fetchBtcPriceHistory is not defined" en vez de un error normal de "sin conexión".
async function fetchBtcPriceHistory(){
  const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=364&interval=daily'));
  const json = await res.json();
  return (json.prices || []).filter(p => p[1] > 0);
}

// Coin Metrics (misma fuente ya usada en Pulso de Fondo) es la fuente principal: gratis, sin
// registro, y en la práctica más estable que blockchain.info para este mismo historial diario de
// BTC. Si falla, se reintenta con blockchain.info (histórico completo desde 2009, gratis, sin
// API key) y por último con CoinGecko (solo ~1 año, pero mejor que nada)
async function fetchCoinMetricsPriceHistory(){
  const rows = await fetchCoinMetricsDaily(['PriceUSD']);
  return coinMetricsSeriesFor(rows, 'PriceUSD').map(r => ({ t: r.t, c: r.v }));
}
async function fetchHalvingHistory(){
  if(halvingBtcHistory) return halvingBtcHistory;
  // Halving, Rainbow Chart, Pi Cycle, Medias Móviles 200 y Techo Anterior piden este mismo
  // historial casi al mismo tiempo al cargar la página — sin esto, cada uno dispara su propia
  // llamada por separado en vez de compartir una sola, lo cual en una red de celular puede
  // saturar y hacer fallar la carga de todos, incluidas herramientas que no dependen de esto
  if(halvingHistoryInFlight) return halvingHistoryInFlight;
  halvingHistoryInFlight = (async () => {
    let points = [];
    let lastErr = null;

    for(let attempt = 0; attempt < 2 && !points.length; attempt++){
      try{
        if(attempt > 0) await new Promise(r => setTimeout(r, 500));
        const cm = await fetchCoinMetricsPriceHistory();
        if(cm.length) points = cm;
      } catch(err){ lastErr = err; }
    }

    // blockchain.info a veces no responde o tarda — se reintenta un par de veces (con espera
    // creciente) antes de rendirse, en vez de fallar a la primera
    for(let attempt = 0; attempt < 3 && !points.length; attempt++){
      try{
        if(attempt > 0) await new Promise(r => setTimeout(r, 600 * attempt));
        const res = await fetch('https://api.blockchain.info/charts/market-price?timespan=all&format=json&cors=true');
        if(!res.ok) throw new Error('blockchain.info http ' + res.status);
        const json = await res.json();
        const rows = json.values || [];
        points = rows.filter(r => r.y > 0).map(r => ({ t: r.x * 1000, c: r.y }));
        points.sort((a, b) => a.t - b.t);
      } catch(err){ lastErr = err; }
    }

    if(!points.length){
      // respaldo si blockchain.info no responde tras los reintentos: CoinGecko solo da el último
      // año (su límite gratuito), no el historial completo — mejor que nada para herramientas que
      // no necesitan varios años, aunque Ciclos de Halving/Rainbow/Techo Anterior sí lo necesitan
      // y van a seguir sin poder mostrar nada hasta que blockchain.info vuelva a responder
      const recent = await fetchBtcPriceHistory();
      if(recent && recent.length){
        points = recent.map(([t, c]) => ({ t, c }));
      } else {
        throw lastErr || new Error('no se pudo cargar el historial de precio');
      }
    } else {
      // la fuente que haya respondido (Coin Metrics o blockchain.info) da todo el historial pero se
      // actualiza con algo de rezago — se reemplaza el último año con los datos de CoinGecko (la
      // misma fuente que ya usa el sitio, más al día) para que el precio y la fecha de "hoy" sean
      // lo más recientes posibles
      try{
        const recent = await fetchBtcPriceHistory(); // [[timestamp_ms, price], ...], últimos ~364 días
        if(recent && recent.length){
          const recentStart = recent[0][0];
          points = points.filter(p => p.t < recentStart);
          recent.forEach(([t, c]) => points.push({ t, c }));
          points.sort((a, b) => a.t - b.t);
        }
      } catch(err){
        // si falla, nos quedamos con el historial de blockchain.info tal cual
      }
    }

    halvingBtcHistory = points;
    halvingHistoryInFlight = null;
    return points;
  })().catch(err => {
    halvingHistoryInFlight = null;
    throw err;
  });
  return halvingHistoryInFlight;
}

function fmtHalvingPrice(v){
  if(v >= 1000000) return '$' + (v / 1000000).toFixed(v >= 10000000 ? 0 : 1) + 'M';
  if(v >= 1000) return '$' + Math.round(v / 1000) + 'K';
  if(v >= 1) return '$' + Math.round(v);
  return '$' + v.toFixed(2);
}

// marcas "1-2-5" (estándar en ejes logarítmicos) dentro del rango de precio del ciclo
function niceLogTicks(minV, maxV){
  const ticks = [];
  const lo = Math.floor(Math.log10(minV));
  const hi = Math.ceil(Math.log10(maxV));
  // si el rango abarca menos de ~1.5 décadas (ej. el ciclo en curso), un patrón de solo potencias
  // de 10 deja muy pocas marcas visibles — se usa uno más denso para que el eje no se quede casi
  // vacío. Para 1.5 décadas en adelante, 1-2-5 da unas 3 marcas por década sin verse "en pares" (el
  // hueco 1→2/2→5/5→10 es bastante parejo) — a diferencia de 1-5 (hueco 1→5 muy distinto de 5→10,
  // eso sí se ve en pares). 1-2-5 se mantiene incluso en rangos muy amplios ("Todo el historial"
  // desde centavos hasta $100K+): si se usara solo potencias de 10 ahí, y el precio real máximo no
  // cae cerca de un múltiplo redondo de 10, la última marca se descarta por estar muy lejos del dato
  // real y toda la década de arriba queda sin ninguna etiqueta — un hueco mucho peor que el de 1-5
  const spanDecades = Math.log10(maxV) - Math.log10(minV);
  const multipliers = spanDecades < 1.5 ? [1, 1.5, 2, 3, 5, 7] : [1, 2, 5];
  for(let p = lo; p <= hi; p++){
    multipliers.forEach(m => {
      const v = m * Math.pow(10, p);
      if(v >= minV * 0.9 && v <= maxV * 1.1) ticks.push(v);
    });
  }
  return ticks;
}

// decide, por cada marca de niceLogTicks, si su ETIQUETA se dibuja o no - la LINEA de rejilla
// siempre se queda, pero si dos etiquetas quedan a menos de minGapPx una de otra se esconden las
// que no son potencia de 10 (los pasos "2" y "5" de la escala 1-2-5), dejando solo 1/10/100/
// 1000... Mismo patrón ya usado en Ciclos de Halving (ver halvingLogTicks más abajo, que es
// exclusivo de esa herramienta y no se toca) - variante genérica para los gráficos de "panel
// superior + panel inferior" (RSI Mensual, STH-MVRV, Epoch P&L, BTC/AAPL, Coinbase Premium):
// Juan reportó números y líneas "muy pegados" en el panel de precio de esos 5 después de
// achicarles el alto - con un rango de precio de BTC de varias décadas (desde centavos hasta
// $100K+) caben muchas más marcas "nice" que espacio vertical real, y niceLogTicks no sabía
// nada del alto disponible en px para decidir cuántas mostrar.
function dvThinLogTicks(minV, maxV, yForFn, minGapPx){
  const gap = minGapPx || 22;
  const ticks = niceLogTicks(minV, maxV);
  const items = ticks.map(v => {
    const p = Math.log10(v);
    return { v, y: yForFn(v), isPow10: Math.abs(p - Math.round(p)) < 1e-6, showLabel: true };
  });
  items.sort((a, b) => a.y - b.y);
  for(let i = 1; i < items.length; i++){
    if(Math.abs(items[i].y - items[i - 1].y) < gap){
      if(!items[i].isPow10) items[i].showLabel = false;
      if(!items[i - 1].isPow10) items[i - 1].showLabel = false;
    }
  }
  return items;
}

// ---- helpers exclusivos de Ciclos de Halving (prefijo halving-/Halving, no tocar los
// compartidos niceLogTicks/fmtHalvingPrice/chartWatermarkHtml) - ver .claude/skills/dataviz ----

const halvingReduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// variante local de niceLogTicks: decide, por cada marca, si su etiqueta se dibuja o no -
// la LINEA de rejilla siempre se queda, pero si dos etiquetas quedan a menos de ~22px una de
// otra (pasa seguido en celular, o en un ciclo con poco rango de precio) se esconden las que
// no son potencia de 10 (los pasos "2" y "5" de la escala 1-2-5), dejando solo 1/10/100/1000...
function halvingLogTicks(minV, maxV, yForFn){
  const ticks = niceLogTicks(minV, maxV);
  const items = ticks.map(v => {
    const p = Math.log10(v);
    return { v, y: yForFn(v), isPow10: Math.abs(p - Math.round(p)) < 1e-6, showLabel: true };
  });
  items.sort((a, b) => a.y - b.y);
  for(let i = 1; i < items.length; i++){
    if(Math.abs(items[i].y - items[i - 1].y) < 22){
      if(!items[i].isPow10) items[i].showLabel = false;
      if(!items[i - 1].isPow10) items[i - 1].showLabel = false;
    }
  }
  return items;
}

// true si "ms" cae a +-3 dias de alguno de los 4 halvings reales (no la proyeccion del
// siguiente - ese ya tiene su propia pildora dorada aparte)
function halvingNearbyLabel(ms){
  const DAY = 86400000;
  for(const h of HALVING_CYCLES){
    if(Math.abs(ms - h.date.getTime()) <= 3 * DAY) return 'Halving ' + h.label;
  }
  return null;
}

// pildora de marcador (linea de halving real o de la proyeccion): rect redondeado + punto +
// texto, medido de verdad con getBBox (no adivinado) y recortado para que nunca se salga del
// SVG por ningun lado ni por arriba/abajo - se agrega como nodos reales de DOM, no como texto
// de plantilla, justo porque necesita medirse una vez que ya esta "pegado" al documento
function halvingAddPill(svg, cx, cy, text, dotColor, bounds){
  const NS = 'http://www.w3.org/2000/svg';
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'halving-pill');
  svg.appendChild(g);
  const textEl = document.createElementNS(NS, 'text');
  textEl.setAttribute('class', 'halving-pill-text');
  textEl.setAttribute('dominant-baseline', 'central');
  textEl.textContent = text;
  g.appendChild(textEl);
  const bbox = textEl.getBBox();
  const dotR = 3, gap = 5, padX = 8, pillH = 18;
  const pillW = padX + dotR * 2 + gap + bbox.width + padX;
  let pillX = cx - pillW / 2;
  pillX = Math.max(bounds.left, Math.min(pillX, bounds.right - pillW));
  let pillY = cy - pillH / 2;
  pillY = Math.max(bounds.top, Math.min(pillY, bounds.bottom - pillH));
  const rect = document.createElementNS(NS, 'rect');
  rect.setAttribute('class', 'halving-pill-bg');
  rect.setAttribute('x', pillX.toFixed(1));
  rect.setAttribute('y', pillY.toFixed(1));
  rect.setAttribute('width', pillW.toFixed(1));
  rect.setAttribute('height', pillH);
  rect.setAttribute('rx', 9);
  rect.setAttribute('ry', 9);
  g.insertBefore(rect, textEl);
  const dot = document.createElementNS(NS, 'circle');
  const dotCy = pillY + pillH / 2;
  dot.setAttribute('cx', (pillX + padX + dotR).toFixed(1));
  dot.setAttribute('cy', dotCy.toFixed(1));
  dot.setAttribute('r', dotR);
  dot.setAttribute('fill', dotColor);
  g.insertBefore(dot, textEl);
  textEl.setAttribute('x', (pillX + padX + dotR * 2 + gap).toFixed(1));
  textEl.setAttribute('y', dotCy.toFixed(1));
  return { g, rect, bbox: g.getBBox() };
}

// quita (no solo esconde) cualquier tick de año/"Año N" que, ya medido de verdad con getBBox,
// quede pisando la fecha de "hoy" del eje X - un cálculo a ojo (por posición del punto) fallaba
// porque esa fecha va con text-anchor="end" y se extiende bastante hacia la izquierda de su x
function halvingClearYearTickCollisions(svg){
  const todayEl = svg.querySelector('#halvingTodayDateLabel');
  if(!todayEl) return;
  const todayBox = todayEl.getBBox();
  svg.querySelectorAll('.halving-year-tick').forEach(el => {
    const b = el.getBBox();
    if(b.x + b.width > todayBox.x - 6 && b.x < todayBox.x + todayBox.width + 6) el.remove();
  });
}

// construye el contenido del tooltip con createElement/textContent (nunca innerHTML) - ver
// references/interaction.md ("labels are untrusted data - use textContent")
function halvingRenderTooltip(tooltip, { dateLabel, priceLabel, dayLabel, halvingLabel }){
  tooltip.textContent = '';
  const dateEl = document.createElement('div');
  dateEl.style.cssText = 'font-weight:500;color:#e4e2de;margin-bottom:4px';
  dateEl.textContent = dateLabel;
  tooltip.appendChild(dateEl);
  const priceRow = document.createElement('div');
  priceRow.style.cssText = 'display:flex;align-items:center;gap:6px';
  const key = document.createElement('span');
  key.style.cssText = 'display:inline-block;width:10px;height:2px;background:#f0b23d;flex-shrink:0';
  const priceEl = document.createElement('b');
  priceEl.style.cssText = 'color:#fff;font-weight:500';
  priceEl.textContent = priceLabel;
  priceRow.appendChild(key);
  priceRow.appendChild(priceEl);
  tooltip.appendChild(priceRow);
  if(dayLabel){
    const d = document.createElement('div');
    d.style.cssText = 'color:#8a8fa3;font-size:11px;margin-top:3px';
    d.textContent = dayLabel;
    tooltip.appendChild(d);
  }
  if(halvingLabel){
    const h = document.createElement('div');
    h.style.cssText = 'color:#8a8fa3;font-size:11px;margin-top:2px';
    h.textContent = halvingLabel;
    tooltip.appendChild(h);
  }
}

// barra de area bajo la linea de precio: en escala log no puede bajar a precio=0 (seria
// -infinito), asi que se cierra contra el fondo del area de dibujo (marginTop+drawH) en vez
// del eje de precio real
function halvingAreaPathD(pathD, xFirst, xLast, bottomY){
  return `${pathD.trim()} L${xLast.toFixed(1)},${bottomY.toFixed(1)} L${xFirst.toFixed(1)},${bottomY.toFixed(1)} Z`;
}

// mueve/oculta el tooltip + cruz + punto dorado del hover (comun a las 2 vistas) - separado de
// "calcular que indice mostrar" para que tanto el mouse/touch (pointermove, por posicion) como
// el teclado (flechas, por indice) puedan llamar al mismo render sin duplicar nada
function halvingShowHoverAt({ svg, hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip, px, py, totalW, totalH, marginLeft, marginRight }){
  hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
  hoverLine.style.display = 'block';
  hoverDotRing.setAttribute('cx', px); hoverDotRing.setAttribute('cy', py);
  hoverDotRing.style.display = 'block';
  hoverDot.setAttribute('cx', px); hoverDot.setAttribute('cy', py);
  hoverDot.style.display = 'block';
  const rect = svg.getBoundingClientRect();
  tooltip.style.display = 'block';
  const tipHalfW = tooltip.offsetWidth / 2;
  tooltip.style.left = Math.min(Math.max((px / totalW) * rect.width, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
  tooltip.style.top = ((py / totalH) * rect.height) + 'px';
  const clampedPx = Math.min(Math.max(px, marginLeft + 24), totalW - marginRight - 24);
  hoverDateLabel.setAttribute('x', clampedPx);
  hoverDateLabel.style.display = 'block';
  const bboxW = hoverDateLabel.getBBox().width;
  hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
  hoverDateBg.setAttribute('width', bboxW + 24);
  hoverDateBg.style.display = 'block';
}
function halvingHideHover({ hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip }){
  hoverLine.style.display = 'none';
  hoverDot.style.display = 'none';
  hoverDotRing.style.display = 'none';
  hoverDateLabel.style.display = 'none';
  hoverDateBg.style.display = 'none';
  tooltip.style.display = 'none';
}

// transicion al cambiar de pestaña (Todo el historial/2012/2016/2020/2024): deja el SVG
// anterior a mitad de opacidad mientras se pinta el nuevo, con un min-height fijado a la
// altura previa para que no haya salto/parpadeo de layout (pedido explicito del encargo)
function halvingSwitchTab(cycle){
  const wrap = document.getElementById('halvingChartWrap');
  const prevH = wrap.offsetHeight;
  if(prevH){
    wrap.style.minHeight = prevH + 'px';
    wrap.style.transition = 'opacity .15s ease';
    wrap.style.opacity = '.5';
  }
  requestAnimationFrame(() => {
    renderHalvingChart(cycle);
    requestAnimationFrame(() => {
      wrap.style.opacity = '1';
      setTimeout(() => { wrap.style.minHeight = ''; }, 200);
    });
  });
}

// ancho/alto real del contenedor para cualquier gráfico SVG "a mano" de esta sección (no pasa
// por renderDomChart/DOM_CHART_DEFS) - mismo criterio ya aplicado ahí (ver commits recientes de
// Mi Arrecife): mide el <div class="calc"> real en vez de toda la ventana, así el gráfico se ve
// completo dentro de un widget angosto/bajo del dashboard sin cambiar nada fuera de él (wrap no
// tiene una altura impuesta fuera del dashboard, se mantiene el alto fijo de siempre).
// needsRetry=true solo pasa al MONTAR un widget nuevo antes de que gridstack le aplique su
// tamaño final (rAF) - el propio llamador reintenta 2 frames después, llamándose a sí mismo.
function arrecifeChartBox(wrap, totalWDesktop, totalHDesktop, totalWMobile, totalHMobile){
  const chartContainerWidth = (wrap && wrap.parentElement && wrap.parentElement.clientWidth) || window.innerWidth;
  const isMobileChart = chartContainerWidth <= 640;
  const totalW = isMobileChart ? totalWMobile : totalWDesktop;
  const arrecifeWidgetBodyEl = wrap && wrap.closest ? wrap.closest('.arrecife-widget-body') : null;
  const dashboardHeightBudget = arrecifeWidgetBodyEl ? wrap.clientHeight : 0;
  const totalH = dashboardHeightBudget > 40
    ? Math.max(140, Math.min(900, Math.round(totalW * (dashboardHeightBudget / chartContainerWidth))))
    : (isMobileChart ? totalHMobile : totalHDesktop);
  return { chartContainerWidth, isMobileChart, totalW, totalH, needsRetry: !!arrecifeWidgetBodyEl && dashboardHeightBudget <= 40 };
}

function renderHalvingChart(cycleIndex){
  halvingActiveCycle = cycleIndex;
  const loadingEl = document.getElementById('halvingLoading');
  const errorEl = document.getElementById('halvingError');
  const wrap = document.getElementById('halvingChartWrap');
  const statsEl = document.getElementById('halvingStats');
  document.getElementById('halvingMobileCountdown').style.display = 'none';

  if(halvingLoadFailed){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  if(!halvingBtcHistory){
    loadingEl.style.display = 'flex';
    errorEl.style.display = 'none';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }

  if(cycleIndex === 'all'){
    renderHalvingAllTimeChart(loadingEl, errorEl, wrap, statsEl);
    return;
  }

  const cycle = HALVING_CYCLES[cycleIndex];
  const startMs = cycle.date.getTime();
  const next = HALVING_CYCLES[cycleIndex + 1];
  const endMs = next ? next.date.getTime() : Date.now();
  const isOngoing = !next;
  const points = halvingBtcHistory.filter(p => p.t >= startMs && p.t <= endMs);

  if(points.length < 2){
    loadingEl.style.display = 'none';
    errorEl.querySelector('.indic-placeholder-title').textContent = 'Sin datos para este ciclo todavía';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }

  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  statsEl.style.display = '';

  const days = points.map(p => (p.t - startMs) / 86400000);
  const prices = points.map(p => p.c);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const maxDay = days[days.length - 1] || 1;

  const arrecifeChartBoxHalving = arrecifeChartBox(wrap, 1100, 400, 420, 380);
  const isMobileChart = arrecifeChartBoxHalving.isMobileChart;
  // en el ciclo en curso se reserva una franja extra arriba para el countdown del próximo
  // halving, integrado directo en el gráfico (no tiene sentido en un ciclo ya cerrado) —
  // en celular (o dentro de un widget angosto/bajo de Mi Arrecife) el gráfico ya es chico, así
  // que el countdown se saca aparte, arriba del todo, en vez de robarle espacio a la línea de
  // precio
  const insideArrecifeHalving = !!wrap.closest('.arrecife-widget-body');
  const showCountdownInChart = isOngoing && !isMobileChart && !insideArrecifeHalving;
  const showCountdownOutside = isOngoing && (isMobileChart || insideArrecifeHalving);
  const extraTop = showCountdownInChart ? 80 : 0;
  const totalW = arrecifeChartBoxHalving.totalW, totalH = arrecifeChartBoxHalving.totalH + extraTop;
  if(arrecifeChartBoxHalving.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderHalvingChart(cycleIndex)));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 12 : 13;
  const marginLeft = isMobileChart ? 52 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30 + extraTop, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = d => marginLeft + (d / maxDay) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  // se excluyen marcas demasiado pegadas al borde superior o inferior, para que no choquen
  // con la línea del halving/años de abajo ni se corten arriba
  const yTickItems = halvingLogTicks(minPrice, maxPrice, yFor).filter(it => {
    return it.y > marginTop + 2 && it.y < marginTop + drawH - 4;
  });
  const yGridHtml = yTickItems.map(it => `
    <line class="halving-grid-line" x1="${marginLeft}" y1="${it.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${it.y.toFixed(1)}"/>
    ${it.showLabel ? `<text class="halving-axis-text" x="${marginLeft - 8}" y="${(it.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(it.v)}</text>` : ''}
  `).join('');

  let xLabelsHtml = '';
  for(let y = 0; y * 365 <= maxDay + 1; y++){
    const d = y * 365;
    xLabelsHtml += `<text class="halving-axis-text halving-year-tick" x="${xFor(d).toFixed(1)}" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}">${y === 0 ? 'Halving' : 'Año ' + y}</text>`;
  }

  let pathD = '';
  points.forEach((p, i) => {
    pathD += `${i === 0 ? 'M' : 'L'}${xFor(days[i]).toFixed(1)},${yFor(p.c).toFixed(1)} `;
  });
  const areaPathD = halvingAreaPathD(pathD, xFor(days[0]), xFor(days[days.length - 1]), marginTop + drawH);

  let todayMarkerHtml = '';
  let todayPx = null, todayPy = null;
  if(isOngoing){
    const px = xFor(days[days.length - 1]), py = yFor(prices[prices.length - 1]);
    todayPx = px; todayPy = py;
    const todayDateLabel = new Date(points[points.length - 1].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    const lastPriceLabel = fmtHalvingPrice(prices[prices.length - 1]);
    // etiqueta "Hoy" + precio a la derecha del punto si hay espacio, si no arriba - nunca una
    // línea punteada hasta el eje (eso era ruido); la fecha de abajo (eje X) se mantiene igual
    const roomRight = px < totalW - marginRight - 70;
    const labelX = roomRight ? px + 10 : Math.min(px, totalW - marginRight - 2);
    const labelAnchor = roomRight ? 'start' : (px > totalW - marginRight - 20 ? 'end' : 'middle');
    const line1Y = roomRight ? py - 6 : Math.max(py - 26, marginTop - 2);
    const line2Y = roomRight ? py + 8 : Math.max(py - 12, marginTop + 12);
    todayMarkerHtml = `
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="none" stroke="#090b16" stroke-width="2"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="var(--white)"/>
      ${halvingReduceMotion ? '' : `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="none" stroke="var(--white)" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0;.6" dur="2s" repeatCount="indefinite"/></circle>`}
      <text class="halving-today-label" x="${labelX.toFixed(1)}" y="${line1Y.toFixed(1)}" text-anchor="${labelAnchor}" font-size="${xFontSize}">Hoy</text>
      <text class="halving-today-price" x="${labelX.toFixed(1)}" y="${line2Y.toFixed(1)}" text-anchor="${labelAnchor}" font-size="${xFontSize}">${lastPriceLabel}</text>
      <text id="halvingTodayDateLabel" class="halving-axis-text" x="${Math.min(px, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${px > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}">${todayDateLabel}</text>
    `;
  }

  // countdown al próximo halving: en escritorio se integra como una franja translúcida arriba
  // a la izquierda del gráfico; en celular el gráfico es muy chico para eso, así que se muestra
  // aparte, en el bloque fijo entre las pestañas y el gráfico (solo tiene sentido en el ciclo en curso)
  let countdownOverlayHtml = '';
  if(showCountdownInChart){
    const leftPct = (marginLeft / totalW * 100).toFixed(2);
    const topPct = (10 / totalH * 100).toFixed(2);
    countdownOverlayHtml = `
      <div class="halving-chart-countdown" style="left:${leftPct}%;top:${topPct}%">
        <div class="halving-chart-countdown-label">⏳ Próximo halving (estimado)</div>
        <div class="halving-chart-countdown-value halving-countdown-value">—</div>
        <div class="dom-card-bar"><div class="dom-card-bar-fill halving-countdown-bar" style="width:0%;background:linear-gradient(90deg,#3b82f6,#93c5fd)"></div></div>
      </div>
    `;
  }
  const mobileCountdownEl = document.getElementById('halvingMobileCountdown');
  mobileCountdownEl.style.display = showCountdownOutside ? 'block' : 'none';

  const ariaView = isOngoing ? 'ciclo ' + cycle.label + ' (en curso)' : 'ciclo ' + cycle.label;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica, ${ariaView}, precio actual ${fmtHalvingPrice(prices[prices.length - 1])}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg halving-chart-svg" id="halvingChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH, 0.6)}
        ${yGridHtml}
        <path d="${areaPathD}" fill="rgba(240,178,61,.06)" stroke="none"/>
        <path d="${pathD.trim()}" fill="none" stroke="#f0b23d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="halvingHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="halvingHoverDotRing" r="7" fill="none" stroke="#090b16" stroke-width="2" style="display:none"/>
        <circle id="halvingHoverDot" r="5" fill="#f0b23d" style="display:none"/>
        <rect id="halvingHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="halvingHoverDateLabel" class="halving-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="halvingHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="halvingTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
      ${countdownOverlayHtml}
    </div>
  `;

  const svg = document.getElementById('halvingChartSvg');
  halvingClearYearTickCollisions(svg);
  const catcher = document.getElementById('halvingHoverCatcher');
  const hoverLine = document.getElementById('halvingHoverLine');
  const hoverDot = document.getElementById('halvingHoverDot');
  const hoverDotRing = document.getElementById('halvingHoverDotRing');
  const hoverDateLabel = document.getElementById('halvingHoverDateLabel');
  const hoverDateBg = document.getElementById('halvingHoverDateBg');
  const tooltip = document.getElementById('halvingTooltip');

  // pildoras de halving/proyeccion: esta vista de un solo ciclo no tiene ninguna linea de
  // halving pasada que marcar (el dia 0 ya es "Halving" en el eje X) - nada que agregar aqui

  let hoverIdx = days.length - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, days.length - 1));
    const px = xFor(days[hoverIdx]), py = yFor(prices[hoverIdx]);
    const dateLabel = new Date(points[hoverIdx].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    hoverDateLabel.textContent = dateLabel;
    halvingShowHoverAt({ svg, hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip, px, py, totalW, totalH, marginLeft, marginRight });
    halvingRenderTooltip(tooltip, {
      dateLabel,
      priceLabel: fmtHalvingPrice(prices[hoverIdx]),
      dayLabel: 'Día ' + Math.round(days[hoverIdx]) + ' desde el halving',
      halvingLabel: halvingNearbyLabel(points[hoverIdx].t),
    });
  }
  function showAt(clientX){
    const rect = svg.getBoundingClientRect();
    const scaleX = totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetDay = ((svgX - marginLeft) / drawW) * maxDay;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < days.length; i++){
      const diff = Math.abs(days[i] - targetDay);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    showAtIndex(idx);
  }
  function hideHover(){ halvingHideHover({ hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip }); }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      const step = e.shiftKey ? 30 : 1;
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? step : -step));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });

  const startPrice = prices[0];
  const lastPrice = prices[prices.length - 1];
  const changePct = ((lastPrice - startPrice) / startPrice) * 100;
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Precio en el halving</div><div class="r-val">${fmtHalvingPrice(startPrice)}</div></div>
    <div class="res-card"><div class="r-label">${isOngoing ? 'Precio actual' : 'Precio al cierre del ciclo'}</div><div class="r-val">${fmtHalvingPrice(lastPrice)}</div></div>
    <div class="res-card"><div class="r-label">Máximo del ciclo</div><div class="r-val">${fmtHalvingPrice(maxPrice)}</div></div>
    <div class="res-card"><div class="r-label">Variación</div><div class="r-val" style="color:${changePct >= 0 ? '#2ecc71' : '#ff2f4f'}">${changePct >= 0 ? '+' : ''}${changePct.toFixed(0)}%</div></div>
    <div class="res-card"><div class="r-label">Días ${isOngoing ? 'transcurridos' : 'del ciclo'}</div><div class="r-val">${Math.round(maxDay)}</div></div>
  `;
}

// vista "Todo el historial": línea de tiempo real (no alineada por días-desde-halving), con una
// línea vertical marcando cada halving, para ver de un vistazo los 4 ciclos completos
function renderHalvingAllTimeChart(loadingEl, errorEl, wrap, statsEl){
  const points = halvingBtcHistory;
  if(!points || points.length < 2){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }

  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  statsEl.style.display = '';

  const startMs = points[0].t;
  const dataEndMs = points[points.length - 1].t;
  // el eje se extiende más allá del último precio real para dejar espacio a la marca
  // del próximo halving (estimado), que todavía no ha pasado
  const axisEndMs = Math.max(dataEndMs, HALVING_PROJECTED_DATE.getTime());
  const prices = points.map(p => p.c);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const spanMs = (axisEndMs - startMs) || 1;

  const arrecifeChartBoxHalvingAll = arrecifeChartBox(wrap, 1100, 400, 420, 380);
  const isMobileChart = arrecifeChartBoxHalvingAll.isMobileChart;
  // en escritorio (fuera de Mi Arrecife) se reserva una franja extra arriba para el countdown,
  // integrado directo en el gráfico; en celular, o dentro de un widget angosto/bajo del
  // dashboard, se muestra aparte (ver más abajo) para no robarle espacio a la línea
  const insideArrecifeHalvingAll = !!wrap.closest('.arrecife-widget-body');
  const showCountdownInChart = !isMobileChart && !insideArrecifeHalvingAll;
  const showCountdownOutside = isMobileChart || insideArrecifeHalvingAll;
  const extraTop = showCountdownInChart ? 80 : 0;
  const totalW = arrecifeChartBoxHalvingAll.totalW, totalH = arrecifeChartBoxHalvingAll.totalH + extraTop;
  if(arrecifeChartBoxHalvingAll.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderHalvingChart('all')));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30 + extraTop, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  const yTickItems = halvingLogTicks(minPrice, maxPrice, yFor).filter(it => {
    return it.y > marginTop + 2 && it.y < marginTop + drawH - 4;
  });
  const yGridHtml = yTickItems.map(it => `
    <line class="halving-grid-line" x1="${marginLeft}" y1="${it.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${it.y.toFixed(1)}"/>
    ${it.showLabel ? `<text class="halving-axis-text" x="${marginLeft - 8}" y="${(it.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(it.v)}</text>` : ''}
  `).join('');

  const lastPx = xFor(points[points.length - 1].t), lastPy = yFor(points[points.length - 1].c);

  // una línea vertical sólida (recesiva) por cada halving que ya haya ocurrido - la identidad
  // la da el punto azul de la píldora, no el color de la línea ni del texto
  let halvingLinesHtml = '';
  const pillQueue = []; // {cx, cy, text, dotColor} - se agregan como DOM real después de insertar el SVG (getBBox)
  HALVING_CYCLES.forEach(h => {
    const hMs = h.date.getTime();
    if(hMs < startMs || hMs > dataEndMs) return;
    const px = xFor(hMs);
    halvingLinesHtml += `<line class="halving-marker-line" x1="${px.toFixed(1)}" y1="${marginTop}" x2="${px.toFixed(1)}" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 14%, transparent)" stroke-width="1"/>`;
    pillQueue.push({ cx: px, cy: marginTop - 12, text: h.label, dotColor: '#3987e5' });
  });

  // línea del próximo halving (todavía no ha pasado — es una estimación matemática por
  // bloques, la misma que se ve en el "Próximo Halving" del dashboard) - esta SÍ se deja
  // punteada a propósito: es una proyección, no un dato confirmado, y el punteado comunica eso
  const projMs = HALVING_PROJECTED_DATE.getTime();
  let projLineHtml = '';
  if(projMs > dataEndMs && projMs <= axisEndMs){
    const projPx = xFor(projMs);
    const projLabel = '≈ ' + HALVING_PROJECTED_DATE.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }) + ' (estimado)';
    projLineHtml = `<line class="halving-marker-line" x1="${projPx.toFixed(1)}" y1="${marginTop}" x2="${projPx.toFixed(1)}" y2="${marginTop + drawH}" stroke="rgba(240,178,61,.55)" stroke-width="1.5" stroke-dasharray="1,4"/>`;
    pillQueue.push({ cx: projPx, cy: marginTop - 12, text: projLabel, dotColor: '#f0b23d' });
  }

  // un tick por año (cada 2 en celular), centrados - se omite el que choque con la fecha de "HOY"
  const startYear = new Date(startMs).getUTCFullYear();
  const endYear = new Date(dataEndMs).getUTCFullYear();
  const yearStep = isMobileChart ? 2 : 1;
  let xLabelsHtml = '';
  for(let yr = startYear; yr <= endYear; yr += yearStep){
    const tMs = Date.UTC(yr, 0, 1);
    if(tMs < startMs || tMs > dataEndMs) continue;
    const tx = xFor(tMs);
    // el descarte real (medido con getBBox, no a ojo) pasa DESPUES de insertar el SVG en el
    // documento - ver la limpieza de colisiones justo tras wrap.innerHTML mas abajo
    xLabelsHtml += `<text class="halving-axis-text halving-year-tick" x="${tx.toFixed(1)}" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}">${yr}</text>`;
  }

  let pathD = '';
  points.forEach((p, i) => {
    pathD += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.c).toFixed(1)} `;
  });
  const areaPathD = halvingAreaPathD(pathD, xFor(points[0].t), lastPx, marginTop + drawH);

  const todayDateLabel = new Date(points[points.length - 1].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const lastPriceLabel = fmtHalvingPrice(points[points.length - 1].c);
  const roomRight = lastPx < totalW - marginRight - 70;
  const labelX = roomRight ? lastPx + 10 : Math.min(lastPx, totalW - marginRight - 2);
  const labelAnchor = roomRight ? 'start' : (lastPx > totalW - marginRight - 20 ? 'end' : 'middle');
  const line1Y = roomRight ? lastPy - 6 : Math.max(lastPy - 26, marginTop - 2);
  const line2Y = roomRight ? lastPy + 8 : Math.max(lastPy - 12, marginTop + 12);
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="7" fill="none" stroke="#090b16" stroke-width="2"/>
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    ${halvingReduceMotion ? '' : `<circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="6" fill="none" stroke="var(--white)" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0;.6" dur="2s" repeatCount="indefinite"/></circle>`}
    <text class="halving-today-label" x="${labelX.toFixed(1)}" y="${line1Y.toFixed(1)}" text-anchor="${labelAnchor}" font-size="${xFontSize}">Hoy</text>
    <text class="halving-today-price" x="${labelX.toFixed(1)}" y="${line2Y.toFixed(1)}" text-anchor="${labelAnchor}" font-size="${xFontSize}">${lastPriceLabel}</text>
    <text id="halvingTodayDateLabel" class="halving-axis-text" x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}">${todayDateLabel}</text>
  `;

  let countdownOverlayHtml = '';
  if(showCountdownInChart){
    const leftPct = (marginLeft / totalW * 100).toFixed(2);
    const topPct = (10 / totalH * 100).toFixed(2);
    countdownOverlayHtml = `
      <div class="halving-chart-countdown" style="left:${leftPct}%;top:${topPct}%">
        <div class="halving-chart-countdown-label">⏳ Próximo halving (estimado)</div>
        <div class="halving-chart-countdown-value halving-countdown-value">—</div>
        <div class="dom-card-bar"><div class="dom-card-bar-fill halving-countdown-bar" style="width:0%;background:linear-gradient(90deg,#3b82f6,#93c5fd)"></div></div>
      </div>
    `;
  }
  const mobileCountdownEl = document.getElementById('halvingMobileCountdown');
  mobileCountdownEl.style.display = showCountdownOutside ? 'block' : 'none';

  const ariaLabel = `Precio de Bitcoin en escala logarítmica, todo el historial, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg halving-chart-svg" id="halvingChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH, 0.6)}
        ${yGridHtml}
        ${halvingLinesHtml}
        ${projLineHtml}
        <path d="${areaPathD}" fill="rgba(240,178,61,.06)" stroke="none"/>
        <path d="${pathD.trim()}" fill="none" stroke="#f0b23d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="halvingHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="halvingHoverDotRing" r="7" fill="none" stroke="#090b16" stroke-width="2" style="display:none"/>
        <circle id="halvingHoverDot" r="5" fill="#f0b23d" style="display:none"/>
        <rect id="halvingHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="halvingHoverDateLabel" class="halving-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="halvingHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="halvingTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
      ${countdownOverlayHtml}
    </div>
  `;

  const svg = document.getElementById('halvingChartSvg');
  halvingClearYearTickCollisions(svg);
  const catcher = document.getElementById('halvingHoverCatcher');
  const hoverLine = document.getElementById('halvingHoverLine');
  const hoverDot = document.getElementById('halvingHoverDot');
  const hoverDotRing = document.getElementById('halvingHoverDotRing');
  const hoverDateLabel = document.getElementById('halvingHoverDateLabel');
  const hoverDateBg = document.getElementById('halvingHoverDateBg');
  const tooltip = document.getElementById('halvingTooltip');

  // píldoras de cada halving + la proyectada, ya con el SVG insertado en el documento (getBBox
  // real, no adivinado) - recortadas para que nunca se salgan del lienzo
  const pillBounds = { left: marginLeft, right: totalW - marginRight, top: 2, bottom: marginTop - 2 };
  pillQueue.forEach(p => halvingAddPill(svg, p.cx, p.cy, p.text, p.dotColor, pillBounds));

  let hoverIdx = points.length - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, points.length - 1));
    const px = xFor(points[hoverIdx].t), py = yFor(points[hoverIdx].c);
    const dateLabel = new Date(points[hoverIdx].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    hoverDateLabel.textContent = dateLabel;
    halvingShowHoverAt({ svg, hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip, px, py, totalW, totalH, marginLeft, marginRight });
    halvingRenderTooltip(tooltip, {
      dateLabel,
      priceLabel: fmtHalvingPrice(points[hoverIdx].c),
      dayLabel: null,
      halvingLabel: halvingNearbyLabel(points[hoverIdx].t),
    });
  }
  function showAt(clientX){
    const rect = svg.getBoundingClientRect();
    const scaleX = totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = startMs + ((svgX - marginLeft) / drawW) * spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < points.length; i++){
      const diff = Math.abs(points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    showAtIndex(idx);
  }
  function hideHover(){ halvingHideHover({ hoverLine, hoverDot, hoverDotRing, hoverDateLabel, hoverDateBg, tooltip }); }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      const step = e.shiftKey ? 30 : 1;
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? step : -step));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });

  const firstPrice = points[0].c;
  const lastPrice = points[points.length - 1].c;
  const changePct = ((lastPrice - firstPrice) / firstPrice) * 100;
  const halvingsSoFar = HALVING_CYCLES.filter(h => h.date.getTime() <= dataEndMs).length;
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Primer precio registrado</div><div class="r-val">${fmtHalvingPrice(firstPrice)}</div></div>
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(lastPrice)}</div></div>
    <div class="res-card"><div class="r-label">Máximo histórico</div><div class="r-val">${fmtHalvingPrice(maxPrice)}</div></div>
    <div class="res-card"><div class="r-label">Variación total</div><div class="r-val" style="color:${changePct >= 0 ? '#2ecc71' : '#ff2f4f'}">${changePct >= 0 ? '+' : ''}${changePct.toFixed(0)}%</div></div>
    <div class="res-card"><div class="r-label">Halvings hasta ahora</div><div class="r-val">${halvingsSoFar}</div></div>
  `;
}

document.querySelectorAll('#halvingCycleTabs .indic-chart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#halvingCycleTabs .indic-chart-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    halvingSwitchTab(btn.dataset.cycle === 'all' ? 'all' : parseInt(btn.dataset.cycle, 10));
  });
});

async function loadHalvingDetail(){
  try{
    await fetchHalvingHistory();
  } catch(err){
    halvingLoadFailed = true;
  }
  renderHalvingChart(halvingActiveCycle);
}
// carga perezosa: gráficos de historial largo (Ciclos, Rainbow, Pi Cycle, Balances Corporativos)
// no cambian minuto a minuto, así que solo se piden datos la primera vez que se abre esa
// herramienta puntual — no en cada carga de la página completa — y de ahí en adelante el botón
// de actualizar (donde exista) es suficiente; no hace falta un refresco automático por
// temporalidad como sí tiene sentido en Coinbase Premium
let halvingLoadedOnce = false;
function ensureHalvingLoaded(){ if(!halvingLoadedOnce){ halvingLoadedOnce = true; loadHalvingDetail(); } }

/* ---- Rainbow Chart: franjas de precio calculadas sobre una regresión logarítmica
   (precio vs. días desde el génesis de Bitcoin) del mismo historial que usa Ciclos de Halving ---- */
const RAINBOW_GENESIS_MS = new Date('2009-01-03T00:00:00Z').getTime();
// las 9 franjas tienen TODAS el mismo ancho (0.22 en escala logarítmica natural), igual que en
// el gráfico de referencia (lookintobitcoin.com) — nunca unas más gruesas que otras. El ancho
// total (±0.99 desde la curva central) se escogió revisando los percentiles reales del residuo
// precio-vs-tendencia en el histórico 2009-2021: con ese ancho, solo ~2-5% de los mínimos
// históricos quedan por debajo de la franja azul y ~11% de los máximos por encima de la roja,
// que es justo el comportamiento real (el precio casi siempre cabe dentro, pero en una caída o
// subida extrema de verdad se sale del todo, como en la referencia)
// colores exactos entregados por el usuario (tomados del gráfico de referencia), sólidos, sin
// degradado ni transparencia
const RAINBOW_BANDS = [
  { max: -0.77, color: '#3d6ac5', label: 'Liquidación total' },
  { max: -0.55, color: '#66a3a9', label: 'Compra fuerte' },
  { max: -0.33, color: '#73c589', label: 'Acumular' },
  { max: -0.11, color: '#b9da8d', label: 'Todavía barato' },
  { max: 0.11, color: '#ffed91', label: 'Zona neutral' },
  { max: 0.33, color: '#f7bc6b', label: '¿Burbuja?' },
  { max: 0.55, color: '#ef8a46', label: 'Se calienta' },
  { max: 0.77, color: '#db5430', label: 'Zona de venta' },
  { max: Infinity, color: '#c71c1a', label: 'Burbuja máxima' }
];
// la curva central es una regresión FIJA (calculada una sola vez sobre el histórico real de
// 2009-2021, ln(precio) vs ln(días desde el génesis) — no se recalcula con cada carga de la
// página. Esto es a propósito e igual a como funciona el gráfico de referencia real: su fórmula
// se calibró hace años y no se auto-ajusta. Si en cambio la curva se recalculara con los datos
// más recientes cada vez (como hacía antes), la línea de tendencia "perseguiría" cualquier
// desaceleración del precio y el precio actual nunca podría salirse de la franja — que es
// exactamente el problema reportado (nuestro gráfico nunca mostraba el precio saliéndose,
// mientras que en todos los gráficos de referencia sí se sale en las caídas fuertes)
const RAINBOW_FIT_A = -39.08706982830375;
const RAINBOW_FIT_B = 5.839319885614483;
function rainbowFit(points){
  return { a: RAINBOW_FIT_A, b: RAINBOW_FIT_B };
}
function rainbowFitLogPrice(fit, t){
  const day = (t - RAINBOW_GENESIS_MS) / 86400000;
  if(day <= 0) return null;
  return fit.a + fit.b * Math.log(day);
}
function rainbowBandForResidual(res){
  for(let i = 0; i < RAINBOW_BANDS.length; i++){
    if(res <= RAINBOW_BANDS[i].max) return RAINBOW_BANDS[i];
  }
  return RAINBOW_BANDS[RAINBOW_BANDS.length - 1];
}
// marca de agua de fondo (texto centrado, muy transparente) para todos los gráficos SVG del
// sitio - un solo helper reusado en cada uno en vez de repetir el mismo <text> a mano por todos
// lados. Se dibuja SIEMPRE como el primer hijo del <svg> (detrás de grid/zonas/líneas)
function chartWatermarkHtml(totalW, totalH, opacityScale){
  // opacityScale es opcional (default 1, igual que siempre) - Ciclos de Halving es el único
  // que pasa un valor distinto (~0.6) para bajar su marca de agua al ~3-4%, pedido de Juan;
  // ningún otro gráfico pasa este 3er argumento, así que todos quedan exactamente igual
  if(opacityScale == null) opacityScale = 1;
  // mismos colores del logo real (ver .calc-eyebrow-word / .sb-logo-tools): "SKILL" en blanco,
  // "CASH" y "Tools" en rojo - "Tools" va en Poppins itálica (no en Caveat, la fuente cursiva que
  // sí usa el logo real). La clase "chart-watermark" (ver CSS) es la que de verdad protege la
  // tipografía: un <tspan> hijo sin su propio font-family queda alcanzado DIRECTAMENTE por la
  // regla global "body, body *{font-family:Inter !important}" y esa gana sobre lo que el <text>
  // padre tenga puesto (!important incluido) porque match directo siempre le gana a herencia -
  // por eso el style inline de acá abajo, puesto solo en el <text>, no alcanzaba a corregir los
  // tspan de adentro, que son los que de verdad pintan las letras visibles
  const fontSize = Math.round(totalW * 0.05);
  const cx = (totalW / 2).toFixed(1), cy = (totalH / 2 + fontSize * 0.3).toFixed(1);
  const a1 = (0.055 * opacityScale).toFixed(4), a2 = (0.07 * opacityScale).toFixed(4);
  return `<text class="chart-watermark" x="${cx}" y="${cy}" text-anchor="middle" font-weight="900" font-size="${fontSize}" style="font-family:'Poppins',sans-serif !important;letter-spacing:-.01em;pointer-events:none">` +
    `<tspan fill="rgba(247,246,251,${a1})">SKILL</tspan>` +
    `<tspan fill="rgba(255,47,79,${a2})">CASH</tspan>` +
    `<tspan font-style="italic" fill="rgba(255,47,79,${a2})" dx="3">Tools</tspan>` +
    `</text>`;
}
/* ---- hover genérico (línea + punto + tooltip + fecha en el eje X), igual al de Ciclos de
   Halving — reusado por Rainbow Chart y Pi Cycle para no duplicar la misma lógica dos veces ---- */
function wireChartHover(cfg){
  const catcher = document.getElementById(cfg.catcherId);
  const hoverLine = document.getElementById(cfg.lineId);
  const hoverDot = document.getElementById(cfg.dotId);
  const hoverDateLabel = document.getElementById(cfg.dateLabelId);
  const hoverDateBg = document.getElementById(cfg.dateBgId);
  const tooltip = document.getElementById(cfg.tooltipId);
  if(!catcher) return;
  function showAt(clientX){
    const rect = cfg.svg.getBoundingClientRect();
    const scaleX = cfg.totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = cfg.startMs + ((svgX - cfg.marginLeft) / cfg.drawW) * cfg.spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < cfg.points.length; i++){
      const diff = Math.abs(cfg.points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    const px = cfg.xFor(cfg.points[idx].t), py = cfg.yForIdx(idx);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    hoverDot.setAttribute('cx', px); hoverDot.setAttribute('cy', py);
    hoverDot.style.display = 'block';
    // timeZone:'UTC' es necesario porque los timestamps semanales/diarios se calculan como
    // medianoche UTC (ej. el lunes de inicio de semana) - sin forzarlo, toLocaleDateString usa la
    // hora LOCAL del navegador, y para cualquier usuario al oeste de UTC (ej. Colombia, UTC-5) la
    // medianoche del lunes cae el domingo a las 7pm hora local, mostrando la fecha un día antes
    const dateLabel = new Date(cfg.points[idx].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    tooltip.innerHTML = cfg.tooltipHtml(idx);
    tooltip.style.display = 'block';
    // el tooltip se centra en el cursor (transform:translate(-50%,...)) - cerca de cualquiera de
    // los dos bordes eso lo saca de la vista (la mitad del cuadro queda fuera). Se mide su ancho
    // real ya mostrado y se recorta su posición para que siempre quepa dentro del gráfico
    const rawLeftPx = (px / cfg.totalW) * rect.width;
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max(rawLeftPx, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = ((py / cfg.totalH) * rect.height) + 'px';
    const clampedPx = Math.min(Math.max(px, cfg.marginLeft + 24), cfg.totalW - cfg.marginRight - 24);
    hoverDateLabel.setAttribute('x', clampedPx);
    hoverDateLabel.textContent = dateLabel;
    hoverDateLabel.style.display = 'block';
    const bboxW = hoverDateLabel.getBBox().width;
    hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
    hoverDateBg.setAttribute('width', bboxW + 24);
    hoverDateBg.style.display = 'block';
  }
  catcher.addEventListener('mousemove', (e) => showAt(e.clientX));
  catcher.addEventListener('touchmove', (e) => { if(e.touches[0]) showAt(e.touches[0].clientX); }, { passive: true });
  catcher.addEventListener('mouseleave', () => {
    hoverLine.style.display = 'none';
    hoverDot.style.display = 'none';
    hoverDateLabel.style.display = 'none';
    hoverDateBg.style.display = 'none';
    tooltip.style.display = 'none';
  });
}
/* ---- hover para gráficos de DOS paneles apilados (ej. BTC/AAPL con el precio de BTC abajo):
   igual que wireChartHover, pero con un solo "catcher" que cubre ambos paneles, UNA línea vertical
   que los atraviesa de punta a punta, y UN punto por panel (cada uno con su propia escala Y) ---- */
function wireDualPanelHover(cfg){
  const catcher = document.getElementById(cfg.catcherId);
  const hoverLine = document.getElementById(cfg.lineId);
  const dotUpper = document.getElementById(cfg.dotUpperId);
  const dotLower = document.getElementById(cfg.dotLowerId);
  const hoverDateLabel = document.getElementById(cfg.dateLabelId);
  const hoverDateBg = document.getElementById(cfg.dateBgId);
  const tooltip = document.getElementById(cfg.tooltipId);
  if(!catcher) return;
  function showAt(clientX){
    const rect = cfg.svg.getBoundingClientRect();
    const scaleX = cfg.totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = cfg.startMs + ((svgX - cfg.marginLeft) / cfg.drawW) * cfg.spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < cfg.points.length; i++){
      const diff = Math.abs(cfg.points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    const px = cfg.xFor(cfg.points[idx].t);
    const pyUpper = cfg.yForUpperIdx(idx), pyLower = cfg.yForLowerIdx(idx);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    dotUpper.setAttribute('cx', px); dotUpper.setAttribute('cy', pyUpper);
    dotUpper.style.display = 'block';
    dotLower.setAttribute('cx', px); dotLower.setAttribute('cy', pyLower);
    dotLower.style.display = 'block';
    const dateLabel = new Date(cfg.points[idx].t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    tooltip.innerHTML = cfg.tooltipHtml(idx);
    tooltip.style.display = 'block';
    const rawLeftPx = (px / cfg.totalW) * rect.width;
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max(rawLeftPx, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = ((pyUpper / cfg.totalH) * rect.height) + 'px';
    const clampedPx = Math.min(Math.max(px, cfg.marginLeft + 24), cfg.totalW - cfg.marginRight - 24);
    hoverDateLabel.setAttribute('x', clampedPx);
    hoverDateLabel.textContent = dateLabel;
    hoverDateLabel.style.display = 'block';
    const bboxW = hoverDateLabel.getBBox().width;
    hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
    hoverDateBg.setAttribute('width', bboxW + 24);
    hoverDateBg.style.display = 'block';
  }
  catcher.addEventListener('mousemove', (e) => showAt(e.clientX));
  catcher.addEventListener('touchmove', (e) => { if(e.touches[0]) showAt(e.touches[0].clientX); }, { passive: true });
  catcher.addEventListener('mouseleave', () => {
    hoverLine.style.display = 'none';
    dotUpper.style.display = 'none';
    dotLower.style.display = 'none';
    hoverDateLabel.style.display = 'none';
    hoverDateBg.style.display = 'none';
    tooltip.style.display = 'none';
  });
}
/* ---- hover genérico para gráficos de barras (Coinbase Premium): a diferencia de
   wireChartHover no interpola entre puntos — resalta la barra más cercana al mouse ---- */
// pointermove/pointerleave + teclado (flechas mueven la barra, Esc oculta) y tooltip armado con
// createElement/textContent (nunca innerHTML) - usado solo por Coinbase Premium e Interés Abierto
// en Opciones, los dos únicos que llaman esta función, así que se actualiza aquí directamente en
// vez de duplicarla con un nombre dv- (ver .claude/skills/dataviz)
function wireBarChartHover(cfg){
  const catcher = document.getElementById(cfg.catcherId);
  const hoverLine = document.getElementById(cfg.lineId);
  const tooltip = document.getElementById(cfg.tooltipId);
  if(!catcher) return;
  let hoverIdx = cfg.n - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, cfg.n - 1));
    const barCenterX = cfg.xFor(hoverIdx) + cfg.barW / 2;
    const rect = cfg.svg.getBoundingClientRect();
    hoverLine.setAttribute('x1', barCenterX.toFixed(1));
    hoverLine.setAttribute('x2', barCenterX.toFixed(1));
    hoverLine.style.display = 'block';
    dvRenderTooltip(tooltip, cfg.buildContent(hoverIdx));
    tooltip.style.display = 'block';
    const px = (barCenterX / cfg.totalW) * rect.width;
    tooltip.style.left = Math.min(Math.max(px, 70), rect.width - 70) + 'px';
    tooltip.style.top = '4px';
  }
  function showAt(clientX){
    const rect = cfg.svg.getBoundingClientRect();
    const scaleX = cfg.totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    let idx = Math.floor((svgX - cfg.marginLeft) / (cfg.drawW / cfg.n));
    showAtIndex(idx);
  }
  function hideHover(){
    hoverLine.style.display = 'none';
    tooltip.style.display = 'none';
  }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  cfg.svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? 1 : -1));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });
}
const RAINBOW_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let rainbowActiveRange = 'todo';
let rainbowCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let rainbowSlider = null;
function renderRainbowChart(){
  const loadingEl = document.getElementById('rainbowLoading');
  const errorEl = document.getElementById('rainbowError');
  const wrap = document.getElementById('rainbowChartWrap');
  const legendEl = document.getElementById('rainbowLegend');
  const statsEl = document.getElementById('rainbowStats');
  const allPoints = halvingBtcHistory;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  // la curva de tendencia se ajusta siempre sobre la historia COMPLETA (igual que en el gráfico
  // de referencia) — el filtro de rango solo hace zoom visual, no cambia la curva
  const fit = rainbowFit(allPoints);
  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let rainbowFromMs, rainbowToMs;
  if(rainbowCustomRange){
    rainbowFromMs = rainbowCustomRange.fromMs;
    rainbowToMs = rainbowCustomRange.toMs;
  } else {
    const rainbowRangeYears = RAINBOW_RANGE_YEARS[rainbowActiveRange];
    rainbowFromMs = rainbowRangeYears ? fullEndMs - rainbowRangeYears * 365 * 86400000 : fullStartMs;
    rainbowToMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= rainbowFromMs && p.t <= rainbowToMs);
  if(!points.length) return;

  if(rainbowSlider) rainbowSlider.setRange(rainbowFromMs, rainbowToMs);
  else{
    rainbowSlider = createDateRangeSlider('rainbowDateSlider', fullStartMs, fullEndMs, rainbowFromMs, rainbowToMs, (f, t) => {
      rainbowCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#rainbowRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderRainbowChart();
    });
  }

  const startMs = points[0].t;
  const endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;

  const SAMPLES = 120;
  const sampleTs = [];
  for(let i = 0; i <= SAMPLES; i++) sampleTs.push(startMs + (spanMs * i) / SAMPLES);
  const boundaryOffsets = RAINBOW_BANDS.slice(0, -1).map(b => b.max);
  const centerLogAt = sampleTs.map(t => rainbowFitLogPrice(fit, t));
  const lastCenterLog = centerLogAt[centerLogAt.length - 1];

  // el eje se calibra sobre el precio real (mínimo/máximo histórico) con un colchón fijo y
  // modesto en log10 — no sobre la curva de tendencia de hoy — para que el precio SÍ pueda verse
  // saliendo por completo de la franja de colores en una caída o subida extrema, tal como pasa
  // en el gráfico de referencia (lookintobitcoin.com), en vez de que el eje siempre se agrande
  // para "tragarse" toda la banda de colores por dentro
  const prices = points.map(p => p.c);
  const dataMinPrice = Math.min(...prices), dataMaxPrice = Math.max(...prices);
  const minPrice = dataMinPrice / Math.pow(10, 0.55);
  const maxPrice = dataMaxPrice * Math.pow(10, 0.9);

  const arrecifeChartBoxRainbow = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxRainbow.isMobileChart;
  const totalW = arrecifeChartBoxRainbow.totalW, totalH = arrecifeChartBoxRainbow.totalH;
  if(arrecifeChartBoxRainbow.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderRainbowChart()));
  const yFontSize = isMobileChart ? 9 : 11;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;
  const yForLogE = logePrice => marginTop + drawH - ((logePrice / Math.LN10 - logMin) / logRange) * drawH;

  // además de recortar cerca de los bordes, se descartan marcas que queden muy pegadas a la
  // anterior — con el patrón "1-2-5" aplicado a un rango tan ancho (este gráfico además añade
  // margen extra arriba/abajo para las bandas de color) el espacio por década se reduce bastante,
  // así que el umbral tiene que ser chico (cercano a la altura de una línea de texto) o termina
  // descartando marcas legítimas que sí tienen espacio de sobra para no verse encimadas
  let lastTickY = -Infinity;
  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    if(y <= marginTop + 2 || y >= marginTop + drawH - 4) return false;
    if(Math.abs(y - lastTickY) < 12) return false;
    lastTickY = y;
    return true;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  // el borde externo (abajo de "Liquidación total" y arriba de "Burbuja máxima") es solo la
  // continuación del mismo ancho de franja (0.22) que todas las demás — así el borde de la
  // franja completa también queda parejo, y más allá de eso ya no hay color: es donde el precio
  // se ve salir del todo del arcoíris en una caída o subida extrema, tal como en la referencia
  const lowClip = -0.99, highClip = 0.99;
  const boundaries = [lowClip, ...boundaryOffsets, highClip];
  let bandsHtml = '';
  for(let bi = 0; bi < RAINBOW_BANDS.length; bi++){
    const loOff = boundaries[bi], hiOff = boundaries[bi + 1];
    let d = '';
    for(let i = 0; i <= SAMPLES; i++){
      d += (i === 0 ? 'M' : 'L') + xFor(sampleTs[i]).toFixed(1) + ',' + yForLogE(centerLogAt[i] + hiOff).toFixed(1) + ' ';
    }
    for(let i = SAMPLES; i >= 0; i--){
      d += 'L' + xFor(sampleTs[i]).toFixed(1) + ',' + yForLogE(centerLogAt[i] + loOff).toFixed(1) + ' ';
    }
    bandsHtml += `<path d="${d.trim()}Z" fill="${RAINBOW_BANDS[bi].color}"/>`;
  }

  let pathD = '';
  points.forEach((p, i) => {
    pathD += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.c).toFixed(1)} `;
  });

  const lastPoint = points[points.length - 1];
  const lastPx = xFor(endMs), lastPy = yFor(lastPoint.c);
  const lastResidual = Math.log(lastPoint.c) - lastCenterLog;
  const currentBand = rainbowBandForResidual(lastResidual);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  // pulso del punto "HOY": ya existía, solo se le agrega el respeto a prefers-reduced-motion que
  // le faltaba (halvingReduceMotion es un flag genérico ya calculado una vez, no algo propio de
  // Ciclos de Halving) y se quita la línea punteada vertical (ruido visual)
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    ${halvingReduceMotion ? '' : `<circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="6" fill="none" stroke="var(--white)" stroke-width="1.5" opacity=".6"><animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0;.6" dur="2s" repeatCount="indefinite"/></circle>`}
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica sobre las bandas Rainbow, precio actual ${fmtHalvingPrice(lastPoint.c)}, zona ${currentBand.label}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="rainbowChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${bandsHtml}
        ${yGridHtml}
        <path d="${pathD.trim()}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.1 : 1.4}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="rainbowHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="rainbowHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="rainbowHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="rainbowHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="rainbowHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="rainbowTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const rbSvg = document.getElementById('rainbowChartSvg');
  dvWireHover({
    svg: rbSvg, catcherId: 'rainbowHoverCatcher', lineId: 'rainbowHoverLine', dotId: 'rainbowHoverDot',
    dateLabelId: 'rainbowHoverDateLabel', dateBgId: 'rainbowHoverDateBg', tooltipId: 'rainbowTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => {
      const idxInCenter = Math.round((points[i].t - startMs) / spanMs * SAMPLES);
      const centerLog = centerLogAt[Math.min(SAMPLES, Math.max(0, idxInCenter))];
      const band = rainbowBandForResidual(Math.log(points[i].c) - centerLog);
      return [
        { color: '#ffffff', text: fmtHalvingPrice(points[i].c) },
        { color: band.color, text: band.label },
      ];
    },
  });

  legendEl.innerHTML = RAINBOW_BANDS.map(b =>
    `<span class="perk-chip"><span class="perk-chip-dot" style="background:${b.color}"></span>${b.label}</span>`
  ).join('');

  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">Zona actual</div><div class="r-val" style="color:${currentBand.color}">${currentBand.label}</div></div>
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(lastPoint.c)}</div></div>
    <div class="res-card"><div class="r-label">Línea central (tendencia)</div><div class="r-val">${fmtHalvingPrice(Math.exp(lastCenterLog))}</div></div>
  `;
}
async function loadRainbowDetail(){
  try{
    await fetchHalvingHistory();
  } catch(err){ /* renderRainbowChart muestra el estado de error si no hay datos */ }
  renderRainbowChart();
}
let rainbowLoadedOnce = false;
function ensureRainbowLoaded(){ if(!rainbowLoadedOnce){ rainbowLoadedOnce = true; loadRainbowDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="rainbow"]').style.display !== 'none') renderRainbowChart();
});

/* ---- ETH Logarithmic Regression Bands: réplica exacta del indicador de Pine Script que trajo
   el usuario (mismos parámetros por defecto) — banda superior/central/inferior calculadas con
   una fórmula FIJA en función del tiempo desde el lanzamiento de ETH (no una regresión ajustada
   a los datos), dibujada sobre el precio diario histórico completo de ETH. Coin Metrics da el
   historial gratis y completo (a diferencia de CoinGecko, que topa el plan free en 365 días) */
// fmtHalvingPrice (la que usan Rainbow/Halving/Pi Cycle) redondea a miles enteros — bien para
// BTC, que se mueve entre centavos y $100K+, pero en el rango donde vive casi todo este gráfico
// ($300-$5K) esa granularidad hace que precios bien distintos (ej. $1500 y $2000) se muestren
// igual ("$2K"), lo que se ve como una marca de eje duplicada y un tooltip que parece "pegado"
function fmtEthAxisPrice(v){
  if(v >= 1000000) return '$' + (v / 1000000).toFixed(2) + 'M';
  if(v >= 1000){
    let s = (v / 1000).toFixed(v >= 10000 ? 1 : 2);
    s = s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    return '$' + s + 'K';
  }
  if(v >= 1) return '$' + Math.round(v);
  return '$' + v.toFixed(v >= 0.01 ? 4 : 6);
}
// el tooltip del hover siempre muestra el precio exacto (sin abreviar a K) para que se note el
// cambio real al mover el mouse, en vez de quedarse "pegado" en la misma etiqueta redondeada
function fmtEthExactPrice(v){
  if(v >= 1) return '$' + v.toLocaleString('en-US', { maximumFractionDigits: v >= 1000 ? 0 : 2 });
  return '$' + v.toFixed(v >= 0.01 ? 4 : 6);
}
const ETH_LOGREG_PARAMS = { basePrice: 0.16, baseCoeff: 1.7, growthCoeff: 3.22, mainMult: 1.0, upperMult: 1.35, lowerMult: 0.7, offset: 0 };
const ETH_LOGREG_START_MS = Date.UTC(2014, 11, 3); // 3 dic 2014 — misma fecha de inicio que trae el script original
function ethLogRegPrice(tMs){
  let years = (tMs - ETH_LOGREG_START_MS) / (1000 * 60 * 60 * 24 * 365.25);
  if(tMs < ETH_LOGREG_START_MS || years <= 0) years = 0.01;
  years = Math.max(0.01, years);
  const lnReg = Math.log(ETH_LOGREG_PARAMS.basePrice) + ETH_LOGREG_PARAMS.baseCoeff + ETH_LOGREG_PARAMS.growthCoeff * Math.log(years);
  return Math.exp(lnReg);
}
let ethLogRegHistory = null;
// historial diario de precio de ETH — lo comparten Bandas Log de ETH y ETH/BTC (ambos solo usan
// .c). Fuente: Coin Metrics (misma API "Community" gratis y sin llave que ya usa Ciclos de
// Halving para BTC), que cubre el histórico completo de ETH desde su lanzamiento
async function fetchEthLogRegHistory(){
  let points = [];
  try{
    const rows = await fetchCoinMetricsDaily(['PriceUSD'], 'eth');
    points = coinMetricsSeriesFor(rows, 'PriceUSD').map(r => ({ t: r.t, o: r.v, h: r.v, l: r.v, c: r.v, v: 0 }));
  } catch(err){ /* se intenta el respaldo abajo */ }
  if(!points.length){
    // respaldo si Coin Metrics no responde: histórico reciente de CoinGecko (mismo límite de
    // ~1 año del plan gratis que ya asume el resto del sitio) — mejor que nada
    try{
      const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/ethereum/market_chart?vs_currency=usd&days=364&interval=daily'));
      const json = await res.json();
      points = (json.prices || []).filter(p => p[1] > 0).map(p => ({ t: p[0], o: p[1], h: p[1], l: p[1], c: p[1], v: 0 }));
    } catch(err){ /* sin respaldo disponible */ }
  }
  const seen = new Set();
  ethLogRegHistory = points.filter(p => {
    if(seen.has(p.t)) return false;
    seen.add(p.t);
    return true;
  }).sort((a, b) => a.t - b.t);
}
// evita pedir el historial dos veces si el usuario abre Bandas Log y VWAP Anclado en la misma visita
let ethDailyLoadPromise = null;
function ensureEthDailyHistoryLoaded(){
  if(ethLogRegHistory) return Promise.resolve();
  if(!ethDailyLoadPromise) ethDailyLoadPromise = fetchEthLogRegHistory().catch(err => { ethDailyLoadPromise = null; throw err; });
  return ethDailyLoadPromise;
}
const ETH_LOGREG_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let ethLogRegActiveRange = 'todo';
let ethLogRegCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let ethLogRegSlider = null;
function renderEthLogRegChart(){
  const loadingEl = document.getElementById('ethlogregLoading');
  const errorEl = document.getElementById('ethlogregError');
  const wrap = document.getElementById('ethlogregChartWrap');
  const statsEl = document.getElementById('ethlogregStats');
  const allPoints = ethLogRegHistory;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  statsEl.style.display = '';

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let fromMs, toMs;
  if(ethLogRegCustomRange){
    fromMs = ethLogRegCustomRange.fromMs;
    toMs = ethLogRegCustomRange.toMs;
  } else {
    const rangeYears = ETH_LOGREG_RANGE_YEARS[ethLogRegActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(ethLogRegSlider) ethLogRegSlider.setRange(fromMs, toMs);
  else{
    ethLogRegSlider = createDateRangeSlider('ethlogregDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      ethLogRegCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#ethlogregRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderEthLogRegChart();
    });
  }

  const startMs = points[0].t;
  const endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;

  const SAMPLES = 120;
  const sampleTs = [];
  for(let i = 0; i <= SAMPLES; i++) sampleTs.push(startMs + (spanMs * i) / SAMPLES);
  const P = ETH_LOGREG_PARAMS;
  const mainAt = sampleTs.map(t => ethLogRegPrice(t) * P.mainMult + P.offset);
  const upperAt = sampleTs.map(t => ethLogRegPrice(t) * P.upperMult + P.offset);
  const lowerAt = sampleTs.map(t => ethLogRegPrice(t) * P.lowerMult + P.offset);
  const lastMain = mainAt[mainAt.length - 1];
  const lastUpper = upperAt[upperAt.length - 1];
  const lastLower = lowerAt[lowerAt.length - 1];

  const prices = points.map(p => p.c);
  const allVals = [...prices, ...upperAt, ...lowerAt].filter(v => v > 0 && isFinite(v));
  const dataMinPrice = Math.min(...allVals), dataMaxPrice = Math.max(...allVals);
  const minPrice = dataMinPrice / Math.pow(10, 0.12);
  const maxPrice = dataMaxPrice * Math.pow(10, 0.12);

  const arrecifeChartBoxEthLogReg = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxEthLogReg.isMobileChart;
  const totalW = arrecifeChartBoxEthLogReg.totalW, totalH = arrecifeChartBoxEthLogReg.totalH;
  if(arrecifeChartBoxEthLogReg.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderEthLogRegChart()));
  const yFontSize = isMobileChart ? 9 : 11;
  const xFontSize = isMobileChart ? 11 : 12;
  // más ancho que el resto de los gráficos (46/58): en "Todo el historial" la banda inferior de la regresión en los primeros días de ETH (2015) da valores muy chicos (ej. "$0.000200"), encontrado con Playwright/getBBox - un label así de largo no cabía con el margen normal
  const marginLeft = isMobileChart ? 58 : 72;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  let lastTickY = -Infinity;
  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    if(y <= marginTop + 2 || y >= marginTop + drawH - 4) return false;
    if(Math.abs(y - lastTickY) < 12) return false;
    lastTickY = y;
    return true;
  });
  // etiqueta repetida = insurance extra: si dos marcas consecutivas igual quedan con el mismo
  // texto formateado (raro con el nuevo formateador, pero por si acaso), se descarta la segunda
  let lastTickLabel = null;
  const yGridHtml = yTicks.map(t => {
    const label = fmtEthAxisPrice(t);
    if(label === lastTickLabel) return '';
    lastTickLabel = label;
    return `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${label}</text>
  `;
  }).join('');

  const pathFor = arr => {
    let d = '';
    for(let i = 0; i <= SAMPLES; i++) d += (i === 0 ? 'M' : 'L') + xFor(sampleTs[i]).toFixed(1) + ',' + yFor(arr[i]).toFixed(1) + ' ';
    return d.trim();
  };
  let fillD = '';
  for(let i = 0; i <= SAMPLES; i++) fillD += (i === 0 ? 'M' : 'L') + xFor(sampleTs[i]).toFixed(1) + ',' + yFor(upperAt[i]).toFixed(1) + ' ';
  for(let i = SAMPLES; i >= 0; i--) fillD += 'L' + xFor(sampleTs[i]).toFixed(1) + ',' + yFor(lowerAt[i]).toFixed(1) + ' ';

  let pathD = '';
  points.forEach((p, i) => { pathD += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.c).toFixed(1)} `; });

  const lastPoint = points[points.length - 1];
  const lastPx = xFor(endMs), lastPy = yFor(lastPoint.c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Ethereum en escala logarítmica con bandas de regresión, precio actual ${fmtEthExactPrice(lastPoint.c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="ethlogregChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        <path d="${fillD.trim()}Z" fill="#2ecc71" opacity=".1"/>
        ${yGridHtml}
        <path d="${pathFor(upperAt)}" fill="none" stroke="#ff2f4f" stroke-width="1.6" stroke-linecap="round"/>
        <path d="${pathFor(mainAt)}" fill="none" stroke="#60a5fa" stroke-width="1.6" stroke-linecap="round"/>
        <path d="${pathFor(lowerAt)}" fill="none" stroke="#2ecc71" stroke-width="1.6" stroke-linecap="round"/>
        <path d="${pathD.trim()}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.3 : 1.6}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="ethlogregHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="ethlogregHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="ethlogregHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="ethlogregHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="ethlogregHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="ethlogregTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const elSvg = document.getElementById('ethlogregChartSvg');
  dvWireHover({
    svg: elSvg, catcherId: 'ethlogregHoverCatcher', lineId: 'ethlogregHoverLine', dotId: 'ethlogregHoverDot',
    dateLabelId: 'ethlogregHoverDateLabel', dateBgId: 'ethlogregHoverDateBg', tooltipId: 'ethlogregTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => {
      const t = points[i].t;
      const base = ethLogRegPrice(t);
      const upper = base * P.upperMult + P.offset;
      const main = base * P.mainMult + P.offset;
      const lower = base * P.lowerMult + P.offset;
      return [
        { color: '#ffffff', text: fmtEthExactPrice(points[i].c) + ' (ETH/USD)' },
        { color: '#ff2f4f', text: 'Superior: ' + fmtEthExactPrice(upper) },
        { color: '#60a5fa', text: 'Central: ' + fmtEthExactPrice(main) },
        { color: '#2ecc71', text: 'Inferior: ' + fmtEthExactPrice(lower) },
      ];
    },
  });

  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtEthExactPrice(lastPoint.c)}</div></div>
    <div class="res-card"><div class="r-label" style="color:#ff2f4f">Banda superior</div><div class="r-val">${fmtEthExactPrice(lastUpper)}</div></div>
    <div class="res-card"><div class="r-label" style="color:#60a5fa">Banda central</div><div class="r-val">${fmtEthExactPrice(lastMain)}</div></div>
    <div class="res-card"><div class="r-label" style="color:#2ecc71">Banda inferior</div><div class="r-val">${fmtEthExactPrice(lastLower)}</div></div>
  `;
}
async function loadEthLogRegDetail(){
  try{ await ensureEthDailyHistoryLoaded(); } catch(err){ /* renderEthLogRegChart muestra el estado de error si no hay datos */ }
  renderEthLogRegChart();
}
let ethLogRegLoadedOnce = false;
function ensureEthLogRegLoaded(){ if(!ethLogRegLoadedOnce){ ethLogRegLoadedOnce = true; loadEthLogRegDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="ethlogreg"]').style.display !== 'none') renderEthLogRegChart();
});

/* ---- VWAP Anclado de ETH: dos líneas de VWAP (precio promedio ponderado por volumen desde un
   punto fijo) ancladas por el usuario en fechas concretas — igual que el "Anchored VWAP" de
   TradingView. A diferencia de Bandas Log de ETH (que usa el precio agregado de referencia desde
   2015), este gráfico pide el historial de UN SOLO exchange (Binance, par ETH/USDT) — el mismo
   par que el usuario compara contra TradingView — y arranca el 17 de agosto de 2017, que es
   cuando Binance empezó a listar ese par (no hay nada antes ahí). Se pide directo a Binance (la
   misma API que ya usa Pulso de Fondo para las velas semanales de BTC), en vez de a través de un
   proxy de terceros */
const ETH_VWAP_DATA_START_MS = Date.UTC(2017, 7, 17);
// las fechas/precios exactos de anclaje no se muestran en ningún texto del sitio (tooltip,
// leyenda, etc.) — solo se ve la línea en el gráfico, a propósito
const ETH_VWAP_ANCHORS = [
  { id: 'a1', ms: Date.UTC(2018, 0, 10), color: '#ff2f4f' },
  { id: 'a2', ms: Date.UTC(2018, 11, 15), color: '#ff6b81' },
];
let ethVwapHistory = null;
async function fetchEthVwapHistory(){
  const points = [];
  let endTime = Date.now();
  // Binance da máximo 1000 velas diarias por llamada — desde ago 2017 hasta hoy son ~3300 días,
  // así que con unas pocas llamadas hacia atrás (usando endTime) alcanza de sobra
  for(let i = 0; i < 6; i++){
    const url = 'https://api.binance.com/api/v3/klines?symbol=ETHUSDT&interval=1d&limit=1000&endTime=' + endTime;
    const res = await fetch(url);
    const rows = await res.json();
    if(!Array.isArray(rows) || rows.length === 0) break;
    const valid = rows.filter(r => +r[4] > 0 && r[0] >= ETH_VWAP_DATA_START_MS);
    points.unshift(...valid.map(r => ({ t: r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] })));
    const earliestOpen = rows[0][0];
    if(rows.length < 1000 || earliestOpen <= ETH_VWAP_DATA_START_MS) break;
    endTime = earliestOpen - 1;
  }
  const seen = new Set();
  ethVwapHistory = points.filter(p => {
    if(seen.has(p.t)) return false;
    seen.add(p.t);
    return true;
  }).sort((a, b) => a.t - b.t);
}
// el volumen histórico de Binance trae días sueltos con saltos de escala — errores de reporte
// puntuales — y como el VWAP pondera cada
// día por su volumen, un solo día así puede torcer la curva entera con un "escalón" que un VWAP
// acumulado de verdad nunca tiene (matemáticamente se vuelve MÁS resistente al cambio con el
// tiempo, nunca da saltos). Se recorta cualquier día cuyo volumen se dispare muy por encima de
// la mediana de sus ~60 días vecinos, para que ese día pese como un día "normal" de esa época en
// vez de dominar el acumulado
function clipVolumeOutliers(points, windowDays, capMult){
  const n = points.length;
  const vols = points.map(p => p.v > 0 ? p.v : 0);
  const half = Math.floor(windowDays / 2);
  const out = new Array(n);
  for(let i = 0; i < n; i++){
    const lo = Math.max(0, i - half), hi = Math.min(n, i + half + 1);
    const windowVals = vols.slice(lo, hi).filter(v => v > 0).sort((a, b) => a - b);
    const median = windowVals.length ? windowVals[Math.floor(windowVals.length / 2)] : 0;
    const cap = median * capMult;
    out[i] = (cap > 0 && vols[i] > cap) ? cap : vols[i];
  }
  return out;
}
function computeAnchoredVwap(points, anchorMs, vols){
  const out = new Array(points.length).fill(null);
  let cumPV = 0, cumV = 0;
  for(let i = 0; i < points.length; i++){
    const p = points[i];
    if(p.t < anchorMs) continue;
    const typical = (p.h + p.l + p.c) / 3;
    const vol = vols[i] > 0 ? vols[i] : 0;
    cumPV += typical * vol;
    cumV += vol;
    out[i] = cumV > 0 ? cumPV / cumV : typical;
  }
  return out;
}
// marcas "1-2-5" en escala LINEAL (no log) para el eje del VWAP anclado
function niceLinearTicks(minV, maxV){
  const range = (maxV - minV) || 1;
  const roughStep = range / 6;
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const ticks = [];
  let guard = 0;
  for(let v = Math.ceil(minV / step) * step; v <= maxV && guard < 40; v += step, guard++) ticks.push(v);
  return ticks;
}
const ETH_VWAP_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let ethVwapActiveRange = 'todo';
let ethVwapCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let ethVwapSlider = null;
function renderEthVwapChart(){
  const loadingEl = document.getElementById('ethvwapLoading');
  const errorEl = document.getElementById('ethvwapError');
  const wrap = document.getElementById('ethvwapChartWrap');
  const statsEl = document.getElementById('ethvwapStats');
  const allPoints = ethVwapHistory;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  statsEl.style.display = '';

  // el VWAP se calcula SIEMPRE sobre el historial completo (desde su fecha de anclaje real) —
  // el filtro de rango solo hace zoom visual, igual que en Bandas Log de ETH
  const cleanVols = clipVolumeOutliers(allPoints, 60, 6);
  const vwapByAnchor = ETH_VWAP_ANCHORS.map(a => ({ ...a, series: computeAnchoredVwap(allPoints, a.ms, cleanVols) }));

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let fromMs, toMs;
  if(ethVwapCustomRange){
    fromMs = ethVwapCustomRange.fromMs;
    toMs = ethVwapCustomRange.toMs;
  } else {
    const rangeYears = ETH_VWAP_RANGE_YEARS[ethVwapActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  let fromIdx = 0;
  while(fromIdx < allPoints.length && allPoints[fromIdx].t < fromMs) fromIdx++;
  let toIdx = allPoints.length - 1;
  while(toIdx >= 0 && allPoints[toIdx].t > toMs) toIdx--;
  const points = allPoints.slice(fromIdx, toIdx + 1);
  if(!points.length) return;
  const vwapSeries = vwapByAnchor.map(a => ({ ...a, series: a.series.slice(fromIdx, toIdx + 1) }));

  if(ethVwapSlider) ethVwapSlider.setRange(fromMs, toMs);
  else{
    ethVwapSlider = createDateRangeSlider('ethvwapDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      ethVwapCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#ethvwapRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderEthVwapChart();
    });
  }

  const startMs = points[0].t;
  const endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;

  const prices = points.map(p => p.c);
  const vwapVals = vwapSeries.flatMap(a => a.series.filter(v => v != null));
  const allVals = [...prices, ...vwapVals].filter(v => v > 0 && isFinite(v));
  const dataMaxPrice = Math.max(...allVals);
  // escala LINEAL (no logarítmica) arrancando en 0 — igual que el VWAP anclado real de
  // TradingView. Con log, los primeros años de ETH (centavos) ocupan tanto espacio visual como
  // los últimos años (miles de dólares), lo que hace que el tramo reciente —el que de verdad
  // importa para ver el VWAP— se vea aplastado. Con escala lineal desde 0, lo viejo y barato
  // correctamente se ve como una rayita pegada al piso, y el tramo reciente se ve grande y claro
  const minPrice = 0;
  const maxPrice = dataMaxPrice * 1.08;

  const arrecifeChartBoxEthVwap = arrecifeChartBox(wrap, 1100, 440, 420, 420);
  const isMobileChart = arrecifeChartBoxEthVwap.isMobileChart;
  const totalW = arrecifeChartBoxEthVwap.totalW, totalH = arrecifeChartBoxEthVwap.totalH;
  if(arrecifeChartBoxEthVwap.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderEthVwapChart()));
  const yFontSize = isMobileChart ? 9 : 11;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const priceRange = (maxPrice - minPrice) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((p - minPrice) / priceRange) * drawH;

  let lastTickY = -Infinity;
  const yTicks = niceLinearTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    if(y <= marginTop + 2 || y >= marginTop + drawH - 4) return false;
    if(Math.abs(y - lastTickY) < 12) return false;
    lastTickY = y;
    return true;
  });
  let lastTickLabel = null;
  const yGridHtml = yTicks.map(t => {
    const label = fmtEthAxisPrice(t);
    if(label === lastTickLabel) return '';
    lastTickLabel = label;
    return `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${label}</text>
  `;
  }).join('');

  let pathD = '';
  points.forEach((p, i) => { pathD += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.c).toFixed(1)} `; });
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const priceAreaD = dvAreaPathD(pathD, xFor(startMs), xFor(endMs), marginTop + drawH);

  // cada línea de VWAP solo se dibuja desde su propio punto de anclaje en adelante (antes de esa
  // fecha no existe VWAP todavía, así que no se traza nada)
  const vwapPathsHtml = vwapSeries.map(a => {
    let d = '';
    let started = false;
    a.series.forEach((v, i) => {
      if(v == null) return;
      d += (!started ? 'M' : 'L') + xFor(points[i].t).toFixed(1) + ',' + yFor(v).toFixed(1) + ' ';
      started = true;
    });
    if(!d) return '';
    // grosor de línea escalado igual que la línea de precio: sin esto, en el viewBox angosto de
    // celular (420 vs 1100) el mismo stroke-width de escritorio se ve proporcionalmente mucho más
    // grueso y las dos líneas de VWAP (anclajes cercanos entre sí en el tiempo) terminan pegadas,
    // viéndose como una sola banda en vez de dos líneas distinguibles
    return `<path d="${d.trim()}" fill="none" stroke="${a.color}" stroke-width="${isMobileChart ? 1.1 : 1.8}" stroke-linecap="round"/>`;
  }).join('');

  const lastPoint = points[points.length - 1];
  const lastPx = xFor(endMs), lastPy = yFor(lastPoint.c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Ethereum con VWAP anclado, precio actual ${fmtEthExactPrice(lastPoint.c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="ethvwapChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        ${vwapPathsHtml}
        <path d="${pathD.trim()}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.3 : 1.6}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="ethvwapHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="ethvwapHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="ethvwapHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="ethvwapHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="ethvwapHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="ethvwapTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const evSvg = document.getElementById('ethvwapChartSvg');
  dvWireHover({
    svg: evSvg, catcherId: 'ethvwapHoverCatcher', lineId: 'ethvwapHoverLine', dotId: 'ethvwapHoverDot',
    dateLabelId: 'ethvwapHoverDateLabel', dateBgId: 'ethvwapHoverDateBg', tooltipId: 'ethvwapTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => {
      const rows = [{ color: '#ffffff', text: fmtEthExactPrice(points[i].c) + ' (ETH/USDT · Binance)' }];
      vwapSeries.forEach((a, idx) => {
        const v = a.series[i];
        if(v != null) rows.push({ color: a.color, text: 'VWAP Anclado ' + (idx + 1) + ': ' + fmtEthExactPrice(v) });
      });
      return rows;
    },
  });

  let statsHtml = `<div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtEthExactPrice(lastPoint.c)}</div></div>`;
  vwapByAnchor.forEach((a, i) => {
    statsHtml += `<div class="res-card"><div class="r-label" style="color:${a.color}">● VWAP Anclado ${i + 1}</div><div class="r-val" style="font-size:13px;color:var(--muted)">Ver línea en el gráfico</div></div>`;
  });
  statsEl.innerHTML = statsHtml;
}
async function loadEthVwapDetail(){
  try{ await fetchEthVwapHistory(); } catch(err){ /* renderEthVwapChart muestra el estado de error si no hay datos */ }
  renderEthVwapChart();
}
let ethVwapLoadedOnce = false;
function ensureEthVwapLoaded(){ if(!ethVwapLoadedOnce){ ethVwapLoadedOnce = true; loadEthVwapDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="ethvwap"]').style.display !== 'none') renderEthVwapChart();
});

/* ---- Pi Cycle Top: cruce del promedio móvil de 111 días contra el de 350 días × 2,
   sobre el mismo historial de precio de BTC que ya usan Ciclos de Halving y Rainbow Chart ---- */
function movingAverageSeries(points, windowDays){
  const windowMs = windowDays * 86400000;
  const result = new Array(points.length);
  let startIdx = 0, sum = 0, count = 0;
  for(let i = 0; i < points.length; i++){
    sum += points[i].c; count++;
    while(points[i].t - points[startIdx].t > windowMs){
      sum -= points[startIdx].c; count--; startIdx++;
    }
    result[i] = sum / count;
  }
  return result;
}
const PICYCLE_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let picycleActiveRange = 'todo';
let picycleCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let picycleSlider = null;
function renderPiCycleChart(){
  const loadingEl = document.getElementById('picycleLoading');
  const errorEl = document.getElementById('picycleError');
  const wrap = document.getElementById('picycleChartWrap');
  const legendEl = document.getElementById('picycleLegend');
  const statsEl = document.getElementById('picycleStats');
  const allPoints = halvingBtcHistory;
  const validStartIdx = allPoints ? allPoints.findIndex(p => p.t - allPoints[0].t >= 350 * 86400000) : -1;
  if(!allPoints || validStartIdx < 0){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const sma111Full = movingAverageSeries(allPoints, 111);
  const sma350x2Full = movingAverageSeries(allPoints, 350).map(v => v * 2);
  const fullPoints = allPoints.slice(validStartIdx);
  const sma111Trimmed = sma111Full.slice(validStartIdx);
  const sma350x2Trimmed = sma350x2Full.slice(validStartIdx);

  // los cruces se calculan siempre sobre la historia COMPLETA — el filtro de rango solo hace zoom
  // visual, no cambia qué techos se detectan
  const rawCrossings = [];
  for(let i = 1; i < fullPoints.length; i++){
    if(sma111Trimmed[i - 1] < sma350x2Trimmed[i - 1] && sma111Trimmed[i] >= sma350x2Trimmed[i]){
      rawCrossings.push({ t: fullPoints[i].t, price: fullPoints[i].c });
    }
  }
  // dos cruces del mismo ciclo alcista pueden quedar separados por menos de un año (ej. 2013, que
  // cruzó en abril y de nuevo en noviembre): el primero fue solo una corrección dentro del mismo
  // mercado alcista, no un techo real — el precio siguió subiendo después. Se agrupan los cruces
  // que caen a menos de 365 días uno del otro y solo se conserva el de mayor precio de cada grupo
  const crossings = [];
  rawCrossings.forEach(c => {
    const prev = crossings[crossings.length - 1];
    if(prev && (c.t - prev.t) < 365 * 86400000){
      if(c.price > prev.price) crossings[crossings.length - 1] = c;
    } else {
      crossings.push(c);
    }
  });

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let picycleFromMs, picycleToMs;
  if(picycleCustomRange){
    picycleFromMs = picycleCustomRange.fromMs;
    picycleToMs = picycleCustomRange.toMs;
  } else {
    const picycleRangeYears = PICYCLE_RANGE_YEARS[picycleActiveRange];
    picycleFromMs = picycleRangeYears ? fullEndMs - picycleRangeYears * 365 * 86400000 : fullStartMs;
    picycleToMs = fullEndMs;
  }
  let picycleFilterStartIdx = fullPoints.findIndex(p => p.t >= picycleFromMs);
  if(picycleFilterStartIdx < 0) picycleFilterStartIdx = 0;
  let picycleFilterEndIdx = fullPoints.length - 1;
  while(picycleFilterEndIdx >= 0 && fullPoints[picycleFilterEndIdx].t > picycleToMs) picycleFilterEndIdx--;
  const points = fullPoints.slice(picycleFilterStartIdx, picycleFilterEndIdx + 1);
  if(!points.length) return;
  const sma111 = sma111Trimmed.slice(picycleFilterStartIdx, picycleFilterEndIdx + 1);
  const sma350x2 = sma350x2Trimmed.slice(picycleFilterStartIdx, picycleFilterEndIdx + 1);

  if(picycleSlider) picycleSlider.setRange(picycleFromMs, picycleToMs);
  else{
    picycleSlider = createDateRangeSlider('picycleDateSlider', fullStartMs, fullEndMs, picycleFromMs, picycleToMs, (f, t) => {
      picycleCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#picycleRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderPiCycleChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const allVals = points.map(p => p.c).concat(sma111).concat(sma350x2);
  const minPrice = Math.min(...allVals), maxPrice = Math.max(...allVals);

  const arrecifeChartBoxPiCycle = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxPiCycle.isMobileChart;
  const totalW = arrecifeChartBoxPiCycle.totalW, totalH = arrecifeChartBoxPiCycle.totalH;
  if(arrecifeChartBoxPiCycle.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderPiCycleChart()));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58; // 52 (antes 46): ajuste de overflow en mobile, igual que Halving/BTC Macro
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 34, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  function pathFor(getY){
    let d = '';
    points.forEach((p, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${getY(i).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor(i => yFor(points[i].c));
  const sma111Line = pathFor(i => yFor(sma111[i]));
  const sma350Line = pathFor(i => yFor(sma350x2[i]));
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  // cuando dos cruces caen muy cerca en el tiempo (ej. dos tapas del mismo ciclo alcista), se
  // omite el texto del segundo para que no se encimen las etiquetas — la línea sí se dibuja siempre
  let lastLabelPx = -Infinity;
  const crossHtml = crossings.filter(c => c.t >= startMs && c.t <= endMs).map(c => {
    const pxNum = xFor(c.t);
    const px = pxNum.toFixed(1);
    const showLabel = pxNum - lastLabelPx > 50;
    if(showLabel) lastLabelPx = pxNum;
    const label = new Date(c.t).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    return `
      <line x1="${px}" y1="${marginTop}" x2="${px}" y2="${marginTop + drawH}" stroke="rgba(239,68,68,.55)" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${showLabel ? `<text x="${px}" y="${marginTop - 12}" text-anchor="${pxNum > totalW - marginRight - 45 ? 'end' : pxNum < marginLeft + 45 ? 'start' : 'middle'}" font-size="${xFontSize}" font-weight="700" fill="#ef4444" font-family="'Space Mono',monospace">TOPE ${label}</text>` : ''}
    `;
  }).join('');

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con el indicador Pi Cycle Top, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="picycleChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        ${crossHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${sma350Line}" fill="none" stroke="#f97316" stroke-width="${isMobileChart ? 0.8 : 1}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${sma111Line}" fill="none" stroke="#a855f7" stroke-width="${isMobileChart ? 0.8 : 1}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="picycleHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="picycleHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="picycleHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="picycleHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="picycleHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="picycleTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const pcSvg = document.getElementById('picycleChartSvg');
  dvWireHover({
    svg: pcSvg, catcherId: 'picycleHoverCatcher', lineId: 'picycleHoverLine', dotId: 'picycleHoverDot',
    dateLabelId: 'picycleHoverDateLabel', dateBgId: 'picycleHoverDateBg', tooltipId: 'picycleTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].c) },
      { color: '#a855f7', text: 'SMA111: ' + fmtHalvingPrice(sma111[i]) },
      { color: '#f97316', text: 'SMA350×2: ' + fmtHalvingPrice(sma350x2[i]) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#a855f7"></span>SMA 111 días</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#f97316"></span>SMA 350 días × 2</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#ef4444"></span>Cruce = techo histórico</span>
  `;

  const lastSma111 = sma111[sma111.length - 1], lastSma350x2 = sma350x2[sma350x2.length - 1];
  const closeness = Math.min(100, Math.max(0, (lastSma111 / lastSma350x2) * 100));
  const lastCross = crossings.length ? crossings[crossings.length - 1] : null;
  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">Qué tan cerca de un cruce (techo)</div><div class="r-val" style="color:${closeness >= 90 ? '#ef4444' : closeness >= 70 ? '#f97316' : '#22c55e'}">${closeness.toFixed(0)}%</div></div>
    <div class="res-card"><div class="r-label">SMA 111 días</div><div class="r-val">${fmtHalvingPrice(lastSma111)}</div></div>
    <div class="res-card"><div class="r-label">SMA 350 días × 2</div><div class="r-val">${fmtHalvingPrice(lastSma350x2)}</div></div>
    <div class="res-card"><div class="r-label">Última señal de techo</div><div class="r-val">${lastCross ? new Date(lastCross.t).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) : 'Sin datos suficientes'}</div></div>
  `;
}
async function loadPiCycleDetail(){
  try{
    await fetchHalvingHistory();
  } catch(err){ /* renderPiCycleChart muestra el estado de error si no hay datos */ }
  renderPiCycleChart();
}
let picycleLoadedOnce = false;
function ensurePicycleLoaded(){ if(!picycleLoadedOnce){ picycleLoadedOnce = true; loadPiCycleDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="picycle"]').style.display !== 'none') renderPiCycleChart();
});

/* ---- Piso de Mercado: cruce del Canal de Keltner (semanal, EMA20 ± 2×ATR10) contra un Costo
   de Producción estimado de BTC — misma configuración e indicadores personales del usuario en
   TradingView, aquí replicados con fuentes públicas y sin llave (Binance para las velas semanales
   reales, blockchain.info para dificultad y comisiones). No se tiene acceso a Glassnode/Coinmetrics
   (las fuentes originales del indicador de costo), así que los números pueden variar levemente de
   su gráfico, aunque la metodología y los cruces deberían ubicarse en fechas muy similares ---- */
function emaSeriesArr(values, length){
  const alpha = 2 / (length + 1);
  const out = new Array(values.length);
  out[0] = values[0];
  for(let i = 1; i < values.length; i++) out[i] = alpha * values[i] + (1 - alpha) * out[i - 1];
  return out;
}
function rmaSeriesArr(values, length){
  const alpha = 1 / length;
  const out = new Array(values.length);
  out[0] = values[0];
  for(let i = 1; i < values.length; i++) out[i] = alpha * values[i] + (1 - alpha) * out[i - 1];
  return out;
}
function smaTrailingArr(values, n){
  const out = new Array(values.length).fill(null);
  let sum = 0;
  for(let i = 0; i < values.length; i++){
    sum += values[i];
    if(i >= n) sum -= values[i - n];
    if(i >= n - 1) out[i] = sum / n;
  }
  return out;
}
function lastValueBefore(sortedSeries, targetMs){
  if(!sortedSeries || !sortedSeries.length) return null;
  let lo = 0, hi = sortedSeries.length - 1, ans = 0;
  while(lo <= hi){
    const mid = (lo + hi) >> 1;
    if(sortedSeries[mid].t <= targetMs){ ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return sortedSeries[ans].t <= targetMs ? sortedSeries[ans].v : sortedSeries[0].v;
}
function subsidyAtDate(ms){
  const n = HALVING_CYCLES.filter(h => h.date.getTime() <= ms).length;
  return 50 / Math.pow(2, n);
}
// reintenta una función asíncrona con espera creciente entre intentos — se usa en Pulso de Fondo
// para que una falla puntual de Binance/Coin Metrics/blockchain.info no tumbe todo el gráfico
async function withRetry(fn, attempts, baseDelayMs){
  let lastErr = null;
  for(let attempt = 0; attempt < attempts; attempt++){
    try{
      if(attempt > 0) await new Promise(r => setTimeout(r, baseDelayMs * attempt));
      return await fn();
    } catch(err){ lastErr = err; }
  }
  throw lastErr;
}
async function fetchWeeklyBtcOhlc(){
  try{
    const res = await fetch('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1w&limit=1000');
    const rows = await res.json();
    if(!Array.isArray(rows)) throw new Error('binance http ' + res.status + ' (' + (rows && rows.msg || 'sin datos') + ')');
    // r[0] = apertura de la vela (lunes 00:00 UTC) - TradingView etiqueta cada vela semanal por su
    // apertura (ej. "lun 19 Ago '24"), no por el cierre (r[6], domingo ~23:59 UTC). Usar r[6] no
    // cambia ningún valor calculado (misma vela, mismos datos), pero sí desfasaba ~6 días la fecha
    // que se le mostraba al usuario en el tooltip/cruces frente a lo que ve en TradingView.
    return rows.map(r => ({ t: r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4] }));
  } catch(err){
    // Binance bloquea el acceso desde ciertos países/operadores móviles (a veces distinto de la
    // red wifi del mismo usuario) y devuelve un objeto de error en vez de un arreglo de velas — sin
    // este respaldo, Pulso de Fondo se quedaba sin poder cargar nunca en esas redes mientras el
    // resto del sitio (que usa Coin Metrics/blockchain.info) sí cargaba con normalidad. Se cae al
    // mismo historial diario de precio que ya usa Ciclos de Halving, aproximando las velas
    // semanales con los cierres diarios (sin máximo/mínimo intradía real, pero suficiente para el
    // Canal de Keltner)
    const daily = await fetchHalvingHistory();
    if(!daily || !daily.length) throw err;
    return buildWeeklyOhlcFromDailyCloses(daily);
  }
}
function buildWeeklyOhlcFromDailyCloses(daily){
  // El bucket se agrupa por semana ISO (lunes-domingo) y "t" = el lunes de inicio de esa semana -
  // mismo criterio que ahora usa fetchWeeklyBtcOhlc (r[0] = apertura, lunes), que es la fuente
  // primaria, y que coincide con cómo TradingView etiqueta cada vela semanal (por su apertura).
  const buckets = new Map();
  daily.forEach(p => {
    const key = isoWeekKeyMs(p.t);
    if(!buckets.has(key)) buckets.set(key, { t: key, o: p.c, h: p.c, l: p.c, c: p.c });
    const b = buckets.get(key);
    b.h = Math.max(b.h, p.c);
    b.l = Math.min(b.l, p.c);
    b.c = p.c;
  });
  return [...buckets.values()].sort((a, b) => a.t - b.t);
}
async function fetchBlockchainInfoChart(chartName){
  const res = await fetch('https://api.blockchain.info/charts/' + chartName + '?timespan=all&format=json&cors=true');
  const json = await res.json();
  return (json.values || []).map(r => ({ t: r.x * 1000, v: r.y })).sort((a, b) => a.t - b.t);
}
// Coin Metrics tiene una API "Community" pública y sin llave — y es, además, una de las dos
// fuentes reales que usa el script original de TradingView (COINMETRICS:BTC_FEEUSD), así que sus
// comisiones y bloques minados diarios son más fieles que aproximarlos. Se pagina con
// next_page_url por si la respuesta no cabe en una sola página
async function fetchCoinMetricsDaily(metrics, asset){
  let url = 'https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=' + (asset || 'btc') + '&frequency=1d&page_size=10000&metrics=' + metrics.join(',');
  const rows = [];
  for(let page = 0; page < 5 && url; page++){
    const res = await fetch(url);
    if(!res.ok) throw new Error('coinmetrics http ' + res.status);
    const json = await res.json();
    rows.push(...(json.data || []));
    url = json.next_page_url || null;
  }
  return rows;
}
function coinMetricsSeriesFor(rows, key){
  return rows.filter(r => r[key] != null).map(r => ({ t: new Date(r.time).getTime(), v: parseFloat(r[key]) })).sort((a, b) => a.t - b.t);
}
// Fórmula pública original del indicador de TradingView: alpha * dificultad^0.45 / emisión diaria
// (subsidio*bloques + fees), suavizado con SMA. OJO: el alpha=1/1800 del script de TradingView está
// calibrado contra GLASSNODE:BTC_DIFFICULTY como TradingView lo representa internamente — NO contra
// la dificultad cruda de la red (la que da blockchain.info/Coin Metrics/Bitview). Se probó usar
// 1/1800 tal cual sobre dificultad cruda y el resultado colapsó a ~0 en producción (confirmado por
// el usuario con una captura real) — la escala de Glassnode-en-TradingView y la dificultad cruda NO
// son la misma unidad, así que ese factor NO es transferible sin recalibrar. Se mantiene entonces el
// factor de escala calibrado a mano (11.48) contra el gráfico real de TradingView del usuario en 4
// fechas verificadas (dic 2018, mar 2020, nov 2022, ago 2024, jun 2026) — lo único que sí cambió fue
// la calidad de los INSUMOS (dificultad real de blockchain.info en vez de la de Coin Metrics, que ya
// no está disponible gratis; bloques minados reales de Coin Metrics en vez de la aproximación plana
// de 144/día) — si el usuario reporta que el costo ya no calza con su TradingView, este es el único
// número que hay que tocar
const MFLOOR_K = 0.45, MFLOOR_SMOOTH_WEEKS = 13, MFLOOR_BLOCKS_PER_DAY = 144, MFLOOR_ALPHA = 11.48;
const MFLOOR_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let mfloorActiveRange = 'todo';
let mfloorCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let mfloorSlider = null;
let marketFloorData = null;
let marketFloorInFlight = null;
// respaldo en Supabase de los mismos insumos (dificultad, comisiones, bloques minados) que trae
// backfill_cost_of_production.py / update_cost_of_production_daily.py — se intenta primero por
// ser la vía más rápida y barata; si la tabla está vacía o falla, cae al mismo camino en vivo que
// ya existía (Coin Metrics + blockchain.info, con su propio respaldo si Coin Metrics falla)
let costProdRawCache = null;
async function fetchCostOfProductionFromSupabase(){
  if(costProdRawCache) return costProdRawCache;
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('cost_of_production_history')
      .select('date,difficulty,fees_btc,blocks_mined')
      .order('date', { ascending: true })
      .range(from, from + pageSize - 1), 2, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  costProdRawCache = rows;
  return rows;
}
let marketFloorSource = null; // 'supabase' | 'coinmetrics' | 'blockchain-fallback' — para mostrarlo en pantalla
async function loadMarketFloorData(){
  if(marketFloorData) return marketFloorData;
  if(marketFloorInFlight) return marketFloorInFlight;
  marketFloorInFlight = (async () => {
    const weekly = await withRetry(fetchWeeklyBtcOhlc, 3, 600);

    let difficulty, dailyFeesBtc, dailyBlocks;
    try{
      const rows = await fetchCostOfProductionFromSupabase();
      // >1000 días es una señal sana de que el backfill ya corrió (la tabla vacía o recién creada
      // tendría 0) — por debajo de eso se prefiere el camino en vivo, que sí trae la historia completa
      if(rows.length > 1000){
        difficulty = rows.filter(r => r.difficulty != null).map(r => ({ t: Date.parse(r.date), v: Number(r.difficulty) }));
        dailyBlocks = rows.filter(r => r.blocks_mined != null).map(r => ({ t: Date.parse(r.date), v: Number(r.blocks_mined) }));
        dailyFeesBtc = rows.filter(r => r.fees_btc != null).map(r => ({ t: Date.parse(r.date), v: Number(r.fees_btc) }));
        if(difficulty.length && dailyBlocks.length && dailyFeesBtc.length) marketFloorSource = 'supabase';
      }
    } catch(err){ /* sigue al respaldo en vivo de abajo */ }

    if(!difficulty || !difficulty.length || !dailyBlocks || !dailyBlocks.length || !dailyFeesBtc || !dailyFeesBtc.length){
      // la dificultad SIEMPRE sale de blockchain.info (gratis, completa, confirmada contra 2
      // fuentes independientes más) — Coin Metrics retiró DiffMean de su plan gratis, así que ya
      // no se le pide (pedirla junto con las demás métricas tumba TODA la respuesta con un 403)
      const [diffSettled, cmSettled] = await Promise.allSettled([
        withRetry(() => fetchBlockchainInfoChart('difficulty'), 3, 600),
        withRetry(() => fetchCoinMetricsDaily(['BlkCnt', 'FeeTotNtv']), 2, 500),
      ]);
      if(diffSettled.status === 'rejected') throw diffSettled.reason;
      difficulty = diffSettled.value;
      if(cmSettled.status === 'fulfilled'){
        dailyBlocks = coinMetricsSeriesFor(cmSettled.value, 'BlkCnt');
        dailyFeesBtc = coinMetricsSeriesFor(cmSettled.value, 'FeeTotNtv');
      }
      if(!dailyBlocks || !dailyBlocks.length || !dailyFeesBtc || !dailyFeesBtc.length){
        // respaldo si Coin Metrics también falla (caída del servicio, series vacías, etc.):
        // blockchain.info no tiene bloques minados por día como serie propia, así que ahí sí se
        // aproxima con el promedio de red (144/día, el objetivo de diseño de Bitcoin)
        dailyFeesBtc = await withRetry(() => fetchBlockchainInfoChart('transaction-fees'), 3, 600);
        dailyBlocks = null;
        marketFloorSource = 'blockchain-fallback';
      } else {
        marketFloorSource = 'coinmetrics';
      }
    }
    const dailyIssuance = dailyFeesBtc.map(f => {
      const blocksThatDay = dailyBlocks ? (lastValueBefore(dailyBlocks, f.t) || MFLOOR_BLOCKS_PER_DAY) : MFLOOR_BLOCKS_PER_DAY;
      return { t: f.t, v: subsidyAtDate(f.t) * blocksThatDay + f.v };
    });

    const closes = weekly.map(w => w.c);
    const trueRanges = weekly.map((w, i) => i === 0 ? (w.h - w.l) : Math.max(w.h - w.l, Math.abs(w.h - weekly[i - 1].c), Math.abs(w.l - weekly[i - 1].c)));
    const ema20 = emaSeriesArr(closes, 20);
    const atr10 = rmaSeriesArr(trueRanges, 10);
    const keltnerLower = ema20.map((v, i) => v - 2 * atr10[i]);

    const weeklyDifficulty = weekly.map(w => lastValueBefore(difficulty, w.t));
    const weeklyIssuance = weekly.map(w => lastValueBefore(dailyIssuance, w.t));
    const difficultySma = smaTrailingArr(weeklyDifficulty, MFLOOR_SMOOTH_WEEKS);
    const issuanceSma = smaTrailingArr(weeklyIssuance, MFLOOR_SMOOTH_WEEKS);
    const costSmooth = difficultySma.map((d, i) => (d == null || issuanceSma[i] == null) ? null : MFLOOR_ALPHA * Math.pow(d, MFLOOR_K) / issuanceSma[i]);

    const points = weekly.map((w, i) => ({ t: w.t, price: w.c, keltnerLower: keltnerLower[i], costSmooth: costSmooth[i] }));
    marketFloorData = points;
    marketFloorInFlight = null;
    return points;
  })();
  return marketFloorInFlight;
}
// La aproximación con fuentes gratuitas (blockchain.info + Coin Metrics) tiene una pequeña
// desviación frente al indicador real del usuario en TradingView (con Glassnode) - no al punto de
// inventar cruces que no existen, pero sí lo suficiente como para que la semana EXACTA del cruce
// no siempre caiga igual. Por pedido explícito del usuario, estas 5 fechas (verificadas por él
// mismo, a ojo, contra su propio gráfico real) se marcan siempre, sin depender de si la fórmula
// con datos gratuitos cruza exactamente ahí. De ahí en adelante (después de la última), los cruces
// nuevos sí se detectan en vivo con la fórmula, igual que cualquier otro indicador del sitio.
const MFLOOR_VERIFIED_CROSSINGS = [
  Date.UTC(2018, 11, 3),
  Date.UTC(2020, 2, 16),
  Date.UTC(2022, 10, 28),
  Date.UTC(2024, 7, 26),
  Date.UTC(2026, 5, 22),
];
function detectMarketFloorCrossings(points){
  const nearestPoint = t => {
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < points.length; i++){
      const diff = Math.abs(points[i].t - t);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    return points[idx];
  };
  const crossings = MFLOOR_VERIFIED_CROSSINGS
    .map(t => nearestPoint(t))
    .map(p => ({ t: p.t, price: p.price }));

  // si el precio se recupera brevemente por encima del costo y vuelve a caer poco después, es la
  // misma reversión del mismo piso — no un piso nuevo — así que se ignora cualquier cruce que
  // caiga dentro de las MFLOOR_CROSSING_COOLDOWN_WEEKS semanas siguientes al último ya marcado
  const MFLOOR_CROSSING_COOLDOWN_WEEKS = 26;
  const lastVerifiedT = MFLOOR_VERIFIED_CROSSINGS[MFLOOR_VERIFIED_CROSSINGS.length - 1];
  let prevBelow = null;
  let lastCrossingT = lastVerifiedT;
  for(let i = 0; i < points.length; i++){
    const p = points[i];
    if(p.t <= lastVerifiedT || p.costSmooth == null) continue;
    const below = p.keltnerLower < p.costSmooth;
    if(prevBelow === false && below === true){
      const weeksSinceLast = (p.t - lastCrossingT) / (7 * 86400000);
      if(weeksSinceLast >= MFLOOR_CROSSING_COOLDOWN_WEEKS){
        crossings.push({ t: p.t, price: p.price });
        lastCrossingT = p.t;
      }
    }
    prevBelow = below;
  }
  return crossings;
}

// ---- helpers compartidos SOLO por los gráficos ya tratados con la skill dataviz (prefijo dv-,
// ver .claude/skills/dataviz) - no tocar wireChartHover/wireDualPanelHover, esos siguen tal cual
// para los gráficos que aún no han recibido este tratamiento ----

// área bajo una línea "identidad" del gráfico (precio BTC, igual que en Halving/BTC Macro): en
// escala log no puede cerrar a valor=0, se cierra contra el fondo del área de dibujo
function dvAreaPathD(pathD, xFirst, xLast, bottomY){
  return `${pathD.trim()} L${xLast.toFixed(1)},${bottomY.toFixed(1)} L${xFirst.toFixed(1)},${bottomY.toFixed(1)} Z`;
}

// tooltip armado con createElement/textContent (nunca innerHTML) - ver references/interaction.md
function dvRenderTooltip(tooltip, { dateLabel, rows }){
  tooltip.textContent = '';
  const dateEl = document.createElement('div');
  dateEl.style.cssText = 'font-weight:500;color:#e4e2de;margin-bottom:4px';
  dateEl.textContent = dateLabel;
  tooltip.appendChild(dateEl);
  rows.forEach((row, i) => {
    const rowEl = document.createElement('div');
    rowEl.style.cssText = 'display:flex;align-items:center;gap:6px' + (i > 0 ? ';margin-top:3px' : '');
    const key = document.createElement('span');
    key.style.cssText = `display:inline-block;width:10px;height:2px;background:${row.color};flex-shrink:0`;
    rowEl.appendChild(key);
    const valueEl = document.createElement(i === 0 ? 'b' : 'span');
    valueEl.style.cssText = i === 0 ? 'color:#fff;font-weight:500' : 'color:#c9c8c2;font-size:12px';
    valueEl.textContent = row.text;
    rowEl.appendChild(valueEl);
    tooltip.appendChild(rowEl);
  });
}

// tooltip/hover de un solo panel: pointermove/pointerleave + teclado (flechas mueven el punto,
// Shift = saltos de 30 días, Esc oculta) - mismo patrón ya usado a mano en Halving/BTC Macro,
// factorizado aquí para no repetirlo en cada gráfico nuevo
function dvWireHover(cfg){
  const catcher = document.getElementById(cfg.catcherId);
  const hoverLine = document.getElementById(cfg.lineId);
  const hoverDot = document.getElementById(cfg.dotId);
  const hoverDateLabel = document.getElementById(cfg.dateLabelId);
  const hoverDateBg = document.getElementById(cfg.dateBgId);
  const tooltip = document.getElementById(cfg.tooltipId);
  if(!catcher) return;
  let hoverIdx = cfg.points.length - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, cfg.points.length - 1));
    const p = cfg.points[hoverIdx];
    const px = cfg.xFor(p.t), py = cfg.yForIdx(hoverIdx);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    hoverDot.setAttribute('cx', px); hoverDot.setAttribute('cy', py);
    hoverDot.style.display = 'block';
    const rect = cfg.svg.getBoundingClientRect();
    tooltip.style.display = 'block';
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max((px / cfg.totalW) * rect.width, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = ((py / cfg.totalH) * rect.height) + 'px';
    const clampedPx = Math.min(Math.max(px, cfg.marginLeft + 24), cfg.totalW - cfg.marginRight - 24);
    hoverDateLabel.setAttribute('x', clampedPx);
    const dateLabel = new Date(p.t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    hoverDateLabel.textContent = dateLabel;
    hoverDateLabel.style.display = 'block';
    const bboxW = hoverDateLabel.getBBox().width;
    hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
    hoverDateBg.setAttribute('width', bboxW + 24);
    hoverDateBg.style.display = 'block';
    dvRenderTooltip(tooltip, { dateLabel, rows: cfg.buildRows(hoverIdx) });
  }
  function showAt(clientX){
    const rect = cfg.svg.getBoundingClientRect();
    const scaleX = cfg.totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = cfg.startMs + ((svgX - cfg.marginLeft) / cfg.drawW) * cfg.spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < cfg.points.length; i++){
      const diff = Math.abs(cfg.points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    showAtIndex(idx);
  }
  function hideHover(){
    hoverLine.style.display = 'none';
    hoverDot.style.display = 'none';
    hoverDateLabel.style.display = 'none';
    hoverDateBg.style.display = 'none';
    tooltip.style.display = 'none';
  }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  cfg.svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      const step = e.shiftKey ? 30 : 1;
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? step : -step));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });
}

// variante de dos paneles apilados (ej. RSI Mensual: precio arriba + RSI abajo) - un solo
// catcher/línea vertical, un punto por panel, mismo manejo de teclado que dvWireHover
function dvWireDualPanelHover(cfg){
  const catcher = document.getElementById(cfg.catcherId);
  const hoverLine = document.getElementById(cfg.lineId);
  const dotUpper = document.getElementById(cfg.dotUpperId);
  const dotLower = document.getElementById(cfg.dotLowerId);
  const hoverDateLabel = document.getElementById(cfg.dateLabelId);
  const hoverDateBg = document.getElementById(cfg.dateBgId);
  const tooltip = document.getElementById(cfg.tooltipId);
  if(!catcher) return;
  let hoverIdx = cfg.points.length - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, cfg.points.length - 1));
    const p = cfg.points[hoverIdx];
    const px = cfg.xFor(p.t);
    const pyUpper = cfg.yForUpperIdx(hoverIdx), pyLower = cfg.yForLowerIdx(hoverIdx);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    dotUpper.setAttribute('cx', px); dotUpper.setAttribute('cy', pyUpper);
    dotUpper.style.display = 'block';
    dotLower.setAttribute('cx', px); dotLower.setAttribute('cy', pyLower);
    dotLower.style.display = 'block';
    const rect = cfg.svg.getBoundingClientRect();
    tooltip.style.display = 'block';
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max((px / cfg.totalW) * rect.width, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = ((pyUpper / cfg.totalH) * rect.height) + 'px';
    const clampedPx = Math.min(Math.max(px, cfg.marginLeft + 24), cfg.totalW - cfg.marginRight - 24);
    hoverDateLabel.setAttribute('x', clampedPx);
    const dateLabel = new Date(p.t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    hoverDateLabel.textContent = dateLabel;
    hoverDateLabel.style.display = 'block';
    const bboxW = hoverDateLabel.getBBox().width;
    hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
    hoverDateBg.setAttribute('width', bboxW + 24);
    hoverDateBg.style.display = 'block';
    dvRenderTooltip(tooltip, { dateLabel, rows: cfg.buildRows(hoverIdx) });
  }
  function showAt(clientX){
    const rect = cfg.svg.getBoundingClientRect();
    const scaleX = cfg.totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = cfg.startMs + ((svgX - cfg.marginLeft) / cfg.drawW) * cfg.spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < cfg.points.length; i++){
      const diff = Math.abs(cfg.points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    showAtIndex(idx);
  }
  function hideHover(){
    hoverLine.style.display = 'none';
    dotUpper.style.display = 'none';
    dotLower.style.display = 'none';
    hoverDateLabel.style.display = 'none';
    hoverDateBg.style.display = 'none';
    tooltip.style.display = 'none';
  }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  cfg.svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      const step = e.shiftKey ? 30 : 1;
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? step : -step));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });
}

function renderMarketFloorChart(){
  const loadingEl = document.getElementById('mfloorLoading');
  const errorEl = document.getElementById('mfloorError');
  const wrap = document.getElementById('mfloorChartWrap');
  const legendEl = document.getElementById('mfloorLegend');
  const statsEl = document.getElementById('mfloorStats');
  const allPoints = marketFloorData;
  const validStartIdx = allPoints ? allPoints.findIndex(p => p.costSmooth != null) : -1;
  if(!allPoints || validStartIdx < 0){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    document.getElementById('mfloorSourceNote').style.display = 'none';
    statsEl.style.display = 'none';
    // detalle técnico visible para poder diagnosticar sin depender de que el usuario tenga acceso
    // a las herramientas de desarrollador del navegador (sobre todo en celular)
    const detailEl = document.getElementById('mfloorErrorDetail');
    if(detailEl){
      detailEl.textContent = mfloorLastError
        ? 'Detalle técnico: ' + (mfloorLastError.message || String(mfloorLastError))
        : (allPoints ? 'Detalle técnico: los datos llegaron pero muy incompletos (sin suficientes semanas para calcular).' : 'Revisa tu conexión e intenta de nuevo en unos segundos.');
    }
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  // los cruces se calculan siempre sobre la historia COMPLETA (un piso de hace años sigue siendo
  // válido aunque el filtro de rango no lo muestre) — el filtro solo hace zoom visual
  const allPointsFull = allPoints.slice(validStartIdx);
  const crossings = detectMarketFloorCrossings(allPointsFull);
  const fullStartMs = allPointsFull[0].t, fullEndMs = allPointsFull[allPointsFull.length - 1].t;
  let mfloorFromMs, mfloorToMs;
  if(mfloorCustomRange){
    mfloorFromMs = mfloorCustomRange.fromMs;
    mfloorToMs = mfloorCustomRange.toMs;
  } else {
    const mfloorRangeYears = MFLOOR_RANGE_YEARS[mfloorActiveRange];
    mfloorFromMs = mfloorRangeYears ? fullEndMs - mfloorRangeYears * 365 * 86400000 : fullStartMs;
    mfloorToMs = fullEndMs;
  }
  const points = allPointsFull.filter(p => p.t >= mfloorFromMs && p.t <= mfloorToMs);
  if(!points.length) return;

  if(mfloorSlider) mfloorSlider.setRange(mfloorFromMs, mfloorToMs);
  else{
    mfloorSlider = createDateRangeSlider('mfloorDateSlider', fullStartMs, fullEndMs, mfloorFromMs, mfloorToMs, (f, t) => {
      mfloorCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#mfloorRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderMarketFloorChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  // el eje se escala solo con el PRECIO real — el Keltner y el Costo de Producción son estimados
  // derivados que, si tienen algún valor inestable (ej. semanas muy tempranas de datos poco
  // confiables), pueden estirar el rango del eje muchísimo y aplastar el precio real casi hasta
  // desaparecer. Sus líneas se dibujan igual, solo que no deciden el zoom del gráfico
  const prices = points.map(p => p.price).filter(v => v > 0);
  const minPrice = Math.min(...prices), maxPrice = Math.max(...prices);

  const arrecifeChartBoxMfloor = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxMfloor.isMobileChart;
  const totalW = arrecifeChartBoxMfloor.totalW, totalH = arrecifeChartBoxMfloor.totalH;
  if(arrecifeChartBoxMfloor.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderMarketFloorChart()));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58; // 52 (antes 46): "$100K" quedaba 1px fuera en mobile
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 34, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;
  // Keltner/Costo se dibujan con esta variante recortada al panel — si su valor se sale del rango
  // de precio real (por una semana con un estimado inestable), la línea se queda pegada al borde
  // en vez de estirar el gráfico entero
  const yForClamped = p => Math.min(marginTop + drawH, Math.max(marginTop, yFor(p)));

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  function pathFor(getY){
    let d = '';
    points.forEach((p, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${getY(i).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor(i => yFor(points[i].price));
  const keltnerLine = pathFor(i => yForClamped(points[i].keltnerLower));
  const costLine = pathFor(i => yForClamped(points[i].costSmooth));
  // relleno de área bajo el precio (la "identidad" del gráfico) al ~4% de opacidad, mismo recurso
  // ya usado en Halving/BTC Macro
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  let lastLabelPx = -Infinity;
  const crossHtml = crossings.filter(c => c.t >= startMs && c.t <= endMs).map(c => {
    const pxNum = xFor(c.t);
    const px = pxNum.toFixed(1);
    const showLabel = pxNum - lastLabelPx > 50;
    if(showLabel) lastLabelPx = pxNum;
    const label = new Date(c.t).toLocaleDateString('es-ES', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    return `
      <line x1="${px}" y1="${marginTop}" x2="${px}" y2="${marginTop + drawH}" stroke="rgba(34,197,94,.55)" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${showLabel ? `<text x="${px}" y="${marginTop - 12}" text-anchor="${pxNum > totalW - marginRight - 45 ? 'end' : pxNum < marginLeft + 45 ? 'start' : 'middle'}" font-size="${xFontSize}" font-weight="700" fill="#22c55e" font-family="'Space Mono',monospace">PISO ${label}</text>` : ''}
    `;
  }).join('');

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].price);
  // timeZone:'UTC' - ver el comentario en wireChartHover() sobre por qué hace falta (si no, un
  // timestamp de medianoche UTC se muestra un día antes para cualquier usuario al oeste de UTC)
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric', timeZone: 'UTC' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con el piso de Keltner y el costo de producción, precio actual ${fmtHalvingPrice(points[points.length - 1].price)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="mfloorChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        ${crossHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${costLine}" fill="none" stroke="#a855f7" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${keltnerLine}" fill="none" stroke="#f0b23d" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="mfloorHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="mfloorHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="mfloorHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="mfloorHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="mfloorHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="mfloorTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const mfSvg = document.getElementById('mfloorChartSvg');
  dvWireHover({
    svg: mfSvg, catcherId: 'mfloorHoverCatcher', lineId: 'mfloorHoverLine', dotId: 'mfloorHoverDot',
    dateLabelId: 'mfloorHoverDateLabel', dateBgId: 'mfloorHoverDateBg', tooltipId: 'mfloorTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].price),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].price) },
      { color: '#f0b23d', text: 'Keltner inferior: ' + fmtHalvingPrice(points[i].keltnerLower) },
      { color: '#a855f7', text: 'Costo de producción: ' + fmtHalvingPrice(points[i].costSmooth) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#f0b23d"></span>Keltner inferior (semanal)</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#a855f7"></span>Costo de Producción</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>Cruce = capitulación detectada</span>
  `;

  const sourceNoteEl = document.getElementById('mfloorSourceNote');
  sourceNoteEl.style.display = 'block';
  sourceNoteEl.innerHTML = (marketFloorSource === 'supabase'
    ? '✅ Dificultad, bloques minados y comisiones desde nuestro respaldo propio (actualizado a diario).'
    : marketFloorSource === 'coinmetrics'
    ? '✅ Dificultad (blockchain.info) + bloques minados y comisiones (Coin Metrics), cargados en vivo.'
    : '⚠️ Coin Metrics no respondió — usando <b>blockchain.info</b> para dificultad y comisiones (bloques minados aproximados con el promedio de red).')
    + '<br>📌 Los datos son reales — solo la fecha exacta de los 5 pisos históricos la pusimos manual (verificada contra el indicador original), porque nuestra aproximación con fuentes gratuitas tiene una pequeña desviación. Los pisos nuevos sí se detectan en vivo con la fórmula.';

  const lastKeltner = points[points.length - 1].keltnerLower, lastCost = points[points.length - 1].costSmooth;
  const gapPct = ((lastKeltner - lastCost) / lastCost) * 100;
  const lastCrossing = crossings.length ? crossings[crossings.length - 1] : null;
  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">Distancia actual entre Keltner y Costo</div><div class="r-val" style="color:${gapPct <= 5 ? '#ef4444' : gapPct <= 20 ? '#f0b23d' : '#22c55e'}">${gapPct >= 0 ? '+' : ''}${gapPct.toFixed(1)}%</div></div>
    <div class="res-card"><div class="r-label">Keltner inferior</div><div class="r-val">${fmtHalvingPrice(lastKeltner)}</div></div>
    <div class="res-card"><div class="r-label">Costo de Producción</div><div class="r-val">${fmtHalvingPrice(lastCost)}</div></div>
    <div class="res-card"><div class="r-label">Último piso marcado</div><div class="r-val">${lastCrossing ? new Date(lastCrossing.t).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) : 'Sin cruces aún'}</div></div>
  `;
}
let mfloorLastError = null;
async function loadMarketFloorDetail(){
  mfloorLastError = null;
  try{
    await loadMarketFloorData();
  } catch(err){ mfloorLastError = err; /* renderMarketFloorChart muestra el detalle si no hay datos */ }
  renderMarketFloorChart();
}
let mfloorLoadedOnce = false;
function ensureMfloorLoaded(){ if(!mfloorLoadedOnce){ mfloorLoadedOnce = true; loadMarketFloorDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="pisomercado"]').style.display !== 'none') renderMarketFloorChart();
});

/* ---- Medias Móviles 200: EMA y SMA de 200 días sobre el mismo historial diario de precio que ya
   usan Ciclos de Halving, Rainbow Chart y Pi Cycle ---- */
const EMA200_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let ema200ActiveRange = 'todo';
let ema200CustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let ema200Slider = null;
function renderEma200Chart(){
  const loadingEl = document.getElementById('ema200Loading');
  const errorEl = document.getElementById('ema200Error');
  const wrap = document.getElementById('ema200ChartWrap');
  const legendEl = document.getElementById('ema200Legend');
  const statsEl = document.getElementById('ema200Stats');
  const allPoints = halvingBtcHistory;
  const closesFull = allPoints ? allPoints.map(p => p.c) : [];
  const smaFull = allPoints ? smaTrailingArr(closesFull, 200) : [];
  const validStartIdx = allPoints ? smaFull.findIndex(v => v != null) : -1;
  if(!allPoints || validStartIdx < 0){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const emaFull = emaSeriesArr(closesFull, 200);
  const fullPoints = allPoints.slice(validStartIdx);
  const emaTrimmed = emaFull.slice(validStartIdx);
  const smaTrimmed = smaFull.slice(validStartIdx);

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let ema200FromMs, ema200ToMs;
  if(ema200CustomRange){
    ema200FromMs = ema200CustomRange.fromMs;
    ema200ToMs = ema200CustomRange.toMs;
  } else {
    const ema200RangeYears = EMA200_RANGE_YEARS[ema200ActiveRange];
    ema200FromMs = ema200RangeYears ? fullEndMs - ema200RangeYears * 365 * 86400000 : fullStartMs;
    ema200ToMs = fullEndMs;
  }
  let filterStartIdx = fullPoints.findIndex(p => p.t >= ema200FromMs);
  if(filterStartIdx < 0) filterStartIdx = 0;
  let filterEndIdx = fullPoints.length - 1;
  while(filterEndIdx >= 0 && fullPoints[filterEndIdx].t > ema200ToMs) filterEndIdx--;
  const points = fullPoints.slice(filterStartIdx, filterEndIdx + 1);
  if(!points.length) return;
  const ema200 = emaTrimmed.slice(filterStartIdx, filterEndIdx + 1);
  const sma200 = smaTrimmed.slice(filterStartIdx, filterEndIdx + 1);

  if(ema200Slider) ema200Slider.setRange(ema200FromMs, ema200ToMs);
  else{
    ema200Slider = createDateRangeSlider('ema200DateSlider', fullStartMs, fullEndMs, ema200FromMs, ema200ToMs, (f, t) => {
      ema200CustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#ema200RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderEma200Chart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const allVals = points.map(p => p.c).concat(ema200).concat(sma200);
  const minPrice = Math.min(...allVals), maxPrice = Math.max(...allVals);

  const arrecifeChartBoxEma200 = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxEma200.isMobileChart;
  const totalW = arrecifeChartBoxEma200.totalW, totalH = arrecifeChartBoxEma200.totalH;
  if(arrecifeChartBoxEma200.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderEma200Chart()));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58; // 52 (antes 46): ajuste de overflow en mobile, igual que Halving/BTC Macro
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  function pathFor(getY){
    let d = '';
    points.forEach((p, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${getY(i).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor(i => yFor(points[i].c));
  const emaLine = pathFor(i => yFor(ema200[i]));
  const smaLine = pathFor(i => yFor(sma200[i]));
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con EMA 200 y SMA 200, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="ema200ChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${smaLine}" fill="none" stroke="#f97316" stroke-width="${isMobileChart ? 0.9 : 1.1}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${emaLine}" fill="none" stroke="#22c55e" stroke-width="${isMobileChart ? 0.9 : 1.1}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="ema200HoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="ema200HoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="ema200HoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="ema200HoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="ema200HoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="ema200Tooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const e2Svg = document.getElementById('ema200ChartSvg');
  dvWireHover({
    svg: e2Svg, catcherId: 'ema200HoverCatcher', lineId: 'ema200HoverLine', dotId: 'ema200HoverDot',
    dateLabelId: 'ema200HoverDateLabel', dateBgId: 'ema200HoverDateBg', tooltipId: 'ema200Tooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].c) },
      { color: '#22c55e', text: 'EMA200: ' + fmtHalvingPrice(ema200[i]) },
      { color: '#f97316', text: 'SMA200: ' + fmtHalvingPrice(sma200[i]) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>EMA 200</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#f97316"></span>SMA 200</span>
  `;

  const lastPrice = points[points.length - 1].c, lastEma = ema200[ema200.length - 1], lastSma = sma200[sma200.length - 1];
  const aboveBoth = lastPrice > lastEma && lastPrice > lastSma;
  const belowBoth = lastPrice < lastEma && lastPrice < lastSma;
  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">Precio vs. medias 200</div><div class="r-val" style="color:${aboveBoth ? '#22c55e' : belowBoth ? '#ef4444' : '#f0b23d'}">${aboveBoth ? 'Por encima de ambas' : belowBoth ? 'Por debajo de ambas' : 'Entre las dos'}</div></div>
    <div class="res-card"><div class="r-label">EMA 200</div><div class="r-val">${fmtHalvingPrice(lastEma)}</div></div>
    <div class="res-card"><div class="r-label">SMA 200</div><div class="r-val">${fmtHalvingPrice(lastSma)}</div></div>
  `;
}
async function loadEma200Detail(){
  try{ await fetchHalvingHistory(); } catch(err){ /* renderEma200Chart muestra el estado de error si no hay datos */ }
  renderEma200Chart();
}
let ema200LoadedOnce = false;
function ensureEma200Loaded(){ if(!ema200LoadedOnce){ ema200LoadedOnce = true; loadEma200Detail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="ema200"]').style.display !== 'none') renderEma200Chart();
});

/* ---- Techo Anterior como Soporte: teoría personal de que el máximo de cada ciclo (el precio más
   alto alcanzado entre un halving y el siguiente) se vuelve soporte cuando el precio lo vuelve a
   tocar en el siguiente mercado bajista ---- */
// un "techo de ciclo" real no es simplemente el precio más alto dentro de una ventana de halving a
// halving, ni el primer máximo que cae un % fijo desde su pico: en abril 2021 BTC también cayó
// más de 50% (~$64.8K a ~$29.8K) antes de subir a un techo más alto en noviembre, y marzo 2024 fue
// solo un repunte breve antes de seguir subiendo, sin una caída real — ningún algoritmo automático
// distingue eso de forma confiable de un techo real (ni los traders profesionales, en el momento).
// Por eso, igual que los pisos de Pulso de Fondo, estos techos están verificados manualmente contra
// datos históricos reales en vez de calculados en vivo
const CICLOSOPORTE_VERIFIED_PEAKS = [
  { t: Date.UTC(2013, 10, 30), price: 1163 },
  { t: Date.UTC(2017, 11, 17), price: 19783 },
  { t: Date.UTC(2021, 10, 10), price: 68789 },
  { t: Date.UTC(2025, 9, 6), price: 126210 },
];
function computeCyclePeaks(points){
  // el punto de la historia más cercano a la fecha verificada no siempre es el máximo real del día
  // exacto del techo (por redondeo/granularidad de la fuente) — si se usa ese precio tal cual, un
  // punto vecino con un cierre apenas más alto puede "romper" el techo casi al instante y dar una
  // línea de soporte invisible (de largo casi cero). Por eso se busca el precio más alto dentro de
  // ±14 días alrededor de la fecha verificada, para asegurar que el techo usado sí sea el real
  const localMaxNear = t => {
    let best = null;
    for(let i = 0; i < points.length; i++){
      if(Math.abs(points[i].t - t) <= 14 * 86400000 && (!best || points[i].c > best.c)) best = points[i];
    }
    return best;
  };
  const withPeaks = CICLOSOPORTE_VERIFIED_PEAKS.map(pk => {
    const np = localMaxNear(pk.t) || points[0];
    return { cycleLabel: String(new Date(pk.t).getUTCFullYear()), peakT: np.t, peakPrice: np.c };
  });
  // el "toque" de un techo solo cuenta si pasa durante el mercado bajista real del ciclo SIGUIENTE
  // (el que arranca en el próximo techo verificado) — no una caída menor dentro del mismo ciclo
  // alcista en el que el precio ya había roto por encima (ej. el bajón de marzo 2024 no fue un
  // mercado bajista real, solo un respiro antes de seguir subiendo a nuevos máximos)
  return withPeaks.map((pk, i) => ({ ...pk, searchFromT: withPeaks[i + 1] ? withPeaks[i + 1].peakT : null }));
}
function findSupportTouch(points, peak){
  // sin un techo siguiente confirmado todavía no hay un mercado bajista real de ese ciclo posterior
  // donde buscar el toque
  if(peak.searchFromT == null) return null;
  // se usa un promedio móvil de 14 días (no el cierre diario crudo) para que el ruido normal de la
  // caída no dé un "toque" un poco antes o después del cruce real
  const SMOOTH_DAYS = 14;
  const smooth = smaTrailingArr(points.map(p => p.c), SMOOTH_DAYS);
  for(let i = 0; i < points.length; i++){
    if(points[i].t < peak.searchFromT || smooth[i] == null) continue;
    if(smooth[i] <= peak.peakPrice) return points[i].t;
  }
  return null;
}
const CICLOSOPORTE_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let ciclosoporteActiveRange = 'todo';
let ciclosoporteCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let ciclosoporteSlider = null;
function renderCicloSoporteChart(){
  const loadingEl = document.getElementById('ciclosoporteLoading');
  const errorEl = document.getElementById('ciclosoporteError');
  const wrap = document.getElementById('ciclosoporteChartWrap');
  const legendEl = document.getElementById('ciclosoporteLegend');
  const statsEl = document.getElementById('ciclosoporteStats');
  const allPoints = halvingBtcHistory;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  // los techos y sus toques se calculan siempre sobre la historia COMPLETA (un techo de hace
  // años puede seguir sin tocarse todavía), pero lo que se dibuja/escala se recorta al rango
  // elegido — así el filtro solo hace zoom visual, no cambia el cálculo
  const allPeaks = computeCyclePeaks(allPoints).map(pk => ({ ...pk, touchT: findSupportTouch(allPoints, pk) }));
  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let ciclosoporteFromMs, ciclosoporteToMs;
  if(ciclosoporteCustomRange){
    ciclosoporteFromMs = ciclosoporteCustomRange.fromMs;
    ciclosoporteToMs = ciclosoporteCustomRange.toMs;
  } else {
    const rangeYears = CICLOSOPORTE_RANGE_YEARS[ciclosoporteActiveRange];
    ciclosoporteFromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    ciclosoporteToMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= ciclosoporteFromMs && p.t <= ciclosoporteToMs);
  if(!points.length) return;

  if(ciclosoporteSlider) ciclosoporteSlider.setRange(ciclosoporteFromMs, ciclosoporteToMs);
  else{
    ciclosoporteSlider = createDateRangeSlider('ciclosoporteDateSlider', fullStartMs, fullEndMs, ciclosoporteFromMs, ciclosoporteToMs, (f, t) => {
      ciclosoporteCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#ciclosoporteRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderCicloSoporteChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const prices = points.map(p => p.c);
  const onscreenPeaks = allPeaks.filter(pk => pk.peakT >= startMs && pk.peakT <= endMs);
  const visiblePeaks = allPeaks.filter(pk => pk.peakT <= endMs && (pk.touchT || fullEndMs) >= startMs);
  const minPrice = Math.min(...prices, ...onscreenPeaks.map(pk => pk.peakPrice));
  const maxPrice = Math.max(...prices, ...onscreenPeaks.map(pk => pk.peakPrice));

  const arrecifeChartBoxCicloSoporte = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxCicloSoporte.isMobileChart;
  const totalW = arrecifeChartBoxCicloSoporte.totalW, totalH = arrecifeChartBoxCicloSoporte.totalH;
  if(arrecifeChartBoxCicloSoporte.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderCicloSoporteChart()));
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58; // 52 (antes 46): ajuste de overflow en mobile, igual que Halving/BTC Macro
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 34, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  // "Todo" puede cubrir de centavos a $100K+ (más de 6 décadas) — con el margen de exclusión fijo
  // que usan los demás gráficos, el tick más alto (el más cercano al precio máximo real) queda tan
  // pegado al borde superior que se descarta, dejando el pico sin ninguna etiqueta cerca
  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  let priceLine = '';
  points.forEach((p, i) => { priceLine += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.c).toFixed(1)} `; });
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de Halving/BTC Macro/Pulso de Fondo
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].c);

  // cuando dos techos quedan muy cerca en el tiempo (ej. el techo del ciclo actual justo antes de
  // "hoy"), se omite el texto del segundo para que no se encimen las etiquetas — la línea sí se
  // dibuja siempre. Si el techo queda antes del rango visible (con el filtro de años activo), la
  // línea entra recortada desde el borde izquierdo, sin punto ni etiqueta propios. Tampoco se
  // muestra si cae encima de la etiqueta "HOY"
  let lastLabelPx = -Infinity;
  const peakLinesHtml = visiblePeaks.map(pk => {
    const dotVisible = pk.peakT >= startMs;
    const x1 = xFor(Math.max(pk.peakT, startMs)), x2 = xFor(Math.min(pk.touchT || fullEndMs, endMs)), y = yFor(pk.peakPrice);
    const color = pk.touchT ? '#f0b23d' : 'rgba(240,178,61,.6)';
    const overlapsHoy = Math.abs(x1 - lastPx) < 90 && Math.abs(y - lastPy) < 20;
    const showLabel = dotVisible && x1 - lastLabelPx > 55 && !overlapsHoy;
    if(showLabel) lastLabelPx = x1;
    return `
      <line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-width="1.25" stroke-dasharray="6,3"/>
      ${dotVisible ? `<circle cx="${x1.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="${color}"/>` : ''}
      ${showLabel ? `<text x="${Math.min(x1 + 4, totalW - marginRight - 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="${x1 > totalW - marginRight - 60 ? 'end' : 'start'}" font-size="${xFontSize}" font-weight="700" fill="${color}" font-family="'Space Mono',monospace">Techo ${pk.cycleLabel}</text>` : ''}
    `;
  }).join('');

  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con los techos de ciclo anteriores marcados como soporte, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="ciclosoporteChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${priceLine.trim()}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        ${peakLinesHtml}
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="ciclosoporteHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="ciclosoporteHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="ciclosoporteHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="ciclosoporteHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="ciclosoporteHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="ciclosoporteTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const csSvg = document.getElementById('ciclosoporteChartSvg');
  dvWireHover({
    svg: csSvg, catcherId: 'ciclosoporteHoverCatcher', lineId: 'ciclosoporteHoverLine', dotId: 'ciclosoporteHoverDot',
    dateLabelId: 'ciclosoporteHoverDateLabel', dateBgId: 'ciclosoporteHoverDateBg', tooltipId: 'ciclosoporteTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => [{ color: '#ffffff', text: fmtHalvingPrice(points[i].c) }],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#f0b23d"></span>Techo de ciclo → soporte tocado</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:rgba(240,178,61,.4)"></span>Techo de ciclo → aún sin tocar</span>
  `;

  statsEl.innerHTML = allPeaks.map(pk => `
    <div class="res-card">
      <div class="r-label">Techo ${pk.cycleLabel}</div>
      <div class="r-val">${fmtHalvingPrice(pk.peakPrice)}</div>
      <div class="r-label" style="margin-top:4px">${pk.touchT ? 'Tocado: ' + new Date(pk.touchT).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }) : 'Aún no se ha tocado'}</div>
    </div>
  `).join('');
}
async function loadCicloSoporteDetail(){
  try{ await fetchHalvingHistory(); } catch(err){ /* renderCicloSoporteChart muestra el estado de error si no hay datos */ }
  renderCicloSoporteChart();
}
let ciclosoporteLoadedOnce = false;
function ensureCicloSoporteLoaded(){ if(!ciclosoporteLoadedOnce){ ciclosoporteLoadedOnce = true; loadCicloSoporteDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="ciclosoporte"]').style.display !== 'none') renderCicloSoporteChart();
});

/* ---- RSI Mensual: RSI(14) sobre el cierre de cada mes del mismo historial diario de precio que
   ya usan Halving/Rainbow/Pi Cycle/EMA200/Techo Anterior — se marca cada vez que, viniendo de
   abajo, vuelve a cruzar por encima de 50 ---- */
function toMonthlyCloses(dailyPoints){
  const monthly = [];
  let lastKey = null, lastPoint = null;
  for(const p of dailyPoints){
    const d = new Date(p.t);
    const key = d.getUTCFullYear() * 12 + d.getUTCMonth();
    if(lastKey !== null && key !== lastKey) monthly.push(lastPoint);
    lastKey = key;
    lastPoint = p;
  }
  if(lastPoint) monthly.push(lastPoint); // el mes en curso, con el último precio disponible hasta hoy
  return monthly;
}
function computeRsiSeries(closes, length){
  const gains = [0], losses = [0];
  for(let i = 1; i < closes.length; i++){
    const diff = closes[i] - closes[i - 1];
    gains.push(Math.max(diff, 0));
    losses.push(Math.max(-diff, 0));
  }
  const avgGain = rmaSeriesArr(gains, length);
  const avgLoss = rmaSeriesArr(losses, length);
  return closes.map((_, i) => {
    if(avgLoss[i] === 0) return avgGain[i] === 0 ? 50 : 100;
    return 100 - 100 / (1 + avgGain[i] / avgLoss[i]);
  });
}
// el RSI mensual real de este historial nunca bajó de ~40.5 (dic 2022, el peor bear market
// registrado) — el "sobreventa" clásico de 30 casi nunca se alcanza en este timeframe con esta
// fuente de datos, así que el umbral se fija con margen justo por encima de ese mínimo real
const RSI_LENGTH = 14, RSI_CROSS_LEVEL = 50, RSI_BEAR_LEVEL = 45, RSI_COOLDOWN_MONTHS = 18;
const RSI_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let rsiActiveRange = 'todo';
let rsiCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let rsiSlider = null;
function renderRsiChart(){
  const loadingEl = document.getElementById('rsiLoading');
  const errorEl = document.getElementById('rsiError');
  const wrap = document.getElementById('rsiChartWrap');
  const legendEl = document.getElementById('rsiLegend');
  const statsEl = document.getElementById('rsiStats');
  const dailyPoints = halvingBtcHistory;
  const monthlyFull = dailyPoints ? toMonthlyCloses(dailyPoints) : [];
  const rsiFull = monthlyFull.length ? computeRsiSeries(monthlyFull.map(p => p.c), RSI_LENGTH) : [];
  const validStartIdx = rsiFull.length ? RSI_LENGTH : -1;
  if(!dailyPoints || monthlyFull.length < validStartIdx + 2){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullPoints = monthlyFull.slice(validStartIdx);
  const rsiTrimmed = rsiFull.slice(validStartIdx);

  // los cruces se calculan siempre sobre la historia COMPLETA — el filtro de rango solo hace
  // zoom visual, no cambia qué suelos se detectan. Solo cuenta como "suelo" el PRIMER cruce por
  // encima de 50 después de un bear market real (el RSI tuvo que haber bajado de 45 antes, no
  // solo un bajón leve) — y aunque haya un bear market real, no se vuelve a marcar otro cruce
  // hasta que pasen al menos RSI_COOLDOWN_MONTHS desde el último ya marcado, para no contar como
  // "suelo nuevo" un mercado que baja y vuelve a cruzar 50 varias veces seguidas en poco tiempo
  const crossings = [];
  let sawBearSinceLastCross = false;
  let lastCrossT = -Infinity;
  for(let i = 1; i < fullPoints.length; i++){
    if(rsiTrimmed[i] < RSI_BEAR_LEVEL) sawBearSinceLastCross = true;
    if(rsiTrimmed[i - 1] < RSI_CROSS_LEVEL && rsiTrimmed[i] >= RSI_CROSS_LEVEL && sawBearSinceLastCross){
      const monthsSinceLast = (fullPoints[i].t - lastCrossT) / (30.44 * 86400000);
      if(monthsSinceLast >= RSI_COOLDOWN_MONTHS){
        crossings.push({ t: fullPoints[i].t, price: fullPoints[i].c, rsi: rsiTrimmed[i] });
        lastCrossT = fullPoints[i].t;
        sawBearSinceLastCross = false;
      }
    }
  }

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let rsiFromMs, rsiToMs;
  if(rsiCustomRange){
    rsiFromMs = rsiCustomRange.fromMs;
    rsiToMs = rsiCustomRange.toMs;
  } else {
    const rsiRangeYears = RSI_RANGE_YEARS[rsiActiveRange];
    rsiFromMs = rsiRangeYears ? fullEndMs - rsiRangeYears * 365 * 86400000 : fullStartMs;
    rsiToMs = fullEndMs;
  }
  let rsiFilterStartIdx = fullPoints.findIndex(p => p.t >= rsiFromMs);
  if(rsiFilterStartIdx < 0) rsiFilterStartIdx = 0;
  let rsiFilterEndIdx = fullPoints.length - 1;
  while(rsiFilterEndIdx >= 0 && fullPoints[rsiFilterEndIdx].t > rsiToMs) rsiFilterEndIdx--;
  const points = fullPoints.slice(rsiFilterStartIdx, rsiFilterEndIdx + 1);
  if(!points.length) return;
  const rsi = rsiTrimmed.slice(rsiFilterStartIdx, rsiFilterEndIdx + 1);

  if(rsiSlider) rsiSlider.setRange(rsiFromMs, rsiToMs);
  else{
    rsiSlider = createDateRangeSlider('rsimensualDateSlider', fullStartMs, fullEndMs, rsiFromMs, rsiToMs, (f, t) => {
      rsiCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#rsiRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderRsiChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const prices = points.map(p => p.c);
  const minPrice = Math.min(...prices), maxPrice = Math.max(...prices);

  // totalH bajado de 480/540 a 400/450 (Juan: con los 2 paneles apilados y estirados a lo ancho
  // de .chart-breakout, el alto renderizado en escritorio se iba por encima de 700px y ni
  // tomando pantallazo cabía el título + los 2 paneles + el pie - ver el mismo ajuste en
  // STH-MVRV/Epoch P&L/BTC-AAPL, los otros 3 gráficos de "panel superior + panel inferior").
  // Dentro de Mi Arrecife el alto real del widget manda igual que en cualquier otro gráfico -
  // los 2 paneles (precio+RSI) se siguen repartiendo ese alto en la misma proporción 63%/37%.
  const arrecifeChartBoxRsi = arrecifeChartBox(wrap, 1100, 450, 420, 400);
  const isMobileChart = arrecifeChartBoxRsi.isMobileChart;
  const totalW = arrecifeChartBoxRsi.totalW, totalH = arrecifeChartBoxRsi.totalH;
  if(arrecifeChartBoxRsi.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderRsiChart()));
  const yFontSize = isMobileChart ? 11 : 13, xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58, marginRight = isMobileChart ? 8 : 14; // 52 (antes 46): ajuste de overflow en mobile
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const panelGap = 22;
  const drawW = totalW - marginLeft - marginRight;
  const drawHTotal = totalH - marginTop - marginBottom - panelGap;
  const priceH = Math.round(drawHTotal * 0.63);
  const rsiH = drawHTotal - priceH;
  const priceTop = marginTop, priceBottom = marginTop + priceH;
  const rsiTop = priceBottom + panelGap, rsiBottom = rsiTop + rsiH;
  const dividerY = priceBottom + panelGap / 2;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yForPrice = p => priceBottom - ((Math.log10(p) - logMin) / logRange) * priceH;
  const yForRsi = v => rsiBottom - (v / 100) * rsiH;

  const yTicks = dvThinLogTicks(minPrice, maxPrice, yForPrice, 22).filter(t => {
    // margen mínimo — solo para evitar artefactos de redondeo justo en el borde, no para excluir
    // una marca real cercana al máximo/mínimo visible (ese descarte ya lo hace niceLogTicks)
    return t.y > priceTop - 0.5 && t.y < priceBottom + 0.5;
  });
  const priceGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${t.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${t.y.toFixed(1)}"/>
    ${t.showLabel ? `<text class="dv-axis-text" x="${marginLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t.v)}</text>` : ''}
  `).join('');
  const rsiGridHtml = [30, 50, 70].map(v => `
    <line ${v === 50 ? '' : 'class="dv-grid-line"'} x1="${marginLeft}" y1="${yForRsi(v).toFixed(1)}" x2="${totalW - marginRight}" y2="${yForRsi(v).toFixed(1)}" ${v === 50 ? 'stroke="rgba(240,178,61,.35)" stroke-width="1" stroke-dasharray="4,3"' : ''}/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yForRsi(v) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${v}</text>
  `).join('');

  function pathFor(getY){
    let d = '';
    points.forEach((p, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${getY(i).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor(i => yForPrice(points[i].c));
  const rsiLine = pathFor(i => yForRsi(rsi[i]));
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los otros gráficos ya tratados
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), priceBottom);

  let lastLabelPx = -Infinity;
  const crossHtml = crossings.filter(c => c.t >= startMs && c.t <= endMs).map(c => {
    const pxNum = xFor(c.t);
    const px = pxNum.toFixed(1);
    const showLabel = pxNum - lastLabelPx > 55;
    if(showLabel) lastLabelPx = pxNum;
    const label = new Date(c.t).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
    return `
      <line x1="${px}" y1="${priceTop}" x2="${px}" y2="${rsiBottom}" stroke="rgba(34,197,94,.55)" stroke-width="1.5" stroke-dasharray="4,3"/>
      ${showLabel ? `<text x="${px}" y="${priceTop - 10}" text-anchor="middle" font-size="${xFontSize}" font-weight="700" fill="#22c55e" font-family="'Space Mono',monospace">SUELO ${label}</text>` : ''}
    `;
  }).join('');

  const lastPx = xFor(endMs), lastPy = yForPrice(points[points.length - 1].c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <line x1="${lastPx.toFixed(1)}" y1="${priceTop}" x2="${lastPx.toFixed(1)}" y2="${rsiBottom}" stroke="color-mix(in srgb, var(--white) 18%, transparent)" stroke-width="1" stroke-dasharray="3,3"/>
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, priceTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin y RSI mensual, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}, RSI ${rsi[rsi.length - 1].toFixed(1)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="rsiChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${priceGridHtml}
        ${rsiGridHtml}
        <line class="dv-grid-line" x1="${marginLeft}" y1="${dividerY.toFixed(1)}" x2="${totalW - marginRight}" y2="${dividerY.toFixed(1)}"/>
        ${crossHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${rsiLine}" fill="none" stroke="#60a5fa" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="rsiHoverLine" x1="0" y1="${priceTop}" x2="0" y2="${rsiBottom}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="rsiHoverDotUpper" r="5" fill="var(--white)" style="display:none"/>
        <circle id="rsiHoverDotLower" r="5" fill="#60a5fa" style="display:none"/>
        <rect id="rsiHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="rsiHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="rsiHoverCatcher" x="${marginLeft}" y="${priceTop}" width="${drawW}" height="${rsiBottom - priceTop}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="rsiTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const rsiSvg = document.getElementById('rsiChartSvg');
  // un solo hover que cubre los dos paneles a la vez
  dvWireDualPanelHover({
    svg: rsiSvg, catcherId: 'rsiHoverCatcher', lineId: 'rsiHoverLine',
    dotUpperId: 'rsiHoverDotUpper', dotLowerId: 'rsiHoverDotLower',
    dateLabelId: 'rsiHoverDateLabel', dateBgId: 'rsiHoverDateBg', tooltipId: 'rsiTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForUpperIdx: i => yForPrice(points[i].c),
    yForLowerIdx: i => yForRsi(rsi[i]),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].c) },
      { color: '#60a5fa', text: 'RSI: ' + rsi[i].toFixed(1) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#60a5fa"></span>RSI (14) mensual</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>Cruce sobre 50 = suelo detectado</span>
  `;

  const lastRsi = rsi[rsi.length - 1];
  const lastCrossing = crossings.length ? crossings[crossings.length - 1] : null;
  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">RSI mensual actual</div><div class="r-val" style="color:${lastRsi >= RSI_CROSS_LEVEL ? '#22c55e' : lastRsi <= 30 ? '#ef4444' : '#f0b23d'}">${lastRsi.toFixed(1)}</div></div>
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(points[points.length - 1].c)}</div></div>
    <div class="res-card" style="grid-column:span 2"><div class="r-label">Último suelo marcado</div><div class="r-val">${lastCrossing ? new Date(lastCrossing.t).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) : 'Sin cruces aún'}</div></div>
  `;
}
async function loadRsiDetail(){
  try{ await fetchHalvingHistory(); } catch(err){ /* renderRsiChart muestra el estado de error si no hay datos */ }
  renderRsiChart();
}
let rsiLoadedOnce = false;
function ensureRsiLoaded(){ if(!rsiLoadedOnce){ rsiLoadedOnce = true; loadRsiDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="rsimensual"]').style.display !== 'none') renderRsiChart();
});
document.querySelectorAll('#rsiRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#rsiRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    rsiActiveRange = btn.dataset.range;
    rsiCustomRange = null;
    renderRsiChart();
  });
});

/* ---- MVRV de Holders de Corto Plazo (STH-MVRV): precio de BTC + costo base de los short-term
   holders (realized price, UTXOs <150 días) + bandas ±1 desviación estándar del MVRV histórico
   sobre ese costo base, con el MVRV mismo como oscilador en un panel aparte (verde en ganancia,
   rojo en pérdida). Datos desde Supabase (tabla sth_mvrv_history), alimentada por
   backfill_sth_mvrv.py / update_sth_mvrv_daily.py (fuente: Bitview/Bitcoin Research Kit) */
let sthMvrvRawCache = null;
async function fetchSthMvrvHistory(){
  if(sthMvrvRawCache) return sthMvrvRawCache;
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('sth_mvrv_history')
      .select('date,sth_realized_price,sth_mvrv')
      .order('date', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  sthMvrvRawCache = rows;
  return rows;
}
let sthMvrvMergedCache = null;
async function fetchSthMvrvMergedSeries(){
  if(sthMvrvMergedCache) return sthMvrvMergedCache;
  const [btcHistory, sthRows] = await Promise.all([fetchHalvingHistory(), fetchSthMvrvHistory()]);
  const sthByDay = new Map();
  sthRows.forEach(r => {
    const realizedPrice = r.sth_realized_price != null ? Number(r.sth_realized_price) : null;
    const mvrv = r.sth_mvrv != null ? Number(r.sth_mvrv) : null;
    if(realizedPrice > 0) sthByDay.set(r.date, { realizedPrice, mvrv });
  });
  const merged = [];
  btcHistory.forEach(p => {
    const key = new Date(p.t).toISOString().slice(0, 10);
    const s = sthByDay.get(key);
    if(s) merged.push({ t: p.t, btc: p.c, realizedPrice: s.realizedPrice, mvrv: s.mvrv });
  });
  sthMvrvMergedCache = merged;
  return merged;
}
function computeSthMvrvBandStats(merged){
  const vals = merged.map(p => p.mvrv).filter(v => v != null && isFinite(v) && v > 0);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const variance = vals.reduce((a, b) => a + (b - mean) * (b - mean), 0) / vals.length;
  return { mean, std: Math.sqrt(variance) };
}
// segmenta el oscilador en tramos verdes (>=1, en ganancia) / rojos (<1, en pérdida) — mismo
// mecanismo que el relleno de tendencia de renderDomChart, pero comparando contra un umbral fijo
// (1.0) en vez de contra un punto anterior de la misma serie
function buildThresholdSegments(points, getV, xFor, yForFn, threshold){
  const UP_COLOR = '#22c55e', DOWN_COLOR = '#ff2f4f';
  const segments = [];
  let curColor = null, curPts = [];
  points.forEach(p => {
    const v = getV(p);
    if(v == null || !isFinite(v)){
      if(curPts.length > 1) segments.push({ color: curColor, pts: curPts });
      curColor = null; curPts = [];
      return;
    }
    const color = v >= threshold ? UP_COLOR : DOWN_COLOR;
    const pt = { x: xFor(p.t), y: yForFn(v) };
    if(color !== curColor){
      if(curPts.length > 1) segments.push({ color: curColor, pts: curPts });
      curPts = curPts.length ? [curPts[curPts.length - 1]] : [];
      curColor = color;
    }
    curPts.push(pt);
  });
  if(curPts.length > 1) segments.push({ color: curColor, pts: curPts });
  return segments;
}
const STHMVRV_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let sthMvrvActiveRange = 'todo';
let sthMvrvCustomRange = null;
let sthMvrvSlider = null;
function renderSthMvrvChart(){
  const loadingEl = document.getElementById('sthmvrvLoading');
  const errorEl = document.getElementById('sthmvrvError');
  const wrap = document.getElementById('sthmvrvChartWrap');
  const legendEl = document.getElementById('sthmvrvLegend');
  const statsEl = document.getElementById('sthmvrvStats');
  const fullPoints = sthMvrvMergedCache;
  if(!fullPoints || fullPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const { mean: mvrvMean, std: mvrvStd } = computeSthMvrvBandStats(fullPoints);

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let fromMs, toMs;
  if(sthMvrvCustomRange){
    fromMs = sthMvrvCustomRange.fromMs;
    toMs = sthMvrvCustomRange.toMs;
  } else {
    const rangeYears = STHMVRV_RANGE_YEARS[sthMvrvActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = fullPoints.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(sthMvrvSlider) sthMvrvSlider.setRange(fromMs, toMs);
  else{
    sthMvrvSlider = createDateRangeSlider('sthmvrvDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      sthMvrvCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#sthmvrvRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderSthMvrvChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const upperVals = points.map(p => p.realizedPrice * (mvrvMean + mvrvStd));
  const lowerVals = points.map(p => Math.max(p.realizedPrice * (mvrvMean - mvrvStd), p.realizedPrice * 0.05));
  const allPrices = points.map(p => p.btc).concat(points.map(p => p.realizedPrice)).concat(upperVals).concat(lowerVals).filter(v => v > 0);
  const minPrice = Math.min(...allPrices), maxPrice = Math.max(...allPrices);
  const mvrvVals = points.map(p => p.mvrv).filter(v => v != null && isFinite(v));
  const minMvrv = Math.min(0.4, ...mvrvVals), maxMvrv = Math.max(1.6, ...mvrvVals);

  // totalH bajado de 480/540 a 400/450 (mismo ajuste que RSI Mensual/Epoch P&L/BTC-AAPL). Dentro
  // de Mi Arrecife el alto real del widget manda igual que en cualquier otro gráfico.
  const arrecifeChartBoxSthMvrv = arrecifeChartBox(wrap, 1100, 450, 420, 400);
  const isMobileChart = arrecifeChartBoxSthMvrv.isMobileChart;
  const totalW = arrecifeChartBoxSthMvrv.totalW, totalH = arrecifeChartBoxSthMvrv.totalH;
  if(arrecifeChartBoxSthMvrv.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderSthMvrvChart()));
  const yFontSize = isMobileChart ? 11 : 13, xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58, marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const panelGap = 22;
  const drawW = totalW - marginLeft - marginRight;
  const drawHTotal = totalH - marginTop - marginBottom - panelGap;
  const priceH = Math.round(drawHTotal * 0.63);
  const oscH = drawHTotal - priceH;
  const priceTop = marginTop, priceBottom = marginTop + priceH;
  const oscTop = priceBottom + panelGap, oscBottom = oscTop + oscH;
  const dividerY = priceBottom + panelGap / 2;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yForPrice = p => priceBottom - ((Math.log10(p) - logMin) / logRange) * priceH;
  const mvrvRange = (maxMvrv - minMvrv) || 1;
  const yForMvrv = v => oscBottom - ((v - minMvrv) / mvrvRange) * oscH;

  const yTicks = dvThinLogTicks(minPrice, maxPrice, yForPrice, 22).filter(t => {
    return t.y > priceTop - 0.5 && t.y < priceBottom + 0.5;
  });
  const priceGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${t.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${t.y.toFixed(1)}"/>
    ${t.showLabel ? `<text class="dv-axis-text" x="${marginLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t.v)}</text>` : ''}
  `).join('');
  const oscTicksVals = [...new Set([minMvrv, 1, maxMvrv].map(v => Math.round(v * 10) / 10))].filter(v => v > minMvrv - 0.001 && v < maxMvrv + 0.001);
  const oscGridHtml = oscTicksVals.map(v => `
    <line ${v === 1 ? '' : 'class="dv-grid-line"'} x1="${marginLeft}" y1="${yForMvrv(v).toFixed(1)}" x2="${totalW - marginRight}" y2="${yForMvrv(v).toFixed(1)}" ${v === 1 ? 'stroke="rgba(240,178,61,.35)" stroke-width="1" stroke-dasharray="4,3"' : ''}/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yForMvrv(v) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${v.toFixed(1)}</text>
  `).join('');

  function pathFor(getV, yForFn){
    let d = '', drawing = false;
    points.forEach(p => {
      const v = getV(p);
      if(v == null || !isFinite(v) || v <= 0){ drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${xFor(p.t).toFixed(1)},${yForFn(v).toFixed(1)} `;
      drawing = true;
    });
    return d.trim();
  }
  const btcLine = pathFor(p => p.btc, yForPrice);
  const costBasisLine = pathFor(p => p.realizedPrice, yForPrice);
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const btcAreaD = dvAreaPathD(btcLine, xFor(startMs), xFor(endMs), priceBottom);
  const upperLine = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yForPrice(upperVals[i]).toFixed(1)}`).join(' ');
  const lowerLine = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yForPrice(lowerVals[i]).toFixed(1)}`).join(' ');

  const oscSegments = buildThresholdSegments(points, p => p.mvrv, xFor, yForMvrv, 1);
  const oscHtml = oscSegments.map((seg, i) => {
    const lineD = seg.pts.map((pt, j) => `${j === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
    const first = seg.pts[0], last = seg.pts[seg.pts.length - 1];
    const baseY = yForMvrv(1);
    const areaD = `${lineD} L${last.x.toFixed(1)},${baseY.toFixed(1)} L${first.x.toFixed(1)},${baseY.toFixed(1)} Z`;
    const gradId = `sthmvrvOscGrad${i}`;
    return `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${seg.color}" stop-opacity="0.3"/><stop offset="100%" stop-color="${seg.color}" stop-opacity="0"/></linearGradient></defs><path d="${areaD}" fill="url(#${gradId})" stroke="none"/><path d="${lineD}" fill="none" stroke="${seg.color}" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');

  const lastPx = xFor(endMs), lastPy = yForPrice(points[points.length - 1].btc);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <line x1="${lastPx.toFixed(1)}" y1="${priceTop}" x2="${lastPx.toFixed(1)}" y2="${oscBottom}" stroke="color-mix(in srgb, var(--white) 18%, transparent)" stroke-width="1" stroke-dasharray="3,3"/>
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, priceTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin y MVRV de holders de corto plazo, precio actual ${fmtHalvingPrice(points[points.length - 1].btc)}, STH-MVRV ${points[points.length - 1].mvrv.toFixed(2)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="sthmvrvChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${priceGridHtml}
        ${oscGridHtml}
        <line class="dv-grid-line" x1="${marginLeft}" y1="${dividerY.toFixed(1)}" x2="${totalW - marginRight}" y2="${dividerY.toFixed(1)}"/>
        <path d="${upperLine}" fill="none" stroke="rgba(240,178,61,.55)" stroke-width="1" stroke-dasharray="5,3"/>
        <path d="${lowerLine}" fill="none" stroke="rgba(240,178,61,.55)" stroke-width="1" stroke-dasharray="5,3"/>
        <path d="${btcAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${costBasisLine}" fill="none" stroke="#f0b23d" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${btcLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        ${oscHtml}
        <line id="sthmvrvHoverLine" x1="0" y1="${priceTop}" x2="0" y2="${oscBottom}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="sthmvrvHoverDotUpper" r="5" fill="var(--white)" style="display:none"/>
        <circle id="sthmvrvHoverDotLower" r="5" fill="#22c55e" style="display:none"/>
        <rect id="sthmvrvHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="sthmvrvHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="sthmvrvHoverCatcher" x="${marginLeft}" y="${priceTop}" width="${drawW}" height="${oscBottom - priceTop}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="sthmvrvTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const sthmvrvSvg = document.getElementById('sthmvrvChartSvg');
  // un solo hover que cubre los dos paneles a la vez
  dvWireDualPanelHover({
    svg: sthmvrvSvg, catcherId: 'sthmvrvHoverCatcher', lineId: 'sthmvrvHoverLine',
    dotUpperId: 'sthmvrvHoverDotUpper', dotLowerId: 'sthmvrvHoverDotLower',
    dateLabelId: 'sthmvrvHoverDateLabel', dateBgId: 'sthmvrvHoverDateBg', tooltipId: 'sthmvrvTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForUpperIdx: i => yForPrice(points[i].btc),
    yForLowerIdx: i => yForMvrv(points[i].mvrv),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].btc) },
      { color: '#f0b23d', text: 'Costo base STH: ' + fmtHalvingPrice(points[i].realizedPrice) },
      { color: points[i].mvrv >= 1 ? '#22c55e' : '#ff2f4f', text: 'STH-MVRV: ' + points[i].mvrv.toFixed(2) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#f0b23d"></span>STH Cost Basis</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:rgba(240,178,61,.55)"></span>Bandas ±1σ MVRV</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>STH-MVRV en ganancia (&gt;1)</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#ff2f4f"></span>STH-MVRV en pérdida (&lt;1)</span>
  `;

  const last = points[points.length - 1];
  statsEl.innerHTML = `
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">STH-MVRV actual</div><div class="r-val" style="color:${last.mvrv >= 1 ? '#22c55e' : '#ff2f4f'}">${last.mvrv.toFixed(2)}</div></div>
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(last.btc)}</div></div>
    <div class="res-card"><div class="r-label">STH Cost Basis</div><div class="r-val">${fmtHalvingPrice(last.realizedPrice)}</div></div>
  `;
}
async function loadSthMvrvDetail(){
  try{ await fetchSthMvrvMergedSeries(); } catch(err){ /* renderSthMvrvChart muestra el estado de error si no hay datos */ }
  renderSthMvrvChart();
}
let sthMvrvLoadedOnce = false;
function ensureSthMvrvLoaded(){ if(!sthMvrvLoadedOnce){ sthMvrvLoadedOnce = true; loadSthMvrvDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="sthmvrv"]').style.display !== 'none') renderSthMvrvChart();
});
document.querySelectorAll('#sthmvrvRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#sthmvrvRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    sthMvrvActiveRange = btn.dataset.range;
    sthMvrvCustomRange = null;
    renderSthMvrvChart();
  });
});
/* ---- % Supply en Pérdida por Época de Halving: equivalente real (datos verificables) al
   "Cycle Percent Supply in Profit" de checkonchain, pero usando las 5 épocas REALES entre
   halvings en vez de los cortes de año propios (no publicados) de checkonchain. Datos desde
   Supabase (tabla epoch_profit_loss_daily), alimentada por update_epoch_profit_loss_daily.py
   (fuente: Bitview/Bitcoin Research Kit - series reales epoch_N_supply / epoch_N_supply_in_loss,
   confirmadas en su codigo fuente publico bitcoinresearchkit/brk). */
const EPOCH_DEFS = [
  { n: 0, label: 'Época 0 (2009-2012)', color: '#f0b23d' },
  { n: 1, label: 'Época 1 (2012-2016)', color: '#ec4899' },
  { n: 2, label: 'Época 2 (2016-2020)', color: '#3fa9f5' },
  { n: 3, label: 'Época 3 (2020-2024)', color: '#2ecc71' },
  { n: 4, label: 'Época 4 (2024-hoy)', color: '#a855f7' },
];
let epochPlRawCache = null;
async function fetchEpochPlHistory(){
  if(epochPlRawCache) return epochPlRawCache;
  const cols = ['date', ...EPOCH_DEFS.flatMap(e => [`epoch${e.n}_supply_btc`, `epoch${e.n}_pct_in_loss`])].join(',');
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('epoch_profit_loss_daily')
      .select(cols)
      .order('date', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  epochPlRawCache = rows;
  return rows;
}
let epochPlMergedCache = null;
async function fetchEpochPlMergedSeries(){
  if(epochPlMergedCache) return epochPlMergedCache;
  const [btcHistory, epochRows] = await Promise.all([fetchHalvingHistory(), fetchEpochPlHistory()]);
  const byDay = new Map();
  epochRows.forEach(r => byDay.set(r.date, r));
  const merged = [];
  btcHistory.forEach(p => {
    const key = new Date(p.t).toISOString().slice(0, 10);
    const r = byDay.get(key);
    if(!r) return;
    const pt = { t: p.t, btc: p.c };
    let any = false;
    EPOCH_DEFS.forEach(e => {
      const v = r[`epoch${e.n}_pct_in_loss`];
      pt[`epoch${e.n}`] = v != null ? Number(v) : null;
      if(v != null) any = true;
    });
    if(any) merged.push(pt);
  });
  epochPlMergedCache = merged;
  return merged;
}
const EPOCHPL_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let epochPlActiveRange = 'todo';
let epochPlCustomRange = null;
let epochPlSlider = null;
function renderEpochPlChart(){
  const loadingEl = document.getElementById('epochplLoading');
  const errorEl = document.getElementById('epochplError');
  const wrap = document.getElementById('epochplChartWrap');
  const legendEl = document.getElementById('epochplLegend');
  const statsEl = document.getElementById('epochplStats');
  const fullPoints = epochPlMergedCache;
  if(!fullPoints || fullPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let fromMs, toMs;
  if(epochPlCustomRange){
    fromMs = epochPlCustomRange.fromMs;
    toMs = epochPlCustomRange.toMs;
  } else {
    const rangeYears = EPOCHPL_RANGE_YEARS[epochPlActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = fullPoints.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(epochPlSlider) epochPlSlider.setRange(fromMs, toMs);
  else{
    epochPlSlider = createDateRangeSlider('epochplDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      epochPlCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#epochplRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderEpochPlChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const prices = points.map(p => p.btc).filter(v => v > 0);
  const minPrice = Math.min(...prices), maxPrice = Math.max(...prices);

  // totalH bajado de 480/540 a 400/450 (mismo ajuste que RSI Mensual/STH-MVRV/BTC-AAPL). Dentro
  // de Mi Arrecife el alto real del widget manda igual que en cualquier otro gráfico.
  const arrecifeChartBoxEpochPl = arrecifeChartBox(wrap, 1100, 450, 420, 400);
  const isMobileChart = arrecifeChartBoxEpochPl.isMobileChart;
  const totalW = arrecifeChartBoxEpochPl.totalW, totalH = arrecifeChartBoxEpochPl.totalH;
  if(arrecifeChartBoxEpochPl.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderEpochPlChart()));
  const yFontSize = isMobileChart ? 11 : 13, xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58, marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const panelGap = 22;
  const drawW = totalW - marginLeft - marginRight;
  const drawHTotal = totalH - marginTop - marginBottom - panelGap;
  const priceH = Math.round(drawHTotal * 0.55);
  const pctH = drawHTotal - priceH;
  const priceTop = marginTop, priceBottom = marginTop + priceH;
  const pctTop = priceBottom + panelGap, pctBottom = pctTop + pctH;
  const dividerY = priceBottom + panelGap / 2;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yForPrice = p => priceBottom - ((Math.log10(p) - logMin) / logRange) * priceH;
  const yForPct = v => pctBottom - (v / 100) * pctH;

  const priceTicks = dvThinLogTicks(minPrice, maxPrice, yForPrice, 22).filter(t => {
    return t.y > priceTop - 0.5 && t.y < priceBottom + 0.5;
  });
  const priceGridHtml = priceTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${t.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${t.y.toFixed(1)}"/>
    ${t.showLabel ? `<text class="dv-axis-text" x="${marginLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t.v)}</text>` : ''}
  `).join('');
  const pctGridHtml = [0, 25, 50, 75, 100].map(v => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yForPct(v).toFixed(1)}" x2="${totalW - marginRight}" y2="${yForPct(v).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yForPct(v) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${v}%</text>
  `).join('');

  function pathFor(getV, yForFn){
    let d = '', drawing = false;
    points.forEach(p => {
      const v = getV(p);
      if(v == null || !isFinite(v)){ drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${xFor(p.t).toFixed(1)},${yForFn(v).toFixed(1)} `;
      drawing = true;
    });
    return d.trim();
  }
  const btcLine = pathFor(p => p.btc, yForPrice);
  const epochLines = EPOCH_DEFS.map(e => ({ ...e, d: pathFor(p => p[`epoch${e.n}`], yForPct) }));
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const btcAreaD = dvAreaPathD(btcLine, xFor(startMs), xFor(endMs), priceBottom);

  // marca vertical (arriba a abajo, cruzando el panel de precio Y el de porcentaje) cada vez que
  // alguna de las lineas de color sube a 95% o mas - juntamos los cruces de todas las epocas y
  // descartamos los que caen a menos de 4px de distancia (misma fecha, varias epocas a la vez)
  // para no amontonar lineas pegadas
  const crossing95Xs = [];
  EPOCH_DEFS.forEach(e => {
    let wasAbove = false;
    points.forEach(p => {
      const v = p[`epoch${e.n}`];
      if(v == null){ wasAbove = false; return; }
      const isAbove = v >= 95;
      if(isAbove && !wasAbove) crossing95Xs.push(xFor(p.t));
      wasAbove = isAbove;
    });
  });
  crossing95Xs.sort((a, b) => a - b);
  const dedupedCrossing95Xs = [];
  crossing95Xs.forEach(x => {
    if(!dedupedCrossing95Xs.length || x - dedupedCrossing95Xs[dedupedCrossing95Xs.length - 1] > 4) dedupedCrossing95Xs.push(x);
  });
  const crossing95Html = dedupedCrossing95Xs.map(x => `
    <line x1="${x.toFixed(1)}" y1="${priceTop}" x2="${x.toFixed(1)}" y2="${pctBottom}" stroke="color-mix(in srgb, var(--white) 22%, transparent)" stroke-width="1" stroke-dasharray="2,3"/>
  `).join('');

  const lastPx = xFor(endMs), lastPy = yForPrice(points[points.length - 1].btc);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <line x1="${lastPx.toFixed(1)}" y1="${priceTop}" x2="${lastPx.toFixed(1)}" y2="${pctBottom}" stroke="color-mix(in srgb, var(--white) 18%, transparent)" stroke-width="1" stroke-dasharray="3,3"/>
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, priceTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin y porcentaje de supply en pérdida por época de halving, precio actual ${fmtHalvingPrice(points[points.length - 1].btc)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="epochplChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${priceGridHtml}
        ${pctGridHtml}
        <line class="dv-grid-line" x1="${marginLeft}" y1="${dividerY.toFixed(1)}" x2="${totalW - marginRight}" y2="${dividerY.toFixed(1)}"/>
        ${crossing95Html}
        <path d="${btcAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${btcLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        ${epochLines.map(e => `<path d="${e.d}" fill="none" stroke="${e.color}" stroke-width="${isMobileChart ? 1 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="epochplHoverLine" x1="0" y1="${priceTop}" x2="0" y2="${pctBottom}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="epochplHoverDotUpper" r="5" fill="var(--white)" style="display:none"/>
        <circle id="epochplHoverDotLower" r="5" fill="#a855f7" style="display:none"/>
        <rect id="epochplHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="epochplHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="epochplHoverCatcher" x="${marginLeft}" y="${priceTop}" width="${drawW}" height="${pctBottom - priceTop}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="epochplTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const epochplSvg = document.getElementById('epochplChartSvg');
  // un solo hover que cubre los dos paneles a la vez: al mover el mouse horizontalmente (en
  // cualquiera de los dos paneles) se ve a la vez el precio de BTC y el % de cada epoca en
  // ese mismo punto, en vez de tener que pasar el mouse por cada panel por separado
  dvWireDualPanelHover({
    svg: epochplSvg, catcherId: 'epochplHoverCatcher', lineId: 'epochplHoverLine',
    dotUpperId: 'epochplHoverDotUpper', dotLowerId: 'epochplHoverDotLower',
    dateLabelId: 'epochplHoverDateLabel', dateBgId: 'epochplHoverDateBg', tooltipId: 'epochplTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForUpperIdx: i => yForPrice(points[i].btc),
    yForLowerIdx: i => {
      const vals = EPOCH_DEFS.map(e => points[i][`epoch${e.n}`]).filter(v => v != null);
      return vals.length ? yForPct(vals.reduce((a, b) => a + b, 0) / vals.length) : pctBottom;
    },
    buildRows: i => {
      const p = points[i];
      const rows = [{ color: '#ffffff', text: fmtHalvingPrice(p.btc) }];
      EPOCH_DEFS.forEach(e => {
        const v = p[`epoch${e.n}`];
        if(v != null) rows.push({ color: e.color, text: e.label + ': ' + v.toFixed(1) + '%' });
      });
      return rows;
    },
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    ${EPOCH_DEFS.map(e => `<span class="perk-chip"><span class="perk-chip-dot" style="background:${e.color}"></span>${e.label}</span>`).join('')}
  `;

  const last = points[points.length - 1];
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(last.btc)}</div></div>
    ${EPOCH_DEFS.map(e => {
      const v = last[`epoch${e.n}`];
      return `<div class="res-card"><div class="r-label" style="color:${e.color}">${e.label}</div><div class="r-val">${v != null ? v.toFixed(1) + '%' : '—'}</div></div>`;
    }).join('')}
  `;
}
async function loadEpochPlDetail(){
  try{ await fetchEpochPlMergedSeries(); } catch(err){ /* renderEpochPlChart muestra el estado de error si no hay datos */ }
  renderEpochPlChart();
}
let epochPlLoadedOnce = false;
function ensureEpochPlLoaded(){ if(!epochPlLoadedOnce){ epochPlLoadedOnce = true; loadEpochPlDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="epochpl"]').style.display !== 'none') renderEpochPlChart();
});
document.querySelectorAll('#epochplRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#epochplRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    epochPlActiveRange = btn.dataset.range;
    epochPlCustomRange = null;
    renderEpochPlChart();
  });
});
/* ---- Media Móvil de 4 Años: índice = precio de cierre ÷ promedio de los últimos 1460 días
   (~4 años), sobre el mismo historial diario compartido que ya usan Halving/RSI Mensual/etc.
   (fetchHalvingHistory). Los primeros ~4 años usan una ventana que va creciendo (no hay 1460
   días previos todavía) en vez de dejar el tramo inicial vacío o inventar un valor. */
/* ---- Media Móvil de 4 Años: SMA de 1460 días (~4 años) sobre el mismo historial diario
   compartido que ya usan Halving/EMA200/etc. (fetchHalvingHistory), incluida en el MISMO
   gráfico de precio (no como panel aparte) — igual al patrón ya usado en Medias Móviles 200. */
const MA4Y_WINDOW = 1460;
const MA4Y_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let ma4yActiveRange = 'todo';
let ma4yCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let ma4ySlider = null;
function renderMa4yChart(){
  const loadingEl = document.getElementById('ma4yLoading');
  const errorEl = document.getElementById('ma4yError');
  const wrap = document.getElementById('ma4yChartWrap');
  const legendEl = document.getElementById('ma4yLegend');
  const statsEl = document.getElementById('ma4yStats');
  const allPoints = halvingBtcHistory;
  const closesFull = allPoints ? allPoints.map(p => p.c) : [];
  const smaFull = allPoints ? smaTrailingArr(closesFull, MA4Y_WINDOW) : [];
  const validStartIdx = allPoints ? smaFull.findIndex(v => v != null) : -1;
  if(!allPoints || validStartIdx < 0){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullPoints = allPoints.slice(validStartIdx);
  const smaTrimmed = smaFull.slice(validStartIdx);

  const fullStartMs = fullPoints[0].t, fullEndMs = fullPoints[fullPoints.length - 1].t;
  let ma4yFromMs, ma4yToMs;
  if(ma4yCustomRange){
    ma4yFromMs = ma4yCustomRange.fromMs;
    ma4yToMs = ma4yCustomRange.toMs;
  } else {
    const rangeYears = MA4Y_RANGE_YEARS[ma4yActiveRange];
    ma4yFromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    ma4yToMs = fullEndMs;
  }
  let filterStartIdx = fullPoints.findIndex(p => p.t >= ma4yFromMs);
  if(filterStartIdx < 0) filterStartIdx = 0;
  let filterEndIdx = fullPoints.length - 1;
  while(filterEndIdx >= 0 && fullPoints[filterEndIdx].t > ma4yToMs) filterEndIdx--;
  const points = fullPoints.slice(filterStartIdx, filterEndIdx + 1);
  if(!points.length) return;
  const sma4y = smaTrimmed.slice(filterStartIdx, filterEndIdx + 1);

  if(ma4ySlider) ma4ySlider.setRange(ma4yFromMs, ma4yToMs);
  else{
    ma4ySlider = createDateRangeSlider('ma4yDateSlider', fullStartMs, fullEndMs, ma4yFromMs, ma4yToMs, (f, t) => {
      ma4yCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#ma4yRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderMa4yChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const allVals = points.map(p => p.c).concat(sma4y);
  const minPrice = Math.min(...allVals), maxPrice = Math.max(...allVals);

  const arrecifeChartBoxMa4y = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxMa4y.isMobileChart;
  const totalW = arrecifeChartBoxMa4y.totalW, totalH = arrecifeChartBoxMa4y.totalH;
  if(arrecifeChartBoxMa4y.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderMa4yChart()));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 52 : 58; // 52 (antes 46): ajuste de overflow en mobile, igual que Halving/BTC Macro
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');

  function pathFor(getY){
    let d = '';
    points.forEach((p, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${getY(i).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor(i => yFor(points[i].c));
  const smaLine = pathFor(i => yFor(sma4y[i]));
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const priceAreaD = dvAreaPathD(priceLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 16).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con la media móvil de 4 años, precio actual ${fmtHalvingPrice(points[points.length - 1].c)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="ma4yChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${smaLine}" fill="none" stroke="#22d3ee" stroke-width="${isMobileChart ? 1.1 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="ma4yHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="ma4yHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="ma4yHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="ma4yHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="ma4yHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="ma4yTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  dvWireHover({
    svg: document.getElementById('ma4yChartSvg'), catcherId: 'ma4yHoverCatcher', lineId: 'ma4yHoverLine', dotId: 'ma4yHoverDot',
    dateLabelId: 'ma4yHoverDateLabel', dateBgId: 'ma4yHoverDateBg', tooltipId: 'ma4yTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].c),
    buildRows: i => [
      { color: '#ffffff', text: fmtHalvingPrice(points[i].c) },
      { color: '#22d3ee', text: 'Prom. 4a: ' + fmtHalvingPrice(sma4y[i]) },
    ],
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>Precio BTC</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22d3ee"></span>Promedio 4 años</span>
  `;

  const lastPrice = points[points.length - 1].c;
  const lastSma = sma4y[sma4y.length - 1];
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Precio actual</div><div class="r-val">${fmtHalvingPrice(lastPrice)}</div></div>
    <div class="res-card"><div class="r-label">Promedio 4 años actual</div><div class="r-val" style="color:#22d3ee">${fmtHalvingPrice(lastSma)}</div></div>
    <div class="res-card" style="grid-column:1/-1"><div class="r-label">Precio vs. promedio</div><div class="r-val" style="color:${lastPrice >= lastSma ? '#22c55e' : '#ef4444'}">${lastPrice >= lastSma ? '+' : ''}${((lastPrice / lastSma - 1) * 100).toFixed(1)}%</div></div>
  `;
}
async function loadMa4yDetail(){
  try{ await fetchHalvingHistory(); } catch(err){ /* renderMa4yChart muestra el estado de error si no hay datos */ }
  renderMa4yChart();
}
let ma4yLoadedOnce = false;
function ensureMa4yLoaded(){ if(!ma4yLoadedOnce){ ma4yLoadedOnce = true; loadMa4yDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="ma4y"]').style.display !== 'none') renderMa4yChart();
});
document.querySelectorAll('#ma4yRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#ma4yRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ma4yActiveRange = btn.dataset.range;
    ma4yCustomRange = null;
    renderMa4yChart();
  });
});
document.querySelectorAll('#ciclosoporteRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#ciclosoporteRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ciclosoporteActiveRange = btn.dataset.range;
    ciclosoporteCustomRange = null;
    renderCicloSoporteChart();
  });
});
document.querySelectorAll('#mfloorRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#mfloorRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mfloorActiveRange = btn.dataset.range;
    mfloorCustomRange = null;
    renderMarketFloorChart();
  });
});
document.querySelectorAll('#ema200RangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#ema200RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ema200ActiveRange = btn.dataset.range;
    ema200CustomRange = null;
    renderEma200Chart();
  });
});
document.querySelectorAll('#rainbowRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#rainbowRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    rainbowActiveRange = btn.dataset.range;
    rainbowCustomRange = null;
    renderRainbowChart();
  });
});
document.querySelectorAll('#ethlogregRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#ethlogregRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ethLogRegActiveRange = btn.dataset.range;
    ethLogRegCustomRange = null;
    renderEthLogRegChart();
  });
});
document.querySelectorAll('#ethvwapRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#ethvwapRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ethVwapActiveRange = btn.dataset.range;
    ethVwapCustomRange = null;
    renderEthVwapChart();
  });
});
document.querySelectorAll('#picycleRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#picycleRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    picycleActiveRange = btn.dataset.range;
    picycleCustomRange = null;
    renderPiCycleChart();
  });
});

// la dominancia calculada contra la canasta de 10 monedas SIEMPRE va a quedar un poco (o no tan
// poco) por encima de la real, porque el denominador le falta todo lo demás que existe en cripto —
// /global de CoinGecko sí da el % de dominancia real (calculado por ellos con el mercado completo),
// pero SOLO para el momento actual, no histórico — así que se usa para anclar el número "actual" que
// se muestra en la tarjeta grande a la cifra real, mientras la LÍNEA del gráfico (que sí necesita
// historia día por día) sigue siendo la aproximación de la canasta, ya declarada como tal
let domGlobalPctCache = null;
let domGlobalPctFetchedAt = 0;
const DOM_GLOBAL_PCT_TTL_MS = 2 * 60 * 1000; // 2 min — si el usuario deja la pestaña abierta y va
// revisando varios gráficos uno por uno, el número no se queda pegado en el instante en que abrió
// la página; se refresca cada par de minutos para que siga siendo el actual de verdad
async function fetchGlobalDominancePct(){
  if(domGlobalPctCache !== null && (Date.now() - domGlobalPctFetchedAt) < DOM_GLOBAL_PCT_TTL_MS) return domGlobalPctCache;
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/global'));
    const json = res.ok ? await res.json() : null;
    const pct = json && json.data && json.data.market_cap_percentage;
    domGlobalPctCache = (pct && typeof pct === 'object') ? pct : false;
    domGlobalPctFetchedAt = Date.now();
  } catch(err){ domGlobalPctCache = false; domGlobalPctFetchedAt = Date.now(); }
  return domGlobalPctCache;
}
const DOM_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2, '1a': 1 };
// cada gráfico de dominancia declara qué monedas de la canasta necesita tener presentes ese día
// (para no arrancar la serie en 0 antes de que esa moneda existiera), qué líneas dibuja y cómo
// calcular el valor de cada una a partir de la fila de ese día
const DOM_CHART_DEFS = {
  domratio: {
    loadFn: () => fetchDomRatioRealHistory(), realSeries: () => domRatioRealSeries, exact: true,
    series: [{ key: 'v', color: '#60a5fa', label: 'ETH.D / BTC.D' }],
    // umbrales FIJOS (no calculados de nuestros propios datos) — tomados del historial completo
    // 2018-2026 de TradingView (CRYPTOCAP:ETH.D/BTC.D): cerca de 50-55% ETH ya corrió demasiado
    // frente a BTC (rotar de vuelta a BTC), cerca de 10-16% ETH está barato frente a BTC (comprar)
    zones: { topLabel: 'Vender ETH', topColor: '#ff2f4f', topFrom: 50, topTo: 55, bottomLabel: 'Comprar ETH', bottomColor: '#22c55e', bottomFrom: 10, bottomTo: 16 },
  },
  domall: {
    loadFn: () => fetchDomAllRealHistory(), realSeries: () => domAllRealSeries, exact: true, statsId: 'domallChartStats',
    series: [{ key: 'v', color: '#ffffff', label: 'BTC+ETH+USDT+USDC' }],
    zones: { topLabel: 'Comprar Altcoins', topColor: '#22c55e', topFrom: 81, topTo: 83, bottomLabel: 'Vender Altcoins', bottomColor: '#ff2f4f', bottomFrom: 63, bottomTo: 65 },
  },
  dombtc: {
    loadFn: () => fetchDomBtcRealHistory(), realSeries: () => domBtcRealSeries, exact: true, statsId: 'dombtcChartStats',
    series: [{ key: 'v', color: '#f7931a', label: 'Dominancia BTC' }],
    series2: [{ key: 'v2', color: '#ffffff', label: 'Precio de BTC' }],
    fmtVal2: fmtHalvingPrice,
  },
  domusdt: {
    loadFn: () => fetchDomUsdtRealHistory(), realSeries: () => domUsdtRealSeries, exact: true, statsId: 'domusdtChartStats',
    series: [{ key: 'v', color: '#26a17b', label: 'Dominancia USDT' }],
    series2: [{ key: 'v2', color: '#ffffff', label: 'Precio de BTC' }],
    fmtVal2: fmtHalvingPrice,
  },
  othersbtc: {
    loadFn: () => fetchOthersBtcRealHistory(), realSeries: () => othersBtcRealSeries, exact: true, fmtVal: fmtRatioAxis,
    series: [{ key: 'v', color: '#22c55e', label: 'OTHERS/BTC' }],
    series2: [{ key: 'v2', color: '#60a5fa', label: 'Balance de la Fed' }],
    fmtVal2: fmtUsdTrillions,
  },
  ethpmi: {
    loadFn: () => fetchEthPmiOverlay(), realSeries: () => ethPmiRealSeries, exact: true, fmtVal: fmtEthExactPrice,
    series: [{ key: 'v', color: '#ffffff', label: 'Precio de ETH' }],
    series2: [{ key: 'v2', color: '#60a5fa', label: 'PMI Manufacturero' }],
    fmtVal2: fmtPlainIndex,
  },
  ethbtc: {
    loadFn: () => fetchEthBtcRealHistory(), realSeries: () => ethBtcRealSeries, exact: true, fmtVal: fmtRatioAxis,
    series: [{ key: 'v', color: '#8b8bf5', label: 'ETH/BTC' }],
  },
  altfever: {
    loadFn: () => fetchAltFeverRealHistory(), realSeries: () => altFeverRealSeries, exact: true, fmtVal: fmtRatioAxis,
    series: [{ key: 'v', color: '#f0b23d', label: 'Euforia de Altcoins' }],
    // umbrales FIJOS tomados del histórico real 2018-2026 de TradingView (CRYPTOCAP:OTHERS/
    // (CRYPTOCAP:TOTAL3-CRYPTOCAP:OTHERS)): los techos del ratio se han repetido cerca de
    // 0.65-0.9 (ahí las altcoins de cola larga ya corrieron mucho — vender), y los suelos cerca
    // de 0.13-0.31 (ahí están baratas frente a las altcoins grandes — comprar)
    zones: { topLabel: 'Vender Altcoins', topColor: '#ff2f4f', topFrom: 0.65, topTo: 0.9, bottomLabel: 'Comprar Altcoins', bottomColor: '#22c55e', bottomFrom: 0.13, bottomTo: 0.31 },
  },
  ethvsalt: {
    loadFn: () => fetchEthVsAltRealHistory(), realSeries: () => ethVsAltRealSeries, exact: true, fmtVal: fmtRatioAxis,
    series: [{ key: 'v', color: '#60a5fa', label: 'ETH vs Altcoins' }],
    // umbrales FIJOS tomados del histórico real: el ratio ha repetido techos muy cerca de
    // 3.31-3.32 (ETH barato frente a las altcoins — acumular ETH) y suelos muy cerca de 1.04
    // (ETH caro frente a las altcoins — rotar a altcoins), en varias ocasiones distintas
    zones: { topLabel: 'ETH Barato — Acumular ETH', topColor: '#22c55e', topFrom: 3.2, topTo: 3.35, bottomLabel: 'ETH Caro — Rotar a Altcoins', bottomColor: '#ff2f4f', bottomFrom: 1.0, bottomTo: 1.1 },
  },
  // ---- Macroeconómicos ----
  dxy: {
    loadFn: () => dxyMacro.load(), realSeries: () => dxyMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'v', color: '#2dd4bf', label: 'DXY' }],
  },
  pmius: {
    loadFn: () => pmiUsMacro.load(), realSeries: () => pmiUsMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'v', color: '#60a5fa', label: 'PMI Manufacturero' }],
    refLine: { value: 50, label: '50 = limite expansion/contraccion' },
  },
  payrolls: {
    loadFn: () => payrollsMacro.load(), realSeries: () => payrollsMacro.series(), exact: true, fmtVal: fmtThousandsCount,
    series: [{ key: 'v', color: '#22c55e', label: 'Nómina No Agrícola (miles de empleos)' }],
  },
  unrate: {
    loadFn: () => unrateMacro.load(), realSeries: () => unrateMacro.series(), exact: true,
    series: [{ key: 'v', color: '#ff8095', label: 'Tasa de Desempleo' }],
  },
  icsa: {
    loadFn: () => icsaMacro.load(), realSeries: () => icsaMacro.series(), exact: true, fmtVal: fmtThousandsCount,
    series: [{ key: 'v', color: '#f0b23d', label: 'Solicitudes Semanales de Desempleo' }],
  },
  cpi: {
    loadFn: () => cpiMacro.load(), realSeries: () => cpiMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'general', color: '#ff2f4f', label: 'CPI General' }, { key: 'nucleo', color: '#60a5fa', label: 'CPI Núcleo' }],
  },
  cpiyoy: {
    loadFn: () => cpiYoyMacro.load(), realSeries: () => cpiYoyMacro.series(), exact: true, fmtVal: v => v.toFixed(1) + '%',
    series: [{ key: 'general', color: '#ff2f4f', label: 'Inflación General (interanual)' }, { key: 'nucleo', color: '#60a5fa', label: 'Inflación Núcleo (interanual)' }],
  },
  pce: {
    loadFn: () => pceMacro.load(), realSeries: () => pceMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'v', color: '#c084fc', label: 'PCE' }],
  },
  ppi: {
    loadFn: () => ppiMacro.load(), realSeries: () => ppiMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'v', color: '#f97316', label: 'PPI' }],
  },
  fedfundsrate: {
    loadFn: () => fedFundsMacro.load(), realSeries: () => fedFundsMacro.series(), exact: true,
    series: [{ key: 'v', color: '#22c55e', label: 'Tasa de Interés de la Fed' }],
  },
  m2supply: {
    loadFn: () => m2Macro.load(), realSeries: () => m2Macro.series(), exact: true, fmtVal: fmtBillionsUsd,
    series: [{ key: 'v', color: '#2dd4bf', label: 'M2' }],
  },
  vixindex: {
    loadFn: () => vixMacro.load(), realSeries: () => vixMacro.series(), exact: true, fmtVal: fmtPlainIndex,
    series: [{ key: 'v', color: '#ff2f4f', label: 'VIX' }],
  },
  netliquidity: {
    loadFn: () => netLiquidityMacro.load(), realSeries: () => netLiquidityMacro.series(), exact: true, fmtVal: fmtUsdTrillions,
    series: [{ key: 'v', color: '#22c55e', label: 'Liquidez Neta' }],
  },
  gdpgrowth: {
    loadFn: () => gdpGrowthMacro.load(), realSeries: () => gdpGrowthMacro.series(), exact: true,
    series: [{ key: 'v', color: '#60a5fa', label: 'Crecimiento del PIB Real' }],
    refLine: { value: 0, label: '0 = contracción' },
  },
  fedbalance: {
    loadFn: () => fedBalanceMacro.load(), realSeries: () => fedBalanceMacro.series(), exact: true, fmtVal: fmtUsdTrillions,
    series: [{ key: 'v', color: '#60a5fa', label: 'Balance de la Fed' }],
  },
};
// dombtc/domusdt/domall SIGUEN mostrando además el % real de HOY vía /global (más preciso que el
// último día cargado en cryptocap_history, que puede ir hasta un día atrás) — DOM_LIVE_DEFS declara
// qué clave(s) de /global necesita cada una y si además desglosa por moneda (BTC+ETH+USDT+USDC sí)
const DOM_LIVE_DEFS = {
  dombtc: { label: 'Dominancia BTC', keys: ['btc'] },
  domusdt: { label: 'Dominancia USDT', keys: ['usdt'] },
  // gauge: umbrales fijos que el usuario dio para el anillo (venta 61-63%, compra 81-83%),
  // con min/max con margen extra para que el anillo se vea "lejos" cuando de verdad lo está
  domall: { label: 'Descompresión Cripto', keys: ['btc', 'eth', 'usdt', 'usdc'], breakdown: true,
    gauge: { min: 55, max: 90, sellFrom: 63, sellTo: 65, buyFrom: 81, buyTo: 83 } },
};
const DOM_LIVE_LABELS = { btc: 'BTC', eth: 'ETH', usdt: 'USDT', usdc: 'USDC' };

// histórico REAL (no aproximado) de TradingView vía CRYPTOCAP, cargado antes a Supabase
// (tabla cryptocap_history: symbol tipo "CRYPTOCAP:BTC.D", una fila por día, se actualiza sola
// todos los días) — a diferencia de domRows (canasta CoinGecko limitada a ~12 meses), esto tiene
// el historial completo desde que TradingView empezó a calcular cada símbolo
let cryptocapSeriesCache = {};
async function fetchCryptocapSeries(symbolFull){
  if(cryptocapSeriesCache[symbolFull]) return cryptocapSeriesCache[symbolFull];
  const rows = [];
  const pageSize = 1000;
  // los indicadores que combinan 2-4 símbolos (Euforia de Altcoins, Valoración Relativa,
  // Descompresión Cripto) disparan varias páginas de varios símbolos en paralelo al cargar —
  // una sola de esas peticiones fallando por un hipo momentáneo de Supabase tumba todo el
  // Promise.all. Con reintentos, un fallo puntual en una sola página ya no arruina el indicador
  // completo
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('cryptocap_history')
      .select('datetime,close')
      .eq('symbol', symbolFull)
      .order('datetime', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  const series = rows
    .map(r => ({ t: Date.parse(r.datetime), c: Number(r.close) }))
    .filter(r => isFinite(r.t) && isFinite(r.c));
  cryptocapSeriesCache[symbolFull] = series;
  return series;
}
// series macro de FRED (Federal Reserve Economic Data) ya guardadas en Supabase por el robot
// diario (tabla fred_series_history: series_id, date, value) - se usa aqui solo para traer el
// balance de la Fed (WALCL) como referencia superpuesta en OTHERS/BTC, pero sirve para cualquier
// otra serie de esa tabla
let fredSeriesCache = {};
async function fetchFredSeries(seriesId){
  if(fredSeriesCache[seriesId]) return fredSeriesCache[seriesId];
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('fred_series_history')
      .select('date,value')
      .eq('series_id', seriesId)
      .order('date', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  const series = rows
    .map(r => ({ t: Date.parse(r.date), c: Number(r.value) }))
    .filter(r => isFinite(r.t) && isFinite(r.c));
  fredSeriesCache[seriesId] = series;
  return series;
}
// igual que fetchFredSeries pero para la tabla macro_tv_history (DXY, PMI de EEUU - via
// TradingView/tvdatafeed, no FRED)
let macroTvSeriesCache = {};
async function fetchMacroTvSeries(symbolFull){
  if(macroTvSeriesCache[symbolFull]) return macroTvSeriesCache[symbolFull];
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('macro_tv_history')
      .select('datetime,value')
      .eq('symbol', symbolFull)
      .order('datetime', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  const series = rows
    .map(r => ({ t: Date.parse(r.datetime), c: Number(r.value) }))
    .filter(r => isFinite(r.t) && isFinite(r.c));
  macroTvSeriesCache[symbolFull] = series;
  return series;
}
// igual que fetchFredSeries/fetchMacroTvSeries pero para la tabla google_trends_history (interes
// de busqueda en Google Trends por termino) - ver backfill_google_trends.py para el detalle de
// por que no hay una API oficial para esto y como se trae
let googleTrendsSeriesCache = {};
async function fetchGoogleTrendsSeries(term){
  if(googleTrendsSeriesCache[term]) return googleTrendsSeriesCache[term];
  const rows = [];
  const pageSize = 1000;
  for(let from = 0; ; from += pageSize){
    const { data, error } = await withRetry(() => sbClient
      .from('google_trends_history')
      .select('date,value')
      .eq('term', term)
      .order('date', { ascending: true })
      .range(from, from + pageSize - 1), 3, 500);
    if(error) throw error;
    if(!data || data.length === 0) break;
    rows.push(...data);
    if(data.length < pageSize) break;
  }
  const series = rows
    .map(r => ({ t: Date.parse(r.date), c: Number(r.value) }))
    .filter(r => isFinite(r.t) && isFinite(r.c));
  googleTrendsSeriesCache[term] = series;
  return series;
}
// une N series [{t,c}] (de frecuencias distintas - ej. una mensual y otra semanal) sobre la
// UNION de todas sus fechas, "manteniendo" (forward-fill) el ultimo valor conocido de cada una -
// mismo mecanismo que ya se usa para superponer el balance de la Fed (semanal) sobre OTHERS/BTC
// (diario), generalizado aqui para combinar cualquier cantidad de series en un solo gráfico
function mergeByForwardFill(seriesList, keys){
  const allTimes = new Set();
  seriesList.forEach(s => s.forEach(p => allTimes.add(p.t)));
  const sortedTimes = [...allTimes].sort((a, b) => a - b);
  const idx = seriesList.map(() => 0);
  const last = seriesList.map(() => null);
  return sortedTimes.map(t => {
    const row = { t };
    seriesList.forEach((s, i) => {
      while(idx[i] < s.length && s[idx[i]].t <= t){ last[i] = s[idx[i]].c; idx[i]++; }
      row[keys[i]] = last[i];
    });
    return row;
  });
}
// fabrica de fetchers para los indicadores "Macroeconómicos" nuevos: la mayoría son una sola
// serie de FRED sin más transformación que el escalado opcional (ej. de millones a USD reales) -
// esto evita escribir 10+ funciones casi identicas a mano
function makeSingleFredSeries(seriesId, scale){
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = fetchFredSeries(seriesId).then(rows => {
        state.cache = rows.map(p => ({ t: p.t, v: p.c * (scale || 1) }));
        return state.cache;
      });
      return state.promise;
    },
    series: () => state.cache,
  };
}
// igual que la anterior, pero para varias series de FRED combinadas en un solo gráfico (ej. CPI
// general + núcleo, o los 5 plazos de bonos del Tesoro)
function makeMergedFredSeries(seriesIds, keys, scales){
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = Promise.all(seriesIds.map(id => fetchFredSeries(id))).then(seriesList => {
        const scaled = seriesList.map((s, i) => s.map(p => ({ t: p.t, c: p.c * (scales ? scales[i] : 1) })));
        state.cache = mergeByForwardFill(scaled, keys);
        return state.cache;
      });
      return state.promise;
    },
    series: () => state.cache,
  };
}

const payrollsMacro = makeSingleFredSeries('PAYEMS');
const unrateMacro = makeSingleFredSeries('UNRATE');
const icsaMacro = makeSingleFredSeries('ICSA');
const pceMacro = makeSingleFredSeries('PCEPI');
const ppiMacro = makeSingleFredSeries('PPIACO');
const fedFundsMacro = makeSingleFredSeries('DFF');
// M2SL viene en miles de millones de USD (billones cortos) - se deja tal cual, es la unidad en
// la que todo el mundo cita "M2"
const m2Macro = makeSingleFredSeries('M2SL');
const vixMacro = makeSingleFredSeries('VIXCLS');
const gdpGrowthMacro = makeSingleFredSeries('A191RL1Q225SBEA');
// balance de la Fed como su propio gráfico independiente (ademas de usarse como overlay en
// OTHERS/BTC) - mismo escalado x1e6 (millones -> USD reales) que ya se usa alla
const fedBalanceMacro = makeSingleFredSeries('WALCL', 1e6);

const cpiMacro = makeMergedFredSeries(['CPIAUCSL', 'CPILFESL'], ['general', 'nucleo']);
// % de cambio del CPI contra el mismo mes del año anterior (ej. "USIRYY" en TradingView) - distinto
// del índice CPI en sí (que casi siempre sube y no se lee como "la inflación está en X%"). Se
// calcula localmente a partir del mismo CPI que ya se trae arriba, sin pedir ningún dato nuevo -
// se compara por mes calendario (no por posición fija 12 atrás en el arreglo) para no desalinearse
// si algún mes llega a faltar en la serie
function cpiRowsToYoy(rows){
  const byMonth = new Map();
  rows.forEach(p => {
    const d = new Date(p.t);
    byMonth.set(d.getUTCFullYear() * 12 + d.getUTCMonth(), p);
  });
  const out = [];
  rows.forEach(p => {
    const d = new Date(p.t);
    const prev = byMonth.get(d.getUTCFullYear() * 12 + d.getUTCMonth() - 12);
    if(!prev) return;
    const row = { t: p.t };
    if(prev.general != null && p.general != null && prev.general !== 0) row.general = ((p.general / prev.general) - 1) * 100;
    if(prev.nucleo != null && p.nucleo != null && prev.nucleo !== 0) row.nucleo = ((p.nucleo / prev.nucleo) - 1) * 100;
    out.push(row);
  });
  return out;
}
const cpiYoyMacro = (() => {
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = cpiMacro.load().then(rows => {
        state.cache = cpiRowsToYoy(rows);
        return state.cache;
      });
      return state.promise;
    },
    series: () => state.cache,
  };
})();

const dxyMacro = (() => {
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = fetchMacroTvSeries('TVC:DXY').then(s => state.cache = s.map(p => ({ t: p.t, v: p.c })));
      return state.promise;
    },
    series: () => state.cache,
  };
})();
// solo Manufacturero por ahora - el simbolo de TradingView para "PMI de Servicios de EEUU" no se
// pudo confirmar (probado en vivo contra 8 variantes distintas, todas vacias) - se agrega aparte
// en cuanto se confirme el correcto, igual que el PMI de China
const pmiUsMacro = (() => {
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = fetchMacroTvSeries('ECONOMICS:USBCOI').then(s => state.cache = s.map(p => ({ t: p.t, v: p.c })));
      return state.promise;
    },
    series: () => state.cache,
  };
})();
// Liquidez Neta = Balance de la Fed - Cuenta General del Tesoro (TGA) - Reverse Repo (RRP) - el
// indicador de liquidez que mas sigue la gente de cripto. OJO con las unidades: WALCL y WTREGEN
// vienen de FRED en MILLONES de USD, pero RRPONTSYD viene en MILES DE MILLONES (billones cortos)
// - sin esta conversion el RRP pesaria 1000 veces menos de lo que deberia en la resta
const netLiquidityMacro = (() => {
  const state = { cache: null, promise: null };
  return {
    load(){
      if(state.cache) return Promise.resolve(state.cache);
      if(!state.promise) state.promise = Promise.all([
        fetchFredSeries('WALCL'),
        fetchFredSeries('WTREGEN'),
        fetchFredSeries('RRPONTSYD'),
      ]).then(([walcl, tga, rrp]) => {
        const walclUsd = walcl.map(p => ({ t: p.t, c: p.c * 1e6 }));
        const tgaUsd = tga.map(p => ({ t: p.t, c: p.c * 1e6 }));
        const rrpUsd = rrp.map(p => ({ t: p.t, c: p.c * 1e9 }));
        const merged = mergeByForwardFill([walclUsd, tgaUsd, rrpUsd], ['walcl', 'tga', 'rrp']);
        state.cache = merged
          .filter(r => r.walcl != null && r.tga != null && r.rrp != null)
          .map(r => ({ t: r.t, v: r.walcl - r.tga - r.rrp }));
        return state.cache;
      });
      return state.promise;
    },
    series: () => state.cache,
  };
})();

// BTC + Datos Macroeconómicos: precio de BTC (log) con hasta 4 series macro superpuestas, cada
// una activable/desactivable por separado - a diferencia de los overlays de un solo dato (ej.
// OTHERS/BTC + balance de la Fed), aquí pueden estar varias a la vez y cada una tiene su propia
// unidad (PMI es un índice ~30-65, CPI ~100-300, la tasa de la Fed es %, el balance son billones
// de USD), así que no caben juntas en un solo eje con su valor real - se normalizan a 0-100% (ver
// renderBtcMacroChart) y el valor real de cada una queda disponible en la leyenda/tooltip
// colores re-validados con la skill dataviz (node validate_palette.js): la paleta anterior
// (azul/rojo/verde/violeta "de ojo") fallaba separación CVD entre fedfunds-verde y cpiyoy-rojo
// (deltaE 5.8 deutan, por debajo del piso de 6 - un daltónico rojo-verde no podía distinguirlas).
// Este set (naranja BTC fijo como marca + azul/aqua/rojo/violeta) pasa separación CVD y piso de
// visión normal en pares adyacentes contra #f7931a (el naranja de BTC se deja igual a propósito,
// es la identidad de marca de Bitcoin - solo falla el check de "banda de luminosidad", que no
// aplica para preservar una marca ya establecida, igual que el dorado de Ciclos de Halving)
const BTC_MACRO_OVERLAY_DEFS = {
  pmi: { label: 'PMI Manufacturero', color: '#3987e5', fmt: fmtPlainIndex },
  cpiyoy: { label: 'Inflación Interanual (CPI YoY)', color: '#e66767', fmt: v => v.toFixed(1) + '%' },
  fedfunds: { label: 'Tasa de Interés de la Fed', color: '#199e70', fmt: v => v.toFixed(2) + '%' },
  fedbalance: { label: 'Balance de la Fed', color: '#9085e9', fmt: fmtUsdTrillions },
};
let btcMacroSeries = null, btcMacroPromise = null;
async function fetchBtcMacroOverlaySeries(){
  if(btcMacroSeries) return btcMacroSeries;
  if(!btcMacroPromise){
    btcMacroPromise = Promise.all([
      fetchHalvingHistory(),
      // si algún dato macro falla, el precio de BTC no debe romperse por eso - solo se queda sin
      // ese overlay disponible (su botón simplemente no hará nada si no hay datos)
      pmiUsMacro.load().catch(() => []),
      cpiYoyMacro.load().catch(() => []),
      fedFundsMacro.load().catch(() => []),
      fedBalanceMacro.load().catch(() => []),
    ]).then(([btc]) => {
      const rawOverlays = {
        pmi: (pmiUsMacro.series() || []).map(p => ({ t: p.t, v: p.v })),
        cpiyoy: (cpiYoyMacro.series() || []).map(p => ({ t: p.t, v: p.general })),
        fedfunds: (fedFundsMacro.series() || []).map(p => ({ t: p.t, v: p.v })),
        fedbalance: (fedBalanceMacro.series() || []).map(p => ({ t: p.t, v: p.v })),
      };
      const keys = Object.keys(rawOverlays);
      const sorted = {};
      keys.forEach(k => { sorted[k] = rawOverlays[k].slice().sort((a, b) => a.t - b.t); });
      const idx = {}, last = {};
      keys.forEach(k => { idx[k] = 0; last[k] = null; });
      // BTC (diario) manda la línea de tiempo - cada dato macro (mensual/semanal) se "mantiene"
      // (forward-fill) sobre ella, mismo mecanismo que ya usa OTHERS/BTC con el balance de la Fed
      btcMacroSeries = btc.map(p => {
        const row = { t: p.t, btc: p.c };
        keys.forEach(k => {
          const s = sorted[k];
          while(idx[k] < s.length && s[idx[k]].t <= p.t){ last[k] = s[idx[k]].v; idx[k]++; }
          row[k] = last[k];
        });
        return row;
      });
      return btcMacroSeries;
    });
  }
  return btcMacroPromise;
}

// BTC + Google Trends: interes de busqueda (0-100, ya normalizado por Google a su propio pico
// historico) de varios terminos relacionados, superpuesto al precio de BTC - a diferencia del
// overlay macro de arriba, aqui NO hace falta renormalizar por rango visible: el 0-100 de cada
// termino ya es comparable en TODA su historia (viene de una sola llamada con timeframe='all' en
// el backend, ver backfill_google_trends.py), asi que se dibuja tal cual
// el label muestra el término TAL CUAL se busca en Google Trends (entre comillas, como quien dice
// "esto es exactamente lo que se busca") en vez de una descripción en español - más claro sobre
// qué es cada línea, ya que total es solo interés de búsqueda de esa frase exacta
// color de "buy bitcoin" re-validado con la skill dataviz (node validate_palette.js): el verde
// original (#22c55e) y el rojo de "bitcoin crash" fallaban separación CVD (deltaE 5.8 deutan, por
// debajo del piso de 6 - un daltónico rojo-verde no podía distinguir esas dos líneas). Este aqua
// sí pasa separación CVD y piso de visión normal contra el resto de la paleta (mismo criterio ya
// aplicado en BTC + Datos Macroeconómicos)
const BTC_TRENDS_OVERLAY_DEFS = {
  bitcoin: { term: 'bitcoin', label: '"bitcoin"', color: '#60a5fa' },
  buybitcoin: { term: 'buy bitcoin', label: '"buy bitcoin"', color: '#199e70' },
  bitcoincrash: { term: 'bitcoin crash', label: '"bitcoin crash"', color: '#ff2f4f' },
  altcoinseason: { term: 'altcoin season', label: '"altcoin season"', color: '#f0b23d' },
};
let btcTrendsSeries = null, btcTrendsPromise = null;
async function fetchBtcTrendsOverlaySeries(){
  if(btcTrendsSeries) return btcTrendsSeries;
  if(!btcTrendsPromise){
    const keys = Object.keys(BTC_TRENDS_OVERLAY_DEFS);
    btcTrendsPromise = Promise.all([
      fetchHalvingHistory(),
      // si algun termino falla (Google Trends es la fuente mas fragil que usa este sitio - ver
      // el comentario en backfill_google_trends.py), el precio de BTC no debe romperse por eso
      ...keys.map(k => fetchGoogleTrendsSeries(BTC_TRENDS_OVERLAY_DEFS[k].term).catch(() => [])),
    ]).then(([btc, ...seriesList]) => {
      const sorted = {};
      keys.forEach((k, i) => { sorted[k] = seriesList[i].slice().sort((a, b) => a.t - b.t); });
      const idx = {}, last = {};
      keys.forEach(k => { idx[k] = 0; last[k] = null; });
      // Google Trends publica semanal, BTC es diario - mismo forward-fill que el resto del sitio
      btcTrendsSeries = btc.map(p => {
        const row = { t: p.t, btc: p.c };
        keys.forEach(k => {
          const s = sorted[k];
          while(idx[k] < s.length && s[idx[k]].t <= p.t){ last[k] = s[idx[k]].c; idx[k]++; }
          row[k] = last[k];
        });
        return row;
      });
      return btcTrendsSeries;
    });
  }
  return btcTrendsPromise;
}

let domAllRealSeries = null;
let domAllRealFetchPromise = null;
async function fetchDomAllRealHistory(){
  if(domAllRealSeries) return domAllRealSeries;
  if(!domAllRealFetchPromise){
    domAllRealFetchPromise = Promise.all([
      fetchCryptocapSeries('CRYPTOCAP:BTC.D'),
      fetchCryptocapSeries('CRYPTOCAP:ETH.D'),
      fetchCryptocapSeries('CRYPTOCAP:USDT.D'),
      fetchCryptocapSeries('CRYPTOCAP:USDC.D'),
    ]).then(([btcD, ethD, usdtD, usdcD]) => {
      const dayKey = t => Math.floor(t / 86400000);
      const maps = [btcD, ethD, usdtD, usdcD].map(series => {
        const m = new Map();
        series.forEach(p => m.set(dayKey(p.t), p.c));
        return m;
      });
      // solo días donde las 4 monedas ya existían (USDC arrancó en 2018-12, es el más corto)
      const commonDays = [...maps[0].keys()].filter(d => maps.every(m => m.has(d))).sort((a, b) => a - b);
      domAllRealSeries = commonDays.map(d => ({
        t: d * 86400000,
        v: maps[0].get(d) + maps[1].get(d) + maps[2].get(d) + maps[3].get(d),
      }));
      return domAllRealSeries;
    });
  }
  return domAllRealFetchPromise;
}
// fetcher genérico para un gráfico de una sola moneda (Dominancia BTC, Dominancia USDT): el % de
// ese símbolo tal cual, sin combinar con nada más
function singleSymbolRealSeries(symbolFull){
  return fetchCryptocapSeries(symbolFull).then(series => series.map(p => ({ t: p.t, v: p.c })));
}
// superpone el precio de BTC (eje derecho) sobre un gráfico de dominancia que de por sí solo es
// una sola línea de % "flotando sola" sin nada con qué compararla visualmente - mismo mecanismo
// de forward-fill que ya usa OTHERS/BTC con el balance de la Fed, generalizado aquí para no
// repetirlo a mano en cada dominancia que lo necesite
async function withBtcPriceOverlay(basePromise){
  const [base, btc] = await Promise.all([basePromise, fetchHalvingHistory()]);
  const sortedBtc = btc.slice().sort((a, b) => a.t - b.t);
  let bi = 0, lastBtc = null;
  return base.map(p => {
    while(bi < sortedBtc.length && sortedBtc[bi].t <= p.t){ lastBtc = sortedBtc[bi].c; bi++; }
    return { t: p.t, v: p.v, v2: lastBtc };
  });
}
let domBtcRealSeries = null, domBtcRealPromise = null;
async function fetchDomBtcRealHistory(){
  if(domBtcRealSeries) return domBtcRealSeries;
  if(!domBtcRealPromise) domBtcRealPromise = withBtcPriceOverlay(singleSymbolRealSeries('CRYPTOCAP:BTC.D')).then(s => domBtcRealSeries = s);
  return domBtcRealPromise;
}
let domUsdtRealSeries = null, domUsdtRealPromise = null;
async function fetchDomUsdtRealHistory(){
  if(domUsdtRealSeries) return domUsdtRealSeries;
  if(!domUsdtRealPromise) domUsdtRealPromise = withBtcPriceOverlay(singleSymbolRealSeries('CRYPTOCAP:USDT.D')).then(s => domUsdtRealSeries = s);
  return domUsdtRealPromise;
}
// formato de eje/tooltip para los ratios OTHERS/BTC, ETH/BTC, y las "valoración X vs Altcoins" —
// a diferencia de las dominancias (siempre %), estos son ratios sin unidad y de escalas muy
// distintas entre sí (0.02 en ETH/BTC, millones en OTHERS/BTC), así que se adapta la precisión
function fmtRatioAxis(v){
  const av = Math.abs(v);
  if(av >= 1e6) return (v / 1e6).toFixed(2) + 'M';
  if(av >= 1e3) return (v / 1e3).toFixed(1) + 'K';
  if(av >= 0.1) return v.toFixed(2);
  if(av >= 0.001) return v.toFixed(4);
  return v.toFixed(6);
}
// formato del eje secundario del balance de la Fed (WALCL llega en MILLONES de USD, ya
// convertido a USD reales antes de llegar aqui - ver fetchOthersBtcRealHistory)
function fmtUsdTrillions(v){
  const av = Math.abs(v);
  if(av >= 1e12) return '$' + (v / 1e12).toFixed(2) + 'T';
  if(av >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if(av >= 1e6) return '$' + (v / 1e6).toFixed(2) + 'M';
  return '$' + v.toFixed(0);
}
// formatos simples para los indicadores "Macroeconómicos" que no son ni % ni USD en bruto
function fmtPlainIndex(v){ return v.toFixed(1); }
function fmtThousandsCount(v){ return Math.round(v).toLocaleString('en-US'); }
function fmtBillionsUsd(v){ return '$' + v.toLocaleString('en-US', { maximumFractionDigits: 0 }) + 'B'; }
const dayKeyMs = t => Math.floor(t / 86400000);
// alinea N series [{t,c}] por día calendario (usando las fechas de la primera como referencia) y
// devuelve solo los días donde TODAS tenían un valor > 0 — evita mezclar series que se actualizan
// a horas distintas del día o que no cubren el mismo rango histórico
function alignSeriesByDay(seriesList){
  const laterMaps = seriesList.slice(1).map(s => new Map(s.map(p => [dayKeyMs(p.t), p.c])));
  const rows = [];
  seriesList[0].forEach(p => {
    const key = dayKeyMs(p.t);
    const vals = [p.c, ...laterMaps.map(m => m.get(key))];
    if(vals.every(v => v != null && v > 0)) rows.push({ t: p.t, vals });
  });
  return rows;
}
// OTHERS/BTC: cuánto vale el índice OTHERS (todas las altcoins fuera del top 10) medido en BTC
let othersBtcRealSeries = null, othersBtcRealPromise = null;
async function fetchOthersBtcRealHistory(){
  if(othersBtcRealSeries) return othersBtcRealSeries;
  if(!othersBtcRealPromise){
    othersBtcRealPromise = Promise.all([
      fetchCryptocapSeries('CRYPTOCAP:OTHERS'),
      fetchHalvingHistory(),
      // si esto falla, el indicador principal (OTHERS/BTC) no debe romperse por eso - solo
      // se queda sin el overlay del balance de la Fed
      fetchFredSeries('WALCL').catch(() => []),
    ]).then(([others, btc, fedRows]) => {
      const base = alignSeriesByDay([others, btc]).map(r => ({ t: r.t, v: r.vals[0] / r.vals[1] }));
      // WALCL se publica en MILLONES de USD y solo una vez por semana (los jueves) - se
      // "mantiene" (forward-fill) el ultimo valor conocido dia a dia para poder dibujarlo
      // junto al ratio diario de OTHERS/BTC en el mismo eje de tiempo
      const fed = fedRows.map(p => ({ t: p.t, v: p.c * 1e6 })).sort((a, b) => a.t - b.t);
      let fi = 0, lastFed = null;
      othersBtcRealSeries = base.map(p => {
        while(fi < fed.length && fed[fi].t <= p.t){ lastFed = fed[fi].v; fi++; }
        return { t: p.t, v: p.v, v2: lastFed };
      });
      return othersBtcRealSeries;
    });
  }
  return othersBtcRealPromise;
}
// ETH/BTC: precio de Ethereum medido en Bitcoin
let ethBtcRealSeries = null, ethBtcRealPromise = null;
async function fetchEthBtcRealHistory(){
  if(ethBtcRealSeries) return ethBtcRealSeries;
  if(!ethBtcRealPromise){
    ethBtcRealPromise = Promise.all([
      ensureEthDailyHistoryLoaded().then(() => ethLogRegHistory),
      fetchHalvingHistory(),
    ]).then(([eth, btc]) => {
      ethBtcRealSeries = alignSeriesByDay([eth, btc]).map(r => ({ t: r.t, v: r.vals[0] / r.vals[1] }));
      return ethBtcRealSeries;
    });
  }
  return ethBtcRealPromise;
}
// Precio de ETH + PMI Manufacturero de EEUU superpuesto (eje derecho) - mismo mecanismo que
// OTHERS/BTC con el balance de la Fed: el PMI es mensual, así que se "mantiene" (forward-fill)
// el último dato conocido día a día sobre el historial diario de ETH (que manda la línea
// temporal del gráfico)
let ethPmiRealSeries = null, ethPmiRealPromise = null;
async function fetchEthPmiOverlay(){
  if(ethPmiRealSeries) return ethPmiRealSeries;
  if(!ethPmiRealPromise){
    ethPmiRealPromise = Promise.all([
      ensureEthDailyHistoryLoaded().then(() => ethLogRegHistory),
      // si el PMI falla, el precio de ETH no debe romperse por eso - solo se queda sin el overlay
      pmiUsMacro.load().catch(() => []),
    ]).then(([eth]) => {
      const pmi = (pmiUsMacro.series() || []).slice().sort((a, b) => a.t - b.t);
      let pi = 0, lastPmi = null;
      ethPmiRealSeries = eth.map(p => {
        while(pi < pmi.length && pmi[pi].t <= p.t){ lastPmi = pmi[pi].v; pi++; }
        return { t: p.t, v: p.c, v2: lastPmi };
      });
      return ethPmiRealSeries;
    });
  }
  return ethPmiRealPromise;
}

/* ===== RETORNOS TRIMESTRALES / MENSUALES (BTC y ETH) =====
   Se calculan localmente sobre el mismo historial diario real que ya usan Ciclos de Halving
   (BTC) y Bandas Log de ETH (ETH) — sin pedir nada nuevo a ninguna API. El retorno de cada
   período es el precio de cierre del último día de ese período frente al cierre del último día
   del período anterior (el período más antiguo del historial se deja en blanco: no hay un
   período previo con el que compararlo) */
function returnsSubInfo(d, granularity){
  if(granularity === 'year') return { year: d.getUTCFullYear(), idx: 0 };
  if(granularity === 'quarter') return { year: d.getUTCFullYear(), idx: Math.floor(d.getUTCMonth() / 3) };
  if(granularity === 'month') return { year: d.getUTCFullYear(), idx: d.getUTCMonth() };
  // 'week': número de semana ISO-8601 — se le atribuye la semana al año de SU jueves (no al año
  // calendario de la fecha original), que es el estándar ISO y evita que las fechas de fin/inicio
  // de año queden mal asignadas a la semana equivocada
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dayNum);
  const isoYear = t.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNo = Math.ceil((((t - yearStart) / 86400000) + 1) / 7);
  return { year: isoYear, idx: weekNo - 1 };
}
function returnsBuildPeriods(series, granularity){
  if(!series || series.length < 2) return [];
  const lastClose = new Map();
  const order = [];
  series.forEach(p => {
    const { year, idx } = returnsSubInfo(new Date(p.t), granularity);
    const key = year + '-' + String(idx).padStart(2, '0');
    if(!lastClose.has(key)) order.push(key);
    lastClose.set(key, p.c);
  });
  const periods = [];
  for(let i = 1; i < order.length; i++){
    const prevClose = lastClose.get(order[i - 1]);
    const close = lastClose.get(order[i]);
    if(prevClose > 0) periods.push({ key: order[i], pct: (close / prevClose - 1) * 100 });
  }
  return periods;
}
function returnsToYearGrid(periods, cols){
  const years = new Map();
  periods.forEach(p => {
    const sep = p.key.lastIndexOf('-');
    const year = Number(p.key.slice(0, sep));
    const idx = Number(p.key.slice(sep + 1));
    if(!years.has(year)) years.set(year, new Array(cols).fill(null));
    years.get(year)[idx] = p.pct;
  });
  return years;
}
function returnsColStats(yearsMap, cols){
  const avg = new Array(cols).fill(null), median = new Array(cols).fill(null);
  for(let c = 0; c < cols; c++){
    const vals = [];
    yearsMap.forEach(arr => { if(arr[c] != null) vals.push(arr[c]); });
    if(vals.length){
      avg[c] = vals.reduce((a, b) => a + b, 0) / vals.length;
      const sorted = [...vals].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      median[c] = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    }
  }
  return { avg, median };
}
function returnsFmtCell(v){
  if(v == null) return '<td class="ret-cell na">—</td>';
  const cls = v >= 0 ? 'pos' : 'neg';
  return '<td class="ret-cell ' + cls + '">' + (v >= 0 ? '+' : '') + v.toFixed(2) + '%</td>';
}
function returnsFmtSummaryCell(v){
  if(v == null) return '<td>—</td>';
  return '<td>' + (v >= 0 ? '+' : '') + v.toFixed(2) + '%</td>';
}
const RETURNS_YEAR_LABELS = ['Retorno anual'];
const RETURNS_QUARTER_LABELS = ['Primer trimestre', 'Segundo trimestre', 'Tercer trimestre', 'Cuarto trimestre'];
const RETURNS_MONTH_LABELS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const RETURNS_WEEK_LABELS = Array.from({ length: 53 }, (_, i) => 'S' + (i + 1));
const RETURNS_COLS_BY_GRANULARITY = { year: 1, quarter: 4, month: 12, week: 53 };
const RETURNS_LABELS_BY_GRANULARITY = { year: RETURNS_YEAR_LABELS, quarter: RETURNS_QUARTER_LABELS, month: RETURNS_MONTH_LABELS, week: RETURNS_WEEK_LABELS };
function renderReturnsTable(wrapId, series, granularity){
  const wrap = document.getElementById(wrapId);
  const cols = RETURNS_COLS_BY_GRANULARITY[granularity];
  const colLabels = RETURNS_LABELS_BY_GRANULARITY[granularity];
  const periods = returnsBuildPeriods(series, granularity);
  const yearsMap = returnsToYearGrid(periods, cols);
  const years = [...yearsMap.keys()].sort((a, b) => b - a);
  const { avg, median } = returnsColStats(yearsMap, cols);
  let html = '<div class="returns-table-wrap"><table class="returns-table"><thead><tr><th>Año</th>';
  colLabels.forEach(l => html += '<th>' + l + '</th>');
  html += '</tr></thead><tbody>';
  years.forEach(y => {
    html += '<tr><td class="ret-year">' + y + '</td>';
    yearsMap.get(y).forEach(v => html += returnsFmtCell(v));
    html += '</tr>';
  });
  html += '<tr class="ret-summary-row"><td class="ret-year">Promedio</td>';
  avg.forEach(v => html += returnsFmtSummaryCell(v));
  html += '</tr><tr class="ret-summary-row"><td class="ret-year">Mediana</td>';
  median.forEach(v => html += returnsFmtSummaryCell(v));
  html += '</tr></tbody></table></div>';
  wrap.innerHTML = html;
}
// Retornos de BTC/ETH (anual/trimestral/mensual/semanal, en pestañas) — un solo fetch del
// historial de precio, las 4 pestañas solo cambian cómo se agrupa/pinta esa misma serie. Misma
// fábrica para ambos activos: lo único que cambia entre ellos es el prefijo de los ids del HTML
// y de dónde sale la serie de precio diario.
function setupReturnsController(prefix, fetchSeriesFn){
  let series = null;
  let activeGranularity = 'quarter';
  let loadedOnce = false;
  async function load(){
    const loadingEl = document.getElementById(prefix + 'Loading');
    const errorEl = document.getElementById(prefix + 'Error');
    const wrap = document.getElementById(prefix + 'TableWrap');
    try{
      series = await fetchSeriesFn();
      if(!series || series.length < 30) throw new Error('historial insuficiente');
      loadingEl.style.display = 'none';
      errorEl.style.display = 'none';
      wrap.style.display = 'block';
      renderReturnsTable(prefix + 'TableWrap', series, activeGranularity);
    } catch(err){
      loadingEl.style.display = 'none';
      wrap.style.display = 'none';
      errorEl.style.display = 'flex';
      const detailEl = document.getElementById(prefix + 'ErrorDetail');
      if(detailEl) detailEl.textContent = String((err && err.message) || err);
    }
  }
  document.querySelectorAll('#' + prefix + 'GranularityFilter .tf-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.classList.contains('active')) return;
      document.querySelectorAll('#' + prefix + 'GranularityFilter .tf-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGranularity = btn.dataset.granularity;
      if(series) renderReturnsTable(prefix + 'TableWrap', series, activeGranularity);
    });
  });
  return function ensureLoaded(){ if(!loadedOnce){ loadedOnce = true; load(); } };
}
const ensureBtcReturnsLoaded = setupReturnsController('btcreturns', fetchHalvingHistory);
const ensureEthReturnsLoaded = setupReturnsController('ethreturns', () => ensureEthDailyHistoryLoaded().then(() => ethLogRegHistory));

// Euforia de Altcoins: OTHERS ÷ (TOTAL3 − OTHERS) — cola larga de altcoins vs. altcoins grandes
let altFeverRealSeries = null, altFeverRealPromise = null;
async function fetchAltFeverRealHistory(){
  if(altFeverRealSeries) return altFeverRealSeries;
  if(!altFeverRealPromise){
    altFeverRealPromise = Promise.all([
      fetchCryptocapSeries('CRYPTOCAP:OTHERS'),
      fetchCryptocapSeries('CRYPTOCAP:TOTAL3'),
    ]).then(([others, total3]) => {
      altFeverRealSeries = alignSeriesByDay([others, total3])
        .map(r => { const denom = r.vals[1] - r.vals[0]; return denom > 0 ? { t: r.t, v: r.vals[0] / denom } : null; })
        .filter(Boolean);
      return altFeverRealSeries;
    });
  }
  return altFeverRealPromise;
}
// Valoración Relativa ETH vs Altcoins: (TOTAL3 − USDT) ÷ ETH — USDT no se archiva como cap directo, así
// que se reconstruye desde USDT.D% × TOTAL (ambos sí archivados) del mismo día
let ethVsAltRealSeries = null, ethVsAltRealPromise = null;
async function fetchEthVsAltRealHistory(){
  if(ethVsAltRealSeries) return ethVsAltRealSeries;
  if(!ethVsAltRealPromise){
    ethVsAltRealPromise = Promise.all([
      fetchCryptocapSeries('CRYPTOCAP:TOTAL3'),
      fetchCryptocapSeries('CRYPTOCAP:TOTAL'),
      fetchCryptocapSeries('CRYPTOCAP:USDT.D'),
      fetchCryptocapSeries('CRYPTOCAP:ETH'),
    ]).then(([total3, total, usdtD, ethCap]) => {
      ethVsAltRealSeries = alignSeriesByDay([total3, total, usdtD, ethCap])
        .map(r => {
          const [t3, tot, usdtPct, eth] = r.vals;
          const usdt = (usdtPct / 100) * tot;
          return eth > 0 ? { t: r.t, v: (t3 - usdt) / eth } : null;
        })
        .filter(Boolean);
      return ethVsAltRealSeries;
    });
  }
  return ethVsAltRealPromise;
}
// Rotación ETH.D/BTC.D: división exacta entre las dos series reales, día por día (solo en los
// días donde ambas ya existían)
let domRatioRealSeries = null, domRatioRealPromise = null;
async function fetchDomRatioRealHistory(){
  if(domRatioRealSeries) return domRatioRealSeries;
  if(!domRatioRealPromise){
    domRatioRealPromise = Promise.all([
      fetchCryptocapSeries('CRYPTOCAP:ETH.D'),
      fetchCryptocapSeries('CRYPTOCAP:BTC.D'),
    ]).then(([ethD, btcD]) => {
      const dayKey = t => Math.floor(t / 86400000);
      const btcMap = new Map(btcD.map(p => [dayKey(p.t), p.c]));
      domRatioRealSeries = ethD
        .map(p => {
          const btc = btcMap.get(dayKey(p.t));
          return btc > 0 ? { t: p.t, v: (p.c / btc) * 100 } : null;
        })
        .filter(Boolean);
      return domRatioRealSeries;
    });
  }
  return domRatioRealPromise;
}

// mismo estilo de medidor que el Índice de Miedo y Codicia (arco con degradé + aguja blanca) —
// usado por DOM_LIVE_DEFS.domall.gauge, para que se vea igual al resto del sitio
function domGaugeColorClass(v, g){
  if(v <= g.sellTo) return 'fng-red';
  if(v >= g.buyFrom) return 'fng-green';
  return 'fng-gold';
}
function domGaugeZoneLabel(v, g){
  if(v <= g.sellTo) return 'Zona de venta';
  if(v >= g.buyFrom) return 'Zona de compra';
  return 'Neutral';
}
function renderDomRingGauge(key, g, value){
  const gaugeEl = document.getElementById(key + 'Gauge');
  if(!gaugeEl) return;
  gaugeEl.style.display = 'flex';
  const pct = Math.max(0, Math.min(100, (value - g.min) / (g.max - g.min) * 100));
  document.getElementById(key + 'GaugeNeedle').style.transform = 'rotate(' + (pct / 100 * 180 - 90) + 'deg)';
  const valueEl = document.getElementById(key + 'GaugeValue');
  valueEl.textContent = value.toFixed(1) + '%';
  valueEl.className = 'fng-big-value ' + domGaugeColorClass(value, g);
  document.getElementById(key + 'GaugeClass').textContent = domGaugeZoneLabel(value, g);
}
function renderDomLiveStat(key){
  const def = DOM_LIVE_DEFS[key];
  const bodyEl = document.getElementById(key + 'ChartBody');
  const loadingEl = document.getElementById(key + 'Loading');
  const errorEl = document.getElementById(key + 'Error');
  const statsEl = document.getElementById(key + 'Stats');
  const gaugeEl = document.getElementById(key + 'Gauge');
  const pct = domGlobalPctCache;
  const vals = pct ? def.keys.map(k => parseFloat(pct[k])) : [];
  if(!pct || !vals.every(v => isFinite(v) && v > 0)){
    bodyEl.style.display = '';
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    statsEl.style.display = 'none';
    if(gaugeEl) gaugeEl.style.display = 'none';
    return;
  }
  // si esta clave NO tiene un gráfico histórico real (DOM_CHART_DEFS), este contenedor solo
  // mostraba loading/error — colapsarlo del todo para no dejar un hueco vacío de 260px. Si SÍ
  // tiene gráfico (ej. domall), se deja visible: ese gráfico vive justo ahí
  if(!DOM_CHART_DEFS[key]) bodyEl.style.display = 'none';
  statsEl.style.display = '';
  const total = vals.reduce((a, b) => a + b, 0);
  if(def.gauge) renderDomRingGauge(key, def.gauge, total);
  let html = `<div class="res-card" style="grid-column:1/-1"><div class="r-label">${def.label} — dato real de hoy</div><div class="r-val" style="font-size:32px">${total.toFixed(1)}%</div></div>`;
  if(def.breakdown){
    html += def.keys.map((k, i) => `<div class="res-card"><div class="r-label">${DOM_LIVE_LABELS[k]}</div><div class="r-val">${vals[i].toFixed(1)}%</div></div>`).join('');
  }
  statsEl.innerHTML = html;
}
async function loadDomLiveDetail(key){
  try{ await fetchGlobalDominancePct(); } catch(err){ /* renderDomLiveStat muestra el estado de error si no hay datos */ }
  renderDomLiveStat(key);
}
let domActiveRanges = { domratio: 'todo', domall: 'todo', dombtc: 'todo', domusdt: 'todo' };
let domCustomRanges = {}; // { [key]: {fromMs, toMs} } — arrastrar el slider gana sobre los botones fijos
let domSliders = {};
function renderDomChart(key){
  const def = DOM_CHART_DEFS[key];
  const loadingEl = document.getElementById(key + 'Loading');
  const errorEl = document.getElementById(key + 'Error');
  const wrap = document.getElementById(key + 'ChartWrap');
  const legendEl = document.getElementById(key + 'Legend');
  // domall/dombtc/domusdt usan un statsId propio: #<key>Stats ya lo ocupa el medidor en vivo
  // (renderDomLiveStat) con el % de HOY, y el gráfico necesita su propia tarjeta aparte
  const statsEl = document.getElementById(def.statsId || (key + 'Stats'));
  const seriesAll = def.realSeries() || [];
  if(seriesAll.length < 10){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = seriesAll[0].t, fullEndMs = seriesAll[seriesAll.length - 1].t;
  let fromMs, toMs;
  if(domCustomRanges[key]){
    fromMs = domCustomRanges[key].fromMs;
    toMs = domCustomRanges[key].toMs;
  } else {
    const rangeYears = DOM_RANGE_YEARS[domActiveRanges[key]];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = seriesAll.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(domSliders[key]) domSliders[key].setRange(fromMs, toMs);
  else{
    domSliders[key] = createDateRangeSlider(key + 'DateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      domCustomRanges[key] = { fromMs: f, toMs: t };
      document.querySelectorAll('#' + key + 'RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderDomChart(key);
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  // filtra null/undefined (pueden aparecer con series mezcladas de distinta frecuencia, ej. CPI
  // mensual + núcleo mensual con historiales que no arrancan el mismo día) - sin este filtro
  // Math.min/max trata null como 0 y descuadra el eje entero
  const values = points.flatMap(p => def.series.map(s => p[s.key])).filter(v => v != null && isFinite(v));
  let minV = Math.min(...values), maxV = Math.max(...values);
  // si las bandas de zona tienen umbrales FIJOS (no calculados de nuestros propios datos, que
  // solo cubren ~12 meses), el eje Y tiene que estirarse para incluirlas aunque el precio actual
  // esté lejos — si no, la zona simplemente no se ve, o peor, el eje se auto-ajusta tan apretado
  // a los datos recientes que una banda lejana parece estar "cerca" cuando no lo está
  if(def.zones){
    if(def.zones.topTo != null) maxV = Math.max(maxV, def.zones.topTo);
    if(def.zones.bottomFrom != null) minV = Math.min(minV, def.zones.bottomFrom);
  }
  const pad = (maxV - minV) * 0.12 || 1;
  const yMin = Math.max(0, minV - pad), yMax = maxV + pad;

  // mide el ancho real del contenedor (el <div class="calc"> que envuelve el gráfico) en vez
  // del ancho de TODA la ventana - así un widget angosto del dashboard de Mi Arrecife usa el
  // layout compacto aunque la ventana sea ancha, y uno ancho usa el layout normal aunque la
  // ventana sea angosta. Fuera del dashboard .calc ya ocupa casi todo el ancho del modal/panel
  // (que a su vez sigue el ancho de la ventana), así que el comportamiento normal no cambia.
  const chartContainerWidth = (wrap && wrap.parentElement && wrap.parentElement.clientWidth) || window.innerWidth;
  const isMobileChart = chartContainerWidth <= 640;
  const totalW = isMobileChart ? 420 : 1100;
  // dentro de un widget de Mi Arrecife, .indic-panel/.indic-chart-card/.calc/.indic-chart-body
  // son ahora una columna flex con la altura real del widget (ver CSS .arrecife-widget-body
  // .indic-panel y siguientes) y wrap (.chart-breakout) es flex:1 ahí dentro, así que para
  // cuando esta función corre wrap.clientHeight YA es el alto real que le sobra al gráfico
  // después del filtro de rango/leyenda/stats/disclaimer. Usar esa altura real (en la MISMA
  // proporción ancho:alto) para totalH es lo que hace que el viewBox + width:100%;height:auto
  // del <svg> de abajo termine ocupando exactamente ese espacio sin cortarse ni dejar un hueco
  // vacío - antes totalH era un valor fijo (380/420) sin relación alguna con el widget, así
  // que el dibujo quedaba más alto de lo que cabía y se veía cortado con scroll vertical.
  // Fuera del dashboard wrap no tiene una altura impuesta (crece con su propio contenido), así
  // que ahí se mantiene el alto fijo de siempre (comportamiento sin cambios).
  const arrecifeWidgetBodyEl = wrap.closest('.arrecife-widget-body');
  const dashboardHeightBudget = arrecifeWidgetBodyEl ? wrap.clientHeight : 0;
  // justo al montar un widget nuevo (catálogo o carga inicial del panel guardado), gridstack
  // aplica el tamaño final en píxeles del item en su propio frame de animación (rAF) - si el
  // fetch de datos del indicador falla/resuelve casi al instante (ej. sin conexión), este
  // primer renderDomChart puede correr ANTES de ese frame, y wrap.clientHeight todavía lee ~0.
  // En ese caso se dibuja ya mismo con el alto fijo de respaldo (para no dejar el gráfico en
  // blanco) y se reintenta 2 frames después, cuando el tamaño real del widget ya está aplicado
  // - de ahí en adelante (resize, cambio de rango) el alto real ya se lee bien a la primera.
  if(arrecifeWidgetBodyEl && dashboardHeightBudget <= 40){
    requestAnimationFrame(() => requestAnimationFrame(() => renderDomChart(key)));
  }
  const totalH = dashboardHeightBudget > 40
    ? Math.max(140, Math.min(900, Math.round(totalW * (dashboardHeightBudget / chartContainerWidth))))
    : (isMobileChart ? 380 : 420);
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  // con un eje secundario (series2) se necesita mas espacio a la derecha para sus etiquetas
  // (ej. "$6.75T") sin que se corten contra el borde del gráfico
  const marginRight = def.series2 ? (isMobileChart ? 44 : 64) : (isMobileChart ? 8 : 14);
  const marginTop = 20, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = v => marginTop + drawH - ((v - yMin) / (yMax - yMin || 1)) * drawH;

  const rawStep = (yMax - yMin) / 5 || 1;
  const stepMag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const stepNorm = rawStep / stepMag;
  const niceStep = (stepNorm < 1.5 ? 1 : stepNorm < 3 ? 2 : stepNorm < 7 ? 5 : 10) * stepMag;
  const yTicks = [];
  // con una serie casi plana (p.ej. un solo día de datos, o de caché) el rango yMax-yMin puede
  // quedar tan chico que el error de punto flotante hace que niceStep salga absurdamente diminuto
  // frente a la magnitud de los valores — sin este límite el for de abajo podía intentar empujar
  // millones de ticks y tronar con "RangeError: Invalid array length"
  if(niceStep > 0 && isFinite(niceStep)){
    let guard = 0;
    for(let v = Math.ceil(yMin / niceStep) * niceStep; v <= yMax && guard < 40; v += niceStep, guard++) yTicks.push(v);
  }
  // la mayoría de estos gráficos son dominancias (%), pero algunos son ratios sin unidad —
  // def.fmtVal, cuando el def lo trae, sustituye el formato "%" por el que ese indicador necesite
  const fmtDomVal = def.fmtVal || (v => v.toFixed(niceStep < 1 ? 1 : 0) + '%');
  const yGridHtml = yTicks.map(v => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(v).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(v).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(v) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtDomVal(v)}</text>
  `).join('');

  // eje secundario (derecho) para una serie en una escala totalmente distinta (ej. el balance
  // de la Fed en USD vs un ratio pequeño como OTHERS/BTC) - solo etiquetas, sin líneas de
  // cuadrícula propias (para no duplicar/ensuciar la cuadrícula del eje principal)
  let yFor2 = null, fmtDomVal2 = null, yTicks2Html = '';
  if(def.series2){
    const values2 = points.flatMap(p => def.series2.map(s => p[s.key])).filter(v => v != null && isFinite(v));
    if(values2.length){
      const minV2 = Math.min(...values2), maxV2 = Math.max(...values2);
      const pad2 = (maxV2 - minV2) * 0.12 || 1;
      const yMin2 = minV2 - pad2, yMax2 = maxV2 + pad2;
      yFor2 = v => marginTop + drawH - ((v - yMin2) / (yMax2 - yMin2 || 1)) * drawH;
      fmtDomVal2 = def.fmtVal2 || fmtDomVal;
      yTicks2Html = niceLinearTicks(yMin2, yMax2).map(v => `
        <text x="${(totalW - marginRight + 8).toFixed(1)}" y="${(yFor2(v) + 4).toFixed(1)}" text-anchor="start" font-size="${yFontSize}" font-weight="700" fill="${def.series2[0].color}" font-family="'Space Mono',monospace">${fmtDomVal2(v)}</text>
      `).join('');
    }
  }

  // linea de referencia horizontal simple (ej. el 0 de la curva 10Y-2Y, o el 50 del PMI que
  // separa expansion de contraccion) - solo se dibuja si ese valor cae dentro del rango visible
  let refLineHtml = '';
  if(def.refLine && def.refLine.value >= yMin && def.refLine.value <= yMax){
    const ry = yFor(def.refLine.value);
    refLineHtml = `
      <line x1="${marginLeft}" y1="${ry.toFixed(1)}" x2="${totalW - marginRight}" y2="${ry.toFixed(1)}" stroke="color-mix(in srgb, var(--white) 35%, transparent)" stroke-width="1" stroke-dasharray="3,3"/>
      <text x="${marginLeft + 6}" y="${(ry - 5).toFixed(1)}" font-size="${xFontSize}" font-weight="700" fill="color-mix(in srgb, var(--white) 55%, transparent)" font-family="'Space Mono',monospace">${def.refLine.label || ''}</text>
    `;
  }

  // bandas de "zona de compra/venta" cerca de los extremos históricos de la propia serie (no un
  // umbral fijo), con degradado — más intensas hacia afuera, se difuminan hacia el centro. Siempre
  // visibles (independientemente de dónde esté el precio actual), con el % exacto de cada borde
  // marcado, para poder ver qué tan lejos está el precio de hoy de cada zona
  let zonesHtml = '';
  if(def.zones){
    // umbrales fijos si el def los trae (ver DOM_CHART_DEFS) — si no, se calculan del propio
    // rango de datos (top/bottom 15%) como respaldo
    const zoneSpan = (maxV - minV) || 1;
    const topEdgeFrom = def.zones.topFrom != null ? def.zones.topFrom : (maxV - zoneSpan * 0.15);
    const topEdgeTo = def.zones.topTo != null ? def.zones.topTo : maxV;
    const bottomEdgeFrom = def.zones.bottomFrom != null ? def.zones.bottomFrom : minV;
    const bottomEdgeTo = def.zones.bottomTo != null ? def.zones.bottomTo : (minV + zoneSpan * 0.15);
    const fmtZonePct = fmtDomVal;
    const topY1 = yFor(topEdgeTo), topY2 = yFor(topEdgeFrom);
    const bottomY1 = yFor(bottomEdgeTo), bottomY2 = yFor(bottomEdgeFrom);
    zonesHtml = `
      <defs>
        <linearGradient id="${key}TopZoneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${def.zones.topColor}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${def.zones.topColor}" stop-opacity="0.05"/>
        </linearGradient>
        <linearGradient id="${key}BottomZoneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${def.zones.bottomColor}" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="${def.zones.bottomColor}" stop-opacity="0.32"/>
        </linearGradient>
      </defs>
      <rect x="${marginLeft}" y="${topY1.toFixed(1)}" width="${drawW}" height="${(topY2 - topY1).toFixed(1)}" fill="url(#${key}TopZoneGrad)"/>
      <rect x="${marginLeft}" y="${bottomY1.toFixed(1)}" width="${drawW}" height="${(bottomY2 - bottomY1).toFixed(1)}" fill="url(#${key}BottomZoneGrad)"/>
      <line x1="${marginLeft}" y1="${topY2.toFixed(1)}" x2="${totalW - marginRight}" y2="${topY2.toFixed(1)}" stroke="${def.zones.topColor}" stroke-width="1" stroke-dasharray="4,3" opacity="0.7"/>
      <line x1="${marginLeft}" y1="${bottomY1.toFixed(1)}" x2="${totalW - marginRight}" y2="${bottomY1.toFixed(1)}" stroke="${def.zones.bottomColor}" stroke-width="1" stroke-dasharray="4,3" opacity="0.7"/>
      <text x="${marginLeft + 10}" y="${(topY1 + 15).toFixed(1)}" font-size="${xFontSize}" font-weight="800" fill="${def.zones.topColor}" font-family="'Space Grotesk',sans-serif" style="text-transform:uppercase;letter-spacing:.03em">${def.zones.topLabel}</text>
      <text x="${(totalW - marginRight - 6).toFixed(1)}" y="${(topY2 - 4).toFixed(1)}" text-anchor="end" font-size="${xFontSize}" font-weight="700" fill="${def.zones.topColor}" font-family="'Space Mono',monospace">${fmtZonePct(topEdgeFrom)}–${fmtZonePct(topEdgeTo)}</text>
      <text x="${marginLeft + 10}" y="${(bottomY2 - 7).toFixed(1)}" font-size="${xFontSize}" font-weight="800" fill="${def.zones.bottomColor}" font-family="'Space Grotesk',sans-serif" style="text-transform:uppercase;letter-spacing:.03em">${def.zones.bottomLabel}</text>
      <text x="${(totalW - marginRight - 6).toFixed(1)}" y="${(bottomY1 + 12).toFixed(1)}" text-anchor="end" font-size="${xFontSize}" font-weight="700" fill="${def.zones.bottomColor}" font-family="'Space Mono',monospace">${fmtZonePct(bottomEdgeFrom)}–${fmtZonePct(bottomEdgeTo)}</text>
    `;
  }

  // tolera huecos (valor null/undefined en un punto, ej. el balance de la Fed antes de su
  // primer dato disponible) cortando el trazo ahí en vez de dibujar una línea hacia NaN
  function pathFor(getV, yForFn){
    let d = '', drawing = false;
    points.forEach(p => {
      const v = getV(p);
      if(v == null || !isFinite(v)){ drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${xFor(p.t).toFixed(1)},${yForFn(v).toFixed(1)} `;
      drawing = true;
    });
    return d.trim();
  }
  // antes esto pintaba la línea de un solo indicador en verde/rojo según la tendencia reciente —
  // se quitó: ahora cada serie usa siempre su color fijo (def.series[].color), igual que los
  // indicadores de varias líneas (ej. CPI general+núcleo) ya hacían desde el principio
  // línea en 2px (antes 1.3px) - spec de la skill dataviz (mark "Line: 2px, round join/cap"),
  // igual que ya se usa en Halving/Rainbow/el resto de gráficos ya rediseñados con esta skill
  const linesHtml = def.series.map(s => `<path d="${pathFor(p => p[s.key], yFor)}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
    + (yFor2 ? def.series2.map(s => `<path d="${pathFor(p => p[s.key], yFor2)}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5,3"/>`).join('') : '');

  // relleno de área bajo la línea (spec "Area fill: la tonalidad de la serie a ~10% opacidad",
  // acá 6% para igualar el mismo wash ya usado en Halving/BTC+Macro) - solo para indicadores de
  // UNA sola serie (los de 2 líneas, como CPI general+núcleo, se dejan sin relleno para que no se
  // confundan los rellenos donde las dos líneas se cruzan)
  const areaHtml = def.series.length === 1 ? (() => {
    const d = pathFor(p => p[def.series[0].key], yFor);
    return d ? `<path d="${halvingAreaPathD(d, marginLeft, totalW - marginRight, marginTop + drawH)}" fill="${def.series[0].color}" fill-opacity="0.06" stroke="none"/>` : '';
  })() : '';

  // marcador fijo (no solo al pasar el mouse) en el último dato real de cada línea - anillo del
  // color de fondo + punto del color de la serie, igual al marcador permanente ya usado en
  // Halving - así "el valor del final" siempre se ve sin necesitar hover (spec "Lines -> value
  // at the end"). Busca el último punto NO nulo de esa serie en particular, por si una serie se
  // queda sin dato más reciente que la otra (ej. el balance de la Fed, que a veces se actualiza
  // un día después que otras series)
  function ultimoPuntoValido(getV){
    for(let i = points.length - 1; i >= 0; i--){ const v = getV(points[i]); if(v != null && isFinite(v)) return { t: points[i].t, v }; }
    return null;
  }
  function endMarkerHtml(getV, yForFn, color){
    const u = ultimoPuntoValido(getV);
    if(!u) return '';
    const ex = xFor(u.t).toFixed(1), ey = yForFn(u.v).toFixed(1);
    return `<circle cx="${ex}" cy="${ey}" r="7" fill="none" stroke="#090b16" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="5" fill="${color}"/>`;
  }
  const endMarkersHtml = def.series.map(s => endMarkerHtml(p => p[s.key], yFor, s.color)).join('')
    + (yFor2 ? def.series2.map(s => endMarkerHtml(p => p[s.key], yFor2, s.color)).join('') : '');

  const lastP = points[points.length - 1];
  const lastPx = xFor(endMs);
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `${def.series.map(s => s.label).join(' y ')}, valor actual ${fmtDomVal(lastP[def.series[0].key])}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="${key}ChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${zonesHtml}
        ${yGridHtml}
        ${yTicks2Html}
        ${refLineHtml}
        ${areaHtml}
        ${linesHtml}
        ${endMarkersHtml}
        ${xLabelsHtml}
        <line id="${key}HoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="${key}HoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="${key}HoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="${key}HoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="${key}HoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="${key}Tooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const domSvg = document.getElementById(key + 'ChartSvg');
  dvWireHover({
    svg: domSvg, catcherId: key + 'HoverCatcher', lineId: key + 'HoverLine', dotId: key + 'HoverDot',
    dateLabelId: key + 'HoverDateLabel', dateBgId: key + 'HoverDateBg', tooltipId: key + 'Tooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i][def.series[0].key]),
    buildRows: i => def.series.map(s => ({ color: s.color, text: s.label + ': ' + fmtDomVal(points[i][s.key]) }))
      .concat((def.series2 || []).map(s => points[i][s.key] != null ? { color: s.color, text: s.label + ': ' + (fmtDomVal2 || fmtDomVal)(points[i][s.key]) } : null).filter(Boolean)),
  });

  const legendSeries = def.series.concat(def.series2 || []);
  legendEl.innerHTML = legendSeries.map(s => `<span class="perk-chip"><span class="perk-chip-dot" style="background:${s.color}"></span>${s.label}${def.exact ? ' — exacto' : ''}</span>`).join('');

  if(def.series2 && lastP[def.series2[0].key] != null){
    statsEl.innerHTML = def.series.map(s => `<div class="res-card"><div class="r-label">${s.label} actual</div><div class="r-val">${fmtDomVal(lastP[s.key])}</div></div>`).join('')
      + def.series2.map(s => `<div class="res-card"><div class="r-label">${s.label} actual</div><div class="r-val">${fmtDomVal2(lastP[s.key])}</div></div>`).join('');
  } else if(def.series.length > 1){
    statsEl.innerHTML = def.series.map(s => `<div class="res-card"><div class="r-label">${s.label} (aprox.)</div><div class="r-val">${fmtDomVal(lastP[s.key])}</div></div>`).join('');
  } else {
    const s = def.series[0];
    const label = s.label + (def.exact ? ' actual' : ' actual (aprox.)');
    // sin "máximo/mínimo histórico": con menos de un año de datos cargados, esas etiquetas
    // afirmaban un extremo que en realidad no conocemos — solo es el máximo/mínimo de la ventana
    // corta que sí tenemos, no el histórico real (que si se llegó a ver con las bandas fijas)
    statsEl.innerHTML = `
      <div class="res-card" style="grid-column:1/-1"><div class="r-label">${label}</div><div class="r-val">${fmtDomVal(lastP[s.key])}</div></div>
    `;
  }
}
async function loadDomChartDetail(key){
  const def = DOM_CHART_DEFS[key];
  try{ await def.loadFn(); } catch(err){
    // renderDomChart muestra el estado de error si no hay datos — esto solo deja el motivo real
    // visible (si el indicador tiene ese elemento) para poder diagnosticar sin adivinar
    const detailEl = document.getElementById(key + 'ErrorDetail');
    if(detailEl) detailEl.textContent = err && err.message ? err.message : 'Error desconocido.';
  }
  renderDomChart(key);
}
const domLoadedOnce = { domratio: false, domall: false, dombtc: false, domusdt: false, othersbtc: false, ethbtc: false, altfever: false, ethvsalt: false, ethpmi: false };
// indicadores "Macroeconómicos": todos comparten el mismo motor (renderDomChart/loadDomChartDetail),
// así que un solo helper generico basta en vez de una función ensureXLoaded por cada uno
const MACRO_CHART_IDS = ['dxy', 'pmius', 'payrolls', 'unrate', 'icsa', 'cpi', 'cpiyoy', 'pce', 'ppi', 'fedfundsrate', 'm2supply', 'vixindex', 'netliquidity', 'gdpgrowth', 'fedbalance'];
MACRO_CHART_IDS.forEach(id => { domLoadedOnce[id] = false; domActiveRanges[id] = 'todo'; });
function ensureMacroChartLoaded(id){ if(!domLoadedOnce[id]){ domLoadedOnce[id] = true; loadDomChartDetail(id); } }
// contenido (icono/titulo/texto de carga/disclaimer) de cada panel "Macroeconómico" - el HTML en
// si se genera una sola vez con renderMacroPanels() en vez de escribir 16 bloques casi idénticos
// a mano, usando el mismo esqueleto que ya usan othersbtc/ethbtc/etc.
const MACRO_PANEL_META = {
  dxy: { icon: '💵', title: 'Índice del Dólar (DXY)', loading: 'Descargando el histórico del DXY.',
    disclaimer: '💵 Qué tan fuerte está el dólar frente a una canasta de otras monedas — un dólar fuerte suele presionar a la baja a las materias primas y a los activos de riesgo (cripto incluida).<br>🔎 Fuente: TradingView.<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  pmius: { icon: '🏭', title: 'PMI Manufacturero de EEUU', loading: 'Descargando el histórico de PMI Manufacturero.',
    disclaimer: '🏭 Encuesta mensual a gerentes de compras: por encima de 50 la actividad se expande, por debajo se contrae. (El PMI de Servicios se añadirá más adelante — no se pudo confirmar aún su símbolo exacto en TradingView).<br>🔎 Fuente: TradingView (ISM Manufacturing PMI).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  payrolls: { icon: '👷', title: 'Nómina No Agrícola', loading: 'Descargando el histórico de nómina no agrícola.',
    disclaimer: '👷 Cuántos empleos nuevos creó EEUU el mes pasado (en miles) — el dato de empleo más vigilado del mundo.<br>🔎 Fuente: FRED (PAYEMS).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  unrate: { icon: '📉', title: 'Tasa de Desempleo', loading: 'Descargando el histórico de la tasa de desempleo.',
    disclaimer: '📉 Porcentaje de la fuerza laboral de EEUU sin trabajo.<br>🔎 Fuente: FRED (UNRATE).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  icsa: { icon: '🧾', title: 'Solicitudes Semanales de Desempleo', loading: 'Descargando el histórico de solicitudes de desempleo.',
    disclaimer: '🧾 Como la tasa de desempleo, pero semanal — reacciona más rápido a cambios en el mercado laboral.<br>🔎 Fuente: FRED (ICSA).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  cpi: { icon: '🛒', title: 'Inflación CPI (General y Núcleo)', loading: 'Descargando el histórico de CPI general y núcleo.',
    disclaimer: '🛒 Cuánto subieron los precios al consumidor. El núcleo excluye alimentos y energía (muy volátiles) — es el que de verdad mira la Fed.<br>🔎 Fuente: FRED (CPIAUCSL, CPILFESL).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  cpiyoy: { icon: '📈', title: 'Inflación Interanual (CPI YoY)', loading: 'Calculando la inflación interanual a partir del CPI.',
    disclaimer: '📈 El % de cambio del CPI comparado con el mismo mes del año anterior — el número que la gente dice cuando habla de "la inflación está en X%" (en TradingView es el símbolo USIRYY). Distinto del indicador "Inflación CPI (General y Núcleo)": ese muestra el índice en sí (un nivel que casi siempre sube), este muestra el % de cambio interanual (que sube y baja). El núcleo excluye alimentos y energía.<br>🔎 Calculado a partir de FRED (CPIAUCSL, CPILFESL) — mismo dato fuente que el índice CPI, expresado como % interanual.<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  pce: { icon: '💳', title: 'PCE', loading: 'Descargando el histórico de PCE.',
    disclaimer: '💳 Otra medida de inflación — la favorita de la Reserva Federal para decidir sus tasas.<br>🔎 Fuente: FRED (PCEPI).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  ppi: { icon: '🏗️', title: 'PPI', loading: 'Descargando el histórico de PPI.',
    disclaimer: '🏗️ Inflación mayorista — lo que pagan las empresas, antes de que el costo le llegue al consumidor.<br>🔎 Fuente: FRED (PPIACO).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  fedfundsrate: { icon: '🏦', title: 'Tasa de Interés de la Fed', loading: 'Descargando el histórico de la tasa de la Fed.',
    disclaimer: '🏦 La tasa que fija la Reserva Federal — mueve todos los mercados cuando cambia.<br>🔎 Fuente: FRED (DFF, versión diaria).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  m2supply: { icon: '💰', title: 'M2 (Oferta Monetaria)', loading: 'Descargando el histórico de M2.',
    disclaimer: '💰 Cuánto dinero hay circulando en la economía — más dinero circulando suele significar más apetito por activos de riesgo, cripto incluida.<br>🔎 Fuente: FRED (M2SL).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  vixindex: { icon: '😨', title: 'VIX (Índice del Miedo)', loading: 'Descargando el histórico del VIX.',
    disclaimer: '😨 Mide cuánto movimiento espera el mercado de acciones en los próximos 30 días — sube cuando el mercado se asusta.<br>🔎 Fuente: FRED (VIXCLS).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  netliquidity: { icon: '🌊', title: 'Liquidez Neta', loading: 'Calculando la liquidez neta (Fed − Tesoro − Reverse Repo).',
    disclaimer: '🌊 Liquidez Neta = Balance de la Fed − Cuenta General del Tesoro (TGA) − Reverse Repo (RRP). El indicador de liquidez que más sigue la gente de cripto, como referencia de cuánto dinero hay disponible para activos de riesgo.<br>🔎 Fuente: FRED (WALCL, WTREGEN, RRPONTSYD).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  gdpgrowth: { icon: '📊', title: 'PIB (Crecimiento Real)', loading: 'Descargando el histórico de crecimiento del PIB.',
    disclaimer: '📊 Cuánto creció (o se contrajo) la economía de EEUU, en % trimestral anualizado — el tamaño total de la economía, sale cada trimestre.<br>🔎 Fuente: FRED (A191RL1Q225SBEA).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
  fedbalance: { icon: '🌡️', title: 'Balance de la Reserva Federal', loading: 'Descargando el histórico del balance de la Fed.',
    disclaimer: '🌡️ Sube cuando la Fed "imprime"/compra activos (QE), baja cuando los vende o deja vencer (QT). Esta misma serie también se ve superpuesta en el indicador OTHERS/BTC.<br>🔎 Fuente: FRED (WALCL).<br><strong>Herramienta educativa. No constituye asesoría financiera.</strong>' },
};
function renderMacroPanels(){
  const container = document.getElementById('macroIndicatorsContainer');
  if(!container) return;
  container.innerHTML = MACRO_CHART_IDS.map(id => {
    const m = MACRO_PANEL_META[id];
    return `
      <div class="indic-panel" data-indic="${id}" style="display:none">
        <div class="indic-chart-card">
          <div class="calc">
            <div class="calc-head">
              <div class="calc-eyebrow">
                <img src="/logo-skillcash-600.webp" alt="SkillCash" width="256" height="256" loading="lazy" decoding="async">
                <div class="calc-eyebrow-word">SKILL<span>CASH</span><span class="sb-logo-tools" style="font-size:1.15em">Tools</span></div>
              </div>
              <h2 class="calc-title">${m.icon} ${m.title}</h2>
            </div>
            <div class="tf-pill-row" id="${id}RangeFilter">
              <button type="button" class="tf-pill active" data-range="todo">Todo</button>
              <button type="button" class="tf-pill" data-range="10a">10 años</button>
              <button type="button" class="tf-pill" data-range="5a">5 años</button>
              <button type="button" class="tf-pill" data-range="2a">2 años</button>
            </div>
            <div class="indic-chart-body" id="${id}ChartBody">
              <div class="indic-chart-soon" id="${id}Loading">
                <div class="indic-placeholder-icon indic-loading-logo"><img src="/logo-skillcash-600.webp" alt="" width="256" height="256" loading="lazy" decoding="async"></div>
                <div class="indic-placeholder-title">Cargando historial…</div>
                <div class="indic-placeholder-text">${m.loading}</div>
              </div>
              <div class="indic-chart-soon" id="${id}Error" style="display:none">
                <div class="indic-placeholder-icon">⚠️</div>
                <div class="indic-placeholder-title">No se pudo cargar el historial</div>
                <div class="indic-placeholder-text">Revisa tu conexión e intenta de nuevo en unos segundos.</div>
              </div>
              <div id="${id}ChartWrap" class="chart-breakout" style="display:none"></div>
              <div id="${id}DateSlider" class="date-range-slider"></div>
            </div>
            <div class="partner-perks" id="${id}Legend" style="display:none;margin-bottom:18px"></div>
            <div class="chart-stats-grid" id="${id}Stats" style="display:none"></div>
            <div class="calc-disclaimer" style="margin-top:18px">${m.disclaimer}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
renderMacroPanels();

// ---- Guía interactiva "¿Cómo Leer los Indicadores Macro?" ----
// Cada indicador declara qué significa su estado "alto" y "bajo" en un pequeño vocabulario de
// efectos (risk_on/risk_off, growth/recession, hawkish/dovish, liquidity_up/down). El combinador
// de abajo NO tiene texto pre-escrito para cada pareja posible (séria inmanejable: 16 indicadores
// dan cientos de combinaciones) - en vez de eso genera la interpretación en el momento, cruzando
// los efectos de las dos selecciones. Así cualquier combinación que el usuario arme tiene una
// respuesta coherente, no solo un puñado de ejemplos fijos.
// mismo orden que el sidebar (INDIC_GROUPS.macro) - antes esta lista tenía su propio orden a
// mano, desincronizado del menú hamburguesa, y los dos deberían contar la misma historia
const MACRO_GUIA_INDICATORS = [
  { id: 'dxy', icon: '💵', label: 'Índice del Dólar (DXY)', def: 'Qué tan fuerte está el dólar frente a otras monedas.',
    high: { tag: 'Dólar fuerte', effects: ['risk_off'] },
    low: { tag: 'Dólar débil', effects: ['risk_on'] } },
  { id: 'pmius', icon: '🏭', label: 'PMI Manufacturero', def: 'Encuesta a gerentes de compras — sobre 50 es expansión.',
    high: { tag: '>50 — expansión', effects: ['growth', 'risk_on'] },
    low: { tag: '<50 — contracción', effects: ['recession', 'risk_off'] } },
  { id: 'payrolls', icon: '👷', label: 'Nómina No Agrícola', def: 'Empleos nuevos creados el mes pasado en EEUU.',
    high: { tag: 'Muchos empleos', effects: ['growth', 'hawkish'] },
    low: { tag: 'Pocos empleos', effects: ['recession', 'dovish'] } },
  { id: 'unrate', icon: '📉', label: 'Tasa de Desempleo', def: '% de la fuerza laboral de EEUU sin trabajo.',
    high: { tag: 'Desempleo sube', effects: ['recession', 'dovish'] },
    low: { tag: 'Desempleo baja', effects: ['growth', 'hawkish'] } },
  { id: 'icsa', icon: '🧾', label: 'Solicitudes de Desempleo', def: 'Como la tasa de desempleo, pero semanal — reacciona más rápido.',
    high: { tag: 'Suben', effects: ['recession', 'dovish'] },
    low: { tag: 'Bajan', effects: ['growth', 'hawkish'] } },
  { id: 'cpi', icon: '🛒', label: 'Inflación CPI', def: 'Cuánto subieron los precios al consumidor.',
    high: { tag: 'Inflación alta', effects: ['hawkish', 'risk_off'] },
    low: { tag: 'Inflación baja', effects: ['dovish', 'risk_on'] } },
  { id: 'cpiyoy', icon: '📈', label: 'Inflación Interanual (CPI YoY)', def: 'El % de cambio del CPI contra el mismo mes del año pasado — el número que la gente dice cuando habla de "la inflación".',
    high: { tag: 'Inflación alta', effects: ['hawkish', 'risk_off'] },
    low: { tag: 'Inflación baja', effects: ['dovish', 'risk_on'] } },
  { id: 'pce', icon: '💳', label: 'PCE', def: 'Otra medida de inflación — la favorita de la Reserva Federal.',
    high: { tag: 'Inflación alta', effects: ['hawkish', 'risk_off'] },
    low: { tag: 'Inflación baja', effects: ['dovish', 'risk_on'] } },
  { id: 'ppi', icon: '🏗️', label: 'PPI', def: 'Inflación mayorista — suele anticipar al CPI.',
    high: { tag: 'Sube', effects: ['hawkish'] },
    low: { tag: 'Baja', effects: ['dovish'] } },
  { id: 'fedfundsrate', icon: '🏦', label: 'Tasa de la Fed', def: 'La tasa de interés que fija la Reserva Federal.',
    high: { tag: 'Tasas altas', effects: ['risk_off', 'liquidity_down'] },
    low: { tag: 'Tasas bajas', effects: ['risk_on', 'liquidity_up'] } },
  { id: 'm2supply', icon: '💰', label: 'M2', def: 'Cuánto dinero hay circulando en la economía.',
    high: { tag: 'M2 crece', effects: ['liquidity_up', 'risk_on'] },
    low: { tag: 'M2 se contrae', effects: ['liquidity_down', 'risk_off'] } },
  { id: 'vixindex', icon: '😨', label: 'VIX', def: 'El "índice del miedo" de Wall Street.',
    high: { tag: 'Miedo alto', effects: ['risk_off'] },
    low: { tag: 'Calma / complacencia', effects: ['risk_on'] } },
  { id: 'netliquidity', icon: '🌊', label: 'Liquidez Neta', def: 'Dinero disponible para activos de riesgo (Fed − Tesoro − Reverse Repo).',
    high: { tag: 'Liquidez alta', effects: ['risk_on', 'liquidity_up'] },
    low: { tag: 'Liquidez baja', effects: ['risk_off', 'liquidity_down'] } },
  { id: 'gdpgrowth', icon: '📊', label: 'PIB', def: 'Cuánto creció la economía de EEUU.',
    high: { tag: 'Crece fuerte', effects: ['growth', 'hawkish'] },
    low: { tag: 'Se contrae', effects: ['recession', 'dovish'] } },
  { id: 'fedbalance', icon: '🌡️', label: 'Balance de la Fed', def: 'Cuántos activos tiene la Reserva Federal en su balance.',
    high: { tag: 'QE — imprimiendo', effects: ['risk_on', 'liquidity_up'] },
    low: { tag: 'QT — contrayendo', effects: ['risk_off', 'liquidity_down'] } },
];
const MACRO_GUIA_EFFECT_LABEL = {
  risk_on: 'A favor de activos de riesgo', risk_off: 'En contra de activos de riesgo',
  growth: 'Señal de crecimiento', recession: 'Señal de posible recesión',
  hawkish: 'Presiona a la Fed a tasas altas', dovish: 'Presiona a la Fed a bajar tasas',
  liquidity_up: 'Más liquidez disponible', liquidity_down: 'Menos liquidez disponible',
};
function renderMacroGuiaGrid(){
  const grid = document.getElementById('macroGuiaGrid');
  if(!grid) return;
  grid.innerHTML = MACRO_GUIA_INDICATORS.map(ind => `
    <div class="macro-guia-card" data-jump="${ind.id}">
      <div class="macro-guia-card-head"><span class="macro-guia-card-icon">${ind.icon}</span>${ind.label}</div>
      <div class="macro-guia-card-def">${ind.def}</div>
      <div class="macro-guia-card-states">
        <div class="macro-guia-state-row"><span class="macro-guia-state-arrow" style="color:var(--green)">▲</span><span class="macro-guia-state-tag">${ind.high.tag}:</span><span class="macro-guia-state-note">${ind.high.effects.map(e => MACRO_GUIA_EFFECT_LABEL[e]).join(', ')}</span></div>
        <div class="macro-guia-state-row"><span class="macro-guia-state-arrow" style="color:var(--red)">▼</span><span class="macro-guia-state-tag">${ind.low.tag}:</span><span class="macro-guia-state-note">${ind.low.effects.map(e => MACRO_GUIA_EFFECT_LABEL[e]).join(', ')}</span></div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.macro-guia-card').forEach(card => {
    card.addEventListener('click', () => jumpToIndicator(card.dataset.jump));
  });
}
function macroGuiaInterpret(aId, aDir, bId, bDir){
  const a = MACRO_GUIA_INDICATORS.find(x => x.id === aId);
  const b = MACRO_GUIA_INDICATORS.find(x => x.id === bId);
  if(!a || !b) return null;
  const aState = a[aDir], bState = b[bDir];
  const effects = aState.effects.concat(bState.effects);
  const riskOn = effects.filter(e => e === 'risk_on').length;
  const riskOff = effects.filter(e => e === 'risk_off').length;
  let headline, headColor;
  if(riskOn > 0 && riskOff === 0){ headline = '🟢 Esta combinación apunta a favor del apetito por riesgo (cripto incluida)'; headColor = 'var(--green)'; }
  else if(riskOff > 0 && riskOn === 0){ headline = '🔴 Esta combinación apunta a cautela / aversión al riesgo'; headColor = 'var(--red)'; }
  else if(riskOn > 0 && riskOff > 0){ headline = '🟡 Señales encontradas — no apuntan las dos para el mismo lado'; headColor = 'var(--gold)'; }
  else { headline = '⚪ Combinación neutral para el apetito por riesgo directo'; headColor = 'var(--muted2)'; }

  const notes = [];
  if(effects.includes('recession')) notes.push('⚠️ Al menos una de las dos está marcando una señal de recesión — vale la pena prestarle atención.');
  if(effects.includes('hawkish') && effects.includes('dovish')) notes.push('🏦 Mensajes contradictorios para la Fed: una presiona a subir tasas y la otra a bajarlas.');
  else if(effects.includes('hawkish')) notes.push('🏦 Esta combinación empuja a la Fed hacia tasas más altas (o a no bajarlas tan rápido).');
  else if(effects.includes('dovish')) notes.push('🏦 Esta combinación le da margen a la Fed para bajar tasas.');
  if(effects.filter(e => e === 'liquidity_up').length === 2) notes.push('🌊 Doble señal de MÁS liquidez entrando al sistema.');
  else if(effects.filter(e => e === 'liquidity_down').length === 2) notes.push('🌊 Doble señal de MENOS liquidez en el sistema.');

  return { headline, headColor, aTag: aState.tag, bTag: bState.tag, aLabel: a.label, bLabel: b.label, notes };
}
let macroGuiaDirA = 'high', macroGuiaDirB = 'high';
function renderMacroGuiaResult(){
  const selA = document.getElementById('macroGuiaSelA'), selB = document.getElementById('macroGuiaSelB');
  const resultEl = document.getElementById('macroGuiaResult');
  if(!selA || !selB || !resultEl) return;
  const r = macroGuiaInterpret(selA.value, macroGuiaDirA, selB.value, macroGuiaDirB);
  if(!r) return;
  resultEl.innerHTML = `
    <div class="macro-guia-result-headline" style="color:${r.headColor}">${r.headline}</div>
    <div class="macro-guia-result-tags">
      <span class="perk-chip">${r.aLabel}: <b>${r.aTag}</b></span>
      <span class="perk-chip">${r.bLabel}: <b>${r.bTag}</b></span>
    </div>
    ${r.notes.length ? '<div class="macro-guia-result-notes">' + r.notes.map(n => '<div>' + n + '</div>').join('') + '</div>' : ''}
  `;
}
function ensureMacroGuiaLoaded(){
  const selA = document.getElementById('macroGuiaSelA'), selB = document.getElementById('macroGuiaSelB');
  if(!selA || selA.dataset.wired) { renderMacroGuiaResult(); return; }
  selA.dataset.wired = '1';
  renderMacroGuiaGrid();
  const optionsHtml = MACRO_GUIA_INDICATORS.map(ind => `<option value="${ind.id}">${ind.icon} ${ind.label}</option>`).join('');
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  selB.value = MACRO_GUIA_INDICATORS[1].id;
  selA.addEventListener('change', renderMacroGuiaResult);
  selB.addEventListener('change', renderMacroGuiaResult);
  document.querySelectorAll('#macroGuiaDirA .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#macroGuiaDirA .mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      macroGuiaDirA = btn.dataset.dir;
      renderMacroGuiaResult();
    });
  });
  document.querySelectorAll('#macroGuiaDirB .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#macroGuiaDirB .mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      macroGuiaDirB = btn.dataset.dir;
      renderMacroGuiaResult();
    });
  });
  renderMacroGuiaResult();
}

// ---- Guías de las demás categorías ----
// Bitcoin/Ethereum/Trading son sobre todo modelos técnicos y herramientas de un solo proposito
// (bandas de regresión, cruces de medias, retornos históricos) - no tienen un estado "alto/bajo"
// compartido que combine de forma honesta entre sí (¿qué significaría "Rainbow Chart en rojo" +
// "Balances Corporativos alto" juntos? nada coherente) - por eso estas tres son solo tarjetas de
// definición, sin combinador. Dominancia y Altcoins sí describen un mismo fenómeno (hacia dónde
// rota el capital) y sí combinan con sentido, así que llevan el mismo combinador que Macro.
const BITCOIN_GUIA_INDICATORS = [
  { id: 'whitepaper', icon: '📜', label: 'Whitepaper de Bitcoin', def: 'El documento original de 2008 donde Satoshi Nakamoto describe Bitcoin — traducido al español, con sus diagramas, integrado directamente en esta página.' },
  { id: 'halving', icon: '⏳', label: 'Ciclos de Halving', def: 'Cuenta el tiempo desde el último halving (el evento que reduce a la mitad la recompensa de minería cada ~4 años) — históricamente marca el ritmo de los ciclos alcistas y bajistas de BTC.' },
  { id: 'btcmacro', icon: '🏛', label: 'BTC + Datos Macroeconómicos', def: 'El precio de BTC con PMI, inflación, tasas de interés y/o el balance de la Fed superpuestos — activa los que quieras ver y compara su forma contra el precio.' },
  { id: 'pisomercado', icon: '⚓', label: 'Pulso de Fondo', def: 'Un modelo estadístico de "piso" de mercado — qué tan cerca o lejos está el precio de zonas históricas donde BTC tocó fondo.' },
  { id: 'rsimensual', icon: '📊', label: 'RSI Mensual', def: 'La fuerza relativa del precio en velas mensuales — sobrecomprado o sobrevendido, visto en el timeframe más grande.' },
  { id: 'ciclosoporte', icon: '🏔️', label: 'Techo Anterior', def: 'Compara el precio de hoy contra el máximo del ciclo alcista anterior — ese techo viejo suele actuar después como soporte o resistencia.' },
  { id: 'rainbow', icon: '🌈', label: 'Rainbow Chart', def: 'Bandas de colores sobre una regresión logarítmica del precio — de azul (barato) a rojo (zona de burbuja).' },
  { id: 'picycle', icon: '📐', label: 'Techo Pi Cycle', def: 'El cruce de dos medias móviles que, históricamente, ha marcado los techos de ciclo de BTC con bastante precisión.' },
  { id: 'ma4y', icon: '📏', label: 'Media Móvil de 4 Años', def: 'Una media móvil de ~1458 días — la "línea de tendencia" de muy largo plazo de BTC.' },
  { id: 'ema200', icon: '📉', label: 'Medias Móviles 200', def: 'La media móvil de 200 (semanal o diaria) que separa la tendencia alcista de la bajista de largo plazo.' },
  { id: 'treasuries', icon: '🏢', label: 'Balances Corporativos', def: 'Cuánto BTC tienen acumulado empresas públicas como MicroStrategy — el apetito institucional, en números reales.' },
  { id: 'govtreasuries', icon: '🏛️', label: 'Reservas Gubernamentales', def: 'Cuánto BTC tienen acumulado los gobiernos (confiscado, reservas estratégicas o compras directas) — de EEUU a El Salvador.' },
  { id: 'btcxau', icon: '🥇', label: 'BTC/XAU', def: 'El precio de BTC medido en onzas de oro, en vez de dólares — para comparar los dos "activos refugio".' },
  { id: 'btcaapl', icon: '🍎', label: 'BTC/AAPL', def: 'El precio de BTC medido en acciones de Apple, en vez de dólares.' },
  { id: 'btcreturns', icon: '📅', label: 'Retornos de Bitcoin', def: 'Cómo le ha ido a BTC por año, trimestre, mes o semana — en pestañas, para ver de un vistazo si hay estacionalidad (ej. "septiembre rojo").' },
  { id: 'sthmvrv', icon: '⚓', label: 'STH-MVRV', def: 'El precio de BTC frente al costo base promedio de quien compró hace menos de 150 días — por encima de 1 ese holder está en ganancia, por debajo en pérdida. Útil para ver capitulaciones y euforia de corto plazo.' },
  { id: 'treascb', icon: '💎', label: 'Costo Base Institucional', def: 'El precio promedio al que compraron BTC los grandes holders institucionales — empresas públicas (Strategy/MicroStrategy, etc.) y ETFs spot (IBIT, FBTC, etc.) combinados, más cada uno por separado.' },
  { id: 'epochpl', icon: '🪙', label: '% Supply en Pérdida por Época', def: 'Qué porcentaje del BTC acuñado en cada época de halving sigue sin moverse y hoy vale menos de lo que costó — las monedas viejas casi siempre ganan, la época más reciente es la que fluctúa.' },
];
const ETHEREUM_GUIA_INDICATORS = [
  { id: 'ethlogreg', icon: '🌈', label: 'Bandas Log de ETH', def: 'El mismo concepto del Rainbow Chart de BTC, pero para Ethereum — bandas de regresión logarítmica de barato a caro.' },
  { id: 'ethvwap', icon: '⚓', label: 'VWAP Anclado de ETH', def: 'El precio promedio ponderado por volumen desde un punto de referencia (ej. un máximo o mínimo importante) — una vara para medir si el precio de hoy está "caro" o "barato" frente a ese punto.' },
  { id: 'ethpmi', icon: '🏭', label: 'Precio de ETH + PMI Manufacturero', def: 'El precio de ETH superpuesto con el PMI Manufacturero de EEUU — para ver si las subidas/bajadas de ETH coinciden con la economía expandiéndose (PMI > 50) o contrayéndose (PMI < 50).' },
  { id: 'ethreturns', icon: '📅', label: 'Retornos de Ethereum', def: 'Cómo le ha ido a ETH por año, trimestre, mes o semana — en pestañas.' },
];
const TRADING_GUIA_INDICATORS = [
  { id: 'cbpremium', icon: '🏦', label: 'Coinbase Premium', def: 'La diferencia de precio de BTC entre Coinbase (EEUU) y Binance. Positivo y alto = instituciones/EEUU comprando fuerte. Negativo = vendiendo o poca demanda institucional.' },
  { id: 'longshort', icon: '⚖️', label: 'Ratio Largo/Corto', def: 'Cuántos traders apuestan a que sube (largo) contra cuántos a que baja (corto) en futuros. Lecturas muy extremas en cualquier dirección suelen ser señal de un mercado "sobre-apalancado", con riesgo de liquidaciones en cadena.' },
  { id: 'optionsoi', icon: '📈', label: 'Interés Abierto en Opciones', def: 'Cuánto capital hay posicionado en contratos de opciones abiertos — muestra en qué precios ("strikes") hay más dinero apostado, útil para ver dónde podría "imantarse" el mercado.' },
  { id: 'delistradar', icon: '🚨', label: 'Radar de Deslistados', def: 'Avisos reales de deslistado (cuándo una moneda deja de poderse comprar/vender) de 8 exchanges, con cuenta regresiva, historial y filtro por exchange y tipo de activo — para enterarte antes de que te agarre con la guardia baja.' },
  { id: 'newlistradar', icon: '🆕', label: 'Radar de Nuevos Listados', def: 'Avisos reales de nuevo listado (cripto, y también acciones/índices/oro cuando el exchange los lista en futuros perpetuos) de 6 exchanges, con filtro por exchange y tipo de activo.' },
];
// las claves son el id REAL del panel (ej. 'bitcoinguia', no 'bitcoin') - tiene que coincidir con
// el id del contenedor que genera buildGuiaPanelHtml (id + 'Grid'), si no, el grid queda vacío
const DEF_GUIA_DATA = { bitcoinguia: BITCOIN_GUIA_INDICATORS, ethereumguia: ETHEREUM_GUIA_INDICATORS, tradingguia: TRADING_GUIA_INDICATORS };
function renderDefGuiaGrid(groupKey){
  const grid = document.getElementById(groupKey + 'Grid');
  if(!grid) return;
  grid.innerHTML = (DEF_GUIA_DATA[groupKey] || []).map(ind => `
    <div class="macro-guia-card" data-jump="${ind.id}">
      <div class="macro-guia-card-head"><span class="macro-guia-card-icon">${ind.icon}</span>${ind.label}</div>
      <div class="macro-guia-card-def">${ind.def}</div>
    </div>
  `).join('');
  grid.querySelectorAll('.macro-guia-card').forEach(card => {
    card.addEventListener('click', () => jumpToIndicator(card.dataset.jump));
  });
}
function ensureDefGuiaLoaded(groupKey){
  const grid = document.getElementById(groupKey + 'Grid');
  if(!grid || grid.dataset.rendered) return;
  grid.dataset.rendered = '1';
  renderDefGuiaGrid(groupKey);
}

const DOMINANCIA_GUIA_INDICATORS = [
  { id: 'domratio', icon: '🔄', label: 'Rotación ETH.D/BTC.D', def: 'Compara la dominancia de ETH contra la de BTC.',
    high: { tag: 'Rotando a ETH', effects: ['eth_rotation'] }, low: { tag: 'Rotando a BTC', effects: ['btc_dominant'] } },
  { id: 'domall', icon: '🫧', label: 'Descompresión Cripto', def: 'Dominancia combinada de BTC+ETH+USDT+USDC sobre el total del mercado.',
    high: { tag: 'Mercado concentrado', effects: ['btc_dominant'] }, low: { tag: 'Descomprimiendo a altcoins', effects: ['alt_season'] } },
  { id: 'dombtc', icon: '₿', label: 'Dominancia BTC', def: '% de todo el mercado cripto que es Bitcoin.',
    high: { tag: 'BTC domina', effects: ['btc_dominant'] }, low: { tag: 'Altcoins ganan terreno', effects: ['alt_season'] } },
  { id: 'domusdt', icon: '💵', label: 'Dominancia USDT', def: '% del mercado que está parqueado en el stablecoin USDT.',
    high: { tag: 'Refugio en stablecoins', effects: ['risk_off'] }, low: { tag: 'Saliendo de stablecoins', effects: ['risk_on'] } },
  { id: 'ethbtc', icon: 'Ξ', label: 'ETH/BTC', def: 'El precio de ETH medido en BTC.',
    high: { tag: 'ETH supera a BTC', effects: ['eth_rotation'] }, low: { tag: 'BTC supera a ETH', effects: ['btc_dominant'] } },
];
const ALTCOINS_GUIA_INDICATORS = [
  { id: 'othersbtc', icon: '🪙', label: 'OTHERS/BTC', def: 'El valor de las altcoins pequeñas (fuera del top 10) medido en BTC.',
    high: { tag: 'Altcoins caras en BTC', effects: ['alt_season'] }, low: { tag: 'Altcoins baratas en BTC', effects: ['btc_dominant'] } },
  { id: 'altfever', icon: '🔥', label: 'Euforia de Altcoins', def: 'Qué tan caliente está la "cola larga" de altcoins frente a las grandes.',
    high: { tag: 'Euforia alta', effects: ['alt_season', 'warning_top'] }, low: { tag: 'Euforia baja', effects: ['btc_dominant'] } },
  { id: 'ethvsalt', icon: '⚖️', label: 'Valoración Relativa ETH vs Altcoins', def: 'Compara el tamaño de ETH contra el resto de las altcoins.',
    high: { tag: 'ETH barato vs altcoins', effects: ['eth_rotation'] }, low: { tag: 'ETH caro vs altcoins', effects: ['alt_season'] } },
  { id: 'total2', icon: '🥈', label: 'TOTAL2 EMA200', def: 'Capitalización de todo el mercado sin BTC, contra su media de 200 semanas.',
    high: { tag: 'Por encima de la media', effects: ['alt_season'] }, low: { tag: 'Por debajo de la media', effects: ['btc_dominant'] } },
  { id: 'others', icon: '🌱', label: 'OTHERS EMA200', def: 'Lo mismo, pero solo para la cola larga (sin el top 10), contra su media de 200 semanas.',
    high: { tag: 'Por encima de la media', effects: ['alt_season', 'warning_top'] }, low: { tag: 'Por debajo de la media', effects: ['btc_dominant'] } },
];
const STATE_GUIA_EFFECT_LABEL = {
  btc_dominant: 'Capital concentrado en BTC (altcoins débiles)', alt_season: 'Señal de temporada de altcoins',
  eth_rotation: 'Capital rotando hacia ETH', risk_on: 'Apetito por riesgo', risk_off: 'Aversión al riesgo',
  warning_top: 'Señal históricamente asociada a techos de ciclo',
};
// mismo motivo que DEF_GUIA_DATA: las claves son el id REAL del panel ('dominanciaguia', no
// 'dominancia'), para que coincida con los ids que genera buildGuiaPanelHtml
const STATE_GUIA_DATA = {
  dominanciaguia: { indicators: DOMINANCIA_GUIA_INDICATORS },
  altcoinsguia: { indicators: ALTCOINS_GUIA_INDICATORS },
};
const STATE_GUIA_POS = ['alt_season', 'eth_rotation', 'risk_on'];
const STATE_GUIA_NEG = ['btc_dominant', 'risk_off'];
function stateGuiaInterpret(groupKey, aId, aDir, bId, bDir){
  const cfg = STATE_GUIA_DATA[groupKey];
  const a = cfg.indicators.find(x => x.id === aId), b = cfg.indicators.find(x => x.id === bId);
  if(!a || !b) return null;
  const aState = a[aDir], bState = b[bDir];
  const effects = aState.effects.concat(bState.effects);
  const pos = effects.filter(e => STATE_GUIA_POS.includes(e)).length;
  const neg = effects.filter(e => STATE_GUIA_NEG.includes(e)).length;
  let headline, headColor;
  if(pos > 0 && neg === 0){ headline = '🟢 Señal de rotación hacia activos de mayor riesgo (altcoins/ETH)'; headColor = 'var(--green)'; }
  else if(neg > 0 && pos === 0){ headline = '🔴 Señal de refugio hacia BTC / cautela'; headColor = 'var(--red)'; }
  else if(pos > 0 && neg > 0){ headline = '🟡 Señales encontradas — no apuntan las dos para el mismo lado'; headColor = 'var(--gold)'; }
  else { headline = '⚪ Combinación sin una señal clara de rotación'; headColor = 'var(--muted2)'; }
  const notes = [];
  if(effects.includes('warning_top')) notes.push('⚠️ Al menos una de las dos ha sido, históricamente, una señal asociada a techos de ciclo — no ignorarla.');
  if(effects.filter(e => e === 'alt_season').length === 2) notes.push('🪙 Doble señal de temporada de altcoins.');
  if(effects.filter(e => e === 'btc_dominant').length === 2) notes.push('₿ Doble señal de que el capital se está refugiando en BTC.');
  return { headline, headColor, aTag: aState.tag, bTag: bState.tag, aLabel: a.label, bLabel: b.label, notes };
}
const stateGuiaDir = { dominanciaguia: { a: 'high', b: 'high' }, altcoinsguia: { a: 'high', b: 'high' } };
function renderStateGuiaGrid(groupKey){
  const cfg = STATE_GUIA_DATA[groupKey];
  const grid = document.getElementById(groupKey + 'Grid');
  if(!grid) return;
  grid.innerHTML = cfg.indicators.map(ind => `
    <div class="macro-guia-card" data-jump="${ind.id}">
      <div class="macro-guia-card-head"><span class="macro-guia-card-icon">${ind.icon}</span>${ind.label}</div>
      <div class="macro-guia-card-def">${ind.def}</div>
      <div class="macro-guia-card-states">
        <div class="macro-guia-state-row"><span class="macro-guia-state-arrow" style="color:var(--green)">▲</span><span class="macro-guia-state-tag">${ind.high.tag}:</span><span class="macro-guia-state-note">${ind.high.effects.map(e => STATE_GUIA_EFFECT_LABEL[e]).join(', ')}</span></div>
        <div class="macro-guia-state-row"><span class="macro-guia-state-arrow" style="color:var(--red)">▼</span><span class="macro-guia-state-tag">${ind.low.tag}:</span><span class="macro-guia-state-note">${ind.low.effects.map(e => STATE_GUIA_EFFECT_LABEL[e]).join(', ')}</span></div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.macro-guia-card').forEach(card => {
    card.addEventListener('click', () => jumpToIndicator(card.dataset.jump));
  });
}
function renderStateGuiaResult(groupKey){
  const selA = document.getElementById(groupKey + 'SelA'), selB = document.getElementById(groupKey + 'SelB');
  const resultEl = document.getElementById(groupKey + 'Result');
  if(!selA || !selB || !resultEl) return;
  const dir = stateGuiaDir[groupKey];
  const r = stateGuiaInterpret(groupKey, selA.value, dir.a, selB.value, dir.b);
  if(!r) return;
  resultEl.innerHTML = `
    <div class="macro-guia-result-headline" style="color:${r.headColor}">${r.headline}</div>
    <div class="macro-guia-result-tags">
      <span class="perk-chip">${r.aLabel}: <b>${r.aTag}</b></span>
      <span class="perk-chip">${r.bLabel}: <b>${r.bTag}</b></span>
    </div>
    ${r.notes.length ? '<div class="macro-guia-result-notes">' + r.notes.map(n => '<div>' + n + '</div>').join('') + '</div>' : ''}
  `;
}
function ensureStateGuiaLoaded(groupKey){
  const grid = document.getElementById(groupKey + 'Grid');
  if(grid && !grid.dataset.rendered){
    grid.dataset.rendered = '1';
    renderStateGuiaGrid(groupKey);
  }
  const selA = document.getElementById(groupKey + 'SelA'), selB = document.getElementById(groupKey + 'SelB');
  // sin combinador (ej. dominanciaguia, por pedido de Juan - solo queda la grilla de tarjetas
  // de arriba, con sus flechitas ▲/▼) - no hay nada mas que cablear aca
  if(!selA || selA.dataset.wired) return;
  selA.dataset.wired = '1';
  const cfg = STATE_GUIA_DATA[groupKey];
  const optionsHtml = cfg.indicators.map(ind => `<option value="${ind.id}">${ind.icon} ${ind.label}</option>`).join('');
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  selB.value = cfg.indicators[1].id;
  selA.addEventListener('change', () => renderStateGuiaResult(groupKey));
  selB.addEventListener('change', () => renderStateGuiaResult(groupKey));
  document.querySelectorAll('#' + groupKey + 'DirA .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#' + groupKey + 'DirA .mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stateGuiaDir[groupKey].a = btn.dataset.dir;
      renderStateGuiaResult(groupKey);
    });
  });
  document.querySelectorAll('#' + groupKey + 'DirB .mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#' + groupKey + 'DirB .mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stateGuiaDir[groupKey].b = btn.dataset.dir;
      renderStateGuiaResult(groupKey);
    });
  });
  renderStateGuiaResult(groupKey);
}

// genera el panel HTML de cada guía nueva (sin combinador para bitcoin/ethereum/trading, con
// combinador para dominancia/altcoins) e lo inyecta en su slot - mismo motivo que renderMacroPanels:
// evita escribir 5 bloques de HTML casi idénticos a mano
function buildGuiaPanelHtml(id, title, hasCombinator){
  return `
    <div class="indic-panel" data-indic="${id}" style="display:none">
      <div class="indic-chart-card">
        <div class="calc">
          <div class="calc-head">
            <div class="calc-eyebrow">
              <img src="/logo-skillcash-600.webp" alt="SkillCash" width="256" height="256" loading="lazy" decoding="async">
              <div class="calc-eyebrow-word">SKILL<span>CASH</span><span class="sb-logo-tools" style="font-size:1.15em">Tools</span></div>
            </div>
            <h2 class="calc-title">📖 ${title}</h2>
          </div>
          <p style="color:var(--muted);font-size:13px;margin:0 0 16px">${hasCombinator ? 'Qué significa cada indicador cuando sube o cuando baja, y qué pasa cuando combinas dos a la vez.' : 'Qué muestra cada herramienta y cómo leerla.'}</p>
          <div class="macro-guia-grid" id="${id}Grid"></div>
          ${hasCombinator ? `
          <div class="be-section-label" style="margin:26px 0 12px">🔀 Combinador: ¿qué pasa si...?</div>
          <div class="macro-guia-combinator">
            <div class="macro-guia-pick">
              <select class="asset-filter-select" id="${id}SelA"></select>
              <div class="dir-toggle" id="${id}DirA">
                <button type="button" class="mode-btn active" data-dir="high">▲ Alto</button>
                <button type="button" class="mode-btn" data-dir="low">▼ Bajo</button>
              </div>
            </div>
            <div class="macro-guia-plus">+</div>
            <div class="macro-guia-pick">
              <select class="asset-filter-select" id="${id}SelB"></select>
              <div class="dir-toggle" id="${id}DirB">
                <button type="button" class="mode-btn active" data-dir="high">▲ Alto</button>
                <button type="button" class="mode-btn" data-dir="low">▼ Bajo</button>
              </div>
            </div>
          </div>
          <div id="${id}Result" class="macro-guia-result"></div>
          ` : ''}
          <div class="calc-disclaimer" style="margin-top:18px">
            📖 Esta guía resume relaciones generales y típicas — la realidad del mercado tiene más matices. Úsala como punto de partida para entender cada herramienta, no como una regla fija.<br>
            <strong>Herramienta educativa. No constituye asesoría financiera.</strong>
          </div>
        </div>
      </div>
    </div>
  `;
}
const GUIA_SLOTS = [
  { slot: 'bitcoinGuiaSlot', id: 'bitcoinguia', title: '¿Cómo Leer los Indicadores de BTC?', combinator: false },
  { slot: 'ethereumGuiaSlot', id: 'ethereumguia', title: '¿Cómo Leer los Indicadores de ETH?', combinator: false },
  { slot: 'tradingGuiaSlot', id: 'tradingguia', title: '¿Cómo Leer los Indicadores de Trading?', combinator: false },
  { slot: 'dominanciaGuiaSlot', id: 'dominanciaguia', title: '¿Cómo Leer los Indicadores de Dominancia?', combinator: false },
  { slot: 'altcoinsGuiaSlot', id: 'altcoinsguia', title: '¿Cómo Leer los Indicadores de Altcoins?', combinator: false },
];
GUIA_SLOTS.forEach(g => {
  const slotEl = document.getElementById(g.slot);
  if(slotEl) slotEl.outerHTML = buildGuiaPanelHtml(g.id, g.title, g.combinator);
});
const GUIA_GROUP_ID = { macro: 'macroguia', bitcoin: 'bitcoinguia', ethereum: 'ethereumguia', trading: 'tradingguia', dominancia: 'dominanciaguia', altcoins: 'altcoinsguia' };
function ensureGroupGuiaLoaded(id){
  if(id === 'macroguia') return ensureMacroGuiaLoaded();
  if(id === 'dominanciaguia' || id === 'altcoinsguia') return ensureStateGuiaLoaded(id);
  if(id === 'bitcoinguia' || id === 'ethereumguia' || id === 'tradingguia') return ensureDefGuiaLoaded(id);
}
const ALL_GUIA_IDS = Object.values(GUIA_GROUP_ID);

function ensureDomRatioLoaded(){ if(!domLoadedOnce.domratio){ domLoadedOnce.domratio = true; loadDomChartDetail('domratio'); } }
function ensureDomAllLoaded(){ if(!domLoadedOnce.domall){ domLoadedOnce.domall = true; loadDomLiveDetail('domall'); loadDomChartDetail('domall'); } }
function ensureDomBtcLoaded(){ if(!domLoadedOnce.dombtc){ domLoadedOnce.dombtc = true; loadDomLiveDetail('dombtc'); loadDomChartDetail('dombtc'); } }
function ensureDomUsdtLoaded(){ if(!domLoadedOnce.domusdt){ domLoadedOnce.domusdt = true; loadDomLiveDetail('domusdt'); loadDomChartDetail('domusdt'); } }
function ensureOthersBtcLoaded(){ if(!domLoadedOnce.othersbtc){ domLoadedOnce.othersbtc = true; loadDomChartDetail('othersbtc'); } }
function ensureEthBtcLoaded(){ if(!domLoadedOnce.ethbtc){ domLoadedOnce.ethbtc = true; loadDomChartDetail('ethbtc'); } }
function ensureEthPmiLoaded(){ if(!domLoadedOnce.ethpmi){ domLoadedOnce.ethpmi = true; loadDomChartDetail('ethpmi'); } }
function ensureAltFeverLoaded(){ if(!domLoadedOnce.altfever){ domLoadedOnce.altfever = true; loadDomChartDetail('altfever'); } }
function ensureEthVsAltLoaded(){ if(!domLoadedOnce.ethvsalt){ domLoadedOnce.ethvsalt = true; loadDomChartDetail('ethvsalt'); } }

// qué overlays macro están activos ahora mismo (se pueden combinar varios a la vez) y en qué
// rango de fechas está el gráfico - mismo patrón de estado que ya usan los demás gráficos con
// filtro en píldora + slider de arrastre
const btcMacroActiveOverlays = new Set();
const BTC_MACRO_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let btcMacroActiveRange = 'todo';
let btcMacroCustomRange = null;
let btcMacroSlider = null;

// ---- helpers exclusivos de BTC + Datos Macroeconómicos (prefijo btcMacro-/btcmacro-, no tocar
// los compartidos wireChartHover/niceLogTicks/fmtHalvingPrice/chartWatermarkHtml ni la barrita de
// zoom createDateRangeSlider - mismo patrón que Ciclos de Halving, ver .claude/skills/dataviz) ----

// área bajo la línea de precio de BTC: en escala log no puede cerrar a precio=0 (sería -infinito),
// se cierra contra el fondo del área de dibujo en vez del eje real (igual que en Ciclos de Halving)
function btcMacroAreaPathD(pathD, xFirst, xLast, bottomY){
  return `${pathD.trim()} L${xLast.toFixed(1)},${bottomY.toFixed(1)} L${xFirst.toFixed(1)},${bottomY.toFixed(1)} Z`;
}

// tooltip armado con createElement/textContent (nunca innerHTML) - ver references/interaction.md
// ("labels are untrusted data - use textContent"); rows[0] es siempre el precio de BTC, las demás
// son los overlays macro activos en ese punto
function btcMacroRenderTooltip(tooltip, { dateLabel, rows }){
  tooltip.textContent = '';
  const dateEl = document.createElement('div');
  dateEl.style.cssText = 'font-weight:500;color:#e4e2de;margin-bottom:4px';
  dateEl.textContent = dateLabel;
  tooltip.appendChild(dateEl);
  rows.forEach((row, i) => {
    const rowEl = document.createElement('div');
    rowEl.style.cssText = 'display:flex;align-items:center;gap:6px' + (i > 0 ? ';margin-top:3px' : '');
    const key = document.createElement('span');
    key.style.cssText = `display:inline-block;width:10px;height:2px;background:${row.color};flex-shrink:0`;
    rowEl.appendChild(key);
    const valueEl = document.createElement(i === 0 ? 'b' : 'span');
    valueEl.style.cssText = i === 0 ? 'color:#fff;font-weight:500' : 'color:#c9c8c2;font-size:12px';
    valueEl.textContent = row.text;
    rowEl.appendChild(valueEl);
    tooltip.appendChild(rowEl);
  });
}
function renderBtcMacroToggles(){
  const row = document.getElementById('btcmacroOverlayToggles');
  if(!row) return;
  row.innerHTML = Object.keys(BTC_MACRO_OVERLAY_DEFS).map(key => {
    const def = BTC_MACRO_OVERLAY_DEFS[key];
    const active = btcMacroActiveOverlays.has(key);
    // el estado activo usa el color propio de ese dato (en vez del rojo genérico de .tf-pill.active)
    // para que el botón funcione como vista previa del color de su línea en el gráfico
    return `<button type="button" class="tf-pill${active ? ' active' : ''}" data-overlay="${key}" style="${active ? `background:${def.color};border-color:${def.color};color:#090b13` : ''}">${def.label}</button>`;
  }).join('');
  row.querySelectorAll('[data-overlay]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.overlay;
      if(btcMacroActiveOverlays.has(key)) btcMacroActiveOverlays.delete(key);
      else btcMacroActiveOverlays.add(key);
      renderBtcMacroToggles();
      renderBtcMacroChart();
    });
  });
}
function renderBtcMacroChart(){
  const loadingEl = document.getElementById('btcmacroLoading');
  const errorEl = document.getElementById('btcmacroError');
  const wrap = document.getElementById('btcmacroChartWrap');
  const legendEl = document.getElementById('btcmacroLegend');
  const statsEl = document.getElementById('btcmacroStats');
  const allPoints = btcMacroSeries;
  if(!allPoints || allPoints.length < 10){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let fromMs, toMs;
  if(btcMacroCustomRange){
    fromMs = btcMacroCustomRange.fromMs;
    toMs = btcMacroCustomRange.toMs;
  } else {
    const rangeYears = BTC_MACRO_RANGE_YEARS[btcMacroActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(btcMacroSlider) btcMacroSlider.setRange(fromMs, toMs);
  else{
    btcMacroSlider = createDateRangeSlider('btcmacroDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      btcMacroCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#btcmacroRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderBtcMacroChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;

  const btcVals = points.map(p => p.btc).filter(v => v != null && v > 0);
  const minPrice = Math.min(...btcVals), maxPrice = Math.max(...btcVals);

  const arrecifeChartBoxBtcMacro = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxBtcMacro.isMobileChart;
  const totalW = arrecifeChartBoxBtcMacro.totalW, totalH = arrecifeChartBoxBtcMacro.totalH;
  if(arrecifeChartBoxBtcMacro.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderBtcMacroChart()));
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 40 : 54; // espacio para las etiquetas del eje derecho (%)
  const marginTop = 20, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;
  const yFor2 = pct => marginTop + drawH - (pct / 100) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="btcmacro-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="btcmacro-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');
  // eje derecho fijo 0-100%: todos los overlays macro activos se normalizan a esa escala dentro
  // del rango visible actual (ver más abajo), así pueden compartir un solo eje aunque tengan
  // unidades distintas - el valor real de cada uno va en la leyenda y el tooltip, no en el eje
  const pct2TicksHtml = [0, 25, 50, 75, 100].map(pct => `
    <text class="btcmacro-axis-text" x="${(totalW - marginRight + 8).toFixed(1)}" y="${(yFor2(pct) + 4).toFixed(1)}" text-anchor="start" font-size="${yFontSize}">${pct}%</text>
  `).join('');

  function pathFor(getV, yForFn){
    let d = '', drawing = false;
    points.forEach(p => {
      const v = getV(p);
      if(v == null || !isFinite(v)){ drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${xFor(p.t).toFixed(1)},${yForFn(v).toFixed(1)} `;
      drawing = true;
    });
    return d.trim();
  }
  const btcPathD = pathFor(p => p.btc, yFor);

  // normaliza cada overlay activo a 0-100% DENTRO del rango de fechas visible ahora mismo (no del
  // historial completo) - así, sin importar si se está viendo "todo" o solo los últimos 2 años, la
  // línea siempre usa el rango completo del eje para que se vea bien su forma, nunca aplastada
  let overlayPathsHtml = '';
  const overlayLastVals = {};
  btcMacroActiveOverlays.forEach(key => {
    const def = BTC_MACRO_OVERLAY_DEFS[key];
    const vals = points.map(p => p[key]).filter(v => v != null && isFinite(v));
    if(vals.length < 2) return; // sin datos de este overlay en el rango visible - no se dibuja
    const minV = Math.min(...vals), maxV = Math.max(...vals);
    const range = (maxV - minV) || 1;
    const d = pathFor(p => (p[key] == null || !isFinite(p[key])) ? null : ((p[key] - minV) / range) * 100, yFor2);
    overlayPathsHtml += `<path d="${d}" fill="none" stroke="${def.color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5,3"/>`;
    overlayLastVals[key] = vals[vals.length - 1];
  });

  const lastPx = xFor(endMs);
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const xLabelsHtml = `
    <text class="btcmacro-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  // relleno de área bajo la línea de precio (~6% de opacidad, cerrado contra el fondo del área
  // de dibujo - ver btcMacroAreaPathD) - el naranja de BTC se mantiene exacto, solo se le agrega
  // esta capa de fondo, igual que se hizo con el dorado de Ciclos de Halving
  const btcAreaD = btcMacroAreaPathD(btcPathD, xFor(startMs), xFor(endMs), marginTop + drawH);
  const ariaLabel = `Precio de Bitcoin en escala logarítmica con datos macroeconómicos superpuestos, precio actual ${fmtHalvingPrice(btcVals[btcVals.length - 1])}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg btcmacro-chart-svg" id="btcmacroChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        ${pct2TicksHtml}
        <path d="${btcAreaD}" fill="#f7931a" fill-opacity=".06" stroke="none"/>
        <path d="${btcPathD}" fill="none" stroke="#f7931a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${overlayPathsHtml}
        ${xLabelsHtml}
        <line id="btcmacroHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="btcmacroHoverDotRing" r="7" fill="none" stroke="#090b16" stroke-width="2" style="display:none"/>
        <circle id="btcmacroHoverDot" r="5" fill="#f7931a" style="display:none"/>
        <rect id="btcmacroHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="btcmacroHoverDateLabel" class="btcmacro-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="btcmacroHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="btcmacroTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const svg = document.getElementById('btcmacroChartSvg');
  const catcher = document.getElementById('btcmacroHoverCatcher');
  const hoverLine = document.getElementById('btcmacroHoverLine');
  const hoverDot = document.getElementById('btcmacroHoverDot');
  const hoverDotRing = document.getElementById('btcmacroHoverDotRing');
  const hoverDateLabel = document.getElementById('btcmacroHoverDateLabel');
  const hoverDateBg = document.getElementById('btcmacroHoverDateBg');
  const tooltip = document.getElementById('btcmacroTooltip');

  // tooltip/hover propios (pointermove/pointerleave + teclado) en vez de wireChartHover (compartido
  // con otros gráficos que siguen con mouse/touch por separado) - mismo patrón que Ciclos de Halving
  let hoverIdx = points.length - 1;
  function showAtIndex(idx){
    hoverIdx = Math.max(0, Math.min(idx, points.length - 1));
    const p = points[hoverIdx];
    const px = xFor(p.t), py = yFor(p.btc);
    hoverLine.setAttribute('x1', px); hoverLine.setAttribute('x2', px);
    hoverLine.style.display = 'block';
    hoverDotRing.setAttribute('cx', px); hoverDotRing.setAttribute('cy', py);
    hoverDotRing.style.display = 'block';
    hoverDot.setAttribute('cx', px); hoverDot.setAttribute('cy', py);
    hoverDot.style.display = 'block';
    const rect = svg.getBoundingClientRect();
    tooltip.style.display = 'block';
    const tipHalfW = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.min(Math.max((px / totalW) * rect.width, tipHalfW + 4), rect.width - tipHalfW - 4) + 'px';
    tooltip.style.top = ((py / totalH) * rect.height) + 'px';
    const clampedPx = Math.min(Math.max(px, marginLeft + 24), totalW - marginRight - 24);
    hoverDateLabel.setAttribute('x', clampedPx);
    // timeZone:'UTC' evita que, para usuarios al oeste de UTC, la medianoche UTC del dato caiga
    // un día antes en hora local (mismo motivo que wireChartHover)
    const dateLabel = new Date(p.t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    hoverDateLabel.textContent = dateLabel;
    hoverDateLabel.style.display = 'block';
    const bboxW = hoverDateLabel.getBBox().width;
    hoverDateBg.setAttribute('x', clampedPx - bboxW / 2 - 12);
    hoverDateBg.setAttribute('width', bboxW + 24);
    hoverDateBg.style.display = 'block';
    const rows = [{ color: '#f7931a', text: '₿ ' + fmtHalvingPrice(p.btc) }];
    btcMacroActiveOverlays.forEach(key => {
      if(p[key] == null || overlayLastVals[key] === undefined) return;
      const def = BTC_MACRO_OVERLAY_DEFS[key];
      rows.push({ color: def.color, text: def.label + ': ' + def.fmt(p[key]) });
    });
    btcMacroRenderTooltip(tooltip, { dateLabel, rows });
  }
  function showAt(clientX){
    const rect = svg.getBoundingClientRect();
    const scaleX = totalW / rect.width;
    const svgX = (clientX - rect.left) * scaleX;
    const targetMs = startMs + ((svgX - marginLeft) / drawW) * spanMs;
    let idx = 0, bestDiff = Infinity;
    for(let i = 0; i < points.length; i++){
      const diff = Math.abs(points[i].t - targetMs);
      if(diff < bestDiff){ bestDiff = diff; idx = i; }
    }
    showAtIndex(idx);
  }
  function hideHover(){
    hoverLine.style.display = 'none';
    hoverDot.style.display = 'none';
    hoverDotRing.style.display = 'none';
    hoverDateLabel.style.display = 'none';
    hoverDateBg.style.display = 'none';
    tooltip.style.display = 'none';
  }
  catcher.addEventListener('pointermove', (e) => showAt(e.clientX));
  catcher.addEventListener('pointerleave', hideHover);
  svg.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){
      e.preventDefault();
      const step = e.shiftKey ? 30 : 1;
      showAtIndex(hoverIdx + (e.key === 'ArrowRight' ? step : -step));
    } else if(e.key === 'Escape'){
      hideHover();
    }
  });

  let legendHtml = `<span class="perk-chip"><span class="perk-chip-dot" style="background:#f7931a"></span>Precio de BTC</span>`;
  btcMacroActiveOverlays.forEach(key => {
    if(overlayLastVals[key] === undefined) return;
    const def = BTC_MACRO_OVERLAY_DEFS[key];
    legendHtml += `<span class="perk-chip"><span class="perk-chip-dot" style="background:${def.color}"></span>${def.label}</span>`;
  });
  legendEl.innerHTML = legendHtml;

  let statsHtml = `<div class="res-card"><div class="r-label">Precio de BTC actual</div><div class="r-val">${fmtHalvingPrice(btcVals[btcVals.length - 1])}</div></div>`;
  btcMacroActiveOverlays.forEach(key => {
    if(overlayLastVals[key] === undefined) return;
    const def = BTC_MACRO_OVERLAY_DEFS[key];
    statsHtml += `<div class="res-card"><div class="r-label">${def.label}</div><div class="r-val">${def.fmt(overlayLastVals[key])}</div></div>`;
  });
  statsEl.innerHTML = statsHtml;
}
async function loadBtcMacroDetail(){
  try{ await fetchBtcMacroOverlaySeries(); } catch(err){ /* renderBtcMacroChart muestra el estado de error si no hay datos */ }
  renderBtcMacroToggles();
  renderBtcMacroChart();
}
let btcMacroLoadedOnce = false;
function ensureBtcMacroLoaded(){ if(!btcMacroLoadedOnce){ btcMacroLoadedOnce = true; loadBtcMacroDetail(); } }
document.querySelectorAll('#btcmacroRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#btcmacroRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    btcMacroActiveRange = btn.dataset.range;
    btcMacroCustomRange = null;
    renderBtcMacroChart();
  });
});
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="btcmacro"]').style.display !== 'none') renderBtcMacroChart();
});

// mismo patron que BTC + Datos Macroeconomicos (toggles + rango en pildora + log scale + hover),
// pero sin renormalizar por rango visible - el 0-100 de Google Trends ya es comparable en toda
// la historia de cada termino, asi que se dibuja directo (ver BTC_TRENDS_OVERLAY_DEFS arriba)
const btcTrendsActiveOverlays = new Set();
const BTC_TRENDS_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
let btcTrendsActiveRange = 'todo';
let btcTrendsCustomRange = null;
let btcTrendsSlider = null;
function renderBtcTrendsToggles(){
  const row = document.getElementById('btctrendsOverlayToggles');
  if(!row) return;
  row.innerHTML = Object.keys(BTC_TRENDS_OVERLAY_DEFS).map(key => {
    const def = BTC_TRENDS_OVERLAY_DEFS[key];
    const active = btcTrendsActiveOverlays.has(key);
    return `<button type="button" class="tf-pill${active ? ' active' : ''}" data-overlay="${key}" style="${active ? `background:${def.color};border-color:${def.color};color:#090b13` : ''}">${def.label}</button>`;
  }).join('');
  row.querySelectorAll('[data-overlay]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.overlay;
      if(btcTrendsActiveOverlays.has(key)) btcTrendsActiveOverlays.delete(key);
      else btcTrendsActiveOverlays.add(key);
      renderBtcTrendsToggles();
      renderBtcTrendsChart();
    });
  });
}
function renderBtcTrendsChart(){
  const loadingEl = document.getElementById('btctrendsLoading');
  const errorEl = document.getElementById('btctrendsError');
  const wrap = document.getElementById('btctrendsChartWrap');
  const legendEl = document.getElementById('btctrendsLegend');
  const statsEl = document.getElementById('btctrendsStats');
  const allPoints = btcTrendsSeries;
  if(!allPoints || allPoints.length < 10){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let fromMs, toMs;
  if(btcTrendsCustomRange){
    fromMs = btcTrendsCustomRange.fromMs;
    toMs = btcTrendsCustomRange.toMs;
  } else {
    const rangeYears = BTC_TRENDS_RANGE_YEARS[btcTrendsActiveRange];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= fromMs && p.t <= toMs);
  if(!points.length) return;

  if(btcTrendsSlider) btcTrendsSlider.setRange(fromMs, toMs);
  else{
    btcTrendsSlider = createDateRangeSlider('btctrendsDateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      btcTrendsCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#btctrendsRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderBtcTrendsChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;

  const btcVals = points.map(p => p.btc).filter(v => v != null && v > 0);
  const minPrice = Math.min(...btcVals), maxPrice = Math.max(...btcVals);

  const arrecifeChartBoxBtcTrends = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxBtcTrends.isMobileChart;
  const totalW = arrecifeChartBoxBtcTrends.totalW, totalH = arrecifeChartBoxBtcTrends.totalH;
  if(arrecifeChartBoxBtcTrends.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderBtcTrendsChart()));
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 40 : 54;
  const marginTop = 20, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;
  const yFor2 = pct => marginTop + drawH - (pct / 100) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t)}</text>
  `).join('');
  const pct2TicksHtml = [0, 25, 50, 75, 100].map(pct => `
    <text class="dv-axis-text" x="${(totalW - marginRight + 8).toFixed(1)}" y="${(yFor2(pct) + 4).toFixed(1)}" text-anchor="start" font-size="${yFontSize}">${pct}</text>
  `).join('');

  function pathFor(getV, yForFn){
    let d = '', drawing = false;
    points.forEach(p => {
      const v = getV(p);
      if(v == null || !isFinite(v)){ drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${xFor(p.t).toFixed(1)},${yForFn(v).toFixed(1)} `;
      drawing = true;
    });
    return d.trim();
  }
  const btcPathD = pathFor(p => p.btc, yFor);
  // relleno de área bajo el precio de BTC al ~6% de opacidad, mismo recurso de BTC + Datos Macroeconómicos
  const btcAreaD = dvAreaPathD(btcPathD, xFor(startMs), xFor(endMs), marginTop + drawH);

  let overlayPathsHtml = '';
  const overlayLastVals = {};
  btcTrendsActiveOverlays.forEach(key => {
    const def = BTC_TRENDS_OVERLAY_DEFS[key];
    const vals = points.map(p => p[key]).filter(v => v != null && isFinite(v));
    if(vals.length < 2) return;
    const d = pathFor(p => p[key], yFor2);
    overlayPathsHtml += `<path d="${d}" fill="none" stroke="${def.color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5,3"/>`;
    overlayLastVals[key] = vals[vals.length - 1];
  });

  const lastPx = xFor(endMs);
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Precio de Bitcoin con interés de búsqueda de Google Trends superpuesto, precio actual ${fmtHalvingPrice(points[points.length - 1].btc)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="btctrendsChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        ${pct2TicksHtml}
        <path d="${btcAreaD}" fill="#f7931a" fill-opacity=".06" stroke="none"/>
        <path d="${btcPathD}" fill="none" stroke="#f7931a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${overlayPathsHtml}
        ${xLabelsHtml}
        <line id="btctrendsHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="btctrendsHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="btctrendsHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="btctrendsHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="btctrendsHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="btctrendsTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const svg = document.getElementById('btctrendsChartSvg');
  dvWireHover({
    svg, catcherId: 'btctrendsHoverCatcher', lineId: 'btctrendsHoverLine', dotId: 'btctrendsHoverDot',
    dateLabelId: 'btctrendsHoverDateLabel', dateBgId: 'btctrendsHoverDateBg', tooltipId: 'btctrendsTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].btc),
    buildRows: i => {
      const p = points[i];
      const rows = [{ color: '#f7931a', text: '₿ ' + fmtHalvingPrice(p.btc) }];
      btcTrendsActiveOverlays.forEach(key => {
        if(p[key] == null || overlayLastVals[key] === undefined) return;
        const def = BTC_TRENDS_OVERLAY_DEFS[key];
        rows.push({ color: def.color, text: def.label + ': ' + Math.round(p[key]) + '/100' });
      });
      return rows;
    },
  });

  let legendHtml = `<span class="perk-chip"><span class="perk-chip-dot" style="background:#f7931a"></span>Precio de BTC</span>`;
  btcTrendsActiveOverlays.forEach(key => {
    if(overlayLastVals[key] === undefined) return;
    const def = BTC_TRENDS_OVERLAY_DEFS[key];
    legendHtml += `<span class="perk-chip"><span class="perk-chip-dot" style="background:${def.color}"></span>${def.label}</span>`;
  });
  legendEl.innerHTML = legendHtml;

  let statsHtml = `<div class="res-card"><div class="r-label">Precio de BTC actual</div><div class="r-val">${fmtHalvingPrice(btcVals[btcVals.length - 1])}</div></div>`;
  btcTrendsActiveOverlays.forEach(key => {
    if(overlayLastVals[key] === undefined) return;
    const def = BTC_TRENDS_OVERLAY_DEFS[key];
    statsHtml += `<div class="res-card"><div class="r-label">${def.label}</div><div class="r-val">${Math.round(overlayLastVals[key])}/100</div></div>`;
  });
  statsEl.innerHTML = statsHtml;
}
async function loadBtcTrendsDetail(){
  try{ await fetchBtcTrendsOverlaySeries(); } catch(err){ /* renderBtcTrendsChart muestra el estado de error si no hay datos */ }
  renderBtcTrendsToggles();
  renderBtcTrendsChart();
}
let btcTrendsLoadedOnce = false;
function ensureBtcTrendsLoaded(){ if(!btcTrendsLoadedOnce){ btcTrendsLoadedOnce = true; loadBtcTrendsDetail(); } }
document.querySelectorAll('#btctrendsRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#btctrendsRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    btcTrendsActiveRange = btn.dataset.range;
    btcTrendsCustomRange = null;
    renderBtcTrendsChart();
  });
});
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="btctrends"]').style.display !== 'none') renderBtcTrendsChart();
});

window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="domratio"]').style.display !== 'none') renderDomChart('domratio');
  if(document.querySelector('.indic-panel[data-indic="domall"]').style.display !== 'none') renderDomChart('domall');
  if(document.querySelector('.indic-panel[data-indic="dombtc"]').style.display !== 'none') renderDomChart('dombtc');
  if(document.querySelector('.indic-panel[data-indic="domusdt"]').style.display !== 'none') renderDomChart('domusdt');
  if(document.querySelector('.indic-panel[data-indic="othersbtc"]').style.display !== 'none') renderDomChart('othersbtc');
  if(document.querySelector('.indic-panel[data-indic="ethbtc"]').style.display !== 'none') renderDomChart('ethbtc');
  if(document.querySelector('.indic-panel[data-indic="altfever"]').style.display !== 'none') renderDomChart('altfever');
  if(document.querySelector('.indic-panel[data-indic="ethvsalt"]').style.display !== 'none') renderDomChart('ethvsalt');
  if(document.querySelector('.indic-panel[data-indic="ethpmi"]').style.display !== 'none') renderDomChart('ethpmi');
  MACRO_CHART_IDS.forEach(id => {
    const panel = document.querySelector('.indic-panel[data-indic="' + id + '"]');
    if(panel && panel.style.display !== 'none') renderDomChart(id);
  });
});
document.querySelectorAll('#domallRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#domallRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    domActiveRanges.domall = btn.dataset.range;
    delete domCustomRanges.domall;
    renderDomChart('domall');
  });
});
document.querySelectorAll('#dombtcRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#dombtcRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    domActiveRanges.dombtc = btn.dataset.range;
    delete domCustomRanges.dombtc;
    renderDomChart('dombtc');
  });
});
document.querySelectorAll('#domusdtRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#domusdtRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    domActiveRanges.domusdt = btn.dataset.range;
    delete domCustomRanges.domusdt;
    renderDomChart('domusdt');
  });
});
// mismo filtro en píldora que los gráficos de arriba, pero en un solo loop (son 16 indicadores
// macro + ETH/PMI, todos con el mismo patrón Todo/10a/5a/2a - escribirlos a mano sería repetir
// este mismo bloque 17 veces)
MACRO_CHART_IDS.concat(['ethpmi']).forEach(id => {
  document.querySelectorAll('#' + id + 'RangeFilter .tf-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.classList.contains('active')) return;
      document.querySelectorAll('#' + id + 'RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      domActiveRanges[id] = btn.dataset.range;
      delete domCustomRanges[id];
      renderDomChart(id);
    });
  });
});

/* ---- TOTAL2 y OTHERS con EMA 200 semanal: dos gráficos separados, cada uno con su propia
   capitalización semanal + EMA200. Datos leídos en vivo de Supabase (mismo mecanismo que los
   gráficos de dominancia de arriba) y re-muestreados de diario a semanal (semana ISO, lunes a
   lunes) ---- */
function fmtMcapPrice(v){
  if(v >= 1e12) return '$' + (v / 1e12).toFixed(2) + 'T';
  if(v >= 1e9) return '$' + (v / 1e9).toFixed(1) + 'B';
  if(v >= 1e6) return '$' + Math.round(v / 1e6) + 'M';
  if(v >= 1e3) return '$' + Math.round(v / 1e3) + 'K';
  return '$' + Math.round(v);
}
function isoWeekKeyMs(t){
  const d = new Date(t);
  const day = (d.getUTCDay() + 6) % 7; // 0=lunes
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day);
}
function resampleWeeklyClose(daily){
  const buckets = new Map();
  daily.forEach(p => { buckets.set(isoWeekKeyMs(p.t), p.c); }); // se sobreescribe con el último día visto de esa semana -> cierre semanal
  return [...buckets.entries()].sort((a, b) => a[0] - b[0]).map(([t, c]) => ({ t, c }));
}
// EMA200 calculada sobre el propio historial semanal, expuesta solo a partir de la semana 200
// (misma barrera de "no mostrar EMA sin calentamiento" que usa Medias Móviles 200 para BTC)
function buildWeeklyEmaMap(dailySeries){
  const weekly = resampleWeeklyClose(dailySeries);
  const closes = weekly.map(w => w.c);
  const sma200 = smaTrailingArr(closes, 200);
  const ema200 = emaSeriesArr(closes, 200);
  const validIdx = sma200.findIndex(v => v != null);
  const startIdx = validIdx < 0 ? weekly.length : validIdx;
  const map = new Map();
  for(let i = startIdx; i < weekly.length; i++) map.set(weekly[i].t, { c: weekly[i].c, ema: ema200[i] });
  return map;
}
const MCAP_EMA_DEFS = {
  total2: { symbol: 'CRYPTOCAP:TOTAL2', label: 'TOTAL2' },
  others: { symbol: 'CRYPTOCAP:OTHERS', label: 'OTHERS' },
};
const mcapEmaMaps = {};
const mcapEmaLoadPromises = {};
async function fetchMcapEmaHistory(key){
  if(mcapEmaMaps[key]) return mcapEmaMaps[key];
  if(!mcapEmaLoadPromises[key]){
    mcapEmaLoadPromises[key] = fetchCryptocapSeries(MCAP_EMA_DEFS[key].symbol).then(daily => mcapEmaMaps[key] = buildWeeklyEmaMap(daily));
  }
  return mcapEmaLoadPromises[key];
}
const MCAP_EMA_RANGE_YEARS = { todo: null, '10a': 10, '5a': 5, '2a': 2 };
const mcapEmaActiveRanges = { total2: 'todo', others: 'todo' };
const mcapEmaCustomRanges = {}; // { [key]: {fromMs, toMs} } — arrastrar el slider gana sobre los botones fijos
const mcapEmaSliders = {};
function renderMcapEmaChart(key){
  const loadingEl = document.getElementById(key + 'Loading');
  const errorEl = document.getElementById(key + 'Error');
  const wrap = document.getElementById(key + 'ChartWrap');
  const legendEl = document.getElementById(key + 'Legend');
  const statsEl = document.getElementById(key + 'Stats');
  const map = mcapEmaMaps[key] || null;
  const allWeeks = map ? [...map.keys()].sort((a, b) => a - b) : [];
  if(allWeeks.length < 10){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = allWeeks[0], fullEndMs = allWeeks[allWeeks.length - 1];
  let fromMs, toMs;
  if(mcapEmaCustomRanges[key]){
    fromMs = mcapEmaCustomRanges[key].fromMs;
    toMs = mcapEmaCustomRanges[key].toMs;
  } else {
    const rangeYears = MCAP_EMA_RANGE_YEARS[mcapEmaActiveRanges[key]];
    fromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    toMs = fullEndMs;
  }
  const weeks = allWeeks.filter(t => t >= fromMs && t <= toMs);
  if(!weeks.length) return;

  if(mcapEmaSliders[key]) mcapEmaSliders[key].setRange(fromMs, toMs);
  else{
    mcapEmaSliders[key] = createDateRangeSlider(key + 'DateSlider', fullStartMs, fullEndMs, fromMs, toMs, (f, t) => {
      mcapEmaCustomRanges[key] = { fromMs: f, toMs: t };
      document.querySelectorAll('#' + key + 'RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderMcapEmaChart(key);
    });
  }

  const startMs = weeks[0], endMs = weeks[weeks.length - 1];
  const spanMs = (endMs - startMs) || 1;

  const allVals = [];
  weeks.forEach(t => { const e = map.get(t); allVals.push(e.c, e.ema); });
  const minPrice = Math.min(...allVals), maxPrice = Math.max(...allVals);

  const arrecifeChartBoxMcapEma = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxMcapEma.isMobileChart;
  const totalW = arrecifeChartBoxMcapEma.totalW, totalH = arrecifeChartBoxMcapEma.totalH;
  if(arrecifeChartBoxMcapEma.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderMcapEmaChart(key)));
  const yFontSize = isMobileChart ? 12 : 14;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = 30, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = p => marginTop + drawH - ((Math.log10(p) - logMin) / logRange) * drawH;

  const yTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}" stroke="color-mix(in srgb, var(--white) 8%, transparent)" stroke-width="1"/>
    <text x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}" font-weight="700" fill="#c8cde0" font-family="'Space Mono',monospace">${fmtMcapPrice(t)}</text>
  `).join('');

  function pathFor(propKey){
    let d = '';
    weeks.forEach((t, i) => { d += `${i === 0 ? 'M' : 'L'}${xFor(t).toFixed(1)},${yFor(map.get(t)[propKey]).toFixed(1)} `; });
    return d.trim();
  }
  const priceLine = pathFor('c');
  const emaLine = pathFor('ema');

  const lastEntry = map.get(endMs);
  const lastPx = xFor(endMs), lastPy = yFor(lastEntry.c);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <line x1="${lastPx.toFixed(1)}" y1="${lastPy.toFixed(1)}" x2="${lastPx.toFixed(1)}" y2="${(marginTop + drawH).toFixed(1)}" stroke="color-mix(in srgb, var(--white) 40%, transparent)" stroke-width="1" stroke-dasharray="3,3"/>
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="var(--white)"/>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}" fill="#c8cde0" font-family="'Space Mono',monospace">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="700" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg" id="${key}ChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridHtml}
        <path d="${emaLine}" fill="none" stroke="#22c55e" stroke-width="${isMobileChart ? 1.1 : 1.4}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${priceLine}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.1 : 1.4}" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="${key}HoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 50%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="${key}HoverDot" r="6" fill="var(--white)" style="display:none"/>
        <rect id="${key}HoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="${key}HoverDateLabel" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" font-weight="700" fill="var(--white)" font-family="'Space Mono',monospace" style="display:none"></text>
        <rect id="${key}HoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair"/>
      </svg>
      <div id="${key}Tooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const svg = document.getElementById(key + 'ChartSvg');
  const hoverPoints = weeks.map(t => ({ t }));
  wireChartHover({
    svg, catcherId: key + 'HoverCatcher', lineId: key + 'HoverLine', dotId: key + 'HoverDot',
    dateLabelId: key + 'HoverDateLabel', dateBgId: key + 'HoverDateBg', tooltipId: key + 'Tooltip',
    points: hoverPoints, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(map.get(weeks[i]).c),
    tooltipHtml: i => {
      const e = map.get(weeks[i]);
      return `<b>${fmtMcapPrice(e.c)}</b><br><span style="color:#22c55e">EMA200 ${fmtMcapPrice(e.ema)}</span>`;
    },
  });

  legendEl.innerHTML = `
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#fff"></span>${MCAP_EMA_DEFS[key].label}</span>
    <span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>EMA 200</span>
  `;

  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">${MCAP_EMA_DEFS[key].label} actual</div><div class="r-val">${fmtMcapPrice(lastEntry.c)}</div></div>
    <div class="res-card"><div class="r-label">EMA 200</div><div class="r-val">${fmtMcapPrice(lastEntry.ema)}</div></div>
  `;
}
async function loadMcapEmaDetail(key){
  try{ await fetchMcapEmaHistory(key); } catch(err){ /* renderMcapEmaChart muestra el estado de error si no hay datos */ }
  renderMcapEmaChart(key);
}
const mcapEmaLoadedOnce = { total2: false, others: false };
function ensureTotal2Loaded(){ if(!mcapEmaLoadedOnce.total2){ mcapEmaLoadedOnce.total2 = true; loadMcapEmaDetail('total2'); } }
function ensureOthersLoaded(){ if(!mcapEmaLoadedOnce.others){ mcapEmaLoadedOnce.others = true; loadMcapEmaDetail('others'); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="total2"]').style.display !== 'none') renderMcapEmaChart('total2');
  if(document.querySelector('.indic-panel[data-indic="others"]').style.display !== 'none') renderMcapEmaChart('others');
});
['total2', 'others'].forEach(key => {
  document.querySelectorAll('#' + key + 'RangeFilter .tf-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.classList.contains('active')) return;
      document.querySelectorAll('#' + key + 'RangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mcapEmaActiveRanges[key] = btn.dataset.range;
      delete mcapEmaCustomRanges[key];
      renderMcapEmaChart(key);
    });
  });
});

/* ---- BTC en onzas de oro: 1 BTC ÷ precio del oro (XAU/USD) — ambos precios reales, sin
   aproximar nada. El oro sale de Twelve Data (ya integrado en el sitio para otras calculadoras);
   como el oro no cotiza los fines de semana/feriados, se usa el último precio conocido (forward
   fill) para esos días de BTC ---- */
let goldHistory = null; // [{t, c}] ascendente
async function fetchGoldHistory(){
  if(goldHistory) return goldHistory;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);
  let res;
  try{
    res = await fetch(tdUrl('https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=1day&outputsize=5000'), { signal: controller.signal });
  } finally{
    clearTimeout(timeoutId);
  }
  const json = await res.json();
  if(!Array.isArray(json.values) || !json.values.length) throw new Error('sin datos de oro');
  goldHistory = json.values
    .map(v => ({ t: new Date(v.datetime + 'T00:00:00Z').getTime(), c: parseFloat(v.close) }))
    .filter(p => p.c > 0)
    .sort((a, b) => a.t - b.t);
  return goldHistory;
}
let btcXauRows = null; // [{t, ratio}]
function buildBtcXauRows(){
  if(!halvingBtcHistory || !goldHistory) return [];
  const goldDays = goldHistory.map(p => Math.floor(p.t / 86400000) * 86400000);
  let gi = 0, lastGold = null;
  const rows = [];
  halvingBtcHistory.forEach(p => {
    const dayKey = Math.floor(p.t / 86400000) * 86400000;
    while(gi < goldDays.length && goldDays[gi] <= dayKey){ lastGold = goldHistory[gi].c; gi++; }
    if(lastGold) rows.push({ t: p.t, ratio: p.c / lastGold });
  });
  btcXauRows = rows;
  return rows;
}
function fmtOz(v){
  return v.toLocaleString('en-US', { minimumFractionDigits: v < 1 ? 3 : 2, maximumFractionDigits: v < 1 ? 3 : 2 }) + ' oz';
}
// ---- parámetros editables de detección de ciclos (reglas pedidas por el usuario) ----
const CYCLE_PEAK_DRAWDOWN_PCT = 0.65; // regla 1: un techo es un máximo histórico que luego cae al menos este % desde su precio
const CYCLE_MIN_DAYS_BETWEEN_PEAKS = 650; // regla 2: entre dos techos debe haber mínimo estos días; si quedan más cerca, se conserva solo el más alto

// Regla 1, zigzag puro sobre el precio (sin filtro de tiempo): sigue el candidato a máximo
// mientras el precio suba, y solo lo confirma como techo en cuanto cae CYCLE_PEAK_DRAWDOWN_PCT
// desde ese candidato. El piso de cada ciclo NO sale de aquí (eso es la regla 3, más abajo) - esta
// función solo detecta techos reales; un giro que todavía no cayó lo suficiente al llegar al final
// de los datos no es un techo confirmado y se descarta.
function rawZigzagPeaks(points, thresholdPct){
  const events = [];
  let mode = null; // 'peak' | 'trough'
  let candidate = points[0];
  for(let i = 1; i < points.length; i++){
    const p = points[i];
    if(mode === null){
      if(p.ratio > candidate.ratio){ mode = 'peak'; candidate = p; }
      else if(p.ratio < candidate.ratio){ mode = 'trough'; candidate = p; }
      continue;
    }
    if(mode === 'peak'){
      if(p.ratio >= candidate.ratio){ candidate = p; }
      else if((candidate.ratio - p.ratio) / candidate.ratio >= thresholdPct){
        events.push({ t: candidate.t, ratio: candidate.ratio, type: 'peak' });
        mode = 'trough';
        candidate = p;
      }
    } else {
      if(p.ratio <= candidate.ratio){ candidate = p; }
      else if((p.ratio - candidate.ratio) / candidate.ratio >= thresholdPct){
        events.push({ t: candidate.t, ratio: candidate.ratio, type: 'trough' });
        mode = 'peak';
        candidate = p;
      }
    }
  }
  return events.filter(e => e.type === 'peak');
}
// Regla 2: entre dos techos debe haber mínimo minDays días - si dos candidatos quedan más cerca,
// se conserva solo el más alto. Fusión secuencial: cada candidato se compara contra el ÚLTIMO
// techo ya sobreviviente.
function mergeClosePeaks(peaks, minDays){
  const minMs = minDays * 86400000;
  const survivors = [];
  peaks.forEach(p => {
    if(!survivors.length){ survivors.push(p); return; }
    const last = survivors[survivors.length - 1];
    if((p.t - last.t) >= minMs) survivors.push(p);
    else if(p.ratio > last.ratio) survivors[survivors.length - 1] = p;
  });
  return survivors;
}
// Construye la secuencia final techo→piso→techo→piso... (regla 3: el piso es el precio MÁS BAJO
// real entre dos techos consecutivos, sin excepción - puede quedar a pocos días del techo si así
// fue en la realidad; regla 5: el tramo final, desde el último techo hasta hoy, queda como piso
// PROVISIONAL, marcado con unconfirmed)
function detectCyclePeaksTroughs(points){
  const peaks = mergeClosePeaks(rawZigzagPeaks(points, CYCLE_PEAK_DRAWDOWN_PCT), CYCLE_MIN_DAYS_BETWEEN_PEAKS);
  const events = [];
  peaks.forEach((peak, i) => {
    events.push({ t: peak.t, ratio: peak.ratio, type: 'peak' });
    const windowEndT = i + 1 < peaks.length ? peaks[i + 1].t : null;
    const window = points.filter(p => p.t > peak.t && (windowEndT === null || p.t < windowEndT));
    if(!window.length) return;
    let troughPoint = window[0];
    for(let j = 1; j < window.length; j++){ if(window[j].ratio < troughPoint.ratio) troughPoint = window[j]; }
    events.push({ t: troughPoint.t, ratio: troughPoint.ratio, type: 'trough', unconfirmed: i === peaks.length - 1 });
  });
  return events;
}
const BTCXAU_RANGE_YEARS = { todo: null, '5a': 5, '2a': 2 };
let btcxauActiveRange = 'todo';
let btcxauCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let btcxauSlider = null;
function renderBtcXauChart(){
  const loadingEl = document.getElementById('btcxauLoading');
  const errorEl = document.getElementById('btcxauError');
  const wrap = document.getElementById('btcxauChartWrap');
  const legendEl = document.getElementById('btcxauLegend');
  const statsEl = document.getElementById('btcxauStats');
  const allPoints = btcXauRows;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let btcxauFromMs, btcxauToMs;
  if(btcxauCustomRange){
    btcxauFromMs = btcxauCustomRange.fromMs;
    btcxauToMs = btcxauCustomRange.toMs;
  } else {
    const rangeYears = BTCXAU_RANGE_YEARS[btcxauActiveRange];
    btcxauFromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    btcxauToMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= btcxauFromMs && p.t <= btcxauToMs);
  if(!points.length) return;

  if(btcxauSlider) btcxauSlider.setRange(btcxauFromMs, btcxauToMs);
  else{
    btcxauSlider = createDateRangeSlider('btcxauDateSlider', fullStartMs, fullEndMs, btcxauFromMs, btcxauToMs, (f, t) => {
      btcxauCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#btcxauRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderBtcXauChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const ratios = points.map(p => p.ratio);
  const minR = Math.min(...ratios), maxR = Math.max(...ratios);

  const arrecifeChartBoxBtcXau = arrecifeChartBox(wrap, 1100, 420, 420, 380);
  const isMobileChart = arrecifeChartBoxBtcXau.isMobileChart;
  const totalW = arrecifeChartBoxBtcXau.totalW, totalH = arrecifeChartBoxBtcXau.totalH;
  if(arrecifeChartBoxBtcXau.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderBtcXauChart()));
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  // espacio arriba para las DOS filas de etiquetas de ciclo (alcistas arriba, bajistas abajo) más
  // el margen que necesita la etiqueta "HOY" para no tocarlas (ver topRowY/bottomRowY más abajo)
  const marginTop = isMobileChart ? 68 : 78, marginBottom = isMobileChart ? 30 : 34;
  const drawW = totalW - marginLeft - marginRight;
  const drawH = totalH - marginTop - marginBottom;

  const logMin = Math.log10(minR), logMax = Math.log10(maxR);
  const logRange = (logMax - logMin) || 1;
  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const yFor = r => marginTop + drawH - ((Math.log10(r) - logMin) / logRange) * drawH;

  const yTicks = niceLogTicks(minR, maxR).filter(t => {
    const y = yFor(t);
    return y > marginTop + 2 && y < marginTop + drawH - 4;
  });
  const yGridHtml = yTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yFor(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${t >= 1 ? t.toFixed(t >= 10 ? 0 : 1) : t.toFixed(3)}</text>
  `).join('');

  let ratioLine = '';
  points.forEach((p, i) => { ratioLine += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yFor(p.ratio).toFixed(1)} `; });
  // relleno de área bajo la línea de ratio (la "identidad" de este gráfico, no hay un precio base
  // separado) al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const ratioAreaD = dvAreaPathD(ratioLine, xFor(startMs), xFor(endMs), marginTop + drawH);

  // máximos/mínimos de ciclo detectados sobre TODO el historial (no solo el rango visible), según
  // las reglas 1-3 y 5 de arriba. Los días de cada tramo son siempre la diferencia real de fechas
  // entre un punto y el siguiente (regla 3) - nunca una duración fija ni una fecha "confirmada"
  // aparte.
  const cycleEvents = detectCyclePeaksTroughs(allPoints);
  const cycleSegments = [];
  for(let i = 0; i < cycleEvents.length - 1; i++){
    const a = cycleEvents[i], b = cycleEvents[i + 1];
    if(b.t < startMs || a.t > endMs) continue; // fuera del rango visible actual (Todo/5a/2a)
    cycleSegments.push({
      fromT: a.t, toT: b.t, fromType: a.type,
      days: Math.round((b.t - a.t) / 86400000),
      unconfirmed: !!b.unconfirmed,
    });
  }
  const clampT = t => Math.max(startMs, Math.min(endMs, t));
  // fondo alterno (alcista=verde, bajista=rojo) para dividir el gráfico en bloques bien marcados
  const segmentBgHtml = cycleSegments.map(seg => {
    const x1 = xFor(clampT(seg.fromT)), x2 = xFor(clampT(seg.toT));
    const fill = seg.fromType === 'trough' ? 'rgba(34,197,94,.07)' : 'rgba(255,47,79,.07)';
    return `<rect x="${x1.toFixed(1)}" y="${marginTop}" width="${(x2 - x1).toFixed(1)}" height="${drawH}" fill="${fill}"/>`;
  }).join('');
  // líneas verticales de borde a borde en cada máximo/mínimo real (no las flechitas chiquitas de
  // antes) - mucho más fáciles de ubicar en el eje de tiempo
  const cycleLinesHtml = cycleEvents.filter(e => e.t >= startMs && e.t <= endMs).map(e => {
    const color = e.type === 'peak' ? '#ff2f4f' : '#22c55e';
    const x = xFor(e.t).toFixed(1);
    return `
      <line x1="${x}" y1="${marginTop}" x2="${x}" y2="${(marginTop + drawH).toFixed(1)}" stroke="${color}" stroke-width="1.3" stroke-dasharray="5,4" opacity=".75"/>
      <circle cx="${x}" cy="${yFor(e.ratio).toFixed(1)}" r="4.5" fill="${color}" stroke="#0a0a12" stroke-width="1.5"/>
    `;
  }).join('');
  // etiqueta de cada ciclo (tipo + días, texto corto), centrada en la porción visible del tramo.
  // Dos filas separadas - alcistas (verde) arriba, bajistas (rojo) abajo - para que nunca se toquen
  // entre sí; la etiqueta "HOY" (ver todayMarkerHtml) se limita a marginTop-4 como techo, que queda
  // por debajo de bottomRowY, así que tampoco choca con ninguna de las dos filas.
  const topRowY = marginTop - (isMobileChart ? 38 : 44);
  const bottomRowY = marginTop - (isMobileChart ? 18 : 20);
  const cycleLabelHtml = cycleSegments.map(seg => {
    const x1 = xFor(clampT(seg.fromT)), x2 = xFor(clampT(seg.toT));
    const segW = x2 - x1;
    const minLabelW = isMobileChart ? 46 : 58;
    if(segW < minLabelW) return '';
    const midX = ((x1 + x2) / 2).toFixed(1);
    const isAlcista = seg.fromType === 'trough';
    const color = isAlcista ? '#22c55e' : '#ff2f4f';
    const rowY = isAlcista ? topRowY : bottomRowY;
    const typeLabel = isAlcista ? 'Alcista' : 'Bajista';
    const daysLabel = seg.days + (seg.unconfirmed ? '+' : '') + ' d';
    return `<text x="${midX}" y="${rowY.toFixed(1)}" text-anchor="middle" font-size="${isMobileChart ? 11 : 12.5}" font-weight="700" fill="${color}" font-family="'Space Mono',monospace">${typeLabel} · ${daysLabel}</text>`;
  }).join('');

  const lastPx = xFor(endMs), lastPy = yFor(points[points.length - 1].ratio);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPy.toFixed(1)}" r="5" fill="#fbbf24"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPy - 14, marginTop - 4).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;
  const ariaLabel = `Cuántas onzas de oro equivale 1 Bitcoin en escala logarítmica, valor actual ${fmtOz(points[points.length - 1].ratio)}`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="btcxauChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${segmentBgHtml}
        ${yGridHtml}
        <path d="${ratioAreaD}" fill="#fbbf24" fill-opacity=".05" stroke="none"/>
        <path d="${ratioLine.trim()}" fill="none" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${cycleLinesHtml}
        ${xLabelsHtml}
        ${todayMarkerHtml}
        ${cycleLabelHtml}
        <line id="btcxauHoverLine" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + drawH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="btcxauHoverDot" r="5" fill="var(--white)" style="display:none"/>
        <rect id="btcxauHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="btcxauHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="btcxauHoverCatcher" x="${marginLeft}" y="${marginTop}" width="${drawW}" height="${drawH}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="btcxauTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const bxSvg = document.getElementById('btcxauChartSvg');
  dvWireHover({
    svg: bxSvg, catcherId: 'btcxauHoverCatcher', lineId: 'btcxauHoverLine', dotId: 'btcxauHoverDot',
    dateLabelId: 'btcxauHoverDateLabel', dateBgId: 'btcxauHoverDateBg', tooltipId: 'btcxauTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForIdx: i => yFor(points[i].ratio),
    buildRows: i => [{ color: '#fbbf24', text: fmtOz(points[i].ratio) }],
  });

  legendEl.innerHTML = '<span class="perk-chip"><span class="perk-chip-dot" style="background:#fbbf24"></span>1 BTC en onzas de oro</span>' +
    '<span class="perk-chip"><span class="perk-chip-dot" style="background:#ff2f4f"></span>Máximo de ciclo</span>' +
    '<span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>Mínimo de ciclo</span>';

  const allRatios = allPoints.map(p => p.ratio);
  const maxAll = Math.max(...allRatios), minAll = Math.min(...allRatios);
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">1 BTC equivale hoy a</div><div class="r-val">${fmtOz(points[points.length - 1].ratio)}</div></div>
    <div class="res-card"><div class="r-label">Máximo histórico</div><div class="r-val">${fmtOz(maxAll)}</div></div>
    <div class="res-card"><div class="r-label">Mínimo histórico</div><div class="r-val">${fmtOz(minAll)}</div></div>
  `;
}
async function loadBtcXauDetail(){
  try{
    await Promise.all([fetchHalvingHistory(), fetchGoldHistory()]);
    buildBtcXauRows();
  } catch(err){ /* renderBtcXauChart muestra el estado de error si no hay datos */ }
  renderBtcXauChart();
}
let btcxauLoadedOnce = false;
function ensureBtcXauLoaded(){ if(!btcxauLoadedOnce){ btcxauLoadedOnce = true; loadBtcXauDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="btcxau"]').style.display !== 'none') renderBtcXauChart();
});
document.querySelectorAll('#btcxauRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#btcxauRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    btcxauActiveRange = btn.dataset.range;
    btcxauCustomRange = null;
    renderBtcXauChart();
  });
});

/* ---- BTC en acciones de Apple: 1 BTC ÷ precio de AAPL — ambos precios reales, sin aproximar
   nada. Apple vía Twelve Data, BTC vía el historial compartido del sitio (fetchHalvingHistory) ---- */
let aaplHistory = null; // [{t, c}] ascendente
async function fetchAaplHistory(){
  if(aaplHistory) return aaplHistory;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);
  let res;
  try{
    res = await fetch(tdUrl('https://api.twelvedata.com/time_series?symbol=AAPL&interval=1day&outputsize=5000'), { signal: controller.signal });
  } finally{
    clearTimeout(timeoutId);
  }
  const json = await res.json();
  if(!Array.isArray(json.values) || !json.values.length) throw new Error('sin datos de Apple');
  aaplHistory = json.values
    .map(v => ({ t: new Date(v.datetime + 'T00:00:00Z').getTime(), c: parseFloat(v.close) }))
    .filter(p => p.c > 0)
    .sort((a, b) => a.t - b.t);
  return aaplHistory;
}
let btcAaplRows = null; // [{t, ratio, btcPrice}]
function buildBtcAaplRows(){
  if(!halvingBtcHistory || !aaplHistory) return [];
  const aaplDays = aaplHistory.map(p => Math.floor(p.t / 86400000) * 86400000);
  let ai = 0, lastAapl = null;
  const rows = [];
  halvingBtcHistory.forEach(p => {
    const dayKey = Math.floor(p.t / 86400000) * 86400000;
    while(ai < aaplDays.length && aaplDays[ai] <= dayKey){ lastAapl = aaplHistory[ai].c; ai++; }
    if(lastAapl) rows.push({ t: p.t, ratio: p.c / lastAapl, btcPrice: p.c });
  });
  btcAaplRows = rows;
  return rows;
}
function fmtShares(v){
  return v.toLocaleString('en-US', { minimumFractionDigits: v < 1 ? 3 : 2, maximumFractionDigits: v < 1 ? 3 : 2 }) + ' acciones';
}
const BTCAAPL_RANGE_YEARS = { todo: null, '5a': 5, '2a': 2 };
let btcaaplActiveRange = 'todo';
let btcaaplCustomRange = null; // {fromMs, toMs} — arrastrar el slider gana sobre los botones fijos
let btcaaplSlider = null;
function renderBtcAaplChart(){
  const loadingEl = document.getElementById('btcaaplLoading');
  const errorEl = document.getElementById('btcaaplError');
  const wrap = document.getElementById('btcaaplChartWrap');
  const legendEl = document.getElementById('btcaaplLegend');
  const statsEl = document.getElementById('btcaaplStats');
  const allPoints = btcAaplRows;
  if(!allPoints || allPoints.length < 30){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const fullStartMs = allPoints[0].t, fullEndMs = allPoints[allPoints.length - 1].t;
  let btcaaplFromMs, btcaaplToMs;
  if(btcaaplCustomRange){
    btcaaplFromMs = btcaaplCustomRange.fromMs;
    btcaaplToMs = btcaaplCustomRange.toMs;
  } else {
    const rangeYears = BTCAAPL_RANGE_YEARS[btcaaplActiveRange];
    btcaaplFromMs = rangeYears ? fullEndMs - rangeYears * 365 * 86400000 : fullStartMs;
    btcaaplToMs = fullEndMs;
  }
  const points = allPoints.filter(p => p.t >= btcaaplFromMs && p.t <= btcaaplToMs);
  if(!points.length) return;

  if(btcaaplSlider) btcaaplSlider.setRange(btcaaplFromMs, btcaaplToMs);
  else{
    btcaaplSlider = createDateRangeSlider('btcaaplDateSlider', fullStartMs, fullEndMs, btcaaplFromMs, btcaaplToMs, (f, t) => {
      btcaaplCustomRange = { fromMs: f, toMs: t };
      document.querySelectorAll('#btcaaplRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
      renderBtcAaplChart();
    });
  }

  const startMs = points[0].t, endMs = points[points.length - 1].t;
  const spanMs = (endMs - startMs) || 1;
  const ratios = points.map(p => p.ratio);
  const minR = Math.min(...ratios), maxR = Math.max(...ratios);
  const btcPrices = points.map(p => p.btcPrice);
  const minP = Math.min(...btcPrices), maxP = Math.max(...btcPrices);

  // totalH bajado de 460/520 a 400/440 (mismo ajuste que RSI Mensual/STH-MVRV/Epoch P&L). Las
  // líneas de tendencia NO se tocan aquí - se calculan en precio/fecha y pasan por yForRatio más
  // abajo, así que se reacomodan solas con el nuevo alto, sin cambiar a qué precio/fecha apuntan.
  // Dentro de Mi Arrecife el alto real del widget manda igual que en cualquier otro gráfico.
  const arrecifeChartBoxBtcAapl = arrecifeChartBox(wrap, 1100, 440, 420, 400);
  const isMobileChart = arrecifeChartBoxBtcAapl.isMobileChart;
  const totalW = arrecifeChartBoxBtcAapl.totalW, totalH = arrecifeChartBoxBtcAapl.totalH;
  if(arrecifeChartBoxBtcAapl.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderBtcAaplChart()));
  const yFontSize = isMobileChart ? 10 : 12;
  const xFontSize = isMobileChart ? 11 : 12;
  const marginLeft = isMobileChart ? 46 : 58;
  const marginRight = isMobileChart ? 8 : 14;
  const marginTop = isMobileChart ? 20 : 24, marginBottom = isMobileChart ? 30 : 34;
  // panel superior (BTC/AAPL) 60% del alto disponible, panel inferior (precio de BTC) 40%, con un
  // espacio en medio para la etiqueta del panel de abajo y para que no se vean pegados
  const panelGap = isMobileChart ? 34 : 38;
  const drawW = totalW - marginLeft - marginRight;
  const totalDrawH = totalH - marginTop - marginBottom - panelGap;
  const upperH = Math.round(totalDrawH * 0.6);
  const lowerH = totalDrawH - upperH;
  const upperTop = marginTop;
  const lowerTop = marginTop + upperH + panelGap;

  const xFor = t => marginLeft + ((t - startMs) / spanMs) * drawW;
  const logMinR = Math.log10(minR), logMaxR = Math.log10(maxR), logRangeR = (logMaxR - logMinR) || 1;
  const yForRatio = r => upperTop + upperH - ((Math.log10(r) - logMinR) / logRangeR) * upperH;
  const logMinP = Math.log10(minP), logMaxP = Math.log10(maxP), logRangeP = (logMaxP - logMinP) || 1;
  const yForPrice = v => lowerTop + lowerH - ((Math.log10(v) - logMinP) / logRangeP) * lowerH;

  const yTicksR = dvThinLogTicks(minR, maxR, yForRatio, 22).filter(t => {
    return t.y > upperTop + 2 && t.y < upperTop + upperH - 4;
  });
  const yGridUpperHtml = yTicksR.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${t.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${t.y.toFixed(1)}"/>
    ${t.showLabel ? `<text class="dv-axis-text" x="${marginLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${t.v >= 1 ? t.v.toFixed(t.v >= 10 ? 0 : 1) : t.v.toFixed(3)}</text>` : ''}
  `).join('');
  const yTicksP = dvThinLogTicks(minP, maxP, yForPrice, 22).filter(t => {
    return t.y > lowerTop + 2 && t.y < lowerTop + lowerH - 4;
  });
  const yGridLowerHtml = yTicksP.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${t.y.toFixed(1)}" x2="${totalW - marginRight}" y2="${t.y.toFixed(1)}"/>
    ${t.showLabel ? `<text class="dv-axis-text" x="${marginLeft - 8}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtHalvingPrice(t.v)}</text>` : ''}
  `).join('');
  const panelLabelHtml = `<text class="dv-axis-text" x="${marginLeft}" y="${(lowerTop - panelGap / 2 + 4).toFixed(1)}" font-size="${xFontSize}">Precio de BTC (USD)</text>`;

  let ratioLine = '';
  points.forEach((p, i) => { ratioLine += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yForRatio(p.ratio).toFixed(1)} `; });
  let btcPriceLine = '';
  points.forEach((p, i) => { btcPriceLine += `${i === 0 ? 'M' : 'L'}${xFor(p.t).toFixed(1)},${yForPrice(p.btcPrice).toFixed(1)} `; });

  // Canal de tendencia (superior por máximos, inferior por mínimos): UNA sola línea recta por
  // canal, con los DOS puntos fijados por el usuario en fechas exactas (verificadas por él contra
  // su propio gráfico), nunca calculados - así ninguna de las dos líneas se mueve con el tiempo.
  // Verde: empieza 16 jul 2017, termina 14 mar 2020. Roja: empieza 16 dic 2017, termina 13 mar 2021.
  const BTCAAPL_LOWER_START_MS = Date.UTC(2017, 6, 16); // 16 de julio de 2017
  const BTCAAPL_UPPER_START_MS = Date.UTC(2017, 11, 16); // 16 de diciembre de 2017
  const BTCAAPL_LOWER_END_MS = Date.UTC(2020, 2, 14); // 14 de marzo de 2020
  const BTCAAPL_UPPER_END_MS = Date.UTC(2021, 2, 13); // 13 de marzo de 2021
  function nearestPointAt(ms){
    let best = allPoints[0], bestDiff = Infinity;
    for(const p of allPoints){
      const diff = Math.abs(p.t - ms);
      if(diff < bestDiff){ bestDiff = diff; best = p; }
    }
    return best;
  }
  // una sola recta, con los dos puntos ya resueltos en espacio (t, log-ratio) - dibuja desde el
  // primero hasta HOY, extendiendo la misma ecuación (nunca se dobla)
  function straightLineHtml(first, second, color){
    if(second.x === first.x) return '';
    const slope = (second.y - first.y) / (second.x - first.x);
    const lineAt = x => first.y + slope * (x - first.x);
    const fromX = Math.max(startMs, first.x);
    if(fromX > endMs) return '';
    const tx1 = xFor(fromX).toFixed(1), ty1 = yForRatio(Math.pow(10, lineAt(fromX))).toFixed(1);
    const tx2 = xFor(endMs).toFixed(1), ty2 = yForRatio(Math.pow(10, lineAt(endMs))).toFixed(1);
    return `<line x1="${tx1}" y1="${ty1}" x2="${tx2}" y2="${ty2}" stroke="${color}" stroke-width="1.5" stroke-dasharray="7,4"/>`;
  }
  function pointAt(ms){
    const p = nearestPointAt(ms);
    return { x: p.t, y: Math.log10(p.ratio) };
  }
  const trendLineUpperHtml = straightLineHtml(pointAt(BTCAAPL_UPPER_START_MS), pointAt(BTCAAPL_UPPER_END_MS), '#ff2f4f');
  const trendLineLowerHtml = straightLineHtml(pointAt(BTCAAPL_LOWER_START_MS), pointAt(BTCAAPL_LOWER_END_MS), '#22c55e');

  const lastPx = xFor(endMs), lastPyUpper = yForRatio(points[points.length - 1].ratio);
  const todayDateLabel = new Date(endMs).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const todayMarkerHtml = `
    <circle cx="${lastPx.toFixed(1)}" cy="${lastPyUpper.toFixed(1)}" r="5" fill="#9ca3af"/>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${Math.max(lastPyUpper - 14, marginTop - 4).toFixed(1)}" text-anchor="${lastPx > totalW - marginRight - 20 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="700" fill="var(--white)" font-family="'Space Mono',monospace">HOY</text>
  `;
  const startLabel = new Date(startMs).toLocaleDateString('es-ES', { year: 'numeric', timeZone: 'UTC' });
  const xLabelsHtml = `
    <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 10}" text-anchor="start" font-size="${xFontSize}">${startLabel}</text>
    <text x="${Math.min(lastPx, totalW - marginRight - 2).toFixed(1)}" y="${totalH - 10}" text-anchor="${lastPx > totalW - marginRight - 30 ? 'end' : 'middle'}" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${todayDateLabel}</text>
  `;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="fng-chart-svg dv-chart-svg" id="btcaaplChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="Acciones de Apple que equivalen a 1 Bitcoin, con el canal de tendencia 2017-2021, y precio de Bitcoin en escala logarítmica">
        ${chartWatermarkHtml(totalW, totalH)}
        ${yGridUpperHtml}
        ${yGridLowerHtml}
        ${panelLabelHtml}
        <path d="${ratioLine.trim()}" fill="none" stroke="#9ca3af" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        ${trendLineUpperHtml}
        ${trendLineLowerHtml}
        <path d="${btcPriceLine.trim()}" fill="none" stroke="var(--white)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
        ${xLabelsHtml}
        ${todayMarkerHtml}
        <line id="btcaaplHoverLine" x1="0" y1="${upperTop}" x2="0" y2="${lowerTop + lowerH}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
        <circle id="btcaaplHoverDotUpper" r="5" fill="var(--white)" style="display:none"/>
        <circle id="btcaaplHoverDotLower" r="5" fill="var(--white)" style="display:none"/>
        <rect id="btcaaplHoverDateBg" y="${totalH - 22}" height="16" rx="3" fill="#090b16" style="display:none"/>
        <text id="btcaaplHoverDateLabel" class="dv-axis-text" x="0" y="${totalH - 10}" text-anchor="middle" font-size="${xFontSize}" style="display:none"></text>
        <rect id="btcaaplHoverCatcher" x="${marginLeft}" y="${upperTop}" width="${drawW}" height="${lowerTop + lowerH - upperTop}" fill="transparent" style="cursor:crosshair;touch-action:none"/>
      </svg>
      <div id="btcaaplTooltip" style="display:none;position:absolute;pointer-events:none;background:#08080b;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 12px;font-size:13px;white-space:nowrap;transform:translate(-50%,-115%);z-index:5"></div>
    </div>
  `;

  const baSvg = document.getElementById('btcaaplChartSvg');
  dvWireDualPanelHover({
    svg: baSvg, catcherId: 'btcaaplHoverCatcher', lineId: 'btcaaplHoverLine',
    dotUpperId: 'btcaaplHoverDotUpper', dotLowerId: 'btcaaplHoverDotLower',
    dateLabelId: 'btcaaplHoverDateLabel', dateBgId: 'btcaaplHoverDateBg', tooltipId: 'btcaaplTooltip',
    points, startMs, spanMs, marginLeft, marginRight, drawW, totalW, totalH, xFor,
    yForUpperIdx: i => yForRatio(points[i].ratio),
    yForLowerIdx: i => yForPrice(points[i].btcPrice),
    buildRows: i => [
      { color: '#9ca3af', text: fmtShares(points[i].ratio) },
      { color: '#ffffff', text: 'BTC: ' + fmtHalvingPrice(points[i].btcPrice) },
    ],
  });

  legendEl.innerHTML = '<span class="perk-chip"><span class="perk-chip-dot" style="background:#9ca3af"></span>1 BTC en acciones de Apple</span>' +
    '<span class="perk-chip"><span class="perk-chip-dot" style="background:#ff2f4f"></span>Tendencia superior (máximos)</span>' +
    '<span class="perk-chip"><span class="perk-chip-dot" style="background:#22c55e"></span>Tendencia inferior (mínimos)</span>' +
    '<span class="perk-chip"><span class="perk-chip-dot" style="background:#ffffff"></span>Precio de BTC (USD)</span>';

  const allRatios = allPoints.map(p => p.ratio);
  const maxAll = Math.max(...allRatios), minAll = Math.min(...allRatios);
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">1 BTC equivale hoy a</div><div class="r-val">${fmtShares(points[points.length - 1].ratio)}</div></div>
    <div class="res-card"><div class="r-label">Precio de BTC hoy</div><div class="r-val">${fmtHalvingPrice(points[points.length - 1].btcPrice)}</div></div>
    <div class="res-card"><div class="r-label">Máximo histórico</div><div class="r-val">${fmtShares(maxAll)}</div></div>
    <div class="res-card"><div class="r-label">Mínimo histórico</div><div class="r-val">${fmtShares(minAll)}</div></div>
  `;
}
async function loadBtcAaplDetail(){
  try{
    await Promise.all([fetchHalvingHistory(), fetchAaplHistory()]);
    buildBtcAaplRows();
  } catch(err){ /* renderBtcAaplChart muestra el estado de error si no hay datos */ }
  renderBtcAaplChart();
}
let btcaaplLoadedOnce = false;
function ensureBtcAaplLoaded(){ if(!btcaaplLoadedOnce){ btcaaplLoadedOnce = true; loadBtcAaplDetail(); } }
window.addEventListener('resize', () => {
  if(document.querySelector('.indic-panel[data-indic="btcaapl"]').style.display !== 'none') renderBtcAaplChart();
});
document.querySelectorAll('#btcaaplRangeFilter .tf-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    if(btn.classList.contains('active')) return;
    document.querySelectorAll('#btcaaplRangeFilter .tf-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    btcaaplActiveRange = btn.dataset.range;
    btcaaplCustomRange = null;
    renderBtcAaplChart();
  });
});

/* ---- Coinbase Premium Index: diferencia en vivo entre el precio de BTC en Coinbase y en
   Binance, dos APIs públicas de exchanges reales que no necesitan llave ---- */
function fmtUsd2(v){
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
// fmtHalvingPrice no cubre miles de millones (piensa en precio de un solo BTC) — este sí, para
// totales grandes como el valor en USD de todo el Bitcoin en manos corporativas
function fmtUsdBig(v){
  if(v >= 1e12) return '$' + (v / 1e12).toFixed(2) + 'T';
  if(v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if(v >= 1e6) return '$' + (v / 1e6).toFixed(1) + 'M';
  if(v >= 1e3) return '$' + Math.round(v / 1e3) + 'K';
  return '$' + Math.round(v);
}
/* ---- Coinbase Premium Index: gráfico de barras histórico (no un solo número), con
   temporalidades seleccionables. El premium en cada vela es la diferencia porcentual entre el
   cierre en Coinbase y el cierre en Binance para ese mismo momento — se necesita histórico real
   de velas de ambos exchanges, no solo el precio actual ---- */
const CBP_TF = {
  '5m': { ms: 5 * 60 * 1000, binanceInterval: '5m', cbGranularity: 300, bars: 180 },
  '15m': { ms: 15 * 60 * 1000, binanceInterval: '15m', cbGranularity: 900, bars: 180 },
  '1h': { ms: 60 * 60 * 1000, binanceInterval: '1h', cbGranularity: 3600, bars: 180 },
  '4h': { ms: 4 * 60 * 60 * 1000, binanceInterval: '4h', cbGranularity: null, bars: 60 },
  '1d': { ms: 24 * 60 * 60 * 1000, binanceInterval: '1d', cbGranularity: 86400, bars: 180 }
};
let cbpActiveTf = '1h';
let cbpLoadedOnce = false;
function ensureCbpLoaded(){ if(!cbpLoadedOnce){ cbpLoadedOnce = true; loadCoinbasePremium(); } }
async function fetchBinanceKlines(interval, limit){
  const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=${interval}&limit=${limit}`);
  if(!res.ok) throw new Error('binance klines failed');
  const rows = await res.json();
  return rows.map(r => ({ t: r[0], c: parseFloat(r[4]) }));
}
async function fetchCoinbaseCandles(granularitySec, limit){
  const res = await fetch(`https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=${granularitySec}`);
  if(!res.ok) throw new Error('coinbase candles failed');
  const rows = await res.json();
  return rows.map(r => ({ t: r[0] * 1000, c: r[4] })).sort((a, b) => a.t - b.t).slice(-limit);
}
async function loadCbpChartData(tfKey){
  const tf = CBP_TF[tfKey];
  const bnPromise = fetchBinanceKlines(tf.binanceInterval, tf.bars);
  const cbPromise = tf.cbGranularity
    ? fetchCoinbaseCandles(tf.cbGranularity, tf.bars)
    : fetchCoinbaseCandles(3600, tf.bars * 4).then(hourly => {
        const buckets = new Map();
        hourly.forEach(p => {
          const key = Math.floor(p.t / tf.ms) * tf.ms;
          const existing = buckets.get(key);
          if(!existing || p.t > existing.t) buckets.set(key, p);
        });
        return [...buckets.values()];
      });
  const [bnData, cbData] = await Promise.all([bnPromise, cbPromise]);
  const cbByBucket = new Map(cbData.map(p => [Math.floor(p.t / tf.ms) * tf.ms, p.c]));
  const merged = [];
  bnData.forEach(p => {
    const key = Math.floor(p.t / tf.ms) * tf.ms;
    const cbClose = cbByBucket.get(key);
    if(cbClose == null) return;
    merged.push({ t: key, premiumPct: (cbClose - p.c) / p.c * 100, cbClose, bnClose: p.c });
  });
  return merged;
}
// último "data" dibujado - para poder redibujar desde fuera (ej. al redimensionar el widget en
// Mi Arrecife) sin tener que volver a pedirle los datos a loadCbpChartData()
let arrecifeCbpLastData = null;
function renderCbpChart(data){
  arrecifeCbpLastData = data;
  const wrap = document.getElementById('cbpChartWrap');
  const statsEl = document.getElementById('cbpStats');
  // totalH bajado de 420/480 a 360/420 (mismo ajuste que RSI Mensual/STH-MVRV/Epoch P&L/
  // BTC-AAPL). Dentro de Mi Arrecife el alto real del widget manda igual que en cualquier otro
  // gráfico; el retry reutiliza el mismo "data" ya recibido, sin pedirlo de nuevo.
  const arrecifeChartBoxCbp = arrecifeChartBox(wrap, 1100, 420, 420, 360);
  const isMobileChart = arrecifeChartBoxCbp.isMobileChart;
  const totalW = arrecifeChartBoxCbp.totalW, totalH = arrecifeChartBoxCbp.totalH;
  if(arrecifeChartBoxCbp.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderCbpChart(data)));
  const yFontSize = isMobileChart ? 9 : 11, xFontSize = isMobileChart ? 10 : 12;
  const marginLeft = isMobileChart ? 46 : 58, marginRight = isMobileChart ? 8 : 14;
  const marginTop = 14, marginBottom = isMobileChart ? 26 : 30;
  const panelGap = 20;
  const drawW = totalW - marginLeft - marginRight;
  const drawHTotal = totalH - marginTop - marginBottom - panelGap;
  // arriba el precio de BTC (para ver el mismo momento en el tiempo que cada barra de abajo),
  // abajo el premium — mismo reparto 63/37 que ya usa RSI Mensual para precio+indicador
  const priceH = Math.round(drawHTotal * 0.63);
  const premiumH = drawHTotal - priceH;
  const priceTop = marginTop, priceBottom = marginTop + priceH;
  const premiumTop = priceBottom + panelGap, premiumBottom = premiumTop + premiumH;
  const dividerY = priceBottom + panelGap / 2;

  const n = data.length;
  const barGap = isMobileChart ? 1 : 2;
  const barW = Math.max(1, drawW / n - barGap);
  const xFor = i => marginLeft + (i * drawW) / n + barGap / 2;
  const xForCenter = i => xFor(i) + barW / 2;

  // precio de BTC: se usa el cierre de Binance que ya se trajo para calcular el premium de cada
  // barra (mismo instante exacto, sin pedir otro historico aparte) — escala LOGARITMICA, la misma
  // que ya usan Halving/RSI Mensual, para que la linea nunca se vea "rara" sin importar el rango
  const prices = data.map(d => d.bnClose);
  const minPrice = Math.min(...prices), maxPrice = Math.max(...prices);
  const logMin = Math.log10(minPrice), logMax = Math.log10(maxPrice);
  const logRange = (logMax - logMin) || 1;
  const yForPrice = p => priceBottom - ((Math.log10(p) - logMin) / logRange) * priceH;
  let priceYTicks = niceLogTicks(minPrice, maxPrice).filter(t => {
    const y = yForPrice(t);
    return y > priceTop - 0.5 && y < priceBottom + 0.5;
  });
  // el rango de Coinbase Premium suele ser de solo minutos/horas — demasiado angosto para que
  // caiga alguna marca fija de niceLogTicks (pensada para años/décadas); si no dejó ninguna
  // marca usable, se usan marcas "redondas" repartidas dentro del rango real visible
  if(priceYTicks.length < 2) priceYTicks = niceLinearTicks(minPrice, maxPrice);
  // fmtHalvingPrice redondea al millar más cercano — perfecto para años de historial, pero en un
  // rango angosto (minutos/horas) varias marcas distintas terminan mostrando el mismo texto
  // redondeado (ej. "$81K" repetido). Se calcula la precisión real a partir de la separación entre
  // marcas: si esa separación ya es de miles, fmtHalvingPrice sigue sirviendo igual que siempre
  const tickStep = priceYTicks.length > 1 ? Math.abs(priceYTicks[1] - priceYTicks[0]) : 0;
  const fmtCbpPriceTick = v => {
    if(tickStep === 0 || tickStep >= 1000) return fmtHalvingPrice(v);
    if(tickStep >= 1) return '$' + Math.round(v).toLocaleString('en-US');
    return '$' + v.toFixed(2);
  };
  const priceGridHtml = priceYTicks.map(t => `
    <line class="dv-grid-line" x1="${marginLeft}" y1="${yForPrice(t).toFixed(1)}" x2="${totalW - marginRight}" y2="${yForPrice(t).toFixed(1)}"/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yForPrice(t) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${fmtCbpPriceTick(t)}</text>
  `).join('');
  let priceLine = '';
  data.forEach((d, i) => { priceLine += `${i === 0 ? 'M' : 'L'}${xForCenter(i).toFixed(1)},${yForPrice(d.bnClose).toFixed(1)} `; });
  // relleno de área bajo el precio al ~4% de opacidad, mismo recurso de los demás gráficos ya tratados
  const priceAreaD = dvAreaPathD(priceLine, xForCenter(0), xForCenter(n - 1), priceBottom);

  const maxAbs = Math.max(...data.map(d => Math.abs(d.premiumPct)), 0.02) * 1.2;
  const yFor = v => premiumTop + premiumH / 2 - (v / maxAbs) * (premiumH / 2);
  const zeroY = yFor(0);

  const barsHtml = data.map((d, i) => {
    const y = yFor(d.premiumPct);
    const top = Math.min(y, zeroY);
    const h = Math.max(Math.abs(zeroY - y), 0.5);
    const color = d.premiumPct >= 0 ? '#2ecc71' : '#ff2f4f';
    return `<rect x="${xFor(i).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${color}"/>`;
  }).join('');

  const yTickVals = [-maxAbs, -maxAbs / 2, 0, maxAbs / 2, maxAbs];
  const yGridHtml = yTickVals.map(v => `
    <line ${v === 0 ? '' : 'class="dv-grid-line"'} x1="${marginLeft}" y1="${yFor(v).toFixed(1)}" x2="${totalW - marginRight}" y2="${yFor(v).toFixed(1)}" ${v === 0 ? 'stroke="color-mix(in srgb, var(--white) 18%, transparent)" stroke-width="1"' : ''}/>
    <text class="dv-axis-text" x="${marginLeft - 8}" y="${(yFor(v) + 4).toFixed(1)}" text-anchor="end" font-size="${yFontSize}">${v.toFixed(2)}%</text>
  `).join('');

  const dateFmt = ms => {
    const d = new Date(ms);
    if(cbpActiveTf === '1d') return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    return d.toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };
  const ariaLabel = `Precio de Bitcoin y Coinbase Premium, premium actual ${data[n - 1].premiumPct.toFixed(3)}%`;

  wrap.innerHTML = `
    <div style="position:relative">
      <svg class="dv-chart-svg" id="cbpChartSvg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="${ariaLabel}">
        ${chartWatermarkHtml(totalW, totalH)}
        ${priceGridHtml}
        <path d="${priceAreaD}" fill="var(--white)" fill-opacity=".04" stroke="none"/>
        <path d="${priceLine.trim()}" fill="none" stroke="var(--white)" stroke-width="${isMobileChart ? 1.2 : 1.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <line class="dv-grid-line" x1="${marginLeft}" y1="${dividerY.toFixed(1)}" x2="${totalW - marginRight}" y2="${dividerY.toFixed(1)}"/>
        ${yGridHtml}
        ${barsHtml}
        <text class="dv-axis-text" x="${marginLeft}" y="${totalH - 8}" text-anchor="start" font-size="${xFontSize}">${dateFmt(data[0].t)}</text>
        <text x="${totalW - marginRight}" y="${totalH - 8}" text-anchor="end" font-size="${xFontSize}" font-weight="500" fill="var(--white)" font-family="'Space Mono',monospace">${dateFmt(data[n - 1].t)}</text>
        <rect id="cbpHoverCatcher" x="${marginLeft}" y="0" width="${drawW}" height="${totalH}" fill="transparent" style="touch-action:none"/>
        <line id="cbpHoverLine" x1="0" y1="${priceTop}" x2="0" y2="${premiumBottom}" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>
      </svg>
      <div id="cbpTooltip" style="display:none;position:absolute;pointer-events:none;background:#0d0f1a;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 11px;font-size:12px;line-height:1.5;white-space:nowrap;z-index:5;box-shadow:0 8px 20px -8px rgba(0,0,0,.6)"></div>
    </div>
  `;
  wrap.style.display = 'block';

  wireBarChartHover({
    svg: document.getElementById('cbpChartSvg'), catcherId: 'cbpHoverCatcher', lineId: 'cbpHoverLine',
    tooltipId: 'cbpTooltip', marginLeft, drawW, totalW, n, xFor, barW,
    buildContent: i => {
      const d = data[i];
      const sign = d.premiumPct >= 0 ? '+' : '';
      const color = d.premiumPct >= 0 ? '#2ecc71' : '#ff2f4f';
      return {
        dateLabel: dateFmt(d.t),
        rows: [
          { color: '#ffffff', text: '₿ ' + fmtUsd2(d.bnClose) },
          { color, text: sign + d.premiumPct.toFixed(3) + '% · ' + fmtUsd2(d.cbClose) + ' vs ' + fmtUsd2(d.bnClose) },
        ],
      };
    }
  });

  const latest = data[n - 1];
  const sign = latest.premiumPct >= 0 ? '+' : '';
  statsEl.innerHTML = `
    <div class="res-card"><div class="r-label">Último premium</div><div class="r-val" style="color:${latest.premiumPct >= 0 ? '#2ecc71' : '#ff2f4f'}">${sign}${latest.premiumPct.toFixed(3)}%</div></div>
    <div class="res-card"><div class="r-label">Precio en Coinbase</div><div class="r-val">${fmtUsd2(latest.cbClose)}</div></div>
    <div class="res-card"><div class="r-label">Precio en Binance</div><div class="r-val">${fmtUsd2(latest.bnClose)}</div></div>
  `;
  statsEl.style.display = '';
}
async function loadCoinbasePremium(silent){
  const loadingEl = document.getElementById('cbpLoading');
  const errorEl = document.getElementById('cbpError');
  const wrap = document.getElementById('cbpChartWrap');
  const statsEl = document.getElementById('cbpStats');
  const btn = document.getElementById('cbpRefreshBtn');
  if(btn) btn.disabled = true;
  // en modo silencioso (auto-refresco de fondo) no se muestra el estado de carga ni se oculta el
  // gráfico ya dibujado — solo se reemplaza cuando el dato nuevo esté listo, para no interrumpir
  // a alguien que esté mirando o pasando el mouse por el gráfico
  if(!silent){
    loadingEl.style.display = 'flex';
    errorEl.style.display = 'none';
    wrap.style.display = 'none';
    statsEl.style.display = 'none';
  }
  try{
    const data = await loadCbpChartData(cbpActiveTf);
    if(!data || data.length < 5) throw new Error('sin datos suficientes');
    loadingEl.style.display = 'none';
    renderCbpChart(data);
    document.getElementById('cbpUpdatedAt').textContent = 'Actualizado ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch(err){
    if(!silent){
      loadingEl.style.display = 'none';
      wrap.style.display = 'none';
      statsEl.style.display = 'none';
      errorEl.style.display = 'flex';
    }
  }
  if(btn) btn.disabled = false;
}
document.querySelectorAll('#cbpTfRow .tf-pill').forEach(b => {
  b.addEventListener('click', () => {
    if(b.classList.contains('active')) return;
    document.querySelectorAll('#cbpTfRow .tf-pill').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    cbpActiveTf = b.dataset.tf;
    loadCoinbasePremium();
    startIndicAutoRefresh(() => loadCoinbasePremium(true), CBP_TF[cbpActiveTf].ms);
  });
});
// se carga solo la primera vez que se abre esta herramienta (ver ensureCbpLoaded, llamado desde
// jumpToIndicator y desde el click de las sub-pestañas) — no en cada carga de la página completa,
// para no consumir la API de Binance/Coinbase de visitantes que nunca abren esta herramienta. De
// ahí en adelante se actualiza sola según la temporalidad activa (cada 15 min si eliges "15m",
// etc.) mientras esta herramienta siga abierta — ver startIndicAutoRefresh en showIndicPanel
document.getElementById('cbpRefreshBtn').addEventListener('click', () => loadCoinbasePremium());

/* ---- Ratio Largo/Corto: 3 filas reales por exchange (minoristas, cuentas whale, posiciones
   whale) desde las APIs públicas de Binance/Bybit Futuros — sin key, sin backend propio.
   OKX se intentó primero, pero su API pública bloquea CORS para cualquier sitio que la llame
   desde el navegador (confirmado en consola: "No 'Access-Control-Allow-Origin' header") — sin
   backend propio no hay forma de sortear eso, así que se quitó en vez de dejar una tarjeta que
   siempre va a decir "no disponible". Cada fuente se pide por separado (Promise.allSettled)
   para que si una falla la otra siga mostrando su dato real; nunca se inventa un número para
   tapar el hueco, esa fila queda como "no disponible". Bybit no publica públicamente el
   desglose whale-accounts/whale-positions, así que esas dos filas siempre quedan así para ese
   exchange (no es un error de carga). */
const LS_TF = {
  '1h': { ms: 60 * 60 * 1000, binance: '1h', bybit: '1h' },
  '4h': { ms: 4 * 60 * 60 * 1000, binance: '4h', bybit: '4h' },
  '1d': { ms: 24 * 60 * 60 * 1000, binance: '1d', bybit: '1d' },
};
let lsActiveTf = '1h';
let lsLoadedOnce = false;
function ensureLongShortLoaded(){ if(!lsLoadedOnce){ lsLoadedOnce = true; loadLongShort(); loadLsVolume(); } }

/* ===== INTERÉS ABIERTO EN OPCIONES (Deribit) =====
   API pública de Deribit (sin llave, permite llamadas directas desde el navegador — confirmado
   con el usuario antes de construir esto). get_book_summary_by_currency da, por cada instrumento
   de opción vivo, su interés abierto actual; el nombre del instrumento (ej. "BTC-25JUN27-108000-C")
   ya trae strike, vencimiento y tipo (Call/Put) codificados, así que no hace falta pedir nada más */
let optionsOiActiveCcy = 'BTC';
let optionsOiRawByCcy = {};
let optionsOiActiveExpiry = 'all';
let optionsOiLoadedOnce = false;
let optionsOiShowCalls = true, optionsOiShowPuts = true; // clic en la leyenda oculta/muestra cada serie, igual que Deribit
const OPTIONS_OI_MONTHS = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
function optionsOiParseInstrument(name){
  const parts = name.split('-');
  if(parts.length !== 4) return null;
  const strike = Number(parts[2]);
  if(!isFinite(strike)) return null;
  const m = parts[1].match(/^(\d{1,2})([A-Z]{3})(\d{2})$/);
  if(!m) return null;
  const month = OPTIONS_OI_MONTHS[m[2]];
  if(month == null) return null;
  const expiryDate = Date.UTC(2000 + Number(m[3]), month, Number(m[1]), 8, 0, 0);
  return { strike, expiryKey: parts[1], expiryDate, type: parts[3] === 'C' ? 'call' : 'put' };
}
async function fetchOptionsOiData(ccy){
  const res = await fetch('https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=' + ccy + '&kind=option');
  if(!res.ok) throw new Error('deribit http ' + res.status);
  const json = await res.json();
  const rows = [];
  let underlyingPrice = null;
  (json.result || []).forEach(r => {
    const info = optionsOiParseInstrument(r.instrument_name);
    if(!info) return;
    if(r.underlying_price) underlyingPrice = r.underlying_price;
    rows.push({ strike: info.strike, expiryKey: info.expiryKey, expiryDate: info.expiryDate, type: info.type, oi: Number(r.open_interest) || 0 });
  });
  return { rows, underlyingPrice };
}
function optionsOiFmtExpiry(ms){
  return new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}
function optionsOiFmtUsd(v){
  if(v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if(v >= 1e6) return '$' + (v / 1e6).toFixed(2) + 'M';
  if(v >= 1e3) return '$' + (v / 1e3).toFixed(1) + 'K';
  return '$' + v.toFixed(0);
}
function optionsOiFmtNum(v){ return v.toLocaleString('en-US', { maximumFractionDigits: 1 }); }
function optionsOiFmtPrice(v){ return '$' + Math.round(v).toLocaleString('en-US'); }
function renderOptionsOiExpirySelect(rows){
  const sel = document.getElementById('optionsoiExpirySelect');
  const uniq = new Map();
  rows.forEach(r => { if(!uniq.has(r.expiryKey)) uniq.set(r.expiryKey, r.expiryDate); });
  const sorted = [...uniq.entries()].sort((a, b) => a[1] - b[1]);
  sel.innerHTML = '<option value="all">Todas las expiraciones</option>' +
    sorted.map(([key, date]) => '<option value="' + key + '">' + optionsOiFmtExpiry(date) + '</option>').join('');
  sel.value = sorted.some(([key]) => key === optionsOiActiveExpiry) ? optionsOiActiveExpiry : 'all';
  optionsOiActiveExpiry = sel.value;
}
// "Máximo Dolor" (Max Pain): para cada strike candidato, si el precio de liquidación fuera ese
// strike, cuánto tendrían que pagar en total quienes vendieron opciones (valor intrínseco de todos
// los Calls con strike por debajo + todos los Puts con strike por encima, multiplicado por su
// interés abierto). El strike donde esa cuenta total es MÍNIMA es el "Máximo Dolor": el precio
// donde más opciones terminan sin valor y más vendedores salen ganando — se calcula 100% con los
// mismos datos de strike+OI que ya se piden, sin necesitar nada adicional de Deribit
function computeOptionsOiMaxPain(strikes, byStrike){
  const curve = strikes.map(candidate => {
    let totalValue = 0;
    strikes.forEach(k => {
      const d = byStrike.get(k);
      if(candidate > k) totalValue += (candidate - k) * d.calls;
      if(candidate < k) totalValue += (k - candidate) * d.puts;
    });
    return { strike: candidate, value: totalValue };
  });
  let minPoint = curve[0];
  curve.forEach(p => { if(p.value < minPoint.value) minPoint = p; });
  return { curve, maxPainStrike: minPoint.strike };
}
function renderOptionsOiChart(){
  const data = optionsOiRawByCcy[optionsOiActiveCcy];
  const loadingEl = document.getElementById('optionsoiLoading');
  const errorEl = document.getElementById('optionsoiError');
  const wrap = document.getElementById('optionsoiChartWrap');
  const legendEl = document.getElementById('optionsoiLegend');
  const statsEl = document.getElementById('optionsoiStats');
  if(!data) return;
  const filtered = optionsOiActiveExpiry === 'all' ? data.rows : data.rows.filter(r => r.expiryKey === optionsOiActiveExpiry);
  const byStrike = new Map();
  filtered.forEach(r => {
    if(!byStrike.has(r.strike)) byStrike.set(r.strike, { calls: 0, puts: 0 });
    byStrike.get(r.strike)[r.type === 'call' ? 'calls' : 'puts'] += r.oi;
  });
  const strikes = [...byStrike.keys()].filter(s => byStrike.get(s).calls > 0 || byStrike.get(s).puts > 0).sort((a, b) => a - b);
  if(strikes.length === 0){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    document.getElementById('optionsoiErrorDetail').textContent = 'No hay interés abierto para ese filtro.';
    wrap.style.display = 'none';
    legendEl.style.display = 'none';
    statsEl.style.display = 'none';
    return;
  }
  loadingEl.style.display = 'none';
  errorEl.style.display = 'none';
  wrap.style.display = 'block';
  legendEl.style.display = 'flex';
  statsEl.style.display = '';

  const n = strikes.length;
  // el SVG escala siempre al ancho de la tarjeta (igual que el resto de los gráficos del sitio,
  // y que la propia app de Deribit en celular) - con muchos strikes las barras y el espaciado de
  // etiquetas simplemente se achican, en vez de forzar un scroll horizontal
  // marginRight un poco más ancho que antes (36/58 → 48/66): con interés abierto notional grande
  // (ej. "$120.00M") la etiqueta del eje de Máximo Dolor se salía por el borde derecho, encontrado
  // con Playwright/getBBox
  const arrecifeChartBoxOptionsOi = arrecifeChartBox(wrap, 1100, 340 + 26 + 76, 420, 220 + 26 + 56);
  const isMobileChart = arrecifeChartBoxOptionsOi.isMobileChart;
  if(arrecifeChartBoxOptionsOi.needsRetry) requestAnimationFrame(() => requestAnimationFrame(() => renderOptionsOiChart()));
  const marginLeft = isMobileChart ? 40 : 58, marginRight = isMobileChart ? 58 : 66, marginTop = 26, marginBottom = isMobileChart ? 56 : 76;
  const totalW = arrecifeChartBoxOptionsOi.totalW;
  const drawW = totalW - marginLeft - marginRight;
  const barGroupW = drawW / n;
  const totalH = arrecifeChartBoxOptionsOi.totalH;
  const drawH = totalH - marginTop - marginBottom;

  const maxOi = Math.max(...strikes.map(s => {
    const d = byStrike.get(s);
    let m = 0;
    if(optionsOiShowCalls) m = Math.max(m, d.calls);
    if(optionsOiShowPuts) m = Math.max(m, d.puts);
    return m;
  }), 1);
  let yTicks = niceLinearTicks(0, maxOi * 1.15);
  if(yTicks.length < 2) yTicks = [0, maxOi];
  const topTick = yTicks[yTicks.length - 1] || maxOi;
  const yFor = v => marginTop + drawH - (v / topTick) * drawH;

  const { curve: maxPainCurve, maxPainStrike } = computeOptionsOiMaxPain(strikes, byStrike);
  const maxPainVal = Math.max(...maxPainCurve.map(p => p.value), 1);
  let yTicks2 = niceLinearTicks(0, maxPainVal * 1.15);
  if(yTicks2.length < 2) yTicks2 = [0, maxPainVal];
  const topTick2 = yTicks2[yTicks2.length - 1] || maxPainVal;
  const yFor2 = v => marginTop + drawH - (v / topTick2) * drawH;

  const xForCenter = i => marginLeft + i * barGroupW + barGroupW / 2;

  const yGridHtml = yTicks.map(t => '' +
    '<line class="dv-grid-line" x1="' + marginLeft + '" y1="' + yFor(t).toFixed(1) + '" x2="' + (totalW - marginRight) + '" y2="' + yFor(t).toFixed(1) + '"/>' +
    '<text class="dv-axis-text" x="' + (marginLeft - 8) + '" y="' + (yFor(t) + 4).toFixed(1) + '" text-anchor="end" font-size="' + (isMobileChart ? 9 : 11) + '">' + optionsOiFmtNum(t) + '</text>'
  ).join('');
  const yTicks2Html = yTicks2.map(t => '' +
    '<text x="' + (totalW - marginRight + 8) + '" y="' + (yFor2(t) + 4).toFixed(1) + '" text-anchor="start" font-size="' + (isMobileChart ? 9 : 11) + '" font-weight="700" fill="#ff8095" font-family="\'Space Mono\',monospace">' + optionsOiFmtUsd(t) + '</text>'
  ).join('');

  const barPairW = barGroupW * 0.7;
  const singleBarW = barPairW / 2;
  const baseY = marginTop + drawH;
  const barsHtml = strikes.map((s, i) => {
    const groupX = marginLeft + i * barGroupW + (barGroupW - barPairW) / 2;
    const d = byStrike.get(s);
    const callsY = yFor(d.calls), putsY = yFor(d.puts);
    let html = '';
    if(optionsOiShowCalls) html += '<rect x="' + groupX.toFixed(1) + '" y="' + callsY.toFixed(1) + '" width="' + singleBarW.toFixed(1) + '" height="' + Math.max(0, baseY - callsY).toFixed(1) + '" fill="#3b82f6"/>';
    if(optionsOiShowPuts) html += '<rect x="' + (groupX + singleBarW).toFixed(1) + '" y="' + putsY.toFixed(1) + '" width="' + singleBarW.toFixed(1) + '" height="' + Math.max(0, baseY - putsY).toFixed(1) + '" fill="#f0b23d"/>';
    return html;
  }).join('');

  // con muchos strikes, un texto rotado debajo de CADA barra se encima y queda ilegible — se
  // muestra solo 1 de cada N, calculado para que las etiquetas visibles queden separadas por al
  // menos ~42px (suficiente para que el texto rotado -45° no se pise con el de al lado)
  const labelStep = Math.max(1, Math.ceil(42 / barGroupW));
  const xLabelsHtml = strikes.map((s, i) => {
    if(i % labelStep !== 0 && i !== strikes.length - 1) return '';
    const x = xForCenter(i);
    const y = baseY + 14;
    return '<text x="' + x.toFixed(1) + '" y="' + y + '" text-anchor="end" font-size="' + (isMobileChart ? 9.5 : 10) + '" fill="#8b90a8" font-family="\'Space Mono\',monospace" transform="rotate(-45 ' + x.toFixed(1) + ' ' + y + ')">' + optionsOiFmtNum(s) + '</text>';
  }).join('');

  let maxPainPath = '';
  maxPainCurve.forEach((p, i) => { maxPainPath += (i === 0 ? 'M' : 'L') + xForCenter(i).toFixed(1) + ',' + yFor2(p.value).toFixed(1) + ' '; });
  const maxPainDotsHtml = maxPainCurve.map((p, i) => '<circle cx="' + xForCenter(i).toFixed(1) + '" cy="' + yFor2(p.value).toFixed(1) + '" r="2.4" fill="#ff2f4f"/>').join('');
  const maxPainIdx = strikes.indexOf(maxPainStrike);
  const maxPainX = xForCenter(maxPainIdx);
  const maxPainMarkerHtml = '' +
    '<line x1="' + maxPainX.toFixed(1) + '" y1="' + marginTop + '" x2="' + maxPainX.toFixed(1) + '" y2="' + baseY.toFixed(1) + '" stroke="#ff2f4f" stroke-width="1.3" stroke-dasharray="4,3"/>' +
    '<text x="' + maxPainX.toFixed(1) + '" y="' + (marginTop - 10) + '" text-anchor="middle" font-size="' + (isMobileChart ? 9 : 10.5) + '" font-weight="700" fill="#ff2f4f" font-family="\'Space Grotesk\',sans-serif">Máximo Dolor: ' + optionsOiFmtPrice(maxPainStrike) + '</text>';

  const ariaLabel = 'Interés abierto en opciones por precio de ejercicio, con la curva de Máximo Dolor, precio de máximo dolor ' + optionsOiFmtPrice(maxPainStrike);

  wrap.innerHTML = '<div style="position:relative">' +
    '<svg class="dv-chart-svg" id="optionsoiChartSvg" viewBox="0 0 ' + totalW + ' ' + totalH + '" width="' + totalW + '" height="' + totalH + '" style="width:100%;height:auto;display:block" tabindex="0" role="img" aria-label="' + ariaLabel + '">' +
    chartWatermarkHtml(totalW, totalH) +
    yGridHtml + yTicks2Html +
    '<line class="dv-grid-line" x1="' + marginLeft + '" y1="' + baseY.toFixed(1) + '" x2="' + (totalW - marginRight) + '" y2="' + baseY.toFixed(1) + '"/>' +
    barsHtml + xLabelsHtml +
    '<path d="' + maxPainPath.trim() + '" fill="none" stroke="#ff2f4f" stroke-width="' + (isMobileChart ? 1.2 : 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
    maxPainDotsHtml + maxPainMarkerHtml +
    '<line id="optionsoiHoverLine" x1="0" y1="' + marginTop + '" x2="0" y2="' + baseY.toFixed(1) + '" stroke="color-mix(in srgb, var(--white) 30%, transparent)" stroke-width="1" style="display:none"/>' +
    '<rect id="optionsoiHoverCatcher" x="' + marginLeft + '" y="0" width="' + drawW + '" height="' + totalH + '" fill="transparent" style="touch-action:none"/>' +
    '</svg>' +
    '<div id="optionsoiTooltip" style="display:none;position:absolute;pointer-events:none;background:#0d0f1a;border:1px solid color-mix(in srgb, var(--accent) 30%, transparent);border-radius:8px;padding:8px 11px;font-size:12px;line-height:1.5;white-space:nowrap;z-index:5;box-shadow:0 8px 20px -8px rgba(0,0,0,.6)"></div>' +
    '</div>';

  wireBarChartHover({
    svg: document.getElementById('optionsoiChartSvg'), catcherId: 'optionsoiHoverCatcher', lineId: 'optionsoiHoverLine',
    tooltipId: 'optionsoiTooltip', marginLeft, drawW, totalW, n, xFor: i => xForCenter(i), barW: 0,
    buildContent: i => {
      const s = strikes[i];
      const d = byStrike.get(s);
      const notionalCalls = d.calls * (data.underlyingPrice || 0);
      const notionalPuts = d.puts * (data.underlyingPrice || 0);
      return {
        dateLabel: 'Precio de Ejercicio: ' + optionsOiFmtPrice(s),
        rows: [
          { color: '#3b82f6', text: 'Compras: ' + optionsOiFmtNum(d.calls) + ' · ' + optionsOiFmtUsd(notionalCalls) },
          { color: '#f0b23d', text: 'Ventas: ' + optionsOiFmtNum(d.puts) + ' · ' + optionsOiFmtUsd(notionalPuts) },
          { color: '#ff2f4f', text: 'Valor Intrínseco: ' + optionsOiFmtUsd(maxPainCurve[i].value) },
        ],
      };
    }
  });

  const totalCalls = filtered.filter(r => r.type === 'call').reduce((a, r) => a + r.oi, 0);
  const totalPuts = filtered.filter(r => r.type === 'put').reduce((a, r) => a + r.oi, 0);
  const totalOi = totalCalls + totalPuts;
  const ratio = totalCalls > 0 ? totalPuts / totalCalls : 0;
  const notional = totalOi * (data.underlyingPrice || 0);
  statsEl.innerHTML = '' +
    '<div class="res-card"><div class="r-label">Interés Abierto Calls</div><div class="r-val">' + optionsOiFmtNum(totalCalls) + '</div></div>' +
    '<div class="res-card"><div class="r-label">Interés Abierto Puts</div><div class="r-val">' + optionsOiFmtNum(totalPuts) + '</div></div>' +
    '<div class="res-card"><div class="r-label">Interés Abierto Total</div><div class="r-val">' + optionsOiFmtNum(totalOi) + '</div></div>' +
    '<div class="res-card"><div class="r-label">Ratio Put/Call</div><div class="r-val">' + ratio.toFixed(2) + '</div></div>' +
    '<div class="res-card"><div class="r-label">Valor Nominal</div><div class="r-val">' + optionsOiFmtUsd(notional) + '</div></div>' +
    '<div class="res-card"><div class="r-label">Precio de Máximo Dolor</div><div class="r-val" style="color:#ff2f4f">' + optionsOiFmtPrice(maxPainStrike) + '</div></div>';
}
async function loadOptionsOi(ccy){
  const loadingEl = document.getElementById('optionsoiLoading');
  const errorEl = document.getElementById('optionsoiError');
  const wrap = document.getElementById('optionsoiChartWrap');
  loadingEl.style.display = 'flex';
  errorEl.style.display = 'none';
  wrap.style.display = 'none';
  try{
    const data = await fetchOptionsOiData(ccy);
    optionsOiRawByCcy[ccy] = data;
    optionsOiActiveExpiry = 'all';
    renderOptionsOiExpirySelect(data.rows);
    renderOptionsOiChart();
  } catch(err){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    document.getElementById('optionsoiErrorDetail').textContent = String((err && err.message) || err);
  }
}
function ensureOptionsOiLoaded(){
  if(optionsOiLoadedOnce) return;
  optionsOiLoadedOnce = true;
  loadOptionsOi(optionsOiActiveCcy);
  document.querySelectorAll('#optionsoiCurrencyRow .tf-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#optionsoiCurrencyRow .tf-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      optionsOiActiveCcy = btn.dataset.ccy;
      if(optionsOiRawByCcy[optionsOiActiveCcy]){
        optionsOiActiveExpiry = 'all';
        renderOptionsOiExpirySelect(optionsOiRawByCcy[optionsOiActiveCcy].rows);
        renderOptionsOiChart();
      } else {
        loadOptionsOi(optionsOiActiveCcy);
      }
    });
  });
  document.getElementById('optionsoiExpirySelect').addEventListener('change', (e) => {
    optionsOiActiveExpiry = e.target.value;
    renderOptionsOiChart();
  });
  document.getElementById('optionsoiToggleCalls').addEventListener('click', () => {
    optionsOiShowCalls = !optionsOiShowCalls;
    if(!optionsOiShowCalls && !optionsOiShowPuts) optionsOiShowPuts = true; // nunca las dos apagadas a la vez
    syncOptionsOiLegendState();
    renderOptionsOiChart();
  });
  document.getElementById('optionsoiTogglePuts').addEventListener('click', () => {
    optionsOiShowPuts = !optionsOiShowPuts;
    if(!optionsOiShowCalls && !optionsOiShowPuts) optionsOiShowCalls = true;
    syncOptionsOiLegendState();
    renderOptionsOiChart();
  });
  syncOptionsOiLegendState();
}
function syncOptionsOiLegendState(){
  document.getElementById('optionsoiToggleCalls').classList.toggle('off', !optionsOiShowCalls);
  document.getElementById('optionsoiTogglePuts').classList.toggle('off', !optionsOiShowPuts);
}

/* ---- Radar de Deslistados: lee exchange_delistings (llenada por los robots de
   scripts/delistings/*.py, un cron por hora) y muestra los avisos de deslistado "upcoming"
   como una lista filtrable por exchange, con cuenta regresiva en vivo. El filtro de "upcoming"
   se calcula AQUI contra la hora real del navegador (no se confia en la columna status de la
   tabla, que solo se recalcula una vez por hora en el robot y puede quedar desactualizada
   hasta por 1 hora). */
const DELIST_EXCHANGES = [
  { id: 'bitunix',  label: 'Bitunix',  color: '#ff5c3d' },
  { id: 'bingx',    label: 'BingX',    color: '#2f6bff' },
  { id: 'okx',      label: 'OKX',      color: '#b9bdc7' },
  { id: 'bitget',   label: 'Bitget',   color: '#00d4b5' },
  { id: 'kucoin',   label: 'KuCoin',   color: '#2ecc71' },
  { id: 'bybit',    label: 'Bybit',    color: '#f7a600' },
  { id: 'binance',  label: 'Binance',  color: '#f0b90b' },
  { id: 'gate',     label: 'Gate',     color: '#e63946' },
  { id: 'mexc',     label: 'MEXC',     color: '#4d7cfe' },
  { id: 'kraken',   label: 'Kraken',   color: '#a970ff' },
  { id: 'lbank',    label: 'LBank',    color: '#00b4d8' },
  { id: 'pionex',   label: 'Pionex',   color: '#8338ec' },
  { id: 'coinw',    label: 'CoinW',    color: '#06d6a0' },
  { id: 'weex',     label: 'Weex',     color: '#ff6b6b' },
  { id: 'blofin',   label: 'Blofin',   color: '#9b5de5' },
];
const DELIST_EX_BY_ID = Object.fromEntries(DELIST_EXCHANGES.map(e => [e.id, e]));

// etiqueta de texto (no emoji) para que no haya que "aprenderse" un icono - mismo estilo de
// pildora que ya se usa para el exchange, pero con su propio color por clase de activo
const ASSET_CLASS_LABELS = { crypto: 'Cripto', stock: 'Acción', index: 'Índice', commodity: 'Commodity' };
const ASSET_CLASS_COLORS = { crypto: '#f0b90b', stock: '#2ecc71', index: '#5b8def', commodity: '#e8a33d' };

let delistRadarLoadedOnce = false;
let delistRadarUpcoming = [];          // filas con delist_at futuro, ascendente
let delistRadarHistory = null;         // filas con delist_at pasado, descendente — null hasta pedir la pestaña (lazy)
let delistRadarHistoryLoading = false;
let delistRadarActiveExchanges = null; // Set<string> — null hasta el primer load (ahi se llena con "todos los que trajeron datos")
let delistRadarTab = 'upcoming';       // 'upcoming' | 'history'
let delistRadarAssetClass = 'all';     // 'all' | 'crypto' | 'stock' | 'index' | 'commodity'
let delistRadarBlockedExchanges = new Set(); // exchanges cuyo scraper no se pudo revisar en la ultima corrida (no es "sin datos")
let delistRadarSearch = '';            // texto de busqueda (moneda/par), en minusculas

const DELIST_PER_EX_LIMIT = 300; // tope por EXCHANGE (no global) - asi ningun exchange se queda afuera por el volumen de otro

function formatDelistCountdown(targetDate){
  const ms = targetDate.getTime() - Date.now();
  if(ms <= 0) return 'Ya pasó';
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if(days > 0) return days + 'd ' + String(hours).padStart(2, '0') + 'h ' + String(mins).padStart(2, '0') + 'm';
  if(hours > 0) return String(hours).padStart(2, '0') + 'h ' + String(mins).padStart(2, '0') + 'm ' + String(secs).padStart(2, '0') + 's';
  return String(mins).padStart(2, '0') + 'm ' + String(secs).padStart(2, '0') + 's';
}

function formatElapsedSince(pastDate){
  const ms = Date.now() - pastDate.getTime();
  if(ms <= 0) return 'Recién';
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  if(days > 0) return 'hace ' + days + 'd';
  if(hours > 0) return 'hace ' + hours + 'h';
  return 'hace ' + Math.max(mins, 1) + 'm';
}

async function loadDelistRadar(){
  const loadingEl = document.getElementById('delistRadarLoading');
  const errorEl = document.getElementById('delistRadarError');
  const wrapEl = document.getElementById('delistRadarWrap');
  loadingEl.style.display = 'flex';
  errorEl.style.display = 'none';
  wrapEl.style.display = 'none';
  try{
    const nowIso = new Date().toISOString();
    // fetch POR exchange (no un limit() global): un exchange con mucho volumen propio (ej.
    // BingX) no debe poder "empujar afuera" a otro con menos avisos recientes - cada uno
    // trae su propia porcion acotada, sin competir por un cupo compartido.
    const [exResults, statusRes] = await Promise.all([
      Promise.all(DELIST_EXCHANGES.map(ex =>
        sbClient.from('exchange_delistings')
          .select('exchange,symbol,pair_base,market,asset_class,delist_at,title,source_url')
          .eq('exchange', ex.id)
          .gte('delist_at', nowIso)
          .order('delist_at', { ascending: true })
          .limit(DELIST_PER_EX_LIMIT)
      )),
      sbClient.from('exchange_scraper_status')
        .select('exchange')
        .eq('radar', 'delistings')
        .eq('status', 'blocked'),
    ]);
    // un error puntual de un exchange no debe tumbar todo el panel - ese exchange queda "sin datos"
    delistRadarUpcoming = exResults.flatMap(r => r.error ? [] : (r.data || []))
      .sort((a, b) => new Date(a.delist_at) - new Date(b.delist_at));
    // statusRes.error se ignora a proposito - el aviso de "problema de red" es un extra, no
    // puede tumbar la carga de los datos principales si esa tabla/columna fallara
    delistRadarBlockedExchanges = new Set((statusRes.data || []).map(r => r.exchange));
    if(!delistRadarActiveExchanges){
      delistRadarActiveExchanges = new Set([...new Set(delistRadarUpcoming.map(r => r.exchange))]);
    }
    loadingEl.style.display = 'none';
    wrapEl.style.display = 'block';
    renderDelistExchangeCards();
    renderDelistList();
  } catch(err){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
  }
}

async function loadDelistHistoryIfNeeded(){
  if(delistRadarHistory !== null || delistRadarHistoryLoading) return;
  delistRadarHistoryLoading = true;
  try{
    const nowIso = new Date().toISOString();
    const exResults = await Promise.all(DELIST_EXCHANGES.map(ex =>
      sbClient.from('exchange_delistings')
        .select('exchange,symbol,pair_base,market,asset_class,delist_at,title,source_url')
        .eq('exchange', ex.id)
        .lt('delist_at', nowIso)
        .order('delist_at', { ascending: false })
        .limit(DELIST_PER_EX_LIMIT)
    ));
    delistRadarHistory = exResults.flatMap(r => r.error ? [] : (r.data || []))
      .sort((a, b) => new Date(b.delist_at) - new Date(a.delist_at));
  } catch(err){
    delistRadarHistory = [];
  }
  // un exchange que solo aparece en el historial (nunca tuvo algo "próximo") nunca tuvo
  // oportunidad de entrar al set de activos - sin esto, su tarjeta se veria "apagada" y
  // la lista parece vacia aunque si haya datos
  delistRadarHistory.forEach(r => delistRadarActiveExchanges.add(r.exchange));
  delistRadarHistoryLoading = false;
}

function delistRowIsFuture(r){
  return new Date(r.delist_at).getTime() > Date.now();
}

function delistCurrentRows(){
  if(delistRadarSearch){
    // con texto en el buscador se unen Proximos + Historial, sin importar la pestaña activa -
    // si no, una moneda que SI esta guardada (ej. BRETT) puede estar "en la otra pestaña" y
    // parecer que no existe, que fue justo la confusion que reporto Juan
    return delistRadarUpcoming.concat(delistRadarHistory || []);
  }
  return delistRadarTab === 'history' ? (delistRadarHistory || []) : delistRadarUpcoming;
}

function delistAssetMatches(r){
  return delistRadarAssetClass === 'all' || r.asset_class === delistRadarAssetClass;
}

function delistSearchMatches(r){
  if(!delistRadarSearch) return true;
  // solo contra la moneda/par de ESTA fila, nunca contra el titulo completo del aviso: un
  // mismo anuncio puede listar/deslistar varias monedas juntas ("Pionex Has Launched NETX,
  // FLARE... Perpetual Futures"), y comparar contra el titulo hacia que buscar "FLARE"
  // tambien trajera la fila de NETX por compartir el mismo titulo
  return (r.pair_base || '').toLowerCase().includes(delistRadarSearch) ||
    (r.symbol || '').toLowerCase().includes(delistRadarSearch);
}

function renderDelistExchangeCards(){
  const grid = document.getElementById('delistRadarExchanges');
  const rows = delistCurrentRows().filter(r => delistAssetMatches(r) && delistSearchMatches(r));
  const countsByEx = {};
  rows.forEach(r => { countsByEx[r.exchange] = (countsByEx[r.exchange] || 0) + 1; });
  const countLabel = delistRadarSearch ? 'Resultados' : (delistRadarTab === 'history' ? 'Recientes' : 'Próximos');
  grid.innerHTML = DELIST_EXCHANGES.map(ex => {
    const n = countsByEx[ex.id] || 0;
    const isEmpty = n === 0;
    const isActive = delistRadarActiveExchanges.has(ex.id);
    const isBlocked = delistRadarBlockedExchanges.has(ex.id);
    const cls = 'delist-ex-card' + (isActive && !isEmpty ? ' active' : '') + (isEmpty ? ' empty' : '') + (isBlocked && isEmpty ? ' blocked' : '');
    const countHtml = (isBlocked && isEmpty) ? '⚠️ Problema de red' : (isEmpty ? 'Sin ' + countLabel.toLowerCase() : n);
    return '<button type="button" class="' + cls + '" style="--c:' + ex.color + '" data-ex="' + ex.id + '"' +
      (isBlocked ? ' title="No se pudo revisar este intercambio en la última actualización (problema de red)"' : '') + '>' +
      '<span class="delist-ex-dot"></span>' +
      '<span class="delist-ex-name">' + ex.label + (isBlocked && !isEmpty ? ' ⚠️' : '') + '</span>' +
      '<span class="delist-ex-count">' + countHtml + '</span>' +
      (isEmpty ? '' : '<span class="delist-ex-count-label">' + countLabel + '</span>') +
    '</button>';
  }).join('');
  grid.querySelectorAll('.delist-ex-card:not(.empty)').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.ex;
      if(delistRadarActiveExchanges.has(id)) delistRadarActiveExchanges.delete(id);
      else delistRadarActiveExchanges.add(id);
      card.classList.toggle('active');
      renderDelistList();
    });
  });
}

function renderDelistList(){
  const listEl = document.getElementById('delistRadarList');
  const heroEl = document.getElementById('delistRadarHero');
  const emptyEl = document.getElementById('delistRadarEmpty');
  const isHistory = delistRadarTab === 'history';
  let filtered = delistCurrentRows().filter(r => delistRadarActiveExchanges.has(r.exchange) && delistAssetMatches(r) && delistSearchMatches(r));
  if(delistRadarSearch){
    // con Proximos + Historial mezclados por la busqueda: lo que falta ordenar (ya no viene
    // de una sola query ordenada) - primero lo que aun no pasa (mas cercano arriba), despues
    // lo ya deslistado (mas reciente arriba)
    filtered = filtered.slice().sort((a, b) => {
      const aFut = delistRowIsFuture(a), bFut = delistRowIsFuture(b);
      if(aFut !== bFut) return aFut ? -1 : 1;
      return aFut ? new Date(a.delist_at) - new Date(b.delist_at) : new Date(b.delist_at) - new Date(a.delist_at);
    });
  }

  if(filtered.length === 0){
    heroEl.style.display = 'none';
    heroEl.innerHTML = '';
    listEl.style.display = 'none';
    listEl.innerHTML = '';
    emptyEl.style.display = 'flex';
    emptyEl.querySelector('.indic-placeholder-title').textContent = delistRadarSearch
      ? 'No encontramos esa moneda en los exchanges que elegiste'
      : (isHistory ? 'No hay historial para lo que elegiste' : 'No hay deslistados próximos en los exchanges que elegiste');
    return;
  }
  emptyEl.style.display = 'none';
  listEl.style.display = 'flex';
  heroEl.style.display = 'flex';

  const next = filtered[0];
  const nextIsHistory = !delistRowIsFuture(next);
  const nextEx = DELIST_EX_BY_ID[next.exchange];
  heroEl.innerHTML =
    '<div class="delist-hero-icon">' + (nextIsHistory ? '🗂️' : '⏰') + '</div>' +
    '<div class="delist-hero-mid">' +
      '<div class="delist-hero-label">' + (nextIsHistory ? 'El más reciente' : 'El más próximo') + '</div>' +
      '<div class="delist-hero-coin">' + next.pair_base + '</div>' +
      '<div class="delist-hero-ex" style="color:' + (nextEx ? nextEx.color : 'inherit') + '">' + (nextEx ? nextEx.label : next.exchange) + '</div>' +
    '</div>' +
    (nextIsHistory
      ? '<div class="delist-hero-countdown"><div class="delist-hero-countdown-val" style="color:var(--muted2)">' + formatElapsedSince(new Date(next.delist_at)) + '</div><div class="delist-hero-countdown-label">Ya deslistado</div></div>'
      : '<div class="delist-hero-countdown"><div class="delist-hero-countdown-val" data-countdown="' + next.delist_at + '">' + formatDelistCountdown(new Date(next.delist_at)) + '</div><div class="delist-hero-countdown-label">Cuenta regresiva</div></div>'
    );

  listEl.innerHTML = filtered.map(r => {
    const ex = DELIST_EX_BY_ID[r.exchange];
    const exLabel = ex ? ex.label : r.exchange;
    const exColor = ex ? ex.color : '#8890ac';
    const dt = new Date(r.delist_at);
    const rowIsHistory = !delistRowIsFuture(r);
    const dateStr = dt.toLocaleString('es-CO', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const marketLabel = r.market === 'futures' ? 'Futuros' : 'Spot';
    const assetLabel = ASSET_CLASS_LABELS[r.asset_class] || '';
    const assetColor = ASSET_CLASS_COLORS[r.asset_class] || '#8890ac';
    const countdownHtml = rowIsHistory
      ? '<div class="delist-row-countdown-val" style="color:var(--muted)">' + formatElapsedSince(dt) + '</div>'
      : '<div class="delist-row-countdown-val" data-countdown="' + r.delist_at + '">' + formatDelistCountdown(dt) + '</div>';
    return (
      '<a class="delist-row" href="' + (r.source_url || '#') + '" target="_blank" rel="noopener noreferrer">' +
        (assetLabel ? '<div class="delist-row-assetclass" style="--c:' + assetColor + '">' + assetLabel + '</div>' : '') +
        '<div class="delist-row-coin">' + r.pair_base + '</div>' +
        '<div class="delist-row-ex" style="--c:' + exColor + '">' + exLabel + '</div>' +
        '<div class="delist-row-market">' + marketLabel + '</div>' +
        '<div class="delist-row-mid"><div class="delist-row-date">' + dateStr + '</div></div>' +
        '<div class="delist-row-countdown">' + countdownHtml + '</div>' +
        '<div class="delist-row-link"><svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5h7v7"/><path d="M15 5L5 15"/></svg></div>' +
      '</a>'
    );
  }).join('');
}

function tickDelistCountdowns(){
  document.querySelectorAll(
    '#delistRadarHero [data-countdown], #delistRadarList [data-countdown], ' +
    '#newListRadarHero [data-countdown], #newListRadarList [data-countdown]'
  ).forEach(el => {
    const target = new Date(el.dataset.countdown);
    const label = formatDelistCountdown(target);
    el.textContent = label;
    el.classList.toggle('urgent', (target.getTime() - Date.now()) < 3600000);
  });
}
setInterval(tickDelistCountdowns, 1000);

function ensureDelistRadarLoaded(){
  if(delistRadarLoadedOnce) return;
  delistRadarLoadedOnce = true;
  loadDelistRadar();
  document.getElementById('delistRadarSelectAll').addEventListener('click', () => {
    delistRadarActiveExchanges = new Set(DELIST_EXCHANGES.map(ex => ex.id));
    renderDelistExchangeCards();
    renderDelistList();
  });
  document.getElementById('delistRadarSelectNone').addEventListener('click', () => {
    delistRadarActiveExchanges = new Set();
    renderDelistExchangeCards();
    renderDelistList();
  });
  document.getElementById('delistRadarTabs').querySelectorAll('.radar-tab').forEach(tab => {
    tab.addEventListener('click', async () => {
      if(tab.dataset.tab === delistRadarTab) return;
      delistRadarTab = tab.dataset.tab;
      document.getElementById('delistRadarTabs').querySelectorAll('.radar-tab').forEach(t => t.classList.toggle('active', t === tab));
      if(delistRadarTab === 'history'){
        document.getElementById('delistRadarLoading').style.display = 'flex';
        document.getElementById('delistRadarWrap').style.display = 'none';
        await loadDelistHistoryIfNeeded();
        document.getElementById('delistRadarLoading').style.display = 'none';
        document.getElementById('delistRadarWrap').style.display = 'block';
      }
      renderDelistExchangeCards();
      renderDelistList();
    });
  });
  document.getElementById('delistRadarAssetFilter').querySelectorAll('.radar-asset-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      delistRadarAssetClass = chip.dataset.asset;
      document.getElementById('delistRadarAssetFilter').querySelectorAll('.radar-asset-chip').forEach(c => c.classList.toggle('active', c === chip));
      renderDelistExchangeCards();
      renderDelistList();
    });
  });
  document.getElementById('delistRadarSearchInput').addEventListener('input', async (e) => {
    delistRadarSearch = e.target.value.trim().toLowerCase();
    // buscando: hay que traer Historial aunque el usuario este parado en Proximos, si no
    // esa mitad de los datos nunca llega a compararse contra lo que escribio
    if(delistRadarSearch) await loadDelistHistoryIfNeeded();
    renderDelistExchangeCards();
    renderDelistList();
  });
}

/* ---- Radar de Nuevos Listados: mismo lenguaje visual que el Radar de Deslistados, pero sin
   cuenta regresiva central (la mayoria de los avisos ya estan "live" al anunciarse) - el hero y
   la lista muestran "hace Xh" desde el anuncio, salvo que el aviso traiga una fecha de inicio
   futura (listed_at), caso en el que sí se usa cuenta regresiva real. */
const NEWLIST_EXCHANGES = [
  { id: 'bingx',    label: 'BingX',    color: '#2f6bff' },
  { id: 'okx',      label: 'OKX',      color: '#b9bdc7' },
  { id: 'bitget',   label: 'Bitget',   color: '#00d4b5' },
  { id: 'kucoin',   label: 'KuCoin',   color: '#2ecc71' },
  { id: 'binance',  label: 'Binance',  color: '#f0b90b' },
  { id: 'mexc',     label: 'MEXC',     color: '#4d7cfe' },
  { id: 'bybit',    label: 'Bybit',    color: '#f7a600' },
  { id: 'gate',     label: 'Gate',     color: '#e63946' },
  { id: 'lbank',    label: 'LBank',    color: '#00b4d8' },
  { id: 'pionex',   label: 'Pionex',   color: '#8338ec' },
  { id: 'coinw',    label: 'CoinW',    color: '#06d6a0' },
  { id: 'weex',     label: 'Weex',     color: '#ff6b6b' },
  { id: 'blofin',   label: 'Blofin',   color: '#9b5de5' },
  { id: 'bitunix',  label: 'Bitunix',  color: '#00c2a8' },
  { id: 'kraken',   label: 'Kraken',   color: '#5841d8' },
];
const NEWLIST_EX_BY_ID = Object.fromEntries(NEWLIST_EXCHANGES.map(e => [e.id, e]));

let newListRadarLoadedOnce = false;
let newListRadarRows = [];
let newListRadarActiveExchanges = null;
let newListRadarAssetClass = 'all';
let newListRadarBlockedExchanges = new Set(); // exchanges cuyo scraper no se pudo revisar en la ultima corrida (no es "sin datos")
let newListRadarTab = 'history';       // 'upcoming' | 'history' - "Historial" por defecto (el feed principal); "Proximos" suele ser chico, no todos los exchanges dan fecha futura
let newListRadarSearch = '';           // texto de busqueda (moneda/par), en minusculas

const NEWLIST_PER_EX_LIMIT = 400; // tope por EXCHANGE (no global) - mismo motivo que en Deslistados

async function loadNewListRadar(){
  const loadingEl = document.getElementById('newListRadarLoading');
  const errorEl = document.getElementById('newListRadarError');
  const wrapEl = document.getElementById('newListRadarWrap');
  loadingEl.style.display = 'flex';
  errorEl.style.display = 'none';
  wrapEl.style.display = 'none';
  try{
    // fetch POR exchange (no un limit() global): un exchange con mucho volumen propio (ej.
    // BingX) no debe poder "empujar afuera" a otro con menos avisos recientes, y Pionex
    // (siempre con announced_at=null, ordena al final) no debe quedar afuera solo por eso.
    const [exResults, statusRes] = await Promise.all([
      Promise.all(NEWLIST_EXCHANGES.map(ex =>
        sbClient.from('exchange_new_listings')
          .select('exchange,symbol,pair_base,market,asset_class,announced_at,listed_at,title,source_url')
          .eq('exchange', ex.id)
          .order('announced_at', { ascending: false, nullsFirst: false })
          .limit(NEWLIST_PER_EX_LIMIT)
      )),
      sbClient.from('exchange_scraper_status')
        .select('exchange')
        .eq('radar', 'new_listings')
        .eq('status', 'blocked'),
    ]);
    // un error puntual de un exchange no debe tumbar todo el panel - ese exchange queda "sin datos"
    newListRadarRows = exResults.flatMap(r => r.error ? [] : (r.data || []))
      .sort((a, b) => {
        if(!a.announced_at && !b.announced_at) return 0;
        if(!a.announced_at) return 1;
        if(!b.announced_at) return -1;
        return new Date(b.announced_at) - new Date(a.announced_at);
      });
    // statusRes.error se ignora a proposito - el aviso de "problema de red" es un extra, no
    // puede tumbar la carga de los datos principales si esa tabla/columna fallara
    newListRadarBlockedExchanges = new Set((statusRes.data || []).map(r => r.exchange));
    if(!newListRadarActiveExchanges){
      newListRadarActiveExchanges = new Set([...new Set(newListRadarRows.map(r => r.exchange))]);
    }
    loadingEl.style.display = 'none';
    wrapEl.style.display = 'block';
    renderNewListExchangeCards();
    renderNewListList();
  } catch(err){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
  }
}

function newListCurrentRows(){
  const isFuture = r => !!(r.listed_at && new Date(r.listed_at).getTime() > Date.now());
  if(newListRadarSearch){
    // con texto en el buscador se ignora la pestaña - aqui los datos de ambas pestañas ya
    // estan en la misma lista (newListRadarRows), solo falta no filtrarlos por una sola
    return newListRadarRows;
  }
  return newListRadarTab === 'upcoming'
    ? newListRadarRows.filter(isFuture)
    : newListRadarRows.filter(r => !isFuture(r));
}

function newListAssetMatches(r){
  return newListRadarAssetClass === 'all' || r.asset_class === newListRadarAssetClass;
}

function newListSearchMatches(r){
  if(!newListRadarSearch) return true;
  // solo contra la moneda/par de ESTA fila, nunca contra el titulo completo del aviso: un
  // mismo anuncio puede listar varias monedas juntas ("Pionex Has Launched NETX, FLARE...
  // Perpetual Futures"), y comparar contra el titulo hacia que buscar "FLARE" tambien
  // trajera la fila de NETX por compartir el mismo titulo
  return (r.pair_base || '').toLowerCase().includes(newListRadarSearch) ||
    (r.symbol || '').toLowerCase().includes(newListRadarSearch);
}

function renderNewListExchangeCards(){
  const grid = document.getElementById('newListRadarExchanges');
  const rows = newListCurrentRows().filter(r => newListAssetMatches(r) && newListSearchMatches(r));
  const countsByEx = {};
  rows.forEach(r => { countsByEx[r.exchange] = (countsByEx[r.exchange] || 0) + 1; });
  const countLabel = newListRadarSearch ? 'Resultados' : (newListRadarTab === 'upcoming' ? 'Próximos' : 'Recientes');
  grid.innerHTML = NEWLIST_EXCHANGES.map(ex => {
    const n = countsByEx[ex.id] || 0;
    const isEmpty = n === 0;
    const isActive = newListRadarActiveExchanges.has(ex.id);
    const isBlocked = newListRadarBlockedExchanges.has(ex.id);
    const cls = 'delist-ex-card' + (isActive && !isEmpty ? ' active' : '') + (isEmpty ? ' empty' : '') + (isBlocked && isEmpty ? ' blocked' : '');
    const countHtml = (isBlocked && isEmpty) ? '⚠️ Problema de red' : (isEmpty ? 'Sin ' + countLabel.toLowerCase() : n);
    return '<button type="button" class="' + cls + '" style="--c:' + ex.color + '" data-ex="' + ex.id + '"' +
      (isBlocked ? ' title="No se pudo revisar este intercambio en la última actualización (problema de red)"' : '') + '>' +
      '<span class="delist-ex-dot"></span>' +
      '<span class="delist-ex-name">' + ex.label + (isBlocked && !isEmpty ? ' ⚠️' : '') + '</span>' +
      '<span class="delist-ex-count">' + countHtml + '</span>' +
      (isEmpty ? '' : '<span class="delist-ex-count-label">' + countLabel + '</span>') +
    '</button>';
  }).join('');
  grid.querySelectorAll('.delist-ex-card:not(.empty)').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.ex;
      if(newListRadarActiveExchanges.has(id)) newListRadarActiveExchanges.delete(id);
      else newListRadarActiveExchanges.add(id);
      card.classList.toggle('active');
      renderNewListList();
    });
  });
}

function renderNewListList(){
  const listEl = document.getElementById('newListRadarList');
  const heroEl = document.getElementById('newListRadarHero');
  const emptyEl = document.getElementById('newListRadarEmpty');
  const isUpcoming = newListRadarTab === 'upcoming';
  let filtered = newListCurrentRows().filter(r => newListRadarActiveExchanges.has(r.exchange) && newListAssetMatches(r) && newListSearchMatches(r));
  if(newListRadarSearch){
    // con Proximos + Historial mezclados por la busqueda: lo que aun no se lista primero (mas
    // cercano arriba), despues lo ya listado (mas reciente arriba)
    filtered = filtered.slice().sort((a, b) => {
      const aFut = !!(a.listed_at && new Date(a.listed_at).getTime() > Date.now());
      const bFut = !!(b.listed_at && new Date(b.listed_at).getTime() > Date.now());
      if(aFut !== bFut) return aFut ? -1 : 1;
      if(aFut) return new Date(a.listed_at) - new Date(b.listed_at);
      const aRef = a.announced_at || a.listed_at, bRef = b.announced_at || b.listed_at;
      if(!aRef && !bRef) return 0;
      if(!aRef) return 1;
      if(!bRef) return -1;
      return new Date(bRef) - new Date(aRef);
    });
  }

  if(filtered.length === 0){
    heroEl.style.display = 'none';
    heroEl.innerHTML = '';
    listEl.style.display = 'none';
    listEl.innerHTML = '';
    emptyEl.style.display = 'flex';
    emptyEl.querySelector('.indic-placeholder-title').textContent = newListRadarSearch
      ? 'No encontramos esa moneda en los exchanges que elegiste'
      : (isUpcoming ? 'No hay próximos listados para lo que elegiste' : 'No hay nuevos listados para lo que elegiste');
    return;
  }
  emptyEl.style.display = 'none';
  listEl.style.display = 'flex';
  heroEl.style.display = 'flex';

  const next = filtered[0];
  const nextEx = NEWLIST_EX_BY_ID[next.exchange];
  const nextIsFuture = next.listed_at && new Date(next.listed_at).getTime() > Date.now();
  heroEl.innerHTML =
    '<div class="delist-hero-icon">🆕</div>' +
    '<div class="delist-hero-mid">' +
      '<div class="delist-hero-label">' + (nextIsFuture ? 'El más próximo' : 'Lo más reciente') + '</div>' +
      '<div class="delist-hero-coin">' + next.pair_base + '</div>' +
      '<div class="delist-hero-ex" style="color:' + (nextEx ? nextEx.color : 'inherit') + '">' + (nextEx ? nextEx.label : next.exchange) + '</div>' +
    '</div>' +
    (nextIsFuture
      ? '<div class="delist-hero-countdown"><div class="delist-hero-countdown-val" data-countdown="' + next.listed_at + '">' + formatDelistCountdown(new Date(next.listed_at)) + '</div><div class="delist-hero-countdown-label">Empieza a operar en</div></div>'
      : '<div class="delist-hero-countdown"><div class="delist-hero-countdown-val" style="color:var(--green)">' + (next.announced_at ? formatElapsedSince(new Date(next.announced_at)) : 'Disponible') + '</div><div class="delist-hero-countdown-label">Ya disponible</div></div>'
    );

  listEl.innerHTML = filtered.map(r => {
    const ex = NEWLIST_EX_BY_ID[r.exchange];
    const exLabel = ex ? ex.label : r.exchange;
    const exColor = ex ? ex.color : '#8890ac';
    const isFuture = r.listed_at && new Date(r.listed_at).getTime() > Date.now();
    const dt = r.announced_at ? new Date(r.announced_at) : null;
    const dateStr = dt ? dt.toLocaleString('es-CO', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    const marketLabel = r.market === 'futures' ? 'Futuros' : 'Spot';
    const assetLabel = ASSET_CLASS_LABELS[r.asset_class] || '';
    const assetColor = ASSET_CLASS_COLORS[r.asset_class] || '#8890ac';
    const countdownHtml = isFuture
      ? '<div class="delist-row-countdown-val" data-countdown="' + r.listed_at + '">' + formatDelistCountdown(new Date(r.listed_at)) + '</div>'
      : '<div class="delist-row-countdown-val" style="color:var(--green)">' + (dt ? formatElapsedSince(dt) : 'Disponible') + '</div>';
    return (
      '<a class="delist-row" href="' + (r.source_url || '#') + '" target="_blank" rel="noopener noreferrer">' +
        (assetLabel ? '<div class="delist-row-assetclass" style="--c:' + assetColor + '">' + assetLabel + '</div>' : '') +
        '<div class="delist-row-coin">' + r.pair_base + '</div>' +
        '<div class="delist-row-ex" style="--c:' + exColor + '">' + exLabel + '</div>' +
        '<div class="delist-row-market">' + marketLabel + '</div>' +
        '<div class="delist-row-mid"><div class="delist-row-date">' + dateStr + '</div></div>' +
        '<div class="delist-row-countdown">' + countdownHtml + '</div>' +
        '<div class="delist-row-link"><svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5h7v7"/><path d="M15 5L5 15"/></svg></div>' +
      '</a>'
    );
  }).join('');
}

function ensureNewListRadarLoaded(){
  if(newListRadarLoadedOnce) return;
  newListRadarLoadedOnce = true;
  loadNewListRadar();
  document.getElementById('newListRadarSelectAll').addEventListener('click', () => {
    newListRadarActiveExchanges = new Set(NEWLIST_EXCHANGES.map(ex => ex.id));
    renderNewListExchangeCards();
    renderNewListList();
  });
  document.getElementById('newListRadarSelectNone').addEventListener('click', () => {
    newListRadarActiveExchanges = new Set();
    renderNewListExchangeCards();
    renderNewListList();
  });
  document.getElementById('newListRadarAssetFilter').querySelectorAll('.radar-asset-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      newListRadarAssetClass = chip.dataset.asset;
      document.getElementById('newListRadarAssetFilter').querySelectorAll('.radar-asset-chip').forEach(c => c.classList.toggle('active', c === chip));
      renderNewListExchangeCards();
      renderNewListList();
    });
  });
  document.getElementById('newListRadarTabs').querySelectorAll('.radar-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if(tab.dataset.tab === newListRadarTab) return;
      newListRadarTab = tab.dataset.tab;
      document.getElementById('newListRadarTabs').querySelectorAll('.radar-tab').forEach(t => t.classList.toggle('active', t === tab));
      renderNewListExchangeCards();
      renderNewListList();
    });
  });
  document.getElementById('newListRadarSearchInput').addEventListener('input', (e) => {
    newListRadarSearch = e.target.value.trim().toLowerCase();
    renderNewListExchangeCards();
    renderNewListList();
  });
}

/* ---- Volumen Largo vs Corto: volumen real comprador vs vendedor de BTC en Binance Futuros
   (taker buy/sell quote volume de la vela más reciente en la temporalidad elegida) — mismo
   espíritu visual de anillos que Coinglass, pero con UNA sola fuente real (Binance), nunca la
   suma de todos los exchanges, que no se puede obtener gratis. */
const LS_VOL_TF = { '1h': '1h', '4h': '4h', '12h': '12h', '1d': '1d' };
let lsVolActiveTf = '4h';
function svgRingArc(pct, colorBg, colorFg, size){
  const r = size / 2 - 4;
  const c = size / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex-shrink:0;transform:rotate(-90deg)">
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${colorBg}" stroke-width="5"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${colorFg}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}"/>
  </svg>`;
}
async function loadLsVolume(){
  const loadingEl = document.getElementById('lsVolLoading');
  const errorEl = document.getElementById('lsVolError');
  const cardsEl = document.getElementById('lsVolCards');
  loadingEl.style.display = 'block';
  errorEl.style.display = 'none';
  cardsEl.style.display = 'none';
  try{
    const interval = LS_VOL_TF[lsVolActiveTf];
    const res = await fetch(`https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=${interval}&limit=1`);
    if(!res.ok) throw new Error('binance klines failed');
    const rows = await res.json();
    const row = rows[rows.length - 1];
    if(!row) throw new Error('sin datos');
    const totalQuoteVol = parseFloat(row[7]);
    const buyQuoteVol = parseFloat(row[10]);
    const sellQuoteVol = totalQuoteVol - buyQuoteVol;
    if(!(totalQuoteVol > 0)) throw new Error('sin datos');
    const buyPct = buyQuoteVol / totalQuoteVol * 100;
    const sellPct = 100 - buyPct;
    loadingEl.style.display = 'none';
    cardsEl.innerHTML = `
      <div class="ls-vol-box long">
        ${svgRingArc(buyPct, 'rgba(255,255,255,.22)', '#fff', 46)}
        <div class="ls-vol-info">
          <div class="ls-vol-label">VOLUMEN LARGO · ${buyPct.toFixed(2)}%</div>
          <div class="ls-vol-amount">${fmtUsdBig(buyQuoteVol)} ▲</div>
        </div>
      </div>
      <div class="ls-vol-box short">
        ${svgRingArc(sellPct, 'rgba(255,255,255,.22)', '#fff', 46)}
        <div class="ls-vol-info">
          <div class="ls-vol-label">VOLUMEN CORTO · ${sellPct.toFixed(2)}%</div>
          <div class="ls-vol-amount">${fmtUsdBig(sellQuoteVol)} ▼</div>
        </div>
      </div>
    `;
    cardsEl.style.display = 'grid';
  } catch(err){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
  }
}
document.querySelectorAll('#lsVolTfRow .tf-pill').forEach(b => {
  b.addEventListener('click', () => {
    if(b.classList.contains('active')) return;
    document.querySelectorAll('#lsVolTfRow .tf-pill').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    lsVolActiveTf = b.dataset.tf;
    loadLsVolume();
  });
});
async function fetchBinanceLsRatio(endpoint, period){
  const res = await fetch(`https://fapi.binance.com/futures/data/${endpoint}?symbol=BTCUSDT&period=${period}&limit=1`);
  if(!res.ok) throw new Error('binance ls failed');
  const rows = await res.json();
  const last = rows[rows.length - 1];
  if(!last) throw new Error('sin datos');
  return parseFloat(last.longShortRatio);
}
async function fetchBybitLsRatio(period){
  const res = await fetch(`https://api.bybit.com/v5/market/account-ratio?category=linear&symbol=BTCUSDT&period=${period}&limit=1`);
  if(!res.ok) throw new Error('bybit ls failed');
  const json = await res.json();
  const rows = json && json.result && json.result.list;
  if(!rows || !rows.length) throw new Error('sin datos');
  const buy = parseFloat(rows[0].buyRatio), sell = parseFloat(rows[0].sellRatio);
  if(!sell) throw new Error('sin datos');
  return buy / sell;
}
async function loadLongShortData(tfKey){
  const tf = LS_TF[tfKey];
  const settled = await Promise.allSettled([
    fetchBinanceLsRatio('globalLongShortAccountRatio', tf.binance),
    fetchBinanceLsRatio('topLongShortAccountRatio', tf.binance),
    fetchBinanceLsRatio('topLongShortPositionRatio', tf.binance),
    fetchBybitLsRatio(tf.bybit),
  ]);
  const val = r => (r.status === 'fulfilled' && isFinite(r.value)) ? r.value : null;
  return {
    binance: { retail: val(settled[0]), whaleAcc: val(settled[1]), whalePos: val(settled[2]) },
    bybit: { retail: val(settled[3]), whaleAcc: null, whalePos: null },
  };
}
function fmtLsCell(v, naLabel){
  if(v == null) return `<span class="ls-row-val na">${naLabel || 'No disponible'}</span>`;
  const color = v >= 1 ? '#2ecc71' : '#ff2f4f';
  const arrow = v >= 1 ? '▲' : '▼';
  return `<span class="ls-row-val" style="color:${color}">${v.toFixed(2)} ${arrow}</span>`;
}
function renderLongShort(data){
  const wrap = document.getElementById('lsGrid');
  const exch = [
    { key: 'binance', name: 'Binance' },
    { key: 'bybit', name: 'Bybit' },
  ];
  wrap.innerHTML = exch.map(e => {
    const d = data[e.key];
    const naWhale = e.key === 'bybit' ? 'No público en Bybit' : 'No disponible';
    return `<div class="ls-exchange-card">
      <div class="ls-exchange-name">${e.name}</div>
      <div class="ls-row"><div class="ls-row-label">Inversores minoristas</div>${fmtLsCell(d.retail)}</div>
      <div class="ls-row"><div class="ls-row-label">Cuentas Whale</div>${fmtLsCell(d.whaleAcc, naWhale)}</div>
      <div class="ls-row"><div class="ls-row-label">Posiciones Whale</div>${fmtLsCell(d.whalePos, naWhale)}</div>
    </div>`;
  }).join('');
  wrap.style.display = 'grid';
}
async function loadLongShort(silent){
  const loadingEl = document.getElementById('lsLoading');
  const errorEl = document.getElementById('lsError');
  const wrap = document.getElementById('lsGrid');
  const btn = document.getElementById('lsRefreshBtn');
  if(btn) btn.disabled = true;
  if(!silent){
    loadingEl.style.display = 'flex';
    errorEl.style.display = 'none';
    wrap.style.display = 'none';
  }
  try{
    const data = await loadLongShortData(lsActiveTf);
    const anyOk = ['binance', 'bybit'].some(k => data[k].retail != null || data[k].whaleAcc != null || data[k].whalePos != null);
    if(!anyOk) throw new Error('sin datos de ningún exchange');
    loadingEl.style.display = 'none';
    renderLongShort(data);
    document.getElementById('lsUpdatedAt').textContent = 'Actualizado ' + new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch(err){
    if(!silent){
      loadingEl.style.display = 'none';
      wrap.style.display = 'none';
      errorEl.style.display = 'flex';
    }
  }
  if(btn) btn.disabled = false;
}
document.querySelectorAll('#lsTfRow .tf-pill').forEach(b => {
  b.addEventListener('click', () => {
    if(b.classList.contains('active')) return;
    document.querySelectorAll('#lsTfRow .tf-pill').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    lsActiveTf = b.dataset.tf;
    loadLongShort();
    startIndicAutoRefresh(() => loadLongShort(true), LS_TF[lsActiveTf].ms);
  });
});
document.getElementById('lsRefreshBtn').addEventListener('click', () => loadLongShort());

/* ---- lista "top N" con barras horizontales (estilo ranking), usada por Balances Corporativos
   y por Reservas Gubernamentales — recibe {name, btc, flag?} ya ordenado de mayor a menor ---- */
function fmtBtcShort(btc){
  if(btc >= 1000) return (btc / 1000).toFixed(2) + 'K BTC';
  if(btc >= 1) return btc.toFixed(2) + ' BTC';
  return btc.toFixed(4) + ' BTC';
}
function renderTopBars(containerEl, items){
  const maxVal = Math.max(...items.map(it => it.btc));
  containerEl.innerHTML = items.map((it, i) => {
    const pct = Math.max(1.2, (it.btc / maxVal * 100));
    return `
      <div class="top-bar-row">
        <div class="top-bar-rank">${i + 1}</div>
        <div class="top-bar-label">${it.flag ? it.flag + ' ' : ''}${it.name}</div>
        <div class="top-bar-track"><div class="top-bar-fill" style="width:${pct.toFixed(2)}%"></div></div>
        <div class="top-bar-value">${fmtBtcShort(it.btc)}</div>
      </div>
    `;
  }).join('');
}

/* ---- Bitcoin en Balances Corporativos: endpoint público de CoinGecko con las empresas que
   reportan tenencias de BTC en su balance ---- */
async function loadCorporateTreasuries(){
  const loadingEl = document.getElementById('treasLoading');
  const errorEl = document.getElementById('treasError');
  const contentEl = document.getElementById('treasContent');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/companies/public_treasury/bitcoin'));
    const data = await res.json();
    const companies = (data.companies || []).slice().sort((a, b) => b.total_holdings - a.total_holdings);
    if(!companies.length) throw new Error('sin empresas');

    loadingEl.style.display = 'none';
    contentEl.style.display = 'block';

    document.getElementById('treasTotalBtc').textContent = Math.round(data.total_holdings).toLocaleString('es-ES') + ' BTC';
    document.getElementById('treasTotalUsd').textContent = fmtUsdBig(data.total_value_usd);
    document.getElementById('treasDominance').textContent = (data.market_cap_dominance != null ? data.market_cap_dominance.toFixed(2) : '—') + '%';
    document.getElementById('treasCount').textContent = companies.length;

    renderTopBars(document.getElementById('treasTopBars'), companies.slice(0, 10).map(c => ({ name: c.name, btc: c.total_holdings })));

    const listEl = document.getElementById('treasList');
    listEl.innerHTML = companies.slice(0, 15).map((c, i) => {
      const pct = data.total_holdings > 0 ? (c.total_holdings / data.total_holdings * 100) : 0;
      return `
        <div style="display:flex;align-items:center;gap:12px;padding:11px 4px;border-bottom:1px solid color-mix(in srgb, var(--accent) 30%, transparent);font-family:'Space Grotesk',sans-serif">
          <div style="width:22px;flex-shrink:0;font-size:12px;font-weight:700;color:var(--muted);text-align:right">${i + 1}</div>
          <div style="flex:1;min-width:0">
            <div style="font-weight:700;color:var(--white);font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${c.name}</div>
            <div style="font-size:11.5px;color:var(--muted)">${c.symbol || ''}${c.country ? ' · ' + c.country : ''}</div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <div style="font-weight:800;color:var(--white);font-size:13.5px">${Math.round(c.total_holdings).toLocaleString('es-ES')} BTC</div>
            <div style="font-size:11.5px;font-weight:700;color:#f0b23d">${pct.toFixed(2)}% del total</div>
          </div>
        </div>
      `;
    }).join('');
  } catch(err){
    loadingEl.style.display = 'none';
    contentEl.style.display = 'none';
    errorEl.style.display = 'block';
  }
}
let treasuriesLoadedOnce = false;
function ensureTreasuriesLoaded(){ if(!treasuriesLoadedOnce){ treasuriesLoadedOnce = true; loadCorporateTreasuries(); } }

/* ---- Reservas Gubernamentales de Bitcoin: a diferencia de las empresas (CoinGecko las agrega
   en vivo), los gobiernos no reportan sus tenencias por una API pública — son cifras públicas
   (BTC confiscado, reservas estratégicas o compras directas) que hay que actualizar a mano de vez
   en cuando. % del total calculado sobre el supply máximo de 21M BTC, igual que hacen las fuentes
   públicas de referencia (coinglass, bitcointreasuries). ---- */
const GOV_BTC_HOLDINGS = [
  { name: 'Estados Unidos', flag: '🇺🇸', btc: 198012 },
  { name: 'China', flag: '🇨🇳', btc: 194000 },
  { name: 'Reino Unido', flag: '🇬🇧', btc: 61245 },
  { name: 'Ucrania', flag: '🇺🇦', btc: 46351 },
  { name: 'Bután', flag: '🇧🇹', btc: 11285 },
  { name: 'El Salvador', flag: '🇸🇻', btc: 7474 },
  { name: 'Finlandia', flag: '🇫🇮', btc: 90 },
  { name: 'Georgia', flag: '🇬🇪', btc: 66 },
  { name: 'Roswell, Nuevo México (EE.UU.)', flag: '🏙️', btc: 0.1684 },
  { name: 'Alemania', flag: '🇩🇪', btc: 0.0068 },
];
const BTC_MAX_SUPPLY = 21000000;
function renderGovTreasuries(){
  const total = GOV_BTC_HOLDINGS.reduce((sum, g) => sum + g.btc, 0);
  document.getElementById('govTotalBtc').textContent = Math.round(total).toLocaleString('es-ES') + ' BTC';
  document.getElementById('govDominance').textContent = (total / BTC_MAX_SUPPLY * 100).toFixed(2) + '%';
  document.getElementById('govCount').textContent = GOV_BTC_HOLDINGS.length;

  renderTopBars(document.getElementById('govTopBars'), GOV_BTC_HOLDINGS);

  const listEl = document.getElementById('govList');
  listEl.innerHTML = GOV_BTC_HOLDINGS.map((g, i) => {
    const pct = g.btc / BTC_MAX_SUPPLY * 100;
    return `
      <div style="display:flex;align-items:center;gap:12px;padding:11px 4px;border-bottom:1px solid color-mix(in srgb, var(--accent) 30%, transparent);font-family:'Space Grotesk',sans-serif">
        <div style="width:22px;flex-shrink:0;font-size:12px;font-weight:700;color:var(--muted);text-align:right">${i + 1}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;color:var(--white);font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${g.flag} ${g.name}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-weight:800;color:var(--white);font-size:13.5px">${fmtBtcShort(g.btc)}</div>
          <div style="font-size:11.5px;font-weight:700;color:#f0b23d">${pct.toFixed(3)}% del total</div>
        </div>
      </div>
    `;
  }).join('');
}
let govTreasuriesLoadedOnce = false;
function ensureGovTreasuriesLoaded(){ if(!govTreasuriesLoadedOnce){ govTreasuriesLoadedOnce = true; renderGovTreasuries(); } }

let tvCalendarLoadedOnce = false;
function ensureTvCalendarLoaded(){
  if(tvCalendarLoadedOnce) return;
  tvCalendarLoadedOnce = true;
  const container = document.getElementById('tvCalendarContainer');
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-events.js';
  script.async = true;
  script.textContent = JSON.stringify({
    colorTheme: 'dark',
    isTransparent: false,
    width: '100%',
    height: '100%',
    locale: 'es',
    importanceFilter: '0,1',
    countryFilter: 'us,eu',
  });
  container.appendChild(script);
}

/* ---- capturar como imagen y copiar al portapapeles (con respaldo de descarga) ----
   html2canvas-pro (215 KB) antes se cargaba con <script defer> en <head> en TODA carga de la
   página, aunque casi nadie use "compartir como imagen" - se carga bajo demanda, solo la
   primera vez que de verdad se necesita, y se reusa después (sin volver a pedirla) */
let html2canvasLoadPromise = null;
function ensureHtml2Canvas(){
  if(typeof html2canvas !== 'undefined') return Promise.resolve();
  if(html2canvasLoadPromise) return html2canvasLoadPromise;
  html2canvasLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/html2canvas-pro@2.6.3/dist/html2canvas-pro.min.js';
    s.onload = () => resolve();
    s.onerror = () => { html2canvasLoadPromise = null; reject(new Error('no se pudo cargar html2canvas-pro')); };
    document.head.appendChild(s);
  });
  return html2canvasLoadPromise;
}
async function captureAndShare(elementId, filename){
  const statusEl = document.getElementById('fngShareStatus');
  statusEl.style.display = 'block';
  statusEl.textContent = '⏳ Generando imagen…';
  let wrapper = null;
  try{
    await ensureHtml2Canvas();
    const original = document.getElementById(elementId);

    // en vez de "engañar" a la librería con un ancho virtual (falla en algunos celulares),
    // clonamos el contenido real dentro de una caja invisible con ancho fijo de escritorio,
    // así el navegador (que sí sabe hacer esto bien en cualquier dispositivo) calcula el diseño real
    const clone = original.cloneNode(true);
    clone.removeAttribute('id');
    wrapper = document.createElement('div');
    wrapper.style.cssText = 'position:fixed;top:0;left:0;width:1100px;background:#090b16;padding:32px;z-index:-1;opacity:0;pointer-events:none';
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    // le damos un instante al navegador para que calcule el nuevo diseño ancho antes de capturar
    await new Promise(resolve => setTimeout(resolve, 80));

    const canvas = await html2canvas(clone, {
      backgroundColor: '#090b16',
      scale: 2,
      useCORS: true
    });
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    statusEl.textContent = '✓ Imagen descargada — ya la puedes compartir desde tu galería.';
  } catch(err){
    statusEl.textContent = '⚠️ No se pudo generar la imagen. Intenta de nuevo.';
  }
  if(wrapper) wrapper.remove();
  setTimeout(() => { statusEl.style.display = 'none'; }, 5000);
}
document.getElementById('fngShareAllBtn').addEventListener('click', () => captureAndShare('fngCaptureAll', 'indice-miedo-codicia-skillcash.png'));

async function loadFearGreedIndex(){
  const valueEl = document.getElementById('fngValue');
  const classEl = document.getElementById('fngClass');
  const needleEl = document.getElementById('fngNeedle');
  const needleTipEl = document.getElementById('fngNeedleTip');
  const valueEl2 = document.getElementById('fngValue2');
  const classEl2 = document.getElementById('fngClass2');
  const markerEl2 = document.getElementById('fngMarker2');
  try{
    // se prefiere el valor EN VIVO de CoinMarketCap (el más reconocido), respaldado en Supabase
    // cada hora por update_cmc_fng_latest.py — si por lo que sea no hay dato ahí todavía, se cae
    // de vuelta a alternative.me, como venía funcionando antes
    let val, classEs;
    let cmcLatest = null;
    try{
      cmcLatest = await fetchCmcFngLatest();
    } catch(e){ /* sigue con alternative.me si falla */ }

    if(cmcLatest){
      val = parseInt(cmcLatest.value, 10);
      classEs = fngLabelEs(cmcLatest.value_classification, val);
    } else {
      const res = await fetch('https://api.alternative.me/fng/?limit=1');
      const json = await res.json();
      const entry = json.data && json.data[0];
      if(!entry) throw new Error('sin datos');
      val = parseInt(entry.value, 10);
      classEs = fngLabelEs(entry.value_classification, val);
    }
    valueEl.classList.remove('skeleton');
    animateNumber(valueEl, val, { prefix: fngEmoji(val) + ' ', decimals: 0 });
    valueEl.classList.remove('fng-red', 'fng-gold', 'fng-green');
    valueEl.classList.add(fngColorClass(val));
    classEl.textContent = classEs;
    if(needleEl && needleTipEl){
      // semicírculo de -90deg (val=0, apunta a la izquierda) a +90deg (val=100, a la derecha)
      const angleDeg = (val / 100) * 180 - 90;
      const rot = 'rotate(' + angleDeg + 'deg)';
      needleEl.style.transform = rot;
      needleTipEl.style.transform = rot;
    }
    if(valueEl2 && classEl2 && markerEl2){
      valueEl2.classList.remove('skeleton');
      animateNumber(valueEl2, val, { prefix: fngEmoji(val) + ' ', decimals: 0 });
      valueEl2.classList.remove('fng-red', 'fng-gold', 'fng-green');
      valueEl2.classList.add(fngColorClass(val));
      classEl2.textContent = classEs;
      markerEl2.style.left = val + '%';
    }
  } catch(err){
    valueEl.classList.remove('skeleton');
    valueEl.textContent = '😶';
    classEl.textContent = 'Índice no disponible';
    if(valueEl2 && classEl2){
      valueEl2.classList.remove('skeleton');
      valueEl2.textContent = '😶';
      classEl2.textContent = 'Índice no disponible';
    }
  }
}
loadFearGreedIndex();
setInterval(loadFearGreedIndex, 3600000); // se refresca cada hora — así de seguido se actualiza el valor en vivo de CMC en Supabase

