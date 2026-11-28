const readline = require("readline");
const { stdin: input, stdout: output } = require("process");

const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which language is used to style web pages?",
    answer: "css"
  },
  {
    question: "Which programming language runs in the browser to make web pages interactive?",
    answer: "javascript"
  },
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  }
];
// Function to run the quiz game in the terminal
async function runQuiz() {
  const rl = readline.createInterface({ input, output });
  const lines = rl[Symbol.asyncIterator]();
  let score = 0; // Initialize score counter

  const ask = async (promptText) => {
    output.write(promptText);
    const { value, done } = await lines.next();
    return done ? null : value;
  };

  try {
    // Loop through each question in the quizQuestions array
    for (let i = 0; i < quizQuestions.length; i++) {
      const currentQuestion = quizQuestions[i];
      // Prompt the user for an answer
      const userAnswer = await ask(
        `\nQuestion ${i + 1} of ${quizQuestions.length}:\n${currentQuestion.question}\nYour answer: `
      );
      // Normalize input (handle EOF safely, lowercase, and trim whitespace)
      const normalizedAnswer = userAnswer !== null ? userAnswer.toLowerCase().trim() : "";
      // Check if the user's answer matches the correct answer
      if (normalizedAnswer === currentQuestion.answer.toLowerCase().trim()) {
        score++;
        console.log("Correct!");
      } else {
        console.log(`Wrong! The correct answer is: ${currentQuestion.answer}`);
      }
    }
    // Show final score and a closing message
    const total = quizQuestions.length;
    let message = `\nQuiz Over! Your final score is ${score} out of ${total}.`;
    if (score === total) {
      message += "\nExcellent! You got a perfect score!";
    } else if (score >= total / 2) {
      message += "\nGood job! Keep practicing!";
    } else {
      message += "\nKeep learning and try again!";
    }
    console.log(message);
  } finally {
    rl.close();
  }
}
// Start the quiz
runQuiz();