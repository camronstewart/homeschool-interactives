'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);

function onTap(el, fn) {
  if (!el) return;
  let sx = 0, sy = 0, id = null;
  el.addEventListener('pointerdown', e => { id = e.pointerId; sx = e.clientX; sy = e.clientY; });
  el.addEventListener('pointerup', e => {
    if (e.pointerId !== id) return;
    id = null;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) < 16) {
      unlockAudio();
      fn(e);
    }
  });
  el.addEventListener('pointercancel', () => { id = null; });
  el.addEventListener('click', e => {
    if (e.detail === 0) { unlockAudio(); fn(e); }
  });
}

document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());

/* ---------- Tactile Web Audio Sound Effects ---------- */
let AC = null, MASTER = null;
function ac() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    AC = new C();
    MASTER = AC.createGain();
    MASTER.gain.value = 0.78;
    MASTER.connect(AC.destination);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}

const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const AUDIO = typeof Audio !== 'undefined' ? new Audio() : null;
if (AUDIO) { AUDIO.preload = 'auto'; AUDIO.playsInline = true; }
let audioPlaying = false;

function unlockAudio() {
  if (AUDIO && !unlockAudio.el && !audioPlaying) {
    unlockAudio.el = true;
    try {
      AUDIO.muted = true;
      AUDIO.src = SILENT_WAV;
      const p = AUDIO.play();
      if (p && p.then) {
        p.then(() => {
          if (!audioPlaying) { AUDIO.pause(); AUDIO.currentTime = 0; }
          AUDIO.muted = false;
        }).catch(() => { AUDIO.muted = false; });
      }
    } catch (e) { AUDIO.muted = false; }
  }
  if (!unlockAudio.sp && 'speechSynthesis' in window) {
    unlockAudio.sp = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {}
  }
  const c = ac();
  if (c && !unlockAudio.done) {
    const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource();
    s.buffer = b; s.connect(MASTER); s.start(0);
    unlockAudio.done = true;
  }
}

function env(g, t, a, peak, dec, end = 0.0001) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(end, t + a + dec);
}

function tone({ t = 0, f = 440, f2 = null, dur = 0.35, type = 'sine', vol = 0.2, a = 0.01 } = {}) {
  const c = ac(); if (!c) return;
  const T = c.currentTime + t;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, T);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + dur);
  const g = c.createGain();
  env(g, T, a, vol, dur);
  o.connect(g); g.connect(MASTER);
  o.start(T); o.stop(T + a + dur + 0.06);
}

function softNoise({ t = 0, dur = 0.16, freq = 900, q = 1.4, vol = 0.06 } = {}) {
  const c = ac(); if (!c) return;
  const T = c.currentTime + t;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const flt = c.createBiquadFilter();
  flt.type = 'bandpass';
  flt.frequency.setValueAtTime(freq, T);
  flt.Q.value = q;
  const g = c.createGain();
  env(g, T, 0.015, vol, dur);
  src.connect(flt); flt.connect(g); g.connect(MASTER);
  src.start(T);
}

const SFX = {
  // Soft stone/parchment tap
  tap() {
    softNoise({ dur: 0.06, freq: 1100, q: 1.8, vol: 0.05 });
    tone({ f: 580, f2: 740, dur: 0.09, type: 'triangle', vol: 0.09 });
  },
  // Gentle sanctuary harp pluck
  chime() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      tone({ t: i * 0.065, f, dur: 0.65, type: 'sine', vol: 0.13, a: 0.008 });
      tone({ t: i * 0.065, f: f * 2, dur: 0.3, type: 'triangle', vol: 0.03, a: 0.008 });
    });
  },
  // Warm oil-lamp ignition whoosh + rising golden chord
  lamp(n = 0) {
    softNoise({ dur: 0.24, freq: 520, q: 0.9, vol: 0.075 });
    const base = [440, 493.88, 523.25, 587.33, 659.25, 783.99][n % 6];
    [base, base * 1.25, base * 1.5, base * 2].forEach((f, i) => {
      tone({ t: 0.04 + i * 0.055, f, dur: 1.45, type: 'sine', vol: 0.11, a: 0.02 });
    });
  },
  // Golden thread match chord
  match() {
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      tone({ t: i * 0.075, f, dur: 0.72, type: 'sine', vol: 0.12, a: 0.01 });
    });
  },
  // Gentle wooden bump for wrong pair
  oops() {
    tone({ f: 310, f2: 240, dur: 0.2, type: 'triangle', vol: 0.12 });
    tone({ t: 0.16, f: 250, f2: 196, dur: 0.26, type: 'triangle', vol: 0.1 });
  },
  // Luminous sanctuary completion arpeggio
  finish() {
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      tone({ t: i * 0.11, f, dur: 1.3, type: 'sine', vol: 0.11, a: 0.015 });
      tone({ t: i * 0.11, f: f * 2, dur: 0.55, type: 'triangle', vol: 0.025, a: 0.015 });
    });
  }
};

/* ---------- Read Aloud (33 Normalized ElevenLabs Clara MP3 Clips + Device Fallback) ---------- */
let VOICE = null;
function pickVoice() {
  const v = speechSynthesis.getVoices();
  VOICE = v.find(x => /Samantha|Karen|Moira|Daniel/.test(x.name) && /^en/.test(x.lang)) ||
    v.find(x => /^en[-_]US/i.test(x.lang) && /Google|Natural|Enhanced|Premium/i.test(x.name)) ||
    v.find(x => /^en[-_]US/i.test(x.lang)) ||
    v.find(x => /^en/i.test(x.lang)) || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

const AUDIO_EXACT = {
  "Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk.": "01_home_help",
  "Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk. Inside the manger, hidden symbols. At the Jerusalem temple, Simeon and Anna. Manger to temple connector. And light the temple courtyard.": "02_home_speak",
  "This is Bethlehem, the night Jesus was born. Tap the glowing numbered circles to find six hidden symbols, and hear what each one teaches us about Him.": "03_manger_help",
  "Look at the little town of Bethlehem. Bethlehem means House of Bread. Jesus said, I am the bread of life. Every week, when we take the sacrament, we remember Him with bread.": "04_manger_town",
  "This is the manger. A manger is a feeding trough, where animals eat their food. Baby Jesus was laid in a manger. The One who feeds and nourishes our souls came in the humblest place.": "05_manger_manger",
  "See the swaddling cloths. Mary wrapped baby Jesus snugly in soft linen cloths, with tender love and care. That was the sign the shepherds were told to look for. Later, His body was wrapped in clean linen. Jesus knows how to care for us, tenderly.": "06_manger_swaddle",
  "Here are the shepherds and their lambs. Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, Jesus, the Lamb of God.": "07_manger_lambs",
  "Look up at the bright star. A new star shone over Bethlehem on the night Jesus was born. Jesus said, I am the light of the world. His light shines in darkness, and the darkness cannot put it out.": "08_manger_star",
  "These jars hold frankincense and myrrh. Later, Wise Men brought gifts of gold, frankincense, and myrrh. Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to the Atonement of Jesus Christ.": "09_manger_gifts",
  "You found all six hidden symbols! The town, the manger, the cloths, the lambs, the star, and the gifts all point to Jesus Christ. He is the Bread of Life, the Lamb of God, and the Light of the World.": "10_manger_done",
  "Forty days after Jesus was born, Mary and Joseph brought Him to the temple in Jerusalem, with a humble offering of two turtledoves. Tap Simeon, who waited faithfully and held baby Jesus, and tap Anna, who shared the good news with everyone.": "11_temple_help",
  "Mary and Joseph brought baby Jesus to the temple in Jerusalem, to present Him to the Lord.": "12_temple_family",
  "Here are two turtledoves in a little basket. The law asked for an offering, and Mary and Joseph brought a pair of turtledoves, or two young pigeons. It was the humble offering of a family who could not bring a lamb.": "13_temple_doves",
  "This is Simeon. Simeon was a good man, and the Holy Ghost was upon him. The Spirit promised him that he would not die before he had seen the Lord’s Christ. He waited faithfully. Then the Spirit led him into the temple. He took baby Jesus in his arms and blessed God, saying that his eyes had seen the salvation of the Lord, a light to lighten the Gentiles, and the glory of thy people Israel.": "14_temple_simeon",
  "This is Anna. Anna was a prophetess who served God in the temple with fastings and prayers, night and day. She came in at that very moment and gave thanks to the Lord. Then she shared the good news, speaking of Jesus to everyone who was looking for redemption in Jerusalem.": "15_temple_anna",
  "Simeon and Anna both recognized the baby Jesus as the promised Savior, right there in the temple, the House of the Lord.": "16_temple_done",
  "Let’s connect the manger to the temple. Tap a symbol from the story of Jesus’ birth on the left. Then tap how we remember Him today on the right.": "17_connect_help",
  "Bethlehem means House of Bread. Today we remember Jesus, the Bread of Life, when we take the sacrament each week.": "18_connect_bread",
  "The lambs near Bethlehem were cared for by shepherds, and some were raised for temple offerings. Jesus is the Lamb of God, who gave Himself for us.": "19_connect_lamb",
  "Simeon and Anna rejoiced when they saw baby Jesus in the temple. Today our temples are Houses of the Lord, where we can feel close to Him and make sacred covenants.": "20_connect_temple",
  "The star led people to the newborn Jesus. Today we follow Jesus, the Light of the World, and His light helps us find the way.": "21_connect_star",
  "Baby Jesus was laid in a manger, a humble feeding trough. Today we remember that Jesus feeds our souls and cares for us, the way a good shepherd cares for his flock.": "22_connect_manger",
  "Frankincense was burned as incense in the temple, and the smoke rose up. Today our prayers can rise to Heavenly Father, in the name of Jesus Christ.": "23_connect_incense",
  "Those two don’t go together yet. Try again!": "24_connect_wrong",
  "You connected them all! The manger and the temple both teach us about Jesus Christ, and we remember Him every week and in His holy temples.": "25_connect_done",
  "The temple courtyard is waiting for light. Tap each golden oil lamp to light it, and listen. Each lamp tells how the baby born in Bethlehem is the Lord of the Temple, who loves you and knows you.": "26_lamps_help",
  "The baby born in Bethlehem is Jesus Christ, the Son of God.": "27_lamp_1",
  "He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.": "28_lamp_2",
  "Jesus knows your name, and He knows your heart.": "29_lamp_3",
  "He is the Light of the World. His light can shine in our home.": "30_lamp_4",
  "He is the Bread of Life. He nourishes our souls.": "31_lamp_5",
  "He is the Lamb of God. Because of Him, we can live with Heavenly Father again.": "32_lamp_6",
  "All six lamps are shining. The baby in the manger is the Lord of the Temple. He loves you, and He knows you. Merry Christmas!": "33_lamps_done"
};

function resolveAudioClips(text) {
  const raw = typeof text === 'function' ? text() : text;
  const t = (typeof raw === 'string' ? raw : String(raw || '')).replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (AUDIO_EXACT[t]) return [AUDIO_EXACT[t]];
  for (let i = t.indexOf(' '); i !== -1; i = t.indexOf(' ', i + 1)) {
    const a = AUDIO_EXACT[t.slice(0, i)], b = AUDIO_EXACT[t.slice(i + 1)];
    if (a && b) return [a, b];
  }
  return null;
}

let speakBtn = null, speakText = '', speakSeqId = 0;

function stopSpeak() {
  speakSeqId++;
  if (AUDIO) {
    AUDIO.onended = null;
    AUDIO.onerror = null;
    try { AUDIO.pause(); AUDIO.currentTime = 0; } catch (e) {}
  }
  audioPlaying = false;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (speakBtn) { speakBtn.classList.remove('speaking'); speakBtn = null; }
  speakText = '';
}

function speakDevice(text, btn, opts = {}) {
  if (!('speechSynthesis' in window) || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  if (VOICE) u.voice = VOICE;
  u.rate = opts.rate || 0.9;
  u.pitch = opts.pitch || 1.05;
  if (btn) {
    btn.classList.add('speaking');
    speakBtn = btn;
    u.onend = u.onerror = () => {
      btn.classList.remove('speaking');
      if (speakBtn === btn) speakBtn = null;
    };
  }
  speechSynthesis.speak(u);
}

function speak(text, btn, opts = {}) {
  if (typeof text === 'function') text = text();
  if (!text) return;
  const wasSpeaking = audioPlaying || ('speechSynthesis' in window && speechSynthesis.speaking);
  if (btn && btn === speakBtn && text === speakText && wasSpeaking) { stopSpeak(); return; }
  stopSpeak();
  speakText = text;
  const clips = AUDIO ? resolveAudioClips(text) : null;
  if (!clips) { speakDevice(text, btn, opts); return; }
  const myId = ++speakSeqId;
  if (btn) { btn.classList.add('speaking'); speakBtn = btn; }
  let idx = 0;
  const playNext = () => {
    if (myId !== speakSeqId) return;
    if (idx >= clips.length) {
      audioPlaying = false;
      if (btn) btn.classList.remove('speaking');
      if (speakBtn === btn) speakBtn = null;
      return;
    }
    const name = clips[idx++];
    audioPlaying = true;
    AUDIO.src = 'audio/' + name + '.mp3';
    AUDIO.onended = () => playNext();
    AUDIO.onerror = () => {
      if (myId !== speakSeqId) return;
      audioPlaying = false;
      if (btn) btn.classList.remove('speaking');
      if (speakBtn === btn) speakBtn = null;
      speakDevice(text, btn, opts);
    };
    const p = AUDIO.play();
    if (p && p.catch) {
      p.catch(() => {
        if (myId !== speakSeqId) return;
        audioPlaying = false;
        if (btn) btn.classList.remove('speaking');
        if (speakBtn === btn) speakBtn = null;
      });
    }
  };
  playNext();
}

function speakBtnHTML(lbl = 'Read aloud') {
  return `<button class="mini-speak" aria-label="${lbl}"><svg><use href="#i-speak"/></svg></button>`;
}

/* ---------- Ambient Golden Motes & Twinkling Starlight Canvas ---------- */
(function initAmbient() {
  const cv = $('#ambientCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, motes = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = W < 680 ? 28 : 48;
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: rnd(1.0, 2.8),
      vy: -rnd(0.08, 0.28),
      vx: rnd(-0.1, 0.1),
      a: rnd(0.18, 0.65),
      phase: rnd(0, Math.PI * 2),
      spd: rnd(0.012, 0.03)
    }));
  }
  resize();
  window.addEventListener('resize', resize);
  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      m.y += m.vy;
      m.x += m.vx + Math.sin(m.phase) * 0.12;
      m.phase += m.spd;
      if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
      if (m.x < -10) m.x = W + 10;
      if (m.x > W + 10) m.x = -10;
      const alpha = m.a * (0.55 + 0.45 * Math.sin(m.phase));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.2);
      g.addColorStop(0, `rgba(255, 238, 178, ${alpha})`);
      g.addColorStop(0.5, `rgba(248, 206, 108, ${alpha * 0.45})`);
      g.addColorStop(1, 'rgba(248, 206, 108, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

/* ---------- Golden Sparkle Burst Celebration ---------- */
let sparkleList = [];
const spCv = $('#sparkleCanvas');
const spCtx = spCv ? spCv.getContext('2d') : null;
let spRunning = false;

function resizeSparkle() {
  if (!spCv || !spCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  spCv.width = window.innerWidth * dpr;
  spCv.height = window.innerHeight * dpr;
  spCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeSparkle();
window.addEventListener('resize', resizeSparkle);

function sparkles(n = 42, originX = window.innerWidth * 0.5, originY = window.innerHeight * 0.45) {
  if (!spCtx) return;
  const colors = ['#fff5cc', '#f8d47c', '#e6ad3e', '#ffd98e', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const ang = rnd(0, Math.PI * 2);
    const spd = rnd(1.8, 7.2);
    sparkleList.push({
      x: originX + rnd(-50, 50),
      y: originY + rnd(-30, 30),
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - rnd(1.2, 3.2),
      r: rnd(2.2, 5.2),
      life: 1,
      dec: rnd(0.012, 0.024),
      col: colors[i % colors.length]
    });
  }
  if (!spRunning) {
    spRunning = true;
    requestAnimationFrame(tickSparkles);
  }
}

function tickSparkles() {
  spCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  sparkleList = sparkleList.filter(p => p.life > 0);
  for (const p of sparkleList) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.09;
    p.vx *= 0.985;
    p.life -= p.dec;
    spCtx.globalAlpha = Math.max(0, p.life);
    spCtx.fillStyle = p.col;
    spCtx.beginPath();
    spCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    spCtx.fill();
  }
  spCtx.globalAlpha = 1;
  if (sparkleList.length > 0) requestAnimationFrame(tickSparkles);
  else spRunning = false;
}

/* ---------- Navigation & Cover Progress ---------- */
const VIEWS = {
  home: {
    t: 'Symbols of the Temple & the Manger',
    ico: 'i-star',
    help: 'Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk.'
  }
};
function registerView(k, cfg) { VIEWS[k] = cfg; }

let CUR = 'home';
let lastGo = 0;

function updateHomeProgress() {
  if (typeof MG !== 'undefined') {
    const n = MG.found.size, el = $('#progManger');
    if (el) { el.textContent = `${n} / 6`; el.classList.toggle('done', n === 6); }
  }
  if (typeof TP !== 'undefined') {
    const n = TP.found.size, el = $('#progTemple');
    if (el) { el.textContent = `${n} / 4`; el.classList.toggle('done', n === 4); }
  }
  if (typeof CN !== 'undefined') {
    const n = CN.matched.size, el = $('#progConnect');
    if (el) { el.textContent = `${n} / 6`; el.classList.toggle('done', n === 6); }
  }
  if (typeof LP !== 'undefined') {
    const n = LP.lit.filter(Boolean).length, el = $('#progLamps');
    if (el) { el.textContent = `${n} / 6`; el.classList.toggle('done', n === 6); }
  }
}

function setExtra(txt) {
  const el = $('#tbExtra');
  if (el) el.textContent = txt || '';
}

function go(k) {
  lastGo = Date.now();
  stopSpeak();
  if (VIEWS[CUR] && VIEWS[CUR].leave) VIEWS[CUR].leave();
  CUR = k;
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + k));
  const tb = $('#topbar');
  if (tb) tb.classList.toggle('hidden', k === 'home');
  const v = VIEWS[k] || VIEWS.home;
  $('#tbTitle').textContent = v.t;
  $('#tbIco').innerHTML = `<use href="#${v.ico}"/>`;
  setExtra('');
  if (k === 'home') updateHomeProgress();
  if (v.enter) v.enter();
}

onTap($('#homeBtn'), () => { SFX.tap(); go('home'); });
onTap($('#helpBtn'), () => {
  const v = VIEWS[CUR];
  if (v && v.help) speak(v.help, $('#helpBtn'));
});
onTap($('#homeSpeak'), () => {
  speak(VIEWS.home.help + ' Inside the manger, hidden symbols. At the Jerusalem temple, Simeon and Anna. Manger to temple connector. And light the temple courtyard.', $('#homeSpeak'));
});

$$('.tile').forEach(t => onTap(t, () => { SFX.tap(); go(t.dataset.go); }));

/* ---------- Modal (About) ---------- */
function openModal(html) {
  $('#modalCard').innerHTML = `<button class="modal-close" aria-label="Close"><svg><use href="#i-close"/></svg></button>` + html;
  $('#modal').classList.add('on');
  $('#modal').setAttribute('aria-hidden', 'false');
  onTap($('.modal-close', $('#modalCard')), closeModal);
}
function closeModal() {
  $('#modal').classList.remove('on');
  $('#modal').setAttribute('aria-hidden', 'true');
}
$('#modal').addEventListener('pointerdown', e => { if (e.target === $('#modal')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

onTap($('#creditsBtn'), () => {
  SFX.tap();
  openModal(`
    <h3>Symbols of the Temple &amp; the Manger</h3>
    <p>An illustrated Christmas storybook interactive created for <b>Stewart Homeschooling Resources</b>, exploring Luke 2 and the quiet covenant symbols connecting Bethlehem’s manger to the Jerusalem Temple.</p>
    <p>Tap any glowing medallion, story thread, or golden oil lamp to listen along with narrated voiceover and gentle sanctuary sounds.</p>
  `);
});

document.addEventListener('click', e => {
  if (Date.now() - lastGo < 450 && e.detail !== 0) {
    const a = e.target.closest('a');
    if (a) e.preventDefault();
  }
}, true);
