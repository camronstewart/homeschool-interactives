/* Paul Revere's Midnight Ride — canvas night-ride game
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
    home: "Glim the lantern here. Tonight we climb, row, ride, and gallop. Pick Easy, Normal, or Challenge, then begin.",
    steeple: "The Old North Church needs two lanterns. Drag me up the steeple, and hide when the patrol light sweeps.",
    steepleFact: "Two lanterns meant the British were coming by sea.",
    steepleFail: "Whoops, the light found us. The sexton hid the lantern under a hymn book. Try the climb again.",
    steepleWin: "Two lanterns shine. Charlestown can see the signal.",
    row: "Now row to Charlestown. Swipe to stroke the muffled oars, and slip past the Somerset's lantern beam.",
    rowFact: "Paul Revere rowed to Charlestown with muffled oars.",
    rowFail: "Splash. An oar bonked a sleepy duck, and the duck filed a complaint. Row again, quieter.",
    rowWin: "The boat slips across the dark river. A horse is waiting.",
    ride: "Ride toward Lexington. Swipe up to jump fences, drag to pick the road, and tap doors to wake the houses.",
    rideFact: "Revere rode through Medford toward Lexington to warn the towns.",
    rideFail: "The horse sat down in a puddle and refused to be a hero. Shake the reins and ride again.",
    rideWin: "Lexington is awake. Dawes and Prescott are just ahead.",
    relay: "Meet Dawes and Prescott. Drag the message pouch to each rider before the patrol arrives.",
    relayFact: "William Dawes rode by land, and Doctor Samuel Prescott carried the warning on to Concord.",
    relayFail: "The pouch landed in a butter churn. Delicious, but not a warning. Pass it again.",
    relayWin: "The message is moving. Prescott can ride on.",
    poem: "Longfellow's poem gallops. Tap or press space when the beat ring kisses the lantern.",
    poemFact: "The poem begins, Listen my children, and you shall hear of the midnight ride of Paul Revere.",
    poemFail: "The horse did a little dance instead of a gallop. Catch the beat and try the poem again.",
    poemWin: "That gallop had a beat. The poem can ride too.",
    quiz: "Lantern quiz. Drag the true lantern to me. Leave the silly ones in the dark.",
    quizFact: "The real night had more than one rider, and Revere was stopped before Concord.",
    quizFail: "That lantern told a tall tale about a dragon. Drag a true one.",
    quizWin: "You kept the night straight. The towns were warned.",
    retry: "No harm done. Shake it off and try this part again.",
    results: "The ride is finished. Here are your stars and the facts you carried.",
    easy: "Easy is gentle. Patrols are sleepy, and nobody fails.",
    normal: "Normal asks for timing and a steady hand.",
    challenge: "Challenge adds a timer and fussier patrols. Stay sharp.",
    jump: "Up and over.",
    door: "Knock knock. The Regulars are coming out.",
    forkGood: "That road leads toward Lexington.",
    forkBad: "That lane wanders off to a sleepy cow. Come back to the Lexington road."
  };

  const FACTS = [
    LINES.steepleFact,
    LINES.rowFact,
    LINES.rideFact,
    LINES.relayFact,
    LINES.poemFact,
    LINES.quizFact
  ];

  const QUIZ = [
    { q: "How many lanterns meant by sea?", good: "Two", bad: ["One", "Seven"] },
    { q: "Who waited in Charlestown?", good: "Paul Revere", bad: ["A dragon", "King George"] },
    { q: "Who rode by land from Boston?", good: "William Dawes", bad: ["A pirate", "A cow"] },
    { q: "Who rode on to Concord?", good: "Samuel Prescott", bad: ["The church bell", "A duck"] },
    { q: "Did Revere ride alone to Concord?", good: "No, friends rode too", bad: ["Yes, all alone", "He took a boat"] }
  ];

  const POEM = [
    "Listen, my children, and you shall hear",
    "Of the midnight ride of Paul Revere"
  ];

  const imgs = {};
  const imgSrc = {
    sky: "img/sky.webp",
    hero: "img/hero.webp",
    lanterns: "img/lanterns.webp",
    row: "img/row.webp",
    ride: "img/ride.webp",
    map: "img/map.webp",
    lexington: "img/lexington.webp",
    poem: "img/poem.webp",
    dawn: "img/dawn.webp",
    glim: "img/glim.webp",
    horse: "img/horse.webp",
    rider: "img/rider.webp",
    boat: "img/boat.webp",
    house: "img/house.webp"
  };

  let W = 960, H = 540, dpr = 1;
  let diff = "normal";
  let muted = false;
  let lastLine = LINES.home;
  let AC = null, master = null, amb = null;
  let stars = [0, 0, 0, 0, 0, 0];
  let fails = 0;
  let stage = -1;
  let mode = "home";
  let shake = 0;
  let parts = [];
  let keys = {};
  let pointer = { x: 0, y: 0, down: false, id: null };
  let drag = null;
  let state = {};
  let last = 0;
  let running = false;

  function loadImages() {
    return Promise.all(Object.keys(imgSrc).map((k) => new Promise((res) => {
      const im = new Image();
      im.onload = () => { imgs[k] = im; res(); };
      im.onerror = () => res();
      im.src = imgSrc[k];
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

  function tone(freq, dur, type, vol, slide) {
    const c = audio();
    if (!c || muted) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function noise(dur, vol) {
    const c = audio();
    if (!c || muted) return;
    const n = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, n, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = c.createBufferSource();
    const g = c.createGain();
    src.buffer = buf;
    g.gain.value = vol || 0.05;
    src.connect(g); g.connect(master); src.start();
  }

  function sting() {
    tone(523, 0.16, "triangle", 0.07);
    tone(659, 0.18, "triangle", 0.06);
    setTimeout(() => tone(784, 0.28, "sine", 0.07), 120);
  }

  function startAmbient() {
    const c = audio();
    if (!c || amb) return;
    amb = c.createOscillator();
    const g = c.createGain();
    amb.type = "sine";
    amb.frequency.value = 110;
    g.gain.value = 0.015;
    amb.connect(g); g.connect(master); amb.start();
  }

  function say(key) {
    const text = LINES[key] || key;
    lastLine = text;
    guideText.textContent = text;
    if (muted || !window.SHRSpeech) return;
    const clip = (window.SHR_CLIPS || {})[text];
    const opts = { text: text, rate: 0.92, pitch: 1.02 };
    if (clip && SHRSpeech.play) SHRSpeech.play(clip, opts);
    else if (SHRSpeech.speak) SHRSpeech.speak(text, opts);
  }

  function burst(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      parts.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 180,
        vy: -40 - Math.random() * 140,
        life: 0.45 + Math.random() * 0.3,
        color: color
      });
    }
  }

  function difficulty() {
    if (diff === "easy") return { speed: 0.7, fail: false, timer: 0, grace: 1.4 };
    if (diff === "challenge") return { speed: 1.35, fail: true, timer: 1, grace: 0.75 };
    return { speed: 1, fail: true, timer: 0, grace: 1 };
  }

  function setHud(name, goal) {
    hudStage.textContent = name;
    hudGoal.textContent = goal || "";
    hudStars.textContent = stars.map((s, i) => (i < stage ? (s ? "★" : "☆") : "☆")).join("");
  }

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
    requestAnimationFrame(() => resize());
    startAmbient();
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  }

  function startStage(i) {
    stage = i;
    fails = 0;
    parts = [];
    shake = 0;
    drag = null;
    const d = difficulty();
    if (i === 0) {
      state = { y: H * 0.78, x: W * 0.5, lights: 0, need: diff === "easy" ? 2 : 3, sweep: 0, hidden: 0, climb: 0 };
      setHud("Steeple climb", "Hang 2 lanterns");
      say("steeple");
    } else if (i === 1) {
      state = { x: 70, y: H * 0.62, vx: 0, stroke: 0, beam: 0, quiet: 1, dist: 0 };
      setHud("Muffled oars", "Reach Charlestown");
      say("row");
    } else if (i === 2) {
      state = { x: 80, y: 0, vy: 0, scroll: 0, houses: 0, need: diff === "easy" ? 4 : diff === "challenge" ? 8 : 6, fork: 0, onGround: true, road: 0 };
      setHud("Night ride", "Warn the houses");
      say("ride");
    } else if (i === 3) {
      state = { pouch: { x: W * 0.2, y: H * 0.62 }, riders: [
        { x: W * 0.38, y: H * 0.58, got: false, name: "Dawes" },
        { x: W * 0.58, y: H * 0.5, got: false, name: "Revere" },
        { x: W * 0.78, y: H * 0.56, got: false, name: "Prescott" }
      ], patrol: 0, passed: 0 };
      setHud("Lexington relay", "Pass the message");
      say("relay");
    } else if (i === 4) {
      state = { beat: 0, hits: 0, need: diff === "easy" ? 8 : diff === "challenge" ? 16 : 12, window: 0, gallop: 0 };
      setHud("Galloping poem", "Tap the beat");
      say("poem");
    } else if (i === 5) {
      state = { qi: 0, lanterns: [], picked: null };
      spawnQuiz();
      setHud("Lantern quiz", "Drag the true lantern");
      say("quiz");
    } else {
      mode = "results";
      setHud("Ride finished", "");
      say("results");
    }
  }

  function spawnQuiz() {
    const item = QUIZ[state.qi];
    const labels = [item.good].concat(item.bad);
    for (let i = labels.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = labels[i]; labels[i] = labels[j]; labels[j] = t;
    }
    state.lanterns = labels.map((label, i) => ({
      x: W * (0.22 + i * 0.28),
      y: H * 0.62,
      label: label,
      good: label === item.good
    }));
  }

  function fail(line) {
    const d = difficulty();
    shake = 10;
    noise(0.18, 0.06);
    tone(180, 0.2, "sawtooth", 0.04, 90);
    if (!d.fail) {
      burst(W * 0.5, H * 0.5, "#ffe08a", 8);
      return;
    }
    fails += 1;
    say(line);
    setTimeout(() => { if (mode === "play") startStage(stage); }, 900);
  }

  function winStage(line) {
    const d = difficulty();
    let s = 3;
    if (fails >= 2) s = 1;
    else if (fails === 1) s = 2;
    if (d.timer && state.time > 28) s = Math.max(1, s - 1);
    stars[stage] = s;
    sting();
    burst(W * 0.5, H * 0.4, "#ffd36a", 16);
    say(line);
    setTimeout(() => startStage(stage + 1), 1100);
  }

  function hit(ax, ay, bx, by, r) {
    const dx = ax - bx, dy = ay - by;
    return dx * dx + dy * dy < r * r;
  }

  function update(dt) {
    const d = difficulty();
    state.time = (state.time || 0) + dt;
    if (shake > 0) shake = Math.max(0, shake - dt * 18);
    parts.forEach((p) => { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 280 * dt; });
    parts = parts.filter((p) => p.life > 0);

    if (stage === 0) updateSteeple(dt, d);
    else if (stage === 1) updateRow(dt, d);
    else if (stage === 2) updateRide(dt, d);
    else if (stage === 3) updateRelay(dt, d);
    else if (stage === 4) updatePoem(dt, d);
    else if (stage === 5) updateQuiz(dt, d);
  }

  function updateSteeple(dt, d) {
    state.sweep += dt * (0.7 * d.speed);
    const beamX = W * (0.5 + Math.sin(state.sweep) * 0.38);
    if (pointer.down) {
      state.x = pointer.x;
      state.y = pointer.y;
    }
    if (keys.ArrowUp || keys.w) state.y -= 90 * dt;
    if (keys.ArrowDown || keys.s) state.y += 90 * dt;
    state.y = Math.max(H * 0.16, Math.min(H * 0.82, state.y));
    state.x = Math.max(40, Math.min(W - 40, state.x));
    const inShadow = state.x < W * 0.28 || state.x > W * 0.72;
    if (!inShadow && Math.abs(state.x - beamX) < 36 * d.grace && state.y < H * 0.7) {
      fail("steepleFail");
      return;
    }
    if (state.y < H * 0.32 && state.lights < state.need) {
      state.lights += 1;
      state.y = H * 0.7;
      tone(880, 0.12, "sine", 0.07);
      burst(W * 0.5, H * 0.22, "#ffe08a", 10);
      if (state.lights === 1) say("steepleFact");
      if (state.lights >= state.need) winStage("steepleWin");
    }
    setHud("Steeple climb", state.lights + " of " + state.need + " lanterns");
  }

  function updateRow(dt, d) {
    state.beam += dt * (0.9 * d.speed);
    const beam = (Math.sin(state.beam) * 0.5 + 0.5);
    if (keys.ArrowRight || keys.d || (pointer.down && pointer.x > state.x + 20)) {
      state.vx += 40 * dt;
      state.stroke += dt;
    }
    if (pointer.down && Math.abs(pointer.x - state.x) < 80) state.vx += 18 * dt;
    state.vx *= 0.98;
    state.x += (10 + state.vx) * d.speed * dt * 3.2;
    state.y = H * 0.62 + Math.sin(state.x * 0.02) * 8;
    if (state.stroke > 0.45) {
      state.stroke = 0;
      noise(0.08, 0.04);
    }
    const beamX = W * beam;
    if (Math.abs(state.x - beamX) < 50 && state.quiet > 0.2) {
      fail("rowFail");
      return;
    }
    if (state.x > W - 80) winStage("rowWin");
    setHud("Muffled oars", Math.min(100, Math.floor(state.x / W * 100)) + "% across");
  }

  function updateRide(dt, d) {
    const ground = H * 0.72;
    state.scroll += 70 * d.speed * dt;
    if ((keys.ArrowUp || keys[" "] || keys.w) && state.onGround) {
      state.vy = -320;
      state.onGround = false;
      tone(220, 0.08, "triangle", 0.05, 140);
    }
    state.vy += 780 * dt;
    state.y += state.vy * dt;
    if (state.y >= 0) { state.y = 0; state.vy = 0; state.onGround = true; }
    if (keys.ArrowLeft || keys.a) state.road = Math.max(-1, state.road - dt * 2);
    if (keys.ArrowRight || keys.d) state.road = Math.min(1, state.road + dt * 2);
    if (pointer.down) state.road += (pointer.x < W * 0.5 ? -1 : 1) * dt * 1.4;
    state.road = Math.max(-1, Math.min(1, state.road));

    const fenceAt = 420;
    const local = state.scroll % fenceAt;
    if (local > fenceAt - 30 && state.y > -28) {
      fail("rideFail");
      return;
    }
    const houseAt = 260;
    if (Math.floor(state.scroll / houseAt) > state.houses && state.houses < state.need) {
      if (pointer.down && pointer.y > H * 0.45) {
        state.houses += 1;
        tone(660, 0.1, "triangle", 0.06);
        burst(W * 0.7, ground - 40, "#ffd36a", 8);
        say("door");
      }
    }
    if (state.scroll > 1600 && state.fork === 0) {
      state.fork = 1;
      say("rideFact");
    }
    if (state.fork === 1 && Math.abs(state.road) > 0.7) {
      if (state.road > 0) { state.fork = 2; say("forkGood"); }
      else { fail("forkBad"); return; }
    }
    if (state.houses >= state.need && state.fork === 2) winStage("rideWin");
    setHud("Night ride", state.houses + " of " + state.need + " houses");
  }

  function updateRelay(dt, d) {
    state.patrol += dt * d.speed;
    const px = W * (0.1 + ((state.patrol * 0.15) % 0.8));
    if (pointer.down) {
      state.pouch.x += (pointer.x - state.pouch.x) * Math.min(1, dt * 10);
      state.pouch.y += (pointer.y - state.pouch.y) * Math.min(1, dt * 10);
    }
    state.riders.forEach((r) => {
      if (!r.got && hit(state.pouch.x, state.pouch.y, r.x, r.y, 42)) {
        r.got = true;
        state.passed += 1;
        tone(740, 0.1, "sine", 0.06);
        burst(r.x, r.y, "#ffe08a", 8);
      }
    });
    if (Math.abs(state.pouch.x - px) < 28 && Math.abs(state.pouch.y - H * 0.7) < 40) {
      fail("relayFail");
      return;
    }
    if (state.passed >= 3) winStage("relayWin");
    setHud("Lexington relay", state.passed + " of 3 riders");
  }

  function updatePoem(dt, d) {
    state.gallop += dt;
    state.beat += dt * (diff === "challenge" ? 1.7 : diff === "easy" ? 1.05 : 1.35);
    const phase = state.beat % 1;
    state.window = phase > 0.82 || phase < 0.12;
    if (state.pendingTap) {
      state.pendingTap = false;
      if (state.window) {
        state.hits += 1;
        tone(196, 0.08, "triangle", 0.07);
        burst(W * 0.5, H * 0.55, "#ffe08a", 6);
      } else if (difficulty().fail) {
        fail("poemFail");
        return;
      }
    }
    if (state.hits >= state.need) winStage("poemWin");
    setHud("Galloping poem", state.hits + " of " + state.need + " beats");
  }

  function updateQuiz(dt, d) {
    if (!drag) return;
    drag.x = pointer.x;
    drag.y = pointer.y;
  }

  function drawBg(key) {
    const im = imgs[key] || imgs.hero;
    if (im) ctx.drawImage(im, 0, 0, W, H);
    else { ctx.fillStyle = "#0d1730"; ctx.fillRect(0, 0, W, H); }
    ctx.fillStyle = "rgba(6,10,24,.28)";
    ctx.fillRect(0, 0, W, H);
  }

  function drawSprite(key, x, y, w, h, rot) {
    const im = imgs[key];
    if (!im) return;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.drawImage(im, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  function draw() {
    ctx.save();
    if (shake) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    if (mode === "results") drawResults();
    else if (stage === 0) drawSteeple();
    else if (stage === 1) drawRow();
    else if (stage === 2) drawRide();
    else if (stage === 3) drawRelay();
    else if (stage === 4) drawPoem();
    else if (stage === 5) drawQuiz();
    parts.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life * 2);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    });
    ctx.restore();
  }

  function drawSteeple() {
    drawBg("lanterns");
    if (imgs.sky) { ctx.globalAlpha = 0.35; ctx.drawImage(imgs.sky, 0, 0, W, H * 0.45); ctx.globalAlpha = 1; }
    const beamX = W * (0.5 + Math.sin(state.sweep) * 0.38);
    const g = ctx.createLinearGradient(beamX - 40, 0, beamX + 40, 0);
    g.addColorStop(0, "rgba(255,220,120,0)");
    g.addColorStop(0.5, "rgba(255,220,120,.28)");
    g.addColorStop(1, "rgba(255,220,120,0)");
    ctx.fillStyle = g;
    ctx.fillRect(beamX - 50, 0, 100, H);
    ctx.fillStyle = "rgba(18,28,48,.82)";
    ctx.fillRect(W * 0.38, H * 0.12, W * 0.24, H * 0.78);
    ctx.fillStyle = "#c9a15a";
    for (let i = 0; i < 8; i++) ctx.fillRect(W * 0.4, H * 0.18 + i * H * 0.08, W * 0.2, 4);
    ctx.fillStyle = "rgba(8,12,24,.55)";
    ctx.fillRect(0, 0, W * 0.28, H);
    ctx.fillRect(W * 0.72, 0, W * 0.28, H);
    ctx.fillStyle = state.lights > 0 ? "#ffe08a" : "#334";
    ctx.beginPath(); ctx.arc(W * 0.47, H * 0.22, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = state.lights > 1 ? "#ffe08a" : "#334";
    ctx.beginPath(); ctx.arc(W * 0.53, H * 0.22, 10, 0, Math.PI * 2); ctx.fill();
    const bob = Math.sin(performance.now() / 180) * 4;
    drawSprite("glim", state.x, state.y + bob, 96, 96);
  }

  function drawRow() {
    drawBg("row");
    const beam = (Math.sin(state.beam) * 0.5 + 0.5) * W;
    ctx.fillStyle = "rgba(255,230,150,.22)";
    ctx.beginPath();
    ctx.moveTo(beam, 40);
    ctx.lineTo(beam - 70, H);
    ctx.lineTo(beam + 70, H);
    ctx.fill();
    const squash = 1 + Math.sin(state.x * 0.05) * 0.04;
    drawSprite("boat", state.x, state.y, 150 * squash, 70 / squash, Math.sin(state.x * 0.03) * 0.05);
    drawSprite("glim", state.x, state.y - 48, 46, 46);
  }

  function drawRide() {
    drawBg("ride");
    const ground = H * 0.72;
    ctx.fillStyle = "#3a2a1c";
    ctx.fillRect(0, ground, W, H - ground);
    const scroll = state.scroll;
    for (let i = 0; i < 6; i++) {
      const x = ((i * 260 - scroll) % (W + 260) + W + 260) % (W + 260) - 80;
      drawSprite("house", x, ground - 50, 110, 90);
    }
    const fenceX = W * 0.62;
    ctx.fillStyle = "#cbb892";
    ctx.fillRect(fenceX, ground - 36, 10, 36);
    ctx.fillRect(fenceX + 28, ground - 36, 10, 36);
    ctx.fillRect(fenceX, ground - 28, 38, 6);
    const bob = state.onGround ? Math.sin(scroll * 0.08) * 3 : 0;
    drawSprite("rider", W * 0.28, ground - 54 + state.y + bob, 150, 110);
    if (state.fork === 1) {
      ctx.fillStyle = "rgba(255,255,255,.85)";
      ctx.font = "700 16px Nunito, sans-serif";
      ctx.fillText("Drag left or right: which road goes to Lexington?", 16, 36);
    }
  }

  function drawRelay() {
    drawBg("lexington");
    const px = W * (0.1 + ((state.patrol * 0.15) % 0.8));
    ctx.fillStyle = "rgba(180,40,40,.35)";
    ctx.fillRect(px - 16, H * 0.62, 32, 50);
    state.riders.forEach((r) => {
      drawSprite("horse", r.x, r.y + 20, 90, 60);
      ctx.fillStyle = r.got ? "#ffe08a" : "#fff";
      ctx.font = "800 14px Nunito, sans-serif";
      ctx.fillText(r.name, r.x - 24, r.y - 28);
    });
    ctx.fillStyle = "#e0b14a";
    ctx.beginPath(); ctx.arc(state.pouch.x, state.pouch.y, 16, 0, Math.PI * 2); ctx.fill();
    drawSprite("glim", 48, H - 70, 64, 64);
  }

  function drawPoem() {
    drawBg("poem");
    const ground = H * 0.7;
    const bob = Math.sin(state.gallop * 10) * 6;
    drawSprite("rider", W * 0.35, ground - 40 + bob, 170, 120);
    const phase = state.beat % 1;
    const ring = 30 + (1 - phase) * 70;
    ctx.strokeStyle = state.window ? "#ffe08a" : "rgba(255,255,255,.5)";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(W * 0.62, H * 0.42, ring, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "700 18px Fraunces, serif";
    ctx.fillText(POEM[state.hits % 2], 20, 40);
  }

  function drawQuiz() {
    drawBg("dawn");
    const item = QUIZ[state.qi];
    ctx.fillStyle = "#fff";
    ctx.font = "800 20px Nunito, sans-serif";
    ctx.fillText(item.q, 18, 40);
    state.lanterns.forEach((L) => {
      const x = drag === L ? L.x : L.x;
      const y = drag === L ? L.y : L.y;
      drawSprite("glim", x, y, 64, 64);
      ctx.fillStyle = "#fff";
      ctx.font = "800 14px Nunito, sans-serif";
      ctx.fillText(L.label, x - 36, y + 48);
    });
    drawSprite("glim", W * 0.5, H * 0.28, 80, 80);
  }

  function drawResults() {
    drawBg("dawn");
    ctx.fillStyle = "rgba(8,12,24,.55)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#fff";
    ctx.font = "800 28px Fraunces, serif";
    ctx.fillText("The night is told", 24, 48);
    const total = stars.reduce((a, b) => a + b, 0);
    ctx.font = "800 18px Nunito, sans-serif";
    ctx.fillText(total + " stars this ride", 24, 82);
    FACTS.forEach((f, i) => ctx.fillText((i + 1) + ". " + f, 24, 120 + i * 28));
    ctx.fillText("Play again from Home for a new ride.", 24, H - 28);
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
    const src = e.touches ? e.touches[0] || e.changedTouches[0] : e;
    return { x: (src.clientX - r.left) * (W / r.width), y: (src.clientY - r.top) * (H / r.height) };
  }

  function onDown(e) {
    if (mode !== "play") return;
    const p = localPoint(e);
    pointer.down = true; pointer.x = p.x; pointer.y = p.y;
    if (stage === 4) state.pendingTap = true;
    if (stage === 5) {
      drag = state.lanterns.find((L) => hit(p.x, p.y, L.x, L.y, 40)) || null;
    }
    if (stage === 2 && p.y < H * 0.55 && state.onGround) {
      state.vy = -320; state.onGround = false;
    }
    audio();
    if (window.SHRSpeech) SHRSpeech.unlockPlayback();
  }
  function onMove(e) {
    if (!pointer.down) return;
    const p = localPoint(e);
    pointer.x = p.x; pointer.y = p.y;
  }
  function onUp() {
    if (stage === 5 && drag) {
      if (hit(drag.x, drag.y, W * 0.5, H * 0.28, 70)) {
        if (drag.good) {
          tone(784, 0.12, "sine", 0.06);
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
  window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
    if (e.key === " " && stage === 4) state.pendingTap = true;
  });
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

  document.querySelectorAll("#diffRow button").forEach((b) => {
    b.addEventListener("click", () => setDiff(b.dataset.diff));
  });
  $("#startBtn").addEventListener("click", () => {
    stars = [0, 0, 0, 0, 0, 0];
    showPlay();
    startStage(0);
  });
  $("#homeBtn").addEventListener("click", showHome);
  $("#homeSpeak").addEventListener("click", () => say("home"));
  $("#helpBtn").addEventListener("click", () => say(lastLine));
  $("#muteBtn").addEventListener("click", () => {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 0.8;
    if (muted && window.SHRSpeech) SHRSpeech.stop();
    $("#muteBtn").textContent = muted ? "Muted" : "Mute";
  });
  $("#creditsBtn").addEventListener("click", () => {
    $("#modalCard").innerHTML = "<h2>About this ride</h2><p>April 18, 1775. Two lanterns in the Old North Church signaled that British troops were crossing by water. Paul Revere rowed to Charlestown and rode toward Lexington. William Dawes rode by land. Doctor Samuel Prescott carried the warning to Concord after Revere was stopped.</p><p>Henry Wadsworth Longfellow's poem is public domain. Glim the lantern is a game guide, not a historical person.</p><button class='go-btn' id='closeModal'>Close</button>";
    $("#modal").classList.add("open");
    $("#closeModal").onclick = () => $("#modal").classList.remove("open");
  });

  document.body.dataset.view = "home";
  loadImages().then(() => resize());

  window.SHR_GAME = {
    start(nextDiff) { if (nextDiff) setDiff(nextDiff); stars = [0, 0, 0, 0, 0, 0]; showPlay(); startStage(0); },
    stage() { return stage; },
    mode() { return mode; },
    stars() { return stars.slice(); },
    win() { if (stage >= 0 && stage < 6) winStage(stage === 0 ? "steepleWin" : stage === 1 ? "rowWin" : stage === 2 ? "rideWin" : stage === 3 ? "relayWin" : stage === 4 ? "poemWin" : "quizWin"); },
    lines: LINES
  };
})();
