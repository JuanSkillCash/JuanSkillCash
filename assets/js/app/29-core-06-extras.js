// Modulo "core-06-extras" de lo que antes era assets/js/app.js (lineas 18472-19579), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ===================================================================================
   NOTIFICACIONES (campanita, solo lectura): el robot (scripts/watchlist_notify.py) crea
   una fila en user_notifications cuando algo de "Mi Lista" (ver mas abajo) aparece en el
   Radar de Deslistados o de Nuevos Listados. Aca el usuario solo lee/marca como leidas las
   suyas (RLS: auth.uid() = user_id) - nunca escribe en user_notifications directo.
   =================================================================================== */
const notifMiniBtn = document.getElementById('notifMiniBtn');
const notifMiniDropdown = document.getElementById('notifMiniDropdown');
const notifBadge = document.getElementById('notifBadge');
const notifLoggedOut = document.getElementById('notifLoggedOut');
const notifLoggedIn = document.getElementById('notifLoggedIn');
const notifList = document.getElementById('notifList');
const notifEmptyMsg = document.getElementById('notifEmptyMsg');
const notifMarkAllBtn = document.getElementById('notifMarkAllBtn');

async function markAllNotificationsRead(){
  if(!currentUser) return;
  await sbClient.from('user_notifications').update({ read_at: new Date().toISOString() }).eq('user_id', currentUser.id).is('read_at', null);
  loadNotifications();
}
notifMiniBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  closeOtherMiniDropdowns('notifMiniDropdown');
  const isOpen = notifMiniDropdown.classList.toggle('open');
  notifMiniBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  // con solo abrir la campanita ya se marcan como leidas - antes habia que entrar Y darle a
  // "marcar todas como leidas" aparte, un paso de mas que Juan no queria
  if(isOpen) markAllNotificationsRead();
});
document.addEventListener('click', (e) => {
  if(notifMiniDropdown.classList.contains('open') && !notifMiniDropdown.contains(e.target) && e.target !== notifMiniBtn){
    notifMiniDropdown.classList.remove('open');
    notifMiniBtn.setAttribute('aria-expanded', 'false');
  }
});

function watchlistExchangeLabel(id){
  if(id === 'any') return 'cualquiera';
  return (DELIST_EX_BY_ID[id] && DELIST_EX_BY_ID[id].label) || (NEWLIST_EX_BY_ID[id] && NEWLIST_EX_BY_ID[id].label) || id;
}

function notifTimeAgoShort(iso){
  if(!iso) return '';
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if(mins < 1) return 'ahora';
  if(mins < 60) return 'hace ' + mins + 'm';
  const hrs = Math.floor(mins / 60);
  if(hrs < 24) return 'hace ' + hrs + 'h';
  const days = Math.floor(hrs / 24);
  return 'hace ' + days + 'd';
}

async function loadNotifications(){
  if(!currentUser) return;
  const { data, error } = await sbClient.from('user_notifications')
    .select('*').eq('user_id', currentUser.id)
    .order('created_at', { ascending: false }).limit(40);
  if(error){ console.warn('no se pudieron cargar notificaciones', error); return; }
  const rows = data || [];
  const unreadCount = rows.filter(r => !r.read_at).length;
  notifBadge.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
  notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
  notifEmptyMsg.style.display = rows.length === 0 ? 'block' : 'none';
  notifList.innerHTML = '';
  rows.forEach(r => {
    const a = document.createElement('a');
    a.className = 'notif-item' + (r.read_at ? '' : ' unread');
    if(r.kind === 'bitunix_approved'){
      a.href = '#';
      a.innerHTML =
        '<div class="notif-item-top"><span>🎉 ¡Felicidades!</span></div>' +
        '<div class="notif-item-title">' + escapeHtml(r.title) + '</div>' +
        '<div class="notif-item-date">' + notifTimeAgoShort(r.created_at) + '</div>';
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if(!r.read_at) markNotificationRead(r.id);
        notifMiniDropdown.classList.remove('open');
        if(typeof openBitunixModal === 'function') openBitunixModal();
      });
      notifList.appendChild(a);
      return;
    }
    a.href = r.source_url;
    a.target = '_blank';
    a.rel = 'noopener';
    const kindLabel = r.radar === 'delistings' ? '🔴 Deslistado' : '🟢 Nuevo listado';
    const exLabel = watchlistExchangeLabel(r.exchange);
    const sentence = r.radar === 'delistings'
      ? escapeHtml(r.symbol) + ', que tenías en seguimiento, será deslistado de ' + escapeHtml(exLabel) + '.'
      : escapeHtml(r.symbol) + ', que tenías en seguimiento, fue listada en ' + escapeHtml(exLabel) + '.';
    a.innerHTML =
      '<div class="notif-item-top"><span>' + kindLabel + '</span><span>·</span><span>' + escapeHtml(exLabel) + '</span></div>' +
      '<div class="notif-item-title">' + sentence + '</div>' +
      '<div class="notif-item-date">' + notifTimeAgoShort(r.created_at) + ' · ver aviso del exchange →</div>';
    a.addEventListener('click', () => { if(!r.read_at) markNotificationRead(r.id); });
    notifList.appendChild(a);
  });
}

async function markNotificationRead(id){
  await sbClient.from('user_notifications').update({ read_at: new Date().toISOString() }).eq('id', id);
  loadNotifications();
}

notifMarkAllBtn.addEventListener('click', markAllNotificationsRead);

function renderNotifAuthState(){
  if(currentUser){
    notifLoggedOut.style.display = 'none';
    notifLoggedIn.style.display = 'block';
    loadNotifications();
  } else {
    notifLoggedOut.style.display = 'block';
    notifLoggedIn.style.display = 'none';
    notifBadge.style.display = 'none';
    notifList.innerHTML = '';
  }
}
renderNotifAuthState();
