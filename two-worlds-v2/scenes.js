'use strict';
/* Two Worlds, One Night (v2) — Home + 4 Full-Bleed Illustrated Storybook Scenes */

/* ==================== HOME COVER & ABOUT MODAL ==================== */
const HOME_SPEAK = "Welcome to Two Worlds, One Night! On the night Jesus was born in Bethlehem, the sky stayed bright all night long in the land of Zarahemla, far across the sea. Tap a picture to begin. Tap the speaker any time to hear me talk. Two Night Skies. Samuel's Five Signs. Who Heard the Good News?. One Savior for the Whole World.";

onTap($('#homeSpeak'), () => speak(HOME_SPEAK, $('#homeSpeak')));
$$('.chap-plate').forEach(btn => {
  onTap(btn, () => go(btn.dataset.go));
});

onTap($('#aboutBtn'), () => {
  SFX.tap();
  openModal(`
    <button class="modal-close" type="button" aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <div class="about-body">
      <h3>About Two Worlds, One Night (v2)</h3>
      <p>This illustrated storybook edition was created for <strong>Stewart Homeschooling Resources</strong> to help children experience the night Jesus Christ was born across two hemispheres at once.</p>
      <p>In <strong>Bethlehem</strong> (Luke 2), shepherds kept watch over their flocks under a dark Judean night sky until an angel and a multitude of the heavenly host announced the birth of the Savior.</p>
      <p>Far across the sea in <strong>Zarahemla</strong> (Helaman 14 &amp; 3 Nephi 1), believers watched and prayed for the five signs prophesied by Samuel the Lamanite: when the sun went down, there was no darkness, and a new star shone in the sky.</p>
      <p><em>Two worlds, one night, one Savior—Jesus Christ came for every child of God, everywhere.</em></p>
    </div>
  `);
});

/* ==================== SCENE 1: TWO NIGHT SKIES (PAINTED REVEAL SLIDER) ==================== */
const SKY_MOMENTS = [
  {
    k: 'day', t: 'Afternoon', short: 'Afternoon',
    beth: 'It is afternoon in Bethlehem, the little town where King David was born long ago.',
    zar: 'Five years ago, the prophet Samuel the Lamanite stood on the wall of Zarahemla. He promised that in five years, Jesus Christ would come into the world, and he told the signs to watch for.',
    bAtmos: 'linear-gradient(180deg, rgba(162, 206, 245, 0.42) 0%, rgba(255, 232, 184, 0.25) 100%)',
    zAtmos: 'linear-gradient(180deg, rgba(168, 214, 246, 0.26) 0%, rgba(255, 239, 198, 0.16) 100%)'
  },
  {
    k: 'set', t: 'Sunset', short: 'Sunset',
    beth: 'The sun begins to go down over the hills of Judea. Shepherds are out in the fields, watching their flocks.',
    zar: 'The sun begins to go down over Zarahemla. The believers are watching the sky. Will Samuel’s words come true?',
    bAtmos: 'linear-gradient(180deg, rgba(186, 98, 52, 0.34) 0%, rgba(255, 178, 92, 0.28) 60%, rgba(35, 22, 42, 0.25) 100%)',
    zAtmos: 'linear-gradient(180deg, rgba(255, 152, 74, 0.24) 0%, rgba(255, 206, 120, 0.14) 100%)'
  },
  {
    k: 'night', t: 'Night', short: 'Night',
    beth: 'Night comes to Bethlehem. The shepherds keep watch over their flock by night, just as Luke tells us.',
    zar: 'In Zarahemla, the believers are praying. Some people said that if the sign did not come, the believers would be put to death. Still, they kept watching and praying.',
    bAtmos: 'linear-gradient(180deg, rgba(4, 9, 28, 0.42) 0%, rgba(8, 14, 38, 0.22) 100%)',
    zAtmos: 'linear-gradient(180deg, rgba(255, 214, 130, 0.12) 0%, rgba(255, 236, 178, 0.08) 100%)'
  },
  {
    k: 'angel', t: 'The Angel & the Voice', short: 'Angel & Voice',
    beth: 'Look! The angel of the Lord came upon the shepherds, and the glory of the Lord shone round about them, and they were sore afraid. The angel said, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.',
    zar: 'Nephi, the son of Nephi, went out and bowed down and prayed mightily for his people. And the voice of the Lord came to him: Lift up your head and be of good cheer; for behold, the time is at hand, and on this night shall the sign be given, and on the morrow come I into the world.',
    bAtmos: 'radial-gradient(circle at 66% 18%, rgba(255, 246, 204, 0.48) 0%, rgba(255, 219, 122, 0.15) 38%, rgba(7, 13, 35, 0.16) 100%)',
    zAtmos: 'radial-gradient(circle at 66% 20%, rgba(255, 248, 210, 0.45) 0%, rgba(255, 216, 118, 0.16) 45%, transparent 100%)'
  },
  {
    k: 'sign', t: 'The Sign', short: 'The Sign',
    beth: 'Suddenly there was with the angel a multitude of the heavenly host, praising God and saying, Glory to God in the highest, and on earth peace, good will toward men.',
    zar: 'At the going down of the sun, there was no darkness! The night was as light as if it were midday. Slide back and forth and watch: the sun goes down, but the sky stays bright.',
    bAtmos: 'radial-gradient(circle at 66% 16%, rgba(255, 249, 218, 0.42) 0%, rgba(255, 218, 126, 0.12) 48%, transparent 100%)',
    zAtmos: 'linear-gradient(180deg, rgba(255, 245, 194, 0.34) 0%, rgba(255, 219, 122, 0.16) 100%)'
  },
  {
    k: 'star', t: 'The New Star', short: 'New Star',
    beth: 'The shepherds said, Let us now go even unto Bethlehem. They came with haste and found Mary and Joseph, and the babe lying in a manger.',
    zar: 'And behold, a new star appeared, just as the prophets had said. It was a day and a night and a day, as if it were one day. Jesus was coming into the world!',
    bAtmos: 'radial-gradient(circle at 66% 15%, rgba(255, 252, 232, 0.38) 0%, transparent 55%)',
    zAtmos: 'radial-gradient(circle at 66% 15%, rgba(255, 252, 232, 0.42) 0%, transparent 58%)'
  }
];

const SKY = {
  split: 50,
  moment: 4, // start on "The Sign" so the dramatic night-vs-bright contrast shines immediately!
  focus: 'both',
  playing: false,
  timer: null
};

const skyWrap = $('#skyCanvasWrap');
const skyDivider = $('#skyDivider');

function setSkySplit(pct, animate = false) {
  SKY.split = clamp(pct, 10, 90);
  if (animate) {
    skyWrap.style.transition = 'none';
    $('#skyBethLayer').style.transition = 'clip-path 0.38s cubic-bezier(.22,.8,.28,1)';
    skyDivider.style.transition = 'left 0.38s cubic-bezier(.22,.8,.28,1)';
  } else {
    $('#skyBethLayer').style.transition = 'none';
    skyDivider.style.transition = 'none';
  }
  skyWrap.style.setProperty('--split', SKY.split.toFixed(1) + '%');
  skyDivider.setAttribute('aria-valuenow', String(Math.round(SKY.split)));
  $('#hotBeth').style.opacity = SKY.split < 22 ? '0.28' : '1';
  $('#hotZar').style.opacity = SKY.split > 78 ? '0.28' : '1';
}

function skySay(mIdx, sideOverride = null) {
  const m = SKY_MOMENTS[mIdx];
  const side = sideOverride || SKY.focus;
  if (side === 'beth') return 'Bethlehem. ' + m.beth;
  if (side === 'zar') return 'Zarahemla. ' + m.zar;
  return 'Bethlehem. ' + m.beth + ' Zarahemla. ' + m.zar;
}

function renderSkyCard(sideOverride = null) {
  const m = SKY_MOMENTS[SKY.moment];
  const side = sideOverride || SKY.focus;
  const tagCls = side === 'beth' ? 'beth' : side === 'zar' ? 'zar' : 'both';
  const tagTxt = side === 'beth' ? 'Bethlehem' : side === 'zar' ? 'Zarahemla' : 'Both Worlds';
  const textHtml = side === 'beth'
    ? m.beth
    : side === 'zar'
      ? m.zar
      : `<strong>Bethlehem:</strong> ${m.beth} &nbsp;&middot;&nbsp; <strong>Zarahemla:</strong> ${m.zar}`;
  const card = $('#skyCard');
  card.innerHTML = `
    ${speakBtnHTML()}
    <div class="rib-body">
      <div class="rib-head">
        <span class="rib-title">${m.t}</span>
        <span class="rib-tag ${tagCls}">${tagTxt}</span>
      </div>
      <p class="rib-text">${textHtml}</p>
    </div>
  `;
  onTap(card.querySelector('.mini-speak'), e => {
    e.stopPropagation();
    speak(skySay(SKY.moment, side), card.querySelector('.mini-speak'));
  });
}

function setSkyMoment(idx, withChime = true) {
  SKY.moment = clamp(idx, 0, SKY_MOMENTS.length - 1);
  const m = SKY_MOMENTS[SKY.moment];
  $('#bethAtmos').style.background = m.bAtmos;
  $('#zarAtmos').style.background = m.zAtmos;
  $$('#skyMoments .mom-btn').forEach((b, i) => {
    b.classList.toggle('on', i === SKY.moment);
    b.setAttribute('aria-selected', i === SKY.moment ? 'true' : 'false');
  });
  renderSkyCard();
  if (withChime) SFX.woodChime();
}

function stopSkyPlay() {
  SKY.playing = false;
  clearInterval(SKY.timer);
  SKY.timer = null;
  const btn = $('#skyPlay');
  if (btn) btn.innerHTML = '<svg><use href="#i-play"/></svg><span>Play</span>';
}

function toggleSkyPlay() {
  if (SKY.playing) {
    stopSkyPlay();
    SFX.tap();
    return;
  }
  SFX.tap();
  SKY.playing = true;
  $('#skyPlay').innerHTML = '<svg><use href="#i-pause"/></svg><span>Pause</span>';
  if (SKY.moment >= SKY_MOMENTS.length - 1) setSkyMoment(0, false);
  SKY.timer = setInterval(() => {
    if (CUR !== 'sky') { stopSkyPlay(); return; }
    if (SKY.moment < SKY_MOMENTS.length - 1) {
      setSkyMoment(SKY.moment + 1, true);
    } else {
      stopSkyPlay();
    }
  }, 3200);
}

// Build moment pills
$('#skyMoments').innerHTML = SKY_MOMENTS.map((m, i) =>
  `<button class="mom-btn${i === SKY.moment ? ' on' : ''}" type="button" role="tab" data-m="${i}">${m.short}</button>`
).join('');
$$('#skyMoments .mom-btn').forEach(b => {
  onTap(b, () => {
    stopSkyPlay();
    setSkyMoment(Number(b.dataset.m), true);
  });
});
onTap($('#skyPlay'), toggleSkyPlay);

// Focus switcher buttons
$$('.sky-focus-bar .f-btn').forEach(btn => {
  onTap(btn, () => {
    SFX.woodChime();
    SKY.focus = btn.dataset.focus;
    $$('.sky-focus-bar .f-btn').forEach(x => x.classList.toggle('on', x === btn));
    if (SKY.focus === 'beth') setSkySplit(82, true);
    else if (SKY.focus === 'zar') setSkySplit(18, true);
    else setSkySplit(50, true);
    renderSkyCard();
  });
});

// Painted hotspots
onTap($('#hotBeth'), e => {
  e.stopPropagation();
  SFX.woodChime();
  SKY.focus = 'beth';
  $$('.sky-focus-bar .f-btn').forEach(x => x.classList.toggle('on', x.dataset.focus === 'beth'));
  setSkySplit(78, true);
  renderSkyCard('beth');
  speak(skySay(SKY.moment, 'beth'), $('#skyCard .mini-speak'));
});
onTap($('#hotZar'), e => {
  e.stopPropagation();
  SFX.woodChime();
  SKY.focus = 'zar';
  $$('.sky-focus-bar .f-btn').forEach(x => x.classList.toggle('on', x.dataset.focus === 'zar'));
  setSkySplit(22, true);
  renderSkyCard('zar');
  speak(skySay(SKY.moment, 'zar'), $('#skyCard .mini-speak'));
});

// Pointer drag on reveal divider
(function bindRevealSlider() {
  let dragging = false, lastBucket = 5;
  function updateFromX(clientX) {
    const r = skyWrap.getBoundingClientRect();
    if (!r.width) return;
    const pct = ((clientX - r.left) / r.width) * 100;
    setSkySplit(pct, false);
    const bucket = Math.round(SKY.split / 15);
    if (bucket !== lastBucket) {
      lastBucket = bucket;
      SFX.woodChime();
    }
  }
  skyDivider.addEventListener('pointerdown', e => {
    dragging = true;
    unlockAudio();
    skyDivider.classList.add('dragging');
    skyDivider.setPointerCapture(e.pointerId);
    updateFromX(e.clientX);
  });
  skyDivider.addEventListener('pointermove', e => {
    if (!dragging) return;
    updateFromX(e.clientX);
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    skyDivider.classList.remove('dragging');
    SKY.focus = SKY.split > 68 ? 'beth' : SKY.split < 32 ? 'zar' : 'both';
    $$('.sky-focus-bar .f-btn').forEach(x => x.classList.toggle('on', x.dataset.focus === SKY.focus));
    renderSkyCard();
  };
  skyDivider.addEventListener('pointerup', endDrag);
  skyDivider.addEventListener('pointercancel', endDrag);
  skyDivider.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { setSkySplit(SKY.split - 8, true); SFX.woodChime(); }
    if (e.key === 'ArrowRight') { setSkySplit(SKY.split + 8, true); SFX.woodChime(); }
  });
})();

registerView('sky', {
  t: 'Two Night Skies',
  ico: 'i-moon',
  help: 'Here are two skies at the very same time. On the left is Bethlehem, where Jesus was born. On the right is Zarahemla, far across the sea. Slide the sun, or press play, to watch the day turn into night. In Bethlehem the sky grows dark, but in Zarahemla the night stays bright! Tap a sky to hear its story.',
  enter() {
    setSkySplit(SKY.split, false);
    setSkyMoment(SKY.moment, false);
  },
  leave() { stopSkyPlay(); }
});

/* ==================== SCENE 2: SAMUEL'S FIVE SIGNS ==================== */
const SIGNS = [
  {
    k: 'night', roman: 'I',
    p: 'There shall be no darkness',
    pd: 'In the night before He comes, there shall be no darkness. It shall seem to people as if it were day. (Helaman 14:3)',
    f: 'The night stayed light',
    fd: 'At the going down of the sun there was no darkness. All that night it was as light as though it was midday. (3 Nephi 1:15, 19)',
    say: 'Samuel said there would be no darkness in the night before Jesus came. And it happened! When the sun went down in Zarahemla, there was no darkness. The night was as light as midday.'
  },
  {
    k: 'days', roman: 'II',
    p: 'A day and a night and a day',
    pd: 'There shall be one day and a night and a day, as if it were one day and there were no night. (Helaman 14:4)',
    f: 'Two days and a night, with no dark',
    fd: 'The people saw the sun rise and the sun set, and still the night was not dark. It was as if it were one long day. (3 Nephi 1:15–19)',
    say: 'Samuel said there would be a day and a night and a day, as if it were one day. And it happened! The people saw the sun rise and set, but the night was never dark.'
  },
  {
    k: 'star', roman: 'III',
    p: 'A new star shall arise',
    pd: 'There shall a new star arise, such a one as ye never have beheld. (Helaman 14:5)',
    f: 'A new star appeared',
    fd: 'And it came to pass also that a new star did appear, according to the word. (3 Nephi 1:21)',
    say: 'Samuel said a new star would arise, one that no one had ever seen before. And it happened! A new star appeared, according to the word.'
  },
  {
    k: 'lights', roman: 'IV',
    p: 'Great lights in heaven',
    pd: 'There shall be great lights in heaven, and many signs and wonders. (Helaman 14:3, 6)',
    f: 'The heavens were filled with light',
    fd: 'The whole night was filled with light, and the people were astonished at the great sign in the heavens. (3 Nephi 1)',
    say: 'Samuel said there would be great lights in heaven. And it happened! The heavens were filled with light, and the people were astonished.'
  },
  {
    k: 'born', roman: 'V',
    p: 'The Son of God cometh',
    pd: 'In five years the Son of God cometh, to redeem all those who believe on His name. (Helaman 14:2)',
    f: 'The Lord’s words were fulfilled',
    fd: 'The Lord said, On the morrow come I into the world. And all things came to pass, every whit, according to the words of the prophets. (3 Nephi 1:13, 20)',
    say: 'Samuel promised that in five years, the Son of God would come. And it happened! The Lord told Nephi, On the morrow come I into the world. Every word of the prophets came true.'
  }
];

const SIGNS_HELP = 'Samuel the Lamanite stood on the wall and told the people what signs would come when Jesus was born. Tap a sign Samuel prophesied on the left. Then tap the card on the right that shows what happened in Zarahemla. Find all five!';
const SIGNS_ALL_DONE = 'You found all five signs! Every word Samuel prophesied came true. Heavenly Father keeps His promises, and Jesus Christ came into the world just as the prophets said.';

const SG = { picked: null, done: new Set(), order: [2, 0, 4, 1, 3], msg: SIGNS_HELP, title: 'Match Samuel’s Five Signs' };

function signsCount() {
  if (CUR !== 'signs') return;
  $('#tbExtra').innerHTML = `<div class="count-pill"><svg><use href="#i-scroll"/></svg>${SG.done.size} / ${SIGNS.length}</div>`;
}

function renderSignsRibbon() {
  const rib = $('#signsRibbon');
  rib.innerHTML = `
    ${speakBtnHTML()}
    <div class="rib-body">
      <div class="rib-head"><span class="rib-title">${SG.title}</span></div>
      <p class="rib-text">${SG.msg}</p>
    </div>
  `;
  onTap(rib.querySelector('.mini-speak'), () => speak(SG.msg, rib.querySelector('.mini-speak')));
}

function renderSignsBoard() {
  $('#signsLeft').innerHTML = SIGNS.map((s, i) => {
    const isDone = SG.done.has(i);
    const isPicked = SG.picked === i;
    return `
      <button class="sign-card${isDone ? ' done' : ''}${isPicked ? ' picked' : ''}" type="button" data-side="l" data-i="${i}">
        <span class="sign-seal">${isDone ? '<svg><use href="#i-check"/></svg>' : s.roman}</span>
        <span class="sign-copy"><strong>${s.p}</strong><span>${s.pd}</span></span>
      </button>
    `;
  }).join('');

  $('#signsRight').innerHTML = SG.order.map(i => {
    const s = SIGNS[i];
    const isDone = SG.done.has(i);
    return `
      <button class="sign-card${isDone ? ' done' : ''}" type="button" data-side="r" data-i="${i}">
        <span class="sign-seal">${isDone ? '<svg><use href="#i-check"/></svg>' : '<svg><use href="#i-star8"/></svg>'}</span>
        <span class="sign-copy"><strong>${s.f}</strong><span>${s.fd}</span></span>
      </button>
    `;
  }).join('');

  $$('#signsLeft .sign-card').forEach(btn => {
    onTap(btn, () => {
      const i = Number(btn.dataset.i);
      if (SG.done.has(i)) {
        SFX.woodChime();
        SG.title = SIGNS[i].p;
        SG.msg = SIGNS[i].say;
        renderSignsRibbon();
        speak(SG.msg, $('#signsRibbon .mini-speak'));
        return;
      }
      SFX.tap();
      SG.picked = i;
      SG.title = 'Samuel prophesied:';
      SG.msg = `Samuel said: ${SIGNS[i].p}. Now find what happened in Zarahemla!`;
      renderSignsBoard();
      renderSignsRibbon();
      speak(SG.msg, $('#signsRibbon .mini-speak'));
    });
  });

  $$('#signsRight .sign-card').forEach(btn => {
    onTap(btn, () => {
      const i = Number(btn.dataset.i);
      if (SG.done.has(i)) return;
      if (SG.picked === null) {
        SFX.oops();
        SG.title = 'Start on the left';
        SG.msg = 'First tap one of Samuel’s signs on the left. Then find what happened.';
        renderSignsRibbon();
        speak(SG.msg, $('#signsRibbon .mini-speak'));
        return;
      }
      if (SG.picked === i) {
        SG.done.add(i);
        SG.picked = null;
        SFX.harp();
        signsCount();
        if (SG.done.size === SIGNS.length) {
          SG.title = 'All Five Signs Fulfilled!';
          SG.msg = SIGNS_ALL_DONE;
          renderSignsBoard();
          renderSignsRibbon();
          SFX.joy();
          confetti(85);
          speak(SIGNS_ALL_DONE, $('#signsRibbon .mini-speak'));
        } else {
          SG.title = 'Prophecy Fulfilled!';
          SG.msg = SIGNS[i].say;
          renderSignsBoard();
          renderSignsRibbon();
          speak(SG.msg, $('#signsRibbon .mini-speak'));
        }
      } else {
        SFX.oops();
        btn.classList.add('wrong');
        setTimeout(() => btn.classList.remove('wrong'), 420);
        const target = SIGNS[SG.picked];
        SG.title = 'Try another card';
        SG.msg = `Not that one. Listen again: Samuel said, ${target.p}. Try another card.`;
        renderSignsRibbon();
        speak(SG.msg, $('#signsRibbon .mini-speak'));
      }
    });
  });
}

function resetSigns() {
  SG.picked = null;
  SG.done = new Set();
  SG.order = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5);
  SG.title = 'Match Samuel’s Five Signs';
  SG.msg = SIGNS_HELP;
  renderSignsBoard();
  renderSignsRibbon();
  signsCount();
}

onTap($('#signsReset'), () => { SFX.tap(); stopSpeak(); resetSigns(); });

registerView('signs', {
  t: "Samuel's Five Signs",
  ico: 'i-scroll',
  help: SIGNS_HELP,
  enter() {
    renderSignsBoard();
    renderSignsRibbon();
    signsCount();
  }
});

/* ==================== SCENE 3: WHO HEARD THE GOOD NEWS? ==================== */
const PEOPLE = [
  {
    k: 'mary', n: 'Mary & Joseph', w: 'Bethlehem', side: 'beth', ref: 'Luke 2:7',
    img: 'img/manger-bethlehem.webp',
    story: 'Mary and Joseph traveled from Nazareth to Bethlehem, the city of David. There was no room for them in the inn, so Mary laid her newborn baby, Jesus, in a manger. Mary kept all these things and pondered them in her heart.',
    ask: 'Mary pondered the good news in her heart. What is something about Jesus that you like to think about?'
  },
  {
    k: 'shepherd', n: 'The Shepherds', w: 'Bethlehem', side: 'beth', ref: 'Luke 2:8–20',
    img: 'img/bethlehem-night.webp',
    story: 'The shepherds were keeping watch over their flocks by night when the angel came. They were afraid, but the angel said, Fear not! Then the heavenly host sang, Glory to God in the highest. The shepherds hurried to Bethlehem, found the baby Jesus, and told everyone the good news. Then they went back, glorifying and praising God.',
    ask: 'The shepherds told everyone what they had heard. Who could you tell about Jesus?'
  },
  {
    k: 'nephi', n: 'Nephi, Son of Nephi', w: 'Zarahemla', side: 'zar', ref: '3 Nephi 1:10–14',
    img: 'img/nephi-prayer.webp',
    story: 'Nephi was sad because of the wickedness of the people. On the day the believers were to be put to death if the sign did not come, he went out, bowed down on the earth, and prayed mightily for his people. Then he heard the voice of the Lord: Lift up your head and be of good cheer! On the morrow come I into the world.',
    ask: 'The Lord told Nephi to be of good cheer. When has praying helped you feel better?'
  },
  {
    k: 'believers', n: 'The Believers', w: 'Zarahemla', side: 'zar', ref: '3 Nephi 1:8, 15–22',
    img: 'img/zarahemla-light.webp',
    story: 'The believers in Zarahemla watched steadfastly for the signs Samuel had promised. When the sun went down and there was no darkness, they knew the Son of God would soon appear. They fell down and worshiped, and there was great joy. Many people who had not believed began to believe too.',
    ask: 'The believers watched and waited with faith. How can you get ready for Jesus this Christmas?'
  },
  {
    k: 'samuel', n: 'Samuel the Lamanite', w: 'Zarahemla, five years before', side: 'zar', ref: 'Helaman 14:2–6',
    img: 'img/samuel-wall.webp',
    story: 'Five years before that night, Samuel the Lamanite climbed up on the city wall. He bravely told the people that in five years the Son of God would come, and he told them the signs to watch for: no darkness at night, a new star, and great lights in heaven. The believers remembered Samuel’s words.',
    ask: 'Samuel was brave and told the truth. When can you be brave and do what is right?'
  }
];

const HD = { seen: new Set(), idx: 0 };

function heardCount() {
  if (CUR !== 'heard') return;
  $('#tbExtra').innerHTML = `<div class="count-pill"><svg><use href="#i-people"/></svg>${HD.seen.size} / ${PEOPLE.length}</div>`;
}

function renderHeardGallery() {
  $('#heardGallery').innerHTML = PEOPLE.map((p, i) => `
    <button class="witness-card ${p.side}${HD.seen.has(i) ? ' seen' : ''}" type="button" data-i="${i}">
      <span class="witness-check"><svg><use href="#i-check"/></svg></span>
      <div class="witness-art" style="background-image:url('${p.img}')"></div>
      <div class="witness-body">
        <span class="witness-where">${p.w}</span>
        <strong>${p.n}</strong>
        <span class="witness-ref">${p.ref}</span>
      </div>
    </button>
  `).join('');

  $$('#heardGallery .witness-card').forEach(btn => {
    onTap(btn, () => {
      SFX.woodChime();
      openWitness(Number(btn.dataset.i));
    });
  });
}

function openWitness(i) {
  HD.idx = (i + PEOPLE.length) % PEOPLE.length;
  HD.seen.add(HD.idx);
  renderHeardGallery();
  heardCount();
  const p = PEOPLE[HD.idx];
  const fullSay = `${p.n}. ${p.story} ${p.ask}`;
  openModal(`
    <button class="modal-close" type="button" aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <div class="witness-spread">
      <div class="spread-art" style="background-image:url('${p.img}')"></div>
      <div class="spread-content">
        <div class="spread-head">
          ${speakBtnHTML()}
          <div>
            <div class="spread-sub">${p.w} &middot; ${p.ref}</div>
            <h3>${p.n}</h3>
          </div>
        </div>
        <p class="spread-story">${p.story}</p>
        <div class="talk-box">
          <b>Talk Together</b>
          <p>${p.ask}</p>
        </div>
        <div class="spread-nav">
          <button id="witPrev" class="nav-pill" type="button"><svg><use href="#i-left"/></svg><span>Previous</span></button>
          <button id="witNext" class="nav-pill" type="button"><span>Next</span><svg><use href="#i-right"/></svg></button>
        </div>
      </div>
    </div>
  `);
  const spBtn = $('#modalSheet .mini-speak');
  onTap(spBtn, () => speak(fullSay, spBtn));
  onTap($('#witPrev'), () => { SFX.pageTurn(); openWitness(HD.idx - 1); });
  onTap($('#witNext'), () => { SFX.pageTurn(); openWitness(HD.idx + 1); });
}

registerView('heard', {
  t: 'Who Heard the Good News?',
  ico: 'i-people',
  help: 'People in Bethlehem and people in Zarahemla heard the good news that Jesus was born. Tap a person to meet them and hear their story. Then talk together about the question.',
  enter() {
    renderHeardGallery();
    heardCount();
  }
});

/* ==================== SCENE 4: ONE SAVIOR FOR THE WHOLE WORLD ==================== */
const WD_INTRO = 'Tap the stars to light up the sky over Bethlehem and over Zarahemla. Jesus Christ came for every child of God, everywhere in the world.';
const WD_END_SAY = 'The angel said, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. And the Lord told Nephi, On the morrow come I into the world, to show unto the world that I will fulfill all that which I have caused to be spoken by the mouth of my holy prophets. Two worlds, one night, one Savior. Jesus Christ came for every child of God, everywhere. Merry Christmas!';

const GLOBE_STARS = [
  // Zarahemla / Americas (left golden hemisphere)
  { id: 'z1', side: 'zar', x: 465, y: 270 },
  { id: 'z2', side: 'zar', x: 370, y: 385 },
  { id: 'z3', side: 'zar', x: 560, y: 405 },
  { id: 'z4', side: 'zar', x: 445, y: 525 },
  { id: 'z5', side: 'zar', x: 590, y: 615 },
  // Bethlehem / Holy Land (right starry hemisphere)
  { id: 'b1', side: 'beth', x: 1090, y: 275 },
  { id: 'b2', side: 'beth', x: 1185, y: 390 },
  { id: 'b3', side: 'beth', x: 1020, y: 420 },
  { id: 'b4', side: 'beth', x: 1125, y: 530 },
  { id: 'b5', side: 'beth', x: 995, y: 620 }
];

const WD = { lit: new Set(), done: false };

function worldCount() {
  if (CUR !== 'world') return;
  $('#tbExtra').innerHTML = `<div class="count-pill"><svg><use href="#i-star8"/></svg>${WD.lit.size} / ${GLOBE_STARS.length}</div>`;
}

function renderWorldStars() {
  const gStars = $('#worldStars');
  const gRays = $('#worldRays');
  gRays.innerHTML = GLOBE_STARS.map(s => {
    const lit = WD.lit.has(s.id);
    return `<line x1="${s.x}" y1="${s.y}" x2="800" y2="118" stroke="#ffe599" stroke-width="${lit ? 2.6 : 0}" stroke-dasharray="6 8" opacity="${lit ? 0.72 : 0}" style="transition:opacity 0.5s ease"/>`;
  }).join('');

  gStars.innerHTML = GLOBE_STARS.map(s => {
    const lit = WD.lit.has(s.id);
    return `
      <g class="wstar${lit ? ' lit' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="Light star over ${s.side === 'zar' ? 'Zarahemla' : 'Bethlehem'}">
        <circle class="ws-ring" cx="${s.x}" cy="${s.y}" r="32"/>
        <path class="ws-shape" d="M${s.x} ${s.y - 20} L${s.x + 5.5} ${s.y - 5.5} L${s.x + 20} ${s.y} L${s.x + 5.5} ${s.y + 5.5} L${s.x} ${s.y + 20} L${s.x - 5.5} ${s.y + 5.5} L${s.x - 20} ${s.y} L${s.x - 5.5} ${s.y - 5.5} Z"/>
      </g>
    `;
  }).join('');

  $$('#worldStars .wstar').forEach(node => {
    onTap(node, () => {
      const id = node.dataset.id;
      if (WD.lit.has(id)) {
        SFX.star(WD.lit.size);
        return;
      }
      WD.lit.add(id);
      SFX.star(WD.lit.size);
      renderWorldStars();
      renderWorldCard();
      worldCount();
      if (WD.lit.size === GLOBE_STARS.length && !WD.done) {
        WD.done = true;
        setTimeout(() => {
          if (CUR !== 'world') return;
          $('#worldFinale').setAttribute('opacity', '1');
          SFX.joy();
          confetti(100);
          renderWorldCard();
          speak(WD_END_SAY, $('#worldCard .mini-speak'));
        }, 500);
      }
    });
  });
}

function renderWorldCard() {
  const card = $('#worldCard');
  const b = [...WD.lit].filter(id => id.startsWith('b')).length;
  const z = [...WD.lit].filter(id => id.startsWith('z')).length;
  if (WD.done) {
    card.innerHTML = `
      ${speakBtnHTML()}
      <div class="rib-body">
        <div class="rib-head">
          <span class="rib-title">Two Worlds, One Night, One Savior</span>
        </div>
        <p class="rib-text">Jesus Christ came for every child of God, everywhere in the world. Merry Christmas!</p>
        <div class="world-finale-actions">
          <span class="finale-seal"><svg width="14" height="14"><use href="#i-star8"/></svg> All 10 Stars Lit</span>
          <button id="worldAgain" class="again-btn" type="button"><svg><use href="#i-reset"/></svg><span>Light Again</span></button>
        </div>
      </div>
    `;
    onTap($('#worldAgain'), () => {
      SFX.tap();
      stopSpeak();
      WD.lit = new Set();
      WD.done = false;
      $('#worldFinale').setAttribute('opacity', '0');
      renderWorldStars();
      renderWorldCard();
      worldCount();
    });
  } else {
    card.innerHTML = `
      ${speakBtnHTML()}
      <div class="rib-body">
        <div class="rib-head">
          <span class="rib-title">Light the Stars Across Both Worlds</span>
          <span class="rib-tag both">Zarahemla: ${z}/5 &middot; Bethlehem: ${b}/5</span>
        </div>
        <p class="rib-text">${WD_INTRO}</p>
      </div>
    `;
  }
  onTap(card.querySelector('.mini-speak'), () => {
    speak(WD.done ? WD_END_SAY : WD_INTRO, card.querySelector('.mini-speak'));
  });
}

registerView('world', {
  t: 'One Savior for the Whole World',
  ico: 'i-globe',
  help: WD_INTRO,
  enter() {
    renderWorldStars();
    renderWorldCard();
    worldCount();
  }
});
