// Modulo "rentabilidad-frases" de lo que antes era assets/js/app.js (lineas 1727-1760), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE RENTABILIDAD ========= */
const profitModal = document.getElementById('profitModal');
const profitPanel = profitModal.querySelector('.modal-panel');
const openProfitCard = document.getElementById('openProfitCard');
const sbProfitItem = document.querySelector('.sb-item[data-tool="rentabilidad"]');
const closeProfit = document.getElementById('closeProfit');

function openProfitModal(){ openModalGeneric(profitModal, profitPanel, closeProfit); }
function closeProfitModal(){ closeModalGeneric(profitModal); }
openProfitCard.addEventListener('click', openProfitModal);
sbProfitItem.addEventListener('click', openProfitModal);
closeProfit.addEventListener('click', closeProfitModal);
profitModal.addEventListener('click', (e) => { if(e.target === profitModal) closeProfitModal(); });

/* ---- frases aleatorias del cuadro de Bitunix (cada herramienta muestra una al azar) ---- */
const PROMO_PHRASES = [
  'El exchange que yo uso para operar — cada vez que pagas una comisión, el <strong>cashback</strong> del 20% te lo devuelven solo, todos los días, directo a tu cuenta.',
  'Aquí es donde muevo mi propio capital. El <strong>cashback</strong> del 20% de lo que pagas en comisiones te lo regresan automático, como si fuera magia.',
  'Si me sigues en redes, ya sabes que uso este exchange. Con el <strong>cashback</strong> del 20%, te devuelven tus comisiones todos los días, directo a tu cuenta.',
  'Comisiones bajas y, encima, <strong>cashback</strong>: te regresan el 20% de lo que pagaste, solo, sin que tengas que pedirlo.',
  'No te recomiendo nada que yo mismo no use. El <strong>cashback</strong> del 20% te devuelve cada comisión que pagas — automático, diario.',
  'Buena liquidez y retiros rápidos, y lo mejor: el <strong>cashback</strong> del 20% de tus comisiones te lo regresan solo, todos los días.',
  'Llevo tiempo operando aquí sin problemas. Te registras, operas, y el <strong>cashback</strong> del 20% de lo que pagaste vuelve solo a tu cuenta.',
  'Mi exchange de confianza para todo. Cada comisión que pagas activa un <strong>cashback</strong> del 20% que te devuelven automáticamente, todos los días.',
  'Soporte real en español, y algo que sí se siente: el <strong>cashback</strong> del 20% de tus comisiones regresa solo a tu cuenta, día tras día.',
  'Este es el exchange detrás de SkillCash. Pagas una comisión, y el <strong>cashback</strong> del 20% te lo devuelven solo — sin trámites, sin pedirlo.'
];
function setRandomPromoText(elId){
  const el = document.getElementById(elId);
  if(!el) return;
  const phrase = PROMO_PHRASES[Math.floor(Math.random() * PROMO_PHRASES.length)];
  el.innerHTML = phrase;
}

