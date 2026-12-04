// Modulo "approvals" de lo que antes era assets/js/app.js (lineas 5210-5319), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= VERIFICAR APROBACIONES DE WALLET ========= */
const APPROVALS_STORAGE_KEY = 'skillcash_approvals_v1';

const APPROVALS_DATA = [
  { id: 'entender', title: '🧠 Entender el riesgo', items: [
    { id: 'a1', text: 'Sabes qué es una <strong>aprobación (approve)</strong>: el permiso que le das a un contrato inteligente para mover cierto token en tu nombre.' },
    { id: 'a2', text: 'Entiendes que muchas aprobaciones son <strong>"ilimitadas" por defecto</strong> — a menos que el sitio te deje elegir un monto específico, el permiso suele quedar abierto para siempre.' },
    { id: 'a3', text: 'Sabes que una aprobación <strong>sigue activa</strong> aunque ya no vuelvas a usar esa DApp (aplicación descentralizada) — hay que revocarla manualmente.' }
  ]},
  { id: 'revisar', title: '🔍 Revisar tus aprobaciones', items: [
    { id: 'a4', text: 'Conoces al menos una herramienta para revisar aprobaciones, como <strong>revoke.cash</strong> o el <strong>Token Approval Checker de Etherscan</strong>.' },
    { id: 'a5', text: 'Entraste a una de esas herramientas, conectaste tu wallet (solo en modo lectura, sin firmar nada raro) y viste la lista de <strong>contratos con permiso activo</strong>.' },
    { id: 'a6', text: 'Revisaste la lista buscando <strong>DApps (aplicaciones descentralizadas) que ya no usas</strong> o que no reconoces.' },
    { id: 'a7', text: 'Prestaste atención especial a los permisos marcados como <strong>"Unlimited" (ilimitado)</strong> — son los de mayor riesgo.' }
  ]},
  { id: 'revocar', title: '🚫 Revocar lo que no necesitas', items: [
    { id: 'a8', text: 'Revocaste las aprobaciones de <strong>proyectos que ya no usas</strong> o que no reconoces.' },
    { id: 'a9', text: 'Entiendes que revocar <strong>cuesta una pequeña comisión de red (gas)</strong>, porque es una transacción más.' },
    { id: 'a10', text: 'Dejaste activas solo las aprobaciones de <strong>DApps (aplicaciones descentralizadas) que sigues usando activamente</strong> y en las que confías.' }
  ]},
  { id: 'habito', title: '🔁 Hacerlo un hábito', items: [
    { id: 'a11', text: 'Te propusiste <strong>revisar tus aprobaciones cada cierto tiempo</strong> (por ejemplo, una vez al mes), no solo cuando algo salió mal.' },
    { id: 'a12', text: 'Sabes que después de probar una <strong>DApp (aplicación descentralizada) nueva o poco conocida</strong>, conviene volver a revisar y revocar si no piensas seguir usándola.' }
  ]}
];
const APPROVALS_TOTAL_ITEMS = APPROVALS_DATA.reduce((sum, cat) => sum + cat.items.length, 0);

const approvalsModal = document.getElementById('approvalsModal');
const approvalsPanel = approvalsModal.querySelector('.modal-panel');
const openApprovalsCard = document.getElementById('openApprovalsCard');
const sbApprovalsItem = document.querySelector('.sb-item[data-tool="approvals"]');
const closeApprovals = document.getElementById('closeApprovals');

function openApprovalsModal(){
  openModalGeneric(approvalsModal, approvalsPanel, closeApprovals);
  renderApprovals();
}
function closeApprovalsModal(){ closeModalGeneric(approvalsModal); }
openApprovalsCard.addEventListener('click', openApprovalsModal);
sbApprovalsItem.addEventListener('click', openApprovalsModal);
closeApprovals.addEventListener('click', closeApprovalsModal);
approvalsModal.addEventListener('click', (e) => { if(e.target === approvalsModal) closeApprovalsModal(); });

function loadApprovalsState(){
  try{
    const raw = localStorage.getItem(APPROVALS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(err){ return {}; }
}
function saveApprovalsState(state){
  try{ localStorage.setItem(APPROVALS_STORAGE_KEY, JSON.stringify(state)); } catch(err){ /* almacenamiento no disponible */ }
}

function renderApprovals(){
  const state = loadApprovalsState();
  const container = document.getElementById('approvalsCategories');
  container.innerHTML = '';
  let totalChecked = 0;

  APPROVALS_DATA.forEach(cat => {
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
      row.addEventListener('click', () => toggleApprovalsItem(item.id));
      catEl.appendChild(row);
    });

    container.appendChild(catEl);
  });

  const pct = Math.round((totalChecked / APPROVALS_TOTAL_ITEMS) * 100);
  const pctEl = document.getElementById('approvalsPct');
  const fillEl = document.getElementById('approvalsFill');
  const doneMsg = document.getElementById('approvalsDoneMsg');
  pctEl.textContent = pct + '%';
  fillEl.style.width = pct + '%';
  pctEl.classList.toggle('done', pct === 100);
  fillEl.classList.toggle('done', pct === 100);
  doneMsg.classList.toggle('show', pct === 100);
}

function toggleApprovalsItem(itemId){
  const state = loadApprovalsState();
  state[itemId] = !state[itemId];
  saveApprovalsState(state);
  renderApprovals();
}

document.getElementById('approvalsResetBtn').addEventListener('click', () => {
  if(!confirm('¿Reiniciar todo tu progreso de esta guía? Esta acción no se puede deshacer.')) return;
  saveApprovalsState({});
  renderApprovals();
});


