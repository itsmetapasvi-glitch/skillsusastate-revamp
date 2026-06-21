const QUIZ_TIME_SECONDS = 300;
const progressKey = "codeQuizHubProgress";
const fallbackQuizzes = [
  {
    id: 1,
    title: "Quiz 1: HTML Basics",
    description: "Practice core HTML elements, links, images, and document structure.",
    questions: [
      { question: "What does HTML stand for?", choices: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markdown Language", "Home Tool Markup Language"], correctAnswer: 0 },
      { question: "Which HTML tag is used for the largest heading?", choices: ["<h6>", "<heading>", "<h1>", "<head>"], correctAnswer: 2 },
      { question: "Which tag creates a hyperlink?", choices: ["<link>", "<a>", "<href>", "<url>"], correctAnswer: 1 },
      { question: "Which tag is used to display an image?", choices: ["<image>", "<img>", "<picture>", "<src>"], correctAnswer: 1 },
      { question: "Which HTML element is used for an unordered list?", choices: ["<ol>", "<ul>", "<li>", "<list>"], correctAnswer: 1 }
    ]
  },
  {
    id: 2,
    title: "Quiz 2: CSS Fundamentals",
    description: "Review CSS styling, spacing, color, and positioning fundamentals.",
    questions: [
      { question: "What does CSS stand for?", choices: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style System"], correctAnswer: 1 },
      { question: "Which property changes the text color?", choices: ["font-color", "text-style", "color", "foreground"], correctAnswer: 2 },
      { question: "Which property changes the background color of an element?", choices: ["bgcolor", "background-color", "color-fill", "background-style"], correctAnswer: 1 },
      { question: "Which CSS property controls the space inside an element, between content and border?", choices: ["margin", "padding", "spacing", "border-gap"], correctAnswer: 1 },
      { question: "Which value of position places an element relative to its normal location?", choices: ["absolute", "fixed", "relative", "static"], correctAnswer: 2 }
    ]
  },
  {
    id: 3,
    title: "Quiz 3: JavaScript Essentials",
    description: "Check JavaScript syntax, variables, functions, and operators.",
    questions: [
      { question: "Which keyword is used to declare a variable in JavaScript?", choices: ["var", "let", "const", "All of the above"], correctAnswer: 3 },
      { question: "Which symbol is commonly used for single-line comments in JavaScript?", choices: ["<!-- -->", "//", "/* */", "#"], correctAnswer: 1 },
      { question: "How do you write a function in JavaScript?", choices: ["function myFunc() {}", "create myFunc() {}", "def myFunc() {}", "func myFunc() {}"], correctAnswer: 0 },
      { question: "Which method writes a message to the browser console?", choices: ["print()", "console.log()", "write()", "alert.log()"], correctAnswer: 1 },
      { question: "Which operator checks both value and type equality?", choices: ["=", "==", "===", "!="], correctAnswer: 2 }
    ]
  },
  {
    id: 4,
    title: "Quiz 4: Web Accessibility",
    description: "Practice inclusive patterns for readable, keyboard-friendly interfaces.",
    questions: [
      { question: "Why is alt text important for images?", choices: ["It makes images load faster", "It helps screen readers describe images", "It changes the image size", "It adds animation to images"], correctAnswer: 1 },
      { question: "Which is the best reason to use high color contrast?", choices: ["It makes coding easier", "It improves readability", "It reduces file size", "It centers text automatically"], correctAnswer: 1 },
      { question: "Why should form fields have labels?", choices: ["To make pages longer", "To help users understand what to enter", "To hide placeholder text", "To increase image quality"], correctAnswer: 1 },
      { question: "Which HTML element is best for a clickable button action?", choices: ["<div>", "<span>", "<button>", "<section>"], correctAnswer: 2 },
      { question: "What is one benefit of keyboard-friendly navigation?", choices: ["It helps users who cannot use a mouse", "It removes the need for CSS", "It hides links from users", "It makes pages print better"], correctAnswer: 0 }
    ]
  },
  {
    id: 5,
    title: "Quiz 5: Responsive Web Design",
    description: "Test mobile-friendly layout, flexible sizing, and viewport basics.",
    questions: [
      { question: "What is responsive web design?", choices: ["A site that only works on phones", "A design that adapts to different screen sizes", "A site that loads in under one second", "A design with many animations"], correctAnswer: 1 },
      { question: "Which CSS feature is commonly used to apply styles at different screen widths?", choices: ["variables", "media queries", "keyframes", "filters"], correctAnswer: 1 },
      { question: "Which layout method is especially useful for one-dimensional alignment?", choices: ["float", "Flexbox", "table", "inline-block"], correctAnswer: 1 },
      { question: "Why should buttons be large enough on mobile?", choices: ["To reduce HTML size", "To make them easier to tap", "To improve search rankings only", "To avoid using JavaScript"], correctAnswer: 1 },
      { question: "What does the viewport meta tag help with?", choices: ["Playing video automatically", "Controlling page scaling on mobile devices", "Adding audio to a website", "Connecting CSS files"], correctAnswer: 1 }
    ]
  },
  {
    id: 6,
    title: "Quiz 6: Internet and Web Basics",
    description: "Review browsers, URLs, HTTP, and how websites are reached.",
    questions: [
      { question: "What does URL stand for?", choices: ["Universal Resource Locator", "Uniform Resource Locator", "Unified Reference Link", "User Resource Link"], correctAnswer: 1 },
      { question: "What is a browser used for?", choices: ["To build computer hardware", "To view and interact with websites", "To connect printers", "To edit video files"], correctAnswer: 1 },
      { question: "Which of these is a web browser?", choices: ["Chrome", "Python", "Windows", "HTML"], correctAnswer: 0 },
      { question: "What does HTTP commonly relate to?", choices: ["A programming language", "A protocol for transferring web data", "An image format", "A font library"], correctAnswer: 1 },
      { question: "What is a domain name?", choices: ["The code used for page colors", "A human-readable website address", "A type of keyboard", "A hidden JavaScript function"], correctAnswer: 1 }
    ]
  },
  {
    id: 7,
    title: "Quiz 7: Digital Design Principles",
    description: "Practice layout, visual hierarchy, whitespace, and typography basics.",
    questions: [
      { question: "What is visual hierarchy?", choices: ["Putting all text at the same size", "Organizing content so important items stand out", "Using only black and white", "Keeping every section identical"], correctAnswer: 1 },
      { question: "Why is whitespace useful in design?", choices: ["It reduces clarity", "It helps separate content and improve readability", "It removes the need for headings", "It automatically adds color"], correctAnswer: 1 },
      { question: "What is the main purpose of consistent typography?", choices: ["To make content easier to read and more unified", "To hide design problems", "To reduce image loading time", "To replace navigation"], correctAnswer: 0 },
      { question: "Which choice usually improves readability most?", choices: ["Very long paragraphs with no spacing", "Clear headings and grouped sections", "Tiny text with bright backgrounds", "Using many different fonts at once"], correctAnswer: 1 },
      { question: "Why should a call-to-action button stand out?", choices: ["So users can easily find the next step", "So it blends into the page", "So it looks like body text", "So it replaces the navigation menu"], correctAnswer: 0 }
    ]
  },
  {
    id: 8,
    title: "Quiz 8: Cyber Safety",
    description: "Build practical awareness around passwords, phishing, and secure browsing.",
    questions: [
      { question: "What is a strong password usually like?", choices: ["Short and easy to guess", "A mix of letters, numbers, and symbols", "The word password", "Your first name only"], correctAnswer: 1 },
      { question: "What should you do if you receive a suspicious email link?", choices: ["Click it immediately", "Ignore warning signs", "Avoid clicking and verify the source", "Forward it to everyone"], correctAnswer: 2 },
      { question: "What is phishing?", choices: ["A way to improve Wi-Fi speed", "A scam to trick people into giving information", "A method for compressing files", "A type of monitor"], correctAnswer: 1 },
      { question: "Why is two-factor authentication useful?", choices: ["It adds an extra step of security", "It removes the need for passwords", "It makes websites colorful", "It speeds up downloads"], correctAnswer: 0 },
      { question: "Which is safest when using public Wi-Fi?", choices: ["Entering sensitive data on unknown websites", "Using secure websites and being cautious", "Disabling all passwords", "Sharing accounts with friends"], correctAnswer: 1 }
    ]
  },
  {
    id: 9,
    title: "Quiz 9: General Tech Trivia",
    description: "Try a mixed set of beginner-friendly hardware and software questions.",
    questions: [
      { question: "What does CPU stand for?", choices: ["Central Processing Unit", "Computer Primary Utility", "Central Program Upload", "Core Power Usage"], correctAnswer: 0 },
      { question: "What does RAM help a computer do?", choices: ["Store permanent files for years", "Temporarily hold data for active tasks", "Print documents", "Create internet cables"], correctAnswer: 1 },
      { question: "Which device is an output device?", choices: ["Keyboard", "Mouse", "Monitor", "Microphone"], correctAnswer: 2 },
      { question: "What is software?", choices: ["The physical parts of a computer", "Programs and applications that run on a device", "The computer desk", "A type of internet connection"], correctAnswer: 1 },
      { question: "Which file type is commonly used for web pages?", choices: [".html", ".mp3", ".png", ".exe"], correctAnswer: 0 }
    ]
  }
];

const state = {
  quizzes: [],
  activeQuiz: null,
  currentQuestion: 0,
  answers: [],
  remainingSeconds: QUIZ_TIME_SECONDS,
  timerId: null,
  startedAt: null,
  finished: false
};

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupTheme();
  setupAccessibilityWidget();
  setupScrollEffects();
  setupContactForm();
  setupScrollTop();
  loadQuizzes();
});

async function loadQuizzes() {
  setQuizGridBusy(true);
  try {
    const response = await fetch("quiz.json");
    if (!response.ok) {
      throw new Error("Quiz data could not be loaded.");
    }

    const data = await response.json();
    state.quizzes = normalizeQuizzes(data.quizzes || []);

    if (document.querySelector("[data-page='quiz']")) {
      setupQuizPage();
      return;
    }

    setupHomePage();
  } catch (error) {
    state.quizzes = normalizeQuizzes(fallbackQuizzes);
    showFallbackNotice(error.message);

    if (document.querySelector("[data-page='quiz']")) {
      setupQuizPage();
      return;
    }

    setupHomePage();
  } finally {
    setQuizGridBusy(false);
  }
}

function setupNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("nav-links");

  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.classList.toggle("active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      links.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function setupScrollEffects() {
  const progress = document.getElementById("siteProgress");
  const navbar = document.getElementById("navbar");
  const navLinks = Array.from(document.querySelectorAll("#nav-links a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const update = () => {
    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    if (progress) progress.style.width = `${Math.min(100, Math.max(0, progressWidth))}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollTop > 12);

    let activeId = "";
    sections.forEach((section) => {
      if (section.offsetTop - 120 <= scrollTop) activeId = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupTheme() {
  const toggle = document.getElementById("themeToggle");
  const icon = document.querySelector(".theme-icon");
  const savedTheme = localStorage.getItem("codeQuizHubTheme") || "dark";

  document.body.classList.toggle("light", savedTheme === "light");
  updateThemeIcon(icon);

  if (!toggle) return;

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("codeQuizHubTheme", document.body.classList.contains("light") ? "light" : "dark");
    updateThemeIcon(icon);
  });
}

function updateThemeIcon(icon) {
  if (!icon) return;
  icon.textContent = document.body.classList.contains("light") ? "Dark" : "Light";
}

function setupAccessibilityWidget() {
  const settings = getAccessibilitySettings();
  const widget = document.createElement("aside");
  widget.className = "accessibility-widget";
  widget.innerHTML = `
    <button type="button" class="accessibility-trigger" id="accessibilityTrigger" aria-expanded="false" aria-controls="accessibilityPanel" aria-label="Open accessibility options">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="4" r="2.2" fill="currentColor"></circle>
        <path d="M4.5 9.2h15v2.1h-5.1v8.2h-2.1v-4h-.6v4H9.6v-8.2H4.5z" fill="currentColor"></path>
      </svg>
    </button>
    <div class="accessibility-panel hidden" id="accessibilityPanel" role="dialog" aria-modal="false" aria-labelledby="accessibilityTitle">
      <div class="accessibility-panel-header">
        <strong id="accessibilityTitle">Accessibility</strong>
        <button type="button" id="accessibilityClose" aria-label="Close accessibility options">Close</button>
      </div>
      <button type="button" class="accessibility-option" data-a11y-option="contrast" aria-pressed="false">
        High contrast
      </button>
      <button type="button" class="accessibility-option" data-a11y-option="largeText" aria-pressed="false">
        Larger text
      </button>
      <button type="button" class="accessibility-option" data-a11y-option="readableFont" aria-pressed="false">
        Readable font
      </button>
      <button type="button" class="accessibility-option" data-a11y-option="reducedMotion" aria-pressed="false">
        Reduce motion
      </button>
      <button type="button" class="accessibility-reset" id="accessibilityReset">
        Reset
      </button>
    </div>
  `;

  document.body.appendChild(widget);

  const trigger = document.getElementById("accessibilityTrigger");
  const panel = document.getElementById("accessibilityPanel");
  const close = document.getElementById("accessibilityClose");
  const reset = document.getElementById("accessibilityReset");
  const options = Array.from(document.querySelectorAll("[data-a11y-option]"));

  applyAccessibilitySettings(settings);
  syncAccessibilityButtons(settings, options);

  trigger?.addEventListener("click", () => {
    const isOpen = panel?.classList.toggle("hidden") === false;
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  close?.addEventListener("click", () => {
    panel?.classList.add("hidden");
    trigger?.setAttribute("aria-expanded", "false");
    trigger?.focus();
  });

  options.forEach((button) => {
    button.addEventListener("click", () => {
      const option = button.dataset.a11yOption;
      settings[option] = !settings[option];
      applyAccessibilitySettings(settings);
      syncAccessibilityButtons(settings, options);
      localStorage.setItem("codeQuizHubA11y", JSON.stringify(settings));
    });
  });

  reset?.addEventListener("click", () => {
    Object.keys(settings).forEach((key) => {
      settings[key] = false;
    });
    applyAccessibilitySettings(settings);
    syncAccessibilityButtons(settings, options);
    localStorage.removeItem("codeQuizHubA11y");
  });
}

function getAccessibilitySettings() {
  const defaults = {
    contrast: false,
    largeText: false,
    readableFont: false,
    reducedMotion: false
  };

  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("codeQuizHubA11y")) };
  } catch {
    return defaults;
  }
}

function applyAccessibilitySettings(settings) {
  document.body.classList.toggle("a11y-contrast", settings.contrast);
  document.body.classList.toggle("a11y-large-text", settings.largeText);
  document.body.classList.toggle("a11y-readable-font", settings.readableFont);
  document.body.classList.toggle("a11y-reduced-motion", settings.reducedMotion);
}

function syncAccessibilityButtons(settings, buttons) {
  buttons.forEach((button) => {
    const isActive = Boolean(settings[button.dataset.a11yOption]);
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setupHomePage() {
  renderQuizCards(state.quizzes);
  populateQuizSelect();
  updateHomeStats();
  announce("quiz-library-status", `${state.quizzes.length} quizzes ready. Use search or filter to choose a topic.`);

  const search = document.getElementById("quiz-filter-q");
  const select = document.getElementById("quiz-topic-select");

  [search, select].forEach((control) => {
    if (!control) return;
    control.addEventListener("input", filterQuizCards);
    control.addEventListener("change", filterQuizCards);
  });
}

function renderQuizCards(quizzes) {
  const grid = document.getElementById("quiz-grid");
  const empty = document.getElementById("quiz-filter-empty");
  if (!grid) return;

  grid.innerHTML = "";
  grid.setAttribute("role", "list");
  empty?.classList.toggle("hidden", quizzes.length > 0);

  quizzes.forEach((quiz) => {
    const card = document.createElement("article");
    card.className = "quiz-card";
    card.setAttribute("role", "listitem");
    card.dataset.quizTitle = quiz.title.toLowerCase();
    card.dataset.quizDescription = quiz.description.toLowerCase();
    card.dataset.quizId = String(quiz.id);

    card.innerHTML = `
      <span class="quiz-card-tag">Quiz ${quiz.id}</span>
      <h3>${escapeHtml(formatQuizTitle(quiz.title))}</h3>
      <p>${escapeHtml(quiz.description)}</p>
      <div class="quiz-meta">${quiz.questions.length} questions · 5 minute round</div>
      <a class="btn btn-primary" href="quiz.html?quiz=${quiz.id}">Start Quiz</a>
    `;

    grid.appendChild(card);
  });
}

function populateQuizSelect() {
  const select = document.getElementById("quiz-topic-select");
  if (!select) return;

  select.innerHTML = `<option value="">All Quizzes</option>`;
  state.quizzes.forEach((quiz) => {
    const option = document.createElement("option");
    option.value = String(quiz.id);
    option.textContent = formatQuizTitle(quiz.title).replace(/^Quiz\s*\d+:\s*/i, "");
    select.appendChild(option);
  });
}

function filterQuizCards() {
  const searchValue = document.getElementById("quiz-filter-q")?.value.trim().toLowerCase() || "";
  const selectedQuiz = document.getElementById("quiz-topic-select")?.value || "";
  const filtered = state.quizzes.filter((quiz) => {
    const matchesSearch = `${quiz.title} ${quiz.description}`.toLowerCase().includes(searchValue);
    const matchesSelect = !selectedQuiz || String(quiz.id) === selectedQuiz;
    return matchesSearch && matchesSelect;
  });

  renderQuizCards(filtered);
  announce("quiz-library-status", `${filtered.length} ${filtered.length === 1 ? "quiz matches" : "quizzes match"} your filters.`);
}

function updateHomeStats() {
  const progress = getProgress();
  const quizIds = Object.keys(progress);
  const best = quizIds
    .map((id) => progress[id])
    .filter(Boolean)
    .sort((a, b) => b.scorePercent - a.scorePercent)[0];
  const last = quizIds
    .map((id) => progress[id])
    .filter(Boolean)
    .sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt))[0];

  setText("stat-completed", String(quizIds.length));
  setText("stat-available", String(state.quizzes.length));
  setText("stat-best", best ? `${best.scorePercent}%` : "-");
  setText("stat-best-hero", best ? `${best.scorePercent}%` : "-");
  setText("stat-last", last ? new Date(last.playedAt).toLocaleDateString() : "-");
  announce("quiz-library-status", `${state.quizzes.length} quizzes available. ${quizIds.length} completed on this device.`);
}

function setupQuizPage() {
  const params = new URLSearchParams(window.location.search);
  const quizId = Number(params.get("quiz")) || 1;
  state.activeQuiz = state.quizzes.find((quiz) => quiz.id === quizId) || state.quizzes[0];

  if (!state.activeQuiz) {
    showLoadError("No quiz was found.");
    return;
  }

  state.answers = new Array(state.activeQuiz.questions.length).fill(null);
  state.remainingSeconds = QUIZ_TIME_SECONDS;
  state.startedAt = Date.now();
  state.finished = false;

  setText("quiz-kicker", `Quiz ${state.activeQuiz.id}`);
  const displayTitle = formatQuizTitle(state.activeQuiz.title);
  setText("quiz-title", displayTitle);
  setText("quiz-description", state.activeQuiz.description);
  document.title = `${displayTitle} | CodeQuizHub`;

  document.getElementById("prevBtn")?.addEventListener("click", previousQuestion);
  document.getElementById("nextBtn")?.addEventListener("click", nextQuestion);
  document.getElementById("restart-btn")?.addEventListener("click", restartQuiz);

  renderQuestion();
  startTimer();
  announce("quiz-live-status", `${displayTitle} loaded. Question 1 of ${state.activeQuiz.questions.length}.`);
}

function renderQuestion() {
  if (!state.activeQuiz || state.finished) return;

  const question = state.activeQuiz.questions[state.currentQuestion];
  const total = state.activeQuiz.questions.length;
  const selectedAnswer = state.answers[state.currentQuestion];
  const choices = document.getElementById("choices");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  setText("question-number", `Question ${state.currentQuestion + 1}`);
  setText("question-text", question.question);
  setText("progress-text", `Question ${state.currentQuestion + 1} of ${total}`);
  setText("answered-text", `${state.answers.filter((answer) => answer !== null).length} answered`);

  const questionProgress = ((state.currentQuestion + 1) / total) * 100;
  const progressBar = document.getElementById("progress-bar");
  if (progressBar) {
    progressBar.style.width = `${questionProgress}%`;
    progressBar.setAttribute("aria-valuenow", String(Math.round(questionProgress)));
    progressBar.setAttribute("aria-valuetext", `Question ${state.currentQuestion + 1} of ${total}`);
  }

  if (choices) {
    choices.innerHTML = "";
    question.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.textContent = choice;
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", String(selectedAnswer === index));
      if (selectedAnswer === index) button.classList.add("option-selected");
      button.addEventListener("click", () => selectAnswer(index));
      choices.appendChild(button);
    });
  }

  if (prevBtn) prevBtn.disabled = state.currentQuestion === 0;
  if (nextBtn) {
    nextBtn.disabled = selectedAnswer === null;
    nextBtn.textContent = state.currentQuestion === total - 1 ? "Finish Quiz" : "Next";
  }

  announce("quiz-live-status", `Question ${state.currentQuestion + 1} of ${total}. ${state.answers.filter((answer) => answer !== null).length} answered.`);
}

function selectAnswer(answerIndex) {
  state.answers[state.currentQuestion] = answerIndex;
  renderQuestion();
  announce("quiz-live-status", `Answer ${answerIndex + 1} selected. ${state.currentQuestion === state.activeQuiz.questions.length - 1 ? "Finish the quiz when ready." : "Move to the next question when ready."}`);
}

function previousQuestion() {
  if (state.currentQuestion === 0) return;
  state.currentQuestion -= 1;
  renderQuestion();
}

function nextQuestion() {
  if (state.answers[state.currentQuestion] === null) return;

  if (state.currentQuestion === state.activeQuiz.questions.length - 1) {
    finishQuiz();
    return;
  }

  state.currentQuestion += 1;
  renderQuestion();
}

function startTimer() {
  updateTimerDisplay();
  clearInterval(state.timerId);

  state.timerId = setInterval(() => {
    state.remainingSeconds -= 1;
    updateTimerDisplay();

    if (state.remainingSeconds <= 0) {
      finishQuiz();
    }
  }, 1000);
}

function updateTimerDisplay() {
  setText("timer", formatTime(state.remainingSeconds));

  const timerProgress = document.getElementById("progress-bar");
  if (!timerProgress || !state.activeQuiz) return;

  const questionPart = ((state.currentQuestion + 1) / state.activeQuiz.questions.length) * 100;
  const timePart = (state.remainingSeconds / QUIZ_TIME_SECONDS) * 100;
  timerProgress.style.width = `${Math.max(3, Math.min(questionPart, timePart))}%`;
  timerProgress.setAttribute("aria-valuenow", String(Math.round(questionPart)));
  timerProgress.classList.toggle("is-low", state.remainingSeconds <= 60);
}

function finishQuiz() {
  if (state.finished || !state.activeQuiz) return;

  state.finished = true;
  clearInterval(state.timerId);

  const questions = state.activeQuiz.questions;
  const correct = questions.reduce((total, question, index) => {
    return total + (state.answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);
  const incorrect = questions.length - correct;
  const scorePercent = Math.round((correct / questions.length) * 100);
  const usedSeconds = Math.min(QUIZ_TIME_SECONDS, Math.round((Date.now() - state.startedAt) / 1000));

  saveProgress({
    quizId: state.activeQuiz.id,
    quizTitle: state.activeQuiz.title,
    scorePercent,
    correct,
    incorrect,
    playedAt: new Date().toISOString()
  });

  document.getElementById("question-card")?.classList.add("hidden");
  document.querySelector(".progress-wrap")?.classList.add("hidden");
  document.getElementById("score-panel")?.classList.remove("hidden");

  setText("score-value", `${scorePercent}%`);
  setText("correct-count", String(correct));
  setText("incorrect-count", String(incorrect));
  setText("time-used", formatTime(usedSeconds));
  setText("results-message", getResultMessage(scorePercent));
  renderReview();
  announce("quiz-live-status", `Quiz complete. Your score is ${scorePercent} percent with ${correct} correct and ${incorrect} incorrect.`);
}

function renderReview() {
  const review = document.getElementById("answer-review");
  if (!review || !state.activeQuiz) return;

  review.innerHTML = "";
  state.activeQuiz.questions.forEach((question, index) => {
    const userAnswer = state.answers[index];
    const isCorrect = userAnswer === question.correctAnswer;
    const item = document.createElement("div");
    item.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;
    item.setAttribute("role", "listitem");
    item.innerHTML = `
      <strong>${index + 1}. ${escapeHtml(question.question)}</strong>
      <div class="review-answer-lines">
        Your answer: ${userAnswer === null ? "No answer" : escapeHtml(question.choices[userAnswer])}<br>
        Correct answer: ${escapeHtml(question.choices[question.correctAnswer])}
      </div>
    `;
    review.appendChild(item);
  });
}

function restartQuiz() {
  state.currentQuestion = 0;
  state.answers = new Array(state.activeQuiz.questions.length).fill(null);
  state.remainingSeconds = QUIZ_TIME_SECONDS;
  state.startedAt = Date.now();
  state.finished = false;

  document.getElementById("question-card")?.classList.remove("hidden");
  document.querySelector(".progress-wrap")?.classList.remove("hidden");
  document.getElementById("score-panel")?.classList.add("hidden");

  renderQuestion();
  startTimer();
  announce("quiz-live-status", "Quiz restarted. Question 1 is ready.");
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const message = document.getElementById("cf-message");
  const count = document.getElementById("charCount");
  const success = document.getElementById("formSuccess");

  if (message && count) {
    message.addEventListener("input", () => {
      count.textContent = String(message.value.length);
    });
  }

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    success?.classList.remove("hidden");
    form.reset();
    if (count) count.textContent = "0";
  });
}

function setupScrollTop() {
  const button = document.getElementById("scrollTop");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function saveProgress(result) {
  const progress = getProgress();
  const existing = progress[result.quizId];

  if (!existing || result.scorePercent >= existing.scorePercent) {
    progress[result.quizId] = result;
  } else {
    progress[result.quizId] = { ...existing, playedAt: result.playedAt };
  }

  localStorage.setItem(progressKey, JSON.stringify(progress));
}

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(progressKey)) || {};
  } catch {
    return {};
  }
}

function getResultMessage(score) {
  if (score === 100) return "Perfect score. That round was sharp.";
  if (score >= 80) return "Strong work. You are very close to mastery.";
  if (score >= 60) return "Good progress. Review the misses and run it again.";
  return "Keep practicing. The review below shows exactly what to study.";
}

function showLoadError(message) {
  const quizCard = document.getElementById("question-card");
  const grid = document.getElementById("quiz-grid");
  const target = quizCard || grid || document.body;
  target.innerHTML = `<p class="load-error">${escapeHtml(message)}</p>`;
}

function showFallbackNotice(message) {
  const notice = document.getElementById("quiz-load-status");
  const text = "Quiz data could not be loaded from the server, so CodeQuizHub is using its built-in practice set. You can keep practicing normally.";

  if (notice) {
    notice.innerHTML = `<strong>Offline-ready mode.</strong> ${escapeHtml(text)}`;
    notice.classList.remove("hidden");
  }

  announce(document.querySelector("[data-page='quiz']") ? "quiz-live-status" : "quiz-library-status", text);
  console.warn("CodeQuizHub fallback active:", message);
}

function setQuizGridBusy(isBusy) {
  const grid = document.getElementById("quiz-grid");
  if (!grid) return;
  grid.classList.toggle("is-loading", isBusy);
  grid.setAttribute("aria-busy", String(isBusy));
}

function announce(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function normalizeQuizzes(quizzes) {
  return quizzes
    .filter((quiz) => quiz && Array.isArray(quiz.questions))
    .map((quiz) => ({
      ...quiz,
      title: formatQuizTitle(quiz.title),
      description: String(quiz.description || "A focused CodeQuizHub practice round.").trim(),
      questions: quiz.questions.map((question) => ({
        ...question,
        question: String(question.question || "").trim(),
        choices: Array.isArray(question.choices) ? question.choices.map((choice) => String(choice).trim()) : [],
        correctAnswer: Number(question.correctAnswer)
      }))
    }))
    .filter((quiz) => quiz.questions.every((question) => question.question && question.choices.length > 1 && Number.isInteger(question.correctAnswer)));
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatQuizTitle(title) {
  return String(title)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/:\s*/g, ": ");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
