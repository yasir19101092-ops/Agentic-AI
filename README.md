# Quizly — Agentic AI Quiz

A 10-question quiz on Agentic AI. Each question has four options, and every correct
answer is worth 10 points for a final score out of 100.

Built with plain HTML, CSS and JavaScript — no build step, no dependencies.

## Run it

Open `index.html` in any modern browser (double-click it).

Optionally, serve the folder locally:

```powershell
# Python 3
python -m http.server 8080
```

Then visit <http://localhost:8080>.

## Features

- 10 Agentic AI questions with exactly 4 options each
- Instant feedback with the correct answer and a short explanation
- Final score out of 100 with an animated score ring and verdict
- Full answer review with explanations
- Questions and options reshuffle on every play
- Keyboard support: `1`–`4` to answer, `Enter` to continue
- Responsive layout for desktop and mobile

## Project structure

```
Quiz App/
├── index.html           # Page markup
├── css/
│   └── styles.css       # All styles
├── js/
│   ├── questions.js     # Question bank (edit this to change questions)
│   └── app.js           # Quiz logic, scoring and review
├── assets/
│   └── favicon.svg      # Browser tab icon
└── README.md
```

## Edit the questions

Open `js/questions.js` and edit the `window.QUIZ_QUESTIONS` array:

```js
{
  q: "What best describes an AI agent?",
  options: [
    "A model that only answers one prompt at a time",
    "A system that perceives its environment and takes actions to reach a goal",
    "A fixed set of rules with no learning ability",
    "A database of pre-written responses"
  ],
  correct: 1, // index of the right option (0-3)
  why: "Agents pair a model with the ability to observe, decide and act."
}
```

Keep four options per question. The score is calculated automatically from the
number of questions, so you can add or remove questions and the total still adds
up to 100.
