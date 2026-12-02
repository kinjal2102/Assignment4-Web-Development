# Interactive Terminal Quiz Game — Web Development Assignment 4

A command-line quiz application built with **JavaScript (Node.js)** using the built-in `readline` module and async iterators. Created by **Kinjal Gupta** (`Kinjal2102`) as a web development assignment demonstrating asynchronous input handling, string normalization, conditional scoring, and terminal interactivity.

## ✨ Features

* **Interactive CLI Prompts:** Uses Node.js `readline` and `Symbol.asyncIterator` to sequentially ask 6 trivia and web development questions in the terminal.
* **Smart Input Normalization:** Automatically trims extra spaces and converts user input to lowercase (`.toLowerCase().trim()`) so answers are evaluated fairly regardless of capitalization.
* **Instant Feedback:** Displays `"Correct!"` or reveals the exact right answer immediately after each response.
* **Dynamic Score Summary:** Calculates the final score (`score` out of `6`) and displays personalized feedback based on performance (perfect score, passing score, or encouragement to practice again).
* **Safe Resource Cleanup:** Uses a `try...finally` block to ensure the `readline` interface closes cleanly when the quiz finishes.

## 🛠️ Technologies Used

* **JavaScript (ES6+)** — `async/await`, `for` loops, array of objects, template literals, and conditional logic
* **Node.js** — Built-in `readline` and `process` modules for terminal I/O
* **HTML5** — Basic wrapper template (`index.html`) linking `script.js`

## 📂 Project Structure

```text
Assignment4.html/
├── index.html      # Basic HTML document linking script.js
└── script.js       # Node.js CLI quiz logic and question bank
```

## 🚀 How to Run Locally

1. **Make sure Node.js is installed** on your computer.
2. **Clone the repository:**
   ```bash
   git clone [https://github.com/Kinjal2102/Assignment4.git](https://github.com/Kinjal2102/Assignment4.git)
   ```
3. **Navigate into the project folder:**
   ```bash
   cd Assignment4.html
   ```
4. **Run the quiz in your terminal:**
   ```bash
   node script.js
   ```

## 👤 Author

**Kinjal Gupta**  
GitHub: [Kinjal2102](https://github.com/Kinjal2102)
