// Modulo "milista" (Mi Lista de los radares de Deslistados/Nuevos Listados - va con 29a-radares.js, en El Banco). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
/* ===================================================================================
   MI LISTA: vive DENTRO de cada radar (Deslistados / Nuevos Listados), no en la campanita
   - la campanita solo muestra avisos. Misma tabla user_watchlist para los dos, pero cada
   fila queda marcada con el radar al que pertenece (columna "radar"), asi que lo que se
   agrega desde Deslistados no aparece mezclado en la lista de Nuevos Listados y viceversa.
   Una sola funcion generica initWatchlistWidget(cfg) arma los dos widgets (son identicos en
   comportamiento, solo cambian los ids de sus elementos, el radar y el array de exchanges).
   =================================================================================== */
// el editor de Supabase desplego la funcion con el slug real "bright-worker" (el nombre
// "watchlist-telegram-notify" quedo solo como etiqueta visible en el listado, no como la
// ruta de verdad) - se deja anotado aca por si algun dia se vuelve a desplegar con el slug
// correcto y hay que actualizar esto
const WATCHLIST_TELEGRAM_FN_URL = SUPABASE_URL + '/functions/v1/bright-worker';
async function notifyTelegramWatchlistChange(action, symbol, exchanges, radar){
  // best-effort: si el usuario no tiene Telegram conectado, o la funcion no esta desplegada
  // todavia, o falla la red, esto NUNCA debe romper el flujo de agregar/quitar de Mi Lista
  try{
    const { data } = await sbClient.auth.getSession();
    const token = data.session && data.session.access_token;
    if(!token) return;
    const resp = await fetch(WATCHLIST_TELEGRAM_FN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ action, symbol, exchanges, radar }),
    });
    if(!resp.ok) console.warn('aviso de Telegram no se pudo mandar', resp.status, await resp.text());
  } catch(err){ console.warn('aviso de Telegram fallo', err); }
}

function initWatchlistWidget(cfg){
  const toggle = document.getElementById(cfg.toggleId);
  const box = document.getElementById(cfg.boxId);
  const body = document.getElementById(cfg.bodyId);
  const authGate = document.getElementById(cfg.authGateId);
  const app = document.getElementById(cfg.appId);
  const searchInput = document.getElementById(cfg.searchInputId);
  const dropdown = document.getElementById(cfg.dropdownId);
  const pendingBox = document.getElementById(cfg.pendingBoxId);
  const list = document.getElementById(cfg.listId);
  const emptyMsg = document.getElementById(cfg.emptyMsgId);
  let searchDebounce = null;
  let searchAbort = null;

  toggle.addEventListener('click', () => {
    const isOpen = box.classList.toggle('open');
    body.style.display = isOpen ? 'block' : 'none';
  });

  async function load(){
    if(!currentUser) return;
    const { data, error } = await sbClient.from('user_watchlist')
      .select('*').eq('user_id', currentUser.id).eq('radar', cfg.radar)
      .order('created_at', { ascending: false });
    if(error){ console.warn('no se pudo cargar Mi Lista (' + cfg.radar + ')', error); return; }
    const rows = data || [];
    emptyMsg.style.display = rows.length === 0 ? 'block' : 'none';
    list.innerHTML = '';
    // agrupar por simbolo: la misma moneda repartida en varios exchanges se ve como UNA fila
    // con varias etiquetas, no como una fila duplicada por cada exchange - mas facil de leer
    // (y de editar) cuando esta seguida en muchos intercambios a la vez
    const groups = [];
    const bySymbol = new Map();
    rows.forEach(w => {
      let g = bySymbol.get(w.symbol);
      if(!g){ g = { symbol: w.symbol, rows: [] }; bySymbol.set(w.symbol, g); groups.push(g); }
      g.rows.push(w);
    });
    groups.forEach(g => {
      const item = document.createElement('div');
      item.className = 'watchlist-item';
      const tags = g.rows.map(w => '<span class="wli-exchange">' + escapeHtml(watchlistExchangeLabel(w.exchange)) + '</span>').join('');
      item.innerHTML =
        '<span class="wli-symbol">' + escapeHtml(g.symbol) + '</span>' +
        '<div class="wli-ex-list">' + tags + '</div>' +
        '<button class="portfolio-del-btn wli-edit" title="Editar exchanges" type="button">✏️</button>' +
        '<button class="portfolio-del-btn wli-remove" title="Dejar de seguir por completo" type="button">🗑</button>';
      item.querySelector('.wli-edit').addEventListener('click', () => showEdit(g));
      item.querySelector('.wli-remove').addEventListener('click', async () => {
        for(const w of g.rows) await sbClient.from('user_watchlist').delete().eq('id', w.id);
        notifyTelegramWatchlistChange('remove', g.symbol, g.rows.map(w => w.exchange), cfg.radar);
        load();
      });
      list.appendChild(item);
    });
  }

  // pildoras de exchange compartidas entre "agregar" y "editar" - "cualquiera" es excluyente
  // con los exchanges puntuales, y "Seleccionar todos" marca TODOS los puntuales de una sola
  // vez (pedido explicito: no tener que marcarlos uno por uno si la tiene repartida en 10)
  function exChipsHtml(){
    return ['<button type="button" class="wl-ex-chip" data-ex="any">Cualquier exchange</button>']
      .concat(cfg.exchanges.map(e => '<button type="button" class="wl-ex-chip" data-ex="' + e.id + '">' + e.label + '</button>'))
      .join('');
  }
  function wireExChips(container){
    container.querySelectorAll('.wl-ex-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if(chip.dataset.ex === 'any'){
          container.querySelectorAll('.wl-ex-chip').forEach(c => { if(c !== chip) c.classList.remove('active'); });
          chip.classList.toggle('active');
        } else {
          container.querySelector('.wl-ex-chip[data-ex="any"]').classList.remove('active');
          chip.classList.toggle('active');
        }
      });
    });
    const selectAllBtn = container.querySelector('.wl-ex-selectall');
    if(selectAllBtn) selectAllBtn.addEventListener('click', () => {
      container.querySelector('.wl-ex-chip[data-ex="any"]').classList.remove('active');
      container.querySelectorAll('.wl-ex-chip:not([data-ex="any"])').forEach(c => c.classList.add('active'));
    });
    const selectNoneBtn = container.querySelector('.wl-ex-selectnone');
    if(selectNoneBtn) selectNoneBtn.addEventListener('click', () => {
      container.querySelectorAll('.wl-ex-chip').forEach(c => c.classList.remove('active'));
    });
  }

  function showPending(coin){
    dropdown.classList.remove('show');
    searchInput.value = '';
    const symbol = coin.symbol.toUpperCase();
    const pending = document.createElement('div');
    pending.className = 'wl-pending';
    pending.innerHTML =
      'Seguir <b>' + escapeHtml(symbol) + '</b> en (puedes elegir varios si la tienes repartida):' +
      '<div class="wl-ex-chip-row">' + exChipsHtml() + '</div>' +
      '<div class="wl-ex-toolbar"><button type="button" class="wl-ex-selectall">Seleccionar todos</button>' +
      '<button type="button" class="wl-ex-selectnone">Ninguno</button></div>' +
      '<div class="calc-actions"><button class="a-btn wl-pending-confirm" type="button">Agregar a Mi Lista</button>' +
      '<button class="a-btn wl-pending-cancel" type="button">Cancelar</button></div>';
    pendingBox.innerHTML = '';
    pendingBox.appendChild(pending);
    wireExChips(pending);

    pending.querySelector('.wl-pending-cancel').addEventListener('click', () => { pendingBox.innerHTML = ''; });
    pending.querySelector('.wl-pending-confirm').addEventListener('click', async () => {
      const exchanges = Array.from(pending.querySelectorAll('.wl-ex-chip.active')).map(c => c.dataset.ex);
      if(exchanges.length === 0){
        alert('Elige al menos un exchange (o "Cualquier exchange").');
        return;
      }
      const addedExchanges = [];
      for(const exchange of exchanges){
        const { error } = await sbClient.from('user_watchlist')
          .insert({ user_id: currentUser.id, symbol, exchange, radar: cfg.radar });
        if(error && error.code !== '23505'){ // 23505 = unique_violation (ya la seguia ahi) - no es un error real para el usuario
          alert(friendlyErrMsg(error));
        } else {
          addedExchanges.push(exchange);
        }
      }
      if(addedExchanges.length > 0) notifyTelegramWatchlistChange('add', symbol, addedExchanges, cfg.radar);
      pendingBox.innerHTML = '';
      load();
    });
  }

  // editar un grupo ya existente: mismas pildoras que "agregar", pero precargadas con los
  // exchanges que ya sigue - al guardar se calcula la diferencia (que agregar, que quitar)
  // en vez de borrar todo y reinsertar, asi lo que no cambio no genera aviso de Telegram
  function showEdit(group){
    const current = new Set(group.rows.map(r => r.exchange));
    const edit = document.createElement('div');
    edit.className = 'wl-pending';
    edit.innerHTML =
      'Editar <b>' + escapeHtml(group.symbol) + '</b> — exchanges donde la sigues:' +
      '<div class="wl-ex-chip-row">' + exChipsHtml() + '</div>' +
      '<div class="wl-ex-toolbar"><button type="button" class="wl-ex-selectall">Seleccionar todos</button>' +
      '<button type="button" class="wl-ex-selectnone">Ninguno</button></div>' +
      '<div class="calc-actions"><button class="a-btn wl-pending-confirm" type="button">Guardar cambios</button>' +
      '<button class="a-btn wl-pending-cancel" type="button">Cancelar</button></div>';
    pendingBox.innerHTML = '';
    pendingBox.appendChild(edit);
    edit.querySelectorAll('.wl-ex-chip').forEach(chip => {
      if(current.has(chip.dataset.ex)) chip.classList.add('active');
    });
    wireExChips(edit);

    edit.querySelector('.wl-pending-cancel').addEventListener('click', () => { pendingBox.innerHTML = ''; });
    edit.querySelector('.wl-pending-confirm').addEventListener('click', async () => {
      const selected = new Set(Array.from(edit.querySelectorAll('.wl-ex-chip.active')).map(c => c.dataset.ex));
      if(selected.size === 0){
        alert('Elige al menos un exchange (o "Cualquier exchange"), o usa la papelera para dejar de seguir la moneda por completo.');
        return;
      }
      const toAdd = [...selected].filter(ex => !current.has(ex));
      const toRemove = group.rows.filter(r => !selected.has(r.exchange));
      for(const r of toRemove) await sbClient.from('user_watchlist').delete().eq('id', r.id);
      for(const exchange of toAdd){
        const { error } = await sbClient.from('user_watchlist')
          .insert({ user_id: currentUser.id, symbol: group.symbol, exchange, radar: cfg.radar });
        if(error && error.code !== '23505') alert(friendlyErrMsg(error));
      }
      if(toAdd.length > 0) notifyTelegramWatchlistChange('add', group.symbol, toAdd, cfg.radar);
      if(toRemove.length > 0) notifyTelegramWatchlistChange('remove', group.symbol, toRemove.map(r => r.exchange), cfg.radar);
      pendingBox.innerHTML = '';
      load();
    });
  }

  async function runSearch(query){
    if(searchAbort) searchAbort.abort();
    searchAbort = new AbortController();
    dropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
    dropdown.classList.add('show');
    try{
      const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: searchAbort.signal });
      const data = await res.json();
      const coins = (data.coins || []).slice(0, 8);
      if(coins.length === 0){
        dropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
        return;
      }
      dropdown.innerHTML = '';
      coins.forEach(c => {
        const opt = document.createElement('div');
        opt.className = 'asset-option';
        const img = document.createElement('img');
        img.src = c.thumb; img.alt = '';
        const name = document.createElement('span');
        name.className = 'asset-option-name'; name.textContent = c.name;
        const sym = document.createElement('span');
        sym.className = 'asset-option-sym'; sym.textContent = c.symbol;
        opt.append(img, name, sym);
        opt.addEventListener('click', () => showPending(c));
        dropdown.appendChild(opt);
      });
    } catch(err){
      if(err.name === 'AbortError') return;
      dropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
    }
  }

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    clearTimeout(searchDebounce);
    if(q.length < 2){ dropdown.classList.remove('show'); return; }
    searchDebounce = setTimeout(() => runSearch(q), 320);
  });
  document.addEventListener('click', (e) => {
    if(!dropdown.contains(e.target) && e.target !== searchInput){
      dropdown.classList.remove('show');
    }
  });

  return {
    onAuthChange(){
      if(currentUser){
        authGate.style.display = 'none';
        app.style.display = 'block';
        load();
      } else {
        authGate.style.display = 'block';
        app.style.display = 'none';
        list.innerHTML = '';
        pendingBox.innerHTML = '';
      }
    },
  };
}

const delistWatchlistWidget = initWatchlistWidget({
  radar: 'delistings', exchanges: DELIST_EXCHANGES,
  toggleId: 'delistWatchlistToggle', boxId: 'delistWatchlistBox', bodyId: 'delistWatchlistBody',
  authGateId: 'delistWatchlistAuthGate', appId: 'delistWatchlistApp',
  searchInputId: 'delistWatchlistSearchInput', dropdownId: 'delistWatchlistAssetDropdown',
  pendingBoxId: 'delistWatchlistPendingBox', listId: 'delistWatchlistList', emptyMsgId: 'delistWatchlistEmptyMsg',
});
const newlistWatchlistWidget = initWatchlistWidget({
  radar: 'new_listings', exchanges: NEWLIST_EXCHANGES,
  toggleId: 'newlistWatchlistToggle', boxId: 'newlistWatchlistBox', bodyId: 'newlistWatchlistBody',
  authGateId: 'newlistWatchlistAuthGate', appId: 'newlistWatchlistApp',
  searchInputId: 'newlistWatchlistSearchInput', dropdownId: 'newlistWatchlistAssetDropdown',
  pendingBoxId: 'newlistWatchlistPendingBox', listId: 'newlistWatchlistList', emptyMsgId: 'newlistWatchlistEmptyMsg',
});
delistWatchlistWidget.onAuthChange();
newlistWatchlistWidget.onAuthChange();
