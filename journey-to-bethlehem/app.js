'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const AUDIO_EXACT = {
  "Welcome to Journey to Bethlehem! Tap a picture to begin, and tap the speaker any time to hear me talk.": "01_home_help",
  "Welcome to Journey to Bethlehem! Long ago, Mary and Joseph traveled from Nazareth to the little town of Bethlehem, where Jesus was born. Tap a picture to begin. Pack for a first-century journey. Walk the map from Nazareth to Bethlehem. Follow the road to Egypt and home again. And find out how far they walked.": "02_home_speak",
  "Mary and Joseph are getting ready to leave Nazareth. Tap each thing on the table. If it belongs in a first-century travel bundle, it will hop into the bundle. Watch out for silly things from today!": "03_pack_help",
  "Wonderful! The bundle is packed. Mary and Joseph have water, food, a warm cloak, a little lamp, and soft swaddling cloths for the baby. Now they are ready to walk to Bethlehem.": "04_pack_done",
  "A waterskin! It is a bag made from goatskin that holds water. There were no water bottles back then, so travelers carried their water like this. Into the bundle it goes!": "05_pack_waterskin",
  "Flatbread and dried figs! These foods kept well on a long walk and gave strength for many miles. A good choice for the bundle.": "06_pack_bread",
  "A wool cloak! Nights in the hill country could be cold, and a thick cloak kept travelers warm. It could even be a blanket when they stopped to rest.": "07_pack_cloak",
  "A little clay oil lamp! It burned olive oil and gave a gentle glow after dark. There were no street lights on the road to Bethlehem.": "08_pack_lamp",
  "Swaddling cloths! These are long strips of soft cloth for wrapping a newborn baby snug and warm. Luke tells us that Mary wrapped baby Jesus in swaddling clothes.": "09_pack_swaddle",
  "A flashlight? Flashlights run on batteries, and they would not be invented for almost two thousand years! Mary and Joseph used a little oil lamp instead.": "10_pack_flashlight",
  "A rolling suitcase with wheels? Suitcases like this are from our time. Long ago, travelers tied their things into bundles or carried them in bags, sometimes on a donkey.": "11_pack_suitcase",
  "Sneakers? These sporty shoes did not exist yet. People in Bible times wore simple sandals made of leather, good for dusty, rocky roads.": "12_pack_sneakers",
  "Slide along the days, or tap a stop on the map, to walk with Mary and Joseph from Nazareth to Bethlehem. Watch the miles and days add up.": "13_walk_help",
  "Nazareth, in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David.": "14_walk_day_0",
  "Day one. Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles.": "15_walk_day_1",
  "Day two. Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time.": "16_walk_day_2",
  "Day three. By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them.": "17_walk_day_3",
  "Day four. The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther.": "18_walk_day_4",
  "Day five. At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born.": "19_walk_day_5",
  "After Jesus was born, the journey was not over. Tap each stop, or press Next, to follow the Wise Men, the warning dream, the night flight to Egypt, and the way home to Nazareth.": "20_road_help",
  "The Wise Men visit. Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh.": "21_road_step_0",
  "Joseph's warning dream. King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt.": "22_road_step_1",
  "The night flight to Egypt. Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died.": "23_road_step_2",
  "Home again to Nazareth. When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth.": "24_road_step_3",
  "Jesus grows up in Nazareth. In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man.": "25_road_step_4",
  "How far is about ninety miles on foot? Tap each picture to compare, and press Walk to watch the little travelers go.": "26_far_help",
  "About ninety miles is about four or five full days of walking. Mary and Joseph walked about fifteen to twenty miles each day, and rested at night.": "27_far_days",
  "Spanish Fork is about forty-five miles from Salt Lake City. Walking from Spanish Fork to Salt Lake City and back again is about ninety miles, just about as far as Mary and Joseph walked!": "28_far_utah",
  "Ninety miles is about one hundred eighty thousand steps! Imagine how tired their feet must have been. Mary and Joseph kept walking because they trusted Heavenly Father.": "29_far_steps",
  "Today, a car could drive ninety miles in about an hour and a half. Mary and Joseph had no cars, buses, or trains. They walked, or perhaps rode a donkey, for many days.": "30_far_today",
  "Mary and Joseph made this long journey because they were obedient and trusted God. Because of their faith, Jesus was born in Bethlehem, just as the prophets had said.": "31_far_faith"
};

let AC = null, MASTER = null, NOISE = null;
function ac() {
  if (!AC) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    AC = new Ctx();
    MASTER = AC.createGain();
    MASTER.gain.value = 0.72;
    MASTER.connect(AC.destination);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
function noiseBuf() {
  const c = ac();
  if (!c) return null;
  if (!NOISE) {
    NOISE = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate);
    const d = NOISE.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return NOISE;
}
function tone({ t = 0, f = 440, f2 = null, dur = 0.25, type = 'sine', vol = 0.18, a = 0.01 } = {}) {
  const c = ac();
  if (!c) return;
  const T = c.currentTime + t;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, T);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, T);
  g.gain.exponentialRampToValueAtTime(vol, T + a);
  g.gain.exponentialRampToValueAtTime(0.0001, T + a + dur);
  o.connect(g); g.connect(MASTER);
  o.start(T); o.stop(T + a + dur + 0.04);
}
function noiseBurst({ t = 0, dur = 0.22, f = 1400, f2 = 600, vol = 0.14, type = 'bandpass' } = {}) {
  const c = ac();
  const buf = noiseBuf();
  if (!c || !buf) return;
  const T = c.currentTime + t;
  const s = c.createBufferSource();
  s.buffer = buf;
  const fl = c.createBiquadFilter();
  fl.type = type;
  fl.frequency.setValueAtTime(f, T);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, T + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, T);
  g.gain.exponentialRampToValueAtTime(vol, T + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, T + dur);
  s.connect(fl); fl.connect(g); g.connect(MASTER);
  s.start(T); s.stop(T + dur + 0.04);
}

const SFX = {
  compassClick() { tone({ f: 740, f2: 980, dur: 0.06, type: 'triangle', vol: 0.11 }); noiseBurst({ dur: 0.05, f: 2200, f2: 1200, vol: 0.06 }); },
  pageTurn() { noiseBurst({ dur: 0.28, f: 900, f2: 2400, vol: 0.12 }); tone({ t: 0.06, f: 523, dur: 0.18, type: 'sine', vol: 0.08 }); },
  leatherPack() { noiseBurst({ dur: 0.16, f: 700, f2: 320, vol: 0.16, type: 'lowpass' }); [587.3, 784, 1046.5].forEach((f, i) => tone({ t: 0.04 + i * 0.065, f, dur: 0.34, type: 'sine', vol: 0.13 })); },
  woodOops() { tone({ f: 310, f2: 220, dur: 0.16, type: 'triangle', vol: 0.16 }); tone({ t: 0.14, f: 240, f2: 185, dur: 0.2, type: 'triangle', vol: 0.14 }); },
  lanternChime() { [659.25, 880, 1174.66].forEach((f, i) => tone({ t: i * 0.07, f, dur: 0.45, type: 'sine', vol: 0.12 })); },
  harpArrival() { [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => { tone({ t: i * 0.08, f, dur: 0.85, type: 'sine', vol: 0.14 }); tone({ t: i * 0.08, f: f * 2, dur: 0.35, type: 'sine', vol: 0.03 }); }); },
  footstep() { noiseBurst({ dur: 0.06, f: 650, f2: 260, vol: 0.12, type: 'lowpass' }); tone({ f: 135, f2: 88, dur: 0.06, type: 'triangle', vol: 0.06 }); }
};

const AUDIO = typeof Audio !== 'undefined' ? new Audio() : null;
if (AUDIO) { AUDIO.preload = 'auto'; AUDIO.playsInline = true; }
let speakBtn = null, speakText = '', speakSeqId = 0, audioPlaying = false;

function stopSpeak() {
  speakSeqId++;
  if (AUDIO) { AUDIO.onended = null; AUDIO.onerror = null; try { AUDIO.pause(); AUDIO.currentTime = 0; } catch (_) {} }
  audioPlaying = false;
  if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (_) {} }
  if (speakBtn) { speakBtn.classList.remove('speaking'); speakBtn = null; }
  speakText = '';
}

function speak(text, btn) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;
  if (btn && btn === speakBtn && clean === speakText && audioPlaying) { stopSpeak(); return; }
  stopSpeak();
  speakText = clean;
  const clip = AUDIO_EXACT[clean];
  const mapped = clip ? ('audio/' + clip + '.mp3') : ((window.SHR_CLIPS || {})[clean] || null);
  if (!mapped) return;
  const myId = ++speakSeqId;
  if (btn) { btn.classList.add('speaking'); speakBtn = btn; }
  const finish = () => {
    if (myId !== speakSeqId) return;
    audioPlaying = false;
    if (btn) btn.classList.remove('speaking');
    if (speakBtn === btn) speakBtn = null;
  };
  audioPlaying = true;
  if (window.SHRSpeech && SHRSpeech.play) {
    SHRSpeech.play(mapped, { text: clean, onend: finish, onerror: finish });
    return;
  }
  AUDIO.muted = false;
  AUDIO.onended = finish;
  AUDIO.onerror = finish;
  AUDIO.src = mapped;
  const p = AUDIO.play();
  if (p && p.catch) p.catch(finish);
}

const LINES = {
  home: "Welcome to Journey to Bethlehem! Long ago, Mary and Joseph traveled from Nazareth to the little town of Bethlehem, where Jesus was born. Tap a picture to begin. Pack for a first-century journey. Walk the map from Nazareth to Bethlehem. Follow the road to Egypt and home again. And find out how far they walked.",
  homeHelp: "Welcome to Journey to Bethlehem! Tap a picture to begin, and tap the speaker any time to hear me talk.",
  packHelp: "Mary and Joseph are getting ready to leave Nazareth. Tap each thing on the table. If it belongs in a first-century travel bundle, it will hop into the bundle. Watch out for silly things from today!",
  packDone: "Wonderful! The bundle is packed. Mary and Joseph have water, food, a warm cloak, a little lamp, and soft swaddling cloths for the baby. Now they are ready to walk to Bethlehem.",
  walkHelp: "Slide along the days, or tap a stop on the map, to walk with Mary and Joseph from Nazareth to Bethlehem. Watch the miles and days add up.",
  roadHelp: "After Jesus was born, the journey was not over. Tap each stop, or press Next, to follow the Wise Men, the warning dream, the night flight to Egypt, and the way home to Nazareth.",
  farHelp: "How far is about ninety miles on foot? Tap each picture to compare, and press Walk to watch the little travelers go."
};

const PACK_ITEMS = [
  { id: "waterskin", ok: true, name: "Waterskin", tag: "Goatskin flask", say: "A waterskin! It is a bag made from goatskin that holds water. There were no water bottles back then, so travelers carried their water like this. Into the bundle it goes!", svg: '<svg viewBox="0 0 48 48"><path d="M18 10h12l-2 6c6 4 9 11 8 18-1 6-6 9-12 9s-11-3-12-9c-1-7 2-14 8-18l-2-6z" fill="#8b5a36" stroke="#3c2415" stroke-width="2.2"/><path d="M18 14h12" stroke="#e4b96a" stroke-width="2.6" stroke-linecap="round"/><path d="M19 25c2 2 8 2 10 0" stroke="#c89260" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>' },
  { id: "bread", ok: true, name: "Flatbread & Figs", tag: "Travel provisions", say: "Flatbread and dried figs! These foods kept well on a long walk and gave strength for many miles. A good choice for the bundle.", svg: '<svg viewBox="0 0 48 48"><ellipse cx="22" cy="30" rx="14" ry="8" fill="#dfb06a" stroke="#6c451d" stroke-width="2.2"/><ellipse cx="22" cy="24" rx="13" ry="7" fill="#eec786" stroke="#6c451d" stroke-width="2.2"/><circle cx="34" cy="31" r="6" fill="#6b3a5b" stroke="#361a2d" stroke-width="2"/><path d="M34 25c0-3 2-5 4-5" stroke="#566b43" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' },
  { id: "cloak", ok: true, name: "Wool Cloak", tag: "Warm hill mantle", say: "A wool cloak! Nights in the hill country could be cold, and a thick cloak kept travelers warm. It could even be a blanket when they stopped to rest.", svg: '<svg viewBox="0 0 48 48"><path d="M16 10c4-3 12-3 16 0l8 28c-6 3-26 3-32 0l8-28z" fill="#465c78" stroke="#1f2a38" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 11l6 7 6-7" fill="none" stroke="#e4b96a" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 18v21" stroke="#2c3c52" stroke-width="2"/></svg>' },
  { id: "lamp", ok: true, name: "Oil Lamp", tag: "Clay olive-oil lamp", say: "A little clay oil lamp! It burned olive oil and gave a gentle glow after dark. There were no street lights on the road to Bethlehem.", svg: '<svg viewBox="0 0 48 48"><path d="M10 30c2-7 10-10 18-9l10 3-4 9c-7 4-19 4-24-3z" fill="#c26b42" stroke="#552814" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="22" cy="27" rx="5" ry="2.6" fill="#552814"/><path d="M37 22c0-5 4-8 4-11 0 4 4 7 4 11a4 4 0 01-8 0z" fill="#f9d87c" stroke="#c9801d" stroke-width="1.6"/></svg>' },
  { id: "swaddle", ok: true, name: "Swaddling Cloths", tag: "Soft linen bands", say: "Swaddling cloths! These are long strips of soft cloth for wrapping a newborn baby snug and warm. Luke tells us that Mary wrapped baby Jesus in swaddling clothes.", svg: '<svg viewBox="0 0 48 48"><rect x="13" y="10" width="22" height="28" rx="11" fill="#f6efe2" stroke="#8a7459" stroke-width="2.2"/><path d="M14 20l20 6M14 27l20 5M15 34l18-5" stroke="#c7b295" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="15" r="4" fill="#efd2b5" stroke="#8a7459" stroke-width="1.5"/></svg>' },
  { id: "flashlight", ok: false, name: "Flashlight", tag: "Modern item?", say: "A flashlight? Flashlights run on batteries, and they would not be invented for almost two thousand years! Mary and Joseph used a little oil lamp instead.", svg: '<svg viewBox="0 0 48 48"><path d="M10 32l14-14 6 6-14 14z" fill="#4b647d" stroke="#1e2a36" stroke-width="2.2"/><path d="M23 15l8-5 7 7-5 8z" fill="#d9534f" stroke="#5c1b19" stroke-width="2.2"/><path d="M35 12l7-4M38 16l6 0" stroke="#f7cf6d" stroke-width="2.4" stroke-linecap="round"/></svg>' },
  { id: "suitcase", ok: false, name: "Suitcase", tag: "Modern item?", say: "A rolling suitcase with wheels? Suitcases like this are from our time. Long ago, travelers tied their things into bundles or carried them in bags, sometimes on a donkey.", svg: '<svg viewBox="0 0 48 48"><path d="M19 14V9h10v5" fill="none" stroke="#3c4654" stroke-width="2.4"/><rect x="13" y="14" width="22" height="24" rx="4" fill="#527996" stroke="#223544" stroke-width="2.2"/><path d="M19 18v16M29 18v16" stroke="#7aa3bf" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="40" r="2.6" fill="#223544"/><circle cx="31" cy="40" r="2.6" fill="#223544"/></svg>' },
  { id: "sneakers", ok: false, name: "Sneakers", tag: "Modern item?", say: "Sneakers? These sporty shoes did not exist yet. People in Bible times wore simple sandals made of leather, good for dusty, rocky roads.", svg: '<svg viewBox="0 0 48 48"><path d="M8 31h32v4a3 3 0 01-3 3H11a3 3 0 01-3-3v-4z" fill="#f8f5ee" stroke="#2a303a" stroke-width="2"/><path d="M10 31l4-13 9 5 7-2 9 6 1 4z" fill="#3a7ca5" stroke="#1b3c52" stroke-width="2" stroke-linejoin="round"/><path d="M22 23l3-2M26 25l3-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>' }
];

const WALK_DAYS = [
  { name: "Nazareth", day: 0, miles: 0, x: 418, y: 124, pct: 0, img: "img/nazareth.webp", title: "Nazareth: Where the Journey Begins", ref: "Luke 1:26–38; Luke 2:1–5", text: "Nazareth was a small town in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David.", say: "Nazareth, in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David." },
  { name: "Hills of Galilee", day: 1, miles: 18, x: 505, y: 196, pct: 0.24, img: "img/dusk.webp", title: "Day 1: Leaving the Hills of Galilee", ref: "About 18 miles walked", text: "Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles.", say: "Day one. Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles." },
  { name: "Jordan Valley", day: 2, miles: 36, x: 574, y: 282, pct: 0.48, img: "img/dusk.webp", title: "Day 2: Down into the Jordan Valley", ref: "About 36 miles walked", text: "Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time.", say: "Day two. Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time." },
  { name: "Jericho Road", day: 3, miles: 54, x: 534, y: 374, pct: 0.72, img: "img/dusk.webp", title: "Day 3: South Along the Jordan", ref: "About 54 miles walked", text: "By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them.", say: "Day three. By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them." },
  { name: "Jerusalem Horizon", day: 4, miles: 72, x: 462, y: 418, pct: 0.89, img: "img/bethlehem.webp", title: "Day 4: Up to the Hill Country of Judea", ref: "About 72 miles walked", text: "The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther.", say: "Day four. The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther." },
  { name: "Bethlehem", day: 5, miles: 90, x: 430, y: 464, pct: 1, img: "img/bethlehem.webp", title: "Day 5: Bethlehem, the Little Town", ref: "Luke 2:4–7", text: "At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born.", say: "Day five. At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born." }
];

const ROAD_STEPS = [
  { name: "Bethlehem", title: "The Wise Men Visit", ref: "Matthew 2:1–11", img: "img/bethlehem.webp", text: "Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh.", say: "The Wise Men visit. Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh." },
  { name: "Warning Dream", title: "Joseph's Warning Dream", ref: "Matthew 2:12–13", img: "img/bethlehem.webp", text: "King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt.", say: "Joseph's warning dream. King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt." },
  { name: "Flight to Egypt", title: "The Night Flight to Egypt", ref: "Matthew 2:14–15", img: "img/egypt.webp", text: "Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died.", say: "The night flight to Egypt. Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died." },
  { name: "Home to Nazareth", title: "Home Again to Nazareth", ref: "Matthew 2:19–23", img: "img/egypt.webp", text: "When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth.", say: "Home again to Nazareth. When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth." },
  { name: "Growing Up", title: "Jesus Grows Up in Nazareth", ref: "Luke 2:40, 52", img: "img/nazareth.webp", text: "In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man.", say: "Jesus grows up in Nazareth. In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man." }
];

const FAR_CARDS = [
  { id: "days", icon: "☀️", name: "4–5 Walking Days", sub: "15–20 mi / day", miles: 36, say: "About ninety miles is about four or five full days of walking. Mary and Joseph walked about fifteen to twenty miles each day, and rested at night." },
  { id: "utah", icon: "⛰️", name: "Spanish Fork ↔ SLC", sub: "45 mi each way", miles: 90, say: "Spanish Fork is about forty-five miles from Salt Lake City. Walking from Spanish Fork to Salt Lake City and back again is about ninety miles, just about as far as Mary and Joseph walked!" },
  { id: "steps", icon: "👣", name: "~180,000 Steps", sub: "One step at a time", miles: 72, say: "Ninety miles is about one hundred eighty thousand steps! Imagine how tired their feet must have been. Mary and Joseph kept walking because they trusted Heavenly Father." },
  { id: "today", icon: "🚗", name: "1.5 Hours by Car", sub: "No roads or cars then", miles: 45, say: "Today, a car could drive ninety miles in about an hour and a half. Mary and Joseph had no cars, buses, or trains. They walked, or perhaps rode a donkey, for many days." },
  { id: "faith", icon: "⭐", name: "A Journey of Faith", sub: "Obedience & trust", miles: 90, say: "Mary and Joseph made this long journey because they were obedient and trusted God. Because of their faith, Jesus was born in Bethlehem, just as the prophets had said." }
];

const fxCanvas = $('#fxCanvas');
const fxCtx = fxCanvas.getContext('2d');
let particles = [], bursts = [], currentMode = 'starlight';

function resizeFx() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = Math.floor(innerWidth * dpr);
  fxCanvas.height = Math.floor(innerHeight * dpr);
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeFx);
resizeFx();

function seedParticles() {
  particles = [];
  const count = innerWidth < 680 ? 28 : 52;
  for (let i = 0; i < count; i++) {
    particles.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 0.9 + Math.random() * 2.2, vx: (Math.random() - 0.5) * 0.18, vy: -0.06 - Math.random() * 0.22, phase: Math.random() * Math.PI * 2, speed: 0.015 + Math.random() * 0.025 });
  }
}
seedParticles();

function spawnStarBurst(cx, cy, n) {
  cx = cx || innerWidth * 0.5; cy = cy || innerHeight * 0.45; n = n || 36;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.3;
    const spd = 1.4 + Math.random() * 3.8;
    bursts.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 1.2, r: 1.8 + Math.random() * 2.6, life: 1, decay: 0.014 + Math.random() * 0.014 });
  }
}

function renderFx() {
  fxCtx.clearRect(0, 0, innerWidth, innerHeight);
  const warm = currentMode === 'motes';
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.phase += p.speed;
    if (p.y < -10) { p.y = innerHeight + 10; p.x = Math.random() * innerWidth; }
    if (p.x < -10) p.x = innerWidth + 10;
    if (p.x > innerWidth + 10) p.x = -10;
    const alpha = (0.28 + 0.52 * (0.5 + 0.5 * Math.sin(p.phase))) * (warm ? 0.72 : 0.9);
    fxCtx.beginPath();
    fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    fxCtx.fillStyle = (warm ? 'rgba(255,232,168,' : 'rgba(252,226,144,') + alpha.toFixed(3) + ')';
    fxCtx.fill();
  }
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx; b.y += b.vy; b.vy += 0.05; b.life -= b.decay;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    fxCtx.beginPath();
    fxCtx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
    fxCtx.fillStyle = 'rgba(255,224,126,' + b.life.toFixed(3) + ')';
    fxCtx.fill();
  }
  requestAnimationFrame(renderFx);
}
requestAnimationFrame(renderFx);

const VIEW_META = {
  home: { title: 'Journey to Bethlehem', help: LINES.homeHelp, fx: 'starlight' },
  pack: { title: 'Pack for the Journey', help: LINES.packHelp, fx: 'motes' },
  walk: { title: 'Walk the Map', help: LINES.walkHelp, fx: 'motes' },
  road: { title: 'The Road Continues', help: LINES.roadHelp, fx: 'starlight' },
  far:  { title: 'How Far Did They Walk?', help: LINES.farHelp, fx: 'motes' }
};

let currentView = 'home', toastTimer = null;
function showToast(msg, ms) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2400);
}

function goView(id) {
  if (!VIEW_META[id]) return;
  stopSpeak();
  stopFarWalk();
  SFX.pageTurn();
  currentView = id;
  document.body.dataset.view = id;
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + id));
  $('#tbTitle').textContent = VIEW_META[id].title;
  $('#backCoverBtn').classList.toggle('hidden', id === 'home');
  currentMode = VIEW_META[id].fx;
  if (id === 'walk') refreshWalkTrail();
}

$$('.chapter-portal').forEach(btn => btn.addEventListener('click', () => goView(btn.dataset.go)));
$('#backCoverBtn').addEventListener('click', () => goView('home'));
$('#helpBtn').addEventListener('click', () => speak(VIEW_META[currentView].help, $('#helpBtn')));
$('#homeSpeak').addEventListener('click', () => speak(LINES.home, $('#homeSpeak')));
$('#aboutBtn').addEventListener('click', () => { SFX.compassClick(); $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false'); });
function closeModal() { $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true'); }
$('#modalCloseBtn').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

// Chapter I: Pack for the Journey
const packedSet = new Set();
let lastPackLine = LINES.packHelp;
function renderPack() {
  const slots = $('#bagSlots');
  const packedArr = [...packedSet].map(id => PACK_ITEMS.find(x => x.id === id));
  slots.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const item = packedArr[i];
    const div = document.createElement('div');
    div.className = 'bag-slot' + (item ? ' filled' : '');
    div.innerHTML = item ? (item.svg + '<span>' + item.name.split(' ')[0] + '</span>') : ('<span>Slot ' + (i + 1) + '</span>');
    slots.appendChild(div);
  }
  $('#packCounter').textContent = packedSet.size + ' / 5 Packed';
  $('#packNextChapter').classList.toggle('hidden', packedSet.size < 5);
  const shelf = $('#supplyShelf');
  shelf.innerHTML = '';
  PACK_ITEMS.forEach(item => {
    const isPacked = packedSet.has(item.id);
    const btn = document.createElement('button');
    btn.className = 'supply-medallion' + (isPacked ? ' packed' : '');
    btn.dataset.id = item.id;
    btn.innerHTML = '<div class="medallion-art">' + item.svg + '</div><div><div class="medallion-label">' + item.name + '</div><span class="medallion-tag">' + (isPacked ? '✓ Packed in bundle' : item.tag) + '</span></div>';
    btn.addEventListener('click', () => handlePackTap(item, btn));
    shelf.appendChild(btn);
  });
}
function handlePackTap(item, btnEl) {
  if (item.ok) {
    const newlyPacked = !packedSet.has(item.id);
    if (newlyPacked) {
      packedSet.add(item.id);
      SFX.leatherPack();
      renderPack();
      if (packedSet.size === 5) {
        lastPackLine = LINES.packDone;
        $('#packCaptionText').textContent = LINES.packDone;
        setTimeout(() => { SFX.harpArrival(); spawnStarBurst(innerWidth * 0.5, innerHeight * 0.35, 48); showToast('Travel bundle complete! Ready for Bethlehem.'); speak(LINES.packDone, $('#packSpeakBtn')); }, 350);
        return;
      }
    } else { SFX.compassClick(); }
    lastPackLine = item.say;
    $('#packCaptionText').textContent = item.say;
    speak(item.say, $('#packSpeakBtn'));
  } else {
    SFX.woodOops();
    btnEl.classList.remove('wobble'); void btnEl.offsetWidth; btnEl.classList.add('wobble');
    lastPackLine = item.say;
    $('#packCaptionText').textContent = item.say;
    speak(item.say, $('#packSpeakBtn'));
  }
}
$('#packSpeakBtn').addEventListener('click', () => speak(lastPackLine, $('#packSpeakBtn')));
$('#packResetBtn').addEventListener('click', () => { SFX.compassClick(); packedSet.clear(); lastPackLine = LINES.packHelp; $('#packCaptionText').textContent = LINES.packHelp; renderPack(); });
$('#packNextChapter').addEventListener('click', () => goView('walk'));
renderPack();

// Chapter II: Walk the Map
let walkIdx = 0, walkPathLen = 600;
function initWalkMap() {
  const path = $('#walkPathGold');
  walkPathLen = path.getTotalLength();
  path.style.strokeDasharray = String(walkPathLen);
  path.style.strokeDashoffset = String(walkPathLen);
  const pinsGroup = $('#walkPinsGroup'); pinsGroup.innerHTML = '';
  const dotsWrap = $('#walkDayDots'); dotsWrap.innerHTML = '';
  WALK_DAYS.forEach((stop, i) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'map-pin');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', stop.name + ', Day ' + stop.day);
    g.dataset.idx = String(i);
    const lblX = stop.x - 148;
    const lblY = stop.y - 11;
    g.innerHTML = '<rect class="pin-lbl-bg" x="' + lblX + '" y="' + lblY + '" width="128" height="22"/>' +
      '<text class="pin-lbl" x="' + (lblX + 64) + '" y="' + (lblY + 15) + '" text-anchor="middle">' + stop.name + '</text>' +
      '<circle class="pin-ring" cx="' + stop.x + '" cy="' + stop.y + '" r="15"/>' +
      '<text class="pin-num" x="' + stop.x + '" y="' + stop.y + '">' + stop.day + '</text>';
    g.addEventListener('click', () => setWalkDay(i, true));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWalkDay(i, true); } });
    pinsGroup.appendChild(g);
    const dot = document.createElement('button');
    dot.className = 'day-dot';
    dot.setAttribute('aria-label', 'Day ' + stop.day + ': ' + stop.name);
    dot.addEventListener('click', () => setWalkDay(i, true));
    dotsWrap.appendChild(dot);
  });
  setWalkDay(0, false);
}
function refreshWalkTrail() {
  const path = $('#walkPathGold');
  if (!path) return;
  const stop = WALK_DAYS[walkIdx];
  const drawLen = walkPathLen * stop.pct;
  path.style.strokeDashoffset = String(Math.max(0, walkPathLen - drawLen));
  const pt = path.getPointAtLength(drawLen);
  $('#walkTraveler').setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
}
function setWalkDay(idx, interactive) {
  walkIdx = clamp(idx, 0, WALK_DAYS.length - 1);
  const stop = WALK_DAYS[walkIdx];
  if (interactive) {
    if (walkIdx === WALK_DAYS.length - 1) { SFX.harpArrival(); spawnStarBurst(innerWidth * 0.43, innerHeight * 0.65, 44); }
    else { SFX.lanternChime(); }
  }
  refreshWalkTrail();
  $$('.map-pin').forEach((g, i) => { g.classList.toggle('active', i === walkIdx); g.classList.toggle('visited', i < walkIdx); });
  $$('.day-dot').forEach((d, i) => d.classList.toggle('on', i === walkIdx));
  $('#walkSceneImg').src = stop.img;
  $('#walkDayBadge').textContent = 'Day ' + stop.day;
  $('#walkMileBadge').textContent = stop.miles + ' Miles';
  $('#walkRef').textContent = stop.ref;
  $('#walkTitle').textContent = stop.title;
  $('#walkText').textContent = stop.text;
  $('#walkPrevBtn').disabled = walkIdx === 0;
  $('#walkNextBtn').disabled = walkIdx === WALK_DAYS.length - 1;
  $('#walkNextBtn span').textContent = walkIdx === WALK_DAYS.length - 1 ? 'Arrived!' : 'Next Day';
  if (interactive) speak(stop.say, $('#walkSpeakBtn'));
}
$('#walkPrevBtn').addEventListener('click', () => setWalkDay(walkIdx - 1, true));
$('#walkNextBtn').addEventListener('click', () => setWalkDay(walkIdx + 1, true));
$('#walkSpeakBtn').addEventListener('click', () => speak(WALK_DAYS[walkIdx].say, $('#walkSpeakBtn')));
initWalkMap();

// Chapter III: The Road Continues
let roadIdx = 0, roadBgActive = 'A';
function initRoad() {
  const ribbon = $('#roadRibbon'); ribbon.innerHTML = '';
  ROAD_STEPS.forEach((step, i) => {
    const btn = document.createElement('button');
    btn.className = 'road-seal';
    btn.innerHTML = '<span class="seal-num">' + (i + 1) + '</span><span>' + step.name + '</span>';
    btn.addEventListener('click', () => setRoadStep(i, true));
    ribbon.appendChild(btn);
  });
  setRoadStep(0, false);
}
function setRoadStep(idx, interactive) {
  roadIdx = clamp(idx, 0, ROAD_STEPS.length - 1);
  const step = ROAD_STEPS[roadIdx];
  if (interactive) { SFX.pageTurn(); if (roadIdx === 0 || roadIdx === ROAD_STEPS.length - 1) spawnStarBurst(innerWidth * 0.5, innerHeight * 0.3, 24); }
  $$('.road-seal').forEach((b, i) => b.classList.toggle('active', i === roadIdx));
  const nextLayer = roadBgActive === 'A' ? $('#roadBgB') : $('#roadBgA');
  const prevLayer = roadBgActive === 'A' ? $('#roadBgA') : $('#roadBgB');
  nextLayer.style.backgroundImage = 'url("' + step.img + '")';
  nextLayer.classList.remove('fade-out');
  prevLayer.classList.add('fade-out');
  roadBgActive = roadBgActive === 'A' ? 'B' : 'A';
  $('#roadThumb').src = step.img;
  $('#roadStepTag').textContent = 'Stop ' + (roadIdx + 1) + ' of ' + ROAD_STEPS.length;
  $('#roadRef').textContent = step.ref;
  $('#roadTitle').textContent = step.title;
  $('#roadText').textContent = step.text;
  $('#roadPrevBtn').disabled = roadIdx === 0;
  $('#roadNextBtn').disabled = roadIdx === ROAD_STEPS.length - 1;
  if (interactive) speak(step.say, $('#roadSpeakBtn'));
}
$('#roadPrevBtn').addEventListener('click', () => setRoadStep(roadIdx - 1, true));
$('#roadNextBtn').addEventListener('click', () => setRoadStep(roadIdx + 1, true));
$('#roadSpeakBtn').addEventListener('click', () => speak(ROAD_STEPS[roadIdx].say, $('#roadSpeakBtn')));
initRoad();

// Chapter IV: How Far Did They Walk?
let farMiles = 0, farAnim = null, lastFarLine = LINES.farHelp;
function updateFarMeters(miles) {
  farMiles = clamp(Math.round(miles), 0, 90);
  const pct = (farMiles / 90) * 100;
  $('#farSlider').value = String(farMiles);
  $('#farTrackFill').style.width = pct + '%';
  $('#farTraveler').style.left = pct + '%';
  $('#farMilesVal').textContent = String(farMiles);
  $('#farStepsVal').textContent = (farMiles * 2000).toLocaleString();
  $('#farDaysVal').textContent = (farMiles / 18).toFixed(1);
}
function stopFarWalk() {
  if (farAnim) { clearInterval(farAnim); farAnim = null; }
  $('#farWalkLabel').textContent = 'Walk 90 Miles';
  $('#farWalkIcon use').setAttribute('href', '#i-play');
}
function toggleFarWalk() {
  if (farAnim) { stopFarWalk(); return; }
  if (farMiles >= 90) updateFarMeters(0);
  $('#farWalkLabel').textContent = 'Pause';
  $('#farWalkIcon use').setAttribute('href', '#i-pause');
  let tick = 0;
  farAnim = setInterval(() => {
    tick++;
    if (tick % 4 === 0) SFX.footstep();
    updateFarMeters(farMiles + 1);
    if (farMiles >= 90) { stopFarWalk(); SFX.harpArrival(); spawnStarBurst(innerWidth * 0.5, innerHeight * 0.35, 36); showToast('90 miles! Spanish Fork to Salt Lake City and back!'); }
  }, 55);
}
function initFar() {
  const wrap = $('#farMedallions'); wrap.innerHTML = '';
  FAR_CARDS.forEach(card => {
    const btn = document.createElement('button');
    btn.className = 'far-card';
    btn.dataset.id = card.id;
    btn.innerHTML = '<div class="far-card-ico" aria-hidden="true">' + card.icon + '</div><strong>' + card.name + '</strong><span>' + card.sub + '</span>';
    btn.addEventListener('click', () => {
      stopFarWalk(); SFX.lanternChime();
      $$('.far-card').forEach(c => c.classList.toggle('active', c.dataset.id === card.id));
      updateFarMeters(card.miles);
      lastFarLine = card.say;
      $('#farCaption').textContent = card.say;
      speak(card.say, $('#farSpeakBtn'));
    });
    wrap.appendChild(btn);
  });
  updateFarMeters(0);
}
$('#farSlider').addEventListener('input', e => { stopFarWalk(); updateFarMeters(Number(e.target.value)); });
$('#farWalkToggle').addEventListener('click', toggleFarWalk);
$('#farSpeakBtn').addEventListener('click', () => speak(lastFarLine, $('#farSpeakBtn')));
initFar();