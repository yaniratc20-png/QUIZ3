const quizTheme = {
  title: '¿Me conoces?',
  subtitle: 'Responde estas 7 preguntas y recibe una recompensa sorpresa si aciertas todas.',
};

const questions = [
  {
    text: '¿Cuál es mi color favorito?',
    options: ['Negro', 'Azul', 'Coral', 'Verde'],
    answer: 2,
    image: 'PREGUNTA 1.jpg',
    alt: 'Paleta de colores y arte',
  },
  {
    text: '¿Cuál es mi comida favorita?',
    options: ['Pizza', 'Sushi', 'Hamburguesa', 'Ceviche'],
    answer: 3,
    image: 'PREGUNTA 2.jpg',
    alt: 'Platos de comida deliciosa',
  },
  {
    text: '¿Cuál es mi bebida favorita?',
    options: ['Té', 'Jugo', 'Café', 'Gaseosa'],
    answer: 2,
    image: 'PREGUNTA 3.jpg',
    alt: 'Bebidas variadas',
  },
  {
    text: '¿Cuál es mi fruta favorita?',
    options: ['Fresa', 'Mango', 'Uva', 'Mandarina'],
    answer: 3,
    image: 'PREGUNTA 4.jpg',
    alt: 'Frutas frescas y coloridas',
  },
  {
    text: '¿Qué género de películas me gusta más?',
    options: ['Terror', 'Romance', 'Acción', 'Misterio'],
    answer: 3,
    image: 'PREGUNTA 5.png',
    alt: 'Proyector de cine y palomitas',
  },
  {
    text: '¿Qué tipo de música me gusta?',
    options: ['Balada', 'Rock', 'Indie Pop', 'Salsa'],
    answer: 2,
    image: 'PREGUNTA 6.png',
    alt: 'Audífonos y notas musicales',
  },
  {
    text: '¿Qué haría un viernes por la noche?',
    options: ['Escuchar música', 'Dormir temprano', 'Jugar videojuegos', 'Ver series'],
    answer: 3,
    image: 'PREGUNTA 7.png',
    alt: 'Persona viendo una película en casa',
  },
];

const quizTitle = document.getElementById('quizTitle');
const quizSubtitle = document.getElementById('quizSubtitle');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextButton = document.getElementById('nextButton');
const backgroundAudio = document.getElementById('backgroundAudio');
const questionMedia = document.getElementById('questionMedia');
const questionImage = document.getElementById('questionImage');
const resultEl = document.getElementById('result');
const quiz = document.getElementById('quiz');
const introOverlay = document.getElementById('introOverlay');
const startButton = document.getElementById('startButton');
const quizContainer = document.querySelector('.quiz-container');
const correctVideoContainer = document.getElementById('correctVideoContainer');
const correctVideo = document.getElementById('correctVideo');
const videoContinueBtn = document.getElementById('videoContinueBtn');

let currentQuestionIndex = 0;
let selectedOptionIndex = null;
let score = 0;
let answered = false;
let musicOn = false;

function initQuiz() {
  quizTitle.textContent = quizTheme.title;
  quizSubtitle.textContent = quizTheme.subtitle;
  renderQuestion();
}

function startQuiz() {
  if (introOverlay) introOverlay.classList.add('hidden');
  if (quizContainer) quizContainer.classList.remove('hidden');
  initQuiz();
  startAudio();
}

function getOptionIcon(optionText) {
  const icons = {
    Negro: '🖤', Azul: '🔵', Coral: '🟠', Verde: '💚',
    Pizza: '🍕', Sushi: '🍣', Hamburguesa: '🍔', Ceviche: '🥗',
    Té: '🍵', Jugo: '🧃', Café: '☕', Gaseosa: '🥤',
    Fresa: '🍓', Mango: '🥭', Uva: '🍇', Mandarina: '🍊',
    Terror: '👻', Romance: '💘', Acción: '🎬', Misterio: '🕵️‍♀️',
    Balada: '🎧', Rock: '🎸', 'Indie Pop': '🎤', Salsa: '🥁',
    'Salir de fiesta': '🕺', 'Dormir temprano': '😴', 'Jugar videojuegos': '🎮', 'Ver series': '📺',
  };
  return icons[optionText] || '✨';
}

function renderQuestion() {
  const question = questions[currentQuestionIndex];
  questionEl.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}: ${question.text}`;
  optionsEl.innerHTML = '';
  selectedOptionIndex = null;
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = 'Siguiente';

  if (question.image) {
    questionImage.src = question.image;
    questionImage.alt = question.alt || 'Imagen alusiva a la pregunta';
    questionMedia.classList.remove('hidden');
  } else {
    questionMedia.classList.add('hidden');
  }

  question.options.forEach((optionText, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option';
    button.innerHTML = `
      <span class="option-icon">${getOptionIcon(optionText)}</span>
      <span class="option-text">${optionText}</span>
    `;
    button.addEventListener('click', () => {
      selectOption(index);
      if (!musicOn) {
        startAudio();
      }
    });
    optionsEl.appendChild(button);
  });
}

function selectOption(index) {
  if (answered) return;
  selectedOptionIndex = index;
  nextButton.disabled = false;
  Array.from(optionsEl.children).forEach((button, idx) => {
    button.classList.toggle('selected', idx === index);
  });
}

function startAudio() {
  if (!backgroundAudio) return;
  backgroundAudio.volume = 0.15;
  backgroundAudio.muted = false;
  backgroundAudio.play().then(() => {
    musicOn = true;
  }).catch(() => {
    musicOn = false;
  });
}

function showResult() {
  quiz.classList.add('hidden');
  resultEl.classList.remove('hidden');

  if (score === questions.length) {
    resultEl.innerHTML = `
      <h2>¡Perfecto! Has desbloqueado el portal secreto</h2>
      <div class="reward-card">
        <img src="https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=80" alt="Recompensa sorpresa" />
        <p class="reward-text">❤️ Si acertaste todas las respuestas, quiero que sepas que te aprecio muchísimo. Más allá de este juego, me hace feliz saber que conoces esos pequeños detalles que me gustan y que prestas atención a las cosas que para mí son importantes. Gracias por acompañarme, escucharme y hacer que cada momento juntos sea especial.

☕ Y como premio por demostrar que me conoces tan bien, creo que ya nos hemos ganado un cafecito juntos. Porque las mejores conversaciones, las mejores risas y mis mejores momentos siempre saben mejor cuando los comparto contigo. ❤️</p>
      </div>
      <button id="restartButton" class="btn">Volver a empezar</button>
    `;
  } else {
    resultEl.innerHTML = `
      <h2>Resultado final</h2>
      <p>Has acertado <strong>${score}</strong> de <strong>${questions.length}</strong> preguntas.</p>
      <p>${getFeedback()}</p>
      <button id="restartButton" class="btn">Intentar otra vez</button>
    `;
  }

  document.getElementById('restartButton').addEventListener('click', restartQuiz);
}

function getFeedback() {
  const percentage = (score / questions.length) * 100;
  if (percentage === 100) return '¡Excelente! Dominas el cuestionario.';
  if (percentage >= 70) return 'Muy bien, buen trabajo.';
  if (percentage >= 40) return 'Bien, repasa un poco más y lo lograrás.';
  return 'Sigue practicando, puedes mejorar.';
}

function gradeQuestion() {
  if (selectedOptionIndex === null) return;

  const question = questions[currentQuestionIndex];
  const buttons = Array.from(optionsEl.children);
  answered = true;

  buttons.forEach((button, idx) => {
    button.disabled = true;
    if (idx === question.answer) {
      button.classList.add('correct');
    }
    if (idx === selectedOptionIndex && idx !== question.answer) {
      button.classList.add('wrong');
    }
  });

  if (selectedOptionIndex === question.answer) {
    score += 1;
    // Reproducir video de respuesta correcta (si existe)
    if (correctVideo && correctVideoContainer) {
      try {
        correctVideoContainer.classList.remove('hidden');
        videoContinueBtn.classList.add('hidden');
        correctVideo.currentTime = 0;
        correctVideo.muted = true; // video sin sonido, música sigue sonando
        correctVideo.play().catch(() => {});
        // Pausar video después de 2.5 segundos y mostrar botón
        setTimeout(() => {
          correctVideo.pause();
          videoContinueBtn.classList.remove('hidden');
        }, 2500);
      } catch (e) {
        console.warn('No se pudo reproducir el video:', e);
      }
    }
  }

  nextButton.textContent = currentQuestionIndex < questions.length - 1 ? 'Continuar' : 'Ver resultado';
  nextButton.disabled = false;
}

function handleNextButton() {
  if (selectedOptionIndex === null) return;

  if (!answered) {
    gradeQuestion();
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  quiz.classList.remove('hidden');
  resultEl.classList.add('hidden');
  renderQuestion();
}

nextButton.addEventListener('click', handleNextButton);
startButton.addEventListener('click', startQuiz);
videoContinueBtn.addEventListener('click', () => {
  correctVideoContainer.classList.add('hidden');
  handleNextButton();
});
