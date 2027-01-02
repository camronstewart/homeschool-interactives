'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);

function onTap(el, fn) {
  if (!el) return;
  let sx = 0, sy = 0, id = null;
  el.addEventListener('pointerdown', e => { id = e.pointerId; sx = e.clientX; sy = e.clientY; });
  el.addEventListener('pointerup', e => {
    if (e.pointerId !== id) return;
    id = null;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) < 16) { unlockAudio(); fn(e); }
  });
  el.addEventListener('pointercancel', () => { id = null; });
  el.addEventListener('click', e => { if (e.detail === 0) { unlockAudio(); fn(e); } });
}
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());

let AC = null, MASTER = null, MUTED = false, EASY = false;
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
function unlockAudio() {
  if (!unlockAudio.sp && 'speechSynthesis' in window) {
    unlockAudio.sp = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {}
  }
  const c = ac();
  if (c && !unlockAudio.done) {
    const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource();
    s.buffer = b; s.connect(MASTER); s.start(0); unlockAudio.done = true;
  }
}
let NOISE = null;
function noiseBuf() {
  const c = ac();
  if (!NOISE) {
    NOISE = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = NOISE.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return NOISE;
}
function env(g, t, a, peak, dec) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
}
function noise({ t = 0, dur = .4, type = 'lowpass', f = 1200, f2 = null, q = 1, vol = .5, a = .01 } = {}) {
  const c = ac(); if (!c || MUTED) return;
  const T = c.currentTime + t, s = c.createBufferSource();
  s.buffer = noiseBuf(); s.loop = true;
  const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, T);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, T + dur);
  fl.Q.value = q;
  const g = c.createGain(); env(g, T, a, vol, dur);
  s.connect(fl); fl.connect(g); g.connect(MASTER); s.start(T, Math.random()); s.stop(T + a + dur + .05);
}
function tone({ t = 0, f = 440, f2 = null, dur = .3, type = 'sine', vol = .3, a = .01 } = {}) {
  const c = ac(); if (!c || MUTED) return;
  const T = c.currentTime + t, o = c.createOscillator();
  o.type = type; o.frequency.setValueAtTime(f, T);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + dur);
  const g = c.createGain(); env(g, T, a, vol, dur);
  o.connect(g); g.connect(MASTER); o.start(T); o.stop(T + a + dur + .05);
}
const SFX = {
  tap() { tone({ f: 660, f2: 880, dur: .08, type: 'triangle', vol: .12 }); },
  chime() { [784, 988, 1175, 1568].forEach((f, i) => tone({ t: i * .08, f, dur: .5, vol: .16 })); },
  oops() { tone({ f: 330, f2: 250, dur: .22, type: 'triangle', vol: .18 }); },
  lantern() { tone({ f: 880, dur: .18, vol: .12 }); tone({ t: .08, f: 1320, dur: .22, vol: .08 }); },
  oar() { noise({ dur: .28, f: 900, f2: 300, vol: .28 }); },
  hoof() { tone({ f: 140, f2: 80, dur: .09, type: 'triangle', vol: .22 }); noise({ dur: .07, type: 'bandpass', f: 700, q: 2, vol: .18, a: .002 }); },
  gallop() { for (let i = 0; i < 8; i++) setTimeout(() => SFX.hoof(), i * 140); },
  wind() { noise({ dur: 1.4, type: 'bandpass', f: 400, f2: 900, q: 1.2, vol: .22, a: .4 }); },
  sail() { noise({ dur: 1.1, type: 'bandpass', f: 500, f2: 1400, q: 1, vol: .24, a: .3 }); }
};

let VOICE = null;
function voiceScore(v) {
  const name = v.name || '', lang = v.lang || '';
  let s = 0;
  if (/^en[-_]US/i.test(lang)) s += 50;
  else if (/^en/i.test(lang)) s += 20;
  if (/enhanced|premium|natural|neural|siri/i.test(name)) s += 40;
  if (/samantha|ava|allison|nicky|google us english|siri/i.test(name)) s += 25;
  if (v.localService) s += 5;
  return s;
}
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const list = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang || ''));
  VOICE = list.sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

let speakBtn = null, lastSay = '';
function stopSpeak() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (speakBtn) { speakBtn.classList.remove('speaking'); speakBtn = null; }
}
function speak(text, btn) {
  lastSay = text || lastSay;
  if (!text) return;
  if (MUTED) { toast('Sound is muted. The words are on the screen.'); return; }
  if (!('speechSynthesis' in window)) { toast(text); return; }
  if (btn && btn === speakBtn && speechSynthesis.speaking) { stopSpeak(); return; }
  stopSpeak();
  const u = new SpeechSynthesisUtterance(text);
  if (VOICE) u.voice = VOICE;
  u.rate = EASY ? 0.86 : 0.92;
  u.pitch = 1.02;
  if (btn) {
    btn.classList.add('speaking'); speakBtn = btn;
    u.onend = u.onerror = () => { btn.classList.remove('speaking'); if (speakBtn === btn) speakBtn = null; };
  }
  speechSynthesis.speak(u);
}
function speakBtnHTML() { return `<button class="mini-speak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`; }

function setMuted(on) {
  MUTED = on;
  if (MASTER) MASTER.gain.value = on ? 0 : 0.78;
  if (on) stopSpeak();
  const btn = $('#muteBtn');
  if (btn) {
    btn.setAttribute('aria-label', on ? 'Unmute narration' : 'Mute narration');
    btn.textContent = on ? 'Muted' : 'Mute';
  }
}
function setEasy(on) {
  EASY = on;
  document.body.classList.toggle('easy', on);
  ['easyBtn', 'homeEasy'].forEach(id => { const el = $('#' + id); if (el) el.setAttribute('aria-pressed', on ? 'true' : 'false'); });
}

let toastT = 0;
function toast(html, ms = 2200) {
  const t = $('#toast'); t.textContent = html; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}
function openModal(html) {
  const m = $('#modal');
  $('#modalCard').innerHTML = html;
  m.classList.add('open'); m.setAttribute('aria-hidden', 'false');
  $$('.mx', m).forEach(b => onTap(b, closeModal));
}
function closeModal() {
  const m = $('#modal');
  m.classList.remove('open'); m.setAttribute('aria-hidden', 'true');
}

onTap($('#muteBtn'), () => { SFX.tap(); setMuted(!MUTED); });
onTap($('#easyBtn'), () => { SFX.tap(); setEasy(!EASY); if (window.renderScene) renderScene(); });
onTap($('#homeEasy'), () => { SFX.tap(); setEasy(!EASY); });
