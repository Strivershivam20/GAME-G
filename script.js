/* =========================================================
   LEXICON CINEMA — Game Logic, Accessibility & Audio Engine
   ========================================================= */

const QUESTIONS = [
  {
    category: "Subject-Verb Agreement",
    question: "Neither the teacher nor the students _____ ready for the surprise test.",
    options: ["was", "were", "is", "has been"],
    correctIndex: 1,
    hint: "With 'neither...nor', the verb agrees with the subject closest to it ('students' is plural).",
    explanation: "In 'neither...nor' sentences, the verb matches the nearer subject. Since 'students' is plural, 'were' is correct."
  },
  {
    category: "Tenses",
    question: "By the time we reached the cinema hall, the movie _____ already _____.",
    options: ["had / started", "has / started", "was / starting", "will / start"],
    correctIndex: 2,
    hint: "Use the Past Perfect tense for an action completed before another past action.",
    explanation: "'Had started' (Past Perfect) shows the movie began before the past moment you reached the hall."
  },
  {
    category: "Prepositions",
    question: "She has been preparing for the national debate _____ last November.",
    options: ["for", "from", "since", "during"],
    correctIndex: 2,
    hint: "Use this preposition with a specific starting point in time, not a duration.",
    explanation: "'Since' is used with a fixed starting point (last November), whereas 'for' is used with a period of time."
  },
  {
    category: "Conditionals",
    question: "If I _____ you, I would accept that scholarship immediately.",
    options: ["am", "was", "were", "be"],
    correctIndex: 2,
    hint: "Unreal or imaginary situations in the 2nd conditional use the subjunctive form.",
    explanation: "In hypothetical 'if' clauses, formal English uses 'If I were you' rather than 'was'."
  },
  {
    category: "Articles",
    question: "He wants to become _____ honest journalist and travel around the world.",
    options: ["a", "an", "the", "no article"],
    correctIndex: 1,
    hint: "Listen to the sound at the start of 'honest' — the 'h' is silent!",
    explanation: "Because 'honest' begins with a vowel sound (/ɒ/), we use 'an' before it."
  },
  {
    category: "Pronouns",
    question: "Between you and _____, this new storyline is much better than the original.",
    options: ["I", "me", "myself", "mine"],
    correctIndex: 1,
    hint: "'Between' is a preposition, so it must be followed by an object pronoun.",
    explanation: "Prepositions like 'between' always take object pronouns ('you and me', not 'you and I')."
  },
  {
    category: "Passive Voice",
    question: "The ancient manuscript _____ by a team of historians last year.",
    options: ["discovered", "was discovered", "has discovered", "is discovering"],
    correctIndex: 1,
    hint: "The manuscript did not perform the action — it received the action in the past.",
    explanation: "Past simple passive uses 'was/were + past participle', giving 'was discovered'."
  },
  {
    category: "Conjunctions",
    question: "Hardly had the train left the platform _____ it began to pour heavily.",
    options: ["than", "when", "then", "that"],
    correctIndex: 1,
    hint: "'No sooner' pairs with 'than', while 'Hardly' and 'Scarcely' pair with a different word.",
    explanation: "The correct correlative pair is 'Hardly... when' (never 'Hardly... than')."
  },
  {
    category: "Modals",
    question: "You _____ wear a seatbelt while driving; it is required by law.",
    options: ["might", "could", "must", "would"],
    correctIndex: 2,
    hint: "Choose the modal verb that expresses a strict rule or legal obligation.",
    explanation: "'Must' expresses strong obligation or a mandatory rule."
  },
  {
    category: "Comparative Adjectives",
    question: "Of the two scripts we reviewed today, the second one is _____.",
    options: ["most engaging", "more engaging", "much engaging", "very engaging"],
    correctIndex: 1,
    hint: "When comparing exactly two things, use the comparative degree, not the superlative.",
    explanation: "For two items, use the comparative form ('more engaging'), not the superlative ('most engaging')."
  }
];

const MAX_MARKS = QUESTIONS.length * 10;

// Game State
const state = {
  currentIndex: 0,
  totalMarks: 0,
  attemptsLeft: 2,
  questionResolved: false,
  firstTryCount: 0,
  secondTryCount: 0,
  missedCount: 0,
  soundEnabled: true,
  customCursorEnabled: true
};

// DOM Elements
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const endScreen = document.getElementById("endScreen");

const startGameBtn = document.getElementById("startGameBtn");
const restartBtn = document.getElementById("restartBtn");

const questionCounter = document.getElementById("questionCounter");
const totalMarksEl = document.getElementById("totalMarks");
const scorePill = document.querySelector(".score-pill");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");

const categoryTag = document.getElementById("categoryTag");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");

const chanceDot1 = document.getElementById("chanceDot1");
const chanceDot2 = document.getElementById("chanceDot2");
const chanceText = document.getElementById("chanceText");

const feedbackBanner = document.getElementById("feedbackBanner");
const feedbackIcon = document.getElementById("feedbackIcon");
const feedbackMessage = document.getElementById("feedbackMessage");

const hintBox = document.getElementById("hintBox");
const hintText = document.getElementById("hintText");
const hintBtn = document.getElementById("hintBtn");
const revealBtn = document.getElementById("revealBtn");
const nextBtn = document.getElementById("nextBtn");

const correctModal = document.getElementById("correctModal");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalAnswerPreview = document.getElementById("modalAnswerPreview");
const modalExplanation = document.getElementById("modalExplanation");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalNextLabel = document.getElementById("modalNextLabel");

const finalScoreNum = document.getElementById("finalScoreNum");
const rankBadge = document.getElementById("rankBadge");
const statFirstTry = document.getElementById("statFirstTry");
const statSecondTry = document.getElementById("statSecondTry");
const statMissed = document.getElementById("statMissed");

const cursorToggleBtn = document.getElementById("cursorToggleBtn");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const soundIcon = document.getElementById("soundIcon");
const srAnnouncer = document.getElementById("srAnnouncer");

const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

/* =========================================================
   WEB AUDIO API — CINEMATIC SOUND EFFECTS (Zero external files)
   ========================================================= */
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  if (!state.soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

const SFX = {
  correct() {
    playTone(523.25, 0.18, "triangle", 0.1, 0);
    playTone(659.25, 0.2, "triangle", 0.1, 0.09);
    playTone(783.99, 0.35, "triangle", 0.12, 0.18);
  },
  wrong() {
    playTone(220, 0.18, "sawtooth", 0.06, 0);
    playTone(175, 0.26, "sawtooth", 0.06, 0.12);
  },
  hint() {
    playTone(587.33, 0.15, "sine", 0.07, 0);
    playTone(880, 0.22, "sine", 0.07, 0.08);
  },
  reveal() {
    playTone(440, 0.16, "sine", 0.07, 0);
    playTone(554.37, 0.22, "sine", 0.07, 0.08);
  },
  victory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.32, "triangle", 0.1, i * 0.11);
    });
  }
};

/* =========================================================
   ACCESSIBILITY ANNOUNCER
   ========================================================= */
function announce(message) {
  srAnnouncer.textContent = "";
  setTimeout(() => {
    srAnnouncer.textContent = message;
  }, 40);
}

/* =========================================================
   CUSTOM CINEMATIC CURSOR HANDLING
   ========================================================= */
let mouseX = -100;
let mouseY = -100;
let ringX = -100;
let ringY = -100;

function initCursor() {
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (isTouch) {
    state.customCursorEnabled = false;
    cursorToggleBtn.setAttribute("aria-pressed", "false");
    return;
  }

  document.body.classList.add("custom-cursor-enabled");

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  window.addEventListener("mousedown", () => cursorRing.classList.add("is-pressed"));
  window.addEventListener("mouseup", () => cursorRing.classList.remove("is-pressed"));

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("button, a, [role='button']")) {
      cursorRing.classList.add("is-hover");
    } else {
      cursorRing.classList.remove("is-hover");
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

function toggleCursor() {
  state.customCursorEnabled = !state.customCursorEnabled;
  document.body.classList.toggle("custom-cursor-enabled", state.customCursorEnabled);
  cursorToggleBtn.setAttribute("aria-pressed", String(state.customCursorEnabled));
  announce(state.customCursorEnabled ? "Custom cinematic cursor enabled" : "Default system cursor enabled");
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  soundIcon.textContent = state.soundEnabled ? "🔊" : "🔇";
  announce(state.soundEnabled ? "Sound effects enabled" : "Sound effects muted");
}

/* =========================================================
   CORE GAME FLOW
   ========================================================= */
function updateHUD() {
  const sceneNum = String(Math.min(state.currentIndex + 1, QUESTIONS.length)).padStart(2, "0");
  const totalNum = String(QUESTIONS.length).padStart(2, "0");
  questionCounter.textContent = `${sceneNum} / ${totalNum}`;
  totalMarksEl.textContent = `${state.totalMarks} / ${MAX_MARKS}`;

  const progressPct = Math.round((state.currentIndex / QUESTIONS.length) * 100);
  progressFill.style.width = `${progressPct}%`;
  progressBar.setAttribute("aria-valuenow", String(progressPct));
}

function addMarks(points) {
  state.totalMarks += points;
  totalMarksEl.textContent = `${state.totalMarks} / ${MAX_MARKS}`;
  scorePill.classList.remove("bump");
  void scorePill.offsetWidth;
  scorePill.classList.add("bump");
}

function updateChancesUI() {
  chanceDot1.className = "chance-dot";
  chanceDot2.className = "chance-dot";

  if (state.attemptsLeft === 2) {
    chanceDot1.classList.add("active");
    chanceDot2.classList.add("active");
    chanceText.textContent = "2 Left";
  } else if (state.attemptsLeft === 1) {
    chanceDot1.classList.add("lost");
    chanceDot2.classList.add("active");
    chanceText.textContent = "1 Left (Second Chance!)";
  } else {
    chanceDot1.classList.add("lost");
    chanceDot2.classList.add("lost");
    chanceText.textContent = "0 Left";
  }
}

function showFeedback(type, icon, msg) {
  feedbackBanner.className = `feedback-banner ${type}`;
  feedbackIcon.textContent = icon;
  feedbackMessage.textContent = msg;
  feedbackBanner.hidden = false;
  announce(msg);
}

function hideFeedback() {
  feedbackBanner.hidden = true;
}

function startGame() {
  state.currentIndex = 0;
  state.totalMarks = 0;
  state.firstTryCount = 0;
  state.secondTryCount = 0;
  state.missedCount = 0;

  startScreen.hidden = true;
  endScreen.hidden = true;
  quizScreen.hidden = false;

  loadQuestion();
}

function loadQuestion() {
  const q = QUESTIONS[state.currentIndex];
  state.attemptsLeft = 2;
  state.questionResolved = false;

  updateHUD();
  updateChancesUI();
  hideFeedback();

  // Reset Hint & Buttons
  hintBox.hidden = true;
  hintText.textContent = q.hint;
  hintBtn.disabled = false;
  hintBtn.setAttribute("aria-expanded", "false");
  revealBtn.disabled = false;
  nextBtn.disabled = true;

  const isLast = state.currentIndex === QUESTIONS.length - 1;
  nextBtn.querySelector("span").textContent = isLast ? "View Final Score" : "Next Scene";

  categoryTag.textContent = q.category;
  questionText.textContent = q.question;

  // Build Accessible Option Buttons
  optionsGrid.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.index = String(idx);
    btn.setAttribute("aria-label", `Option ${idx + 1} (${letters[idx]}): ${optText}`);

    btn.innerHTML = `
      <span class="option-key" aria-hidden="true">${idx + 1}</span>
      <span class="option-text">${optText}</span>
      <span class="option-status" aria-hidden="true"></span>
    `;

    btn.addEventListener("click", () => handleOptionSelect(idx, btn));
    optionsGrid.appendChild(btn);
  });

  // Focus first option for seamless keyboard flow
  const firstBtn = optionsGrid.querySelector(".option-btn");
  if (firstBtn) firstBtn.focus();
  announce(`Scene ${state.currentIndex + 1} of ${QUESTIONS.length}. ${q.question}`);
}

function handleOptionSelect(selectedIndex, btnEl) {
  if (state.questionResolved || btnEl.disabled) return;

  const q = QUESTIONS[state.currentIndex];
  const isCorrect = selectedIndex === q.correctIndex;

  if (isCorrect) {
    state.questionResolved = true;
    btnEl.classList.add("is-correct");
    btnEl.querySelector(".option-status").textContent = "✓ CORRECT";
    lockAllOptions();

    const earned = state.attemptsLeft === 2 ? 10 : 5;
    if (state.attemptsLeft === 2) {
      state.firstTryCount += 1;
    } else {
      state.secondTryCount += 1;
    }

    addMarks(earned);
    SFX.correct();
    nextBtn.disabled = false;
    hintBtn.disabled = true;
    revealBtn.disabled = true;

    openCorrectModal(earned, q);
  } else {
    SFX.wrong();
    btnEl.classList.add("is-wrong");
    btnEl.disabled = true;
    btnEl.querySelector(".option-status").textContent = "✗ WRONG";
    state.attemptsLeft -= 1;
    updateChancesUI();

    if (state.attemptsLeft === 1) {
      showFeedback(
        "warning",
        "⚠️",
        "Galat jawab! Don't worry — you have 1 Second Chance left. Try another option or use a Hint!"
      );
      // Move keyboard focus to next available option
      const nextAvailable = optionsGrid.querySelector(".option-btn:not(:disabled)");
      if (nextAvailable) nextAvailable.focus();
    } else {
      // Out of chances
      state.questionResolved = true;
      state.missedCount += 1;
      lockAllOptions();
      highlightCorrectOption(q.correctIndex);

      showFeedback(
        "danger",
        "✖",
        `Out of chances! The correct answer is "${q.options[q.correctIndex]}". ${q.explanation}`
      );
      hintBtn.disabled = true;
      revealBtn.disabled = true;
      nextBtn.disabled = false;
      nextBtn.focus();
    }
  }
}

function lockAllOptions() {
  optionsGrid.querySelectorAll(".option-btn").forEach((b) => {
    b.disabled = true;
  });
}

function highlightCorrectOption(correctIndex) {
  const correctBtn = optionsGrid.querySelector(`.option-btn[data-index="${correctIndex}"]`);
  if (correctBtn) {
    correctBtn.classList.add("is-correct");
    correctBtn.querySelector(".option-status").textContent = "✓ ANSWER";
  }
}

function showHint() {
  if (hintBtn.disabled) return;
  hintBox.hidden = false;
  hintBtn.setAttribute("aria-expanded", "true");
  hintBtn.disabled = true;
  SFX.hint();
  announce(`Hint: ${QUESTIONS[state.currentIndex].hint}`);
}

function revealCorrectAnswer() {
  if (state.questionResolved || revealBtn.disabled) return;

  const q = QUESTIONS[state.currentIndex];
  state.questionResolved = true;
  state.missedCount += 1;
  state.attemptsLeft = 0;
  updateChancesUI();
  lockAllOptions();
  highlightCorrectOption(q.correctIndex);

  SFX.reveal();
  showFeedback(
    "info",
    "👁️",
    `Correct Answer: "${q.options[q.correctIndex]}" — ${q.explanation} (0 marks awarded)`
  );

  hintBtn.disabled = true;
  revealBtn.disabled = true;
  nextBtn.disabled = false;
  nextBtn.focus();
}

function openCorrectModal(earnedPoints, q) {
  const isLast = state.currentIndex === QUESTIONS.length - 1;
  modalKicker.textContent =
    earnedPoints === 10
      ? "FIRST TRY BONUS • +10 MARKS"
      : "SECOND CHANCE SUCCESS • +5 MARKS";
  modalTitle.textContent = "CORRECT!";
  modalAnswerPreview.textContent = `Answer: "${q.options[q.correctIndex]}"`;
  modalExplanation.textContent = q.explanation;
  modalNextLabel.textContent = isLast ? "VIEW FINAL SCORE" : "CONTINUE TO NEXT SCENE";

  correctModal.hidden = false;
  modalNextBtn.focus();
  announce(`Correct! You earned ${earnedPoints} marks. ${q.explanation}`);
}

function closeCorrectModalAndAdvance() {
  correctModal.hidden = true;
  goToNextQuestion();
}

function goToNextQuestion() {
  if (!state.questionResolved) return;
  state.currentIndex += 1;

  if (state.currentIndex >= QUESTIONS.length) {
    showEndScreen();
  } else {
    loadQuestion();
  }
}

function showEndScreen() {
  quizScreen.hidden = true;
  endScreen.hidden = false;

  progressFill.style.width = "100%";
  progressBar.setAttribute("aria-valuenow", "100");

  finalScoreNum.textContent = String(state.totalMarks);
  statFirstTry.textContent = String(state.firstTryCount);
  statSecondTry.textContent = String(state.secondTryCount);
  statMissed.textContent = String(state.missedCount);

  let rank = "RISING WRITER";
  if (state.totalMarks >= 90) rank = "GRAND GRAMMAR MAESTRO";
  else if (state.totalMarks >= 70) rank = "SILVER SCRIBE";
  else if (state.totalMarks >= 50) rank = "SYNTAX EXPLORER";
  rankBadge.textContent = rank;

  SFX.victory();
  restartBtn.focus();
  announce(`Quest complete! Your total marks are ${state.totalMarks} out of ${MAX_MARKS}. Rank: ${rank}.`);
}

/* =========================================================
   KEYBOARD ACCESSIBILITY & SHORTCUTS
   ========================================================= */
document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  // Global toggles
  if (key === "c" && !e.ctrlKey && !e.metaKey) {
    toggleCursor();
    return;
  }
  if (key === "m" && !e.ctrlKey && !e.metaKey) {
    toggleSound();
    return;
  }

  // Modal open handling
  if (!correctModal.hidden) {
    if (e.key === "Enter" || e.key === "Escape") {
      e.preventDefault();
      closeCorrectModalAndAdvance();
    }
    return;
  }

  // Quiz screen shortcuts
  if (!quizScreen.hidden) {
    if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const targetBtn = optionsGrid.querySelector(`.option-btn[data-index="${idx}"]`);
      if (targetBtn && !targetBtn.disabled) {
        targetBtn.click();
      }
      return;
    }

    if (key === "h" && !hintBtn.disabled) {
      e.preventDefault();
      showHint();
      return;
    }

    if (key === "a" && !revealBtn.disabled) {
      e.preventDefault();
      revealCorrectAnswer();
      return;
    }

    if (e.key === "Enter" && !nextBtn.disabled && document.activeElement !== hintBtn && document.activeElement !== revealBtn) {
      if (!document.activeElement.classList.contains("option-btn")) {
        e.preventDefault();
        goToNextQuestion();
      }
      return;
    }

    // Arrow key navigation inside options grid
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
      const enabledBtns = Array.from(optionsGrid.querySelectorAll(".option-btn:not(:disabled)"));
      if (enabledBtns.length === 0) return;
      const currentIdx = enabledBtns.indexOf(document.activeElement);
      if (currentIdx !== -1) {
        e.preventDefault();
        const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
        const nextIdx = (currentIdx + dir + enabledBtns.length) % enabledBtns.length;
        enabledBtns[nextIdx].focus();
      }
    }
  }
});

/* =========================================================
   EVENT LISTENERS & INIT
   ========================================================= */
startGameBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
hintBtn.addEventListener("click", showHint);
revealBtn.addEventListener("click", revealCorrectAnswer);
nextBtn.addEventListener("click", goToNextQuestion);
modalNextBtn.addEventListener("click", closeCorrectModalAndAdvance);
cursorToggleBtn.addEventListener("click", toggleCursor);
soundToggleBtn.addEventListener("click", toggleSound);

initCursor();
