/* Poetry & Rhyme Builder — Main Application Controller
 * Stewart Homeschooling Resources
 */
(function () {
  "use strict";

  const DATA = window.POETRY_DATA;
  const AUDIO = window.POETRY_AUDIO;
  const STORAGE_KEY = "shs_poetry_rhyme_builder_v1";

  const state = {
    view: "home",
    modeId: "rhyme",
    roundIdx: 0,
    solved: false,
    mastered: loadMastered(),
    stanzaPlaced: [null, null, null, null],
    beatTimerIds: []
  };

  // DOM refs
  const views = {
    home: document.getElementById("v-home"),
    play: document.getElementById("v-play"),
    keepsake: document.getElementById("v-keepsake")
  };
  const modeGrid = document.getElementById("modeGrid");
  const homeKeepsakeCount = document.getElementById("homeKeepsakeCount");
  const playModeTitle = document.getElementById("playModeTitle");
  const playProgressStars = document.getElementById("playProgressStars");
  const poemPlateImg = document.getElementById("poemPlateImg");
  const poemSchemeTag = document.getElementById("poemSchemeTag");
  const poemRoundTag = document.getElementById("poemRoundTag");
  const poemTitle = document.getElementById("poemTitle");
  const poemAuthor = document.getElementById("poemAuthor");
  const poetNote = document.getElementById("poetNote");
  const promptBanner = document.getElementById("promptBanner");
  const poemWorkspace = document.getElementById("poemWorkspace");
  const feedbackBar = document.getElementById("feedbackBar");
  const spreadFooter = document.getElementById("spreadFooter");
  const storybookSpread = document.getElementById("storybookSpread");
  const readStanzaBtn = document.getElementById("readStanzaBtn");
  const welcomeSpeakBtn = document.getElementById("welcomeSpeakBtn");
  const keepsakeSummary = document.getElementById("keepsakeSummary");
  const ribbonShelf = document.getElementById("ribbonShelf");
  const keepsakeGrid = document.getElementById("keepsakeGrid");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const resetConfirm = document.getElementById("resetConfirm");

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveMastered() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.mastered));
    } catch (_) {}
  }

  function masteredCountForMode(modeId) {
    const rounds = DATA.ALL_ROUNDS[modeId] || [];
    return rounds.filter(function (r) { return !!state.mastered[r.id]; }).length;
  }

  function totalMastered() {
    return DATA.FLAT_ROUNDS.filter(function (r) { return !!state.mastered[r.id]; }).length;
  }

  function clearBeatTimers() {
    state.beatTimerIds.forEach(function (id) { clearTimeout(id); });
    state.beatTimerIds = [];
    document.querySelectorAll(".beat-dot.pulse").forEach(function (el) {
      el.classList.remove("pulse");
    });
  }

  function showView(name) {
    clearBeatTimers();
    AUDIO.stopSpeech();
    state.view = name;
    Object.keys(views).forEach(function (k) {
      views[k].classList.toggle("on", k === name);
    });
    window.scrollTo(0, 0);
    if (name === "home") renderHome();
    if (name === "keepsake") renderKeepsake();
  }

  // ==================== HOME PARLOR ====================
  function renderHome() {
    const total = totalMastered();
    homeKeepsakeCount.textContent = total + "/" + DATA.FLAT_ROUNDS.length;
    modeGrid.innerHTML = "";

    DATA.MODES.forEach(function (m) {
      const count = masteredCountForMode(m.id);
      const rounds = DATA.ALL_ROUNDS[m.id];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mode-card";
      card.dataset.mode = m.id;

      let starsHtml = "";
      for (let i = 0; i < rounds.length; i++) {
        const earned = !!state.mastered[rounds[i].id];
        starsHtml += '<span class="star' + (earned ? " earned" : "") + '"><svg><use href="#ico-star"/></svg></span>';
      }

      card.innerHTML =
        '<div class="mode-card-art">' +
          '<img src="' + m.img + '" alt="">' +
          '<span class="mode-ribbon-tag ' + m.ribbonColor + '">' + m.ribbon + "</span>" +
        "</div>" +
        '<div class="mode-card-body">' +
          '<div class="mode-card-head">' +
            "<h2>" + m.title + "</h2>" +
            '<div class="mode-stars" aria-label="' + count + " of " + rounds.length + ' stars">' + starsHtml + "</div>" +
          "</div>" +
          "<p>" + m.tagline + "</p>" +
          '<span class="mode-card-cta">' +
            (count === rounds.length ? "Replay Poems" : (count > 0 ? "Continue (" + count + "/" + rounds.length + ")" : "Open Chapter")) +
            ' <svg class="ico"><use href="#ico-arrow"/></svg>' +
          "</span>" +
        "</div>";

      card.addEventListener("click", function () {
        AUDIO.playPageTurn();
        startMode(m.id);
      });
      modeGrid.appendChild(card);
    });
  }

  // ==================== START MODE & RENDER ROUND ====================
  function startMode(modeId) {
    state.modeId = modeId;
    const rounds = DATA.ALL_ROUNDS[modeId];
    // Start on first unmastered poem if any, else 0
    const firstUnmastered = rounds.findIndex(function (r) { return !state.mastered[r.id]; });
    state.roundIdx = firstUnmastered >= 0 ? firstUnmastered : 0;
    showView("play");
    renderRound();
    const modeObj = DATA.MODES.find(function (m) { return m.id === modeId; });
    if (modeObj) {
      AUDIO.playClip(modeObj.introClip, modeObj.introText);
    }
  }

  function currentRound() {
    return DATA.ALL_ROUNDS[state.modeId][state.roundIdx];
  }

  function renderProgressStars() {
    const rounds = DATA.ALL_ROUNDS[state.modeId];
    playProgressStars.innerHTML = "";
    rounds.forEach(function (r, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prog-star" +
        (idx === state.roundIdx ? " current" : "") +
        (state.mastered[r.id] ? " done" : "");
      btn.setAttribute("aria-label", "Poem " + (idx + 1) + ": " + r.title);
      btn.innerHTML = '<svg><use href="#ico-star"/></svg>';
      btn.addEventListener("click", function () {
        if (idx === state.roundIdx) return;
        AUDIO.playPageTurn();
        state.roundIdx = idx;
        renderRound();
      });
      playProgressStars.appendChild(btn);
    });
  }

  function renderRound() {
    clearBeatTimers();
    const modeObj = DATA.MODES.find(function (m) { return m.id === state.modeId; });
    const round = currentRound();
    const rounds = DATA.ALL_ROUNDS[state.modeId];

    state.solved = false;
    state.stanzaPlaced = [null, null, null, null];

    // Retrigger subtle page entrance animation
    storybookSpread.style.animation = "none";
    void storybookSpread.offsetWidth;
    storybookSpread.style.animation = "";

    playModeTitle.textContent = modeObj ? modeObj.title : "";
    renderProgressStars();

    poemPlateImg.src = round.img;
    poemPlateImg.alt = round.title + " storybook illustration";
    poemSchemeTag.textContent = "Rhyme: " + round.scheme;
    poemRoundTag.textContent = "Poem " + (state.roundIdx + 1) + " of " + rounds.length;
    poemTitle.textContent = round.title;
    poemAuthor.textContent = round.author;

    poetNote.textContent = round.note;
    poetNote.classList.add("hidden");

    promptBanner.textContent = round.prompt;
    feedbackBar.textContent = "";
    feedbackBar.className = "feedback-bar";
    poemWorkspace.innerHTML = "";

    if (state.modeId === "rhyme") {
      renderRhymeWeaver(round);
    } else if (state.modeId === "stanza") {
      renderStanzaBuilder(round);
    } else {
      renderWordPainter(round);
    }

    renderSpreadFooter();
  }

  // ---- MODE 1: RHYME WEAVER ----
  function renderRhymeWeaver(round) {
    const card = document.createElement("div");
    card.className = "stanza-card";

    round.lines.forEach(function (ln, lineIdx) {
      const row = document.createElement("div");
      row.className = "poem-line-row";

      const head = document.createElement("div");
      head.className = "poem-line-head";

      const tag = document.createElement("span");
      tag.className = "rhyme-pill " + ln.rhymeTag;
      tag.textContent = ln.rhymeTag;
      head.appendChild(tag);

      const textSpan = document.createElement("span");
      textSpan.className = "poem-line-text";
      if (ln.highlight) {
        textSpan.innerHTML = escapeHtml(ln.text) + '<span class="rhyme-hl">' + escapeHtml(ln.highlight) + "</span>" + escapeHtml(ln.after || "");
      } else if (ln.blank) {
        textSpan.innerHTML = escapeHtml(ln.text) + '<span class="word-blank" id="activeBlank">?</span>' + escapeHtml(ln.after || "");
      } else {
        textSpan.textContent = ln.text;
      }
      head.appendChild(textSpan);
      row.appendChild(head);

      // Syllable / meter beat dots underneath each line
      const strip = document.createElement("div");
      strip.className = "beat-strip";
      strip.setAttribute("aria-hidden", "true");
      ln.beats.forEach(function (b, bIdx) {
        const dot = document.createElement("span");
        dot.className = "beat-dot " + (b ? "strong" : "weak");
        dot.dataset.line = String(lineIdx);
        dot.dataset.beat = String(bIdx);
        strip.appendChild(dot);
      });
      row.appendChild(strip);

      card.appendChild(row);
    });

    const beatBar = document.createElement("div");
    beatBar.className = "beat-controls";
    beatBar.innerHTML =
      '<span class="beat-legend"><span class="beat-dot strong" style="display:inline-block"></span> strong beat &middot; <span class="beat-dot weak" style="display:inline-block"></span> soft beat</span>';
    const beatBtn = document.createElement("button");
    beatBtn.type = "button";
    beatBtn.className = "beat-btn";
    beatBtn.innerHTML = '<svg class="ico"><use href="#ico-music"/></svg><span>Tap the Rhythm</span>';
    beatBtn.addEventListener("click", function () {
      playMeterPulse(round);
    });
    beatBar.appendChild(beatBtn);

    const grid = document.createElement("div");
    grid.className = "tile-grid";

    const shuffled = deterministicShuffle(round.choices, round.id);
    shuffled.forEach(function (word) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-tile";
      btn.textContent = word;
      btn.addEventListener("click", function () {
        if (state.solved) return;
        AUDIO.playTap();
        if (word === round.answer) {
          btn.classList.add("correct");
          const blank = document.getElementById("activeBlank");
          if (blank) {
            blank.textContent = word;
            blank.classList.add("filled");
          }
          grid.querySelectorAll(".word-tile").forEach(function (t) { t.disabled = true; });
          onRoundSolved(round, "Lovely rhyme! Listen to the complete stanza sing.");
        } else {
          btn.classList.remove("wrong");
          void btn.offsetWidth;
          btn.classList.add("wrong");
          AUDIO.playNudge();
          feedbackBar.textContent = "Almost! Say the line aloud and listen for the matching ending sound.";
          feedbackBar.className = "feedback-bar try";
          AUDIO.playClip("19_try_again", "Almost! Say the lines aloud and listen closely to the ending sound.");
        }
      });
      grid.appendChild(btn);
    });

    poemWorkspace.appendChild(card);
    poemWorkspace.appendChild(beatBar);
    poemWorkspace.appendChild(grid);
  }

  function playMeterPulse(round) {
    clearBeatTimers();
    let delay = 0;
    round.lines.forEach(function (ln, lIdx) {
      ln.beats.forEach(function (b, bIdx) {
        const tId = setTimeout(function () {
          const dot = poemWorkspace.querySelector('.beat-dot[data-line="' + lIdx + '"][data-beat="' + bIdx + '"]');
          if (dot) {
            dot.classList.add("pulse");
            setTimeout(function () { dot.classList.remove("pulse"); }, 210);
          }
          AUDIO.playBeatTick(!!b);
        }, delay);
        state.beatTimerIds.push(tId);
        delay += b ? 250 : 185;
      });
      delay += 260;
    });
  }

  // ---- MODE 2: STANZA BUILDER ----
  function renderStanzaBuilder(round) {
    const slotsWrap = document.createElement("div");
    slotsWrap.className = "stanza-slots";
    slotsWrap.id = "stanzaSlots";

    const bankLabel = document.createElement("div");
    bankLabel.className = "bank-label";
    bankLabel.textContent = "Tap each poetic line in order (tap a placed line to move it back):";

    const bankWrap = document.createElement("div");
    bankWrap.className = "stanza-bank";
    bankWrap.id = "stanzaBank";

    poemWorkspace.appendChild(slotsWrap);
    poemWorkspace.appendChild(bankLabel);
    poemWorkspace.appendChild(bankWrap);

    redrawStanzaBuilder(round);
  }

  function redrawStanzaBuilder(round, wrongIndices) {
    const slotsWrap = document.getElementById("stanzaSlots");
    const bankWrap = document.getElementById("stanzaBank");
    if (!slotsWrap || !bankWrap) return;
    slotsWrap.innerHTML = "";
    bankWrap.innerHTML = "";

    const wrongSet = new Set(wrongIndices || []);

    round.lines.forEach(function (expectedLine, slotIdx) {
      const placedLine = state.stanzaPlaced[slotIdx];
      const slotBtn = document.createElement("button");
      slotBtn.type = "button";
      slotBtn.className = "stanza-slot" +
        (placedLine ? " filled" : "") +
        (state.solved ? " correct" : "") +
        (wrongSet.has(slotIdx) ? " wrong" : "");

      const pill = document.createElement("span");
      pill.className = "rhyme-pill " + expectedLine.tag;
      pill.textContent = expectedLine.tag;
      slotBtn.appendChild(pill);

      const span = document.createElement("span");
      if (placedLine) {
        span.className = "slot-line-text";
        span.textContent = placedLine.text;
      } else {
        span.className = "slot-placeholder";
        span.textContent = "Line " + (slotIdx + 1) + " — tap a verse below…";
      }
      slotBtn.appendChild(span);

      slotBtn.addEventListener("click", function () {
        if (state.solved || !placedLine) return;
        AUDIO.playTap();
        state.stanzaPlaced[slotIdx] = null;
        feedbackBar.textContent = "";
        feedbackBar.className = "feedback-bar";
        redrawStanzaBuilder(round);
      });

      slotsWrap.appendChild(slotBtn);
    });

    const placedIds = new Set(state.stanzaPlaced.filter(Boolean).map(function (l) { return l.id; }));
    const orderedBank = round.shuffleOrder.map(function (i) { return round.lines[i]; });

    orderedBank.forEach(function (ln) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank-line-btn";
      btn.disabled = state.solved || placedIds.has(ln.id);

      const pill = document.createElement("span");
      pill.className = "rhyme-pill " + ln.tag;
      pill.textContent = ln.tag;
      btn.appendChild(pill);

      const txt = document.createElement("span");
      txt.textContent = ln.text;
      btn.appendChild(txt);

      btn.addEventListener("click", function () {
        if (state.solved) return;
        const openIdx = state.stanzaPlaced.indexOf(null);
        if (openIdx === -1) return;
        AUDIO.playTap();
        state.stanzaPlaced[openIdx] = ln;
        redrawStanzaBuilder(round);

        // Auto-check once all 4 slots are filled
        if (state.stanzaPlaced.every(Boolean)) {
          checkStanzaOrder(round);
        }
      });

      bankWrap.appendChild(btn);
    });
  }

  function checkStanzaOrder(round) {
    const wrong = [];
    round.lines.forEach(function (expected, i) {
      if (!state.stanzaPlaced[i] || state.stanzaPlaced[i].id !== expected.id) {
        wrong.push(i);
      }
    });
    if (wrong.length === 0) {
      onRoundSolved(round, "Beautifully arranged! Listen to your finished stanza.");
      redrawStanzaBuilder(round);
    } else {
      AUDIO.playNudge();
      feedbackBar.textContent = "Almost there! Tap any pink-highlighted line to swap it into the right spot.";
      feedbackBar.className = "feedback-bar try";
      redrawStanzaBuilder(round, wrong);
      AUDIO.playClip("19_try_again", "Almost! Say the lines aloud and listen closely to the ending sound.");
    }
  }

  // ---- MODE 3: WORD PAINTER ----
  function renderWordPainter(round) {
    const card = document.createElement("div");
    card.className = "stanza-card";

    round.lines.forEach(function (ln) {
      const row = document.createElement("div");
      row.className = "poem-line-row";
      const textSpan = document.createElement("span");
      textSpan.className = "poem-line-text";
      if (ln.blank) {
        textSpan.innerHTML = escapeHtml(ln.text) + '<span class="word-blank" id="activeBlank">?</span>' + escapeHtml(ln.after || "");
      } else if (ln.highlight) {
        textSpan.innerHTML = escapeHtml(ln.text) + '<span class="rhyme-hl">' + escapeHtml(ln.highlight) + "</span>" + escapeHtml(ln.after || "");
      } else {
        textSpan.textContent = ln.text;
      }
      row.appendChild(textSpan);
      card.appendChild(row);
    });

    const grid = document.createElement("div");
    grid.className = "tile-grid";

    const shuffled = deterministicShuffle(round.choices, round.id);
    shuffled.forEach(function (choice) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-tile";
      btn.textContent = choice.word;
      btn.addEventListener("click", function () {
        if (state.solved) return;
        AUDIO.playTap();
        if (choice.word === round.answer) {
          btn.classList.add("correct");
          const blank = document.getElementById("activeBlank");
          if (blank) {
            blank.textContent = choice.word;
            blank.classList.add("filled");
          }
          grid.querySelectorAll(".word-tile").forEach(function (t) { t.disabled = true; });
          onRoundSolved(round, choice.hint);
        } else {
          btn.classList.remove("wrong");
          void btn.offsetWidth;
          btn.classList.add("wrong");
          AUDIO.playNudge();
          feedbackBar.textContent = choice.hint;
          feedbackBar.className = "feedback-bar try";
        }
      });
      grid.appendChild(btn);
    });

    poemWorkspace.appendChild(card);
    poemWorkspace.appendChild(grid);
  }

  // ---- SOLVE HANDLER ----
  function onRoundSolved(round, message) {
    state.solved = true;
    state.mastered[round.id] = true;
    saveMastered();

    AUDIO.playChime();
    feedbackBar.textContent = message;
    feedbackBar.className = "feedback-bar good";
    poetNote.classList.remove("hidden");

    renderProgressStars();
    renderSpreadFooter();

    // Play Clara reading the complete stanza aloud after the harp chime
    setTimeout(function () {
      if (state.view === "play" && currentRound().id === round.id) {
        AUDIO.playClip(round.clip, round.fullText);
      }
    }, 520);
  }

  function renderSpreadFooter() {
    const round = currentRound();
    const rounds = DATA.ALL_ROUNDS[state.modeId];
    const isLast = state.roundIdx >= rounds.length - 1;

    spreadFooter.innerHTML = "";

    const listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "secondary-btn";
    listenBtn.innerHTML = '<svg class="ico"><use href="#ico-speak"/></svg><span>Read Stanza Aloud</span>';
    listenBtn.addEventListener("click", function () {
      AUDIO.playClip(round.clip, round.fullText);
    });
    spreadFooter.appendChild(listenBtn);

    if (state.solved) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "gilded-btn";
      if (!isLast) {
        nextBtn.innerHTML = '<span>Next Poem</span><svg class="ico"><use href="#ico-arrow"/></svg>';
        nextBtn.addEventListener("click", function () {
          AUDIO.playPageTurn();
          state.roundIdx += 1;
          renderRound();
        });
      } else {
        nextBtn.innerHTML = '<svg class="ico"><use href="#ico-book"/></svg><span>Open My Poetry Keepsake</span>';
        nextBtn.addEventListener("click", function () {
          AUDIO.playFanfare();
          showView("keepsake");
          AUDIO.playClip("20_keepsake", "Splendid work, young poet! You have filled your Poetry Keepsake with classic verses to treasure.");
        });
      }
      spreadFooter.appendChild(nextBtn);
    }
  }

  // ==================== MY POETRY KEEPSAKE ====================
  function renderKeepsake() {
    const total = totalMastered();
    const max = DATA.FLAT_ROUNDS.length;
    keepsakeSummary.textContent = total + " of " + max + " Classic Poems Mastered";

    ribbonShelf.innerHTML = "";
    DATA.MODES.forEach(function (m) {
      const count = masteredCountForMode(m.id);
      const needed = DATA.ALL_ROUNDS[m.id].length;
      const unlocked = count >= needed;
      const el = document.createElement("div");
      el.className = "earned-ribbon " + m.ribbonColor + (unlocked ? " unlocked" : "");
      el.innerHTML =
        '<svg class="ico"><use href="#ico-' + (unlocked ? "check" : "star") + '"/></svg>' +
        "<span>" + m.ribbon + ": " + count + "/" + needed + "</span>";
      ribbonShelf.appendChild(el);
    });

    keepsakeGrid.innerHTML = "";
    DATA.FLAT_ROUNDS.forEach(function (r) {
      const unlocked = !!state.mastered[r.id];
      const card = document.createElement("article");
      card.className = "keepsake-card" + (unlocked ? "" : " locked");

      card.innerHTML =
        '<div class="keepsake-card-art">' +
          '<img src="' + r.img + '" alt="">' +
          (unlocked ? "" : '<div class="wax-seal">Unopened Verse</div>') +
        "</div>" +
        '<div class="keepsake-card-body">' +
          "<h3>" + escapeHtml(r.title) + "</h3>" +
          '<div class="keepsake-author">' + escapeHtml(r.author) + "</div>" +
          '<p class="keepsake-excerpt">' + (unlocked ? escapeHtml(r.fullText) : "Complete this poem in " + modeTitleOf(r.mode) + " to illuminate this page.") + "</p>" +
        "</div>";

      const body = card.querySelector(".keepsake-card-body");
      if (unlocked) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "keepsake-listen-btn";
        btn.innerHTML = '<svg class="ico"><use href="#ico-speak"/></svg><span>Listen to Poem</span>';
        btn.addEventListener("click", function () {
          AUDIO.playClip(r.clip, r.fullText);
        });
        body.appendChild(btn);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "keepsake-listen-btn";
        btn.innerHTML = '<svg class="ico"><use href="#ico-quill"/></svg><span>Weave This Poem</span>';
        btn.addEventListener("click", function () {
          AUDIO.playPageTurn();
          state.modeId = r.mode;
          state.roundIdx = DATA.ALL_ROUNDS[r.mode].findIndex(function (x) { return x.id === r.id; });
          showView("play");
          renderRound();
        });
        body.appendChild(btn);
      }

      keepsakeGrid.appendChild(card);
    });
  }

  function modeTitleOf(id) {
    const m = DATA.MODES.find(function (x) { return x.id === id; });
    return m ? m.title : "the Parlor";
  }

  // ==================== UTILITIES ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function deterministicShuffle(arr, seedStr) {
    const copy = arr.slice();
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    for (let i = copy.length - 1; i > 0; i--) {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      const j = Math.abs(h) % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // ==================== AMBIENT FIREFLIES / PETALS CANVAS ====================
  function initAmbientCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = canvas.getContext("2d");
    if (!c) return;

    let w = 0, h = 0;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    for (let i = 0; i < 24; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.4 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.14 - Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.018
      });
    }

    function tick() {
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += p.vy;
        p.phase += p.speed;
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        const alpha = 0.22 + 0.36 * (0.5 + 0.5 * Math.sin(p.phase));
        c.beginPath();
        c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        c.fillStyle = "rgba(255, 224, 146, " + alpha.toFixed(3) + ")";
        c.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ==================== WIRE CONTROLS ====================
  function syncMuteIcons() {
    const m = AUDIO.isMuted();
    document.querySelectorAll("[data-mute-btn]").forEach(function (btn) {
      btn.classList.toggle("muted", m);
      btn.setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
      btn.innerHTML = '<svg class="ico"><use href="#ico-' + (m ? "mute" : "speak") + '"/></svg>';
    });
  }

  document.querySelectorAll("[data-mute-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      AUDIO.toggleMute();
      syncMuteIcons();
    });
  });

  AUDIO.setSpeakStateHandler(function (speaking) {
    welcomeSpeakBtn.classList.toggle("speaking-pulse", speaking && state.view === "home");
    readStanzaBtn.classList.toggle("speaking-pulse", speaking && state.view === "play");
  });

  welcomeSpeakBtn.addEventListener("click", function () {
    AUDIO.playClip(
      "01_welcome",
      "Welcome to the Poetry Parlor! Choose a ribbon to weave rhymes, build stanzas, or paint with vivid words."
    );
  });

  readStanzaBtn.addEventListener("click", function () {
    const r = currentRound();
    if (r) AUDIO.playClip(r.clip, r.fullText);
  });

  document.getElementById("playBackBtn").addEventListener("click", function () {
    AUDIO.playPageTurn();
    showView("home");
  });

  document.getElementById("homeKeepsakeBtn").addEventListener("click", function () {
    AUDIO.playPageTurn();
    showView("keepsake");
  });

  document.getElementById("keepsakeBackBtn").addEventListener("click", function () {
    AUDIO.playPageTurn();
    showView("home");
  });

  document.getElementById("keepsakeCelebrateBtn").addEventListener("click", function () {
    AUDIO.playFanfare();
    AUDIO.playClip(
      "20_keepsake",
      "Splendid work, young poet! You have filled your Poetry Keepsake with classic verses to treasure."
    );
  });

  resetProgressBtn.addEventListener("click", function () {
    resetProgressBtn.classList.add("hidden");
    resetConfirm.classList.remove("hidden");
  });
  document.getElementById("resetNoBtn").addEventListener("click", function () {
    resetConfirm.classList.add("hidden");
    resetProgressBtn.classList.remove("hidden");
  });
  document.getElementById("resetYesBtn").addEventListener("click", function () {
    state.mastered = {};
    saveMastered();
    resetConfirm.classList.add("hidden");
    resetProgressBtn.classList.remove("hidden");
    renderKeepsake();
  });

  // Boot
  syncMuteIcons();
  renderHome();
  initAmbientCanvas();
})();
