// Quiz data and app state are kept in one place.
const questions = [
  { category: "WEB DEVELOPMENT", question: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language"], answer: 1, explanation: "HTML means HyperText Markup Language. It gives a web page its structure." },
  { category: "JAVASCRIPT", question: "Which keyword declares a variable that can be reassigned?", options: ["const", "static", "let", "final"], answer: 2, explanation: "Use let when you need a block-scoped variable that can be reassigned." },
  { category: "CSS", question: "Which CSS property changes the text colour?", options: ["font-style", "text-colour", "background", "color"], answer: 3, explanation: "The color property sets the foreground colour of text." },
  { category: "JAVASCRIPT", question: "Which array method creates a new array by transforming every item?", options: ["map()", "find()", "push()", "some()"], answer: 0, explanation: "map() runs a callback for each item and returns a new array." },
  { category: "WEB", question: "What does CSS stand for?", options: ["Creative Style System", "Cascading Style Sheets", "Computer Styled Sections", "Colourful Sheet Syntax"], answer: 1, explanation: "CSS stands for Cascading Style Sheets and controls presentation." },
  { category: "JAVASCRIPT", question: "Which method converts a JSON string into a JavaScript value?", options: ["JSON.stringify()", "JSON.convert()", "JSON.parse()", "JSON.object()"], answer: 2, explanation: "JSON.parse() reads a JSON string and converts it into a JavaScript value." },
  { category: "WEB DEVELOPMENT", question: "Which HTTP method is commonly used to request data?", options: ["GET", "PUSH", "SEND", "TAKE"], answer: 0, explanation: "GET is commonly used to retrieve a resource from a server." },
  { category: "JAVASCRIPT", question: "Where can a browser store data that remains after the tab is closed?", options: ["sessionOnly", "localStorage", "temporaryVar", "console"], answer: 1, explanation: "localStorage persists key-value data in the browser until it is cleared." }
];

const state = {
  currentQuestion: 0,
  score: 0,
  selectedAnswer: null,
  answered: false,
  bestScore: Number(localStorage.getItem("quizzyBestScore")) || 0
};

const questionCount = document.getElementById("question-count");
const scoreLabel = document.getElementById("score-label");
const progressTrack = document.getElementById("progress-track");
const progressFill = document.getElementById("progress-fill");
const category = document.getElementById("question-category");
const questionText = document.getElementById("question-text");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const quizContent = document.getElementById("quiz-content");
const resultScreen = document.getElementById("result-screen");

function renderQuestion() {
  const question = questions[state.currentQuestion];
  state.selectedAnswer = null;
  state.answered = false;

  questionCount.textContent = `QUESTION ${state.currentQuestion + 1} / ${questions.length}`;
  scoreLabel.textContent = `SCORE: ${state.score}`;
  progressTrack.setAttribute("aria-valuemax", questions.length);
  progressTrack.setAttribute("aria-valuenow", state.currentQuestion);
  progressFill.style.width = `${(state.currentQuestion / questions.length) * 100}%`;
  category.textContent = question.category;
  questionText.textContent = question.question;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.innerHTML = state.currentQuestion === questions.length - 1
    ? 'See results <span aria-hidden="true">→</span>'
    : 'Next question <span aria-hidden="true">→</span>';

  answers.replaceChildren();
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.innerHTML = `<span class="answer-key">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    answers.append(button);
  });
}

function selectAnswer(index) {
  if (state.answered) return;

  const question = questions[state.currentQuestion];
  state.selectedAnswer = index;
  state.answered = true;

  if (index === question.answer) {
    state.score += 1;
    feedback.textContent = `Correct! ${question.explanation}`;
    feedback.className = "feedback good";
  } else {
    feedback.textContent = `Not quite. ${question.explanation}`;
    feedback.className = "feedback bad";
  }

  [...answers.children].forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === question.answer) button.classList.add("correct");
    if (buttonIndex === index && index !== question.answer) button.classList.add("wrong");
  });

  scoreLabel.textContent = `SCORE: ${state.score}`;
  nextButton.disabled = false;
}

function showResults() {
  progressFill.style.width = "100%";
  progressTrack.setAttribute("aria-valuenow", questions.length);
  quizContent.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem("quizzyBestScore", String(state.bestScore));
  }

  document.getElementById("final-score").textContent = `${state.score} / ${questions.length}`;
  document.getElementById("best-score").textContent = `${state.bestScore} / ${questions.length}`;

  const percentage = (state.score / questions.length) * 100;
  document.getElementById("result-title").textContent =
    percentage === 100 ? "Perfect score!" : percentage >= 60 ? "Great work!" : "Keep practising!";
  document.getElementById("result-copy").textContent =
    percentage === 100 ? "Outstanding! You got every question right."
      : percentage >= 60 ? "Nice effort. You are building a strong foundation."
      : "Every attempt is progress. Give it another try and beat your score.";
}

nextButton.addEventListener("click", () => {
  if (!state.answered) return;
  if (state.currentQuestion < questions.length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

document.getElementById("restart-btn").addEventListener("click", () => {
  state.currentQuestion = 0;
  state.score = 0;
  state.selectedAnswer = null;
  state.answered = false;
  resultScreen.classList.add("hidden");
  quizContent.classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
