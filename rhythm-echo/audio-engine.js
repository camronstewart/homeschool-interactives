(function () {
  'use strict';

  const CLIPS = {
    welcome: { file: 'audio/01_welcome.mp3', text: 'Welcome to Rhythm Echo! Step into our sunlit music workshop. Pick Drum Beats, Melody Bells, or Free Jam Studio to start playing!' },
    mode_drums: { file: 'audio/02_mode_drums.mp3', text: 'Drum Beats! Listen closely to the rhythm pattern, then tap it back on the drum, claves, triangle, and shaker.' },
    mode_bells: { file: 'audio/03_mode_bells.mp3', text: 'Melody Bells! Watch the wooden marimba bars glow as they sing, then tap the exact same melody back!' },
    mode_jam: { file: 'audio/04_mode_jam.mp3', text: 'Free Jam Studio! Tap any instrument you like, turn on the steady beat, or record your very own eight-beat song!' },
    listen: { file: 'audio/05_listen.mp3', text: 'Listen closely!' },
    your_turn: { file: 'audio/06_your_turn.mp3', text: 'Your turn! Tap it back!' },
    listen_again: { file: 'audio/07_listen_again.mp3', text: "Let's hear that pattern one more time!" },
    try_again: { file: 'audio/08_try_again.mp3', text: "Ooh, so close! Let's listen again and give it another try." },
    great_1: { file: 'audio/09_great_1.mp3', text: 'Bravo! You matched every single beat!' },
    great_2: { file: 'audio/10_great_2.mp3', text: 'Wonderful ears! That sounded amazing!' },
    great_3: { file: 'audio/11_great_3.mp3', text: "Spot on! You're a real musician!" },
    great_4: { file: 'audio/12_great_4.mp3', text: 'Hooray! What a groovy rhythm!' },
    level_up: { file: 'audio/13_level_up.mp3', text: 'You earned a golden music star! Ready for a brand new pattern?' },
    celebrate: { file: 'audio/14_celebrate.mp3', text: 'Hooray! The whole woodland orchestra is cheering for you! You mastered this stage and earned a shining star!' },
    jam_record: { file: 'audio/15_jam_record.mp3', text: 'Recording! Tap out your own eight-beat rhythm!' },
    jam_replay: { file: 'audio/16_jam_replay.mp3', text: 'Listen to your very own song!' }
  };

  const BELL_FREQS = {
    'bell-c': 523.25,
    'bell-d': 587.33,
    'bell-e': 659.25,
    'bell-g': 783.99,
    'bell-a': 880.00
  };

  let ctx = null;
  let noiseBuffer = null;
  let currentVoiceAudio = null;
  let voiceMuted = false;

  try {
    voiceMuted = localStorage.getItem('sh_rhythm_echo_voice_muted') === '1';
  } catch (_) {}

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (!noiseBuffer && ctx) {
      const sr = ctx.sampleRate;
      const len = Math.floor(sr * 0.35);
      noiseBuffer = ctx.createBuffer(1, len, sr);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctx;
  }

  function unlockAudio() {
    const c = ensureContext();
    if (!c) return;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }
    // Silent tiny buffer unlock for iOS Safari
    try {
      const buf = c.createBuffer(1, 1, 22050);
      const src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      src.start(0);
    } catch (_) {}
  }

  function playHandDrum(when) {
    const c = ensureContext();
    if (!c) return;
    const t = when || c.currentTime;

    // Warm resonant skin body
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(170, t);
    osc.frequency.exponentialRampToValueAtTime(76, t + 0.14);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.32);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.88, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.38);

    // Warm overtone ring
    const osc2 = c.createOscillator();
    const g2 = c.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(245, t);
    osc2.frequency.exponentialRampToValueAtTime(132, t + 0.1);
    g2.gain.setValueAtTime(0.26, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc2.connect(g2);
    g2.connect(c.destination);
    osc2.start(t);
    osc2.stop(t + 0.14);

    // Soft hand slap transient
    if (noiseBuffer) {
      const ns = c.createBufferSource();
      ns.buffer = noiseBuffer;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(780, t);
      bp.Q.setValueAtTime(1.2, t);
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.22, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      ns.connect(bp);
      bp.connect(ng);
      ng.connect(c.destination);
      ns.start(t);
      ns.stop(t + 0.06);
    }
  }

  function playClaves(when) {
    const c = ensureContext();
    if (!c) return;
    const t = when || c.currentTime;

    const freqs = [2420, 1790, 3180];
    const amps = [0.46, 0.28, 0.14];
    freqs.forEach((f, idx) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, t + 0.055);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(amps[idx], t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.08);
    });
  }

  function playTriangle(when) {
    const c = ensureContext();
    if (!c) return;
    const t = when || c.currentTime;

    const partials = [
      { f: 2093, a: 0.24, d: 0.72 },
      { f: 3280, a: 0.16, d: 0.56 },
      { f: 4860, a: 0.10, d: 0.44 },
      { f: 6520, a: 0.06, d: 0.30 }
    ];
    partials.forEach((p) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(p.a, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0008, t + p.d);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t);
      osc.stop(t + p.d + 0.03);
    });
  }

  function playShaker(when) {
    const c = ensureContext();
    if (!c || !noiseBuffer) return;
    const t = when || c.currentTime;

    const src = c.createBufferSource();
    src.buffer = noiseBuffer;

    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(3200, t);

    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(6200, t);
    bp.Q.setValueAtTime(0.9, t);

    const g = c.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.42, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.06);
    g.gain.linearRampToValueAtTime(0.32, t + 0.095);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(g);
    g.connect(c.destination);
    src.start(t);
    src.stop(t + 0.2);
  }

  function playMarimbaBell(freq, when) {
    const c = ensureContext();
    if (!c) return;
    const t = when || c.currentTime;

    // Warm wooden marimba fundamental
    const fund = c.createOscillator();
    const gFund = c.createGain();
    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, t);
    gFund.gain.setValueAtTime(0.001, t);
    gFund.gain.linearRampToValueAtTime(0.48, t + 0.005);
    gFund.gain.exponentialRampToValueAtTime(0.001, t + 0.62);
    fund.connect(gFund);
    gFund.connect(c.destination);
    fund.start(t);
    fund.stop(t + 0.65);

    // Classic marimba 4th harmonic mallet bloom
    const harm = c.createOscillator();
    const gHarm = c.createGain();
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 4, t);
    gHarm.gain.setValueAtTime(0.001, t);
    gHarm.gain.linearRampToValueAtTime(0.14, t + 0.003);
    gHarm.gain.exponentialRampToValueAtTime(0.0008, t + 0.11);
    harm.connect(gHarm);
    gHarm.connect(c.destination);
    harm.start(t);
    harm.stop(t + 0.13);

    // Gentle bell shimmer (2nd harmonic)
    const bell = c.createOscillator();
    const gBell = c.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(freq * 2, t);
    gBell.gain.setValueAtTime(0.001, t);
    gBell.gain.linearRampToValueAtTime(0.12, t + 0.004);
    gBell.gain.exponentialRampToValueAtTime(0.0008, t + 0.36);
    bell.connect(gBell);
    gBell.connect(c.destination);
    bell.start(t);
    bell.stop(t + 0.38);
  }

  function playInstrument(instId, when) {
    if (instId === 'handdrum') return playHandDrum(when);
    if (instId === 'claves') return playClaves(when);
    if (instId === 'triangle') return playTriangle(when);
    if (instId === 'shaker') return playShaker(when);
    if (BELL_FREQS[instId]) return playMarimbaBell(BELL_FREQS[instId], when);
  }

  function playSteadyTick(accent) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 980 : 720, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(accent ? 0.18 : 0.11, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.065);
  }

  function playSuccessChime() {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playMarimbaBell(f, now + i * 0.085);
    });
  }

  function playGentleRetry() {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    playMarimbaBell(392.0, now);
    playMarimbaBell(329.63, now + 0.13);
  }

  function stopVoice() {
    if (currentVoiceAudio) {
      try {
        currentVoiceAudio.pause();
        currentVoiceAudio.currentTime = 0;
      } catch (_) {}
      currentVoiceAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakFallback(text, onDone) {
    if (!('speechSynthesis' in window) || voiceMuted) {
      if (onDone) onDone();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.96;
      utter.pitch = 1.08;
      utter.onend = () => { if (onDone) onDone(); };
      utter.onerror = () => { if (onDone) onDone(); };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      if (onDone) onDone();
    }
  }

  function playVoice(key, onDone) {
    stopVoice();
    const clip = CLIPS[key];
    if (!clip || voiceMuted) {
      if (onDone) onDone();
      return;
    }
    if (window.SHRSpeech && SHRSpeech.play) {
      SHRSpeech.play(clip.file, { text: clip.text, onend: onDone, onerror: onDone });
      return;
    }
    const audio = new Audio(clip.file);
    currentVoiceAudio = audio;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (currentVoiceAudio === audio) currentVoiceAudio = null;
      if (onDone) onDone();
    };
    audio.addEventListener('ended', finish, { once: true });
    audio.addEventListener('error', () => {
      if (settled) return;
      settled = true;
      if (currentVoiceAudio === audio) currentVoiceAudio = null;
      speakFallback(clip.text, onDone);
    }, { once: true });
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (settled) return;
        settled = true;
        if (currentVoiceAudio === audio) currentVoiceAudio = null;
        if (onDone) onDone();
      });
    }
  }

  function isVoiceMuted() {
    return voiceMuted;
  }

  function setVoiceMuted(muted) {
    voiceMuted = !!muted;
    if (voiceMuted) stopVoice();
    try {
      localStorage.setItem('sh_rhythm_echo_voice_muted', voiceMuted ? '1' : '0');
    } catch (_) {}
    return voiceMuted;
  }

  window.RhythmAudio = {
    unlockAudio,
    playInstrument,
    playSteadyTick,
    playSuccessChime,
    playGentleRetry,
    playVoice,
    stopVoice,
    isVoiceMuted,
    setVoiceMuted
  };
})();
