'use strict';
/* ---------- Mode 4: The Night Every Promise Came True ---------- */
let NT_OPEN=false;
function sealSVG(){
  return `<svg viewBox="0 0 200 200" class="nt-seal-art" aria-hidden="true">
   <defs>
     <radialGradient id="sealG" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff4c2"/><stop offset=".45" stop-color="#e8b842"/><stop offset=".85" stop-color="#b87f1c"/><stop offset="1" stop-color="#7c520d"/></radialGradient>
     <radialGradient id="sealRim" cx="50%" cy="50%" r="50%"><stop offset="70%" stop-color="#d8a02e"/><stop offset="100%" stop-color="#7a4e0c"/></radialGradient>
   </defs>
   <circle cx="100" cy="100" r="95" fill="url(#sealRim)"/>
   <circle cx="100" cy="100" r="88" fill="url(#sealG)" stroke="#6e480a" stroke-width="3"/>
   <circle cx="100" cy="100" r="74" fill="none" stroke="#fff3c4" stroke-width="2.5" opacity=".85"/>
   <circle cx="100" cy="100" r="67" fill="none" stroke="#7a5110" stroke-width="2" stroke-dasharray="3 7"/>
   <polygon points="${starPts(100,100,48,19)}" fill="#fff8d8" stroke="#855810" stroke-width="2.5" stroke-linejoin="round"/>
   <polygon points="${starPts(100,100,24,10)}" fill="#ffffff" opacity=".85"/>
  </svg>`;
}
function ntRender(){
  const st=$('#ntStage'),u=nightUnlocked();
  st.classList.remove('revealed');
  st.innerHTML=`<div class="nt-scene" id="ntScene">
     <img src="img/christmas-night.webp" alt="The first Christmas night in Bethlehem with the radiant star shining over the manger" class="nt-painting">
     <div class="nt-scene-glow"></div>
   </div>
   <div class="nt-bottom" id="ntBottom"></div>
   <div class="nt-cover ${u?'':'locked'}" id="ntCover">
     <img src="img/golden-seal.webp" alt="" class="nt-cover-bg">
     <div class="nt-cover-scrim"></div>
     <button class="nt-seal" id="ntSeal" aria-label="Open the golden seal">${sealSVG()}${u?'':`<span class="nt-seal-lock"><svg><use href="#i-lock"/></svg></span>`}</button>
     <div class="nt-cover-t">${u?'Tap the golden seal':'The golden seal is closed'}</div>
     <div class="nt-cover-s">${u?'Every promise is about to come true':`Meet all eight prophets on the scroll · ${PROG.seen.length} of 8`}</div>
     <div class="nt-mini">${PROPHETS.map(p=>`<span class="nt-mini-p ${PROG.seen.includes(p.id)?'seen':''}">${portraitSVG(p)}</span>`).join('')}</div>
     ${u?'':`<button class="pill gold" id="ntGoScroll"><svg><use href="#i-scroll"/></svg> Go to the scroll</button><button class="nt-grown" id="ntGrown">Grown-ups: open the seal</button>`}
   </div>
   <div class="nt-caption" id="ntCaption" hidden>
     <div class="nt-cap-head">
       <h2>The Night Every Promise Came True</h2>
       <div class="nt-cap-k">Luke 2 · 3 Nephi 1</div>
     </div>
     <div class="nt-promises">${PROPHETS.map(p=>`<button class="nt-promise" data-id="${p.id}"><span>${portraitSVG(p)}</span><b>${p.name}</b></button>`).join('')}</div>
     <div class="nt-cap-row">
       <p id="ntCapText">${LINES.nightClose}</p>
       <div class="nt-cap-b">${speakBtnHTML('mini-speak')}<button class="pill" id="ntAgain"><svg><use href="#i-reset"/></svg> Close the seal</button></div>
     </div>
   </div>`;
  NT_OPEN=false;$('#ntBottom').appendChild($('#ntCaption'));
  onTap($('#ntSeal'),()=>{if(nightUnlocked())ntOpen();else{SFX.soft();const t=LINES.nightLocked(PROG.seen.length);speak(t);toast('🔒 '+t)}});
  const gs=$('#ntGoScroll');if(gs)onTap(gs,()=>{SFX.page();go('scroll')});
  const gr=$('#ntGrown');if(gr)onTap(gr,()=>ntOpen());
}
function ntOpen(){
  if(NT_OPEN)return;NT_OPEN=true;SFX.seal();
  const cov=$('#ntCover');cov.classList.add('opening');
  $('#ntStage').classList.add('revealed');
  setTimeout(()=>{
    cov.classList.add('gone');
    const c=$('#ntCaption');c.hidden=false;c.classList.add('show');
    SFX.glow();confetti(65);
    const sb=$('.nt-cap-b .mini-speak');onTap(sb,()=>speak(LINES.nightClose,sb));
    $$('.nt-promise').forEach(b=>onTap(b,()=>{
      const p=PBY[b.dataset.id];SFX.chime();
      $$('.nt-promise').forEach(x=>x.classList.toggle('sel',x===b));
      const t=`${p.name} said: ${p.clue} It came true! ${p.fulfill}`;
      $('#ntCapText').textContent=`${p.name}: ${p.fulfill}`;
      speak(t);
    }));
    onTap($('#ntAgain'),()=>{SFX.page();stopSpeak();ntRender()});
    speak(LINES.nightOpen+' '+LINES.nightClose,sb);
  },850);
}
registerView('night',{t:'The Night Every Promise Came True',ico:'i-manger',help:()=>nightUnlocked()?LINES.nightHelp:LINES.nightLocked(PROG.seen.length),enter(){ntRender()}});
