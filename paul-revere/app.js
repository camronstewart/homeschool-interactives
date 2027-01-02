'use strict';

const POEM = [
  'Listen, my children, and you shall hear',
  'Of the midnight ride of Paul Revere,',
  'On the eighteenth of April, in Seventy-Five:',
  'Hardly a man is now alive',
  'Who remembers that famous day and year.',
  'He said to his friend,—“If the British march',
  'By land or sea from the town to-night,',
  'Hang a lantern aloft in the belfry-arch',
  'Of the North-Church-tower, as a signal-light,—',
  'One if by land, and two if by sea;',
  'And I on the opposite shore will be,',
  'Ready to ride and spread the alarm',
  'Through every Middlesex village and farm,',
  'For the country-folk to be up and to arm.”',
  'Then he said good-night, and with muffled oar',
  'Silently rowed to the Charlestown shore,',
  'Just as the moon rose over the bay,',
  'Where swinging wide at her moorings lay',
  'The Somersett, British man-of-war.'
];

const ORDER = [
  { id: 'plan', t: 'The lantern plan', img: 'img/lanterns.webp' },
  { id: 'lights', t: 'Two lanterns shine', img: 'img/hero.webp' },
  { id: 'row', t: 'Row to Charlestown', img: 'img/row.webp' },
  { id: 'ride', t: 'Ride to Lexington', img: 'img/ride.webp' },
  { id: 'friends', t: 'Dawes and Prescott', img: 'img/lexington.webp' },
  { id: 'stop', t: 'Prescott rides on', img: 'img/capture.webp' }
];

const REVIEW = [
  { q: 'How many lanterns meant the British were coming by sea?', easy: ['One', 'Two'], all: ['One', 'Two', 'Three'], a: 'Two', say: 'Two lanterns meant by sea.' },
  { q: 'Who waited on the Charlestown shore?', easy: ['Paul Revere', 'King George'], all: ['Paul Revere', 'King George', 'Lafayette'], a: 'Paul Revere', say: 'Paul Revere waited in Charlestown.' },
  { q: 'Who also rode that night, leaving Boston by land?', easy: ['William Dawes', 'A pirate'], all: ['William Dawes', 'A pirate', 'Christopher Columbus'], a: 'William Dawes', say: 'William Dawes rode out by land.' },
  { q: 'Who reached Concord after Revere was stopped?', easy: ['Samuel Prescott', 'The church bell'], all: ['Samuel Prescott', 'The church bell', 'A sailor on the Somerset'], a: 'Samuel Prescott', say: 'Doctor Samuel Prescott rode on to Concord.' },
  { q: 'Longfellow’s poem starts, “Listen, my children, and you shall hear” of whose ride?', easy: ['Paul Revere', 'A dragon'], all: ['Paul Revere', 'A dragon', 'A pirate king'], a: 'Paul Revere', say: 'The poem is about Paul Revere’s midnight ride.' },
  { q: 'Did Paul Revere ride all the way to Concord alone?', easy: ['No', 'Yes'], all: ['No, friends rode too, and he was stopped', 'Yes, he rode alone the whole way'], a: 'No, friends rode too, and he was stopped', say: 'The real night had more riders. Revere was stopped before Concord.' }
];

const SCENES = [
  {
    id: 'listen', img: 'hero.webp', title: 'Listen, my children',
    say: 'Listen, my children, and you shall hear of the midnight ride of Paul Revere. On the eighteenth of April, in 1775, friends hung lanterns in a Boston church, and riders warned the towns.',
    more: 'This is the real night, and also the famous poem. Poetry Corner has the first stanzas. We will keep those lines the same.'
  },
  {
    id: 'plan', img: 'lanterns.webp', title: 'One if by land, two if by sea',
    say: 'Paul Revere told a friend: if the British march by land or sea from Boston tonight, hang a lantern in the North Church tower. One if by land, and two if by sea.',
    more: 'The church is Christ Church, often called the Old North Church. Revere would watch from Charlestown, across the river.',
    act: 'plan'
  },
  {
    id: 'lights', img: 'hero.webp', title: 'Hang the lanterns',
    say: 'The British troops crossed the Charles River by boat. That meant two lanterns. Tap to hang both lights in the belfry.',
    more: 'Sexton Robert Newman and Captain John Pulling helped show the signal. Two lights shone for a short time, long enough for friends in Charlestown to see.',
    act: 'lanterns'
  },
  {
    id: 'signal', img: 'signal.webp', title: 'The lights across the water',
    say: 'On the Charlestown shore, friends saw two lanterns. The message was clear: the soldiers were coming by sea, across the river.',
    more: 'Revere had already arranged this signal so the warning could still go out if he could not leave Boston himself.'
  },
  {
    id: 'row', img: 'row.webp', title: 'Muffled oars',
    say: 'Then he said good-night, and with muffled oar, silently rowed to the Charlestown shore. The British ship Somerset sat in the moonlit bay.',
    more: 'Longfellow spells the ship Somersett. The real ship was HMS Somerset. Two friends rowed Revere across.',
    act: 'row'
  },
  {
    id: 'ride', img: 'map.webp', title: 'The ride to Lexington',
    say: 'Revere borrowed a horse and rode through Medford toward Lexington. Tap each stop on the night road.',
    more: 'He warned people along the way: the Regulars are coming out. Lexington was where Samuel Adams and John Hancock were staying.',
    act: 'ride'
  },
  {
    id: 'friends', img: 'lexington.webp', title: 'Dawes and Prescott',
    say: 'Paul Revere did not ride alone. William Dawes left Boston by land, over Boston Neck. In Lexington they met, warned Adams and Hancock, and rode on with Doctor Samuel Prescott.',
    more: 'The poem makes it sound like one rider. The real night was a team of messengers.'
  },
  {
    id: 'stop', img: 'capture.webp', title: 'Stopped on the road',
    say: 'Near Lincoln, a British patrol stopped Paul Revere. Dawes turned back. Prescott jumped his horse over a wall and rode on to Concord.',
    more: 'Concord was warned. At dawn the next day, the fighting at Lexington and Concord began the Revolutionary War. We tell that part gently.',
    act: 'stop'
  },
  {
    id: 'poem', img: 'poem.webp', title: 'Tap the galloping poem',
    say: 'Longfellow wrote the poem with a galloping beat, like a horse on a midnight road. Tap along with each line.',
    more: 'Listen, my children, and you shall hear, of the midnight ride of Paul Revere.',
    act: 'poem'
  },
  {
    id: 'retell', img: 'dawn.webp', title: 'Retell the night in order',
    say: 'Can you retell the night in order? Tap the pictures from first to last.',
    more: 'First the plan, then the lanterns, then the river, then the ride, then the other riders, then Prescott reaching Concord.',
    act: 'retell'
  },
  {
    id: 'review', img: 'ride.webp', title: 'Remember and mix',
    say: 'A few mixed questions from the whole night. Listen, then tap the answer.',
    more: 'These questions jump back to lanterns, riders, and the poem.',
    act: 'review'
  },
  {
    id: 'done', img: 'dawn.webp', title: 'You can retell the night',
    say: 'Now you can retell the night: two lanterns, a quiet boat, a ride to Lexington, friends on the road, and a galloping poem.',
    more: 'On Friday you can dim the lights, hold up pretend lanterns, and say the opening lines together.'
  }
];

let CUR = 'home', I = 0, lanterns = 0, rideStep = 0, poemI = 0, beats = 0, retell = [], reviewI = 0, reviewScore = 0;
let retellDeck = [];
const NEED_BEATS = 4;

function showHome() {
  CUR = 'home'; document.body.dataset.view = 'home';
  $('#v-home').classList.add('on'); $('#v-play').classList.remove('on');
  stopSpeak();
}
function showPlay() {
  CUR = 'play'; document.body.dataset.view = 'play';
  $('#v-home').classList.remove('on'); $('#v-play').classList.add('on');
  renderScene();
}
window.renderScene = renderScene;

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
  if (s.act === 'plan') return !$('#caption') || !needsAction.planDone;
  if (s.act === 'lanterns') return lanterns < 2;
  if (s.act === 'row') return !needsAction.rowDone;
  if (s.act === 'ride') return rideStep < 3;
  if (s.act === 'poem') return poemI < (EASY ? 3 : 6);
  if (s.act === 'retell') return retell.length < (EASY ? 4 : 6);
  if (s.act === 'review') return reviewI < (EASY ? 3 : REVIEW.length);
  return false;
}

function actionHTML(s) {
  if (s.act === 'plan') {
    return `<div class="choices">
      <button class="choice" data-plan="1">One lantern: by land</button>
      <button class="choice" data-plan="2">Two lanterns: by sea</button>
    </div>`;
  }
  if (s.act === 'lanterns') {
    return `<div class="lantern-row">
      <button class="lantern-btn ${lanterns > 0 ? 'lit' : ''}" data-lantern="1" aria-label="Hang first lantern"><svg><use href="#i-lantern"/></svg></button>
      <button class="lantern-btn ${lanterns > 1 ? 'lit' : ''}" data-lantern="2" aria-label="Hang second lantern"><svg><use href="#i-lantern"/></svg></button>
    </div><p>${lanterns} of 2 lanterns hanging</p>`;
  }
  if (s.act === 'row') return `<button class="go-btn" id="rowBtn">Row with muffled oars</button>`;
  if (s.act === 'poem') {
    const line = POEM[Math.min(poemI, POEM.length - 1)];
    return `<p class="poem-line">${line}</p><div class="beats">${[0,1,2,3].map(i => `<button class="beat-btn ${i < beats ? 'hit' : ''}" data-beat="${i}" aria-label="Gallop beat ${i + 1}">${i + 1}</button>`).join('')}</div><p>Tap ${NEED_BEATS} galloping beats.</p>`;
  }
  if (s.act === 'retell') {
    const n = EASY ? 4 : 6;
    if (retellDeck.length !== n) retellDeck = shuffle(ORDER.slice(0, n));
    return `<div class="order-grid">${retellDeck.map(c => `<button class="order-card ${retell.includes(c.id) ? 'on' : ''}" data-order="${c.id}"><img src="${c.img}" alt=""><b>${c.t}</b></button>`).join('')}</div><p>${retell.length} of ${n} in order</p>`;
  }
  if (s.act === 'review') {
    const item = REVIEW[reviewI];
    if (!item) return `<p>You remembered the night. ${reviewScore} answers felt sure.</p>`;
    const opts = EASY ? item.easy : item.all;
    return `<p><b>${item.q}</b></p><div class="choices">${opts.map(o => `<button class="choice" data-ans="${o}">${o}</button>`).join('')}</div>`;
  }
  if (s.act === 'stop') return `<p>Prescott reached Concord. The warning got through.</p>`;
  return '';
}

function hotspotHTML(s) {
  if (s.act !== 'ride') return '';
  const pins = [
    { x: 28, y: 62, t: 'Charlestown' },
    { x: 52, y: 48, t: 'Medford' },
    { x: 74, y: 38, t: 'Lexington' }
  ];
  return `<div class="map-pins">${pins.map((p, i) => `<button class="pin ${i < rideStep ? 'done' : ''}" data-pin="${i}" style="left:${p.x}%;top:${p.y}%">${p.t}</button>`).join('')}</div>`;
}

function bindAction(s) {
  if (s.act === 'plan') {
    $$('[data-plan]').forEach(b => onTap(b, () => {
      SFX.tap();
      if (b.dataset.plan === '2') {
        b.classList.add('on'); needsAction.planDone = true;
        speak('Yes. Two lanterns meant by sea. That is what happened.', b);
        SFX.chime(); $('#nextBtn').disabled = false;
      } else {
        b.classList.add('bad');
        speak('One lantern meant by land. That night the soldiers crossed by boat, so the signal was two.', b);
        SFX.oops();
      }
    }));
  }
  if (s.act === 'lanterns') {
    $$('[data-lantern]').forEach(b => onTap(b, () => {
      const n = +b.dataset.lantern;
      if (n === lanterns + 1) {
        lanterns = n; SFX.lantern(); renderScene.quiet = true; renderScene();
        if (lanterns === 2) { speak('Two lanterns shine. The British are coming by sea.', $('#helpBtn')); SFX.chime(); }
      } else if (n <= lanterns) SFX.tap();
      else { speak('Hang the first lantern, then the second.', b); SFX.oops(); }
    }));
  }
  if (s.act === 'row') {
    onTap($('#rowBtn'), () => {
      needsAction.rowDone = true; SFX.oar(); SFX.oar();
      speak('The boat slips across the dark river.', $('#rowBtn'));
      $('#nextBtn').disabled = false;
    });
  }
  if (s.act === 'ride') {
    $$('[data-pin]').forEach(b => onTap(b, () => {
      const n = +b.dataset.pin;
      if (n === rideStep) {
        rideStep++; SFX.gallop(); renderScene.quiet = true; renderScene();
        const names = ['Charlestown. The ride begins.', 'Medford. Wake the village.', 'Lexington. Adams and Hancock are here.'];
        speak(names[n], $('#helpBtn'));
        if (rideStep === 3) SFX.chime();
      } else if (n < rideStep) SFX.tap();
      else { speak('Follow the road in order.', b); SFX.oops(); }
    }));
  }
  if (s.act === 'poem') {
    $$('[data-beat]').forEach(b => onTap(b, () => {
      if (+b.dataset.beat === beats) {
        beats++; SFX.hoof();
        if (beats >= NEED_BEATS) {
          poemI++; beats = 0;
          if (poemI >= (EASY ? 3 : 6)) { SFX.chime(); speak(POEM[0] + ' ' + POEM[1], $('#helpBtn')); }
        }
        renderScene.quiet = true; renderScene();
      } else SFX.oops();
    }));
  }
  if (s.act === 'retell') {
    const n = EASY ? 4 : 6;
    $$('[data-order]').forEach(b => onTap(b, () => {
      const want = ORDER[retell.length].id;
      if (b.dataset.order === want) {
        retell.push(want); SFX.tap();
        if (retell.length === n) { SFX.chime(); speak('Yes. That is the night in order.', $('#helpBtn')); }
        renderScene.quiet = true; renderScene();
      } else { b.classList.add('bad'); SFX.oops(); speak('Think what happened first.', b); }
    }));
  }
  if (s.act === 'review') {
    const item = REVIEW[reviewI];
    if (!item) return;
    $$('[data-ans]').forEach(b => onTap(b, () => {
      if (b.dataset.ans === item.a || item.a.startsWith(b.dataset.ans)) {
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

onTap($('#startBtn'), () => { SFX.tap(); I = 0; lanterns = 0; rideStep = 0; poemI = 0; beats = 0; retell = []; retellDeck = []; reviewI = 0; reviewScore = 0; needsAction.planDone = false; needsAction.rowDone = false; showPlay(); });
onTap($('#homeBtn'), () => { SFX.tap(); showHome(); });
onTap($('#homeSpeak'), () => speak('Paul Revere\'s Midnight Ride. Hang one or two lanterns, ride from Charlestown to Lexington, meet Dawes and Prescott, and tap the galloping poem. Easy tap is for little hands.', $('#homeSpeak')));
onTap($('#helpBtn'), () => speak(lastSay || SCENES[I].say, $('#helpBtn')));
onTap($('#prevBtn'), () => go(-1));
onTap($('#nextBtn'), () => go(1));
onTap($('#creditsBtn'), () => openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><h2>About this story</h2><p>April 18–19, 1775. Two lanterns in Christ Church, called the Old North Church, signaled that British troops were crossing the Charles River. Paul Revere rowed to Charlestown and rode toward Lexington. William Dawes rode by land. Doctor Samuel Prescott carried the warning to Concord after Revere was stopped.</p><p>Henry Wadsworth Longfellow’s 1861 poem “Paul Revere’s Ride” is public domain. The opening lines match Poetry Corner. The poem is a famous telling; this activity also tells the real riders.</p><p>Custom picture-book illustrations for Stewart Homeschooling Resources. Sounds are made in the browser. Narration uses this device’s built-in voice.</p>`));

document.body.dataset.view = 'home';
