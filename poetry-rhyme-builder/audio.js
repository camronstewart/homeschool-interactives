/* Audio & Tactile Sound Effects Engine
 * Clara ElevenLabs MP3 clips (normalized to -16 LUFS) with speechSynthesis fallback ONLY on error,
 * plus gentle Web Audio harp/kalimba/paper/wood tactile sound effects.
 */
window.POETRY_AUDIO = (function () {
  "use strict";

  const CLIPS = {
    "01_welcome": "audio/01_welcome.mp3",
    "02_mode_rhyme": "audio/02_mode_rhyme.mp3",
    "03_mode_stanza": "audio/03_mode_stanza.mp3",
    "04_mode_painter": "audio/04_mode_painter.mp3",
    "05_rhyme_swing": "audio/05_rhyme_swing.mp3",
    "06_rhyme_wind": "audio/06_rhyme_wind.mp3",
    "07_rhyme_owl": "audio/07_rhyme_owl.mp3",
    "08_rhyme_bed": "audio/08_rhyme_bed.mp3",
    "09_stanza_shadow": "audio/09_stanza_shadow.mp3",
    "10_stanza_windy": "audio/10_stanza_windy.mp3",
    "11_stanza_hope": "audio/11_stanza_hope.mp3",
    "12_stanza_tortoise": "audio/12_stanza_tortoise.mp3",
    "13_paint_swing2": "audio/13_paint_swing2.mp3",
    "14_paint_wind2": "audio/14_paint_wind2.mp3",
    "15_paint_owl2": "audio/15_paint_owl2.mp3",
    "16_paint_sun": "audio/16_paint_sun.mp3",
    "17_praise_1": "audio/17_praise_1.mp3",
    "18_praise_2": "audio/18_praise_2.mp3",
    "19_try_again": "audio/19_try_again.mp3",
    "20_keepsake": "audio/20_keepsake.mp3"
  };

  let muted = false;
  let currentAudio = null;
  let ctx = null;
  let onSpeakState = null;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function setSpeaking(flag) {
    if (typeof onSpeakState === "function") onSpeakState(flag);
  }

  function stopSpeech() {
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
    setSpeaking(false);
  }

  function speakFallback(text, onDone) {
    if (muted || !text || !("speechSynthesis" in window)) {
      setSpeaking(false);
      if (onDone) onDone();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.94;
      u.pitch = 1.04;
      u.onend = function () { setSpeaking(false); if (onDone) onDone(); };
      u.onerror = function () { setSpeaking(false); if (onDone) onDone(); };
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    } catch (_) {
      setSpeaking(false);
      if (onDone) onDone();
    }
  }

  function playClip(clipId, fallbackText, onDone) {
    stopSpeech();
    if (muted) {
      if (onDone) onDone();
      return;
    }
    const src = CLIPS[clipId];
    if (!src) {
      speakFallback(fallbackText, onDone);
      return;
    }
    const audio = new Audio(src);
    audio.preload = "auto";
    currentAudio = audio;
    setSpeaking(true);

    let finished = false;
    function done() {
      if (finished) return;
      finished = true;
      if (currentAudio === audio) currentAudio = null;
      setSpeaking(false);
      if (onDone) onDone();
    }

    audio.addEventListener("ended", done, { once: true });
    audio.addEventListener("error", function () {
      if (finished) return;
      finished = true;
      if (currentAudio === audio) currentAudio = null;
      speakFallback(fallbackText, onDone);
    }, { once: true });

    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {
        if (finished) return;
        finished = true;
        if (currentAudio === audio) currentAudio = null;
        setSpeaking(false);
      });
    }
  }

  // ---- Tactile Web Audio Sound Effects ----
  function playTap() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.065);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  function playBeatTick(stressed) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(stressed ? 587.33 : 392.0, now);
    gain.gain.setValueAtTime(stressed ? 0.14 : 0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (stressed ? 0.16 : 0.1));
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function playChime() {
    const c = ensureCtx();
    if (!c) return;
    // Warm golden harp/kalimba major-9th arpeggio (D5, F#5, A5, E6)
    const notes = [587.33, 739.99, 880.0, 1174.66];
    const now = c.currentTime;
    notes.forEach(function (freq, i) {
      const t = now + i * 0.075;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.72);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.75);
    });
  }

  function playFanfare() {
    const c = ensureCtx();
    if (!c) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    const now = c.currentTime;
    notes.forEach(function (freq, i) {
      const t = now + i * 0.085;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.9);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  function playNudge() {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    [290, 240].forEach(function (freq, i) {
      const t = now + i * 0.09;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.13);
    });
  }

  function playPageTurn() {
    const c = ensureCtx();
    if (!c) return;
    const dur = 0.22;
    const sampleCount = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, sampleCount, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      const env = Math.sin((i / sampleCount) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.28;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, c.currentTime);
    filter.Q.setValueAtTime(1.1, c.currentTime);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.16, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start();
  }

  function isMuted() { return muted; }

  function toggleMute() {
    muted = !muted;
    if (muted) stopSpeech();
    return muted;
  }

  function setSpeakStateHandler(fn) { onSpeakState = fn; }

  return {
    playClip,
    stopSpeech,
    playTap,
    playBeatTick,
    playChime,
    playFanfare,
    playNudge,
    playPageTurn,
    isMuted,
    toggleMute,
    setSpeakStateHandler
  };
})();
