// HTML Elements

const startScreen = document.querySelector("#start-screen");
const startButton = document.querySelector("#start-btn");

const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#result-screen");
const questionText = document.querySelector("#question-text");
const scoreSpan = document.querySelector("#score");
const progressBar = document.querySelector("#progress");
const currentQuestionSpan = document.querySelector("#current-question");
const totalQuestionSpan = document.querySelector("#total-question");

const answersContainer = document.querySelector("#answer-container");
const maxScoreSpan = document.querySelector("#max-score");
const finalScoreSpan = document.querySelector("#final-score");
const restartButton = document.querySelector("#restart-btn");
const resultMessage = document.querySelector("#result-message");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// Quiz states
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
function startQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset- it is a property of a button elements which you can use whenever you want to store soe information
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled == true) return;
  answersDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  if (isCorrect === true) {
    score++;
    scoreSpan.textContent = score;
  }

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultsScreen.classList.add("active");
  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions) * 100;
  if (percentage == 100) {
    resultMessage.textContent = "Perfect! You are Awesome!!!";
  } else if (percentage > 80) {
    resultMessage.textContent = "Nice! Almost there!!!";
  } else if (percentage > 50) {
    resultMessage.textContent = "N00000! Not quite here!!!";
  } else {
    resultMessage.textContent = "WTF!!!!!";
  }
}

function restartQuiz() {
  resultsScreen.classList.remove("active");
  startQuiz();
}
