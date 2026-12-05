(() => {
  const homeView = document.getElementById("home-view");
  const stageView = document.getElementById("stage-view");
  const roundsGrid = document.getElementById("rounds-grid");
  const minigamesGrid = document.getElementById("minigames-grid");
  const questionStage = document.getElementById("question-stage");
  const roundBadge = document.getElementById("round-badge");
  const pageIndicator = document.getElementById("page-indicator");
  const progressFill = document.getElementById("progress-fill");
  const printView = document.getElementById("print-view");

  const btnHome = document.getElementById("btn-home");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnPrint = document.getElementById("btn-print");

  const timerWidget = document.getElementById("timer-widget");
  const timerDisplay = document.getElementById("timer-display");
  const btnTimerToggle = document.getElementById("btn-timer-toggle");
  const btnTimerReset = document.getElementById("btn-timer-reset");

  let activeRound = null;
  let currentIndex = 0;

  let timerSecondsLeft = 0;
  let timerInterval = null;
  let timerRunning = false;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHome() {
    roundsGrid.innerHTML = ROUNDS.map(
      (round, idx) => `
      <button class="round-card" data-round-index="${idx}">
        <div>
          <div class="round-card-top">
            <span class="round-num">${escapeHtml(round.number)}</span>
            <span class="round-meta">${round.questions.length} Questions</span>
          </div>
          <h3>${escapeHtml(round.title)}</h3>
          <p>${escapeHtml(round.description)}</p>
        </div>
        <span class="round-cta">Start Round &rarr;</span>
      </button>
    `
    ).join("");

    roundsGrid.querySelectorAll(".round-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-round-index"));
        openRound(idx, 0);
      });
    });

    minigamesGrid.innerHTML = MINI_GAMES.map(
      (mg) => `
      <div class="minigame-card">
        <h4>${escapeHtml(mg.title)}</h4>
        <p>${escapeHtml(mg.description)}</p>
      </div>
    `
    ).join("");
  }

  function buildQuestionCardHTML(round, q, qIndex) {
    const total = round.questions.length;
    const subtag = q.category
      ? `${escapeHtml(q.category)} &bull; Q${qIndex + 1} of ${total}`
      : `Question ${qIndex + 1} of ${total}`;

    let bodyHtml = "";

    if (round.id === "order-up") {
      const chips = q.items
        .map((item, idx) => {
          const letter = String.fromCharCode(65 + idx);
          return `<span class="order-chip"><span class="order-letter">${letter}</span><span>${escapeHtml(item)}</span></span>`;
        })
        .join("");
      bodyHtml = `
        <h2 class="q-prompt">${escapeHtml(q.prompt)}</h2>
        <div class="order-chips">${chips}</div>
        <p class="q-instruction">Arrange these items in the correct order using their letters.</p>
      `;
    } else if (round.id === "real-or-fake") {
      bodyHtml = `
        <h2 class="q-prompt">${escapeHtml(q.prompt)}</h2>
        <div class="rf-badges">
          <span class="rf-pill">REAL</span>
          <span class="rf-pill">FAKE</span>
        </div>
      `;
    } else if (round.id === "track-the-clue") {
      bodyHtml = `
        <h2 class="q-prompt">${escapeHtml(q.prompt)}</h2>
        <div class="clue-visual-wrap">${q.svg}</div>
      `;
    } else if (round.id === "guess-it-in-3") {
      const linesHtml = q.lines
        .map((line) => `<p class="riddle-line">${escapeHtml(line)}</p>`)
        .join("");
      bodyHtml = `<div class="riddle-lines">${linesHtml}</div>`;
    } else {
      bodyHtml = `<h2 class="q-prompt">${escapeHtml(q.prompt)}</h2>`;
    }

    return `
      <div class="q-header">
        <span class="q-tag">${escapeHtml(round.number)} &bull; ${escapeHtml(round.title)}</span>
        <span class="q-subtag">${subtag}</span>
      </div>
      ${bodyHtml}
    `;
  }

  function openRound(roundIndex, questionIndex = 0) {
    activeRound = ROUNDS[roundIndex];
    currentIndex = questionIndex;

    homeView.classList.add("hidden");
    stageView.classList.remove("hidden");
    roundBadge.classList.remove("hidden");
    pageIndicator.classList.remove("hidden");
    timerWidget.classList.remove("hidden");

    roundBadge.textContent = `${activeRound.number}: ${activeRound.title}`;
    renderCurrentQuestion();
  }

  function goHome() {
    stopTimer();
    activeRound = null;
    stageView.classList.add("hidden");
    roundBadge.classList.add("hidden");
    pageIndicator.classList.add("hidden");
    timerWidget.classList.add("hidden");
    homeView.classList.remove("hidden");
  }

  function renderCurrentQuestion() {
    if (!activeRound) return;
    const total = activeRound.questions.length;
    const q = activeRound.questions[currentIndex];

    questionStage.innerHTML = `
      <article class="question-card">
        ${buildQuestionCardHTML(activeRound, q, currentIndex)}
      </article>
    `;

    pageIndicator.textContent = `Page ${currentIndex + 1} / ${total}`;
    progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === total - 1;
    btnNext.querySelector("span").textContent =
      currentIndex === total - 1 ? "End of Round" : "Next \u2192";

    resetTimer();
  }

  function nextQuestion() {
    if (!activeRound) return;
    if (currentIndex < activeRound.questions.length - 1) {
      currentIndex += 1;
      renderCurrentQuestion();
    }
  }

  function prevQuestion() {
    if (!activeRound) return;
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderCurrentQuestion();
    }
  }

  /* Timer Logic */
  function formatTime(secs) {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(timerSecondsLeft);
    timerDisplay.classList.remove("warning", "expired");
    if (timerSecondsLeft === 0) {
      timerDisplay.classList.add("expired");
    } else if (timerSecondsLeft <= 5) {
      timerDisplay.classList.add("warning");
    }
    btnTimerToggle.textContent = timerRunning ? "Pause" : "Start";
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  function resetTimer() {
    stopTimer();
    timerSecondsLeft = activeRound ? activeRound.defaultTimerSeconds : 30;
    updateTimerUI();
  }

  function toggleTimer() {
    if (!activeRound) return;
    if (timerRunning) {
      stopTimer();
      updateTimerUI();
      return;
    }
    if (timerSecondsLeft === 0) {
      timerSecondsLeft = activeRound.defaultTimerSeconds;
    }
    timerRunning = true;
    updateTimerUI();
    timerInterval = setInterval(() => {
      if (timerSecondsLeft > 0) {
        timerSecondsLeft -= 1;
        updateTimerUI();
      } else {
        stopTimer();
        updateTimerUI();
      }
    }, 1000);
  }

  /* Print All Questions (1 Question Per Page, No Answers) */
  function prepareAndPrint() {
    const roundsToPrint = activeRound ? [activeRound] : ROUNDS;
    const pages = [];
    roundsToPrint.forEach((round) => {
      round.questions.forEach((q, idx) => {
        pages.push(`
          <div class="print-page">
            ${buildQuestionCardHTML(round, q, idx)}
          </div>
        `);
      });
    });
    printView.innerHTML = pages.join("");
    window.print();
  }

  /* Fullscreen */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }

  /* Event Listeners */
  btnHome.addEventListener("click", goHome);
  btnPrev.addEventListener("click", prevQuestion);
  btnNext.addEventListener("click", nextQuestion);
  btnTimerToggle.addEventListener("click", toggleTimer);
  btnTimerReset.addEventListener("click", resetTimer);
  btnPrint.addEventListener("click", prepareAndPrint);
  btnFullscreen.addEventListener("click", toggleFullscreen);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeRound) {
      goHome();
    } else if (e.key === "f" || e.key === "F") {
      toggleFullscreen();
    } else if (activeRound) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextQuestion();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevQuestion();
      } else if (e.key === "t" || e.key === "T") {
        toggleTimer();
      } else if (e.key === "r" || e.key === "R") {
        resetTimer();
      }
    }
  });

  renderHome();
})();
