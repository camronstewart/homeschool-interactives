/* Glockli the Goat's Alpine Adventure — real-time canvas game.
   Six stages, physics, juice, and a session-only results screen. */
(function (global) {
  "use strict";

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  const FACTS = {
    alps: "Switzerland is a mountainous country in Europe, and the Alps are its mountains.",
    cows: "Alpine farmers move cows up to high meadows in summer.",
    bells: "Cowbells help herders find the cows. Follow the sound!",
    horn: "An alphorn is a long wooden horn. Its sound echoes across the valleys.",
    oath: "In twelve ninety-one, three forest cantons, Uri, Schwyz, and Unterwalden, promised to help each other. That was a beginning of Switzerland.",
    tell: "This next story is a legend, not proven history. William Tell is a famous Swiss legend about courage and freedom."
  };

  const DIFF = {
    easy: {
      fail: false, climbGaps: 96, climbCount: 18, ridges: 3, jumpRange: 220,
      echoRounds: 6, echoStart: 2, echoPeaks: 3, echoShow: 1.05,
      herdMeadows: 2, herdCows: 3, herdHidden: 1, cowWander: 16,
      cheeseMeadows: 2, cheeseSpeed: 108, cheeseNeed: 6, fenceGap: 240, cheeseLen: 3200,
      tellShots: 4, tellWind: 0, tellPad: 1.7, tellGrav: 160, quizChoices: 2, quizTime: 0,
      flagSnap: 96
    },
    normal: {
      fail: true, climbGaps: 112, climbCount: 24, ridges: 4, jumpRange: 172,
      echoRounds: 8, echoStart: 3, echoPeaks: 4, echoShow: 0.82,
      herdMeadows: 3, herdCows: 4, herdHidden: 1, cowWander: 26,
      cheeseMeadows: 3, cheeseSpeed: 132, cheeseNeed: 8, fenceGap: 190, cheeseLen: 4600,
      tellShots: 6, tellWind: 36, tellPad: 1.15, tellGrav: 260, quizChoices: 3, quizTime: 0,
      flagSnap: 72
    },
    challenge: {
      fail: true, climbGaps: 124, climbCount: 28, ridges: 5, jumpRange: 150,
      echoRounds: 9, echoStart: 4, echoPeaks: 5, echoShow: 0.58,
      herdMeadows: 3, herdCows: 5, herdHidden: 2, cowWander: 38,
      cheeseMeadows: 3, cheeseSpeed: 168, cheeseNeed: 10, fenceGap: 150, cheeseLen: 5400,
      tellShots: 8, tellWind: 72, tellPad: 0.9, tellGrav: 380, quizChoices: 3, quizTime: 12,
      flagSnap: 56
    }
  };

  const STAGES = [
    { id: "climb", name: "Alpine Climb", goal: "Reach the high hut" },
    { id: "echo", name: "Alphorn Echo", goal: "Echo the peaks" },
    { id: "herd", name: "Cowbell Meadow", goal: "Bring the cows home" },
    { id: "cheese", name: "Cheese Roll", goal: "Collect flowers" },
    { id: "tell", name: "William Tell Legend", goal: "Hit the apple on the post" },
    { id: "oath", name: "1291 Oath", goal: "Bring the flags together" }
  ];

  const QUIZ = [
    { q: "Where is Switzerland?", a: ["In Europe, among the Alps", "On a tropical island", "In the middle of the ocean"], ok: 0, yes: "Yes! Switzerland is in Europe, and the Alps are its mountains." },
    { q: "What are the Alps?", a: ["High mountains", "A kind of cheese", "A wooden boat"], ok: 0, yes: "Yes! Switzerland is in Europe, and the Alps are its mountains." },
    { q: "Why do cows wear bells in the high meadows?", a: ["So herders can find them", "To tell the time", "To scare the snow"], ok: 0, yes: "Yes! Cowbells help herders find the cows." },
    { q: "What is an alphorn?", a: ["A long wooden horn", "A tiny whistle", "A cowbell"], ok: 0, yes: "Yes! An alphorn is a long wooden horn, and its sound echoes across the valleys." },
    { q: "What did Uri, Schwyz, and Unterwalden promise in twelve ninety-one?", a: ["To help each other", "To hide the cheese", "To build a castle"], ok: 0, yes: "Yes! They promised to help each other." },
    { q: "Who is William Tell?", a: ["A famous Swiss legend", "A real king of France", "A type of goat"], ok: 0, yes: "Yes! William Tell is a famous Swiss legend about courage and freedom." },
    { q: "Where do alpine farmers take cows in summer?", a: ["Up to high meadows", "Down to the sea", "Into a busy city"], ok: 0, yes: "Yes! Alpine farmers move cows up to high meadows in summer." },
    { q: "What does an alphorn sound do in the mountains?", a: ["It echoes across the valleys", "It turns into snow", "It paints the flags"], ok: 0, yes: "Yes! An alphorn is a long wooden horn, and its sound echoes across the valleys." }
  ];

  const COLLECT = [
    { id: "flower", name: "Edelweiss", img: "img/flowers.webp" },
    { id: "bell", name: "Cowbell", img: "img/cowbell.webp" },
    { id: "cheese", name: "Cheese wheel", img: "img/cheese.webp" },
    { id: "apple", name: "Legend apple", img: "img/apple.webp" },
    { id: "horn", name: "Alphorn", img: "img/alphorn-sprite.webp" },
    { id: "flags", name: "1291 flags", img: "img/flag-schwyz.webp" }
  ];

  const IMG_SRC = [
    "img/glockli-idle.webp", "img/glockli-jump.webp", "img/glockli-oops.webp", "img/glockli-happy.webp",
    "img/cow-brown.webp", "img/cow-white.webp", "img/cowbell.webp", "img/cheese.webp", "img/flowers.webp",
    "img/fence.webp", "img/hay.webp", "img/rock.webp", "img/post.webp", "img/apple.webp", "img/crossbow.webp",
    "img/bolt.webp", "img/foothold.webp", "img/rope.webp", "img/hut.webp", "img/alphorn-sprite.webp",
    "img/flag-uri.webp", "img/flag-schwyz.webp", "img/flag-unterwalden.webp", "img/bg-climb.webp",
    "img/bg-meadow.webp", "img/bg-echo.webp", "img/bg-roll.webp", "img/bg-legend.webp", "img/bg-oath.webp",
    "img/layer-peaks.webp", "img/layer-sky.webp", "img/chalet.webp", "img/chalet-home.webp", "img/hero.webp"
  ];

  const S = {
    canvas: null, ctx: null, W: 800, H: 500, dpr: 1,
    imgs: {}, loaded: 0, ready: false, running: false, last: 0, raf: 0,
    mode: "normal", cfg: DIFF.normal, stage: 0, phase: "title",
    stars: [0, 0, 0, 0, 0, 0], bag: {},
    shake: 0, flash: 0, time: 0, stageTime: 0,
    pointer: { x: 0, y: 0, down: false, id: null, sx: 0, sy: 0 },
    keys: {}, hold: 0, charge: 0,
    particles: [], snow: [],
    camX: 0, camY: 0,
    climb: null, echo: null, herd: null, cheese: null, tell: null, oath: null,
    guideMood: "idle", paused: false, mute: false, sayGen: 0,
    fps: 60, frames: 0, fpsT: 0,
    ui: null
  };

  /* ---------- audio ---------- */
  let AC = null, MASTER = null, AMB = null, AMBGAIN = null;
  function ac() {
    if (!AC) {
      const C = global.AudioContext || global.webkitAudioContext;
      if (!C) return null;
      AC = new C();
      MASTER = AC.createGain();
      MASTER.gain.value = 0.85;
      MASTER.connect(AC.destination);
    }
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function unlockAudio() {
    if (global.SHRSpeech) SHRSpeech.unlockPlayback();
    const c = ac();
    if (c && !unlockAudio.done) {
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b; s.connect(MASTER); s.start(0);
      unlockAudio.done = true;
    }
    startAmbient();
  }
  function env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  function tone(opt) {
    if (S.mute) return;
    const c = ac(); if (!c) return;
    const t0 = c.currentTime + (opt.t || 0);
    const o = c.createOscillator();
    o.type = opt.type || "sine";
    o.frequency.setValueAtTime(opt.f, t0);
    if (opt.f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, opt.f2), t0 + (opt.dur || 0.3));
    const g = c.createGain();
    env(g, t0, opt.a || 0.01, opt.vol || 0.2, opt.dur || 0.3);
    o.connect(g); g.connect(MASTER);
    o.start(t0); o.stop(t0 + (opt.a || 0.01) + (opt.dur || 0.3) + 0.05);
  }
  function noise(opt) {
    if (S.mute) return;
    const c = ac(); if (!c) return;
    const dur = opt.dur || 0.2;
    const t0 = c.currentTime + (opt.t || 0);
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const fl = c.createBiquadFilter(); fl.type = "bandpass"; fl.frequency.value = opt.f || 1200;
    const g = c.createGain(); env(g, t0, 0.005, opt.vol || 0.2, dur);
    src.connect(fl); fl.connect(g); g.connect(MASTER); src.start(t0);
  }
  function panTone(opt) {
    if (S.mute) return;
    const c = ac(); if (!c) return;
    const t0 = c.currentTime;
    const o = c.createOscillator();
    o.type = opt.type || "triangle";
    o.frequency.setValueAtTime(opt.f, t0);
    if (opt.f2) o.frequency.exponentialRampToValueAtTime(opt.f2, t0 + opt.dur);
    const g = c.createGain(); env(g, t0, 0.01, opt.vol || 0.18, opt.dur || 0.4);
    const p = c.createStereoPanner ? c.createStereoPanner() : null;
    o.connect(g);
    if (p) { p.pan.value = clamp(opt.pan || 0, -1, 1); g.connect(p); p.connect(MASTER); }
    else g.connect(MASTER);
    o.start(t0); o.stop(t0 + (opt.dur || 0.4) + 0.08);
  }
  const SFX = {
    tap() { tone({ f: 640, f2: 860, dur: 0.07, type: "triangle", vol: 0.1 }); },
    jump() { tone({ f: 280, f2: 520, dur: 0.16, type: "triangle", vol: 0.16 }); noise({ dur: 0.08, f: 900, vol: 0.08 }); },
    land() { noise({ dur: 0.1, f: 280, vol: 0.18 }); tone({ f: 140, f2: 90, dur: 0.12, type: "sine", vol: 0.12 }); },
    slip() { tone({ f: 320, f2: 140, dur: 0.28, type: "sawtooth", vol: 0.12 }); noise({ dur: 0.2, f: 500, vol: 0.1 }); },
    rope() { tone({ f: 180, f2: 240, dur: 0.18, type: "triangle", vol: 0.1 }); },
    horn(note, echo) {
      const f = [146, 174, 196, 220, 246][note % 5];
      tone({ f, dur: echo ? 1.15 : 0.85, type: "sawtooth", vol: echo ? 0.05 : 0.11, a: 0.08 });
      tone({ t: 0.04, f: f * 1.5, dur: echo ? 1.05 : 0.75, type: "triangle", vol: echo ? 0.03 : 0.07, a: 0.1 });
    },
    bell(pan, vol) {
      panTone({ f: 880, f2: 620, dur: 0.55, type: "triangle", vol: vol || 0.16, pan });
      panTone({ f: 1320, f2: 980, dur: 0.4, type: "sine", vol: (vol || 0.16) * 0.45, pan });
    },
    moo() { tone({ f: 180, f2: 140, dur: 0.35, type: "sawtooth", vol: 0.08 }); },
    flower() { tone({ f: 880, f2: 1320, dur: 0.18, type: "sine", vol: 0.12 }); },
    fence() { noise({ dur: 0.12, f: 400, vol: 0.22 }); tone({ f: 160, f2: 90, dur: 0.16, type: "square", vol: 0.08 }); },
    roll() { noise({ dur: 0.08, f: 220, vol: 0.05 }); },
    aim() { tone({ f: 420, dur: 0.05, type: "triangle", vol: 0.06 }); },
    shoot() { noise({ dur: 0.1, f: 1600, vol: 0.16 }); tone({ f: 520, f2: 180, dur: 0.14, type: "triangle", vol: 0.12 }); },
    boing() { tone({ f: 220, f2: 480, dur: 0.22, type: "square", vol: 0.1 }); tone({ t: 0.08, f: 480, f2: 180, dur: 0.2, type: "square", vol: 0.08 }); },
    apple() { tone({ f: 660, dur: 0.12, vol: 0.12 }); tone({ t: 0.08, f: 990, dur: 0.2, vol: 0.1 }); noise({ dur: 0.08, f: 2000, vol: 0.08 }); },
    flag() { tone({ f: 392, dur: 0.16, type: "triangle", vol: 0.12 }); tone({ t: 0.1, f: 523, dur: 0.2, type: "triangle", vol: 0.1 }); },
    chime() { [784, 988, 1175, 1568].forEach((f, i) => tone({ t: i * 0.08, f, dur: 0.4, vol: 0.12 })); },
    sting() {
      [392, 494, 587, 784, 988].forEach((f, i) => tone({ t: i * 0.09, f, dur: 0.28, type: "triangle", vol: 0.13 }));
      tone({ t: 0.5, f: 1175, dur: 0.45, vol: 0.1 });
    },
    oops() { tone({ f: 300, f2: 210, dur: 0.22, type: "triangle", vol: 0.14 }); },
    wind() { noise({ dur: 0.4, f: 600, vol: 0.04 }); }
  };

  function startAmbient() {
    const c = ac(); if (!c || AMB) return;
    const dur = 2;
    const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = last * 0.96 + (Math.random() * 2 - 1) * 0.04;
      d[i] = last;
    }
    AMB = c.createBufferSource(); AMB.buffer = buf; AMB.loop = true;
    const fl = c.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 480;
    AMBGAIN = c.createGain(); AMBGAIN.gain.value = S.mute ? 0 : 0.045;
    AMB.connect(fl); fl.connect(AMBGAIN); AMBGAIN.connect(MASTER);
    AMB.start();
  }
  function setMute(on) {
    S.mute = !!on;
    if (MASTER) MASTER.gain.value = S.mute ? 0 : 0.85;
    if (AMBGAIN) AMBGAIN.gain.value = S.mute ? 0 : 0.045;
  }

  /* ---------- assets / juice ---------- */
  function loadImages(done) {
    let left = IMG_SRC.length;
    IMG_SRC.forEach((src) => {
      const im = new Image();
      im.onload = im.onerror = () => { left--; if (left <= 0) done(); };
      im.src = src;
      S.imgs[src] = im;
    });
  }
  function img(src) { return S.imgs[src]; }
  function burst(x, y, color, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU), sp = rnd(speed * 0.3, speed);
      S.particles.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rnd(20, 80),
        life: rnd(0.35, 0.8), max: 0.8, r: rnd(2, 5), color, g: 420, kind: "dot"
      });
    }
    if (S.particles.length > 90) S.particles.splice(0, S.particles.length - 90);
  }
  function flakes(n) {
    for (let i = 0; i < n; i++) {
      S.snow.push({ x: rnd(0, S.W), y: rnd(-S.H, S.H), z: rnd(0.4, 1.3), v: rnd(18, 46), drift: rnd(-12, 12) });
    }
  }
  function shake(n) { S.shake = Math.max(S.shake, n); }
  function say(text, mood) {
    S.guideMood = mood || "talk";
    if (S.ui && S.ui.say) S.ui.say(text, mood);
  }
  function laterSay(text, mood, ms) {
    const gen = S.sayGen;
    setTimeout(() => { if (S.sayGen === gen) say(text, mood); }, ms);
  }
  function hud() {
    if (!S.ui || !S.ui.hud) return;
    const st = STAGES[S.stage] || STAGES[0];
    const stars = S.stars[S.stage] || 0;
    S.ui.hud({
      stage: st.name,
      goal: stageGoal(),
      stars: "★".repeat(stars) + "☆".repeat(3 - stars),
      legend: st.id === "tell"
    });
  }
  function stageGoal() {
    const id = (STAGES[S.stage] || {}).id;
    if (id === "climb" && S.climb) return "Ridge " + (S.climb.ridge + 1) + " / " + S.cfg.ridges;
    if (id === "echo" && S.echo) return "Round " + (S.echo.round + 1) + " / " + S.cfg.echoRounds;
    if (id === "herd" && S.herd) return "Meadow " + (S.herd.meadow + 1) + " / " + S.cfg.herdMeadows;
    if (id === "cheese" && S.cheese) return "Flowers " + S.cheese.got + " / " + S.cfg.cheeseNeed;
    if (id === "tell" && S.tell) return "Apples " + S.tell.hits + " / " + S.cfg.tellShots;
    if (id === "oath" && S.oath) return S.oath.quizOn ? "Boss quiz " + Math.min(S.oath.qi + 1, QUIZ.length) + " / " + QUIZ.length : "Bring the flags";
    return (STAGES[S.stage] || {}).goal || "";
  }

  /* ---------- drawing helpers ---------- */
  function resize() {
    const box = S.canvas.parentElement.getBoundingClientRect();
    S.dpr = Math.min(2, global.devicePixelRatio || 1);
    S.W = Math.max(320, box.width);
    S.H = Math.max(280, box.height);
    S.canvas.width = Math.floor(S.W * S.dpr);
    S.canvas.height = Math.floor(S.H * S.dpr);
    S.ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  }
  function drawCover(im, x, y, w, h) {
    if (!im || !im.naturalWidth) { S.ctx.fillStyle = "#6aa0c8"; S.ctx.fillRect(x, y, w, h); return; }
    const ir = im.naturalWidth / im.naturalHeight, r = w / h;
    let dw = w, dh = h, dx = x, dy = y;
    if (ir > r) { dw = h * ir; dx = x - (dw - w) / 2; }
    else { dh = w / ir; dy = y - (dh - h) / 2; }
    S.ctx.drawImage(im, dx, dy, dw, dh);
  }
  function sprite(src, x, y, w, h, opt) {
    const im = img(src);
    opt = opt || {};
    S.ctx.save();
    S.ctx.translate(x, y);
    if (opt.rot) S.ctx.rotate(opt.rot);
    S.ctx.scale(opt.sx || 1, opt.sy || 1);
    if (opt.flip) S.ctx.scale(-1, 1);
    if (im && im.naturalWidth) S.ctx.drawImage(im, -w / 2, -h / 2, w, h);
    else { S.ctx.fillStyle = "#c9a36a"; S.ctx.fillRect(-w / 2, -h / 2, w, h); }
    S.ctx.restore();
  }
  function parallax(bg) {
    const ox = (S.camX * 0.12) % 40;
    drawCover(img("img/layer-sky.webp"), 0, 0, S.W, S.H);
    drawCover(img(bg), -ox, 0, S.W + 24, S.H);
  }
  function drawParticles(dt) {
    for (let i = S.particles.length - 1; i >= 0; i--) {
      const p = S.particles[i];
      p.life -= dt;
      if (p.life <= 0) { S.particles.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      S.ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
      S.ctx.fillStyle = p.color;
      S.ctx.beginPath(); S.ctx.arc(p.x, p.y, p.r, 0, TAU); S.ctx.fill();
    }
    S.ctx.globalAlpha = 1;
  }
  function drawSnow(dt, wind) {
    S.ctx.fillStyle = "rgba(255,255,255,.85)";
    for (const f of S.snow) {
      f.y += f.v * f.z * dt;
      f.x += (f.drift + (wind || 0)) * dt;
      if (f.y > S.H + 8) { f.y = -8; f.x = rnd(0, S.W); }
      if (f.x < -8) f.x = S.W + 8;
      if (f.x > S.W + 8) f.x = -8;
      S.ctx.beginPath(); S.ctx.arc(f.x, f.y, 1.4 * f.z, 0, TAU); S.ctx.fill();
    }
  }

  /* ---------- stage: climb ---------- */
  function makeRidge(ridge) {
    const cfg = S.cfg;
    const plats = [];
    let x = S.W * 0.5, y = S.H - 148;
    plats.push({ x, y, w: 92, h: 28, kind: "rock", flower: false });
    const n = cfg.climbCount;
    for (let i = 1; i <= n; i++) {
      const rope = i > 4 && i < n - 2 && (i % 7 === 0 || i % 7 === 1);
      y -= cfg.climbGaps * (rope ? 0.55 : 1) * rnd(0.92, 1.08);
      const span = Math.min(S.W * 0.34, 70 + ridge * 12);
      x = clamp(x + rnd(-span, span), 56, S.W - 56);
      plats.push({
        x, y, w: rope ? 70 : rnd(64, 96), h: rope ? 18 : 26,
        kind: rope ? "rope" : "rock",
        flower: !rope && i % 5 === 0,
        bob: rope ? rnd(0, TAU) : 0
      });
    }
    y -= cfg.climbGaps;
    plats.push({ x: S.W * 0.5, y, w: 120, h: 30, kind: "hut", flower: false });
    return plats;
  }
  function startClimb(keep) {
    const plats = makeRidge(keep ? S.climb.ridge : 0);
    S.climb = {
      ridge: keep ? S.climb.ridge : 0,
      plats,
      goat: { x: plats[0].x, y: plats[0].y - 28, vx: 0, vy: 0, on: 0, squash: 1, face: 1 },
      cam: 0, falls: keep ? S.climb.falls : 0, flowers: keep ? S.climb.flowers : 0,
      needFlowers: keep ? S.climb.needFlowers : 0, checkpoint: 0, air: false
    };
    S.climb.needFlowers += plats.filter((p) => p.flower).length;
    S.camY = 0; S.camX = 0;
    if (!S.snow.length) flakes(42);
    hud();
  }
  function climbWorldToScreen(p) {
    return { x: p.x, y: p.y + S.climb.cam };
  }
  function updateClimb(dt) {
    const C = S.climb, g = C.goat, cfg = S.cfg;
    C.plats.forEach((p) => { if (p.kind === "rope") p.bob += dt * 3.2; });
    if (S.hold > 0 && g.on >= 0) S.charge = clamp(S.charge + dt * 1.35, 0, 1);
    if (g.on < 0) {
      g.vy += 980 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.squash = lerp(g.squash, 1.12, 8 * dt);
      if (g.x < 24) { g.x = 24; g.vx *= -0.3; }
      if (g.x > S.W - 24) { g.x = S.W - 24; g.vx *= -0.3; }
      for (let i = 0; i < C.plats.length; i++) {
        const p = C.plats[i];
        const py = p.y + (p.kind === "rope" ? Math.sin(p.bob) * 8 : 0);
        if (g.vy > 0 && g.y + 26 >= py && g.y + 26 <= py + 22 && Math.abs(g.x - p.x) < p.w * 0.55) {
          landClimb(i);
          break;
        }
      }
      const floor = C.plats[C.checkpoint].y + 160;
      if (g.y > floor + 40) failClimb();
    } else {
      const p = C.plats[g.on];
      const py = p.y + (p.kind === "rope" ? Math.sin(p.bob) * 8 : 0);
      g.x = lerp(g.x, p.x, 10 * dt);
      g.y = py - 28;
      g.squash = lerp(g.squash, 1, 10 * dt);
      if (p.kind === "rope") g.y += Math.sin(C.timeRope = (C.timeRope || 0) + dt * 6) * 1.5;
    }
    const targetCam = clamp(S.H * 0.62 - g.y, 0, 9999);
    C.cam = lerp(C.cam, targetCam, 4 * dt);
    S.camY = C.cam;
  }
  function landClimb(i) {
    const C = S.climb, g = C.goat, p = C.plats[i];
    g.on = i; g.vy = 0; g.vx = 0; g.squash = 0.72;
    SFX.land(); shake(3); burst(g.x, g.y + 24, "#efe6d4", 8, 90);
    if (p.kind === "rope") { SFX.rope(); say("Rope bridges wiggle. Hold on with your hooves. I only have four, so this is serious.", "talk"); }
    if (p.flower) {
      p.flower = false; C.flowers++; S.bag.flower = true;
      SFX.flower(); burst(p.x, p.y - 20, "#f4d35e", 10, 120);
    }
    if (i > C.checkpoint && (p.kind === "hut" || i % 6 === 0)) C.checkpoint = i;
    if (p.kind === "hut") finishRidge();
    hud();
  }
  function jumpClimb(tx, ty) {
    const C = S.climb, g = C.goat;
    if (!C || g.on < 0) return;
    let best = -1, bestD = 1e9;
    C.plats.forEach((p, i) => {
      if (i === g.on) return;
      const scr = climbWorldToScreen(p);
      const d = dist(tx, ty, scr.x, scr.y);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best < 0 || bestD > 90) {
      best = Math.min(C.plats.length - 1, g.on + 1);
    }
    const dest = C.plats[best];
    const range = S.cfg.jumpRange * (0.85 + S.charge * 0.8) * (S.mode === "easy" ? 1.35 : 1);
    const d = dist(g.x, g.y, dest.x, dest.y);
    const nextStep = best === g.on + 1 || best === g.on + 2;
    if (d > range && !nextStep && S.mode !== "easy") {
      say("Hold longer to jump farther. Then let go!", "talk");
      S.charge = 0; S.hold = 0;
      return;
    }
    const air = clamp(d / 220, 0.38, 0.85);
    g.vx = (dest.x - g.x) / air;
    g.vy = (dest.y - 28 - g.y) / air - 0.5 * 980 * air;
    g.on = -1; g.face = dest.x >= g.x ? 1 : -1; g.squash = 1.18;
    S.charge = 0; S.hold = 0;
    SFX.jump(); burst(g.x, g.y + 20, "#fff", 6, 70);
  }
  function failClimb() {
    const C = S.climb;
    C.falls++;
    SFX.slip(); shake(8);
    say("Whoops! I slipped. Snow is pretty, but it is not a trampoline.", "oops");
    if (!S.cfg.fail) {
      const p = C.plats[C.checkpoint];
      C.goat.x = p.x; C.goat.y = p.y - 28; C.goat.on = C.checkpoint; C.goat.vy = 0;
      return;
    }
    S.paused = true;
    S.ui.fail("Whoops! I slipped into a snow puff. Instant retry from the last hut stone.");
  }
  function retryClimb() {
    const C = S.climb, p = C.plats[C.checkpoint];
    C.goat.x = p.x; C.goat.y = p.y - 28; C.goat.on = C.checkpoint; C.goat.vy = 0; C.goat.vx = 0;
    S.paused = false;
  }
  function finishRidge() {
    const C = S.climb;
    SFX.chime();
    say("Checkpoint hut! Warm cocoa for goats is just warm hay. Close enough.", "happy");
    if (C.ridge + 1 < S.cfg.ridges) {
      C.ridge++;
      setTimeout(() => { if (S.climb === C) startClimb(true); }, 700);
      return;
    }
    const stars = C.falls === 0 && C.flowers >= Math.max(2, C.needFlowers - 1) ? 3 : C.falls <= 2 ? 2 : 1;
    completeStage(stars, "You reached the high hut! The Alps are all around us.");
  }
  function drawClimb() {
    const C = S.climb;
    parallax("img/bg-climb.webp");
    S.ctx.save();
    S.ctx.translate(0, C.cam);
    C.plats.forEach((p) => {
      const py = p.y + (p.kind === "rope" ? Math.sin(p.bob) * 8 : 0);
      if (p.kind === "rope") sprite("img/rope.webp", p.x, py, Math.max(150, p.w + 70), 52);
      else if (p.kind === "hut") {
        sprite("img/foothold.webp", p.x, py + 8, 130, 40);
        sprite("img/hut.webp", p.x, py - 48, 110, 88);
      } else sprite("img/foothold.webp", p.x, py, p.w, 34);
      if (p.flower) sprite("img/flowers.webp", p.x + 18, py - 28, 36, 44);
    });
    const g = C.goat;
    const pose = g.on < 0 ? "img/glockli-jump.webp" : "img/glockli-idle.webp";
    sprite(pose, g.x, g.y, 54, 68, { sx: 1 / g.squash, sy: g.squash, flip: g.face < 0 });
    if (S.hold && g.on >= 0) {
      S.ctx.strokeStyle = "#e0b15a"; S.ctx.lineWidth = 5;
      S.ctx.beginPath(); S.ctx.arc(g.x, g.y - 48, 16, -Math.PI / 2, -Math.PI / 2 + S.charge * TAU); S.ctx.stroke();
    }
    S.ctx.restore();
    drawSnow(S.dt, 8);
  }

  /* ---------- stage: echo ---------- */
  function startEcho() {
    S.echo = {
      round: 0, seq: [], input: [], phase: "intro", t: 0, showI: 0,
      mistakes: 0, peaks: [], glow: -1, ripple: []
    };
    layoutPeaks();
    nextEchoRound();
    say(FACTS.horn, "talk");
    hud();
  }
  function layoutPeaks() {
    const n = S.cfg.echoPeaks;
    S.echo.peaks = [];
    for (let i = 0; i < n; i++) {
      const x = S.W * (0.14 + (0.72 * i) / Math.max(1, n - 1));
      const y = S.H * (0.30 + (i % 2) * 0.07);
      S.echo.peaks.push({ x, y, i, pulse: 0 });
    }
  }
  function nextEchoRound() {
    const E = S.echo;
    const len = S.cfg.echoStart + Math.floor(E.round / 2);
    E.seq = [];
    for (let i = 0; i < len; i++) E.seq.push((Math.random() * S.cfg.echoPeaks) | 0);
    E.input = []; E.phase = "play"; E.t = 0.4; E.showI = 0; E.glow = -1;
    hud();
  }
  function updateEcho(dt) {
    const E = S.echo;
    E.t -= dt;
    E.peaks.forEach((p) => { p.pulse = Math.max(0, (p.pulse || 0) - dt * 1.6); });
    E.ripple.forEach((r) => { r.r += 110 * dt; r.a -= dt * 0.7; });
    E.ripple = E.ripple.filter((r) => r.a > 0);
    if (E.phase === "play" && E.t <= 0) {
      if (E.showI < E.seq.length) {
        const id = E.seq[E.showI];
        E.glow = id;
        const p = E.peaks[id];
        p.pulse = 1;
        SFX.horn(id, false);
        E.ripple.push({ x: p.x, y: p.y, r: 12, a: 1 });
        setTimeout(() => { if (S.echo === E) { SFX.horn(id, true); E.ripple.push({ x: p.x, y: p.y - 30, r: 16, a: 0.85 }); } }, 420);
        E.showI++;
        E.t = S.cfg.echoShow + 0.42;
      } else {
        E.phase = "listen"; E.glow = -1;
        say("Your turn! Tap the peaks in the same order.", "talk");
      }
    }
  }
  function tapEcho(x, y) {
    const E = S.echo;
    if (!E || E.phase !== "listen") return;
    let hit = -1;
    E.peaks.forEach((p) => { if (dist(x, y, p.x, p.y) < 58) hit = p.i; });
    if (hit < 0) return;
    E.glow = hit;
    SFX.horn(hit, false);
    E.ripple.push({ x: E.peaks[hit].x, y: E.peaks[hit].y, r: 8, a: 1 });
    const need = E.seq[E.input.length];
    E.input.push(hit);
    if (hit !== need) {
      E.mistakes++;
      SFX.oops(); shake(5);
      say("The echo bounced off the silly peak. Even mountains mix up left and right.", "oops");
      if (!S.cfg.fail) { E.input = []; E.phase = "play"; E.t = 0.6; E.showI = 0; return; }
      S.paused = true;
      S.ui.fail("The echo got mixed up. Instant retry of this song.");
      return;
    }
    if (E.input.length === E.seq.length) {
      SFX.chime();
      say("You matched the echo! The valley is clapping. Quietly. Valleys are polite.", "happy");
      S.bag.horn = true;
      if (E.round + 1 >= S.cfg.echoRounds) {
        const stars = E.mistakes === 0 ? 3 : E.mistakes <= 2 ? 2 : 1;
        completeStage(stars, "You matched the echo! The valley is clapping. Quietly. Valleys are polite.");
      } else {
        E.round++;
        E.phase = "wait";
        setTimeout(() => { if (S.echo === E) nextEchoRound(); }, 800);
      }
    }
    hud();
  }
  function retryEcho() {
    S.echo.input = []; S.echo.phase = "play"; S.echo.t = 0.5; S.echo.showI = 0; S.paused = false;
  }
  function drawEcho() {
    parallax("img/bg-echo.webp");
    const E = S.echo;
    sprite("img/alphorn-sprite.webp", S.W * 0.52, S.H * 0.68, Math.min(420, S.W * 0.62), 150);
    sprite("img/glockli-idle.webp", S.W * 0.18, S.H * 0.66, 78, 98);
    E.ripple.forEach((r) => {
      S.ctx.strokeStyle = "rgba(255,255,255," + r.a + ")";
      S.ctx.lineWidth = 3;
      S.ctx.beginPath(); S.ctx.arc(r.x, r.y, r.r, 0, TAU); S.ctx.stroke();
    });
    E.peaks.forEach((p) => {
      const on = E.glow === p.i || p.pulse > 0;
      const s = 1 + (p.pulse || 0) * 0.18;
      S.ctx.save();
      S.ctx.translate(p.x, p.y);
      S.ctx.scale(s, s);
      S.ctx.fillStyle = on ? "#ffe08a" : "rgba(255,248,230,.88)";
      S.ctx.strokeStyle = on ? "#c9842a" : "#1c3328";
      S.ctx.lineWidth = 4;
      S.ctx.beginPath(); S.ctx.moveTo(0, -58); S.ctx.lineTo(48, 34); S.ctx.lineTo(-48, 34); S.ctx.closePath();
      S.ctx.fill(); S.ctx.stroke();
      S.ctx.fillStyle = "#1c3328"; S.ctx.font = "800 22px Nunito, sans-serif"; S.ctx.textAlign = "center";
      S.ctx.fillText(String(p.i + 1), 0, 16);
      S.ctx.restore();
    });
    S.ctx.fillStyle = "rgba(28,51,40,.7)";
    S.ctx.fillRect(12, 52, 160, 28);
    S.ctx.fillStyle = "#fff"; S.ctx.font = "800 14px Nunito, sans-serif"; S.ctx.textAlign = "left";
    S.ctx.fillText(E.phase === "listen" ? "Your echo" : "Listen...", 22, 71);
    drawSnow(S.dt, 4);
  }

  /* ---------- stage: herd ---------- */
  function startHerd(keepMeadow) {
    const meadow = keepMeadow ? S.herd.meadow : 0;
    const lost = keepMeadow ? S.herd.lost : 0;
    const cows = [];
    const n = S.cfg.herdCows;
    const hiddenN = Math.min(S.cfg.herdHidden, n - 1);
    for (let i = 0; i < n; i++) {
      const hidden = i < hiddenN;
      cows.push({
        x: hidden ? rnd(40, S.W - 40) : rnd(S.W * 0.2, S.W * 0.8),
        y: hidden ? rnd(S.H * 0.26, S.H * 0.48) : rnd(S.H * 0.34, S.H * 0.56),
        vx: rnd(-20, 20), vy: rnd(-12, 12),
        hidden, home: false, white: i % 2 === 0, drag: false,
        bellT: rnd(0.2, 1.2), squash: 1
      });
    }
    S.herd = {
      meadow, cows, lost, t: 0, bellPulse: 0,
      chalet: { x: S.W * 0.5, y: S.H * 0.68, w: 170, h: 120 },
      hides: [
        { x: S.W * 0.18, y: S.H * 0.4, src: "img/rock.webp", w: 90, h: 70 },
        { x: S.W * 0.82, y: S.H * 0.38, src: "img/hay.webp", w: 86, h: 70 },
        { x: S.W * 0.5, y: S.H * 0.3, src: "img/flowers.webp", w: 80, h: 90 }
      ]
    };
    say(meadow === 0 ? FACTS.cows : FACTS.bells, "talk");
    hud();
  }
  function updateHerd(dt) {
    const H = S.herd;
    H.t += dt; H.bellPulse += dt;
    H.cows.forEach((c) => {
      if (c.home) return;
      if (c.drag) { c.squash = lerp(c.squash, 1.08, 8 * dt); return; }
      c.x += c.vx * dt; c.y += c.vy * dt;
      c.vx += rnd(-S.cfg.cowWander, S.cfg.cowWander) * dt;
      c.vy += rnd(-S.cfg.cowWander * 0.6, S.cfg.cowWander * 0.6) * dt;
      c.vx = clamp(c.vx, -46, 46); c.vy = clamp(c.vy, -30, 30);
      if (c.x < 36 || c.x > S.W - 36) c.vx *= -1;
      if (c.y < S.H * 0.22 || c.y > S.H * 0.60) c.vy *= -1;
      c.x = clamp(c.x, 36, S.W - 36); c.y = clamp(c.y, S.H * 0.22, S.H * 0.60);
      c.bellT -= dt;
      if (c.bellT <= 0) {
        const pan = clamp((c.x / S.W) * 2 - 1, -1, 1);
        const vol = c.hidden ? 0.2 : 0.1;
        SFX.bell(pan, vol);
        c.bellT = c.hidden ? rnd(0.9, 1.4) : rnd(1.8, 2.8);
        if (c.hidden && Math.abs(pan) > 0.35 && Math.random() < 0.35) {
          say(pan < 0 ? "That bell is louder on the left. My ears are basically satellite dishes." : "That bell is louder on the right. Follow it!", "talk");
        }
      }
      if (dist(c.x, c.y, H.chalet.x, H.chalet.y) < 78) {
        c.home = true; c.escape = (c.escape || 0); SFX.moo(); burst(c.x, c.y, "#f4d35e", 8, 80);
      }
    });
    if (S.cfg.fail && H.cows.some((c) => !c.home)) {
      H.cows.forEach((c) => {
        if (c.home && !c.escape && Math.random() < dt * 0.08) {
          c.home = false; c.escape = 1; c.x = H.chalet.x + rnd(-40, 40); c.y = H.chalet.y - 70;
          c.vx = rnd(-30, 30); H.lost++;
          say("A cow wandered into the flowers. She thinks she is a bouquet.", "oops");
        }
      });
    }
    if (H.cows.every((c) => c.home)) {
      SFX.sting(); S.bag.bell = true;
      say("All the cows are home. The chalet smells like happy bells.", "happy");
      if (H.meadow + 1 >= S.cfg.herdMeadows) {
        const stars = H.lost === 0 && H.t < 70 ? 3 : H.lost <= 2 ? 2 : 1;
        completeStage(stars, "All the cows are home. The chalet smells like happy bells.");
      } else {
        H.meadow++;
        setTimeout(() => { if (S.herd === H) startHerd(true); }, 700);
      }
    }
    hud();
  }
  function herdDown(x, y) {
    const H = S.herd;
    for (const c of H.cows) {
      if (c.home) continue;
      if (c.hidden && dist(x, y, c.x, c.y) < 54) {
        c.hidden = false; S.bag.bell = true;
        SFX.bell(clamp((c.x / S.W) * 2 - 1, -1, 1), 0.22);
        say("I found a hidden cow! The bell gave her away.", "happy");
        burst(c.x, c.y, "#fff4c2", 12, 110);
      }
      if (!c.hidden && dist(x, y, c.x, c.y) < 58) { c.drag = true; S.herd.dragCow = c; SFX.tap(); return; }
    }
  }
  function herdMove(x, y) {
    const c = S.herd && S.herd.dragCow;
    if (!c) return;
    c.x = clamp(x, 30, S.W - 30); c.y = clamp(y, S.H * 0.2, S.H * 0.70);
  }
  function herdUp() {
    if (S.herd && S.herd.dragCow) { S.herd.dragCow.drag = false; S.herd.dragCow = null; }
  }
  function drawHerd() {
    parallax("img/bg-meadow.webp");
    const H = S.herd;
    sprite("img/chalet-home.webp", H.chalet.x, H.chalet.y, 168, 138);
    H.hides.forEach((h) => sprite(h.src, h.x, h.y, h.w, h.h));
    H.cows.forEach((c) => {
      if (c.home) return;
      if (c.hidden) {
        const panHint = c.x < S.W * 0.5 ? "←" : "→";
        S.ctx.globalAlpha = 0.35 + 0.25 * Math.sin(H.bellPulse * 6);
        sprite("img/cowbell.webp", c.x, c.y, 28, 42);
        S.ctx.globalAlpha = 1;
        S.ctx.fillStyle = "#1c3328"; S.ctx.font = "800 18px Nunito"; S.ctx.fillText(panHint, c.x + (c.x < S.W * 0.5 ? -28 : 28), c.y);
      } else {
        sprite(c.white ? "img/cow-white.webp" : "img/cow-brown.webp", c.x, c.y, 92, 64, { sy: c.squash, sx: 1 / c.squash });
        sprite("img/cowbell.webp", c.x + 18, c.y + 10, 18, 28);
      }
    });
    sprite("img/glockli-idle.webp", 48, S.H * 0.7, 58, 74);
  }

  /* ---------- stage: cheese ---------- */
  function startCheese(keep) {
    const meadow = keep ? S.cheese.meadow : 0;
    const hits = keep ? S.cheese.hits : 0;
    const gotAll = keep ? S.cheese.gotAll : 0;
    const flowers = [];
    const fences = [];
    const len = (S.cfg.cheeseLen || 4200) + meadow * 500;
    for (let i = 0; i < 16; i++) {
      flowers.push({ x: rnd(50, S.W - 50), y: -80 - i * (len / 16) - rnd(0, 40), got: false });
    }
    for (let i = 0; i < 10; i++) {
      fences.push({ x: rnd(70, S.W - 70), y: -220 - i * S.cfg.fenceGap, w: 78, hit: 0 });
    }
    S.cheese = {
      meadow, hits, gotAll, got: 0, len, y: 0, flowers, fences,
      wheel: { x: S.W * 0.5, y: S.H * 0.58, vx: 0, rot: 0, squash: 1 },
      steer: 0, done: false
    };
    say(meadow === 0 ? "Cheese wheels roll. This is science. Delicious science." : "Steer the cheese! Collect flowers and dodge the fences.", "talk");
    hud();
  }
  function updateCheese(dt) {
    const C = S.cheese, w = C.wheel;
    const speed = S.cfg.cheeseSpeed;
    C.y += speed * dt;
    const key = (S.keys.ArrowLeft || S.keys.a ? -1 : 0) + (S.keys.ArrowRight || S.keys.d ? 1 : 0);
    const target = key ? key * 220 : C.steer;
    w.vx = lerp(w.vx, target, 6 * dt);
    w.x = clamp(w.x + w.vx * dt, 36, S.W - 36);
    w.rot += (speed * 0.04 + Math.abs(w.vx) * 0.01) * dt * 8;
    w.squash = lerp(w.squash, 1, 8 * dt);
    if (Math.random() < dt * 4) SFX.roll();
    C.flowers.forEach((f) => {
      const sy = f.y + C.y;
      if (!f.got && dist(w.x, w.y, f.x, sy) < 42) {
        f.got = true; C.got++; C.gotAll++; S.bag.flower = true;
        SFX.flower(); burst(f.x, sy, "#f4d35e", 10, 120);
        say("Yum, a flower! Edelweiss grows in the Alps.", "happy");
      }
    });
    C.fences.forEach((f) => {
      const sy = f.y + C.y;
      if (f.hit <= 0 && Math.abs(w.x - f.x) < 48 && Math.abs(w.y - sy) < 28) {
        f.hit = 0.6; C.hits++; w.squash = 0.7; w.vx *= -0.6;
        SFX.fence(); shake(7);
        say("Bonk! The fence did not move. The cheese did a little dance.", "oops");
        if (S.cfg.fail && C.hits >= (S.mode === "challenge" ? 3 : 5)) {
          S.paused = true;
          S.ui.fail("The cheese bumped too many fences. Instant retry of this meadow.");
        }
      }
      if (f.hit > 0) f.hit -= dt;
    });
    if (C.y > C.len) {
      if (C.got < Math.ceil(S.cfg.cheeseNeed / S.cfg.cheeseMeadows) && S.cfg.fail && S.mode === "challenge") {
        S.paused = true;
        S.ui.fail("Not enough flowers this meadow. Instant retry, cheese friend.");
        return;
      }
      S.bag.cheese = true;
      if (C.meadow + 1 >= S.cfg.cheeseMeadows) {
        const stars = C.hits === 0 && C.gotAll >= S.cfg.cheeseNeed ? 3 : C.hits <= 2 ? 2 : 1;
        completeStage(stars, "Cheese wheels roll. This is science. Delicious science.");
      } else {
        C.meadow++;
        startCheese(true);
      }
    }
    hud();
  }
  function retryCheese() {
    startCheese(true);
    S.cheese.hits = Math.max(0, S.cheese.hits - 1);
    S.paused = false;
  }
  function drawCheese() {
    const C = S.cheese;
    drawCover(img("img/bg-roll.webp"), 0, 0, S.W, S.H);
    C.flowers.forEach((f) => {
      const sy = f.y + C.y;
      if (!f.got && sy > -40 && sy < S.H + 40) sprite("img/flowers.webp", f.x, sy, 40, 50);
    });
    C.fences.forEach((f) => {
      const sy = f.y + C.y;
      if (sy > -40 && sy < S.H + 40) sprite("img/fence.webp", f.x, sy, f.w, 46, { rot: f.hit > 0 ? Math.sin(f.hit * 20) * 0.1 : 0 });
    });
    const w = C.wheel;
    sprite("img/cheese.webp", w.x, w.y, 70, 70, { rot: w.rot, sx: 1 / w.squash, sy: w.squash });
    sprite("img/glockli-jump.webp", w.x, w.y - 48, 44, 54);
  }

  /* ---------- stage: tell ---------- */
  function startTell() {
    S.tell = {
      shots: 0, hits: 0, misses: 0, wind: 0, aim: -0.7, power: 0.72,
      bolt: null,       appleOn: true, cool: 0,
      post: { x: S.W * 0.74, y: S.H * 0.58 },
      silly: [
        { x: S.W * 0.58, y: S.H * 0.64, kind: "bell" },
        { x: S.W * 0.86, y: S.H * 0.62, kind: "rock" },
        { x: S.W * 0.66, y: S.H * 0.70, kind: "hay" }
      ]
    };
    newTellWind();
    say(FACTS.tell, "talk");
    laterSay("The apple sits on a post. We never aim at a person.", "talk", 2400);
    hud();
  }
  function newTellWind() {
    const mag = S.cfg.tellWind;
    S.tell.wind = mag ? rnd(-mag, mag) : 0;
    if (Math.abs(S.tell.wind) > 20) say("The wind is pushing the bolt. Watch the little flag.", "talk");
  }
  function tellOrigin() {
    return { x: S.W * 0.18, y: S.H * 0.64 };
  }
  function tellFlightError(aim, power, tx, ty, wind) {
    const o = tellOrigin();
    let x = o.x, y = o.y;
    let vx = Math.cos(aim) * 500 * power;
    let vy = Math.sin(aim) * 500 * power;
    let best = 1e9;
    const grav = S.cfg.tellGrav || 280;
    for (let i = 0; i < 90; i++) {
      vy += grav * 0.03;
      vx += wind * 0.03;
      x += vx * 0.03;
      y += vy * 0.03;
      best = Math.min(best, dist(x, y, tx, ty));
      if (x > S.W + 30 || y > S.H + 30 || x < -30) break;
    }
    return best;
  }
  function solveTellShot(tx, ty) {
    const o = tellOrigin();
    const wind = S.tell.wind || 0;
    let best = { err: 1e9, aim: Math.atan2(ty - o.y, tx - o.x), power: 0.9 };
    for (let p = 0.55; p <= 1.001; p += 0.05) {
      for (let a = -1.25; a <= 0.35; a += 0.025) {
        const err = tellFlightError(a, p, tx, ty, wind);
        if (err < best.err) best = { err, aim: a, power: p };
      }
    }
    return best;
  }
  function tellAim(x, y) {
    const T = S.tell;
    const o = tellOrigin();
    const apple = { x: T.post.x, y: T.post.y - 78 };
    const assist = S.mode === "easy" ? 110 : S.mode === "normal" ? 42 : 0;
    if (assist && dist(x, y, apple.x, apple.y) < assist) {
      const key = apple.x.toFixed(1) + ":" + apple.y.toFixed(1) + ":" + (T.wind || 0).toFixed(1);
      if (T.solKey !== key) { T.sol = solveTellShot(apple.x, apple.y); T.solKey = key; }
      T.aim = T.sol.aim;
      T.power = T.sol.power;
      return;
    }
    T.aim = Math.atan2(y - o.y, x - o.x);
    T.power = clamp(dist(x, y, o.x, o.y) / 260, 0.42, 1);
  }
  function shootTell() {
    const T = S.tell;
    if (!T || T.bolt || T.cool > 0 || !T.appleOn) return;
    const spd = 500 * T.power;
    const o = tellOrigin();
    T.bolt = {
      x: o.x, y: o.y,
      vx: Math.cos(T.aim) * spd, vy: Math.sin(T.aim) * spd, rot: T.aim
    };
    T.shots++; SFX.shoot(); shake(3);
  }
  function updateTell(dt) {
    const T = S.tell;
    T.cool = Math.max(0, T.cool - dt);
    if (S.pointer.down) tellAim(S.pointer.x, S.pointer.y);
    if (S.keys.ArrowUp) T.aim -= dt * 0.9;
    if (S.keys.ArrowDown) T.aim += dt * 0.9;
    if (S.keys.ArrowLeft) T.power = clamp(T.power - dt * 0.4, 0.35, 1);
    if (S.keys.ArrowRight) T.power = clamp(T.power + dt * 0.4, 0.35, 1);
    if (!T.bolt) return;
    const b = T.bolt;
    b.vy += (S.cfg.tellGrav || 280) * dt;
    b.vx += T.wind * dt;
    b.x += b.vx * dt; b.y += b.vy * dt;
    b.rot = Math.atan2(b.vy, b.vx);
    const apple = { x: T.post.x, y: T.post.y - 78 };
    const pad = 22 * S.cfg.tellPad;
    if (T.appleOn && dist(b.x, b.y, apple.x, apple.y) < pad) {
      T.appleOn = false; T.hits++; T.bolt = null; T.cool = 0.4;
      S.bag.apple = true; SFX.apple(); shake(6);
      burst(apple.x, apple.y, "#e24b4b", 16, 160);
      say("You hit the apple! The legend says Tell was brave. The apple is now applesauce.", "happy");
      afterTellShot();
      return;
    }
    for (const s of T.silly) {
      if (dist(b.x, b.y, s.x, s.y) < 28) {
        T.bolt = null; T.misses++; T.cool = 0.35; SFX.boing(); shake(5);
        burst(s.x, s.y, "#ffe08a", 10, 100);
        say(s.kind === "bell" ? "Missed! The bolt boinged off a cowbell. The cowbell is unimpressed." : s.kind === "rock" ? "The bolt hit a rock and went boing. The rock is fine. Rocks are dramatic." : "The bolt hit the hay. Hay is very forgiving.", "oops");
        afterTellShot();
        return;
      }
    }
    if (b.x > S.W + 20 || b.y > S.H + 20 || b.x < -20) {
      T.bolt = null; T.misses++; T.cool = 0.3; SFX.oops();
      afterTellShot();
    }
  }
  function afterTellShot() {
    const T = S.tell;
    hud();
    if (T.hits >= S.cfg.tellShots) {
      const stars = T.misses === 0 ? 3 : T.misses <= 2 ? 2 : 1;
      completeStage(stars, "You hit the apple! The legend says Tell was brave. The apple is now applesauce.");
      return;
    }
    if (S.cfg.fail && T.misses >= (S.mode === "challenge" ? 3 : 5) && T.hits < S.cfg.tellShots) {
      S.paused = true;
      S.ui.fail("The bolts are dizzy from boinging. Instant retry of the legend range.");
      return;
    }
    T.appleOn = true;
    newTellWind();
  }
  function retryTell() {
    S.tell.misses = 0; S.tell.appleOn = true; S.tell.bolt = null; S.paused = false; newTellWind();
  }
  function drawTell() {
    parallax("img/bg-legend.webp");
    const T = S.tell;
    S.ctx.fillStyle = "rgba(255,244,214,.92)";
    S.ctx.fillRect(S.W * 0.5 - 150, 50, 300, 28);
    S.ctx.fillStyle = "#1c3328"; S.ctx.font = "800 14px Nunito"; S.ctx.textAlign = "center";
    S.ctx.fillText("Legend, not proven history", S.W * 0.5, 69);
    sprite("img/post.webp", T.post.x, T.post.y, 36, 150);
    if (T.appleOn) sprite("img/apple.webp", T.post.x, T.post.y - 78, 42, 48);
    T.silly.forEach((s) => {
      if (s.kind === "bell") sprite("img/cowbell.webp", s.x, s.y, 28, 44);
      if (s.kind === "rock") sprite("img/rock.webp", s.x, s.y, 54, 42);
      if (s.kind === "hay") sprite("img/hay.webp", s.x, s.y, 58, 46);
    });
    sprite("img/crossbow.webp", S.W * 0.18, S.H * 0.64, 110, 50, { rot: T.aim });
    sprite("img/glockli-idle.webp", S.W * 0.1, S.H * 0.70, 56, 70);
    if (!T.bolt) {
      S.ctx.strokeStyle = "rgba(255,255,255,.7)"; S.ctx.setLineDash([6, 6]); S.ctx.beginPath();
      const o = tellOrigin();
      let x = o.x, y = o.y;
      let vx = Math.cos(T.aim) * 500 * T.power, vy = Math.sin(T.aim) * 500 * T.power;
      S.ctx.moveTo(x, y);
      for (let i = 0; i < 22; i++) {
        vy += (S.cfg.tellGrav || 280) * 0.04; vx += T.wind * 0.04; x += vx * 0.04; y += vy * 0.04;
        S.ctx.lineTo(x, y);
      }
      S.ctx.stroke(); S.ctx.setLineDash([]);
    } else sprite("img/bolt.webp", T.bolt.x, T.bolt.y, 46, 14, { rot: T.bolt.rot });
    S.ctx.fillStyle = "#fff"; S.ctx.font = "800 13px Nunito"; S.ctx.textAlign = "left";
    S.ctx.fillText("Wind " + (T.wind > 8 ? "→" : T.wind < -8 ? "←" : "·") + "  " + Math.round(T.wind), 16, S.H - 18);
    const fx = S.W - 36, fy = 100;
    S.ctx.strokeStyle = "#e0b15a"; S.ctx.beginPath(); S.ctx.moveTo(fx, fy); S.ctx.lineTo(fx + T.wind * 0.25, fy + 18); S.ctx.stroke();
    drawSnow(S.dt, T.wind * 0.15);
  }

  /* ---------- stage: oath + quiz ---------- */
  function startOath() {
    S.oath = {
      flags: [
        { id: "uri", src: "img/flag-uri.webp", x: S.W * 0.2, y: S.H * 0.42, home: false },
        { id: "schwyz", src: "img/flag-schwyz.webp", x: S.W * 0.5, y: S.H * 0.34, home: false },
        { id: "unter", src: "img/flag-unterwalden.webp", x: S.W * 0.8, y: S.H * 0.44, home: false }
      ],
      stone: { x: S.W * 0.5, y: S.H * 0.56 },
      drag: null, quizOn: false, qi: 0, correct: 0, miss: 0, qTime: 0, locked: false
    };
    say(FACTS.oath, "talk");
    laterSay("Drag the three flags together. Friends who help each other are stronger.", "talk", 2600);
    hud();
  }
  function oathDown(x, y) {
    const O = S.oath;
    if (O.quizOn) { tapQuiz(x, y); return; }
    O.flags.forEach((f) => { if (!f.home && dist(x, y, f.x, f.y) < 60) O.drag = f; });
  }
  function oathMove(x, y) {
    if (S.oath && S.oath.drag) { S.oath.drag.x = x; S.oath.drag.y = y; }
  }
  function oathUp() {
    const O = S.oath; if (!O || !O.drag) return;
    const f = O.drag; O.drag = null;
    if (dist(f.x, f.y, O.stone.x, O.stone.y) < S.cfg.flagSnap + 20) {
      f.home = true; f.x = O.stone.x + (f.id === "uri" ? -46 : f.id === "unter" ? 46 : 0); f.y = O.stone.y - 10;
      SFX.flag(); burst(f.x, f.y, "#ffe08a", 10, 90);
    }
    if (O.flags.every((fl) => fl.home)) {
      S.bag.flags = true; SFX.sting();
      say("They promised to help each other. That was a beginning of Switzerland.", "happy");
      setTimeout(() => beginQuiz(), 1200);
    }
  }
  function beginQuiz() {
    const O = S.oath;
    O.quizOn = true; O.qi = 0; O.correct = 0; O.miss = 0; O.qTime = S.cfg.quizTime; O.locked = false;
    say("Boss quiz time! A mix of everything we played. You have got this.", "talk");
    hud();
  }
  function quizChoices(item) {
    const O = S.oath;
    if (O.choiceCache && O.choiceQi === O.qi) return O.choiceCache;
    const list = item.a.slice(0, S.cfg.quizChoices).map((text, i) => ({ text, i }));
    if (S.mode !== "easy") {
      for (let i = list.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        const tmp = list[i]; list[i] = list[j]; list[j] = tmp;
      }
    }
    O.choiceCache = list;
    O.choiceQi = O.qi;
    return list;
  }
  function tapQuiz(x, y) {
    const O = S.oath; if (!O.quizOn || O.locked) return;
    const boxes = quizBoxes();
    boxes.forEach((b) => {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) answerQuiz(b.i);
    });
  }
  function quizBoxes() {
    const item = QUIZ[S.oath.qi];
    if (!item) return [];
    const choices = quizChoices(item);
    const w = Math.min(420, S.W - 32);
    return choices.map((c, n) => ({
      x: (S.W - w) / 2, y: S.H * 0.38 + n * 58, w, h: 50, i: c.i, text: c.text
    }));
  }
  function answerQuiz(i) {
    const O = S.oath, item = QUIZ[O.qi];
    if (!item) return;
    if (i === item.ok) {
      O.correct++; O.locked = true; SFX.chime();
      say(item.yes, "happy");
      setTimeout(() => nextQuiz(), 900);
    } else {
      O.miss++; SFX.oops(); shake(4);
      say("Try another answer. Listen to the fact, then pick.", "oops");
      if (!S.cfg.fail) return;
    }
  }
  function nextQuiz() {
    const O = S.oath;
    O.qi++; O.locked = false; O.qTime = S.cfg.quizTime;
    if (O.qi >= QUIZ.length) {
      const stars = O.miss === 0 ? 3 : O.miss <= 3 ? 2 : 1;
      completeStage(stars, "Quiz complete! You remembered the Alps, the bells, the horn, the oath, and the legend.");
    } else hud();
  }
  function updateOath(dt) {
    const O = S.oath;
    if (O.quizOn && S.cfg.quizTime) {
      O.qTime -= dt;
      if (O.qTime <= 0 && !O.locked) {
        O.miss++; O.qTime = S.cfg.quizTime;
        say("Try another answer. Listen to the fact, then pick.", "oops");
        if (S.mode === "challenge") nextQuiz();
      }
    }
  }
  function drawOath() {
    parallax("img/bg-oath.webp");
    const O = S.oath;
    S.ctx.fillStyle = "rgba(90,70,40,.55)";
    S.ctx.beginPath(); S.ctx.ellipse(O.stone.x, O.stone.y + 18, 70, 18, 0, 0, TAU); S.ctx.fill();
    sprite("img/rock.webp", O.stone.x, O.stone.y + 8, 90, 50);
    O.flags.forEach((f) => sprite(f.src, f.x, f.y, 78, 64, { sy: f.home ? 1.05 : 1 }));
    sprite("img/glockli-happy.webp", 50, S.H * 0.62, 60, 78);
    if (!O.quizOn) return;
    const item = QUIZ[O.qi];
    if (!item) return;
    S.ctx.fillStyle = "rgba(28,51,40,.55)"; S.ctx.fillRect(0, 0, S.W, S.H);
    S.ctx.fillStyle = "#fff"; S.ctx.font = "800 22px Fraunces, serif"; S.ctx.textAlign = "center";
    wrapText(item.q, S.W / 2, S.H * 0.22, S.W - 40, 26);
    quizBoxes().forEach((b) => {
      S.ctx.fillStyle = "#fbf5e6";
      roundRect(b.x, b.y, b.w, b.h, 14); S.ctx.fill();
      S.ctx.fillStyle = "#1f2430"; S.ctx.font = "800 16px Nunito"; S.ctx.textAlign = "center";
      S.ctx.fillText(b.text, b.x + b.w / 2, b.y + 31);
    });
    if (S.cfg.quizTime) {
      S.ctx.fillStyle = "#ffe08a"; S.ctx.fillText("Time " + Math.ceil(O.qTime), S.W / 2, S.H * 0.32);
    }
  }
  function wrapText(text, x, y, max, lh) {
    const words = text.split(" ");
    let line = "", yy = y;
    words.forEach((w) => {
      const test = line ? line + " " + w : w;
      if (S.ctx.measureText(test).width > max) { S.ctx.fillText(line, x, yy); line = w; yy += lh; }
      else line = test;
    });
    S.ctx.fillText(line, x, yy);
  }
  function roundRect(x, y, w, h, r) {
    S.ctx.beginPath();
    S.ctx.moveTo(x + r, y);
    S.ctx.arcTo(x + w, y, x + w, y + h, r);
    S.ctx.arcTo(x + w, y + h, x, y + h, r);
    S.ctx.arcTo(x, y + h, x, y, r);
    S.ctx.arcTo(x, y, x + w, y, r);
    S.ctx.closePath();
  }

  /* ---------- flow ---------- */
  function completeStage(stars, line) {
    S.stars[S.stage] = Math.max(S.stars[S.stage], stars);
    S.paused = true;
    SFX.sting();
    if (stars === 3) say("Three stars! I am doing a tiny goat dance.", "happy");
    else say(line, "happy");
    hud();
    S.ui.stageClear(STAGES[S.stage].name, stars, line);
  }
  function nextStage() {
    S.paused = false;
    S.stage++;
    S.stageTime = 0;
    if (S.stage >= STAGES.length) { showResults(); return; }
    enterStage();
  }
  function enterStage() {
    S.particles = [];
    S.sayGen++;
    const id = STAGES[S.stage].id;
    if (id === "climb") { startClimb(false); say(FACTS.alps, "talk"); laterSay("Tap or hold to jump. Goats are excellent at this. I have practiced on the sofa.", "talk", 2200); }
    if (id === "echo") startEcho();
    if (id === "herd") startHerd(false);
    if (id === "cheese") startCheese(false);
    if (id === "tell") startTell();
    if (id === "oath") startOath();
    hud();
    if (S.ui.legend) S.ui.legend(id === "tell");
  }
  function showResults() {
    S.phase = "results";
    const total = S.stars.reduce((a, b) => a + b, 0);
    say("You finished my Alpine adventure! Look at your stars.", "happy");
    S.ui.results({ stars: S.stars.slice(), total, bag: Object.assign({}, S.bag), stages: STAGES.map((s) => s.name) });
  }
  function retryStage() {
    S.paused = false;
    S.ui.hideOverlay();
    const id = STAGES[S.stage].id;
    if (id === "climb") retryClimb();
    if (id === "echo") retryEcho();
    if (id === "cheese") retryCheese();
    if (id === "tell") retryTell();
    say("Almost! Instant retry. Goats bounce back.", "talk");
  }

  function update(dt) {
    S.time += dt; S.stageTime += dt; S.dt = dt;
    S.shake = Math.max(0, S.shake - dt * 18);
    if (S.phase !== "play" || S.paused) return;
    const id = STAGES[S.stage].id;
    if (id === "climb") updateClimb(dt);
    if (id === "echo") updateEcho(dt);
    if (id === "herd") updateHerd(dt);
    if (id === "cheese") updateCheese(dt);
    if (id === "tell") updateTell(dt);
    if (id === "oath") updateOath(dt);
  }
  function draw() {
    const ctx = S.ctx;
    ctx.clearRect(0, 0, S.W, S.H);
    ctx.save();
    if (S.shake) ctx.translate(rnd(-S.shake, S.shake), rnd(-S.shake, S.shake));
    if (S.phase === "title") {
      drawCover(img("img/hero.webp"), 0, 0, S.W, S.H);
      drawSnow(S.dt || 0.016, 6);
    } else if (S.phase === "results") {
      drawCover(img("img/hero.webp"), 0, 0, S.W, S.H);
    } else {
      const id = STAGES[S.stage].id;
      if (id === "climb") drawClimb();
      if (id === "echo") drawEcho();
      if (id === "herd") drawHerd();
      if (id === "cheese") drawCheese();
      if (id === "tell") drawTell();
      if (id === "oath") drawOath();
      drawParticles(S.dt || 0.016);
    }
    ctx.restore();
  }
  function loop(now) {
    const dt = Math.min(0.05, ((now - (S.last || now)) / 1000) || 0.016);
    S.last = now;
    S.frames++; S.fpsT += dt;
    if (S.fpsT >= 0.5) { S.fps = S.frames / S.fpsT; S.frames = 0; S.fpsT = 0; }
    update(dt);
    draw();
    S.raf = requestAnimationFrame(loop);
  }

  /* ---------- input ---------- */
  function canvasPoint(e) {
    const r = S.canvas.getBoundingClientRect();
    const src = e.touches ? (e.touches[0] || e.changedTouches[0]) : e;
    return { x: src.clientX - r.left, y: src.clientY - r.top };
  }
  function onDown(e) {
    if (S.phase !== "play") return;
    unlockAudio();
    const p = canvasPoint(e);
    S.pointer.down = true; S.pointer.x = p.x; S.pointer.y = p.y; S.pointer.sx = p.x; S.pointer.sy = p.y;
    const id = STAGES[S.stage].id;
    if (S.paused) return;
    if (id === "climb") { S.hold = 1; S.charge = 0.12; }
    if (id === "echo") tapEcho(p.x, p.y);
    if (id === "herd") herdDown(p.x, p.y);
    if (id === "cheese") S.cheese.steer = (p.x - S.W / 2) * 1.6;
    if (id === "tell") tellAim(p.x, p.y);
    if (id === "oath") oathDown(p.x, p.y);
  }
  function onMove(e) {
    if (!S.pointer.down || S.phase !== "play") return;
    const p = canvasPoint(e);
    S.pointer.x = p.x; S.pointer.y = p.y;
    const id = STAGES[S.stage].id;
    if (id === "herd") herdMove(p.x, p.y);
    if (id === "cheese" && S.cheese) S.cheese.steer = (p.x - S.W / 2) * 1.6;
    if (id === "tell") tellAim(p.x, p.y);
    if (id === "oath") oathMove(p.x, p.y);
  }
  function onUp(e) {
    if (S.phase !== "play") return;
    const p = e ? canvasPoint(e) : S.pointer;
    const id = STAGES[S.stage] && STAGES[S.stage].id;
    if (!S.paused && id === "climb" && S.hold) jumpClimb(p.x, p.y);
    if (!S.paused && id === "tell") shootTell();
    if (id === "herd") herdUp();
    if (id === "oath") oathUp();
    S.pointer.down = false; S.hold = 0;
  }
  function onKey(e, down) {
    S.keys[e.key] = down;
    if (!down || S.phase !== "play" || S.paused) return;
    const id = STAGES[S.stage].id;
    if (id === "climb" && (e.key === " " || e.key === "ArrowUp")) { S.hold = 1; S.charge = 0.55; }
    if (id === "echo" && e.key >= "1" && e.key <= "5") {
      const p = S.echo.peaks[(+e.key) - 1];
      if (p) tapEcho(p.x, p.y);
    }
    if (id === "tell" && e.key === " ") shootTell();
    if (id === "oath" && S.oath.quizOn && e.key >= "1" && e.key <= "3") {
      const box = quizBoxes()[(+e.key) - 1];
      if (box) answerQuiz(box.i);
    }
  }
  function onKeyUp(e) {
    S.keys[e.key] = false;
    if (S.phase === "play" && !S.paused && STAGES[S.stage].id === "climb" && (e.key === " " || e.key === "ArrowUp") && S.climb) {
      const next = S.climb.plats[Math.min(S.climb.plats.length - 1, S.climb.goat.on + 1)];
      if (next) {
        const scr = climbWorldToScreen(next);
        jumpClimb(scr.x, scr.y);
      }
      S.hold = 0;
    }
  }

  /* ---------- QA helpers ---------- */
  function snapshot() {
    return {
      ready: S.ready, phase: S.phase, stage: S.stage, stageId: STAGES[S.stage] && STAGES[S.stage].id,
      paused: S.paused, stars: S.stars.slice(), fps: S.fps, mode: S.mode,
      climb: S.climb && { ridge: S.climb.ridge, on: S.climb.goat.on, y: S.climb.goat.y, falls: S.climb.falls },
      echo: S.echo && { round: S.echo.round, phase: S.echo.phase, seq: S.echo.seq.slice(), input: S.echo.input.slice() },
      herd: S.herd && { meadow: S.herd.meadow, home: S.herd.cows.filter((c) => c.home).length, hidden: S.herd.cows.filter((c) => c.hidden && !c.home).length },
      cheese: S.cheese && { meadow: S.cheese.meadow, got: S.cheese.got, hits: S.cheese.hits, y: S.cheese.y, len: S.cheese.len },
      tell: S.tell && { hits: S.tell.hits, misses: S.tell.misses, appleOn: S.tell.appleOn },
      oath: S.oath && { quizOn: S.oath.quizOn, qi: S.oath.qi, home: S.oath.flags.filter((f) => f.home).length, correct: S.oath.correct }
    };
  }
  function targets() {
    const out = [];
    if (S.phase !== "play") return out;
    const id = STAGES[S.stage].id;
    if (id === "climb" && S.climb) {
      S.climb.plats.forEach((p, i) => {
        const scr = climbWorldToScreen(p);
        if (scr.y > 40 && scr.y < S.H - 40) out.push({ id: "plat" + i, kind: "platform", x: scr.x, y: scr.y, i });
      });
    }
    if (id === "echo" && S.echo) S.echo.peaks.forEach((p) => out.push({ id: "peak" + p.i, kind: "peak", x: p.x, y: p.y, i: p.i }));
    if (id === "herd" && S.herd) {
      S.herd.cows.forEach((c, i) => { if (!c.home) out.push({ id: "cow" + i, kind: c.hidden ? "hidden" : "cow", x: c.x, y: c.y, i }); });
      out.push({ id: "chalet", kind: "chalet", x: S.herd.chalet.x, y: S.herd.chalet.y });
    }
    if (id === "cheese" && S.cheese) {
      S.cheese.flowers.forEach((f, i) => {
        const sy = f.y + S.cheese.y;
        if (!f.got && sy > 0 && sy < S.H) out.push({ id: "flower" + i, kind: "flower", x: f.x, y: sy });
      });
      out.push({ id: "cheese", kind: "cheese", x: S.cheese.wheel.x, y: S.cheese.wheel.y });
    }
    if (id === "tell" && S.tell) out.push({ id: "apple", kind: "apple", x: S.tell.post.x, y: S.tell.post.y - 78 });
    if (id === "oath" && S.oath) {
      if (!S.oath.quizOn) {
        S.oath.flags.forEach((f) => { if (!f.home) out.push({ id: f.id, kind: "flag", x: f.x, y: f.y }); });
        out.push({ id: "stone", kind: "stone", x: S.oath.stone.x, y: S.oath.stone.y });
      } else if (QUIZ[S.oath.qi]) quizBoxes().forEach((b, n) => out.push({ id: "q" + n, kind: "choice", x: b.x + b.w / 2, y: b.y + b.h / 2, ok: b.i === QUIZ[S.oath.qi].ok, text: b.text }));
    }
    return out;
  }

  function start(mode, ui) {
    S.ui = ui || S.ui;
    S.mode = DIFF[mode] ? mode : "normal";
    S.cfg = DIFF[S.mode];
    S.stage = 0; S.stars = [0, 0, 0, 0, 0, 0]; S.bag = {};
    S.phase = "play"; S.paused = false; S.stageTime = 0;
    S.snow = []; flakes(36);
    enterStage();
    if (S.mode === "easy") say("Easy trail is gentle. I will catch you if you slip.", "talk");
    if (S.mode === "challenge") say("Challenge trail has wind and timers. Hold your cheese.", "talk");
    if (S.mode === "normal") say("Switzerland is a mountainous country in Europe, and the Alps are its mountains.", "talk");
  }

  function boot(canvas, ui) {
    S.canvas = canvas;
    S.ctx = canvas.getContext("2d");
    S.ui = ui;
    resize();
    flakes(28);
    loadImages(() => { S.ready = true; });
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); onDown(e); });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    global.addEventListener("keydown", (e) => onKey(e, true));
    global.addEventListener("keyup", onKeyUp);
    global.addEventListener("resize", resize);
    S.running = true;
    S.raf = requestAnimationFrame(loop);
  }

  global.AlpineGame = {
    boot, start, snapshot, targets, setMute, unlockAudio, retryStage, nextStage,
    resize, STAGES, QUIZ, COLLECT, FACTS
  };
  function gotoStage(n) {
    S.stage = clamp(n | 0, 0, STAGES.length - 1);
    S.phase = "play";
    S.paused = false;
    enterStage();
  }

  global.GLOCKLI = {
    get ready() { return S.ready; },
    snapshot, targets, gotoStage,
    start: (mode) => start(mode, S.ui),
    canvas: () => S.canvas
  };
})(window);
