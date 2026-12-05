// Modulo "core-06b-extras" (Telegram, Bitunix, Traer operacion, admin, Colmillos). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
/* ===================================================================================
   TELEGRAM: conectar la cuenta del sitio con un chat de Telegram para recibir ahi los
   avisos de "Mi Lista", ademas de la campanita. El vinculo real lo completa un robot aparte
   (scripts/poll_telegram_links.py, corre cada ~5 min) que lee los mensajes nuevos del bot -
   aca solo se genera un codigo de un solo uso y se muestra el estado (conectado o no).
   =================================================================================== */
const TELEGRAM_BOT_USERNAME = 'SkillCashAltasBajasBot';
const telegramNotConnected = document.getElementById('telegramNotConnected');
const telegramConnected = document.getElementById('telegramConnected');
const telegramConnectBtn = document.getElementById('telegramConnectBtn');
const telegramConnectBtnApp = document.getElementById('telegramConnectBtnApp');
const telegramManualBox = document.getElementById('telegramManualBox');
const telegramManualCode = document.getElementById('telegramManualCode');
const telegramCopyBtn = document.getElementById('telegramCopyBtn');
const telegramCheckBtn = document.getElementById('telegramCheckBtn');
const telegramCheckMsg = document.getElementById('telegramCheckMsg');
const telegramDisconnectBtn = document.getElementById('telegramDisconnectBtn');

const openTelegramPillBtnEl = document.getElementById('openTelegramPillBtn');
function updateTelegramPillStatus(connected){
  openTelegramPillBtnEl.classList.toggle('connected', !!connected);
  openTelegramPillBtnEl.title = connected ? '🔵 Telegram conectado' : '⚪ Telegram desconectado — haz clic para conectar';
}

// alfabeto exacto que Telegram acepta en el parametro de "start" (A-Za-z0-9_-, 1 a 64
// caracteres) - antes se filtraba con una regex que dejaba pasar codigos validos pero con
// mezcla rara, esto genera directo en ese alfabeto via base64url sin padding
function genTelegramLinkCode(){
  const bytes = new Uint8Array(9);
  crypto.getRandomValues(bytes);
  let bin = '';
  for(const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// pinta el boton/link ya con el codigo listo - IMPORTANTE: esto deja un <a href> real
// apuntando a t.me, sin ningun listener de click que haga await antes de navegar. Asi el
// navegador abre el link con su mecanismo nativo (la activacion de usuario del click sigue
// viva), en vez de depender de window.open() despues de esperar una respuesta de red, que
// en Android (sobre todo navegadores tipo MIUI/Mi Browser) se bloquea en silencio.
function setTelegramLinkCode(code){
  telegramConnectBtn.href = 'https://t.me/' + TELEGRAM_BOT_USERNAME + '?start=' + code;
  telegramConnectBtn.removeAttribute('aria-disabled');
  telegramConnectBtn.textContent = '🔗 Conectar Telegram';
  telegramConnectBtnApp.href = 'tg://resolve?domain=' + TELEGRAM_BOT_USERNAME + '&start=' + code;
  telegramManualCode.textContent = '/start ' + code;
  telegramManualBox.style.display = 'block';
  telegramCheckBtn.style.display = 'inline-flex';
}

let telegramCodeGenInFlight = null;
// genera (o reutiliza) el codigo de vinculacion ANTES de que el usuario toque el boton -
// se llama desde loadTelegramStatus() cuando se abre el modal, nunca desde el click. El
// candado telegramCodeGenInFlight evita que un doble click o un re-render mientras aun esta
// generando dispare una segunda fila/codigo.
async function ensureTelegramLinkCode(){
  if(!currentUser) return;
  if(telegramCodeGenInFlight) return telegramCodeGenInFlight;
  telegramConnectBtn.setAttribute('aria-disabled', 'true');
  telegramConnectBtn.textContent = 'Preparando…';
  telegramCodeGenInFlight = (async () => {
    const code = genTelegramLinkCode();
    // por si quedo un intento anterior sin completar - cada usuario solo puede borrar/crear SU
    // PROPIA fila (RLS), nunca se toca chat_id/linked_at desde aca
    await sbClient.from('user_telegram_links').delete().eq('user_id', currentUser.id);
    const { error } = await sbClient.from('user_telegram_links').insert({ user_id: currentUser.id, link_code: code });
    if(error){
      telegramConnectBtn.textContent = '🔗 Conectar Telegram';
      telegramConnectBtn.removeAttribute('aria-disabled');
      alert(friendlyErrMsg(error));
      return;
    }
    setTelegramLinkCode(code);
  })();
  try { await telegramCodeGenInFlight; } finally { telegramCodeGenInFlight = null; }
}

async function loadTelegramStatus(){
  if(!currentUser){ updateTelegramPillStatus(false); return; }
  const { data, error } = await sbClient.from('user_telegram_links')
    .select('link_code,linked_at').eq('user_id', currentUser.id).maybeSingle();
  if(error){ console.warn('no se pudo revisar el estado de Telegram', error); return; }
  updateTelegramPillStatus(!!(data && data.linked_at));
  if(data && data.linked_at){
    telegramNotConnected.style.display = 'none';
    telegramConnected.style.display = 'block';
    if(typeof awardColmillos === 'function') awardColmillos('telegram_connected', 'once', 70);
    return;
  }
  telegramNotConnected.style.display = 'block';
  telegramConnected.style.display = 'none';
  telegramCheckMsg.textContent = '';
  if(data && data.link_code){
    setTelegramLinkCode(data.link_code);
  } else {
    telegramManualBox.style.display = 'none';
    await ensureTelegramLinkCode();
  }
}

// sin preventDefault ni await: si el codigo aun no esta listo el link queda deshabilitado
// (aria-disabled), si ya esta listo es un <a href> normal y el navegador lo abre solo
telegramConnectBtn.addEventListener('click', (e) => {
  if(telegramConnectBtn.getAttribute('aria-disabled') === 'true') e.preventDefault();
});

// mientras el modal esta abierto y no esta conectado, revisa el estado solo cada 4s (maximo
// 2 min) para pasar a "Conectado" sin que el usuario tenga que tocar "revisar" - con el
// webhook (en vez del polling de ~1h de antes) esto deberia verse casi al instante
let telegramAutoRefreshTimer = null;
function startTelegramAutoRefresh(){
  stopTelegramAutoRefresh();
  const startedAt = Date.now();
  telegramAutoRefreshTimer = setInterval(() => {
    if(Date.now() - startedAt > 120000 || telegramConnected.style.display !== 'none'){
      stopTelegramAutoRefresh();
      return;
    }
    loadTelegramStatus();
  }, 4000);
}
function stopTelegramAutoRefresh(){
  if(telegramAutoRefreshTimer){ clearInterval(telegramAutoRefreshTimer); telegramAutoRefreshTimer = null; }
}

telegramCopyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(telegramManualCode.textContent);
    telegramCopyBtn.textContent = '¡Copiado!';
    setTimeout(() => { telegramCopyBtn.textContent = 'Copiar comando'; }, 1800);
  } catch(e){
    console.warn('no se pudo copiar el comando de Telegram', e);
  }
});

telegramCheckBtn.addEventListener('click', async () => {
  telegramCheckMsg.textContent = 'Revisando…';
  await loadTelegramStatus();
  if(telegramConnected.style.display === 'none'){
    telegramCheckMsg.textContent = 'Todavía no se conecta. El robot que revisa los mensajes del bot corre cada ~5 minutos — si le acabas de dar Start, espera un poco y vuelve a intentar.';
  }
});

telegramDisconnectBtn.addEventListener('click', async () => {
  if(!currentUser) return;
  await sbClient.from('user_telegram_links').delete().eq('user_id', currentUser.id);
  loadTelegramStatus();
});

/* ===================================================================================
   BITUNIX: conectar la cuenta por UID publico (nunca una API key). Dos caminos posibles
   (bitunixPath): 'referral_new' (se registra de cero con el link de afiliado) o
   'transfer_existing' (ya tenia cuenta, pide traslado manual con UID + captura, lo revisa
   el propio soporte de Bitunix). El cambio de pending -> connected/rejected lo hace Juan a
   mano desde Supabase - esto solo crea la solicitud y muestra el estado.
   =================================================================================== */
const bitunixNotConnected = document.getElementById('bitunixNotConnected');
const bitunixPending = document.getElementById('bitunixPending');
const bitunixConnected = document.getElementById('bitunixConnected');
const bitunixRejected = document.getElementById('bitunixRejected');
const bitunixPathReferral = document.getElementById('bitunixPathReferral');
const bitunixPathTransfer = document.getElementById('bitunixPathTransfer');
const bitunixScreenshotField = document.getElementById('f-bitunix-screenshot');
const bitunixUidInput = document.getElementById('bitunixUidInput');
const bitunixScreenshotInput = document.getElementById('bitunixScreenshotInput');
const bitunixNotifyTelegramField = document.getElementById('f-bitunix-notify-telegram');
const bitunixNotifyTelegramInput = document.getElementById('bitunixNotifyTelegramInput');
const bitunixSubmitBtn = document.getElementById('bitunixSubmitBtn');
const bitunixErrorEl = document.getElementById('bitunixError');
let bitunixPath = 'referral_new';

document.querySelectorAll('#bitunixPathTabs .auth-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    bitunixPath = btn.dataset.bitunixPath;
    document.querySelectorAll('#bitunixPathTabs .auth-tab').forEach(b => b.classList.toggle('active', b === btn));
    bitunixPathReferral.style.display = (bitunixPath === 'referral_new') ? 'block' : 'none';
    bitunixPathTransfer.style.display = (bitunixPath === 'transfer_existing') ? 'block' : 'none';
    bitunixScreenshotField.style.display = (bitunixPath === 'transfer_existing') ? 'block' : 'none';
  });
});

function bitunixShowState(state){
  bitunixNotConnected.style.display = (state === 'form') ? 'block' : 'none';
  bitunixPending.style.display = (state === 'pending') ? 'block' : 'none';
  bitunixConnected.style.display = (state === 'connected') ? 'block' : 'none';
  bitunixRejected.style.display = (state === 'rejected') ? 'block' : 'none';
}

const openBitunixPillBtnEl = document.getElementById('openBitunixPillBtn');
const BITUNIX_PILL_TITLES = {
  connected: '🟢 Bitunix conectado',
  pending: '🟡 Conexión con Bitunix pendiente de revisión',
  rejected: '🔴 La conexión con Bitunix no se pudo validar',
};
function updateBitunixPillStatus(status){
  openBitunixPillBtnEl.classList.remove('connected', 'pending', 'rejected');
  if(status) openBitunixPillBtnEl.classList.add(status);
  openBitunixPillBtnEl.title = BITUNIX_PILL_TITLES[status] || '⚪ Bitunix desconectado — haz clic para conectar';
}

// cuenta del dueño (Juan): el Partner API de Bitunix solo reporta volumen de SUS REFERIDOS,
// nunca de la cuenta del propio socio - por diseño de Bitunix, nunca va a aparecer en
// queryPnlAndTradeCnt. Por eso esta cuenta especifica se muestra siempre conectada/Alfa sin
// pasar por user_exchange_connections/user_exchange_volume, para que el robot nunca la toque.
const OWNER_USER_ID = 'e4309251-6078-4233-aab3-6ab8d6c624e1';

// "conejillos de indias": UIDs de Bitunix de probadores a los que Juan les da Alfa/conectado
// sin pasar por user_exchange_connections.status ni por user_exchange_volume (el robot horario
// de update-bitunix-rank.yml pisa esa tabla con el volumen real cada hora, asi que un grant
// hecho solo por SQL se perderia en la siguiente corrida - por eso el bypass va aqui, igual que
// el de OWNER_USER_ID arriba, pero comparando el UID en vez del user_id porque no necesitamos
// saber su UUID de Supabase para activarlo). Agregar/quitar UIDs aqui a mano cuando haga falta.
const TESTER_BITUNIX_UIDS = ['925977920']; // Jeison Velandia - probador de Rango de Manada

async function loadBitunixStatus(){
  if(!currentUser){ updateBitunixPillStatus(null); return; }
  if(currentUser.id === OWNER_USER_ID){
    updateBitunixPillStatus('connected');
    document.getElementById('bitunixConnectedUid').textContent = 'tu cuenta';
    bitunixShowState('connected');
    if(typeof awardColmillos === 'function') awardColmillos('bitunix_connected', 'once', 70);
    loadBitunixApiSyncStatus();
    return;
  }
  bitunixErrorEl.style.display = 'none';
  const { data, error } = await sbClient.from('user_exchange_connections')
    .select('connect_path,uid,status,review_note').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
  if(error){ console.warn('no se pudo revisar el estado de Bitunix', error); return; }
  if(!data){
    bitunixShowState('form');
    updateBitunixPillStatus(null);
    // la casilla de "avisame por Telegram" solo tiene sentido si ya vinculo Telegram - si no,
    // de todas formas le queda la notificacion dentro del sitio (campanita) cuando lo aprueben
    const { data: tg } = await sbClient.from('user_telegram_links').select('linked_at').eq('user_id', currentUser.id).maybeSingle();
    bitunixNotifyTelegramField.style.display = (tg && tg.linked_at) ? 'block' : 'none';
    if(!(tg && tg.linked_at)) bitunixNotifyTelegramInput.checked = false;
    return;
  }
  if(TESTER_BITUNIX_UIDS.includes(data.uid)){
    updateBitunixPillStatus('connected');
    document.getElementById('bitunixConnectedUid').textContent = data.uid;
    bitunixShowState('connected');
    if(typeof awardColmillos === 'function') awardColmillos('bitunix_connected', 'once', 70);
    loadBitunixApiSyncStatus();
    return;
  }
  updateBitunixPillStatus(data.status);
  if(data.status === 'connected'){
    document.getElementById('bitunixConnectedUid').textContent = data.uid;
    bitunixShowState('connected');
    if(typeof awardColmillos === 'function') awardColmillos('bitunix_connected', 'once', 70);
    loadBitunixApiSyncStatus();
  } else if(data.status === 'rejected'){
    document.getElementById('bitunixRejectedNote').textContent = data.review_note ? (': ' + data.review_note) : '';
    bitunixShowState('rejected');
  } else {
    document.getElementById('bitunixPendingUid').textContent = data.uid;
    document.getElementById('bitunixPendingWhat').textContent = (data.connect_path === 'transfer_existing')
      ? 'Bitunix está revisando tu captura para trasladar tu cuenta a mi red.'
      : 'En cuanto Bitunix confirme tu registro con mi link, quedas conectado.';
    bitunixShowState('pending');
  }
}

async function bitunixDeleteOwnRow(){
  await sbClient.from('user_exchange_connections').delete().eq('user_id', currentUser.id).eq('exchange', 'bitunix');
}

/* ===================================================================================
   BITUNIX: lectura de operaciones (opcional, API key de SOLO LECTURA) - separado a propósito
   del paso de arriba (UID). Vive aquí, no detrás del candado de la Bitácora (journal.js),
   para que cualquiera que conecte su cuenta pueda usar "Traer operaciones actuales" en las
   calculadoras aunque todavía no tenga la Bitácora desbloqueada. Usa la misma Edge Function
   y las mismas tablas (trade_journal_sync/trade_journal_trades/trade_journal_secrets) que la
   Bitácora - una sola conexión sirve para ambas cosas.
   =================================================================================== */
const bitunixApiNotConnected = document.getElementById('bitunixApiNotConnected');
const bitunixApiConnectedEl = document.getElementById('bitunixApiConnected');
const bitunixApiConnectForm = document.getElementById('bitunixApiConnectForm');
const bitunixApiKeyInput = document.getElementById('bitunixApiKeyInput');
const bitunixApiSecretInput = document.getElementById('bitunixApiSecretInput');
const bitunixApiConnectBtn = document.getElementById('bitunixApiConnectBtn');
const bitunixApiConnectMsg = document.getElementById('bitunixApiConnectMsg');
const bitunixApiDisconnectBtn = document.getElementById('bitunixApiDisconnectBtn');
let bitunixApiSyncStatus = null; // 'connected' | 'error' | 'disconnected' | null (aun no se sabe)

function bitunixApiShowMsg(el, text, isError){
  el.textContent = text;
  el.style.display = 'block';
  el.style.borderColor = isError ? 'var(--red)' : 'var(--green)';
  el.style.color = isError ? 'var(--red)' : 'var(--green)';
}

async function loadBitunixApiSyncStatus(){
  if(!currentUser) return;
  try{
    const { data, error } = await sbClient.from('trade_journal_sync')
      .select('status,api_key_hint').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
    if(error){ console.warn('no se pudo revisar el estado de la lectura de operaciones', error); return; }
    bitunixApiSyncStatus = data ? data.status : 'disconnected';
    const isConnected = bitunixApiSyncStatus === 'connected';
    bitunixApiNotConnected.style.display = isConnected ? 'none' : 'block';
    bitunixApiConnectedEl.style.display = isConnected ? 'block' : 'none';
    document.getElementById('bitunixApiConnectedHint').textContent = (isConnected && data.api_key_hint) ? (' · clave ' + data.api_key_hint) : '';
  } catch(err){
    console.warn('no se pudo revisar el estado de la lectura de operaciones', err);
  }
}

bitunixApiConnectForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if(!currentUser) return;
  const apiKey = bitunixApiKeyInput.value.trim();
  const apiSecret = bitunixApiSecretInput.value.trim();
  bitunixApiConnectMsg.style.display = 'none';
  if(!apiKey || !apiSecret){
    bitunixApiShowMsg(bitunixApiConnectMsg, 'Completa la API key y el Secret.', true);
    return;
  }
  const original = bitunixApiConnectBtn.textContent;
  bitunixApiConnectBtn.disabled = true;
  bitunixApiConnectBtn.textContent = 'Conectando…';
  try{
    const { data, error } = await sbClient.functions.invoke('trade-journal-sync', { body: { action: 'connect', apiKey, apiSecret } });
    let errMsg = error ? (error.message || 'Error') : (data && data.error);
    if(error && error.context && typeof error.context.json === 'function'){
      try{ const b = await error.context.json(); if(b && b.error) errMsg = b.error; }catch(e2){}
    }
    if(errMsg){
      bitunixApiShowMsg(bitunixApiConnectMsg, /Failed to send|not found|FunctionsFetchError|FunctionsRelayError/i.test(errMsg) ? 'La función de sincronización todavía no está desplegada en Supabase (trade-journal-sync).' : errMsg, true);
    } else {
      bitunixApiKeyInput.value = '';
      bitunixApiSecretInput.value = '';
      await loadBitunixApiSyncStatus();
    }
  } finally {
    bitunixApiConnectBtn.disabled = false;
    bitunixApiConnectBtn.textContent = original;
  }
});

bitunixApiDisconnectBtn.addEventListener('click', async () => {
  if(!currentUser) return;
  if(!confirm('¿Desconectar la lectura de tus operaciones? Las que ya se trajeron se quedan donde estén guardadas.')) return;
  await sbClient.functions.invoke('trade-journal-sync', { body: { action: 'disconnect' } });
  await loadBitunixApiSyncStatus();
});

/* ===================================================================================
   "Traer operación real": botón reusable en Futuros (USDT-M), Rentabilidad (cerradas) y
   Break-even - lee de trade_journal_trades (la misma tabla de la Bitácora, RLS: cada quien
   ve solo lo suyo) y rellena los campos de la calculadora con una operación real. Solo
   funciona si el usuario conectó la lectura de sus operaciones (sección "Opcional" del modal
   de Bitunix) - si no, abre ese modal y lo lleva directo a esa sección. No depende de que la
   Bitácora en sí esté desbloqueada - son dos cosas independientes a propósito.
   =================================================================================== */
function fmtTradePickDate(iso){
  if(!iso) return '';
  return new Date(iso).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
}
function renderTradePickRow(t){
  const row = document.createElement('div');
  row.className = 'trade-pick-row';
  const dir = document.createElement('span');
  dir.className = 'trade-pick-dir ' + t.side;
  dir.textContent = t.side === 'long' ? 'LONG' : 'SHORT';
  const main = document.createElement('div');
  main.className = 'trade-pick-main';
  const sym = document.createElement('div');
  sym.className = 'trade-pick-symbol';
  sym.textContent = t.symbol + (t.leverage ? ' · ' + t.leverage + 'x' : '');
  const sub = document.createElement('div');
  sub.className = 'trade-pick-sub';
  sub.textContent = t.status === 'open' ? ('🟢 Abierta · ' + fmtTradePickDate(t.opened_at)) : ('Cerrada · ' + fmtTradePickDate(t.closed_at || t.opened_at));
  main.append(sym, sub);
  row.append(dir, main);
  return row;
}
async function fetchRecentTrades(onlyClosed){
  const { data, error } = await sbClient.from('trade_journal_trades')
    .select('id,symbol,side,status,leverage,margin,qty,entry_price,exit_price,stop_loss,take_profit,fees,opened_at,closed_at')
    .eq('user_id', currentUser.id)
    .order('status', { ascending: false })
    .order('opened_at', { ascending: false })
    .limit(25);
  if(error){ console.warn('no se pudieron leer las operaciones', error); return []; }
  return onlyClosed ? data.filter(t => t.status === 'closed') : data;
}
function promptConnectBitunixApi(){
  openBitunixModal();
  setTimeout(() => {
    if(bitunixApiSyncStatus !== 'connected' && bitunixApiNotConnected) bitunixApiNotConnected.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 350);
}
async function toggleTradePickDropdown(dropdown, onlyClosed, onPick){
  if(!currentUser){ openAuthModal(); return; }
  if(bitunixApiSyncStatus !== 'connected'){ promptConnectBitunixApi(); return; }
  if(dropdown.classList.contains('show')){ dropdown.classList.remove('show'); return; }
  dropdown.innerHTML = '<div class="asset-loading">Cargando…</div>';
  dropdown.classList.add('show');
  const trades = await fetchRecentTrades(onlyClosed);
  if(!dropdown.classList.contains('show')) return; // se cerró mientras cargaba
  if(!trades.length){
    dropdown.innerHTML = '<div class="asset-empty">' + (onlyClosed ? 'Todavía no tienes operaciones cerradas sincronizadas.' : 'Todavía no tienes operaciones sincronizadas.') + '</div>';
    return;
  }
  dropdown.innerHTML = '';
  trades.forEach(t => {
    const row = renderTradePickRow(t);
    row.addEventListener('click', () => { dropdown.classList.remove('show'); onPick(t); });
    dropdown.appendChild(row);
  });
}
function wireTradePicker(btnId, dropdownId, onlyClosed, onPick){
  const btn = document.getElementById(btnId);
  const dropdown = document.getElementById(dropdownId);
  if(!btn || !dropdown) return;
  btn.addEventListener('click', (e) => { e.stopPropagation(); toggleTradePickDropdown(dropdown, onlyClosed, onPick); });
  document.addEventListener('click', (e) => {
    if(dropdown.classList.contains('show') && !dropdown.contains(e.target) && e.target !== btn) dropdown.classList.remove('show');
  });
}

function fillFuturesFromTrade(t){
  const dirBtn = document.querySelector('#usdtmFutSection .dir-btn[data-dir="' + t.side + '"]');
  if(dirBtn) dirBtn.click();
  if(t.entry_price != null){ entryInput.value = t.entry_price; entryInput.dispatchEvent(new Event('input')); }
  if(t.margin != null){ capitalInput.value = t.margin; capitalInput.dispatchEvent(new Event('input')); }
  if(t.leverage){ levSlider.value = t.leverage; levSlider.dispatchEvent(new Event('input')); }
  if(t.entry_price && t.stop_loss){
    const slPct = Math.abs((t.side === 'long' ? (t.entry_price - t.stop_loss) : (t.stop_loss - t.entry_price)) / t.entry_price) * 100;
    slInput.value = slPct.toFixed(2); slInput.dispatchEvent(new Event('input'));
  }
  if(t.entry_price && t.take_profit){
    const tpPct = Math.abs((t.side === 'long' ? (t.take_profit - t.entry_price) : (t.entry_price - t.take_profit)) / t.entry_price) * 100;
    tpInput.value = tpPct.toFixed(2); tpInput.dispatchEvent(new Event('input'));
  }
  calc();
}
wireTradePicker('futTradePickBtn', 'futTradePickDropdown', false, fillFuturesFromTrade);

function fillProfitFromTrade(t){
  if(t.entry_price != null){ buyInput.value = t.entry_price; buyInput.dispatchEvent(new Event('input')); }
  if(t.exit_price != null){ sellInput.value = t.exit_price; sellInput.dispatchEvent(new Event('input')); }
  if(t.margin != null){ profitCapInput.value = t.margin; profitCapInput.dispatchEvent(new Event('input')); }
  computeProfit();
}
wireTradePicker('profitTradePickBtn', 'profitTradePickDropdown', true, fillProfitFromTrade);

function fillBreakevenFromTrade(t){
  const futBtn = document.querySelector('#breakevenModal .mode-btn[data-bemode="futuros"]');
  if(futBtn) futBtn.click();
  if(t.margin != null){ beCapitalInput.value = t.margin; beCapitalInput.dispatchEvent(new Event('input')); }
  if(t.leverage){ beLevSlider.value = t.leverage; beLevSlider.dispatchEvent(new Event('input')); }
  if(t.fees != null && t.qty && t.entry_price){
    const notional = t.qty * t.entry_price;
    if(notional > 0){
      const perLeg = Math.max(0.01, (t.fees / notional) * 100 / 2);
      beFeeEntryInput.value = perLeg.toFixed(2);
      beFeeExitInput.value = perLeg.toFixed(2);
      beFeeEntryInput.dispatchEvent(new Event('input'));
      beFeeExitInput.dispatchEvent(new Event('input'));
    }
  }
  computeBreakeven();
}
wireTradePicker('beTradePickBtn', 'beTradePickDropdown', false, fillBreakevenFromTrade);

bitunixSubmitBtn.addEventListener('click', async () => {
  if(!currentUser) return;
  const uid = bitunixUidInput.value.trim();
  bitunixErrorEl.style.display = 'none';
  if(!uid){
    bitunixErrorEl.textContent = 'Escribe tu UID de Bitunix.';
    bitunixErrorEl.style.display = 'block';
    return;
  }
  let screenshotFile = null;
  if(bitunixPath === 'transfer_existing'){
    screenshotFile = bitunixScreenshotInput.files[0];
    if(!screenshotFile){
      bitunixErrorEl.textContent = 'Sube una captura de tu panel con el UID visible.';
      bitunixErrorEl.style.display = 'block';
      return;
    }
    // las fotos de celular a veces pesan 8-10 MB - mejor avisar de una que es muy pesada en
    // vez de dejar que la subida se quede colgada en una conexion movil lenta
    if(screenshotFile.size > 8 * 1024 * 1024){
      bitunixErrorEl.textContent = 'Esa captura pesa mucho (más de 8 MB) — toma una captura de pantalla normal en vez de una foto, o comprime la imagen antes de subirla.';
      bitunixErrorEl.style.display = 'block';
      return;
    }
  }
  // antes, si algo de aca abajo fallaba de una forma que no fuera un {error} normal de
  // Supabase (ej. se corta la conexion a mitad de la subida en datos moviles), el boton se
  // quedaba trabado en "Enviando..." para siempre, sin ningun aviso - el try/catch + finally
  // garantiza que el boton SIEMPRE vuelve a quedar disponible y SIEMPRE se muestra algun error
  const original = bitunixSubmitBtn.textContent;
  bitunixSubmitBtn.disabled = true;
  bitunixSubmitBtn.textContent = 'Enviando...';
  try{
    let screenshotPath = null;
    if(screenshotFile){
      screenshotPath = currentUser.id + '/' + Date.now() + '-' + screenshotFile.name.replace(/[^a-z0-9.\-_]/gi, '_');
      const { error: upErr } = await sbClient.storage.from('exchange-screenshots').upload(screenshotPath, screenshotFile);
      if(upErr){
        bitunixErrorEl.textContent = friendlyErrMsg(upErr);
        bitunixErrorEl.style.display = 'block';
        return;
      }
    }
    await bitunixDeleteOwnRow(); // por si quedo un intento anterior rechazado/pendiente sin terminar
    const { error } = await sbClient.from('user_exchange_connections').insert({
      user_id: currentUser.id,
      exchange: 'bitunix',
      connect_path: bitunixPath,
      uid: uid,
      screenshot_path: screenshotPath,
      notify_telegram: bitunixNotifyTelegramField.style.display !== 'none' && bitunixNotifyTelegramInput.checked,
    });
    if(error){
      bitunixErrorEl.textContent = friendlyErrMsg(error);
      bitunixErrorEl.style.display = 'block';
      return;
    }
    loadBitunixStatus();
  } catch(e){
    bitunixErrorEl.textContent = 'Algo falló enviando tu solicitud (revisa tu conexión e intenta de nuevo). Si sigue sin funcionar, escríbenos por Telegram.';
    bitunixErrorEl.style.display = 'block';
  } finally {
    bitunixSubmitBtn.disabled = false;
    bitunixSubmitBtn.textContent = original;
  }
});

document.getElementById('bitunixCancelBtn').addEventListener('click', async () => {
  if(!currentUser) return;
  await bitunixDeleteOwnRow();
  loadBitunixStatus();
});

document.getElementById('bitunixRetryBtn').addEventListener('click', async () => {
  if(!currentUser) return;
  await bitunixDeleteOwnRow();
  bitunixUidInput.value = '';
  bitunixScreenshotInput.value = '';
  bitunixShowState('form');
});

const bitunixModal = document.getElementById('bitunixModal');
const bitunixPanel = bitunixModal.querySelector('.modal-panel');
const closeBitunix = document.getElementById('closeBitunix');
function openBitunixModal(){
  loadBitunixStatus();
  openModalGeneric(bitunixModal, bitunixPanel, closeBitunix);
}
function closeBitunixModal(){ closeModalGeneric(bitunixModal); }
closeBitunix.addEventListener('click', closeBitunixModal);
bitunixModal.addEventListener('click', (e) => { if(e.target === bitunixModal) closeBitunixModal(); });
document.getElementById('openBitunixPillBtn').addEventListener('click', openBitunixModal);

/* ---- panel de admin (solo Juan): pagina propia /administrador (assets/js/admin.js), ya no
   modal - este boton solo navega ahi; la proteccion real vive en el servidor (funciones
   SECURITY DEFINER de scripts/sql/create_admin_dashboard.sql + admin_dashboard_v2.sql) ---- */
document.getElementById('accountAdminBtn').addEventListener('click', () => {
  accountMiniDropdown.classList.remove('open');
  if(typeof window.openAdminPage === 'function') window.openAdminPage();
});

/* ---- tarjeta de identidad del menu lateral (Rango / Racha / Progreso / Insignias) con datos
   REALES (dic-2026, pedido de Juan: "que los datos sean ahora sí reales"):
   - Rango + progreso: user_exchange_volume (robot scripts/update_bitunix_volume.py, mes en curso).
     Misma escalera que #rankRuler; dueño y probadores = Alfa, igual que loadRankStatus.
   - Racha: dias seguidos con 'daily_visit' en el ledger de Sharkoins (hoy cuenta, porque entrar
     ya es la visita de hoy - el insert puede llegar un instante despues de esta lectura).
   - Insignias: SKC_BADGES, cada una sale de una fila que ya existe en el ledger; nada inventado.
   Todo lo que toca existe en todas las paginas (el sidebar es comun), igual se protege con "?.". */
const SKC_RANKS = [
  { id: 'cria', name: 'Cría', icon: '🐣', min: 0 },
  { id: 'explorador', name: 'Explorador', icon: '🐟', min: 10000 },
  { id: 'cazador', name: 'Cazador', icon: '🦈', min: 50000 },
  { id: 'depredador', name: 'Depredador', icon: '🐬', min: 150000 },
  { id: 'alfa', name: 'Alfa', icon: '👑', min: 500000 },
];
const SKC_BADGES = [
  { id: 'perfil', name: 'Perfil completo', test: c => c.profile_completed > 0 },
  { id: 'telegram', name: 'Telegram conectado', test: c => c.telegram_connected > 0 },
  { id: 'bitunix', name: 'Bitunix conectado', test: c => c.bitunix_connected > 0 },
  { id: 'trivia', name: 'Primera trivia acertada', test: c => c.trivia_correct > 0 },
  { id: 'juego', name: 'Superó 1.500 puntos en el minijuego', test: c => c.minigame_played > 0 },
  { id: 'compra', name: 'Primera compra en la tienda', test: c => c.purchase > 0 },
  { id: 'racha7', name: 'Racha de 7 días', test: c => c.bestStreak >= 7 },
  { id: 'racha30', name: 'Racha de 30 días', test: c => c.bestStreak >= 30 },
];
function skcStreaks(dateKeys){
  // dateKeys: 'YYYY-MM-DD' (UTC). Devuelve racha actual (terminando hoy) y la mejor historica.
  const DAY = 86400000, set = new Set(dateKeys);
  const today = todayKeyUTC(); set.add(today);
  const toMs = k => Date.parse(k + 'T00:00:00Z');
  let current = 0;
  for(let t = toMs(today); set.has(new Date(t).toISOString().slice(0, 10)); t -= DAY) current++;
  const sorted = [...set].sort();
  let best = 0, run = 0, prev = null;
  sorted.forEach(k => { const ms = toMs(k); run = (prev !== null && ms - prev === DAY) ? run + 1 : 1; prev = ms; if(run > best) best = run; });
  return { current, best };
}
async function loadSidebarIdentityStats(){
  const rankEl = document.getElementById('sbIdRank');
  if(!rankEl || !currentUser || typeof sbClient === 'undefined') return;
  const streakEl = document.getElementById('sbIdStreak');
  const progLabel = document.getElementById('sbIdProgressLabel');
  const progFill = document.getElementById('sbIdProgressFill');
  const badgesEl = document.getElementById('sbIdBadges');
  const badgesRow = document.getElementById('sbIdBadgesRow');
  const uid = currentUser.id;
  const fmt = n => '$' + Math.round(n).toLocaleString('es-CO');
  const countOf = q => q.then(({ count, error }) => error ? 0 : (count || 0));
  const base = () => sbClient.from('user_colmillos_events').select('id', { count: 'exact', head: true }).eq('user_id', uid);
  const [visits, volRes, conn, ...counts] = await Promise.all([
    sbClient.from('user_colmillos_events').select('period_key').eq('user_id', uid).eq('event_type', 'daily_visit')
      .order('period_key', { ascending: false }).limit(1000),
    sbClient.from('user_exchange_volume').select('month,month_volume_usd,trade_count,current_rank').eq('user_id', uid).maybeSingle(),
    sbClient.from('user_exchange_connections').select('status,uid').eq('user_id', uid).eq('exchange', 'bitunix').maybeSingle(),
    ...['profile_completed', 'telegram_connected', 'bitunix_connected', 'trivia_correct', 'minigame_played']
      .map(t => countOf(base().eq('event_type', t))),
    countOf(base().like('event_type', 'purchase_%')),
  ]);
  if(currentUser?.id !== uid) return; // cerro sesion / cambio de cuenta mientras se leia

  // ---- racha
  const st = skcStreaks((visits.data || []).map(r => r.period_key));
  if(streakEl){
    streakEl.textContent = st.current === 1 ? '🔥 1 día' : `🔥 ${st.current} días`;
    streakEl.title = `Mejor racha: ${st.best} día${st.best === 1 ? '' : 's'}`;
  }

  // ---- rango + progreso
  const thisMonth = todayKeyUTC().slice(0, 7);
  const isAlfaFixed = uid === OWNER_USER_ID || (conn.data && TESTER_BITUNIX_UIDS.includes(conn.data.uid));
  const vol = volRes.data && volRes.data.month === thisMonth ? volRes.data : null;
  let rankIdx = -1, volume = 0;
  if(isAlfaFixed) rankIdx = SKC_RANKS.length - 1;
  else if(vol){ volume = Number(vol.month_volume_usd || 0); rankIdx = SKC_RANKS.findIndex(r => r.id === vol.current_rank); }
  rankEl.textContent = rankIdx >= 0 ? `${SKC_RANKS[rankIdx].icon} ${SKC_RANKS[rankIdx].name}` : 'Sin rango';
  let pct = 0, label;
  if(rankIdx === SKC_RANKS.length - 1){ pct = 100; label = 'Rango máximo este mes 👑'; }
  else if(!conn.data || conn.data.status !== 'connected'){
    label = conn.data ? 'Conexión con Bitunix en revisión' : 'Conecta Bitunix para empezar a subir';
  } else if(rankIdx < 0){ label = 'Tu 1ª operación del mes te da Cría'; }
  else {
    const cur = SKC_RANKS[rankIdx], next = SKC_RANKS[rankIdx + 1];
    pct = Math.max(0, Math.min(100, (volume - cur.min) / (next.min - cur.min) * 100));
    label = `Te faltan ${fmt(next.min - volume)} para ${next.name}`;
  }
  if(progLabel) progLabel.textContent = label;
  if(progFill) progFill.style.width = pct.toFixed(1) + '%';

  // ---- insignias
  const c = {
    profile_completed: counts[0], telegram_connected: counts[1], bitunix_connected: counts[2],
    trivia_correct: counts[3], minigame_played: counts[4], purchase: counts[5], bestStreak: st.best,
  };
  const earned = SKC_BADGES.filter(b => b.test(c));
  if(badgesEl) badgesEl.textContent = `🏅 ${earned.length} / ${SKC_BADGES.length}`;
  if(badgesRow) badgesRow.title = SKC_BADGES.map(b => (b.test(c) ? '✅ ' : '🔒 ') + b.name).join('\n');
}

/* ---- caja de estado dentro de la cajita "Rango de Manada" (Fase 3, shell vacio) - reusa la
   misma conexion de Bitunix de arriba, todavia sin lectura de volumen real (Fase 2 pendiente
   de si Bitunix ofrece una API para su panel de afiliados) ---- */
const rankStatusText = document.getElementById('rankStatusText');
const rankConnectBitunixBtn = document.getElementById('rankConnectBitunixBtn');
async function loadRankStatus(){
  if(!rankStatusText) return; // la caja vive en la categoria 'rangos' (no existe en paginas propias sin ella)
  if(!currentUser){
    rankStatusText.textContent = 'Inicia sesión y conecta tu cuenta de Bitunix para empezar a sumar rango.';
    rankConnectBitunixBtn.style.display = 'inline-flex';
    rankConnectBitunixBtn.textContent = '🦈 Conectar Bitunix';
    return;
  }
  if(currentUser.id === OWNER_USER_ID){
    updateBitunixPillStatus('connected');
    rankConnectBitunixBtn.style.display = 'none';
    rankStatusText.textContent = '✅ Bitunix conectado — Alfa (cuenta del dueño).';
    document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
      step.classList.toggle('active', step.dataset.rank === 'alfa');
    });
    return;
  }
  const { data, error } = await sbClient.from('user_exchange_connections')
    .select('status,uid').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
  if(error){ console.warn('no se pudo revisar el estado de Bitunix para el rango', error); return; }
  if(data && TESTER_BITUNIX_UIDS.includes(data.uid)){
    updateBitunixPillStatus('connected');
    rankConnectBitunixBtn.style.display = 'none';
    rankStatusText.textContent = `✅ Bitunix conectado (UID ${data.uid}) — Alfa (cuenta de prueba).`;
    document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
      step.classList.toggle('active', step.dataset.rank === 'alfa');
    });
    return;
  }
  updateBitunixPillStatus(data ? data.status : null);
  if(!data){
    rankStatusText.textContent = 'Conecta tu cuenta de Bitunix para empezar a sumar rango.';
    rankConnectBitunixBtn.style.display = 'inline-flex';
    rankConnectBitunixBtn.textContent = '🦈 Conectar Bitunix';
  } else if(data.status === 'connected'){
    rankConnectBitunixBtn.style.display = 'none';
    const { data: vol, error: volErr } = await sbClient.from('user_exchange_volume')
      .select('month,trade_count,month_volume_usd,current_rank').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
    if(volErr) console.warn('no se pudo leer el volumen de Bitunix', volErr);
    if(vol){
      const volFmt = Number(vol.month_volume_usd || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 });
      const rankLabel = { sin_rango: 'Sin rango todavía', cria: 'Cría', explorador: 'Explorador', cazador: 'Cazador', depredador: 'Depredador', alfa: 'Alfa' }[vol.current_rank] || vol.current_rank;
      rankStatusText.textContent = `✅ Bitunix conectado (UID ${data.uid}) — ${rankLabel} este mes, con $${volFmt} de volumen (${vol.trade_count} operación${vol.trade_count === 1 ? '' : 'es'}).`;
      document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
        step.classList.toggle('active', step.dataset.rank === vol.current_rank);
      });
    } else {
      rankStatusText.textContent = '✅ Bitunix conectado (UID ' + data.uid + ') — en cuanto hagas tu primera operación de este mes, tu rango empieza a contar.';
    }
  } else if(data.status === 'rejected'){
    rankStatusText.textContent = '⚠️ Tu solicitud de conexión no se pudo validar.';
    rankConnectBitunixBtn.style.display = 'inline-flex';
    rankConnectBitunixBtn.textContent = 'Revisar en Bitunix →';
  } else {
    rankStatusText.textContent = '⏳ Tu conexión con Bitunix está en revisión.';
    rankConnectBitunixBtn.style.display = 'inline-flex';
    rankConnectBitunixBtn.textContent = 'Ver estado →';
  }
}
rankConnectBitunixBtn?.addEventListener('click', openBitunixModal);
document.querySelector('.cat-overview-card[data-category="rangos"]').addEventListener('click', loadRankStatus);

/* ===================================================================================
   COLMILLOS: moneda de coleccion por USAR la plataforma (visitar, conectar Telegram/
   Bitunix, completar el perfil) - a proposito NUNCA por volumen de trading, para no repetir
   el error de BCD de empujar a sobreoperar por puntos (ver docs/referencia-bcd-dashboard.md).
   Totalmente aparte del rango de "Rango de Manada". Ledger append-only en
   user_colmillos_events (ver scripts/sql/create_colmillos.sql) - el saldo es la suma de las
   filas propias; period_key deduplica (fecha para diarios, 'once' para hitos de una sola vez).
   =================================================================================== */
const colmillosWalletBtn = document.getElementById('colmillosWalletBtn');
const colmillosWalletBalance = document.getElementById('colmillosWalletBalance');

function todayKeyUTC(){ return new Date().toISOString().slice(0, 10); }

// registro de uso para el panel de admin (ver scripts/sql/create_admin_dashboard.sql) -
// fire-and-forget, nunca bloquea la navegacion ni molesta al usuario si falla. El
// unique(user_id,category,period_key) deduplica solo (on conflict do nothing): entrar 10
// veces a la misma categoria el mismo dia cuenta como un solo "activo hoy" en esa categoria.
function logToolUsage(category){
  if(!currentUser || !category) return;
  sbClient.from('tool_usage_events').insert({
    user_id: currentUser.id, category, period_key: todayKeyUTC(),
  }).then(({ error }) => {
    if(error && error.code !== '23505') console.warn('no se pudo registrar el uso de', category, error);
  });
}

/* Supabase (PostgREST) devuelve como MAXIMO 1000 filas por pedido, aunque no se le ponga
   limite - y el ledger de Sharkoins tiene una fila por cada premio, compra, apuesta, etc. Una
   cuenta activa pasa las 1000 filas rapido, y desde ahi el saldo salia mal y la tienda
   "olvidaba" compras (aparecia todo sin comprar y los botones de comprar bloqueados). Por eso
   todo lo que necesita el ledger COMPLETO lo lee con esto, de a paginas de 1000. */
async function fetchAllColmLedger(columns){
  // se sigue pidiendo hasta que llegue una pagina VACIA (no "una pagina con menos de 1000"):
  // si el tope del servidor fuera menor a 1000, cortar en la primera pagina corta dejaria
  // afuera un pedazo del ledger y el saldo saldria mal otra vez
  const PAGE = 1000;
  let all = [];
  for(let from = 0; ; ){
    const { data, error } = await sbClient.from('user_colmillos_events').select(columns)
      .eq('user_id', currentUser.id).order('id').range(from, from + PAGE - 1);
    if(error) return { data: null, error };
    if(!data || !data.length) return { data: all, error: null };
    all = all.concat(data);
    from += data.length;
  }
}

async function loadColmillosBalance(bump){
  if(!currentUser){ colmillosWalletBtn.style.display = 'none'; return; }
  const { data, error } = await fetchAllColmLedger('amount');
  if(error){ console.warn('no se pudo leer el saldo de colmillos', error); return; }
  const total = (data || []).reduce((sum, row) => sum + row.amount, 0);
  colmillosWalletBalance.textContent = total.toLocaleString('es-CO');
  colmillosWalletBtn.style.display = 'inline-flex';
  if(bump){
    colmillosWalletBtn.classList.remove('bump');
    void colmillosWalletBtn.offsetWidth; // fuerza reflow para que la animacion se pueda repetir
    colmillosWalletBtn.classList.add('bump');
  }
}

async function awardColmillos(eventType, periodKey, amount){
  if(!currentUser) return;
  const { data, error } = await sbClient.from('user_colmillos_events')
    .insert({ user_id: currentUser.id, event_type: eventType, period_key: periodKey, amount })
    .select();
  if(error){
    if(error.code !== '23505') console.warn('no se pudo registrar colmillos de ' + eventType, error); // 23505 = ya se gano (hoy o antes), es normal
    return;
  }
  if(data && data.length) loadColmillosBalance(true);
}

/* Colmillos: el codigo de esta pagina se movio a assets/js/colmillos.js (carga deferred, ver </body>) para no pesar en la carga inicial del sitio - todayKeyUTC/loadColmillosBalance/awardColmillos de arriba se quedan aqui porque los usa el login antes de que ese archivo cargue */
