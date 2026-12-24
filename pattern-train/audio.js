/* Pattern Train — Audio Engine (ElevenLabs Clara + Procedural Web Audio SFX) */
(function () {
  "use strict";

  const CLIPS = {
    welcome:       { src: "audio/01_welcome.mp3",        text: "All aboard the Pattern Train! Tap the big engine to play!" },
    world_colors:  { src: "audio/02_world_colors.mp3",   text: "Color Lanterns! Listen to the glowing lantern pattern!" },
    world_shapes:  { src: "audio/03_world_shapes.mp3",   text: "Shape Blocks! Let's load the wooden shape blocks onto the train!" },
    world_nature:  { src: "audio/04_world_nature.mp3",   text: "Nature Cargo! Time to carry forest treasures across the valley!" },
    what_next:     { src: "audio/05_what_next.mp3",      text: "What comes next?" },
    all_aboard:    { src: "audio/06_all_aboard.mp3",     text: "Toot toot! All aboard! Watch the train go!" },
    great_job:     { src: "audio/07_great_job.mp3",      text: "Hooray! You finished the pattern! Off goes the train!" },
    way_to_go:     { src: "audio/08_way_to_go.mp3",      text: "Wonderful job! Listen to that train chug down the track!" },
    world_done:    { src: "audio/09_world_done.mp3",     text: "Amazing work! You completed every train in this world!" },
    hint:          { src: "audio/10_hint.mp3",           text: "Ooh, almost! Let's look at the pattern together and try again!" },
    whistle_fun:   { src: "audio/11_whistle_fun.mp3",    text: "Toot toot! Full steam ahead!" },
    red:           { src: "audio/12_item_red.mp3",       text: "Red" },
    blue:          { src: "audio/13_item_blue.mp3",      text: "Blue" },
    yellow:        { src: "audio/14_item_yellow.mp3",    text: "Yellow" },
    green:         { src: "audio/15_item_green.mp3",     text: "Green" },
    star:          { src: "audio/16_item_star.mp3",      text: "Star" },
    circle:        { src: "audio/17_item_circle.mp3",    text: "Circle" },
    triangle:      { src: "audio/18_item_triangle.mp3",  text: "Triangle" },
    heart:         { src: "audio/19_item_heart.mp3",     text: "Heart" },
    apple:         { src: "audio/20_item_apple.mp3",     text: "Apple" },
    pinecone:      { src: "audio/21_item_pinecone.mp3",  text: "Pinecone" },
    sunflower:     { src: "audio/22_item_sunflower.mp3", text: "Sunflower" },
    acorn:         { src: "audio/23_item_acorn.mp3",     text: "Acorn" },
    butterfly:     { src: "audio/24_item_butterfly.mp3", text: "Butterfly" },
  };

  let ctx = null;
  let currentAudio = null;
  let seqToken = 0;
  let chugTimer = null;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function stopVoice() {
    seqToken++;
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function fallbackSpeak(text, token) {
    return new Promise(function (resolve) {
      if (token !== seqToken || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.95;
        u.pitch = 1.08;
        u.onend = function () { resolve(); };
        u.onerror = function () { resolve(); };
        window.speechSynthesis.speak(u);
      } catch (_) {
        resolve();
      }
    });
  }

  function playClip(key, token) {
    const clip = CLIPS[key];
    if (!clip || token !== seqToken) return Promise.resolve();
    return new Promise(function (resolve) {
      const audio = new Audio(clip.src);
      audio.preload = "auto";
      currentAudio = audio;
      let done = false;
      function finish() {
        if (done) return;
        done = true;
        if (currentAudio === audio) currentAudio = null;
        resolve();
      }
      audio.addEventListener("ended", finish, { once: true });
      audio.addEventListener("error", function () {
        if (done) return;
        done = true;
        if (currentAudio === audio) currentAudio = null;
        fallbackSpeak(clip.text, token).then(resolve);
      }, { once: true });
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
          if (done) return;
          done = true;
          if (currentAudio === audio) currentAudio = null;
          fallbackSpeak(clip.text, token).then(resolve);
        });
      }
    });
  }

  function wait(ms, token) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve(token === seqToken);
      }, ms);
    });
  }

  async function sayClip(key) {
    stopVoice();
    const token = seqToken;
    await playClip(key, token);
  }

  async function saySequence(steps, onStep) {
    stopVoice();
    const token = seqToken;
    for (let i = 0; i < steps.length; i++) {
      if (token !== seqToken) return false;
      const step = steps[i];
      if (onStep) onStep(step, i, true);
      await playClip(step.key, token);
      if (onStep) onStep(step, i, false);
      if (step.pauseMs && token === seqToken) {
        await wait(step.pauseMs, token);
      }
    }
    return token === seqToken;
  }

  /* ===== Procedural Web Audio Sound Effects ===== */

  function makeNoiseBuffer(ac, seconds) {
    const len = Math.floor(ac.sampleRate * seconds);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  // Warm 3-note wooden-train steam whistle ("Tooooot — toot!")
  function playWhistle() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    function blast(start, dur, vol) {
      const freqs = [370, 440, 554.37]; // F#4, A4, C#5 warm steam chord
      const master = ac.createGain();
      master.gain.setValueAtTime(0.0001, start);
      master.gain.exponentialRampToValueAtTime(vol, start + 0.05);
      master.gain.setValueAtTime(vol * 0.92, start + dur - 0.08);
      master.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      master.connect(ac.destination);

      freqs.forEach(function (f, idx) {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f * 0.985, start);
        osc.frequency.exponentialRampToValueAtTime(f, start + 0.07);
        osc.frequency.setValueAtTime(f, start + dur - 0.08);
        osc.frequency.exponentialRampToValueAtTime(f * 0.97, start + dur);
        g.gain.value = idx === 0 ? 0.36 : 0.24;
        osc.connect(g);
        g.connect(master);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });

      // Soft airy steam hiss layered underneath
      const noise = ac.createBufferSource();
      noise.buffer = makeNoiseBuffer(ac, dur + 0.05);
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800;
      bp.Q.value = 1.8;
      const ng = ac.createGain();
      ng.gain.setValueAtTime(0.0001, start);
      ng.gain.linearRampToValueAtTime(vol * 0.22, start + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(ac.destination);
      noise.start(start);
      noise.stop(start + dur + 0.02);
    }

    blast(now, 0.36, 0.16);
    blast(now + 0.44, 0.22, 0.15);
  }

  // Crisp wooden toy click-clack when a cargo piece couples
  function playCouple() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;

    // Wooden block knock
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.075);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.1);

    // Little brass latch ping
    const ping = ac.createOscillator();
    const pg = ac.createGain();
    ping.type = "sine";
    ping.frequency.setValueAtTime(880, now + 0.04);
    pg.gain.setValueAtTime(0.14, now + 0.04);
    pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    ping.connect(pg);
    pg.connect(ac.destination);
    ping.start(now + 0.04);
    ping.stop(now + 0.25);
  }

  // Cheerful ascending glockenspiel chime
  function playChime() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach(function (freq, i) {
      const t = now + i * 0.085;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  // Gentle soft wooden boop on wrong tap (zero penalty feel)
  function playWrong() {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime;
    [290, 230].forEach(function (freq, i) {
      const t = now + i * 0.1;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    });
  }

  // Rhythmic chug-chug-chug-chug steam departure
  function playChug(durationMs) {
    const ac = ensureContext();
    if (!ac) return;
    if (chugTimer) {
      clearInterval(chugTimer);
      chugTimer = null;
    }
    const buf = makeNoiseBuffer(ac, 0.12);
    let step = 0;
    const startMs = Date.now();

    function onePuff() {
      if (Date.now() - startMs > durationMs) {
        clearInterval(chugTimer);
        chugTimer = null;
        return;
      }
      const now = ac.currentTime;
      const accent = (step % 4 === 0) ? 1.25 : 0.78;
      step++;
      const src = ac.createBufferSource();
      src.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = accent > 1 ? 920 : 1220;
      bp.Q.value = 1.4;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.12 * accent, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      src.connect(bp);
      bp.connect(g);
      g.connect(ac.destination);
      src.start(now);
      src.stop(now + 0.11);
    }

    onePuff();
    chugTimer = setInterval(onePuff, 145);
  }

  window.PatternAudio = {
    unlock: ensureContext,
    stopVoice: stopVoice,
    sayClip: sayClip,
    saySequence: saySequence,
    playWhistle: playWhistle,
    playCouple: playCouple,
    playChime: playChime,
    playWrong: playWrong,
    playChug: playChug,
  };
})();
