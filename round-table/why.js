'use strict';
/* ---------- Why Was It Round? ---------- */
const WHY={step:0,built:false};
const WHY_STEPS=[
 {t:'A long table',say:'At a long table, someone sits at the head. That seat looks like the most important one.',talk:'At a long table, someone sits at the head. That seat looks like the most important one. The other seats go down the sides, farther and farther away.'},
 {t:'The quarrel',say:'In the story, Arthur\u2019s lords each thought he was the best, and they argued about who should sit highest.',talk:'Long ago, a writer named Wace told this story. King Arthur had many noble lords, and each one thought he was the best. They argued about who should sit in the highest seat.'},
 {t:'A round table',say:'So Arthur had a round table made. A circle has no head and no end.',talk:'So Arthur had a round table made. A circle has no head and no end. Every seat is the same distance from the middle.'},
 {t:'All equal',say:'Everyone sat as equals, and everyone was served the same. No one could boast that he sat higher than his friends.',talk:'Everyone sat as equals, and everyone was served the same. No one could boast that he sat higher than his friends. That is why the table was round.'}
];
function whyBuild(){
  if(WHY.built)return;WHY.built=true;
  $('#whyBox').innerHTML=`<svg id="whySvg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet"></svg><div class="why-cap" id="whyCap"></div>`;
  const bar=$('#whyBar');
  bar.innerHTML=WHY_STEPS.map((s,i)=>`<button class="bb" data-step="${i}"><svg><use href="#${['i-table','i-crown','i-table','i-heart'][i]}"/></svg><b>${s.t}</b></button>`).join('')+`<button class="bb go" id="whyNext"><svg><use href="#i-right"/></svg><b>Next</b></button>`;
  $$('.bb[data-step]',bar).forEach(b=>onTap(b,()=>whyGo(+b.dataset.step,true)));
  onTap($('#whyNext'),()=>{if(WHY.step<WHY_STEPS.length-1)whyGo(WHY.step+1,true);else{SFX.cheer();whyGo(0,false)}});
}
function whyGo(i,talk){
  WHY.step=i;const st=WHY_STEPS[i];
  $$('#whyBar .bb[data-step]').forEach(b=>b.classList.toggle('on',+b.dataset.step===i));
  $('#whyNext b').textContent=i===WHY_STEPS.length-1?'Again':'Next';
  $('#whyNext svg use').setAttribute('href',i===WHY_STEPS.length-1?'#i-reset':'#i-right');
  whyDraw(i);
  $('#whyCap').textContent=st.t;
  $('#whyRight').innerHTML=`<div class="k-card why-card"><div class="why-dots">${WHY_STEPS.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><h3>${st.t}</h3><p>${st.say}</p>${i===3?'<div class="k-fact"><svg><use href="#i-book"/></svg><span>From Wace\u2019s <i>Roman de Brut</i>, written about 1155. These are legends.</span></div>':''}<div class="k-nav"><button class="kn prev" aria-label="Back"><svg><use href="#i-left"/></svg></button><button class="kn next" aria-label="Next"><svg><use href="#i-right"/></svg></button>${speakBtnHTML()}</div></div>`;
  const c=$('#whyRight .k-card');
  onTap($('.prev',c),()=>{if(i>0)whyGo(i-1,true)});
  onTap($('.next',c),()=>{if(i<WHY_STEPS.length-1)whyGo(i+1,true)});
  $('.prev',c).classList.toggle('dim',i===0);$('.next',c).classList.toggle('dim',i===WHY_STEPS.length-1);
  onTap($('.mini-speak',c),()=>speak(st.talk,$('.mini-speak',c)));
  if(talk)speak(st.talk,$('.mini-speak',c));
  if(i===3){SFX.chime()}else if(i===1)SFX.wood();else SFX.tap();
}
function person(x,y,color,s=1,crown=false){
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="34" rx="30" ry="22" fill="${color}" stroke="#2a180a" stroke-width="3"/><circle cx="0" cy="0" r="19" fill="#f1c9a0" stroke="#2a180a" stroke-width="3"/>${crown?'<path d="M-18 -14l4 -16 8 8 6 -12 6 12 8 -8 4 16z" fill="#e8b84a" stroke="#8d6a22" stroke-width="2"/>':''}</g>`;
}
function whyDraw(i){
  const svg=$('#whySvg');let s='';
  const cols=['#b3263a','#2d5fa8','#2f7d4f','#7a4fa3','#c8642a','#3b6e8f','#a33b5a','#8a5a2b'];
  if(i<=1){
    // long table
    s+=`<rect x="330" y="150" width="340" height="700" rx="40" fill="#3a2210"/><rect x="340" y="160" width="320" height="680" rx="34" fill="#8a5a2e"/><rect x="360" y="180" width="280" height="640" rx="24" fill="none" stroke="#c9a24a" stroke-width="4" opacity=".6"/>`;
    // head chair glow
    s+=`<rect x="440" y="56" width="120" height="80" rx="16" fill="#6d5320" stroke="#f3d27a" stroke-width="${i===1?6:3}" class="${i===1?'glow-seat':''}"/>`;
    s+=person(500,92,'#b3263a',1.15,true);
    s+=`<text x="500" y="40" text-anchor="middle" class="lbl gold">Head of the table</text>`;
    for(let k=0;k<4;k++){const y=250+k*150;
      s+=`<rect x="236" y="${y-40}" width="80" height="80" rx="14" fill="#4a2d16"/>`+person(276,y-6,cols[k]);
      s+=`<rect x="684" y="${y-40}" width="80" height="80" rx="14" fill="#4a2d16"/>`+person(724,y-6,cols[k+4]);
      // plates
      s+=`<circle cx="400" cy="${y}" r="22" fill="#efe6d2"/><circle cx="600" cy="${y}" r="22" fill="#efe6d2"/>`;
    }
    s+=`<circle cx="500" cy="215" r="24" fill="#efe6d2"/>`;
    if(i===1){ // quarrel bubbles
      s+=`<g class="argue"><path d="M40 470h250v80H160l-30 30v-30h-90z" fill="#fff6e0" stroke="#8d6a22" stroke-width="4"/><text x="165" y="522" text-anchor="middle" class="lbl dark">I am the best!</text></g>`;
      s+=`<g class="argue" style="animation-delay:.6s"><path d="M712 300h250v80h-150l30 30v-30h-130z" fill="#fff6e0" stroke="#8d6a22" stroke-width="4"/><text x="837" y="352" text-anchor="middle" class="lbl dark">No, I am!</text></g>`;
      s+=`<g class="argue" style="animation-delay:1.2s"><path d="M712 680h256v80H792l-30 30v-30h-50z" fill="#fff6e0" stroke="#8d6a22" stroke-width="4"/><text x="840" y="732" text-anchor="middle" class="lbl dark">I sit highest!</text></g>`;
    }
  }else{
    const seats=KNIGHTS;
    s+=tableSVG({uid:'why'+i}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
    seats.forEach((k,j)=>{const a=-Math.PI/2+j*2*Math.PI/seats.length;const rr=372;const x=500+Math.cos(a)*rr,y=500+Math.sin(a)*rr;
      s+=person(x,y-4,cols[j%cols.length],.95,k.id==='arthur');
      if(i===3){const r2=318;const px=500+Math.cos(a)*r2,py=500+Math.sin(a)*r2;s+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="17" fill="#efe6d2" stroke="#c9a24a" stroke-width="2" class="plate" style="animation-delay:${(j*.08).toFixed(2)}s"/>`;}
    });
    if(i===2){ // equal distance lines
      seats.forEach((k,j)=>{const a=-Math.PI/2+j*2*Math.PI/seats.length;const x=500+Math.cos(a)*372,y=500+Math.sin(a)*372;s+=`<line x1="500" y1="500" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#fff6d6" stroke-width="3" stroke-dasharray="10 10" opacity=".55"/>`});
    }
    if(i===3){s+=`<g class="eq-badge"><circle cx="500" cy="500" r="0"/></g>`;}
  }
  svg.innerHTML=s;
}
registerView('why',{t:'Why Was It Round?',ico:'i-crown',help:'Why was King Arthur\u2019s table round? Tap Next to find out.',
  enter(){whyBuild();whyGo(0,false)},leave(){}});
