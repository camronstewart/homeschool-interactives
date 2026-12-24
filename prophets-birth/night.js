'use strict';
/* ---------- Mode 4: The Night Every Promise Came True ---------- */
let NT_OPEN=false;
function nativitySVG(){
  return `<svg viewBox="0 0 1200 760" class="nt-art" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <defs>
   <linearGradient id="ntsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d2a"/><stop offset=".6" stop-color="#1a2554"/><stop offset="1" stop-color="#3a3a6a"/></linearGradient>
   <radialGradient id="ntstar"><stop offset="0" stop-color="#fffbe6"/><stop offset=".2" stop-color="#ffe58a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
   <radialGradient id="ntbaby"><stop offset="0" stop-color="#fff4c4" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd978" stop-opacity=".35"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient>
   <linearGradient id="ntground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#2e241c"/></linearGradient>
  </defs>
  <rect width="1200" height="760" fill="url(#ntsky)"/>${starsSVG(1200,520,130,11,1.7)}
  <path d="M0 520 Q260 450 520 510 T1200 490 V760 H0Z" fill="#23264c"/>
  <rect y="560" width="1200" height="200" fill="url(#ntground)"/>
  <!-- star -->
  <g class="nt-bigstar"><circle cx="600" cy="120" r="190" fill="url(#ntstar)"/><polygon points="${starPts(600,120,70,28)}" fill="#fff6cc"/><polygon points="${starPts(600,120,34,14)}" fill="#fff"/>
   <path d="M600 170 L470 620 L730 620Z" fill="#fff3bf" opacity=".09"/></g>
  <!-- stable -->
  <g>
   <path d="M330 380 L600 230 L870 380 Z" fill="#6b4a2c" stroke="#4a3119" stroke-width="4"/>
   <path d="M350 372 L600 246 L850 372" fill="none" stroke="#8a6438" stroke-width="6"/>
   <rect x="370" y="376" width="460" height="250" fill="#3b2a1c"/>
   <rect x="370" y="376" width="26" height="250" fill="#5a3f26"/><rect x="804" y="376" width="26" height="250" fill="#5a3f26"/>
   <path d="M396 380 h408 v246 h-408z" fill="#3a2818"/><path d="M396 380 h408 v246 h-408z" fill="url(#ntbaby)" opacity=".55"/>
   <path d="M330 380 L600 230 L870 380" fill="none" stroke="#4a3119" stroke-width="5"/>
  </g>
  <!-- glow from baby -->
  <circle cx="600" cy="540" r="230" fill="url(#ntbaby)"/>
  <!-- Mary -->
  <g transform="translate(500 470)">
   <path d="M-46 150 C-50 70 -34 30 0 26 C34 30 50 70 46 150Z" fill="#3d5f9e"/>
   <path d="M-30 40 C-34 0 -20 -22 0 -22 C20 -22 34 0 30 40 C22 20 14 14 0 14 C-14 14 -22 20 -30 40Z" fill="#ece6f2"/>
   <ellipse cx="0" cy="8" rx="19" ry="22" fill="#efc9a4"/>
   <circle cx="-6" cy="8" r="2" fill="#2b1d12"/><circle cx="6" cy="8" r="2" fill="#2b1d12"/>
   <path d="M-5 17 Q0 20 5 17" stroke="#a35a48" stroke-width="1.8" fill="none"/>
  </g>
  <!-- Joseph -->
  <g transform="translate(706 462)">
   <path d="M-44 158 C-48 70 -30 30 0 26 C30 30 48 70 44 158Z" fill="#7a5236"/>
   <path d="M-24 6 C-26 -26 -12 -36 0 -36 C12 -36 26 -26 24 6 C20 -8 12 -14 0 -14 C-12 -14 -20 -8 -24 6Z" fill="#4a3322"/>
   <ellipse cx="0" cy="4" rx="19" ry="22" fill="#d9a273"/>
   <path d="M-18 10 C-18 34 -8 44 0 45 C8 44 18 34 18 10 C14 22 8 26 0 26 C-8 26 -14 22 -18 10Z" fill="#4a3322"/>
   <circle cx="-6" cy="3" r="2" fill="#2b1d12"/><circle cx="6" cy="3" r="2" fill="#2b1d12"/>
   <path d="M40 40 L52 158" stroke="#8a6438" stroke-width="6" stroke-linecap="round"/>
  </g>
  <!-- manger and baby -->
  <g transform="translate(540 556)">
   <path d="M0 60 L12 10 L108 10 L120 60Z" fill="#7a5230" stroke="#52351c" stroke-width="3"/>
   <path d="M12 10 L108 10 L102 26 L18 26Z" fill="#9a6a3c"/>
   <path d="M14 4 q10 -10 20 0 t20 0 t20 0 t20 0 t14 0" stroke="#e2c27a" stroke-width="5" fill="none"/>
   <ellipse cx="60" cy="6" rx="40" ry="12" fill="#f4e3b2"/>
   <circle cx="40" cy="0" r="12" fill="#f3d2b0"/>
   <path d="M50 -2 q22 -12 40 2 q-20 10 -40 -2z" fill="#fffaf0" stroke="#e8dcc0" stroke-width="1.5"/>
  </g>
  <!-- sheep -->
  <g transform="translate(250 600)"><ellipse cx="0" cy="0" rx="34" ry="22" fill="#f1ece0"/><circle cx="30" cy="-8" r="13" fill="#4a3b30"/><rect x="-24" y="16" width="6" height="18" fill="#4a3b30"/><rect x="14" y="16" width="6" height="18" fill="#4a3b30"/></g>
  <g transform="translate(930 612) scale(.85)"><ellipse cx="0" cy="0" rx="34" ry="22" fill="#f1ece0"/><circle cx="-30" cy="-8" r="13" fill="#4a3b30"/><rect x="-14" y="16" width="6" height="18" fill="#4a3b30"/><rect x="20" y="16" width="6" height="18" fill="#4a3b30"/></g>
  <!-- shepherd -->
  <g transform="translate(170 520)"><path d="M-30 150 C-34 70 -20 30 0 26 C20 30 34 70 30 150Z" fill="#8a6a45"/><circle cx="0" cy="8" r="18" fill="#c98b5e"/><path d="M-20 4 C-20 -16 20 -16 20 4 L20 -2 C10 -12 -10 -12 -20 -2Z" fill="#e8dcc0"/><path d="M34 10 q22 -10 16 -150" stroke="#6b4a2c" stroke-width="5" fill="none"/></g>
  <!-- animals -->
  <g transform="translate(860 560)"><ellipse cx="0" cy="20" rx="44" ry="26" fill="#8b8178"/><rect x="-34" y="36" width="10" height="30" fill="#6f665e"/><rect x="22" y="36" width="10" height="30" fill="#6f665e"/><ellipse cx="-46" cy="0" rx="16" ry="20" fill="#8b8178"/><ellipse cx="-60" cy="-14" rx="6" ry="16" fill="#8b8178" transform="rotate(-20 -60 -14)"/><circle cx="-50" cy="-2" r="2.5" fill="#1d1712"/></g>
  </svg>`;
}
function sealSVG(){
  return `<svg viewBox="0 0 200 200" class="nt-seal-art" aria-hidden="true">
   <defs><radialGradient id="sealG" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#e0ad33"/><stop offset="1" stop-color="#a8761a"/></radialGradient></defs>
   <circle cx="100" cy="100" r="92" fill="url(#sealG)" stroke="#8a5e12" stroke-width="4"/>
   <circle cx="100" cy="100" r="76" fill="none" stroke="#fff1b8" stroke-width="3" opacity=".8"/>
   <circle cx="100" cy="100" r="70" fill="none" stroke="#8a5e12" stroke-width="2" stroke-dasharray="3 7"/>
   <polygon points="${starPts(100,100,50,21)}" fill="#fff6cc" stroke="#8a5e12" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`;
}
function ntRender(){
  const st=$('#ntStage'),u=nightUnlocked();
  st.innerHTML=`<div class="nt-scene" id="ntScene">${nativitySVG()}</div><div class="nt-bottom" id="ntBottom"></div>
   <div class="nt-cover ${u?'':'locked'}" id="ntCover">
     <div class="nt-scrolltop"></div>
     <button class="nt-seal" id="ntSeal" aria-label="Open the golden seal">${sealSVG()}${u?'':`<span class="nt-seal-lock"><svg><use href="#i-lock"/></svg></span>`}</button>
     <div class="nt-cover-t">${u?'Tap the golden seal':'The golden seal is closed'}</div>
     <div class="nt-cover-s">${u?'Every promise is about to come true':`Meet all eight prophets on the scroll · ${PROG.seen.length} of 8`}</div>
     <div class="nt-mini">${PROPHETS.map(p=>`<span class="nt-mini-p ${PROG.seen.includes(p.id)?'seen':''}">${portraitSVG(p)}</span>`).join('')}</div>
     ${u?'':`<button class="pill gold" id="ntGoScroll"><svg><use href="#i-scroll"/></svg> Go to the scroll</button><button class="nt-grown" id="ntGrown">Grown-ups: open the seal</button>`}
   </div>
   <div class="nt-caption" id="ntCaption" hidden>
     <div class="nt-cap-k">Luke 2 · 3 Nephi 1</div>
     <h2>The Night Every Promise Came True</h2>
     <div class="nt-promises">${PROPHETS.map(p=>`<button class="nt-promise" data-id="${p.id}"><span>${portraitSVG(p)}</span><b>${p.name}</b></button>`).join('')}</div>
     <p id="ntCapText">${LINES.nightClose}</p>
     <div class="nt-cap-b">${speakBtnHTML('mini-speak')}<button class="pill" id="ntAgain"><svg><use href="#i-reset"/></svg> Close the seal</button></div>
   </div>`;
  NT_OPEN=false;$('#ntBottom').appendChild($('#ntCaption'));
  onTap($('#ntSeal'),()=>{if(nightUnlocked())ntOpen();else{SFX.soft();const t=LINES.nightLocked(PROG.seen.length);speak(t);toast('🔒 '+t)}});
  const gs=$('#ntGoScroll');if(gs)onTap(gs,()=>{SFX.tap();go('scroll')});
  const gr=$('#ntGrown');if(gr)onTap(gr,()=>ntOpen());
}
function ntOpen(){
  if(NT_OPEN)return;NT_OPEN=true;SFX.seal();
  const cov=$('#ntCover');cov.classList.add('opening');
  setTimeout(()=>{cov.classList.add('gone');const c=$('#ntCaption');c.hidden=false;c.classList.add('show');SFX.glow();confetti(60);
    const sb=$('.nt-cap-b .mini-speak');onTap(sb,()=>speak(LINES.nightClose,sb));
    $$('.nt-promise').forEach(b=>onTap(b,()=>{const p=PBY[b.dataset.id];SFX.chime();$$('.nt-promise').forEach(x=>x.classList.toggle('sel',x===b));
      const t=`${p.name} said: ${p.clue} It came true! ${p.fulfill}`;$('#ntCapText').textContent=`${p.name}: ${p.fulfill}`;speak(t)}));
    onTap($('#ntAgain'),()=>{SFX.tap();stopSpeak();ntRender()});
    speak(LINES.nightOpen+' '+LINES.nightClose,sb);
  },900);
}
registerView('night',{t:'The Night Every Promise Came True',ico:'i-manger',help:()=>nightUnlocked()?LINES.nightHelp:LINES.nightLocked(PROG.seen.length),enter(){ntRender()}});
