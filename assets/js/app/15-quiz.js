// Modulo "quiz" de lo que antes era assets/js/app.js (lineas 5441-5536), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= QUIZ DE PERFIL DE RIESGO ========= */
const QUIZ_QUESTIONS = [
  { text: '¿Cuánto tiempo planeas mantener tu inversión en cripto?', options: [
    { text: 'Menos de 6 meses', points: 1 },
    { text: 'Entre 6 meses y 2 años', points: 2 },
    { text: 'Más de 2 años', points: 3 }
  ]},
  { text: 'Si tu portafolio cae 30% en una semana, ¿qué harías?', options: [
    { text: 'Vendo todo para no perder más', points: 1 },
    { text: 'Me preocupo, pero espero a que se recupere', points: 2 },
    { text: 'Aprovecho para comprar más', points: 3 }
  ]},
  { text: '¿Cuánta experiencia previa tienes invirtiendo en cripto?', options: [
    { text: 'Ninguna, estoy empezando', points: 1 },
    { text: 'Algo, ya he operado antes', points: 2 },
    { text: 'Bastante, llevo tiempo en esto', points: 3 }
  ]},
  { text: '¿Tienes un fondo de emergencia aparte de tu dinero en cripto?', options: [
    { text: 'No, esta es toda la plata que tengo', points: 1 },
    { text: 'Tengo algo ahorrado, pero no mucho', points: 2 },
    { text: 'Sí, tengo un fondo de emergencia sólido', points: 3 }
  ]},
  { text: '¿Cuál es tu objetivo principal con cripto?', options: [
    { text: 'Preservar lo que tengo, sin arriesgar de más', points: 1 },
    { text: 'Un crecimiento moderado a mediano plazo', points: 2 },
    { text: 'Buscar el mayor crecimiento posible', points: 3 }
  ]},
  { text: '¿Qué tanto te afectaría emocionalmente perder ese dinero?', options: [
    { text: 'Muchísimo, no podría dormir tranquilo', points: 1 },
    { text: 'Me afectaría, pero lo superaría', points: 2 },
    { text: 'Poco, es dinero que estoy dispuesto a arriesgar', points: 3 }
  ]},
  { text: '¿Qué porcentaje de tus ahorros totales estarías cómodo teniendo en cripto?', options: [
    { text: 'Menos del 10%', points: 1 },
    { text: 'Entre 10% y 30%', points: 2 },
    { text: 'Más del 30%', points: 3 }
  ]},
  { text: '¿Usas o has usado apalancamiento (leverage) al operar?', options: [
    { text: 'Nunca, me parece muy arriesgado', points: 1 },
    { text: 'A veces, con apalancamiento bajo', points: 2 },
    { text: 'Sí, con regularidad', points: 3 }
  ]},
  { text: '¿Cuánto de tu capital estás dispuesto a perder por completo sin que cambie tu vida?', options: [
    { text: 'Nada, no puedo permitirme perder ese dinero', points: 1 },
    { text: 'Algo, pero me dolería bastante', points: 2 },
    { text: 'Podría perderlo todo y seguiría bien', points: 3 }
  ]},
  { text: 'Cuando el mercado sube fuerte y todos hablan de una moneda nueva, ¿qué haces?', options: [
    { text: 'Nunca compro solo por el hype (la euforia del momento)', points: 1 },
    { text: 'Investigo un poco antes de decidir', points: 2 },
    { text: 'Entro rápido para no quedarme afuera', points: 3 }
  ]},
  { text: '¿Tus ingresos mensuales son estables?', options: [
    { text: 'No, son irregulares', points: 1 },
    { text: 'Son bastante estables', points: 2 },
    { text: 'Muy estables y predecibles', points: 3 }
  ]},
  { text: 'Si ya has perdido dinero en cripto antes, ¿cómo reaccionaste?', options: [
    { text: 'Dejé de invertir por un buen tiempo', points: 1 },
    { text: 'Aprendí y seguí, pero con más cuidado', points: 2 },
    { text: 'Lo vi como parte normal del juego y seguí igual', points: 3 }
  ]},
  { text: '¿Cuánto investigas antes de invertir en algo nuevo?', options: [
    { text: 'Poco, suelo guiarme por recomendaciones', points: 1 },
    { text: 'Reviso lo básico antes de decidir', points: 2 },
    { text: 'Investigo a fondo siempre', points: 3 }
  ]},
  { text: 'Si tuvieras una ganancia grande y rápida, ¿qué harías?', options: [
    { text: 'Retiro todo de inmediato', points: 1 },
    { text: 'Retiro una parte y dejo el resto invertido', points: 2 },
    { text: 'Reinvierto todo buscando más ganancia', points: 3 }
  ]},
  { text: 'En general, ¿cómo te describes tomando decisiones financieras?', options: [
    { text: 'Muy cauteloso', points: 1 },
    { text: 'Equilibrado', points: 2 },
    { text: 'Arriesgado por naturaleza', points: 3 }
  ]}
];
const QUIZ_PROFILES = {
  conservador: {
    icon: '🛡️', title: 'Conservador',
    desc: 'Prefieres proteger tu capital antes que buscar ganancias rápidas. Te conviene priorizar activos más estables y evitar el apalancamiento alto.',
    alloc: [['Bitcoin (BTC)', 50], ['Ethereum (ETH)', 20], ['Stablecoins', 25], ['Altcoins', 5]]
  },
  moderado: {
    icon: '⚖️', title: 'Moderado',
    desc: 'Buscas un balance entre crecimiento y seguridad. Toleras cierta volatilidad, siempre que la mayoría de tu portafolio tenga una base sólida.',
    alloc: [['Bitcoin (BTC)', 40], ['Ethereum (ETH)', 25], ['Altcoins', 20], ['Stablecoins', 15]]
  },
  agresivo: {
    icon: '🚀', title: 'Agresivo',
    desc: 'Estás dispuesto a asumir más riesgo a cambio de mayor potencial de crecimiento — las caídas fuertes no te sacan de tu estrategia.',
    alloc: [['Bitcoin (BTC)', 30], ['Ethereum (ETH)', 20], ['Altcoins', 40], ['Stablecoins', 10]]
  }
};

// (dic-2026) el arranque de la ventana del Quiz vivia al final del modulo de Comisiones (24-fees)
const quizModal = document.getElementById('quizModal');
const quizPanel = quizModal.querySelector('.modal-panel');
const openQuizCard = document.getElementById('openQuizCard');
const sbQuizItem = document.querySelector('.sb-item[data-tool="quiz"]');
const closeQuiz = document.getElementById('closeQuiz');

function openQuizModal(){ openModalGeneric(quizModal, quizPanel, closeQuiz); resetQuiz(); }
function closeQuizModal(){ closeModalGeneric(quizModal); }
openQuizCard.addEventListener('click', openQuizModal);
sbQuizItem.addEventListener('click', openQuizModal);
closeQuiz.addEventListener('click', closeQuizModal);
quizModal.addEventListener('click', (e) => { if(e.target === quizModal) closeQuizModal(); });

let quizCurrentIndex = 0;
let quizAnswers = [];

function resetQuiz(){
  quizCurrentIndex = 0;
  quizAnswers = [];
  document.getElementById('quizQuestionView').style.display = 'block';
  document.getElementById('quizResultView').style.display = 'none';
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const q = QUIZ_QUESTIONS[quizCurrentIndex];
  document.getElementById('quizStepLabel').textContent = 'Pregunta ' + (quizCurrentIndex + 1) + ' de ' + QUIZ_QUESTIONS.length;
  document.getElementById('quizProgressFill').style.width = (((quizCurrentIndex + 1) / QUIZ_QUESTIONS.length) * 100) + '%';
  document.getElementById('quizQuestionText').textContent = q.text;
  const optsEl = document.getElementById('quizOptions');
  optsEl.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.type = 'button';
    btn.textContent = opt.text;
    btn.addEventListener('click', () => selectQuizAnswer(opt.points));
    optsEl.appendChild(btn);
  });
  document.getElementById('quizBackBtn').disabled = quizCurrentIndex === 0;
}

function selectQuizAnswer(points){
  quizAnswers[quizCurrentIndex] = points;
  if(quizCurrentIndex < QUIZ_QUESTIONS.length - 1){
    quizCurrentIndex++;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

document.getElementById('quizBackBtn').addEventListener('click', () => {
  if(quizCurrentIndex > 0){
    quizCurrentIndex--;
    renderQuizQuestion();
  }
});

function showQuizResult(){
  const total = quizAnswers.reduce((s, p) => s + p, 0);
  let key;
  if(total <= 24) key = 'conservador';
  else if(total <= 34) key = 'moderado';
  else key = 'agresivo';
  const profile = QUIZ_PROFILES[key];

  document.getElementById('quizQuestionView').style.display = 'none';
  document.getElementById('quizResultView').style.display = 'block';
  document.getElementById('quizResultIcon').textContent = profile.icon;
  const titleEl = document.getElementById('quizResultTitle');
  titleEl.textContent = profile.title;
  titleEl.className = 'quiz-result-title ' + key;
  document.getElementById('quizResultDesc').textContent = profile.desc;
  document.getElementById('quizAllocRows').innerHTML = profile.alloc
    .map(([name, pct]) => '<div class="quiz-alloc-row">' + name + '<b>' + pct + '%</b></div>')
    .join('');

  try{ localStorage.setItem('skillcash_risk_profile', key); } catch(err){ /* almacenamiento no disponible */ }
}
document.getElementById('quizRetakeBtn').addEventListener('click', resetQuiz);
