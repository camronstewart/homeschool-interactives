'use strict';
/* The Big Battle: a gentle Trafalgar story told with paintings */
const SLIDES=[
 {img:'s-naples.jpg',cap:'HMS Victory',kb:'kb1',say:'This is HMS Victory, a giant man-of-war. More than 200 years ago she was the flagship, the leader ship, of Admiral Nelson.'},
 {img:'s-nelson.jpg',cap:'Admiral Nelson',kb:'kb2',pos:'50% 25%',say:'This is Admiral Horatio Nelson. He was small, brave and very clever. He had already lost one arm and the sight in one eye, but he kept leading his sailors.'},
 {img:'s-fleet.jpg',cap:'1805',kb:'kb3',say:'In the year 1805, the French and Spanish navies sailed together with 33 big warships. Nelson\'s British fleet, with 27 ships, sailed out to meet them near Cape Trafalgar, in Spain.'},
 {img:'s-signal.jpg',cap:'Flag message',kb:'kb1',act:'signal',say:'Before the battle, Nelson sent a message to every ship, using flags. Tap the button to raise the flags, one row at a time!'},
 {img:'s-lines.jpg',cap:'Nelson\'s plan',kb:'kb2',act:'lines',say:'Usually ships fought in two long lines, side by side. Nelson had a surprise plan: sail straight at the enemy line, like two arrows, and break it! Drag Victory to lead the way.'},
 {img:'s-battle.jpg',cap:'The battle',kb:'kb3',say:'The battle was very loud and full of smoke. The British won a great victory. But Admiral Nelson was hurt during the battle, and he died. Everyone was very sad, and very proud of him.'},
 {img:'s-towed.jpg',cap:'Safe home',kb:'kb1',say:'Victory was badly damaged. Another ship towed her to safety, and later she was fixed and made strong again.'},
 {img:'victory.jpg',cap:'Victory today',kb:'kb2',act:'end',say:'Today HMS Victory rests in Portsmouth, England, and you can walk on her decks! She is still a ship of the Royal Navy, the oldest one in the world. The end!'}];
let ST={i:0,hoists:0,cut:false};
const stStage=$('#stStage');
$('#stDots').innerHTML=SLIDES.map((s,i)=>`<i data-i="${i}"></i>`).join('');
function stShow(i){ST.i=clamp(i,0,SLIDES.length-1);const s=SLIDES[ST.i];stopSpeak();
  stStage.innerHTML=`<div class="st-bg" style="background-image:url(assets/${s.img})"></div><div class="st-img ${s.kb}${s.pos?'':' wide'}" style="background-image:url(assets/${s.img});${s.pos?'background-position:'+s.pos:''}"></div><div class="st-cap"><button class="mini-speak" id="stSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><b>${s.cap}</b></div>${s.act?`<div class="st-act" id="stAct"></div>`:''}`;
  onTap($('#stSay'),()=>speak(s.say,$('#stSay')));
  $$('#stDots i').forEach((d,k)=>d.classList.toggle('on',k===ST.i));$('#stPrev').classList.toggle('hide',ST.i===0);$('#stNext').classList.toggle('hide',ST.i===SLIDES.length-1);
  if(s.act==='signal')actSignal();if(s.act==='lines')actLines();if(s.act==='end'){setTimeout(()=>{confetti(70);SFX.huzzah()},400);$('#stAct').innerHTML=`<button class="st-again" id="stAgain" aria-label="Start again"><svg><use href="#i-reset"/></svg></button><button class="st-go" id="stGo" aria-label="Meet the giant"><img src="assets/victory.jpg" alt=""><svg><use href="#i-ship"/></svg></button>`;onTap($('#stAgain'),()=>{SFX.tap();stShow(0)});onTap($('#stGo'),()=>{SFX.tap();go('giant')})}
  setTimeout(()=>{if(CUR==='story'&&ST.i===i)speak(s.say,$('#stSay'))},350);SFX.whoosh()}
onTap($('#stPrev'),()=>stShow(ST.i-1));onTap($('#stNext'),()=>stShow(ST.i+1));
$$('#stDots i').forEach(d=>onTap(d,()=>stShow(+d.dataset.i)));
// swipe
(function(){let x0=null;stStage.addEventListener('pointerdown',e=>{if(e.target.closest('.st-act'))return;x0=e.clientX});stStage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>70)stShow(ST.i+(dx<0?1:-1))})})();
const MSG=['England','expects','that','every','man','will','do','his','duty'];
function popFlag(){const c=['#d8202a','#1f4fa3','#f5c400','#fff','#111'];const a=c[Math.floor(Math.random()*5)],b=c[Math.floor(Math.random()*5)];const t=Math.floor(Math.random()*4);
  const inner=t===0?`<rect width="60" height="40" fill="${a}"/><rect x="30" width="30" height="40" fill="${b===a?'#fff':b}"/>`:t===1?`<rect width="60" height="40" fill="${a}"/><rect y="13" width="60" height="14" fill="${b===a?'#fff':b}"/>`:t===2?`<rect width="60" height="40" fill="${a}"/><path d="M0 0L60 40M60 0L0 40" stroke="${b===a?'#fff':b}" stroke-width="8"/>`:`<rect width="60" height="40" fill="${a}"/><circle cx="30" cy="20" r="10" fill="${b===a?'#111':b}"/>`;
  return `<svg viewBox="0 0 60 40" class="pflag">${inner}<rect width="60" height="40" fill="none" stroke="rgba(0,0,0,.3)"/></svg>`}
function actSignal(){ST.hoists=0;const a=$('#stAct');a.innerHTML=`<div class="sig-mast"><div class="sig-line" id="sigLine"></div></div><div class="sig-msg" id="sigMsg"></div><button class="sig-btn" id="sigBtn" aria-label="Raise flags"><svg><use href="#i-flag"/></svg><span id="sigN">0 / 12</span></button>`;
  onTap($('#sigBtn'),()=>{if(ST.hoists>=12)return;ST.hoists++;SFX.flutter();const n=2+(ST.hoists%2);$('#sigLine').innerHTML=Array.from({length:n},()=>`<div class="sigf">${popFlag()}</div>`).join('');$('#sigN').textContent=ST.hoists+' / 12';
    const words=Math.round(ST.hoists/12*MSG.length);$('#sigMsg').innerHTML=MSG.slice(0,words).map(w=>`<span>${w}</span>`).join(' ');
    if(ST.hoists===12){$('#sigBtn').classList.add('done');setTimeout(()=>{SFX.huzzah();speak('The message said: England expects that every man will do his duty. That means: everybody, please do your very best job! The sailors cheered when they saw it.',$('#stSay'))},500)}})}
function actLines(){ST.cut=false;const a=$('#stAct');
  const enemy=Array.from({length:17},(_,i)=>{const t=i/16;return [640+Math.sin(t*Math.PI)*-60,70+t*470]});
  const ship=(x,y,c,s=1,flag='')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-16 6L16 6L12 12H-12Z" fill="#2a1a10"/><path d="M-10 4V-20M0 4V-24M10 4V-20" stroke="#2a1a10" stroke-width="2"/><path d="M-15 -18h10v14h-10zM-5 -22h10v18h-10zM5 -18h10v14h-10z" fill="${c}"/>${flag}</g>`;
  a.innerHTML=`<svg viewBox="0 0 1000 600" class="lines-svg" preserveAspectRatio="xMidYMid meet"><rect width="1000" height="600" fill="rgba(20,50,80,.55)"/><g id="enemy">${enemy.map(([x,y],i)=>`<g class="en" style="--dx:${(i%2?1:-1)*rnd(10,26)}px">${ship(x,y,i%3===0?'#d9c38f':'#f1e6c8',1.15)}</g>`).join('')}</g>
   <g id="colA"></g><g id="colB"></g><path id="arrowA" d="M330 222L700 250" stroke="#ffd34d" stroke-width="6" stroke-dasharray="14 12" fill="none" opacity=".8"/><path d="M700 250l-24 -16v32z" fill="#ffd34d" opacity=".8"/>
   <g id="vicH" class="vic-h"><circle r="54" fill="rgba(255,211,77,.25)" stroke="#ffd34d" stroke-width="5"/>${ship(0,4,'#fff',2.1)}<path d="M0 -70l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffd34d"/></g></svg>`;
  const svg=$('.lines-svg',a);const A=[],B=[];for(let i=0;i<11;i++)A.push([260-i*58,220+i*6]);for(let i=0;i<14;i++)B.push([300-i*52,420+i*4]);
  let vx=260,vy=220;const draw=(bx=0)=>{$('#colA',svg).innerHTML=A.map(([x,y],i)=>i===0?'':ship(x+(vx-260)*(1-i*.03),y+(vy-220)*(1-i*.05),'#fff',1.15)).join('');$('#colB',svg).innerHTML=B.map(([x,y],i)=>ship(x+bx*(1-i*.02),y,'#fff',1.15)).join('');$('#vicH',svg).setAttribute('transform',`translate(${vx},${vy})`)};draw();
  const toS=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};let drag=false;
  svg.addEventListener('pointerdown',e=>{const p=toS(e);if(Math.hypot(p.x-vx,p.y-vy)<110){drag=true;svg.setPointerCapture(e.pointerId);e.stopPropagation()}});
  svg.addEventListener('pointermove',e=>{if(!drag||ST.cut)return;const p=toS(e);vx=clamp(p.x,120,900);vy=clamp(p.y,120,330);draw();if(vx>700)win()});
  svg.addEventListener('pointerup',()=>{drag=false});svg.addEventListener('pointercancel',()=>{drag=false});
  function win(){ST.cut=true;drag=false;$('#arrowA',svg).style.display='none';$$('.en',svg).forEach((e,i)=>{if(i>=2&&i<=5||i>=9&&i<=12)e.classList.add('push')});SFX.whoosh();
    const t0=performance.now(),vx0=vx;(function f(t){const k=clamp((t-t0)/1800,0,1);vx=vx0+k*80;draw(k*640);if(k<1)requestAnimationFrame(f)})(t0);
    setTimeout(()=>{SFX.huzzah();confetti(50);speak('You did it! The British ships broke through the enemy line in two places, just like Nelson planned.',$('#stSay'))},900)}
  window.STORY_LINES={get v(){return [vx,vy]},svg}}
registerView('story',{t:'The Big Battle',ico:'i-book',help:()=>SLIDES[ST.i].say,enter(){VIEWS.story.heard=true;stShow(ST.i)},leave(){}});
window.STORY={ST,stShow};
window.__ready=true;
