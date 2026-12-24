'use strict';
/* ---------- 3. Manger to Temple Connector ---------- */
const CN_PAIRS = [
  {
    id: 'bread', left: 'Bethlehem, “House of Bread”', right: 'The Sacrament',
    icon: 'town', ricon: 'sacrament',
    say: 'Bethlehem means House of Bread. Today we remember Jesus, the Bread of Life, when we take the sacrament each week.'
  },
  {
    id: 'lamb', left: 'Temple lambs & the shepherds', right: 'Jesus, the Lamb of God',
    icon: 'lamb', ricon: 'lamb2',
    say: 'The lambs near Bethlehem were cared for by shepherds, and some were raised for temple offerings. Jesus is the Lamb of God, who gave Himself for us.'
  },
  {
    id: 'temple', left: 'Simeon & Anna’s joy in the temple', right: 'Temples today, Houses of the Lord',
    icon: 'anna', ricon: 'temple',
    say: 'Simeon and Anna rejoiced when they saw baby Jesus in the temple. Today our temples are Houses of the Lord, where we can feel close to Him and make sacred covenants.'
  },
  {
    id: 'star', left: 'The star over Bethlehem', right: 'Following Jesus, the Light of the World',
    icon: 'star', ricon: 'light',
    say: 'The star led people to the newborn Jesus. Today we follow Jesus, the Light of the World, and His light helps us find the way.'
  },
  {
    id: 'manger', left: 'Baby Jesus in the manger', right: 'Jesus feeds and cares for us',
    icon: 'manger', ricon: 'care',
    say: 'Baby Jesus was laid in a manger, a humble feeding trough. Today we remember that Jesus feeds our souls and cares for us, the way a good shepherd cares for his flock.'
  },
  {
    id: 'incense', left: 'Frankincense, temple incense', right: 'Our prayers rising to Heavenly Father',
    icon: 'jar', ricon: 'pray',
    say: 'Frankincense was burned as incense in the temple, and the smoke rose up. Today our prayers can rise to Heavenly Father, in the name of Jesus Christ.'
  }
];

const CN_WRONG = 'Those two don’t go together yet. Try again!';
const CN_START = 'Tap a symbol from the story of Jesus’ birth on the left, then tap how we remember Him today on the right.';
const CN_PICKED = 'Now tap the matching card on the other side.';
const CN_DONE = 'You connected them all! The manger and the temple both teach us about Jesus Christ, and we remember Him every week and in His holy temples.';

function cnEmblemSvg(k) {
  const paths = {
    town: '<path d="M3 19h18v2H3zm2-9l4-3 4 3v9H5zm9 2l3-2 3 2v7h-6zm-6 3h2v4H8z" fill="currentColor"/>',
    sacrament: '<path d="M4 13h16a6 6 0 01-6 5h-4a6 6 0 01-6-5zm3-4a3 3 0 013-2h4a3 3 0 013 2v2H7z" fill="currentColor"/>',
    lamb: '<path d="M7 11a4 4 0 017.5-1.5A3.5 3.5 0 0118 13c0 1.8-1.3 3-3 3v3h-2v-3h-3v3H8v-3a3 3 0 01-1-5zm-2 0a2 2 0 112 2 2 2 0 01-2-2z" fill="currentColor"/>',
    lamb2: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 6v12M8.5 9.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    anna: '<circle cx="9" cy="8" r="2.8" fill="currentColor"/><circle cx="16" cy="9" r="2.4" fill="currentColor"/><path d="M4 19c0-3.2 2.2-5 5-5s5 1.8 5 5zm10.5 0c0-2.5 1.5-4.2 3.8-4.2 1.1 0 2 .5 2.7 1.3V19z" fill="currentColor"/>',
    temple: '<path d="M2 9l10-6 10 6v2H2zm2 3h2.4v7H4zm4.8 0h2.4v7H8.8zm4.8 0H16v7h-2.4zm4 0H20v7h-2.4zM2 19.5h20V22H2z" fill="currentColor"/>',
    star: '<path d="M12 1.5l2.3 7.2 7.2 1.3-5.8 4.2 1.6 7.3L12 17.3l-5.3 4.2 1.6-7.3L2.5 10l7.2-1.3z" fill="currentColor"/>',
    light: '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    manger: '<path d="M3 9h18l-2 7H5zm3 7l-2 5m14-5l2 5M7 9c1-2.6 2.8-3.5 5-3.5S16 6.4 17 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    care: '<path d="M12 20.5s-7.5-4.7-7.5-10A4.5 4.5 0 0112 7.2a4.5 4.5 0 017.5 3.3c0 5.3-7.5 10-7.5 10z" fill="currentColor"/>',
    jar: '<path d="M9 5h6l-1 2.5c2.2 1.2 3.5 3.4 3.5 6A5.5 5.5 0 0112 19a5.5 5.5 0 01-5.5-5.5c0-2.6 1.3-4.8 3.5-6z" fill="currentColor"/><path d="M12 1.5c1 1.2.5 2.2 0 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    pray: '<path d="M12 3v14M12 3l-4 7 4 4 4-4-4-7zM7 20h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[k] || paths.star}</svg>`;
}

const CN = {
  matched: new Set(),
  selSide: null,
  selId: null,
  rightOrder: [3, 0, 5, 1, 4, 2],
  lastSay: ''
};

function cnUpdateBadge() {
  setExtra(`${CN.matched.size} of 6 connected`);
  updateHomeProgress();
}

function cnSetMsg(text, sayText, showReset = false) {
  CN.lastSay = sayText || VIEWS.connect.help;
  const el = $('#cnMsg');
  el.innerHTML = `
    <div class="cn-msg-inner">
      ${speakBtnHTML('Listen')}
      <p>${text}</p>
      ${showReset ? '<button class="cn-again" id="cnReset"><svg><use href="#i-reset"/></svg><span>Play again</span></button>' : ''}
    </div>
  `;
  onTap($('.mini-speak', el), () => speak(CN.lastSay, $('.mini-speak', el)));
  const r = $('#cnReset');
  if (r) {
    onTap(r, () => {
      SFX.tap();
      CN.matched.clear();
      CN.selSide = null;
      CN.selId = null;
      CN.rightOrder = CN.rightOrder.slice().sort(() => Math.random() - 0.5);
      cnRender();
    });
  }
}

function cnDrawLines() {
  const svg = $('#cnLines');
  const wrap = $('#cnWrap');
  if (!svg || !wrap) return;
  const wr = wrap.getBoundingClientRect();
  if (wr.width === 0 || wr.height === 0) return;
  svg.setAttribute('viewBox', `0 0 ${wr.width} ${wr.height}`);
  let out = '';
  CN.matched.forEach(id => {
    const L = $( `#cnLeft [data-id="${id}"]` );
    const R = $( `#cnRight [data-id="${id}"]` );
    if (!L || !R) return;
    const lr = L.getBoundingClientRect();
    const rr = R.getBoundingClientRect();
    const x1 = lr.right - wr.left;
    const y1 = lr.top + lr.height / 2 - wr.top;
    const x2 = rr.left - wr.left;
    const y2 = rr.top + rr.height / 2 - wr.top;
    const dx = Math.max(24, (x2 - x1) * 0.45);
    out += `<path d="M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}" fill="none" stroke="rgba(255,245,214,0.8)" stroke-width="6.5" stroke-linecap="round"/>`;
    out += `<path d="M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}" fill="none" stroke="#c89130" stroke-width="3.2" stroke-linecap="round"/>`;
    out += `<circle cx="${x1}" cy="${y1}" r="5" fill="#e6b44c" stroke="#fff9e8" stroke-width="2"/>`;
    out += `<circle cx="${x2}" cy="${y2}" r="5" fill="#e6b44c" stroke="#fff9e8" stroke-width="2"/>`;
  });
  svg.innerHTML = out;
}

function cnTap(side, id) {
  if (CN.matched.has(id)) {
    const p = CN_PAIRS.find(x => x.id === id);
    if (p) { SFX.tap(); cnSetMsg(p.say, p.say, CN.matched.size === 6); speak(p.say, $('#cnMsg .mini-speak')); }
    return;
  }
  if (!CN.selSide) {
    CN.selSide = side;
    CN.selId = id;
    SFX.tap();
    cnMark();
    cnSetMsg(CN_PICKED, VIEWS.connect.help, false);
    return;
  }
  if (CN.selSide === side) {
    if (CN.selId === id) {
      CN.selSide = null; CN.selId = null;
      SFX.tap(); cnMark();
      cnSetMsg(CN_START, VIEWS.connect.help, false);
    } else {
      CN.selId = id;
      SFX.tap(); cnMark();
    }
    return;
  }
  // Opposite sides selected
  if (CN.selId === id) {
    CN.matched.add(id);
    CN.selSide = null; CN.selId = null;
    cnMark();
    cnDrawLines();
    cnUpdateBadge();
    const p = CN_PAIRS.find(x => x.id === id);
    const all = CN.matched.size === CN_PAIRS.length;
    SFX.match();
    if (all) {
      sparkles(58);
      setTimeout(() => SFX.finish(), 650);
      cnSetMsg(`${p.say} <b>${CN_DONE}</b>`, p.say + ' ' + CN_DONE, true);
      speak(p.say + ' ' + CN_DONE, $('#cnMsg .mini-speak'));
    } else {
      cnSetMsg(p.say, p.say, false);
      speak(p.say, $('#cnMsg .mini-speak'));
    }
  } else {
    const a = $( `#cn${CN.selSide === 'L' ? 'Left' : 'Right'} [data-id="${CN.selId}"]` );
    const b = $( `#cn${side === 'L' ? 'Left' : 'Right'} [data-id="${id}"]` );
    [a, b].forEach(el => {
      if (!el) return;
      el.classList.add('wrong');
      setTimeout(() => el.classList.remove('wrong'), 480);
    });
    CN.selSide = null; CN.selId = null;
    cnMark();
    SFX.oops();
    cnSetMsg(CN_WRONG, CN_WRONG, false);
    speak(CN_WRONG, $('#cnMsg .mini-speak'));
  }
}

function cnMark() {
  $$('#cnLeft .cn-card').forEach(c => {
    const id = c.dataset.id;
    c.classList.toggle('done', CN.matched.has(id));
    c.classList.toggle('sel', CN.selSide === 'L' && CN.selId === id);
  });
  $$('#cnRight .cn-card').forEach(c => {
    const id = c.dataset.id;
    c.classList.toggle('done', CN.matched.has(id));
    c.classList.toggle('sel', CN.selSide === 'R' && CN.selId === id);
  });
}

function cnRender() {
  $('#cnLeft').innerHTML = CN_PAIRS.map(p => `
    <button class="cn-card" data-id="${p.id}">
      <span class="cn-emblem">${cnEmblemSvg(p.icon)}</span>
      <span class="cn-lbl">${p.left}</span>
    </button>
  `).join('');
  $('#cnRight').innerHTML = CN.rightOrder.map(idx => {
    const p = CN_PAIRS[idx];
    return `
      <button class="cn-card" data-id="${p.id}">
        <span class="cn-emblem">${cnEmblemSvg(p.ricon)}</span>
        <span class="cn-lbl">${p.right}</span>
      </button>
    `;
  }).join('');
  $$('#cnLeft .cn-card').forEach(c => onTap(c, () => cnTap('L', c.dataset.id)));
  $$('#cnRight .cn-card').forEach(c => onTap(c, () => cnTap('R', c.dataset.id)));
  cnMark();
  cnUpdateBadge();
  const all = CN.matched.size === CN_PAIRS.length;
  cnSetMsg(all ? CN_DONE : CN_START, all ? CN_DONE : VIEWS.connect.help, all);
  requestAnimationFrame(cnDrawLines);
}

window.addEventListener('resize', () => { if (CUR === 'connect') cnDrawLines(); });

registerView('connect', {
  t: 'Manger to Temple Connector',
  ico: 'i-link',
  help: 'Let’s connect the manger to the temple. Tap a symbol from the story of Jesus’ birth on the left. Then tap how we remember Him today on the right.',
  enter: cnRender
});
