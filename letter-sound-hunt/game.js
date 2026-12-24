/* Core gameplay for Letter Sound Hunt — Stewart Homeschooling Resources */
(function () {
  "use strict";

  const ART = window.LSH_ART;
  const AUD = window.LSH_AUDIO;

  const WORLDS = {
    farm: {
      id: "farm",
      bgId: "bgFarm",
      letters: ["A", "C", "D", "G", "P"],
      slotsDesktop: [
        { x: 20, y: 34 },
        { x: 48, y: 66 },
        { x: 78, y: 38 },
        { x: 26, y: 74 }
      ],
      slotsMobile: [
        { x: 26, y: 26 },
        { x: 74, y: 42 },
        { x: 34, y: 72 }
      ]
    },
    woods: {
      id: "woods",
      bgId: "bgWoods",
      letters: ["B", "F", "L", "M", "N", "R"],
      slotsDesktop: [
        { x: 20, y: 46 },
        { x: 46, y: 72 },
        { x: 76, y: 58 },
        { x: 52, y: 28 }
      ],
      slotsMobile: [
        { x: 28, y: 26 },
        { x: 72, y: 46 },
        { x: 34, y: 74 }
      ]
    },
    cove: {
      id: "cove",
      bgId: "bgCove",
      letters: ["H", "O", "S", "T", "W"],
      slotsDesktop: [
        { x: 24, y: 66 },
        { x: 54, y: 34 },
        { x: 80, y: 60 },
        { x: 50, y: 74 }
      ],
      slotsMobile: [
        { x: 28, y: 28 },
        { x: 74, y: 44 },
        { x: 36, y: 74 }
      ]
    }
  };

  const WORDS = {
    A: "Apple", B: "Bear", C: "Cat", D: "Duck",
    F: "Frog",  G: "Goat", H: "Hat", L: "Leaf",
    M: "Mouse", N: "Nest", O: "Octopus", P: "Pig",
    R: "Rabbit", S: "Sun", T: "Turtle", W: "Whale"
  };

  const ALL_LETTERS = Object.keys(WORDS);
  const WORLD_ORDER = ["farm", "woods", "cove"];
  const YAY_CLIPS = ["fb_yay1", "fb_yay2", "fb_yay3"];
  const JAR_GOAL = 5;

  const state = {
    view: "home",
    mode: "scene",        // "scene" | "letter"
    world: "farm",
    jarCount: 0,
    target: null,
    lastTarget: null,
    wrongTries: 0,
    locked: false,
    yayIndex: 0,
    roundTimer: null
  };

  /* DOM refs */
  const appEl = document.getElementById("app");
  const vHome = document.getElementById("v-home");
  const vPlay = document.getElementById("v-play");
  const playStage = document.getElementById("playStage");
  const siteBackLink = document.getElementById("siteBackLink");
  const gameHomeBtn = document.getElementById("gameHomeBtn");
  const homeBrand = document.getElementById("homeBrand");
  const worldSwitcher = document.getElementById("worldSwitcher");
  const jarPill = document.getElementById("jarPill");
  const jarIcon = document.getElementById("jarIcon");
  const jarDots = document.getElementById("jarDots");
  const muteBtn = document.getElementById("muteBtn");
  const muteIco = document.getElementById("muteIco");
  const welcomeSpeakBtn = document.getElementById("welcomeSpeakBtn");
  const replayPromptBtn = document.getElementById("replayPromptBtn");
  const revealBadge = document.getElementById("revealBadge");
  const revealLetter = document.getElementById("revealLetter");
  const revealWord = document.getElementById("revealWord");
  const celebrateOverlay = document.getElementById("celebrateOverlay");
  const celebrateJar = document.getElementById("celebrateJar");
  const celAgainBtn = document.getElementById("celAgainBtn");
  const celHomeBtn = document.getElementById("celHomeBtn");
  const fxLayer = document.getElementById("fxLayer");
  const ambientLayer = document.getElementById("ambientLayer");

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function isNarrow() {
    return window.innerWidth <= 760;
  }

  function setBackdrop(bgId) {
    ["bgHome", "bgFarm", "bgWoods", "bgCove"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("active", id === bgId);
    });
  }

  function initAmbientFireflies() {
    ambientLayer.innerHTML = "";
    const count = 14;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.className = "ambient-fly";
      dot.style.left = (6 + Math.random() * 88).toFixed(1) + "%";
      dot.style.top = (14 + Math.random() * 74).toFixed(1) + "%";
      dot.style.setProperty("--dur", (7 + Math.random() * 6).toFixed(1) + "s");
      dot.style.setProperty("--delay", (-Math.random() * 9).toFixed(1) + "s");
      dot.style.setProperty("--dx", ((Math.random() - 0.5) * 70).toFixed(0) + "px");
      dot.style.setProperty("--dy", (-20 - Math.random() * 45).toFixed(0) + "px");
      ambientLayer.appendChild(dot);
    }
  }

  function updateJarUI() {
    jarIcon.innerHTML = ART.fireflyJar(state.jarCount, false);
    const dots = jarDots.querySelectorAll(".jdot");
    dots.forEach(function (d, idx) {
      d.classList.toggle("lit", idx < state.jarCount);
    });
  }

  function updateWorldButtons() {
    worldSwitcher.querySelectorAll(".world-dot").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.world === state.world);
    });
  }

  function showHome() {
    clearTimeout(state.roundTimer);
    AUD.stopVoice();
    state.view = "home";
    state.locked = false;
    appEl.dataset.view = "home";
    vHome.classList.add("active");
    vPlay.classList.remove("active");
    celebrateOverlay.classList.remove("open");
    celebrateOverlay.setAttribute("aria-hidden", "true");
    revealBadge.classList.remove("show");

    siteBackLink.classList.remove("hidden");
    homeBrand.classList.remove("hidden");
    gameHomeBtn.classList.add("hidden");
    worldSwitcher.classList.add("hidden");
    jarPill.classList.add("hidden");
    setBackdrop("bgHome");
  }

  function startMode(mode) {
    clearTimeout(state.roundTimer);
    AUD.playTap();
    state.view = "play";
    state.mode = mode;
    state.jarCount = 0;
    state.lastTarget = null;
    state.locked = false;
    appEl.dataset.view = "play";

    vHome.classList.remove("active");
    vPlay.classList.add("active");
    celebrateOverlay.classList.remove("open");
    celebrateOverlay.setAttribute("aria-hidden", "true");

    siteBackLink.classList.add("hidden");
    homeBrand.classList.add("hidden");
    gameHomeBtn.classList.remove("hidden");
    worldSwitcher.classList.remove("hidden");
    jarPill.classList.remove("hidden");

    updateJarUI();
    updateWorldButtons();
    setBackdrop(WORLDS[state.world].bgId);

    const introClip = mode === "scene" ? "mode_scene" : "mode_letter";
    buildRound(false);
    AUD.speak(introClip, function () {
      if (state.view === "play" && state.target && !state.locked) {
        AUD.speak("let_" + state.target);
      }
    });
  }

  function switchWorld(worldId) {
    if (!WORLDS[worldId] || state.world === worldId) return;
    clearTimeout(state.roundTimer);
    AUD.playTap();
    state.world = worldId;
    state.locked = false;
    updateWorldButtons();
    setBackdrop(WORLDS[worldId].bgId);
    buildRound(true);
  }

  function pickRoundLetters() {
    const worldDef = WORLDS[state.world];
    const pool = state.mode === "scene" ? worldDef.letters : ALL_LETTERS;
    const candidates = pool.filter(function (l) { return l !== state.lastTarget; });
    const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    state.lastTarget = target;

    const desiredCount = state.mode === "letter" ? 3 : (isNarrow() ? 3 : 4);
    const others = shuffle(pool.filter(function (l) { return l !== target; })).slice(0, desiredCount - 1);
    return {
      target: target,
      choices: shuffle([target].concat(others))
    };
  }

  function buildRound(autoSpeak) {
    clearTimeout(state.roundTimer);
    state.locked = false;
    state.wrongTries = 0;
    revealBadge.classList.remove("show");
    playStage.innerHTML = "";

    const round = pickRoundLetters();
    state.target = round.target;

    if (state.mode === "scene") {
      renderSceneRound(round.choices);
    } else {
      renderLetterRound(round.choices);
    }

    if (autoSpeak) {
      AUD.speak("let_" + state.target);
    }
  }

  function renderSceneRound(choices) {
    const worldDef = WORLDS[state.world];
    const slots = shuffle(isNarrow() ? worldDef.slotsMobile : worldDef.slotsDesktop);

    choices.forEach(function (letter, idx) {
      const slot = slots[idx % slots.length];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scene-token";
      btn.dataset.letter = letter;
      btn.setAttribute("aria-label", WORDS[letter]);
      btn.style.setProperty("--x", slot.x + "%");
      btn.style.setProperty("--y", slot.y + "%");
      btn.style.setProperty("--bob-delay", (-idx * 0.85).toFixed(2) + "s");
      btn.innerHTML = ART.getItemSvg(letter);
      btn.addEventListener("click", function () {
        handleChoiceTap(btn, letter);
      });
      playStage.appendChild(btn);
    });
  }

  function renderLetterRound(choices) {
    const row = document.createElement("div");
    row.className = "letter-row";

    choices.forEach(function (letter, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "letter-medallion";
      btn.dataset.letter = letter;
      btn.setAttribute("aria-label", "Letter " + letter);
      btn.style.setProperty("--bob-delay", (-idx * 0.7).toFixed(2) + "s");
      btn.innerHTML =
        '<span class="letter-glyph">' + letter + '</span>' +
        '<span class="letter-pic">' + ART.getItemSvg(letter) + '</span>';
      btn.addEventListener("click", function () {
        handleChoiceTap(btn, letter);
      });
      row.appendChild(btn);
    });

    playStage.appendChild(row);
  }

  function handleChoiceTap(btn, letter) {
    if (state.locked) return;

    if (letter === state.target) {
      state.locked = true;
      AUD.playPop();
      setTimeout(function () { AUD.playSparkle(); }, 110);

      btn.classList.add("found");
      playStage.querySelectorAll("[data-letter]").forEach(function (el) {
        if (el !== btn) el.classList.add("dim");
      });

      revealLetter.textContent = letter;
      revealWord.textContent = WORDS[letter];
      revealBadge.classList.add("show");

      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      spawnSparkles(cx, cy, 20);
      flyFireflyToJar(cx, cy);

      state.jarCount = Math.min(JAR_GOAL, state.jarCount + 1);

      if (state.jarCount >= JAR_GOAL) {
        state.roundTimer = setTimeout(function () {
          openCelebration();
        }, 1250);
      } else {
        const yay = YAY_CLIPS[state.yayIndex % YAY_CLIPS.length];
        state.yayIndex++;
        AUD.speak(yay);
        state.roundTimer = setTimeout(function () {
          // Gently rotate worlds every 2 finds for fresh storybook delight
          if (state.jarCount % 2 === 0) {
            const nextIdx = (WORLD_ORDER.indexOf(state.world) + 1) % WORLD_ORDER.length;
            state.world = WORLD_ORDER[nextIdx];
            updateWorldButtons();
            setBackdrop(WORLDS[state.world].bgId);
          }
          buildRound(true);
        }, 2200);
      }
    } else {
      state.wrongTries++;
      AUD.playBoing();
      btn.classList.remove("wiggle");
      void btn.offsetWidth;
      btn.classList.add("wiggle");
      setTimeout(function () { btn.classList.remove("wiggle"); }, 520);

      if (state.wrongTries >= 2) {
        // Gentle golden hint glow on the target so a 4-year-old always succeeds joyfully
        const targetBtn = playStage.querySelector('[data-letter="' + state.target + '"]');
        if (targetBtn) targetBtn.classList.add("hint-glow");
      }

      AUD.speak("fb_try1", function () {
        if (state.view === "play" && state.target && !state.locked) {
          AUD.speak("let_" + state.target);
        }
      });
    }
  }

  function spawnSparkles(x, y, count) {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement("span");
      sp.className = "sparkle-dot";
      const size = 8 + Math.random() * 14;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 48 + Math.random() * 88;
      sp.style.width = size + "px";
      sp.style.height = size + "px";
      sp.style.left = (x - size / 2) + "px";
      sp.style.top = (y - size / 2) + "px";
      sp.style.setProperty("--tx", (Math.cos(angle) * dist).toFixed(1) + "px");
      sp.style.setProperty("--ty", (Math.sin(angle) * dist).toFixed(1) + "px");
      fxLayer.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 900);
    }
  }

  function flyFireflyToJar(startX, startY) {
    const fly = document.createElement("span");
    fly.className = "flying-firefly";
    fly.style.left = startX + "px";
    fly.style.top = startY + "px";
    fxLayer.appendChild(fly);

    const jarRect = jarPill.getBoundingClientRect();
    const endX = jarRect.left + 26;
    const endY = jarRect.top + jarRect.height / 2;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        fly.style.left = endX + "px";
        fly.style.top = endY + "px";
        fly.style.transform = "translate(-50%, -50%) scale(0.45)";
      });
    });

    setTimeout(function () {
      fly.remove();
      updateJarUI();
      jarPill.classList.add("bump");
      setTimeout(function () { jarPill.classList.remove("bump"); }, 340);
    }, 740);
  }

  function openCelebration() {
    updateJarUI();
    celebrateJar.innerHTML = ART.fireflyJar(JAR_GOAL, true);
    celebrateOverlay.classList.add("open");
    celebrateOverlay.setAttribute("aria-hidden", "false");
    AUD.playFanfare();
    spawnSparkles(window.innerWidth * 0.5, window.innerHeight * 0.42, 28);
    setTimeout(function () {
      if (celebrateOverlay.classList.contains("open")) {
        AUD.speak("fb_jar_full");
      }
    }, 850);
  }

  /* ===== WIRE EVENTS ===== */
  document.getElementById("modeArtScene").innerHTML = ART.MODE_SCENE_ICON;
  document.getElementById("modeArtLetter").innerHTML = ART.MODE_LETTER_ICON;
  jarIcon.innerHTML = ART.fireflyJar(0, false);

  document.getElementById("btnModeScene").addEventListener("click", function () {
    startMode("scene");
  });
  document.getElementById("btnModeLetter").addEventListener("click", function () {
    startMode("letter");
  });
  welcomeSpeakBtn.addEventListener("click", function () {
    AUD.playTap();
    AUD.speak("welcome");
  });
  gameHomeBtn.addEventListener("click", function () {
    AUD.playTap();
    showHome();
  });
  replayPromptBtn.addEventListener("click", function () {
    AUD.playTap();
    if (state.target) AUD.speak("let_" + state.target);
  });

  worldSwitcher.querySelectorAll(".world-dot").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchWorld(btn.dataset.world);
    });
  });

  muteBtn.addEventListener("click", function () {
    const next = !AUD.isMuted();
    AUD.setMuted(next);
    muteBtn.setAttribute("aria-pressed", String(next));
    muteIco.innerHTML = '<use href="' + (next ? "#i-mute" : "#i-speaker") + '"/>';
    if (!next) AUD.playTap();
  });

  celAgainBtn.addEventListener("click", function () {
    AUD.playTap();
    celebrateOverlay.classList.remove("open");
    celebrateOverlay.setAttribute("aria-hidden", "true");
    state.jarCount = 0;
    updateJarUI();
    const nextIdx = (WORLD_ORDER.indexOf(state.world) + 1) % WORLD_ORDER.length;
    state.world = WORLD_ORDER[nextIdx];
    updateWorldButtons();
    setBackdrop(WORLDS[state.world].bgId);
    buildRound(true);
  });

  celHomeBtn.addEventListener("click", function () {
    AUD.playTap();
    showHome();
  });

  AUD.onSpeakingChange(function (speaking) {
    replayPromptBtn.classList.toggle("speaking", speaking);
    replayPromptBtn.classList.toggle("idle-pulse", !speaking);
    welcomeSpeakBtn.classList.toggle("speaking", speaking);
  });

  replayPromptBtn.classList.add("idle-pulse");
  initAmbientFireflies();
  showHome();
})();
