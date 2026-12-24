'use strict';
/* ---------- 1. Inside the Manger: Hidden Symbols ---------- */
const MANGER_ITEMS = [
  {
    id: 'town', n: 1, x: 21, y: 42,
    title: 'Bethlehem', sub: '“House of Bread”',
    text: 'The little town of Bethlehem means “House of Bread.” Jesus said, “I am the bread of life” (John 6:35). Every week, when we take the sacrament, we remember Him with bread.',
    say: 'Look at the little town of Bethlehem. Bethlehem means House of Bread. Jesus said, I am the bread of life. Every week, when we take the sacrament, we remember Him with bread.'
  },
  {
    id: 'manger', n: 2, x: 34, y: 78,
    title: 'The Manger', sub: 'A humble feeding trough',
    text: 'A manger is a feeding trough where animals eat. Baby Jesus was laid in a manger (Luke 2:7). The One who feeds and nourishes our souls came in the humblest place.',
    say: 'This is the manger. A manger is a feeding trough, where animals eat their food. Baby Jesus was laid in a manger. The One who feeds and nourishes our souls came in the humblest place.'
  },
  {
    id: 'swaddle', n: 3, x: 38, y: 63,
    title: 'Swaddling Cloths', sub: 'Wrapped with tender love',
    text: 'Mary wrapped baby Jesus snugly in swaddling cloths, strips of soft linen (Luke 2:7). It was a sign for the shepherds. Later, His body was wrapped in clean linen (Luke 23:53). He knows how to care for us, tenderly.',
    say: 'See the swaddling cloths. Mary wrapped baby Jesus snugly in soft linen cloths, with tender love and care. That was the sign the shepherds were told to look for. Later, His body was wrapped in clean linen. Jesus knows how to care for us, tenderly.'
  },
  {
    id: 'lambs', n: 4, x: 75, y: 74,
    title: 'Shepherds & Lambs', sub: 'The Lamb of God',
    text: 'Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, the Lamb of God (John 1:29).',
    say: 'Here are the shepherds and their lambs. Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, Jesus, the Lamb of God.'
  },
  {
    id: 'star', n: 5, x: 46.5, y: 20,
    title: 'The Star', sub: 'Light of the World',
    text: 'A bright new star shone over Bethlehem on the night Jesus was born. Jesus said, “I am the light of the world” (John 8:12). His light shines in darkness, and the darkness cannot put it out.',
    say: 'Look up at the bright star. A new star shone over Bethlehem on the night Jesus was born. Jesus said, I am the light of the world. His light shines in darkness, and the darkness cannot put it out.'
  },
  {
    id: 'gifts', n: 6, x: 58, y: 81,
    title: 'Frankincense & Myrrh', sub: 'Gifts of the Wise Men',
    text: 'Later, Wise Men brought gifts: gold, frankincense and myrrh (Matthew 2:11). Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to His Atonement and burial.',
    say: 'These jars hold frankincense and myrrh. Later, Wise Men brought gifts of gold, frankincense, and myrrh. Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to the Atonement of Jesus Christ.'
  }
];

const MANGER_DONE = 'You found all six hidden symbols! The town, the manger, the cloths, the lambs, the star, and the gifts all point to Jesus Christ. He is the Bread of Life, the Lamb of God, and the Light of the World.';

const MG = { found: new Set(), cur: null, told: false };

function mgUpdateBadge() {
  setExtra(`${MG.found.size} of 6 found`);
  updateHomeProgress();
}

function mgMark() {
  $$('#mgHotspots .hot-btn').forEach(b => {
    const id = b.dataset.hot;
    const isFound = MG.found.has(id);
    b.classList.toggle('found', isFound);
    b.classList.toggle('active', MG.cur && MG.cur.id === id);
    const it = MANGER_ITEMS.find(x => x.id === id);
    b.innerHTML = isFound ? '<svg><use href="#i-check"/></svg>' : String(it.n);
  });
  mgUpdateBadge();
}

function mgPanelIntro() {
  const p = $('#mgPanel');
  const all = MG.found.size === 6;
  p.innerHTML = `
    <div class="p-head">
      <div>
        <div class="p-kicker">Bethlehem &middot; Hidden Symbols</div>
        <h3>Inside the Manger</h3>
        <div class="p-sub">Tap the glowing circles on the painting</div>
      </div>
      ${speakBtnHTML('Listen to instructions')}
    </div>
    <p class="p-text">This is Bethlehem on the night Jesus was born. Tap the six glowing medallions on the painting—or choose a symbol below—to discover how each quiet detail points to Jesus Christ.</p>
    ${all ? `<div class="p-banner">${MANGER_DONE}</div>` : ''}
    <div class="p-list">
      ${MANGER_ITEMS.map(x => `
        <button class="p-item${MG.found.has(x.id) ? ' done' : ''}" data-hot="${x.id}">
          <span class="p-num">${MG.found.has(x.id) ? '✓' : x.n}</span>
          <span>${x.title}</span>
        </button>`).join('')}
    </div>
    <div class="p-foot">
      <div class="p-ref">Luke 2:1–20 &middot; Matthew 2:11</div>
    </div>
  `;
  mgBind();
}

function mgPanelItem(it) {
  const p = $('#mgPanel');
  const all = MG.found.size === 6;
  p.innerHTML = `
    <div class="p-head">
      <div>
        <div class="p-kicker">Symbol ${it.n} of 6</div>
        <h3>${it.title}</h3>
        <div class="p-sub">${it.sub}</div>
      </div>
      ${speakBtnHTML('Listen to symbol')}
    </div>
    <p class="p-text">${it.text}</p>
    ${all ? `<div class="p-banner">${MANGER_DONE}</div>` : ''}
    <div class="p-list">
      ${MANGER_ITEMS.map(x => `
        <button class="p-item${MG.found.has(x.id) ? ' done' : ''}${x.id === it.id ? ' cur' : ''}" data-hot="${x.id}">
          <span class="p-num">${MG.found.has(x.id) ? '✓' : x.n}</span>
          <span>${x.title}</span>
        </button>`).join('')}
    </div>
    <div class="p-foot">
      <button class="p-back" data-back>All 6 Symbols</button>
      <div class="p-ref">Luke 2:7 &middot; John 6:35</div>
    </div>
  `;
  mgBind();
}

function mgBind() {
  const p = $('#mgPanel');
  onTap($('.mini-speak', p), () => {
    const it = MG.cur;
    speak(it ? it.say : VIEWS.manger.help, $('.mini-speak', p));
  });
  $$('.p-item', p).forEach(b => onTap(b, () => mgPick(b.dataset.hot)));
  const bk = $('[data-back]', p);
  if (bk) onTap(bk, () => { MG.cur = null; SFX.tap(); mgMark(); mgPanelIntro(); });
}

function mgPick(id) {
  const it = MANGER_ITEMS.find(x => x.id === id);
  if (!it) return;
  MG.cur = it;
  const isNew = !MG.found.has(id);
  MG.found.add(id);
  mgMark();
  mgPanelItem(it);
  SFX.chime();
  const btn = $('#mgPanel .mini-speak');
  if (isNew && MG.found.size === 6 && !MG.told) {
    MG.told = true;
    sparkles(55);
    setTimeout(() => SFX.finish(), 650);
    speak(it.say + ' ' + MANGER_DONE, btn);
  } else {
    speak(it.say, btn);
  }
}

function mgInit() {
  const layer = $('#mgHotspots');
  if (!layer.dataset.built) {
    layer.innerHTML = MANGER_ITEMS.map(it => `
      <button class="hot-btn" data-hot="${it.id}" style="left:${it.x}%;top:${it.y}%" aria-label="${it.n}. ${it.title}">${it.n}</button>
    `).join('');
    layer.dataset.built = '1';
    $$('.hot-btn', layer).forEach(b => onTap(b, () => mgPick(b.dataset.hot)));
  }
  mgMark();
  if (MG.cur) mgPanelItem(MG.cur);
  else mgPanelIntro();
}

registerView('manger', {
  t: 'Inside the Manger',
  ico: 'i-manger',
  help: 'This is Bethlehem, the night Jesus was born. Tap the glowing numbered circles to find six hidden symbols, and hear what each one teaches us about Him.',
  enter: mgInit
});
