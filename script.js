// Generate random arithmetic question
function generateQuestion() {
  const operators = ["+", "-", "×", "÷"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  let num1, num2, correctAnswer;

  switch (operator) {
    case "+":
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      correctAnswer = num1 + num2;
      break;
    case "-":
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * num1); // avoid negatives
      correctAnswer = num1 - num2;
      break;
    case "×":
      num1 = Math.floor(Math.random() * 12) + 1;
      num2 = Math.floor(Math.random() * 12) + 1;
      correctAnswer = num1 * num2;
      break;
    case "÷":
      num2 = Math.floor(Math.random() * 10) + 1;
      correctAnswer = Math.floor(Math.random() * 10) + 1;
      num1 = correctAnswer * num2; // make sure divisible
      break;
  }

  const questionText = `${num1} ${operator} ${num2} = ?`;

  // Generate 3 random wrong answers near the correct one
  const options = new Set([correctAnswer]);
  while (options.size < 4) {
    const fake = correctAnswer + Math.floor(Math.random() * 10 - 5);
    if (fake >= 0) options.add(fake);
  }

  const shuffled = Array.from(options).sort(() => Math.random() - 0.5);
  const answerIndex = shuffled.indexOf(correctAnswer);

  return { question: questionText, options: shuffled, answer: answerIndex };
}

// Generate a quiz of 10 random questions
function generateQuiz(count = 10) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion());
  }
  return questions;
}

let currentQuestion = 0;
let score = 0;
let questions = [];

const questionEl = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const messageEl = document.getElementById("message");
const questionNumberEl = document.getElementById("question-number");
const resultContainer = document.getElementById("result-container");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const restartBtnFinal = document.getElementById("restart-btn-final");
const quizContainer = document.getElementById("quiz-container");

function startQuiz() {
  questions = generateQuiz(10); // new random set
  currentQuestion = 0;
  score = 0;
  resultContainer.style.display = "none";
  quizContainer.style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  questionNumberEl.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  optionButtons.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.classList.remove("correct", "incorrect");
    btn.disabled = false;
  });
  messageEl.textContent = "";
}

optionButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const selected = parseInt(btn.textContent);
    const correct = questions[currentQuestion].options[questions[currentQuestion].answer];

    optionButtons.forEach(b => (b.disabled = true));

    if (selected === correct) {
      btn.classList.add("correct");
      messageEl.textContent = "✅ Correct!";
      score++;
    } else {
      btn.classList.add("incorrect");
      messageEl.textContent = "❌ Wrong!";
      optionButtons.forEach(b => {
        if (parseInt(b.textContent) === correct) b.classList.add("correct");
      });
    }

    // Move to next after short delay
    setTimeout(() => {
      currentQuestion++;
      if (currentQuestion < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }, 1500);
  });
});

function showResult() {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
  finalScoreEl.textContent = `🎯 You scored ${score} out of ${questions.length}!`;
}

restartBtn.addEventListener("click", startQuiz);
restartBtnFinal.addEventListener("click", startQuiz);

startQuiz();
