/* Audio & Web Audio SFX engine for Letter Sound Hunt — Stewart Homeschooling Resources */
window.LSH_AUDIO = (function () {
  "use strict";

  const CLIPS = {
    welcome:     { file: "audio/00_welcome.mp3",     text: "Welcome to Letter Sound Hunt! Tap a big picture to play!" },
    mode_scene:  { file: "audio/01_mode_scene.mp3",  text: "Find the sound hiding in the picture!" },
    mode_letter: { file: "audio/02_mode_letter.mp3", text: "Listen to the sound, and pop the matching letter!" },
    let_A: { file: "audio/let_a.mp3", text: "Ah, ah, Apple! Can you find what starts with A?" },
    let_B: { file: "audio/let_b.mp3", text: "Buh, buh, Bear! Can you find what starts with B?" },
    let_C: { file: "audio/let_c.mp3", text: "Cuh, cuh, Cat! Can you find what starts with C?" },
    let_D: { file: "audio/let_d.mp3", text: "Duh, duh, Duck! Can you find what starts with D?" },
    let_F: { file: "audio/let_f.mp3", text: "Fff, fff, Frog! Can you find what starts with F?" },
    let_G: { file: "audio/let_g.mp3", text: "Guh, guh, Goat! Can you find what starts with G?" },
    let_H: { file: "audio/let_h.mp3", text: "Huh, huh, Hat! Can you find what starts with H?" },
    let_L: { file: "audio/let_l.mp3", text: "Lll, lll, Leaf! Can you find what starts with L?" },
    let_M: { file: "audio/let_m.mp3", text: "Mmm, mmm, Mouse! Can you find what starts with M?" },
    let_N: { file: "audio/let_n.mp3", text: "Nnn, nnn, Nest! Can you find what starts with N?" },
    let_O: { file: "audio/let_o.mp3", text: "Ah, ah, Octopus! Can you find what starts with O?" },
    let_P: { file: "audio/let_p.mp3", text: "Puh, puh, Pig! Can you find what starts with P?" },
    let_R: { file: "audio/let_r.mp3", text: "Rrr, rrr, Rabbit! Can you find what starts with R?" },
    let_S: { file: "audio/let_s.mp3", text: "Sss, sss, Sun! Can you find what starts with S?" },
    let_T: { file: "audio/let_t.mp3", text: "Tuh, tuh, Turtle! Can you find what starts with T?" },
    let_W: { file: "audio/let_w.mp3", text: "Wuh, wuh, Whale! Can you find what starts with W?" },
    fb_yay1:     { file: "audio/fb_yay1.mp3",     text: "Hooray! You found it!" },
    fb_yay2:     { file: "audio/fb_yay2.mp3",     text: "Wonderful job! Look at that glowing firefly!" },
    fb_yay3:     { file: "audio/fb_yay3.mp3",     text: "Way to go! You have great ears!" },
    fb_try1:     { file: "audio/fb_try1.mp3",     text: "Good try! Listen closely and tap again." },
    fb_jar_full: { file: "audio/fb_jar_full.mp3", text: "Woohoo! Your firefly jar is full of magic light! Want to play again?" }
  };

  let muted = false;
  let currentAudio = null;
  let speakSeq = 0;
  let onStateChange = null;
  let ctx = null;

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { ctx = new AC(); } catch (_) { ctx = null; }
      }
    }
    if (ctx && ctx.state === "suspended") {
      try { ctx.resume(); } catch (_) {}
    }
    return ctx;
  }

  function setSpeaking(isSpeaking) {
    if (typeof onStateChange === "function") onStateChange(isSpeaking);
  }

  function stopVoice() {
    speakSeq++;
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    setSpeaking(false);
  }

  function fallbackSpeak(text, seq, done) {
    if (muted || !window.speechSynthesis || !text) {
      setSpeaking(false);
      if (done) done();
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.92;
      u.pitch = 1.08;
      u.onend = u.onerror = function () {
        if (seq !== speakSeq) return;
        setSpeaking(false);
        if (done) done();
      };
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    } catch (_) {
      setSpeaking(false);
      if (done) done();
    }
  }

  function speak(key, done) {
    stopVoice();
    if (muted) {
      if (done) done();
      return;
    }
    const entry = CLIPS[key];
    if (!entry) {
      if (done) done();
      return;
    }
    const seq = ++speakSeq;
    const el = new Audio(entry.file);
    el.preload = "auto";
    currentAudio = el;

    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      if (seq !== speakSeq) return;
      currentAudio = null;
      setSpeaking(false);
      if (done) done();
    }

    el.addEventListener("ended", finish, { once: true });
    el.addEventListener("error", function () {
      if (finished || seq !== speakSeq) return;
      finished = true;
      currentAudio = null;
      fallbackSpeak(entry.text, seq, done);
    }, { once: true });

    setSpeaking(true);
    const p = el.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        if (finished || seq !== speakSeq) return;
        finished = true;
        currentAudio = null;
        // Browser autoplay policy before first gesture — stay quiet gracefully
        setSpeaking(false);
        if (done) done();
      });
    }
  }

  /* ===== JOYFUL WEB AUDIO SOUND EFFECTS ===== */
  function tone(freq, startOffset, duration, type, peakGain, endFreq) {
    if (muted) return;
    const ac = getCtx();
    if (!ac) return;
    const now = ac.currentTime + startOffset;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain || 0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playTap() {
    tone(420, 0, 0.07, "triangle", 0.14, 540);
  }

  function playPop() {
    tone(330, 0, 0.11, "sine", 0.22, 660);
    tone(523.25, 0.05, 0.14, "triangle", 0.16, 784);
  }

  function playSparkle() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (n, i) {
      tone(n, i * 0.075, 0.26, "sine", 0.16);
      tone(n * 2, i * 0.075, 0.14, "triangle", 0.05);
    });
  }

  function playBoing() {
    tone(260, 0, 0.18, "sine", 0.15, 195);
    tone(220, 0.09, 0.14, "triangle", 0.10, 250);
  }

  function playFanfare() {
    const melody = [
      [523.25, 0.00, 0.16],
      [659.25, 0.13, 0.16],
      [783.99, 0.26, 0.16],
      [1046.5, 0.40, 0.36],
      [880.00, 0.60, 0.18],
      [1046.5, 0.76, 0.55]
    ];
    melody.forEach(function (m) {
      tone(m[0], m[1], m[2], "triangle", 0.18);
      tone(m[0] * 1.5, m[1], m[2] * 0.7, "sine", 0.06);
    });
  }

  return {
    speak: speak,
    stopVoice: stopVoice,
    setMuted: function (m) {
      muted = !!m;
      if (muted) stopVoice();
    },
    isMuted: function () { return muted; },
    onSpeakingChange: function (fn) { onStateChange = fn; },
    playTap: playTap,
    playPop: playPop,
    playSparkle: playSparkle,
    playBoing: playBoing,
    playFanfare: playFanfare
  };
})();
