'use strict';
/* ---------- 4. Light the Temple Courtyard ---------- */
const LAMP_LINES = [
  { t: 'The baby born in Bethlehem is Jesus Christ, the Son of God.', s: 'The baby born in Bethlehem is Jesus Christ, the Son of God.' },
  { t: 'He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.', s: 'He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.' },
  { t: 'Jesus knows your name, and He knows your heart.', s: 'Jesus knows your name, and He knows your heart.' },
  { t: 'He is the Light of the World. His light can shine in our home.', s: 'He is the Light of the World. His light can shine in our home.' },
  { t: 'He is the Bread of Life. He nourishes our souls.', s: 'He is the Bread of Life. He nourishes our souls.' },
  { t: 'He is the Lamb of God. Because of Him, we can live with Heavenly Father again.', s: 'He is the Lamb of God. Because of Him, we can live with Heavenly Father again.' }
];

const LAMPS_DONE = 'All six lamps are shining. The baby in the manger is the Lord of the Temple. He loves you, and He knows you. Merry Christmas!';

// Aligned precisely atop the 6 carved stone pedestals in img/courtyard-dusk.webp
const LAMP_POS = [
  { x: 17.5, y: 73.5, scale: 1.0 },
  { x: 30.8, y: 71.0, scale: 0.9 },
  { x: 42.6, y: 69.5, scale: 0.84 },
  { x: 58.6, y: 69.5, scale: 0.84 },
  { x: 70.3, y: 71.0, scale: 0.9 },
  { x: 83.0, y: 73.5, scale: 1.0 }
];

const LP = { lit: [0, 0, 0, 0, 0, 0], cur: -1 };

function oilLampSVG(i) {
  return `<svg class="lamp-svg" viewBox="0 0 100 135" aria-hidden="true">
    <defs>
      <linearGradient id="brass${i}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8c621d"/>
        <stop offset="38%" stop-color="#f5d47a"/>
        <stop offset="68%" stop-color="#cfa03e"/>
        <stop offset="100%" stop-color="#6e4a12"/>
      </linearGradient>
      <radialGradient id="flameG${i}" cx="50%" cy="65%" r="55%">
        <stop offset="0%" stop-color="#fffef0"/>
        <stop offset="48%" stop-color="#ffd561"/>
        <stop offset="100%" stop-color="#f07e1a"/>
      </radialGradient>
    </defs>
    <g class="lamp-flame-g">
      <path d="M50 8 C38 24 41 38 50 47 C59 38 62 24 50 8 Z" fill="url(#flameG${i})"/>
      <path d="M50 20 C45 29 46 39 50 45 C54 39 55 29 50 20 Z" fill="#fffdf2"/>
    </g>
    <ellipse cx="50" cy="126" rx="28" ry="5" fill="rgba(0,0,0,0.42)"/>
    <path d="M28 124 L35 113 H65 L72 124 Z" fill="url(#brass${i})" stroke="#5c3e10" stroke-width="1.5"/>
    <path d="M45 113 C44 92 44 78 46 65 H54 C56 78 56 92 55 113 Z" fill="url(#brass${i})" stroke="#5c3e10" stroke-width="1.5"/>
    <ellipse cx="50" cy="65" rx="14" ry="4" fill="#f3d27a" stroke="#5c3e10" stroke-width="1.3"/>
    <path d="M20 51 C20 62 33 67 50 67 C67 67 80 62 80 51 C73 56 64 58 50 58 C36 58 27 56 20 51 Z" fill="url(#brass${i})" stroke="#5c3e10" stroke-width="1.5"/>
    <ellipse cx="50" cy="51" rx="30" ry="7.5" fill="#f5da8a" stroke="#5c3e10" stroke-width="1.5"/>
    <ellipse cx="50" cy="51" rx="21" ry="4.5" fill="#8f631c"/>
    <path d="M78 51 C88 49 92 53 88 56 C85 53 81 53 78 54 Z" fill="#cfa03e" stroke="#5c3e10" stroke-width="1.2"/>
  </svg>`;
}

function lpUpdateAtmosphere() {
  const n = LP.lit.filter(Boolean).length;
  const glow = $('#lpAmbientGlow');
  if (glow) glow.style.opacity = String((n / 6) * 0.95);
  const img = $('.lp-img');
  if (img) img.style.filter = `brightness(${0.92 + (n / 6) * 0.16}) saturate(${1 + (n / 6) * 0.12})`;
  setExtra(`${n} of 6 lit`);
  updateHomeProgress();
}

function lpDraw() {
  const layer = $('#lpLamps');
  if (!layer.dataset.built) {
    layer.innerHTML = LAMP_POS.map((pos, i) => `
      <button class="oil-lamp-btn" data-lamp="${i}" style="left:${pos.x}%;top:${pos.y}%;--sc:${pos.scale}" aria-label="Golden oil lamp ${i + 1}">
        <span class="lamp-bloom" aria-hidden="true"></span>
        ${oilLampSVG(i)}
      </button>
    `).join('');
    layer.dataset.built = '1';
    $$('.oil-lamp-btn', layer).forEach(btn => onTap(btn, () => lpTap(+btn.dataset.lamp)));
  }
  $$('.oil-lamp-btn', layer).forEach(btn => {
    const i = +btn.dataset.lamp;
    btn.classList.toggle('lit', Boolean(LP.lit[i]));
    btn.setAttribute('aria-pressed', LP.lit[i] ? 'true' : 'false');
  });
  lpUpdateAtmosphere();
}

function lpCard() {
  const c = $('#lpCard');
  const n = LP.lit.filter(Boolean).length;
  if (LP.cur < 0) {
    c.innerHTML = `
      <div class="lp-inner">
        ${speakBtnHTML('Listen to instructions')}
        <p>Tap the six golden oil lamps resting on the stone pedestals to light the temple courtyard.</p>
        <span class="lp-count">${n} of 6 lit</span>
      </div>
    `;
    onTap($('.mini-speak', c), () => speak(VIEWS.lamps.help, $('.mini-speak', c)));
    return;
  }
  const L = LAMP_LINES[LP.cur];
  const all = n === 6;
  c.innerHTML = `
    <div class="lp-inner${all ? ' all' : ''}">
      ${speakBtnHTML('Listen')}
      <p>
        <span class="lp-n">Lamp ${LP.cur + 1}</span>${L.t}
        ${all ? `<b class="lp-done-line">${LAMPS_DONE}</b>` : ''}
      </p>
      <span class="lp-count">${n} of 6 lit</span>
      ${all ? '<button class="lp-again" aria-label="Light them again"><svg><use href="#i-reset"/></svg></button>' : ''}
    </div>
  `;
  onTap($('.mini-speak', c), () => speak(L.s + (all ? ' ' + LAMPS_DONE : ''), $('.mini-speak', c)));
  const ag = $('.lp-again', c);
  if (ag) {
    onTap(ag, () => {
      SFX.tap();
      LP.lit = [0, 0, 0, 0, 0, 0];
      LP.cur = -1;
      lpDraw();
      lpCard();
    });
  }
}

function lpTap(i) {
  const isNew = !LP.lit[i];
  LP.lit[i] = 1;
  LP.cur = i;
  lpDraw();
  lpCard();
  SFX.lamp(i);
  const btnEl = $( `#lpLamps [data-lamp="${i}"]` );
  if (btnEl) {
    const r = btnEl.getBoundingClientRect();
    sparkles(isNew ? 22 : 10, r.left + r.width / 2, r.top + r.height * 0.3);
  }
  const n = LP.lit.filter(Boolean).length;
  const spBtn = $('#lpCard .mini-speak');
  if (isNew && n === 6) {
    sparkles(65);
    setTimeout(() => SFX.finish(), 700);
    speak(LAMP_LINES[i].s + ' ' + LAMPS_DONE, spBtn);
  } else {
    speak(LAMP_LINES[i].s, spBtn);
  }
}

function lpInit() {
  lpDraw();
  lpCard();
}

registerView('lamps', {
  t: 'Light the Temple Courtyard',
  ico: 'i-lamp',
  help: 'The temple courtyard is waiting for light. Tap each golden oil lamp to light it, and listen. Each lamp tells how the baby born in Bethlehem is the Lord of the Temple, who loves you and knows you.',
  enter: lpInit
});

/* ---------- Initialize Cover ---------- */
updateHomeProgress();
