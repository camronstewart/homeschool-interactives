'use strict';

const ORDER = [
  { id: 'france', t: 'A young marquis', img: 'img/hero.webp' },
  { id: 'ship', t: 'La Victoire', img: 'img/ship.webp' },
  { id: 'sea', t: 'Across the ocean', img: 'img/voyage.webp' },
  { id: 'george', t: 'Meet Washington', img: 'img/washington.webp' },
  { id: 'winter', t: 'Valley Forge', img: 'img/valleyforge.webp' },
  { id: 'york', t: 'Yorktown', img: 'img/yorktown.webp' }
];

const REVIEW = [
  { q: 'How old was Lafayette when he sailed to America?', easy: ['19', '90'], all: ['19', '9', '90'], a: '19', say: 'Lafayette was 19 years old.' },
  { q: 'What was the name of the ship he bought?', easy: ['La Victoire', 'The Mayflower'], all: ['La Victoire', 'The Mayflower', 'The Somerset'], a: 'La Victoire', say: 'He bought a ship named La Victoire, which means victory.' },
  { q: 'Which general became like a father to Lafayette?', easy: ['George Washington', 'King George'], all: ['George Washington', 'King George', 'Paul Revere'], a: 'George Washington', say: 'George Washington became like a father to him.' },
  { q: 'Where was Lafayette hurt in the leg?', easy: ['Brandywine', 'A birthday party'], all: ['Brandywine', 'A birthday party', 'Boston harbor'], a: 'Brandywine', say: 'He was wounded at the Battle of Brandywine, and he got well.' },
  { q: 'Where did Lafayette stay with the army in the cold winter?', easy: ['Valley Forge', 'A tropical island'], all: ['Valley Forge', 'A tropical island', 'The moon'], a: 'Valley Forge', say: 'He stayed at Valley Forge in the winter of 1777.' },
  { q: 'Why is he called the hero of two worlds?', easy: ['He helped America and France', 'He had two hats'], all: ['He helped the cause of liberty in America and later in France', 'He had two hats', 'He lived on two ships'], a: 'He helped the cause of liberty in America and later in France', say: 'He is the hero of two worlds because his story belongs to America and to France.' },
  { q: 'Why did France help America?', easy: ['France sent ships and soldiers', 'France wanted more snow'], all: ['France sent ships, soldiers, and money, and hoped to weaken Britain', 'France wanted more snow', 'France needed more tea'], a: 'France sent ships, soldiers, and money, and hoped to weaken Britain', say: 'France helped with ships, soldiers, and money. Yorktown could not have been won without that help.' }
];

const SCENES = [
  {
    id: 'who', img: 'hero.webp', title: 'A 19-year-old marquis',
    say: 'Meet Lafayette. His full name was Marie-Joseph Paul Yves Roch Gilbert du Motier. In 1777 he was only 19, a French noble who believed America should be free.',
    more: 'He was the Marquis de Lafayette. He had money, a young family, and a king who did not want him to go.'
  },
  {
    id: 'ship', img: 'ship.webp', title: 'Buying La Victoire',
    say: 'King Louis the Sixteenth forbade him to leave. Lafayette bought his own ship anyway and named it La Victoire, which means Victory.',
    more: 'He sailed from France in April 1777. Tap the ship to send it out of harbor.',
    act: 'ship'
  },
  {
    id: 'map', img: 'map.webp', title: 'The voyage on the map',
    say: 'Follow the voyage. Tap France, then the ocean, then America.',
    more: 'The crossing took about two months. He landed near Georgetown, South Carolina, in June 1777, then traveled north to Philadelphia.',
    act: 'map'
  },
  {
    id: 'george', img: 'washington.webp', title: 'Meeting Washington',
    say: 'In Philadelphia, Lafayette offered to serve without pay. He met General George Washington, and the older general became like a father to him.',
    more: 'Congress made Lafayette a major general. He was young, but he was brave and loyal.'
  },
  {
    id: 'brandy', img: 'brandywine.webp', title: 'Brandywine',
    say: 'At the Battle of Brandywine, Lafayette was wounded in the leg while helping the soldiers. Washington told the doctor to treat him as if he were his own son.',
    more: 'The wound was serious, but Lafayette recovered. We tell this gently, with care, not with fighting pictures.',
    act: 'care'
  },
  {
    id: 'valley', img: 'valleyforge.webp', title: 'Valley Forge',
    say: 'That winter the army camped at Valley Forge. It was cold and hungry. Lafayette stayed with Washington and the soldiers.',
    more: 'He shared the hard winter instead of going home to comfort in France.'
  },
  {
    id: 'france', img: 'france.webp', title: 'Why France helped',
    say: 'After America won at Saratoga, France decided to help openly. Benjamin Franklin had been in Paris asking for friendship. France sent ships, soldiers, and money.',
    more: 'France and Britain had been rivals. Helping America also weakened Britain. The French alliance changed the war.',
    act: 'why'
  },
  {
    id: 'york', img: 'yorktown.webp', title: 'Yorktown',
    say: 'In 1781, American and French armies met at Yorktown. A French fleet kept British ships away. Lafayette commanded troops on land. The British army surrendered.',
    more: 'Without French ships and soldiers, Yorktown would have been much harder to win.'
  },
  {
    id: 'two', img: 'twoworlds.webp', title: 'Hero of two worlds',
    say: 'People called Lafayette the hero of two worlds. He fought for liberty in America, and later he worked for liberty in France.',
    more: 'Two worlds means America and France. His friendship with Washington lasted for life. In 1824 he came back to visit the United States, and crowds welcomed him.'
  },
  {
    id: 'retell', img: 'map.webp', title: 'Retell the voyage',
    say: 'Tap the pictures in order, from France to Yorktown.',
    more: 'First the young marquis, then the ship, the ocean, Washington, Valley Forge, and Yorktown.',
    act: 'retell'
  },
  {
    id: 'review', img: 'yorktown.webp', title: 'Remember and mix',
    say: 'A few mixed questions about Lafayette and why France helped.',
    more: 'Listen, then tap the answer.',
    act: 'review'
  },
  {
    id: 'done', img: 'twoworlds.webp', title: 'You can explain Lafayette',
    say: 'Now you can say who Lafayette was: a 19-year-old French friend of Washington, and why France helped America win.',
    more: 'He bought La Victoire, sailed in 1777, served at Brandywine and Valley Forge, and stood with America at Yorktown.'
  }
];

let I = 0, mapStep = 0, retell = [], retellDeck = [], reviewI = 0, reviewScore = 0;
window.renderScene = renderScene;

function showHome() {
  document.body.dataset.view = 'home';
  $('#v-home').classList.add('on'); $('#v-play').classList.remove('on');
  stopSpeak();
}
function showPlay() {
  document.body.dataset.view = 'play';
  $('#v-home').classList.remove('on'); $('#v-play').classList.add('on');
  renderScene();
}

function renderScene() {
  const s = SCENES[I];
  $('#tbTitle').textContent = s.title;
  $('#sceneBg').style.backgroundImage = `url(img/${s.img})`;
  $('#sceneArt').style.backgroundImage = `url(img/${s.img})`;
  $('#dots').innerHTML = SCENES.map((_, i) => `<i class="${i === I ? 'on' : ''}"></i>`).join('');
  $('#prevBtn').disabled = I === 0;
  $('#nextBtn').disabled = needsAction(s);
  const extra = EASY ? '' : ' ' + s.more;
  let html = `<div class="row">${speakBtnHTML()}<div><h2>${s.title}</h2><p>${s.say}</p></div></div>`;
  html += actionHTML(s);
  if (!EASY) html += `<p class="more">${s.more}</p>`;
  $('#caption').innerHTML = html;
  $('#hotspots').innerHTML = hotspotHTML(s);
  const sp = $('#caption .mini-speak');
  onTap(sp, () => speak(s.say + extra, sp));
  bindAction(s);
  if (!renderScene.quiet) speak(s.say, sp);
  renderScene.quiet = false;
}

function needsAction(s) {
  if (s.act === 'ship') return !needsAction.shipDone;
  if (s.act === 'map') return mapStep < 3;
  if (s.act === 'care') return !needsAction.careDone;
  if (s.act === 'why') return !needsAction.whyDone;
  if (s.act === 'retell') return retell.length < (EASY ? 4 : 6);
  if (s.act === 'review') return reviewI < (EASY ? 4 : REVIEW.length);
  return false;
}

function actionHTML(s) {
  if (s.act === 'ship') return `<button class="go-btn" id="shipBtn">Sail La Victoire</button>`;
  if (s.act === 'care') return `<button class="go-btn" id="careBtn">Washington asks the doctor to help</button>`;
  if (s.act === 'why') {
    const opts = EASY ? ['France sent ships and soldiers', 'France wanted more snow'] : ['France sent ships, soldiers, and money', 'France wanted more snow', 'France needed more tea'];
    return `<p><b>Why did France help America?</b></p><div class="choices">${opts.map(o => `<button class="choice" data-why="${o}">${o}</button>`).join('')}</div>`;
  }
  if (s.act === 'retell') {
    const n = EASY ? 4 : 6;
    if (retellDeck.length !== n) retellDeck = shuffle(ORDER.slice(0, n));
    return `<div class="order-grid">${retellDeck.map(c => `<button class="order-card ${retell.includes(c.id) ? 'on' : ''}" data-order="${c.id}"><img src="${c.img}" alt=""><b>${c.t}</b></button>`).join('')}</div><p>${retell.length} of ${n} in order</p>`;
  }
  if (s.act === 'review') {
    const item = REVIEW[reviewI];
    if (!item) return `<p>You can explain Lafayette. ${reviewScore} answers felt sure.</p>`;
    const opts = EASY ? item.easy : item.all;
    return `<p><b>${item.q}</b></p><div class="choices">${opts.map(o => `<button class="choice" data-ans="${o}">${o}</button>`).join('')}</div>`;
  }
  return '';
}

function hotspotHTML(s) {
  if (s.act !== 'map') return '';
  const pins = [
    { x: 78, y: 42, t: 'France' },
    { x: 50, y: 58, t: 'Ocean' },
    { x: 22, y: 48, t: 'America' }
  ];
  return `<div class="map-pins">${pins.map((p, i) => `<button class="pin ${i < mapStep ? 'done' : ''}" data-pin="${i}" style="left:${p.x}%;top:${p.y}%">${p.t}</button>`).join('')}</div>`;
}

function bindAction(s) {
  if (s.act === 'ship') onTap($('#shipBtn'), () => {
    needsAction.shipDone = true; SFX.chime();
    speak('La Victoire sails for America.', $('#shipBtn'));
    $('#nextBtn').disabled = false;
  });
  if (s.act === 'map') $$('[data-pin]').forEach(b => onTap(b, () => {
    const n = +b.dataset.pin;
    if (n === mapStep) {
      mapStep++; SFX.tap(); renderScene.quiet = true; renderScene();
      speak(['France. The voyage begins.', 'The Atlantic Ocean. Weeks at sea.', 'America. Lafayette lands in South Carolina.'][n], $('#helpBtn'));
      if (mapStep === 3) SFX.chime();
    } else if (n < mapStep) SFX.tap();
    else { speak('Follow the voyage in order.', b); SFX.oops(); }
  }));
  if (s.act === 'care') onTap($('#careBtn'), () => {
    needsAction.careDone = true; SFX.chime();
    speak('The doctor cared for Lafayette, and he got well.', $('#careBtn'));
    $('#nextBtn').disabled = false;
  });
  if (s.act === 'why') $$('[data-why]').forEach(b => onTap(b, () => {
    if (b.dataset.why.indexOf('France sent ships') === 0) {
      b.classList.add('on'); needsAction.whyDone = true; SFX.chime();
      speak('Yes. France sent ships, soldiers, and money.', b);
      $('#nextBtn').disabled = false;
    } else { b.classList.add('bad'); SFX.oops(); speak('Think about ships and soldiers from France.', b); }
  }));
  if (s.act === 'retell') {
    const n = EASY ? 4 : 6;
    $$('[data-order]').forEach(b => onTap(b, () => {
      const want = ORDER[retell.length].id;
      if (b.dataset.order === want) {
        retell.push(want); SFX.tap();
        if (retell.length === n) { SFX.chime(); speak('Yes. That is Lafayette\'s voyage in order.', $('#helpBtn')); }
        renderScene.quiet = true; renderScene();
      } else { b.classList.add('bad'); SFX.oops(); speak('Think what happened first.', b); }
    }));
  }
  if (s.act === 'review') {
    const item = REVIEW[reviewI];
    if (!item) return;
    $$('[data-ans]').forEach(b => onTap(b, () => {
      if (b.dataset.ans === item.a || (EASY && b.dataset.ans === item.easy[0])) {
        b.classList.add('on'); reviewScore++; SFX.chime();
        speak(item.say, b);
        setTimeout(() => { reviewI++; renderScene.quiet = true; renderScene(); }, 700);
      } else { b.classList.add('bad'); SFX.oops(); speak('Try another answer. ' + item.q, b); }
    }));
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function go(delta) {
  const next = I + delta;
  if (next < 0 || next >= SCENES.length) return;
  if (delta > 0 && needsAction(SCENES[I])) { toast('Finish this part first.'); return; }
  I = next; SFX.tap();
  if (SCENES[I].act === 'retell') retellDeck = [];
  renderScene();
}

onTap($('#startBtn'), () => {
  SFX.tap(); I = 0; mapStep = 0; retell = []; retellDeck = []; reviewI = 0; reviewScore = 0;
  needsAction.shipDone = false; needsAction.careDone = false; needsAction.whyDone = false;
  showPlay();
});
onTap($('#homeBtn'), () => { SFX.tap(); showHome(); });
onTap($('#homeSpeak'), () => speak('Lafayette\'s Voyage to America. A 19-year-old marquis bought the ship La Victoire, sailed in 1777, met Washington, and became the hero of two worlds. Easy tap is for little hands.', $('#homeSpeak')));
onTap($('#helpBtn'), () => speak(lastSay || SCENES[I].say, $('#helpBtn')));
onTap($('#prevBtn'), () => go(-1));
onTap($('#nextBtn'), () => go(1));
onTap($('#creditsBtn'), () => openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><h2>About this story</h2><p>Gilbert du Motier, Marquis de Lafayette, was born in 1757. In 1777, at 19, he bought the ship La Victoire and sailed to America. He served without pay, met George Washington, was wounded at Brandywine, stayed at Valley Forge, and commanded troops at Yorktown in 1781.</p><p>France allied with the United States in 1778 and sent ships, soldiers, and money. Lafayette is called the hero of two worlds because his life joined America and France.</p><p>Custom picture-book illustrations for Stewart Homeschooling Resources. Sounds are made in the browser. Narration uses this device’s built-in voice.</p>`));

document.body.dataset.view = 'home';
