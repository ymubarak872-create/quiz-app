const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which language styles web pages?",
    options: ["HTML", "Java", "CSS", "Python"],
    answer: 2
  },
  {
    question: "Which language makes websites interactive?",
    options: ["CSS", "HTML", "JavaScript", "SQL"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
  nextBtn.style.display = "none";
  selected = null;
  questionEl.textContent = quizData[currentQuestion].question;

  optionsEl.forEach((btn, index) => {
    btn.textContent = quizData[currentQuestion].options[index];
    btn.style.background = "linear-gradient(135deg, #89f7fe, #66a6ff)";
  });
}

function selectAnswer(index) {
  selected = index;

  optionsEl.forEach((btn, i) => {
    btn.style.background = i === index
      ? "linear-gradient(135deg, #ff758c, #ff7eb3)"
      : "linear-gradient(135deg, #89f7fe, #66a6ff)";
  });

  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  if (selected === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = `You scored ${score} out of ${quizData.length} 🎯`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  quizEl.classList.remove("hidden");
  resultEl.classList.add("hidden");
  loadQuestion();
}