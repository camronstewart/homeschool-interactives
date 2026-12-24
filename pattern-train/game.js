/* Pattern Train — Core Interactive Gameplay for Luke (Age 4) */
(function () {
  "use strict";

  const WORLDS = [
    {
      id: "colors",
      name: "Color Lanterns",
      introClip: "world_colors",
      iconItem: "red",
      scene: "day",
      trains: [
        { pattern: ["red", "blue", "red"], answer: "blue", choices: ["blue", "red", "yellow"] },
        { pattern: ["yellow", "green", "yellow"], answer: "green", choices: ["yellow", "green", "blue"] },
        { pattern: ["blue", "yellow", "blue"], answer: "yellow", choices: ["red", "blue", "yellow"] },
        { pattern: ["green", "red", "green"], answer: "red", choices: ["green", "red", "blue"] },
        { pattern: ["red", "yellow", "red", "yellow"], answer: "red", choices: ["red", "green", "yellow"] },
      ],
    },
    {
      id: "shapes",
      name: "Shape Blocks",
      introClip: "world_shapes",
      iconItem: "star",
      scene: "day",
      trains: [
        { pattern: ["star", "circle", "star"], answer: "circle", choices: ["circle", "star", "triangle"] },
        { pattern: ["heart", "triangle", "heart"], answer: "triangle", choices: ["heart", "triangle", "star"] },
        { pattern: ["star", "star", "circle"], answer: "circle", choices: ["star", "heart", "circle"] },
        { pattern: ["triangle", "triangle", "heart"], answer: "heart", choices: ["heart", "triangle", "circle"], scene: "sunset" },
        { pattern: ["circle", "circle", "star"], answer: "star", choices: ["circle", "star", "heart"], scene: "sunset" },
      ],
    },
    {
      id: "nature",
      name: "Nature Cargo",
      introClip: "world_nature",
      iconItem: "sunflower",
      scene: "sunset",
      trains: [
        { pattern: ["apple", "pinecone", "apple"], answer: "pinecone", choices: ["pinecone", "apple", "acorn"] },
        { pattern: ["sunflower", "butterfly", "sunflower"], answer: "butterfly", choices: ["sunflower", "butterfly", "apple"] },
        { pattern: ["acorn", "acorn", "apple"], answer: "apple", choices: ["acorn", "apple", "pinecone"] },
        { pattern: ["pinecone", "pinecone", "sunflower"], answer: "sunflower", choices: ["sunflower", "butterfly", "pinecone"] },
        { pattern: ["apple", "sunflower", "butterfly", "apple"], answer: "sunflower", choices: ["butterfly", "sunflower", "apple"] },
      ],
    },
  ];

  const CELEBRATE_CLIPS = ["all_aboard", "great_job", "way_to_go"];

  const state = {
    started: false,
    worldIdx: 0,
    trainIdx: 0,
    busy: false,
    completed: [0, 0, 0], // trains solved per world (0..5)
    celebrateCount: 0,
    whistleCount: 0,
  };

  // DOM refs
  const appEl = document.getElementById("app");
  const bgDay = document.getElementById("bgDay");
  const bgSunset = document.getElementById("bgSunset");
  const progressRibbon = document.getElementById("progressRibbon");
  const trainRig = document.getElementById("trainRig");
  const trainCars = document.getElementById("trainCars");
  const trainEngineWrap = document.getElementById("trainEngineWrap");
  const choiceTray = document.getElementById("choiceTray");
  const replayBtn = document.getElementById("replayBtn");
  const fxLayer = document.getElementById("fxLayer");
  const dragGhost = document.getElementById("dragGhost");
  const splashOverlay = document.getElementById("splashOverlay");
  const startBtn = document.getElementById("startBtn");
  const celebrateOverlay = document.getElementById("celebrateOverlay");
  const celebrateTitle = document.getElementById("celebrateTitle");
  const nextWorldBtn = document.getElementById("nextWorldBtn");

  let steamInterval = null;
  let dragState = null;

  function setScene(sceneName) {
    const isSunset = sceneName === "sunset";
    appEl.classList.toggle("scene-sunset", isSunset);
    appEl.classList.toggle("scene-day", !isSunset);
    bgDay.classList.toggle("is-active", !isSunset);
    bgSunset.classList.toggle("is-active", isSunset);
  }

  function spawnSteam(count, spreadMs) {
    const layer = document.getElementById("steamLayer");
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      setTimeout(function () {
        const puff = document.createElement("span");
        puff.className = "steam-puff";
        const size = 20 + Math.round(Math.random() * 14);
        puff.style.width = size + "px";
        puff.style.height = size + "px";
        puff.style.left = (Math.random() * 10 - 5) + "px";
        layer.appendChild(puff);
        setTimeout(function () {
          if (puff.parentNode) puff.parentNode.removeChild(puff);
        }, 1700);
      }, i * (spreadMs || 140));
    }
  }

  function burstStars(x, y, count) {
    const colors = ["#ffd34e", "#ff7a59", "#64d478", "#57b7ff", "#fff7cf"];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "fx-particle";
      const size = 10 + Math.round(Math.random() * 12);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 56 + Math.random() * 96;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", Math.round(Math.cos(angle) * dist) + "px");
      p.style.setProperty("--dy", Math.round(Math.sin(angle) * dist - 26) + "px");
      p.style.setProperty("--rot", Math.round(Math.random() * 360) + "deg");
      fxLayer.appendChild(p);
      setTimeout(function () {
        if (p.parentNode) p.parentNode.removeChild(p);
      }, 1000);
    }
  }

  function renderWorldSwitcher() {
    WORLDS.forEach(function (w, idx) {
      const iconEl = document.getElementById("wIcon" + idx);
      if (iconEl && !iconEl.innerHTML) {
        iconEl.innerHTML = window.PatternArt.renderItem(w.iconItem);
      }
      const starsEl = document.getElementById("wStars" + idx);
      if (starsEl) {
        let dots = "";
        for (let i = 0; i < w.trains.length; i++) {
          dots += '<span class="world-star-dot' + (i < state.completed[idx] ? " is-lit" : "") + '"></span>';
        }
        starsEl.innerHTML = dots;
      }
    });
    document.querySelectorAll(".world-btn").forEach(function (btn) {
      const idx = Number(btn.getAttribute("data-world"));
      btn.classList.toggle("is-active", idx === state.worldIdx);
    });
  }

  function renderProgressRibbon() {
    const world = WORLDS[state.worldIdx];
    let html = "";
    for (let i = 0; i < world.trains.length; i++) {
      let cls = "prog-star";
      if (i < state.completed[state.worldIdx]) cls += " is-done";
      else if (i === state.trainIdx) cls += " is-current";
      html += '<span class="' + cls + '">' + window.PatternArt.renderStarSvg() + "</span>";
    }
    progressRibbon.innerHTML = html;
  }

  function initEngine() {
    trainEngineWrap.innerHTML = window.PatternArt.renderEngine();
    const whistleBtn = document.getElementById("whistleBtn");
    if (whistleBtn) {
      whistleBtn.addEventListener("click", function () {
        window.PatternAudio.unlock();
        window.PatternAudio.playWhistle();
        spawnSteam(6, 95);
        trainEngineWrap.classList.remove("is-tooting");
        void trainEngineWrap.offsetWidth;
        trainEngineWrap.classList.add("is-tooting");
        state.whistleCount++;
        if (!state.busy && state.whistleCount % 3 === 1) {
          window.PatternAudio.sayClip("whistle_fun");
        }
      });
    }
    if (steamInterval) clearInterval(steamInterval);
    steamInterval = setInterval(function () {
      if (state.started) spawnSteam(1, 0);
    }, 1500);
  }

  function currentTrain() {
    return WORLDS[state.worldIdx].trains[state.trainIdx];
  }

  function renderTrain(animateEntry) {
    const world = WORLDS[state.worldIdx];
    const train = currentTrain();
    setScene(train.scene || world.scene);

    trainRig.classList.remove("is-departing", "is-rolling", "is-entering");
    trainRig.classList.toggle("is-five-cars", train.pattern.length >= 4);

    let carsHtml = "";
    train.pattern.forEach(function (item, idx) {
      carsHtml +=
        '<div class="cargo-car" data-car-idx="' + idx + '">' +
          '<div class="cargo-slot"><div class="cargo-item-wrap">' + window.PatternArt.renderItem(item) + "</div></div>" +
          window.PatternArt.renderCarBase(false) +
        "</div>";
    });
    // Empty glowing target car at the end
    carsHtml +=
      '<div class="cargo-car is-target" id="targetCar" data-car-idx="' + train.pattern.length + '">' +
        '<div class="cargo-slot" id="targetSlot"><span class="target-qmark">?</span></div>' +
        window.PatternArt.renderCarBase(true) +
      "</div>";

    trainCars.innerHTML = carsHtml;

    // Choice dock (3 huge squishy buttons)
    let choicesHtml = "";
    train.choices.forEach(function (item) {
      choicesHtml +=
        '<button type="button" class="choice-btn" data-choice="' + item + '" aria-label="' + item + '">' +
          window.PatternArt.renderItem(item) +
        "</button>";
    });
    choiceTray.innerHTML = choicesHtml;

    // Wire tap & drag-and-drop on every choice button
    choiceTray.querySelectorAll(".choice-btn").forEach(function (btn) {
      wireChoiceButton(btn);
    });

    renderWorldSwitcher();
    renderProgressRibbon();

    if (animateEntry) {
      void trainRig.offsetWidth;
      trainRig.classList.add("is-entering");
      spawnSteam(4, 130);
      setTimeout(function () {
        trainRig.classList.remove("is-entering");
      }, 900);
    }
  }

  async function speakPattern(includeWorldIntro) {
    const world = WORLDS[state.worldIdx];
    const train = currentTrain();
    const steps = [];
    if (includeWorldIntro) {
      steps.push({ key: world.introClip, carIdx: -1, pauseMs: 280 });
    }
    train.pattern.forEach(function (item, idx) {
      steps.push({ key: item, carIdx: idx, pauseMs: 140 });
    });
    steps.push({ key: "what_next", carIdx: train.pattern.length, pauseMs: 0 });

    replayBtn.classList.add("is-speaking");
    await window.PatternAudio.saySequence(steps, function (step, _i, active) {
      if (step.carIdx < 0) return;
      const car = trainCars.querySelector('[data-car-idx="' + step.carIdx + '"]');
      if (car) car.classList.toggle("is-spoken", active);
    });
    replayBtn.classList.remove("is-speaking");
    trainCars.querySelectorAll(".is-spoken").forEach(function (el) {
      el.classList.remove("is-spoken");
    });
  }

  function handleAnswer(choiceItem, btnEl) {
    if (state.busy) return;
    window.PatternAudio.unlock();
    const train = currentTrain();

    if (choiceItem === train.answer) {
      state.busy = true;
      window.PatternAudio.stopVoice();
      window.PatternAudio.playCouple();

      // Snap the chosen cargo into the glowing empty car
      const targetCar = document.getElementById("targetCar");
      const targetSlot = document.getElementById("targetSlot");
      if (targetCar && targetSlot) {
        targetCar.classList.remove("is-target", "is-drag-over");
        targetCar.classList.add("is-filled", "is-just-coupled");
        targetSlot.innerHTML = '<div class="cargo-item-wrap">' + window.PatternArt.renderItem(choiceItem) + "</div>";
        const rect = targetSlot.getBoundingClientRect();
        const stageRect = document.getElementById("stage").getBoundingClientRect();
        burstStars(rect.left + rect.width / 2 - stageRect.left, rect.top + rect.height / 2 - stageRect.top, 22);
      }
      if (btnEl) btnEl.classList.add("is-picked");

      // Record progress
      if (state.trainIdx + 1 > state.completed[state.worldIdx]) {
        state.completed[state.worldIdx] = state.trainIdx + 1;
      }
      renderWorldSwitcher();
      renderProgressRibbon();

      // Whistle + celebrate + chug away across the bridge!
      setTimeout(function () {
        window.PatternAudio.playChime();
        window.PatternAudio.playWhistle();
        spawnSteam(8, 120);
        const clip = CELEBRATE_CLIPS[state.celebrateCount % CELEBRATE_CLIPS.length];
        state.celebrateCount++;
        window.PatternAudio.sayClip(clip);
      }, 260);

      setTimeout(function () {
        trainRig.classList.add("is-rolling", "is-departing");
        window.PatternAudio.playChug(1850);
        spawnSteam(10, 160);
      }, 720);

      setTimeout(function () {
        advanceAfterTrain();
      }, 2800);
    } else {
      // Zero-penalty gentle shake + warm hint + rhythmic pattern replay
      window.PatternAudio.playWrong();
      if (btnEl) {
        btnEl.classList.remove("is-wrong");
        void btnEl.offsetWidth;
        btnEl.classList.add("is-wrong");
      }
      replayHintAndPattern();
    }
  }

  async function replayHintAndPattern() {
    replayBtn.classList.add("is-speaking");
    await window.PatternAudio.sayClip("hint");
    if (!state.busy) {
      await speakPattern(false);
    }
    replayBtn.classList.remove("is-speaking");
  }

  function advanceAfterTrain() {
    const world = WORLDS[state.worldIdx];
    if (state.trainIdx + 1 < world.trains.length) {
      state.trainIdx++;
      state.busy = false;
      renderTrain(true);
      setTimeout(function () {
        speakPattern(false);
      }, 650);
    } else {
      // World complete celebration!
      const stageRect = document.getElementById("stage").getBoundingClientRect();
      burstStars(stageRect.width * 0.5, stageRect.height * 0.35, 36);
      celebrateTitle.textContent = world.name + " Complete!";
      celebrateOverlay.classList.add("is-open");
      celebrateOverlay.setAttribute("aria-hidden", "false");
      window.PatternAudio.playChime();
      window.PatternAudio.sayClip("world_done");
    }
  }

  function switchWorld(idx) {
    state.worldIdx = idx;
    state.trainIdx = 0;
    state.busy = false;
    celebrateOverlay.classList.remove("is-open");
    celebrateOverlay.setAttribute("aria-hidden", "true");
    window.PatternAudio.stopVoice();
    renderTrain(true);
    setTimeout(function () {
      speakPattern(true);
    }, 650);
  }

  /* ===== Tap + Drag-and-Drop Pointer Handling ===== */
  function isOverTarget(clientX, clientY) {
    const targetCar = document.getElementById("targetCar");
    if (!targetCar) return false;
    const r = targetCar.getBoundingClientRect();
    const pad = 34; // generous 4-year-old drop zone
    return (
      clientX >= r.left - pad &&
      clientX <= r.right + pad &&
      clientY >= r.top - pad &&
      clientY <= r.bottom + pad
    );
  }

  function wireChoiceButton(btn) {
    const choiceItem = btn.getAttribute("data-choice");

    btn.addEventListener("pointerdown", function (e) {
      if (state.busy) return;
      e.preventDefault();
      window.PatternAudio.unlock();
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      dragState = {
        btn: btn,
        item: choiceItem,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
    });

    btn.addEventListener("pointermove", function (e) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) > 12) {
        dragState.moved = true;
        btn.classList.add("is-dragging");
        dragGhost.innerHTML = window.PatternArt.renderItem(choiceItem);
        dragGhost.classList.add("is-visible");
      }
      if (dragState.moved) {
        dragGhost.style.left = e.clientX + "px";
        dragGhost.style.top = e.clientY + "px";
        const targetCar = document.getElementById("targetCar");
        if (targetCar) {
          targetCar.classList.toggle("is-drag-over", isOverTarget(e.clientX, e.clientY));
        }
      }
    });

    function finishPointer(e, canceled) {
      if (!dragState || dragState.pointerId !== e.pointerId) return;
      const ds = dragState;
      dragState = null;
      ds.btn.classList.remove("is-dragging");
      dragGhost.classList.remove("is-visible");
      const targetCar = document.getElementById("targetCar");
      if (targetCar) targetCar.classList.remove("is-drag-over");
      if (canceled) return;

      if (!ds.moved) {
        // Direct tap!
        handleAnswer(ds.item, ds.btn);
      } else if (isOverTarget(e.clientX, e.clientY)) {
        // Dropped onto the empty car!
        handleAnswer(ds.item, ds.btn);
      }
    }

    btn.addEventListener("pointerup", function (e) { finishPointer(e, false); });
    btn.addEventListener("pointercancel", function (e) { finishPointer(e, true); });
  }

  /* ===== Top Controls & Startup ===== */
  document.querySelectorAll(".world-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.PatternAudio.unlock();
      const idx = Number(btn.getAttribute("data-world"));
      switchWorld(idx);
    });
  });

  replayBtn.addEventListener("click", function () {
    if (state.busy) return;
    window.PatternAudio.unlock();
    speakPattern(false);
  });

  startBtn.addEventListener("click", function () {
    window.PatternAudio.unlock();
    state.started = true;
    splashOverlay.classList.remove("is-open");
    splashOverlay.setAttribute("aria-hidden", "true");
    window.PatternAudio.playWhistle();
    spawnSteam(6, 110);
    setTimeout(function () {
      speakPattern(true);
    }, 520);
  });

  nextWorldBtn.addEventListener("click", function () {
    window.PatternAudio.unlock();
    const nextIdx = (state.worldIdx + 1) % WORLDS.length;
    switchWorld(nextIdx);
  });

  // Boot initial visual scene immediately behind the splash
  initEngine();
  renderTrain(false);
})();
