// Modulo "herencia" de lo que antes era assets/js/app.js (lineas 4682-4789), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= HERENCIA DIGITAL ========= */
const INHERITANCE_STORAGE_KEY = 'skillcash_inheritance_v1';

const INHERITANCE_DATA = [
  { id: 'inventario', title: '📋 Haz un inventario', items: [
    { id: 'h1', text: 'Hiciste una lista de <strong>dónde tienes cripto</strong> (qué exchanges, qué wallets) — sin escribir claves ni frases semilla en esa lista.' },
    { id: 'h2', text: 'Anotaste también tus <strong>cuentas relacionadas</strong> importantes: correo principal, gestor de contraseñas, 2FA.' },
    { id: 'h3', text: 'Guardaste ese inventario en un lugar que tu familia pueda encontrar — no hace falta que sea secreto, solo dice "dónde", no "cómo entrar".' }
  ]},
  { id: 'acceso', title: '🔐 Prepara el acceso seguro', items: [
    { id: 'h4', text: 'Tu frase semilla y contraseñas <strong>NO están</strong> en el mismo lugar que el inventario — viven aparte, en algo físico (papel, caja fuerte) nunca digital.' },
    { id: 'h5', text: 'Dejaste instrucciones claras de <strong>cómo</strong> acceder (sin escribir las claves ahí mismo) — por ejemplo "la clave está en la caja fuerte del banco, sucursal X".' },
    { id: 'h6', text: 'Si usas un gestor de contraseñas, dejaste instrucciones de cómo alguien de confianza podría solicitar acceso de emergencia (muchos gestores tienen esta función integrada).' }
  ]},
  { id: 'confianza', title: '👥 Elige a quién confiar', items: [
    { id: 'h7', text: 'Elegiste a <strong>una o dos personas de confianza</strong> que sepan que tienes cripto y sepan que existe este plan.' },
    { id: 'h8', text: 'Esa persona sabe <strong>dónde encontrar</strong> las instrucciones el día que las necesite — no necesita saber el contenido ahora mismo.' },
    { id: 'h9', text: 'Si el monto es grande, consideraste hablar con un <strong>abogado</strong> para dejarlo mencionado formalmente en un testamento.' }
  ]},
  { id: 'mantenimiento', title: '🔄 Mantenlo actualizado', items: [
    { id: 'h10', text: 'Te propusiste <strong>revisar y actualizar</strong> este plan cada vez que abras una cuenta nueva o muevas fondos a otra wallet.' },
    { id: 'h11', text: 'Le avisaste a tu persona de confianza cada vez que algo importante <strong>cambió</strong> en el plan.' }
  ]}
];
const INHERITANCE_TOTAL_ITEMS = INHERITANCE_DATA.reduce((sum, cat) => sum + cat.items.length, 0);

const inheritanceModal = document.getElementById('inheritanceModal');
const inheritancePanel = inheritanceModal.querySelector('.modal-panel');
const openInheritanceCard = document.getElementById('openInheritanceCard');
const sbInheritanceItem = document.querySelector('.sb-item[data-tool="inheritance"]');
const closeInheritance = document.getElementById('closeInheritance');

function openInheritanceModal(){
  openModalGeneric(inheritanceModal, inheritancePanel, closeInheritance);
  renderInheritance();
}
function closeInheritanceModal(){ closeModalGeneric(inheritanceModal); }
openInheritanceCard.addEventListener('click', openInheritanceModal);
sbInheritanceItem.addEventListener('click', openInheritanceModal);
closeInheritance.addEventListener('click', closeInheritanceModal);
inheritanceModal.addEventListener('click', (e) => { if(e.target === inheritanceModal) closeInheritanceModal(); });

function loadInheritanceState(){
  try{
    const raw = localStorage.getItem(INHERITANCE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch(err){ return {}; }
}
function saveInheritanceState(state){
  try{ localStorage.setItem(INHERITANCE_STORAGE_KEY, JSON.stringify(state)); } catch(err){ /* almacenamiento no disponible */ }
}

function renderInheritance(){
  const state = loadInheritanceState();
  const container = document.getElementById('inheritanceCategories');
  container.innerHTML = '';
  let totalChecked = 0;

  INHERITANCE_DATA.forEach(cat => {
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
      row.addEventListener('click', () => toggleInheritanceItem(item.id));
      catEl.appendChild(row);
    });

    container.appendChild(catEl);
  });

  const pct = Math.round((totalChecked / INHERITANCE_TOTAL_ITEMS) * 100);
  const pctEl = document.getElementById('inheritancePct');
  const fillEl = document.getElementById('inheritanceFill');
  const doneMsg = document.getElementById('inheritanceDoneMsg');
  pctEl.textContent = pct + '%';
  fillEl.style.width = pct + '%';
  pctEl.classList.toggle('done', pct === 100);
  fillEl.classList.toggle('done', pct === 100);
  doneMsg.classList.toggle('show', pct === 100);
}

function toggleInheritanceItem(itemId){
  const state = loadInheritanceState();
  state[itemId] = !state[itemId];
  saveInheritanceState(state);
  renderInheritance();
}

document.getElementById('inheritanceResetBtn').addEventListener('click', () => {
  if(!confirm('¿Reiniciar todo tu progreso de esta guía? Esta acción no se puede deshacer.')) return;
  saveInheritanceState({});
  renderInheritance();
});

