// Doctrinal Mastery Explorer — Interactive Engine
(function () {
  "use strict";

  const BOOKS = window.DM_BOOKS || [];
  const TOPICS = window.DM_TOPICS || [];
  const PASSAGES = window.DM_PASSAGES || [];
  const STORAGE_KEY = "dm_mastery_v1";

  const bookMap = Object.fromEntries(BOOKS.map(function (b) { return [b.id, b]; }));
  const topicMap = Object.fromEntries(TOPICS.map(function (t) { return [t.id, t]; }));

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {}
  }

  function getStats(id) {
    return progress[id] || { seen: 0, correct: 0, attempts: 0, streak: 0, nextDue: 0 };
  }

  function recordOutcome(id, wasCorrect) {
    const s = getStats(id);
    s.seen += 1;
    s.attempts += 1;
    const now = Date.now();
    if (wasCorrect) {
      s.correct += 1;
      s.streak += 1;
      const intervals = [10 * 60e3, 24 * 3600e3, 3 * 24 * 3600e3, 7 * 24 * 3600e3];
      s.nextDue = now + intervals[Math.min(s.streak - 1, intervals.length - 1)];
    } else {
      s.streak = 0;
      s.nextDue = now - 60e3;
    }
    progress[id] = s;
    saveProgress();
    updateHomeMastery();
  }

  function isMastered(id) {
    const s = getStats(id);
    return s.streak >= 1 && s.correct >= 1;
  }

  function countMastered() {
    return PASSAGES.filter(function (p) { return isMastered(p.id); }).length;
  }

  function getDuePassages(count) {
    const now = Date.now();
    const scored = PASSAGES.map(function (p) {
      const s = getStats(p.id);
      let priority = 0;
      if (s.attempts > 0 && s.streak === 0) priority = 100;
      else if (s.attempts === 0) priority = 70;
      else if (s.nextDue <= now) priority = 85;
      else priority = Math.max(5, 40 - s.streak * 8);
      return { p: p, score: priority + Math.random() * 12 };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, count).map(function (x) { return x.p; });
  }

  let muted = false;
  let currentAudio = null;
  let audioCtx = null;

  function ensureCtx() {
    if (muted) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playClick() {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  function playSnap(stepIdx) {
    const ctx = ensureCtx();
    if (!ctx) return;
    const notes = [392, 440, 493.88, 523.25, 587.33, 659.25];
    const freq = notes[stepIdx % notes.length];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playMiss() {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.linearRampToValueAtTime(175, now + 0.16);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function playChord() {
    const ctx = ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, i) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      const t = now + i * 0.06;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  function stopAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function speakFallback(text) {
    if (muted || !window.speechSynthesis || !text) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playClip(src, fallbackText) {
    stopAudio();
    if (muted) return;
    try {
      const a = new Audio(src);
      currentAudio = a;
      a.play().catch(function () { speakFallback(fallbackText); });
    } catch (e) {
      speakFallback(fallbackText);
    }
  }

  function updateSoundUI() {
    const href = muted ? "#i-mute" : "#i-speak";
    const s1 = document.getElementById("soundIcon");
    const s2 = document.getElementById("homeSoundIcon");
    const lbl = document.getElementById("homeSoundLabel");
    if (s1) s1.innerHTML = "<use href=\"" + href + "\"/>";
    if (s2) s2.innerHTML = "<use href=\"" + href + "\"/>";
    if (lbl) lbl.textContent = muted ? "Sound Off" : "Sound On";
  }

  function toggleMute() {
    muted = !muted;
    if (muted) stopAudio();
    else playClick();
    updateSoundUI();
  }

  function initLightCanvas() {
    const canvas = document.getElementById("lightCanvas");
    if (!canvas) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const motes = [];
    for (let i = 0; i < 34; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.2 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00012 - Math.random() * 0.00024,
        a: 0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function tick(t) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
        const glow = m.a * (0.65 + 0.35 * Math.sin(t * 0.0016 + m.phase));
        const px = m.x * w;
        const py = m.y * h;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, m.r * 3.2);
        grad.addColorStop(0, "rgba(255, 232, 156, " + glow.toFixed(3) + ")");
        grad.addColorStop(1, "rgba(255, 232, 156, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const VIEW_TITLES = {
    home: "Doctrinal Mastery Explorer",
    explore: "Scripture Lanterns",
    builder: "Phrase Builder",
    interleave: "Doctrine Compass",
    progress: "Mastery Library"
  };

  function showView(viewId) {
    stopAudio();
    document.body.dataset.view = viewId;
    document.querySelectorAll(".view").forEach(function (v) {
      const active = v.id === "v-" + viewId;
      v.hidden = !active;
      v.classList.toggle("active", active);
    });
    document.getElementById("topbar").hidden = viewId === "home";
    document.getElementById("tbTitle").textContent = VIEW_TITLES[viewId] || "Doctrinal Mastery Explorer";
    document.querySelectorAll(".tb-tab").forEach(function (t) {
      t.classList.toggle("active", t.dataset.nav === viewId);
    });
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewId === "explore") renderExplore();
    if (viewId === "builder") renderBuilder();
    if (viewId === "interleave") startCompassRound();
    if (viewId === "progress") renderLibrary();
  }

  function updateHomeMastery() {
    const lit = countMastered();
    const el = document.getElementById("homeMasteryText");
    if (el) el.textContent = lit + " / " + PASSAGES.length + " Lanterns Lit";
  }

  let filterBook = "all";
  let filterTopic = "all";

  function renderExploreFilters() {
    const bf = document.getElementById("bookFilters");
    const tf = document.getElementById("topicFilters");
    bf.innerHTML = "";
    tf.innerHTML = "";

    function makeChip(label, active, onClick) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (active ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", function () { playClick(); onClick(); });
      return b;
    }

    bf.appendChild(makeChip("All Four Books", filterBook === "all", function () { filterBook = "all"; renderExplore(); }));
    BOOKS.forEach(function (bk) {
      bf.appendChild(makeChip(bk.short, filterBook === bk.id, function () { filterBook = bk.id; renderExplore(); }));
    });

    tf.appendChild(makeChip("All Topics", filterTopic === "all", function () { filterTopic = "all"; renderExplore(); }));
    TOPICS.forEach(function (tp) {
      tf.appendChild(makeChip(tp.name, filterTopic === tp.id, function () { filterTopic = tp.id; renderExplore(); }));
    });
  }

  function renderExplore() {
    renderExploreFilters();
    const grid = document.getElementById("lanternGrid");
    grid.innerHTML = "";
    const filtered = PASSAGES.filter(function (p) {
      return (filterBook === "all" || p.book === filterBook) && (filterTopic === "all" || p.topic === filterTopic);
    });

    if (filtered.length === 0) {
      grid.innerHTML = "<div class=\"passage-card\"><p class=\"p-meaning\">No passages match both filters together—try switching Standard Work or Doctrinal Topic to All.</p></div>";
      return;
    }

    filtered.forEach(function (p) {
      const bk = bookMap[p.book];
      const tp = topicMap[p.topic];
      const lit = isMastered(p.id);
      const card = document.createElement("article");
      card.className = "passage-card" + (lit ? " mastered" : "");

      const chunksHtml = p.easyChunks.map(function (c, idx) {
        return "<span class=\"chunk-pill c" + (idx % 3) + "\">" + c + "</span>";
      }).join(" ");

      card.innerHTML =
        "<div class=\"p-head\">" +
          "<span class=\"book-badge\" style=\"background:" + bk.color + "\">" + bk.short + "</span>" +
          "<span class=\"topic-badge\">" + tp.name + "</span>" +
          (lit ? "<span class=\"lit-badge\"><svg><use href=\"#i-lantern\"/></svg>Lit</span>" : "") +
        "</div>" +
        "<h3 class=\"p-ref\">" + p.ref + "</h3>" +
        "<div class=\"chunk-row\">" + chunksHtml + "</div>" +
        "<p class=\"p-meaning\">" + p.meaning + "</p>" +
        "<div class=\"p-actions\">" +
          "<button class=\"pill-btn small gold\" data-hear=\"" + p.id + "\" type=\"button\"><svg><use href=\"#i-speak\"/></svg><span>Listen</span></button>" +
          "<button class=\"pill-btn small ghost-dark\" data-build=\"" + p.id + "\" type=\"button\"><svg><use href=\"#i-scroll\"/></svg><span>Build Phrase</span></button>" +
        "</div>";

      card.querySelector("[data-hear]").addEventListener("click", function () {
        playClip(p.audio, p.ref + ". " + p.phrase + " " + p.meaning);
      });
      card.querySelector("[data-build]").addEventListener("click", function () {
        playClick();
        builderIdx = PASSAGES.findIndex(function (x) { return x.id === p.id; });
        showView("builder");
      });
      grid.appendChild(card);
    });
  }

  let builderIdx = 0;
  let builderDiff = "easy";
  let builderPlaced = [];
  let builderShuffled = [];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function populateBuilderSelect() {
    const sel = document.getElementById("builderSelect");
    if (sel.options.length === PASSAGES.length) {
      sel.selectedIndex = builderIdx;
      return;
    }
    sel.innerHTML = "";
    PASSAGES.forEach(function (p, idx) {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = (idx + 1) + ". " + p.ref + " (" + bookMap[p.book].badge + ")";
      sel.appendChild(opt);
    });
    sel.selectedIndex = builderIdx;
  }

  function renderBuilder() {
    populateBuilderSelect();
    const p = PASSAGES[builderIdx] || PASSAGES[0];
    const bk = bookMap[p.book];
    const tp = topicMap[p.topic];
    const chunks = builderDiff === "easy" ? p.easyChunks : p.hardChunks;

    builderPlaced = [];
    builderShuffled = shuffle(chunks.map(function (text, idx) { return { text: text, idx: idx }; }));
    if (builderShuffled.every(function (item, i) { return item.idx === i; }) && builderShuffled.length > 1) {
      const t = builderShuffled[0]; builderShuffled[0] = builderShuffled[1]; builderShuffled[1] = t;
    }

    const badge = document.getElementById("bBookBadge");
    badge.textContent = bk.short;
    badge.style.background = bk.color;
    document.getElementById("bTopicBadge").textContent = tp.name;
    document.getElementById("bRefHeading").textContent = builderDiff === "easy" ? p.ref : "Mystery Scripture Reference (Match after building!)";
    document.getElementById("bPrompt").textContent = builderDiff === "easy"
      ? "Tap the 3 phrase chunks in order to illuminate this scripture."
      : "Challenge: Assemble all phrase chunks in order, then match the scripture reference!";

    document.getElementById("bRefMatch").hidden = true;
    document.getElementById("bFeedback").hidden = true;
    document.getElementById("bNextBtn").hidden = true;

    paintBuilderTray(p, chunks);
  }

  function paintBuilderTray(p, chunks) {
    const tray = document.getElementById("bAssembled");
    const bank = document.getElementById("bTiles");

    if (builderPlaced.length === 0) {
      tray.innerHTML = "<span class=\"tray-placeholder\">Tap the first tile below to begin the scroll…</span>";
    } else {
      tray.innerHTML = builderPlaced.map(function (c) {
        return "<span class=\"placed-chunk\">" + c.text + "</span>";
      }).join("");
    }

    bank.innerHTML = "";
    const remaining = builderShuffled.filter(function (item) {
      return !builderPlaced.some(function (pl) { return pl.idx === item.idx; });
    });
    remaining.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chunk-tile";
      btn.textContent = item.text;
      btn.addEventListener("click", function () {
        const expectedIdx = builderPlaced.length;
        if (item.idx === expectedIdx) {
          playSnap(expectedIdx);
          builderPlaced.push(item);
          paintBuilderTray(p, chunks);
          if (builderPlaced.length === chunks.length) {
            onPhraseAssembled(p);
          }
        } else {
          playMiss();
          btn.classList.remove("wrong-shake");
          void btn.offsetWidth;
          btn.classList.add("wrong-shake");
        }
      });
      bank.appendChild(btn);
    });
  }

  function onPhraseAssembled(p) {
    if (builderDiff === "easy") {
      recordOutcome(p.id, true);
      playChord();
      const fb = document.getElementById("bFeedback");
      fb.className = "feedback-banner ok";
      fb.textContent = "Illuminated! " + p.ref + " — " + p.meaning;
      fb.hidden = false;
      document.getElementById("bNextBtn").hidden = false;
    } else {
      const box = document.getElementById("bRefMatch");
      const wrap = document.getElementById("bRefChoices");
      box.hidden = false;
      wrap.innerHTML = "";
      const distractors = shuffle(PASSAGES.filter(function (x) { return x.id !== p.id; })).slice(0, 3);
      const options = shuffle([p].concat(distractors));
      options.forEach(function (opt) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice-btn";
        b.textContent = opt.ref;
        b.addEventListener("click", function () {
          if (opt.id === p.id) {
            b.classList.add("correct");
            wrap.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            document.getElementById("bRefHeading").textContent = p.ref;
            recordOutcome(p.id, true);
            playChord();
            const fb = document.getElementById("bFeedback");
            fb.className = "feedback-banner ok";
            fb.textContent = "Challenge Mastered! " + p.ref + " — " + p.meaning;
            fb.hidden = false;
            document.getElementById("bNextBtn").hidden = false;
          } else {
            b.classList.add("wrong");
            b.disabled = true;
            recordOutcome(p.id, false);
            playMiss();
          }
        });
        wrap.appendChild(b);
      });
    }
  }

  let compassQueue = [];
  let compassIdx = 0;
  let compassScore = 0;
  let compassAnswered = false;

  function startCompassRound() {
    compassQueue = getDuePassages(5).map(function (p, i) {
      return { passage: p, mode: i % 3 === 0 ? "scenario" : i % 3 === 1 ? "phrase-ref" : "phrase-topic" };
    });
    compassIdx = 0;
    compassScore = 0;
    document.getElementById("compassCard").hidden = false;
    document.getElementById("compassSummary").hidden = true;
    renderCompassQuestion();
  }

  function renderCompassQuestion() {
    const item = compassQueue[compassIdx];
    const p = item.passage;
    compassAnswered = false;

    document.getElementById("cRoundBadge").textContent = "Interleaved Round · " + (compassIdx + 1) + " / " + compassQueue.length;
    document.getElementById("cScoreBadge").textContent = "Score: " + compassScore;
    document.getElementById("cFeedback").hidden = true;
    document.getElementById("cNextBtn").hidden = true;
    document.getElementById("cHearAnswerBtn").hidden = true;

    const kindEl = document.getElementById("cQuestionKind");
    const promptEl = document.getElementById("cPrompt");
    const hintEl = document.getElementById("cHint");
    const choicesEl = document.getElementById("cChoices");
    choicesEl.innerHTML = "";

    let options = [];
    if (item.mode === "scenario") {
      kindEl.textContent = "Real-Life Story · Match the Scripture";
      promptEl.textContent = p.scenario;
      hintEl.hidden = true;
      const others = shuffle(PASSAGES.filter(function (x) { return x.id !== p.id; })).slice(0, 3);
      options = shuffle([p].concat(others)).map(function (x) {
        return { correct: x.id === p.id, title: x.ref, sub: bookMap[x.book].short };
      });
    } else if (item.mode === "phrase-ref") {
      kindEl.textContent = "Key Scripture Phrase · Match the Reference";
      promptEl.textContent = "Which scripture teaches this verified key phrase?";
      hintEl.textContent = p.phrase;
      hintEl.hidden = false;
      const others = shuffle(PASSAGES.filter(function (x) { return x.id !== p.id; })).slice(0, 3);
      options = shuffle([p].concat(others)).map(function (x) {
        return { correct: x.id === p.id, title: x.ref, sub: bookMap[x.book].short };
      });
    } else {
      kindEl.textContent = "Doctrinal Topic · Connect the Truth";
      promptEl.textContent = "Which Doctrinal Topic does " + p.ref + " teach most clearly?";
      hintEl.textContent = p.phrase;
      hintEl.hidden = false;
      const rightTopic = topicMap[p.topic];
      const others = shuffle(TOPICS.filter(function (t) { return t.id !== p.topic; })).slice(0, 3);
      options = shuffle([rightTopic].concat(others)).map(function (t) {
        return { correct: t.id === p.topic, title: t.name, sub: "" };
      });
    }

    options.forEach(function (opt) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.innerHTML = opt.title + (opt.sub ? "<span class=\"choice-sub\">" + opt.sub + "</span>" : "");
      b.addEventListener("click", function () {
        if (compassAnswered) return;
        compassAnswered = true;
        choicesEl.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        const fb = document.getElementById("cFeedback");
        if (opt.correct) {
          b.classList.add("correct");
          compassScore += 1;
          recordOutcome(p.id, true);
          playSnap(compassIdx + 1);
          fb.className = "feedback-banner ok";
          fb.textContent = "Yes! " + p.ref + " (" + topicMap[p.topic].name + ") — " + p.meaning;
        } else {
          b.classList.add("wrong");
          choicesEl.querySelectorAll("button").forEach(function (btn, idx) {
            if (options[idx].correct) btn.classList.add("correct");
          });
          recordOutcome(p.id, false);
          playMiss();
          fb.className = "feedback-banner try";
          fb.textContent = "Good try! The answer is " + p.ref + " (" + topicMap[p.topic].name + ") — " + p.meaning + " We will bring this one back soon.";
        }
        document.getElementById("cScoreBadge").textContent = "Score: " + compassScore;
        fb.hidden = false;
        const hearBtn = document.getElementById("cHearAnswerBtn");
        hearBtn.hidden = false;
        hearBtn.onclick = function () { playClip(p.audio, p.ref + ". " + p.phrase + " " + p.meaning); };
        const nextBtn = document.getElementById("cNextBtn");
        nextBtn.textContent = compassIdx + 1 < compassQueue.length ? "Next Question →" : "See Round Results →";
        nextBtn.hidden = false;
      });
      choicesEl.appendChild(b);
    });
  }

  function showCompassSummary() {
    document.getElementById("compassCard").hidden = true;
    document.getElementById("compassSummary").hidden = false;
    document.getElementById("cSumTitle").textContent = "You scored " + compassScore + " out of " + compassQueue.length + "!";
    document.getElementById("cSumDesc").textContent = compassScore === compassQueue.length
      ? "Every lantern shone bright across all four books of scripture!"
      : "Wonderful practice! Any passages you missed are queued to return first in your next Smart Practice round.";
    playChord();
    playClip("audio/18_cheer.mp3", "Wonderful work! Your scripture lanterns are glowing bright.");
  }

  function renderLibrary() {
    const lit = countMastered();
    document.getElementById("libHeadline").textContent = lit + " of " + PASSAGES.length + " Scripture Lanterns Lit";

    const bookList = document.getElementById("bookProgressList");
    bookList.innerHTML = "";
    BOOKS.forEach(function (bk) {
      const items = PASSAGES.filter(function (p) { return p.book === bk.id; });
      const done = items.filter(function (p) { return isMastered(p.id); }).length;
      const pct = Math.round((done / items.length) * 100);
      bookList.innerHTML +=
        "<div class=\"prog-row\">" +
          "<div class=\"prog-top\"><span>" + bk.name + "</span><span>" + done + " / " + items.length + "</span></div>" +
          "<div class=\"prog-track\"><div class=\"prog-fill\" style=\"width:" + pct + "%;background:" + bk.color + "\"></div></div>" +
        "</div>";
    });

    const topicList = document.getElementById("topicProgressList");
    topicList.innerHTML = "";
    TOPICS.forEach(function (tp) {
      const items = PASSAGES.filter(function (p) { return p.topic === tp.id; });
      const done = items.filter(function (p) { return isMastered(p.id); }).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      topicList.innerHTML +=
        "<div class=\"prog-row\">" +
          "<div class=\"prog-top\"><span>" + tp.name + "</span><span>" + done + " / " + items.length + "</span></div>" +
          "<div class=\"prog-track\"><div class=\"prog-fill\" style=\"width:" + pct + "%\"></div></div>" +
        "</div>";
    });

    const shelf = document.getElementById("shelfGrid");
    shelf.innerHTML = "";
    PASSAGES.forEach(function (p, idx) {
      const litItem = isMastered(p.id);
      const s = getStats(p.id);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "shelf-item" + (litItem ? " lit" : "");
      b.innerHTML =
        "<span class=\"book-badge\" style=\"background:" + bookMap[p.book].color + ";align-self:flex-start\">" + bookMap[p.book].badge + "</span>" +
        "<span class=\"shelf-ref\">" + p.ref + "</span>" +
        "<span class=\"shelf-status\">" + (litItem ? "Lit · Streak " + s.streak : s.attempts ? "Needs Review" : "Unlit") + "</span>";
      b.addEventListener("click", function () {
        playClick();
        builderIdx = idx;
        showView("builder");
      });
      shelf.appendChild(b);
    });
  }

  function init() {
    initLightCanvas();
    updateHomeMastery();
    updateSoundUI();

    document.querySelectorAll("[data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () { playClick(); showView(btn.dataset.open); });
    });
    document.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () { playClick(); showView(btn.dataset.nav); });
    });
    document.getElementById("coverBtn").addEventListener("click", function () { playClick(); showView("home"); });
    document.getElementById("soundBtn").addEventListener("click", toggleMute);
    document.getElementById("homeSoundBtn").addEventListener("click", toggleMute);
    document.getElementById("welcomeAudioBtn").addEventListener("click", function () {
      playClip("audio/00_welcome.mp3", "Welcome to Doctrinal Mastery Explorer! Open the four books of scripture, light your lanterns, and practice true words from Heavenly Father and Jesus Christ.");
    });

    document.querySelectorAll("[data-diff]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        playClick();
        builderDiff = btn.dataset.diff;
        document.querySelectorAll("[data-diff]").forEach(function (x) { x.classList.toggle("active", x === btn); });
        renderBuilder();
      });
    });
    document.getElementById("builderSelect").addEventListener("change", function (e) {
      playClick();
      builderIdx = Number(e.target.value) || 0;
      renderBuilder();
    });
    document.getElementById("builderHearBtn").addEventListener("click", function () {
      const p = PASSAGES[builderIdx] || PASSAGES[0];
      playClip(p.audio, p.ref + ". " + p.phrase + " " + p.meaning);
    });
    document.getElementById("builderResetBtn").addEventListener("click", function () { playClick(); renderBuilder(); });
    document.getElementById("bNextBtn").addEventListener("click", function () {
      playClick();
      builderIdx = (builderIdx + 1) % PASSAGES.length;
      renderBuilder();
    });

    document.getElementById("cIntroAudioBtn").addEventListener("click", function () {
      playClip("audio/17_interleave_intro.mp3", "Welcome to the Doctrine Compass! Read the clue or real-life story from across all four books of scripture, and pick the matching scripture or gospel truth.");
    });
    document.getElementById("cNewRoundBtn").addEventListener("click", function () { playClick(); startCompassRound(); });
    document.getElementById("cNextBtn").addEventListener("click", function () {
      playClick();
      if (compassIdx + 1 < compassQueue.length) {
        compassIdx += 1;
        renderCompassQuestion();
      } else {
        showCompassSummary();
      }
    });
    document.getElementById("cPlayAgainBtn").addEventListener("click", function () { playClick(); startCompassRound(); });
    document.getElementById("cGoLibraryBtn").addEventListener("click", function () { playClick(); showView("progress"); });

    document.getElementById("smartPracticeBtn").addEventListener("click", function () { playClick(); showView("interleave"); });
    document.getElementById("resetProgressBtn").addEventListener("click", function () {
      playClick();
      progress = {};
      saveProgress();
      updateHomeMastery();
      renderLibrary();
    });
  }

  init();
})();
