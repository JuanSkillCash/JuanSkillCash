// Modulo "checklist" de lo que antes era assets/js/app.js (lineas 4563-4681), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CHECKLIST DE SEGURIDAD ========= */
const CHECKLIST_STORAGE_KEY = 'skillcash_checklist_v1';

const CHECKLIST_DATA = [
  { id: 'cuenta', title: '🔐 Cuenta de exchange', items: [
    { id: 'c1', text: 'Tienes activada la <strong>verificación en dos pasos (2FA)</strong> con una app como Google Authenticator — no solo con SMS.' },
    { id: 'c2', text: 'Usas una <strong>contraseña única y segura</strong> para el exchange, que cambias de vez en cuando y no repites en ningún otro sitio.' },
    { id: 'c3', text: 'Activaste la <strong>whitelist (lista blanca) de direcciones de retiro</strong>, para que solo se pueda retirar a direcciones que tú aprobaste antes.' },
    { id: 'c4', text: 'El <strong>correo asociado</strong> a tu cuenta del exchange también tiene su propio 2FA activado.' },
    { id: 'c5', text: 'Nunca has compartido tu contraseña ni tu código 2FA con nadie, ni siquiera con alguien que dice ser "soporte".' },
    { id: 'c6', text: 'Tienes activadas las <strong>notificaciones de seguridad</strong> del exchange, para enterarte al momento de cualquier actividad sospechosa.' },
    { id: 'c7', text: 'Revisas de vez en cuando el <strong>historial de inicio de sesión</strong> y la actividad reciente de tu cuenta, para confirmar que solo has sido tú.' }
  ]},
  { id: 'wallet', title: '👛 Wallet / billetera', items: [
    { id: 'w1', text: 'Tu <strong>frase semilla (seed phrase)</strong> está escrita en papel — nunca en una foto, nota del celular o la nube.' },
    { id: 'w2', text: 'Esa frase semilla está guardada en un <strong>lugar físico seguro</strong>, que solo tú conoces.' },
    { id: 'w3', text: 'Para montos grandes, usas una <strong>wallet de hardware</strong> (como Ledger o Trezor) en vez de dejarlo todo en el exchange.' },
    { id: 'w4', text: 'Nunca has escrito ni ingresado tu frase semilla en ninguna página web, ni siquiera una que parecía oficial.' }
  ]},
  { id: 'phishing', title: '🎣 Phishing y estafas', items: [
    { id: 'p1', text: 'Siempre revisas que la <strong>URL exacta</strong> del exchange o wallet sea la correcta antes de iniciar sesión, y evitas páginas que la imitan.' },
    { id: 'p2', text: 'Entras al exchange o descargas su app <strong>solo desde fuentes oficiales</strong> — nunca desde un enlace que te llega por redes o mensajes.' },
    { id: 'p3', text: 'Verificas que los <strong>correos del exchange</strong> realmente vengan de su dominio oficial antes de confiar en ellos.' },
    { id: 'p4', text: 'No haces clic en enlaces ni descargas archivos de <strong>correos o mensajes no solicitados</strong>, aunque parezcan venir de un exchange real.' },
    { id: 'p5', text: 'Desconfías de mensajes o DMs (mensajes privados) que ofrecen <strong>"duplicar" tu dinero</strong> o inversiones con retorno garantizado.' },
    { id: 'p6', text: 'No compartes <strong>datos personales</strong> en redes sociales ni en grupos públicos de trading.' },
    { id: 'p7', text: 'Sabes que el soporte real de un exchange <strong>nunca te va a pedir</strong> tu contraseña, tu 2FA ni tu frase semilla.' },
    { id: 'p8', text: 'Si detectas algo raro en tu cuenta, contactas de inmediato al <strong>soporte oficial</strong> del exchange — nunca a alguien que te escribe primero por privado.' }
  ]},
  { id: 'dispositivos', title: '📱 Dispositivos', items: [
    { id: 'd1', text: 'Tu celular y computador tienen <strong>clave o huella</strong> para desbloquearse.' },
    { id: 'd2', text: 'Mantienes el <strong>sistema operativo, las apps y el antivirus actualizados</strong>, sobre todo en tus exchanges y wallets.' },
    { id: 'd3', text: 'Evitas operar o iniciar sesión en tus cuentas usando <strong>wifi público</strong>.' }
  ]}
];
const CHECKLIST_TOTAL_ITEMS = CHECKLIST_DATA.reduce((sum, cat) => sum + cat.items.length, 0);

const checklistModal = document.getElementById('checklistModal');
const checklistPanel = checklistModal.querySelector('.modal-panel');
const openChecklistCard = document.getElementById('openChecklistCard');
const sbChecklistItem = document.querySelector('.sb-item[data-tool="checklist"]');
const closeChecklist = document.getElementById('closeChecklist');

function openChecklistModal(){
  openModalGeneric(checklistModal, checklistPanel, closeChecklist);
  renderChecklist();
}
function closeChecklistModal(){ closeModalGeneric(checklistModal); }
openChecklistCard.addEventListener('click', openChecklistModal);
sbChecklistItem.addEventListener('click', openChecklistModal);
closeChecklist.addEventListener('click', closeChecklistModal);
checklistModal.addEventListener('click', (e) => { if(e.target === checklistModal) closeChecklistModal(); });

function loadChecklistState(){
  try{
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(err){ return {}; }
}
function saveChecklistState(state){
  try{ localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(state)); } catch(err){ /* almacenamiento no disponible */ }
}

function renderChecklist(){
  const state = loadChecklistState();
  const container = document.getElementById('checklistCategories');
  container.innerHTML = '';
  let totalChecked = 0;

  CHECKLIST_DATA.forEach(cat => {
    const catChecked = cat.items.filter(it => state[it.id]).length;
    totalChecked += catChecked;

    const catEl = document.createElement('div');
    catEl.className = 'checklist-cat';

    const head = document.createElement('div');
    head.className = 'checklist-cat-head';
    head.innerHTML = '<span class="checklist-cat-title">' + cat.title + '</span><span class="checklist-cat-count">' + catChecked + '/' + cat.items.length + '</span>';
    catEl.appendChild(head);

    cat.items.forEach(item => {
      const checked = !!state[item.id];
      const row = document.createElement('div');
      row.className = 'checklist-item' + (checked ? ' checked' : '');
      row.innerHTML =
        '<span class="checklist-checkbox"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#08080b" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg></span>' +
        '<span class="checklist-item-text">' + item.text + '</span>';
      row.addEventListener('click', () => toggleChecklistItem(item.id));
      catEl.appendChild(row);
    });

    container.appendChild(catEl);
  });

  const pct = Math.round((totalChecked / CHECKLIST_TOTAL_ITEMS) * 100);
  const pctEl = document.getElementById('checklistPct');
  const fillEl = document.getElementById('checklistFill');
  const doneMsg = document.getElementById('checklistDoneMsg');
  pctEl.textContent = pct + '%';
  fillEl.style.width = pct + '%';
  pctEl.classList.toggle('done', pct === 100);
  fillEl.classList.toggle('done', pct === 100);
  doneMsg.classList.toggle('show', pct === 100);
}

function toggleChecklistItem(itemId){
  const state = loadChecklistState();
  state[itemId] = !state[itemId];
  saveChecklistState(state);
  renderChecklist();
}

document.getElementById('checklistResetBtn').addEventListener('click', () => {
  if(!confirm('¿Reiniciar todo tu progreso del checklist? Esta acción no se puede deshacer.')) return;
  saveChecklistState({});
  renderChecklist();
});

