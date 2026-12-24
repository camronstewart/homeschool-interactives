'use strict';
/* ---------- Mode 1: Unroll the Prophecy Scroll ---------- */
let SC_BUILT=false,SC_SEL=null;
const SC_W=300; // px per prophet slot
function scrollSVG(n){
  const W=n*SC_W+520,H=640,top=70,bot=570;
  let ticks='';
  // timeline line
  const x0=260,x1=260+(n-1)*SC_W, bx=x1+250;
  ticks+=`<line x1="${x0-40}" y1="470" x2="${bx+60}" y2="470" stroke="#a8843f" stroke-width="5" stroke-linecap="round"/>`;
  for(let y=740;y>=0;y-=100){}
  return {W,H,top,bot,x0,bx,line:ticks};
}
function buildScroll(){
  const n=PROPHETS.length,g=scrollSVG(n),W=g.W;
  const slots=PROPHETS.map((p,i)=>{
    const x=g.x0+i*SC_W, up=i%2===0;
    return `<div class="sc-slot ${up?'up':'down'}" data-id="${p.id}" style="left:${x}px">
      <button class="sc-prophet" aria-label="${p.name}">
        <span class="sc-port">${portraitSVG(p)}</span>
        <span class="sc-emb">${emblemSVG(p.emblem)}</span>
        <span class="sc-seen"><svg><use href="#i-check"/></svg></span>
        <b>${p.name}</b><small>${p.when}</small>
      </button>
      <span class="sc-stem"></span><span class="sc-dot"></span>
    </div>`}).join('');
  const bethX=g.bx;
  $('#scRoll').innerHTML=`<div class="sc-paper" style="width:${W}px">
    <svg class="sc-bg" viewBox="0 0 ${W} 640" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d3a1"/><stop offset=".12" stop-color="#f8ecc9"/><stop offset=".5" stop-color="#fbf1d6"/><stop offset=".88" stop-color="#f3e2b6"/><stop offset="1" stop-color="#e2c892"/></linearGradient>
        <pattern id="fib" width="90" height="90" patternUnits="userSpaceOnUse"><circle cx="20" cy="30" r="1.2" fill="#b08a4a" opacity=".18"/><circle cx="60" cy="70" r="1" fill="#b08a4a" opacity=".15"/><path d="M5 50q20-6 40 0t40 0" stroke="#b08a4a" stroke-width=".6" fill="none" opacity=".12"/></pattern>
      </defs>
      <rect x="0" y="40" width="${W}" height="560" fill="url(#parch)"/>
      <rect x="0" y="40" width="${W}" height="560" fill="url(#fib)"/>
      <rect x="0" y="40" width="${W}" height="18" fill="#c9a25c" opacity=".45"/><rect x="0" y="582" width="${W}" height="18" fill="#b98f4a" opacity=".45"/>
      <path d="M40 76 H${W-40} M40 564 H${W-40}" stroke="#b58b4a" stroke-width="2" opacity=".55"/>
      ${g.line}
      ${PROPHETS.map((p,i)=>`<text x="${g.x0+i*SC_W}" y="512" text-anchor="middle" class="sc-yr">${p.years===6?'6':'~'+p.years}</text>`).join('')}
      <text x="${g.x0}" y="546" text-anchor="middle" class="sc-axis">years before Bethlehem</text>
    </svg>
    <div class="sc-rod left"><span></span></div><div class="sc-rod right"><span></span></div>
    <div class="sc-start"><div class="sc-start-k">The Prophecy Scroll</div><div class="sc-start-t">740 BC</div><p>Tap a prophet to hear his clue.</p></div>
    ${slots}
    <div class="sc-beth" style="left:${bethX}px"><span class="sc-dot beth"></span>
      <div class="sc-beth-star"><svg viewBox="0 0 100 100"><polygon points="${starPts(50,50,46,19)}" fill="#ffe08a" stroke="#d09a2a" stroke-width="3" stroke-linejoin="round"/></svg></div>
      <b>Bethlehem</b><small>Jesus is born</small></div>
    <div class="sc-detail" id="scDetail"></div>
  </div>`;
  // detail panel sits at right end? Better: a fixed card overlay. We'll use modal-like panel on stage.
  $$('.sc-prophet',$('#scRoll')).forEach(b=>onTap(b,()=>selectProphet(b.closest('.sc-slot').dataset.id,b)));
  onTap($('.sc-beth',$('#scRoll')),()=>{SFX.chime();if(nightUnlocked()){go('night')}else{const t=`This is Bethlehem, where Jesus was born. ${PROPHETS.length-PROG.seen.length} more prophet${PROPHETS.length-PROG.seen.length===1?'':'s'} to meet on the scroll.`;speak(t)}});
  SC_BUILT=true;
}
function selectProphet(id,btn){
  const p=PBY[id];SC_SEL=id;SFX.chime();
  const wasAll=nightUnlocked();
  markSeen(id);
  $$('.sc-slot').forEach(s=>{s.classList.toggle('sel',s.dataset.id===id);s.classList.toggle('seen',PROG.seen.includes(s.dataset.id))});
  const stage=$('#scStage');
  let card=$('#scCard');
  if(!card){card=document.createElement('div');card.id='scCard';card.className='sc-card';stage.appendChild(card)}
  const idx=PROPHETS.findIndex(x=>x.id===id);
  card.innerHTML=`<button class="mx sc-close" aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <div class="sc-card-art"><div class="sc-card-port">${portraitSVG(p)}</div><div class="sc-card-emb">${emblemSVG(p.emblem)}</div></div>
    <div class="sc-card-body">
      <div class="sc-card-book ${p.world}">${p.book} · ${p.world==='old'?'Old World':'New World'}</div>
      <h2>${p.name}</h2><div class="sc-card-when">${p.when} · ${p.ref}</div>
      <div class="sc-counter"><span class="sc-count-n" id="scCountN">0</span><span class="sc-count-l">years<br>before Bethlehem</span></div>
      <p class="sc-clue">“${p.clue}”</p>
      <div class="sc-card-nav">
        <button class="rnd" id="scPrev" aria-label="Previous prophet" ${idx===0?'disabled':''}><svg><use href="#i-left"/></svg></button>
        ${speakBtnHTML('mini-speak')}
        <button class="rnd" id="scNext" aria-label="Next prophet" ${idx===PROPHETS.length-1?'disabled':''}><svg><use href="#i-right"/></svg></button>
      </div>
    </div>`;
  card.classList.remove('show');void card.offsetWidth;card.classList.add('show');
  onTap($('.sc-close',card),()=>{card.classList.remove('show');stopSpeak();$$('.sc-slot').forEach(s=>s.classList.remove('sel'))});
  const sb=$('.mini-speak',card);onTap(sb,()=>speak(p.say,sb));
  onTap($('#scPrev',card),()=>{if(idx>0)jumpTo(PROPHETS[idx-1].id)});
  onTap($('#scNext',card),()=>{if(idx<PROPHETS.length-1)jumpTo(PROPHETS[idx+1].id)});
  // count up
  const el=$('#scCountN',card),t0=performance.now(),dur=900;
  (function step(t){const k=clamp((t-t0)/dur,0,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(p.years*e);if(k<1)requestAnimationFrame(step)})(t0);
  speak(p.say,sb);
  scrollToProphet(id);
  updateScrollProgress();
  if(!wasAll&&nightUnlocked()){setTimeout(()=>{if(CUR==='scroll'){SFX.seal();toast('✨ The golden seal is ready to open!')}},1200)}
}
function jumpTo(id){const slot=$( `.sc-slot[data-id="${id}"]`);selectProphet(id,$('.sc-prophet',slot))}
function scrollToProphet(id){
  const slot=$( `.sc-slot[data-id="${id}"]`),roll=$('#scRoll');if(!slot)return;
  const x=parseFloat(slot.style.left);
  const target=x-roll.clientWidth*(isPhone()?.5:.33);
  roll.scrollTo({left:Math.max(0,target),behavior:'smooth'});
}
function updateScrollProgress(){const e=$('#tbExtra');if(CUR==='scroll')e.innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${PROG.seen.length} / 8</div>`}
registerView('scroll',{t:'Unroll the Prophecy Scroll',ico:'i-scroll',help:LINES.scrollHelp,
  enter(){if(!SC_BUILT)buildScroll();$$('.sc-slot').forEach(s=>s.classList.toggle('seen',PROG.seen.includes(s.dataset.id)));updateScrollProgress();
    const card=$('#scCard');if(card)card.classList.remove('show');
    const roll=$('#scRoll');roll.scrollLeft=0;SFX.unroll();const paper=$('.sc-paper');paper.classList.remove('unroll');void paper.offsetWidth;paper.classList.add('unroll')}});
