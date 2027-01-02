(() => {
  "use strict";

  const STORAGE_KEY = "shr_aof_studio_v1";
  const ARTICLES = window.AOF_DATA || [];
  const LEVEL_NAMES = ["New", "Learning", "Growing", "Mastered"];
  const LEVEL_CLASSES = ["st-new", "st-learning", "st-growing", "st-mastered"];
  // Spaced-repetition intervals in hours: New(0h), Learning(12h), Growing(72h), Mastered(168h / 7d)
  const INTERVAL_HOURS = [0, 12, 72, 168];

  const STOP_WORDS = new Set([
    "we", "in", "the", "and", "of", "to", "for", "that", "by", "be", "a",
    "all", "as", "is", "it", "not", "or", "on", "who", "are", "his", "he",
    "will", "may", "our", "so", "if", "do", "its", "their", "them", "they",
    "there", "these", "those", "also", "now", "yet", "let", "how", "where", "what"
  ]);

  /* ==================== PERSISTENT SPACED-REPETITION STATE ==================== */
  function defaultState() {
    const progress = {};
    for (const a of ARTICLES) {
      progress[a.id] = { level: 0, reps: 0, misses: 0, nextReviewAt: 0, lastReviewedAt: 0 };
    }
    return { progress, streak: 0, sfxMuted: false };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      base.streak = Number(parsed.streak) || 0;
      base.sfxMuted = Boolean(parsed.sfxMuted);
      if (parsed.progress && typeof parsed.progress === "object") {
        for (const a of ARTICLES) {
          if (parsed.progress[a.id]) {
            base.progress[a.id] = Object.assign(base.progress[a.id], parsed.progress[a.id]);
          }
        }
      }
      return base;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore private browsing quota errors */
    }
  }

  let state = loadState();
  let currentView = "cover";
  let currentId = 1;
  let recallLevel = 1;
  let toastTimer = null;

  /* ==================== WEB AUDIO SFX ENGINE ==================== */
  let audioCtx = null;
  function getAudioCtx() {
    if (state.sfxMuted) return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, dur, type = "sine", vol = 0.08, delay = 0) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const sfx = {
    tap() { playTone(320, 0.07, "triangle", 0.05); },
    chime() { playTone(523.25, 0.24, "sine", 0.07); playTone(659.25, 0.28, "sine", 0.05, 0.06); },
    softMiss() { playTone(220, 0.16, "triangle", 0.06); },
    mastery() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.45, "sine", 0.08, i * 0.08));
    }
  };

  /* ==================== ELEVENLABS NARRATION ENGINE (WITH SPEECH FALLBACK) ==================== */
  let activeAudio = null;
  let activeAudioMeta = null;
  let chunkStopTime = null;

  function stopNarration() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.onended = null;
      activeAudio.ontimeupdate = null;
      activeAudio = null;
    }
    chunkStopTime = null;
    activeAudioMeta = null;
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch { /* noop */ }
    }
    updatePlayingUI();
  }

  function speakFallback(text, onEnd) {
    if (!("speechSynthesis" in window)) {
      if (onEnd) onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(u);
    } catch {
      if (onEnd) onEnd();
    }
  }

  function playClip(src, fallbackText, meta = {}, options = {}) {
    const sameClip = activeAudio && activeAudioMeta && activeAudioMeta.key === meta.key && !options.forceRestart;
    stopNarration();
    if (sameClip) return;

    if (window.SHRSpeech) SHRSpeech.unlockPlayback();
    const audio = new Audio(src);
    activeAudio = audio;
    activeAudioMeta = meta;
    updatePlayingUI();

    const finish = () => {
      if (activeAudio === audio) {
        activeAudio = null;
        activeAudioMeta = null;
        chunkStopTime = null;
        clearActiveChunkHighlight();
        updatePlayingUI();
      }
      if (options.onEnd) options.onEnd();
    };

    audio.onended = finish;
    audio.onerror = () => {
      activeAudio = null;
      activeAudioMeta = null;
      updatePlayingUI();
      if (fallbackText) speakFallback(fallbackText, options.onEnd);
    };

    if (options.chunkTiming) {
      const { startFrac, endFrac, chunkIndex, highlightAll } = options.chunkTiming;
      audio.onloadedmetadata = () => {
        if (!isFinite(audio.duration) || audio.duration <= 0) return;
        // Intro ("Article of Faith N.") is roughly the first 1.55 seconds of each clip
        const introSec = Math.min(1.65, audio.duration * 0.16);
        const bodyDur = Math.max(0.5, audio.duration - introSec);
        if (typeof chunkIndex === "number") {
          const tStart = introSec + startFrac * bodyDur;
          const tEnd = introSec + endFrac * bodyDur + 0.18;
          audio.currentTime = Math.max(0, tStart - 0.08);
          chunkStopTime = Math.min(audio.duration, tEnd);
          setActiveChunkHighlight(chunkIndex);
        }
      };
      audio.ontimeupdate = () => {
        if (chunkStopTime !== null && audio.currentTime >= chunkStopTime) {
          audio.pause();
          finish();
          return;
        }
        if (highlightAll && isFinite(audio.duration) && audio.duration > 0) {
          const introSec = Math.min(1.65, audio.duration * 0.16);
          const bodyDur = Math.max(0.5, audio.duration - introSec);
          const frac = (audio.currentTime - introSec) / bodyDur;
          if (frac >= 0) {
            const idx = highlightAll.findIndex((b) => frac >= b.start && frac <= b.end);
            if (idx >= 0) setActiveChunkHighlight(idx);
          }
        }
      };
    }

    audio.play().catch(() => {
      // Browser autoplay or missing file fallback
      activeAudio = null;
      activeAudioMeta = null;
      updatePlayingUI();
      if (fallbackText) speakFallback(fallbackText, options.onEnd);
    });
  }

  function updatePlayingUI() {
    const key = activeAudioMeta ? activeAudioMeta.key : null;
    const btnWelcome = document.getElementById("btnWelcomeAudio");
    if (btnWelcome) {
      btnWelcome.classList.toggle("is-playing", key === "welcome");
      btnWelcome.querySelector(".btn-label").textContent = key === "welcome" ? "Stop Welcome" : "Listen to Welcome";
    }
    const btnLearn = document.getElementById("btnLearnPlay");
    if (btnLearn) {
      const playingLearn = key === "learn-" + currentId;
      btnLearn.classList.toggle("is-playing", playingLearn);
      document.getElementById("learnPlayIcon").textContent = playingLearn ? "■" : "▶";
      document.getElementById("learnPlayLabel").textContent = playingLearn ? "Stop Audio" : "Listen Aloud";
    }
  }

  function setActiveChunkHighlight(idx) {
    document.querySelectorAll("#learnChunks .chunk-btn").forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
  }

  function clearActiveChunkHighlight() {
    document.querySelectorAll("#learnChunks .chunk-btn").forEach((el) => el.classList.remove("is-active"));
  }

  function getChunkBounds(article) {
    const lengths = article.chunks.map((c) => c.length);
    const total = lengths.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    return lengths.map((len) => {
      const start = acc / total;
      acc += len;
      return { start, end: acc / total };
    });
  }

  /* ==================== SPACED REPETITION HELPERS ==================== */
  function isDue(rec, now = Date.now()) {
    return rec.level === 0 || now >= (rec.nextReviewAt || 0);
  }

  function recordOutcome(articleId, success) {
    const rec = state.progress[articleId];
    if (!rec) return;
    const now = Date.now();
    rec.lastReviewedAt = now;
    if (success) {
      rec.reps += 1;
      rec.level = Math.min(3, rec.level + 1);
      state.streak += 1;
      rec.nextReviewAt = now + INTERVAL_HOURS[rec.level] * 3600 * 1000;
    } else {
      rec.misses += 1;
      rec.level = Math.max(1, rec.level - 1);
      state.streak = 0;
      rec.nextReviewAt = now + 2 * 3600 * 1000; // Review again soon
    }
    saveState();
    updateGlobalProgressUI();
  }

  function getSmartNextArticle() {
    const now = Date.now();
    const scored = ARTICLES.map((a) => {
      const rec = state.progress[a.id];
      const due = isDue(rec, now);
      // Priority: (1) Learning/missed & due, (2) New (in order 1..13), (3) Growing & due, (4) Mastered & due, (5) Lowest level
      let score = 0;
      if (rec.level === 1 && due) score = 1000 + rec.misses * 50 - a.id;
      else if (rec.level === 0) score = 800 - a.id;
      else if (rec.level === 2 && due) score = 600 - a.id;
      else if (rec.level === 3 && due) score = 400 - a.id;
      else score = 200 - rec.level * 40 - a.id;
      return { article: a, rec, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored[0];
  }

  function formatDueLabel(rec) {
    if (rec.level === 0) return "New · Ready";
    const now = Date.now();
    if (now >= (rec.nextReviewAt || 0)) return LEVEL_NAMES[rec.level] + " · Due";
    const hrs = Math.max(1, Math.round((rec.nextReviewAt - now) / 3600000));
    if (hrs < 24) return LEVEL_NAMES[rec.level] + " · " + hrs + "h";
    return LEVEL_NAMES[rec.level] + " · " + Math.round(hrs / 24) + "d";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ==================== VIEW ROUTING ==================== */
  function openView(viewName, articleId) {
    if (typeof articleId === "number") currentId = articleId;
    stopNarration();
    currentView = viewName;

    document.body.className = "view-" + viewName;
    document.getElementById("topBar").hidden = (viewName === "cover");

    document.querySelectorAll(".view").forEach((sec) => {
      const match = sec.id === "view-" + viewName;
      sec.hidden = !match;
      sec.classList.toggle("active", match);
    });

    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    if (viewName === "cover") updateGlobalProgressUI();
    if (viewName === "learn") renderLearn();
    if (viewName === "recall") renderRecall();
    if (viewName === "mix") startMixRound();
    if (viewName === "scroll") renderScroll();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateGlobalProgressUI() {
    let mastered = 0;
    for (const a of ARTICLES) {
      if (state.progress[a.id].level === 3) mastered++;
    }
    const next = getSmartNextArticle();
    const coverText = document.getElementById("coverProgressText");
    if (coverText) {
      coverText.textContent = mastered === 13
        ? "All 13 Articles Mastered! · Review Streak: " + state.streak
        : mastered + " of 13 Articles Mastered · Next up: Article " + next.article.id;
    }
    const coverSmart = document.getElementById("coverSmartLabel");
    if (coverSmart) {
      coverSmart.textContent = next.rec.level === 0
        ? "Start Article " + next.article.id
        : "Review Article " + next.article.id;
    }
  }

  function renderRibbon(containerId, onPick) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    for (const a of ARTICLES) {
      const rec = state.progress[a.id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ribbon-btn " + LEVEL_CLASSES[rec.level] + (a.id === currentId ? " active" : "");
      btn.textContent = String(a.id);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(a.id === currentId));
      btn.title = "Article " + a.id + ": " + a.title;
      btn.addEventListener("click", () => {
        sfx.tap();
        currentId = a.id;
        stopNarration();
        onPick();
      });
      el.appendChild(btn);
    }
  }

  /* ==================== 1. LISTEN & CHUNK STUDIO ==================== */
  function renderLearn() {
    const a = ARTICLES.find((x) => x.id === currentId) || ARTICLES[0];
    const rec = state.progress[a.id];

    renderRibbon("learnRibbon", renderLearn);

    document.getElementById("learnKicker").textContent = "Article of Faith " + a.id + " of 13";
    document.getElementById("learnTitle").textContent = a.title;

    const stEl = document.getElementById("learnStatus");
    stEl.textContent = LEVEL_NAMES[rec.level];
    stEl.className = "status-pill " + LEVEL_CLASSES[rec.level];

    const chunksWrap = document.getElementById("learnChunks");
    chunksWrap.innerHTML = "";
    const bounds = getChunkBounds(a);

    a.chunks.forEach((chunkText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chunk-btn chunk-c" + (idx % 4);
      btn.innerHTML = '<span class="chunk-num">' + (idx + 1) + '</span><span>' + escapeHtml(chunkText) + '</span>';
      btn.addEventListener("click", () => {
        sfx.chime();
        playClip(
          a.audio,
          chunkText,
          { key: "chunk-" + a.id + "-" + idx },
          {
            forceRestart: true,
            chunkTiming: { startFrac: bounds[idx].start, endFrac: bounds[idx].end, chunkIndex: idx }
          }
        );
      });
      chunksWrap.appendChild(btn);
    });

    document.getElementById("learnKidText").textContent = a.kidMeaning;
    document.getElementById("learnScripture").textContent = a.scripture;

    // Reset meaning toggle collapsed for clean reading
    const toggleBtn = document.getElementById("btnToggleMeaning");
    const bodyEl = document.getElementById("learnMeaningBody");
    toggleBtn.setAttribute("aria-expanded", "false");
    bodyEl.hidden = true;

    updatePlayingUI();
  }

  /* ==================== 2. FADE & RECALL LADDER ==================== */
  let fadeState = { blanks: [], selectedBlankIdx: 0 };

  function renderRecall() {
    const a = ARTICLES.find((x) => x.id === currentId) || ARTICLES[0];
    renderRibbon("recallRibbon", renderRecall);

    document.getElementById("recallKicker").textContent = "Article of Faith " + a.id + " · Fade & Recall Ladder";
    document.getElementById("recallTitle").textContent = a.title;

    document.querySelectorAll(".step-btn").forEach((btn) => {
      const lvl = Number(btn.dataset.level);
      btn.classList.toggle("active", lvl === recallLevel);
      btn.setAttribute("aria-selected", String(lvl === recallLevel));
    });

    const promptEl = document.getElementById("recallPrompt");
    const stageEl = document.getElementById("recallStage");
    const bankEl = document.getElementById("recallWordBank");
    const rateEl = document.getElementById("recallSelfRate");
    const revealBtn = document.getElementById("btnRecallReveal");
    const nextStepBtn = document.getElementById("btnRecallNextStep");

    stageEl.innerHTML = "";
    bankEl.innerHTML = "";
    bankEl.hidden = true;
    rateEl.hidden = true;
    revealBtn.hidden = true;
    nextStepBtn.hidden = recallLevel === 4;
    nextStepBtn.textContent = recallLevel < 4 ? "Next Step (" + (recallLevel + 1) + ") →" : "Next Step →";

    if (recallLevel === 1) {
      promptEl.textContent = "Step 1: Read and listen carefully with colored phrase chunks.";
      const wrap = document.createElement("div");
      wrap.className = "chunks-stage";
      a.chunks.forEach((ch, idx) => {
        const div = document.createElement("div");
        div.className = "chunk-btn chunk-c" + (idx % 4);
        div.innerHTML = '<span class="chunk-num">' + (idx + 1) + '</span><span>' + escapeHtml(ch) + '</span>';
        wrap.appendChild(div);
      });
      stageEl.appendChild(wrap);
    } else if (recallLevel === 2) {
      promptEl.textContent = "Step 2: Gentle Fade — tap a golden blank, then pick the matching word from the Word Bank.";
      revealBtn.hidden = false;
      buildGentleFade(a, stageEl, bankEl);
    } else if (recallLevel === 3) {
      promptEl.textContent = "Step 3: First-Letter Clues — recite aloud using the starting letters, and tap any word to check.";
      revealBtn.hidden = false;
      buildFirstLetterClues(a, stageEl);
    } else {
      promptEl.textContent = "Step 4: Full Recall — recite the Article aloud, then tap each golden ribbon to verify and rate yourself.";
      buildFullRecall(a, stageEl, rateEl);
    }
  }

  function tokenizeText(text) {
    // Preserve exact punctuation & em-dashes while splitting into displayable tokens
    return text.split(/(\s+|—)/).filter((t) => t.length > 0);
  }

  function cleanWord(tok) {
    return tok.replace(/^[^A-Za-z0-9’']+/, "").replace(/[^A-Za-z0-9’']+$/, "");
  }

  function buildGentleFade(a, stageEl, bankEl) {
    const tokens = tokenizeText(a.text);
    const candidateIndices = [];
    tokens.forEach((tok, idx) => {
      const w = cleanWord(tok);
      if (w.length >= 4 && !STOP_WORDS.has(w.toLowerCase())) {
        candidateIndices.push(idx);
      }
    });

    // Deterministic ~30% fade (minimum 3 blanks, maximum 8 blanks so it feels encouraging for kids)
    const targetCount = Math.max(3, Math.min(8, Math.round(candidateIndices.length * 0.32)));
    const step = candidateIndices.length / targetCount;
    const chosenSet = new Set();
    for (let i = 0; i < targetCount; i++) {
      const pick = candidateIndices[Math.min(candidateIndices.length - 1, Math.floor(i * step + 0.5))];
      chosenSet.add(pick);
    }

    fadeState = { blanks: [], selectedBlankIdx: 0 };

    tokens.forEach((tok, idx) => {
      if (!chosenSet.has(idx)) {
        stageEl.appendChild(document.createTextNode(tok));
        return;
      }
      const m = tok.match(/^([^A-Za-z0-9’']*)([A-Za-z0-9’']+)([^A-Za-z0-9’']*)$/);
      if (!m) {
        stageEl.appendChild(document.createTextNode(tok));
        return;
      }
      const [, pre, word, post] = m;
      if (pre) stageEl.appendChild(document.createTextNode(pre));
      const blankIdx = fadeState.blanks.length;
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "blank-slot" + (blankIdx === 0 ? " selected" : "");
      slot.textContent = "_____";
      slot.dataset.blankIdx = String(blankIdx);
      slot.addEventListener("click", () => {
        if (fadeState.blanks[blankIdx].filled) return;
        sfx.tap();
        selectBlank(blankIdx);
      });
      stageEl.appendChild(slot);
      if (post) stageEl.appendChild(document.createTextNode(post));
      fadeState.blanks.push({ word, slot, filled: false });
    });

    // Build shuffled word bank
    const shuffled = fadeState.blanks.map((b, i) => ({ word: b.word, id: i }));
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = (i * 7 + a.id * 3) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    bankEl.hidden = false;
    shuffled.forEach((item) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "bank-chip";
      chip.textContent = item.word;
      chip.addEventListener("click", () => {
        const target = fadeState.blanks[fadeState.selectedBlankIdx];
        if (!target || target.filled) return;
        if (target.word.toLowerCase() === item.word.toLowerCase()) {
          sfx.chime();
          target.filled = true;
          target.slot.textContent = target.word;
          target.slot.classList.remove("selected");
          target.slot.classList.add("filled");
          chip.classList.add("used");
          const nextUnfilled = fadeState.blanks.findIndex((b) => !b.filled);
          if (nextUnfilled >= 0) {
            selectBlank(nextUnfilled);
          } else {
            sfx.mastery();
            showToast("Every blank filled! Ready for First-Letter Clues.");
          }
        } else {
          sfx.softMiss();
          chip.classList.remove("wrong");
          void chip.offsetWidth;
          chip.classList.add("wrong");
        }
      });
      bankEl.appendChild(chip);
    });
  }

  function selectBlank(idx) {
    fadeState.selectedBlankIdx = idx;
    fadeState.blanks.forEach((b, i) => {
      b.slot.classList.toggle("selected", i === idx && !b.filled);
    });
  }

  function buildFirstLetterClues(a, stageEl) {
    const tokens = tokenizeText(a.text);
    tokens.forEach((tok) => {
      const m = tok.match(/^([^A-Za-z0-9’']*)([A-Za-z0-9’']+)([^A-Za-z0-9’']*)$/);
      if (!m) {
        stageEl.appendChild(document.createTextNode(tok));
        return;
      }
      const [, pre, word, post] = m;
      if (pre) stageEl.appendChild(document.createTextNode(pre));
      const clue = word[0] + "·".repeat(Math.min(5, Math.max(1, word.length - 1)));
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "clue-word";
      btn.textContent = clue;
      btn.dataset.full = word;
      btn.addEventListener("click", () => {
        if (btn.classList.contains("revealed")) return;
        sfx.chime();
        btn.textContent = word;
        btn.classList.add("revealed");
      });
      stageEl.appendChild(btn);
      if (post) stageEl.appendChild(document.createTextNode(post));
    });
  }

  function buildFullRecall(a, stageEl, rateEl) {
    const list = document.createElement("div");
    list.className = "seal-list";
    let unsealedCount = 0;

    a.chunks.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seal-btn";
      btn.innerHTML = '<span>Phrase ' + (idx + 1) + ' — Tap to unseal &amp; check</span><span>✦</span>';
      btn.addEventListener("click", () => {
        if (btn.classList.contains("unsealed")) return;
        sfx.chime();
        btn.classList.add("unsealed");
        btn.textContent = ch;
        unsealedCount++;
        if (unsealedCount === a.chunks.length) {
          rateEl.hidden = false;
        }
      });
      list.appendChild(btn);
    });

    stageEl.appendChild(list);
    // Allow rating at any time once at least one ribbon is tapped or directly via button
    rateEl.hidden = false;
  }

  /* ==================== 3. INTERLEAVED MIX & MATCH ==================== */
  let mixQueue = [];
  let mixIdx = 0;
  let mixScore = 0;

  function startMixRound() {
    const now = Date.now();
    // Prioritize due/missed/learning articles for spaced repetition, then interleave others
    const prioritized = [...ARTICLES].sort((a, b) => {
      const ra = state.progress[a.id];
      const rb = state.progress[b.id];
      const scoreA = (isDue(ra, now) ? 50 : 0) + ra.misses * 20 - ra.level * 12 + Math.random() * 15;
      const scoreB = (isDue(rb, now) ? 50 : 0) + rb.misses * 20 - rb.level * 12 + Math.random() * 15;
      return scoreB - scoreA;
    });

    const chosen = prioritized.slice(0, 6);
    mixQueue = chosen.map((a, i) => {
      const isPhrase = i % 2 === 0;
      const chunkIdx = Math.floor(Math.random() * a.chunks.length);
      return {
        article: a,
        type: isPhrase ? "phrase" : "question",
        prompt: isPhrase ? "“" + a.chunks[chunkIdx] + "”" : a.question,
        chunkIdx
      };
    });
    mixIdx = 0;
    mixScore = 0;

    document.getElementById("mixPlayArea").hidden = false;
    document.getElementById("mixSummary").hidden = true;
    renderMixQuestion();
  }

  function renderMixQuestion() {
    const q = mixQueue[mixIdx];
    document.getElementById("mixProgressPill").textContent = "Question " + (mixIdx + 1) + " of " + mixQueue.length;
    document.getElementById("mixTypeTag").textContent = q.type === "phrase" ? "Verbatim Phrase Chunk" : "Gospel Theme Question";
    document.getElementById("mixQuestion").textContent = q.prompt;

    const hintBtn = document.getElementById("btnMixHintAudio");
    hintBtn.hidden = q.type !== "phrase";

    // Build 4 options (1 right + 3 distinct distractors)
    const distractors = ARTICLES.filter((x) => x.id !== q.article.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [q.article, ...distractors].sort(() => Math.random() - 0.5);

    const optWrap = document.getElementById("mixOptions");
    optWrap.innerHTML = "";
    const fbWrap = document.getElementById("mixFeedback");
    fbWrap.hidden = true;

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mix-opt";
      btn.innerHTML =
        '<span class="mix-opt-num">' + opt.id + '</span>' +
        '<span class="mix-opt-text">' +
          '<span class="mix-opt-label">Article of Faith ' + opt.id + '</span>' +
          '<span class="mix-opt-title">' + escapeHtml(opt.title) + '</span>' +
        '</span>';
      btn.addEventListener("click", () => {
        const allBtns = optWrap.querySelectorAll(".mix-opt");
        allBtns.forEach((b) => { b.disabled = true; });
        const right = opt.id === q.article.id;
        if (right) {
          mixScore++;
          btn.classList.add("correct");
          sfx.chime();
          recordOutcome(q.article.id, true);
          document.getElementById("mixFeedbackText").textContent =
            "Yes! That’s Article of Faith " + q.article.id + " — " + q.article.title + ".";
        } else {
          btn.classList.add("wrong");
          allBtns.forEach((b) => {
            if (b.querySelector(".mix-opt-num").textContent === String(q.article.id)) {
              b.classList.add("correct");
            }
          });
          sfx.softMiss();
          recordOutcome(q.article.id, false);
          document.getElementById("mixFeedbackText").textContent =
            "Good try! That belongs to Article of Faith " + q.article.id + " (" + q.article.title + "). We’ll review it again soon.";
        }
        document.getElementById("btnMixNext").textContent =
          mixIdx + 1 < mixQueue.length ? "Next Question →" : "See Results →";
        fbWrap.hidden = false;
      });
      optWrap.appendChild(btn);
    });
  }

  function showMixSummary() {
    document.getElementById("mixPlayArea").hidden = true;
    document.getElementById("mixSummary").hidden = false;
    document.getElementById("mixSummaryTitle").textContent =
      mixScore >= 5 ? "Radiant Interleaving!" : "Great Practice!";
    document.getElementById("mixSummaryBody").textContent =
      "You matched " + mixScore + " out of " + mixQueue.length +
      " interleaved questions. Your Mastery Scroll and spaced-repetition schedule have been updated!";
    if (mixScore >= 4) {
      sfx.mastery();
      playClip("audio/15_mastery_cheer.mp3", "Wonderful work! You remembered that Article of Faith!", { key: "cheer" });
    }
  }

  /* ==================== 4. MASTERY SCROLL ==================== */
  function renderScroll() {
    const now = Date.now();
    let mastered = 0, growing = 0, due = 0;

    for (const a of ARTICLES) {
      const rec = state.progress[a.id];
      if (rec.level === 3) mastered++;
      else if (rec.level === 1 || rec.level === 2) growing++;
      if (isDue(rec, now)) due++;
    }

    document.getElementById("statMastered").textContent = mastered + " / 13";
    document.getElementById("statGrowing").textContent = String(growing);
    document.getElementById("statDue").textContent = String(due);
    document.getElementById("statStreak").textContent = String(state.streak);

    const next = getSmartNextArticle();
    document.getElementById("smartReviewLabel").textContent =
      "Smart Next Review: Article " + next.article.id;

    const grid = document.getElementById("medallionGrid");
    grid.innerHTML = "";
    for (const a of ARTICLES) {
      const rec = state.progress[a.id];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "medallion-card " + LEVEL_CLASSES[rec.level];
      card.setAttribute("role", "listitem");
      card.innerHTML =
        '<span class="medallion-seal">' + (rec.level === 3 ? "✦ " + a.id : a.id) + '</span>' +
        '<span class="medallion-title">' + escapeHtml(a.title) + '</span>' +
        '<span class="medallion-meta">' + escapeHtml(formatDueLabel(rec)) + '</span>';
      card.addEventListener("click", () => {
        sfx.tap();
        openView(rec.level === 0 ? "learn" : "recall", a.id);
      });
      grid.appendChild(card);
    }
  }

  /* ==================== AMBIENT GOLDEN DUST MOTES ==================== */
  function initMotes() {
    const canvas = document.getElementById("motesCanvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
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
        vy: -0.12 - Math.random() * 0.22,
        a: 0.18 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2
      });
    }

    function frame(t) {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        const alpha = m.a * (0.65 + 0.35 * Math.sin(t * 0.0014 + m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(250, 224, 148, " + alpha.toFixed(3) + ")";
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==================== WIRE EVENTS ==================== */
  function bindEvents() {
    document.querySelectorAll("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sfx.tap();
        openView(btn.dataset.open);
      });
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sfx.tap();
        openView(btn.dataset.nav);
      });
    });

    const sfxBtn = document.getElementById("sfxToggle");
    sfxBtn.classList.toggle("muted", state.sfxMuted);
    sfxBtn.addEventListener("click", () => {
      state.sfxMuted = !state.sfxMuted;
      sfxBtn.classList.toggle("muted", state.sfxMuted);
      saveState();
      if (!state.sfxMuted) sfx.chime();
    });

    // Cover buttons
    document.getElementById("btnWelcomeAudio").addEventListener("click", () => {
      playClip(
        "audio/00_welcome.mp3",
        "Welcome to Articles of Faith Studio! Here we can listen, learn, and remember all thirteen Articles of Faith.",
        { key: "welcome" }
      );
    });

    document.getElementById("btnCoverSmart").addEventListener("click", () => {
      sfx.tap();
      const next = getSmartNextArticle();
      openView(next.rec.level === 0 ? "learn" : "recall", next.article.id);
    });

    // Learn controls
    document.getElementById("btnLearnPlay").addEventListener("click", () => {
      const a = ARTICLES.find((x) => x.id === currentId) || ARTICLES[0];
      const bounds = getChunkBounds(a);
      playClip(
        a.audio,
        "Article of Faith " + a.id + ". " + a.text,
        { key: "learn-" + a.id },
        { chunkTiming: { highlightAll: bounds } }
      );
    });

    document.getElementById("btnToggleMeaning").addEventListener("click", (e) => {
      sfx.tap();
      const btn = e.currentTarget;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      document.getElementById("learnMeaningBody").hidden = expanded;
    });

    document.getElementById("btnLearnPrev").addEventListener("click", () => {
      sfx.tap();
      stopNarration();
      currentId = currentId > 1 ? currentId - 1 : 13;
      renderLearn();
    });

    document.getElementById("btnLearnNext").addEventListener("click", () => {
      sfx.tap();
      stopNarration();
      currentId = currentId < 13 ? currentId + 1 : 1;
      renderLearn();
    });

    document.getElementById("btnGoRecall").addEventListener("click", () => {
      sfx.tap();
      recallLevel = 1;
      openView("recall", currentId);
    });

    // Recall controls
    document.querySelectorAll(".step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        sfx.tap();
        recallLevel = Number(btn.dataset.level);
        renderRecall();
      });
    });

    document.getElementById("btnRecallListen").addEventListener("click", () => {
      const a = ARTICLES.find((x) => x.id === currentId) || ARTICLES[0];
      playClip(a.audio, "Article of Faith " + a.id + ". " + a.text, { key: "recall-" + a.id });
    });

    document.getElementById("btnRecallReset").addEventListener("click", () => {
      sfx.tap();
      renderRecall();
    });

    document.getElementById("btnRecallReveal").addEventListener("click", () => {
      sfx.chime();
      if (recallLevel === 2) {
        fadeState.blanks.forEach((b) => {
          b.filled = true;
          b.slot.textContent = b.word;
          b.slot.classList.remove("selected");
          b.slot.classList.add("filled");
        });
        document.querySelectorAll("#recallWordBank .bank-chip").forEach((c) => c.classList.add("used"));
      } else if (recallLevel === 3) {
        document.querySelectorAll("#recallStage .clue-word").forEach((el) => {
          el.textContent = el.dataset.full;
          el.classList.add("revealed");
        });
      }
    });

    document.getElementById("btnRecallNextStep").addEventListener("click", () => {
      sfx.tap();
      if (recallLevel < 4) {
        recallLevel++;
        renderRecall();
      }
    });

    document.getElementById("btnRateLearning").addEventListener("click", () => {
      sfx.tap();
      recordOutcome(currentId, false);
      showToast("Saved as Learning — we’ll bring Article " + currentId + " back soon!");
      renderRecall();
    });

    document.getElementById("btnRateGotIt").addEventListener("click", () => {
      sfx.mastery();
      recordOutcome(currentId, true);
      const rec = state.progress[currentId];
      showToast("Article " + currentId + " is now " + LEVEL_NAMES[rec.level] + "!");
      playClip("audio/15_mastery_cheer.mp3", "Wonderful work! You remembered that Article of Faith!", { key: "cheer" });
      renderRecall();
    });

    // Mix controls
    document.getElementById("btnMixIntroAudio").addEventListener("click", () => {
      playClip(
        "audio/14_mix_intro.mp3",
        "Time for Interleaved Mix and Match! Listen to a phrase or a gospel question, and choose which Article of Faith it belongs to.",
        { key: "mix-intro" }
      );
    });

    document.getElementById("btnMixHintAudio").addEventListener("click", () => {
      const q = mixQueue[mixIdx];
      if (!q) return;
      const bounds = getChunkBounds(q.article);
      const b = bounds[q.chunkIdx];
      playClip(
        q.article.audio,
        q.article.chunks[q.chunkIdx],
        { key: "mix-hint-" + q.article.id + "-" + q.chunkIdx },
        { forceRestart: true, chunkTiming: { startFrac: b.start, endFrac: b.end, chunkIndex: q.chunkIdx } }
      );
    });

    document.getElementById("btnMixNext").addEventListener("click", () => {
      sfx.tap();
      stopNarration();
      mixIdx++;
      if (mixIdx < mixQueue.length) {
        renderMixQuestion();
      } else {
        showMixSummary();
      }
    });

    document.getElementById("btnMixAgain").addEventListener("click", () => {
      sfx.tap();
      startMixRound();
    });

    document.getElementById("btnMixToScroll").addEventListener("click", () => {
      sfx.tap();
      openView("scroll");
    });

    // Scroll Smart Review
    document.getElementById("btnSmartReview").addEventListener("click", () => {
      sfx.tap();
      const next = getSmartNextArticle();
      recallLevel = next.rec.level >= 2 ? 2 : 1;
      openView(next.rec.level === 0 ? "learn" : "recall", next.article.id);
    });
  }

  function init() {
    bindEvents();
    updateGlobalProgressUI();
    initMotes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
