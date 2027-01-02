/* Lafayette's Voyage to America — canvas voyage game
   Stewart Homeschooling Resources */
(function () {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const hudStage = document.getElementById("stageName");
  const hudStars = document.getElementById("starHud");
  const hudGoal = document.getElementById("goalHud");
  const guideText = document.getElementById("guideText");
  const $ = (s) => document.querySelector(s);

  const LINES = {
    home: "Bijou the ship cat here. We will pack, sail, make a friend, share a winter, and finish at Yorktown.",
    pack: "Drag the useful crates into the hold. Leave the fancy teapot on the dock. Count as you pack.",
    packFact: "Lafayette bought his own ship and named it La Victoire, which means Victory.",
    packFail: "That teapot tried to captain the ship. It has no sea legs. Pack the useful crates again.",
    packWin: "The hold is packed. La Victoire can sail.",
    sail: "Steer with your finger. Drag the sail to catch the wind, and slip around the storm clouds.",
    sailFact: "Lafayette sailed from France in 1777, when he was 19 years old.",
    sailFail: "A wave tipped my whiskers. The ship did a polite spin. Steer again.",
    sailWin: "America is ahead. The long crossing is done.",
    friend: "Find Washington's camp. Drag Lafayette along the path, and bring the letter to the general.",
    friendFact: "George Washington became like a father to Lafayette.",
    friendFail: "We wandered into a picnic of very confused geese. Follow the path again.",
    friendWin: "Washington welcomes the young marquis.",
    camp: "Valley Forge is cold. Drag blankets, wood, and food to the soldiers, and keep the fire glowing.",
    campFact: "Lafayette stayed with the army at Valley Forge in the winter.",
    campFail: "A blanket landed on my head, and I became a very small tent. Share again.",
    campWin: "The camp is warmer. The soldiers can rest.",
    york: "Yorktown is a map puzzle. Drag the French fleet to the bay, and the armies to the land.",
    yorkFact: "French ships and soldiers helped America at Yorktown in 1781.",
    yorkFail: "The fleet sailed into a painting of a teacup. Maps work better. Place them again.",
    yorkWin: "The fleet and the armies meet. Yorktown can be won.",
    quiz: "Hero quiz. Drag the true answer to me.",
    quizFact: "Lafayette is called the hero of two worlds, America and France.",
    quizFail: "That answer brought a snowball to a summer picnic. Try a true one.",
    quizWin: "You can tell why France helped, and why the friendship mattered.",
    results: "The voyage is finished. Here are your stars and the facts you carried.",
    easy: "Easy is gentle. Storms are sleepy, and nobody fails.",
    normal: "Normal asks for careful steering and fair sharing.",
    challenge: "Challenge adds a timer and fussier storms.",
    count: "That makes another crate in the hold."
  };

  const FACTS = [LINES.packFact, LINES.sailFact, LINES.friendFact, LINES.campFact, LINES.yorkFact, LINES.quizFact];
  const QUIZ = [
    { q: "How old was Lafayette when he sailed?", good: "19", bad: ["90", "4"] },
    { q: "What was the ship named?", good: "La Victoire", bad: ["The Mayflower", "A bathtub"] },
    { q: "Who became like a father to him?", good: "Washington", bad: ["A goose", "King George"] },
    { q: "Where did he stay in the cold winter?", good: "Valley Forge", bad: ["The moon", "A beach"] },
    { q: "Why is he the hero of two worlds?", good: "America and France", bad: ["Two hats", "Two ships"] }
  ];

  const imgs = {};
  const srcs = {
    hero: "img/hero.webp", ship: "img/ship.webp", voyage: "img/voyage.webp", map: "img/map.webp",
    washington: "img/washington.webp", valley: "img/valleyforge.webp", york: "img/yorktown.webp",
    two: "img/twoworlds.webp", sea: "img/sea.webp", bijou: "img/bijou.webp", victoire: "img/victoire.webp",
    crate: "img/crate.webp"
  };

  let W = 960, H = 540, dpr = 1;
  let diff = "normal", muted = false, lastLine = LINES.home;
  let AC = null, master = null, amb = null;
  let stars = [0, 0, 0, 0, 0, 0], fails = 0, stage = -1, mode = "home";
  let shake = 0, parts = [], keys = {}, pointer = { x: 0, y: 0, down: false };
  let drag = null, state = {}, last = 0, running = false;

  function loadImages() {
    return Promise.all(Object.keys(srcs).map((k) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { imgs[k] = im; res(); };
      im.onerror = () => res();
      im.src = srcs[k];
    })));
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(320, Math.floor(r.width));
    H = Math.max(240, Math.floor(r.height));
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function audio() {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      AC = new C();
      master = AC.createGain();
      master.gain.value = muted ? 0 : 0.8;
      master.connect(AC.destination);
    }
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function tone(f, dur, type, vol, slide) {
    const c = audio(); if (!c || muted) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol) {
    const c = audio(); if (!c || muted) return;
    const n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = c.createBufferSource(), g = c.createGain();
    src.buffer = buf; g.gain.value = vol || 0.04; src.connect(g); g.connect(master); src.start();
  }
  function sting() { tone(392, 0.14, "triangle", 0.06); setTimeout(() => tone(523, 0.2, "sine", 0.06), 100); }
  function startAmbient() {
    const c = audio(); if (!c || amb) return;
    amb = c.createOscillator(); const g = c.createGain();
    amb.type = "sine"; amb.frequency.value = 98; g.gain.value = 0.012;
    amb.connect(g); g.connect(master); amb.start();
  }

  function say(key) {
    const text = LINES[key] || key;
    lastLine = text;
    guideText.textContent = text;
    if (muted || !window.SHRSpeech) return;
    const clip = (window.SHR_CLIPS || {})[text];
    const opts = { text: text, rate: 0.92 };
    if (clip && SHRSpeech.play) SHRSpeech.play(clip, opts);
    else if (SHRSpeech.speak) SHRSpeech.speak(text, opts);
  }

  function burst(x, y, color, n) {
    for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 160, vy: -30 - Math.random() * 120, life: 0.5, color });
  }
  function difficulty() {
    if (diff === "easy") return { speed: 0.7, fail: false, timer: 0 };
    if (diff === "challenge") return { speed: 1.35, fail: true, timer: 1 };
    return { speed: 1, fail: true, timer: 0 };
  }
  function setHud(name, goal) {
    hudStage.textContent = name;
    hudGoal.textContent = goal || "";
    hudStars.textContent = stars.map((s) => (s ? "★" : "☆")).join("");
  }
  function hit(ax, ay, bx, by, r) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy < r * r; }

  function showHome() {
    mode = "home";
    document.body.dataset.view = "home";
    $("#v-home").classList.add("on");
    $("#v-play").classList.remove("on");
    if (window.SHRSpeech) SHRSpeech.stop();
  }
  function showPlay() {
    mode = "play";
    document.body.dataset.view = "play";
    $("#v-home").classList.remove("on");
    $("#v-play").classList.add("on");
    requestAnimationFrame(() => resize()); startAmbient();
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }

  function startStage(i) {
    stage = i; fails = 0; parts = []; shake = 0; drag = null;
    if (i === 0) {
      state = { crates: [], packed: 0, need: diff === "easy" ? 4 : diff === "challenge" ? 7 : 6 };
      for (let n = 0; n < state.need; n++) state.crates.push({ x: 70 + n * 70, y: H * 0.72, good: true, homeX: 70 + n * 70 });
      state.crates.push({ x: W - 80, y: H * 0.72, good: false, homeX: W - 80 });
      setHud("Pack the hold", "0 of " + state.need);
      say("pack");
    } else if (i === 1) {
      state = { x: 80, y: H * 0.55, sail: 0.6, storm: 0, dist: 0 };
      setHud("Atlantic crossing", "Sail to America");
      say("sail");
    } else if (i === 2) {
      state = { x: 60, y: H * 0.7, path: 0 };
      setHud("Meet Washington", "Follow the path");
      say("friend");
    } else if (i === 3) {
      state = { items: [], shared: 0, need: diff === "easy" ? 5 : diff === "challenge" ? 9 : 7, fire: 0.4 };
      const kinds = ["blanket", "wood", "food"];
      for (let n = 0; n < state.need; n++) state.items.push({ x: 50 + (n % 3) * 70, y: H * 0.78, kind: kinds[n % 3], done: false });
      state.folk = [];
      for (let n = 0; n < state.need; n++) state.folk.push({ x: W * 0.45 + (n % 3) * 70, y: H * 0.42 + Math.floor(n / 3) * 70, got: false });
      setHud("Valley Forge", "Share supplies");
      say("camp");
    } else if (i === 4) {
      state = {
        pieces: [
          { id: "fleet", x: 80, y: H * 0.7, tx: W * 0.72, ty: H * 0.38, placed: false },
          { id: "army", x: 80, y: H * 0.5, tx: W * 0.4, ty: H * 0.55, placed: false },
          { id: "french", x: 80, y: H * 0.3, tx: W * 0.55, ty: H * 0.62, placed: false }
        ]
      };
      setHud("Yorktown map", "Place fleet and armies");
      say("york");
    } else if (i === 5) {
      state = { qi: 0, cards: [] };
      spawnQuiz();
      setHud("Hero quiz", "Drag the true answer");
      say("quiz");
    } else {
      mode = "results";
      document.body.dataset.view = "results";
      say("results");
    }
  }

  function spawnQuiz() {
    const item = QUIZ[state.qi];
    const labels = [item.good].concat(item.bad);
    for (let i = labels.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = labels[i]; labels[i] = labels[j]; labels[j] = t; }
    state.cards = labels.map((label, i) => ({ x: W * (0.22 + i * 0.28), y: H * 0.64, label: label, good: label === item.good }));
  }

  function fail(line) {
    shake = 10; noise(0.16, 0.05); tone(160, 0.18, "sawtooth", 0.04, 80);
    if (!difficulty().fail) { burst(W / 2, H / 2, "#ffe08a", 8); return; }
    fails += 1; say(line);
    setTimeout(() => { if (mode === "play") startStage(stage); }, 900);
  }
  function winStage(line) {
    let s = fails >= 2 ? 1 : fails === 1 ? 2 : 3;
    stars[stage] = s; sting(); burst(W / 2, H * 0.4, "#ffd36a", 16); say(line);
    setTimeout(() => startStage(stage + 1), 1100);
  }

  function update(dt) {
    const d = difficulty();
    state.time = (state.time || 0) + dt;
    if (shake > 0) shake = Math.max(0, shake - dt * 18);
    parts.forEach((p) => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; });
    parts = parts.filter((p) => p.life > 0);
    if (stage === 0) updatePack(dt, d);
    else if (stage === 1) updateSail(dt, d);
    else if (stage === 2) updateFriend(dt, d);
    else if (stage === 3) updateCamp(dt, d);
    else if (stage === 4) updateYork(dt, d);
    else if (stage === 5) updateQuizDrag();
  }

  function updatePack(dt, d) {
    if (drag && pointer.down) { drag.x = pointer.x; drag.y = pointer.y; }
    setHud("Pack the hold", state.packed + " of " + state.need);
  }
  function updateSail(dt, d) {
    state.storm += dt * d.speed;
    if (pointer.down) {
      state.y += (pointer.y - state.y) * Math.min(1, dt * 4);
      state.sail = Math.max(0.3, Math.min(1.2, state.sail + (pointer.x - W * 0.5) * 0.0008));
    }
    if (keys.ArrowUp) state.y -= 80 * dt;
    if (keys.ArrowDown) state.y += 80 * dt;
    state.y = Math.max(H * 0.28, Math.min(H * 0.78, state.y));
    state.sailTime = (state.sailTime || 0) + dt;
    state.x += (8 + state.sail * 10) * d.speed * dt;
    if (state.x > W - 40 && state.sailTime < (diff === "easy" ? 25 : 55)) state.x = W - 40;
    state.dist += dt;
    const stormY = H * (0.4 + Math.sin(state.storm) * 0.18);
    if (Math.abs(state.y - stormY) < 36 && (state.storm % 4) < 1.2) { fail("sailFail"); return; }
    if (state.sailTime >= (diff === "easy" ? 25 : 55) && state.x >= W - 70) winStage("sailWin");
    setHud("Atlantic crossing", Math.min(100, Math.floor(state.x / W * 100)) + "%");
  }
  function updateFriend(dt, d) {
    if (pointer.down) {
      state.x += (pointer.x - state.x) * Math.min(1, dt * 6);
      state.y += (pointer.y - state.y) * Math.min(1, dt * 6);
    }
    if (keys.ArrowRight) state.x += 90 * dt;
    const pathY = H * 0.62 + Math.sin(state.x * 0.01) * 30;
    if (Math.abs(state.y - pathY) > 70 * (diff === "easy" ? 1.6 : 1)) { fail("friendFail"); return; }
    if (state.x > W * 0.82) winStage("friendWin");
  }
  function updateCamp(dt, d) {
    state.fire = Math.max(0.15, state.fire - dt * 0.03 * d.speed);
    if (drag && pointer.down) { drag.x = pointer.x; drag.y = pointer.y; }
    if (state.fire < 0.18 && d.fail) { fail("campFail"); return; }
    if (state.shared >= state.need) winStage("campWin");
    setHud("Valley Forge", state.shared + " of " + state.need + " shared");
  }
  function updateYork(dt, d) {
    if (drag && pointer.down) { drag.x = pointer.x; drag.y = pointer.y; }
    if (state.pieces.every((p) => p.placed)) winStage("yorkWin");
  }
  function updateQuizDrag() {
    if (drag && pointer.down) { drag.x = pointer.x; drag.y = pointer.y; }
  }

  function drawBg(key) {
    const im = imgs[key] || imgs.hero;
    if (im) ctx.drawImage(im, 0, 0, W, H);
    else { ctx.fillStyle = "#102038"; ctx.fillRect(0, 0, W, H); }
    ctx.fillStyle = "rgba(8,16,32,.25)"; ctx.fillRect(0, 0, W, H);
  }
  function sprite(key, x, y, w, h) {
    const im = imgs[key]; if (!im) return;
    ctx.drawImage(im, x - w / 2, y - h / 2, w, h);
  }

  function draw() {
    ctx.save();
    if (shake) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    if (mode === "results") drawResults();
    else if (stage === 0) drawPack();
    else if (stage === 1) drawSail();
    else if (stage === 2) drawFriend();
    else if (stage === 3) drawCamp();
    else if (stage === 4) drawYork();
    else if (stage === 5) drawQuiz();
    parts.forEach((p) => { ctx.globalAlpha = Math.max(0, p.life * 2); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; });
    ctx.restore();
  }

  function drawPack() {
    drawBg("ship");
    ctx.fillStyle = "rgba(20,40,70,.62)";
    ctx.fillRect(W * 0.55, H * 0.28, W * 0.38, H * 0.42);
    ctx.strokeStyle = "#e0b14a";
    ctx.lineWidth = 3;
    ctx.strokeRect(W * 0.55, H * 0.28, W * 0.38, H * 0.42);
    ctx.fillStyle = "#fff"; ctx.font = "800 16px Nunito, sans-serif";
    ctx.fillText("Hold", W * 0.58, H * 0.32);
    state.crates.forEach((c) => sprite("crate", c.x, c.y, 58, 58));
    sprite("bijou", 48, H - 64, 70, 70);
  }
  function drawSail() {
    if (imgs.sea) ctx.drawImage(imgs.sea, -((state.dist * 30) % W), 0, W, H);
    if (imgs.sea) ctx.drawImage(imgs.sea, W - ((state.dist * 30) % W), 0, W, H);
    const stormY = H * (0.4 + Math.sin(state.storm) * 0.18);
    ctx.fillStyle = "rgba(40,50,70,.55)";
    ctx.beginPath(); ctx.ellipse(W * 0.62, stormY, 70, 28, 0, 0, Math.PI * 2); ctx.fill();
    const bob = Math.sin(state.dist * 4) * 5;
    sprite("victoire", state.x, state.y + bob, 180, 120);
  }
  function drawFriend() {
    drawBg("washington");
    ctx.strokeStyle = "rgba(255,230,160,.7)"; ctx.lineWidth = 8; ctx.beginPath();
    for (let x = 0; x < W; x += 12) {
      const y = H * 0.62 + Math.sin(x * 0.01) * 30;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    sprite("bijou", state.x, state.y, 64, 64);
  }
  function drawCamp() {
    drawBg("valley");
    ctx.fillStyle = "rgba(255,160,60," + state.fire + ")";
    ctx.beginPath(); ctx.arc(W * 0.5, H * 0.7, 24 + state.fire * 16, 0, Math.PI * 2); ctx.fill();
    state.folk.forEach((f) => { ctx.fillStyle = f.got ? "#ffe08a" : "#d9e4f5"; ctx.beginPath(); ctx.arc(f.x, f.y, 16, 0, Math.PI * 2); ctx.fill(); });
    state.items.forEach((it) => { if (!it.done) sprite("crate", it.x, it.y, 46, 46); });
  }
  function drawYork() {
    drawBg("map");
    state.pieces.forEach((p) => {
      ctx.strokeStyle = "rgba(255,230,150,.8)"; ctx.strokeRect(p.tx - 36, p.ty - 24, 72, 48);
      ctx.fillStyle = "#fff"; ctx.font = "800 13px Nunito, sans-serif"; ctx.fillText(p.id, p.tx - 20, p.ty - 30);
      sprite(p.id === "fleet" ? "victoire" : "crate", p.x, p.y, p.id === "fleet" ? 90 : 50, p.id === "fleet" ? 60 : 50);
    });
  }
  function drawQuiz() {
    drawBg("two");
    ctx.fillStyle = "#fff"; ctx.font = "800 20px Nunito, sans-serif";
    ctx.fillText(QUIZ[state.qi].q, 18, 40);
    state.cards.forEach((c) => {
      sprite("crate", c.x, c.y, 70, 70);
      ctx.fillStyle = "#fff"; ctx.font = "800 14px Nunito, sans-serif";
      ctx.fillText(c.label, c.x - 34, c.y + 50);
    });
    sprite("bijou", W * 0.5, H * 0.28, 80, 80);
  }
  function drawResults() {
    drawBg("two");
    ctx.fillStyle = "rgba(8,16,32,.55)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#fff"; ctx.font = "800 28px Fraunces, serif";
    ctx.fillText("Hero of two worlds", 24, 48);
    ctx.font = "800 18px Nunito, sans-serif";
    ctx.fillText(stars.reduce((a, b) => a + b, 0) + " stars this voyage", 24, 82);
    FACTS.forEach((f, i) => ctx.fillText((i + 1) + ". " + f, 24, 120 + i * 28));
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    if (mode === "play" && stage >= 0 && stage <= 5) update(dt);
    if (mode === "play" || mode === "results") draw();
    requestAnimationFrame(frame);
  }

  function localPoint(e) {
    const r = canvas.getBoundingClientRect();
    const src = e.touches ? (e.touches[0] || e.changedTouches[0]) : e;
    return { x: (src.clientX - r.left) * (W / r.width), y: (src.clientY - r.top) * (H / r.height) };
  }
  function onDown(e) {
    if (mode !== "play") return;
    const p = localPoint(e); pointer.down = true; pointer.x = p.x; pointer.y = p.y;
    audio(); if (window.SHRSpeech) SHRSpeech.unlockPlayback();
    if (stage === 0) drag = state.crates.find((c) => hit(p.x, p.y, c.x, c.y, 34)) || null;
    if (stage === 3) drag = state.items.find((c) => !c.done && hit(p.x, p.y, c.x, c.y, 30)) || null;
    if (stage === 4) drag = state.pieces.find((c) => !c.placed && hit(p.x, p.y, c.x, c.y, 40)) || null;
    if (stage === 5) drag = state.cards.find((c) => hit(p.x, p.y, c.x, c.y, 40)) || null;
  }
  function onMove(e) { if (!pointer.down) return; const p = localPoint(e); pointer.x = p.x; pointer.y = p.y; }
  function onUp() {
    if (stage === 0 && drag) {
      if (!drag.good && drag.x > W * 0.55) fail("packFail");
      else if (drag.good && drag.x > W * 0.55 && drag.y > H * 0.28 && drag.y < H * 0.72) {
        drag.x = -100; state.packed += 1; tone(660, 0.08, "triangle", 0.05); burst(W * 0.7, H * 0.45, "#ffe08a", 6);
        if (state.packed === 1) say("packFact");
        if (state.packed >= state.need) winStage("packWin");
      } else { drag.x = drag.homeX; drag.y = H * 0.72; }
      drag = null;
    }
    if (stage === 3 && drag) {
      const folk = state.folk.find((f) => !f.got && hit(drag.x, drag.y, f.x, f.y, 28));
      if (folk) { folk.got = true; drag.done = true; state.shared += 1; state.fire = Math.min(1, state.fire + 0.15); tone(520, 0.08, "sine", 0.05); }
      drag = null;
    }
    if (stage === 4 && drag) {
      if (hit(drag.x, drag.y, drag.tx, drag.ty, 48)) { drag.placed = true; drag.x = drag.tx; drag.y = drag.ty; tone(700, 0.08, "sine", 0.05); }
      drag = null;
    }
    if (stage === 5 && drag) {
      if (hit(drag.x, drag.y, W * 0.5, H * 0.28, 70)) {
        if (drag.good) {
          state.qi += 1;
          if (state.qi >= QUIZ.length) winStage("quizWin");
          else { spawnQuiz(); say("quizFact"); }
        } else fail("quizFail");
      }
      drag = null;
    }
    pointer.down = false;
  }

  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("keydown", (e) => { keys[e.key] = true; });
  window.addEventListener("keyup", (e) => { keys[e.key] = false; });
  window.addEventListener("resize", resize);

  function setDiff(next) {
    diff = next;
    document.querySelectorAll("#diffRow button").forEach((b) => {
      const on = b.dataset.diff === next;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    say(next);
  }
  document.querySelectorAll("#diffRow button").forEach((b) => b.addEventListener("click", () => setDiff(b.dataset.diff)));
  $("#startBtn").addEventListener("click", () => { stars = [0, 0, 0, 0, 0, 0]; showPlay(); startStage(0); });
  $("#homeBtn").addEventListener("click", showHome);
  $("#homeSpeak").addEventListener("click", () => say("home"));
  $("#helpBtn").addEventListener("click", () => say(lastLine));
  $("#muteBtn").addEventListener("click", () => {
    muted = !muted; if (master) master.gain.value = muted ? 0 : 0.8;
    if (muted && window.SHRSpeech) SHRSpeech.stop();
    $("#muteBtn").textContent = muted ? "Muted" : "Mute";
  });
  $("#creditsBtn").addEventListener("click", () => {
    $("#modalCard").innerHTML = "<h2>About this voyage</h2><p>In 1777, 19-year-old Lafayette bought La Victoire and sailed to America. He served with Washington, stayed at Valley Forge, and stood with French help at Yorktown. Bijou is a game guide, not a historical person.</p><button class='go-btn' id='closeModal'>Close</button>";
    $("#modal").classList.add("open");
    $("#closeModal").onclick = () => $("#modal").classList.remove("open");
  });

  document.body.dataset.view = "home";
  loadImages().then(resize);
  window.SHR_GAME = {
    start(next) { if (next) setDiff(next); stars = [0, 0, 0, 0, 0, 0]; showPlay(); startStage(0); },
    stage() { return stage; },
    mode() { return mode; },
    win() {
      const lines = ["packWin", "sailWin", "friendWin", "campWin", "yorkWin", "quizWin"];
      if (stage >= 0 && stage < 6) winStage(lines[stage]);
    },
    lines: LINES
  };
})();
