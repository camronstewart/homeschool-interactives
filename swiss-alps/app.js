'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

let MODE = 'normal';
let MUTED = false;
let LAST_SAY = 'Hello! I am Glockli the goat. Welcome to my Alpine adventure!';
let speakBtn = null;

function onTap(el, fn) {
  if (!el || !window.SHRSpeech) return;
  SHRSpeech.onTap(el, (e) => { AlpineGame.unlockAudio(); fn(e); });
}

function stopSpeak() {
  if (window.SHRSpeech) SHRSpeech.stop();
  if (speakBtn) { speakBtn.classList.remove('speaking'); speakBtn = null; }
  $('#guide').classList.remove('talk');
}

function speak(text, btn) {
  if (!text) return;
  LAST_SAY = text;
  $('#guideText').textContent = text;
  if (MUTED) return;
  if (!window.SHRSpeech) return;
  if (btn && btn === speakBtn && SHRSpeech.isSpeaking()) { stopSpeak(); return; }
  if (speakBtn) speakBtn.classList.remove('speaking');
  speakBtn = btn || $('#helpBtn');
  if (speakBtn) speakBtn.classList.add('speaking');
  $('#guide').classList.add('talk');
  const done = () => {
    if (speakBtn) speakBtn.classList.remove('speaking');
    speakBtn = null;
    $('#guide').classList.remove('talk');
  };
  const opts = { rate: 0.92, pitch: 1.04, onend: done, onerror: done };
  const clip = (window.SHR_CLIPS || {})[text];
  if (clip && SHRSpeech.play) SHRSpeech.play(clip, Object.assign({ text }, opts));
  else if (SHRSpeech.supported) SHRSpeech.speak(text, opts);
  else done();
}

function setMood(mood) {
  const g = $('#guide');
  g.classList.remove('happy', 'oops', 'talk');
  const sprite = $('#guideSprite');
  if (mood === 'happy') { g.classList.add('happy'); sprite.src = 'img/glockli-happy.webp'; }
  else if (mood === 'oops') { g.classList.add('oops'); sprite.src = 'img/glockli-oops.webp'; }
  else if (mood === 'talk') { g.classList.add('talk'); sprite.src = 'img/glockli-idle.webp'; }
  else sprite.src = 'img/glockli-idle.webp';
}

function setMuted(on) {
  MUTED = !!on;
  AlpineGame.setMute(MUTED);
  if (MUTED) stopSpeak();
  $('#muteBtn').setAttribute('aria-pressed', MUTED ? 'true' : 'false');
  $('#muteBtn').style.opacity = MUTED ? '.55' : '1';
}

function showHud(info) {
  $('#hud').hidden = false;
  $('#hudStage').textContent = info.stage;
  $('#hudStars').textContent = info.stars;
  $('#hudGoal').textContent = info.goal;
  $('#legendChip').hidden = !info.legend;
}

function hideOverlay() {
  $('#overlay').hidden = true;
  $('#overlayCard').innerHTML = '';
}

function showOverlay(html) {
  $('#overlayCard').innerHTML = html;
  $('#overlay').hidden = false;
}

const UI = {
  say(text, mood) { setMood(mood); speak(text); },
  hud: showHud,
  legend(on) { $('#legendChip').hidden = !on; },
  hideOverlay,
  fail(msg) {
    showOverlay(`<h2>Whoops!</h2><p>${msg}</p><button id="retryBtn">Try again</button>`);
    onTap($('#retryBtn'), () => AlpineGame.retryStage());
    speak('Almost! Instant retry. Goats bounce back.');
  },
  stageClear(name, stars, line) {
    const marks = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    showOverlay(`<h2>${name}</h2><div class="stars">${marks}</div><p>${line}</p><button id="nextBtn">Next adventure</button>`);
    onTap($('#nextBtn'), () => { hideOverlay(); AlpineGame.nextStage(); });
  },
  results(data) {
    const items = AlpineGame.COLLECT.map((c) => `<span>${data.bag[c.id] ? '★' : '☆'} ${c.name}</span>`).join('');
    const rows = data.stages.map((n, i) => `<p>${n}: ${'★'.repeat(data.stars[i])}${'☆'.repeat(3 - data.stars[i])}</p>`).join('');
    $('#hud').hidden = true;
    showOverlay(`<h2>Adventure complete</h2><p>${data.total} stars this session</p>${rows}<div class="collect">${items}</div><button id="againBtn">Play again</button>`);
    onTap($('#againBtn'), () => {
      hideOverlay();
      document.body.dataset.screen = 'title';
      $('#titleScreen').hidden = false;
      $('#hud').hidden = true;
      speak('Want to play again? I hid extra flowers this time. Maybe.');
    });
  }
};

function startGame() {
  AlpineGame.unlockAudio();
  document.body.dataset.screen = 'play';
  $('#titleScreen').hidden = true;
  hideOverlay();
  AlpineGame.start(MODE, UI);
}

$$('#modePick button').forEach((b) => onTap(b, () => {
  MODE = b.dataset.mode;
  $$('#modePick button').forEach((x) => x.classList.toggle('on', x === b));
  if (MODE === 'easy') speak('Easy trail is gentle. I will catch you if you slip.');
  else if (MODE === 'challenge') speak('Challenge trail has wind and timers. Hold your cheese.');
  else speak('Switzerland is a mountainous country in Europe, and the Alps are its mountains.');
}));

onTap($('#startBtn'), startGame);
onTap($('#helpBtn'), () => speak(LAST_SAY, $('#helpBtn')));
onTap($('#muteBtn'), () => { setMuted(!MUTED); });
onTap($('#homeBtn'), () => { location.href = '../'; });
onTap($('#creditsBtn'), () => {
  const m = $('#modal');
  $('#modalCard').innerHTML = `<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><h2>Picture credits</h2><p>Custom picture-book illustrations for Stewart Homeschooling Resources. Read-aloud uses the local Kokoro voice, with your device's built-in voice as a fallback. Sounds are made in the browser. Fonts: Fraunces and Nunito.</p>`;
  m.classList.add('open');
  onTap($('.mx', m), () => m.classList.remove('open'));
});

$('#overlay').addEventListener('pointerup', (e) => {
  if (e.target.id === 'overlay' && !$('#retryBtn')) return;
  if (e.target.id === 'overlay' && $('#retryBtn')) AlpineGame.retryStage();
});

document.addEventListener('gesturestart', (e) => e.preventDefault());
AlpineGame.boot($('#game'), UI);
speak(LAST_SAY);
