// Modulo "core-01-base" de lo que antes era assets/js/app.js (lineas 1-1292), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
// Codigo extraido de index.html (fase 1 de velocidad, dic-2026). Se carga con <script src>
// en el MISMO lugar donde antes estaba inline, asi que el orden de ejecucion no cambia.
// Al editar este archivo, cambia el ?v= de su <script src> en index.html.
/* ========= SISTEMA DE ÍCONOS (reemplaza emojis por SVG de línea consistente) ========= */
// juanskll-build — sistema de íconos original de SkillCash Tools
function svgIcon(inner, size){
  size = size || 20;
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
}

const TOOL_ICONS = {
  calculadora: '<rect x="3" y="2" width="14" height="16" rx="2"/><line x1="6" y1="6" x2="14" y2="6"/><circle cx="6.5" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="13.5" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="6.5" cy="13.5" r=".9" fill="currentColor" stroke="none"/><circle cx="10" cy="13.5" r=".9" fill="currentColor" stroke="none"/><circle cx="13.5" cy="13.5" r=".9" fill="currentColor" stroke="none"/>',
  coinm: '<circle cx="10" cy="10" r="7"/><path d="M8.3 6.3v7.4M8.3 6.8h3.2a1.9 1.9 0 010 3.8H8.3m0 0h3.6a1.9 1.9 0 010 3.8H8.3"/>',
  rentabilidad: '<polyline points="3,14 8,9 11,12 17,5"/><polyline points="12,5 17,5 17,10"/>',
  dca: '<ellipse cx="10" cy="15" rx="6" ry="2"/><ellipse cx="10" cy="11" rx="6" ry="2"/><ellipse cx="10" cy="7" rx="6" ry="2"/><path d="M4 7v8M16 7v8"/>',
  dcaexit: '<rect x="3" y="9" width="8" height="8" rx="1"/><path d="M11 9L17 3M17 3h-5M17 3v5"/>',
  mcapcompare: '<line x1="3" y1="17" x2="17" y2="17"/><rect x="5" y="9" width="4" height="8"/><rect x="11" y="5" width="4" height="12"/>',
  fifreedom: '<line x1="5" y1="17" x2="5" y2="3"/><path d="M5 4h9l-2.5 3L14 10H5"/>',
  delistradar: '<circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="3.5"/><path d="M10 10l5.3-5.3"/>',
  newlistradar: '<circle cx="10" cy="10" r="7.5"/><path d="M10 6.5v7M6.5 10h7"/>',
  quiz: '<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="4"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/>',
  portafolio: '<circle cx="10" cy="10" r="7"/><path d="M10 3v7h7"/>',
  correlacion: '<circle cx="5" cy="6" r="2.2"/><circle cx="15" cy="6" r="2.2"/><circle cx="10" cy="15" r="2.2"/><line x1="6.6" y1="7.5" x2="8.7" y2="13.2"/><line x1="13.4" y1="7.5" x2="11.3" y2="13.2"/><line x1="7.2" y1="6" x2="12.8" y2="6"/>',
  glosario: '<path d="M4 4.5A1.5 1.5 0 015.5 3H10v14H5.5A1.5 1.5 0 004 15.5z"/><path d="M16 4.5A1.5 1.5 0 0014.5 3H10v14h4.5a1.5 1.5 0 001.5-1.5z"/>',
  mistakes: '<path d="M10 3l8 14H2z"/><line x1="10" y1="8" x2="10" y2="12"/><circle cx="10" cy="14.5" r=".9" fill="currentColor" stroke="none"/>',
  tokenscanner: '<circle cx="8.5" cy="8.5" r="5.5"/><line x1="12.6" y1="12.6" x2="17" y2="17"/>'
};

const CATEGORY_ICONS = {
  'Trading y Futuros': { svg: '<line x1="5" y1="3" x2="5" y2="17"/><rect x="3" y="7" width="4" height="6"/><line x1="12" y1="3" x2="12" y2="17"/><rect x="10" y="5" width="4" height="4"/><line x1="16" y1="9" x2="16" y2="17"/><rect x="14" y="11" width="4" height="3"/>', color: 'var(--red)' },
  'Inversión y Acumulación': { svg: '<ellipse cx="10" cy="14" rx="6.5" ry="2.2"/><ellipse cx="10" cy="10" rx="6.5" ry="2.2"/><ellipse cx="10" cy="6" rx="6.5" ry="2.2"/>', color: 'var(--gold)' },
  'Portafolio': { svg: '<circle cx="10" cy="10" r="7"/><path d="M10 3v7h7"/>', color: 'var(--green)' },
  'Seguridad': { svg: '<path d="M10 2l7 3v5c0 4.5-3 7.5-7 8.5-4-1-7-4-7-8.5V5z"/>', color: 'var(--red)' },
  'Aprender': { svg: '<path d="M4 4.5A1.5 1.5 0 015.5 3H10v14H5.5A1.5 1.5 0 004 15.5z"/><path d="M16 4.5A1.5 1.5 0 0014.5 3H10v14h4.5a1.5 1.5 0 001.5-1.5z"/>', color: 'var(--gold)' },
  'Utilidades': { svg: '<path d="M14.5 3a4 4 0 00-5.4 4.7L3 14v3h3l6.3-6.1A4 4 0 0017 6.5l-2.8 2.8-2-2z"/>', color: 'var(--green)' },
  'Favoritos': { svg: '<path d="M10 2.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L10 14.9l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>', color: 'var(--gold)' }
};

/* ========= PANEL DE CATEGORÍAS (portada de herramientas) ========= */
const categoryOverviewGrid = document.getElementById('categoryOverviewGrid');
const categoryDetailView = document.getElementById('categoryDetailView');

function setIndicMobileMode(active){
  // Juan (dic-2026): dentro de Sonar de Mercado el menú mostraba SOLO los indicadores (modo
  // .indic-active) y había que tocar "Menú principal" para ver lo demás. Ahora el menú sale
  // completo de una vez, con Sonar desplegado (filterSidebarNav('indicadores') lo despliega) -
  // el modo "solo indicadores" ya no se activa. Se deja la función para no tocar sus llamadas.
  const sb = document.getElementById('sidebar');
  if(sb) sb.classList.remove('indic-active');
}
/* ---- muestra/oculta una lista plana de hermanos de un .sb-cat-label, respetando el plegado
   propio de cada sub-encabezado .indic-cat-label que haya entre ellos (ej. "₿ BTC" dentro de
   Indicadores) — así desplegar la categoría de arriba nunca "resucita" un sub-grupo que el
   usuario había plegado a mano ---- */
function setGroupItemsVisibility(items, show){
  let subCollapsed = false;
  items.forEach(it => {
    if(it.classList.contains('indic-cat-label')){
      it.style.display = show ? '' : 'none';
      subCollapsed = it.classList.contains('collapsed');
    } else {
      it.style.display = (show && !subCollapsed) ? '' : 'none';
    }
  });
}
/* ---- al entrar a un indicador, si el sub-grupo (.indic-cat-label, ej. "₿ BTC") y/o la categoría
   de arriba (.sb-cat-label, ej. "Indicadores de Mercado") a la que pertenece están plegados,
   los despliega — si no, el ítem recién marcado "activo" queda invisible y el usuario no ve qué
   se seleccionó ---- */
function expandContainingGroups(item){
  let el = item.previousElementSibling;
  let foundSub = false, foundTop = false;
  while(el && !(foundSub && foundTop)){
    if(!foundSub && el.classList.contains('indic-cat-label')){
      foundSub = true;
      if(el.classList.contains('collapsed')){
        el.classList.remove('collapsed');
        let sib = el.nextElementSibling;
        while(sib && !sib.classList.contains('sb-cat-label') && !sib.classList.contains('indic-cat-label')){
          sib.style.display = '';
          sib = sib.nextElementSibling;
        }
      }
    } else if(!foundTop && el.classList.contains('sb-cat-label')){
      foundTop = true;
      if(el.classList.contains('collapsed')){
        el.classList.remove('collapsed');
        const items = [];
        let sib = el.nextElementSibling;
        while(sib && !sib.classList.contains('sb-cat-label')){ items.push(sib); sib = sib.nextElementSibling; }
        setGroupItemsVisibility(items, true);
      }
    }
    el = el.previousElementSibling;
  }
}
/* ---- el menú lateral muestra solo las herramientas de la categoría activa (o todas, colapsadas, en el resumen) ---- */
// Las 5 categorías agrupadas bajo el encabezado "Herramientas" en el menú lateral - Juan pidió
// (20-nov-2026) que, igual que Comunidad/Noticias, se sigan viendo en el menú aunque se esté
// navegando otra cosa (ej. Aliados, Noticias): antes el bloque entero de "Herramientas"
// desaparecía del todo al entrar a cualquier categoría que no fuera una de estas 6, dejando el
// menú con solo Comunidad/Noticias visibles ("no veo la sección de herramientas").
const HERRAMIENTAS_CATEGORIES = ['portafolio', 'indicadores', 'rangos', 'inversion', 'trading'];
function filterSidebarNav(cat){
  document.querySelectorAll('.sb-cat-label').forEach(label => {
    const items = [];
    let el = label.nextElementSibling;
    // recorre tanto .sb-item como los sub-encabezados .indic-cat-label (ej. "Piso de Mercado"
    // dentro de Indicadores) — solo se detiene al llegar al siguiente .sb-cat-label real
    while(el && !el.classList.contains('sb-cat-label')){ items.push(el); el = el.nextElementSibling; }
    if(label.classList.contains('sb-cat-label-static')){
      // Comunidad/Noticias: pedido de Juan - siempre visibles y siempre desplegados, sin
      // importar qué categoría esté abierta (a diferencia de las demás, que se ocultan
      // mientras se ve otra distinta)
      label.style.display = '';
      setGroupItemsVisibility(items, true);
      return;
    }
    if(label.dataset.category === '__herramientas'){
      // el encabezado "Herramientas" en sí (sin items propios - sus items son las 5 categorías
      // de abajo, cada una con su propio .sb-cat-label) - siempre visible, igual que arriba
      label.style.display = '';
      return;
    }
    if(HERRAMIENTAS_CATEGORIES.includes(label.dataset.category)){
      // siempre visibles (nunca display:none) - pero sí se pliegan/despliegan según cuál esté
      // activa, igual que antes
      label.style.display = '';
      if(cat === label.dataset.category){
        label.classList.remove('collapsed');
        setGroupItemsVisibility(items, true);
      } else {
        label.classList.add('collapsed');
        setGroupItemsVisibility(items, false);
      }
      return;
    }
    if(cat === null){
      label.style.display = '';
      label.classList.add('collapsed');
      setGroupItemsVisibility(items, false);
    } else if(label.dataset.category === cat){
      label.style.display = '';
      label.classList.remove('collapsed');
      setGroupItemsVisibility(items, true);
    } else {
      label.style.display = 'none';
      setGroupItemsVisibility(items, false);
    }
  });
}
/* ---- pastillas de navegación (solo celular) con las opciones de la categoría activa ---- */
const catPillTabs = document.getElementById('catPillTabs');
const catPillTabsWrap = document.getElementById('catPillTabsWrap');
function renderCatPillTabs(cat){
  catPillTabs.innerHTML = '';
  let items = [];
  if(cat === 'indicadores'){
    items = [...document.querySelectorAll('#indicMobileNav [data-indic-jump]')].map(btn => ({
      label: btn.querySelector('.sb-item-label').textContent,
      indicJump: btn.dataset.indicJump,
      onClick: () => jumpToIndicator(btn.dataset.indicJump),
    }));
  } else if(cat && cat !== 'partners' && cat !== 'rangos' && cat !== 'guias' && cat !== 'progreso' && cat !== 'portadas' && cat !== 'campanas'){
    items = [{ label: 'Panorama', catHome: cat, onClick: () => showCategoryGrid(cat) }].concat(
      [...document.querySelectorAll('.tool-section[data-category="' + cat + '"] .tool-card[data-tool]')].map(card => ({
        label: card.querySelector('h3').textContent,
        tool: card.dataset.tool,
        onClick: () => card.click(),
      }))
    );
  }
  if(items.length === 0){ catPillTabsWrap.style.display = 'none'; return; }
  catPillTabsWrap.style.display = '';
  items.forEach(it => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-pill';
    btn.textContent = it.label;
    if(it.tool) btn.dataset.tool = it.tool;
    if(it.indicJump) btn.dataset.indicJump = it.indicJump;
    if(it.catHome) btn.dataset.catHome = it.catHome;
    btn.addEventListener('click', it.onClick);
    catPillTabs.appendChild(btn);
  });
  catPillTabs.scrollLeft = 0;
  if(catPillTabs.scrollWidth > catPillTabs.clientWidth){
    setTimeout(() => {
      catPillTabs.scrollTo({ left: 28, behavior: 'smooth' });
      setTimeout(() => catPillTabs.scrollTo({ left: 0, behavior: 'smooth' }), 550);
    }, 300);
  }
}
// cajitas/paginas marcadas "en construccion" que Juan quiere seguir probando antes de abrirlas
// a toda la comunidad - mientras una clave este en esta lista, SOLO las cuentas de
// WIP_UNLOCKED_USER_IDS pueden entrar, sin importar si alguien ya cumple el rango/volumen: el
// candado es por estado de construccion, no por permiso ganado. Se revisa aca mismo (no solo al
// hacer clic en la cajita) para que tambien bloquee un link directo a la ruta. 'rangos' es un
// data-category real; 'sharkoins' es una clave propia (Sharkoins no vive en el sistema de
// categorias) usada igual por showColmillosPage - Juan va a rehacer la tienda y otras partes.
// dic-2026 (Juan): se abrio La Guarida ('rangos') para que todos la vieran y luego Juan pidio
// volverla a CERRAR: solo dueño + WIP_UNLOCKED_USER_IDS entran. 'guarida-herramientas' se deja
// (protege ademas las herramientas de adentro y sus rutas directas).
const WIP_OWNER_ONLY_CATEGORIES = ['rangos', 'sharkoins', 'guarida-herramientas'];
const WIP_UNLOCKED_USER_IDS = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador de Rango de Manada
];
function isWipLockedForCurrentUser(cat){
  return WIP_OWNER_ONLY_CATEGORIES.includes(cat) && (!currentUser || !WIP_UNLOCKED_USER_IDS.includes(currentUser.id));
}
function showWipToast(text){
  let el = document.getElementById('wipToast');
  if(!el){
    el = document.createElement('div');
    el.id = 'wipToast';
    el.className = 'wip-toast';
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(el._wipTimer);
  el._wipTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
// herramienta de La Guarida (Bitacora, Grafico): si todavia no se sabe quien entro (link directo,
// la sesion llega un instante despues) se espera antes de decidir. true = se puede abrir.
async function guaridaToolAllowed(){
  if(!window.skcAuthDone && window.skcAuthReady){ try{ await window.skcAuthReady; }catch(e){} }
  if(isWipLockedForCurrentUser('guarida-herramientas')){ showWipToast('🔒 Esta herramienta todavía está cerrada — muy pronto se desbloquea con tu tiburón.'); return false; }
  return true;
}
/* La Guarida por dentro (22-dic-2026, Juan: "darle orden"): lo que esta en pruebas vive en Laboratorio Submarino, que tiene 3 cajas.
   Cada .guarida-vista es una pantalla dentro de la misma categoria, con su direccion (/herramientas/rangos#laboratorio-mapas) para
   poder volver desde cada herramienta. '' = pantalla principal. */
const GUARIDA_VISTAS = { 'laboratorio': ['Laboratorio Submarino', ''], 'laboratorio-indicadores': ['Indicadores', 'laboratorio'], 'laboratorio-mapas': ['Mapas de liquidación', 'laboratorio'],
  'laboratorio-historial': ['Historial de pruebas', 'laboratorio'] }; // lo que se probo y NO funciono
const guaridaDeHash = () => { const v = location.hash.slice(1); return GUARIDA_VISTAS[v] ? v : ''; };
let guaridaHashInicial = guaridaDeHash(); // el arranque limpia la direccion: se guarda antes
const guaridaRuta = v => '/herramientas/rangos' + (v ? '#' + v : '');
function guaridaActual(){ const s = document.querySelector('.tool-section[data-category="rangos"]'); return (s && s.dataset.vista) || ''; }
function guaridaVista(v){
  const s = document.querySelector('.tool-section[data-category="rangos"]'); if(!s) return;
  if(v) s.dataset.vista = v; else delete s.dataset.vista;
  s.querySelectorAll('.guarida-vista').forEach(x => x.classList.toggle('on', x.dataset.vista === v));
  const back = document.getElementById('catBackBtn'), padre = v && GUARIDA_VISTAS[v][1];
  if(back){ back.dataset.txt = back.dataset.txt || back.textContent; back.textContent = !v ? back.dataset.txt : '← Volver a ' + (padre ? GUARIDA_VISTAS[padre][0] : 'La Guarida'); }
  if(v) setPageTitle(GUARIDA_VISTAS[v][0]);
  if(typeof window.guarida3dVista === 'function') window.guarida3dVista(v); // version Simple o 3D (29e-guarida3d.js)
  if(typeof skcPreguntaAviso === 'function') skcPreguntaAviso(); // ¿aviso de racha por Telegram? (29d-core-06c-progreso.js)
}
function guaridaSube(){ // un paso atras dentro de La Guarida; false = ya estaba en la pantalla principal
  if(typeof window.guarida3dSube === 'function' && window.guarida3dSube()) return true; // en la 3D: de una sala al mapa
  const v = guaridaActual(); if(!v || categoryDetailView.dataset.activeCategory !== 'rangos') return false;
  const padre = GUARIDA_VISTAS[v][1], st = history.state, dentro = !!st && st.skillcashDepth === 'guarida';
  if(dentro && st.de === padre){ history.back(); return true; }
  // se entro directo a la caja desde la pantalla principal: sube a la pantalla que dice el boton
  replaceRoute(dentro ? { skillcashDepth: 'guarida', de: '' } : st, guaridaRuta(padre)); guaridaVista(padre);
  if(!padre) setPageTitle(CATEGORY_LABELS.rangos);
  window.scrollTo({ top: 0 });
  return true;
}
let guaridaScroll = 0; // por donde iba en la pantalla principal, para volver al mismo sitio
document.querySelectorAll('[data-guarida-vista]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  const v = btn.dataset.guaridaVista, de = guaridaActual();
  if(!de) guaridaScroll = window.scrollY;
  pushRoute({ skillcashDepth: 'guarida', de }, guaridaRuta(v)); guaridaVista(v);
  window.scrollTo({ top: 0 });
}));
function updateWipLockVisuals(){
  const gSec = document.querySelector('.tool-section[data-category="rangos"]');
  if(gSec){
    const open = !isWipLockedForCurrentUser('guarida-herramientas');
    gSec.classList.toggle('guarida-unlocked', open);
  }
  WIP_OWNER_ONLY_CATEGORIES.forEach(cat => {
    const locked = isWipLockedForCurrentUser(cat);
    document.querySelectorAll('.cat-overview-card[data-category="' + cat + '"], .cat-flip-back[data-category="' + cat + '"]').forEach(el => {
      el.classList.toggle('wip-locked', locked);
    });
  });
}

// el calendario economico que Sonar de Mercado toma prestado (ver mountEconCalendar en
// 27-indicadores.js) vuelve a su seccion de Noticias antes de mostrar cualquier otra categoria
function returnEconCalendarHome(){
  const card = document.querySelector('#econCalHost .events-card');
  const grid = document.querySelector('#eventsCalendarBlock .events-grid');
  if(card && grid) grid.appendChild(card);
}
// (dic-2026, velocidad) la portada NO baja de entrada el modulo de indicadores (el mas pesado, ~1/4 de todo el codigo):
// llega solo despues de que la pagina ya esta lista, o en el acto si alguien toca Sonar de Mercado / Mi Arrecife antes.
// Devuelve true si ya esta; si no, lo pide y ejecuta `run` cuando llegue. index.html define window.SKC_INDIC_SRC (build_pages.py).
let skcIndicReady = false;
function skcNeedIndic(run){
  if(!window.SKC_INDIC_SRC || skcIndicReady) return true;
  loadScriptOnce(window.SKC_INDIC_SRC).then(() => { skcIndicReady = true; if(run) run(); },
    () => { if(run) showWipToast('⚠️ No se pudo cargar. Revisa tu conexión e intenta de nuevo.'); });
  return false;
}
window.addEventListener('load', () => { setTimeout(() => {
  if('requestIdleCallback' in window) requestIdleCallback(() => skcNeedIndic(), { timeout: 2500 }); else skcNeedIndic();
}, 1200); });
function showCategoryDetail(cat){
  // pagina propia que no tiene esta categoria: ir a su URL real (ver skcPageHas)
  if(!skcPageHas(cat === 'indicadores' ? 'indicadores' : 'categories', cat)){ skcGoTo(routePathForCategory(cat)); return; }
  if(isWipLockedForCurrentUser(cat)){
    // en la pagina propia de esta misma categoria (ej. /herramientas/rangos) al cargar todavia no se
    // sabe si quien entra es el dueño (la sesion llega un instante despues): esperar a saberlo, y si
    // de verdad esta bloqueada, mandar al inicio (esta pagina no lo trae completo)
    if(window.SKC_PAGE && (window.SKC_PAGE.categories || []).indexOf(cat) !== -1){
      if(!window.skcAuthDone && window.skcAuthReady){
        window.skcAuthReady.then(() => { showCategoryDetail(cat); if(!isWipLockedForCurrentUser(cat)) replaceRoute(null, cat === 'rangos' ? guaridaRuta(guaridaActual()) : routePathForCategory(cat)); });
        return;
      }
      skcGoTo('/');
      return;
    }
    showWipToast('🔒 Todavía estamos construyendo esto — vuelve pronto.');
    return;
  }
  if((cat === 'indicadores' || cat === 'portafolio') && !skcNeedIndic(() => showCategoryDetail(cat))) return;
  if(cat !== 'indicadores') returnEconCalendarHome();
  // si la seccion viene "dormida" (ver hydrateLazySection), se despierta antes de mostrarla
  hydrateLazySection(document.querySelector('.tool-section[data-category="' + cat + '"]'));
  if(cat === 'progreso' && typeof skcShowProgressPage === 'function') skcShowProgressPage(); // Tu Rango (29d-core-06c-progreso.js)
  if(cat === 'portadas' && typeof skcShowPortadas === 'function') skcShowPortadas(); // Portadas de The Economist (29f-portadas.js)
  if((cat === 'partners' || cat === 'campanas') && typeof skcShowAliados === 'function') skcShowAliados(cat); // Aliados y sus campañas (29g-aliados.js)
  if(typeof closeJournalPage === 'function') closeJournalPage();
  if(typeof closeAdminPage === 'function') closeAdminPage();
  if(typeof closeLiveChartPage === 'function') closeLiveChartPage();
  // Mi Arrecife (dashboard personalizable): si se estaba viendo esa categoría y se sale hacia
  // cualquier otra, cada widget tiene que volver a su lugar ANTES de que la categoría nueva
  // intente usar esa misma herramienta normalmente - ver unmountAllArrecifeWidgets más abajo
  if(categoryDetailView.dataset.activeCategory === 'portafolio' && cat !== 'portafolio' && typeof window.unmountAllArrecifeWidgets === 'function') window.unmountAllArrecifeWidgets();
  // Conferencias en Vivo (Eventos y Noticias): mismo motivo que Mi Arrecife arriba - si se estaba
  // viendo un directo de YouTube y se sale hacia cualquier otra categoría, el reproductor tiene
  // que destruirse (no solo ocultarse) o el audio se sigue escuchando de fondo. Ver
  // window.teardownEventsYtPlayer más arriba en el archivo (bug reportado por Juan: "le doy
  // atrás... de fondo sigo escuchando").
  if(categoryDetailView.dataset.activeCategory === 'eventos-youtube' && cat !== 'eventos-youtube' && typeof window.teardownEventsYtPlayer === 'function') window.teardownEventsYtPlayer();
  const enteringFromOverview = categoryDetailView.style.display !== 'block';
  // "Conferencias en Vivo"/"Calendario Económico"/"Noticias" son 3 categorías hermanas que se
  // puede saltar de una a otra SIN pasar por el overview (los 3 botones del menú llaman
  // showCategoryDetail directo, a diferencia de las demás categorías) - sin esto, título,
  // pastillas móviles y el resaltado "active" del menú se quedaban pegados en la categoría
  // anterior porque todo lo de abajo solo se actualizaba "al entrar desde el overview".
  const categoryChanged = enteringFromOverview || categoryDetailView.dataset.activeCategory !== cat;
  categoryDetailView.dataset.activeCategory = cat;
  closeAnyOpenToolInline();
  setCatLabelToolOpen(false);
  categoryOverviewGrid.style.display = 'none';
  categoryDetailView.style.display = 'block';
  document.getElementById('marketDashboardBlock').style.display = 'none';
  document.getElementById('favoritesSection').style.display = 'none';
  const hero = document.querySelector('.hero-mascot');
  const ticker = document.querySelector('.crypto-ticker');
  if(hero) hero.style.display = 'none';
  if(ticker) ticker.style.display = 'none';
  document.querySelectorAll('.tool-section[data-category]').forEach(section => {
    section.style.display = section.dataset.category === cat ? 'block' : 'none';
  });
  // las cajas de herramienta de esta categoría recién se vuelven visibles ahora mismo - sus
  // íconos fantasma (ver más abajo en el archivo) solo se pueden medir/colocar con la caja ya
  // visible, por eso se escanean de nuevo cada vez que se entra a una categoría. Doble
  // protección a propósito (acá Y adentro de scanForGhostIcons): es puramente decorativo y NUNCA
  // debe frenar lo que sigue en esta función (arrecifeEnterDashboard, filterSidebarNav, etc.)
  try{ if(typeof window.scanForGhostIcons === 'function') window.scanForGhostIcons(); }catch(e){}
  setIndicMobileMode(cat === 'indicadores');
  filterSidebarNav(cat);
  if(enteringFromOverview) logToolUsage(cat);
  // el pushState va ANTES de jumpToIndicator('guia') a propósito: jumpToIndicator solo hace
  // replaceState (no agrega otra entrada), así que necesita que la entrada de la categoría ya
  // exista para "afinarla" con el indicador real en vez de pisar la entrada anterior (home)
  if(enteringFromOverview && !closingFromPopstate){
    pushRoute({ skillcashDepth: 'category' }, routePathForCategory(cat));
  } else if(categoryChanged && !enteringFromOverview && !closingFromPopstate){
    // saltando de una categoría hermana a otra sin pasar por overview - se afina la URL con
    // replaceRoute (no pushRoute) para no inflar el historial con una entrada por cada click
    replaceRoute({ skillcashDepth: 'category' }, routePathForCategory(cat));
  }
  // si es 'indicadores' el título lo termina de poner jumpToIndicator('guia') más abajo
  if(categoryChanged && cat !== 'indicadores') setPageTitle(CATEGORY_LABELS[cat]);
  guaridaVista(''); // deja el boton de volver como siempre en las demas categorias
  if(cat === 'campanas') document.getElementById('catBackBtn').textContent = '← Volver a Aliados';
  if(cat === 'rangos'){
    const v = closingFromPopstate ? guaridaDeHash() : guaridaHashInicial;
    guaridaHashInicial = '';
    if(!closingFromPopstate) replaceRoute(history.state, guaridaRuta(v));
    setPageTitle(CATEGORY_LABELS.rangos); guaridaVista(v);
  }
  if(categoryChanged) renderCatPillTabs(cat);
  if(enteringFromOverview && cat === 'indicadores') jumpToIndicator('guia');
  if(categoryChanged && cat !== 'indicadores'){
    document.querySelectorAll('[data-cat-home]').forEach(item => {
      item.classList.toggle('active', item.dataset.catHome === (cat === 'campanas' ? 'partners' : cat)); // las campañas son parte de Aliados
    });
  }
  // sin esto el scroll se calcula con las secciones "Creado por Juan SkillCash"/Reseñas todavía
  // visibles (su ocultamiento real llega después, por el MutationObserver de community.js, que
  // es una microtarea) y la página aterriza mucho más abajo de lo debido
  if(typeof window.syncHomeMirror === 'function') window.syncHomeMirror();
  if(cat === 'portafolio' && typeof window.arrecifeEnterDashboard === 'function') window.arrecifeEnterDashboard();
  // Guías: al entrar desde el overview (no al volver de abrir Glosario/Manual en línea, que ya
  // maneja su propio ocultamiento) siempre se arranca mostrando el índice, nunca la última guía
  // que se hubiera quedado abierta de una visita anterior
  if(cat === 'guias' && enteringFromOverview && typeof window.showGuiasIndex === 'function') window.showGuiasIndex();
  if(cat === 'rangos' && closingFromPopstate && guaridaScroll && !guaridaActual()){ window.scrollTo(0, guaridaScroll); guaridaScroll = 0; }
  else if(!suppressInitialScroll) categoryDetailView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function showCategoryOverview(){
  // en una pagina propia (ver skcPageHas) el inicio vive en la pagina completa
  if(window.SKC_PAGE && !window.SKC_PAGE.home){ skcGoTo('/'); return; }
  if(typeof closeJournalPage === 'function') closeJournalPage();
  if(typeof closeAdminPage === 'function') closeAdminPage();
  if(typeof closeLiveChartPage === 'function') closeLiveChartPage();
  // mismo motivo que en showCategoryDetail: si se estaba en Mi Arrecife y se vuelve al menú
  // principal, cada widget tiene que devolverse a su sitio primero
  if(categoryDetailView.style.display === 'block' && categoryDetailView.dataset.activeCategory === 'portafolio' && typeof window.unmountAllArrecifeWidgets === 'function') window.unmountAllArrecifeWidgets();
  // mismo motivo que en showCategoryDetail: si se estaba en Conferencias en Vivo y se vuelve al
  // menú principal (no a otra categoría puntual), el reproductor también tiene que destruirse
  if(categoryDetailView.style.display === 'block' && categoryDetailView.dataset.activeCategory === 'eventos-youtube' && typeof window.teardownEventsYtPlayer === 'function') window.teardownEventsYtPlayer();
  if(typeof colmillosPageView !== 'undefined' && colmillosPageView && colmillosPageView.style.display === 'block' && typeof hideColmillosPage === 'function'){
    hideColmillosPage();
  }
  const wasInCategory = categoryDetailView.style.display === 'block';
  closeAnyOpenToolInline();
  setCatLabelToolOpen(false);
  categoryDetailView.style.display = 'none';
  categoryOverviewGrid.style.display = 'grid';
  document.getElementById('marketDashboardBlock').style.display = 'block';
  document.getElementById('favoritesSection').style.display = '';
  const hero = document.querySelector('.hero-mascot');
  const ticker = document.querySelector('.crypto-ticker');
  if(hero) hero.style.display = '';
  if(ticker) ticker.style.display = '';
  setIndicMobileMode(false);
  filterSidebarNav(null);
  setPageTitle(null);
  if(wasInCategory && !closingFromPopstate && history.state && history.state.skillcashDepth === 'category'){
    suppressNextPopstate = true;
    history.back();
  } else if(wasInCategory && !closingFromPopstate){
    // no había una entrada de categoría "real" arriba (p.ej. se entró por un link directo) — se
    // deja la URL en home igual, en vez de quedarse pegada en la ruta anterior
    replaceRoute(null, '/');
  }
  if(typeof window.syncHomeMirror === 'function') window.syncHomeMirror();
  // al tope real de la página, no a categoryOverviewGrid - esa cuadrícula de herramientas vive
  // más abajo (después del héroe, el ticker y Panorama del Mercado), así que apuntar ahí se
  // saltaba todo eso (bug reportado por Juan: la casita del menú "scrolleaba hacia abajo")
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
/* delegado en .cat-flip-outer (el contenedor de TODO: frente, reverso y el botoncito de
   girar) en vez de un listener puesto directo en el botón del frente - así, sin importar en
   qué elemento exacto caiga el clic dentro de la tarjeta (frente, reverso, o el contenedor 3D
   de en medio si el hit-test de Chrome se confunde con la inclinación del mouse - ver el
   "translate" nuevo arriba en .cat-flip-front/.cat-flip-back, que ataca la causa real), el
   clic SIEMPRE termina abriendo la categoría. De paso esto hace real lo que ya decía el
   comentario de abajo: el reverso de la tarjeta también abre la categoría, no solo el frente */
document.querySelectorAll('.cat-flip-outer').forEach(outer => {
  outer.addEventListener('click', (e) => {
    if(e.target.closest('.cat-flip-toggle')) return;
    const cara = outer.querySelector('.cat-overview-card, .cat-flip-back');
    if(cara) showCategoryDetail(cara.dataset.category);
  });
});
/* las tarjetas del menú principal ya no giran solas al pasar el mouse (molestaba) - ahora
   solo giran al picarle a este botoncito; el resto de la tarjeta sigue abriendo la categoría
   igual que siempre, tanto del lado de enfrente como del reverso */
document.querySelectorAll('.cat-flip-toggle').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.closest('.cat-flip-outer').classList.toggle('flipped');
  });
});
// el botoncito de girar ya no necesita reposicionarse por JS (antes seguía a la píldora
// GRATIS/PRÓXIMAMENTE porque esa píldora no siempre estaba a la misma altura) - ahora vive
// anclado abajo con bottom fijo en CSS (.cat-flip-toggle), en la misma esquina que el botón
// "Explorar →", que es una posición siempre confiable sin importar cuántas líneas ocupe el título.
/* "N HERRAMIENTAS" (caja de categoría y su reverso al voltear) se cuenta SIEMPRE de las
   tool-card reales de esa categoría, nunca a mano - así no vuelve a pasar que el numero quede
   desactualizado cuando se agrega o quita una herramienta (bug reportado por Juan: Manual del
   Depredador decia "2 HERRAMIENTAS" aunque ya tenia 3 tarjetas). */
document.querySelectorAll('[data-category]').forEach(el => {
  const sub = el.querySelector(':scope > .cat-overview-sub, :scope > .cat-flip-back-head .cat-flip-back-eyebrow');
  if (!sub || !/HERRAMIENTA/.test(sub.textContent)) return;
  const section = document.querySelector(`.tool-section[data-category="${el.dataset.category}"]`);
  if (!section) return;
  const count = section.querySelectorAll(':scope > .tool-grid > .tool-card').length;
  if (!count) return;
  const word = count === 1 ? 'HERRAMIENTA' : 'HERRAMIENTAS';
  sub.textContent = sub.classList.contains('cat-flip-back-eyebrow') ? `LAS ${count} ${word}` : `${count} ${word}`;
});
document.getElementById('catBackBtn').addEventListener('click', () => goBackOneStep());
if(document.getElementById('sbLogo')) document.getElementById('sbLogo').addEventListener('click', (e) => {
  e.preventDefault();
  showCategoryOverview();
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sbBackdrop').classList.remove('show');
});
// casita en el menú (pedido de Juan, aunque el logo ya hace lo mismo - "como en el explorador"
// que siempre hay una casita visible para volver al inicio)
document.getElementById('sbHomeBtn').addEventListener('click', () => {
  showCategoryOverview();
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sbBackdrop').classList.remove('show');
});
document.querySelectorAll('.sb-nav [data-indic-jump]').forEach(btn => {
  btn.addEventListener('click', () => {
    showCategoryDetail('indicadores');
    jumpToIndicator(btn.dataset.indicJump);
    document.getElementById('sidebar').classList.remove('mobile-open');
    document.getElementById('sbBackdrop').classList.remove('show');
  });
});
document.querySelectorAll('.indic-guide-card-link[data-indic-jump]').forEach(btn => {
  btn.addEventListener('click', () => jumpToIndicator(btn.dataset.indicJump));
});
function goToMainMenu(e){
  e.preventDefault();
  showCategoryOverview();
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sbBackdrop').classList.remove('show');
}
document.getElementById('sbBackToMenu').addEventListener('click', (e) => {
  e.preventDefault();
  goBackOneStep();
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sbBackdrop').classList.remove('show');
});
document.getElementById('topbarInicio').addEventListener('click', goToMainMenu);

/* ---- indicadores de mercado: pestañas ---- */
/* iconos de lineas (SVG, viewBox 0 0 20 20, stroke=currentColor) para el Indice de Indicadores -
   NUNCA emoji aqui: un emoji de "presentacion forzada" (como paso con la llave de Herencia
   Digital en Blindaje, ver CLAUDE.md) sale con su color nativo sin importar el CSS, rompiendo el
   degrade de profundidad que tinte cada sello. Con SVG + stroke=currentColor el color SIEMPRE
   es el que se le pase, en cualquier dispositivo. */
const ICON_SVG = {
  book: '<path d="M10 5.5c-1.5-1.3-3.5-2-6-2v11c2.5 0 4.5.7 6 2 1.5-1.3 3.5-2 6-2v-11c-2.5 0-4.5.7-6 2z"/><path d="M10 5.5v11"/>',
  scroll: '<path d="M5 2h7l3 3v13H5z"/><path d="M12 2v3h3"/><path d="M7.5 10h5M7.5 13h5"/>',
  hourglass: '<path d="M6 3h8M6 17h8M6 3c0 5 4 6 4 7s-4 2-4 7M14 3c0 5-4 6-4 7s4 2 4 7"/>',
  bank: '<path d="M3 8l7-5 7 5M4 8v8M8 8v8M12 8v8M16 8v8M2 17h16"/>',
  anchor: '<circle cx="10" cy="4" r="1.6"/><path d="M10 6v10M5 11c0 3 2 5 5 5s5-2 5-5M4 11h3M13 11h3"/>',
  bars: '<path d="M4 16V9M9 16V4M14 16v-7M3 17h14"/>',
  trendline: '<path d="M3 14l5-5 3 3 6-7"/><path d="M13 5h4v4"/>',
  bands: '<path d="M3 10h14M3 6h14M3 14h14"/>',
  cycle: '<path d="M4 10a6 6 0 0 1 10.5-4M16 10a6 6 0 0 1-10.5 4"/><path d="M13 3v3h3M7 17v-3H4"/>',
  briefcase: '<rect x="3" y="7" width="14" height="9" rx="1.5"/><path d="M7 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  scale: '<path d="M10 3v14M5 7h10M5 7l-2 5h4l-2-5M15 7l-2 5h4l-2-5"/>',
  calendar: '<rect x="3" y="4" width="14" height="13" rx="1.5"/><path d="M3 8h14M7 2v4M13 2v4"/>',
  wave: '<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 4 0"/>',
  diamond: '<path d="M5 8l5-5 5 5-5 9z"/><path d="M5 8h10M8 8l2-5 2 5"/>',
  piepercent: '<circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 1 6.06 10.5L10 10z"/>',
  target: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>',
  house: '<path d="M3 17V9l7-5 7 5v8"/><path d="M3 17h14"/><path d="M14 9V6h2v4.5"/>',
  layers: '<path d="M10 3l7 4-7 4-7-4z"/><path d="M3 11l7 4 7-4"/><path d="M3 14l7 4 7-4"/>',
  warning: '<path d="M10 3l8 14H2z"/><path d="M10 8v4"/><circle cx="10" cy="14.5" r=".6" fill="currentColor" stroke="none"/>',
  pluscircle: '<circle cx="10" cy="10" r="7"/><path d="M10 6v8M6 10h8"/>',
  candles: '<path d="M5 5v10M8 7v6"/><rect x="3.3" y="7" width="3.4" height="6" rx=".5"/><path d="M12 3v14M15 6v8"/><rect x="10.3" y="6" width="3.4" height="7" rx=".5"/>',
  gauge: '<path d="M4 14a6 6 0 0 1 12 0"/><path d="M10 14l3-4"/><circle cx="10" cy="14" r="1" fill="currentColor" stroke="none"/>',
  search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/>',
  bubbles: '<circle cx="6" cy="7" r="3"/><circle cx="14" cy="6" r="2"/><circle cx="12" cy="13" r="3.5"/><circle cx="5" cy="14" r="1.6"/>',
  dollar: '<path d="M10 2v16M13.5 5.5c0-1.5-1.5-2.5-3.5-2.5S6.5 4 6.5 5.5 8 8 10 8s3.5 1 3.5 2.5S12 13 10 13s-3.5-1-3.5-2.5"/>',
  badge: '<circle cx="10" cy="10" r="7"/><path d="M7.5 12.5l5-5M8 8h.01M12 12h.01"/>',
  basket: '<path d="M3 8h14l-1.5 8a1.5 1.5 0 0 1-1.5 1.3H6a1.5 1.5 0 0 1-1.5-1.3L3 8z"/><path d="M6 8l2-5M14 8l-2-5M7.5 11v4M12.5 11v4"/>',
  coins: '<ellipse cx="7" cy="12" rx="5" ry="2.2"/><path d="M2 12v3c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-3"/><ellipse cx="13" cy="6" rx="4" ry="1.8"/>',
  droplet: '<path d="M10 2c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/>',
  pie: '<circle cx="10" cy="10" r="7"/><path d="M10 10V3a7 7 0 0 1 7 7z"/>',
  burst: '<path d="M10 2v4M10 14v4M2 10h4M14 10h4M4.5 4.5l2.8 2.8M12.7 12.7l2.8 2.8M15.5 4.5l-2.8 2.8M7.3 12.7l-2.8 2.8"/>',
  flame: '<path d="M10 2c1 3-2 4-2 7a3 3 0 0 0 6 0c0-1.5-1-2-1-3.5 2 1 3 3.5 3 6a6 6 0 0 1-12 0c0-4 3-6 6-9.5z"/>',
};
const INDIC_ICON_KEY = {
  bitcoinguia:'book', whitepaper:'scroll', halving:'hourglass', btcmacro:'bank', pisomercado:'anchor', rsimensual:'bars', ciclosoporte:'trendline', rainbow:'bands', picycle:'cycle', ma4y:'trendline', ema200:'trendline', treasuries:'briefcase', govtreasuries:'bank', btcxau:'scale', btcaapl:'scale', btcreturns:'calendar', sthmvrv:'wave', treascb:'diamond', epochpl:'piepercent',
  ethereumguia:'book', ethlogreg:'bands', ethvwap:'target', ethpmi:'house', ethreturns:'calendar',
  tradingguia:'book', cbpremium:'badge', longshort:'scale', optionsoi:'layers',
  fng:'gauge', btctrends:'search', cryptobubbles:'bubbles',
  macroguia:'book', dxy:'dollar', pmius:'house', payrolls:'briefcase', unrate:'badge', icsa:'calendar', cpi:'basket', cpiyoy:'trendline', pce:'basket', ppi:'house', fedfundsrate:'bank', m2supply:'coins', vixindex:'gauge', netliquidity:'droplet', gdpgrowth:'trendline', fedbalance:'bank', econcalendar:'calendar',
  dominanciaguia:'book', domratio:'scale', domall:'burst', dombtc:'pie', domusdt:'pie', ethbtc:'scale',
  altcoinsguia:'book', othersbtc:'scale', altfever:'flame', ethvsalt:'scale', total2:'trendline', others:'trendline',
};
// zona/profundidad "narrativa" por categoria (no es un dato real, es ambientacion) - va de mas
// superficial (BTC) a mas profunda (Macro), para que el degrade de color se sienta como un
// descenso real en vez de un cambio de color porque si
const INDIC_DEPTH_ZONES = {
  bitcoin: 'ZONA DE LUZ · −20 A −80 M',
  ethereum: 'ZONA DE LUZ · −80 A −140 M',
  trading: 'ZONA CREPUSCULAR · −200 A −400 M',
  sentimiento: 'ZONA CREPUSCULAR · −400 A −550 M',
  dominancia: 'ZONA DE MEDIANOCHE · −700 A −900 M',
  altcoins: 'ZONA DE MEDIANOCHE · −900 A −1100 M',
  macro: 'ZONA ABISAL · −1400 A −1800 M',
};
// degrade CONTINUO cian -> indigo -> violeta segun la posicion real (0 a 1) de la fila en toda
// la lista - a proposito NO por bloques de categoria, para que no se sienta como "3-4 colores
// pegados" sino como un solo recorrido de profundidad (pedido explicito de Juan tras ver la
// primera maqueta)
function indicDepthColor(t){
  const c1=[0x22,0xd3,0xee], c2=[0x7c,0x7f,0xf5], c3=[0xa8,0x55,0xf7];
  const mix = (a,b,u) => a.map((v,i) => Math.round(v+(b[i]-v)*u));
  const rgb = t<=0.5 ? mix(c1,c2,t/0.5) : mix(c2,c3,(t-0.5)/0.5);
  return '#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
}
const INDIC_GROUPS = {
  bitcoin: [{ id: 'whitepaper', label: 'Whitepaper de Bitcoin' }, { id: 'halving', label: 'Ciclos de halving' }, { id: 'btcmacro', label: 'BTC + datos macroeconómicos' }, { id: 'pisomercado', label: 'Pulso de fondo' }, { id: 'rsimensual', label: 'RSI mensual' }, { id: 'ciclosoporte', label: 'Techo anterior' }, { id: 'rainbow', label: 'Rainbow Chart' }, { id: 'picycle', label: 'Techo Pi Cycle' }, { id: 'ma4y', label: 'Media móvil de 4 años' }, { id: 'ema200', label: 'Medias móviles 200' }, { id: 'treasuries', label: 'Balances corporativos' }, { id: 'govtreasuries', label: 'Reservas gubernamentales' }, { id: 'btcxau', label: 'BTC/XAU' }, { id: 'btcaapl', label: 'BTC/AAPL' }, { id: 'btcreturns', label: 'Retornos de Bitcoin' }, { id: 'sthmvrv', label: 'STH-MVRV' }, { id: 'treascb', label: 'Costo base institucional' }, { id: 'epochpl', label: '% Supply en pérdida por época' }],
  ethereum: [{ id: 'ethlogreg', label: 'Bandas log de ETH' }, { id: 'ethvwap', label: 'VWAP anclado de ETH' }, { id: 'ethpmi', label: 'Precio de ETH + PMI manufacturero' }, { id: 'ethreturns', label: 'Retornos de Ethereum' }],
  trading: [{ id: 'cbpremium', label: 'Coinbase Premium' }, { id: 'longshort', label: 'Ratio largo/corto' }, { id: 'optionsoi', label: 'Interés abierto en opciones' }],
  sentimiento: [{ id: 'fng', label: 'Índice de miedo y codicia' }, { id: 'btctrends', label: 'BTC + Google Trends' }, { id: 'cryptobubbles', label: 'Burbujas cripto' }],
  mineria: [],
  macro: [
    { id: 'macroguia', label: 'Guía: ¿Cómo leer los indicadores?' },
    { id: 'dxy', label: 'Índice del dólar (DXY)' },
    { id: 'pmius', label: 'PMI manufacturero de EEUU' },
    { id: 'payrolls', label: 'Nómina no agrícola' },
    { id: 'unrate', label: 'Tasa de desempleo' },
    { id: 'icsa', label: 'Solicitudes semanales de desempleo' },
    { id: 'cpi', label: 'Inflación CPI (general y núcleo)' },
    { id: 'cpiyoy', label: 'Inflación interanual (CPI YoY)' },
    { id: 'pce', label: 'PCE' },
    { id: 'ppi', label: 'PPI' },
    { id: 'fedfundsrate', label: 'Tasa de interés de la Fed' },
    { id: 'm2supply', label: 'M2 (oferta monetaria)' },
    { id: 'vixindex', label: 'VIX (índice del miedo)' },
    { id: 'netliquidity', label: 'Liquidez neta' },
    { id: 'gdpgrowth', label: 'PIB (crecimiento real)' },
    { id: 'fedbalance', label: 'Balance de la Reserva Federal' },
    { id: 'econcalendar', label: 'Calendario económico' },
  ],
  onchain: [],
  dominancia: [{ id: 'domratio', label: 'Rotación ETH.D/BTC.D' }, { id: 'domall', label: 'Descompresión cripto' }, { id: 'dombtc', label: 'Dominancia BTC' }, { id: 'domusdt', label: 'Dominancia USDT' }, { id: 'ethbtc', label: 'ETH/BTC' }],
  altcoins: [{ id: 'othersbtc', label: 'OTHERS/BTC' }, { id: 'altfever', label: 'Euforia de altcoins' }, { id: 'ethvsalt', label: 'Valoración relativa ETH vs altcoins' }, { id: 'total2', label: 'TOTAL2 EMA200' }, { id: 'others', label: 'OTHERS EMA200' }],
};
// el numero en la tarjeta de "Indicadores de Mercado" (panorama de categorias) se calcula solo
// a partir de INDIC_GROUPS - asi nunca se vuelve a desactualizar cuando se agregue/quite un
// indicador (paso que se quedo olvidado varias veces seguidas al agregar uno nuevo a mano). No
// cuentan las tarjetas "guia" (son cards de navegacion/combinador, no un indicador real).
(function updateIndicCountBadge(){
  const el = document.getElementById('indicCountBadge');
  if(!el) return;
  const count = Object.values(INDIC_GROUPS).flat().filter(it => !it.id.endsWith('guia')).length;
  el.textContent = count + ' INDICADORES';
})();
const INDIC_ID_TO_GROUP = { whitepaper: 'bitcoin', bitcoinguia: 'bitcoin', ethereumguia: 'ethereum', tradingguia: 'trading', dominanciaguia: 'dominancia', altcoinsguia: 'altcoins', halving: 'bitcoin', btcmacro: 'bitcoin', pisomercado: 'bitcoin', rsimensual: 'bitcoin', ciclosoporte: 'bitcoin', rainbow: 'bitcoin', picycle: 'bitcoin', ma4y: 'bitcoin', ema200: 'bitcoin', treasuries: 'bitcoin', govtreasuries: 'bitcoin', btcxau: 'bitcoin', btcaapl: 'bitcoin', btcreturns: 'bitcoin', sthmvrv: 'bitcoin', treascb: 'bitcoin', epochpl: 'bitcoin', ethlogreg: 'ethereum', ethvwap: 'ethereum', ethpmi: 'ethereum', ethreturns: 'ethereum', cbpremium: 'trading', longshort: 'trading', optionsoi: 'trading', fng: 'sentimiento', btctrends: 'sentimiento', cryptobubbles: 'sentimiento', domratio: 'dominancia', domall: 'dominancia', dombtc: 'dominancia', domusdt: 'dominancia', ethbtc: 'dominancia', othersbtc: 'altcoins', altfever: 'altcoins', ethvsalt: 'altcoins', total2: 'altcoins', others: 'altcoins', macroguia: 'macro', dxy: 'macro', pmius: 'macro', payrolls: 'macro', unrate: 'macro', icsa: 'macro', cpi: 'macro', cpiyoy: 'macro', pce: 'macro', ppi: 'macro', fedfundsrate: 'macro', m2supply: 'macro', vixindex: 'macro', netliquidity: 'macro', gdpgrowth: 'macro', fedbalance: 'macro', econcalendar: 'macro' };

/* ========= RUTEO CON URLs REALES (/indicadores/<slug>, /herramientas/<categoria>/<tool>) =========
   El slug de cada indicador sale de su label (INDIC_GROUPS) en vez de una lista aparte a mano —
   así nunca se puede desincronizar del nombre real. Todo lo demás (categorías, herramientas)
   reusa los ids que YA existen en el HTML (data-category, data-tool), tampoco hay nada nuevo
   que mantener sincronizado a mano. */
function slugify(str){
  return str.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const INDIC_SLUG_TO_ID = {}, INDIC_ID_TO_SLUG = {};
Object.values(INDIC_GROUPS).flat().forEach(it => {
  const slug = slugify(it.label);
  INDIC_SLUG_TO_ID[slug] = it.id;
  INDIC_ID_TO_SLUG[it.id] = slug;
});
function routePathForCategory(cat){ return cat === 'indicadores' ? '/indicadores' : '/herramientas/' + cat; }
function routePathForIndicator(id){
  if(id === 'guia' || id === 'predicciones') return '/indicadores/' + id;
  return '/indicadores/' + (INDIC_ID_TO_SLUG[id] || id);
}
// ---- paginas propias (dic-2026): ademas de la pagina completa (index.html), algunas rutas tienen
// su PROPIA pagina liviana, generada por scripts/build_pages.py (ej. /herramientas/trading/
// calculadora/index.html), que solo trae el HTML y los modulos de su herramienta. Esa pagina
// declara window.SKC_PAGE = { tools:[...], categories:[...], indicadores:bool }. Cualquier
// navegacion hacia algo que NO esta en ella se convierte en una carga de pagina real hacia su
// URL (la del sitio completo si esa ruta todavia no tiene pagina propia - GitHub la sirve via
// 404.html). En la pagina completa SKC_PAGE no existe y nada de esto hace nada.
function skcPageHas(kind, key){
  const pg = window.SKC_PAGE;
  if(!pg) return true;
  if(kind === 'indicadores') return !!pg.indicadores;
  return (pg[kind] || []).indexOf(key) !== -1;
}
function skcGoTo(path){ window.location.assign(path); }
if(window.SKC_PAGE){
  // fase de captura: corre ANTES que los listeners propios de cada tarjeta/boton
  document.addEventListener('click', (e) => {
    const t = e.target;
    if(!t || !t.closest || t.closest('.fav-star, .gloss-fav-star')) return;
    let dest = null;
    const indic = t.closest('[data-indic-jump]');
    const toolEl = t.closest('[data-tool]');
    const catEl = t.closest('[data-cat-home], [data-sb-open-category], .cat-overview-card[data-category]');
    if(indic && !skcPageHas('indicadores')) dest = routePathForIndicator(indic.dataset.indicJump);
    else if(toolEl && !toolEl.classList.contains('modal-overlay') && TOOL_CATEGORY[toolEl.dataset.tool] && !skcPageHas('tools', toolEl.dataset.tool)){
      dest = routePathForCategory(TOOL_CATEGORY[toolEl.dataset.tool]) + '/' + toolEl.dataset.tool;
    } else if(catEl){
      const cat = catEl.dataset.catHome || catEl.dataset.sbOpenCategory || catEl.dataset.category;
      if(cat && !skcPageHas(cat === 'indicadores' ? 'indicadores' : 'categories', cat)) dest = routePathForCategory(cat);
    }
    if(dest){ e.preventDefault(); e.stopImmediatePropagation(); skcGoTo(dest); }
  }, true);
}
function safeText(el){ return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
function setPageTitle(text){ document.title = text ? text + ' – SkillCash Tools' : 'SkillCash Tools – Herramientas'; }
// pushState/replaceState con una ruta distinta a la actual solo lo permiten los navegadores en
// origenes http(s) reales — en contextos restringidos (ej. abrir el archivo directo desde el
// disco) tiran un SecurityError. Con este wrapper, si eso llega a pasar, la navegación (mostrar/
// ocultar lo que corresponda) sigue funcionando igual — solo la URL de la barra de direcciones no
// se actualiza, en vez de que toda la página se rompa
function pushRoute(state, path){ if(suppressRouteWrites) return; try{ history.pushState(state, '', path); } catch(err){ /* ver comentario de arriba */ } }
function replaceRoute(state, path){ if(suppressRouteWrites) return; try{ history.replaceState(state, '', path); } catch(err){ /* ver comentario de arriba */ } }
// listas de etiquetas legibles para el <title> de cada vista — se arman solas a partir del HTML
// que ya existe (el mismo texto que el usuario ya ve en cada tarjeta), no hay que escribirlas
// de nuevo a mano ni mantenerlas sincronizadas
const CATEGORY_LABELS = {};
document.querySelectorAll('.cat-overview-card[data-category]').forEach(card => {
  CATEGORY_LABELS[card.dataset.category] = safeText(card.querySelector('.cat-overview-title'));
});
// "eventos-*" no tienen cajita en la cuadrícula de Tus Herramientas (Juan pidió sacarlas del
// home, no agregarles una 8va/9va/10ma cajita) - se asigna el título a mano para que
// setPageTitle() no quede en "undefined" al entrar a estas categorías.
CATEGORY_LABELS['eventos-youtube'] = 'Conferencias en Vivo';
CATEGORY_LABELS['eventos-calendario'] = 'Calendario Económico';
CATEGORY_LABELS['eventos-noticias'] = 'Noticias';
CATEGORY_LABELS['guias'] = 'Guías';
CATEGORY_LABELS['progreso'] = 'Tu Rango';
CATEGORY_LABELS['portadas'] = 'Portadas de The Economist';
CATEGORY_LABELS['partners'] = 'Aliados';
CATEGORY_LABELS['campanas'] = 'Campañas activas';
const TOOL_LABELS = {};
document.querySelectorAll('.tool-card[data-tool] h3').forEach(h3 => {
  TOOL_LABELS[h3.closest('.tool-card').dataset.tool] = safeText(h3);
});
TOOL_LABELS['glosario'] = 'Glosario Cripto';
TOOL_LABELS['mistakes'] = 'Errores Comunes';
TOOL_LABELS['manual'] = 'Manual del Depredador';
const INDIC_LABELS = { guia: 'Guía', predicciones: 'Predicciones' };
Object.values(INDIC_GROUPS).flat().forEach(it => { INDIC_LABELS[it.id] = it.label; });
// nombre completo de cada ticker, para que el buscador entienda tanto "SOL" como "Solana" —
// si algún día se agrega una moneda que no esté aquí, simplemente no tiene nombre largo propio
// y el buscador sigue funcionando solo con el ticker (fallback más abajo)
const PRED_COIN_NAMES = {
  BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', XRP: 'Ripple',
  NEAR: 'Near Protocol', RENDER: 'Render', DOGE: 'Dogecoin', LINK: 'Chainlink',
};
// la lista de monedas del buscador se arma sola a partir de las monedas que ya tienen algún
// boleto en la página — nunca hay que tocar esto a mano al agregar una predicción nueva
const predCoinSearchInput = document.getElementById('predCoinSearchInput');
if(predCoinSearchInput){
  const predCoins = [...new Set([...document.querySelectorAll('.pred-ticket')].map(t => t.dataset.coin))].sort();
  // una sola sugerencia por moneda ("SOL - Solana"), no una repetida por el ticker y otra por el
  // nombre — pero buscar "sol" o "solana" por separado debe encontrarla igual (ver más abajo)
  document.getElementById('predCoinDatalist').innerHTML = predCoins.map(c => {
    const full = PRED_COIN_NAMES[c];
    return `<option value="${c}${full ? ' - ' + full : ''}">`;
  }).join('');
  predCoinSearchInput.addEventListener('input', () => {
    const q = predCoinSearchInput.value.trim().toUpperCase();
    document.querySelectorAll('.pred-ticket').forEach(t => {
      const coin = t.dataset.coin;
      const full = (PRED_COIN_NAMES[coin] || '').toUpperCase();
      // startsWith cubre mientras se escribe letra por letra ("sol", "sola"...); includes cubre
      // cuando ya se eligió la sugerencia completa "SOL - Solana" del desplegable
      const match = !q || coin.startsWith(q) || full.startsWith(q) || q.includes(coin) || (full && q.includes(full));
      t.style.display = match ? '' : 'none';
    });
  });
}
// auto-refresco: solo el gráfico que está abierto en este momento tiene un temporizador activo —
// cambiar a cualquier otra herramienta lo cancela. Cada vez que se (re)abre Coinbase Premium,
// o se cambia su temporalidad, el temporizador se reinicia para que dispare cada vez
// que pase esa misma duración (ej. cada 15 min si la temporalidad activa es "15m")
let indicAutoRefreshTimer = null;
function stopIndicAutoRefresh(){
  if(indicAutoRefreshTimer){ clearInterval(indicAutoRefreshTimer); indicAutoRefreshTimer = null; }
}
function startIndicAutoRefresh(fn, intervalMs){
  stopIndicAutoRefresh();
  indicAutoRefreshTimer = setInterval(fn, intervalMs);
}
function showIndicPanel(id){
  document.querySelectorAll('#indicPanels .indic-panel').forEach(p => {
    p.style.display = p.dataset.indic === id ? 'block' : 'none';
  });
  setCatLabelToolOpen(id !== 'guia');
  if(id === 'cbpremium') startIndicAutoRefresh(() => loadCoinbasePremium(true), CBP_TF[cbpActiveTf].ms);
  else if(id === 'longshort') startIndicAutoRefresh(() => { loadLongShort(true); loadLsVolume(); }, LS_TF[lsActiveTf].ms);
  else stopIndicAutoRefresh();
}
function renderIndicSubtabs(group){
  if(group === 'guia' || group === 'predicciones'){
    const wrap = document.getElementById('indicSubTabs');
    if(wrap) wrap.innerHTML = '';
    // se reconstruye desde cero cada vez que se vuelve a esta pestaña, para que las tarjetas
    // que se hayan quedado abiertas (ver chevron en renderIndicIndexList) arranquen cerradas
    // otra vez - pedido de Juan ("si le doy atrás y vuelvo, ya están todos contraídos")
    if(group === 'guia' && typeof renderIndicIndexList === 'function') renderIndicIndexList();
    showIndicPanel(group);
    return;
  }
  const items = INDIC_GROUPS[group] || [];
  const wrap = document.getElementById('indicSubTabs');
  if(!wrap) return;
  if(items.length === 0){
    wrap.innerHTML = '';
    showIndicPanel('empty');
    return;
  }
  wrap.innerHTML = items.map((it, i) =>
    '<button type="button" class="indic-subtab' + (i === 0 ? ' active' : '') + '" data-indic="' + it.id + '">' + it.label + '</button>'
  ).join('');
  wrap.querySelectorAll('.indic-subtab').forEach(btn => {
    btn.addEventListener('click', () => {
      wrap.querySelectorAll('.indic-subtab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showIndicPanel(btn.dataset.indic);
      if(btn.dataset.indic === 'cbpremium') ensureCbpLoaded();
      if(btn.dataset.indic === 'halving') ensureHalvingLoaded();
      if(btn.dataset.indic === 'rainbow') ensureRainbowLoaded();
      if(btn.dataset.indic === 'ethlogreg') ensureEthLogRegLoaded();
      if(btn.dataset.indic === 'ethvwap') ensureEthVwapLoaded();
      if(btn.dataset.indic === 'total2') ensureTotal2Loaded();
      if(btn.dataset.indic === 'others') ensureOthersLoaded();
      if(btn.dataset.indic === 'picycle') ensurePicycleLoaded();
      if(btn.dataset.indic === 'ma4y') ensureMa4yLoaded();
      if(btn.dataset.indic === 'pisomercado') ensureMfloorLoaded();
      if(btn.dataset.indic === 'ema200') ensureEma200Loaded();
      if(btn.dataset.indic === 'ciclosoporte') ensureCicloSoporteLoaded();
      if(btn.dataset.indic === 'rsimensual') ensureRsiLoaded();
      if(btn.dataset.indic === 'treasuries') ensureTreasuriesLoaded();
      if(btn.dataset.indic === 'govtreasuries') ensureGovTreasuriesLoaded();
      if(btn.dataset.indic === 'btcxau') ensureBtcXauLoaded();
      if(btn.dataset.indic === 'btcaapl') ensureBtcAaplLoaded();
      if(btn.dataset.indic === 'btcreturns') ensureBtcReturnsLoaded();
      if(btn.dataset.indic === 'sthmvrv') ensureSthMvrvLoaded();
      if(btn.dataset.indic === 'epochpl') ensureEpochPlLoaded();
      if(btn.dataset.indic === 'ethreturns') ensureEthReturnsLoaded();
      if(btn.dataset.indic === 'longshort') ensureLongShortLoaded();
      if(btn.dataset.indic === 'optionsoi') ensureOptionsOiLoaded();
      if(btn.dataset.indic === 'econcalendar') { if(typeof mountEconCalendar === 'function') mountEconCalendar(); }
      if(btn.dataset.indic === 'domratio') ensureDomRatioLoaded();
      if(btn.dataset.indic === 'domall') ensureDomAllLoaded();
      if(btn.dataset.indic === 'dombtc') ensureDomBtcLoaded();
      if(btn.dataset.indic === 'domusdt') ensureDomUsdtLoaded();
      if(btn.dataset.indic === 'othersbtc') ensureOthersBtcLoaded();
      if(btn.dataset.indic === 'ethpmi') ensureEthPmiLoaded();
      if(btn.dataset.indic === 'btcmacro') ensureBtcMacroLoaded();
      if(btn.dataset.indic === 'btctrends') ensureBtcTrendsLoaded();
      if(btn.dataset.indic === 'ethbtc') ensureEthBtcLoaded();
      if(btn.dataset.indic === 'altfever') ensureAltFeverLoaded();
      if(btn.dataset.indic === 'ethvsalt') ensureEthVsAltLoaded();
      if(MACRO_CHART_IDS.includes(btn.dataset.indic)) ensureMacroChartLoaded(btn.dataset.indic);
      if(ALL_GUIA_IDS.includes(btn.dataset.indic)) ensureGroupGuiaLoaded(btn.dataset.indic);
    });
  });
  showIndicPanel(items[0].id);
}
// a qué grupo de indicadores "pertenece" la última entrada de historial que se dejó — se usa para
// decidir si hace falta apilar un nivel nuevo (atrás -> guía del grupo) o si basta con reemplazar
// el de arriba (seguimos navegando dentro del mismo grupo, sin apilar uno por cada indicador)
let currentIndicGroup = null;
function jumpToIndicator(id){
  if(!skcPageHas('indicadores')){ skcGoTo(routePathForIndicator(id)); return; }
  if(!skcNeedIndic(() => jumpToIndicator(id))) return;
  // entrar a un indicador siempre debe verse desde arriba — sin esto, un click hecho desde la
  // Guía (que es una página larga) o desde Favoritos hereda el scroll que traía esa página y
  // puede aterrizar a mitad del panel nuevo (más corto), mostrando solo las tarjetas/disclaimer
  // del final en vez del título y el gráfico
  if(!suppressInitialScroll) categoryDetailView.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const standalone = id === 'guia' || id === 'predicciones';
  const group = standalone ? id : (INDIC_ID_TO_GROUP[id] || 'guia');
  if(indicGroupTabs){
    indicGroupTabs.querySelectorAll('.indic-tab').forEach(b => b.classList.toggle('active', b.dataset.group === group));
  }
  renderIndicSubtabs(group);
  if(!standalone){
    showIndicPanel(id);
    if(id === 'fng') ensureFngLoaded();
    if(id === 'cbpremium') ensureCbpLoaded();
    if(id === 'halving') ensureHalvingLoaded();
    if(id === 'rainbow') ensureRainbowLoaded();
    if(id === 'ethlogreg') ensureEthLogRegLoaded();
    if(id === 'ethvwap') ensureEthVwapLoaded();
    if(id === 'total2') ensureTotal2Loaded();
    if(id === 'others') ensureOthersLoaded();
    if(id === 'picycle') ensurePicycleLoaded();
    if(id === 'ma4y') ensureMa4yLoaded();
    if(id === 'pisomercado') ensureMfloorLoaded();
    if(id === 'ema200') ensureEma200Loaded();
    if(id === 'ciclosoporte') ensureCicloSoporteLoaded();
    if(id === 'rsimensual') ensureRsiLoaded();
    if(id === 'treasuries') ensureTreasuriesLoaded();
    if(id === 'govtreasuries') ensureGovTreasuriesLoaded();
    if(id === 'btcxau') ensureBtcXauLoaded();
    if(id === 'btcaapl') ensureBtcAaplLoaded();
    if(id === 'btcreturns') ensureBtcReturnsLoaded();
    if(id === 'sthmvrv') ensureSthMvrvLoaded();
    if(id === 'epochpl') ensureEpochPlLoaded();
    if(id === 'ethreturns') ensureEthReturnsLoaded();
    if(id === 'longshort') ensureLongShortLoaded();
    if(id === 'optionsoi') ensureOptionsOiLoaded();
    if(id === 'econcalendar') { if(typeof mountEconCalendar === 'function') mountEconCalendar(); }
    if(id === 'domratio') ensureDomRatioLoaded();
    if(id === 'domall') ensureDomAllLoaded();
    if(id === 'dombtc') ensureDomBtcLoaded();
    if(id === 'domusdt') ensureDomUsdtLoaded();
    if(id === 'othersbtc') ensureOthersBtcLoaded();
    if(id === 'ethbtc') ensureEthBtcLoaded();
    if(id === 'ethpmi') ensureEthPmiLoaded();
    if(id === 'btcmacro') ensureBtcMacroLoaded();
    if(id === 'btctrends') ensureBtcTrendsLoaded();
    if(id === 'altfever') ensureAltFeverLoaded();
    if(id === 'ethvsalt') ensureEthVsAltLoaded();
    if(MACRO_CHART_IDS.includes(id)) ensureMacroChartLoaded(id);
    if(ALL_GUIA_IDS.includes(id)) ensureGroupGuiaLoaded(id);
    const wrap = document.getElementById('indicSubTabs');
    if(wrap) wrap.querySelectorAll('.indic-subtab').forEach(b => b.classList.toggle('active', b.dataset.indic === id));
  }
  document.querySelectorAll('.cat-pill[data-indic-jump]').forEach(pill => {
    const active = pill.dataset.indicJump === id;
    pill.classList.toggle('active', active);
    if(active) pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
  document.querySelectorAll('.sb-item[data-indic-jump]').forEach(item => {
    const active = item.dataset.indicJump === id;
    item.classList.toggle('active', active);
    // sin esto, el ítem queda marcado "activo" pero fuera de vista si la barra lateral no tiene
    // scroll hasta ahí (ej. al entrar directo a un indicador que vive más abajo en la lista, como
    // los de Macro) - el usuario ve la barra igual que al cargar la página, sin pista de qué
    // está seleccionado
    if(active){
      expandContainingGroups(item);
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  // "atrás" sigue una jerarquía de 2 niveles cuando el grupo tiene su propia guía: indicador
  // actual -> guía de ese grupo -> menú principal. Si el grupo no tiene guía (Sentimiento, que
  // solo tiene un indicador; Minería/On-Chain, que no tienen ninguno), se mantiene el
  // comportamiento de siempre: reemplaza nada más, atrás va directo al menú principal
  const groupGuiaId = GUIA_GROUP_ID[group];
  const isGuiaLanding = standalone || id === groupGuiaId;
  if(!groupGuiaId || isGuiaLanding){
    replaceRoute(history.state, routePathForIndicator(id));
    currentIndicGroup = group;
  } else if(currentIndicGroup !== group){
    // venimos de otro grupo (o es la primera vez) - la guía de este grupo queda como "piso"
    // (reemplazando el nivel de arriba) y el indicador real se apila ENCIMA, para que un solo
    // "atrás" caiga justo en esa guía. NOTA: si ya se había apilado un nivel por un grupo
    // ANTERIOR (ej. se entró a un indicador de Macro y, sin volver al menú, se salta directo a
    // uno de Bitcoin desde el buscador), este "push" agrega un nivel mas sin limpiar el de abajo
    // - "atrás" en ese caso pasa primero por la guía del grupo viejo antes de llegar al menú. Un
    // caso raro y acotado (no crece sin límite), se deja así para no arriesgar la condición de
    // carrera de reemplazar un nivel intermedio con history.back() + pushState en el mismo tick
    replaceRoute(history.state, routePathForIndicator(groupGuiaId));
    pushRoute({ skillcashDepth: 'indicator' }, routePathForIndicator(id));
    currentIndicGroup = group;
  } else {
    // seguimos dentro del mismo grupo, solo cambiando de indicador - se reemplaza el nivel de
    // arriba nada más, no se apila uno nuevo por cada indicador que se visita
    replaceRoute(history.state, routePathForIndicator(id));
  }
  setPageTitle(INDIC_LABELS[id]);
}
const indicGroupTabs = document.getElementById('indicGroupTabs');
if(indicGroupTabs){
  indicGroupTabs.querySelectorAll('.indic-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      indicGroupTabs.querySelectorAll('.indic-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderIndicSubtabs(btn.dataset.group);
    });
  });
}
const indicMobileNav = document.getElementById('indicMobileNav');
if(indicMobileNav){
  indicMobileNav.querySelectorAll('[data-indic-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      jumpToIndicator(btn.dataset.indicJump);
      document.getElementById('sidebar').classList.remove('mobile-open');
      document.getElementById('sbBackdrop').classList.remove('show');
    });
  });
  document.getElementById('indicMobileBackBtn').addEventListener('click', () => {
    // Juan (dic-2026): dentro de Sonar de Mercado el menu solo mostraba los indicadores y no habia
    // forma de ver Mi Arrecife, Zona de Caza, etc. sin salir. Este boton ("Menú principal") ahora
    // solo devuelve el menu completo (con Sonar desplegado), sin sacarte del indicador que ves.
    setIndicMobileMode(false);
    filterSidebarNav('indicadores');
  });
}

function applyIconSet(){
  document.querySelectorAll('.sb-item-icon').forEach(el => {
    const wrapper = el.closest('[data-tool]');
    const tool = wrapper ? wrapper.dataset.tool : null;
    if(tool && TOOL_ICONS[tool]){
      el.innerHTML = svgIcon(TOOL_ICONS[tool], 15);
    }
  });
  document.querySelectorAll('.tool-cat-label').forEach(el => {
    if(el.dataset.iconified) return;
    for(const key in CATEGORY_ICONS){
      if(el.textContent.includes(key)){
        const label = el.textContent.replace(/^\S+\s*/, '').trim();
        const entry = CATEGORY_ICONS[key];
        el.innerHTML = '<span class="cat-icon" style="color:' + entry.color + '">' + svgIcon(entry.svg, 14) + '</span><span>' + label + '</span>';
        el.dataset.iconified = '1';
        break;
      }
    }
  });
}
applyIconSet();

/* ---- utilidad: números que "cuentan" hacia su valor en vez de saltar de golpe ---- */
// antes esta función animaba el número de 0 hasta el valor final (contador subiendo); ahora
// simplemente muestra el valor final de una vez, sin animación
function animateNumber(el, to, opts){
  opts = opts || {};
  const decimals = opts.decimals != null ? opts.decimals : 0;
  const prefix = opts.prefix || '';
  const suffix = opts.suffix || '';
  const formatted = to.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  el.textContent = prefix + formatted + suffix;
}

const footerYearEl = document.getElementById('footerYear');
if(footerYearEl) footerYearEl.textContent = new Date().getFullYear();

/* ========= SIDEBAR ========= */
const sidebar = document.getElementById('sidebar');
const sbToggle = document.getElementById('sbToggle');
const sbBackdrop = document.getElementById('sbBackdrop');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

// al cargar la página se arranca en el home (sin categoría activa), pero nadie llama
// showCategoryOverview() para "entrar" ahí - ya se está ahí de entrada - así que filterSidebarNav
// nunca corría en el arranque y cada .sb-cat-label se quedaba en su estado por defecto del HTML
// (expandido, sin la clase "collapsed"). Resultado: la primera vez que se abría el menú
// (sobre todo en celular, donde hasta ahora era la única forma de verlo) aparecían TODAS las
// herramientas desplegadas de una - justo lo que Juan pidió que nunca pasara ("las herramientas
// y todo tienen que estar contraído" al abrir la página)
filterSidebarNav(null);

sbToggle.addEventListener('click', () => {
  if(window.innerWidth <= 860){
    sidebar.classList.remove('mobile-open');
    sbBackdrop.classList.remove('show');
  } else {
    sidebar.classList.toggle('collapsed');
  }
});
mobileMenuBtn.addEventListener('click', () => {
  if(window.innerWidth <= 860){
    // sin esto el sidebar se abre con la clase "collapsed" todavía puesta (es la clase por
    // defecto del <aside> en el HTML, pensada para el modo ícono-only de escritorio) y, como el
    // bloque @media(max-width:860px) no neutraliza TODos sus selectores, el buscador
    // (.sb-search-wrap), el botón de inicio, el de "expandir/contraer todo" y el texto de cada
    // categoría (.sb-cat-label, opacity:0) se quedaban invisibles aunque el menú sí se abriera -
    // bug reportado por Juan ("no aparece el botón de inicio, ni el de expandir...")
    sidebar.classList.remove('collapsed');
    sidebar.classList.add('mobile-open');
    sbBackdrop.classList.add('show');
  } else {
    // en escritorio este mismo botoncito (visible solo cuando el menu esta cerrado, ver CSS de
    // .topbar-brand) abre el sidebar quitandole "collapsed" - el ancho es parte de
    // .app{display:flex}, asi que .main se achica solo para hacerle espacio, sea cual sea la
    // pagina que este abierta en ese momento
    sidebar.classList.remove('collapsed');
  }
  // el sidebar tiene su propio scroll interno (overflow-y:auto) que queda pegado donde se dejó
  // la última vez (ej. al marcar un indicador como activo, más abajo en la lista) - sin esto el
  // menú se abre ya desplazado en vez de mostrar el inicio
  sidebar.scrollTop = 0;
});
sbBackdrop.addEventListener('click', () => {
  sidebar.classList.remove('mobile-open');
  sbBackdrop.classList.remove('show');
});

/* ========= MODAL (genérico, soporta varios modales) ========= */
let lastFocusedEl = null;
let activeModalPanel = null;

function getFocusable(container){
  return Array.from(container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
    .filter(el => !el.disabled && el.offsetParent !== null);
}
let closingFromPopstate = false;
let suppressNextPopstate = false;
// el título de categoría en el sidebar ("Indicadores de Mercado", "Portafolio", etc.) se pinta de
// rojo de marca solo mientras hay una herramienta puntual abierta — no en el panorama/grid de esa
// categoría. Solo una etiqueta está visible a la vez (el sidebar ya filtra por categoría activa),
// así que basta con alternar la clase en todas.
function setCatLabelToolOpen(open){
  document.querySelectorAll('.sb-cat-label').forEach(el => el.classList.toggle('tool-open', open));
  const indicTitle = document.getElementById('indicNavTitle');
  if(indicTitle) indicTitle.classList.toggle('tool-open', open);
}
const toolDetailSlot = document.getElementById('toolDetailSlot');
const TOOL_CATEGORY = {};
document.querySelectorAll('.tool-section[data-category] .tool-card[data-tool]').forEach(card => {
  TOOL_CATEGORY[card.dataset.tool] = card.closest('.tool-section').dataset.category;
});
// en las paginas propias no existen las tarjetas de las demas categorias: ahi la categoria sale del grupo del menu lateral
// (sin esto, tocar en el menu una herramienta de otra categoria no hacia nada; 22-dic-2026)
let sbGrupo = '';
document.querySelectorAll('.sidebar .sb-cat-label[data-category], .sidebar .sb-item[data-tool]').forEach(el => {
  if(!el.dataset.tool) sbGrupo = el.dataset.category;
  else if(sbGrupo && !TOOL_CATEGORY[el.dataset.tool]) TOOL_CATEGORY[el.dataset.tool] = sbGrupo;
});
// Glosario/Errores comunes/Manual: Juan pidió (22-nov-2026) que dejen de abrir como "pantalla
// emergente" encima de todo y abran "directo como las herramientas" - no tienen un .tool-card
// real adentro de ningún .tool-section (por eso el escaneo de arriba no los agarra solo), así
// que se registran a mano apuntando a 'guias' para que openModalGeneric los trate exactamente
// igual que a cualquier otra herramienta (en línea, dentro de toolDetailSlot, con su propia
// URL/botón atrás) en vez de caer en el otro else (overlay.classList.add('open')).
TOOL_CATEGORY['glosario'] = 'guias';
TOOL_CATEGORY['mistakes'] = 'guias';
TOOL_CATEGORY['manual'] = 'guias';
/* ---- cierra y repone en su sitio cualquier herramienta que haya quedado abierta en línea, sin importar de qué categoría era — se llama siempre antes de cambiar de vista para que nunca quede una "pegada" ---- */
function closeAnyOpenToolInline(){
  const wrap = toolDetailSlot.querySelector('.tool-detail-card');
  if(!wrap) return;
  const overlay = wrap.querySelector('.modal-overlay');
  if(overlay){
    overlay.classList.remove('inline-mode');
    document.body.appendChild(overlay);
    if(activeModalPanel && activeModalPanel.closest('.modal-overlay') === overlay){
      activeModalPanel = null;
    }
  }
  const prevCategory = wrap.dataset.category;
  wrap.remove();
  toolDetailSlot.style.display = 'none';
  setCatLabelToolOpen(false);
  const prevSectionEl = document.querySelector('.tool-section[data-category="' + prevCategory + '"]');
  const grid = prevSectionEl ? prevSectionEl.querySelector('.tool-grid, .indic-guide-grid') : null;
  if(grid) grid.style.display = '';
  // 'guias' no tiene .tool-grid - su "panorama" es el índice de tarjetas (.indic-guide-grid,
  // ya cubierto arriba) + que cualquier guía que estuviera abierta (.guia-panel) se oculte, para
  // volver siempre al índice al cerrar Glosario/Errores comunes/Manual (o cualquier guía) en línea.
  if(prevSectionEl) prevSectionEl.querySelectorAll('.guia-panel').forEach(p => { p.style.display = 'none'; });
  const prevCatLabel = prevSectionEl ? prevSectionEl.querySelector('.tool-cat-label') : null;
  const prevIntroTitle = prevSectionEl ? prevSectionEl.querySelector('.section-intro-title') : null;
  const prevIntroText = prevSectionEl ? prevSectionEl.querySelector('.section-intro-text') : null;
  const prevSectionBanner = prevSectionEl ? prevSectionEl.querySelector('.tool-section-banner') : null;
  if(prevCatLabel) prevCatLabel.style.display = '';
  if(prevIntroTitle) prevIntroTitle.style.display = '';
  if(prevIntroText) prevIntroText.style.display = '';
  if(prevSectionBanner) prevSectionBanner.style.display = '';
  const prevHeroPlate = prevSectionEl ? prevSectionEl.querySelector('.cat-hero-plate') : null;
  if(prevHeroPlate) prevHeroPlate.style.display = '';
  document.querySelectorAll('.sb-item[data-tool]').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.cat-pill[data-tool]').forEach(pill => pill.classList.remove('active'));
  document.querySelectorAll('[data-cat-home]').forEach(item => {
    item.classList.toggle('active', item.dataset.catHome === prevCategory);
  });
}
function openModalGeneric(overlay, panel, focusTarget){
  lastFocusedEl = document.activeElement;
  activeModalPanel = panel;
  const category = TOOL_CATEGORY[overlay.dataset.tool];
  if(category){
    // si ya había otra herramienta abierta en línea (p.ej. la cambiaron desde el menú lateral sin cerrarla), se quita primero para que nunca queden dos apiladas
    const hadPreviousTool = !!toolDetailSlot.querySelector('.tool-detail-card');
    showCategoryDetail(category);
    const sectionEl = document.querySelector('.tool-section[data-category="' + category + '"]');
    const grid = sectionEl ? sectionEl.querySelector('.tool-grid, .indic-guide-grid') : null;
    if(grid) grid.style.display = 'none';
    if(sectionEl) sectionEl.querySelectorAll('.guia-panel').forEach(p => { p.style.display = 'none'; });
    // la bienvenida de la categoria ("Bienvenido a...", su etiqueta y su descripcion) es solo
    // para cuando se esta viendo la cuadricula de tarjetas - con una herramienta puntual abierta
    // no deberia seguir nada de eso ahi debajo
    const catLabel = sectionEl ? sectionEl.querySelector('.tool-cat-label') : null;
    const introTitle = sectionEl ? sectionEl.querySelector('.section-intro-title') : null;
    const introText = sectionEl ? sectionEl.querySelector('.section-intro-text') : null;
    // el banner grande de la categoria (.tool-section-banner, foto+titulo tipo "El Banco"/"Zona
    // de Caza") se quedaba sin ocultar aqui (bug viejo, de antes de esta sesion - Juan lo reporto
    // 28-nov-2026: "la imagen del tiburon... aparece en la parte inferior" en todas las
    // categorias menos Sonar de Mercado, que no usa este mismo mecanismo) - mismo criterio que
    // catLabel/introTitle/introText: solo debe verse en la cuadricula de tarjetas, nunca con una
    // herramienta puntual abierta.
    const sectionBanner = sectionEl ? sectionEl.querySelector('.tool-section-banner') : null;
    if(catLabel) catLabel.style.display = 'none';
    if(introTitle) introTitle.style.display = 'none';
    if(introText) introText.style.display = 'none';
    if(sectionBanner) sectionBanner.style.display = 'none';
    // el vidrio con remaches que envuelve titulo+bienvenida (30-nov-2026) se oculta junto con ellos
    const heroPlate = sectionEl ? sectionEl.querySelector('.cat-hero-plate') : null;
    if(heroPlate) heroPlate.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.className = 'tool-detail-card';
    wrap.dataset.category = category;
    wrap.appendChild(overlay);
    toolDetailSlot.appendChild(wrap);
    overlay.classList.add('inline-mode');
    toolDetailSlot.style.display = 'block';
    setCatLabelToolOpen(true);
    const toolPath = routePathForCategory(category) + '/' + overlay.dataset.tool;
    if(hadPreviousTool){
      replaceRoute({ skillcashModal: true }, toolPath);
    } else {
      pushRoute({ skillcashModal: true }, toolPath);
    }
    setPageTitle(TOOL_LABELS[overlay.dataset.tool]);
    if(!suppressInitialScroll) toolDetailSlot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { (focusTarget || panel.querySelector('.modal-close')).focus({ preventScroll: true }); }, 60);
  } else {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    history.pushState({ skillcashModal: true }, '', location.href);
    setTimeout(() => { (focusTarget || panel.querySelector('.modal-close')).focus(); }, 60);
  }
}
function closeModalGeneric(overlay){
  const category = TOOL_CATEGORY[overlay.dataset.tool];
  if(category){
    closeAnyOpenToolInline();
    setPageTitle(CATEGORY_LABELS[category]);
  } else {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  activeModalPanel = null;
  if(lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  if(!closingFromPopstate && history.state && history.state.skillcashModal){
    suppressNextPopstate = true;
    history.back();
  } else if(category && !closingFromPopstate){
    // no había una entrada "real" de la herramienta arriba (p.ej. se entró por un link directo a
    // la herramienta) — se deja la URL en la categoría igual, en vez de quedarse pegada
    replaceRoute({ skillcashDepth: 'category' }, routePathForCategory(category));
  }
}
/* ---- botones "← Volver"/"Volver al menú" (catBackBtn, sbBackToMenu, indicMobileBackBtn): un
   solo paso atrás, nunca directo al menú principal saltándose la herramienta abierta — si hay
   una herramienta abierta en línea dentro de la categoría actual, el primer "atrás" solo la
   cierra (vuelve a la cuadrícula de esa categoría); recién el siguiente "atrás" sale a categorías.
   Bug reportado por Juan: estos botones mandaban siempre al menú principal sin respetar eso. ---- */
function goBackOneStep(){
  const openToolWrap = toolDetailSlot.querySelector('.tool-detail-card');
  const openToolOverlay = openToolWrap ? openToolWrap.querySelector('.modal-overlay') : null;
  if(openToolOverlay){
    closeModalGeneric(openToolOverlay);
  } else if(guaridaSube()){
    return;
  } else if(categoryDetailView.dataset.activeCategory === 'campanas' && categoryDetailView.style.display === 'block'){
    showCategoryDetail('partners'); // de las campañas se vuelve a Aliados
  } else {
    showCategoryOverview();
  }
}
// mientras esto es true, showCategoryDetail/jumpToIndicator/openModalGeneric no tocan el
// historial — se usa cuando YA estamos reaccionando a una navegación real (atrás/adelante del
// navegador, o el ruteo inicial), donde la URL ya está donde tiene que estar y no hay que
// apilar/reemplazar nada más
let suppressRouteWrites = false;
// (19-nov-2026) Juan: "algunas herramientas, cuando le doy F5, como que se van para abajo y me
// toca subir" - al recargar una URL profunda (ej. /herramientas/trading/calculadora o
// /indicadores/rsi), applyInitialRoute() arma esa vista haciendo lo mismo que un click normal
// del usuario (incluye un card.click() sintetico) - y ese mismo camino hace scrollIntoView hacia
// la herramienta/indicador, que tiene sentido cuando el usuario SI hace click (viene viendo la
// cuadricula de arriba, hay que bajarlo a lo que abrio) pero NO cuando es apenas la carga de la
// pagina (ya arranca en la herramienta correcta, no hace falta un scroll animado de por medio -
// eso era el salto que Juan reportaba). Esta bandera se prende solo durante
// applyInitialRoute() para que openModalGeneric()/jumpToIndicator() se salten su propio
// scrollIntoView ese momento puntual, sin tocar el comportamiento normal de click.
let suppressInitialScroll = false;
// arma la vista correspondiente a una ruta cualquiera — la usan tanto el arranque de la página
// (link directo/recarga) como el botón atrás/adelante del navegador, así ninguno de los dos
// tiene su propia copia de esta lógica
// journal.js (Bitácora), lightweight-charts+livechart.js (Gráfico en Vivo) y colmillos.js
// (Sharkoins) pesan 104/157+80/104 KB y antes se pedían con <script defer> en TODA visita a la
// página, aunque la mayoría de gente nunca entra a esas 3 vistas en una sesión dada - ahora se
// cargan bajo demanda, la primera vez que de verdad se necesitan (y se reusan después, sin
// volver a pedirlas)
var __loadedScripts = {};
function loadScriptOnce(src){
  if(__loadedScripts[src]) return __loadedScripts[src];
  __loadedScripts[src] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => { delete __loadedScripts[src]; reject(new Error('no se pudo cargar ' + src)); };
    document.head.appendChild(s);
  });
  return __loadedScripts[src];
}
// (dic-2026, velocidad) secciones "dormidas": Guias y la pagina de Sharkoins traen su HTML dentro
// de un <template data-lazy-section> - el navegador lo lee pero NO lo convierte en elementos
// reales (ni estilos ni nada) al cargar la pagina, que es donde se iba el tiempo en celulares.
// Esta funcion lo "despierta" (lo pasa a la pagina de verdad) la primera vez que hace falta:
// al abrir esa categoria (showCategoryDetail), antes de cargar colmillos.js, o solo un rato
// despues de cargar la pagina (ver mas abajo) como red de seguridad para cualquier otro codigo
// que lo busque. icons.js cambia los emojis del contenido nuevo solo (su MutationObserver).
function hydrateLazySection(sectionEl){
  if(!sectionEl) return;
  const tpl = sectionEl.querySelector(':scope > template[data-lazy-section]');
  if(!tpl) return;
  tpl.replaceWith(tpl.content);
  applyIconSet();
}
function hydrateAllLazySections(){
  document.querySelectorAll('template[data-lazy-section]').forEach(tpl => hydrateLazySection(tpl.parentElement));
}
window.addEventListener('load', () => {
  setTimeout(() => {
    if('requestIdleCallback' in window) requestIdleCallback(hydrateAllLazySections, { timeout: 3000 });
    else hydrateAllLazySections();
  }, 4000);
});
function ensureJournalLoaded(){ return loadScriptOnce('/assets/js/journal.js?v=bd22f2b4'); }
function ensureColmillosLoaded(){
  // colmillos.js busca sus botones/pestanas apenas carga - tienen que existir antes
  hydrateLazySection(document.getElementById('colmillosPageView'));
  // hero-progress.js va SIEMPRE antes: colmillos.js lo usa para el nivel del tiburon. Antes era un <script defer>
  // aparte y, entrando directo a /sharkoins, a veces llegaba tarde y la pagina no abria. Los ?v= los pone build_pages.py
  return loadScriptOnce('/assets/js/hero-progress.js?v=428c5f3f')
    .then(() => loadScriptOnce('/assets/js/colmillos.js?v=17629c87'));
}
function ensureLiveChartLoaded(){
  return loadScriptOnce('https://cdn.jsdelivr.net/npm/lightweight-charts@4.1.3/dist/lightweight-charts.standalone.production.js')
    .then(() => loadScriptOnce('/assets/js/livechart.js?v=6'));
}
// BUG real reportado por Juan tras el cambio de arriba: los botones "Bitácora de trading",
// "Gráfico en Vivo" y la píldora de Sharkoins dejaron de abrir nada. Causa: esos 3 archivos,
// cuando cargaban siempre con <script defer>, se encargaban ELLOS MISMOS de buscar sus propios
// botones ([data-open-journal], [data-open-livechart], #colmillosWalletBtn) y ponerles su
// addEventListener - al volverlos de carga bajo demanda, nadie dispara esa carga al hacer clic
// en esos botones (el archivo que debía reaccionar al clic es justo el que nunca se pidió) -
// ahora esos 3 listeners se registran aquí, bien temprano, y lo primero que hacen es pedir el
// archivo correspondiente antes de llamar a la función real
document.querySelectorAll('[data-open-journal]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  document.getElementById('sidebar').classList.remove('mobile-open');
  const bd = document.getElementById('sbBackdrop'); if(bd) bd.classList.remove('show');
  ensureJournalLoaded()
    .then(() => { if(typeof window.openJournalPage === 'function') window.openJournalPage(); })
    .catch(() => showWipToast('⚠️ No se pudo cargar la Bitácora, revisa tu conexión e intenta de nuevo.'));
}));
// dic-2026: la tarjeta "Gráfico Pro" de La Guarida abre el Gráfico Pro nuevo (página propia a
// pantalla completa, /herramientas/grafico-pro - código en assets/js/grafico-pro/). El "Gráfico en
// Vivo" viejo (livechart.js) sigue existiendo por su ruta, pero ya no se abre desde aquí.
document.querySelectorAll('[data-open-livechart]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/grafico-pro';
}));
// dic-2026: "Olfato del Cazador" (tarjeta 2 de La Guarida) = mapa del RSI de todo el mercado, pagina
// propia hecha a mano /herramientas/olfato (codigo en assets/js/olfato.js + assets/css/olfato.css).
document.querySelectorAll('[data-open-olfato]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/olfato';
}));
// dic-2026: "Barreras de Coral" (La Guarida, tiburon Toro; terminada desde el 28-dic-2026) = pagina propia /herramientas/barreras-de-coral
// (codigo en assets/js/barreras-coral/). Desde el 18-dic-2026 solo zonas (cualquier moneda y temporalidad). La pagina tiene su propio candado.
document.querySelectorAll('[data-open-barreras]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/barreras-de-coral';
}));
// dic-2026: "Brújula del Océano" (herramienta 4 de La Guarida) = pagina propia /herramientas/brujula-del-oceano
// (codigo en assets/js/brujula/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-brujula]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/brujula-del-oceano';
}));
// dic-2026: "Ojo del Depredador" (herramienta 7 de La Guarida) = pagina propia /herramientas/ojo-del-depredador
// (codigo en assets/js/ojo-depredador/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-ojo]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/ojo-del-depredador';
}));
// dic-2026: "Zonas de Carnada" (herramienta 11 de La Guarida) = pagina propia /herramientas/zonas-de-carnada
// (codigo en assets/js/carnada/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-carnada]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/zonas-de-carnada';
}));
// dic-2026: "VMC" (herramienta 9 de La Guarida) = probador de estrategias, pagina propia /herramientas/vmc
// (codigo en assets/js/vmc/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-vmc]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/vmc';
}));
// dic-2026: "Matrix" (herramienta 10 de La Guarida) = indicador con planes de operacion + probador, pagina propia
// /herramientas/matrix (codigo en assets/js/matrix/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-matrix]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/matrix';
}));
// 23-dic-2026: "Cruce de Aroon en oro" (Laboratorio, caja Historial de pruebas) = estrategia que NO funciono, pagina propia /herramientas/cruce-aroon-oro
// (codigo en assets/js/oro/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-oro]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/cruce-aroon-oro';
}));
// 23-dic-2026: "Lectura del Mercado" (tarjeta 2, Tigre) = pagina propia /herramientas/lectura-del-mercado
// (codigo en assets/js/lectura/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-lectura]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/lectura-del-mercado';
}));
// 23-dic-2026: "Trampas del Océano" (Laboratorio, caja Indicadores) = pagina propia /herramientas/trampas-del-oceano
// (codigo en assets/js/trampas/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-trampas]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/trampas-del-oceano';
}));
// dic-2026: "Marea de Liquidaciones" (herramienta 12 de La Guarida) = pagina propia /herramientas/marea-de-liquidaciones
// (codigo en assets/js/marea/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-marea]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/marea-de-liquidaciones';
}));
// 21-dic-2026: "Laboratorio Submarino" (herramienta 6 de La Guarida) = prueba de los 3 mapas de liquidez hasta fin de año,
// pagina propia /herramientas/laboratorio-submarino (assets/js/laboratorio/). Tiene su propio candado.
document.querySelectorAll('[data-open-lab]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/laboratorio-submarino';
}));
// 21-dic-2026: "Panel de La Guarida" = resumen de toda La Guarida en una pantalla, pagina propia /herramientas/panel-guarida
// (assets/js/panel-guarida/). Tiene su propio candado.
document.querySelectorAll('[data-open-panel-guarida]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/panel-guarida';
}));
// dic-2026: "Corrientes Cruzadas" (herramienta 13 de La Guarida) = mapa combinado, pagina propia /herramientas/corrientes-cruzadas
// (usa assets/js/marea/ con data-mapa="mix"). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-corrientes]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/corrientes-cruzadas';
}));
// 23-dic-2026: "Rango Esperado" (Laboratorio, caja Indicadores) = pagina propia /herramientas/rango-esperado
// (codigo en assets/js/rango/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-rango]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/rango-esperado';
}));
// 25-dic-2026: "Estela del Tiburón" (Laboratorio, caja Indicadores) = pagina propia /herramientas/estela-del-tiburon
// (codigo en assets/js/estela/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-estela]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/estela-del-tiburon';
}));
// 26-dic-2026: "Comparación de indicadores" (Laboratorio, caja Indicadores, ★) = pagina propia /herramientas/comparacion-de-indicadores
// (codigo en assets/js/comparacion/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-comparacion]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/comparacion-de-indicadores';
}));
// 21-dic-2026: "Ecosonda de Liquidez" (herramienta 14 de La Guarida) = pagina propia /herramientas/ecosonda-de-liquidez
// (codigo en assets/js/ecosonda/). La pagina tiene su propio candado por si alguien entra con el link.
document.querySelectorAll('[data-open-ecosonda]').forEach(btn => btn.addEventListener('click', async () => {
  if(!(await guaridaToolAllowed())) return;
  location.href = '/herramientas/ecosonda-de-liquidez';
}));
{
  const colmBtn = document.getElementById('colmillosWalletBtn');
  if(colmBtn) colmBtn.addEventListener('click', () => {
    if(isWipLockedForCurrentUser('sharkoins')){ showWipToast('🔒 Todavía estamos construyendo esto — vuelve pronto.'); return; }
    ensureColmillosLoaded()
      .then(() => { if(typeof showColmillosPage === 'function') showColmillosPage(); })
      .catch(() => showWipToast('⚠️ No se pudo cargar Sharkoins, revisa tu conexión e intenta de nuevo.'));
  });
}
const MOVED_INDIC_SLUGS = {
  'radar-de-deslistados': '/herramientas/inversion/delistradar',
  'radar-de-nuevos-listados': '/herramientas/inversion/newlistradar',
};
// break-even y comisiones se fusionaron con la Calculadora de Futuros (dic-2026)
const MOVED_TOOLS = { breakeven: 'calculadora', fees: 'calculadora' };
function applyRoute(path){
  path = path.replace(/\/+$/, '') || '/';
  closeAnyOpenToolInline();
  const segs = path.split('/').filter(Boolean);
  if(segs[0] === 'indicadores' && MOVED_INDIC_SLUGS[segs[1]]){
    // los dos radares se mudaron de Sonar de Mercado a El Banco: un link viejo abre el nuevo lugar
    const dest = MOVED_INDIC_SLUGS[segs[1]];
    if(!skcPageHas('tools', dest.split('/').pop())){ skcGoTo(dest); return; }
    applyRoute(dest);
    return;
  }
  if(segs[0] === 'indicadores'){
    showCategoryDetail('indicadores');
    const seg = segs[1];
    const id = seg ? ((seg === 'guia' || seg === 'predicciones') ? seg : INDIC_SLUG_TO_ID[seg]) : 'guia';
    if(id) jumpToIndicator(id);
  } else if(segs[0] === 'herramientas' && segs[1] && document.querySelector('.tool-section[data-category="' + segs[1] + '"]')){
    const cat = segs[1];
    showCategoryDetail(cat);
    const tool = MOVED_TOOLS[segs[2]] || segs[2];
    if(tool){
      const card = document.querySelector('.tool-section[data-category="' + cat + '"] .tool-card[data-tool="' + tool + '"]');
      if(card) card.click();
      else {
        // Glosario/Errores/Manual no tienen tarjeta: se abren con su propia funcion (sin esto un
        // link directo a /herramientas/guias/glosario dejaba solo la lista de Guias)
        const opener = {glosario: 'openGlossaryModal', mistakes: 'openMistakesModal', manual: 'openManualModal'}[tool];
        if(opener && typeof window[opener] === 'function') window[opener]();
      }
    } else {
      // showCategoryDetail solo pone el título cuando "entra desde el overview" — si ya
      // estábamos en esta categoría (con una herramienta abierta que closeAnyOpenToolInline
      // recién cerró arriba), nadie más lo refresca
      setPageTitle(CATEGORY_LABELS[cat]);
      if(cat === 'rangos') guaridaVista(guaridaActual());
    }
  } else if(window.SKC_PAGE && path === '/herramientas/partners'){
    window.location.replace(path); // "atras" del navegador desde Campañas activas, que es otra pagina
  } else if(segs[0] === 'administrador'){
    if(typeof window.openAdminPage === 'function') window.openAdminPage();
  } else if(segs[0] === 'bitacora'){
    guaridaToolAllowed().then(ok => ok ? ensureJournalLoaded() : Promise.reject('wip'))
      .then(() => { if(typeof window.openJournalPage === 'function') window.openJournalPage(); })
      .catch(e => { if(e === 'wip') showCategoryDetail('rangos'); else showWipToast('⚠️ No se pudo cargar la Bitácora, revisa tu conexión e intenta de nuevo.'); });
  } else if(segs[0] === 'grafico-en-vivo'){
    guaridaToolAllowed().then(ok => ok ? ensureLiveChartLoaded() : Promise.reject('wip'))
      .then(() => { if(typeof window.openLiveChartPage === 'function') window.openLiveChartPage(segs[1]); })
      .catch(e => { if(e === 'wip') showCategoryDetail('rangos'); else showWipToast('⚠️ No se pudo cargar el Gráfico en Vivo, revisa tu conexión e intenta de nuevo.'); });
  } else if(segs[0] === 'sharkoins'){
    // bloqueado de momento (pedido de Juan, 28-nov-2026) - mismo candado que ya tenia
    // WIP_OWNER_ONLY_CATEGORIES para 'sharkoins' (antes solo se usaba para los botones visibles,
    // un link directo a esta ruta igual la abria)
    if(isWipLockedForCurrentUser('sharkoins')){ showWipToast('🔒 Todavía estamos construyendo esto — vuelve pronto.'); showCategoryOverview(); return; }
    // segs[1] (ej. "ayuda", "tienda") deja a la persona en la MISMA pestaña de Sharkoins
    // en la que estaba si recarga la pagina, en vez de siempre caer al menu principal -
    // showColmillosPage (en colmillos.js) es quien traduce ese pedazo de URL a la pestaña
    // real, no se duplica ese mapeo aca
    const sharkoinsSlug = segs[1] || '';
    ensureColmillosLoaded()
      .then(() => { if(typeof showColmillosPage === 'function') showColmillosPage(sharkoinsSlug); })
      .catch(() => showWipToast('⚠️ No se pudo cargar Sharkoins, revisa tu conexión e intenta de nuevo.'));
  } else {
    showCategoryOverview();
  }
}
window.addEventListener('popstate', () => {
  if(suppressNextPopstate){ suppressNextPopstate = false; return; }
  closingFromPopstate = true;
  // los modales que NO son una herramienta de categoría (login, detalle de un activo del
  // portafolio, etc.) no tienen una URL propia — se cierran igual que como funcionaba antes de
  // que existiera el ruteo, por la marca de profundidad en el historial, no por la ruta
  if(activeModalPanel){
    const overlay = activeModalPanel.closest('.modal-overlay');
    const isRoutableTool = overlay && TOOL_CATEGORY[overlay.dataset.tool];
    if(overlay && !isRoutableTool){
      if(overlay.id === 'assetDetailModal') closeAssetDetailModal();
      else closeModalGeneric(overlay);
      closingFromPopstate = false;
      return;
    }
  }
  suppressRouteWrites = true;
  applyRoute(location.pathname);
  suppressRouteWrites = false;
  closingFromPopstate = false;
});
document.addEventListener('keydown', (e) => {
  if(!activeModalPanel) return;
  if(e.key === 'Escape'){
    const overlay = activeModalPanel.closest('.modal-overlay');
    if(overlay && overlay.id === 'assetDetailModal') closeAssetDetailModal();
    else closeModalGeneric(overlay);
    return;
  }
  if(e.key === 'Tab'){
    const focusables = getFocusable(activeModalPanel);
    if(focusables.length === 0) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});


/* ---- "← Volver" en la fila de arriba (dic-2026, Juan: "que quede en la misma fila de Bitunix y
   Telegram, por lo menos en computador... en todas las herramientas, indicadores, en todo") ----
   Cada vista sigue teniendo su propio .cat-back-btn (con su logica de siempre); en computador esos
   quedan ocultos por CSS y #topbarBackBtn los reemplaza: copia el texto del que corresponde a la
   vista abierta y, al tocarlo, le hace click a ese. "El que corresponde" = el .cat-back-btn cuyo
   contenedor se esta mostrando; si hay varios (ej. una guia abierta dentro de Guias) gana el mas
   especifico (cualquiera antes que #catBackBtn, y entre esos el ultimo en el documento). */
(function(){
  const top = document.getElementById('topbarBackBtn');
  if(!top) return;
  let target = null, queued = false;
  function pick(){
    let best = null;
    document.querySelectorAll('.cat-back-btn:not(.topbar-back)').forEach(b => {
      if(b.hidden || b.style.display === 'none') return;
      const parent = b.parentElement;
      if(!parent || !parent.getClientRects().length) return;
      if(!best || best.id === 'catBackBtn' || b.id !== 'catBackBtn') best = b;
    });
    return best;
  }
  function sync(){
    queued = false;
    target = pick();
    top.hidden = !target;
    if(target && top.textContent !== target.textContent) top.textContent = target.textContent;
  }
  function queue(){ if(!queued){ queued = true; requestAnimationFrame(sync); } }
  top.addEventListener('click', () => { const t = target || pick(); if(t) t.click(); });
  new MutationObserver(queue).observe(document.body, { subtree:true, childList:true, attributes:true, attributeFilter:['style','class','hidden'] });
  window.addEventListener('popstate', queue);
  queue();
})();
