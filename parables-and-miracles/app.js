/* ==========================================================================
   Parables & Miracles of Jesus Christ — Flashcard Game Engine
   Stewart Homeschooling Resources
   - 4 Modes: Flip & Study Deck, Parable or Miracle? Sort, Interleaved Recall, Mastery & Print
   - Leitner Spaced Repetition (Boxes 1–4) persisted in localStorage
   - ElevenLabs MP3 Narration with speechSynthesis fallback
   - Tactile Web Audio SFX + Ambient Golden Light Motes
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PM_DATA;
  if (!DATA || !Array.isArray(DATA.cards)) return;

  const STORAGE_KEY = "stewart_parables_miracles_v1";
  const SFX_KEY = "stewart_parables_miracles_sfx_v1";

  const BOX_LABELS = {
    1: "Box 1 · New",
    2: "Box 2 · Learning",
    3: "Box 3 · Growing",
    4: "Box 4 · Mastered"
  };

  // Spaced-repetition intervals (ms)
  const BOX_INTERVALS = {
    1: 0,
    2: 12 * 60 * 60 * 1000,      // 12 hours
    3: 2 * 24 * 60 * 60 * 1000,  // 2 days
    4: 5 * 24 * 60 * 60 * 1000   // 5 days
  };

  /* ===================== STATE & PERSISTENCE ===================== */
  function createDefaultProgress() {
    const boxes = {};
    DATA.cards.forEach((c) => {
      boxes[c.id] = { box: 1, nextDue: 0, seen: 0, correct: 0 };
    });
    return { boxes };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultProgress();
      const parsed = JSON.parse(raw);
      const base = createDefaultProgress();
      if (parsed && parsed.boxes) {
        DATA.cards.forEach((c) => {
          const saved = parsed.boxes[c.id];
          if (saved && typeof saved.box === "number") {
            base.boxes[c.id] = {
              box: Math.max(1, Math.min(4, saved.box)),
              nextDue: typeof saved.nextDue === "number" ? saved.nextDue : 0,
              seen: typeof saved.seen === "number" ? saved.seen : 0,
              correct: typeof saved.correct === "number" ? saved.correct : 0
            };
          }
        });
      }
      return base;
    } catch {
      return createDefaultProgress();
    }
  }

  let progress = loadProgress();
  let sfxEnabled = true;
  try {
    const savedSfx = localStorage.getItem(SFX_KEY);
    if (savedSfx === "off") sfxEnabled = false;
  } catch {
    /* ignore */
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* ignore */
    }
  }

  function isCardDue(cardId) {
    const entry = progress.boxes[cardId];
    if (!entry) return true;
    return entry.box === 1 || Date.now() >= entry.nextDue;
  }

  function recordResult(cardId, gotIt) {
    const entry = progress.boxes[cardId] || { box: 1, nextDue: 0, seen: 0, correct: 0 };
    entry.seen += 1;
    if (gotIt) {
      entry.correct += 1;
      entry.box = Math.min(4, entry.box + 1);
      entry.nextDue = Date.now() + BOX_INTERVALS[entry.box];
    } else {
      entry.box = 1;
      entry.nextDue = 0;
    }
    progress.boxes[cardId] = entry;
    saveProgress();
    updateGlobalStats();
  }

  /* ===================== WEB AUDIO SFX ===================== */
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!sfxEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delay) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playFlip() {
    playTone(320, 0.09, "triangle", 0.05, 0);
    playTone(460, 0.08, "sine", 0.04, 0.04);
  }

  function playChime() {
    playTone(523.25, 0.22, "sine", 0.08, 0);
    playTone(659.25, 0.24, "sine", 0.08, 0.07);
    playTone(783.99, 0.34, "triangle", 0.07, 0.14);
  }

  function playSoftTry() {
    playTone(330, 0.18, "sine", 0.06, 0);
    playTone(293.66, 0.22, "sine", 0.05, 0.09);
  }

  function playCheerChord() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.48, "triangle", 0.07, i * 0.08));
  }

  /* ===================== NARRATION ENGINE (ELEVENLABS + FALLBACK) ===================== */
  let currentAudio = null;
  let currentBtn = null;

  function stopNarration() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        /* ignore */
      }
    }
    if (currentBtn) {
      currentBtn.classList.remove("playing");
      currentBtn = null;
    }
  }

  function playNarration(src, fallbackText, btn) {
    const wasSameBtn = btn && btn === currentBtn;
    stopNarration();
    if (wasSameBtn) return;

    if (btn) {
      btn.classList.add("playing");
      currentBtn = btn;
    }

    const audio = new Audio(src);
    currentAudio = audio;

    const cleanup = () => {
      if (currentAudio === audio) currentAudio = null;
      if (currentBtn === btn && btn) {
        btn.classList.remove("playing");
        currentBtn = null;
      }
    };

    audio.addEventListener("ended", cleanup);
    audio.addEventListener("error", () => {
      cleanup();
      if (fallbackText && "speechSynthesis" in window) {
        try {
          const u = new SpeechSynthesisUtterance(fallbackText);
          u.rate = 0.94;
          if (btn) {
            btn.classList.add("playing");
            currentBtn = btn;
            u.onend = () => {
              if (currentBtn === btn) {
                btn.classList.remove("playing");
                currentBtn = null;
              }
            };
          }
          window.speechSynthesis.speak(u);
        } catch {
          /* ignore */
        }
      }
    });

    audio.play().catch(() => {
      audio.dispatchEvent(new Event("error"));
    });
  }

  /* ===================== AMBIENT GOLDEN MOTES ===================== */
  function initMotes() {
    const canvas = document.getElementById("motesCanvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const motes = [];
    const COUNT = 28;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.12 - Math.random() * 0.24,
        alpha: 0.2 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.phase += 0.015;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        const a = m.alpha * (0.6 + 0.4 * Math.sin(m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(247, 217, 148, " + a.toFixed(3) + ")";
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ===================== HELPERS ===================== */
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function cardById(id) {
    return DATA.cards.find((c) => c.id === id);
  }

  function badgeTextFor(type) {
    return type === "parable"
      ? "📜 PARABLE · Story with a Lesson"
      : "✦ MIRACLE · Actual Event";
  }

  /* ===================== VIEW ROUTER ===================== */
  const views = {
    cover: document.getElementById("view-cover"),
    deck: document.getElementById("view-deck"),
    sort: document.getElementById("view-sort"),
    recall: document.getElementById("view-recall"),
    progress: document.getElementById("view-progress")
  };
  const topBar = document.getElementById("topBar");
  let activeView = "cover";

  function openView(name) {
    if (!views[name]) return;
    stopNarration();
    activeView = name;

    Object.keys(views).forEach((k) => {
      const el = views[k];
      const on = k === name;
      el.hidden = !on;
      el.classList.toggle("active", on);
    });

    topBar.hidden = name === "cover";
    document.body.className = "view-" + name;

    document.querySelectorAll(".nav-pill[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === name);
    });

    if (name === "deck") renderDeck();
    if (name === "sort" && !sortState.started) startSortRound();
    if (name === "recall" && !recallState.started) startRecallRound();
    if (name === "progress") renderProgressView();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ===================== GLOBAL STATS ===================== */
  function updateGlobalStats() {
    let pMastered = 0;
    let mMastered = 0;
    let dueCount = 0;
    const boxCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };

    DATA.cards.forEach((c) => {
      const st = progress.boxes[c.id];
      const b = st ? st.box : 1;
      boxCounts[b] = (boxCounts[b] || 0) + 1;
      if (b === 4) {
        if (c.type === "parable") pMastered++;
        else mMastered++;
      }
      if (isCardDue(c.id)) dueCount++;
    });

    const pStat = document.getElementById("coverParableStat");
    const mStat = document.getElementById("coverMiracleStat");
    const dStat = document.getElementById("coverDueStat");
    if (pStat) pStat.textContent = pMastered + "/10 Parables mastered";
    if (mStat) mStat.textContent = mMastered + "/10 Miracles mastered";
    if (dStat) dStat.textContent = dueCount + " ready to practice";

    const cntDue = document.getElementById("cntDue");
    if (cntDue) cntDue.textContent = String(dueCount);

    const pp = document.getElementById("progParableCount");
    const pm = document.getElementById("progMiracleCount");
    const pb = document.getElementById("progParableBar");
    const mb = document.getElementById("progMiracleBar");
    if (pp) pp.textContent = String(pMastered);
    if (pm) pm.textContent = String(mMastered);
    if (pb) pb.style.width = (pMastered * 10) + "%";
    if (mb) mb.style.width = (mMastered * 10) + "%";

    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById("boxCnt" + i);
      if (el) el.textContent = String(boxCounts[i]);
    }
  }

  /* ===================== MODE 1: FLIP & STUDY DECK ===================== */
  let deckFilter = "all";
  let deckList = DATA.cards.slice();
  let deckIdx = 0;
  let isFlipped = false;
  let quizFront = false;

  const flashcardEl = document.getElementById("flashcard");
  const deckBackdrop = document.getElementById("deckBackdrop");
  const deckStage = document.getElementById("deckStage");
  const deckEmptyState = document.getElementById("deckEmptyState");

  function rebuildDeckList(keepCardId) {
    let list;
    if (deckFilter === "parable") {
      list = DATA.cards.filter((c) => c.type === "parable");
    } else if (deckFilter === "miracle") {
      list = DATA.cards.filter((c) => c.type === "miracle");
    } else if (deckFilter === "due") {
      // Interleave due Parables and Miracles!
      const dueP = DATA.cards.filter((c) => c.type === "parable" && isCardDue(c.id));
      const dueM = DATA.cards.filter((c) => c.type === "miracle" && isCardDue(c.id));
      list = [];
      const maxLen = Math.max(dueP.length, dueM.length);
      for (let i = 0; i < maxLen; i++) {
        if (dueP[i]) list.push(dueP[i]);
        if (dueM[i]) list.push(dueM[i]);
      }
    } else {
      // Interleave All so kids naturally contrast Parables & Miracles
      const ps = DATA.cards.filter((c) => c.type === "parable");
      const ms = DATA.cards.filter((c) => c.type === "miracle");
      list = [];
      for (let i = 0; i < 10; i++) {
        list.push(ps[i], ms[i]);
      }
    }
    deckList = list;
    if (keepCardId) {
      const found = deckList.findIndex((c) => c.id === keepCardId);
      deckIdx = found >= 0 ? found : 0;
    } else {
      deckIdx = Math.min(deckIdx, Math.max(0, deckList.length - 1));
    }
  }

  function setFlipped(next) {
    isFlipped = Boolean(next);
    flashcardEl.classList.toggle("is-flipped", isFlipped);
    flashcardEl.setAttribute("aria-pressed", String(isFlipped));
    updateDeckBackdrop();
  }

  function updateDeckBackdrop() {
    if (!deckList.length) return;
    const card = deckList[deckIdx];
    deckBackdrop.classList.remove("backdrop-parable", "backdrop-miracle", "backdrop-neutral");
    if (quizFront && !isFlipped) {
      deckBackdrop.classList.add("backdrop-neutral");
    } else {
      deckBackdrop.classList.add(card.type === "parable" ? "backdrop-parable" : "backdrop-miracle");
    }
  }

  function renderDeck() {
    updateGlobalStats();
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      const active = btn.dataset.filter === deckFilter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (deckList.length === 0) {
      deckStage.hidden = true;
      deckEmptyState.hidden = false;
      return;
    }
    deckStage.hidden = false;
    deckEmptyState.hidden = true;

    const card = deckList[deckIdx];
    const st = progress.boxes[card.id] || { box: 1 };

    document.getElementById("deckCounter").textContent =
      "Card " + (deckIdx + 1) + " of " + deckList.length;
    const boxBadge = document.getElementById("deckBoxBadge");
    boxBadge.textContent = BOX_LABELS[st.box];
    boxBadge.className = "box-pill box-" + st.box;

    // Front face styling
    const frontFace = document.getElementById("cardFrontFace");
    const artStrip = document.getElementById("frontArtStrip");
    const frontTypeBadge = document.getElementById("frontTypeBadge");
    const frontQuizHint = document.getElementById("frontQuizHint");

    frontFace.classList.remove("is-parable", "is-miracle", "is-mystery");
    artStrip.classList.remove("art-parable", "art-miracle", "art-neutral");

    if (quizFront) {
      frontFace.classList.add("is-mystery");
      artStrip.classList.add("art-neutral");
      frontTypeBadge.hidden = true;
      frontQuizHint.hidden = false;
    } else {
      frontFace.classList.add(card.type === "parable" ? "is-parable" : "is-miracle");
      artStrip.classList.add(card.type === "parable" ? "art-parable" : "art-miracle");
      frontTypeBadge.hidden = false;
      frontQuizHint.hidden = true;
      frontTypeBadge.textContent = badgeTextFor(card.type);
      frontTypeBadge.className =
        "type-badge " + (card.type === "parable" ? "badge-parable" : "badge-miracle");
    }

    document.getElementById("frontRefPreview").textContent = card.ref;
    document.getElementById("frontTitle").textContent = card.title;
    document.getElementById("frontClue").textContent = card.clue;

    // Back face styling
    const backFace = document.getElementById("cardBackFace");
    backFace.classList.remove("is-parable", "is-miracle");
    backFace.classList.add(card.type === "parable" ? "is-parable" : "is-miracle");

    const backTypeBadge = document.getElementById("backTypeBadge");
    backTypeBadge.textContent = badgeTextFor(card.type);
    backTypeBadge.className =
      "type-badge " + (card.type === "parable" ? "badge-parable" : "badge-miracle");

    const link = document.getElementById("backScriptureLink");
    link.href = card.url;
    document.getElementById("backRefText").textContent = card.ref;
    document.getElementById("backTitle").textContent = card.title;
    document.getElementById("chunkWho").textContent = card.chunks.who;
    document.getElementById("chunkWhat").textContent = card.chunks.what;
    document.getElementById("chunkTruthLabel").textContent =
      card.type === "parable" ? "What It Teaches" : "What It Shows";
    document.getElementById("chunkTruth").textContent = card.chunks.truth;
    document.getElementById("backExplanation").textContent = card.explanation;
    document.getElementById("backFamilyQ").textContent = card.familyQuestion;

    setFlipped(false);
  }

  function advanceDeck(step) {
    if (!deckList.length) return;
    stopNarration();
    deckIdx = (deckIdx + step + deckList.length) % deckList.length;
    renderDeck();
  }

  /* ===================== MODE 2: PARABLE OR MIRACLE? SORT ===================== */
  const sortState = {
    started: false,
    queue: [],
    idx: 0,
    score: 0,
    streak: 0,
    answered: false
  };

  function pickInterleavedCards(totalCount) {
    const half = Math.floor(totalCount / 2);
    const sortByNeed = (arr) =>
      arr.slice().sort((a, b) => {
        const ba = (progress.boxes[a.id] || { box: 1 }).box;
        const bb = (progress.boxes[b.id] || { box: 1 }).box;
        if (ba !== bb) return ba - bb;
        return Math.random() - 0.5;
      });
    const ps = sortByNeed(DATA.cards.filter((c) => c.type === "parable")).slice(0, half);
    const ms = sortByNeed(DATA.cards.filter((c) => c.type === "miracle")).slice(0, totalCount - half);
    return shuffle(ps.concat(ms));
  }

  function startSortRound() {
    sortState.started = true;
    sortState.queue = pickInterleavedCards(10);
    sortState.idx = 0;
    sortState.score = 0;
    sortState.streak = 0;
    sortState.answered = false;
    document.getElementById("sortActiveCard").hidden = false;
    document.getElementById("sortSummary").hidden = true;
    renderSortCard();
  }

  function renderSortCard() {
    const card = sortState.queue[sortState.idx];
    sortState.answered = false;

    document.getElementById("sortCounter").textContent =
      "Card " + (sortState.idx + 1) + " of " + sortState.queue.length;
    document.getElementById("sortScoreBadge").textContent =
      "Score: " + sortState.score + " · Streak: " + sortState.streak;
    document.getElementById("sortProgressFill").style.width =
      (((sortState.idx + 1) / sortState.queue.length) * 100) + "%";

    document.getElementById("sortRef").textContent = card.ref;
    document.getElementById("sortTitle").textContent = card.title;
    document.getElementById("sortClue").textContent = card.clue;

    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("correct", "wrong");
    });

    const fb = document.getElementById("sortFeedback");
    fb.hidden = true;
    fb.classList.remove("is-correct", "is-try");
  }

  function handleSortGuess(guess) {
    if (sortState.answered) return;
    sortState.answered = true;
    const card = sortState.queue[sortState.idx];
    const isRight = guess === card.type;

    if (isRight) {
      sortState.score++;
      sortState.streak++;
      playChime();
    } else {
      sortState.streak = 0;
      playSoftTry();
    }
    recordResult(card.id, isRight);

    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.guess === card.type) btn.classList.add("correct");
      else if (btn.dataset.guess === guess && !isRight) btn.classList.add("wrong");
    });

    document.getElementById("sortScoreBadge").textContent =
      "Score: " + sortState.score + " · Streak: " + sortState.streak;

    const fb = document.getElementById("sortFeedback");
    fb.hidden = false;
    fb.classList.add(isRight ? "is-correct" : "is-try");
    document.getElementById("sortFeedbackBadge").textContent = isRight
      ? "✓ Spot on!"
      : "Good try — let's remember!";
    document.getElementById("sortFeedbackWhy").textContent = card.sortWhy;

    const link = document.getElementById("sortScriptureLink");
    link.href = card.url;
    link.textContent = "Read " + card.ref + " ↗";

    const nextBtn = document.getElementById("sortNextBtn");
    nextBtn.textContent =
      sortState.idx + 1 >= sortState.queue.length ? "See Results ✦" : "Next Card →";
  }

  function finishSortRound() {
    stopNarration();
    document.getElementById("sortActiveCard").hidden = true;
    document.getElementById("sortSummary").hidden = false;
    document.getElementById("sortSummaryStat").textContent =
      "You sorted " + sortState.score + " of " + sortState.queue.length + " cards correctly!";
    playCheerChord();
    playNarration(DATA.cheerAudio, DATA.cheerText, null);
  }

  /* ===================== MODE 3: INTERLEAVED RECALL CHALLENGE ===================== */
  const recallState = {
    started: false,
    questions: [],
    idx: 0,
    score: 0,
    answered: false
  };

  function buildRecallQuestions() {
    const qs = [];
    const pool = pickInterleavedCards(10);

    // 3 Clue -> Card questions
    pool.slice(0, 3).forEach((card) => {
      const distractors = shuffle(DATA.cards.filter((c) => c.id !== card.id)).slice(0, 3);
      qs.push({
        style: "Story Clue",
        prompt: "Which Parable or Miracle matches this clue? “" + card.clue + "”",
        correctId: card.id,
        options: shuffle([card].concat(distractors)),
        explain:
          (card.type === "parable" ? "PARABLE (Story with a Lesson): " : "MIRACLE (Actual Event): ") +
          card.title + " — " + card.chunks.truth
      });
    });

    // 3 Lesson / Power -> Card questions
    pool.slice(3, 6).forEach((card) => {
      const distractors = shuffle(DATA.cards.filter((c) => c.id !== card.id)).slice(0, 3);
      qs.push({
        style: card.type === "parable" ? "Gospel Lesson" : "Savior's Power",
        prompt:
          (card.type === "parable"
            ? "Which PARABLE teaches this truth? “"
            : "Which MIRACLE shows this truth? “") +
          card.chunks.truth + "”",
        correctId: card.id,
        options: shuffle([card].concat(distractors)),
        explain: card.title + " (" + card.ref + "): " + card.chunks.what
      });
    });

    // 2 Parable vs. Miracle Contrast questions
    shuffle(DATA.contrasts).slice(0, 2).forEach((cq) => {
      const opts = shuffle(cq.optionIds.map(cardById).filter(Boolean));
      qs.push({
        style: "Parable vs. Miracle Contrast",
        prompt: cq.prompt,
        correctId: cq.correctId,
        options: opts,
        explain: cq.explain
      });
    });

    return shuffle(qs);
  }

  function startRecallRound() {
    recallState.started = true;
    recallState.questions = buildRecallQuestions();
    recallState.idx = 0;
    recallState.score = 0;
    recallState.answered = false;
    document.getElementById("recallActiveCard").hidden = false;
    document.getElementById("recallSummary").hidden = true;
    renderRecallQuestion();
  }

  function renderRecallQuestion() {
    const q = recallState.questions[recallState.idx];
    recallState.answered = false;

    document.getElementById("recallCounter").textContent =
      "Question " + (recallState.idx + 1) + " of " + recallState.questions.length;
    document.getElementById("recallStyleTag").textContent = q.style;
    document.getElementById("recallScoreBadge").textContent = "Score: " + recallState.score;
    document.getElementById("recallProgressFill").style.width =
      (((recallState.idx + 1) / recallState.questions.length) * 100) + "%";
    document.getElementById("recallPrompt").textContent = q.prompt;

    const container = document.getElementById("recallOptions");
    container.innerHTML = "";
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "recall-opt";
      btn.dataset.id = String(opt.id);
      btn.setAttribute("role", "listitem");

      const t = document.createElement("span");
      t.className = "recall-opt-title";
      t.textContent = opt.title;

      const m = document.createElement("span");
      m.className = "recall-opt-meta";
      // Hide Parable/Miracle tag during Contrast questions so we don't spoil it!
      m.textContent =
        q.style === "Parable vs. Miracle Contrast"
          ? opt.ref
          : (opt.type === "parable" ? "📜 Parable · " : "✦ Miracle · ") + opt.ref;

      btn.appendChild(t);
      btn.appendChild(m);
      btn.addEventListener("click", () => handleRecallChoice(opt.id));
      container.appendChild(btn);
    });

    const fb = document.getElementById("recallFeedback");
    fb.hidden = true;
    fb.classList.remove("is-correct", "is-try");
  }

  function handleRecallChoice(chosenId) {
    if (recallState.answered) return;
    recallState.answered = true;

    const q = recallState.questions[recallState.idx];
    const card = cardById(q.correctId);
    const isRight = chosenId === q.correctId;

    if (isRight) {
      recallState.score++;
      playChime();
    } else {
      playSoftTry();
    }
    recordResult(q.correctId, isRight);

    document.querySelectorAll(".recall-opt").forEach((btn) => {
      btn.disabled = true;
      const id = Number(btn.dataset.id);
      if (id === q.correctId) btn.classList.add("correct");
      else if (id === chosenId && !isRight) btn.classList.add("wrong");
    });

    document.getElementById("recallScoreBadge").textContent = "Score: " + recallState.score;

    const fb = document.getElementById("recallFeedback");
    fb.hidden = false;
    fb.classList.add(isRight ? "is-correct" : "is-try");
    document.getElementById("recallFeedbackBadge").textContent = isRight
      ? "✓ Great recall!"
      : "Good try — here's the answer:";
    document.getElementById("recallFeedbackWhy").textContent = q.explain;

    const link = document.getElementById("recallScriptureLink");
    link.href = card.url;
    link.textContent = "Read " + card.ref + " ↗";

    const nextBtn = document.getElementById("recallNextBtn");
    nextBtn.textContent =
      recallState.idx + 1 >= recallState.questions.length ? "See Results ✦" : "Next Question →";
  }

  function finishRecallRound() {
    stopNarration();
    document.getElementById("recallActiveCard").hidden = true;
    document.getElementById("recallSummary").hidden = false;
    document.getElementById("recallSummaryStat").textContent =
      "You answered " + recallState.score + " of " + recallState.questions.length + " questions right!";
    playCheerChord();
    playNarration(DATA.cheerAudio, DATA.cheerText, null);
  }

  /* ===================== MODE 4: MASTERY & PRINTABLE SHEET ===================== */
  function renderProgressView() {
    updateGlobalStats();
    const pGrid = document.getElementById("parableListGrid");
    const mGrid = document.getElementById("miracleListGrid");
    pGrid.innerHTML = "";
    mGrid.innerHTML = "";

    DATA.cards.forEach((card) => {
      const st = progress.boxes[card.id] || { box: 1 };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "index-item";
      btn.innerHTML =
        '<span><span class="index-title"></span><span class="index-ref"></span></span>' +
        '<span class="index-box-tag box-' + st.box + '"></span>';
      btn.querySelector(".index-title").textContent = card.title;
      btn.querySelector(".index-ref").textContent = card.ref;
      btn.querySelector(".index-box-tag").textContent = "Box " + st.box;
      btn.addEventListener("click", () => {
        deckFilter = "all";
        rebuildDeckList(card.id);
        openView("deck");
      });

      if (card.type === "parable") pGrid.appendChild(btn);
      else mGrid.appendChild(btn);
    });
  }

  function populatePrintSheet() {
    const grid = document.getElementById("printGrid");
    if (!grid || grid.childElementCount > 0) return;
    DATA.cards.forEach((card) => {
      const pair = document.createElement("div");
      pair.className = "print-card-pair";

      const front = document.createElement("div");
      front.className = "print-half";
      front.innerHTML =
        '<div class="print-badge"></div>' +
        '<h3 class="print-title"></h3>' +
        '<p class="print-ref"></p>' +
        '<p class="print-clue"></p>';
      front.querySelector(".print-badge").textContent =
        card.type === "parable" ? "FRONT · PARABLE OR MIRACLE?" : "FRONT · PARABLE OR MIRACLE?";
      front.querySelector(".print-title").textContent = card.title;
      front.querySelector(".print-ref").textContent = card.ref;
      front.querySelector(".print-clue").textContent = card.clue;

      const back = document.createElement("div");
      back.className = "print-half";
      back.innerHTML =
        '<div class="print-badge"></div>' +
        '<p class="print-detail p-who"></p>' +
        '<p class="print-detail p-what"></p>' +
        '<p class="print-detail p-truth"></p>' +
        '<p class="print-detail p-fam"></p>';
      back.querySelector(".print-badge").textContent =
        card.type === "parable" ? "PARABLE · Story with a Lesson" : "MIRACLE · Actual Event";
      back.querySelector(".p-who").innerHTML = "<strong>Who:</strong> " + escapeHtml(card.chunks.who);
      back.querySelector(".p-what").innerHTML = "<strong>What:</strong> " + escapeHtml(card.chunks.what);
      back.querySelector(".p-truth").innerHTML =
        "<strong>" + (card.type === "parable" ? "Teaches:" : "Shows:") + "</strong> " + escapeHtml(card.chunks.truth);
      back.querySelector(".p-fam").innerHTML = "<em>Family: " + escapeHtml(card.familyQuestion) + "</em>";

      pair.appendChild(front);
      pair.appendChild(back);
      grid.appendChild(pair);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ===================== WIRE EVENTS ===================== */
  function bindEvents() {
    // Cover buttons & mode cards
    document.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openView(el.dataset.open));
    });
    document.querySelectorAll(".nav-pill[data-nav]").forEach((el) => {
      el.addEventListener("click", () => openView(el.dataset.nav));
    });

    document.getElementById("coverStartBtn").addEventListener("click", () => openView("deck"));
    document.getElementById("coverListenBtn").addEventListener("click", (e) => {
      playNarration(DATA.welcomeAudio, DATA.welcomeText, e.currentTarget);
    });

    // SFX toggle
    const sfxBtn = document.getElementById("sfxToggle");
    sfxBtn.classList.toggle("muted", !sfxEnabled);
    sfxBtn.addEventListener("click", () => {
      sfxEnabled = !sfxEnabled;
      sfxBtn.classList.toggle("muted", !sfxEnabled);
      try {
        localStorage.setItem(SFX_KEY, sfxEnabled ? "on" : "off");
      } catch {
        /* ignore */
      }
      if (sfxEnabled) playChime();
    });

    // Deck filters & quiz toggle
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopNarration();
        deckFilter = btn.dataset.filter;
        deckIdx = 0;
        rebuildDeckList();
        renderDeck();
      });
    });

    document.getElementById("deckShowAllBtn").addEventListener("click", () => {
      deckFilter = "all";
      deckIdx = 0;
      rebuildDeckList();
      renderDeck();
    });

    const quizToggle = document.getElementById("quizFrontToggle");
    quizToggle.addEventListener("change", () => {
      quizFront = quizToggle.checked;
      renderDeck();
    });

    // Flashcard flip & controls
    flashcardEl.addEventListener("click", (e) => {
      if (e.target.closest("button, a")) return;
      playFlip();
      setFlipped(!isFlipped);
    });
    flashcardEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        playFlip();
        setFlipped(!isFlipped);
      }
    });

    document.getElementById("flipCardBtn").addEventListener("click", () => {
      playFlip();
      setFlipped(!isFlipped);
    });
    document.getElementById("prevCardBtn").addEventListener("click", () => advanceDeck(-1));
    document.getElementById("nextCardBtn").addEventListener("click", () => advanceDeck(1));
    document.getElementById("shuffleDeckBtn").addEventListener("click", () => {
      stopNarration();
      deckList = shuffle(deckList);
      deckIdx = 0;
      playFlip();
      renderDeck();
    });

    const playCurrentDeckAudio = (e) => {
      e.stopPropagation();
      const card = deckList[deckIdx];
      if (!card) return;
      playNarration(
        card.audio,
        (card.type === "parable" ? "Parable: " : "Miracle: ") + card.title + ". " + card.explanation,
        e.currentTarget
      );
    };
    document.getElementById("frontAudioBtn").addEventListener("click", playCurrentDeckAudio);
    document.getElementById("backAudioBtn").addEventListener("click", playCurrentDeckAudio);

    document.getElementById("rateAgainBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const card = deckList[deckIdx];
      if (!card) return;
      playSoftTry();
      recordResult(card.id, false);
      advanceDeck(1);
    });

    document.getElementById("rateGotItBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const card = deckList[deckIdx];
      if (!card) return;
      playChime();
      recordResult(card.id, true);
      if (deckFilter === "due") {
        rebuildDeckList();
        renderDeck();
      } else {
        advanceDeck(1);
      }
    });

    // Keyboard shortcuts inside Deck view
    document.addEventListener("keydown", (e) => {
      if (activeView !== "deck") return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") advanceDeck(1);
      if (e.key === "ArrowLeft") advanceDeck(-1);
    });

    // Sort mode events
    document.querySelectorAll(".sort-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSortGuess(btn.dataset.guess));
    });
    document.getElementById("sortAudioBtn").addEventListener("click", (e) => {
      const card = sortState.queue[sortState.idx];
      if (!card) return;
      playNarration(card.audio, card.sortWhy, e.currentTarget);
    });
    document.getElementById("sortNextBtn").addEventListener("click", () => {
      stopNarration();
      if (sortState.idx + 1 >= sortState.queue.length) {
        finishSortRound();
      } else {
        sortState.idx++;
        renderSortCard();
      }
    });
    document.getElementById("sortPlayAgainBtn").addEventListener("click", startSortRound);

    // Recall mode events
    document.getElementById("recallAudioBtn").addEventListener("click", (e) => {
      const q = recallState.questions[recallState.idx];
      const card = q ? cardById(q.correctId) : null;
      if (!card) return;
      playNarration(card.audio, q.explain, e.currentTarget);
    });
    document.getElementById("recallNextBtn").addEventListener("click", () => {
      stopNarration();
      if (recallState.idx + 1 >= recallState.questions.length) {
        finishRecallRound();
      } else {
        recallState.idx++;
        renderRecallQuestion();
      }
    });
    document.getElementById("recallPlayAgainBtn").addEventListener("click", startRecallRound);

    // Mastery & Print events
    document.getElementById("smartReviewBtn").addEventListener("click", () => {
      const hasDue = DATA.cards.some((c) => isCardDue(c.id));
      if (hasDue) {
        deckFilter = "due";
        rebuildDeckList();
        openView("deck");
      } else {
        startRecallRound();
        openView("recall");
      }
    });

    document.getElementById("printCardsBtn").addEventListener("click", () => {
      populatePrintSheet();
      window.print();
    });

    const resetBtn = document.getElementById("resetProgressBtn");
    const resetConfirm = document.getElementById("resetConfirmWrap");
    resetBtn.addEventListener("click", () => {
      resetBtn.hidden = true;
      resetConfirm.hidden = false;
    });
    document.getElementById("resetNoBtn").addEventListener("click", () => {
      resetConfirm.hidden = true;
      resetBtn.hidden = false;
    });
    document.getElementById("resetYesBtn").addEventListener("click", () => {
      progress = createDefaultProgress();
      saveProgress();
      resetConfirm.hidden = true;
      resetBtn.hidden = false;
      rebuildDeckList();
      renderProgressView();
    });
  }

  /* ===================== INIT ===================== */
  rebuildDeckList();
  updateGlobalStats();
  populatePrintSheet();
  bindEvents();
  initMotes();
})();
