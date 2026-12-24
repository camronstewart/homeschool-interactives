(function () {
  'use strict';

  const Audio = window.RhythmAudio;

  // Curated progressive patterns (starts super approachable at 3 beats/notes!)
  const DRUM_SETS = [
    [
      { tempo: 520, seq: ['handdrum', 'handdrum', 'claves'] },
      { tempo: 500, seq: ['handdrum', 'shaker', 'triangle'] },
      { tempo: 480, seq: ['handdrum', 'claves', 'handdrum', 'triangle'] },
      { tempo: 460, seq: ['shaker', 'handdrum', 'claves', 'shaker'] },
      { tempo: 440, seq: ['handdrum', 'handdrum', 'claves', 'shaker', 'triangle'] },
      { tempo: 430, seq: ['handdrum', 'claves', 'shaker', 'handdrum', 'claves', 'triangle'] }
    ],
    [
      { tempo: 500, seq: ['claves', 'claves', 'triangle'] },
      { tempo: 480, seq: ['handdrum', 'shaker', 'handdrum'] },
      { tempo: 460, seq: ['triangle', 'shaker', 'handdrum', 'claves'] },
      { tempo: 445, seq: ['handdrum', 'handdrum', 'shaker', 'triangle'] },
      { tempo: 430, seq: ['claves', 'handdrum', 'claves', 'shaker', 'triangle'] },
      { tempo: 415, seq: ['handdrum', 'shaker', 'claves', 'handdrum', 'triangle', 'handdrum'] }
    ]
  ];

  const BELL_SETS = [
    [
      { tempo: 540, seq: ['bell-c', 'bell-e', 'bell-g'] },
      { tempo: 520, seq: ['bell-g', 'bell-e', 'bell-c'] },
      { tempo: 490, seq: ['bell-c', 'bell-d', 'bell-e', 'bell-g'] },
      { tempo: 470, seq: ['bell-a', 'bell-g', 'bell-e', 'bell-d'] },
      { tempo: 450, seq: ['bell-c', 'bell-e', 'bell-g', 'bell-e', 'bell-a'] },
      { tempo: 435, seq: ['bell-c', 'bell-d', 'bell-e', 'bell-g', 'bell-a', 'bell-g'] }
    ],
    [
      { tempo: 520, seq: ['bell-e', 'bell-g', 'bell-a'] },
      { tempo: 500, seq: ['bell-d', 'bell-e', 'bell-c'] },
      { tempo: 480, seq: ['bell-c', 'bell-g', 'bell-e', 'bell-c'] },
      { tempo: 460, seq: ['bell-e', 'bell-d', 'bell-c', 'bell-g'] },
      { tempo: 445, seq: ['bell-g', 'bell-a', 'bell-g', 'bell-e', 'bell-c'] },
      { tempo: 430, seq: ['bell-c', 'bell-e', 'bell-d', 'bell-g', 'bell-e', 'bell-a'] }
    ]
  ];

  const SHORT_LABELS = {
    handdrum: 'D',
    claves: 'C',
    triangle: 'T',
    shaker: 'S',
    'bell-c': 'C',
    'bell-d': 'D',
    'bell-e': 'E',
    'bell-g': 'G',
    'bell-a': 'A'
  };

  const NOTE_GLYPHS = ['♪', '♫', '✦', '♩'];

  // DOM refs
  const dustLayer = document.getElementById('dustLayer');
  const screenHome = document.getElementById('screenHome');
  const screenStage = document.getElementById('screenStage');
  const btnHome = document.getElementById('btnHome');
  const btnVoiceToggle = document.getElementById('btnVoiceToggle');
  const starJar = document.getElementById('starJar');
  const starCountEl = document.getElementById('starCount');

  const stageModeLabel = document.getElementById('stageModeLabel');
  const roundDotsEl = document.getElementById('roundDots');
  const statusBanner = document.getElementById('statusBanner');
  const statusText = document.getElementById('statusText');
  const btnListenAgain = document.getElementById('btnListenAgain');
  const patternBar = document.getElementById('patternBar');

  const jamControls = document.getElementById('jamControls');
  const jamSlotsEl = document.getElementById('jamSlots');
  const btnSteadyBeat = document.getElementById('btnSteadyBeat');
  const beatLamp = document.getElementById('beatLamp');
  const btnRecordLoop = document.getElementById('btnRecordLoop');
  const recLabel = document.getElementById('recLabel');
  const btnPlayLoop = document.getElementById('btnPlayLoop');
  const playLoopLabel = document.getElementById('playLoopLabel');
  const btnClearLoop = document.getElementById('btnClearLoop');

  const workbench = document.getElementById('workbench');
  const fxLayer = document.getElementById('fxLayer');
  const bellsRack = document.getElementById('bellsRack');
  const drumsGrid = document.getElementById('drumsGrid');

  const celebrationModal = document.getElementById('celebrationModal');
  const celebrateTitle = document.getElementById('celebrateTitle');
  const celebrateText = document.getElementById('celebrateText');
  const btnPlayMore = document.getElementById('btnPlayMore');
  const btnSwitchMode = document.getElementById('btnSwitchMode');

  // State
  let stars = 0;
  try {
    stars = parseInt(localStorage.getItem('sh_rhythm_echo_stars') || '0', 10) || 0;
  } catch (_) {}

  let mode = null; // 'drums' | 'bells' | 'jam'
  let setIndex = 0;
  let roundIndex = 0;
  let phase = 'idle'; // 'idle' | 'demo' | 'input' | 'transition'
  let currentPattern = [];
  let currentTempo = 500;
  let userStep = 0;
  let timers = [];
  let welcomeSpoken = false;

  // Jam state
  let steadyTimer = null;
  let steadyCount = 0;
  let isRecording = false;
  let recordedLoop = [];
  let loopTimer = null;
  let loopPlayStep = 0;

  // Helpers
  function addTimer(fn, ms) {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearAllTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function stopJamLoops() {
    if (steadyTimer) {
      clearInterval(steadyTimer);
      steadyTimer = null;
    }
    btnSteadyBeat.setAttribute('aria-pressed', 'false');
    beatLamp.classList.remove('flash');

    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
    playLoopLabel.textContent = 'Play Loop';
    btnPlayLoop.setAttribute('aria-pressed', 'false');
    renderJamSlots(-1);
  }

  function updateStars(delta) {
    if (delta) {
      stars += delta;
      try { localStorage.setItem('sh_rhythm_echo_stars', String(stars)); } catch (_) {}
      starJar.classList.remove('pop');
      void starJar.offsetWidth;
      starJar.classList.add('pop');
    }
    starCountEl.textContent = String(stars);
  }

  function syncVoiceButton() {
    const muted = Audio.isVoiceMuted();
    btnVoiceToggle.setAttribute('aria-pressed', muted ? 'true' : 'false');
    btnVoiceToggle.querySelector('.ico-voice-on').classList.toggle('hidden', muted);
    btnVoiceToggle.querySelector('.ico-voice-off').classList.toggle('hidden', !muted);
    btnVoiceToggle.querySelector('.voice-label').textContent = muted ? 'Voice Off' : 'Voice On';
  }

  function setStatus(text, stateClass) {
    statusText.textContent = text;
    statusBanner.classList.remove('state-listen', 'state-turn');
    if (stateClass) statusBanner.classList.add(stateClass);
  }

  function initDustMotes() {
    const count = 16;
    for (let i = 0; i < count; i++) {
      const m = document.createElement('span');
      m.className = 'dust-mote';
      const size = 4 + (i % 4) * 2;
      m.style.width = size + 'px';
      m.style.height = size + 'px';
      m.style.left = (8 + (i * 5.7) % 86) + '%';
      m.style.top = (18 + (i * 11.3) % 72) + '%';
      m.style.animationDuration = (7 + (i % 5) * 2.2) + 's';
      m.style.animationDelay = (-i * 1.1) + 's';
      dustLayer.appendChild(m);
    }
  }

  function getPadElement(instId) {
    return workbench.querySelector('[data-inst="' + instId + '"]');
  }

  function spawnVisualFx(el, clientX, clientY) {
    if (!el) return;
    const wbRect = workbench.getBoundingClientRect();
    let x, y;
    if (typeof clientX === 'number' && typeof clientY === 'number' && clientX > 0) {
      x = clientX - wbRect.left;
      y = clientY - wbRect.top;
    } else {
      const r = el.getBoundingClientRect();
      x = r.left - wbRect.left + r.width / 2;
      y = r.top - wbRect.top + r.height / 2;
    }

    const ring = document.createElement('span');
    ring.className = 'ripple-ring';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    fxLayer.appendChild(ring);
    window.setTimeout(() => ring.remove(), 650);

    const note = document.createElement('span');
    note.className = 'float-note';
    note.textContent = NOTE_GLYPHS[Math.floor(Math.random() * NOTE_GLYPHS.length)];
    note.style.left = (x + (Math.random() * 26 - 13)) + 'px';
    note.style.top = (y - 12) + 'px';
    fxLayer.appendChild(note);
    window.setTimeout(() => note.remove(), 880);
  }

  function pulsePad(instId, clientX, clientY) {
    const el = getPadElement(instId);
    if (!el) return;
    el.classList.remove('is-active');
    void el.offsetWidth;
    el.classList.add('is-active');
    spawnVisualFx(el, clientX, clientY);
    window.setTimeout(() => el.classList.remove('is-active'), 230);
  }

  function renderRoundDots(total, current) {
    roundDotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('span');
      d.className = 'round-dot';
      if (i < current) d.classList.add('done');
      else if (i === current) d.classList.add('current');
      roundDotsEl.appendChild(d);
    }
  }

  function renderPatternSlots(len) {
    patternBar.innerHTML = '';
    for (let i = 0; i < len; i++) {
      const s = document.createElement('span');
      s.className = 'pat-slot';
      s.textContent = String(i + 1);
      patternBar.appendChild(s);
    }
  }

  function getCurrentSet() {
    const sets = mode === 'drums' ? DRUM_SETS : BELL_SETS;
    return sets[setIndex % sets.length];
  }

  function loadRound(speakIntro) {
    clearAllTimers();
    const set = getCurrentSet();
    const item = set[roundIndex];
    currentPattern = item.seq.slice();
    currentTempo = item.tempo;
    userStep = 0;

    renderRoundDots(set.length, roundIndex);
    renderPatternSlots(currentPattern.length);

    if (speakIntro) {
      phase = 'demo';
      btnListenAgain.disabled = true;
      setStatus('Listen closely!', 'state-listen');
      Audio.playVoice(mode === 'drums' ? 'mode_drums' : 'mode_bells', () => {
        if (mode !== 'drums' && mode !== 'bells') return;
        addTimer(() => playPatternDemo(false), 260);
      });
    } else {
      playPatternDemo(true);
    }
  }

  function playPatternDemo(announceListen) {
    clearAllTimers();
    phase = 'demo';
    userStep = 0;
    btnListenAgain.disabled = true;
    renderPatternSlots(currentPattern.length);
    setStatus('Listen closely!', 'state-listen');

    const startPlayback = () => {
      if (mode !== 'drums' && mode !== 'bells') return;
      const slots = patternBar.querySelectorAll('.pat-slot');
      currentPattern.forEach((instId, idx) => {
        addTimer(() => {
          Audio.playInstrument(instId);
          pulsePad(instId);
          slots.forEach((s) => s.classList.remove('demo-active'));
          if (slots[idx]) slots[idx].classList.add('demo-active');
        }, 280 + idx * currentTempo);
      });

      const finishAt = 280 + currentPattern.length * currentTempo + 260;
      addTimer(() => {
        slots.forEach((s) => s.classList.remove('demo-active'));
        phase = 'input';
        btnListenAgain.disabled = false;
        setStatus('Your turn! Tap it back!', 'state-turn');
        Audio.playVoice('your_turn');
      }, finishAt);
    };

    if (announceListen) {
      Audio.playVoice('listen', () => addTimer(startPlayback, 120));
    } else {
      startPlayback();
    }
  }

  function handleEchoTap(instId, clientX, clientY) {
    Audio.playInstrument(instId);
    pulsePad(instId, clientX, clientY);

    if (phase !== 'input') return;

    const slots = patternBar.querySelectorAll('.pat-slot');
    const expected = currentPattern[userStep];

    if (instId === expected) {
      if (slots[userStep]) {
        slots[userStep].classList.add('hit');
        slots[userStep].textContent = '★';
      }
      userStep++;

      if (userStep >= currentPattern.length) {
        phase = 'transition';
        btnListenAgain.disabled = true;
        updateStars(1);
        Audio.playSuccessChime();
        setStatus('Bravo! Golden Star!', 'state-turn');

        const set = getCurrentSet();
        const isSetDone = roundIndex + 1 >= set.length;

        addTimer(() => {
          if (isSetDone) {
            showCelebration();
          } else {
            const cheerKey = 'great_' + ((roundIndex % 4) + 1);
            roundIndex++;
            Audio.playVoice(cheerKey, () => {
              addTimer(() => loadRound(false), 420);
            });
          }
        }, 420);
      }
    } else {
      // Gentle encouraging retry
      phase = 'transition';
      btnListenAgain.disabled = true;
      if (slots[userStep]) slots[userStep].classList.add('miss');
      Audio.playGentleRetry();
      setStatus("Ooh, so close! Let's listen again!", 'state-listen');
      addTimer(() => {
        Audio.playVoice('try_again', () => {
          addTimer(() => playPatternDemo(false), 260);
        });
      }, 280);
    }
  }

  // FREE JAM STUDIO
  function renderJamSlots(activeIdx) {
    jamSlotsEl.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('span');
      s.className = 'jam-slot';
      if (recordedLoop[i]) {
        s.classList.add('filled');
        s.textContent = SHORT_LABELS[recordedLoop[i]] || '♪';
      } else {
        s.textContent = String(i + 1);
      }
      if (i === activeIdx) s.classList.add('playing');
      jamSlotsEl.appendChild(s);
    }
    const hasNotes = recordedLoop.length > 0;
    btnPlayLoop.disabled = !hasNotes || isRecording;
    btnClearLoop.disabled = !hasNotes;
  }

  function handleJamTap(instId, clientX, clientY) {
    Audio.playInstrument(instId);
    pulsePad(instId, clientX, clientY);

    if (isRecording && recordedLoop.length < 8) {
      recordedLoop.push(instId);
      renderJamSlots(recordedLoop.length - 1);
      if (recordedLoop.length >= 8) {
        isRecording = false;
        btnRecordLoop.setAttribute('aria-pressed', 'false');
        recLabel.textContent = 'Record 8 Beats';
        setStatus('8 beats recorded! Press Play Loop!', 'state-turn');
        renderJamSlots(-1);
        addTimer(() => startLoopPlayback(true), 320);
      }
    }
  }

  function toggleSteadyBeat() {
    Audio.unlockAudio();
    if (steadyTimer) {
      clearInterval(steadyTimer);
      steadyTimer = null;
      btnSteadyBeat.setAttribute('aria-pressed', 'false');
      beatLamp.classList.remove('flash');
      return;
    }
    steadyCount = 0;
    btnSteadyBeat.setAttribute('aria-pressed', 'true');
    const tick = () => {
      Audio.playSteadyTick(steadyCount % 4 === 0);
      beatLamp.classList.add('flash');
      window.setTimeout(() => beatLamp.classList.remove('flash'), 120);
      steadyCount++;
    };
    tick();
    steadyTimer = window.setInterval(tick, 680);
  }

  function toggleRecordLoop() {
    Audio.unlockAudio();
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
      playLoopLabel.textContent = 'Play Loop';
      btnPlayLoop.setAttribute('aria-pressed', 'false');
    }
    if (isRecording) {
      isRecording = false;
      btnRecordLoop.setAttribute('aria-pressed', 'false');
      recLabel.textContent = 'Record 8 Beats';
      setStatus('Tap any instrument or press Play Loop!', 'state-turn');
      renderJamSlots(-1);
      return;
    }
    recordedLoop = [];
    isRecording = true;
    btnRecordLoop.setAttribute('aria-pressed', 'true');
    recLabel.textContent = 'Stop Recording';
    setStatus('Recording! Tap 8 instruments!', 'state-listen');
    renderJamSlots(-1);
    Audio.playVoice('jam_record');
  }

  function startLoopPlayback(announce) {
    if (!recordedLoop.length) return;
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
      playLoopLabel.textContent = 'Play Loop';
      btnPlayLoop.setAttribute('aria-pressed', 'false');
      renderJamSlots(-1);
      setStatus('Tap any instrument to jam!', 'state-turn');
      return;
    }
    loopPlayStep = 0;
    playLoopLabel.textContent = 'Stop Loop';
    btnPlayLoop.setAttribute('aria-pressed', 'true');
    setStatus('Playing your very own song!', 'state-turn');
    if (announce) Audio.playVoice('jam_replay');

    const stepFn = () => {
      const idx = loopPlayStep % recordedLoop.length;
      const instId = recordedLoop[idx];
      Audio.playInstrument(instId);
      pulsePad(instId);
      renderJamSlots(idx);
      loopPlayStep++;
    };
    stepFn();
    loopTimer = window.setInterval(stepFn, 430);
  }

  function showCelebration() {
    celebrateTitle.textContent = mode === 'drums' ? 'Drum Master!' : 'Melody Star!';
    celebrateText.textContent = 'The whole woodland orchestra is cheering for your wonderful ears! You have ' + stars + ' golden music stars.';
    celebrationModal.classList.remove('hidden');
    Audio.playVoice('celebrate');
  }

  function enterMode(newMode) {
    Audio.unlockAudio();
    clearAllTimers();
    stopJamLoops();
    Audio.stopVoice();
    celebrationModal.classList.add('hidden');

    mode = newMode;
    roundIndex = 0;
    phase = 'idle';

    screenHome.classList.add('hidden');
    screenStage.classList.remove('hidden');
    btnHome.classList.remove('hidden');

    const isJam = mode === 'jam';
    const isDrums = mode === 'drums';
    const isBells = mode === 'bells';

    workbench.classList.toggle('jam-mode', isJam);
    drumsGrid.classList.toggle('hidden', isBells);
    bellsRack.classList.toggle('hidden', isDrums);

    roundDotsEl.classList.toggle('hidden', isJam);
    patternBar.classList.toggle('hidden', isJam);
    btnListenAgain.classList.toggle('hidden', isJam);
    jamControls.classList.toggle('hidden', !isJam);
    jamSlotsEl.classList.toggle('hidden', !isJam);

    if (isDrums) {
      stageModeLabel.textContent = 'Drum Beats';
      loadRound(true);
    } else if (isBells) {
      stageModeLabel.textContent = 'Melody Bells';
      loadRound(true);
    } else {
      stageModeLabel.textContent = 'Free Jam Studio';
      isRecording = false;
      btnRecordLoop.setAttribute('aria-pressed', 'false');
      recLabel.textContent = 'Record 8 Beats';
      renderJamSlots(-1);
      setStatus('Tap any instrument to make music!', 'state-turn');
      Audio.playVoice('mode_jam');
    }
  }

  function goHome() {
    clearAllTimers();
    stopJamLoops();
    Audio.stopVoice();
    celebrationModal.classList.add('hidden');
    mode = null;
    phase = 'idle';
    screenStage.classList.add('hidden');
    screenHome.classList.remove('hidden');
    btnHome.classList.add('hidden');
  }

  // Event Listeners — pointerdown for instant zero-latency rhythm response!
  workbench.querySelectorAll('[data-inst]').forEach((pad) => {
    pad.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      Audio.unlockAudio();
      const instId = pad.getAttribute('data-inst');
      if (mode === 'jam') {
        handleJamTap(instId, e.clientX, e.clientY);
      } else if (mode === 'drums' || mode === 'bells') {
        handleEchoTap(instId, e.clientX, e.clientY);
      }
    });
  });

  document.querySelectorAll('.mode-card').forEach((card) => {
    card.addEventListener('click', () => {
      enterMode(card.getAttribute('data-mode'));
    });
  });

  btnHome.addEventListener('click', goHome);

  btnListenAgain.addEventListener('click', () => {
    Audio.unlockAudio();
    if (phase === 'demo') return;
    Audio.playVoice('listen_again', () => {
      addTimer(() => playPatternDemo(false), 180);
    });
  });

  btnVoiceToggle.addEventListener('click', () => {
    Audio.unlockAudio();
    Audio.setVoiceMuted(!Audio.isVoiceMuted());
    syncVoiceButton();
  });

  btnSteadyBeat.addEventListener('click', toggleSteadyBeat);
  btnRecordLoop.addEventListener('click', toggleRecordLoop);
  btnPlayLoop.addEventListener('click', () => {
    Audio.unlockAudio();
    startLoopPlayback(true);
  });
  btnClearLoop.addEventListener('click', () => {
    stopJamLoops();
    isRecording = false;
    btnRecordLoop.setAttribute('aria-pressed', 'false');
    recLabel.textContent = 'Record 8 Beats';
    recordedLoop = [];
    renderJamSlots(-1);
    setStatus('Cleared! Tap any instrument or record again!', 'state-turn');
  });

  btnPlayMore.addEventListener('click', () => {
    celebrationModal.classList.add('hidden');
    setIndex++;
    roundIndex = 0;
    loadRound(false);
  });

  btnSwitchMode.addEventListener('click', goHome);

  // Welcome narration on first interaction on home screen
  screenHome.addEventListener('pointerdown', (e) => {
    Audio.unlockAudio();
    if (!welcomeSpoken && !e.target.closest('.mode-card')) {
      welcomeSpoken = true;
      Audio.playVoice('welcome');
    }
  });

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    if (e.repeat || !mode) return;
    const keyMapDrums = { '1': 'handdrum', '2': 'claves', '3': 'triangle', '4': 'shaker' };
    const keyMapBells = { '1': 'bell-c', '2': 'bell-d', '3': 'bell-e', '4': 'bell-g', '5': 'bell-a' };
    let instId = null;
    if (mode === 'drums') instId = keyMapDrums[e.key];
    else if (mode === 'bells') instId = keyMapBells[e.key];
    else if (mode === 'jam') instId = keyMapBells[e.key] || ({ q: 'handdrum', w: 'claves', e: 'triangle', r: 'shaker' }[e.key.toLowerCase()]);
    if (instId) {
      Audio.unlockAudio();
      if (mode === 'jam') handleJamTap(instId);
      else handleEchoTap(instId);
    }
  });

  // Boot
  initDustMotes();
  updateStars(0);
  syncVoiceButton();
})();
