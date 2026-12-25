/* Living Prophets & Apostles — Multi-Modal Flash Card Game
   Stewart Homeschooling Resources */
(function () {
  "use strict";

  const DATA = window.PROPHETS_DATA || [];
  const STORAGE_KEY = "stewart_living_prophets_v1";
  const LEITNER_INTERVALS_MS = [0, 12 * 3600 * 1000, 3 * 24 * 3600 * 1000, 7 * 24 * 3600 * 1000];

  // State
  let progress = loadProgress();
  let sfxEnabled = true;
  let currentMode = "deck";
  let deckFilter = "all";
  let deckList = [];
  let deckIndex = 0;
  let isFlipped = false;

  // Voice Quiz state
  let voiceTarget = null;
  let voiceChoices = [];
  let voiceAnswered = false;
  let voiceStreak = 0;
  let voiceCorrect = 0;
  let voiceTotal = 0;

  // Interleaved Mix state
  let mixQueue = [];
  let mixIdx = 0;
  let mixAnswered = false;
  let mixScore = 0;
  let mixMissed = [];

  // Shared audio player
  const voiceAudio = new Audio();
  voiceAudio.preload = "auto";
  let activeVoiceBtn = null;

  // Web Audio SFX
  let audioCtx = null;
  function getAudioCtx() {
    if (!sfxEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playSfx(kind) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    try {
      if (kind === "flip") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (kind === "good") {
        [523.25, 659.25, 783.99].forEach(function (freq, idx) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          gain.gain.setValueAtTime(0.07, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.26);
        });
      } else if (kind === "try") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.16);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === "fanfare") {
        [392.0, 493.88, 587.33, 783.99].forEach(function (freq, idx) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.08, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.42);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.45);
        });
      }
    } catch (_) {}
  }

  // Progress / Leitner Spaced Repetition
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function getCardStat(id) {
    if (!progress[id]) {
      progress[id] = { box: 0, nextDue: 0, hits: 0, misses: 0 };
    }
    return progress[id];
  }

  function isCardDue(id) {
    const st = getCardStat(id);
    return st.box === 0 || Date.now() >= (st.nextDue || 0);
  }

  function recordResult(id, knewIt) {
    const st = getCardStat(id);
    if (knewIt) {
      st.box = Math.min(3, (st.box || 0) + 1);
      st.hits = (st.hits || 0) + 1;
      st.nextDue = Date.now() + LEITNER_INTERVALS_MS[st.box];
    } else {
      st.box = 0;
      st.misses = (st.misses || 0) + 1;
      st.nextDue = Date.now();
    }
    saveProgress();
    updateGlobalStats();
  }

  function starsHtml(box) {
    let out = "";
    for (let i = 1; i <= 3; i++) {
      out += i <= box ? "&#9733;" : '<span class="dim">&#9733;</span>';
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function stopVoice() {
    voiceAudio.pause();
    voiceAudio.currentTime = 0;
    if (activeVoiceBtn) {
      activeVoiceBtn.classList.remove("playing");
      activeVoiceBtn = null;
    }
  }

  function playVoiceClip(src, btnEl) {
    if (activeVoiceBtn === btnEl && !voiceAudio.paused) {
      stopVoice();
      return;
    }
    stopVoice();
    activeVoiceBtn = btnEl || null;
    if (activeVoiceBtn) activeVoiceBtn.classList.add("playing");
    voiceAudio.src = src;
    voiceAudio.play().catch(function () {
      if (activeVoiceBtn) activeVoiceBtn.classList.remove("playing");
      activeVoiceBtn = null;
    });
  }

  voiceAudio.addEventListener("ended", function () {
    if (activeVoiceBtn) {
      activeVoiceBtn.classList.remove("playing");
      activeVoiceBtn = null;
    }
  });

  function updateGlobalStats() {
    let mastered = 0;
    let dueCount = 0;
    DATA.forEach(function (leader) {
      const st = getCardStat(leader.id);
      if (st.box >= 3) mastered++;
      if (isCardDue(leader.id)) dueCount++;
    });
    const elMastered = document.getElementById("stat-mastered");
    const elDue = document.getElementById("stat-due");
    const elDueFilter = document.getElementById("filter-due-count");
    if (elMastered) elMastered.textContent = mastered + " / " + DATA.length;
    if (elDue) elDue.textContent = String(dueCount);
    if (elDueFilter) elDueFilter.textContent = String(dueCount);
  }

  // ==================== MODE SWITCHING ====================
  function setMode(mode) {
    stopVoice();
    currentMode = mode;
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-mode") === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "view-" + mode);
    });
    if (mode === "deck") {
      renderDeckCard();
    } else if (mode === "voice") {
      if (!voiceTarget) nextVoiceRound(false);
    } else if (mode === "quiz") {
      if (!mixQueue.length) startInterleavedRound();
    } else if (mode === "board") {
      renderBoard();
    }
  }

  // ==================== 1. STUDY FLASH CARDS ====================
  function rebuildDeck(keepId) {
    if (deckFilter === "fp") {
      deckList = DATA.filter(function (d) { return d.quorum === "first-presidency"; });
    } else if (deckFilter === "q12") {
      deckList = DATA.filter(function (d) { return d.quorum === "quorum-of-twelve"; });
    } else if (deckFilter === "due") {
      deckList = DATA.filter(function (d) { return isCardDue(d.id); });
      if (!deckList.length) deckList = DATA.slice();
    } else {
      deckList = DATA.slice();
    }
    if (keepId) {
      const found = deckList.findIndex(function (d) { return d.id === keepId; });
      deckIndex = found >= 0 ? found : 0;
    } else {
      deckIndex = 0;
    }
    isFlipped = false;
    renderDeckCard();
  }

  function renderDeckCard() {
    if (!deckList.length) rebuildDeck();
    const leader = deckList[deckIndex];
    if (!leader) return;
    const st = getCardStat(leader.id);

    const cardEl = document.getElementById("study-flashcard");
    cardEl.classList.toggle("flipped", isFlipped);

    document.getElementById("deck-counter").textContent =
      "Card " + (deckIndex + 1) + " of " + deckList.length;
    document.getElementById("deck-box-label").textContent =
      st.box >= 3 ? "Mastered!" : st.box === 0 ? "New / Needs Review" : "Leitner Box " + st.box + " of 3";

    const isFp = leader.quorum === "first-presidency";
    const quorumBadge = '<span class="quorum-tag ' + (isFp ? "fp" : "q12") + '">' +
      (isFp ? "First Presidency" : "Quorum of the Twelve") + "</span>";

    document.getElementById("front-quorum").innerHTML = quorumBadge;
    document.getElementById("front-stars").innerHTML = starsHtml(st.box);

    const frontImg = document.getElementById("front-portrait");
    frontImg.src = leader.portrait;
    frontImg.alt = "Portrait of " + leader.name;

    // Back face
    const backThumb = document.getElementById("back-thumb");
    backThumb.src = leader.portrait;
    backThumb.alt = leader.name;
    document.getElementById("back-name").textContent = leader.name;
    document.getElementById("back-title").textContent =
      leader.title + " · Seniority #" + leader.seniority;
    document.getElementById("back-quote").textContent = "“" + leader.quote + "”";
    document.getElementById("back-talk").textContent =
      leader.talkTitle + " (" + leader.talkDate + ")";
    document.getElementById("back-bio-link").href = leader.bioUrl;

    const factsEl = document.getElementById("back-facts");
    factsEl.innerHTML = leader.facts.map(function (f) {
      return '<div class="fact-item"><span class="fact-label">' +
        escapeHtml(f.label) + '</span><p class="fact-text">' +
        escapeHtml(f.text) + "</p></div>";
    }).join("");
  }

  function flipDeckCard() {
    isFlipped = !isFlipped;
    playSfx("flip");
    document.getElementById("study-flashcard").classList.toggle("flipped", isFlipped);
  }

  function stepDeck(delta) {
    stopVoice();
    deckIndex = (deckIndex + delta + deckList.length) % deckList.length;
    isFlipped = false;
    playSfx("flip");
    renderDeckCard();
  }

  function rateDeckCard(knewIt) {
    const leader = deckList[deckIndex];
    if (!leader) return;
    recordResult(leader.id, knewIt);
    playSfx(knewIt ? "good" : "try");
    stopVoice();
    if (deckFilter === "due") {
      rebuildDeck();
    } else {
      deckIndex = (deckIndex + 1) % deckList.length;
      isFlipped = false;
      renderDeckCard();
    }
  }

  // ==================== 2. WHO IS SPEAKING? (VOICE QUIZ) ====================
  function pickWeightedTarget(excludeId) {
    const pool = DATA.filter(function (d) { return d.id !== excludeId; });
    const weighted = [];
    pool.forEach(function (d) {
      const st = getCardStat(d.id);
      const weight = st.box === 0 ? 4 : st.box === 1 ? 3 : st.box === 2 ? 2 : 1;
      for (let i = 0; i < weight; i++) weighted.push(d);
    });
    return weighted[Math.floor(Math.random() * weighted.length)];
  }

  function pickDistractors(target, count) {
    const others = shuffle(DATA.filter(function (d) { return d.id !== target.id; }));
    return others.slice(0, count);
  }

  function nextVoiceRound(autoPlay) {
    stopVoice();
    voiceAnswered = false;
    voiceTarget = pickWeightedTarget(voiceTarget ? voiceTarget.id : null);
    voiceChoices = shuffle([voiceTarget].concat(pickDistractors(voiceTarget, 3)));

    document.getElementById("voice-score").textContent =
      "Score: " + voiceCorrect + " / " + voiceTotal + " · Streak: " + voiceStreak;

    const fb = document.getElementById("voice-feedback");
    fb.className = "feedback-banner";
    fb.innerHTML = "";

    const grid = document.getElementById("voice-choices");
    grid.innerHTML = voiceChoices.map(function (c) {
      return '<button type="button" class="choice-card" data-id="' + c.id + '">' +
        '<img src="' + c.portrait + '" alt="' + escapeHtml(c.name) + '">' +
        '<span class="choice-name">' + escapeHtml(c.name) + "</span>" +
        '<span class="choice-sub">' + escapeHtml(c.quorumLabel) + "</span>" +
        "</button>";
    }).join("");

    grid.querySelectorAll(".choice-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleVoiceAnswer(btn.getAttribute("data-id"));
      });
    });

    if (autoPlay) {
      const playBtn = document.getElementById("voice-play-btn");
      playVoiceClip(voiceTarget.audio, playBtn);
    }
  }

  function handleVoiceAnswer(chosenId) {
    if (voiceAnswered) return;
    voiceAnswered = true;
    voiceTotal++;
    const isRight = chosenId === voiceTarget.id;
    if (isRight) {
      voiceCorrect++;
      voiceStreak++;
      playSfx("good");
    } else {
      voiceStreak = 0;
      playSfx("try");
    }
    recordResult(voiceTarget.id, isRight);

    document.getElementById("voice-score").textContent =
      "Score: " + voiceCorrect + " / " + voiceTotal + " · Streak: " + voiceStreak;

    document.querySelectorAll("#voice-choices .choice-card").forEach(function (btn) {
      btn.disabled = true;
      const id = btn.getAttribute("data-id");
      if (id === voiceTarget.id) btn.classList.add("correct");
      else if (id === chosenId) btn.classList.add("wrong");
    });

    const fb = document.getElementById("voice-feedback");
    fb.className = "feedback-banner show " + (isRight ? "ok" : "no");
    fb.innerHTML =
      '<div class="feedback-row"><strong>' +
      (isRight ? "Yes! That is " : "That voice belongs to ") +
      escapeHtml(voiceTarget.name) + " (" + escapeHtml(voiceTarget.title) + ")." +
      '</strong><button type="button" class="btn-primary" id="voice-next-btn">Next Voice &rarr;</button></div>' +
      '<div class="quote-text">“' + escapeHtml(voiceTarget.quote) + '”</div>' +
      '<div class="choice-sub">' + escapeHtml(voiceTarget.talkTitle) + " · " +
      escapeHtml(voiceTarget.talkDate) + " · " + escapeHtml(voiceTarget.facts[2].text) + "</div>";

    document.getElementById("voice-next-btn").addEventListener("click", function () {
      nextVoiceRound(true);
    });
  }

  // ==================== 3. INTERLEAVED MIX CHALLENGE ====================
  function startInterleavedRound() {
    stopVoice();
    // Prioritize due / lower-box leaders, then fill to 10 questions
    const sorted = shuffle(DATA).sort(function (a, b) {
      return getCardStat(a.id).box - getCardStat(b.id).box;
    });
    const targets = sorted.slice(0, 10);
    const types = shuffle([
      "face-to-name", "voice-to-face", "clue-to-face", "quorum-role",
      "face-to-name", "voice-to-face", "clue-to-face", "quorum-role",
      "voice-to-face", "clue-to-face"
    ]);
    mixQueue = targets.map(function (leader, i) {
      return { leader: leader, type: types[i] };
    });
    mixIdx = 0;
    mixScore = 0;
    mixMissed = [];
    mixAnswered = false;
    renderMixQuestion();
  }

  function renderMixQuestion() {
    stopVoice();
    const container = document.getElementById("mix-body");
    if (mixIdx >= mixQueue.length) {
      playSfx("fanfare");
      const missedHtml = mixMissed.length
        ? '<p style="margin:10px 0 6px;font-weight:700;">Review these leaders next:</p><div class="filter-bar">' +
          mixMissed.map(function (m) {
            return '<button type="button" class="filter-chip" data-open-id="' + m.id + '">' +
              escapeHtml(m.name) + "</button>";
          }).join("") + "</div>"
        : '<p style="color:var(--sage);font-weight:800;">Perfect round! You recognized every prophet and apostle.</p>';

      container.innerHTML =
        '<div class="quiz-prompt-box">' +
        '<h2 class="quiz-question">Interleaved Challenge Complete!</h2>' +
        '<p style="font-size:1.2rem;font-weight:800;color:var(--slate);margin:0 0 12px;">Score: ' +
        mixScore + " / " + mixQueue.length + "</p>" +
        missedHtml +
        '<div class="front-actions" style="margin-top:16px;">' +
        '<button type="button" class="btn-primary" id="mix-restart-btn">Play New Interleaved Round</button>' +
        '<button type="button" class="btn-secondary" id="mix-board-btn">View Quorum Mastery Wall</button>' +
        "</div></div>";

      document.getElementById("mix-restart-btn").addEventListener("click", startInterleavedRound);
      document.getElementById("mix-board-btn").addEventListener("click", function () { setMode("board"); });
      container.querySelectorAll("[data-open-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openLeaderInDeck(btn.getAttribute("data-open-id"));
        });
      });
      return;
    }

    mixAnswered = false;
    const q = mixQueue[mixIdx];
    const leader = q.leader;

    const badgeLabels = {
      "face-to-name": "Face &rarr; Name",
      "voice-to-face": "Voice &rarr; Face & Name",
      "clue-to-face": "Key Life Event &rarr; Who Is It?",
      "quorum-role": "Quorum Role"
    };

    document.getElementById("mix-progress").textContent =
      "Question " + (mixIdx + 1) + " of " + mixQueue.length + " · Score: " + mixScore;
    document.getElementById("mix-type-badge").innerHTML = badgeLabels[q.type];

    let promptHtml = "";
    let choicesHtml = "";

    if (q.type === "face-to-name") {
      const opts = shuffle([leader].concat(pickDistractors(leader, 3)));
      promptHtml =
        '<div class="quiz-prompt-box">' +
        '<div class="quiz-portrait-prompt"><img src="' + leader.portrait + '" alt="Living leader portrait"></div>' +
        '<h2 class="quiz-question">Who is this prophet or apostle?</h2></div>';
      choicesHtml = '<div class="choices-grid">' + opts.map(function (o) {
        return '<button type="button" class="choice-card" data-val="' + o.id + '">' +
          '<span class="choice-name">' + escapeHtml(o.name) + "</span>" +
          '<span class="choice-sub">' + escapeHtml(o.title) + "</span></button>";
      }).join("") + "</div>";
    } else if (q.type === "voice-to-face") {
      const opts = shuffle([leader].concat(pickDistractors(leader, 3)));
      promptHtml =
        '<div class="quiz-prompt-box">' +
        '<h2 class="quiz-question">Listen to his General Conference voice — who is speaking?</h2>' +
        '<button type="button" class="btn-voice" id="mix-voice-btn">' +
        '<span class="wave-bars"><span></span><span></span><span></span><span></span></span> Play Voice Clip</button></div>';
      choicesHtml = '<div class="choices-grid portraits-4">' + opts.map(function (o) {
        return '<button type="button" class="choice-card" data-val="' + o.id + '">' +
          '<img src="' + o.portrait + '" alt="' + escapeHtml(o.name) + '">' +
          '<span class="choice-name">' + escapeHtml(o.name) + "</span></button>";
      }).join("") + "</div>";
    } else if (q.type === "clue-to-face") {
      const opts = shuffle([leader].concat(pickDistractors(leader, 3)));
      const clue = leader.clues[Math.floor(Math.random() * leader.clues.length)];
      promptHtml =
        '<div class="quiz-prompt-box">' +
        '<h2 class="quiz-question">Which leader matches this life event?</h2>' +
        '<div class="quiz-clue-card">“' + escapeHtml(clue) + "”</div></div>";
      choicesHtml = '<div class="choices-grid portraits-4">' + opts.map(function (o) {
        return '<button type="button" class="choice-card" data-val="' + o.id + '">' +
          '<img src="' + o.portrait + '" alt="' + escapeHtml(o.name) + '">' +
          '<span class="choice-name">' + escapeHtml(o.name) + "</span></button>";
      }).join("") + "</div>";
    } else {
      promptHtml =
        '<div class="quiz-prompt-box">' +
        '<div class="quiz-portrait-prompt"><img src="' + leader.portrait + '" alt="' + escapeHtml(leader.name) + '"></div>' +
        '<h2 class="quiz-question">Where does ' + escapeHtml(leader.name) + " currently serve?</h2></div>";
      choicesHtml = '<div class="choices-grid">' +
        '<button type="button" class="choice-card" data-val="first-presidency">' +
        '<span class="choice-name">The First Presidency</span>' +
        '<span class="choice-sub">President of the Church &amp; His Two Counselors</span></button>' +
        '<button type="button" class="choice-card" data-val="quorum-of-twelve">' +
        '<span class="choice-name">Quorum of the Twelve Apostles</span>' +
        '<span class="choice-sub">Twelve Special Witnesses of Jesus Christ</span></button></div>';
    }

    container.innerHTML = promptHtml + choicesHtml + '<div class="feedback-banner" id="mix-feedback"></div>';

    const vBtn = document.getElementById("mix-voice-btn");
    if (vBtn) {
      vBtn.addEventListener("click", function () {
        playVoiceClip(leader.audio, vBtn);
      });
    }

    container.querySelectorAll(".choice-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleMixAnswer(btn.getAttribute("data-val"));
      });
    });
  }

  function handleMixAnswer(val) {
    if (mixAnswered) return;
    mixAnswered = true;
    const q = mixQueue[mixIdx];
    const leader = q.leader;
    const expected = q.type === "quorum-role" ? leader.quorum : leader.id;
    const isRight = val === expected;

    if (isRight) {
      mixScore++;
      playSfx("good");
    } else {
      if (!mixMissed.some(function (m) { return m.id === leader.id; })) mixMissed.push(leader);
      playSfx("try");
    }
    recordResult(leader.id, isRight);

    document.querySelectorAll("#mix-body .choice-card").forEach(function (btn) {
      btn.disabled = true;
      const bVal = btn.getAttribute("data-val");
      if (bVal === expected) btn.classList.add("correct");
      else if (bVal === val) btn.classList.add("wrong");
    });

    const fb = document.getElementById("mix-feedback");
    fb.className = "feedback-banner show " + (isRight ? "ok" : "no");
    const extraLine = q.type === "voice-to-face"
      ? '<div class="quote-text">“' + escapeHtml(leader.quote) + "”</div>"
      : '<div class="choice-sub">' + escapeHtml(leader.facts[2].text) + "</div>";

    fb.innerHTML =
      '<div class="feedback-row"><strong>' +
      (isRight ? "Well done! " : "Good try — ") +
      escapeHtml(leader.name) + " · " + escapeHtml(leader.title) +
      '</strong><button type="button" class="btn-primary" id="mix-next-btn">' +
      (mixIdx + 1 < mixQueue.length ? "Next Question &rarr;" : "See Results &rarr;") +
      "</button></div>" + extraLine;

    document.getElementById("mix-next-btn").addEventListener("click", function () {
      mixIdx++;
      renderMixQuestion();
    });
  }

  // ==================== 4. QUORUM MASTERY WALL & PRINT ====================
  function openLeaderInDeck(id) {
    deckFilter = "all";
    document.querySelectorAll(".filter-chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-filter") === "all");
    });
    rebuildDeck(id);
    setMode("deck");
  }

  function wallCardHtml(leader, orderNum, isFp) {
    const st = getCardStat(leader.id);
    return '<div class="wall-card' + (isFp ? " fp-card" : "") + '">' +
      '<div class="wall-portrait-wrap" data-open="' + leader.id + '">' +
      '<img src="' + leader.portrait + '" alt="' + escapeHtml(leader.name) + '" loading="lazy">' +
      '<span class="wall-order">' + orderNum + "</span>" +
      '<button type="button" class="wall-voice-btn" data-audio="' + leader.audio + '" aria-label="Hear ' + escapeHtml(leader.name) + '" title="Hear his voice">&#128266;</button>' +
      "</div>" +
      '<h3 class="wall-name" data-open="' + leader.id + '">' + escapeHtml(leader.name) + "</h3>" +
      '<p class="wall-role">' + escapeHtml(leader.title) + "</p>" +
      '<div class="mastery-stars" aria-label="Mastery level ' + st.box + ' of 3">' + starsHtml(st.box) + "</div>" +
      "</div>";
  }

  function renderBoard() {
    const fpList = DATA.filter(function (d) { return d.quorum === "first-presidency"; });
    const q12List = DATA.filter(function (d) { return d.quorum === "quorum-of-twelve"; });

    const fpEl = document.getElementById("board-fp");
    const q12El = document.getElementById("board-q12");

    fpEl.innerHTML = fpList.map(function (d, i) { return wallCardHtml(d, i + 1, true); }).join("");
    q12El.innerHTML = q12List.map(function (d, i) { return wallCardHtml(d, i + 1, false); }).join("");

    document.querySelectorAll("#view-board [data-open]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest(".wall-voice-btn")) return;
        openLeaderInDeck(el.getAttribute("data-open"));
      });
    });

    document.querySelectorAll("#view-board .wall-voice-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        playVoiceClip(btn.getAttribute("data-audio"), btn);
      });
    });
  }

  function renderPrintDeck() {
    const el = document.getElementById("print-deck");
    if (!el) return;
    el.innerHTML = DATA.map(function (d) {
      return '<article class="print-card">' +
        '<div class="print-card-head">' +
        '<img src="' + d.portrait + '" alt="' + escapeHtml(d.name) + '">' +
        '<div><h3>' + escapeHtml(d.name) + '</h3><p class="p-role">' +
        escapeHtml(d.title) + " (" + escapeHtml(d.quorumLabel) + ")</p></div></div>" +
        '<p class="p-quote">“' + escapeHtml(d.quote) + "” — " + escapeHtml(d.talkDate) + "</p>" +
        "<ul>" + d.facts.map(function (f) {
          return "<li><strong>" + escapeHtml(f.label) + ":</strong> " + escapeHtml(f.text) + "</li>";
        }).join("") + "</ul></article>";
    }).join("");
  }

  // ==================== AMBIENT GOLDEN MOTES ====================
  function initAmbientMotes() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const motes = [];
    for (let i = 0; i < 28; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.6,
        vy: -0.14 - Math.random() * 0.25,
        vx: (Math.random() - 0.5) * 0.18,
        a: 0.15 + Math.random() * 0.35
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(212, 166, 74, " + m.a + ")";
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ==================== WIRE EVENTS & INIT ====================
  function init() {
    updateGlobalStats();
    rebuildDeck();
    renderBoard();
    renderPrintDeck();
    initAmbientMotes();

    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-mode"));
      });
    });

    document.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        deckFilter = chip.getAttribute("data-filter");
        document.querySelectorAll(".filter-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        rebuildDeck();
      });
    });

    document.getElementById("front-portrait-frame").addEventListener("click", flipDeckCard);
    document.getElementById("btn-flip-front").addEventListener("click", flipDeckCard);
    document.getElementById("btn-flip-back").addEventListener("click", flipDeckCard);

    document.getElementById("btn-voice-front").addEventListener("click", function () {
      const leader = deckList[deckIndex];
      if (leader) playVoiceClip(leader.audio, this);
    });
    document.getElementById("btn-voice-back").addEventListener("click", function () {
      const leader = deckList[deckIndex];
      if (leader) playVoiceClip(leader.audio, this);
    });

    document.getElementById("btn-prev").addEventListener("click", function () { stepDeck(-1); });
    document.getElementById("btn-next").addEventListener("click", function () { stepDeck(1); });
    document.getElementById("btn-rate-again").addEventListener("click", function () { rateDeckCard(false); });
    document.getElementById("btn-rate-good").addEventListener("click", function () { rateDeckCard(true); });

    document.getElementById("voice-play-btn").addEventListener("click", function () {
      if (voiceTarget) playVoiceClip(voiceTarget.audio, this);
    });
    document.getElementById("voice-skip-btn").addEventListener("click", function () {
      nextVoiceRound(false);
    });

    document.getElementById("btn-smart-review").addEventListener("click", function () {
      startInterleavedRound();
      setMode("quiz");
    });
    document.getElementById("btn-print-deck").addEventListener("click", function () {
      window.print();
    });

    const sfxBtn = document.getElementById("sfx-toggle");
    sfxBtn.addEventListener("click", function () {
      sfxEnabled = !sfxEnabled;
      sfxBtn.textContent = sfxEnabled ? "🔔 Sound Effects: On" : "🔕 Sound Effects: Off";
    });

    document.addEventListener("keydown", function (e) {
      if (currentMode !== "deck") return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.code === "Space" || e.code === "Enter") {
        if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
        e.preventDefault();
        flipDeckCard();
      } else if (e.code === "ArrowRight") {
        stepDeck(1);
      } else if (e.code === "ArrowLeft") {
        stepDeck(-1);
      } else if (e.key === "v" || e.key === "V") {
        const leader = deckList[deckIndex];
        if (leader) playVoiceClip(leader.audio, document.getElementById(isFlipped ? "btn-voice-back" : "btn-voice-front"));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
