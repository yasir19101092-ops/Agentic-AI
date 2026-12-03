/* =========================================================
   Quizly — App logic
   Screens, scoring, answer feedback and the answer review.
   ========================================================= */

"use strict";

const QUESTION_BANK = window.QUIZ_QUESTIONS;

const TOTAL = QUESTION_BANK.length;          // 10
const POINTS_PER_Q = 100 / TOTAL;            // 10
const POINT_LABEL = Number.isInteger(POINTS_PER_Q)
  ? String(POINTS_PER_Q)
  : POINTS_PER_Q.toFixed(1);

/* ---------------------------------------------------------
   State
--------------------------------------------------------- */
let deck = [];        // shuffled questions with shuffled options
let current = 0;      // current question index
let answers = [];     // { question, chosen, correctText, isCorrect }
let answered = false; // is the current question locked?

/* ---------------------------------------------------------
   Elements
--------------------------------------------------------- */
const screens = {
  start:  document.getElementById("screen-start"),
  quiz:   document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result")
};

const el = {
  qNumber:   document.getElementById("q-number"),
  qTotal:    document.getElementById("q-total"),
  pointsPill: document.getElementById("q-points"),
  progress:  document.getElementById("progress-bar"),
  question:  document.getElementById("question-text"),
  options:   document.getElementById("options"),
  feedback:  document.getElementById("feedback"),
  next:      document.getElementById("btn-next"),
  score:     document.getElementById("result-score"),
  ring:      document.getElementById("ring-value"),
  title:     document.getElementById("result-title"),
  message:   document.getElementById("result-message"),
  correct:   document.getElementById("stat-correct"),
  wrong:     document.getElementById("stat-wrong"),
  review:    document.getElementById("review")
};

// Keep the header labels in sync with the question bank
el.qTotal.textContent = TOTAL;
el.pointsPill.textContent = `${POINT_LABEL} pts`;

/* ---------------------------------------------------------
   Helpers
--------------------------------------------------------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------------------------------------------------
   Game flow
--------------------------------------------------------- */
function startQuiz() {
  deck = shuffle(QUESTION_BANK).map(item => {
    const options = shuffle(
      item.options.map((text, i) => ({ text, isCorrect: i === item.correct }))
    );
    return {
      q: item.q,
      options,
      correctText: item.options[item.correct],
      why: item.why
    };
  });

  current = 0;
  answers = [];
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const item = deck[current];

  el.qNumber.textContent = current + 1;
  el.progress.style.width = ((current) / TOTAL) * 100 + "%";
  el.question.textContent = item.q;

  el.feedback.className = "feedback";
  el.feedback.textContent = "";

  el.next.disabled = true;
  el.next.textContent = current === TOTAL - 1 ? "See my result →" : "Next question";

  el.options.innerHTML = "";
  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.innerHTML = `<span class="key">${String.fromCharCode(65 + i)}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => chooseOption(btn, opt, i));
    el.options.appendChild(btn);
  });
}

function chooseOption(btn, opt, index) {
  if (answered) return;
  answered = true;

  const item = deck[current];
  const buttons = [...el.options.children];

  buttons.forEach((b, i) => {
    b.disabled = true;
    const o = item.options[i];
    if (o.isCorrect) b.classList.add("correct");
    else if (b === btn) b.classList.add("wrong");
    else b.classList.add("dim");
  });

  const isCorrect = opt.isCorrect;
  answers.push({
    question: item.q,
    chosen: opt.text,
    correctText: item.correctText,
    isCorrect,
    why: item.why
  });

  if (isCorrect) {
    el.feedback.className = "feedback show good";
    el.feedback.innerHTML =
      `<span><b>✓ Correct! +${POINT_LABEL} points</b><span class="why">${item.why}</span></span>`;
  } else {
    el.feedback.className = "feedback show bad";
    el.feedback.innerHTML =
      `<span><b>✗ Not quite. The correct answer is “${item.correctText}”.</b>` +
      `<span class="why">${item.why}</span></span>`;
  }

  el.progress.style.width = ((current + 1) / TOTAL) * 100 + "%";
  el.next.disabled = false;
  el.next.focus({ preventScroll: true });
}

function nextQuestion() {
  if (!answered) return;
  if (current === TOTAL - 1) {
    showResults();
  } else {
    current++;
    renderQuestion();
  }
}

function showResults() {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const wrongCount = TOTAL - correctCount;
  const score = Math.round(correctCount * POINTS_PER_Q);

  el.score.textContent = "0";
  el.correct.textContent = correctCount;
  el.wrong.textContent = wrongCount;

  const verdict = getVerdict(score);
  el.title.textContent = verdict.title;
  el.message.textContent = verdict.message;

  buildReview();
  showScreen("result");

  // Animate the ring and count the score up
  el.ring.style.strokeDashoffset = 553;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.ring.style.strokeDashoffset = String(553 - (score / 100) * 553);
    });
  });

  animateCount(el.score, score, 1200);
}

function getVerdict(score) {
  if (score === 100) return {
    title: "Perfect score! 🏆",
    message: "Flawless. All ten answers correct — that's a genuinely rare result. Well played!"
  };
  if (score >= 80) return {
    title: "Outstanding! 🔥",
    message: "You clearly know your stuff. Just a slip or two away from a perfect run."
  };
  if (score >= 60) return {
    title: "Solid effort! 👏",
    message: "A respectable score. Review the misses below and you'll be in the high scores next time."
  };
  if (score >= 40) return {
    title: "Not bad at all 🙂",
    message: "You're halfway there. A little brushing up on the answers below will go a long way."
  };
  return {
    title: "Room to grow 🌱",
    message: "Tough round — but every miss is a fact you now know. Give it another shot!"
  };
}

function animateCount(node, target, duration) {
  const start = performance.now();
  function frame(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function buildReview() {
  el.review.innerHTML = "";
  answers.forEach((a, i) => {
    const li = document.createElement("li");
    const yourAnswer = a.isCorrect
      ? `<b>${a.chosen}</b>`
      : `<b>${a.chosen}</b> <span class="fix">→ ${a.correctText}</span>`;
    li.innerHTML = `
      <span class="mark ${a.isCorrect ? "ok" : "no"}">${a.isCorrect ? "✓" : "✗"}</span>
      <div class="review-body">
        <div class="qtext">${i + 1}. ${a.question}</div>
        <div class="atext">${yourAnswer}</div>
        <div class="explain">${a.why}</div>
      </div>`;
    el.review.appendChild(li);
  });
}

/* ---------------------------------------------------------
   Events
--------------------------------------------------------- */
document.getElementById("btn-start").addEventListener("click", startQuiz);
el.next.addEventListener("click", nextQuestion);
document.getElementById("btn-again").addEventListener("click", startQuiz);
document.getElementById("btn-home").addEventListener("click", () => showScreen("start"));

document.addEventListener("keydown", (e) => {
  const quizVisible = screens.quiz.classList.contains("active");

  if (quizVisible) {
    if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
      const btn = el.options.children[Number(e.key) - 1];
      if (btn) btn.click();
    } else if (answered && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      nextQuestion();
    }
  } else if (
    screens.start.classList.contains("active") &&
    e.key === "Enter" &&
    !e.target.closest("button")
  ) {
    startQuiz();
  }
});
