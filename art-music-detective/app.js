/* Art & Music — self-serve leveled recognition
   Stewart Homeschooling Resources
   No profiles, no saved scores, no locked levels. */
(function () {
  "use strict";

  const DATA = window.AMD_DATA;
  const stage = document.getElementById("amd-stage");
  const scene = document.getElementById("amd-scene");
  const stopBtn = document.getElementById("amd-stop");
  const speakBtn = document.getElementById("amd-speak");
  const foot = document.querySelector(".foot");
  const LEVEL_ICONS = {
    easy: "img/icon-easy.webp",
    medium: "img/icon-medium.webp",
    hard: "img/icon-hard.webp",
    expert: "img/icon-expert.webp"
  };

  const state = {
    screen: "home",
    mode: null,
    level: null,
    introIndex: 0,
    questions: [],
    qIndex: 0,
    picked: null,
    pickedPeriod: null,
    quizStep: "maker",
    answered: false,
    clueOpen: false,
    audio: null,
    available: new Set(),
    sessionIds: [],
    lastSubset: {}
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function makers() {
    return state.mode === "music" ? DATA.composers : DATA.artists;
  }

  function makerById(id) {
    return makers().find((m) => m.id === id);
  }

  function levelInfo() {
    return DATA.levels.find((l) => l.id === state.level);
  }

  function sessionIds() {
    return state.sessionIds;
  }

  function subsetKey(ids) {
    return ids.slice().sort().join(",");
  }

  function pickFrom(list, count) {
    return shuffle(list).slice(0, count);
  }

  function pickVaried(bank, count, requireDifferent) {
    const chosen = [];
    const usedPeriods = {};
    const pool = shuffle(bank);
    pool.forEach(function (maker) {
      if (chosen.length >= count) return;
      if (!usedPeriods[maker.period]) {
        chosen.push(maker);
        usedPeriods[maker.period] = true;
      }
    });
    if (chosen.length < count) {
      shuffle(bank).forEach(function (maker) {
        if (chosen.length >= count) return;
        if (!chosen.some(function (c) { return c.id === maker.id; })) chosen.push(maker);
      });
    }
    if (requireDifferent && chosen.length >= 2 && chosen[0].period === chosen[1].period) {
      const other = shuffle(bank).find(function (maker) { return maker.period !== chosen[0].period; });
      if (other) chosen[1] = other;
    }
    return chosen.slice(0, count);
  }

  function drawSessionIds() {
    const info = levelInfo();
    const bank = makers();
    const key = state.mode + ":" + state.level;
    const last = state.lastSubset[key] || "";
    let picked = [];
    for (let attempt = 0; attempt < 24; attempt++) {
      if (state.level === "easy") picked = pickVaried(bank, info.count, true);
      else picked = pickVaried(bank, info.count, false);
      if (subsetKey(picked.map(function (m) { return m.id; })) !== last) break;
    }
    const ids = picked.map(function (m) { return m.id; });
    state.lastSubset[key] = subsetKey(ids);
    return ids;
  }

  function sessionMakers() {
    return sessionIds().map(makerById);
  }

  function setScene(kind) {
    const src = kind === "art" ? "img/scene-art.webp" : kind === "music" ? "img/scene-music.webp" : "img/scene-welcome.webp";
    scene.src = src;
  }

  function speak(text) {
    if (!text || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      u.pitch = 1.02;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function audioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx.ctx) audioCtx.ctx = new Ctx();
    if (audioCtx.ctx.state === "suspended") audioCtx.ctx.resume().catch(function () {});
    return audioCtx.ctx;
  }

  function tone(freq, dur, type, vol, delay) {
    const ctx = audioCtx();
    if (!ctx) return;
    const t = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function sfxTap() { tone(420, 0.08, "triangle", 0.05); }
  function sfxGood() { tone(523, 0.18, "sine", 0.07); tone(659, 0.2, "sine", 0.06, 0.08); tone(784, 0.28, "sine", 0.05, 0.16); }
  function sfxSoft() { tone(392, 0.16, "sine", 0.05); tone(330, 0.22, "sine", 0.04, 0.1); }

  function stopMusic() {
    if (state.audio) {
      try { state.audio.pause(); } catch (_) {}
      state.audio = null;
    }
    document.querySelectorAll(".play-btn.playing").forEach(function (b) {
      b.classList.remove("playing");
      b.textContent = "▶";
    });
  }

  function audioKey(file) {
    return String(file || "").replace(/^audio\//, "");
  }

  function audioSrc(file) {
    const key = audioKey(file);
    return "audio/" + key;
  }

  function playFile(file, btn) {
    if (!state.available.has(audioKey(file)) && state.available.size) return;
    if (state.audio && btn && btn.classList.contains("playing")) {
      stopMusic();
      return;
    }
    stopMusic();
    const audio = new Audio(audioSrc(file));
    state.audio = audio;
    if (btn) { btn.classList.add("playing"); btn.textContent = "❚❚"; }
    audio.addEventListener("ended", stopMusic);
    audio.play().catch(function () { stopMusic(); });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildQuestions() {
    const pool = [];
    sessionMakers().forEach(function (maker) {
      maker.works.slice(1).forEach(function (work) {
        pool.push({ makerId: maker.id, work: work });
      });
    });
    const mixed = shuffle(pool);
    const picked = [];
    let last = null;
    const want = state.level === "easy" ? 6 : state.level === "expert" ? 8 : 7;
    while (picked.length < want && mixed.length) {
      let idx = mixed.findIndex(function (item) { return item.makerId !== last; });
      if (idx < 0) idx = 0;
      const item = mixed.splice(idx, 1)[0];
      picked.push(item);
      last = item.makerId;
    }
    // Repeat a maker with a still-unseen work if the pool was short.
    if (picked.length < want) {
      sessionMakers().forEach(function (maker) {
        maker.works.forEach(function (work) {
          if (picked.length >= want) return;
          if (!picked.some(function (p) { return p.work.id === work.id; })) {
            picked.push({ makerId: maker.id, work: work });
          }
        });
      });
    }
    state.questions = picked;
    state.qIndex = 0;
  }

  function choiceSet() {
    return shuffle(sessionIds()).map(makerById);
  }

  function periodSet(correct) {
    const sessionPeriods = [];
    sessionMakers().forEach(function (m) {
      if (sessionPeriods.indexOf(m.period) < 0) sessionPeriods.push(m.period);
    });
    const bankPeriods = [];
    makers().forEach(function (m) {
      if (bankPeriods.indexOf(m.period) < 0) bankPeriods.push(m.period);
    });
    const preferred = shuffle(sessionPeriods.filter(function (p) { return p !== correct; }));
    const fallback = shuffle(bankPeriods.filter(function (p) {
      return p !== correct && preferred.indexOf(p) < 0;
    }));
    return shuffle([correct].concat(preferred.concat(fallback).slice(0, 2)));
  }

  function showStop(on) {
    stopBtn.hidden = !on;
    if (foot) foot.hidden = !!on;
  }

  function setStageClass(extra) {
    stage.className = "stage" + (extra ? " " + extra : "");
    if (foot) foot.hidden = state.screen !== "home";
  }

  function renderHome() {
    state.screen = "home";
    setStageClass("");
    state.mode = null;
    state.level = null;
    state.quizStep = "maker";
    stopMusic();
    setScene("welcome");
    showStop(false);
    speakBtn.setAttribute("data-say", "Art and Music. Choose Art or Music.");
    stage.innerHTML =
      '<section class="hero">' +
        "<h1>Art &amp; Music</h1>" +
        '<p class="flavor">look, listen, and learn who made it</p>' +
      "</section>" +
      '<div class="pick-row">' +
        '<button type="button" class="pic-btn" data-mode="art"><img src="img/icon-art.webp" alt=""><span>Art</span></button>' +
        '<button type="button" class="pic-btn" data-mode="music"><img src="img/icon-music.webp" alt=""><span>Music</span></button>' +
      "</div>";
  }

  function renderLevels() {
    state.screen = "level";
    setStageClass("");
    stopMusic();
    setScene(state.mode);
    showStop(true);
    const say = state.mode === "art" ? "Choose how easy or hard. Easy, Medium, Hard, or Expert." : "Choose how easy or hard. Easy, Medium, Hard, or Expert.";
    speakBtn.setAttribute("data-say", say);
    stage.innerHTML =
      '<p class="prompt">' + (state.mode === "art" ? "Art" : "Music") + "</p>" +
      '<p class="sub">Pick a level</p>' +
      '<div class="level-grid">' +
        DATA.levels.map(function (lv) {
          return '<button type="button" class="level-btn" data-level="' + lv.id + '"><img src="' + LEVEL_ICONS[lv.id] + '" alt=""><span>' + esc(lv.label) + "</span></button>";
        }).join("") +
      "</div>";
  }

  function renderIntro() {
    state.screen = "intro";
    setStageClass("intro");
    const list = sessionMakers();
    const maker = list[state.introIndex];
    const work = maker.works[0];
    setScene(state.mode);
    showStop(true);
    const say = maker.name + ". " + maker.sayClue;
    speakBtn.setAttribute("data-say", say);
    let media = "";
    if (state.mode === "art") {
      media = '<figure class="art-frame"><img src="' + esc(work.img) + '" alt="' + esc(work.title) + '"></figure>';
    } else {
      media =
        '<div class="music-stage">' +
          '<button type="button" class="play-btn" data-play="' + esc(work.file) + '" aria-label="Play music">▶</button>' +
          "<p>" + esc(work.title) + "</p>" +
        "</div>";
    }
    stage.innerHTML =
      '<div class="dots">' + list.map(function (_, i) { return "<i class='" + (i <= state.introIndex ? "on" : "") + "'></i>"; }).join("") + "</div>" +
      '<p class="prompt">Meet ' + esc(maker.short) + "</p>" +
      '<div class="session-board">' +
        '<div class="session-media">' + media + "</div>" +
        '<div class="session-side">' +
          '<div class="who"><img src="' + esc(maker.portrait) + '" alt=""><div><strong>' + esc(maker.name) + "</strong><span>" + esc(maker.period) + "</span></div></div>" +
          '<p class="clue">' + esc(maker.clue) + "</p>" +
          '<div class="row-actions"><button type="button" class="big-btn gold" data-intro-next>Next</button></div>' +
        "</div>" +
      "</div>";
    if (state.mode === "music") {
      const btn = stage.querySelector("[data-play]");
      playFile(work.file, btn);
    }
    const introImg = stage.querySelector(".art-frame img");
    if (introImg) introImg.addEventListener("load", fitSession);
    fitSession();
  }

  function currentQuestion() {
    return state.questions[state.qIndex];
  }

  function renderQuiz() {
    state.screen = "quiz";
    const q = currentQuestion();
    const maker = makerById(q.makerId);
    const info = levelInfo();
    const choices = state.choiceIds ? state.choiceIds.map(makerById) : choiceSet();
    state.choiceIds = choices.map(function (c) { return c.id; });
    state.periodIds = state.periodIds || (info.periods ? periodSet(maker.period) : []);
    const periodStep = !!(info.periods && state.quizStep === "period" && !state.answered);
    setStageClass("quiz cols-" + choices.length + (choices.length >= 4 ? " many" : "") + (info.periods ? " expert" : "") + (periodStep ? " period-step" : "") + (state.answered ? " answered" : ""));
    setScene(state.mode);
    showStop(true);
    const ask = periodStep ? "Which period?" : (state.mode === "art" ? "Who made this?" : "Who made this music?");
    speakBtn.setAttribute("data-say", ask + (!periodStep && (state.clueOpen || info.clues === "always") ? " " + maker.sayClue : ""));

    let media = "";
    if (state.mode === "art") {
      media = '<figure class="art-frame"><img src="' + esc(q.work.img) + '" alt="Mystery painting"></figure>';
    } else {
      media =
        '<div class="music-stage">' +
          '<button type="button" class="play-btn" data-play="' + esc(q.work.file) + '" aria-label="Play music">▶</button>' +
          "<p>Listen</p>" +
        "</div>";
    }

    let clueHtml = "";
    if (state.answered || periodStep) {
      clueHtml = "";
    } else if (info.clues === "always" || state.clueOpen) {
      clueHtml = '<p class="clue">' + esc(maker.clue) + "</p>";
    } else if (info.clues === "some") {
      clueHtml = '<p class="clue">' + esc(maker.clues[state.mode === "art" ? "subject" : "mood"]) + "</p>";
    } else {
      clueHtml = '<div class="row-actions"><button type="button" class="big-btn soft" data-clue>Clue</button></div>';
    }

    let periodHtml = "";
    if (info.periods && (periodStep || state.answered)) {
      periodHtml = (state.answered ? '<p class="sub">Which period?</p>' : "") + '<div class="period-grid">' +
        state.periodIds.map(function (p) {
          let cls = "period-btn";
          if (state.answered) cls += p === maker.period ? " good" : (state.pickedPeriod === p ? " bad" : "");
          else if (state.pickedPeriod === p) cls += " selected";
          return '<button type="button" class="' + cls + '" data-period="' + esc(p) + '"' + (state.answered ? " disabled" : "") + ">" + esc(p) + "</button>";
        }).join("") + "</div>";
    }

    const cols = choices.length >= 8 ? 4 : choices.length >= 6 ? 3 : 2;
    const gridClass = "choice-grid cols-" + cols +
      (state.level === "easy" && state.mode === "art" ? " picture-clues" : "");
    const choiceHtml = (periodStep ? "" : '<div class="' + gridClass + '">' + choices.map(function (ch) {
      let cls = "choice-btn";
      if (state.answered) cls += ch.id === maker.id ? " good" : (state.picked === ch.id ? " bad" : "");
      else if (state.picked === ch.id) cls += " selected";
      const pic = (state.level === "easy" && state.mode === "art") ? ch.works[0].img : ch.portrait;
      return '<button type="button" class="' + cls + '" data-pick="' + esc(ch.id) + '"' + (state.answered || periodStep ? " disabled" : "") + ">" +
        '<img src="' + esc(pic) + '" alt="">' +
        "<span>" + esc(ch.short) + "</span></button>";
    }).join("") + "</div>");

    let feedback = "";
    if (state.answered) {
      const ok = state.picked === maker.id && (!info.periods || state.pickedPeriod === maker.period);
      const pickedMaker = makerById(state.picked);
      feedback =
        '<div class="feedback' + (ok ? "" : " gentle") + '">' +
          "<h2>" + (ok ? "Yes!" : "Look again") + "</h2>" +
          "<p>" + esc(maker.name) + " · " + esc(q.work.title) + "</p>" +
          (info.periods ? "<p>" + esc(maker.period) + (state.pickedPeriod && state.pickedPeriod !== maker.period ? " · you picked " + esc(state.pickedPeriod) : "") + "</p>" : "") +
          (pickedMaker && state.picked !== maker.id ? "<p>You picked " + esc(pickedMaker.short) + ".</p>" : "") +
          "<p>" + esc(maker.clue) + "</p>" +
          '<div class="row-actions"><button type="button" class="big-btn gold" data-next-q>Next</button></div>' +
        "</div>";
    }

    const side = state.answered
      ? feedback + choiceHtml + periodHtml
      : periodStep
        ? periodHtml
        : clueHtml + choiceHtml;

    stage.innerHTML =
      '<div class="dots">' + state.questions.map(function (_, i) { return "<i class='" + (i <= state.qIndex ? "on" : "") + "'></i>"; }).join("") + "</div>" +
      '<p class="prompt">' + ask + "</p>" +
      '<div class="session-board">' +
        '<div class="session-media">' + media + "</div>" +
        '<div class="session-side">' + side + "</div>" +
      "</div>";
    const artImg = stage.querySelector(".art-frame img");
    if (artImg) artImg.addEventListener("load", fitSession);

    if (!state.answered && !state.picked && !state.pickedPeriod && !state.clueOpen) {
      window.scrollTo(0, 0);
    }
    if (state.mode === "music" && !state.answered && !periodStep) {
      const btn = stage.querySelector("[data-play]");
      playFile(q.work.file, btn);
    } else if (state.mode === "music" && periodStep) {
      const btn = stage.querySelector("[data-play]");
      if (btn && state.audio && !state.audio.paused) {
        btn.classList.add("playing");
        btn.textContent = "❚❚";
      }
    }
    if (state.answered) {
      window.scrollTo(0, 0);
    }
    fitSession();
  }

  function fitSession() {
    const img = stage.querySelector(".art-frame img");
    if (img) img.style.maxHeight = "";
    const limit = window.innerHeight - 4;
    function overflows() {
      const nodes = stage.querySelectorAll(".choice-btn, .choice-btn span, .period-btn, .clue, .feedback, .who, .play-btn, [data-intro-next], [data-clue], [data-next-q]");
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > limit) return true;
      }
      return false;
    }
    if (!img) return;
    const floor = window.innerWidth < 641
      ? (stage.classList.contains("answered") ? 108 : (window.innerWidth < 361 ? 132 : 148))
      : 240;
    let guard = 0;
    while (overflows() && guard < 24) {
      const h = img.getBoundingClientRect().height;
      if (h <= floor + 1) break;
      img.style.maxHeight = Math.max(floor, Math.floor(h - 10)) + "px";
      guard += 1;
    }
  }

  function renderDone() {
    state.screen = "done";
    setStageClass("");
    stopMusic();
    showStop(true);
    speakBtn.setAttribute("data-say", "You finished. Play again, or choose something new.");
    stage.innerHTML =
      '<p class="prompt">You did it!</p>' +
      '<p class="sub">New makers, pictures, and songs next time.</p>' +
      '<div class="row-actions">' +
        '<button type="button" class="big-btn gold" data-again>Again</button>' +
        '<button type="button" class="big-btn" data-change>Change</button>' +
      "</div>";
    sfxGood();
  }

  function renderLook() {
    state.screen = "look";
    setStageClass("");
    stopMusic();
    setScene("welcome");
    showStop(true);
    const cards = DATA.artists.map(function (a) {
      const w = a.works[0];
      return '<article class="look-card"><img src="' + esc(w.img) + '" alt="' + esc(w.title) + '"><p>' + esc(w.title) + " · " + esc(a.short) + "</p></article>";
    }).join("") + DATA.composers.map(function (c) {
      const w = c.works[0];
      return '<article class="look-card"><button type="button" class="play-btn" data-play="' + esc(w.file) + '" aria-label="Play ' + esc(c.short) + '">▶</button><p>' + esc(w.title) + " · " + esc(c.short) + "</p></article>";
    }).join("");
    stage.innerHTML = '<p class="prompt">Look around</p><div class="look-grid">' + cards + "</div>";
  }

  function startSession() {
    state.introIndex = 0;
    state.answered = false;
    state.picked = null;
    state.pickedPeriod = null;
    state.quizStep = "maker";
    state.clueOpen = false;
    state.choiceIds = null;
    state.periodIds = null;
    state.sessionIds = drawSessionIds();
    buildQuestions();
    renderIntro();
  }

  function goHome() {
    stopMusic();
    if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (_) {}
    renderHome();
  }

  document.addEventListener("click", function (ev) {
    const t = ev.target;
    if (!(t instanceof Element)) return;

    if (t.closest("#amd-speak")) {
      speak(speakBtn.getAttribute("data-say") || "");
      return;
    }
    if (t.closest("#amd-stop")) { sfxTap(); goHome(); return; }
    if (t.closest("#amd-look")) { sfxTap(); renderLook(); return; }
    if (t.closest("#amd-credits")) {
      const box = document.getElementById("amd-credits-box");
      document.getElementById("amd-credits-body").innerHTML = DATA.credits.map(function (c) { return "<p>" + esc(c) + "</p>"; }).join("");
      box.showModal();
      return;
    }

    const modeBtn = t.closest("[data-mode]");
    if (modeBtn) {
      sfxTap();
      state.mode = modeBtn.getAttribute("data-mode");
      renderLevels();
      return;
    }
    const levelBtn = t.closest("[data-level]");
    if (levelBtn) {
      sfxTap();
      state.level = levelBtn.getAttribute("data-level");
      startSession();
      return;
    }
    if (t.closest("[data-intro-next]")) {
      sfxTap();
      stopMusic();
      state.introIndex += 1;
      if (state.introIndex >= sessionMakers().length) renderQuiz();
      else renderIntro();
      return;
    }
    const playBtn = t.closest("[data-play]");
    if (playBtn) {
      playFile(playBtn.getAttribute("data-play"), playBtn);
      return;
    }
    if (t.closest("[data-clue]") && !state.answered) {
      state.clueOpen = true;
      renderQuiz();
      return;
    }
    const periodBtn = t.closest("[data-period]");
    if (periodBtn && !state.answered && state.quizStep === "period") {
      state.pickedPeriod = periodBtn.getAttribute("data-period");
      state.answered = true;
      const maker = makerById(currentQuestion().makerId);
      const ok = state.picked === maker.id && state.pickedPeriod === maker.period;
      if (ok) sfxGood(); else sfxSoft();
      stopMusic();
      renderQuiz();
      return;
    }
    const pickBtn = t.closest("[data-pick]");
    if (pickBtn && !state.answered && state.quizStep !== "period") {
      const id = pickBtn.getAttribute("data-pick");
      state.picked = id;
      const info = levelInfo();
      if (!info.periods) {
        state.answered = true;
        const maker = makerById(currentQuestion().makerId);
        if (id === maker.id) sfxGood(); else sfxSoft();
        stopMusic();
      } else {
        sfxTap();
        state.quizStep = "period";
      }
      renderQuiz();
      return;
    }
    if (t.closest("[data-next-q]")) {
      sfxTap();
      state.qIndex += 1;
      state.answered = false;
      state.picked = null;
      state.pickedPeriod = null;
      state.quizStep = "maker";
      state.clueOpen = false;
      state.choiceIds = null;
      state.periodIds = null;
      if (state.qIndex >= state.questions.length) renderDone();
      else renderQuiz();
      return;
    }
    if (t.closest("[data-again]")) { startSession(); return; }
    if (t.closest("[data-change]")) { renderLevels(); return; }
  });

  function startAir() {
    const canvas = document.getElementById("amd-air");
    const ctx = canvas.getContext("2d");
    const bits = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      fitSession();
    }
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 28; i++) {
      bits.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, s: 0.08 + Math.random() * 0.18 });
    }
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach(function (b) {
        b.y -= b.s / 400;
        if (b.y < -0.02) b.y = 1.02;
        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 236, 190, 0.28)";
        ctx.arc(b.x * canvas.width, b.y * canvas.height, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    frame();
  }

  fetch("audio/manifest.json")
    .then(function (res) { return res.ok ? res.json() : { available: [] }; })
    .then(function (m) { (m.available || []).forEach(function (f) { state.available.add(f); }); })
    .catch(function () {})
    .finally(function () {
      startAir();
      renderHome();
    });
})();
