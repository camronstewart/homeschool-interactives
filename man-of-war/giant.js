'use strict';
/* Meet the Giant: HMS Victory, outside and cutaway, with pinch / pan and tap spots. Plus "How big?" */
const G_SPOTS={
 out:[
  {id:'sails',r:[700,40,480,600],n:'Sails',ph:'masts.jpg',say:'Three tall masts held 37 sails, about as much cloth as 6 tennis courts! When the wind filled them, this huge ship could sail faster than you can ride a bike.'},
  {id:'ports',r:[420,660,1160,220],n:'Gun ports',ph:'gundeck.jpg',say:'See the little square doors? They are gun ports. Behind each door is a cannon. Victory had 104 cannons in three rows, one row on each gun deck. Tap again to open or close them.',fn:'ports'},
  {id:'stern',r:[262,580,110,210],n:'Stern',ph:'stern.jpg',say:'This is the stern, the back of the ship. Those windows belong to the admiral\'s cabin. The fancy balconies are called galleries.'},
  {id:'bow',r:[1560,620,190,170],n:'Bow',ph:'bow.jpg',say:'This is the bow, the front of the ship. Up front is a carved figurehead with the king\'s coat of arms and two little carved angels. The anchor hangs here too. It was as heavy as an elephant!'},
  {id:'copper',r:[460,945,1100,130],n:'Copper bottom',ph:null,view:[420,700,1240,240],say:'Under the water the bottom is covered with thin copper sheets. Copper keeps worms and seaweed off the wood, so the ship stays strong and fast.'},
  {id:'rudder',r:[340,890,100,210],n:'Rudder',ph:null,view:[240,560,360,360],say:'This big flat board is the rudder. When sailors turn the steering wheel, ropes move the rudder and the ship turns.'},
  {id:'flag',r:[90,455,170,100],n:'Flag',ph:null,view:[60,40,320,200],say:'This flag is the White Ensign, the flag of Britain\'s Royal Navy. Ships flew flags so everyone knew whose ship it was.'}
 ],
 in:[
  {id:'qd',r:[262,585,640,70],n:'Quarterdeck',ph:'victory.jpg',say:'The quarterdeck, at the top. The captain and officers stood here to give orders. Sailors steered the ship with the big wooden wheel. In a storm it took four sailors to hold it!'},
  {id:'cabin',r:[262,655,275,80],n:'Admiral\'s cabin',ph:'cabin.jpg',say:'Admiral Nelson\'s cabin, at the back of the ship. It has big windows and a floor painted like a checkerboard. He ate dinner and made battle plans here.'},
  {id:'ud',r:[540,655,880,80],n:'Upper gun deck',ph:'gundeck3.jpg',say:'The upper gun deck has the smallest cannons. Before a battle, sailors took down the cabin walls so the gun crews had room to work.'},
  {id:'md',r:[300,735,1100,80],n:'Middle gun deck',ph:'gundeck2.jpg',say:'The middle gun deck has medium cannons. Officers ate their meals in a room at the back called the wardroom.'},
  {id:'galley',r:[1400,735,170,80],n:'Galley',ph:'stove.jpg',say:'The galley, the ship\'s kitchen! One giant iron stove cooked food for more than 800 sailors. Its pots were as big as a bathtub.'},
  {id:'ld',r:[330,815,1290,80],n:'Lower gun deck',ph:'hammocks2.jpg',say:'The lower gun deck has the biggest cannons. Each one weighs as much as a car! At night, hundreds of sailors slept here in hammocks, squeezed in close like sardines.'},
  {id:'orlop',r:[380,895,1240,75],n:'Orlop deck',ph:null,view:[360,640,900,170],say:'The orlop deck is below the water, so there are no windows. Sailors kept ropes and sails here, and the giant anchor ropes. The ship\'s doctor worked down here by lantern light.'},
  {id:'hold',r:[440,970,900,125],n:'Hold',ph:'barrels.jpg',say:'The hold is the very bottom. It was full of barrels of water and food for months at sea. Heavy stones on the bottom, called ballast, keep the ship from tipping over.'},
  {id:'magazine',r:[1350,970,210,110],n:'Magazine',ph:null,view:[1300,740,300,170],say:'The magazine is where the gunpowder was kept, deep below the water where it was safe. No fire allowed! The lantern shines through a glass window, and sailors wore soft shoes so there were no sparks.'}
 ]};
const GZ={s:1,tx:0,ty:0,W0:0,H0:0,cut:false,cur:null,seen:new Set()};
const gStage=$('#gStage'),gPan=$('#gPan');
gPan.innerHTML=shipScene();
const gSvg=$('svg',gPan);
function gDots(){const h=$('#mwHot');const list=G_SPOTS[GZ.cut?'in':'out'];
  h.innerHTML=list.map(sp=>{const [x,y,w,hh]=sp.r;const cx=sp.dot?sp.dot[0]:x+w/2,cy=sp.dot?sp.dot[1]:y+hh/2;return `<g class="hs${GZ.seen.has(sp.id)?' seen':''}" data-h="${sp.id}"><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="transparent"/><g class="hs-dot" transform="translate(${cx},${cy})"><g class="hs-k"><circle r="54" class="hs-ring"/><circle r="36" class="hs-core"/><path d="M-15 0h30M0 -15v30" class="hs-plus"/></g></g></g>`}).join('')}
// ----- pan & zoom -----
function gFit(){const W=gStage.clientWidth,H=gStage.clientHeight;if(!W||!H)return;const r=2040/1200;let w=W,h=W/r;if(h>H){h=H;w=H*r}GZ.W0=w;GZ.H0=h;gPan.style.width=w+'px';gPan.style.height=h+'px';gReset(false)}
function gApply(anim){gPan.style.transition=anim?'transform .55s cubic-bezier(.3,.9,.4,1)':'none';gPan.style.transform=`translate(${GZ.tx}px,${GZ.ty}px) scale(${GZ.s})`;gPan.style.setProperty('--k',(1/Math.pow(GZ.s,.7)).toFixed(3))}
function gClamp(){const W=gStage.clientWidth,H=gStage.clientHeight,w=GZ.W0*GZ.s,h=GZ.H0*GZ.s;
  GZ.tx=w<=W?(W-w)/2:clamp(GZ.tx,W-w-40,40);GZ.ty=h<=H?(H-h)/2:clamp(GZ.ty,H-h-40,40)}
function gReset(anim=true){GZ.s=1;GZ.tx=0;GZ.ty=0;gClamp();gApply(anim)}
function gZoomAt(ns,cx,cy,anim){ns=clamp(ns,1,5);const k=ns/GZ.s;GZ.tx=cx-(cx-GZ.tx)*k;GZ.ty=cy-(cy-GZ.ty)*k;GZ.s=ns;gClamp();gApply(anim)}
function gZoomTo(r){const W=gStage.clientWidth,H=gStage.clientHeight;const card=$('#gCard').classList.contains('open');
  const portrait=W<H*1.05;const availW=portrait?W:W-(card?Math.min(380,W*.42):0),availH=portrait?H*(card?.5:1):H;
  const u=GZ.W0/2040;const [x,y,w,h]=r;let s=clamp(Math.min(availW/(w*u*1.25),availH/(h*u*1.4)),1,3.2);
  GZ.s=s;GZ.tx=availW/2-(x+w/2)*u*s;GZ.ty=availH/2-(y+h/2)*u*s;gClamp();gApply(true)}
const ptrs=new Map();let pinch=null,panSt=null,moved=false;
gStage.addEventListener('pointerdown',e=>{gStage.setPointerCapture&&gStage.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:GZ.s,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,tx:GZ.tx,ty:GZ.ty};panSt=null}
  else if(ptrs.size===1){panSt={x:e.clientX,y:e.clientY,tx:GZ.tx,ty:GZ.ty}}});
gStage.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const R=gStage.getBoundingClientRect();
  if(pinch&&ptrs.size>=2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const ns=clamp(pinch.s*d/pinch.d,1,5);const mx=(a.x+b.x)/2-R.left,my=(a.y+b.y)/2-R.top;const k=ns/pinch.s;
    GZ.s=ns;GZ.tx=mx-(pinch.mx-R.left-pinch.tx)*k;GZ.ty=my-(pinch.my-R.top-pinch.ty)*k;gClamp();gApply(false);moved=true}
  else if(panSt){const dx=e.clientX-panSt.x,dy=e.clientY-panSt.y;if(Math.hypot(dx,dy)>8)moved=true;if(moved){GZ.tx=panSt.tx+dx;GZ.ty=panSt.ty+dy;gClamp();gApply(false)}}});
const gUp=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(ptrs.size===1){const p=[...ptrs.values()][0];panSt={x:p.x,y:p.y,tx:GZ.tx,ty:GZ.ty}}else if(!ptrs.size)panSt=null};
gStage.addEventListener('pointerup',gUp);gStage.addEventListener('pointercancel',gUp);
gStage.addEventListener('wheel',e=>{e.preventDefault();const R=gStage.getBoundingClientRect();gZoomAt(GZ.s*(e.deltaY<0?1.15:.87),e.clientX-R.left,e.clientY-R.top,false)},{passive:false});
onTap(gStage,e=>{if(moved)return;const el=document.elementFromPoint(e.clientX,e.clientY);const hs=el&&el.closest&&el.closest('[data-h]');if(hs)gOpen(hs.dataset.h)});
onTap($('#zIn'),()=>{SFX.tap();gZoomAt(GZ.s*1.5,gStage.clientWidth/2,gStage.clientHeight/2,true)});
onTap($('#zOut'),()=>{SFX.tap();gZoomAt(GZ.s/1.5,gStage.clientWidth/2,gStage.clientHeight/2,true)});
onTap($('#zFit'),()=>{SFX.tap();gCloseCard();gReset(true)});
// ----- cutaway -----
function gSetCut(on,anim=true){GZ.cut=on;gStage.classList.toggle('cut',on);$('#cutBtn').classList.toggle('on',on);const r=$('#cutRect');
  const from=+r.getAttribute('x')||0,to=on?2100:0;const t0=performance.now(),D=anim?900:0;r.setAttribute('x',0);
  // exterior is drawn where the clip rect is NOT; we wipe it from left to right
  (function step(t){const k=D?clamp((t-t0)/D,0,1):1;const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const w=from+(to-from)*e;r.setAttribute('x',w);r.setAttribute('width',2100);if(k<1)requestAnimationFrame(step)})(t0);
  gDots();gCloseCard()}
// the clip rect shows the exterior to the right of x; start fully visible
$('#cutRect').setAttribute('x',0);$('#cutRect').setAttribute('width',2100);
onTap($('#cutBtn'),()=>{SFX.whoosh();SFX.creak();gSetCut(!GZ.cut);if(GZ.cut)setTimeout(()=>speak('Now we can see inside! Tap a deck to learn about it.',$('#helpBtn')),700)});
// ----- info card -----
function gList(){return G_SPOTS[GZ.cut?'in':'out']}
function gOpen(id){const sp=gList().find(s=>s.id===id);if(!sp)return;SFX.tap();GZ.cur=id;GZ.seen.add(id);
  const c=$('#gCard');$('#gcName').textContent=sp.n;
  $('#gcPhoto').innerHTML=sp.ph?`<img src="assets/${sp.ph}" alt="">`:`<svg viewBox="${sp.view.join(' ')}" class="gc-zoom"><use href="#${GZ.cut?'mwInteriorWrap':'mwExterior'}"/>${GZ.cut?'':'<use href="#mwRig"/>'}</svg>`;
  const L=gList();$('#gcDots').innerHTML=L.map(s=>`<i class="${s.id===id?'on':''}${GZ.seen.has(s.id)?' seen':''}"></i>`).join('');
  c.classList.add('open');gDots();$$('#mwHot .hs').forEach(h=>h.classList.toggle('cur',h.dataset.h===id));
  gZoomTo(sp.r);speak(sp.say,$('#gcSay'));
  if(sp.fn==='ports')gPorts();
  if(id==='galley'||id==='qd')SFX.bellStrike&&0;
  const n=GZ.seen.size;if(n===G_SPOTS.out.length+G_SPOTS.in.length&&!GZ.done){GZ.done=true;setTimeout(()=>{confetti(80);SFX.huzzah()},1200)}}
function gCloseCard(){$('#gCard').classList.remove('open');GZ.cur=null;$$('#mwHot .hs').forEach(h=>h.classList.remove('cur'))}
onTap($('#gCardX'),()=>{stopSpeak();gCloseCard();gReset(true)});
onTap($('#gcSay'),()=>{const sp=gList().find(s=>s.id===GZ.cur);if(sp)speak(sp.say,$('#gcSay'))});
function gStep(d){const L=gList();let i=L.findIndex(s=>s.id===GZ.cur);i=(i+d+L.length)%L.length;gOpen(L[i].id)}
onTap($('#gcPrev'),()=>gStep(-1));onTap($('#gcNext'),()=>gStep(1));
let portsOpen=false;function gPorts(){portsOpen=!portsOpen;const ps=$$('#mwExterior .port');ps.forEach((p,i)=>setTimeout(()=>p.classList.toggle('open',portsOpen),i*25));SFX.lid();setTimeout(()=>SFX.rumble(1.4),400)}
// ----- How big? -----
const SZ={busy:false};
const szShip=$('#szShip');
(function(){let s=shipRig()+shipExterior().replace(' clip-path="url(#cutClip)"','');s=`<defs>${shipDefs()}</defs>`+s;s=s.replace(/id="([^"]+)"/g,'id="$1_z"').replace(/url\(#([^)]+)\)/g,'url(#$1_z)');
  szShip.innerHTML=`<svg viewBox="180 -200 1880 1320" class="sz-svg"><path d="M180 ${SA.WL}H2060" stroke="#7fb0cf" stroke-width="3" stroke-dasharray="10 8"/>${s}<g id="szItems"></g><g id="szMeasure"></g></svg>`})();
const SZ_BTNS=[
 {id:'bus',ico:'<svg viewBox="0 0 120 40"><use href="#i-bus"/></svg>'},
 {id:'kid',ico:'<svg viewBox="0 0 20 60" class="tall"><use href="#i-kid"/></svg>'},
 {id:'crew',ico:'<svg viewBox="0 0 20 24"><use href="#i-sailor"/></svg>'},
 {id:'guns',ico:'<svg viewBox="0 0 48 48" style="color:#2b2b2b"><use href="#i-cannon"/></svg>'},
 {id:'trees',ico:'<svg viewBox="0 0 20 24"><use href="#i-tree"/></svg>'},
 {id:'vs',ico:'<span class="vs-ico"><img src="assets/victory.jpg" alt=""><img src="assets/constitution.jpg" alt=""></span>'}];
$('#szBtns').innerHTML=SZ_BTNS.map(b=>`<button class="sz-btn" data-z="${b.id}">${b.ico}</button>`).join('');
$$('.sz-btn').forEach(b=>onTap(b,()=>szShow(b.dataset.z)));
let szTimers=[];function szClear(){szTimers.forEach(clearTimeout);szTimers=[];cancelAnimationFrame(SZ.raf);$('#szItems').innerHTML=''}
function later(f,ms){szTimers.push(setTimeout(f,ms))}
function countUp(el,to,ms,suffix=''){const t0=performance.now();(function f(t){const k=clamp((t-t0)/ms,0,1);el.textContent=Math.round(to*k).toLocaleString('en-US')+suffix;if(k<1)SZ.raf=requestAnimationFrame(f)})(t0)}
const ICON_IMG={};function iconImg(k){if(ICON_IMG[k])return ICON_IMG[k];const src={
  crew:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 24"><circle cx="10" cy="6" r="5" fill="#f0c49a"/><path d="M4.5 4.5c2-4 9-4 11 0z" fill="#1f2c3d"/><path d="M3 23c0-7 3-11 7-11s7 4 7 11z" fill="#fff"/><path d="M3.5 19h13M4.3 16h11.4" stroke="#2a5fa3" stroke-width="1.6"/></svg>',
  trees:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 24"><rect x="8.5" y="15" width="3" height="8" fill="#6b4423"/><circle cx="10" cy="10" r="8" fill="#3f8f3a"/><circle cx="7" cy="8" r="3" fill="#5fb056"/></svg>',
  guns:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="#2b2b2b"><path d="M6 20l30-7c3-.7 5 1 5 3.5v3c0 2.5-2 4.2-5 3.5L6 28c-2 0-3-2-3-4s1-4 3-4z"/><circle cx="4" cy="24" r="3"/><path d="M10 27h22l3 9H8z" fill="#6b4423"/><circle cx="14" cy="38" r="5" fill="#3b2412"/><circle cx="30" cy="38" r="5" fill="#3b2412"/></svg>'}[k];
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);ICON_IMG[k]=im;return im}
['crew','trees','guns'].forEach(iconImg);
function szMode(m){$('#szStage').dataset.m=m}
function szShow(id){szClear();SFX.tap();$$('.sz-btn').forEach(b=>b.classList.toggle('on',b.dataset.z===id));const num=$('#szNum');num.textContent='';num.className='sz-num';
  const items=$('#szItems');items.innerHTML='';$('#szMeasure').innerHTML='';
  if(id==='bus'||id==='kid'){szMode('ship');
    $('#szMeasure').innerHTML=`<path class="measure" d="M262 935V965M2010 935V965M262 950H2010" stroke="#fff" stroke-width="5"/>`;
    if(id==='bus'){const L=307,n=6;for(let i=0;i<n;i++){later(()=>{const x=262+i*L;const part=i===5;items.insertAdjacentHTML('beforeend',`<g class="sz-in${part?' part':''}" style="--d:${i}"><use href="#i-bus" x="${x+6}" y="980" width="${L-12}" height="${(L-12)/3}" ${part?'opacity=".45"':''}/></g>`);SFX.engine&&SFX.chug(2);num.textContent=part?'5\u00be':i+1},i*650+200)}
      later(()=>{num.classList.add('big');speak('HMS Victory is almost 6 school buses long, from the back of the ship to the tip of the front pole!',$('#helpBtn'))},6*650+200)}
    else{const L=29.5,n=59;$('#szMeasure').insertAdjacentHTML('beforeend','');for(let i=0;i<n;i++)later(()=>{const x=262+i*L;items.insertAdjacentHTML('beforeend',`<use class="sz-pop" href="#i-kid" x="0" y="0" width="20" height="60" transform="translate(${x+L},${975}) rotate(90) scale(.49)"/>`);if(i%4===0)SFX.bubble();num.textContent=i+1},i*55+200);
      later(()=>{num.classList.add('big');SFX.chime();speak('About 60 kids like you, lying down head to toe, would fit along the ship! And the tallest mast is more than 50 of you tall.',$('#helpBtn'))},n*55+400)}}
  else if(id==='vs'){szMode('vs');const c=$('#szCompare');
    const row=(ico,v1,v2,max)=>`<div class="vs-row"><span class="vs-ico2">${ico}</span><div class="vs-bars"><b style="--w:${v1/max*100}%"><em>${v1}</em></b><b class="us" style="--w:${v2/max*100}%"><em>${v2}</em></b></div></div>`;
    c.innerHTML=`<div class="vs-ships"><figure><img src="assets/victory.jpg" alt=""><figcaption>Victory</figcaption></figure><figure class="us"><img src="assets/constitution.jpg" alt=""><figcaption>Constitution</figcaption></figure></div>`+
      row('<svg viewBox="0 0 48 48"><use href="#i-cannon"/></svg>',104,44,104)+row('<svg viewBox="0 0 20 24"><use href="#i-sailor"/></svg>',820,450,820)+row('<svg viewBox="0 0 48 48"><use href="#i-ruler"/></svg>','3','1',3);
    requestAnimationFrame(()=>c.classList.add('go'));
    speak('HMS Victory is British. USS Constitution is an American frigate from 1797. She was smaller and faster, with 44 cannons, about 450 sailors, and one main gun deck. Her oak sides were so tough, cannonballs bounced off, so people called her Old Ironsides. She still floats in Boston today!',$('#helpBtn'))}
  else{szMode('grid');const N={crew:820,guns:104,trees:6000}[id];const cv=$('#szCanvas');const R=cv.getBoundingClientRect();const dpr=Math.min(2,devicePixelRatio||1);cv.width=R.width*dpr;cv.height=R.height*dpr;const x=cv.getContext('2d');x.scale(dpr,dpr);x.clearRect(0,0,R.width,R.height);
    const W=R.width,H=R.height-70;const asp=id==='guns'?1:.85;let cell=Math.sqrt(W*H/N);let cols=Math.max(1,Math.floor(W/cell));let rows=Math.ceil(N/cols);while(rows*cell>H){cell*=.97;cols=Math.floor(W/cell);rows=Math.ceil(N/cols)}
    const ox=(W-cols*cell)/2,oy=70;const im=iconImg(id);const dur=id==='trees'?3200:id==='crew'?2600:1800;const t0=performance.now();let drawn=0;
    (function f(t){const k=clamp((t-t0)/dur,0,1);const upto=Math.round(N*(1-Math.pow(1-k,2)));for(;drawn<upto;drawn++){const c=drawn%cols,r=Math.floor(drawn/cols);x.drawImage(im,ox+c*cell+cell*.06,oy+r*cell+cell*.06,cell*.88,cell*.88*(id==='guns'?1:1.2))}
      num.textContent=drawn.toLocaleString('en-US');if(drawn%Math.max(1,Math.round(N/40))===0)SFX.bubble();if(k<1)SZ.raf=requestAnimationFrame(f);else{num.classList.add('big');SFX.chime()}})(t0);
    speak({crew:'About 820 sailors lived on this one ship! That is more people than at most schools. They all worked, ate and slept on board.',guns:'104 cannons! They sat in three rows, on three gun decks, on both sides of the ship.',trees:'About 6,000 trees were cut down to build Victory, mostly giant oak trees. That is a whole forest!'}[id],$('#helpBtn'))}}
function gSetMode(m){$$('#gMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#v-giant').dataset.m=m;szClear();if(m==='size'){gCloseCard();setTimeout(()=>szShow('bus'),250)}else stopSpeak()}
$$('#gMode button').forEach(b=>onTap(b,()=>{SFX.tap();gSetMode(b.dataset.m)}));
const gRO=new ResizeObserver(()=>{if(CUR==='giant')gFit()});gRO.observe(gStage);
registerView('giant',{t:'Meet the Giant',ico:'i-ship',help:()=>$('#v-giant').dataset.m==='size'?'How big was she? Tap a picture to compare: school buses, kids like you, sailors, cannons, trees, and an American ship.':(GZ.cut?'We are looking inside! Tap a glowing dot to learn about each deck. Pinch or use plus and minus to zoom.':'This is HMS Victory, a giant warship called a man-of-war. She was built in 1765 out of wood. Tap the glowing dots to learn. Tap the cutaway button to look inside!'),
  enter(){gSetMode('ship');requestAnimationFrame(gFit);gDots()},leave(){szClear();gCloseCard()}});
window.GIANT={GZ,gOpen,gSetCut,szShow,gSetMode};
