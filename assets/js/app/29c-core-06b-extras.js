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

/* ---- lo ultimo que se supo de las conexiones se guarda en el navegador (solo el estado, ningun dato de la cuenta): al recargar, las
   pildoras salen de una vez como estaban (lo pinta un script chiquito junto a ellas en index.html) y luego se confirma con la base ---- */
const SKC_CONEX_KEY = 'skc-conexiones';
function skcGuardaConexion(clave, valor){
  try{
    if(!currentUser){ localStorage.removeItem(SKC_CONEX_KEY); return; }
    let c = JSON.parse(localStorage.getItem(SKC_CONEX_KEY) || 'null');
    if(!c || c.id !== currentUser.id) c = { id: currentUser.id };
    c[clave] = valor; localStorage.setItem(SKC_CONEX_KEY, JSON.stringify(c));
  }catch(e){ /* sin localStorage: solo se pierde el pintado inmediato */ }
}
// "no hay usuario" puede ser de verdad, o que la sesion guardada no se ha podido renovar (red lenta): en ese caso todavia no se sabe
function skcSesionEnDuda(){
  if(currentUser) return false;
  if(!window.skcAuthDone) return true;
  try{ return !!localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token'); }catch(e){ return false; }
}
// si la base no responde (corte, red lenta) se vuelve a intentar sola: a los 2, 6 y 15 segundos
const skcIntentos = {};
function skcReintenta(clave, fn){
  const n = skcIntentos[clave] || 0; if(n > 2) return;
  skcIntentos[clave] = n + 1;
  setTimeout(() => { if(currentUser) fn(); }, [2000, 6000, 15000][n]);
}

const openTelegramPillBtnEl = document.getElementById('openTelegramPillBtn');
function updateTelegramPillStatus(connected){
  skcGuardaConexion('telegram', !!connected);
  openTelegramPillBtnEl.classList.remove('revisando');
  openTelegramPillBtnEl.classList.toggle('connected', !!connected);
  openTelegramPillBtnEl.title = connected ? '🔵 Telegram conectado' : '⚪ Telegram desconectado — haz clic para conectar';
  if(typeof skcAvisoPinta === 'function') skcAvisoPinta(); // interruptor del aviso de racha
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
    // (is linked_at null: un Telegram YA conectado no se borra nunca desde aca, solo con "Desconectar")
    await sbClient.from('user_telegram_links').delete().eq('user_id', currentUser.id).is('linked_at', null);
    const { error } = await sbClient.from('user_telegram_links').insert({ user_id: currentUser.id, link_code: code });
    if(error){
      if(error.code === '23505'){ setTimeout(loadTelegramStatus, 0); return; } // ya tenia uno conectado: volver a leer
      telegramConnectBtn.textContent = '🔗 Conectar Telegram';
      telegramConnectBtn.removeAttribute('aria-disabled');
      alert(friendlyErrMsg(error));
      return;
    }
    setTelegramLinkCode(code);
  })();
  try { await telegramCodeGenInFlight; } finally { telegramCodeGenInFlight = null; }
}

// conCodigo = la ventana esta abierta: si no esta conectado, se prepara el codigo. Al cargar la pagina solo se lee, no se escribe nada
async function loadTelegramStatus(conCodigo){
  if(!currentUser){ if(!skcSesionEnDuda()) updateTelegramPillStatus(false); return; }
  const uid = currentUser.id;
  const { data, error } = await sbClient.from('user_telegram_links')
    .select('link_code,linked_at').eq('user_id', uid).maybeSingle();
  if(!currentUser || currentUser.id !== uid) return; // cerro sesion mientras se leia
  if(error){ console.warn('no se pudo revisar el estado de Telegram', error); skcReintenta('telegram', () => loadTelegramStatus(conCodigo)); return; }
  skcIntentos.telegram = 0;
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
    if(conCodigo === true) await ensureTelegramLinkCode();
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
    loadTelegramStatus(true);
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
  await loadTelegramStatus(true);
  if(telegramConnected.style.display === 'none'){
    telegramCheckMsg.textContent = 'Todavía no se conecta. El robot que revisa los mensajes del bot corre cada ~5 minutos — si le acabas de dar Start, espera un poco y vuelve a intentar.';
  }
});

telegramDisconnectBtn.addEventListener('click', async () => {
  if(!currentUser) return;
  await sbClient.from('user_telegram_links').delete().eq('user_id', currentUser.id);
  loadTelegramStatus(true);
  skcGraficoCuenta('/telegram').catch(() => {}); // las alertas de Grafico Pro dejan de llegar ahi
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
  skcGuardaConexion('bitunix', status || '');
  openBitunixPillBtnEl.classList.remove('connected', 'pending', 'rejected', 'revisando');
  if(status) openBitunixPillBtnEl.classList.add(status);
  openBitunixPillBtnEl.title = BITUNIX_PILL_TITLES[status] || '⚪ Bitunix desconectado — haz clic para conectar';
}

// cuenta del dueño (Juan): el Partner API de Bitunix solo reporta volumen de SUS REFERIDOS,
// nunca de la cuenta del propio socio - por diseño de Bitunix, nunca va a aparecer en
// queryPnlAndTradeCnt. Por eso esta cuenta especifica se muestra siempre conectada/Alfa sin
// pasar por user_exchange_connections/user_exchange_volume, para que el robot nunca la toque.
const OWNER_USER_ID = 'e4309251-6078-4233-aab3-6ab8d6c624e1';

// el probador tambien se muestra siempre conectado y Megalodon, por su cuenta del sitio: SKCAcceso.PROBADORES (assets/js/acceso.js)
const skcEsProbador = () => !!currentUser && SKCAcceso.PROBADORES.includes(currentUser.id);

async function loadBitunixStatus(){
  if(!currentUser){ if(!skcSesionEnDuda()) updateBitunixPillStatus(null); return; }
  if(currentUser.id === OWNER_USER_ID){
    updateBitunixPillStatus('connected');
    document.getElementById('bitunixConnectedUid').textContent = 'tu cuenta';
    bitunixShowState('connected');
    if(typeof awardColmillos === 'function') awardColmillos('bitunix_connected', 'once', 70);
    loadBitunixApiSyncStatus();
    return;
  }
  bitunixErrorEl.style.display = 'none';
  const uid = currentUser.id;
  const { data, error } = await sbClient.from('user_exchange_connections')
    .select('connect_path,uid,status,review_note').eq('user_id', uid).eq('exchange', 'bitunix').maybeSingle();
  if(!currentUser || currentUser.id !== uid) return; // cerro sesion mientras se leia
  if(error){ console.warn('no se pudo revisar el estado de Bitunix', error); skcReintenta('bitunix', loadBitunixStatus); return; }
  skcIntentos.bitunix = 0;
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
  if(skcEsProbador()){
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
  // la clave personal todavia es solo para Juan (el servidor no se la recibe a nadie mas): a los demas no se les pide algo que va a fallar. Sus operaciones
  // cerradas llegan solas a la Bitacora cada noche con su UID
  const conClave = SKCAcceso.esDueno();
  bitunixApiNotConnected.style.display = conClave ? '' : 'none'; bitunixApiNotConnected.previousElementSibling.style.display = conClave ? '' : 'none';
  try{
    const { data, error } = await sbClient.from('trade_journal_sync')
      .select('status,api_key_hint').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
    if(error){ console.warn('no se pudo revisar el estado de la lectura de operaciones', error); return; }
    bitunixApiSyncStatus = data ? data.status : 'disconnected';
    const isConnected = bitunixApiSyncStatus === 'connected';
    bitunixApiNotConnected.style.display = isConnected || !conClave ? 'none' : 'block';
    if(isConnected) bitunixApiNotConnected.previousElementSibling.style.display = '';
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
   "Traer operación real": botón reusable en Futuros (USDT-M) y Rentabilidad (cerradas) - lee de trade_journal_trades (la misma tabla de la Bitácora, RLS: cada quien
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
  // en USDT-M el SL y el TP se escriben como % del capital = % que se mueve el precio x apalancamiento
  const lev = parseFloat(levSlider.value) || 1;
  if(t.entry_price && t.stop_loss){
    const slPct = Math.abs((t.side === 'long' ? (t.entry_price - t.stop_loss) : (t.stop_loss - t.entry_price)) / t.entry_price) * 100 * lev;
    slInput.value = slPct.toFixed(2); slInput.dispatchEvent(new Event('input'));
  }
  if(t.entry_price && t.take_profit){
    const tpPct = Math.abs((t.side === 'long' ? (t.take_profit - t.entry_price) : (t.entry_price - t.take_profit)) / t.entry_price) * 100 * lev;
    tpInput.value = tpPct.toFixed(2); tpInput.dispatchEvent(new Event('input'));
  }
  // la comision que de verdad pago, repartida entre abrir y cerrar (abierta: solo ha pagado la de abrir).
  // No se guarda como su comision habitual
  const notional = (t.qty || 0) * (t.entry_price || 0);
  if(t.fees > 0 && notional > 0){
    const pct = t.fees / notional * 100;
    if(t.status === 'open') futFeeIn.value = parseFloat(pct.toFixed(4));
    else futFeeIn.value = futFeeOut.value = parseFloat((pct / 2).toFixed(4));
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

bitunixSubmitBtn.addEventListener('click', async () => {
  if(!currentUser) return;
  const uid = bitunixUidInput.value.replace(/[\s#]|^uid:?/gi, '').replace(/^0+/, '');
  bitunixErrorEl.style.display = 'none';
  if(!uid){
    bitunixErrorEl.textContent = 'Escribe tu UID de Bitunix.';
    bitunixErrorEl.style.display = 'block';
    return;
  }
  if(!/^[1-9]\d{4,19}$/.test(uid)){
    bitunixErrorEl.textContent = 'El UID de Bitunix es solo números. Cópialo tal cual de tu perfil en Bitunix.';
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

/* ---- caja de estado dentro de la cajita "Rango de Manada" (Fase 3, shell vacio) - reusa la
   misma conexion de Bitunix de arriba, todavia sin lectura de volumen real (Fase 2 pendiente
   de si Bitunix ofrece una API para su panel de afiliados) ---- */
const rankStatusText = document.getElementById('rankStatusText');
const rankConnectBitunixBtn = document.getElementById('rankConnectBitunixBtn');
async function loadRankStatus(){
  if(!rankStatusText) return; // la caja vive en la categoria 'rangos' (no existe en paginas propias sin ella)
  // Juan (dic-2026): con Bitunix ya conectado la caja "✅ Bitunix conectado..." sobra (se veia fea):
  // solo se muestra cuando hay algo que hacer (conectar, revisar, en revision).
  const statusBox = document.getElementById('rankStatusBox');
  // y nunca antes de saberlo: la caja viene escondida en el HTML y aqui se muestra solo con la respuesta en la mano
  const showBox = on => { if(statusBox) statusBox.style.display = on ? '' : 'none'; };
  if(skcSesionEnDuda()){ showBox(false); return; }
  if(!currentUser){
    showBox(true);
    rankStatusText.textContent = 'Inicia sesión y conecta tu cuenta de Bitunix para empezar a sumar rango.';
    rankConnectBitunixBtn.style.display = 'inline-flex';
    rankConnectBitunixBtn.textContent = '🦈 Conectar Bitunix';
    return;
  }
  if(currentUser.id === OWNER_USER_ID){
    updateBitunixPillStatus('connected');
    rankConnectBitunixBtn.style.display = 'none';
    rankStatusText.textContent = '✅ Bitunix conectado — Megalodón (cuenta del dueño).';
    showBox(false);
    document.querySelectorAll('#rankRuler .rank-step').forEach(step => {
      step.classList.toggle('active', step.dataset.rank === 'alfa');
    });
    return;
  }
  const uid = currentUser.id;
  const { data, error } = await sbClient.from('user_exchange_connections')
    .select('status,uid').eq('user_id', uid).eq('exchange', 'bitunix').maybeSingle();
  if(!currentUser || currentUser.id !== uid) return; // cerro sesion mientras se leia
  if(error){ console.warn('no se pudo revisar el estado de Bitunix para el rango', error); skcReintenta('rango', loadRankStatus); return; }
  skcIntentos.rango = 0;
  showBox(true);
  if(data && skcEsProbador()){
    updateBitunixPillStatus('connected');
    rankConnectBitunixBtn.style.display = 'none';
    rankStatusText.textContent = `✅ Bitunix conectado (UID ${data.uid}) — Megalodón (cuenta de prueba).`;
    showBox(false);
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
    showBox(false);
    const { data: vol, error: volErr } = await sbClient.from('user_exchange_volume')
      .select('month,trade_count,month_volume_usd,current_rank').eq('user_id', currentUser.id).eq('exchange', 'bitunix').maybeSingle();
    if(volErr) console.warn('no se pudo leer el volumen de Bitunix', volErr);
    if(vol){
      const volFmt = Number(vol.month_volume_usd || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 });
      const rankLabel = { sin_rango: 'Sin rango todavía', cria: 'Tiburón Tigre', explorador: 'Tiburón Martillo', cazador: 'Tiburón Mako', depredador: 'Tiburón Toro', gran_blanco: 'Gran Tiburón Blanco', ballena: 'Tiburón Ballena', alfa: 'Megalodón' }[vol.current_rank] || vol.current_rank;
      rankStatusText.textContent = `✅ Bitunix conectado (UID ${data.uid}) — ${rankLabel} este mes. Llevas $${volFmt} de volumen este mes (${vol.trade_count} operación${vol.trade_count === 1 ? '' : 'es'}), que define tu rango del mes que viene.`;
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
   el error de BCD de empujar a sobreoperar por puntos (ver docs/referencia-bcd-dashboard.md del repo privado).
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
