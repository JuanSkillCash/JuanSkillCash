// Modulo "radares" (Radar de Deslistados y Radar de Nuevos Listados, herramientas de El Banco desde
// dic-2026; antes eran paneles de Sonar de Mercado dentro de 27-indicadores.js). Se carga con
// <script src> en orden (ver index.html): todos comparten el mismo ambito global. La lista de
// exchanges esta en 01b-core-utils.js y "Mi Lista" en 29b-milista.js.
/* ---- Radar de Deslistados: lee exchange_delistings (llenada por los robots de
   scripts/delistings/*.py, un cron por hora) y muestra los avisos de deslistado "upcoming"
   como una lista filtrable por exchange, con cuenta regresiva en vivo. El filtro de "upcoming"
   se calcula AQUI contra la hora real del navegador (no se confia en la columna status de la
   tabla, que solo se recalcula una vez por hora en el robot y puede quedar desactualizada
   hasta por 1 hora). */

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
          .select('exchange,symbol,pair_base,market,asset_class,announced_at,listed_at,source_url')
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

// listas largas (hay ~2.700 listados): se dibujan de a 60 filas y las demas aparecen solas al bajar
const TANDA_FILAS = 60;
function pintaPorTandas(listEl, filas, filaHtml){
  let puestas = 0;
  const pon = () => {
    if(puestas >= filas.length) return;
    listEl.insertAdjacentHTML('beforeend', filas.slice(puestas, puestas + TANDA_FILAS).map(filaHtml).join(''));
    puestas += TANDA_FILAS;
  };
  listEl.innerHTML = '';
  listEl.scrollTop = 0;
  pon();
  listEl.onscroll = () => { if(listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight < 900) pon(); };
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

  pintaPorTandas(listEl, filtered, r => {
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
  });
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

/* ---- abrir / cerrar cada radar como herramienta (igual que las demas de El Banco) ---- */
function initRadarTool(tool, modalId, cardId, closeId, ensureLoaded){
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeId);
  const open = () => { openModalGeneric(modal, modal.querySelector('.modal-panel'), closeBtn); ensureLoaded(); };
  document.getElementById(cardId).addEventListener('click', open);
  document.querySelector('.sb-item[data-tool="' + tool + '"]').addEventListener('click', open);
  closeBtn.addEventListener('click', () => closeModalGeneric(modal));
  modal.addEventListener('click', (e) => { if(e.target === modal) closeModalGeneric(modal); });
}
initRadarTool('delistradar', 'delistRadarModal', 'openDelistRadarCard', 'closeDelistRadar', ensureDelistRadarLoaded);
initRadarTool('newlistradar', 'newListRadarModal', 'openNewListRadarCard', 'closeNewListRadar', ensureNewListRadarLoaded);
