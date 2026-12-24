/* Math Trail — Audio & Tactile Web Audio SFX Engine
 * Uses normalized ElevenLabs narration clips (James) in ./audio/
 * with browser speechSynthesis ONLY as fallback.
 */
(function (global) {
  'use strict';

  const CLIPS = {
    welcome:    { src: 'audio/01_welcome.mp3',     text: 'Welcome to Math Trail! Pick a trail mode, light the lanterns with steady math streaks, and climb all the way to Starlight Summit.' },
    mode_mult:  { src: 'audio/02_mode_mult.mp3',   text: 'Multiplication Camp! Practice your times tables from two to twelve, and tap Hint anytime to see the dot array.' },
    mode_frac:  { src: 'audio/03_mode_frac.mp3',   text: 'Fraction Trail! Explore pies, bars, and trail markers to compare, match, and add fractions along the canyon.' },
    mode_mental:{ src: 'audio/04_mode_mental.mp3', text: 'Mental Math Sprint! Warm up your brain with two-digit sums, make-a-hundred puzzles, skip counting, and missing numbers.' },
    stop_pine:  { src: 'audio/05_stop_pine.mp3',   text: 'Pine Creek Crossing unlocked! You earned the Pine Creek Badge. Listen to that rushing water as we head toward the canyon.' },
    stop_redrock:{ src: 'audio/06_stop_redrock.mp3', text: 'Red Rock Overlook unlocked! You earned the Sandstone Arch Badge. Look at that golden sunset glowing across the mesa.' },
    stop_falls: { src: 'audio/07_stop_falls.mp3',  text: 'Whispering Falls unlocked! You earned the Waterfall Badge. Take a cool breath in the mist before we climb higher.' },
    stop_eagle: { src: 'audio/08_stop_eagle.mp3',  text: 'Eagle Ridge unlocked! You earned the Golden Eagle Badge. You are soaring above the canyon, with just one peak left!' },
    stop_summit:{ src: 'audio/09_stop_summit.mp3', text: 'Starlight Summit reached! You earned the Summit Campfire Badge! Every trail lantern is glowing bright tonight. What an explorer!' },
    cheer_1:    { src: 'audio/10_cheer_1.mp3',     text: 'Spot on! That lantern is glowing bright.' },
    cheer_2:    { src: 'audio/11_cheer_2.mp3',     text: 'Awesome thinking! Another step up the trail.' },
    cheer_3:    { src: 'audio/12_cheer_3.mp3',     text: 'You nailed it! Keep that streak rolling.' },
    cheer_4:    { src: 'audio/13_cheer_4.mp3',     text: 'Brilliant math work! Your compass is pointing straight to the summit.' },
    streak_3:   { src: 'audio/14_streak_3.mp3',    text: 'Three in a row! You are finding your trail rhythm!' },
    streak_5:   { src: 'audio/15_streak_5.mp3',    text: 'Five in a row! Unstoppable mountain math explorer!' },
    hint:       { src: 'audio/16_hint.mp3',        text: 'Good explorers always check their map! Take a close look at the visual clue and give it another try.' },
    try_again:  { src: 'audio/17_try_again.mp3',   text: 'Almost! Take your time, check the clue if you like, and try another tile.' },
  };

  let muted = false;
  try {
    muted = localStorage.getItem('stewart_math_trail_muted') === '1';
  } catch (_) {}

  let currentAudio = null;
  let audioCtx = null;

  function getCtx() {
    if (muted) return null;
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function stopVoice() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if (global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function fallbackSpeak(text) {
    if (muted || !global.speechSynthesis || !text) return;
    try {
      global.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.96;
      u.pitch = 1.0;
      global.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function speak(key) {
    if (muted) return;
    const clip = CLIPS[key];
    if (!clip) return;
    stopVoice();
    try {
      const a = new Audio(clip.src);
      a.preload = 'auto';
      currentAudio = a;
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          // Only fall back to speechSynthesis if file actually failed to load, not autoplay policy block
          if (a.error) fallbackSpeak(clip.text);
        });
      }
      a.addEventListener('error', function () {
        if (currentAudio === a) fallbackSpeak(clip.text);
      });
    } catch (_) {
      fallbackSpeak(clip.text);
    }
  }

  /* Tactile Web Audio Sound Effects */
  function playTone(freq, startOffset, duration, type, gainPeak) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.16, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playChime() {
    playTone(587.33, 0, 0.22, 'triangle', 0.16);    // D5
    playTone(880.0, 0.08, 0.34, 'sine', 0.14);      // A5
  }

  function playStep() {
    playTone(260, 0, 0.07, 'triangle', 0.12);
    playTone(390, 0.04, 0.09, 'sine', 0.08);
  }

  function playGentleNudge() {
    playTone(220, 0, 0.14, 'sine', 0.10);
    playTone(185, 0.09, 0.18, 'sine', 0.08);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach(function (f, i) {
      playTone(f, i * 0.11, i === 3 ? 0.55 : 0.24, 'triangle', 0.17);
      playTone(f * 0.5, i * 0.11, i === 3 ? 0.55 : 0.22, 'sine', 0.08);
    });
  }

  function setMuted(next) {
    muted = Boolean(next);
    if (muted) stopVoice();
    try { localStorage.setItem('stewart_math_trail_muted', muted ? '1' : '0'); } catch (_) {}
    return muted;
  }

  function isMuted() {
    return muted;
  }

  global.MathTrailAudio = {
    speak: speak,
    stopVoice: stopVoice,
    playChime: playChime,
    playStep: playStep,
    playGentleNudge: playGentleNudge,
    playFanfare: playFanfare,
    setMuted: setMuted,
    isMuted: isMuted,
  };
})(window);
