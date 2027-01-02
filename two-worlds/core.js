'use strict';
/* Two Worlds, One Night (v2) — Core audio, tactile Web Audio SFX, starlight canvas, views & modal */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);

function onTap(el, fn) {
  if (!el) return;
  let sx = 0, sy = 0, pid = null;
  el.addEventListener('pointerdown', e => {
    pid = e.pointerId;
    sx = e.clientX;
    sy = e.clientY;
  });
  el.addEventListener('pointerup', e => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) < 16) {
      unlockAudio();
      fn(e);
    }
  });
  el.addEventListener('pointercancel', () => { pid = null; });
  el.addEventListener('click', e => {
    if (e.detail === 0) {
      unlockAudio();
      fn(e);
    }
  });
}

/* ==================== TACTILE WEB AUDIO SFX ==================== */
let AC = null, MASTER = null;
function ac() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    AC = new C();
    MASTER = AC.createGain();
    MASTER.gain.value = 0.72;
    MASTER.connect(AC.destination);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}

const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const AUDIO = typeof Audio !== 'undefined' ? new Audio() : null;
if (AUDIO) {
  AUDIO.preload = 'auto';
  AUDIO.playsInline = true;
}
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
    } catch (_) { AUDIO.muted = false; }
  }
  const c = ac();
  if (c && !unlockAudio.done) {
    const b = c.createBuffer(1, 1, 22050);
    const s = c.createBufferSource();
    s.buffer = b;
    s.connect(MASTER);
    s.start(0);
    unlockAudio.done = true;
  }
}

function env(g, t, a, peak, dec, end = 0.0001) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(end, t + a + dec);
}

function tone({ t = 0, f = 440, f2 = null, dur = 0.3, type = 'sine', vol = 0.22, a = 0.008 } = {}) {
  const c = ac();
  if (!c) return;
  const T = c.currentTime + t;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, T);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + dur);
  const g = c.createGain();
  env(g, T, a, vol, dur);
  o.connect(g);
  g.connect(MASTER);
  o.start(T);
  o.stop(T + a + dur + 0.05);
}

function bell({ t = 0, f = 880, dur = 1.5, vol = 0.13 } = {}) {
  const c = ac();
  if (!c) return;
  const T = c.currentTime + t;
  const car = c.createOscillator();
  const mod = c.createOscillator();
  const mg = c.createGain();
  const g = c.createGain();
  car.frequency.value = f;
  mod.frequency.value = f * 3.0;
  mg.gain.setValueAtTime(f * 1.1, T);
  mg.gain.exponentialRampToValueAtTime(1, T + dur);
  mod.connect(mg);
  mg.connect(car.frequency);
  car.connect(g);
  g.connect(MASTER);
  env(g, T, 0.004, vol, dur);
  car.start(T);
  mod.start(T);
  car.stop(T + dur + 0.08);
  mod.stop(T + dur + 0.08);
}

const SFX = {
  tap() {
    tone({ f: 520, f2: 720, dur: 0.075, type: 'triangle', vol: 0.1 });
  },
  woodChime() {
    tone({ f: 440, dur: 0.16, type: 'sine', vol: 0.12, a: 0.003 });
    tone({ f: 880, dur: 0.09, type: 'triangle', vol: 0.05, a: 0.002 });
  },
  pageTurn() {
    const c = ac();
    if (!c) return;
    const len = Math.floor(c.sampleRate * 0.16);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1100, c.currentTime);
    flt.frequency.exponentialRampToValueAtTime(2400, c.currentTime + 0.15);
    flt.Q.value = 1.4;
    const g = c.createGain();
    env(g, c.currentTime, 0.02, 0.07, 0.14);
    src.connect(flt);
    flt.connect(g);
    g.connect(MASTER);
    src.start();
  },
  harp() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      tone({ t: i * 0.065, f, dur: 0.9, type: 'sine', vol: 0.12, a: 0.004 });
      tone({ t: i * 0.065, f: f * 2, dur: 0.35, type: 'sine', vol: 0.035, a: 0.003 });
    });
  },
  oops() {
    tone({ f: 310, f2: 240, dur: 0.2, type: 'triangle', vol: 0.13 });
    tone({ t: 0.15, f: 245, f2: 195, dur: 0.24, type: 'triangle', vol: 0.11 });
  },
  star(k = 0) {
    const notes = [659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
    const f = notes[k % notes.length];
    bell({ f, dur: 1.6, vol: 0.12 });
    tone({ t: 0.04, f: f * 2, dur: 0.35, vol: 0.03 });
  },
  joy() {
    SFX.harp();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      bell({ t: 0.28 + i * 0.11, f, dur: 2.2, vol: 0.09 });
    });
  }
};

/* ==================== ELEVENLABS CLARA AUDIO MAP (ALL 41 NORMALIZED CLIPS) ==================== */
const AUDIO_EXACT = {
  "Welcome to Two Worlds, One Night! On the night Jesus was born in Bethlehem, the sky stayed bright all night long in the land of Zarahemla, far across the sea. Tap a picture to begin. Tap the speaker any time to hear me talk.": "01_home_help",
  "Welcome to Two Worlds, One Night! On the night Jesus was born in Bethlehem, the sky stayed bright all night long in the land of Zarahemla, far across the sea. Tap a picture to begin. Tap the speaker any time to hear me talk. Two Night Skies. Samuel's Five Signs. Who Heard the Good News?. One Savior for the Whole World.": "02_home_speak",
  "Here are two skies at the very same time. On the left is Bethlehem, where Jesus was born. On the right is Zarahemla, far across the sea. Slide the sun, or press play, to watch the day turn into night. In Bethlehem the sky grows dark, but in Zarahemla the night stays bright! Tap a sky to hear its story.": "03_sky_help",
  "Bethlehem. It is afternoon in Bethlehem, the little town where King David was born long ago.": "04_sky_day_beth",
  "Zarahemla. Five years ago, the prophet Samuel the Lamanite stood on the wall of Zarahemla. He promised that in five years, Jesus Christ would come into the world, and he told the signs to watch for.": "05_sky_day_zar",
  "Bethlehem. The sun begins to go down over the hills of Judea. Shepherds are out in the fields, watching their flocks.": "06_sky_set_beth",
  "Zarahemla. The sun begins to go down over Zarahemla. The believers are watching the sky. Will Samuel’s words come true?": "07_sky_set_zar",
  "Bethlehem. Night comes to Bethlehem. The shepherds keep watch over their flock by night, just as Luke tells us.": "08_sky_night_beth",
  "Zarahemla. In Zarahemla, the believers are praying. Some people said that if the sign did not come, the believers would be put to death. Still, they kept watching and praying.": "09_sky_night_zar",
  "Bethlehem. Look! The angel of the Lord came upon the shepherds, and the glory of the Lord shone round about them, and they were sore afraid. The angel said, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.": "10_sky_angel_beth",
  "Zarahemla. Nephi, the son of Nephi, went out and bowed down and prayed mightily for his people. And the voice of the Lord came to him: Lift up your head and be of good cheer; for behold, the time is at hand, and on this night shall the sign be given, and on the morrow come I into the world.": "11_sky_angel_zar",
  "Bethlehem. Suddenly there was with the angel a multitude of the heavenly host, praising God and saying, Glory to God in the highest, and on earth peace, good will toward men.": "12_sky_sign_beth",
  "Zarahemla. At the going down of the sun, there was no darkness! The night was as light as if it were midday. Slide back and forth and watch: the sun goes down, but the sky stays bright.": "13_sky_sign_zar",
  "Bethlehem. The shepherds said, Let us now go even unto Bethlehem. They came with haste and found Mary and Joseph, and the babe lying in a manger.": "14_sky_star_beth",
  "Zarahemla. And behold, a new star appeared, just as the prophets had said. It was a day and a night and a day, as if it were one day. Jesus was coming into the world!": "15_sky_star_zar",
  "Samuel the Lamanite stood on the wall and told the people what signs would come when Jesus was born. Tap a sign Samuel prophesied on the left. Then tap the card on the right that shows what happened in Zarahemla. Find all five!": "16_signs_help",
  "First tap one of Samuel’s signs on the left. Then find what happened.": "17_signs_tap_left_first",
  "Samuel said: There shall be no darkness. Now find what happened in Zarahemla!": "18_signs_prompt_night",
  "Samuel said there would be no darkness in the night before Jesus came. And it happened! When the sun went down in Zarahemla, there was no darkness. The night was as light as midday.": "19_signs_match_night",
  "Not that one. Listen again: Samuel said, There shall be no darkness. Try another card.": "20_signs_wrong_night",
  "Samuel said: A day and a night and a day. Now find what happened in Zarahemla!": "21_signs_prompt_days",
  "Samuel said there would be a day and a night and a day, as if it were one day. And it happened! The people saw the sun rise and set, but the night was never dark.": "22_signs_match_days",
  "Not that one. Listen again: Samuel said, A day and a night and a day. Try another card.": "23_signs_wrong_days",
  "Samuel said: A new star shall arise. Now find what happened in Zarahemla!": "24_signs_prompt_star",
  "Samuel said a new star would arise, one that no one had ever seen before. And it happened! A new star appeared, according to the word.": "25_signs_match_star",
  "Not that one. Listen again: Samuel said, A new star shall arise. Try another card.": "26_signs_wrong_star",
  "Samuel said: Great lights in heaven. Now find what happened in Zarahemla!": "27_signs_prompt_lights",
  "Samuel said there would be great lights in heaven. And it happened! The heavens were filled with light, and the people were astonished.": "28_signs_match_lights",
  "Not that one. Listen again: Samuel said, Great lights in heaven. Try another card.": "29_signs_wrong_lights",
  "Samuel said: The Son of God cometh. Now find what happened in Zarahemla!": "30_signs_prompt_born",
  "Samuel promised that in five years, the Son of God would come. And it happened! The Lord told Nephi, On the morrow come I into the world. Every word of the prophets came true.": "31_signs_match_born",
  "Not that one. Listen again: Samuel said, The Son of God cometh. Try another card.": "32_signs_wrong_born",
  "You found all five signs! Every word Samuel prophesied came true. Heavenly Father keeps His promises, and Jesus Christ came into the world just as the prophets said.": "33_signs_all_done",
  "People in Bethlehem and people in Zarahemla heard the good news that Jesus was born. Tap a person to meet them and hear their story. Then talk together about the question.": "34_heard_help",
  "Mary & Joseph. Mary and Joseph traveled from Nazareth to Bethlehem, the city of David. There was no room for them in the inn, so Mary laid her newborn baby, Jesus, in a manger. Mary kept all these things and pondered them in her heart. Mary pondered the good news in her heart. What is something about Jesus that you like to think about?": "35_heard_mary",
  "The Shepherds. The shepherds were keeping watch over their flocks by night when the angel came. They were afraid, but the angel said, Fear not! Then the heavenly host sang, Glory to God in the highest. The shepherds hurried to Bethlehem, found the baby Jesus, and told everyone the good news. Then they went back, glorifying and praising God. The shepherds told everyone what they had heard. Who could you tell about Jesus?": "36_heard_shepherd",
  "Nephi, Son of Nephi. Nephi was sad because of the wickedness of the people. On the day the believers were to be put to death if the sign did not come, he went out, bowed down on the earth, and prayed mightily for his people. Then he heard the voice of the Lord: Lift up your head and be of good cheer! On the morrow come I into the world. The Lord told Nephi to be of good cheer. When has praying helped you feel better?": "37_heard_nephi",
  "The Believers. The believers in Zarahemla watched steadfastly for the signs Samuel had promised. When the sun went down and there was no darkness, they knew the Son of God would soon appear. They fell down and worshiped, and there was great joy. Many people who had not believed began to believe too. The believers watched and waited with faith. How can you get ready for Jesus this Christmas?": "38_heard_believers",
  "Samuel the Lamanite. Five years before that night, Samuel the Lamanite climbed up on the city wall. He bravely told the people that in five years the Son of God would come, and he told them the signs to watch for: no darkness at night, a new star, and great lights in heaven. The believers remembered Samuel’s words. Samuel was brave and told the truth. When can you be brave and do what is right?": "39_heard_samuel",
  "Tap the stars to light up the sky over Bethlehem and over Zarahemla. Jesus Christ came for every child of God, everywhere in the world.": "40_world_intro",
  "The angel said, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. And the Lord told Nephi, On the morrow come I into the world, to show unto the world that I will fulfill all that which I have caused to be spoken by the mouth of my holy prophets. Two worlds, one night, one Savior. Jesus Christ came for every child of God, everywhere. Merry Christmas!": "41_world_end"
};

function resolveAudioClips(text) {
  const raw = typeof text === 'function' ? text() : text;
  const t = (typeof raw === 'string' ? raw : String(raw || '')).replace(/\s+/g, ' ').trim();
  if (!t) return null;
  if (AUDIO_EXACT[t]) return [AUDIO_EXACT[t]];
  for (let i = t.indexOf(' '); i !== -1; i = t.indexOf(' ', i + 1)) {
    const a = AUDIO_EXACT[t.slice(0, i)];
    const b = AUDIO_EXACT[t.slice(i + 1)];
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
    try { AUDIO.pause(); AUDIO.currentTime = 0; } catch (_) {}
  }
  audioPlaying = false;
  if (window.SHRSpeech) SHRSpeech.stop();
  else if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (_) {} }
  if (speakBtn) {
    speakBtn.classList.remove('speaking');
    speakBtn = null;
  }
  speakText = '';
}

function speakDevice(text, btn) {
  if (!('speechSynthesis' in window) || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92;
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

function speak(text,btn,opts={}){
  if(typeof text==='function')text=text();
  if(!text)return;
  const clean=String(text).replace(/\s+/g,' ').trim();
  const wasSpeaking=audioPlaying||(window.SHRSpeech&&SHRSpeech.isSpeaking());
  if(btn&&btn===speakBtn&&clean===speakText&&wasSpeaking){stopSpeak();return}
  stopSpeak();
  speakText=clean;
  text=clean;
  let clips=AUDIO?resolveAudioClips(clean):null;
  if((!clips||!clips.length)&&(window.SHR_CLIPS||{})[clean]) clips=[window.SHR_CLIPS[clean]];
  if(!clips||!clips.length){
    if(window.SHRSpeech&&SHRSpeech.supported){
      if(btn){btn.classList.add('speaking');speakBtn=btn}
      SHRSpeech.speak(clean,{onend:function(){if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}});
    }
    return;
  }

  const myId=++speakSeqId;
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const finish=()=>{if(myId!==speakSeqId)return;audioPlaying=false;if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const list=(clips||[]).map(c=>String(c).indexOf('audio/')===0?c:('audio/'+c+'.mp3'));
  let idx=0;
  const playNext=()=>{
    if(myId!==speakSeqId)return;
    if(idx>=list.length){finish();return}
    audioPlaying=true;
    const src=list[idx++];
    if(window.SHRSpeech&&SHRSpeech.play){
      SHRSpeech.play(src,{text:text,onend:playNext,onerror:finish});
    }else finish();
  };
  playNext();
}

function speakBtnHTML(cls = 'mini-speak') {
  return `<button class="${cls}" type="button" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`;
}

/* ==================== VIEWS & NAVIGATION ==================== */
const VIEWS = {
  home: {
    t: 'Two Worlds, One Night',
    ico: 'i-star8',
    help: 'Welcome to Two Worlds, One Night! On the night Jesus was born in Bethlehem, the sky stayed bright all night long in the land of Zarahemla, far across the sea. Tap a picture to begin. Tap the speaker any time to hear me talk.'
  }
};
let CUR = 'home';

function registerView(k, spec) {
  VIEWS[k] = spec;
}

function go(k) {
  if (!VIEWS[k]) return;
  closeModal();
  stopSpeak();
  if (CUR !== k) SFX.pageTurn();
  if (VIEWS[CUR] && VIEWS[CUR].leave) VIEWS[CUR].leave();
  $$('.view').forEach(v => v.classList.remove('active'));
  CUR = k;
  const el = $('#v-' + k);
  if (el) el.classList.add('active');
  const tb = $('#topbar');
  tb.classList.toggle('hidden', k === 'home');
  $('#tbTitle').textContent = VIEWS[k].t;
  $('#tbIco').innerHTML = `<use href="#${VIEWS[k].ico}"/>`;
  $('#tbExtra').innerHTML = '';
  if (VIEWS[k].enter) VIEWS[k].enter();
}

onTap($('#tbHome'), () => go('home'));
onTap($('#tbSpeak'), () => {
  const v = VIEWS[CUR];
  if (v && v.help) speak(v.help, $('#tbSpeak'));
});

/* ==================== MODAL ==================== */
function openModal(html) {
  const bd = $('#modalBackdrop');
  const sh = $('#modalSheet');
  sh.innerHTML = html;
  bd.classList.remove('hidden');
  bd.setAttribute('aria-hidden', 'false');
  const closeBtn = sh.querySelector('.modal-close');
  if (closeBtn) onTap(closeBtn, () => { SFX.tap(); closeModal(); });
}

function closeModal() {
  const bd = $('#modalBackdrop');
  if (bd.classList.contains('hidden')) return;
  stopSpeak();
  bd.classList.add('hidden');
  bd.setAttribute('aria-hidden', 'true');
  $('#modalSheet').innerHTML = '';
}

$('#modalBackdrop').addEventListener('pointerdown', e => {
  if (e.target === $('#modalBackdrop')) {
    SFX.tap();
    closeModal();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ==================== AMBIENT STARLIGHT CANVAS ==================== */
(function initStarlight() {
  const canvas = $('#starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, stars = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const count = Math.min(72, Math.max(30, Math.floor((W * H) / 22000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.78,
      r: rnd(0.8, 2.2),
      a: rnd(0.25, 0.9),
      sp: rnd(0.008, 0.025),
      ph: rnd(0, Math.PI * 2),
      dx: rnd(-0.08, 0.08),
      dy: rnd(-0.14, -0.03),
      gold: Math.random() > 0.35
    }));
  }

  function frame(ts) {
    ctx.clearRect(0, 0, W, H);
    const t = ts * 0.001;
    for (const s of stars) {
      if (!reduced) {
        s.x += s.dx;
        s.y += s.dy;
        if (s.y < -6) { s.y = H * 0.78; s.x = Math.random() * W; }
        if (s.x < -6) s.x = W + 4;
        if (s.x > W + 6) s.x = -4;
      }
      const tw = reduced ? s.a : s.a * (0.52 + 0.48 * Math.sin(t * 2.2 + s.ph));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(255, 232, 162, ${tw.toFixed(3)})`
        : `rgba(235, 244, 255, ${tw.toFixed(3)})`;
      ctx.fill();
    }
    if (!reduced) requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(frame);
})();

/* ==================== GOLDEN STARDUST CELEBRATION ==================== */
function confetti(n = 64) {
  const c = $('#confettiCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  const colors = ['#fff5cc', '#f8d47c', '#e4b457', '#ffe299', '#d8e8ff'];
  const ps = Array.from({ length: n }, () => ({
    x: rnd(c.width * 0.12, c.width * 0.88),
    y: rnd(-40, c.height * 0.25),
    vx: rnd(-1.4, 1.4),
    vy: rnd(1.5, 4.2),
    r: rnd(2.2, 5.2),
    a: 1,
    col: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    frames++;
    let alive = false;
    for (const p of ps) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.03;
      p.a = Math.max(0, 1 - frames / 115);
      if (p.a > 0.02 && p.y < c.height + 20) alive = true;
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.col;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (alive && frames < 120) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, c.width, c.height);
  }
  requestAnimationFrame(tick);
}
