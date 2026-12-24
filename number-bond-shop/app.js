(() => {
  'use strict';

  /* ==================== CUSTOMERS & TREATS ==================== */
  const CUSTOMERS = [
    { id: 'bear', name: 'Barnaby Bear', img: 'img/customer-bear.webp', greetClip: '05_greet_bear' },
    { id: 'fox',  name: 'Fiona Fox',    img: 'img/customer-fox.webp',  greetClip: '06_greet_fox' },
    { id: 'owl',  name: 'Oliver Owl',   img: 'img/customer-owl.webp',  greetClip: '07_greet_owl' },
  ];

  const TREATS = [
    { id: 'muffin',    emoji: '🧁', singular: 'blueberry muffin', plural: 'muffins' },
    { id: 'croissant', emoji: '🥐', singular: 'golden croissant', plural: 'croissants' },
    { id: 'apple',     emoji: '🍎', singular: 'crisp apple',      plural: 'apples' },
    { id: 'pretzel',   emoji: '🥨', singular: 'warm pretzel',     plural: 'pretzels' },
    { id: 'cookie',    emoji: '🍪', singular: 'oatmeal cookie',   plural: 'cookies' },
    { id: 'honey',     emoji: '🍯', singular: 'honey jar',        plural: 'honey jars' },
  ];

  const COIN_ITEMS = [
    { emoji: '🧁', name: 'Blueberry Muffin' },
    { emoji: '🥐', name: 'Warm Croissant' },
    { emoji: '🍯', name: 'Jar of Honey' },
    { emoji: '🍓', name: 'Berry Jam' },
    { emoji: '🥧', name: 'Mini Apple Pie' },
    { emoji: '🥨', name: 'Cinnamon Pretzel' },
  ];

  const COINS = [
    { value: 1,  name: 'Penny',   label: '1¢',  size: 46, kind: 'copper' },
    { value: 5,  name: 'Nickel',  label: '5¢',  size: 50, kind: 'silver' },
    { value: 10, name: 'Dime',    label: '10¢', size: 42, kind: 'bright' },
    { value: 25, name: 'Quarter', label: '25¢', size: 58, kind: 'silver' },
  ];

  /* ==================== VOICEOVER CLIPS (CLARA) ==================== */
  const CLIPS = {
    '01_welcome':       { src: 'audio/01_welcome.mp3',       text: 'Welcome to the Number Bond Shop! Pick a counter to open for business and help our neighborhood friends fill their orders.' },
    '02_mode_make10':   { src: 'audio/02_mode_make10.mp3',   text: 'Make-Ten Bakery! Every box holds ten warm treats. Tap a basket to fill the ten-frame tray to ten, then ring the brass bell!' },
    '03_mode_counter20':{ src: 'audio/03_mode_counter20.mp3',text: 'Counter Math! Add or take away treats on the wooden counter to match your customer’s order, then ring the bell!' },
    '04_mode_coins':    { src: 'audio/04_mode_coins.mp3',    text: 'Coin Counter! Tap pennies, nickels, dimes, and quarters onto the checkout tray to match the price tag, then ring the bell!' },
    '05_greet_bear':    { src: 'audio/05_greet_bear.mp3',    text: 'Good morning! Barnaby Bear here. Something smells delicious in your shop today!' },
    '06_greet_fox':     { src: 'audio/06_greet_fox.mp3',     text: 'Hello, shopkeeper! Fiona Fox stopped by from the garden for a fresh basket of goodies!' },
    '07_greet_owl':     { src: 'audio/07_greet_owl.mp3',     text: 'Hoo-hoo! Oliver Owl here between mail stops. Ready to ring up a quick order?' },
    '08_prompt_make10': { src: 'audio/08_prompt_make10.mp3', text: 'Look at how many treats are already in the tray. Which basket makes ten altogether?' },
    '09_prompt_add20':  { src: 'audio/09_prompt_add20.mp3',  text: 'Let’s pack this order! Tap treats onto the counter until you reach the exact number, then ring the bell.' },
    '10_prompt_sub20':  { src: 'audio/10_prompt_sub20.mp3',  text: 'Oops, too many on the tray! Tap treats to put extras back until the exact order is left, then ring the bell.' },
    '11_prompt_coins':  { src: 'audio/11_prompt_coins.mp3',  text: 'Check the paper price tag! Tap coins onto the tray to count up the exact amount, then ring the brass bell.' },
    '12_ring_bell':     { src: 'audio/12_ring_bell.mp3',     text: 'Looking good! Ring the brass bell when the order is ready!' },
    '13_yay_1':         { src: 'audio/13_yay_1.mp3',         text: 'Ding! Perfect order! You’re a wonderful shopkeeper!' },
    '14_yay_2':         { src: 'audio/14_yay_2.mp3',         text: 'Spot on! That’s a happy customer and another shiny star for your jar!' },
    '15_yay_3':         { src: 'audio/15_yay_3.mp3',         text: 'Bravo! You counted that just right! Here comes the next neighbor.' },
    '16_try_low':       { src: 'audio/16_try_low.mp3',       text: 'Almost! That’s a little too few. Let’s count together and add a bit more!' },
    '17_try_high':      { src: 'audio/17_try_high.mp3',      text: 'Whoa, a little too many! Tap an item on the tray to take some back and count again.' },
    '18_jar_full':      { src: 'audio/18_jar_full.mp3',      text: 'Hooray! Your shopkeeper star jar is overflowing! What a great day at the Number Bond Shop!' },
    '19_hint_make10':   { src: 'audio/19_hint_make10.mp3',   text: 'Count the empty spots left in the ten-frame tray. That tells you the exact number you need to make ten!' },
    '20_hint_coins':    { src: 'audio/20_hint_coins.mp3',    text: 'Tip: start with bigger coins like quarters or dimes first, then count on with nickels and pennies!' },
  };

  /* ==================== AUDIO ENGINE ==================== */
  let audioEnabled = true;
  let currentAudio = null;
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!audioEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function stopVoice() {
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {}
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakFallback(text) {
    if (!audioEnabled || !window.speechSynthesis || !text) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.96;
      u.pitch = 1.05;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function playClip(id) {
    if (!audioEnabled) return;
    const clip = CLIPS[id];
    if (!clip) return;
    stopVoice();
    try {
      const a = new Audio(clip.src);
      a.preload = 'auto';
      currentAudio = a;
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Only fallback to speechSynthesis on actual load/decode failure, not autoplay block
          if (a.error) speakFallback(clip.text);
        });
      }
      a.addEventListener('error', () => {
        if (currentAudio === a) speakFallback(clip.text);
      }, { once: true });
    } catch (_) {
      speakFallback(clip.text);
    }
  }

  /* ==================== TACTILE WEB AUDIO SFX ==================== */
  function playWoodThud() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(86, now + 0.085);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playPopOut() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.07);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playCoinClink(value) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const base = value === 25 ? 1850 : value === 10 ? 2750 : value === 5 ? 2150 : 2420;
    [1, 1.52, 2.34].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * mult, now);
      gain.gain.setValueAtTime(0.11 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16 - idx * 0.03);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    });
  }

  function playBrassBell() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const partials = [
      { f: 1180, g: 0.22, d: 0.72 },
      { f: 2365, g: 0.11, d: 0.48 },
      { f: 3550, g: 0.05, d: 0.26 },
    ];
    partials.forEach(p => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.f, now);
      gain.gain.setValueAtTime(p.g, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.d);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.d + 0.03);
    });
  }

  function playRegisterChime() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.065;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  function playGentleNudge() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [340, 290].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.1;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  /* ==================== REALISTIC ILLUSTRATED US COIN SVG ==================== */
  function coinSvg(coin, scale = 1) {
    const sz = Math.round(coin.size * scale);
    const palettes = {
      copper: { rim: '#92522d', outer: '#d58a58', mid: '#e9ad7e', inner: '#ba6c3c', ink: '#572a10' },
      silver: { rim: '#6e7680', outer: '#cdd4dc', mid: '#edf1f5', inner: '#b3bcc6', ink: '#39414a' },
      bright: { rim: '#7b848e', outer: '#dce3ea', mid: '#ffffff', inner: '#c0c9d3', ink: '#374049' },
    };
    const p = palettes[coin.kind];
    return `<svg width="${sz}" height="${sz}" viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="31" r="27" fill="rgba(28,14,4,0.28)"/>
      <circle cx="30" cy="29" r="27" fill="${p.rim}"/>
      <circle cx="30" cy="29" r="24.5" fill="${p.outer}"/>
      <circle cx="30" cy="29" r="21" fill="none" stroke="${p.mid}" stroke-width="1.6" stroke-dasharray="2.5 2"/>
      <circle cx="30" cy="29" r="19" fill="${p.inner}" opacity="0.42"/>
      <ellipse cx="22" cy="19" rx="9" ry="5" fill="#fff" opacity="0.34" transform="rotate(-24 22 19)"/>
      <text x="30" y="34.5" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="${coin.value === 1 ? 18 : 17}" fill="${p.ink}">${coin.label}</text>
    </svg>`;
  }

  /* ==================== GAME STATE ==================== */
  const state = {
    view: 'home',
    mode: 'make10',
    helperOn: true,
    stars: 0,
    roundCount: 0,
    customerIdx: 0,
    locked: false,
    order: null,
    // Mode-specific tray state:
    selectedBasket: 0,     // make10
    currentCount: 0,       // counter20
    trayCoins: [],         // coins (array of coin values)
    seenModeIntro: { make10: false, counter20: false, coins: false },
  };

  /* ==================== DOM REFS ==================== */
  const $ = id => document.getElementById(id);
  const vHome = $('v-home');
  const vPlay = $('v-play');
  const homeAudioBtn = $('homeAudioBtn');
  const playAudioBtn = $('playAudioBtn');
  const homeStarCount = $('homeStarCount');
  const playStarCount = $('playStarCount');
  const jarFill = $('jarFill');
  const starJarWidget = $('starJarWidget');
  const helperToggleBtn = $('helperToggleBtn');
  const helperToggleLabel = $('helperToggleLabel');
  const customerWrap = $('customerWrap');
  const customerImg = $('customerImg');
  const customerName = $('customerName');
  const sparkleBurst = $('sparkleBurst');
  const orderKicker = $('orderKicker');
  const orderText = $('orderText');
  const ticketVisualRow = $('ticketVisualRow');
  const feedbackBanner = $('feedbackBanner');
  const trayTitle = $('trayTitle');
  const runningTotalBadge = $('runningTotalBadge');
  const traySurface = $('traySurface');
  const supplyShelf = $('supplyShelf');
  const ringBellBtn = $('ringBellBtn');
  const celebrateModal = $('celebrateModal');

  /* ==================== HELPERS ==================== */
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function updateAudioUI() {
    const icon = audioEnabled ? '#ico-speak' : '#ico-mute';
    homeAudioBtn.innerHTML = `<svg><use href="${icon}"/></svg><span>${audioEnabled ? 'Sound On' : 'Muted'}</span>`;
    playAudioBtn.innerHTML = `<svg><use href="${icon}"/></svg>`;
    homeAudioBtn.classList.toggle('muted', !audioEnabled);
    playAudioBtn.classList.toggle('muted', !audioEnabled);
  }

  function updateJarUI(pop = false) {
    const inJar = state.stars % 10;
    const displayCount = (state.stars > 0 && inJar === 0) ? 10 : inJar;
    homeStarCount.textContent = `${displayCount} / 10`;
    playStarCount.textContent = `${displayCount}/10`;
    jarFill.style.height = `${displayCount * 10}%`;
    if (pop) {
      starJarWidget.classList.remove('pop');
      void starJarWidget.offsetWidth;
      starJarWidget.classList.add('pop');
    }
  }

  function updateHelperUI() {
    helperToggleBtn.classList.toggle('helper-on', state.helperOn);
    helperToggleBtn.setAttribute('aria-pressed', String(state.helperOn));
    helperToggleLabel.textContent = state.helperOn ? 'Helper: On' : 'Helper: Off';
    runningTotalBadge.classList.toggle('hidden-helper', !state.helperOn);
    renderTicketVisuals();
  }

  function setFeedback(msg, kind) {
    if (!msg) {
      feedbackBanner.hidden = true;
      feedbackBanner.textContent = '';
      feedbackBanner.className = 'feedback-banner';
      return;
    }
    feedbackBanner.hidden = false;
    feedbackBanner.textContent = msg;
    feedbackBanner.className = `feedback-banner ${kind}`;
  }

  function triggerSparkles() {
    sparkleBurst.innerHTML = '';
    const glyphs = ['⭐', '✨', '🌟', '💛', '✨', '⭐'];
    glyphs.forEach((g, i) => {
      const el = document.createElement('span');
      el.className = 'sparkle-star';
      el.textContent = g;
      const angle = (i / glyphs.length) * Math.PI * 2;
      el.style.left = '50%';
      el.style.top = '45%';
      el.style.setProperty('--tx', `${Math.round(Math.cos(angle) * 72)}px`);
      el.style.setProperty('--ty', `${Math.round(Math.sin(angle) * 62 - 18)}px`);
      sparkleBurst.appendChild(el);
    });
  }

  /* ==================== ORDER GENERATION ==================== */
  function nextOrder(speakIntro = false) {
    state.locked = false;
    state.roundCount++;
    state.customerIdx = (state.customerIdx + 1) % CUSTOMERS.length;
    const customer = CUSTOMERS[state.customerIdx];
    const treat = pick(TREATS);

    customerImg.src = customer.img;
    customerImg.alt = customer.name;
    customerName.textContent = customer.name;
    customerWrap.classList.remove('arrive', 'happy', 'curious');
    void customerWrap.offsetWidth;
    customerWrap.classList.add('arrive');
    setFeedback('', '');

    if (state.mode === 'make10') {
      const start = randInt(1, 9);
      const need = 10 - start;
      const distractors = new Set([need]);
      while (distractors.size < 3) {
        const d = Math.max(1, Math.min(9, need + pick([-3, -2, -1, 1, 2, 3])));
        distractors.add(d);
      }
      state.order = {
        mode: 'make10',
        customer,
        treat,
        start,
        target: 10,
        need,
        choices: shuffle([...distractors]),
      };
      state.selectedBasket = 0;
      orderKicker.textContent = 'Make-10 Bakery';
      orderText.textContent = `"I already have ${start} ${start === 1 ? treat.singular : treat.plural}. Help me make 10!"`;
      trayTitle.textContent = 'Ten-Frame Baking Tray';
      if (speakIntro && !state.seenModeIntro.make10) {
        state.seenModeIntro.make10 = true;
        playClip('02_mode_make10');
      } else {
        playClip(state.roundCount % 2 === 1 ? customer.greetClip : '08_prompt_make10');
      }
    } else if (state.mode === 'counter20') {
      const isSub = state.roundCount % 3 === 0;
      if (!isSub) {
        const start = randInt(3, 11);
        const add = randInt(2, Math.min(9, 20 - start));
        const target = start + add;
        state.order = { mode: 'counter20', op: 'add', customer, treat, start, target };
        state.currentCount = start;
        orderKicker.textContent = 'Counter Math • Add Within 20';
        orderText.textContent = `"There are ${start} ${treat.plural} on the tray. Please pack ${target} altogether!"`;
        if (speakIntro && !state.seenModeIntro.counter20) {
          state.seenModeIntro.counter20 = true;
          playClip('03_mode_counter20');
        } else {
          playClip('09_prompt_add20');
        }
      } else {
        const start = randInt(11, 19);
        const remove = randInt(2, Math.min(8, start - 4));
        const target = start - remove;
        state.order = { mode: 'counter20', op: 'sub', customer, treat, start, target };
        state.currentCount = start;
        orderKicker.textContent = 'Counter Math • Take Away Within 20';
        orderText.textContent = `"Oops, ${start} ${treat.plural} on the tray! I only need ${target}. Please put extras back!"`;
        if (speakIntro && !state.seenModeIntro.counter20) {
          state.seenModeIntro.counter20 = true;
          playClip('03_mode_counter20');
        } else {
          playClip('10_prompt_sub20');
        }
      }
      trayTitle.textContent = 'Double Ten-Frame Counter (Up to 20)';
    } else {
      const item = pick(COIN_ITEMS);
      // Age-6 friendly progressive prices (8¢ to 68¢)
      const tier = state.stars < 3 ? [8, 11, 15, 16, 20, 22, 26, 30] : [17, 23, 28, 31, 35, 37, 41, 46, 52, 56, 63];
      const price = pick(tier);
      state.order = { mode: 'coins', customer, item, target: price };
      state.trayCoins = [];
      orderKicker.textContent = 'Coin Counter';
      orderText.textContent = `"One ${item.name.toLowerCase()}, please! That comes to ${price}¢."`;
      trayTitle.textContent = 'Felt Checkout Tray (Tap a coin on tray to return)';
      if (speakIntro && !state.seenModeIntro.coins) {
        state.seenModeIntro.coins = true;
        playClip('04_mode_coins');
      } else {
        playClip(state.roundCount % 2 === 1 ? customer.greetClip : '11_prompt_coins');
      }
    }

    renderAllPlay();
  }

  /* ==================== RENDERING ==================== */
  function renderTicketVisuals() {
    const o = state.order;
    if (!o) return;
    ticketVisualRow.innerHTML = '';

    if (o.mode === 'make10') {
      if (!state.helperOn) {
        ticketVisualRow.innerHTML = `<div class="bond-equation"><span>Goal:</span><span class="bond-bubble target">10</span></div>`;
        return;
      }
      const added = state.selectedBasket ? String(state.selectedBasket) : '?';
      ticketVisualRow.innerHTML = `
        <div class="bond-equation" aria-label="Number bond">
          <span class="bond-bubble">${o.start}</span>
          <span>+</span>
          <span class="bond-bubble unknown">${added}</span>
          <span>=</span>
          <span class="bond-bubble target">10</span>
        </div>`;
    } else if (o.mode === 'counter20') {
      if (!state.helperOn) {
        ticketVisualRow.innerHTML = `<div class="bond-equation"><span>Order:</span><span class="bond-bubble target">${o.target}</span></div>`;
        return;
      }
      const diff = o.op === 'add' ? Math.max(0, state.currentCount - o.start) : Math.max(0, o.start - state.currentCount);
      const sym = o.op === 'add' ? '+' : '−';
      ticketVisualRow.innerHTML = `
        <div class="bond-equation" aria-label="Number bond">
          <span class="bond-bubble">${o.start}</span>
          <span>${sym}</span>
          <span class="bond-bubble unknown">${diff || '?'}</span>
          <span>=</span>
          <span class="bond-bubble target">${o.target}</span>
        </div>`;
    } else {
      ticketVisualRow.innerHTML = `
        <div class="price-tag">
          <span class="price-tag-hole"></span>
          <span class="price-tag-item">${o.item.emoji}</span>
          <span class="price-tag-amount">${o.target}¢</span>
        </div>`;
    }
  }

  function renderTray() {
    const o = state.order;
    if (!o) return;
    traySurface.innerHTML = '';

    if (o.mode === 'make10') {
      const total = o.start + state.selectedBasket;
      runningTotalBadge.textContent = `On tray: ${total} / 10`;

      const frame = document.createElement('div');
      frame.className = 'ten-frame';
      for (let i = 0; i < 10; i++) {
        const slot = document.createElement('div');
        slot.className = 'tf-slot';
        if (i < o.start) {
          slot.classList.add('filled');
          slot.innerHTML = `<span class="treat-glyph">${o.treat.emoji}</span>`;
        } else if (i < Math.min(10, total)) {
          slot.classList.add('filled', 'added', 'pop-in', 'removable');
          slot.title = 'Tap to remove basket';
          slot.innerHTML = `<span class="treat-glyph">${o.treat.emoji}</span>`;
          slot.addEventListener('click', () => {
            if (state.locked) return;
            state.selectedBasket = 0;
            playPopOut();
            renderAllPlay();
          });
        }
        frame.appendChild(slot);
      }
      traySurface.appendChild(frame);

      if (total > 10) {
        const overflow = document.createElement('div');
        overflow.className = 'running-total-badge';
        overflow.textContent = `+${total - 10} overflowing!`;
        traySurface.appendChild(overflow);
      }
    } else if (o.mode === 'counter20') {
      runningTotalBadge.textContent = `On tray: ${state.currentCount}`;
      const wrap = document.createElement('div');
      wrap.className = 'ten-frames-wrap';

      for (let f = 0; f < 2; f++) {
        const frame = document.createElement('div');
        frame.className = 'ten-frame';
        for (let s = 0; s < 10; s++) {
          const idx = f * 10 + s;
          const slot = document.createElement('div');
          slot.className = 'tf-slot';
          if (idx < state.currentCount) {
            slot.classList.add('filled', 'removable');
            if (o.op === 'add' && idx >= o.start) slot.classList.add('added', 'pop-in');
            slot.title = 'Tap to take one off';
            slot.innerHTML = `<span class="treat-glyph">${o.treat.emoji}</span>`;
            slot.addEventListener('click', () => {
              if (state.locked || state.currentCount <= 0) return;
              state.currentCount--;
              playPopOut();
              setFeedback('', '');
              renderAllPlay();
            });
          } else {
            slot.style.cursor = 'pointer';
            slot.title = 'Tap to add one treat';
            slot.addEventListener('click', () => {
              if (state.locked || state.currentCount >= 20) return;
              state.currentCount++;
              playWoodThud();
              setFeedback('', '');
              renderAllPlay();
            });
          }
          frame.appendChild(slot);
        }
        wrap.appendChild(frame);
      }
      traySurface.appendChild(wrap);
    } else {
      const sum = state.trayCoins.reduce((a, b) => a + b, 0);
      runningTotalBadge.textContent = `On tray: ${sum}¢`;

      const felt = document.createElement('div');
      felt.className = 'coin-tray-felt';
      if (state.trayCoins.length === 0) {
        felt.innerHTML = '<div class="coin-tray-empty">Tap coins below to place them on the checkout tray!</div>';
      } else {
        state.trayCoins.forEach((val, idx) => {
          const coin = COINS.find(c => c.value === val);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tray-coin-btn';
          btn.setAttribute('aria-label', `Remove ${coin.name} (${coin.label})`);
          btn.innerHTML = coinSvg(coin, 0.94);
          btn.addEventListener('click', () => {
            if (state.locked) return;
            state.trayCoins.splice(idx, 1);
            playCoinClink(val);
            setFeedback('', '');
            renderAllPlay();
          });
          felt.appendChild(btn);
        });
      }
      traySurface.appendChild(felt);
    }
  }

  function renderSupplyShelf() {
    const o = state.order;
    if (!o) return;
    supplyShelf.innerHTML = '';

    if (o.mode === 'make10') {
      o.choices.forEach(num => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'basket-btn' + (state.selectedBasket === num ? ' selected' : '');
        btn.innerHTML = `
          <span class="basket-num">+${num}</span>
          <span class="basket-treats">${o.treat.emoji.repeat(num)}</span>
          <span class="basket-sub">${num} ${num === 1 ? 'treat' : 'treats'}</span>
        `;
        btn.addEventListener('click', () => {
          if (state.locked) return;
          state.selectedBasket = (state.selectedBasket === num) ? 0 : num;
          playWoodThud();
          setFeedback('', '');
          renderAllPlay();
        });
        supplyShelf.appendChild(btn);
      });
    } else if (o.mode === 'counter20') {
      const buttons = [
        { label: '+1 Treat', delta: 1, cls: '' },
        { label: '+5 Basket', delta: 5, cls: '' },
        { label: '−1 Put Back', delta: -1, cls: 'minus' },
      ];
      buttons.forEach(b => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'math-btn ' + b.cls;
        btn.innerHTML = `<span class="m-emoji">${o.treat.emoji}</span><span>${b.label}</span>`;
        btn.addEventListener('click', () => {
          if (state.locked) return;
          const next = Math.max(0, Math.min(20, state.currentCount + b.delta));
          if (next === state.currentCount) return;
          state.currentCount = next;
          if (b.delta > 0) playWoodThud(); else playPopOut();
          setFeedback('', '');
          renderAllPlay();
        });
        supplyShelf.appendChild(btn);
      });
    } else {
      COINS.forEach(coin => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'coin-choice-btn';
        btn.setAttribute('aria-label', `Add ${coin.name} (${coin.label})`);
        btn.innerHTML = `${coinSvg(coin, 1)}<span class="coin-name">${coin.name}</span>`;
        btn.addEventListener('click', () => {
          if (state.locked || state.trayCoins.length >= 18) return;
          state.trayCoins.push(coin.value);
          playCoinClink(coin.value);
          setFeedback('', '');
          renderAllPlay();
        });
        supplyShelf.appendChild(btn);
      });
    }
  }

  function renderAllPlay() {
    renderTicketVisuals();
    renderTray();
    renderSupplyShelf();
  }

  /* ==================== SERVE ORDER (RING BRASS BELL) ==================== */
  function checkOrder() {
    if (state.locked || !state.order) return;
    ringBellBtn.classList.remove('ringing');
    void ringBellBtn.offsetWidth;
    ringBellBtn.classList.add('ringing');
    playBrassBell();

    const o = state.order;
    let current = 0;
    if (o.mode === 'make10') current = o.start + state.selectedBasket;
    else if (o.mode === 'counter20') current = state.currentCount;
    else current = state.trayCoins.reduce((a, b) => a + b, 0);

    if (current === o.target) {
      state.locked = true;
      state.stars++;
      updateJarUI(true);
      customerWrap.classList.remove('happy', 'curious');
      void customerWrap.offsetWidth;
      customerWrap.classList.add('happy');
      triggerSparkles();

      const unit = o.mode === 'coins' ? '¢' : ` ${o.treat.plural}`;
      setFeedback(`Ding! Perfect ${o.target}${unit}! ${o.customer.name} is smiling!`, 'ok');
      setTimeout(playRegisterChime, 160);

      if (state.stars % 10 === 0) {
        playClip('18_jar_full');
        setTimeout(() => { celebrateModal.hidden = false; }, 950);
      } else {
        playClip(pick(['13_yay_1', '14_yay_2', '15_yay_3']));
        setTimeout(() => {
          if (state.view === 'play') nextOrder(false);
        }, 2100);
      }
    } else if (current < o.target) {
      customerWrap.classList.remove('curious');
      void customerWrap.offsetWidth;
      customerWrap.classList.add('curious');
      traySurface.classList.remove('wiggle');
      void traySurface.offsetWidth;
      traySurface.classList.add('wiggle');
      setTimeout(playGentleNudge, 140);
      playClip('16_try_low');
      const diff = o.target - current;
      const hintTxt = state.helperOn
        ? `Almost! You need ${diff}${o.mode === 'coins' ? '¢' : ''} more to reach ${o.target}${o.mode === 'coins' ? '¢' : ''}.`
        : 'Almost! That’s a little too few — let’s count and add a bit more!';
      setFeedback(hintTxt, 'nudge');
    } else {
      customerWrap.classList.remove('curious');
      void customerWrap.offsetWidth;
      customerWrap.classList.add('curious');
      traySurface.classList.remove('wiggle');
      void traySurface.offsetWidth;
      traySurface.classList.add('wiggle');
      setTimeout(playGentleNudge, 140);
      playClip('17_try_high');
      const over = current - o.target;
      const hintTxt = state.helperOn
        ? `A little too many! Try taking off ${over}${o.mode === 'coins' ? '¢' : ''} from the tray.`
        : 'Whoa, a little too many! Tap an item on the tray to take some back.';
      setFeedback(hintTxt, 'nudge');
    }
  }

  /* ==================== NAVIGATION & EVENTS ==================== */
  function openMode(mode) {
    state.mode = mode;
    state.view = 'play';
    vHome.classList.remove('active');
    vPlay.classList.add('active');
    document.querySelectorAll('.mode-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    nextOrder(true);
  }

  function goHome() {
    stopVoice();
    state.view = 'home';
    vPlay.classList.remove('active');
    vHome.classList.add('active');
  }

  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      ensureAudioCtx();
      openMode(card.dataset.mode);
    });
  });

  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      ensureAudioCtx();
      if (tab.dataset.mode !== state.mode) openMode(tab.dataset.mode);
    });
  });

  $('toHomeBtn').addEventListener('click', goHome);

  $('welcomeSpeakBtn').addEventListener('click', () => {
    ensureAudioCtx();
    playClip('01_welcome');
  });

  function toggleAudio() {
    audioEnabled = !audioEnabled;
    if (!audioEnabled) stopVoice();
    updateAudioUI();
  }
  homeAudioBtn.addEventListener('click', toggleAudio);
  playAudioBtn.addEventListener('click', toggleAudio);

  helperToggleBtn.addEventListener('click', () => {
    state.helperOn = !state.helperOn;
    updateHelperUI();
  });

  $('replayPromptBtn').addEventListener('click', () => {
    ensureAudioCtx();
    if (!state.order) return;
    if (state.order.mode === 'make10') playClip('08_prompt_make10');
    else if (state.order.mode === 'counter20') playClip(state.order.op === 'add' ? '09_prompt_add20' : '10_prompt_sub20');
    else playClip('11_prompt_coins');
  });

  $('voiceHintBtn').addEventListener('click', () => {
    ensureAudioCtx();
    if (!state.order) return;
    if (state.order.mode === 'make10') playClip('19_hint_make10');
    else if (state.order.mode === 'coins') playClip('20_hint_coins');
    else playClip('12_ring_bell');
  });

  $('clearTrayBtn').addEventListener('click', () => {
    if (state.locked || !state.order) return;
    playPopOut();
    setFeedback('', '');
    if (state.order.mode === 'make10') state.selectedBasket = 0;
    else if (state.order.mode === 'counter20') state.currentCount = state.order.start;
    else state.trayCoins = [];
    renderAllPlay();
  });

  ringBellBtn.addEventListener('click', () => {
    ensureAudioCtx();
    checkOrder();
  });

  $('celContinueBtn').addEventListener('click', () => {
    celebrateModal.hidden = true;
    nextOrder(false);
  });

  // Init
  updateAudioUI();
  updateJarUI(false);
  updateHelperUI();
})();
