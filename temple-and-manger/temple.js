'use strict';
/* ---------- 2. At the Jerusalem Temple: Simeon & Anna ---------- */
const TEMPLE_ITEMS = [
  {
    id: 'family', n: 1, x: 30, y: 55,
    title: 'Mary, Joseph & Baby Jesus', sub: 'Presented to the Lord',
    text: 'When the days of her purification were accomplished, Mary and Joseph brought baby Jesus to the temple in Jerusalem, “to present him to the Lord” (Luke 2:22).',
    say: 'Mary and Joseph brought baby Jesus to the temple in Jerusalem, to present Him to the Lord.'
  },
  {
    id: 'doves', n: 2, x: 11, y: 84,
    title: 'Two Turtledoves', sub: 'A humble offering',
    text: 'The law asked for an offering. Mary and Joseph brought “a pair of turtledoves, or two young pigeons” (Luke 2:24), the humble offering of a family who could not bring a lamb.',
    say: 'Here are two turtledoves in a little basket. The law asked for an offering, and Mary and Joseph brought a pair of turtledoves, or two young pigeons. It was the humble offering of a family who could not bring a lamb.'
  },
  {
    id: 'simeon', n: 3, x: 67, y: 52,
    title: 'Simeon', sub: 'He waited for the promise',
    text: 'Simeon was just and devout, and the Holy Ghost was upon him. It was revealed to him that he would not die before he had seen the Lord’s Christ. Led by the Spirit, he came into the temple, took baby Jesus in his arms, and blessed God: “mine eyes have seen thy salvation… a light to lighten the Gentiles, and the glory of thy people Israel” (Luke 2:25–32).',
    say: 'This is Simeon. Simeon was a good man, and the Holy Ghost was upon him. The Spirit promised him that he would not die before he had seen the Lord’s Christ. He waited faithfully. Then the Spirit led him into the temple. He took baby Jesus in his arms and blessed God, saying that his eyes had seen the salvation of the Lord, a light to lighten the Gentiles, and the glory of thy people Israel.'
  },
  {
    id: 'anna', n: 4, x: 89, y: 56,
    title: 'Anna', sub: 'She shared the good news',
    text: 'Anna was a prophetess, a widow of great age, who “departed not from the temple, but served God with fastings and prayers night and day.” She came in that very moment, gave thanks to the Lord, and “spake of him to all them that looked for redemption in Jerusalem” (Luke 2:36–38).',
    say: 'This is Anna. Anna was a prophetess who served God in the temple with fastings and prayers, night and day. She came in at that very moment and gave thanks to the Lord. Then she shared the good news, speaking of Jesus to everyone who was looking for redemption in Jerusalem.'
  }
];

const TEMPLE_DONE = 'Simeon and Anna both recognized the baby Jesus as the promised Savior, right there in the temple, the House of the Lord.';

const TP = { found: new Set(), cur: null, told: false };

function tpUpdateBadge() {
  setExtra(`${TP.found.size} of 4 discovered`);
  updateHomeProgress();
}

function tpMark() {
  $$('#tpHotspots .hot-btn').forEach(b => {
    const id = b.dataset.hot;
    const isFound = TP.found.has(id);
    b.classList.toggle('found', isFound);
    b.classList.toggle('active', TP.cur && TP.cur.id === id);
    const it = TEMPLE_ITEMS.find(x => x.id === id);
    b.innerHTML = isFound ? '<svg><use href="#i-check"/></svg>' : String(it.n);
  });
  tpUpdateBadge();
}

function tpPanelIntro() {
  const p = $('#tpPanel');
  const key = TP.found.has('simeon') && TP.found.has('anna');
  p.innerHTML = `
    <div class="p-head">
      <div>
        <div class="p-kicker">Jerusalem &middot; Forty Days Later</div>
        <h3>At the Jerusalem Temple</h3>
        <div class="p-sub">Simeon &amp; Anna recognize the Savior</div>
      </div>
      ${speakBtnHTML('Listen to instructions')}
    </div>
    <p class="p-text">Forty days after Jesus was born, Mary and Joseph brought Him to the temple with a humble offering of two turtledoves. Tap each glowing medallion on the painting to meet everyone in the courtyard.</p>
    ${key ? `<div class="p-banner">${TEMPLE_DONE}</div>` : ''}
    <div class="p-list col">
      ${TEMPLE_ITEMS.map(x => `
        <button class="p-item${TP.found.has(x.id) ? ' done' : ''}" data-hot="${x.id}">
          <span class="p-num">${TP.found.has(x.id) ? '✓' : x.n}</span>
          <span>${x.title}</span>
        </button>`).join('')}
    </div>
    <div class="p-foot">
      <div class="p-ref">Luke 2:22–38</div>
    </div>
  `;
  tpBind();
}

function tpPanelItem(it) {
  const p = $('#tpPanel');
  const key = TP.found.has('simeon') && TP.found.has('anna');
  p.innerHTML = `
    <div class="p-head">
      <div>
        <div class="p-kicker">In the Temple Courtyard</div>
        <h3>${it.title}</h3>
        <div class="p-sub">${it.sub}</div>
      </div>
      ${speakBtnHTML('Listen')}
    </div>
    <p class="p-text">${it.text}</p>
    ${key ? `<div class="p-banner">${TEMPLE_DONE}</div>` : ''}
    <div class="p-list col">
      ${TEMPLE_ITEMS.map(x => `
        <button class="p-item${TP.found.has(x.id) ? ' done' : ''}${x.id === it.id ? ' cur' : ''}" data-hot="${x.id}">
          <span class="p-num">${TP.found.has(x.id) ? '✓' : x.n}</span>
          <span>${x.title}</span>
        </button>`).join('')}
    </div>
    <div class="p-foot">
      <button class="p-back" data-back>Everyone</button>
      <div class="p-ref">Luke 2:22–38</div>
    </div>
  `;
  tpBind();
}

function tpBind() {
  const p = $('#tpPanel');
  onTap($('.mini-speak', p), () => {
    const it = TP.cur;
    speak(it ? it.say : VIEWS.temple.help, $('.mini-speak', p));
  });
  $$('.p-item', p).forEach(b => onTap(b, () => tpPick(b.dataset.hot)));
  const bk = $('[data-back]', p);
  if (bk) onTap(bk, () => { TP.cur = null; SFX.tap(); tpMark(); tpPanelIntro(); });
}

function tpPick(id) {
  const it = TEMPLE_ITEMS.find(x => x.id === id);
  if (!it) return;
  TP.cur = it;
  const isNew = !TP.found.has(id);
  TP.found.add(id);
  tpMark();
  tpPanelItem(it);
  SFX.chime();
  const btn = $('#tpPanel .mini-speak');
  const key = TP.found.has('simeon') && TP.found.has('anna');
  if (isNew && key && !TP.told) {
    TP.told = true;
    sparkles(48);
    setTimeout(() => SFX.finish(), 650);
    speak(it.say + ' ' + TEMPLE_DONE, btn);
  } else {
    speak(it.say, btn);
  }
}

function tpInit() {
  const layer = $('#tpHotspots');
  if (!layer.dataset.built) {
    layer.innerHTML = TEMPLE_ITEMS.map(it => `
      <button class="hot-btn" data-hot="${it.id}" style="left:${it.x}%;top:${it.y}%" aria-label="${it.n}. ${it.title}">${it.n}</button>
    `).join('');
    layer.dataset.built = '1';
    $$('.hot-btn', layer).forEach(b => onTap(b, () => tpPick(b.dataset.hot)));
  }
  tpMark();
  if (TP.cur) tpPanelItem(TP.cur);
  else tpPanelIntro();
}

registerView('temple', {
  t: 'At the Jerusalem Temple',
  ico: 'i-temple',
  help: 'Forty days after Jesus was born, Mary and Joseph brought Him to the temple in Jerusalem, with a humble offering of two turtledoves. Tap Simeon, who waited faithfully and held baby Jesus, and tap Anna, who shared the good news with everyone.',
  enter: tpInit
});
