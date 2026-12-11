
const questions = [
  {
    question: "What is JavaScript?",
    answers: [
      "A database",
      "A programming language",
      "A CSS framework",
      "An operating system"
    ],
    correctAnswer: "A programming language"
  },
  {
    question: "Which keyword declares a variable?",
    answers: ["print", "echo", "let", "display"],
    correctAnswer: "let"
  },
  {
    question: "Which method adds an element to the end of an array?",
    answers: ["pop()", "push()", "shift()", "slice()"],
    correctAnswer: "push()"
  },
  {
    question: "What does === check?",
    answers: [
      "Only value",
      "Only type",
      "Value and type",
      "Nothing"
    ],
    correctAnswer: "Value and type"
  },
  {
    question: "Which method selects an element by its ID?",
    answers: [
      "querySelectorAll()",
      "getElementById()",
      "createElement()",
      "appendChild()"
    ],
    correctAnswer: "getElementById()"
  }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const quizElement = document.getElementById("quiz");
const resultElement = document.getElementById("result");

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

function showQuestion() {
  selectedAnswer = null;

  nextButton.disabled = true;
  nextButton.style.opacity = "0.5";

  const currentQuestion = questions[currentQuestionIndex];

  questionElement.innerText = currentQuestion.question;

  answersElement.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.innerText = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => {
      selectAnswer(button, answer);
    });

    answersElement.appendChild(button);
  });
}

function selectAnswer(button, answer) {
  if (selectedAnswer !== null) {
    return;
  }

  selectedAnswer = answer;

  const currentQuestion = questions[currentQuestionIndex];

  const allButtons = document.querySelectorAll(".answer-btn");

  allButtons.forEach((btn) => {
    btn.disabled = true;

    if (btn.innerText === currentQuestion.correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (answer === currentQuestion.correctAnswer) {
    score++;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");
  }

  nextButton.disabled = false;
  nextButton.style.opacity = "1";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizElement.style.display = "none";

  resultElement.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your score: ${score} / ${questions.length}</p>
    <button id="restart-btn">Restart Quiz</button>
  `;

  document.getElementById("restart-btn").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  quizElement.style.display = "block";
  resultElement.innerHTML = "";

  showQuestion();
}

showQuestion();
