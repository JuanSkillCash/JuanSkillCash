// Modulo "core-fng": el medidor de Miedo y Codicia de la PORTADA (panorama del mercado). Antes
// vivia dentro de 27-indicadores, pero la portada (y todas las paginas) lo necesitan. El panel de
// detalle del indicador sigue en 27-indicadores.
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

document.getElementById('fngSectionBox').addEventListener('click', () => {
  // en una pagina propia sin indicadores, ir directo a la pagina del indicador
  if(!skcPageHas('indicadores')){ skcGoTo(routePathForIndicator('fng')); return; }
  showCategoryDetail('indicadores');
  jumpToIndicator('fng');
});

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
      const res = await skcFetch('https://api.alternative.me/fng/?limit=1');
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
