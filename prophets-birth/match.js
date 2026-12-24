'use strict';
/* ---------- Mode 2: Connect the Clue to Christmas Night ---------- */
let MT={order:[],i:0,step:1,done:[]};
function mtStart(){MT={order:shuffle(PROPHETS.map(p=>p.id)),i:0,step:1,done:[]};mtRender()}
function mtProgress(){const e=$('#tbExtra');if(CUR==='match')e.innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${MT.done.length} / 8</div>`}
function mtRender(){
  const st=$('#mtStage');mtProgress();
  if(MT.i>=MT.order.length){mtFinish();return}
  const p=PBY[MT.order[MT.i]];
  const picks=MT.step===1?shuffle([p.id,...shuffle(PROPHETS.filter(x=>x.id!==p.id).map(x=>x.id)).slice(0,2)]):shuffle([p.id,...shuffle(PROPHETS.filter(x=>x.id!==p.id).map(x=>x.id)).slice(0,2)]);
  const clueLine=`Clue: ${p.clue}`;
  st.innerHTML=`<div class="mt-wrap">
    <div class="mt-trail">${MT.order.map((id,k)=>`<span class="mt-pip ${MT.done.includes(id)?'done':''} ${k===MT.i?'cur':''}"></span>`).join('')}</div>
    <div class="mt-clue">
      <div class="mt-clue-k">Clue ${MT.i+1} of 8</div>
      <p>“${p.clue}”</p>
      ${speakBtnHTML('mini-speak')}
    </div>
    <div class="mt-steps">
      <span class="mt-step ${MT.step===1?'on':''} ${MT.step>1?'ok':''}"><i>1</i> Who saw it?</span>
      <span class="mt-arrow">➜</span>
      <span class="mt-step ${MT.step===2?'on':''}"><i>2</i> What happened on Christmas night?</span>
    </div>
    ${MT.step===2?`<div class="mt-found"><span class="mt-found-port">${portraitSVG(p)}</span><b>${p.name} saw it!</b><svg class="mt-found-ok"><use href="#i-check"/></svg></div>`:''}
    <div class="mt-choices ${MT.step===2?'ful':''}">
      ${picks.map(id=>{const q=PBY[id];return MT.step===1
        ?`<button class="mt-choice" data-id="${id}"><span class="mt-port">${portraitSVG(q)}</span><b>${q.name}</b><small>${q.book}</small></button>`
        :`<button class="mt-choice ful" data-id="${id}"><span class="mt-ful-ico">${fulfilIcon(id)}</span><b>${q.fulfill}</b></button>`}).join('')}
    </div>
  </div>`;
  const cs=$('.mt-clue .mini-speak',st);onTap(cs,()=>speak(clueLine,cs));
  $$('.mt-choice',st).forEach(b=>onTap(b,()=>mtPick(b,p)));
  setTimeout(()=>{if(CUR==='match')speak(clueLine+(MT.step===1?' Who saw it?':' What happened on Christmas night?'),cs)},350);
}
function mtPick(b,p){
  const id=b.dataset.id;
  if(id===p.id){
    b.classList.add('right');SFX.good();
    $$('.mt-choice').forEach(x=>x.style.pointerEvents='none');
    if(MT.step===1){MT.step=2;toast('⭐ '+LINES.matchRight1);speak(LINES.matchRight1+' '+p.name+' saw it. Now, what happened on Christmas night?');setTimeout(()=>{if(CUR==='match')mtRender()},1900)}
    else{MT.done.push(p.id);MT.i++;MT.step=1;toast('🌟 '+LINES.matchRight2);speak(LINES.matchRight2+' '+p.fulfill);setTimeout(()=>{if(CUR==='match')mtRender()},3200)}
  }else{
    b.classList.add('wrong');SFX.soft();setTimeout(()=>b.classList.remove('wrong'),600);
    speak(MT.step===1?LINES.matchWrong1:LINES.matchWrong2);
  }
}
function mtFinish(){
  PROG.matched=true;saveProg();SFX.joy();confetti(90);
  $('#mtStage').innerHTML=`<div class="mt-wrap mt-fin">
    <div class="mt-fin-star"><svg viewBox="0 0 100 100"><polygon points="${starPts(50,50,46,19)}" fill="#ffe08a" stroke="#d09a2a" stroke-width="3" stroke-linejoin="round"/></svg></div>
    <h2>Every clue came true!</h2>
    <div class="mt-fin-row">${PROPHETS.map(p=>`<span class="mt-fin-port">${portraitSVG(p)}</span>`).join('')}</div>
    <p>${LINES.matchDone}</p>
    <div class="mt-fin-btns">${speakBtnHTML('mini-speak')}<button class="pill" id="mtAgain"><svg><use href="#i-reset"/></svg> Play again</button>${nightUnlocked()?`<button class="pill gold" id="mtNight">Open the golden seal</button>`:''}</div>
  </div>`;
  const sb=$('.mt-fin .mini-speak');onTap(sb,()=>speak(LINES.matchDone,sb));
  onTap($('#mtAgain'),()=>{SFX.tap();mtStart()});
  const nb=$('#mtNight');if(nb)onTap(nb,()=>{SFX.tap();go('night')});
  speak(LINES.matchDone,sb);
}
function fulfilIcon(id){
  const s={
   isaiah:`<polygon points="${starPts(30,30,26,11)}" fill="#ffe08a" stroke="#d09a2a" stroke-width="2"/><path d="M20 40c4-6 16-6 20 0" stroke="#b3263a" stroke-width="3" fill="none"/>`,
   micah:'<path d="M8 50V30l10-9 10 9v20zM30 50V24l11-10 11 10v26z" fill="#e9d3a3" stroke="#8a6230" stroke-width="2.5"/><rect x="15" y="38" width="6" height="12" fill="#7a5230"/><rect x="37" y="32" width="8" height="8" fill="#f6c95a"/>',
   lehi:'<circle cx="30" cy="30" r="24" fill="none" stroke="#e8b84a" stroke-width="4"/><path d="M30 14v16l11 7" stroke="#fbf3df" stroke-width="4" fill="none" stroke-linecap="round"/>',
   nephi:'<circle cx="24" cy="24" r="10" fill="#7fa8d9"/><path d="M10 52c2-14 8-20 14-20s12 6 14 20z" fill="#5b86c4"/><ellipse cx="40" cy="40" rx="12" ry="6" fill="#fffaf0"/><circle cx="31" cy="39" r="4.5" fill="#f1cfaa"/>',
   abinadi:'<path d="M30 4v34" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/><path d="M18 28l12 14 12-14" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="30" cy="52" rx="20" ry="5" fill="#f4e3b2"/>',
   benjamin:'<rect x="10" y="12" width="40" height="36" rx="4" fill="#fbf3df" stroke="#b58b4a" stroke-width="2.5"/><text x="30" y="35" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="15" fill="#7a5230">Mary</text>',
   alma:'<path d="M6 50 L22 22 L34 38 L42 28 L54 50Z" fill="#8d86b8"/><rect x="24" y="42" width="14" height="9" fill="#e9d3a3"/><polygon points="'+starPts(30,12,8,3.5)+'" fill="#fff1b0"/>',
   samuel:`<rect x="4" y="8" width="52" height="44" rx="6" fill="#f7d98a"/><polygon points="${starPts(30,28,18,7.5)}" fill="#fff" stroke="#d09a2a" stroke-width="2"/><path d="M30 2v-0" />`
  };
  return `<svg viewBox="0 0 60 60" aria-hidden="true">${s[id]}</svg>`;
}
registerView('match',{t:'Connect the Clue to Christmas Night',ico:'i-link',help:LINES.matchHelp,enter(){mtStart()}});
