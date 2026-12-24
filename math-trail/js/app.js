/* Math Trail — Main Application Controller
 * Stewart Homeschooling Resources
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'stewart_math_trail_v1';
  const LANTERNS_PER_STOP = 3;

  const MODES = {
    mult:   { name: 'Multiplication Camp', clip: 'mode_mult' },
    frac:   { name: 'Fraction Trail',      clip: 'mode_frac' },
    mental: { name: 'Mental Math Sprint',  clip: 'mode_mental' },
  };

  /* Coordinates calibrated directly to painted landmarks in img/trail-map.webp (1280x720) */
  const LANDMARKS = [
    {
      id: 'pine',
      name: 'Pine Creek Crossing',
      short: 'Pine Creek',
      badgeTitle: 'Pine Creek Badge',
      x: 312, y: 588,
      progress: 0.14,
      img: 'img/pine-creek.webp',
      clip: 'stop_pine',
      desc: 'You crossed the timber footbridge over sparkling Pine Creek! Your lanterns are lit and the canyon trail lies ahead.',
      color: '#3b7a57',
      icon: '<path d="M32 14 L44 34 H37 L46 48 H18 L27 34 H20 Z" fill="#fef5dc"/><rect x="29" y="48" width="6" height="8" rx="1.5" fill="#d9a455"/>',
    },
    {
      id: 'redrock',
      name: 'Red Rock Overlook',
      short: 'Red Rock',
      badgeTitle: 'Sandstone Arch Badge',
      x: 412, y: 326,
      progress: 0.36,
      img: 'img/red-rock-sunset.webp',
      clip: 'stop_redrock',
      desc: 'What a view! Golden Utah sunset light pours right through the towering sandstone arch.',
      color: '#b94e2c',
      icon: '<path d="M14 50 V34 C14 20 22 15 32 15 C42 15 50 20 50 34 V50 H40 V35 C40 28 37 25 32 25 C27 25 24 28 24 35 V50 Z" fill="#fef5dc"/><circle cx="32" cy="39" r="4" fill="#f6c45a"/>',
    },
    {
      id: 'falls',
      name: 'Whispering Falls',
      short: 'Whispering Falls',
      badgeTitle: 'Waterfall Badge',
      x: 822, y: 464,
      progress: 0.62,
      img: 'img/pine-creek.webp',
      clip: 'stop_falls',
      desc: 'Cool emerald mist drifts from the hidden canyon waterfall. Take a deep breath before the high ridge climb!',
      color: '#2b6f7a',
      icon: '<path d="M22 14 H42 V38 C42 45 37 50 32 50 C27 50 22 45 22 38 Z" fill="#dff6ff" opacity="0.92"/><path d="M14 50 Q23 44 32 50 T50 50" fill="none" stroke="#ffe599" stroke-width="3.5" stroke-linecap="round"/>',
    },
    {
      id: 'eagle',
      name: 'Eagle Ridge',
      short: 'Eagle Ridge',
      badgeTitle: 'Golden Eagle Badge',
      x: 832, y: 186,
      progress: 0.84,
      img: 'img/red-rock-sunset.webp',
      clip: 'stop_eagle',
      desc: 'High above the mesas where golden eagles soar on mountain breezes. Just one more climb to the summit!',
      color: '#8c5a2b',
      icon: '<path d="M12 30 Q22 18 32 28 Q42 18 52 30 Q42 32 32 42 Q22 32 12 30 Z" fill="#fef5dc"/><circle cx="32" cy="24" r="4.5" fill="#f6c45a"/>',
    },
    {
      id: 'summit',
      name: 'Starlight Summit',
      short: 'Starlight Summit',
      badgeTitle: 'Summit Campfire Badge',
      x: 1012, y: 146,
      progress: 1.0,
      img: 'img/starlight-summit.webp',
      clip: 'stop_summit',
      desc: 'You reached Starlight Summit! The campfire is crackling under a blanket of stars and every lantern on the mountain glows bright.',
      color: '#29355c',
      icon: '<path d="M32 12 C38 22 44 26 44 36 C44 43 39 48 32 48 C25 48 20 43 20 36 C20 28 26 24 32 12 Z" fill="#f6c45a"/><path d="M32 26 C35 31 37 34 37 38 C37 42 35 45 32 45 C29 45 27 42 27 38 C27 34 29 31 32 26 Z" fill="#fff8dc"/><circle cx="19" cy="18" r="2.2" fill="#fff8dc"/><circle cx="46" cy="17" r="2.6" fill="#fff8dc"/>',
    },
  ];

  const TOTAL_LANTERNS = LANDMARKS.length * LANTERNS_PER_STOP; // 15

  function defaultState() {
    return {
      mode: 'mult',
      lanternsLit: 0,      // 0..15 (can keep hiking after 15 too)
      unlockedIds: [],     // ['pine', ...]
      streak: 0,
      bestStreak: 0,
      totalSolved: 0,
      solvedByMode: { mult: 0, frac: 0, mental: 0 },
    };
  }

  let state = loadState();
  let currentProblem = null;
  let roundLocked = false;
  let hadWelcome = false;
  let resetConfirmArmed = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        solvedByMode: Object.assign({ mult: 0, frac: 0, mental: 0 }, parsed.solvedByMode || {}),
        unlockedIds: Array.isArray(parsed.unlockedIds) ? parsed.unlockedIds : [],
      });
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* DOM refs */
  const el = {
    fireflies: document.getElementById('fireflies'),
    streakNum: document.getElementById('streakNum'),
    badgeCount: document.getElementById('badgeCount'),
    muteBtn: document.getElementById('muteBtn'),
    muteIcon: document.getElementById('muteIcon'),
    speakBtn: document.getElementById('speakBtn'),
    journalBtn: document.getElementById('journalBtn'),
    trailPathLit: document.getElementById('trailPathLit'),
    lanternGroup: document.getElementById('lanternGroup'),
    landmarkGroup: document.getElementById('landmarkGroup'),
    hikerPin: document.getElementById('hikerPin'),
    hudKicker: document.getElementById('hudKicker'),
    hudStopName: document.getElementById('hudStopName'),
    legLanterns: document.getElementById('legLanterns'),
    modeBadge: document.getElementById('modeBadge'),
    solvedPill: document.getElementById('solvedPill'),
    promptSub: document.getElementById('promptSub'),
    promptMain: document.getElementById('promptMain'),
    visualStage: document.getElementById('visualStage'),
    clueBox: document.getElementById('clueBox'),
    clueText: document.getElementById('clueText'),
    clueVisual: document.getElementById('clueVisual'),
    feedbackLine: document.getElementById('feedbackLine'),
    tilesGrid: document.getElementById('tilesGrid'),
    clueBtn: document.getElementById('clueBtn'),
    nextBtn: document.getElementById('nextBtn'),
    unlockModal: document.getElementById('unlockModal'),
    unlockImg: document.getElementById('unlockImg'),
    unlockBadgeSvg: document.getElementById('unlockBadgeSvg'),
    unlockTitle: document.getElementById('unlockTitle'),
    unlockDesc: document.getElementById('unlockDesc'),
    unlockContinueBtn: document.getElementById('unlockContinueBtn'),
    journalModal: document.getElementById('journalModal'),
    journalCloseBtn: document.getElementById('journalCloseBtn'),
    journalStats: document.getElementById('journalStats'),
    badgesGrid: document.getElementById('badgesGrid'),
    resetBtn: document.getElementById('resetBtn'),
  };

  function badgeSvgMarkup(lm) {
    return (
      '<svg viewBox="0 0 64 64" aria-label="' + lm.badgeTitle + '">' +
        '<circle cx="32" cy="32" r="30" fill="#d9a455" stroke="#5a3812" stroke-width="2.5"/>' +
        '<circle cx="32" cy="32" r="24" fill="' + lm.color + '" stroke="#ffe8a3" stroke-width="2"/>' +
        lm.icon +
      '</svg>'
    );
  }

  function spawnFireflies() {
    let html = '';
    for (let i = 0; i < 14; i++) {
      const left = (6 + (i * 7) % 88).toFixed(1);
      const top = (10 + ((i * 19) % 78)).toFixed(1);
      const dur = (7 + (i % 5) * 1.8).toFixed(1);
      const dx = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)) + 'px';
      const dy = (-16 - (i % 4) * 12) + 'px';
      html += '<span class="firefly" style="left:' + left + '%;top:' + top + '%;--dur:' + dur + 's;--dx:' + dx + ';--dy:' + dy + ';"></span>';
    }
    el.fireflies.innerHTML = html;
  }

  /* Render SVG Trail Path, Lantern Steps, Landmark Pins, and Hiker Position */
  function renderMap() {
    const path = el.trailPathLit;
    const totalLen = path.getTotalLength();
    const clampedLanterns = Math.min(state.lanternsLit, TOTAL_LANTERNS);
    const frac = clampedLanterns / TOTAL_LANTERNS;

    path.style.strokeDasharray = String(totalLen);
    path.style.strokeDashoffset = String(totalLen * (1 - frac));

    // Move hiker compass marker along the exact painted path
    const pt = path.getPointAtLength(totalLen * frac);
    el.hikerPin.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');

    // Render intermediate lantern dots
    let lanternHtml = '';
    for (let i = 1; i <= TOTAL_LANTERNS; i++) {
      if (i % LANTERNS_PER_STOP === 0) continue; // landmark pin sits here
      const p = path.getPointAtLength(totalLen * (i / TOTAL_LANTERNS));
      const lit = i <= state.lanternsLit;
      lanternHtml += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (lit ? 7 : 5.5) + '" class="lantern-dot ' + (lit ? 'lit' : 'unlit') + '"' + (lit ? ' filter="url(#glowAmber)"' : '') + '/>';
    }
    el.lanternGroup.innerHTML = lanternHtml;

    // Render 5 landmark pins directly on the painted stops
    let lmHtml = '';
    LANDMARKS.forEach(function (lm, idx) {
      const unlocked = state.unlockedIds.includes(lm.id);
      const labelW = Math.max(114, lm.short.length * 10.5 + 22);
      const labelY = idx === 4 ? 36 : -28;
      lmHtml +=
        '<g class="landmark-node" data-landmark="' + lm.id + '" transform="translate(' + lm.x + ',' + lm.y + ')">' +
          '<circle r="' + (unlocked ? 18 : 14) + '" fill="' + (unlocked ? '#f4b942' : 'rgba(28,42,32,0.88)') + '" stroke="#fff4cf" stroke-width="3"' + (unlocked ? ' filter="url(#glowAmber)"' : '') + '/>' +
          '<text y="6" text-anchor="middle" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="' + (unlocked ? '#2b1806' : '#ffe599') + '">' + (unlocked ? '★' : (idx + 1)) + '</text>' +
          '<rect x="' + (-labelW / 2) + '" y="' + (labelY - 17) + '" width="' + labelW + '" height="25" rx="12" class="landmark-label-bg' + (unlocked ? ' unlocked' : '') + '"/>' +
          '<text y="' + labelY + '" class="landmark-label-text">' + lm.short + '</text>' +
        '</g>';
    });
    el.landmarkGroup.innerHTML = lmHtml;

    // Click handler to re-open unlocked landmark postcards
    el.landmarkGroup.querySelectorAll('.landmark-node').forEach(function (node) {
      node.addEventListener('click', function () {
        const id = node.getAttribute('data-landmark');
        const lm = LANDMARKS.find(function (x) { return x.id === id; });
        if (lm && state.unlockedIds.includes(lm.id)) {
          openUnlockModal(lm, true);
        }
      });
    });

    // Update bottom map HUD
    const nextIdx = Math.min(Math.floor(state.lanternsLit / LANTERNS_PER_STOP), LANDMARKS.length - 1);
    const allDone = state.unlockedIds.length >= LANDMARKS.length;
    if (allDone) {
      el.hudKicker.textContent = 'Summit Complete';
      el.hudStopName.textContent = 'Starlight Summit — Keep Exploring!';
    } else {
      el.hudKicker.textContent = 'Next Landmark (' + (nextIdx + 1) + ' of ' + LANDMARKS.length + ')';
      el.hudStopName.textContent = LANDMARKS[nextIdx].name;
    }

    const legProgress = allDone ? LANTERNS_PER_STOP : (state.lanternsLit % LANTERNS_PER_STOP);
    let hudLanterns = '';
    for (let i = 0; i < LANTERNS_PER_STOP; i++) {
      const lit = i < legProgress;
      hudLanterns += '<span class="hud-lantern' + (lit ? ' lit' : '') + '" aria-hidden="true"><svg class="ico" style="width:15px;height:15px"><use href="#i-lantern"/></svg></span>';
    }
    el.legLanterns.innerHTML = hudLanterns;
  }

  function updateHeaderStats() {
    el.streakNum.textContent = String(state.streak);
    el.badgeCount.textContent = state.unlockedIds.length + '/' + LANDMARKS.length;
    el.modeBadge.textContent = MODES[state.mode].name;
    el.solvedPill.textContent = state.totalSolved + ' Solved';

    document.querySelectorAll('.mode-pill').forEach(function (btn) {
      const active = btn.getAttribute('data-mode') === state.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    el.muteIcon.innerHTML = '<use href="#' + (window.MathTrailAudio.isMuted() ? 'i-sound-off' : 'i-sound-on') + '"/>';
  }

  function loadNextProblem() {
    roundLocked = false;
    currentProblem = window.MathTrailProblems.generate(state.mode);
    el.promptSub.textContent = currentProblem.sub;
    el.promptMain.innerHTML = currentProblem.promptHtml;
    el.visualStage.innerHTML = currentProblem.visualHtml || '';
    el.clueBox.classList.add('hidden');
    el.clueText.textContent = '';
    el.clueVisual.innerHTML = '';
    el.feedbackLine.textContent = '';
    el.feedbackLine.classList.remove('nudge');
    el.nextBtn.classList.add('hidden');

    el.tilesGrid.innerHTML = '';
    currentProblem.choices.forEach(function (choice) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'answer-tile';
      btn.dataset.val = choice.value;
      btn.innerHTML = choice.html;
      btn.addEventListener('click', function () {
        handleChoice(btn, choice.value);
      });
      el.tilesGrid.appendChild(btn);
    });
  }

  function handleChoice(btn, value) {
    if (roundLocked || !currentProblem) return;

    if (value === currentProblem.answer) {
      roundLocked = true;
      btn.classList.add('correct');
      el.tilesGrid.querySelectorAll('.answer-tile').forEach(function (b) { b.disabled = true; });

      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      state.totalSolved += 1;
      state.solvedByMode[state.mode] = (state.solvedByMode[state.mode] || 0) + 1;
      state.lanternsLit += 1;

      // Check if a new landmark was just unlocked
      const stopIdx = Math.floor(state.lanternsLit / LANTERNS_PER_STOP) - 1;
      let newlyUnlocked = null;
      if (stopIdx >= 0 && stopIdx < LANDMARKS.length) {
        const lm = LANDMARKS[stopIdx];
        if (!state.unlockedIds.includes(lm.id)) {
          state.unlockedIds.push(lm.id);
          newlyUnlocked = lm;
        }
      }

      saveState();
      updateHeaderStats();
      renderMap();

      if (newlyUnlocked) {
        window.MathTrailAudio.playFanfare();
        el.feedbackLine.textContent = '★ ' + newlyUnlocked.name + ' unlocked!';
        el.feedbackLine.classList.remove('nudge');
        setTimeout(function () {
          openUnlockModal(newlyUnlocked, false);
        }, 420);
      } else {
        window.MathTrailAudio.playChime();
        const cheers = [
          'Spot on! Lantern lit!',
          'Awesome thinking! One step higher!',
          'You nailed it! Keep climbing!',
          'Brilliant math work!',
        ];
        el.feedbackLine.textContent = cheers[state.totalSolved % cheers.length];
        el.feedbackLine.classList.remove('nudge');

        if (state.streak === 3) {
          window.MathTrailAudio.speak('streak_3');
        } else if (state.streak === 5) {
          window.MathTrailAudio.speak('streak_5');
        } else if (state.totalSolved % 2 === 1) {
          window.MathTrailAudio.speak('cheer_' + ((state.totalSolved % 4) + 1));
        }

        el.nextBtn.classList.remove('hidden');
      }
    } else {
      // Gentle, non-punishing miss
      btn.classList.add('wrong');
      btn.disabled = true;
      state.streak = 0;
      saveState();
      updateHeaderStats();
      window.MathTrailAudio.playGentleNudge();
      el.feedbackLine.textContent = 'Almost! Tap Trail Clue if you want a visual hint, or try another tile.';
      el.feedbackLine.classList.add('nudge');
      window.MathTrailAudio.speak('try_again');
    }
  }

  function showClue() {
    if (!currentProblem) return;
    el.clueText.textContent = currentProblem.clueText;
    el.clueVisual.innerHTML = currentProblem.clueVisualHtml || '';
    el.clueBox.classList.remove('hidden');
    window.MathTrailAudio.playStep();
    window.MathTrailAudio.speak('hint');
  }

  function openUnlockModal(lm, isRevisit) {
    el.unlockImg.src = lm.img;
    el.unlockImg.alt = lm.name;
    el.unlockBadgeSvg.innerHTML = badgeSvgMarkup(lm);
    el.unlockTitle.textContent = lm.name;
    el.unlockDesc.textContent = lm.desc;
    el.unlockContinueBtn.textContent = isRevisit ? 'Back to Trail' : 'Continue Up the Trail';
    el.unlockModal.classList.remove('hidden');
    window.MathTrailAudio.speak(lm.clip);
  }

  function closeUnlockModal() {
    el.unlockModal.classList.add('hidden');
    if (roundLocked) loadNextProblem();
  }

  function openJournal() {
    resetConfirmArmed = false;
    el.resetBtn.textContent = 'Reset Trail';
    el.journalStats.innerHTML =
      '<div class="j-stat"><strong>' + state.totalSolved + '</strong><span>Problems Solved</span></div>' +
      '<div class="j-stat"><strong>' + state.bestStreak + '</strong><span>Best Streak</span></div>' +
      '<div class="j-stat"><strong>' + state.unlockedIds.length + ' / ' + LANDMARKS.length + '</strong><span>Badges Earned</span></div>';

    let html = '';
    LANDMARKS.forEach(function (lm) {
      const earned = state.unlockedIds.includes(lm.id);
      html +=
        '<button type="button" class="badge-card ' + (earned ? 'earned' : 'locked') + '" data-badge="' + lm.id + '">' +
          badgeSvgMarkup(lm) +
          '<span class="badge-card-name">' + lm.badgeTitle + '</span>' +
        '</button>';
    });
    el.badgesGrid.innerHTML = html;

    el.badgesGrid.querySelectorAll('.badge-card.earned').forEach(function (card) {
      card.addEventListener('click', function () {
        const id = card.getAttribute('data-badge');
        const lm = LANDMARKS.find(function (x) { return x.id === id; });
        if (lm) {
          el.journalModal.classList.add('hidden');
          openUnlockModal(lm, true);
        }
      });
    });

    el.journalModal.classList.remove('hidden');
  }

  function switchMode(nextMode) {
    if (!MODES[nextMode] || nextMode === state.mode) return;
    state.mode = nextMode;
    saveState();
    updateHeaderStats();
    window.MathTrailAudio.playStep();
    window.MathTrailAudio.speak(MODES[nextMode].clip);
    loadNextProblem();
  }

  /* Bind Events */
  document.querySelectorAll('.mode-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchMode(btn.getAttribute('data-mode'));
    });
  });

  el.clueBtn.addEventListener('click', showClue);
  el.nextBtn.addEventListener('click', function () {
    window.MathTrailAudio.playStep();
    loadNextProblem();
  });

  el.speakBtn.addEventListener('click', function () {
    if (!hadWelcome) {
      hadWelcome = true;
      window.MathTrailAudio.speak('welcome');
    } else {
      window.MathTrailAudio.speak(MODES[state.mode].clip);
    }
  });

  el.muteBtn.addEventListener('click', function () {
    window.MathTrailAudio.setMuted(!window.MathTrailAudio.isMuted());
    updateHeaderStats();
  });

  el.journalBtn.addEventListener('click', openJournal);
  el.journalCloseBtn.addEventListener('click', function () {
    el.journalModal.classList.add('hidden');
  });
  el.journalModal.addEventListener('click', function (e) {
    if (e.target === el.journalModal) el.journalModal.classList.add('hidden');
  });

  el.unlockContinueBtn.addEventListener('click', closeUnlockModal);
  el.unlockModal.addEventListener('click', function (e) {
    if (e.target === el.unlockModal) closeUnlockModal();
  });

  el.resetBtn.addEventListener('click', function () {
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      el.resetBtn.textContent = 'Tap Again to Confirm';
      return;
    }
    state = defaultState();
    saveState();
    el.journalModal.classList.add('hidden');
    updateHeaderStats();
    renderMap();
    loadNextProblem();
  });

  /* Keyboard shortcuts for desktop */
  document.addEventListener('keydown', function (e) {
    if (!el.unlockModal.classList.contains('hidden')) {
      if (e.key === 'Enter' || e.key === 'Escape') closeUnlockModal();
      return;
    }
    if (!el.journalModal.classList.contains('hidden')) {
      if (e.key === 'Escape') el.journalModal.classList.add('hidden');
      return;
    }
    if (e.key >= '1' && e.key <= '4') {
      const idx = parseInt(e.key, 10) - 1;
      const tiles = el.tilesGrid.querySelectorAll('.answer-tile');
      if (tiles[idx] && !tiles[idx].disabled) tiles[idx].click();
    } else if (e.key === 'h' || e.key === 'H') {
      showClue();
    } else if (e.key === 'Enter' && !el.nextBtn.classList.contains('hidden')) {
      el.nextBtn.click();
    }
  });

  /* Init */
  spawnFireflies();
  updateHeaderStats();
  renderMap();
  loadNextProblem();
})();
