// Codigo extraido de index.html (fase 1 de velocidad, dic-2026). Se carga con <script src>
// en el MISMO lugar donde antes estaba inline, asi que el orden de ejecucion no cambia.
// Al editar este archivo, cambia el ?v= de su <script src> en index.html.
/* ===== Mi Arrecife: dashboard personalizable (Fase 1 MVP) =====
   Ver docs/arrecife-widget-inventario.md para el inventario completo y las citas de línea de
   cada pieza que este motor mueve. Arquitectura: REPARENTAR nodos ya existentes del sitio
   (nunca copias, nunca iframes nuevos salvo YouTube que ya era iframe) - cada widget "mount"
   saca su nodo real de donde vive hoy, deja un comentario de marcador en su lugar, y lo mete
   en la tarjeta del dashboard; "unmount" hace exactamente lo contrario. Así cada herramienta
   sigue siendo la MISMA instancia con el MISMO estado (timers, banderas de "ya cargado") sin
   importar si vive en su categoría normal o en el dashboard.
   gridstack.js se carga perezoso (solo al entrar a "portafolio"), vendorizado en
   assets/js/vendor/gridstack/ - ver ese README para la versión exacta. */
(function(){
  "use strict";

  const ARRECIFE_SIZE_RULES = {
    kpi:      { minW:2, maxW:4,  minH:2, maxH:3,  defW:3, defH:2 },
    chart:    { minW:4, maxW:12, minH:4, maxH:8,  defW:6, defH:5 },
    calc:     { minW:4, maxW:6,  minH:6, maxH:10, defW:4, defH:7 },
    news:     { minW:3, maxW:6,  minH:4, maxH:10, defW:4, defH:6 },
    calendar: { minW:6, maxW:12, minH:5, maxH:10, defW:8, defH:6 },
    video:    { minW:4, maxW:12, minH:3, maxH:8,  defW:6, defH:4 },
    // Glosario/Biblioteca de Errores/Manual (listas de referencia para leer) y los 2 radares
    // (tabs+filtro+buscador+favoritos+grilla+lista+paginación, el contenido más denso de todo
    // el catálogo) - más alto que una calculadora típica por defecto, pero se puede achicar
    table:    { minW:4, maxW:12, minH:5, maxH:10, defW:6, defH:7 },
    // "Precio Rápido": Juan reportó la tarjeta de Ethereum cortada contra el margen inferior al
    // mínimo tamaño que permitía la familia 'kpi' compartida (minH:2) - en vez de tocar esa regla
    // (la usan muchos otros indicadores de una sola cifra que sí caben bien en 2 filas), esta
    // familia aparte solo la usan las INSTANCIAS reales de Precio Rápido (la entrada de catálogo
    // 'w-quote-template' se queda en 'kpi' para seguir listada bajo "Indicadores clave")
    quote:    { minW:2, maxW:4,  minH:3, maxH:5,  defW:3, defH:3 },
  };
  const ARRECIFE_FAMILY_LABELS = { kpi:'Indicadores clave', chart:'Gráficos', calc:'Calculadoras', news:'Noticias', calendar:'Calendario', video:'Video', table:'Tablas y listas' };

  // Fase 3: plantillas predefinidas por SkillCash para arrancar un panel nuevo sin empezar en
  // blanco - cada widgetId tiene que existir en WIDGET_REGISTRY (se aplican en orden, uno por
  // uno via arrecifeAddWidgetToGrid sin x/y explícito, gridstack con float:false los auto-
  // acomoda solo, igual que ya hace el catálogo "Agregar widget" hoy)
  // Juan ya no quiere elegir plantilla al crear un panel nuevo ("no me gusto esos
  // predefinidos... mejor si le picas al + te sale uno blanco nuevo") - se quitaron las otras 4
  // plantillas (trader/macro/seguridad/largoplazo) que quedaron sin ninguna forma de llegar a
  // ellas desde la interfaz. "basico" se deja: sigue siendo el panel con el que arranca
  // automaticamente un usuario nuevo que todavia no tiene ningun panel guardado (ver
  // arrecifeLoadBoards), para que no abra Mi Arrecife por primera vez con la pantalla vacía.
  const ARRECIFE_TEMPLATES = [
    { id:'basico', label:'Básico', desc:'Para empezar: lo esencial de un vistazo.',
      widgetIds:['w-fngsummary','w-halvingbar','w-dombtc','w-news-cripto','w-calendario'] },
  ];

  // ---- helpers genéricos de reparentar: dejan un <!--comentario--> en el lugar original y lo
  // devuelven ahí tal cual al desmontar, sin importar qué tan profundo viva el nodo ----
  function arrecifeDetachToPlaceholder(key, node){
    if(!node || node.dataset.arrecifePlaceholderKey) return node; // ya está montado, no lo toques dos veces
    const placeholder = document.createComment('arrecife:' + key);
    node.parentNode.insertBefore(placeholder, node);
    node.dataset.arrecifePlaceholderKey = key;
    arrecifePlaceholders[key] = placeholder;
    return node;
  }
  function arrecifeRestoreFromPlaceholder(key, node){
    const placeholder = arrecifePlaceholders[key];
    if(!placeholder || !placeholder.parentNode){
      // el marcador ya no existe (p.ej. se recargó la página a medio camino) - no hay a dónde
      // devolverlo con certeza, así que se deja donde está en vez de perderlo de la vista
      return;
    }
    placeholder.parentNode.insertBefore(node, placeholder);
    placeholder.remove();
    delete arrecifePlaceholders[key];
    delete node.dataset.arrecifePlaceholderKey;
  }
  const arrecifePlaceholders = {};

  function arrecifeMountGenericNode(selectorFn, afterMountFn){
    return function(el){
      const node = selectorFn();
      if(!node) return;
      arrecifeDetachToPlaceholder(this.id, node);
      node.style.display = '';
      el.appendChild(node);
      if(afterMountFn) afterMountFn(node);
    };
  }
  function arrecifeUnmountGenericNode(selectorFn){
    return function(){
      const node = selectorFn();
      if(!node) return;
      arrecifeRestoreFromPlaceholder(this.id, node);
    };
  }

  function arrecifeMountModalWidget(modalId, initFn){
    return function(el){
      const overlay = document.getElementById(modalId);
      if(!overlay) return;
      arrecifeDetachToPlaceholder(this.id, overlay);
      overlay.classList.add('inline-mode');
      el.appendChild(overlay);
      if(initFn) initFn();
    };
  }
  function arrecifeUnmountModalWidget(modalId){
    return function(){
      const overlay = document.getElementById(modalId);
      if(!overlay) return;
      overlay.classList.remove('inline-mode', 'open');
      arrecifeRestoreFromPlaceholder(this.id, overlay);
    };
  }

  // ---- catálogo de los 12 widgets del MVP ----
  const WIDGET_REGISTRY = {
    'w-fngsummary': {
      // Juan, 21-nov-2026: en Mi Arrecife este widget montaba la "pantallita" chica de la home
      // (Panorama del Mercado, #fngSectionBox - solo el número y la barra) en vez del panel
      // completo de Sonar de Mercado (gauge + gráfico histórico) - "debería ponerse lo que está
      // en el sonar de mercado, no esa pantalla chiquitica". Mismo patrón que w-dombtc: monta el
      // .indic-panel real y dispara su carga diferida (ensureFngLoaded) la primera vez.
      // family:'chart' (antes 'kpi') para que un widget NUEVO se agregue con el tamaño por
      // defecto de un gráfico (6x5), no el de un KPI chico (3x2) - uno ya guardado de antes sigue
      // con el tamaño que tenía, Juan puede arrastrarlo para agrandarlo si le queda justo.
      id:'w-fngsummary', label:'Índice de Miedo y Codicia', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="fng"]'), () => { if(typeof ensureFngLoaded === 'function') ensureFngLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="fng"]')),
    },
    'w-halvingbar': {
      id:'w-halvingbar', label:'Próximo Halving', family:'kpi',
      mount: arrecifeMountGenericNode(() => document.querySelector('.dom-card.halving')),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.dom-card.halving')),
    },
    'w-dombtc': {
      id:'w-dombtc', label:'Dominancia BTC', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="dombtc"]'), () => { if(typeof ensureDomBtcLoaded === 'function') ensureDomBtcLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="dombtc"]')),
    },
    'w-m2supply': {
      id:'w-m2supply', label:'M2 (Oferta Monetaria)', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="m2supply"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('m2supply'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="m2supply"]')),
    },
    'w-vixindex': {
      id:'w-vixindex', label:'VIX', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="vixindex"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('vixindex'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="vixindex"]')),
    },
    'w-netliquidity': {
      id:'w-netliquidity', label:'Liquidez Neta', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="netliquidity"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('netliquidity'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="netliquidity"]')),
    },
    // ---- Fase 2 (lote 1): los 20 gráficos restantes que comparten el mismo patrón
    // renderDomChart/DOM_CHART_DEFS que dombtc/m2supply/vixindex/netliquidity de arriba (ver
    // docs/arrecife-widget-inventario.md, sección 1) - mismo mount/unmount genérico, cada uno
    // con su propio ensureXLoaded ya existente (nunca se reimplementa el fetch) ----
    'w-domratio': {
      id:'w-domratio', label:'Rotación ETH.D/BTC.D', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="domratio"]'), () => { if(typeof ensureDomRatioLoaded === 'function') ensureDomRatioLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="domratio"]')),
    },
    'w-domall': {
      id:'w-domall', label:'Descompresión Cripto', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="domall"]'), () => { if(typeof ensureDomAllLoaded === 'function') ensureDomAllLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="domall"]')),
    },
    'w-domusdt': {
      id:'w-domusdt', label:'Dominancia USDT', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="domusdt"]'), () => { if(typeof ensureDomUsdtLoaded === 'function') ensureDomUsdtLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="domusdt"]')),
    },
    'w-othersbtc': {
      id:'w-othersbtc', label:'OTHERS/BTC', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="othersbtc"]'), () => { if(typeof ensureOthersBtcLoaded === 'function') ensureOthersBtcLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="othersbtc"]')),
    },
    'w-ethpmi': {
      id:'w-ethpmi', label:'ETH + PMI Manufacturero', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethpmi"]'), () => { if(typeof ensureEthPmiLoaded === 'function') ensureEthPmiLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethpmi"]')),
    },
    'w-ethbtc': {
      id:'w-ethbtc', label:'ETH/BTC', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethbtc"]'), () => { if(typeof ensureEthBtcLoaded === 'function') ensureEthBtcLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethbtc"]')),
    },
    'w-altfever': {
      id:'w-altfever', label:'Euforia de Altcoins', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="altfever"]'), () => { if(typeof ensureAltFeverLoaded === 'function') ensureAltFeverLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="altfever"]')),
    },
    'w-ethvsalt': {
      id:'w-ethvsalt', label:'ETH vs Altcoins', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethvsalt"]'), () => { if(typeof ensureEthVsAltLoaded === 'function') ensureEthVsAltLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethvsalt"]')),
    },
    'w-dxy': {
      id:'w-dxy', label:'Índice del Dólar (DXY)', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="dxy"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('dxy'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="dxy"]')),
    },
    'w-pmius': {
      id:'w-pmius', label:'PMI Manufacturero', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="pmius"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('pmius'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="pmius"]')),
    },
    'w-payrolls': {
      id:'w-payrolls', label:'Nómina No Agrícola', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="payrolls"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('payrolls'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="payrolls"]')),
    },
    'w-unrate': {
      id:'w-unrate', label:'Tasa de Desempleo', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="unrate"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('unrate'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="unrate"]')),
    },
    'w-icsa': {
      id:'w-icsa', label:'Solicitudes Semanales de Desempleo', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="icsa"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('icsa'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="icsa"]')),
    },
    'w-cpi': {
      id:'w-cpi', label:'Inflación CPI', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="cpi"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('cpi'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="cpi"]')),
    },
    'w-cpiyoy': {
      id:'w-cpiyoy', label:'Inflación Interanual (CPI YoY)', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="cpiyoy"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('cpiyoy'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="cpiyoy"]')),
    },
    'w-pce': {
      id:'w-pce', label:'PCE', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="pce"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('pce'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="pce"]')),
    },
    'w-ppi': {
      id:'w-ppi', label:'PPI', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ppi"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('ppi'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ppi"]')),
    },
    'w-fedfundsrate': {
      id:'w-fedfundsrate', label:'Tasa de la Fed', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="fedfundsrate"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('fedfundsrate'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="fedfundsrate"]')),
    },
    'w-gdpgrowth': {
      id:'w-gdpgrowth', label:'PIB (Crecimiento Real)', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="gdpgrowth"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('gdpgrowth'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="gdpgrowth"]')),
    },
    'w-fedbalance': {
      id:'w-fedbalance', label:'Balance de la Fed', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="fedbalance"]'), () => { if(typeof ensureMacroChartLoaded === 'function') ensureMacroChartLoaded('fedbalance'); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="fedbalance"]')),
    },
    // ---- Fase 2 (lote 2): los ~25 gráficos "a mano" que NO pasan por renderDomChart/
    // DOM_CHART_DEFS (cada uno con su propia función de render y su propio ensureXLoaded, ver
    // docs/arrecife-widget-inventario.md sección 3) - mismo mount/unmount genérico de siempre.
    // Excluido a propósito: "treascb" (Costo Base Institucional) - su .indic-panel es solo texto
    // explicativo (.calc-disclaimer), no tiene gráfico ni fetch propio que montar.
    'w-btcaapl': {
      id:'w-btcaapl', label:'BTC/AAPL', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcaapl"]'), () => { if(typeof ensureBtcAaplLoaded === 'function') ensureBtcAaplLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcaapl"]')),
    },
    'w-btcmacro': {
      id:'w-btcmacro', label:'BTC + datos macroeconómicos', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcmacro"]'), () => { if(typeof ensureBtcMacroLoaded === 'function') ensureBtcMacroLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcmacro"]')),
    },
    'w-btcreturns': {
      id:'w-btcreturns', label:'Retornos de Bitcoin', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcreturns"]'), () => { if(typeof ensureBtcReturnsLoaded === 'function') ensureBtcReturnsLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcreturns"]')),
    },
    'w-btctrends': {
      id:'w-btctrends', label:'BTC + Google Trends', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="btctrends"]'), () => { if(typeof ensureBtcTrendsLoaded === 'function') ensureBtcTrendsLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="btctrends"]')),
    },
    'w-btcxau': {
      id:'w-btcxau', label:'BTC/XAU', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcxau"]'), () => { if(typeof ensureBtcXauLoaded === 'function') ensureBtcXauLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="btcxau"]')),
    },
    'w-cbpremium': {
      id:'w-cbpremium', label:'Coinbase Premium', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="cbpremium"]'), () => { if(typeof ensureCbpLoaded === 'function') ensureCbpLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="cbpremium"]')),
    },
    'w-ciclosoporte': {
      id:'w-ciclosoporte', label:'Techo anterior', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ciclosoporte"]'), () => { if(typeof ensureCicloSoporteLoaded === 'function') ensureCicloSoporteLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ciclosoporte"]')),
    },
    'w-ema200': {
      id:'w-ema200', label:'Medias móviles 200', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ema200"]'), () => { if(typeof ensureEma200Loaded === 'function') ensureEma200Loaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ema200"]')),
    },
    'w-epochpl': {
      id:'w-epochpl', label:'% Supply en pérdida por época', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="epochpl"]'), () => { if(typeof ensureEpochPlLoaded === 'function') ensureEpochPlLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="epochpl"]')),
    },
    'w-ethlogreg': {
      id:'w-ethlogreg', label:'Bandas log de ETH', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethlogreg"]'), () => { if(typeof ensureEthLogRegLoaded === 'function') ensureEthLogRegLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethlogreg"]')),
    },
    'w-ethreturns': {
      id:'w-ethreturns', label:'Retornos de Ethereum', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethreturns"]'), () => { if(typeof ensureEthReturnsLoaded === 'function') ensureEthReturnsLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethreturns"]')),
    },
    'w-ethvwap': {
      id:'w-ethvwap', label:'VWAP anclado de ETH', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethvwap"]'), () => { if(typeof ensureEthVwapLoaded === 'function') ensureEthVwapLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ethvwap"]')),
    },
    'w-govtreasuries': {
      id:'w-govtreasuries', label:'Reservas gubernamentales', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="govtreasuries"]'), () => { if(typeof ensureGovTreasuriesLoaded === 'function') ensureGovTreasuriesLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="govtreasuries"]')),
    },
    'w-halving': {
      id:'w-halving', label:'Ciclos de halving', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="halving"]'), () => { if(typeof ensureHalvingLoaded === 'function') ensureHalvingLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="halving"]')),
    },
    'w-longshort': {
      id:'w-longshort', label:'Ratio largo/corto', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="longshort"]'), () => { if(typeof ensureLongShortLoaded === 'function') ensureLongShortLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="longshort"]')),
    },
    'w-ma4y': {
      id:'w-ma4y', label:'Media móvil de 4 años', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="ma4y"]'), () => { if(typeof ensureMa4yLoaded === 'function') ensureMa4yLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="ma4y"]')),
    },
    'w-optionsoi': {
      id:'w-optionsoi', label:'Interés abierto en opciones', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="optionsoi"]'), () => { if(typeof ensureOptionsOiLoaded === 'function') ensureOptionsOiLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="optionsoi"]')),
    },
    'w-others': {
      id:'w-others', label:'OTHERS EMA200', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="others"]'), () => { if(typeof ensureOthersLoaded === 'function') ensureOthersLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="others"]')),
    },
    'w-picycle': {
      id:'w-picycle', label:'Techo Pi Cycle', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="picycle"]'), () => { if(typeof ensurePicycleLoaded === 'function') ensurePicycleLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="picycle"]')),
    },
    'w-pisomercado': {
      id:'w-pisomercado', label:'Pulso de fondo', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="pisomercado"]'), () => { if(typeof ensureMfloorLoaded === 'function') ensureMfloorLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="pisomercado"]')),
    },
    'w-rainbow': {
      id:'w-rainbow', label:'Rainbow Chart', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="rainbow"]'), () => { if(typeof ensureRainbowLoaded === 'function') ensureRainbowLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="rainbow"]')),
    },
    'w-rsimensual': {
      id:'w-rsimensual', label:'RSI mensual', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="rsimensual"]'), () => { if(typeof ensureRsiLoaded === 'function') ensureRsiLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="rsimensual"]')),
    },
    'w-sthmvrv': {
      id:'w-sthmvrv', label:'STH-MVRV', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="sthmvrv"]'), () => { if(typeof ensureSthMvrvLoaded === 'function') ensureSthMvrvLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="sthmvrv"]')),
    },
    'w-total2': {
      id:'w-total2', label:'TOTAL2 EMA200', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="total2"]'), () => { if(typeof ensureTotal2Loaded === 'function') ensureTotal2Loaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="total2"]')),
    },
    'w-treasuries': {
      id:'w-treasuries', label:'Balances corporativos', family:'chart',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="treasuries"]'), () => { if(typeof ensureTreasuriesLoaded === 'function') ensureTreasuriesLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="treasuries"]')),
    },
    'w-calc-futuros': {
      id:'w-calc-futuros', label:'Calculadora de Futuros', family:'calc',
      mount: arrecifeMountModalWidget('calcModal', () => { if(typeof setFuturesMode === 'function') setFuturesMode('usdtm'); }),
      unmount: arrecifeUnmountModalWidget('calcModal'),
    },
    'w-calc-dca': {
      id:'w-calc-dca', label:'Simulador de DCA', family:'calc',
      mount: arrecifeMountModalWidget('dcaModal', () => {
        if(typeof setDcaMode === 'function') setDcaMode('buy');
        if(typeof initDcaDates === 'function') initDcaDates();
        if(typeof updateDcaCountPreview === 'function') updateDcaCountPreview();
      }),
      unmount: arrecifeUnmountModalWidget('dcaModal'),
    },
    'w-calc-quiz': {
      id:'w-calc-quiz', label:'Perfil de Riesgo', family:'calc',
      mount: arrecifeMountModalWidget('quizModal', () => { if(typeof resetQuiz === 'function') resetQuiz(); }),
      unmount: arrecifeUnmountModalWidget('quizModal'),
    },
    'w-news-cripto': {
      id:'w-news-cripto', label:'Noticias — Mercado cripto', family:'news',
      // el fetch real de esta categoría solo arranca cuando #eventsNewsBlock (su ubicación
      // original, NO lo que se mueve aquí) entra en pantalla - como ese contenedor se queda
      // vacío y oculto en otra categoría mientras el widget vive en el dashboard, nunca pasaría
      // eso solo - ensureEventsNewsLoaded fuerza la carga de "crypto" sin depender de eso
      mount: arrecifeMountGenericNode(() => { const list = document.getElementById('eventsNewsCrypto'); return list ? list.closest('.events-card') : null; }, () => { if(typeof window.ensureEventsNewsLoaded === 'function') window.ensureEventsNewsLoaded('crypto'); }),
      unmount: arrecifeUnmountGenericNode(() => document.getElementById('eventsNewsCrypto') ? document.getElementById('eventsNewsCrypto').closest('.events-card') : null),
    },
    'w-calendario': {
      id:'w-calendario', label:'Calendario Económico', family:'calendar',
      // mismo motivo que w-news-cripto: #eventsCalendarBlock (no lo que se mueve) es lo que
      // vigila el IntersectionObserver real, así que se fuerza la carga aparte
      mount: arrecifeMountGenericNode(() => { const block = document.getElementById('eventsCalendarBlock'); return block ? block.querySelector('.events-card') : null; }, () => { if(typeof window.ensureEventsCalendarLoaded === 'function') window.ensureEventsCalendarLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => { const block = document.getElementById('eventsCalendarBlock'); return block ? block.querySelector('.events-card') : null; }),
    },
    'w-youtube-live': (function(){
      const baseUnmount = arrecifeUnmountGenericNode(() => document.getElementById('eventsYtChannelList') ? document.getElementById('eventsYtChannelList').closest('.events-card') : null);
      return {
        id:'w-youtube-live', label:'Conferencias en Vivo', family:'video',
        mount: arrecifeMountGenericNode(() => { const list = document.getElementById('eventsYtChannelList'); return list ? list.closest('.events-card') : null; }),
        // Juan ya había reportado antes (ver window.teardownEventsYtPlayer más arriba) que salir
        // de la página normal de Conferencias en Vivo dejaba el audio sonando de fondo - eso se
        // arregló ahí, pero este widget del dashboard es un camino DISTINTO para llegar al mismo
        // <iframe> y se quedó sin el mismo arreglo: reparentar el nodo de vuelta a su lugar
        // original (lo que hace arrecifeUnmountGenericNode/baseUnmount) mueve el <iframe> en el
        // DOM, y YouTube lo recarga al moverlo - como su src ya trae "&autoplay=1" integrado
        // desde que se montó, la recarga lo vuelve a reproducir solo, ignorando que la persona ya
        // le había dado pausa/mute (bug reportado: "me salgo al menú principal... y se empieza a
        // reproducir otra vez"). Por eso hay que destruir el reproductor PRIMERO (como ya hace
        // teardownEventsYtPlayer al salir de la página normal) y solo DESPUÉS mover el nodo.
        unmount: function(){
          if(typeof window.teardownEventsYtPlayer === 'function') window.teardownEventsYtPlayer();
          baseUnmount.apply(this, arguments);
        },
      };
    })(),
    // ---- Fase 2 (lote 3): las 18 calculadoras/referencias que faltaban (ver
    // docs/arrecife-widget-inventario.md sección 4) - mismo arrecifeMountModalWidget/
    // arrecifeUnmountModalWidget ya probado con calcModal/dcaModal/quizModal. El initFn de cada
    // una replica SOLO la parte de "refrescar contenido" que su propio open*Modal() normal hace
    // (nunca se llama openXModal()/closeXModal() directo - esas funciones también navegan de
    // categoría, empujan ruta/historial, etc., que no tiene sentido dentro del dashboard) ----
    'w-calc-rentabilidad': {
      id:'w-calc-rentabilidad', label:'Calculadora de Rentabilidad', family:'calc',
      mount: arrecifeMountModalWidget('profitModal'),
      unmount: arrecifeUnmountModalWidget('profitModal'),
    },
    'w-calc-breakeven': {
      id:'w-calc-breakeven', label:'Calculadora de Break-even', family:'calc',
      mount: arrecifeMountModalWidget('breakevenModal', () => {
        if(typeof computeBreakeven === 'function') computeBreakeven();
        if(typeof setRandomPromoText === 'function') setRandomPromoText('promoTextBreakeven');
      }),
      unmount: arrecifeUnmountModalWidget('breakevenModal'),
    },
    'w-calc-mcap': {
      id:'w-calc-mcap', label:'Comparador de Market Cap', family:'calc',
      mount: arrecifeMountModalWidget('mcapCompareModal', () => {
        if(typeof mcapMySelected !== 'undefined' && (!mcapMySelected.marketCap || !mcapTargetSelected.marketCap)){
          if(typeof refreshMcapBothAssets === 'function') refreshMcapBothAssets();
        } else if(typeof computeMcapActive === 'function') computeMcapActive();
        if(typeof setRandomPromoText === 'function') setRandomPromoText('promoTextMcap');
      }),
      unmount: arrecifeUnmountModalWidget('mcapCompareModal'),
    },
    'w-calc-fifreedom': {
      id:'w-calc-fifreedom', label:'Tiempo hasta la Libertad Financiera', family:'calc',
      mount: arrecifeMountModalWidget('fiFreedomModal', () => {
        if(typeof computeFiFreedom === 'function') computeFiFreedom();
        if(typeof setRandomPromoText === 'function') setRandomPromoText('promoTextFi');
      }),
      unmount: arrecifeUnmountModalWidget('fiFreedomModal'),
    },
    'w-calc-unitconv': {
      id:'w-calc-unitconv', label:'Conversor de Unidades', family:'calc',
      mount: arrecifeMountModalWidget('unitConverterModal', () => { if(typeof refreshUnitConverterPrices === 'function') refreshUnitConverterPrices(); }),
      unmount: arrecifeUnmountModalWidget('unitConverterModal'),
    },
    'w-calc-pct': {
      id:'w-calc-pct', label:'Calculadora de Porcentajes', family:'calc',
      mount: arrecifeMountModalWidget('pctCalcModal', () => { if(typeof computeAllPct === 'function') computeAllPct(); }),
      unmount: arrecifeUnmountModalWidget('pctCalcModal'),
    },
    'w-calc-tzclock': {
      id:'w-calc-tzclock', label:'Reloj de Zona Horaria', family:'calc',
      // único de este lote con un timer propio: openTzClockModal()/closeTzClockModal() arrancan/
      // paran un setInterval(updateTzClock,1000) mientras el modal está "abierto" normalmente -
      // arrecifeMountModalWidget solo mueve el DOM, así que aquí se replica a mano ese arranque/
      // parada (nunca se llama a esas funciones directo: openModalGeneric navega de categoría/
      // empuja ruta, sin sentido dentro del dashboard)
      mount: arrecifeMountModalWidget('tzClockModal', () => {
        if(typeof updateTzClock === 'function') updateTzClock();
        if(typeof tzClockInterval !== 'undefined'){
          if(tzClockInterval) clearInterval(tzClockInterval);
          tzClockInterval = setInterval(updateTzClock, 1000);
        }
      }),
      unmount: function(){
        if(typeof tzClockInterval !== 'undefined' && tzClockInterval){ clearInterval(tzClockInterval); tzClockInterval = null; }
        arrecifeUnmountModalWidget('tzClockModal').call(this);
      },
    },
    'w-calc-fees': {
      id:'w-calc-fees', label:'Calculadora de Comisiones', family:'calc',
      mount: arrecifeMountModalWidget('feesModal', () => {
        if(typeof computeFees === 'function') computeFees();
        if(typeof setRandomPromoText === 'function') setRandomPromoText('promoTextFees');
      }),
      unmount: arrecifeUnmountModalWidget('feesModal'),
    },
    'w-calc-correlacion': {
      id:'w-calc-correlacion', label:'Monitor de Correlación', family:'calc',
      mount: arrecifeMountModalWidget('correlationModal'),
      unmount: arrecifeUnmountModalWidget('correlationModal'),
    },
    'w-calc-walletcompare': {
      id:'w-calc-walletcompare', label:'Comparador de Wallets', family:'calc',
      mount: arrecifeMountModalWidget('walletCompareModal', () => {
        if(typeof computeWalletCompare === 'function') computeWalletCompare();
        if(typeof renderWcCompareTable === 'function') renderWcCompareTable();
      }),
      unmount: arrecifeUnmountModalWidget('walletCompareModal'),
    },
    'w-calc-approvals': {
      id:'w-calc-approvals', label:'Verificar Aprobaciones', family:'calc',
      mount: arrecifeMountModalWidget('approvalsModal', () => { if(typeof renderApprovals === 'function') renderApprovals(); }),
      unmount: arrecifeUnmountModalWidget('approvalsModal'),
    },
    'w-calc-inheritance': {
      id:'w-calc-inheritance', label:'Herencia Digital', family:'calc',
      mount: arrecifeMountModalWidget('inheritanceModal', () => { if(typeof renderInheritance === 'function') renderInheritance(); }),
      unmount: arrecifeUnmountModalWidget('inheritanceModal'),
    },
    'w-calc-tokenscanner': {
      id:'w-calc-tokenscanner', label:'Analizador de Token', family:'calc',
      mount: arrecifeMountModalWidget('tokenScannerModal'),
      unmount: arrecifeUnmountModalWidget('tokenScannerModal'),
    },
    'w-calc-checklist': {
      id:'w-calc-checklist', label:'Checklist de Seguridad', family:'calc',
      mount: arrecifeMountModalWidget('checklistModal', () => { if(typeof renderChecklist === 'function') renderChecklist(); }),
      unmount: arrecifeUnmountModalWidget('checklistModal'),
    },
    'w-calc-portafolio': {
      id:'w-calc-portafolio', label:'Simulador de Portafolio', family:'calc',
      mount: arrecifeMountModalWidget('portfolioModal'),
      unmount: arrecifeUnmountModalWidget('portfolioModal'),
    },
    'w-glosario': {
      id:'w-glosario', label:'Glosario Cripto', family:'table',
      mount: arrecifeMountModalWidget('glossaryModal', () => {
        if(typeof renderWordOfDay === 'function') renderWordOfDay();
        if(typeof renderGlossAzRow === 'function') renderGlossAzRow();
        if(typeof renderGlossFilterRow === 'function') renderGlossFilterRow();
        if(typeof renderGlossaryList === 'function') renderGlossaryList();
      }),
      unmount: arrecifeUnmountModalWidget('glossaryModal'),
    },
    'w-mistakes': {
      id:'w-mistakes', label:'Biblioteca de Errores Comunes', family:'table',
      mount: arrecifeMountModalWidget('mistakesModal', () => {
        if(typeof renderMistakesFilterRow === 'function') renderMistakesFilterRow();
        if(typeof renderMistakesList === 'function') renderMistakesList();
      }),
      unmount: arrecifeUnmountModalWidget('mistakesModal'),
    },
    'w-manual': {
      id:'w-manual', label:'Manual del Depredador', family:'table',
      mount: arrecifeMountModalWidget('manualModal', () => {
        if(typeof renderManualFilterRow === 'function') renderManualFilterRow();
        if(typeof renderManualList === 'function') renderManualList();
      }),
      unmount: arrecifeUnmountModalWidget('manualModal'),
    },
    // ---- Fase 2 (lote 3): segundo widget de noticias, mismo patrón exacto de w-news-cripto -
    // #eventsNewsCrypto y #eventsNewsMacro son dos .events-card HERMANOS independientes dentro
    // de #eventsNewsBlock (confirmado en el HTML), no uno anidado en el otro ----
    'w-news-macro': {
      id:'w-news-macro', label:'Noticias — Contexto financiero global', family:'news',
      mount: arrecifeMountGenericNode(() => { const list = document.getElementById('eventsNewsMacro'); return list ? list.closest('.events-card') : null; }, () => { if(typeof window.ensureEventsNewsLoaded === 'function') window.ensureEventsNewsLoaded('macro'); }),
      unmount: arrecifeUnmountGenericNode(() => document.getElementById('eventsNewsMacro') ? document.getElementById('eventsNewsMacro').closest('.events-card') : null),
    },
    // ---- Fase 2 (lote 3): los 2 radares (ver docs/arrecife-widget-inventario.md sección 7) -
    // el contenedor correcto a reparentar es el .indic-panel COMPLETO (data-indic="delistradar"/
    // "newlistradar"), NO el #delistRadarWrap/#newListRadarWrap interno que proponía el doc: ese
    // wrap vive display:none hasta que cargan los datos, con el loading/error como HERMANOS
    // fuera de él dentro de indic-chart-body - mover solo el wrap habría dejado el loading/error
    // atrás en su ubicación original, mostrando un hueco vacío durante la primera carga. El
    // .indic-panel completo sí incluye loading+error+wrap+disclaimer juntos, igual que todos los
    // demás widgets de gráfico. Tabs, filtro de activo, buscador, Mi Lista (favoritos),
    // paginación y la grilla de exchanges YA viven todos dentro de ese mismo wrap (confirmado
    // leyendo el HTML) - se reparentan de un solo golpe, nada queda suelto afuera. El countdown
    // en vivo de cada aviso (tickDelistCountdowns, cada 1s) es un setInterval GLOBAL que ya
    // corría desde que carga la página entera, independiente de este widget - vuelve a buscar
    // sus elementos [data-countdown] por selector en cada tick, así que sigue funcionando sin
    // cambios sin importar en qué parte del DOM estén en ese momento. ----
    'w-radar-delist': {
      id:'w-radar-delist', label:'Radar de Deslistados', family:'table',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="delistradar"]'), () => { if(typeof ensureDelistRadarLoaded === 'function') ensureDelistRadarLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="delistradar"]')),
    },
    'w-radar-newlist': {
      id:'w-radar-newlist', label:'Radar de Nuevos Listados', family:'table',
      mount: arrecifeMountGenericNode(() => document.querySelector('.indic-panel[data-indic="newlistradar"]'), () => { if(typeof ensureNewListRadarLoaded === 'function') ensureNewListRadarLoaded(); }),
      unmount: arrecifeUnmountGenericNode(() => document.querySelector('.indic-panel[data-indic="newlistradar"]')),
    },
    // "Precio Rápido" (pedido de Juan, 21-nov-2026): a diferencia de TODOS los demás widgets de
    // arriba (una sola instancia, reparentan contenido que ya vive en otra parte del sitio), este
    // se puede agregar CUANTAS VECES se quiera, cada uno con su propia cripto/acción/índice
    // elegida por búsqueda. Esta entrada 'w-quote-template' es SOLO para que aparezca en el
    // catálogo "Agregar widget" - nunca se monta de verdad bajo este id (arrecifeAddWidgetToGrid
    // la detecta y genera un id nuevo de instancia en su lugar, ver más abajo), así que nunca
    // sale deshabilitada como "ya agregado".
    'w-quote-template': {
      id:'w-quote-template', label:'Precio Rápido', family:'kpi',
      mount: function(){}, unmount: function(){},
    },
  };

  // ==================== "Precio Rápido": widget multi-instancia (buscador + cotización) ========
  // Rediseño 21-nov-2026: Juan vio en producción que el símbolo BTCUSDT fallaba en el widget de
  // TradingView ("este símbolo solo está disponible en TradingView") y de una vez rechazó TODO el
  // enfoque de embeber un widget de terceros: "la idea es que fuera de la API de Binance, una
  // construcción propia, no una integración... fondo azul, precio blanco, variación roja, el logo
  // de Bitcoin". Las criptos (kind:'crypto') salen de Binance en vivo vía websocket, igual que el
  // ticker principal del sitio. Segundo ajuste el mismo día: Juan pidió de vuelta índices/materias
  // primas ("pongo SP pero no sale nada, Nasdaq y no sale nada") - como Binance NO los tiene (es un
  // exchange de cripto), esos (kind:'index'/'commodity') usan el MISMO mecanismo de ETF-proxy +
  // escala que ya corre en producción en el ticker principal y en la herramienta de Inversión (ver
  // CURATED_INDICES/CURATED_COMMODITIES más arriba) - Twelve Data, no Binance, pero sigue siendo
  // construcción propia (cero iframes). Por eso estos dos NO admiten texto libre como la cripto: el
  // proxy ETF hay que mapearlo a mano, no se puede adivinar - solo se eligen de la lista curada.
  const ARRECIFE_QUOTE_SYMBOLS = [
    { kind:'crypto', q:'bitcoin btc', label:'Bitcoin (BTC)', binance:'btcusdt', cgid:'bitcoin' },
    { kind:'crypto', q:'ethereum eth', label:'Ethereum (ETH)', binance:'ethusdt', cgid:'ethereum' },
    { kind:'crypto', q:'solana sol', label:'Solana (SOL)', binance:'solusdt', cgid:'solana' },
    { kind:'crypto', q:'hyperliquid hype', label:'Hyperliquid (HYPE)', binance:'hypeusdt', cgid:'hyperliquid' },
    { kind:'crypto', q:'xrp ripple', label:'XRP', binance:'xrpusdt', cgid:'ripple' },
    { kind:'crypto', q:'bnb binance coin', label:'BNB', binance:'bnbusdt', cgid:'binancecoin' },
    { kind:'crypto', q:'dogecoin doge', label:'Dogecoin (DOGE)', binance:'dogeusdt', cgid:'dogecoin' },
    { kind:'crypto', q:'cardano ada', label:'Cardano (ADA)', binance:'adausdt', cgid:'cardano' },
    { kind:'crypto', q:'toncoin ton', label:'Toncoin (TON)', binance:'tonusdt', cgid:'the-open-network' },
    { kind:'crypto', q:'avalanche avax', label:'Avalanche (AVAX)', binance:'avaxusdt', cgid:'avalanche-2' },
    { kind:'crypto', q:'chainlink link', label:'Chainlink (LINK)', binance:'linkusdt', cgid:'chainlink' },
    { kind:'crypto', q:'polkadot dot', label:'Polkadot (DOT)', binance:'dotusdt', cgid:'polkadot' },
    { kind:'crypto', q:'litecoin ltc', label:'Litecoin (LTC)', binance:'ltcusdt', cgid:'litecoin' },
    { kind:'index', q:'sp500 s&p500 spx', label:'S&P 500', symbol:'SPX', proxy:'SPY', scale:10.0 },
    { kind:'index', q:'dow jones dji', label:'Dow Jones', symbol:'DJI', proxy:'DIA', scale:100.0 },
    { kind:'index', q:'nasdaq nasdaq100 ndx', label:'Nasdaq 100', symbol:'NDX', proxy:'QQQ', scale:40.0 },
    { kind:'index', q:'russell 2000 rut', label:'Russell 2000', symbol:'RUT', proxy:'IWM', scale:10.0 },
    { kind:'commodity', q:'oro gold xau', label:'Oro (XAU/USD)', symbol:'XAU/USD', proxy:'GLD', scale:10.95 },
    { kind:'commodity', q:'plata silver xag', label:'Plata (XAG/USD)', symbol:'XAG/USD', proxy:'SLV', scale:1.09 },
    { kind:'commodity', q:'petroleo oil wti', label:'Petróleo WTI', symbol:'WTI/USD', proxy:'USO', scale:0.60 },
    { kind:'commodity', q:'petroleo brent', label:'Petróleo Brent', symbol:'BRENT/USD', proxy:'BNO', scale:1.66 },
  ];
  const ARRECIFE_QUOTE_CGID = {};
  ARRECIFE_QUOTE_SYMBOLS.forEach(it => { if(it.binance) ARRECIFE_QUOTE_CGID[it.binance.toUpperCase()] = it.cgid; });
  // devuelve un descriptor completo (no un simple string) porque, a diferencia de la cripto, un
  // índice/materia prima necesita cargar con su proxy+escala para poder pedirle el precio a
  // Twelve Data más adelante (ver renderQuote)
  function arrecifeResolveQuoteSymbol(raw){
    const text = (raw || '').trim();
    if(!text) return null;
    const low = text.toLowerCase();
    const hit = ARRECIFE_QUOTE_SYMBOLS.find(it => it.label.toLowerCase() === low || it.q.split(' ').indexOf(low) !== -1);
    if(hit){
      if(hit.kind === 'crypto') return { kind:'crypto', binance: hit.binance.toUpperCase(), symbol: hit.binance.toUpperCase() };
      return { kind: hit.kind, label: hit.label, symbol: hit.symbol, proxy: hit.proxy, scale: hit.scale };
    }
    // no está en la lista curada: índices/materias primas necesitan un proxy de ETF ya mapeado a
    // mano (no se pueden adivinar), así que el texto libre SOLO se interpreta como cripto - se
    // asume que ya es (o casi es) un ticker de Binance tal cual, agregándole USDT si hace falta
    const clean = text.toUpperCase().replace(/\s+/g, '').replace(/^BINANCE:/, '');
    if(!clean) return null;
    const ticker = clean.endsWith('USDT') ? clean : clean + 'USDT';
    return { kind:'crypto', binance: ticker, symbol: ticker };
  }
  // los paneles guardados ANTES de este rediseño traían un string plano (ej. "BTCUSDT", o aún más
  // viejo "BINANCE:BTCUSDT"/"NASDAQ:AAPL") en vez del descriptor nuevo - se migran al vuelo; el
  // formato ya nuevo (objeto) simplemente se reutiliza tal cual.
  function arrecifeNormalizeLegacySymbol(raw){
    if(!raw) return null;
    if(typeof raw === 'object') return raw;
    const s = String(raw).trim();
    if(!s) return null;
    const up = s.toUpperCase();
    const ticker = up.indexOf('BINANCE:') === 0 ? up.slice('BINANCE:'.length) : (up.indexOf(':') !== -1 ? null : up);
    if(!ticker) return null; // formato viejo con otra bolsa (ya no soportado tal cual) - vuelve al buscador
    return { kind:'crypto', binance: ticker, symbol: ticker };
  }
  // el logo del activo se trae de CoinGecko (mismo mecanismo/cache que ya usa el ticker superior
  // del sitio, ver CACHE_KEY 'skc_ticker_icons_v3' más abajo) pero por-símbolo y a demanda, ya que
  // aquí no se conoce de antemano qué criptos va a pedir cada usuario
  const ARRECIFE_QUOTE_LOGO_CACHE_KEY = 'skc_quote_logo_cache_v1';
  function arrecifeQuoteLogoUrl(cgid, cb){
    if(!cgid){ cb(null); return; }
    let cache = {};
    try{ cache = JSON.parse(localStorage.getItem(ARRECIFE_QUOTE_LOGO_CACHE_KEY) || '{}'); }catch(e){}
    if(cache[cgid]){ cb(cache[cgid]); return; }
    if(typeof cgUrl !== 'function'){ cb(null); return; }
    fetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + encodeURIComponent(cgid)))
      .then(r => r.json())
      .then(list => {
        const c = (list || [])[0];
        const url = c && c.image ? c.image.replace('/large/', '/small/') : null;
        if(url){ cache[cgid] = url; try{ localStorage.setItem(ARRECIFE_QUOTE_LOGO_CACHE_KEY, JSON.stringify(cache)); }catch(e){} }
        cb(url);
      })
      .catch(() => cb(null));
  }
  // mini-gráfico real (pedido por Juan viendo el sparkline de CoinMarketCap): cierres por hora de
  // las últimas 24h, directo de la misma API pública de klines de Binance que ya usa el sitio en
  // otros gráficos (ver fetchBinanceKlines más arriba) - sin proxy, sin llave, CORS ya permitido
  function arrecifeFetchQuoteSparkline(sym, cb){
    fetch('https://api.binance.com/api/v3/klines?symbol=' + sym + '&interval=1h&limit=24')
      .then(r => { if(!r.ok) throw new Error('binance klines failed'); return r.json(); })
      .then(rows => cb((rows || []).map(r => parseFloat(r[4])).filter(isFinite)))
      .catch(() => cb(null));
  }
  // precio+variación de un índice/materia prima: mismo mecanismo de ETF-proxy que ya corre en
  // producción en el ticker principal (ver refreshIndices más abajo) - el % de variación del ETF
  // proxy es igual al del índice real (un factor de escala no cambia un % relativo), solo el
  // PRECIO mostrado necesita el "* scale" para aproximar el nivel real
  function arrecifeFetchIndexQuote(proxy, scale, cb){
    fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(proxy)))
      .then(r => r.json())
      .then(data => {
        const close = parseFloat(data && data.close), pct = parseFloat(data && data.percent_change);
        if(!isFinite(close)){ cb(null); return; }
        cb({ priceText: '$' + formatPrice(close * scale), pct: isFinite(pct) ? pct : undefined });
      })
      .catch(() => cb(null));
  }
  // Twelve Data gratis es una llave compartida por TODO el sitio (ver comentario junto a
  // refreshIndices) - igual que ahí, se cachea el último valor bueno para no quedar en "—" si un
  // refresco puntual falla por cupo
  const ARRECIFE_QUOTE_IDX_CACHE_KEY = 'skc_quote_idx_cache_v1';
  function arrecifeQuoteIdxCacheGet(proxy){
    try{ return (JSON.parse(localStorage.getItem(ARRECIFE_QUOTE_IDX_CACHE_KEY) || '{}'))[proxy] || null; }catch(e){ return null; }
  }
  function arrecifeQuoteIdxCacheSet(proxy, priceText, pct){
    try{
      const c = JSON.parse(localStorage.getItem(ARRECIFE_QUOTE_IDX_CACHE_KEY) || '{}');
      c[proxy] = { price: priceText, pct: pct };
      localStorage.setItem(ARRECIFE_QUOTE_IDX_CACHE_KEY, JSON.stringify(c));
    }catch(e){}
  }
  // mini-gráfico de un índice/materia prima: time_series del mismo proxy ETF (misma API, mismo
  // endpoint que ya usan los gráficos históricos de Oro/AAPL de otras herramientas) - sin escalar,
  // porque para la FORMA de la línea el factor de escala no importa (solo cambiaría el tamaño del
  // eje, no la tendencia)
  function arrecifeFetchIndexSparkline(proxy, cb){
    fetch(tdUrl('https://api.twelvedata.com/time_series?symbol=' + encodeURIComponent(proxy) + '&interval=1h&outputsize=24'))
      .then(r => r.json())
      .then(data => {
        const values = (data && data.values) || [];
        // Twelve Data manda del más reciente al más viejo - se invierte para dibujar en orden
        const closes = values.map(v => parseFloat(v.close)).filter(isFinite).reverse();
        cb(closes.length >= 2 ? closes : null);
      })
      .catch(() => cb(null));
  }
  // ícono genérico (índices/materias primas no tienen un logo curado como la cripto vía CoinGecko)
  // - contorno simple con currentColor, mismo criterio del resto del sitio para íconos chiquitos
  // (ver CLAUDE.md, sección de íconos de tool-card): nunca un emoji con color forzado
  const ARRECIFE_QUOTE_GENERIC_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V10"/><path d="M10 19V5"/><path d="M16 19v-7"/><path d="M22 19V3"/></svg>';
  function arrecifeQuoteSparklineSvg(closes){
    if(!closes || closes.length < 2) return '';
    const w = 100, h = 26;
    const min = Math.min.apply(null, closes), max = Math.max.apply(null, closes);
    const span = (max - min) || 1;
    const stepX = w / (closes.length - 1);
    const pts = closes.map((c, i) => (i * stepX).toFixed(1) + ',' + (h - ((c - min) / span) * h).toFixed(1)).join(' ');
    const up = closes[closes.length - 1] >= closes[0];
    return '<svg class="arrecife-quote-spark ' + (up ? 'up' : 'down') + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none"><polyline points="' + pts + '"/></svg>';
  }
  // crea (o, al restaurar un panel guardado, recrea) la definición de UNA instancia de "Precio
  // Rápido" - instanceId es único por instancia (ver arrecifeAddWidgetToGrid), nunca se comparte.
  function arrecifeRegisterQuoteInstance(instanceId, initialSymbolRaw){
    if(WIDGET_REGISTRY[instanceId]) return;
    let currentSymbol = arrecifeNormalizeLegacySymbol(initialSymbolRaw);
    let bodyEl = null;
    // websocket propio de ESTA instancia, mismo patrón de reconexión con backoff que ya usa
    // connectBinanceSymbol() en el ticker principal del sitio - cada tarjeta se reconecta sola
    // sin afectar a las demás
    let ws = null, reconnectTimer = null, retryMs = 2000, wsSymbol = null;
    let sparkTimer = null; // refresca el mini-gráfico cada 5min - no hace falta por cada tick del websocket
    let pollTimer = null, pollToken = null; // índice/materia prima: Twelve Data no tiene websocket público, se sondea cada 45s
    function stopFeeds(){
      if(reconnectTimer){ clearTimeout(reconnectTimer); reconnectTimer = null; }
      wsSymbol = null;
      if(ws){ try{ ws.onclose = null; ws.onerror = null; ws.close(); }catch(e){} ws = null; }
      if(sparkTimer){ clearInterval(sparkTimer); sparkTimer = null; }
      if(pollTimer){ clearInterval(pollTimer); pollTimer = null; }
      pollToken = null;
    }
    function connectQuoteSocket(sym){
      stopFeeds();
      wsSymbol = sym;
      retryMs = 2000;
      function scheduleReconnect(){
        if(reconnectTimer || wsSymbol !== sym) return;
        reconnectTimer = setTimeout(() => {
          reconnectTimer = null;
          retryMs = Math.min(retryMs * 1.5, 30000);
          connect();
        }, retryMs);
      }
      function connect(){
        if(wsSymbol !== sym) return;
        try{ ws = new WebSocket('wss://stream.binance.com:9443/ws/' + sym.toLowerCase() + '@ticker'); }
        catch(err){ scheduleReconnect(); return; }
        ws.onopen = () => { retryMs = 2000; };
        ws.onmessage = ev => {
          if(wsSymbol !== sym || !bodyEl) return;
          try{
            const d = JSON.parse(ev.data);
            const price = parseFloat(d.c), pct = parseFloat(d.P);
            const priceEl = bodyEl.querySelector('.arrecife-quote-price');
            const chgEl = bodyEl.querySelector('.arrecife-quote-chg');
            if(priceEl && isFinite(price)) priceEl.textContent = '$' + formatPrice(price);
            if(chgEl && isFinite(pct)){
              chgEl.textContent = formatPct(pct);
              chgEl.className = 'arrecife-quote-chg ' + (pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat');
            }
          }catch(err){ /* mensaje raro - llega el siguiente en menos de un segundo */ }
        };
        ws.onerror = () => { if(ws) ws.close(); };
        ws.onclose = scheduleReconnect;
      }
      connect();
    }
    function renderSearch(){
      if(!bodyEl) return;
      stopFeeds();
      bodyEl.innerHTML =
        '<div class="arrecife-quote-search">' +
          '<form class="arrecife-quote-search-row">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>' +
            '<input type="text" placeholder="Bitcoin, S&amp;P 500, Oro..." list="arrecifeQuoteList" autocomplete="off">' +
          '</form>' +
          '<datalist id="arrecifeQuoteList">' + ARRECIFE_QUOTE_SYMBOLS.map(it => '<option value="' + it.label.replace(/"/g,'&quot;') + '">').join('') + '</datalist>' +
          '<div class="arrecife-quote-search-hint">Elige de la lista (cripto, índices y materias primas), o escribe el ticker de una cripto y dale Enter</div>' +
        '</div>';
      function pick(text){
        const picked = arrecifeResolveQuoteSymbol(text);
        if(!picked) return;
        currentSymbol = picked;
        renderQuote();
        arrecifeScheduleSave();
      }
      bodyEl.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        pick(bodyEl.querySelector('input').value);
      });
      // Juan: "yo puse Litecoin... toca darle enter para que funcione" - al elegir una opción del
      // <datalist> el navegador SÍ dispara 'input' (aunque no haya submit), así que si el valor
      // actual calza EXACTO con una de las etiquetas de la lista (no con texto libre a medio
      // escribir) se abre sola, sin esperar el Enter
      const labelSet = new Set(ARRECIFE_QUOTE_SYMBOLS.map(it => it.label.toLowerCase()));
      bodyEl.querySelector('input').addEventListener('input', e => {
        if(labelSet.has(e.target.value.trim().toLowerCase())) pick(e.target.value);
      });
    }
    function renderQuote(){
      if(!bodyEl) return;
      const cur = currentSymbol;
      const isCrypto = cur.kind === 'crypto';
      const displaySym = isCrypto
        ? (cur.binance.endsWith('USDT') ? cur.binance.slice(0, -4) + '/USDT' : cur.binance)
        : cur.symbol;
      bodyEl.innerHTML =
        '<div class="arrecife-quote-widget">' +
          '<button type="button" class="arrecife-quote-change" title="Cambiar símbolo" aria-label="Cambiar símbolo">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>' +
          '</button>' +
          '<div class="arrecife-quote-head">' +
            (isCrypto ? '<img class="arrecife-quote-logo" alt="" hidden>' : '<span class="arrecife-quote-logo arrecife-quote-generic-icon">' + ARRECIFE_QUOTE_GENERIC_ICON + '</span>') +
            '<span class="arrecife-quote-sym">' + displaySym + '</span>' +
          '</div>' +
          '<div class="arrecife-quote-price">—</div>' +
          '<div class="arrecife-quote-spark-wrap"></div>' +
          '<div class="arrecife-quote-chg-row">' +
            '<span class="arrecife-quote-chg flat">—</span>' +
            '<span class="arrecife-quote-live"><span class="arrecife-quote-live-dot"></span>EN VIVO</span>' +
          '</div>' +
        '</div>';
      bodyEl.querySelector('.arrecife-quote-change').addEventListener('click', renderSearch);

      if(isCrypto){
        const sym = cur.binance;
        arrecifeQuoteLogoUrl(ARRECIFE_QUOTE_CGID[sym] || null, url => {
          if(!url || !bodyEl) return;
          const img = bodyEl.querySelector('.arrecife-quote-logo');
          if(img){ img.src = url; img.hidden = false; }
        });
        connectQuoteSocket(sym);
        function loadSparkline(){
          arrecifeFetchQuoteSparkline(sym, closes => {
            if(!bodyEl || wsSymbol !== sym) return; // la tarjeta cambió de símbolo (o se cerró) mientras pedía
            const wrap = bodyEl.querySelector('.arrecife-quote-spark-wrap');
            if(wrap && closes) wrap.innerHTML = arrecifeQuoteSparklineSvg(closes);
          });
        }
        loadSparkline();
        if(sparkTimer) clearInterval(sparkTimer);
        sparkTimer = setInterval(loadSparkline, 5 * 60 * 1000);
      } else {
        stopFeeds(); // por si venía de una cripto (cierra ese websocket) - no borra el HTML recién pintado
        const proxy = cur.proxy, scale = cur.scale;
        const myToken = proxy + ':' + Date.now();
        pollToken = myToken;
        const cached = arrecifeQuoteIdxCacheGet(proxy);
        if(cached){
          const priceEl = bodyEl.querySelector('.arrecife-quote-price');
          const chgEl = bodyEl.querySelector('.arrecife-quote-chg');
          if(priceEl) priceEl.textContent = cached.price;
          if(chgEl && typeof cached.pct === 'number'){
            chgEl.textContent = formatPct(cached.pct);
            chgEl.className = 'arrecife-quote-chg ' + (cached.pct > 0 ? 'up' : cached.pct < 0 ? 'down' : 'flat');
          }
        }
        function pollPrice(){
          arrecifeFetchIndexQuote(proxy, scale, res => {
            if(!bodyEl || pollToken !== myToken || !res) return;
            const priceEl = bodyEl.querySelector('.arrecife-quote-price');
            const chgEl = bodyEl.querySelector('.arrecife-quote-chg');
            if(priceEl) priceEl.textContent = res.priceText;
            if(chgEl && typeof res.pct === 'number'){
              chgEl.textContent = formatPct(res.pct);
              chgEl.className = 'arrecife-quote-chg ' + (res.pct > 0 ? 'up' : res.pct < 0 ? 'down' : 'flat');
            }
            arrecifeQuoteIdxCacheSet(proxy, res.priceText, res.pct);
          });
        }
        pollPrice();
        if(pollTimer) clearInterval(pollTimer);
        // Mi Arrecife (widget de cotizacion): mismo motivo que la cinta de precios - cada 5 min y
        // solo con la pestana visible, para no agotar el cupo de Twelve Data
        pollTimer = setInterval(function(){ if(!document.hidden) pollPrice(); }, 300000);
        function loadSparkline(){
          arrecifeFetchIndexSparkline(proxy, closes => {
            if(!bodyEl || pollToken !== myToken) return;
            const wrap = bodyEl.querySelector('.arrecife-quote-spark-wrap');
            if(wrap && closes) wrap.innerHTML = arrecifeQuoteSparklineSvg(closes);
          });
        }
        loadSparkline();
        if(sparkTimer) clearInterval(sparkTimer);
        sparkTimer = setInterval(loadSparkline, 5 * 60 * 1000);
      }
    }
    WIDGET_REGISTRY[instanceId] = {
      id: instanceId, label:'Precio Rápido', family:'quote',
      mount: function(body){ bodyEl = body; if(currentSymbol) renderQuote(); else renderSearch(); },
      // a diferencia de los demás widgets, este no reparenta nada de otra parte del sitio (todo
      // su contenido es propio, creado aquí) - al desmontar solo hay que cerrar su websocket/
      // sondeo y limpiar la entrada del registro para no dejar instancias fantasma acumulándose
      unmount: function(){ stopFeeds(); delete WIDGET_REGISTRY[instanceId]; },
      getCfg: function(){ return { symbol: currentSymbol }; },
    };
  }
  // el "this.id" que usan los helpers de arriba viene de llamar mount/unmount con .call(def, el) -
  // ver arrecifeAddWidgetToGrid/arrecifeRemoveWidget más abajo
  Object.keys(WIDGET_REGISTRY).forEach(id => { WIDGET_REGISTRY[id].id = id; });

  // ==================== estado del dashboard ====================
  let arrecifeGrid = null;
  let arrecifeAssetsLoaded = false;
  let arrecifeAssetsLoadingPromise = null;
  let arrecifeSaveTimer = null;
  let arrecifeMountedIds = new Set();
  let arrecifeSuppressSave = false; // true mientras se está CARGANDO un layout guardado, para no re-guardarlo de inmediato como si el usuario lo hubiera movido
  // Fase 3: varios paneles por usuario, no un solo layout global. arrecifeBoards = [{ id, name,
  // layout, position }, ...] (layout es la última versión conocida, ya sanitizada, de CADA
  // panel - no solo el activo, así cambiar de pestaña no depende de volver a pedirle nada a
  // Supabase). arrecifeActiveBoardId decide cuál se está mostrando/editando ahora mismo.
  let arrecifeBoards = [];
  let arrecifeActiveBoardId = null;

  function arrecifeLoadAssets(){
    if(arrecifeAssetsLoaded) return Promise.resolve();
    if(arrecifeAssetsLoadingPromise) return arrecifeAssetsLoadingPromise;
    arrecifeAssetsLoadingPromise = new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/assets/js/vendor/gridstack/gridstack.min.css';
      document.head.appendChild(link);
      const script = document.createElement('script');
      script.src = '/assets/js/vendor/gridstack/gridstack-all.js';
      script.onload = () => { arrecifeAssetsLoaded = true; resolve(); };
      script.onerror = reject;
      document.body.appendChild(script);
    });
    return arrecifeAssetsLoadingPromise;
  }

  function arrecifeCreateGridItemEl(widgetId){
    const label = WIDGET_REGISTRY[widgetId] ? WIDGET_REGISTRY[widgetId].label : widgetId;
    const el = document.createElement('div');
    el.className = 'grid-stack-item';
    el.dataset.arrecifeWidgetId = widgetId;
    el.innerHTML =
      '<div class="grid-stack-item-content">' +
        '<div class="arrecife-widget-head">' +
          '<span class="arrecife-widget-head-label"></span>' +
          '<button type="button" class="arrecife-widget-remove" aria-label="Quitar widget">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="arrecife-widget-body"></div>' +
      '</div>';
    el.querySelector('.arrecife-widget-head-label').textContent = label;
    el.querySelector('.arrecife-widget-remove').addEventListener('click', () => arrecifeRemoveWidget(widgetId));
    return el;
  }

  function arrecifeUpdateEmptyState(){
    const empty = document.getElementById('arrecifeEmptyState');
    const host = document.getElementById('arrecifeGridHost');
    const hasAny = arrecifeMountedIds.size > 0;
    if(empty) empty.style.display = hasAny ? 'none' : 'flex';
    if(host) host.style.display = hasAny ? 'block' : 'none';
  }

  function arrecifeAddWidgetToGrid(widgetId, pos){
    // "Precio Rápido" desde el catálogo: 'w-quote-template' nunca se monta de verdad (ver su
    // comentario en WIDGET_REGISTRY) - cada clic genera una instancia nueva con su propio id, así
    // que arrecifeMountedIds.has(...) nunca bloquea agregar otra más
    if(widgetId === 'w-quote-template'){
      const instanceId = 'w-quote-' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
      arrecifeRegisterQuoteInstance(instanceId, null);
      widgetId = instanceId;
    }
    const def = WIDGET_REGISTRY[widgetId];
    if(!def || arrecifeMountedIds.has(widgetId) || !arrecifeGrid) return;
    const rules = ARRECIFE_SIZE_RULES[def.family] || ARRECIFE_SIZE_RULES.chart;
    const el = arrecifeCreateGridItemEl(widgetId);
    const host = document.getElementById('arrecifeGridHost');
    host.appendChild(el);
    const opts = Object.assign({
      id: widgetId,
      w: rules.defW, h: rules.defH,
      minW: rules.minW, maxW: rules.maxW, minH: rules.minH, maxH: rules.maxH,
    }, pos || {});
    arrecifeGrid.makeWidget(el, opts);
    const body = el.querySelector('.arrecife-widget-body');
    try{ def.mount.call(def, body); }
    catch(err){ body.textContent = 'No se pudo cargar esta herramienta aquí.'; console.error('[Mi Arrecife] mount', widgetId, err); }
    arrecifeMountedIds.add(widgetId);
    arrecifeUpdateEmptyState();
  }

  function arrecifeRemoveWidget(widgetId){
    const def = WIDGET_REGISTRY[widgetId];
    if(!def || !arrecifeMountedIds.has(widgetId)) return;
    try{ def.unmount.call(def); }
    catch(err){ console.error('[Mi Arrecife] unmount', widgetId, err); }
    const el = document.querySelector('#arrecifeGridHost .grid-stack-item[data-arrecife-widget-id="' + widgetId + '"]');
    if(el && arrecifeGrid) arrecifeGrid.removeWidget(el, true);
    arrecifeMountedIds.delete(widgetId);
    arrecifeUpdateEmptyState();
    arrecifeScheduleSave();
  }

  // se llama SIEMPRE antes de salir de Mi Arrecife (cambiar de categoría o volver al menú) -
  // devuelve cada herramienta a su lugar original ANTES de que esa otra vista intente usarla
  // normalmente. Se desarma la grilla entera (en vez de solo ocultarla) para nunca arriesgar
  // una herramienta "atrapada" en un widget fantasma si algo sale mal al reconstruir después.
  function unmountAllArrecifeWidgets(){
    if(!arrecifeMountedIds.size) return;
    // BUG real que reportó Juan: salir de Mi Arrecife borraba el panel guardado. Causa: esta
    // función desarma la grilla (abajo), gridstack dispara su evento 'removed' por cada widget,
    // y ese evento está enganchado a arrecifeScheduleSave - sin este freno, 800ms después se
    // guardaba un layout VACÍO (arrecifeMountedIds ya está limpio) encima del que el usuario sí
    // quería conservar. Si además había un guardado pendiente SIN disparar todavía (ej. el
    // usuario agregó un widget y salió antes de los 800ms), hay que guardarlo YA, con los
    // widgets tal como están ahora mismo, antes de tocar nada - si solo se cancelara ese
    // guardado pendiente, lo que el usuario acababa de agregar nunca llegaría a guardarse.
    if(arrecifeSaveTimer){
      clearTimeout(arrecifeSaveTimer);
      arrecifeSaveTimer = null;
      arrecifeSaveLayoutNow();
    }
    arrecifeSuppressSave = true;
    Array.from(arrecifeMountedIds).forEach(widgetId => {
      const def = WIDGET_REGISTRY[widgetId];
      if(!def) return;
      try{ def.unmount.call(def); }
      catch(err){ console.error('[Mi Arrecife] unmountAll', widgetId, err); }
    });
    arrecifeMountedIds.clear();
    if(arrecifeGrid){
      try{ arrecifeGrid.removeAll(true); } catch(err){ /* ya pudo haber sido destruida */ }
    }
    arrecifeUpdateEmptyState();
    arrecifeSuppressSave = false;
  }
  window.unmountAllArrecifeWidgets = unmountAllArrecifeWidgets;

  // ==================== guardar / cargar (Supabase + localStorage) - Fase 3: por panel ========
  // Fase 1/2 usaban 'skillcash-arrecife-layout' (un solo layout). Formato distinto (varios
  // paneles) = clave nueva a propósito, para no leer por error un formato viejo incompatible.
  const ARRECIFE_LS_KEY = 'skillcash-arrecife-boards-v1';

  function arrecifeBuildLayoutArray(){
    if(!arrecifeGrid) return [];
    return Array.from(arrecifeMountedIds).map(widgetId => {
      const el = document.querySelector('#arrecifeGridHost .grid-stack-item[data-arrecife-widget-id="' + widgetId + '"]');
      const node = el && el.gridstackNode;
      const def = WIDGET_REGISTRY[widgetId];
      return {
        id: widgetId,
        x: node ? node.x : 0, y: node ? node.y : 0,
        w: node ? node.w : 1, h: node ? node.h : 1,
        // casi todos los widgets no tienen nada que configurar (cfg queda {}) - "Precio Rápido"
        // es la excepción: getCfg() guarda qué símbolo eligió para que no toque buscarlo de
        // nuevo la próxima vez que entre
        cfg: (def && typeof def.getCfg === 'function') ? def.getCfg() : {},
      };
    });
  }

  function arrecifePersistBoardsLocal(){
    try{
      localStorage.setItem(ARRECIFE_LS_KEY, JSON.stringify({ boards: arrecifeBoards, activeBoardId: arrecifeActiveBoardId }));
    }catch(err){ /* privado/lleno - no es critico */ }
  }

  function arrecifeScheduleSave(){
    if(arrecifeSuppressSave) return;
    clearTimeout(arrecifeSaveTimer);
    arrecifeSaveTimer = setTimeout(arrecifeSaveLayoutNow, 800);
  }

  // guarda SOLO el panel activo (el que está montado en la grilla ahora mismo) - cambiar de
  // pestaña nunca debe reescribir los otros paneles con lo que había en la grilla en ese momento
  function arrecifeSaveLayoutNow(){
    const board = arrecifeBoards.find(b => b.id === arrecifeActiveBoardId);
    if(!board) return;
    const layout = arrecifeBuildLayoutArray();
    board.layout = layout;
    arrecifePersistBoardsLocal();
    if(!currentUser || typeof sbClient === 'undefined') return;
    sbClient.from('user_arrecife_boards').upsert({
      id: board.id,
      user_id: currentUser.id,
      name: board.name,
      layout: layout,
      schema_version: 1,
      position: board.position,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'id' }).then(({ error }) => {
      if(error) console.error('[Mi Arrecife] no se pudo guardar el panel', error);
    }).catch(err => console.error('[Mi Arrecife] no se pudo guardar el panel', err));
  }

  // descarta ids que ya no existan y ajusta w/h a los limites vigentes - por si el catalogo
  // cambia de un deploy a otro y el layout guardado quedo con datos viejos
  function arrecifeSanitizeLayout(layout){
    if(!Array.isArray(layout)) return [];
    return layout.filter(item => item && WIDGET_REGISTRY[item.id]).map(item => {
      const def = WIDGET_REGISTRY[item.id];
      const rules = ARRECIFE_SIZE_RULES[def.family] || ARRECIFE_SIZE_RULES.chart;
      return {
        id: item.id,
        x: Number.isFinite(item.x) ? item.x : 0,
        y: Number.isFinite(item.y) ? item.y : 0,
        w: Math.min(rules.maxW, Math.max(rules.minW, Number.isFinite(item.w) ? item.w : rules.defW)),
        h: Math.min(rules.maxH, Math.max(rules.minH, Number.isFinite(item.h) ? item.h : rules.defH)),
        cfg: item.cfg || {},
      };
    });
  }

  function arrecifeApplyLayout(layout){
    arrecifeSuppressSave = true;
    // las instancias de "Precio Rápido" guardadas (id "w-quote-...") todavía no existen en
    // WIDGET_REGISTRY en este punto (se crean en vivo, nunca vienen precargadas como los demás
    // widgets) - arrecifeSanitizeLayout de abajo las descartaría por no encontrarlas, así que se
    // registran PRIMERO, leyendo el símbolo guardado de cfg.symbol
    (Array.isArray(layout) ? layout : []).forEach(item => {
      if(item && typeof item.id === 'string' && item.id.indexOf('w-quote-') === 0 && !WIDGET_REGISTRY[item.id]){
        arrecifeRegisterQuoteInstance(item.id, item.cfg && item.cfg.symbol);
      }
    });
    const sanitized = arrecifeSanitizeLayout(layout);
    sanitized.forEach(item => {
      arrecifeAddWidgetToGrid(item.id, { x:item.x, y:item.y, w:item.w, h:item.h });
    });
    // deja que gridstack termine de acomodar antes de volver a permitir guardar - si no, el
    // propio montaje inicial (que dispara eventos 'added') se guardaría a sí mismo de inmediato
    setTimeout(() => { arrecifeSuppressSave = false; }, 400);
  }

  // ---- Fase 3: varios paneles (pestañas) ----

  function arrecifeFindBoard(id){ return arrecifeBoards.find(b => b.id === id) || null; }

  function arrecifeRenderBoardTabs(){
    const wrap = document.getElementById('arrecifeBoardsTabs');
    if(!wrap) return;
    // red de seguridad: si por lo que sea (una falla de red a mitad de la carga, un error no
    // previsto) arrecifeBoards llega aqui vacio, no se puede dejar a Juan mirando un panel sin
    // NINGUNA pestaña y sin forma de agregar nada (asi se reporto una vez: "no deja poner nada,
    // quedo bugueado") - se autorepara creando el panel por defecto ahi mismo, cada vez que se
    // intenta pintar la tira de pestañas, sin importar por que quedo en cero
    if(!arrecifeBoards.length){ arrecifeCreateBoard('Mi panel', 'basico'); return; }
    const delSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>';
    const addSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
    const editSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    const tabsHtml = arrecifeBoards.map(b => {
      const active = b.id === arrecifeActiveBoardId;
      return '<button type="button" class="arrecife-board-tab' + (active ? ' active' : '') + '" data-board-id="' + b.id + '">' +
        '<span class="arrecife-board-tab-name">' + escapeHtml(b.name) + '</span>' +
        // el lapiz solo va en la pestaña activa (renombrar otro panel primero requiere
        // cambiarse a el) - pedido de Juan de que renombrar sea obvio con solo un clic, no
        // escondido detras de un doble clic que nadie adivina solo
        (active ? '<span class="arrecife-board-tab-edit" data-edit-board-id="' + b.id + '" title="Renombrar panel">' + editSvg + '</span>' : '') +
        (arrecifeBoards.length > 1 ? '<span class="arrecife-board-tab-del" data-del-board-id="' + b.id + '" title="Borrar panel">' + delSvg + '</span>' : '') +
      '</button>';
    }).join('') + '<button type="button" class="arrecife-board-tab arrecife-board-tab-add" id="arrecifeBoardAddTab" title="Nuevo panel en blanco">' + addSvg + '</button>';
    wrap.innerHTML = tabsHtml;
    wrap.querySelectorAll('.arrecife-board-tab[data-board-id]').forEach(tab => {
      const nameEl = tab.querySelector('.arrecife-board-tab-name');
      tab.addEventListener('click', (e) => {
        if(e.target.closest('[data-del-board-id],[data-edit-board-id]')) return;
        // si ya es la pestaña activa, picarle al nombre no hace nada (cambiar de panel a si
        // mismo es un no-op) - mejor usarlo para renombrar, asi no hace falta doble clic
        if(tab.classList.contains('active') && nameEl && e.target.closest('.arrecife-board-tab-name')){
          arrecifeStartRenameBoard(tab.dataset.boardId, nameEl);
          return;
        }
        arrecifeSwitchBoard(tab.dataset.boardId);
      });
      if(tab.classList.contains('active') && nameEl){
        nameEl.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          arrecifeStartRenameBoard(tab.dataset.boardId, nameEl);
        });
      }
    });
    wrap.querySelectorAll('[data-del-board-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        arrecifeDeleteBoard(btn.dataset.delBoardId);
      });
    });
    wrap.querySelectorAll('[data-edit-board-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const tab = btn.closest('.arrecife-board-tab');
        const nameEl = tab && tab.querySelector('.arrecife-board-tab-name');
        if(nameEl) arrecifeStartRenameBoard(btn.dataset.editBoardId, nameEl);
      });
    });
    const addTab = document.getElementById('arrecifeBoardAddTab');
    // Juan: "no me gusto esos predefinidos... mejor si le picas al + te sale uno blanco nuevo" -
    // se quito el modal de elegir plantilla, el + crea un panel en blanco de una vez
    if(addTab) addTab.addEventListener('click', () => arrecifeCreateBoard('Panel en blanco', null));
    // en celular la tira de pestañas tiene scroll propio - sin esto, al crear o cambiar de
    // panel la pestaña activa podía quedar casi oculta (solo una rebanada visible en el borde)
    // en vez de verse completa, que fue justo lo que mostró la verificación con Playwright
    const activeTab = wrap.querySelector('.arrecife-board-tab.active');
    if(activeTab) activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function arrecifeStartRenameBoard(boardId, nameEl){
    nameEl.setAttribute('contenteditable', 'true');
    nameEl.focus();
    document.execCommand && window.getSelection && (() => {
      const range = document.createRange();
      range.selectNodeContents(nameEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    })();
    const finish = () => {
      nameEl.removeAttribute('contenteditable');
      const newName = nameEl.textContent.trim().slice(0, 40) || 'Panel sin nombre';
      arrecifeRenameBoard(boardId, newName);
      nameEl.removeEventListener('blur', finish);
      nameEl.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => {
      if(e.key === 'Enter'){ e.preventDefault(); nameEl.blur(); }
      if(e.key === 'Escape'){ e.preventDefault(); nameEl.textContent = arrecifeFindBoard(boardId).name; nameEl.blur(); }
    };
    nameEl.addEventListener('blur', finish);
    nameEl.addEventListener('keydown', onKey);
  }

  function arrecifeRenameBoard(boardId, newName){
    const board = arrecifeFindBoard(boardId);
    if(!board || board.name === newName){ arrecifeRenderBoardTabs(); return; }
    board.name = newName;
    arrecifePersistBoardsLocal();
    arrecifeRenderBoardTabs();
    if(currentUser && typeof sbClient !== 'undefined'){
      sbClient.from('user_arrecife_boards').update({ name: newName, updated_at: new Date().toISOString() }).eq('id', boardId).then(({ error }) => {
        if(error) console.error('[Mi Arrecife] no se pudo renombrar el panel', error);
      }).catch(err => console.error('[Mi Arrecife] no se pudo renombrar el panel', err));
    }
  }

  // cambia de pestaña: guarda YA (sin esperar los 800ms del debounce) lo que haya pendiente del
  // panel que se está dejando, desarma la grilla, y pinta el panel nuevo - mismo criterio que ya
  // usaba unmountAllArrecifeWidgets para no perder cambios al salir de Mi Arrecife del todo
  function arrecifeSwitchBoard(boardId){
    if(boardId === arrecifeActiveBoardId) return;
    const board = arrecifeFindBoard(boardId);
    if(!board) return;
    unmountAllArrecifeWidgets();
    arrecifeActiveBoardId = boardId;
    arrecifePersistBoardsLocal();
    arrecifeRenderBoardTabs();
    arrecifeApplyLayout(board.layout);
    arrecifeUpdateEmptyState();
  }

  function arrecifeNextBoardPosition(){
    return arrecifeBoards.length ? Math.max(...arrecifeBoards.map(b => b.position)) + 1 : 0;
  }

  // crea un panel (en blanco o desde una plantilla de ARRECIFE_TEMPLATES) y lo deja activo.
  // Para aplicar la plantilla se reutiliza arrecifeAddWidgetToGrid uno por uno, SIN x/y - el
  // mismo camino que ya usa el catálogo "Agregar widget" hoy, así gridstack (float:false) los
  // auto-acomoda solo, sin tener que calcular posiciones a mano aquí.
  function arrecifeCreateBoard(name, templateId){
    const id = (crypto && crypto.randomUUID) ? crypto.randomUUID() : 'board-' + Date.now() + '-' + Math.random().toString(36).slice(2);
    const board = { id, name: name || 'Panel sin nombre', layout: [], position: arrecifeNextBoardPosition() };
    arrecifeBoards.push(board);
    unmountAllArrecifeWidgets();
    arrecifeActiveBoardId = id;
    arrecifePersistBoardsLocal();
    arrecifeRenderBoardTabs();
    arrecifeUpdateEmptyState();
    if(currentUser && typeof sbClient !== 'undefined'){
      sbClient.from('user_arrecife_boards').insert({
        id, user_id: currentUser.id, name: board.name, layout: [], schema_version: 1, position: board.position,
      }).then(({ error }) => {
        if(error) console.error('[Mi Arrecife] no se pudo crear el panel', error);
      }).catch(err => console.error('[Mi Arrecife] no se pudo crear el panel', err));
    }
    const tpl = ARRECIFE_TEMPLATES.find(t => t.id === templateId);
    if(tpl){
      arrecifeSuppressSave = true;
      tpl.widgetIds.forEach(widgetId => { if(WIDGET_REGISTRY[widgetId]) arrecifeAddWidgetToGrid(widgetId); });
      setTimeout(() => { arrecifeSuppressSave = false; arrecifeScheduleSave(); }, 400);
    }
  }

  // nunca deja al usuario sin ningun panel - si borra el unico que tiene, no hace nada
  function arrecifeDeleteBoard(boardId){
    if(arrecifeBoards.length <= 1) return;
    const board = arrecifeFindBoard(boardId);
    if(!board) return;
    if(!confirm('¿Borrar el panel "' + board.name + '" y todos sus widgets? Esta acción no se puede deshacer.')) return;
    const wasActive = boardId === arrecifeActiveBoardId;
    if(wasActive){
      const next = arrecifeBoards.find(b => b.id !== boardId);
      arrecifeSwitchBoard(next.id);
    }
    arrecifeBoards = arrecifeBoards.filter(b => b.id !== boardId);
    arrecifePersistBoardsLocal();
    arrecifeRenderBoardTabs();
    if(currentUser && typeof sbClient !== 'undefined'){
      sbClient.from('user_arrecife_boards').delete().eq('id', boardId).then(({ error }) => {
        if(error) console.error('[Mi Arrecife] no se pudo borrar el panel', error);
      }).catch(err => console.error('[Mi Arrecife] no se pudo borrar el panel', err));
    }
  }

  // carga TODOS los paneles del usuario (localStorage pinta rápido, luego se reconcilia con
  // Supabase, fuente de verdad real) - se llama una sola vez por sesión, igual que antes hacía
  // arrecifeLoadLayout con un solo layout
  async function arrecifeLoadBoards(){
    let localState = null;
    try{ localState = JSON.parse(localStorage.getItem(ARRECIFE_LS_KEY) || 'null'); } catch(err){ localState = null; }
    if(localState && Array.isArray(localState.boards) && localState.boards.length){
      arrecifeBoards = localState.boards;
      arrecifeActiveBoardId = localState.activeBoardId && arrecifeFindBoard(localState.activeBoardId)
        ? localState.activeBoardId : arrecifeBoards[0].id;
      arrecifeRenderBoardTabs();
      const activeBoard = arrecifeFindBoard(arrecifeActiveBoardId);
      if(activeBoard) arrecifeApplyLayout(activeBoard.layout);
    }
    if(!currentUser || typeof sbClient === 'undefined') return;
    try{
      const { data, error } = await sbClient.from('user_arrecife_boards').select('id,name,layout,position').eq('user_id', currentUser.id).order('position', { ascending: true });
      if(error){
        // si Supabase falla (RLS, tabla recién creada, red, lo que sea) no se puede dejar al
        // usuario mirando un panel vacío para siempre sin ninguna pestaña - al menos se le crea
        // un panel local con la plantilla Básico para que pueda seguir usando Mi Arrecife ya
        // mismo (se reintentará guardarlo en Supabase la próxima vez que toque algo)
        console.error('[Mi Arrecife] no se pudo leer los paneles de Supabase', error);
        if(!arrecifeBoards.length) arrecifeCreateBoard('Mi panel', 'basico');
        return;
      }
      if(!data || !data.length){
        // usuario de verdad sin ningún panel todavía (ni siquiera la migración de user_dashboards
        // encontró algo que copiarle) - se le crea uno por defecto con la plantilla Básico
        if(!arrecifeBoards.length) arrecifeCreateBoard('Mi panel', 'basico');
        return;
      }
      const remoteBoards = data.map(row => ({
        id: row.id, name: row.name, layout: arrecifeSanitizeLayout(row.layout), position: row.position,
      })).sort((a, b) => a.position - b.position);
      const remoteSignature = remoteBoards.map(b => b.id + ':' + b.layout.map(i => i.id).sort().join(',')).join('|');
      const localSignature = arrecifeBoards.map(b => b.id + ':' + b.layout.map(i => i.id).sort().join(',')).join('|');
      if(remoteSignature !== localSignature){
        // Supabase es la fuente de verdad real - si no coincide con lo que ya se pintó desde
        // localStorage (otro dispositivo, u otra pestaña cambió algo), se reconstruye
        unmountAllArrecifeWidgets();
        arrecifeBoards = remoteBoards;
        arrecifeActiveBoardId = (arrecifeActiveBoardId && arrecifeFindBoard(arrecifeActiveBoardId))
          ? arrecifeActiveBoardId : remoteBoards[0].id;
        arrecifePersistBoardsLocal();
        arrecifeRenderBoardTabs();
        const activeBoard = arrecifeFindBoard(arrecifeActiveBoardId);
        if(activeBoard) arrecifeApplyLayout(activeBoard.layout);
      }
    }catch(err){
      console.error('[Mi Arrecife] no se pudo leer los paneles de Supabase', err);
      if(!arrecifeBoards.length) arrecifeCreateBoard('Mi panel', 'basico');
    }
  }

  // ==================== catálogo "Agregar widget" ====================
  const arrecifeCatalogModal = document.getElementById('arrecifeCatalogModal');
  const arrecifeCatalogList = document.getElementById('arrecifeCatalogList');
  const arrecifeCatalogSearch = document.getElementById('arrecifeCatalogSearch');

  function arrecifeRenderCatalog(filterText){
    const q = (filterText || '').trim().toLowerCase();
    const byFamily = {};
    Object.values(WIDGET_REGISTRY).forEach(def => {
      // las instancias en vivo de "Precio Rápido" (w-quote-<id>) se registran en
      // WIDGET_REGISTRY para que mount/unmount/getCfg funcionen igual que cualquier otro widget,
      // pero NO deben listarse aquí una por una - solo su plantilla fija (w-quote-template) se ve
      // en el catálogo, sin importar cuántas instancias haya montadas ahora mismo
      if(def.id !== 'w-quote-template' && def.id.indexOf('w-quote-') === 0) return;
      if(q && def.label.toLowerCase().indexOf(q) === -1) return;
      (byFamily[def.family] = byFamily[def.family] || []).push(def);
    });
    const families = Object.keys(ARRECIFE_FAMILY_LABELS).filter(f => byFamily[f] && byFamily[f].length);
    if(!families.length){
      arrecifeCatalogList.innerHTML = '<div class="arrecife-catalog-empty">Nada coincide con esa búsqueda.</div>';
      return;
    }
    arrecifeCatalogList.innerHTML = families.map(family => {
      const items = byFamily[family].map(def => {
        const added = arrecifeMountedIds.has(def.id);
        return '<button type="button" class="arrecife-catalog-item" data-widget-id="' + def.id + '"' + (added ? ' disabled' : '') + '>' +
          '<span class="arrecife-catalog-item-label">' + def.label + '</span>' +
          (added ? '<span class="arrecife-catalog-item-added">Ya agregado</span>' : '') +
        '</button>';
      }).join('');
      return '<div class="arrecife-catalog-group-label">' + ARRECIFE_FAMILY_LABELS[family] + '</div>' + items;
    }).join('');
    arrecifeCatalogList.querySelectorAll('.arrecife-catalog-item:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', () => {
        arrecifeAddWidgetToGrid(btn.dataset.widgetId);
        arrecifeScheduleSave();
        arrecifeCloseCatalog();
      });
    });
  }
  function arrecifeOpenCatalog(){
    arrecifeCatalogSearch.value = '';
    arrecifeRenderCatalog('');
    arrecifeCatalogModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => arrecifeCatalogSearch.focus(), 60);
  }
  function arrecifeCloseCatalog(){
    arrecifeCatalogModal.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('arrecifeAddBtn').addEventListener('click', arrecifeOpenCatalog);
  document.getElementById('arrecifeCatalogClose').addEventListener('click', arrecifeCloseCatalog);
  arrecifeCatalogModal.addEventListener('click', (e) => { if(e.target === arrecifeCatalogModal) arrecifeCloseCatalog(); });
  arrecifeCatalogSearch.addEventListener('input', () => arrecifeRenderCatalog(arrecifeCatalogSearch.value));

  // ==================== redibujar gráficos al redimensionar su widget ====================
  // renderDomChart mide el ancho Y el alto reales del widget (ver chartContainerWidth /
  // dashboardHeightBudget dentro de esa función), así que lo que falta es solo volver a
  // llamarla cada vez que el usuario termina de arrastrar el tirador de redimensionar -
  // mientras no se le avise, el SVG se queda dibujado con el tamaño de cuando se montó.
  // Las otras ~20 gráficas que NO pasan por renderDomChart/DOM_CHART_DEFS siguen sin ser
  // conscientes del contenedor (pendiente de Fase 3, ver docs/arrecife-widget-inventario.md).
  const ARRECIFE_CHART_RERENDER = {
    'w-dombtc': () => { if(typeof renderDomChart === 'function') renderDomChart('dombtc'); },
    'w-m2supply': () => { if(typeof renderDomChart === 'function') renderDomChart('m2supply'); },
    'w-vixindex': () => { if(typeof renderDomChart === 'function') renderDomChart('vixindex'); },
    'w-netliquidity': () => { if(typeof renderDomChart === 'function') renderDomChart('netliquidity'); },
    'w-domratio': () => { if(typeof renderDomChart === 'function') renderDomChart('domratio'); },
    'w-domall': () => { if(typeof renderDomChart === 'function') renderDomChart('domall'); },
    'w-domusdt': () => { if(typeof renderDomChart === 'function') renderDomChart('domusdt'); },
    'w-othersbtc': () => { if(typeof renderDomChart === 'function') renderDomChart('othersbtc'); },
    'w-ethpmi': () => { if(typeof renderDomChart === 'function') renderDomChart('ethpmi'); },
    'w-ethbtc': () => { if(typeof renderDomChart === 'function') renderDomChart('ethbtc'); },
    'w-altfever': () => { if(typeof renderDomChart === 'function') renderDomChart('altfever'); },
    'w-ethvsalt': () => { if(typeof renderDomChart === 'function') renderDomChart('ethvsalt'); },
    'w-dxy': () => { if(typeof renderDomChart === 'function') renderDomChart('dxy'); },
    'w-pmius': () => { if(typeof renderDomChart === 'function') renderDomChart('pmius'); },
    'w-payrolls': () => { if(typeof renderDomChart === 'function') renderDomChart('payrolls'); },
    'w-unrate': () => { if(typeof renderDomChart === 'function') renderDomChart('unrate'); },
    'w-icsa': () => { if(typeof renderDomChart === 'function') renderDomChart('icsa'); },
    'w-cpi': () => { if(typeof renderDomChart === 'function') renderDomChart('cpi'); },
    'w-cpiyoy': () => { if(typeof renderDomChart === 'function') renderDomChart('cpiyoy'); },
    'w-pce': () => { if(typeof renderDomChart === 'function') renderDomChart('pce'); },
    'w-ppi': () => { if(typeof renderDomChart === 'function') renderDomChart('ppi'); },
    'w-fedfundsrate': () => { if(typeof renderDomChart === 'function') renderDomChart('fedfundsrate'); },
    'w-gdpgrowth': () => { if(typeof renderDomChart === 'function') renderDomChart('gdpgrowth'); },
    'w-fedbalance': () => { if(typeof renderDomChart === 'function') renderDomChart('fedbalance'); },
    // ---- Fase 2 (lote 2): gráficos "a mano", cada uno llama a SU PROPIA función de render (no
    // renderDomChart, que es solo para los del lote 1). w-btcreturns/w-ethreturns (tablas HTML,
    // no SVG), w-govtreasuries/w-longshort/w-treasuries (listas con barras de ancho en %, no
    // SVG) no necesitan redibujado al redimensionar - ya son responsivos por CSS. ----
    'w-btcaapl': () => { if(typeof renderBtcAaplChart === 'function') renderBtcAaplChart(); },
    'w-btcmacro': () => { if(typeof renderBtcMacroChart === 'function') renderBtcMacroChart(); },
    'w-btctrends': () => { if(typeof renderBtcTrendsChart === 'function') renderBtcTrendsChart(); },
    'w-btcxau': () => { if(typeof renderBtcXauChart === 'function') renderBtcXauChart(); },
    'w-cbpremium': () => { if(typeof renderCbpChart === 'function' && arrecifeCbpLastData) renderCbpChart(arrecifeCbpLastData); },
    'w-ciclosoporte': () => { if(typeof renderCicloSoporteChart === 'function') renderCicloSoporteChart(); },
    'w-ema200': () => { if(typeof renderEma200Chart === 'function') renderEma200Chart(); },
    'w-epochpl': () => { if(typeof renderEpochPlChart === 'function') renderEpochPlChart(); },
    'w-ethlogreg': () => { if(typeof renderEthLogRegChart === 'function') renderEthLogRegChart(); },
    'w-ethvwap': () => { if(typeof renderEthVwapChart === 'function') renderEthVwapChart(); },
    'w-halving': () => { if(typeof renderHalvingChart === 'function') renderHalvingChart(halvingActiveCycle); },
    'w-ma4y': () => { if(typeof renderMa4yChart === 'function') renderMa4yChart(); },
    'w-optionsoi': () => { if(typeof renderOptionsOiChart === 'function') renderOptionsOiChart(); },
    'w-others': () => { if(typeof renderMcapEmaChart === 'function') renderMcapEmaChart('others'); },
    'w-picycle': () => { if(typeof renderPiCycleChart === 'function') renderPiCycleChart(); },
    'w-pisomercado': () => { if(typeof renderMarketFloorChart === 'function') renderMarketFloorChart(); },
    'w-rainbow': () => { if(typeof renderRainbowChart === 'function') renderRainbowChart(); },
    'w-rsimensual': () => { if(typeof renderRsiChart === 'function') renderRsiChart(); },
    'w-sthmvrv': () => { if(typeof renderSthMvrvChart === 'function') renderSthMvrvChart(); },
    'w-total2': () => { if(typeof renderMcapEmaChart === 'function') renderMcapEmaChart('total2'); },
  };
  let arrecifeResizeTimer = null;
  function arrecifeOnWidgetResizeStop(el){
    const widgetId = el && el.dataset ? el.dataset.arrecifeWidgetId : null;
    const fn = widgetId && ARRECIFE_CHART_RERENDER[widgetId];
    if(!fn) return;
    clearTimeout(arrecifeResizeTimer);
    arrecifeResizeTimer = setTimeout(fn, 150);
  }

  // ==================== entrar / salir de la vista ====================
  function arrecifeRenderGate(){
    const gate = document.getElementById('arrecifeAuthGate');
    const dash = document.getElementById('arrecifeDashboard');
    if(!gate || !dash) return;
    if(currentUser){
      gate.style.display = 'none';
      dash.style.display = 'block';
    } else {
      gate.style.display = 'flex';
      dash.style.display = 'none';
      // sin sesion no hay nada que desmontar (nunca se llego a inicializar la grilla), pero si
      // el usuario cierra sesion CON el dashboard ya abierto, hay que devolver todo a su sitio
      unmountAllArrecifeWidgets();
    }
  }
  const arrecifeLoginBtn = document.getElementById('arrecifeLoginBtn');
  if(arrecifeLoginBtn) arrecifeLoginBtn.addEventListener('click', () => { if(typeof openAuthModal === 'function') openAuthModal(); });

  let arrecifeInitStarted = false;
  function arrecifeEnterDashboard(){
    arrecifeRenderGate();
    if(!currentUser) return;
    arrecifeLoadAssets().then(() => {
      if(!arrecifeGrid){
        const host = document.getElementById('arrecifeGridHost');
        arrecifeGrid = GridStack.init({
          column: 12, cellHeight: 80, margin: 8, float: false,
          handle: '.arrecife-widget-head', alwaysShowResizeHandle: true,
          // por defecto gridstack SOLO crea el tirador "se" (resizable.handles:"se" es su
          // default real) - el CSS de abajo (.ui-resizable-se/sw) pinta esquinas, pero sin esto
          // ni siquiera "sw" existía en el DOM para pintarse (Juan, con capturas reales: "sigue
          // sin verse las flechas para agrandar las cosas"). Solo esquinas de ABAJO (se/sw), no
          // arriba (nw/ne) - las de arriba quedaban exactamente donde ya está la ✕ de quitar el
          // widget (en la cabecera), superpuestas y confundibles entre sí, sobre todo en
          // celular con la tarjeta angosta (Juan, captura real: "el botón de cerrar... quedó
          // sobrepuesto como debajo de las flechas... no está bien diferenciado").
          resizable: { handles: 'sw, se' },
          columnOpts: { breakpoints: [{ w: 768, c: 1 }] },
        }, host);
        arrecifeGrid.on('added removed change', arrecifeScheduleSave);
        arrecifeGrid.on('resizestop', (event, el) => arrecifeOnWidgetResizeStop(el));
      }
      if(!arrecifeInitStarted){
        arrecifeInitStarted = true;
        arrecifeLoadBoards();
      } else if(!arrecifeMountedIds.size && arrecifeActiveBoardId){
        // segunda vez (o más) que se entra a Mi Arrecife EN ESTA MISMA SESIÓN: ya se cargaron los
        // paneles una vez, pero salir de la categoría desarma la grilla entera
        // (unmountAllArrecifeWidgets) - hay que reconstruir el panel activo con lo último que se
        // sabe, sin volver a pedirle nada a Supabase (eso sí sería ineficiente, no un bug)
        const board = arrecifeFindBoard(arrecifeActiveBoardId);
        if(board) arrecifeApplyLayout(board.layout);
      }
      arrecifeUpdateEmptyState();
    }).catch(err => console.error('[Mi Arrecife] no se pudo cargar gridstack', err));
  }

  if(typeof sbClient !== 'undefined'){
    sbClient.auth.onAuthStateChange(() => {
      if(document.getElementById('categoryDetailView') && document.getElementById('categoryDetailView').dataset.activeCategory === 'portafolio') arrecifeRenderGate();
    });
  }

  window.arrecifeEnterDashboard = arrecifeEnterDashboard;
})();
