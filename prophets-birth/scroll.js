'use strict';
/* ---------- Mode 1: Unroll the Prophecy Scroll ---------- */
let SC_BUILT=false,SC_SEL=null;
const SC_W=295;
function scrollSVG(n){
  const W=n*SC_W+520,H=560;
  const x0=270,x1=270+(n-1)*SC_W,bx=x1+245;
  const line=`<line x1="${x0-40}" y1="412" x2="${bx+50}" y2="412" stroke="#a67c32" stroke-width="4.5" stroke-linecap="round"/>`
    +`<line x1="${x0-40}" y1="412" x2="${bx+50}" y2="412" stroke="#f7dc88" stroke-width="1.5" stroke-dasharray="6 10" stroke-linecap="round" opacity=".8"/>`;
  return {W,H,x0,bx,line};
}
function buildScroll(){
  const n=PROPHETS.length,g=scrollSVG(n),W=g.W;
  const slots=PROPHETS.map((p,i)=>{
    const x=g.x0+i*SC_W,up=i%2===0;
    return `<div class="sc-slot ${up?'up':'down'}" data-id="${p.id}" style="left:${x}px">
      <button class="sc-prophet" aria-label="${p.name}">
        <span class="sc-port">${portraitSVG(p)}</span>
        <span class="sc-emb">${emblemSVG(p.emblem)}</span>
        <span class="sc-seen"><svg><use href="#i-check"/></svg></span>
        <b>${p.name}</b><small>${p.when}</small>
        <span class="sc-world-tag ${p.world}">${p.world==='old'?'Old World':'New World'}</span>
      </button>
      <span class="sc-stem"></span><span class="sc-dot"></span>
    </div>`}).join('');
  const bethX=g.bx;
  $('#scRoll').innerHTML=`<div class="sc-paper" style="width:${W}px">
    <svg class="sc-bg" viewBox="0 0 ${W} ${g.H}" preserveAspectRatio="none" aria-hidden="true">
      <path d="M36 28 H${W-36} M36 ${g.H-28} H${W-36}" stroke="#b88a3b" stroke-width="2" opacity=".6"/>
      <path d="M44 36 H${W-44} M44 ${g.H-36} H${W-44}" stroke="#d4ab5a" stroke-width="1" opacity=".55"/>
      ${g.line}
      ${PROPHETS.map((p,i)=>`<text x="${g.x0+i*SC_W}" y="454" text-anchor="middle" class="sc-yr">${p.years===6?'6':'~'+p.years}</text>`).join('')}
      <text x="${g.x0}" y="486" text-anchor="middle" class="sc-axis">years before Bethlehem</text>
    </svg>
    <div class="sc-rod left"></div><div class="sc-rod right"></div>
    <div class="sc-start"><div class="sc-start-k">The Prophecy Scroll</div><div class="sc-start-t">740 BC</div><p>Tap each prophet to hear the clue he saw.</p></div>
    ${slots}
    <div class="sc-beth" style="left:${bethX}px"><span class="sc-dot beth"></span>
      <div class="sc-beth-card">
        <div class="sc-beth-star"><svg viewBox="0 0 100 100"><polygon points="${starPts(50,50,46,19)}" fill="#ffe08a" stroke="#d09a2a" stroke-width="3" stroke-linejoin="round"/></svg></div>
        <b>Bethlehem</b><small>Jesus is born</small>
      </div>
    </div>
  </div>`;
  $$('.sc-prophet',$('#scRoll')).forEach(b=>onTap(b,()=>selectProphet(b.closest('.sc-slot').dataset.id,b)));
  onTap($('.sc-beth',$('#scRoll')),()=>{
    SFX.chime();
    if(nightUnlocked()){go('night')}
    else{
      const rem=PROPHETS.length-PROG.seen.length;
      const t=`This is Bethlehem, where Jesus was born. ${rem} more prophet${rem===1?'':'s'} to meet on the scroll.`;
      speak(t);
    }
  });
  const nl=$('#scNudgeL'),nr=$('#scNudgeR');
  if(nl)onTap(nl,()=>{$('#scRoll').scrollBy({left:-360,behavior:'smooth'});SFX.tap()});
  if(nr)onTap(nr,()=>{$('#scRoll').scrollBy({left:360,behavior:'smooth'});SFX.tap()});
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
  const el=$('#scCountN',card),t0=performance.now(),dur=900;
  (function step(t){const k=clamp((t-t0)/dur,0,1),e=1-Math.pow(1-k,3);el.textContent=Math.round(p.years*e);if(k<1)requestAnimationFrame(step)})(t0);
  speak(p.say,sb);
  scrollToProphet(id);
  updateScrollProgress();
  if(!wasAll&&nightUnlocked()){setTimeout(()=>{if(CUR==='scroll'){SFX.seal();toast('✨ The golden seal is ready to open!');speak(LINES.scrollDone)}},1200)}
}
function jumpTo(id){const slot=$(`.sc-slot[data-id="${id}"]`);selectProphet(id,$('.sc-prophet',slot))}
function scrollToProphet(id){
  const slot=$(`.sc-slot[data-id="${id}"]`),roll=$('#scRoll');if(!slot)return;
  const x=parseFloat(slot.style.left);
  const target=x-roll.clientWidth*(isPhone()?.5:.33);
  roll.scrollTo({left:Math.max(0,target),behavior:'smooth'});
}
function updateScrollProgress(){const e=$('#tbExtra');if(CUR==='scroll')e.innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${PROG.seen.length} / 8</div>`}
registerView('scroll',{t:'Unroll the Prophecy Scroll',ico:'i-scroll',help:LINES.scrollHelp,
  enter(){if(!SC_BUILT)buildScroll();$$('.sc-slot').forEach(s=>s.classList.toggle('seen',PROG.seen.includes(s.dataset.id)));updateScrollProgress();
    const card=$('#scCard');if(card)card.classList.remove('show');
    const roll=$('#scRoll');roll.scrollLeft=0;SFX.unroll();const paper=$('.sc-paper');paper.classList.remove('unroll');void paper.offsetWidth;paper.classList.add('unroll')}});
