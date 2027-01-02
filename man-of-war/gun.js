'use strict';
/* Cannon Crew: load and fire a 32-pounder in the right order, aim at a practice barrel */
const GN={step:0,cx:560,ang:0,targetX:2000,stars:0,t0:0,best:+localStorage.getItem('mow-gun-best')||0,busy:false,pulls:0,aimOK:false};
const CX_IN=560,CX_OUT=772,DECK=520,AXY=410,SEA=600;
const GSTEPS=[
 {id:'sponge',say:'Step one. Sponge the cannon to clean it and put out any sparks. Drag the sponge to the cannon.'},
 {id:'powder',say:'Step two. The powder monkey brings a bag of gunpowder. Put it in the cannon.'},
 {id:'ball',say:'Step three. Now the cannonball. It is heavy! It weighs as much as a big dog.'},
 {id:'ram',say:'Step four. Push it all down tight with the rammer.'},
 {id:'run',say:'Step five. Open the gun port and run out the gun. Pull the rope! Pull, pull, pull!'},
 {id:'aim',say:'Step six. Aim! Use the up and down arrows so the dotted line lands on the barrel.'},
 {id:'fire',say:'Step seven. Everyone stand clear! Tap the red button to fire!'}];
const GICONS={
 sponge:'<svg viewBox="0 0 80 40"><rect x="4" y="17" width="50" height="6" rx="3" fill="#a77a45"/><rect x="50" y="9" width="26" height="22" rx="10" fill="#e8dcc0"/><path d="M54 13h18M54 20h18M54 27h18" stroke="#b9a983" stroke-width="2"/></svg>',
 powder:'<svg viewBox="0 0 60 40"><rect x="10" y="8" width="40" height="24" rx="8" fill="#efe2bf" stroke="#9a8256" stroke-width="2.5"/><path d="M18 8v24M42 8v24" stroke="#9a8256" stroke-width="2"/></svg>',
 ball:'<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="14" fill="#2a2d31"/><circle cx="15" cy="16" r="4" fill="#6a717a"/></svg>',
 ram:'<svg viewBox="0 0 80 40"><rect x="4" y="17" width="52" height="6" rx="3" fill="#a77a45"/><rect x="52" y="10" width="18" height="20" rx="4" fill="#7a4e26"/></svg>',
 run:'<svg viewBox="0 0 60 40"><path d="M6 20h30" stroke="#c8a46a" stroke-width="7" stroke-linecap="round"/><path d="M6 20h30" stroke="#7a5a30" stroke-width="7" stroke-dasharray="3 5"/><circle cx="44" cy="20" r="9" fill="none" stroke="#c8a46a" stroke-width="5"/></svg>',
 aim:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="#c0392b" stroke-width="4"/><circle cx="20" cy="20" r="4" fill="#c0392b"/><path d="M20 2v8M20 30v8M2 20h8M30 20h8" stroke="#c0392b" stroke-width="3"/></svg>',
 fire:'<svg viewBox="0 0 40 40"><path d="M20 3c4 8 12 11 12 21a12 12 0 01-24 0c0-6 4-8 5-13 3 3 3 6 4 7 1-6 2-10 3-15z" fill="#f39c12"/><path d="M20 18c2 4 6 6 6 10a6 6 0 01-12 0c0-3 3-5 6-10z" fill="#ffe08a"/></svg>'};
function barrelSVG(){return `<g id="gBarrel"><circle cx="-160" cy="0" r="12" fill="#25282c"/><rect x="-162" y="-5" width="22" height="10" fill="#25282c"/><path d="M-142 -28Q-150 0 -142 28L118 19L150 21L174 23V-23L150 -21L118 -19Z" fill="url(#ironG)"/><path d="M-100 -26V26M-40 -24V24M60 -21V21M118 -19V19M150 -21V21" stroke="#15171a" stroke-width="5"/><rect x="-10" y="-8" width="20" height="16" rx="5" fill="#15171a"/><path d="M-130 -16L160 -12" stroke="#7d868f" stroke-width="3" opacity=".5"/></g>`}
function carriageSVG(){return `<path d="M-170 -14L-170 -70L-130 -70L-130 -88L-80 -88L-80 -104L20 -116L70 -96L80 -14Z" fill="#7a4a24" stroke="#4a2a12" stroke-width="3"/><path d="M-160 -60H60" stroke="#5b3518" stroke-width="3" opacity=".6"/><circle cx="-128" cy="-60" r="7" fill="none" stroke="#2b2b2b" stroke-width="4"/><g class="truck"><circle cx="-120" cy="-22" r="22" fill="#5b3518" stroke="#3a210e" stroke-width="4"/><circle cx="-120" cy="-22" r="6" fill="#2b2b2b"/></g><g class="truck"><circle cx="40" cy="-24" r="24" fill="#5b3518" stroke="#3a210e" stroke-width="4"/><circle cx="40" cy="-24" r="6" fill="#2b2b2b"/></g><path id="gQuoin" d="M-150 -92L-90 -92L-150 -78Z" fill="#a8743f" stroke="#5b3518" stroke-width="2"/>`}
function gunScene(){
  let beams='';for(let x=-200;x<900;x+=150)beams+=`<rect x="${x}" y="200" width="46" height="56" fill="#3b2614"/><path d="M${x+46} 256q20 0 30 30" stroke="#3b2614" stroke-width="16" fill="none"/>`;
  let planks='';for(let y=262;y<DECK;y+=26)planks+=`M-400 ${y}H900`;let deckP='';for(let x=-400;x<900;x+=90)deckP+=`M${x} ${DECK+4}l-30 40`;
  let waves='';for(let i=0;i<14;i++)waves+=`<path class="gw" style="animation-delay:${-i*.4}s" d="M${980+i*130} ${SEA+30+((i*37)%80)}q20 -8 40 0" stroke="#e8f4fb" stroke-width="3" fill="none" opacity=".55"/>`;
  return `<svg id="gunSvg" viewBox="0 60 1240 700" preserveAspectRatio="xMidYMid meet"><defs>
   <linearGradient id="ironG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".4" stop-color="#2c3036"/><stop offset="1" stop-color="#141619"/></linearGradient>
   <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa6d4"/><stop offset="1" stop-color="#e8eef0"/></linearGradient>
   <linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b84ad"/><stop offset="1" stop-color="#103a57"/></linearGradient>
   <radialGradient id="gLamp"><stop offset="0" stop-color="#ffd68a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
   <radialGradient id="flashG"><stop offset="0" stop-color="#fff7c2"/><stop offset=".4" stop-color="#ffb02e"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>
   <rect x="900" y="-2000" width="6000" height="${2000+SEA}" fill="url(#gSky)"/><rect x="900" y="${SEA}" width="6000" height="3000" fill="url(#gSea)"/>
   <g opacity=".55"><path d="M2700 ${SEA}l20 -50h40l10 -30h6v80z" fill="#567"/><path d="M1350 ${SEA}l10 -24h20l6 -16h3v40z" fill="#678"/></g>
   <ellipse cx="1900" cy="140" rx="160" ry="30" fill="#fff" opacity=".8"/><ellipse cx="1300" cy="220" rx="110" ry="22" fill="#fff" opacity=".7"/>
   ${waves}
   <g id="gTarget" transform="translate(${GN.targetX},${SEA})"><g class="bob"><rect x="-26" y="-34" width="52" height="46" rx="14" fill="#9b6a35" stroke="#5b3a1a" stroke-width="3"/><path d="M-26 -22h52M-26 0h52" stroke="#333" stroke-width="4"/><path d="M0 -34V-110" stroke="#5b3a1a" stroke-width="5"/><path class="tflag" d="M0 -110h46l-10 14 10 14H0z" fill="#e74c3c"/></g><circle id="gTargetRing" r="70" fill="none" stroke="#ffd34d" stroke-width="6" stroke-dasharray="14 10" opacity="0"/></g>
   <path id="gArc" d="" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round" opacity="0"/>
   <g id="gSplash" opacity="0"></g>
   <!-- inside the ship -->
   <rect x="-2000" y="-2000" width="2900" height="4000" fill="#2a1b0f"/>
   <rect x="-2000" y="250" width="2900" height="${DECK-250}" fill="#a77a4a"/><path d="${planks}" stroke="#7a5532" stroke-width="2" opacity=".6"/>
   <rect x="160" y="300" width="70" height="56" fill="#f6e3b5" opacity=".35"/><rect x="-260" y="300" width="70" height="56" fill="#f6e3b5" opacity=".25"/>
   ${beams}<rect x="-2000" y="180" width="2900" height="26" fill="#2e1d10"/>
   <rect x="-2000" y="${DECK}" width="2900" height="40" fill="#8a5d33"/><path d="${deckP}" stroke="#6d4524" stroke-width="2"/><rect x="-2000" y="${DECK}" width="2900" height="6" fill="#c08a52"/>
   <g id="gLantern"><path d="M120 206v30" stroke="#222" stroke-width="3"/><circle cx="120" cy="262" r="90" fill="url(#gLamp)"/><rect x="108" y="236" width="24" height="34" rx="5" fill="#ffd77a" stroke="#4a3a20" stroke-width="3"/></g>
   <g id="gRack"><rect x="40" y="${DECK-26}" width="120" height="14" fill="#6b4423"/>${[0,1,2,3].map(i=>`<circle cx="${58+i*28}" cy="${DECK-38}" r="13" fill="#2a2d31"/>`).join('')}</g>
   <g id="gBucket"><path d="M-80 ${DECK}l-8 -44h56l-8 44z" fill="#7a4e26" stroke="#3b2412" stroke-width="3"/><path d="M-86 ${DECK-34}h52M-84 ${DECK-14}h48" stroke="#333" stroke-width="3"/></g>
   <g id="gCrewBack" opacity=".9">${man(690,DECK-10,'s',3.1,{flip:1,arm:-40})}</g>
   <g id="gTool" opacity="0"></g>
   <path id="gBreech" d="" stroke="#c8a46a" stroke-width="9" fill="none" stroke-linecap="round"/>
   <g id="gGun" transform="translate(${CX_IN},${DECK})">${carriageSVG()}<g id="gBarrelRot" transform="translate(0,-110) rotate(0)">${barrelSVG()}</g></g>
   <g id="gMonkey" transform="translate(-300,${DECK})">${man(0,0,'b',2.7)}<g id="gCart" transform="translate(22,-70)"><rect x="-24" y="-14" width="48" height="28" rx="10" fill="#efe2bf" stroke="#9a8256" stroke-width="3"/></g></g>
   <g id="gCrew">${man(290,DECK,'s',3.3,{arm:-30})}</g>
   <!-- hull wall with gun port -->
   <rect x="-2000" y="560" width="2900" height="1500" fill="#3a2616"/><path d="M-2000 600H900M-2000 640H900M-2000 680H900M-2000 720H900" stroke="#2a1a0d" stroke-width="3"/><path d="M900 180H965V350H900ZM900 450H965V2000H900Z" fill="#5a3a1f"/><path d="M958 180V350M958 450V2000" stroke="#d6a243" stroke-width="10"/><path d="M965 ${SEA-6}V2000" stroke="#b56a3e" stroke-width="14"/>
   <g id="gLid" transform="translate(965,350)"><rect class="lid-r" x="0" y="0" width="16" height="100" fill="#141414"/><rect x="2" y="0" width="12" height="100" fill="#a3241e" opacity="0" class="lid-in"/></g>
   <g id="gSmoke"></g><circle id="gFlash" cx="0" cy="0" r="0" fill="url(#flashG)"/>
   <circle id="gBall" r="13" fill="#202226" opacity="0"/>
  </svg>`}
const gunStage=$('#gunStage');gunStage.innerHTML=gunScene();
$('#gunSteps').innerHTML=GSTEPS.map((s,i)=>`<button class="gstep" data-i="${i}"><span class="gs-n">${i+1}</span>${GICONS[s.id]}</button>`).join('');
const gsv=$('#gunSvg');
// camera
let camR=[0,60,1240,700],camAnim=0;
function camFit(r){const W=gunStage.clientWidth||1,H=gunStage.clientHeight||1;let [x,y,w,h]=r;const a=W/H;if(w/h<a){const nw=h*a;x-=(nw-w)/2;w=nw}else{const nh=w/a;y-=(nh-h)*.75;h=nh}return [x,y,w,h]}
function camTo(r,ms=900){cancelAnimationFrame(camAnim);const from=camR.slice(),to=r.slice();const t0=performance.now();camR=to;
  (function f(t){const k=ms?clamp((t-t0)/ms,0,1):1;const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;const cur=from.map((v,i)=>v+(to[i]-v)*e);gsv.setAttribute('viewBox',camFit(cur).join(' '));if(k<1)camAnim=requestAnimationFrame(f)})(t0)}
const CAM_NEAR=[60,170,1080,440],CAM_WIDE=[-60,60,2600,700];
function camRefresh(){gsv.setAttribute('viewBox',camFit(camR).join(' '))}
new ResizeObserver(()=>{if(CUR==='gun')camRefresh()}).observe(gunStage);
// tween helper
function tween(ms,fn){return new Promise(res=>{const t0=performance.now();(function f(t){const k=clamp((t-t0)/ms,0,1);fn(k);if(k<1)requestAnimationFrame(f);else res()})(t0)})}
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function setGun(){$('#gGun').setAttribute('transform',`translate(${GN.cx},${DECK})`);$('#gBarrelRot').setAttribute('transform',`translate(0,-110) rotate(${-GN.ang})`);
  const q=$('#gQuoin');q.setAttribute('transform',`translate(${GN.ang*-4},0)`);
  // breeching rope from the carriage ring to the wall
  const rx=GN.cx-128,ry=DECK-60;const slack=Math.max(0,(CX_OUT-GN.cx))*.35+10;$('#gBreech').setAttribute('d',`M${rx} ${ry}Q${(rx+900)/2} ${ry+slack} 900 ${DECK-70}`);
  $$('#gGun .truck').forEach(t=>t.setAttribute('transform',`rotate(${(GN.cx-CX_IN)*1.2} ${t.firstChild.getAttribute('cx')} ${t.firstChild.getAttribute('cy')})`))}
function muzzle(){const a=GN.ang*Math.PI/180;return {x:GN.cx+174*Math.cos(a),y:DECK-110-174*Math.sin(a)}}
function landX(ang){const a=ang*Math.PI/180;const m={x:CX_OUT+174*Math.cos(a),y:DECK-110-174*Math.sin(a)};const v=1400,g=900;const vx=v*Math.cos(a),vy=-v*Math.sin(a);const dy=SEA-m.y;const t=(-vy+Math.sqrt(vy*vy+2*g*dy))/g;return {x:m.x+vx*t,t,m,vx,vy,g}}
function drawArc(){const L=landX(GN.ang);let d='';for(let i=0;i<=30;i++){const t=L.t*i/30;d+=(i?'L':'M')+(L.m.x+L.vx*t).toFixed(0)+' '+(L.m.y+L.vy*t+.5*L.g*t*t).toFixed(0)}$('#gArc').setAttribute('d',d);
  const ok=Math.abs(L.x-GN.targetX)<60;$('#gTargetRing').setAttribute('opacity',ok?1:0);if(ok&&!GN.aimOK){SFX.chime();speak('Ready! Now fire!',null)}GN.aimOK=ok;return ok}
function setTool(kind){const t=$('#gTool');const m=muzzle();
  const body={sponge:`<rect x="0" y="-6" width="420" height="12" rx="6" fill="#a77a45"/><rect x="-46" y="-21" width="56" height="42" rx="16" fill="#e8dcc0"/>`,ram:`<rect x="0" y="-6" width="420" height="12" rx="6" fill="#a77a45"/><rect x="-30" y="-19" width="36" height="38" rx="6" fill="#7a4e26"/>`,
    powder:`<rect x="-30" y="-17" width="60" height="34" rx="12" fill="#efe2bf" stroke="#9a8256" stroke-width="3"/>`,ball:`<circle r="17" fill="#2a2d31"/><circle cx="-5" cy="-5" r="5" fill="#6a717a"/>`}[kind];
  t.innerHTML=body;t.setAttribute('opacity',1);return t}
async function toolIn(kind,times=1){const t=setTool(kind);const m=muzzle();const far=kind==='powder'||kind==='ball'?40:60;
  for(let n=0;n<times;n++){await tween(n?260:380,k=>t.setAttribute('transform',`translate(${m.x+far+(1-ease(k))*200},${m.y})`));
    if(kind==='sponge')SFX.swish();if(kind==='ram')SFX.thud();if(kind==='ball')SFX.thud();if(kind==='powder')SFX.flap();
    await tween(420,k=>t.setAttribute('transform',`translate(${m.x+far-ease(k)*(kind==='powder'||kind==='ball'?110:170)},${m.y})`));
    if(kind==='sponge'||kind==='ram')await tween(380,k=>t.setAttribute('transform',`translate(${m.x+far-170+ease(k)*240},${m.y})`))}
  await tween(250,k=>t.setAttribute('opacity',1-k))}
function stepUI(){$$('.gstep').forEach((b,i)=>{b.classList.toggle('done',i<GN.step);b.classList.toggle('cur',i===GN.step)});
  const s=GSTEPS[GN.step]?.id;$('#v-gun').dataset.s=s||'';}
function sayStep(){const s=GSTEPS[GN.step];if(s)speak(s.say,$('#helpBtn'))}
let timerInt=0;function startTimer(){GN.t0=performance.now();clearInterval(timerInt);timerInt=setInterval(()=>{$('#gunSec').textContent=Math.floor((performance.now()-GN.t0)/1000)},250)}
function starsUI(){$('#gunStars').innerHTML=`<svg><use href="#i-star"/></svg><b>${GN.stars}</b>`+(GN.best?`<span class="best"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>${GN.best}</span>`:'')}
async function doStep(i){if(GN.busy)return;if(i!==GN.step){SFX.oops();const c=$(`.gstep[data-i="${GN.step}"]`);c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge');speak(['Not yet!','Oops, wrong order!','Try the glowing one!'][Math.floor(Math.random()*3)]+' '+GSTEPS[GN.step].say,$('#helpBtn'));return}
  const id=GSTEPS[i].id;GN.busy=true;stopSpeak();
  if(i===0)startTimer();
  if(id==='sponge'){await toolIn('sponge',2)}
  else if(id==='powder'){const mk=$('#gMonkey');SFX.step();await tween(700,k=>{mk.setAttribute('transform',`translate(${-300+ease(k)*560},${DECK})`);if(Math.floor(k*6)!==Math.floor((k-.02)*6))SFX.step()});$('#gCart').setAttribute('opacity',0);await toolIn('powder');tween(700,k=>mk.setAttribute('transform',`translate(${260-ease(k)*560},${DECK})`)).then(()=>$('#gCart').setAttribute('opacity',1))}
  else if(id==='ball'){await toolIn('ball')}
  else if(id==='ram'){await toolIn('ram',2)}
  if(id==='run'){GN.busy=false;pull();return}
  if(id==='aim'){GN.busy=false;return}
  GN.busy=false;nextStep()}
function nextStep(){GN.step++;stepUI();if(GSTEPS[GN.step]?.id==='run'){GN.pulls=0;SFX.lid();openLid(true)}
  if(GSTEPS[GN.step]?.id==='aim'){camTo(CAM_WIDE,1100);$('#gArc').setAttribute('opacity',.95);GN.aimOK=false;drawArc()}
  setTimeout(sayStep,300)}
function openLid(o){const l=$('#gLid');tween(500,k=>{const a=o?ease(k):1-ease(k);l.setAttribute('transform',`translate(965,350) rotate(${-a*105} 0 0)`);l.querySelector('.lid-in').setAttribute('opacity',a)})}
async function pull(){if(GSTEPS[GN.step]?.id!=='run'||GN.busy)return;GN.busy=true;GN.pulls++;SFX.haul();SFX.rumble(.5);const from=GN.cx,to=CX_IN+(CX_OUT-CX_IN)*Math.min(1,GN.pulls/3);
  await tween(480,k=>{GN.cx=from+(to-from)*ease(k);setGun()});GN.busy=false;if(GN.pulls>=3){SFX.thud();nextStep()}else speak(GN.pulls===1?'Pull!':'Again!',null)}
onTap($('#pullBtn'),pull);
function aim(d){if(GSTEPS[GN.step]?.id!=='aim'&&GSTEPS[GN.step]?.id!=='fire')return;GN.ang=clamp(GN.ang+d,-5,14);SFX.wood();setGun();const ok=drawArc();if(ok&&GSTEPS[GN.step].id==='aim')nextStep()}
onTap($('#aimUp'),()=>aim(1));onTap($('#aimDown'),()=>aim(-1));
// drag up/down on the sea to aim
(function(){let y0=null,a0=0;gunStage.addEventListener('pointerdown',e=>{const s=GSTEPS[GN.step]?.id;if(s==='aim'||s==='fire'){y0=e.clientY;a0=GN.ang}});
  gunStage.addEventListener('pointermove',e=>{if(y0===null)return;const na=clamp(Math.round(a0+(y0-e.clientY)/14),-5,14);if(na!==GN.ang){GN.ang=na;setGun();SFX.wood();const ok=drawArc();if(ok&&GSTEPS[GN.step].id==='aim')nextStep()}});
  const up=()=>{y0=null};gunStage.addEventListener('pointerup',up);gunStage.addEventListener('pointercancel',up)})();
function smoke(x,y,n=16,big=1){const g=$('#gSmoke');for(let i=0;i<n;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');const r=rnd(20,46)*big;c.setAttribute('cx',x+rnd(-10,30));c.setAttribute('cy',y+rnd(-20,20));c.setAttribute('r',r);c.setAttribute('fill',['#f2f2f2','#d9d9d9','#c7c7c7'][i%3]);c.setAttribute('class','puff');c.style.setProperty('--dx',rnd(40,260)*big+'px');c.style.setProperty('--dy',rnd(-120,10)+'px');c.style.animationDelay=rnd(0,.25)+'s';g.appendChild(c);setTimeout(()=>c.remove(),3200)}}
async function fire(){if(GSTEPS[GN.step]?.id!=='fire'||GN.busy)return;GN.busy=true;stopSpeak();clearInterval(timerInt);const secs=Math.max(1,Math.round((performance.now()-GN.t0)/1000));
  $('#gArc').setAttribute('opacity',0);$('#gTargetRing').setAttribute('opacity',0);SFX.drumroll(.6);await wait(650);
  const L=landX(GN.ang);const m=L.m;SFX.boom();gunStage.classList.remove('shake');void gunStage.offsetWidth;gunStage.classList.add('shake');
  const fl=$('#gFlash');fl.setAttribute('cx',m.x+20);fl.setAttribute('cy',m.y);tween(380,k=>fl.setAttribute('r',k<.3?k/.3*120:120*(1-(k-.3)/.7)));
  smoke(m.x+30,m.y,22,1.4);smoke(m.x-200,m.y+10,6,.8);
  // recoil: the gun jumps back inside the ship until the breeching rope stops it
  tween(420,k=>{GN.cx=CX_OUT-(CX_OUT-CX_IN+20)*(1-Math.pow(1-k,3));setGun()});
  const b=$('#gBall');b.setAttribute('opacity',1);const T=L.t*1000*1.1;
  await tween(T,k=>{const t=L.t*k;b.setAttribute('cx',m.x+L.vx*t);b.setAttribute('cy',m.y+L.vy*t+.5*L.g*t*t)});b.setAttribute('opacity',0);
  const hit=Math.abs(L.x-GN.targetX)<60;splash(L.x,hit);
  if(hit){GN.stars++;SFX.knock();setTimeout(()=>SFX.huzzah(),300);confetti(60);const tg=$('#gTarget .bob');tg.classList.add('hit');setTimeout(()=>tg.classList.remove('hit'),1600);
    if(!GN.best||secs<GN.best){GN.best=secs;localStorage.setItem('mow-gun-best',secs)}
    speak(secs>=1&&secs<=90?`Hit! Huzzah! Your crew took ${secs} seconds. The best crews could fire about once every minute and a half.`:'Hit! Huzzah! Your crew fired the gun. The best crews could fire about once every minute and a half.',$('#helpBtn'))}
  else speak(L.x<GN.targetX?'Splash! Too short. Aim a little higher next time.':'Splash! Too far. Aim a little lower next time.',$('#helpBtn'));
  starsUI();await wait(2600);
  // reset for the next shot
  openLid(false);camTo(CAM_NEAR,1000);GN.cx=CX_IN-20;setGun();await tween(400,k=>{GN.cx=CX_IN-20+20*k;setGun()});
  if(hit){GN.targetX=Math.round(rnd(1760,2260));$('#gTarget').setAttribute('transform',`translate(${GN.targetX},${SEA})`)}
  GN.step=0;GN.busy=false;$('#gunSec').textContent='0';stepUI();setTimeout(sayStep,400)}
function splash(x,big){const g=$('#gSplash');g.setAttribute('opacity',1);let s='';for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.22;s+=`<path class="drop" style="--dx:${Math.cos(a)*90}px;--dy:${Math.sin(a)*(big?190:150)}px;animation-delay:${i*.02}s" d="M${x} ${SEA}l-7 -20 7 -12 7 12z" fill="#e8f4fb"/>`}
  s+=`<ellipse class="ring" cx="${x}" cy="${SEA}" rx="50" ry="10" fill="none" stroke="#fff" stroke-width="4"/><path class="column" d="M${x-26} ${SEA}q8 -${big?150:120} 26 -${big?170:130}q18 20 26 ${big?170:130}z" fill="#f4fbff" opacity=".9"/>`;
  g.innerHTML=s;SFX.splashBig();setTimeout(()=>g.setAttribute('opacity',0),1800)}
onTap($('#fireBtn'),fire);
// cards: tap or drag onto the gun
$$('.gstep').forEach(b=>{let drag=null;
  b.addEventListener('pointerdown',e=>{const i=+b.dataset.i;if(['run','aim','fire'].includes(GSTEPS[i].id))return;drag={x:e.clientX,y:e.clientY,ghost:null,i}});
  b.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>14){b.setPointerCapture(e.pointerId);drag.ghost=b.cloneNode(true);drag.ghost.classList.add('ghost');document.body.appendChild(drag.ghost)}
    if(drag.ghost){drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'}});
  const end=e=>{if(!drag)return;const d=drag;drag=null;if(d.ghost){d.ghost.remove();const R=gunStage.getBoundingClientRect();if(e.clientY<R.bottom&&e.clientY>R.top)doStep(d.i);else SFX.oops()}};
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',()=>{if(drag&&drag.ghost)drag.ghost.remove();drag=null});
  onTap(b,()=>{const i=+b.dataset.i;const id=GSTEPS[i].id;if(i!==GN.step){doStep(i);return}if(id==='run')pull();else if(id==='aim')speak(GSTEPS[i].say,$('#helpBtn'));else if(id==='fire')fire();else doStep(i)})});
registerView('gun',{t:'Cannon Crew',ico:'i-cannon',help:()=>GSTEPS[GN.step]?.say||'',enter(){stepUI();starsUI();camR=CAM_NEAR.slice();requestAnimationFrame(camRefresh);setGun();$('#gunSec').textContent='0'},leave(){clearInterval(timerInt)}});
window.GUN={GN,doStep,pull,aim,fire,landX};
