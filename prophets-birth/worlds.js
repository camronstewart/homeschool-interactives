'use strict';
/* ---------- Mode 3: Old World & New World Together ---------- */
let WD_BUILT=false,WD_SEEN=new Set();
function worldMapSVG(){
  return `<svg viewBox="0 0 600 420" class="wd-map" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <defs><radialGradient id="wdsea" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#2f6a99"/><stop offset="1" stop-color="#1b4268"/></radialGradient>
   <radialGradient id="wdglow"><stop offset="0" stop-color="#fff3bf" stop-opacity=".9"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
   <clipPath id="wdclip"><ellipse cx="300" cy="215" rx="280" ry="190"/></clipPath></defs>
  <ellipse cx="300" cy="215" rx="286" ry="196" fill="#e8b84a"/>
  <ellipse cx="300" cy="215" rx="280" ry="190" fill="url(#wdsea)"/>
  <g clip-path="url(#wdclip)">
   <path d="M40 80 Q90 50 150 70 Q190 90 180 130 Q210 150 190 190 Q170 210 150 200 Q140 240 120 280 Q100 300 90 260 Q70 230 60 190 Q30 150 40 80Z" fill="#cdbb86" stroke="#8d7a4a" stroke-width="2"/>
   <path d="M150 250 Q190 240 210 280 Q220 340 190 380 Q160 400 150 360 Q130 320 150 250Z" fill="#cdbb86" stroke="#8d7a4a" stroke-width="2"/>
   <path d="M420 60 Q470 40 530 70 Q570 110 550 170 Q560 220 530 250 Q520 320 480 360 Q440 380 430 330 Q410 290 420 240 Q400 200 410 150 Q400 100 420 60Z" fill="#bfae78" stroke="#8d7a4a" stroke-width="2"/>
   <path d="M250 200 Q300 190 350 210" stroke="#f6e7c1" stroke-width="3" stroke-dasharray="4 8" fill="none" opacity=".8"/>
   <path d="M60 380 q20-8 40 0 t40 0 t40 0" stroke="#9cc3e0" stroke-width="2" fill="none" opacity=".5"/>
   <path d="M300 380 q20-8 40 0 t40 0" stroke="#9cc3e0" stroke-width="2" fill="none" opacity=".5"/>
  </g>
  <circle cx="300" cy="50" r="70" fill="url(#wdglow)"/>
  <polygon points="${starPts(300,50,30,12)}" fill="#fff4c2"/>
  <text x="118" y="150" text-anchor="middle" class="wd-lbl">Old World</text>
  <text x="482" y="150" text-anchor="middle" class="wd-lbl">New World</text>
  <g transform="translate(150 176)"><circle r="7" fill="#b3263a" stroke="#fff" stroke-width="2"/></g>
  <text x="150" y="204" text-anchor="middle" class="wd-lbl small">Jerusalem</text>
  </svg>`;
}
function wdCard(p){return `<button class="wd-prophet ${p.world}" data-id="${p.id}"><span class="wd-port">${portraitSVG(p)}</span><span class="wd-txt"><b>${p.name}</b><small>${p.when}</small><em>${p.short}</em></span></button>`}
function buildWorlds(){
  const old=PROPHETS.filter(p=>p.world==='old'),nw=PROPHETS.filter(p=>p.world==='new');
  $('#wdStage').innerHTML=`<div class="wd-wrap">
    <section class="wd-col old"><h3><span>Old World</span><small>Old Testament · Jerusalem</small></h3><div class="wd-list">${old.map(wdCard).join('')}</div></section>
    <section class="wd-mid">${worldMapSVG()}
      <div class="wd-read" id="wdRead"><div class="wd-read-k" id="wdReadK">One Savior, two sides of the ocean</div><p id="wdReadT">Tap a prophet on either side to hear his witness.</p><div class="wd-read-b">${speakBtnHTML('mini-speak')}<button class="pill" id="wdSame">Same Savior</button></div></div>
    </section>
    <section class="wd-col new"><h3><span>New World</span><small>Book of Mormon · promised land</small></h3><div class="wd-list">${nw.map(wdCard).join('')}</div></section>
  </div>`;
  $$('.wd-prophet').forEach(b=>onTap(b,()=>wdPick(b.dataset.id,b)));
  const sb=$('#wdRead .mini-speak');
  onTap(sb,()=>speak($('#wdRead').dataset.say||LINES.worldsHelp,sb));
  onTap($('#wdSame'),()=>{SFX.glow();wdShow(null);speak(LINES.worldsSame,sb)});
  WD_BUILT=true;
}
function wdShow(p){
  const r=$('#wdRead');
  if(!p){r.dataset.say=LINES.worldsSame;$('#wdReadK').textContent='One Savior, two sides of the ocean';$('#wdReadT').textContent=LINES.worldsSame;r.className='wd-read same';return}
  r.dataset.say=p.say;r.className='wd-read '+p.world;
  $('#wdReadK').textContent=`${p.name} · ${p.ref} · ${p.book}`;
  $('#wdReadT').textContent='“'+p.clue+'”';
}
function wdPick(id,b){
  const p=PBY[id];SFX.chime();WD_SEEN.add(id);
  $$('.wd-prophet').forEach(x=>x.classList.toggle('sel',x===b));
  b.classList.add('heard');
  wdShow(p);
  speak(p.say,$('#wdRead .mini-speak'));
  const e=$('#tbExtra');if(CUR==='worlds')e.innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${WD_SEEN.size} / 8</div>`;
}
registerView('worlds',{t:'Old World & New World Together',ico:'i-globe',help:LINES.worldsHelp,enter(){if(!WD_BUILT)buildWorlds();$('#tbExtra').innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${WD_SEEN.size} / 8</div>`}});
