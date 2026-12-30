// Modulo "core-04-cuenta" de lo que antes era assets/js/app.js (lineas 2854-3287), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ---- autenticación ---- */
let currentUser = null;

const authGate = document.getElementById('portfolioAuthGate');
const portfolioApp = document.getElementById('portfolioApp');

function translateAuthError(msg){
  if(!msg) return 'Ocurrió un error. Intenta de nuevo.';
  if(msg.includes('Invalid login credentials')) return 'Correo o contraseña incorrectos.';
  if(msg.includes('already registered') || msg.includes('already exists')) return 'Ya existe una cuenta con ese correo — intenta iniciar sesión.';
  if(msg.includes('Password should be at least')) return 'La contraseña debe tener al menos 6 caracteres.';
  if(msg.toLowerCase().includes('email')) return 'Revisa que el correo esté bien escrito.';
  return msg;
}

/* Nombre para mostrar: usa el username elegido al registrarse; si no hay
   (ej. cuentas creadas con Google), usa el nombre de Google; si tampoco,
   usa la parte del correo antes de la @ — nunca el correo completo. */
function getDisplayName(user){
  if(!user) return '';
  const meta = user.user_metadata || {};
  if(meta.username) return meta.username;
  if(meta.full_name) return meta.full_name;
  if(meta.name) return meta.name;
  return user.email ? user.email.split('@')[0] : 'Usuario';
}

document.getElementById('portfolioLogoutBtn')?.addEventListener('click', async () => {
  await sbClient.auth.signOut();
});

function renderAuthState(){
  const sbSession = document.getElementById('sbSession');
  const sbSessionEmail = document.getElementById('sbSessionEmail');
  const accountLoginBtn = document.getElementById('accountLoginBtn');
  const accountBarSession = document.getElementById('accountBarSession');
  const accountBarEmail = document.getElementById('accountBarEmail');
  const heroWelcomeEyebrow = document.getElementById('heroWelcomeEyebrow');
  // identidad del sidebar (avatar+nombre+acceso a perfil, ver .sb-identity en el CSS) - puramente
  // nuevo, solo lee currentUser igual que el resto de esta función, no cambia nada existente
  const sbIdentityGuest = document.getElementById('sbIdentityGuest');
  const sbIdentityUser = document.getElementById('sbIdentityUser');
  const sbIdentityName = document.getElementById('sbIdentityName');
  const sbIdentityMeta = document.getElementById('sbIdentityMeta');

  if(currentUser){
    if(heroWelcomeEyebrow) heroWelcomeEyebrow.textContent = 'Bienvenido, ' + getDisplayName(currentUser) + ' a';
    // authGate/portfolioApp/portfolioUserEmail viven en la ventana del Portafolio, que no existe
    // en las paginas propias (ver skcPageHas) - de ahi los "if"
    if(authGate) authGate.style.display = 'none';
    if(portfolioApp) portfolioApp.style.display = 'block';
    const portfolioUserEmailEl = document.getElementById('portfolioUserEmail');
    if(portfolioUserEmailEl) portfolioUserEmailEl.textContent = getDisplayName(currentUser);
    sbSession.style.display = 'flex';
    sbSessionEmail.textContent = getDisplayName(currentUser);
    accountLoginBtn.style.display = 'none';
    accountBarSession.style.display = 'flex';
    document.getElementById('accountBarLogout').style.display = '';
    accountBarEmail.textContent = getDisplayName(currentUser);
    document.getElementById('accountAdminBtn').style.display = (typeof OWNER_USER_ID !== 'undefined' && currentUser.id === OWNER_USER_ID) ? 'block' : 'none';
    document.getElementById('adminLiveToggle').style.display = (typeof OWNER_USER_ID !== 'undefined' && currentUser.id === OWNER_USER_ID) ? 'block' : 'none';
    if(sbIdentityGuest) sbIdentityGuest.style.display = 'none';
    if(sbIdentityUser) sbIdentityUser.style.display = 'block';
    if(sbIdentityName) sbIdentityName.textContent = getDisplayName(currentUser);
    if(sbIdentityMeta) sbIdentityMeta.style.display = 'flex';
    if(typeof loadPortfolios === 'function') loadPortfolios();
    if(typeof renderNotifAuthState === 'function') renderNotifAuthState();
    if(typeof delistWatchlistWidget !== 'undefined') delistWatchlistWidget.onAuthChange();
    if(typeof newlistWatchlistWidget !== 'undefined') newlistWatchlistWidget.onAuthChange();
    // colmillos.js es carga diferida (no <script defer>, para no pesar en cada visita - ver
    // comentario junto a ensureColmillosLoaded) - antes eso no importaba porque accountMiniBtn/
    // profileAvatarCircle eran detalles chiquitos que solo se pintaban si el archivo ya habia
    // cargado por otra razon. Ahora que sbIdentityAvatar (28-nov-2026) vive siempre visible en
    // el sidebar para cualquier usuario logueado, hay que pedir el archivo aqui mismo al
    // iniciar sesion para que el avatar no se quede en blanco.
    ensureColmillosLoaded().then(() => { if(typeof loadAccountMiniAvatar === 'function') loadAccountMiniAvatar(); });
  } else {
    if(heroWelcomeEyebrow) heroWelcomeEyebrow.textContent = 'Bienvenido a';
    if(authGate) authGate.style.display = 'block';
    if(portfolioApp) portfolioApp.style.display = 'none';
    if(typeof portfolioDetail !== 'undefined'){ selectedPortfolio = null; portfolioDetail.style.display = 'none'; }
    sbSession.style.display = 'none';
    accountLoginBtn.style.display = 'block';
    accountBarSession.style.display = 'none';
    document.getElementById('accountBarLogout').style.display = 'none';
    document.getElementById('accountAdminBtn').style.display = 'none';
    document.getElementById('adminLiveToggle').style.display = 'none';
    if(sbIdentityGuest) sbIdentityGuest.style.display = 'flex';
    if(sbIdentityUser) sbIdentityUser.style.display = 'none';
    if(sbIdentityMeta) sbIdentityMeta.style.display = 'none';
    if(typeof skcApplyRankFrame === 'function') skcApplyRankFrame(-1); // marco de rango (29d-core-06c-progreso.js)
    if(SKC_LAB && !SKCAcceso.esDueno()) location.reload(); // Juan cerro sesion: el Laboratorio se va con el
    if(typeof skcRefreshProgressPage === 'function') skcRefreshProgressPage();
    if(typeof renderNotifAuthState === 'function') renderNotifAuthState();
    if(typeof COLM_EQUIPPED_DEFAULT !== 'undefined') colmillosEquippedState = { ...COLM_EQUIPPED_DEFAULT };
    if(typeof renderAccountMiniAvatar === 'function') renderAccountMiniAvatar();
  }
}
document.getElementById('sbIdentityGuest').addEventListener('click', () => { if(typeof openAuthModal === 'function') openAuthModal(); });
// sbIdentityUser (la tarjeta de identidad logueada) ya NO es clicable (28-nov-2026, pedido de
// Juan): "ese botón no debería existir ahí" - para editar perfil se usa el círculo de cuenta del
// topbar (su dropdown ya tiene "⚙️ Mi perfil", ver accountBarProfileBtn), sin tocar esa lógica.
document.getElementById('sbSessionLogout').addEventListener('click', async () => {
  await sbClient.auth.signOut();
});
document.getElementById('accountBarLogout').addEventListener('click', async () => {
  await sbClient.auth.signOut();
  accountMiniDropdown.classList.remove('open');
});

/* ---- cierra los OTROS menucitos circulares de la topbar (cuenta/tema/ayuda/notificaciones)
   al abrir uno nuevo - Juan: "si abro un botoncito de arriba y luego abro otro, el otro se
   queda como abierto detras... deberia cerrarse y solo quedar abierto uno". function (no
   const) para que quede hoisteada y la pueda llamar el bloque de notifMiniBtn mas abajo en el
   archivo sin problema, aunque se declare mucho despues textualmente. */
function closeOtherMiniDropdowns(exceptDropdownId){
  // tema/ayuda ahora viven ANIDADOS dentro del menu de cuenta (submenus tipo flyout), asi que
  // abrir cualquiera de los dos nunca debe cerrar a su padre (accountMiniDropdown) - por eso
  // exceptDropdownId puede venir como un solo id o un array de ids a dejar abiertos.
  const keepOpen = Array.isArray(exceptDropdownId) ? exceptDropdownId : [exceptDropdownId];
  ['accountMiniDropdown', 'themeMiniDropdown', 'helpMiniDropdown', 'notifMiniDropdown'].forEach((ddId) => {
    if (keepOpen.indexOf(ddId) !== -1) return;
    const dd = document.getElementById(ddId);
    if (dd && dd.classList.contains('open')) {
      dd.classList.remove('open');
      const btnId = ddId.replace('Dropdown', 'Btn');
      const btn = document.getElementById(btnId);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---- menú desplegable del botón circular de cuenta ---- */
const accountMiniBtn = document.getElementById('accountMiniBtn');
const accountMiniDropdown = document.getElementById('accountMiniDropdown');
accountMiniBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeOtherMiniDropdowns('accountMiniDropdown');
  const isOpen = accountMiniDropdown.classList.toggle('open');
  accountMiniBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  fitAccountMenus();
});
document.addEventListener('click', (e) => {
  if(accountMiniDropdown.classList.contains('open') && !accountMiniDropdown.contains(e.target) && e.target !== accountMiniBtn){
    accountMiniDropdown.classList.remove('open');
    accountMiniBtn.setAttribute('aria-expanded', 'false');
  }
});
document.getElementById('accountBarProfileBtn').addEventListener('click', () => {
  accountMiniDropdown.classList.remove('open');
});

/* Submenus de cuenta (Color del sitio / Ayuda): que SIEMPRE quepan en la pantalla. En computador el panel de
   al lado se corre hacia arriba lo que le falte por debajo; en celular (se abre dentro del mismo menu) el
   menu completo no pasa del borde de abajo y se desliza por dentro. */
function fitAccountMenus(){
  if(!accountMiniDropdown.classList.contains('open')) return;
  const gap = 12, vh = window.innerHeight;
  const inline = matchMedia('(max-width:620px)').matches;
  accountMiniDropdown.style.maxHeight = inline ? Math.max(220, vh - accountMiniDropdown.getBoundingClientRect().top - gap) + 'px' : '';
  ['themeMiniDropdown', 'helpMiniDropdown'].forEach((id) => {
    const fly = document.getElementById(id);
    if(!fly) return;
    fly.style.top = '';
    if(inline || !fly.classList.contains('open')) return;
    const r = fly.getBoundingClientRect();
    const up = Math.min(r.bottom - (vh - gap), r.top - gap);
    if(up > 0) fly.style.top = -Math.round(up) + 'px';
  });
}
/* en celular, al abrir un submenu, dejarlo a la vista */
function showAccountSubmenu(btn, isOpen){
  fitAccountMenus();
  if(isOpen && accountMiniDropdown.scrollHeight > accountMiniDropdown.clientHeight + 2){
    accountMiniDropdown.scrollTop += btn.getBoundingClientRect().top - accountMiniDropdown.getBoundingClientRect().top - 10;
  }
}
window.addEventListener('resize', fitAccountMenus);

/* ---- menú desplegable del selector de tema (paleta 🎨) - mismo patrón que cuenta/ayuda.
   SKC_THEMES y applySkcTheme vienen del <script> de arriba de <head> (ver comentario ahí) -
   ese ya aplicó el tema guardado antes de pintar la página; aquí solo se construye el menú y
   se marca cuál quedó activo */
const themeMiniBtn = document.getElementById('themeMiniBtn');
const themeMiniDropdown = document.getElementById('themeMiniDropdown');
themeMiniBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeOtherMiniDropdowns(['themeMiniDropdown', 'accountMiniDropdown']);
  const isOpen = themeMiniDropdown.classList.toggle('open');
  themeMiniBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  showAccountSubmenu(themeMiniBtn, isOpen);
});
document.addEventListener('click', (e) => {
  if(themeMiniDropdown.classList.contains('open') && !themeMiniDropdown.contains(e.target) && e.target !== themeMiniBtn && !themeMiniBtn.contains(e.target)){
    themeMiniDropdown.classList.remove('open');
    themeMiniBtn.setAttribute('aria-expanded', 'false');
  }
});
(function(){
  let savedTheme = window.SKC_THEME_DEFAULT;
  try { savedTheme = localStorage.getItem('skc-theme') || window.SKC_THEME_DEFAULT; } catch(e) {}
  const themeBtns = document.querySelectorAll('.theme-option-btn');
  themeBtns.forEach((btn) => {
    if (btn.dataset.theme === savedTheme) btn.classList.add('active');
    btn.addEventListener('click', () => {
      const id = btn.dataset.theme;
      window.applySkcTheme(id);
      try { localStorage.setItem('skc-theme', id); } catch(e) {}
      themeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      themeMiniDropdown.classList.remove('open');
      themeMiniBtn.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ---- menú desplegable del botón circular de ayuda ("?") - mismo patrón que el de cuenta de
   arriba. Las 3 herramientas que abre (openGlossaryModal/openMistakesModal/openManualModal)
   están declaradas más abajo en el archivo, pero al ser "function" (no const/let) quedan
   hoisteadas y disponibles igual desde aquí */
const helpMiniBtn = document.getElementById('helpMiniBtn');
const helpMiniDropdown = document.getElementById('helpMiniDropdown');
helpMiniBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeOtherMiniDropdowns(['helpMiniDropdown', 'accountMiniDropdown']);
  const isOpen = helpMiniDropdown.classList.toggle('open');
  helpMiniBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  showAccountSubmenu(helpMiniBtn, isOpen);
});
document.addEventListener('click', (e) => {
  if(helpMiniDropdown.classList.contains('open') && !helpMiniDropdown.contains(e.target) && e.target !== helpMiniBtn){
    helpMiniDropdown.classList.remove('open');
    helpMiniBtn.setAttribute('aria-expanded', 'false');
  }
});
document.getElementById('helpOpenGlossaryBtn').addEventListener('click', () => {
  helpMiniDropdown.classList.remove('open');
  openGlossaryModal();
  markSidebarToolActive('glosario');
});
document.getElementById('helpOpenMistakesBtn').addEventListener('click', () => {
  helpMiniDropdown.classList.remove('open');
  openMistakesModal();
  markSidebarToolActive('mistakes');
});
document.getElementById('helpOpenManualBtn').addEventListener('click', () => {
  helpMiniDropdown.classList.remove('open');
  openManualModal();
  markSidebarToolActive('manual');
});
document.getElementById('helpOpenGuiasBtn').addEventListener('click', () => {
  helpMiniDropdown.classList.remove('open');
  showCategoryDetail('guias');
});

/* ---- login: pantalla real "Portilla neón" (/login/) ----
   Reemplaza el modal de correo/contraseña de toda la vida: openAuthModal()
   es la función que casi todo el sitio llama para pedir inicio de sesión
   (cuenta, reseñas, Mi Arrecife, Zona de Caza, etc.), así que redefinirla
   aquí basta para mandar cualquier "Iniciar sesión" del sitio a /login/,
   con ?next= para volver exactamente a donde estaba el usuario. */
function openAuthModal(){
  const next = window.location.pathname + window.location.search + window.location.hash;
  window.location.href = '/login/?next=' + encodeURIComponent(next);
}
document.getElementById('accountLoginBtn').addEventListener('click', () => {
  document.getElementById('accountMiniDropdown').classList.remove('open');
  openAuthModal();
});
document.getElementById('portfolioLoginPromptBtn')?.addEventListener('click', openAuthModal);

/* ---- modal de perfil (cambiar nombre de usuario) ---- */
const profileModal = document.getElementById('profileModal');
const profilePanel = profileModal.querySelector('.modal-panel');
const closeProfile = document.getElementById('closeProfile');

// correo escondido por defecto (puntos) con un ojito para revelarlo - pensado para cuando
// alguien comparte pantalla sin querer mostrar su correo. Siempre arranca oculto cada vez
// que se abre el modal, nunca se queda "revelado" de una vez anterior.
const PROFILE_EMAIL_MASK = '••••••••••••';
let profileEmailRevealed = false;
function renderProfileEmail(){
  const el = document.getElementById('profileEmailDisplay');
  const btn = document.getElementById('profileEmailToggleBtn');
  const email = currentUser ? currentUser.email : '—';
  if(!currentUser){ el.textContent = email; btn.style.display = 'none'; return; }
  btn.style.display = '';
  el.textContent = profileEmailRevealed ? email : PROFILE_EMAIL_MASK;
  btn.textContent = profileEmailRevealed ? '🙈' : '👁️';
  btn.title = profileEmailRevealed ? 'Ocultar correo' : 'Mostrar correo';
  btn.setAttribute('aria-label', btn.title);
}
document.getElementById('profileEmailToggleBtn').addEventListener('click', () => {
  profileEmailRevealed = !profileEmailRevealed;
  renderProfileEmail();
});
function openProfileModal(){
  const meta = (currentUser && currentUser.user_metadata) || {};
  document.getElementById('profileUsernameInput').value = meta.username || '';
  profileEmailRevealed = false;
  renderProfileEmail();
  document.getElementById('profileError').classList.remove('show');
  document.getElementById('profileSuccess').classList.remove('show');
  if(typeof renderAccountMiniAvatar === 'function') renderAccountMiniAvatar();
  openModalGeneric(profileModal, profilePanel, closeProfile);
}
function closeProfileModal(){ profileEmailRevealed = false; closeModalGeneric(profileModal); }
closeProfile.addEventListener('click', closeProfileModal);
document.getElementById('profileChangeAvatarBtn').addEventListener('click', () => {
  closeProfileModal();
  ensureColmillosLoaded().then(() => {
    setTimeout(() => { if(typeof showColmillosPage === 'function') showColmillosPage(); }, 200);
  });
});

/* ---- modal de Telegram (conectar/gestionar) - se abre desde Mi perfil o desde la
   pildora "Telegram" de la barra superior ---- */
const telegramModal = document.getElementById('telegramModal');
const telegramPanel = telegramModal.querySelector('.modal-panel');
const closeTelegram = document.getElementById('closeTelegram');
function openTelegramModal(){
  if(typeof loadTelegramStatus === 'function') loadTelegramStatus(true);
  if(typeof startTelegramAutoRefresh === 'function') startTelegramAutoRefresh();
  openModalGeneric(telegramModal, telegramPanel, closeTelegram);
}
function closeTelegramModal(){
  if(typeof stopTelegramAutoRefresh === 'function') stopTelegramAutoRefresh();
  closeModalGeneric(telegramModal);
}
closeTelegram.addEventListener('click', closeTelegramModal);
telegramModal.addEventListener('click', (e) => { if(e.target === telegramModal) closeTelegramModal(); });
document.getElementById('openTelegramPillBtn').addEventListener('click', openTelegramModal);
document.getElementById('openTelegramFromProfileBtn').addEventListener('click', () => {
  closeProfileModal();
  setTimeout(openTelegramModal, 200);
});
profileModal.addEventListener('click', (e) => { if(e.target === profileModal) closeProfileModal(); });
document.getElementById('sbSessionProfileBtn').addEventListener('click', openProfileModal);
document.getElementById('accountBarProfileBtn').addEventListener('click', openProfileModal);

/* ---- modal legal (terminos, privacidad, cookies) ---- */
const legalModal = document.getElementById('legalModal');
const legalPanel = legalModal.querySelector('.modal-panel');
const closeLegal = document.getElementById('closeLegal');
const LEGAL_TABS = ['terminos', 'privacidad', 'cookies'];
function setLegalTab(tab){
  document.querySelectorAll('#legalTabs .auth-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.legal === tab));
  LEGAL_TABS.forEach(id => {
    const panel = document.getElementById('legalPanel' + id.charAt(0).toUpperCase() + id.slice(1));
    if(panel) panel.style.display = (id === tab) ? 'block' : 'none';
  });
  legalPanel.scrollTop = 0;
}
function openLegalModal(tab){
  setLegalTab(tab || 'terminos');
  openModalGeneric(legalModal, legalPanel, closeLegal);
}
function closeLegalModal(){ closeModalGeneric(legalModal); }
closeLegal.addEventListener('click', closeLegalModal);
legalModal.addEventListener('click', (e) => { if(e.target === legalModal) closeLegalModal(); });
document.querySelectorAll('#legalTabs .auth-tab').forEach(btn => {
  btn.addEventListener('click', () => setLegalTab(btn.dataset.legal));
});
document.querySelectorAll('.legal-footer-link, .legal-inline-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openLegalModal(link.dataset.legal);
  });
});

document.getElementById('profileSaveBtn').addEventListener('click', async () => {
  const newUsername = document.getElementById('profileUsernameInput').value.trim();
  const errEl = document.getElementById('profileError');
  const okEl = document.getElementById('profileSuccess');
  errEl.classList.remove('show'); okEl.classList.remove('show');
  if(!newUsername){ errEl.textContent = 'Escribe un nombre de usuario.'; errEl.classList.add('show'); return; }
  const btn = document.getElementById('profileSaveBtn');
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = 'Guardando...';
  try{
    const { data, error } = await sbClient.auth.updateUser({ data: { username: newUsername } });
    if(error) throw error;
    currentUser = data.user;
    renderAuthState();
    if(typeof awardColmillos === 'function') awardColmillos('profile_completed', 'once', 30);
    okEl.textContent = 'Nombre de usuario actualizado.';
    okEl.classList.add('show');
  } catch(err){
    errEl.textContent = translateAuthError(err.message);
    errEl.classList.add('show');
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
});

/* ---- eliminar cuenta: borra todos los datos del usuario (sus portafolios) de forma
   autoservida, ya mismo, con las mismas politicas de RLS que ya usa el simulador para
   que cada quien solo pueda tocar lo suyo. El registro de acceso (correo/contraseña en
   auth.users) solo lo puede borrar la service_role key, que nunca vive en el navegador
   por seguridad - por eso, si existe la funcion Edge "delete-account" (ver
   supabase/functions/delete-account/) la llama para terminar de cerrarlo del todo; si
   esa funcion aun no esta desplegada, los datos igual quedan borrados y se le pide al
   usuario escribir para cerrar el acceso manualmente. */
document.getElementById('profileDeleteBtn').addEventListener('click', () => {
  document.getElementById('profileDeleteConfirm').style.display = 'block';
  document.getElementById('profileDeleteError').classList.remove('show');
});
document.getElementById('profileDeleteCancelBtn').addEventListener('click', () => {
  document.getElementById('profileDeleteConfirm').style.display = 'none';
});
document.getElementById('profileDeleteConfirmBtn').addEventListener('click', async () => {
  if(!currentUser) return;
  const btn = document.getElementById('profileDeleteConfirmBtn');
  const errEl = document.getElementById('profileDeleteError');
  errEl.classList.remove('show');
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = 'Eliminando...';
  try{
    // primero lo de Grafico Pro (otro servidor): si no contesta no se borra nada a medias
    if(!await skcGraficoCuenta('/borrar').catch(() => false)) throw new Error('No se pudieron borrar los dibujos y alertas de Gráfico Pro. Intenta otra vez en un minuto.');
    const { data: userPortfolios, error: listErr } = await sbClient.from('portfolios').select('id').eq('user_id', currentUser.id);
    if(listErr) throw listErr;
    const ids = (userPortfolios || []).map(p => p.id);
    if(ids.length){
      const { error: itemsErr } = await sbClient.from('portfolio_items').delete().in('portfolio_id', ids);
      if(itemsErr) throw itemsErr;
      const { error: portErr } = await sbClient.from('portfolios').delete().eq('user_id', currentUser.id);
      if(portErr) throw portErr;
    }
    let authClosed = false;
    try{
      const { error: fnErr } = await sbClient.functions.invoke('delete-account');
      authClosed = !fnErr;
    } catch(fnEx){ authClosed = false; }
    await sbClient.auth.signOut();
    closeProfileModal();
    if(authClosed){
      alert('Listo — tu cuenta y todos tus datos fueron eliminados.');
    } else {
      alert('Tus portafolios y datos ya se borraron. Para cerrar también tu acceso (correo y contraseña), escríbenos a contacto@juanskillcash.com.');
    }
  } catch(err){
    errEl.textContent = translateAuthError(err.message);
    errEl.classList.add('show');
    btn.disabled = false;
    btn.textContent = original;
  }
});

/* ---- datos de la cuenta (Bitunix, Telegram, rango, racha, Sharkoins, visita del dia) ----
   Las funciones que los piden viven en modulos que cargan DESPUES de este. Si la sesion se resolvia antes de que cargaran (pasaba casi
   siempre con la sesion vigente), no se pedia nada y al recargar todo salia "Conectar" hasta darle clic (22-dic-2026). Por eso ahora solo
   se piden cuando ya cargo todo: 30-core-07-arranque.js, que va siempre de ultimo, avisa con skcModulosListos(). */
let skcModulosOk = false, skcCuentaPedida = { id: undefined, t: 0 };
const skcAbrir = new URLSearchParams(location.search).get('abrir'); // /?abrir=telegram: de Grafico Pro se viene aqui a conectarlo (se lee ya: el arranque limpia la direccion)
function skcPideCuenta(){
  if(!skcModulosOk || !window.skcAuthDone) return;
  // al entrar llegan dos avisos seguidos de la misma sesion: con uno basta
  const id = currentUser ? currentUser.id : null, t = Date.now();
  if(skcCuentaPedida.id === id && t - skcCuentaPedida.t < 1500) return;
  skcCuentaPedida = { id, t };
  loadRankStatus();
  loadTelegramStatus();
  loadBitunixStatus();
  loadColmillosBalance();
  if(currentUser){ awardColmillos('daily_visit', todayKeyUTC(), 20); loadSidebarIdentityStats(); }
}
function skcSesion(session){
  currentUser = session ? session.user : null;
  window.skcAuthDone = true;
  renderAuthState();
  updateWipLockVisuals();
  skcPideCuenta();
}
function skcModulosListos(){
  skcModulosOk = true;
  if(window.skcAuthDone){ renderAuthState(); skcPideCuenta(); } // otra vez: portafolio, avisos y listas tambien cargan despues
  if(skcAbrir === 'telegram') window.skcAuthReady.then(() => { if(currentUser) openTelegramModal(); else location.href = '/login/?next=' + encodeURIComponent('/?abrir=telegram'); });
}
sbClient.auth.onAuthStateChange((event, session) => skcSesion(session));
// window.skcAuthReady: se cumple cuando ya se sabe si hay sesion iniciada (lo usa la pagina propia
// de La Guarida para no echar al dueño antes de saber quien es - ver showCategoryDetail)
window.skcAuthReady = sbClient.auth.getSession().then(({ data }) => skcSesion(data.session));
