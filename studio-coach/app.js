(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const AGES = window.AGES;
const SUBJ_ORDER = window.SUBJ_ORDER;
const SUBJ = window.SUBJ;
const CHECK_ICONS = window.CHECK_ICONS;
const STROKE_DEMOS = window.STROKE_DEMOS;
const STROKE_DEMO_ORDER = window.STROKE_DEMO_ORDER;
const ART_GLOSSARY = window.ART_GLOSSARY;

const POLISH_ITEMS = [
  'Deepest darks (richest shadows & dark eyes)',
  'Saved whites & bright highlights',
  'Clean, confident outer edges',
  'Cast shadow anchoring it on the page',
  'Artist signature & date in the corner!'
];

const LS_KEY = 'studio-coach-v2';
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(LS_KEY) || localStorage.getItem('studio-coach-v1') || '{}');
} catch(e) {}

let subj = SUBJ[saved.subj] ? saved.subj : 'owl';
let age = AGES[saved.age] ? saved.age : 'eliza';
let step = 0;
let opacity = 1;
let traceDots = true; // default on for Luke
let parentUnlocked = !!saved.parentUnlocked;
let stamps = saved.stamps || {};
let checkState = saved.checkState || {};   // key: subj-age-stepKey -> { idx: 'yes'|'no' }
let polishState = saved.polishState || {}; // key: subj-age -> { idx: true }
let openDemo = false;
let activeGloss = null;
let warmTimer = null, warmSec = 60;
let replayTimer = null;
let userPhotoUrl = null;

function persist(){
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      subj, age, stamps, parentUnlocked, checkState, polishState
    }));
  } catch(e) {}
}

/* ---------- tiny sound chime ---------- */
let ctx = null;
function ac(){ if(!ctx) try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {} }
function chime(freq=520, dur=.09){
  if(!ctx) return;
  try {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(.045, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  } catch(e) {}
}

/* ---------- speech ---------- */
function stopSpeak(){
  if(window.SHRSpeech) SHRSpeech.stop();
  else try { speechSynthesis.cancel(); } catch(e) {}
  $('#speakBtn').classList.remove('speaking');
  $('#speakBtn span').textContent = 'Read';
}
function speak(text){
  stopSpeak();
  text = String(text||'').replace(/\s+/g,' ').trim();
  if(!text) return;
  const done = () => stopSpeak();
  $('#speakBtn').classList.add('speaking');
  $('#speakBtn span').textContent = 'Stop';
  const clip = (window.SHR_CLIPS||{})[text];
  const opts = { text:text, rate:.94, pitch:1.02, onend:done, onerror:done };
  if(clip && window.SHRSpeech && SHRSpeech.play) SHRSpeech.play(clip, opts);
  else if(window.SHRSpeech && SHRSpeech.supported) SHRSpeech.speak(text, opts);
  else stopSpeak();
}

/* ---------- cumulative progressive layer builder ---------- */
function cumulativeLayersFor(s, a, k){
  if(k === 'look') return [{ key: s + '-look', cls: 'lyr-curr' }];
  if(a === 'luke'){
    if(k === 'shapes') return [{ key: s + '-shapes-luke', cls: 'lyr-curr' }];
    if(k === 'contour') return [
      { key: s + '-shapes-luke', cls: 'lyr-prev lyr-prev-soft' },
      { key: s + '-outline-luke', cls: 'lyr-curr' }
    ];
    if(k === 'finish') return [
      { key: s + '-finish-luke', cls: 'lyr-curr' },
      { key: s + '-outline-luke', cls: 'lyr-prev-ink' }
    ];
  }
  if(a === 'ian'){
    if(k === 'shapes') return [{ key: s + '-shapes', cls: 'lyr-curr' }];
    if(k === 'construction') return [
      { key: s + '-shapes', cls: 'lyr-prev' },
      { key: s + '-construction', cls: 'lyr-curr' }
    ];
    if(k === 'contour') return [
      { key: s + '-shapes', cls: 'lyr-prev lyr-prev-soft' },
      { key: s + '-contour', cls: 'lyr-curr' }
    ];
    if(k === 'finish') return [
      { key: s + '-contour', cls: 'lyr-prev-ink' },
      { key: s + '-finish-ian', cls: 'lyr-curr' }
    ];
  }
  // Eliza
  if(k === 'shapes') return [{ key: s + '-shapes', cls: 'lyr-curr' }];
  if(k === 'construction') return [
    { key: s + '-shapes', cls: 'lyr-prev' },
    { key: s + '-construction', cls: 'lyr-curr' }
  ];
  if(k === 'contour') return [
    { key: s + '-shapes', cls: 'lyr-prev lyr-prev-soft' },
    { key: s + '-contour', cls: 'lyr-curr' }
  ];
  if(k === 'midtones') return [
    { key: s + '-contour', cls: 'lyr-prev-ink' },
    { key: s + '-midtones', cls: 'lyr-curr' }
  ];
  if(k === 'finish') return [
    { key: s + '-contour', cls: 'lyr-prev-ink' },
    { key: s + '-midtones', cls: 'lyr-prev-ink' },
    { key: s + '-finish', cls: 'lyr-curr' }
  ];
  return [];
}

function buildCompositeSvg(s, a, k, idPrefix){
  const list = cumulativeLayersFor(s, a, k);
  let vb = '0 0 1000 1000';
  let out = '';
  for(const item of list){
    const L = window.LAYERS && window.LAYERS[item.key];
    if(!L) continue;
    vb = L.vb;
    let svgBody = L.svg;
    if(idPrefix){
      svgBody = svgBody
        .replace(/id="([^"]+)"/g, 'id="' + idPrefix + '$1"')
        .replace(/url\(#([^)]+)\)/g, 'url(#' + idPrefix + '$1)');
    }
    out += '<g class="' + item.cls + '">' + svgBody + '</g>';
  }
  return { vb, svg: out };
}

/* ---------- sequential step unlock ---------- */
function stepChecksDone(s, a, k){
  const list = (SUBJ[s].checks[k] && SUBJ[s].checks[k][a]) || [];
  if(!list.length) return true;
  const st = checkState[s + '-' + a + '-' + k] || {};
  return list.every((_, idx) => st[idx] === 'yes');
}

function maxUnlockedStep(){
  const stList = AGES[age].steps;
  if(parentUnlocked) return stList.length - 1;
  let unlocked = 0;
  for(let i = 0; i < stList.length - 1; i++){
    if(stepChecksDone(subj, age, stList[i].k)) unlocked = i + 1;
    else break;
  }
  return unlocked;
}

/* ---------- rendering ---------- */
function fitPaper(){
  const st = $('#stage'), pp = $('#paper');
  const S = SUBJ[subj];
  const sw = st.clientWidth - 18, sh = st.clientHeight - 18;
  if(sw <= 0 || sh <= 0) return;
  const ar = +S.ar2;
  pp.classList.toggle('wide', (sw / sh) < ar);
}

function renderSubject(){
  const S = SUBJ[subj];
  const idx = SUBJ_ORDER.indexOf(subj) + 1;
  $('#subjPickImg').src = S.img;
  $('#subjPickName').textContent = S.name;
  $('#subjPickSkill').textContent = S.stage + ' (' + idx + '/' + SUBJ_ORDER.length + ')';
  $('#photo').src = S.img;
  $('#photo').alt = S.name;
  $('#paper').style.setProperty('--ar', S.ar);
  document.documentElement.style.setProperty('--sar', S.ar2);
  fitPaper();
}

function renderSteps(){
  const stList = AGES[age].steps;
  const maxU = maxUnlockedStep();
  const box = $('#steps');
  box.dataset.n = String(stList.length);
  box.innerHTML = stList.map((s, i) => {
    const done = stepChecksDone(subj, age, s.k);
    const locked = i > maxU;
    const cls = 'step' + (done ? ' done' : '') + (locked ? ' locked' : '');
    const icon = done ? '✓' : (locked ? '🔒' : String(i + 1));
    return '<button class="' + cls + '" data-i="' + i + '" role="tab" aria-selected="' + (i === step) + '" aria-disabled="' + locked + '"><i>' + icon + '</i><span>' + s.t + '</span></button>';
  }).join('');
  $('#scrub').max = stList.length - 1;
  $('#scrub').value = step;
  $('#prev').disabled = (step === 0);
  $('#next').disabled = (step >= stList.length - 1) || (step >= maxU);

  const ub = $('#unlockBtn');
  ub.classList.toggle('unlocked', parentUnlocked);
  ub.innerHTML = '<svg><use href="#' + (parentUnlocked ? 'i-unlock' : 'i-lock') + '"/></svg><span>' + (parentUnlocked ? 'All open' : 'Parent') + '</span>';
}

function renderLayer(overrideStepIndex){
  const stList = AGES[age].steps;
  const ov = $('#ov');
  if(overrideStepIndex === -1){
    // Blank paper frame during replay
    const L0 = window.LAYERS[subj + '-look'];
    if(L0) ov.setAttribute('viewBox', L0.vb);
    ov.innerHTML = '';
    ov.classList.remove('fade');
    $('#stagelabel').textContent = SUBJ[subj].name + ' · Blank Sketchbook Page';
    return;
  }
  const idx = (typeof overrideStepIndex === 'number') ? overrideStepIndex : step;
  const stObj = stList[idx];
  const comp = buildCompositeSvg(subj, age, stObj.k, '');
  if(!comp.svg){
    ov.classList.add('fade');
    ov.innerHTML = '';
  } else {
    ov.setAttribute('viewBox', comp.vb);
    ov.innerHTML = comp.svg;
    ov.classList.remove('fade');
  }
  const showTrace = (age === 'luke') && (stObj.k === 'shapes' || stObj.k === 'contour');
  $('#traceDotsBtn').hidden = !showTrace;
  $('#traceDotsBtn').setAttribute('aria-pressed', String(traceDots));
  ov.classList.toggle('trace-dots', showTrace && traceDots);
  ov.classList.toggle('paper-mode', opacity <= 0.05);

  $('#stagelabel').textContent = SUBJ[subj].name + ' · Step ' + (idx + 1) + ' of ' + stList.length + ': ' + stObj.t;
}

function renderInlineDemo(){
  const S = SUBJ[subj];
  const k = AGES[age].steps[step].k;
  const demoId = (S.demos && S.demos[k] && S.demos[k][age]) || 'ghost';
  const demo = STROKE_DEMOS[demoId];
  const btn = $('#showDemoBtn');
  const box = $('#inlineDemo');
  if(!demo){
    btn.hidden = true;
    box.hidden = true;
    return;
  }
  btn.hidden = false;
  btn.classList.toggle('on', openDemo);
  btn.textContent = openDemo ? 'Hide demo' : 'Show me how';
  box.hidden = !openDemo;
  if(openDemo){
    box.innerHTML =
      '<div class="id-head"><b>' + demo.name + '</b>' +
        '<div class="id-actions">' +
          '<button type="button" class="id-btn" id="demoReplayBtn">↻ Replay</button>' +
          '<button type="button" class="id-btn" id="demoAllBtn">All 11</button>' +
        '</div>' +
      '</div>' +
      '<div id="demoSvgHost">' + demo.svg + '</div>' +
      '<p class="id-cap">' + demo.caption + '</p>' +
      '<p class="id-tip">' + demo.tip + '</p>';
    $('#demoReplayBtn').addEventListener('click', () => {
      const host = $('#demoSvgHost');
      host.innerHTML = '';
      void host.offsetWidth;
      host.innerHTML = demo.svg;
    });
    $('#demoAllBtn').addEventListener('click', () => openTechGuide());
  }
}

function renderGlossary(){
  const S = SUBJ[subj];
  const k = AGES[age].steps[step].k;
  const wrap = $('#glossaryWrap');
  // Show inline art-term glossary chips on Eliza (and any step that has terms)
  const keys = (age === 'eliza' && S.terms && S.terms[k]) ? S.terms[k] : [];
  if(!keys.length){
    wrap.hidden = true;
    wrap.innerHTML = '';
    return;
  }
  wrap.hidden = false;
  if(!activeGloss || !keys.includes(activeGloss)) activeGloss = keys[0];
  const chips = keys.map(gk => {
    const g = ART_GLOSSARY[gk];
    if(!g) return '';
    return '<button type="button" class="gloss-chip' + (gk === activeGloss ? ' on' : '') + '" data-gk="' + gk + '">' + g.term + '?</button>';
  }).join('');
  const cur = ART_GLOSSARY[activeGloss];
  wrap.innerHTML =
    '<div class="gloss-chips">' + chips + '</div>' +
    (cur ? '<div class="gloss-def"><b>' + cur.term + ':</b> ' + cur.def + '</div>' : '');
  $$('#glossaryWrap .gloss-chip').forEach(b => b.addEventListener('click', () => {
    activeGloss = b.dataset.gk;
    renderGlossary();
  }));
}

function renderCue(){
  const S = SUBJ[subj];
  const stObj = AGES[age].steps[step];
  const k = stObj.k;
  $('#cueStep').textContent = 'Step ' + (step + 1) + ' of ' + AGES[age].steps.length;
  $('#cueTitle').textContent = stObj.t;
  const techTxt = (S.tech[k] && S.tech[k][age]) || '';
  $('#cueTech').textContent = techTxt;
  $('#cueTech').hidden = !techTxt;
  $('#cueText').textContent = (S.cues[k] && S.cues[k][age]) || '';

  // Visual tilt guide (replaces raw degree numbers!)
  const tiltKey = S.tilts && S.tilts[k];
  $('#tiltWrap').innerHTML = tiltKey ? window.renderTiltBadge(tiltKey) : '';

  // Parent tip on every step
  $('#parentTipText').textContent = (S.parentTip && S.parentTip[k]) || '';

  renderInlineDemo();
  renderGlossary();
}

function renderChecks(){
  const stList = AGES[age].steps;
  const stObj = stList[step];
  const k = stObj.k;
  const card = $('#checkCard');
  const list = (SUBJ[subj].checks[k] && SUBJ[subj].checks[k][age]) || [];
  const stateKey = subj + '-' + age + '-' + k;
  const cur = checkState[stateKey] || {};

  card.classList.toggle('luke-mode', age === 'luke');
  const yesCount = list.filter((_, i) => cur[i] === 'yes').length;
  $('#checkProg').textContent = yesCount + '/' + list.length;

  $('#checkList').innerHTML = list.map((item, i) => {
    const val = cur[i];
    const yesLabel = age === 'luke' ? '✓' : 'Yes!';
    const noLabel = age === 'luke' ? '?' : 'Not yet';
    return '<div class="cc-item' + (val === 'yes' ? ' yes' : '') + '">' +
      '<div class="cc-top">' +
        '<div class="cc-ic" aria-hidden="true">' + (CHECK_ICONS[item.ic] || CHECK_ICONS.edge) + '</div>' +
        '<div class="cc-q">' + item.q + '</div>' +
        '<div class="cc-btns">' +
          '<button type="button" class="cc-btn y' + (val === 'yes' ? ' on' : '') + '" data-ci="' + i + '" data-v="yes" aria-label="Yes, looks good">' + yesLabel + '</button>' +
          '<button type="button" class="cc-btn n' + (val === 'no' ? ' on' : '') + '" data-ci="' + i + '" data-v="no" aria-label="Not yet, show fix tip">' + noLabel + '</button>' +
        '</div>' +
      '</div>' +
      (val === 'no' ? '<div class="cc-fix"><b>Fix tip:</b> ' + item.fix + '</div>' : '') +
    '</div>';
  }).join('');

  $$('#checkList .cc-btn').forEach(b => b.addEventListener('click', () => {
    ac();
    const ci = +b.dataset.ci;
    const v = b.dataset.v;
    if(!checkState[stateKey]) checkState[stateKey] = {};
    checkState[stateKey][ci] = v;
    persist();
    renderChecks();
    renderSteps();
    chime(v === 'yes' ? 620 : 390, .08);
  }));

  const isLast = (step === stList.length - 1);
  const allYes = yesCount === list.length && list.length > 0;
  const nextBtn = $('#checkNextBtn');
  if(!isLast && allYes){
    nextBtn.hidden = false;
    nextBtn.textContent = 'Ready for Step ' + (step + 2) + ': ' + stList[step + 1].t + ' →';
  } else {
    nextBtn.hidden = true;
  }
}

function renderFinishStage(){
  const k = AGES[age].steps[step].k;
  const isFinish = (k === 'finish');
  $('#finishStage').hidden = !isFinish;
  if(!isFinish) return;

  const S = SUBJ[subj];
  $('#finPhoto').src = S.img;
  const labelMap = {
    luke: 'Luke’s Colored Finish',
    ian: 'Ian’s Shaded Finish',
    eliza: 'Eliza’s Pencil Finish'
  };
  $('#finLabel').textContent = labelMap[age] || 'Finished Drawing';

  const comp = buildCompositeSvg(subj, age, 'finish', 'fin-');
  const finSvg = $('#finSvg');
  finSvg.setAttribute('viewBox', comp.vb);
  finSvg.innerHTML = comp.svg;

  // Also mirror into user photo compare SVG
  const refComp = buildCompositeSvg(subj, age, 'finish', 'uref-');
  const uref = $('#userRefSvg');
  uref.setAttribute('viewBox', refComp.vb);
  uref.innerHTML = refComp.svg;

  // Squint & compare 5-item polish checklist
  const pKey = subj + '-' + age;
  const pCur = polishState[pKey] || {};
  const doneN = POLISH_ITEMS.filter((_, i) => !!pCur[i]).length;
  $('#polishProg').textContent = doneN + '/' + POLISH_ITEMS.length;
  $('#polishList').innerHTML = POLISH_ITEMS.map((txt, i) => {
    const on = !!pCur[i];
    return '<label class="pol-row' + (on ? ' on' : '') + '">' +
      '<input type="checkbox" data-pi="' + i + '"' + (on ? ' checked' : '') + '>' +
      '<span>' + txt + '</span>' +
    '</label>';
  }).join('');
  $$('#polishList input').forEach(inp => inp.addEventListener('change', () => {
    ac();
    if(!polishState[pKey]) polishState[pKey] = {};
    polishState[pKey][+inp.dataset.pi] = inp.checked;
    persist();
    renderFinishStage();
    chime(inp.checked ? 640 : 400, .07);
  }));

  // Local sketchbook photo preview state
  $('#capturePreview').hidden = !userPhotoUrl;
  $('#removeCaptureBtn').hidden = !userPhotoUrl;
  if(userPhotoUrl) $('#userPhotoImg').src = userPhotoUrl;
}

function renderOpacity(){
  $('#photo').style.opacity = opacity;
  $('#opSlider').value = Math.round(opacity * 100);
  $('#ov').classList.toggle('paper-mode', opacity <= 0.05);
  $$('#viewSeg button').forEach(b => {
    const m = b.dataset.mode;
    const on = (m === 'photo' && opacity >= 0.85) ||
               (m === 'ghost' && opacity > 0.05 && opacity < 0.85) ||
               (m === 'drawing' && opacity <= 0.05);
    b.classList.toggle('on', on);
  });
}

function renderStamps(){
  const key = subj + '-' + age;
  const has = !!stamps[key];
  $('#stampmark span').textContent = AGES[age].name + ' drew this!';
  $('#stampmark').classList.toggle('show', has);
  $('#stampBtn span').textContent = has ? '✓ Stamped in sketchbook!' : 'I drew this in my sketchbook!';

  const chips = [];
  for(const a of ['luke', 'ian', 'eliza']){
    const n = SUBJ_ORDER.filter(s => stamps[s + '-' + a]).length;
    if(n > 0) chips.push('<span class="st-chip">✓ ' + AGES[a].name + ': ' + n + '/' + SUBJ_ORDER.length + ' drawn</span>');
  }
  $('#stamps').innerHTML = chips.join('');
}

function renderAges(){
  $$('.age').forEach(b => b.setAttribute('aria-checked', String(b.dataset.age === age)));
}

function renderAll(){
  renderAges();
  renderSteps();
  renderLayer();
  renderCue();
  renderChecks();
  renderFinishStage();
  renderOpacity();
  renderStamps();
}

/* ---------- blank-to-finished step replay ---------- */
function stopReplay(){
  if(replayTimer){ clearInterval(replayTimer); replayTimer = null; }
  const rb = $('#replayBtn');
  rb.classList.remove('on');
  rb.innerHTML = '<svg><use href="#i-play"/></svg><span>Replay</span>';
  renderLayer();
}

function startReplay(){
  stopSpeak();
  stopWarm();
  if(replayTimer){ stopReplay(); return; }
  opacity = 0; // Show on clean sketchbook paper!
  renderOpacity();
  const rb = $('#replayBtn');
  rb.classList.add('on');
  rb.innerHTML = '<svg><use href="#i-stop"/></svg><span>Stop</span>';

  const total = AGES[age].steps.length;
  let idx = -1; // start from blank paper
  renderLayer(-1);
  replayTimer = setInterval(() => {
    idx++;
    if(idx >= total){
      stopReplay();
      chime(700, .14);
      return;
    }
    renderLayer(idx);
    chime(420 + idx * 50, .06);
  }, 1150);
}

/* ---------- actions ---------- */
function setSubject(s){
  if(!SUBJ[s]) return;
  stopReplay(); stopSpeak(); stopWarm();
  subj = s; step = 0; opacity = 1; openDemo = false; activeGloss = null;
  if(userPhotoUrl){ URL.revokeObjectURL(userPhotoUrl); userPhotoUrl = null; }
  persist();
  renderSubject();
  renderAll();
  chime(480, .07);
}

function setAge(a){
  if(!AGES[a]) return;
  stopReplay(); stopSpeak();
  age = a;
  step = Math.min(step, maxUnlockedStep());
  openDemo = false; activeGloss = null;
  persist();
  renderAll();
  chime(560, .07);
}

function setStep(i, withSound=true){
  stopReplay();
  const maxStep = AGES[age].steps.length - 1;
  const n = Math.max(0, Math.min(maxStep, i));
  const maxU = maxUnlockedStep();
  if(n > maxU){
    // Gently pulse the "Before you move on" card to show why it's locked
    const cc = $('#checkCard');
    cc.classList.remove('pulse');
    void cc.offsetWidth;
    cc.classList.add('pulse');
    if(withSound) chime(300, .09);
    return;
  }
  if(n === step && withSound) return;
  step = n;
  openDemo = false;
  activeGloss = null;
  stopSpeak();
  renderSteps();
  renderLayer();
  renderCue();
  renderChecks();
  renderFinishStage();
  if(withSound) chime(440 + step * 45, .07);
}

function stamp(){
  const key = subj + '-' + age;
  stamps[key] = stamps[key] ? 0 : 1;
  persist();
  renderStamps();
  chime(stamps[key] ? 680 : 360, .12);
}

/* ---------- 1-minute eye warm-up ---------- */
function stopWarm(){
  if(warmTimer){ clearInterval(warmTimer); warmTimer = null; }
  $('#warmup').hidden = true;
  $('#warmBtn span').textContent = '1-Min Eye Warm-Up';
}
function startWarm(){
  stopSpeak(); stopReplay();
  warmSec = 60;
  const prompts = SUBJ[subj].warm;
  const ring = $('#wuFg');
  const C = 276.46;
  const upd = () => {
    $('#wuNum').textContent = warmSec;
    ring.style.strokeDashoffset = String(C * (1 - warmSec / 60));
    const pi = warmSec > 40 ? 0 : (warmSec > 20 ? 1 : 2);
    $('#wuText').textContent = prompts[pi];
  };
  upd();
  $('#warmup').hidden = false;
  $('#warmBtn span').textContent = 'Stop Warm-Up';
  warmTimer = setInterval(() => {
    warmSec--;
    if(warmSec <= 0){ stopWarm(); chime(720, .18); return; }
    upd();
  }, 1000);
}

/* ---------- modals ---------- */
function openModal(html){
  $('#sheet').innerHTML = html;
  $('#modal').hidden = false;
}
function closeModal(){ $('#modal').hidden = true; }

function openLibrary(){
  const cards = SUBJ_ORDER.map((id, idx) => {
    const S = SUBJ[id];
    const doneKids = ['luke','ian','eliza'].filter(a => stamps[id + '-' + a]).map(a => '<span class="lc-done">✓ ' + AGES[a].name + '</span>').join('');
    return '<button class="lib-card' + (id === subj ? ' active' : '') + '" data-pick="' + id + '">' +
      '<img src="' + S.img + '" alt="">' +
      '<div class="lc-body">' +
        '<span class="lc-stage">' + (idx + 1) + '. ' + S.stage + '</span>' +
        '<span class="lc-title">' + S.name + '</span>' +
        '<span class="lc-skill">' + S.skill + '</span>' +
        (doneKids ? '<div class="lc-badges">' + doneKids + '</div>' : '') +
      '</div></button>';
  }).join('');
  openModal(
    '<div class="sh-head"><h2>Choose a Drawing Subject</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>' +
    '<p class="sh-sub">8 subjects across a 5-stage skill path—from basic shapes to a master copy.</p>' +
    '<div class="lib-grid">' + cards + '</div>'
  );
  $$('#sheet .lib-card').forEach(b => b.addEventListener('click', () => {
    ac(); setSubject(b.dataset.pick); closeModal();
  }));
}

function openTechGuide(){
  const cards = STROKE_DEMO_ORDER.map(id => {
    const d = STROKE_DEMOS[id];
    return '<div class="tech-card">' +
      '<div class="id-head"><h3>' + d.name + '</h3><button type="button" class="id-btn" data-replay="' + id + '">↻ Replay</button></div>' +
      '<div class="tc-svg" data-svghost="' + id + '">' + d.svg + '</div>' +
      '<p>' + d.caption + '</p>' +
      '<small>Best for: ' + d.best + '</small>' +
    '</div>';
  }).join('');
  openModal(
    '<div class="sh-head"><h2>11 Animated Pencil Techniques</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>' +
    '<p class="sh-sub">Tap Replay on any card to watch the stroke motion again.</p>' +
    '<div class="tech-grid">' + cards + '</div>' +
    '<div class="val-bar"><b>5-Step Value Scale (Light → Deepest Dark)</b><div class="val-steps">' +
      '<div class="val-box"><i style="background:#fffdf8"></i><span>1 · Highlight</span></div>' +
      '<div class="val-box"><i style="background:#dcd6cb"></i><span>2 · Light</span></div>' +
      '<div class="val-box"><i style="background:#a79e92"></i><span>3 · Midtone</span></div>' +
      '<div class="val-box"><i style="background:#5d564e"></i><span>4 · Shadow</span></div>' +
      '<div class="val-box"><i style="background:#221f1c"></i><span>5 · Deep Dark</span></div>' +
    '</div></div>'
  );
  $$('#sheet [data-replay]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.replay;
    const host = $('#sheet [data-svghost="' + id + '"]');
    if(!host) return;
    host.innerHTML = '';
    void host.offsetWidth;
    host.innerHTML = STROKE_DEMOS[id].svg;
  }));
}

function openCredits(){
  const rows = SUBJ_ORDER.map(id => {
    const S = SUBJ[id], c = S.credit;
    return '<div class="cred-item"><b>' + S.name + ':</b> ' + c.title + ' by ' + c.author + ' (' + c.lic + '), Wikimedia Commons.</div>';
  }).join('');
  openModal(
    '<div class="sh-head"><h2>Photo &amp; Art Credits</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>' +
    '<p class="sh-sub">All reference photographs and master artworks are public domain or Creative Commons from Wikimedia Commons. Studio Coach is part of Stewart Homeschooling Resources.</p>' +
    '<div class="cred-list">' + rows + '</div>'
  );
}

/* ---------- events ---------- */
$('#subjPickBtn').addEventListener('click', () => { ac(); openLibrary(); });
$('#techBtn').addEventListener('click', () => { ac(); openTechGuide(); });
$('#creditsBtn').addEventListener('click', () => { ac(); openCredits(); });
$$('.age').forEach(b => b.addEventListener('click', () => { ac(); setAge(b.dataset.age); }));
$('#steps').addEventListener('click', e => {
  const b = e.target.closest('.step');
  if(b){ ac(); setStep(+b.dataset.i); }
});
$('#scrub').addEventListener('input', e => setStep(+e.target.value));
$('#prev').addEventListener('click', () => { ac(); setStep(step - 1); });
$('#next').addEventListener('click', () => { ac(); setStep(step + 1); });
$('#checkNextBtn').addEventListener('click', () => { ac(); setStep(step + 1); });
$('#unlockBtn').addEventListener('click', () => {
  ac();
  parentUnlocked = !parentUnlocked;
  persist();
  renderSteps();
  chime(parentUnlocked ? 640 : 420, .08);
});
$$('#viewSeg button').forEach(b => b.addEventListener('click', () => {
  stopReplay();
  const m = b.dataset.mode;
  opacity = m === 'photo' ? 1 : (m === 'ghost' ? 0.35 : 0);
  renderOpacity();
}));
$('#opSlider').addEventListener('input', e => {
  stopReplay();
  opacity = +e.target.value / 100;
  renderOpacity();
});
$('#traceDotsBtn').addEventListener('click', () => {
  traceDots = !traceDots;
  renderLayer();
});
$('#replayBtn').addEventListener('click', () => { ac(); startReplay(); });
$('#showDemoBtn').addEventListener('click', () => {
  ac();
  openDemo = !openDemo;
  renderInlineDemo();
});
$('#speakBtn').addEventListener('click', () => {
  ac();
  if($('#speakBtn').classList.contains('speaking')) stopSpeak();
  else speak($('#cueText').textContent);
});
$('#warmBtn').addEventListener('click', () => { if($('#warmup').hidden) startWarm(); else stopWarm(); });
$('#wuSkip').addEventListener('click', () => { stopWarm(); stopSpeak(); });
$('#stampBtn').addEventListener('click', () => { ac(); stamp(); });

// Local on-device sketchbook photo capture (never uploaded!)
$('#captureBtn').addEventListener('click', () => $('#photoInput').click());
$('#photoInput').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  if(userPhotoUrl) URL.revokeObjectURL(userPhotoUrl);
  userPhotoUrl = URL.createObjectURL(file);
  renderFinishStage();
  chime(660, .1);
});
$('#removeCaptureBtn').addEventListener('click', () => {
  if(userPhotoUrl){ URL.revokeObjectURL(userPhotoUrl); userPhotoUrl = null; }
  $('#photoInput').value = '';
  renderFinishStage();
});

$('#modal').addEventListener('click', e => { if(e.target === $('#modal') || e.target.closest('.mx')) closeModal(); });
document.addEventListener('keydown', e => {
  if(!$('#modal').hidden){ if(e.key === 'Escape') closeModal(); return; }
  if(e.key === 'ArrowRight') setStep(step + 1);
  if(e.key === 'ArrowLeft') setStep(step - 1);
});
window.addEventListener('resize', fitPaper);

renderSubject();
renderAll();

window.SC = {
  setStep, setSubject, setAge,
  setOpacity(o){ opacity = o; renderOpacity(); },
  setParentUnlocked(v){ parentUnlocked = !!v; persist(); renderSteps(); },
  startReplay, stopReplay,
  openLibrary, openTechGuide, openCredits, closeModal,
  get state(){ return { subj, age, step, opacity, parentUnlocked, traceDots, openDemo }; }
};
})();
