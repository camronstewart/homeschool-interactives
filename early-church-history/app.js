/* Early Church History Trail — Stewart Homeschooling Resources */
(() => {
  'use strict';

  const STORAGE_KEY = 'ech_trail_progress_v1';

  const MILESTONES = [
    {
      id: 'first-vision',
      order: 1,
      shortTitle: 'First Vision',
      title: 'The First Vision',
      yearLabel: 'Spring 1820',
      eraHint: 'Era 1 · New York Awakening',
      place: 'Sacred Grove, Palmyra, New York',
      img: 'img/sacred-grove.webp',
      audio: 'audio/01_first_vision.mp3',
      icon: '☀',
      mapX: 88.5,
      mapY: 33.8,
      narrative: 'In the spring of 1820, fourteen-year-old Joseph Smith wanted to know which church was true. After reading James 1:5—"If any of you lack wisdom, let him ask of God"—he walked into a quiet woods near Palmyra, New York, and knelt to pray aloud. A pillar of light brighter than the sun descended upon him, and God the Eternal Father and His Son Jesus Christ appeared. Heavenly Father pointed to Jesus and said, "This is My Beloved Son. Hear Him!"',
      who: '14-year-old Joseph Smith, Heavenly Father, and Jesus Christ',
      whereWhen: 'Sacred Grove, Palmyra, New York · Spring 1820',
      restored: 'Truth that Heavenly Father and Jesus Christ are separate, living beings who know us by name and answer prayer.',
      scriptureRef: 'Joseph Smith—History 1:14–17 · James 1:5',
      scriptureQuote: '“One of them spake unto me, calling me by name and said, pointing to the other—This is My Beloved Son. Hear Him!”',
    },
    {
      id: 'moroni-plates',
      order: 2,
      shortTitle: 'Angel Moroni',
      title: 'The Angel Moroni & the Gold Plates',
      yearLabel: '1823–1827',
      eraHint: 'Era 1 · New York Preparation',
      place: 'Hill Cumorah, near Palmyra, New York',
      img: 'img/sacred-grove.webp',
      audio: 'audio/02_moroni_plates.mp3',
      icon: '✦',
      mapX: 83.5,
      mapY: 37.0,
      narrative: 'On the night of September 21, 1823, the angel Moroni appeared to Joseph Smith three times, and once more the next morning. Moroni told Joseph about an ancient record written on gold plates buried in the nearby Hill Cumorah, containing the fulness of the everlasting gospel. Each year for four years, Moroni met and taught Joseph until September 22, 1827, when Joseph was ready to be entrusted with the gold plates.',
      who: 'Joseph Smith and the Angel Moroni',
      whereWhen: 'Hill Cumorah, New York · Sept 21–22, 1823 – Sept 22, 1827',
      restored: 'Knowledge of the ancient Book of Mormon record and four years of heavenly preparation to receive it.',
      scriptureRef: 'Joseph Smith—History 1:30–35, 53–59',
      scriptureQuote: '“He said there was a book deposited, written upon gold plates, giving an account of the former inhabitants of this continent.”',
    },
    {
      id: 'book-of-mormon',
      order: 3,
      shortTitle: 'Book of Mormon',
      title: 'Translating the Book of Mormon',
      yearLabel: 'Spring 1829',
      eraHint: 'Era 2 · Translation & Priesthood',
      place: 'Harmony, Pennsylvania & Fayette, New York',
      img: 'img/journal-parchment.webp',
      audio: 'audio/03_book_of_mormon.mp3',
      icon: '📖',
      mapX: 82.2,
      mapY: 51.2,
      narrative: 'In the spring of 1829, Oliver Cowdery traveled to Harmony, Pennsylvania to serve as Joseph Smith’s scribe. Working in Harmony and later at the Peter Whitmer Sr. home in Fayette, New York, Joseph translated the Book of Mormon by the gift and power of God. In March 1830, the Book of Mormon was published in Palmyra as another testament of Jesus Christ.',
      who: 'Joseph Smith and Oliver Cowdery (scribe), with Emma Smith and the Whitmer family',
      whereWhen: 'Harmony, PA & Fayette, NY · Spring 1829 (Published March 1830)',
      restored: 'The Book of Mormon—another testament of Jesus Christ and the fulness of His gospel.',
      scriptureRef: 'Doctrine and Covenants 1:29 · 17:6 · Title Page of the Book of Mormon',
      scriptureQuote: '“He has translated the book, even that part which I have commanded him, and as your Lord and your God liveth it is true.”',
    },
    {
      id: 'priesthood',
      order: 4,
      shortTitle: 'Priesthood',
      title: 'Restoration of the Priesthood',
      yearLabel: 'May 15, 1829',
      eraHint: 'Era 2 · Translation & Priesthood',
      place: 'Susquehanna River, Harmony, Pennsylvania',
      img: 'img/sacred-grove.webp',
      audio: 'audio/04_priesthood.mp3',
      icon: '🔑',
      mapX: 73.8,
      mapY: 62.3,
      narrative: 'While translating the Book of Mormon, Joseph Smith and Oliver Cowdery read about baptism and went into the woods near the Susquehanna River to pray. On May 15, 1829, John the Baptist appeared and laid his hands on their heads to restore the Aaronic Priesthood, with authority to baptize. Soon afterward in the spring of 1829, the ancient Apostles Peter, James, and John appeared and restored the Melchizedek Priesthood, giving authority to bestow the gift of the Holy Ghost and lead the Lord’s Church.',
      who: 'Joseph Smith, Oliver Cowdery, John the Baptist, and Peter, James, and John',
      whereWhen: 'Susquehanna River, Pennsylvania · May 15, 1829 & Spring 1829',
      restored: 'Both the Aaronic Priesthood (authority to baptize) and the Melchizedek Priesthood (gift of the Holy Ghost and Church leadership).',
      scriptureRef: 'Doctrine and Covenants 13:1 · 27:7–8, 12 · Joseph Smith—History 1:68–72',
      scriptureQuote: '“Upon you my fellow servants, in the name of Messiah I confer the Priesthood of Aaron…”',
    },
    {
      id: 'church-organized',
      order: 5,
      shortTitle: 'Church Organized',
      title: 'Organization of the Church',
      yearLabel: 'April 6, 1830',
      eraHint: 'Era 3 · The Church Established',
      place: 'Peter Whitmer Sr. Home, Fayette, New York',
      img: 'img/journal-parchment.webp',
      audio: 'audio/05_church_organized.mp3',
      icon: '⛪',
      mapX: 74.0,
      mapY: 37.7,
      narrative: 'On April 6, 1830, believers gathered in the log home of Peter Whitmer Sr. in Fayette, New York. As commanded by the Lord, six previously baptized founding members formally organized The Church of Jesus Christ of Latter-day Saints again upon the earth. They sustained Joseph Smith as Prophet and First Elder, partook of the sacrament, and confirmed members with the gift of the Holy Ghost.',
      who: 'Joseph Smith, Oliver Cowdery, and the six founding members',
      whereWhen: 'Peter Whitmer Sr. Home, Fayette, New York · April 6, 1830',
      restored: 'The Savior’s Church formally organized again on the earth with prophets, ordinances, and the gift of the Holy Ghost.',
      scriptureRef: 'Doctrine and Covenants 20:1 · 21:1–5',
      scriptureQuote: '“The rise of the Church of Christ in these last days, being one thousand eight hundred and thirty years since the coming of our Lord…”',
    },
    {
      id: 'kirtland-temple',
      order: 6,
      shortTitle: 'Kirtland Temple',
      title: 'The Kirtland Temple',
      yearLabel: '1836',
      eraHint: 'Era 4 · Gathering to Ohio',
      place: 'Kirtland, Ohio',
      img: 'img/kirtland-temple.webp',
      audio: 'audio/06_kirtland_temple.mp3',
      icon: '🏛',
      mapX: 61.8,
      mapY: 45.9,
      narrative: 'The early Saints in Kirtland, Ohio sacrificed time, labor, and means to build the first temple of the Restoration, dedicated on March 27, 1836. One week later, on Easter Sunday, April 3, 1836, Jesus Christ appeared to Joseph Smith and Oliver Cowdery in the temple and accepted it as His house. Then Moses restored the keys of gathering Israel, Elias committed the dispensation of the gospel of Abraham, and Elijah restored the sealing keys so families can be united forever.',
      who: 'Early Saints, Joseph Smith, Oliver Cowdery; Jesus Christ, Moses, Elias, and Elijah',
      whereWhen: 'Kirtland, Ohio · March 27 & April 3, 1836',
      restored: 'The first Restoration temple and priesthood keys for gathering Israel, the gospel of Abraham, and sealing families forever.',
      scriptureRef: 'Doctrine and Covenants 109:1–5 · 110:1–16',
      scriptureQuote: '“I have accepted this house, and my name shall be here; and I will manifest myself to my people in mercy in this house.”',
    },
    {
      id: 'nauvoo-temple',
      order: 7,
      shortTitle: 'Nauvoo & Covenants',
      title: 'Nauvoo & Temple Covenants',
      yearLabel: '1839–1846',
      eraHint: 'Era 5 · City on the Mississippi',
      place: 'Nauvoo, Illinois',
      img: 'img/kirtland-temple.webp',
      audio: 'audio/07_nauvoo_temple.mp3',
      icon: '🌿',
      mapX: 45.5,
      mapY: 53.4,
      narrative: 'Beginning in 1839, Saints driven from Missouri drained muddy swampland along a bend of the Mississippi River and built a thriving city they named Nauvoo. There, the Lord commanded them to build the Nauvoo Temple. In Nauvoo, sacred temple ordinances were revealed and given—including baptisms for the dead, the endowment, and eternal family sealings—blessing families for eternity through Jesus Christ.',
      who: 'Joseph Smith, Emma Smith, and faithful Latter-day Saints',
      whereWhen: 'Nauvoo, Illinois · 1839–1846',
      restored: 'Sacred temple ordinances including baptisms for the dead, the endowment, and eternal marriage sealings.',
      scriptureRef: 'Doctrine and Covenants 124:25–42 · 128:15–18',
      scriptureQuote: '“Build a house to my name, for the Most High to dwell therein.”',
    },
    {
      id: 'pioneers',
      order: 8,
      shortTitle: 'Pioneer Trek West',
      title: 'The Pioneer Trek West',
      yearLabel: '1846–1847',
      eraHint: 'Era 6 · Journey to the West',
      place: 'Winter Quarters to the Salt Lake Valley, Utah',
      img: 'img/pioneer-valley.webp',
      audio: 'audio/08_pioneers.mp3',
      icon: '🏔',
      mapX: 16.2,
      mapY: 44.1,
      narrative: 'After leaving Nauvoo in 1846 and wintering at Winter Quarters on the Missouri River, faithful pioneers led by President Brigham Young crossed more than a thousand miles of plains and Rocky Mountains with courage and faith. On July 24, 1847, the vanguard company entered the Salt Lake Valley in Utah. Looking over the wide valley, Brigham Young declared, "This is the right place," and the Saints built a new home and temple in the tops of the mountains.',
      who: 'President Brigham Young and faithful Latter-day Saint pioneers',
      whereWhen: 'Winter Quarters to the Salt Lake Valley, Utah · 1846 – July 24, 1847',
      restored: 'A lasting gathering place in the Rocky Mountains where the Saints could worship freely and build temples.',
      scriptureRef: 'Doctrine and Covenants 136:1–4, 17–22 · Isaiah 2:2',
      scriptureQuote: '“Go thy way and do as I have told you, and fear not thine enemies; for they shall not have power to stop my work.”',
    },
  ];

  const CLUES = [
    { id: 'c1', milestoneId: 'first-vision', kind: 'Restored Truth', text: 'Heavenly Father and Jesus Christ appeared as two separate, living beings and showed that God answers sincere prayer.' },
    { id: 'c2', milestoneId: 'first-vision', kind: 'Historical Clue', text: 'Fourteen-year-old Joseph Smith read James 1:5 and knelt to pray aloud in a quiet woods near Palmyra, New York in Spring 1820.' },
    { id: 'c3', milestoneId: 'moroni-plates', kind: 'Historical Clue', text: 'An angel appeared three times on the night of September 21, 1823, and taught Joseph once a year for four years before entrusting him with an ancient record.' },
    { id: 'c4', milestoneId: 'moroni-plates', kind: 'Restored Truth', text: 'The Lord prepared Joseph Smith patiently at the Hill Cumorah to receive gold plates containing the fulness of the everlasting gospel.' },
    { id: 'c5', milestoneId: 'book-of-mormon', kind: 'Restored Truth', text: 'Another testament of Jesus Christ was translated by the gift and power of God and published in March 1830.' },
    { id: 'c6', milestoneId: 'book-of-mormon', kind: 'Historical Clue', text: 'Oliver Cowdery served as scribe in Harmony, Pennsylvania and at the Peter Whitmer Sr. home in Fayette, New York during Spring 1829.' },
    { id: 'c7', milestoneId: 'priesthood', kind: 'Restored Truth', text: 'Both the Aaronic Priesthood (authority to baptize) and the Melchizedek Priesthood (gift of the Holy Ghost) were restored by heavenly messengers.' },
    { id: 'c8', milestoneId: 'priesthood', kind: 'Historical Clue', text: 'Near the Susquehanna River on May 15, 1829, John the Baptist laid his hands on Joseph Smith and Oliver Cowdery, followed soon by Peter, James, and John.' },
    { id: 'c9', milestoneId: 'church-organized', kind: 'Historical Clue', text: 'On April 6, 1830, six founding members met in the log home of Peter Whitmer Sr. in Fayette, New York to follow the Lord’s command.' },
    { id: 'c10', milestoneId: 'church-organized', kind: 'Restored Truth', text: 'The Church of Jesus Christ of Latter-day Saints was formally organized again upon the earth with a living prophet and the sacrament.' },
    { id: 'c11', milestoneId: 'kirtland-temple', kind: 'Restored Truth', text: 'Jesus Christ accepted His house, and Moses, Elias, and Elijah restored priesthood keys for gathering Israel and sealing families forever.' },
    { id: 'c12', milestoneId: 'kirtland-temple', kind: 'Historical Clue', text: 'Early Saints in Ohio sacrificed to build the first temple of the Restoration, dedicated on March 27, 1836, with glorious visions on Easter Sunday, April 3, 1836.' },
    { id: 'c13', milestoneId: 'nauvoo-temple', kind: 'Restored Truth', text: 'Sacred temple ordinances—including baptisms for the dead, the endowment, and eternal family sealings—were revealed and given to the Saints.' },
    { id: 'c14', milestoneId: 'nauvoo-temple', kind: 'Historical Clue', text: 'Between 1839 and 1846, Saints drained muddy swampland on a bend of the Mississippi River in Illinois to build a beautiful city and a grand stone temple.' },
    { id: 'c15', milestoneId: 'pioneers', kind: 'Historical Clue', text: 'After wintering at Winter Quarters, pioneers led by President Brigham Young crossed the plains and reached the Salt Lake Valley on July 24, 1847.' },
    { id: 'c16', milestoneId: 'pioneers', kind: 'Restored Truth', text: 'With faith in every footstep, the Saints established a gathering place in the tops of the Rocky Mountains where they could worship freely and build temples.' },
  ];

  function defaultProgress() {
    const stops = {};
    for (const m of MILESTONES) {
      stops[m.id] = { visited: false, mastery: 0, misses: 0, nextReview: 0 };
    }
    return { stops };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      const base = defaultProgress();
      if (parsed && parsed.stops) {
        for (const m of MILESTONES) {
          if (parsed.stops[m.id]) {
            base.stops[m.id] = Object.assign(base.stops[m.id], parsed.stops[m.id]);
          }
        }
      }
      return base;
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {}
  }

  const state = {
    view: 'cover',
    activeStopId: MILESTONES[0].id,
    soundOn: true,
    progress: loadProgress(),
    timelineNoDates: false,
    timelineRound: [],
    timelinePlaced: [null, null, null, null],
    timelineSelectedId: null,
    timelineChecked: false,
    connectQueue: [],
    connectIndex: 0,
    connectScore: 0,
    connectAnswered: false,
    connectCurrentClue: null,
  };

  let audioCtx = null;
  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainPeak, delay) {
    if (!state.soundOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const SFX = {
    tap() {
      playTone(260, 0.07, 'triangle', 0.07, 0);
      playTone(390, 0.05, 'sine', 0.04, 0.015);
    },
    stamp() {
      playTone(523.25, 0.35, 'sine', 0.09, 0);
      playTone(783.99, 0.45, 'triangle', 0.07, 0.07);
      playTone(1046.5, 0.55, 'sine', 0.06, 0.14);
    },
    correct() {
      playTone(523.25, 0.18, 'triangle', 0.08, 0);
      playTone(659.25, 0.28, 'triangle', 0.08, 0.09);
    },
    wrong() {
      playTone(220, 0.16, 'sine', 0.07, 0);
      playTone(185, 0.22, 'sine', 0.06, 0.09);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((n, idx) => playTone(n, 0.5, 'triangle', 0.08, idx * 0.08));
    },
  };

  let activeAudio = null;

  function stopNarration() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    const label = document.getElementById('playStoryLabel');
    if (label) label.textContent = 'Listen to Story';
  }

  function speakFallback(text) {
    if (!state.soundOn || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.96;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function playClip(src, fallbackText, onEnd) {
    stopNarration();
    if (!state.soundOn) return;
    try {
      const a = new Audio(src);
      activeAudio = a;
      a.addEventListener('ended', () => {
        if (activeAudio === a) activeAudio = null;
        if (onEnd) onEnd();
      });
      a.addEventListener('error', () => {
        if (activeAudio === a) activeAudio = null;
        if (fallbackText) speakFallback(fallbackText);
        if (onEnd) onEnd();
      });
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (fallbackText) speakFallback(fallbackText);
          if (onEnd) onEnd();
        });
      }
    } catch {
      if (fallbackText) speakFallback(fallbackText);
      if (onEnd) onEnd();
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
  }

  function countVisited() {
    return MILESTONES.filter(m => state.progress.stops[m.id].visited).length;
  }
  function countMastered() {
    return MILESTONES.filter(m => state.progress.stops[m.id].mastery >= 2).length;
  }

  function updateGlobalBadges() {
    const visited = countVisited();
    const mastered = countMastered();
    const txt = mastered > 0 ? visited + ' / 8 Stamps · ' + mastered + ' Gold' : visited + ' / 8 Stamps';
    const topBadge = document.getElementById('topStampBadge');
    const coverBadge = document.getElementById('coverStampBadge');
    if (topBadge) topBadge.textContent = txt;
    if (coverBadge) coverBadge.textContent = txt;
    document.querySelectorAll('.sound-icon').forEach(ic => {
      ic.textContent = state.soundOn ? '🔊' : '🔇';
    });
  }

  function setView(viewName, opts) {
    stopNarration();
    state.view = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + viewName);
    if (target) target.classList.add('active');
    const topBar = document.getElementById('topBar');
    if (topBar) topBar.classList.toggle('hidden', viewName === 'cover');
    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.view === viewName);
    });
    if (viewName === 'trail') {
      renderTrail(opts && opts.stopId ? opts.stopId : state.activeStopId);
    } else if (viewName === 'timeline') {
      if (!state.timelineRound.length) startTimelineRound();
      else renderTimeline();
    } else if (viewName === 'connect') {
      startConnectRound(Boolean(opts && opts.smartReview));
    } else if (viewName === 'journal') {
      renderJournal();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function getMilestone(id) {
    return MILESTONES.find(m => m.id === id) || MILESTONES[0];
  }

  function renderTrail(stopId) {
    state.activeStopId = stopId || MILESTONES[0].id;
    const m = getMilestone(state.activeStopId);
    const prog = state.progress.stops[m.id];
    if (!prog.visited) {
      prog.visited = true;
      saveProgress();
      updateGlobalBadges();
      SFX.stamp();
      showToast('Trail Stamp Earned: ' + m.shortTitle + ' (' + m.yearLabel + ')!');
    }

    const pinsEl = document.getElementById('mapPins');
    pinsEl.innerHTML = '';
    for (const item of MILESTONES) {
      const p = state.progress.stops[item.id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-pin';
      if (p.visited) btn.classList.add('visited');
      if (p.mastery >= 2) btn.classList.add('mastered');
      if (item.id === m.id) btn.classList.add('active');
      btn.style.left = item.mapX + '%';
      btn.style.top = item.mapY + '%';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', item.id === m.id ? 'true' : 'false');
      btn.setAttribute('aria-label', 'Stop ' + item.order + ': ' + item.title + ', ' + item.yearLabel);
      btn.innerHTML = '<span>' + item.order + '</span><span class="map-pin-label">' + item.shortTitle + '</span>';
      btn.addEventListener('click', () => {
        SFX.tap();
        stopNarration();
        renderTrail(item.id);
      });
      pinsEl.appendChild(btn);
    }

    const stripEl = document.getElementById('stopStrip');
    stripEl.innerHTML = '';
    for (const item of MILESTONES) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'stop-chip' + (item.id === m.id ? ' active' : '');
      chip.textContent = item.order + '. ' + item.shortTitle;
      chip.addEventListener('click', () => {
        SFX.tap();
        stopNarration();
        renderTrail(item.id);
      });
      stripEl.appendChild(chip);
    }

    const imgEl = document.getElementById('storyImg');
    imgEl.src = m.img;
    imgEl.alt = m.title + ' — ' + m.place;
    document.getElementById('storyEraTag').textContent = 'Stop ' + m.order + ' of 8 · ' + m.yearLabel;
    document.getElementById('storyPlace').textContent = m.place;
    document.getElementById('storyTitle').textContent = m.title;
    document.getElementById('storyNarrative').textContent = m.narrative;
    document.getElementById('remWho').textContent = m.who;
    document.getElementById('remWhereWhen').textContent = m.whereWhen;
    document.getElementById('remRestored').textContent = m.restored;
    document.getElementById('storyScriptureRef').textContent = m.scriptureRef;
    document.getElementById('storyScriptureQuote').textContent = m.scriptureQuote;

    const statusEl = document.getElementById('storyStampStatus');
    if (prog.mastery >= 2) {
      statusEl.textContent = '★ Gold Mastered';
      statusEl.className = 'status-chip mastered';
    } else {
      statusEl.textContent = '✓ Stamp Collected';
      statusEl.className = 'status-chip';
    }

    document.getElementById('btnPrevStop').disabled = m.order === 1;
    document.getElementById('btnNextStop').disabled = m.order === MILESTONES.length;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startTimelineRound() {
    const picked = shuffle(MILESTONES).slice(0, 4);
    state.timelineRound = shuffle(picked);
    state.timelinePlaced = [null, null, null, null];
    state.timelineSelectedId = null;
    state.timelineChecked = false;
    renderTimeline();
  }

  function renderTimeline() {
    const slotsEl = document.getElementById('timelineSlots');
    const bankEl = document.getElementById('timelineBank');
    const fbEl = document.getElementById('timelineFeedback');
    const checkBtn = document.getElementById('btnCheckTimeline');

    const sortedTarget = state.timelineRound.slice().sort((a, b) => a.order - b.order);
    const ordinal = ['1st · Earliest', '2nd', '3rd', '4th · Latest'];

    slotsEl.innerHTML = '';
    state.timelinePlaced.forEach((placedId, idx) => {
      const slot = document.createElement('div');
      slot.className = 't-slot';
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', 'Timeline slot ' + (idx + 1));

      const num = document.createElement('div');
      num.className = 't-slot-num';
      num.textContent = ordinal[idx];
      slot.appendChild(num);

      if (placedId) {
        const m = getMilestone(placedId);
        slot.classList.add('filled');
        if (state.timelineChecked) {
          slot.classList.add(sortedTarget[idx].id === placedId ? 'correct' : 'wrong');
        }
        const t = document.createElement('div');
        t.className = 't-card-title';
        t.textContent = m.title;
        slot.appendChild(t);

        const meta = document.createElement('div');
        meta.className = 't-card-meta';
        meta.textContent = state.timelineNoDates ? m.place : m.yearLabel + ' · ' + m.place;
        slot.appendChild(meta);

        if (!state.timelineNoDates) {
          const hint = document.createElement('span');
          hint.className = 't-card-hint';
          hint.textContent = m.eraHint;
          slot.appendChild(hint);
        }
      } else {
        const ph = document.createElement('p');
        ph.className = 't-slot-placeholder';
        ph.textContent = state.timelineSelectedId ? 'Tap here to place selected card' : 'Tap a card below';
        slot.appendChild(ph);
      }

      const handleSlotActivate = () => {
        SFX.tap();
        state.timelineChecked = false;
        fbEl.classList.add('hidden');
        if (placedId) {
          state.timelinePlaced[idx] = null;
          renderTimeline();
        } else if (state.timelineSelectedId) {
          state.timelinePlaced[idx] = state.timelineSelectedId;
          state.timelineSelectedId = null;
          renderTimeline();
        }
      };
      slot.addEventListener('click', handleSlotActivate);
      slot.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSlotActivate();
        }
      });
      slotsEl.appendChild(slot);
    });

    const placedSet = new Set(state.timelinePlaced.filter(Boolean));
    bankEl.innerHTML = '';
    const remaining = state.timelineRound.filter(m => !placedSet.has(m.id));
    if (remaining.length === 0) {
      const doneNote = document.createElement('p');
      doneNote.className = 't-slot-placeholder';
      doneNote.textContent = 'All 4 cards placed! Tap "Check Timeline" below.';
      bankEl.appendChild(doneNote);
    } else {
      for (const m of remaining) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 't-card' + (state.timelineSelectedId === m.id ? ' selected' : '');
        const metaText = state.timelineNoDates ? m.place : m.yearLabel + ' · ' + m.place;
        const hintHtml = state.timelineNoDates ? '' : '<span class="t-card-hint">' + m.eraHint + '</span>';
        card.innerHTML = '<span class="t-card-title">' + m.title + '</span><span class="t-card-meta">' + metaText + '</span>' + hintHtml;
        card.addEventListener('click', () => {
          SFX.tap();
          state.timelineChecked = false;
          fbEl.classList.add('hidden');
          const firstEmpty = state.timelinePlaced.indexOf(null);
          if (firstEmpty !== -1) {
            state.timelinePlaced[firstEmpty] = m.id;
            state.timelineSelectedId = null;
          } else {
            state.timelineSelectedId = m.id;
          }
          renderTimeline();
        });
        bankEl.appendChild(card);
      }
    }

    checkBtn.disabled = state.timelinePlaced.some(x => x === null);
    if (!state.timelineChecked) fbEl.classList.add('hidden');
  }

  function checkTimeline() {
    if (state.timelinePlaced.some(x => x === null)) return;
    state.timelineChecked = true;
    const sortedTarget = state.timelineRound.slice().sort((a, b) => a.order - b.order);
    let rightCount = 0;
    state.timelinePlaced.forEach((id, idx) => {
      if (sortedTarget[idx].id === id) rightCount++;
    });

    const fbEl = document.getElementById('timelineFeedback');
    fbEl.classList.remove('hidden', 'ok', 'hint');

    if (rightCount === 4) {
      fbEl.classList.add('ok');
      fbEl.textContent = '★ Perfect chronological order from 1820 to 1847! All 4 milestones gained mastery progress in your Keepsake Journal.';
      const now = Date.now();
      for (const m of sortedTarget) {
        const p = state.progress.stops[m.id];
        p.visited = true;
        p.mastery = Math.min(3, p.mastery + 1);
        p.nextReview = now + p.mastery * 12 * 3600 * 1000;
      }
      saveProgress();
      updateGlobalBadges();
      SFX.fanfare();
      playClip('audio/10_cheer.mp3', 'Wonderful work, young historian! You placed all four Restoration milestones in order!');
    } else {
      fbEl.classList.add('hint');
      fbEl.textContent = 'You placed ' + rightCount + ' of 4 in the right spot! Tap any red card to move it back and try swapping the earlier and later events.';
      SFX.wrong();
    }
    renderTimeline();
    fbEl.classList.remove('hidden');
  }

  function pickSmartClues(smartReview) {
    const now = Date.now();
    const scored = CLUES.map(clue => {
      const p = state.progress.stops[clue.milestoneId];
      let priority = 0;
      if (p.misses > 0) priority += 40 + p.misses * 10;
      if (p.mastery < 2) priority += (2 - p.mastery) * 20;
      if (p.nextReview <= now) priority += 15;
      if (!p.visited) priority += 10;
      priority += Math.random() * (smartReview ? 8 : 22);
      return { clue, priority };
    });
    scored.sort((a, b) => b.priority - a.priority);
    const chosen = [];
    const usedIds = new Set();
    for (const item of scored) {
      if (chosen.length >= 6) break;
      if (!usedIds.has(item.clue.milestoneId) || chosen.length >= 4) {
        chosen.push(item.clue);
        usedIds.add(item.clue.milestoneId);
      }
    }
    return shuffle(chosen);
  }

  function startConnectRound(smartReview) {
    state.connectQueue = pickSmartClues(smartReview);
    state.connectIndex = 0;
    state.connectScore = 0;
    state.connectAnswered = false;
    document.getElementById('connectStage').classList.remove('hidden');
    document.getElementById('connectSummary').classList.add('hidden');
    renderConnectQuestion();
  }

  function renderConnectQuestion() {
    const clue = state.connectQueue[state.connectIndex];
    state.connectCurrentClue = clue;
    state.connectAnswered = false;

    document.getElementById('connectProgress').textContent = 'Question ' + (state.connectIndex + 1) + ' of ' + state.connectQueue.length;
    document.getElementById('connectScore').textContent = 'Score: ' + state.connectScore;
    document.getElementById('clueKindBadge').textContent = clue.kind;
    document.getElementById('clueText').textContent = clue.text;

    const fb = document.getElementById('connectFeedback');
    fb.classList.add('hidden');
    document.getElementById('btnNextClue').classList.add('hidden');
    document.getElementById('btnHearClueStory').classList.add('hidden');

    const correctM = getMilestone(clue.milestoneId);
    const distractors = shuffle(MILESTONES.filter(m => m.id !== clue.milestoneId)).slice(0, 3);
    const options = shuffle([correctM, ...distractors]);

    const choicesEl = document.getElementById('connectChoices');
    choicesEl.innerHTML = '';
    for (const opt of options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.id = opt.id;
      btn.innerHTML = '<span class="choice-title">' + opt.title + '</span><span class="choice-sub">' + opt.yearLabel + ' · ' + opt.place + '</span>';
      btn.addEventListener('click', () => handleConnectAnswer(opt.id, btn));
      choicesEl.appendChild(btn);
    }
  }

  function handleConnectAnswer(pickedId, clickedBtn) {
    if (state.connectAnswered) return;
    state.connectAnswered = true;
    const clue = state.connectCurrentClue;
    const correctM = getMilestone(clue.milestoneId);
    const prog = state.progress.stops[correctM.id];
    const now = Date.now();

    const buttons = document.querySelectorAll('#connectChoices .choice-btn');
    buttons.forEach(b => {
      b.disabled = true;
      if (b.dataset.id === correctM.id) b.classList.add('correct');
    });

    const fb = document.getElementById('connectFeedback');
    fb.classList.remove('hidden', 'ok', 'hint');

    if (pickedId === correctM.id) {
      state.connectScore++;
      prog.visited = true;
      prog.mastery = Math.min(3, prog.mastery + 1);
      prog.misses = Math.max(0, prog.misses - 1);
      prog.nextReview = now + Math.pow(2, prog.mastery) * 6 * 3600 * 1000;
      fb.classList.add('ok');
      fb.textContent = '✓ Yes! That connects to ' + correctM.title + ' (' + correctM.yearLabel + '). ' + correctM.restored;
      SFX.correct();
    } else {
      clickedBtn.classList.add('wrong');
      prog.misses += 1;
      prog.nextReview = now;
      fb.classList.add('hint');
      fb.textContent = 'Good try! This belongs to ' + correctM.title + ' (' + correctM.yearLabel + ', ' + correctM.place + '). We’ll bring it back in Smart Review to help it stick.';
      SFX.wrong();
    }

    saveProgress();
    updateGlobalBadges();
    document.getElementById('connectScore').textContent = 'Score: ' + state.connectScore;
    document.getElementById('btnHearClueStory').classList.remove('hidden');
    const nextBtn = document.getElementById('btnNextClue');
    nextBtn.textContent = state.connectIndex + 1 >= state.connectQueue.length ? 'Finish Round →' : 'Next Clue →';
    nextBtn.classList.remove('hidden');
  }

  function finishConnectRound() {
    document.getElementById('connectStage').classList.add('hidden');
    document.getElementById('connectSummary').classList.remove('hidden');
    document.getElementById('summaryText').textContent =
      'You matched ' + state.connectScore + ' of ' + state.connectQueue.length + ' Restoration truths and historical clues! Your Keepsake Journal has updated your spaced-review schedule.';
    SFX.fanfare();
    playClip('audio/10_cheer.mp3', 'Wonderful work, young historian! You completed the Truth Connector round!');
  }

  function renderJournal() {
    const visited = countVisited();
    const mastered = countMastered();
    const pct = Math.round(((visited * 0.5 + mastered * 0.5) / MILESTONES.length) * 100);

    document.getElementById('journalStatText').textContent =
      visited + ' of 8 Visited · ' + mastered + ' of 8 Gold Mastered';
    document.getElementById('journalPct').textContent = pct + '%';
    document.getElementById('journalProgressFill').style.width = pct + '%';
    document.getElementById('journalProgressBar').setAttribute('aria-valuenow', String(pct));

    const grid = document.getElementById('passportGrid');
    grid.innerHTML = '';
    for (const m of MILESTONES) {
      const p = state.progress.stops[m.id];
      const isMastered = p.mastery >= 2;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'stamp-card' + (isMastered ? ' mastered' : p.visited ? ' visited' : '');
      const stateLabel = isMastered ? '★ Gold Mastered' : p.visited ? '✓ Visited Stamp' : 'Unexplored';
      card.innerHTML =
        '<span class="stamp-seal" aria-hidden="true">' + m.icon + '</span>' +
        '<span class="stamp-card-year">' + m.yearLabel + '</span>' +
        '<span class="stamp-card-title">' + m.title + '</span>' +
        '<span class="stamp-card-state">' + stateLabel + '</span>';
      card.addEventListener('click', () => {
        SFX.tap();
        setView('trail', { stopId: m.id });
      });
      grid.appendChild(card);
    }
  }

  function initAmbientCanvas() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.style.display = 'none';
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const motes = [];
    const COUNT = 26;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < COUNT; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.5 + Math.random() * 2.8,
        vx: -0.18 + Math.random() * 0.42,
        vy: -0.25 - Math.random() * 0.25,
        alpha: 0.14 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
      });
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of motes) {
        p.phase += 0.015;
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(252, 232, 162, ' + a.toFixed(3) + ')';
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function bindEvents() {
    document.querySelectorAll('.adventure-card').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.tap();
        setView(btn.dataset.go);
      });
    });
    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        SFX.tap();
        setView(tab.dataset.view);
      });
    });
    function toggleSound() {
      state.soundOn = !state.soundOn;
      if (!state.soundOn) stopNarration();
      else SFX.tap();
      updateGlobalBadges();
    }
    document.getElementById('soundToggleCover').addEventListener('click', toggleSound);
    document.getElementById('soundToggleTop').addEventListener('click', toggleSound);
    document.getElementById('btnWelcomeAudio').addEventListener('click', () => {
      SFX.tap();
      playClip('audio/00_welcome.mp3', 'Welcome to the Early Church History Trail! Journey across America from a quiet grove in New York to the shining mountains of Utah.');
    });
    document.getElementById('btnPlayStory').addEventListener('click', () => {
      const m = getMilestone(state.activeStopId);
      const label = document.getElementById('playStoryLabel');
      if (activeAudio) { stopNarration(); return; }
      SFX.tap();
      if (label) label.textContent = 'Playing… (Tap to Stop)';
      playClip(m.audio, m.narrative, () => {
        if (label) label.textContent = 'Listen to Story';
      });
    });
    document.getElementById('btnPrevStop').addEventListener('click', () => {
      const m = getMilestone(state.activeStopId);
      if (m.order > 1) { SFX.tap(); stopNarration(); renderTrail(MILESTONES[m.order - 2].id); }
    });
    document.getElementById('btnNextStop').addEventListener('click', () => {
      const m = getMilestone(state.activeStopId);
      if (m.order < MILESTONES.length) { SFX.tap(); stopNarration(); renderTrail(MILESTONES[m.order].id); }
    });
    document.getElementById('btnTimelineIntro').addEventListener('click', () => {
      SFX.tap();
      playClip('audio/09_timeline_intro.mp3', 'Put four Restoration milestones in order from eighteen twenty to eighteen forty-seven!');
    });
    document.getElementById('btnEraHintsOn').addEventListener('click', () => {
      SFX.tap();
      state.timelineNoDates = false;
      document.getElementById('btnEraHintsOn').classList.add('active');
      document.getElementById('btnNoDates').classList.remove('active');
      renderTimeline();
    });
    document.getElementById('btnNoDates').addEventListener('click', () => {
      SFX.tap();
      state.timelineNoDates = true;
      document.getElementById('btnNoDates').classList.add('active');
      document.getElementById('btnEraHintsOn').classList.remove('active');
      renderTimeline();
    });
    document.getElementById('btnCheckTimeline').addEventListener('click', checkTimeline);
    document.getElementById('btnResetTimeline').addEventListener('click', () => {
      SFX.tap();
      state.timelinePlaced = [null, null, null, null];
      state.timelineSelectedId = null;
      state.timelineChecked = false;
      renderTimeline();
    });
    document.getElementById('btnNewTimeline').addEventListener('click', () => {
      SFX.tap();
      startTimelineRound();
    });
    document.getElementById('btnReadClue').addEventListener('click', () => {
      SFX.tap();
      if (state.connectCurrentClue) speakFallback(state.connectCurrentClue.text);
    });
    document.getElementById('btnHearClueStory').addEventListener('click', () => {
      if (!state.connectCurrentClue) return;
      const m = getMilestone(state.connectCurrentClue.milestoneId);
      SFX.tap();
      playClip(m.audio, m.narrative);
    });
    document.getElementById('btnNextClue').addEventListener('click', () => {
      SFX.tap();
      stopNarration();
      state.connectIndex++;
      if (state.connectIndex >= state.connectQueue.length) finishConnectRound();
      else renderConnectQuestion();
    });
    document.getElementById('btnPlayConnectAgain').addEventListener('click', () => {
      SFX.tap();
      startConnectRound(true);
    });
    document.getElementById('btnGoJournalFromConnect').addEventListener('click', () => {
      SFX.tap();
      setView('journal');
    });
    document.getElementById('btnSmartReview').addEventListener('click', () => {
      SFX.tap();
      setView('connect', { smartReview: true });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    updateGlobalBadges();
    initAmbientCanvas();
  });
})();
