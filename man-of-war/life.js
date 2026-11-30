'use strict';
/* Life on Board: a day at sea in six little scenes */
const LS=$('#lifeStage');
const NS='http://www.w3.org/2000/svg';
const LIFE_ICONS={
 wake:'<svg viewBox="0 0 48 48"><path d="M4 12Q24 40 44 12" fill="#efe6cf" stroke="#8a7a55" stroke-width="2.5"/><circle cx="14" cy="18" r="5" fill="#efc39a"/><path d="M18 22Q28 30 38 18" stroke="#3a5d8c" stroke-width="6" fill="none" stroke-linecap="round"/><text x="34" y="10" font-size="11" font-weight="900" fill="#fff">z</text></svg>',
 scrub:'<svg viewBox="0 0 48 48"><rect x="4" y="30" width="40" height="12" rx="2" fill="#c89a62"/><path d="M4 36h40" stroke="#8a5d33" stroke-width="1.5"/><rect x="12" y="14" width="24" height="14" rx="3" fill="#bdb6a8" stroke="#6f6a60" stroke-width="2"/><circle cx="10" cy="26" r="2" fill="#fff"/><circle cx="40" cy="24" r="2.4" fill="#fff"/><circle cx="36" cy="12" r="1.6" fill="#fff"/></svg>',
 food:'<svg viewBox="0 0 48 48"><rect x="8" y="10" width="30" height="30" rx="4" fill="#d9b67a" stroke="#9a7440" stroke-width="2"/><g fill="#9a7440"><circle cx="16" cy="18" r="1.8"/><circle cx="24" cy="18" r="1.8"/><circle cx="32" cy="18" r="1.8"/><circle cx="16" cy="26" r="1.8"/><circle cx="24" cy="26" r="1.8"/><circle cx="32" cy="26" r="1.8"/><circle cx="16" cy="34" r="1.8"/><circle cx="24" cy="34" r="1.8"/><circle cx="32" cy="34" r="1.8"/></g><ellipse cx="38" cy="38" rx="7" ry="5" fill="#f4d03f"/></svg>',
 monkey:'<svg viewBox="0 0 48 48"><circle cx="20" cy="10" r="6" fill="#efc39a"/><rect x="13" y="17" width="14" height="16" rx="5" fill="#e8d6b0"/><rect x="14" y="32" width="5" height="12" rx="2" fill="#7a6a50"/><rect x="21" y="32" width="5" height="12" rx="2" fill="#7a6a50"/><rect x="25" y="20" width="18" height="14" rx="3" fill="#7a4e26" stroke="#3b2412" stroke-width="2"/></svg>',
 music:'<svg viewBox="0 0 48 48"><path d="M14 30c-6-2-6-10 0-12 2-5 8-5 10 0 6 2 6 10 0 12 0 6-10 6-10 0z" fill="#a0522d" stroke="#5a2d12" stroke-width="2"/><path d="M19 8v22" stroke="#2b1a0d" stroke-width="3"/><path d="M8 40L42 14" stroke="#e8d6b0" stroke-width="2.5"/><path d="M34 6l4 4M36 28c2-2 6-2 6 2s-4 4-6 2" stroke="#fff" stroke-width="2.5" fill="none"/></svg>',
 bell:'<svg viewBox="0 0 48 48"><path d="M24 6a3 3 0 013 3v2c7 2 10 8 10 15v6l4 5H7l4-5v-6c0-7 3-13 10-15V9a3 3 0 013-3z" fill="#d4a017" stroke="#8a6508" stroke-width="2"/><circle cx="24" cy="41" r="3.5" fill="#8a6508"/></svg>'};
const SCENES=[
 {id:'wake',ph:'hammocks.jpg',phSay:'These are real hammocks on HMS Victory. Each sailor had a space only 14 inches wide. That is about as wide as your shoulders!',help:'Good morning! The bosun blows his whistle. All hands, wake up! Tap each hammock to wake the sailors.'},
 {id:'scrub',ph:'gundeck2.jpg',phSay:'This is a real deck on HMS Victory. Look how clean the wood is!',help:'Every morning sailors scrubbed the deck with sand and a stone called a holystone. Rub the dirt away with your finger!'},
 {id:'food',ph:'biscuit.jpg',phSay:'This is a real ship\'s biscuit, over 100 years old! Biscuits were baked so hard and dry they lasted for months.',help:'Dinner time! Tap the food on the table to see what sailors ate.'},
 {id:'monkey',ph:'gundeck3.jpg',phSay:'This is a real gun deck on HMS Victory. The powder monkeys ran up and down ladders to bring gunpowder to the guns.',help:'You are the powder monkey! Ship\'s boys carried gunpowder from the magazine up to the guns. Drag the boy up the ladders to the cannon.'},
 {id:'music',ph:null,help:'After the work was done, sailors sang sea songs and danced the hornpipe. Tap the fiddler to play music. Tap the sailors to dance!'},
 {id:'bell',ph:'bell.jpg',phSay:'This is the real ship\'s bell of HMS Victory.',help:'Sailors had no watches. They used a sand glass and a bell! When the sand runs out, flip the glass and ring the bell. One more ring each time, up to eight bells.'}];
$('#lifeNav').innerHTML=SCENES.map((s,i)=>`<button class="ln-btn" data-s="${s.id}"><span class="ln-time" style="--t:${i/5}"></span>${LIFE_ICONS[s.id]}</button>`).join('');
let LIFE={cur:null,clean:null};
function photoBtn(sc){return sc.ph?`<button class="ph-btn" id="lifePh" aria-label="Real photo"><img src="assets/${sc.ph}" alt=""><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="#fff"/><circle cx="12" cy="13" r="3.5" fill="#333"/></svg></button>`:''}
function lifeGo(id){if(LIFE.clean){LIFE.clean();LIFE.clean=null}stopSpeak();const sc=SCENES.find(s=>s.id===id);LIFE.cur=id;$$('.ln-btn').forEach(b=>b.classList.toggle('on',b.dataset.s===id));
  LS.innerHTML='';LS.dataset.s=id;LIFE.clean=BUILD_SCENE[id](LS)||null;lifeFit();LS.insertAdjacentHTML('beforeend',photoBtn(sc)+`<div class="life-done" id="lifeDone"></div>`);
  if($('#lifePh'))onTap($('#lifePh'),()=>{openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="photo-card"><img src="assets/${sc.ph}" alt=""><button class="mini-speak big" id="phSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`,'photo');onTap($('#phSay'),()=>speak(sc.phSay,$('#phSay')));speak(sc.phSay,$('#phSay'))});
  setTimeout(()=>{if(LIFE.cur===id&&CUR==='life')speak(sc.help,$('#helpBtn'))},id==='wake'?1500:300)}
$$('.ln-btn').forEach(b=>onTap(b,()=>{SFX.tap();lifeGo(b.dataset.s)}));
function lifeFit(){const sv=$('.life-svg',LS);if(!sv)return;const a=LS.clientWidth/Math.max(1,LS.clientHeight);sv.setAttribute('preserveAspectRatio',a>1.25?'xMidYMid slice':'xMidYMid meet')}
new ResizeObserver(lifeFit).observe(LS);
function lifeDone(text){const d=$('#lifeDone');if(d){d.innerHTML='<svg><use href="#i-star"/></svg>';d.classList.add('show')}$(`.ln-btn[data-s="${LIFE.cur}"]`).classList.add('done');SFX.cheer();confetti(50);setTimeout(()=>speak(text,$('#helpBtn')),500)}
function deckBack(){let s='<rect width="1200" height="700" fill="#a77a4a"/>';for(let y=120;y<560;y+=26)s+=`<path d="M0 ${y}H1200" stroke="#7a5532" stroke-width="2" opacity=".5"/>`;
  for(let x=-40;x<1240;x+=200)s+=`<rect x="${x}" y="0" width="54" height="70" fill="#3b2614"/>`;s+='<rect width="1200" height="40" fill="#2e1d10"/><rect y="560" width="1200" height="140" fill="#8a5d33"/><rect y="560" width="1200" height="7" fill="#c08a52"/>';
  s+=`<rect x="120" y="200" width="80" height="64" fill="#f6e3b5" opacity=".35"/><rect x="980" y="200" width="80" height="64" fill="#f6e3b5" opacity=".35"/>`;return s}
const BUILD_SCENE={
 wake(el){
  const xs=[170,385,600,815,1030];let s=`<svg viewBox="0 0 1200 700" class="life-svg">${deckBack()}${gunEnd(300,560,34)}${gunEnd(900,560,34)}<g id="netting"><rect x="0" y="40" width="1200" height="40" fill="#5a3a1f"/><path d="M0 46H1200M0 74H1200" stroke="#c8b48a" stroke-width="2" stroke-dasharray="6 6"/></g>`;
  xs.forEach((x,i)=>{s+=`<g class="hm" data-i="${i}" style="--d:${i*.4}s"><path d="M${x-100} 70L${x-90} 170M${x+100} 70L${x+90} 170" stroke="#8a7a55" stroke-width="4"/><g class="hm-sling"><path d="M${x-98} 170Q${x} 360 ${x+98} 170Q${x} 270 ${x-98} 170Z" fill="#efe6cf" stroke="#9a8a62" stroke-width="4"/><circle cx="${x-58}" cy="222" r="24" fill="#efc39a"/><path d="M${x-80} 212q22 -24 44 0" fill="#6b3f1d"/><path d="M${x-62} 228q4 4 8 0" stroke="#5a3a1a" stroke-width="3" fill="none"/><path d="M${x-34} 250Q${x+16} 290 ${x+78} 196" stroke="#3a5d8c" stroke-width="30" fill="none" stroke-linecap="round"/><text class="zz" x="${x-40}" y="150" font-size="44" font-weight="900" fill="#fff">z</text></g><g class="hm-man" opacity="0">${man(x,560,'s',3)}</g><g class="hm-roll" opacity="0"><rect x="${x-60}" y="200" width="120" height="30" rx="15" fill="#efe6cf" stroke="#9a8a62" stroke-width="3"/><path d="M${x-30} 186v28M${x} 186v28M${x+30} 186v28" stroke="#6b5a3a" stroke-width="3"/></g><rect x="${x-105}" y="80" width="210" height="300" fill="transparent"/></g>`});
  s+='</svg>';el.innerHTML=s;let n=0;SFX.pipe();const sn=setInterval(()=>{if($('.hm:not(.up)',el))SFX.snore()},2600);
  $$('.hm',el).forEach(h=>onTap(h,()=>{if(h.classList.contains('up'))return;h.classList.add('up');SFX.boing();const x=xs[+h.dataset.i];
    $('.hm-sling',h).setAttribute('opacity',0);$('.hm-man',h).setAttribute('opacity',1);$('.hm-man',h).classList.add('jump');const r=$('.hm-roll',h);r.setAttribute('opacity',1);
    setTimeout(()=>{r.classList.add('fly');SFX.whoosh()},500);n++;if(n===5)setTimeout(()=>lifeDone('Everyone is up! The hammocks are rolled up tight and stored in nets along the top of the ship. During a battle they even helped protect the sailors.'),1200);else speak(['Wake up!','Up you get!','Rise and shine!','Morning, sailor!'][n-1],null)}));
  return ()=>clearInterval(sn)},
 scrub(el){
  el.innerHTML=`<canvas class="life-cv" id="scrubCv"></canvas><div class="holystone" id="holy"></div><button class="bucket-btn" id="bucket" aria-label="Splash water"><svg viewBox="0 0 48 48"><path d="M10 14h28l-4 30H14z" fill="#7a4e26" stroke="#3b2412" stroke-width="2.5"/><path d="M11 22h26M12 34h24" stroke="#333" stroke-width="2.5"/><path d="M10 14Q24 2 38 14" stroke="#555" stroke-width="2.5" fill="none"/><ellipse cx="24" cy="15" rx="13" ry="3" fill="#5dade2"/></svg></button><div class="prog" id="scrubProg"><i></i></div>`;
  const cv=$('#scrubCv',el);const x=cv.getContext('2d');let W,H,dirt,dx,done=false,wet=0;
  function size(){const R=el.getBoundingClientRect();const d=Math.min(2,devicePixelRatio||1);W=R.width;H=R.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
    dirt=document.createElement('canvas');dirt.width=W;dirt.height=H;dx=dirt.getContext('2d');
    for(let i=0;i<90;i++){const g=dx.createRadialGradient(0,0,0,0,0,1);const c=['92,64,36','70,52,30','110,80,45'][i%3];g.addColorStop(0,`rgba(${c},.85)`);g.addColorStop(1,`rgba(${c},0)`);dx.save();dx.translate(rnd(0,W),rnd(0,H));dx.scale(rnd(30,110),rnd(20,70));dx.fillStyle=g;dx.beginPath();dx.arc(0,0,1,0,7);dx.fill();dx.restore()}
    dx.fillStyle='rgba(60,40,20,.7)';for(let i=0;i<14;i++){const fx=rnd(40,W-40),fy=rnd(40,H-40);dx.beginPath();dx.ellipse(fx,fy,11,20,rnd(-.5,.5),0,7);dx.fill();dx.beginPath();dx.ellipse(fx+8,fy-28,7,7,0,0,7);dx.fill()}
    draw()}
  function draw(){x.clearRect(0,0,W,H);const pw=Math.max(70,H/6);for(let i=0;i*pw<H;i++){const y=i*pw;x.fillStyle=['#d3a96f','#c99d62','#d8b07a','#c69a5d'][i%4];x.fillRect(0,y,W,pw);x.fillStyle='rgba(60,35,15,.55)';x.fillRect(0,y,W,3);
      for(let k=0;k<W;k+=260){const o=(i%2)*130+k;x.fillRect(o,y,2,pw);x.beginPath();x.arc(o+16,y+pw/2-12,3,0,7);x.arc(o+16,y+pw/2+12,3,0,7);x.fill()}
      x.strokeStyle='rgba(120,80,40,.18)';x.lineWidth=1.5;for(let g=0;g<4;g++){x.beginPath();x.moveTo(0,y+pw*(g+1)/5);x.bezierCurveTo(W*.3,y+pw*(g+1)/5+6,W*.6,y+pw*(g+1)/5-6,W,y+pw*(g+1)/5);x.stroke()}}
    if(wet>0){x.fillStyle=`rgba(180,220,240,${.25*wet})`;x.fillRect(0,0,W,H)}
    x.drawImage(dirt,0,0,W,H)}
  size();const ro=new ResizeObserver(()=>{if(Math.abs(el.getBoundingClientRect().width-W)>4)size()});ro.observe(el);
  let last=0,lp=null;const holy=$('#holy',el);
  function rub(px,py){dx.save();dx.globalCompositeOperation='destination-out';dx.lineCap='round';dx.lineWidth=Math.max(72,Math.min(W,H)/6);dx.strokeStyle='rgba(0,0,0,.9)';dx.beginPath();if(lp)dx.moveTo(lp[0],lp[1]);else dx.moveTo(px,py);dx.lineTo(px+.1,py);dx.stroke();dx.restore();lp=[px,py];draw();const t=performance.now();if(t-last>120){last=t;SFX.scrub()}}
  let down=false;cv.addEventListener('pointerdown',e=>{down=true;lp=null;const R=cv.getBoundingClientRect();rub(e.clientX-R.left,e.clientY-R.top);holy.style.display='block'});
  cv.addEventListener('pointermove',e=>{const R=cv.getBoundingClientRect();holy.style.transform=`translate(${e.clientX-R.left}px,${e.clientY-R.top}px)`;if(down)rub(e.clientX-R.left,e.clientY-R.top)});
  const up=()=>{down=false;lp=null;holy.style.display='none'};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const chk=setInterval(()=>{if(done)return;const s=document.createElement('canvas');s.width=60;s.height=40;const sx=s.getContext('2d');sx.drawImage(dirt,0,0,60,40);const d=sx.getImageData(0,0,60,40).data;let a=0;for(let i=3;i<d.length;i+=4)a+=d[i];const frac=a/(255*2400);
    if(!LIFE.dirt0)LIFE.dirt0=frac;const p=clamp(1-frac/LIFE.dirt0,0,1);$('#scrubProg i',el).style.width=(p*100)+'%';if(p>.8){done=true;dx.clearRect(0,0,W,H);draw();lifeDone('Sparkling clean! Scrubbing every day kept the wooden deck strong and the ship healthy.')}},400);
  LIFE.dirt0=0;
  onTap($('#bucket',el),()=>{SFX.splash(.8);wet=1;draw();const f=setInterval(()=>{wet-=.05;draw();if(wet<=0){wet=0;clearInterval(f)}},80)});
  window.LIFE_SCRUB={rub,get W(){return W},get H(){return H}};
  return ()=>{clearInterval(chk);ro.disconnect()}},
 food(el){
  let s=`<svg viewBox="0 0 1200 700" class="life-svg">${deckBack()}${man(330,470,'s',3.4)}${man(870,470,'s',3.4,{flip:1})}${man(600,440,'s',3.1,{arm:-60})}
   <path d="M150 440H1050L1030 470H170Z" fill="#8a5a2b"/><rect x="150" y="430" width="900" height="16" rx="4" fill="#a8743f"/><path d="M180 446V120M1020 446V120" stroke="#6b5030" stroke-width="5" opacity=".6"/>
   <g class="food" data-f="biscuit"><rect x="250" y="330" width="150" height="104" rx="10" fill="#d9b67a" stroke="#9a7440" stroke-width="4"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${282+c*30}" cy="${356+r*28}" r="5" fill="#9a7440"/>`).join('')).join('')}<rect x="240" y="320" width="170" height="124" fill="transparent"/></g>
   <g class="food" data-f="soup"><path d="M470 360h170q0 74 -85 74t-85 -74z" fill="#f2f2ea" stroke="#9a9a90" stroke-width="4"/><ellipse cx="555" cy="360" rx="85" ry="16" fill="#9bb24a"/><path class="steam" d="M520 330q-12 -20 0 -40t0 -40M560 330q-12 -20 0 -40t0 -40M600 330q-12 -20 0 -40t0 -40" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/><rect x="460" y="270" width="190" height="170" fill="transparent"/></g>
   <g class="food" data-f="cheese"><path d="M690 432L800 432L800 372Z" fill="#f5c542" stroke="#b8901a" stroke-width="4"/><circle cx="770" cy="414" r="7" fill="#d9a21a"/><circle cx="785" cy="395" r="5" fill="#d9a21a"/><rect x="680" y="360" width="130" height="80" fill="transparent"/></g>
   <g class="food" data-f="lemon"><ellipse cx="890" cy="404" rx="46" ry="32" fill="#f7dc3a" stroke="#c9a80f" stroke-width="4"/><path d="M846 404l-10 -4M934 404l10 -4" stroke="#c9a80f" stroke-width="5" stroke-linecap="round"/><rect x="830" y="360" width="120" height="80" fill="transparent"/></g>
   <g id="bugs"></g></svg>`;el.innerHTML=s;
  const seen=new Set(),said={biscuit:'Ship\'s biscuit! Hard as a rock. Knock knock! Sometimes little bugs called weevils lived inside. Tap the bugs to flick them away!',soup:'Pea soup, nice and hot from the galley stove. Slurp!',cheese:'Cheese! Sailors also ate salt beef and salt pork, kept in barrels of salty water so they would last for months.',lemon:'Lemon juice! Sailors got lemon juice in their drinks every day. It kept them from getting a sickness called scurvy.'};
  let bugs=0,bugsGone=0;
  function check(){if(seen.size===4&&bugsGone>=bugs&&bugs>0&&!LIFE.foodDone){LIFE.foodDone=true;lifeDone('Yum! Sailors ate together at tables between the cannons, in groups of friends called a mess. That is where we get the word mess hall!')}}
  LIFE.foodDone=false;
  $$('.food',el).forEach(f=>onTap(f,()=>{const k=f.dataset.f;f.classList.remove('wig');void f.getBBox();f.classList.add('wig');
    if(k==='biscuit'){SFX.knock();if(!seen.has('biscuit')){const g=$('#bugs',el);for(let i=0;i<4;i++){bugs++;const b=document.createElementNS(NS,'g');b.setAttribute('class','bug');b.innerHTML=`<g class="bug-in" style="--bx:${rnd(-260,260)}px;--by:${rnd(-120,-10)}px;animation-delay:${i*.25}s"><ellipse rx="14" ry="9" fill="#5a3a1a"/><circle cx="13" cy="0" r="6" fill="#3a2410"/><path d="M-6 -8l-6 -8M2 -9l0 -9M-6 8l-6 8M2 9l0 9" stroke="#3a2410" stroke-width="3"/><circle cx="15" cy="-2" r="1.6" fill="#fff"/><rect x="-24" y="-24" width="48" height="48" fill="transparent"/></g>`;b.setAttribute('transform','translate(325,380)');g.appendChild(b);
        onTap(b,()=>{if(b.classList.contains('gone'))return;b.classList.add('gone');SFX.boing();bugsGone++;setTimeout(()=>b.remove(),700);check()})}}}
    else if(k==='soup')SFX.slurp();else if(k==='lemon')SFX.squeeze();else SFX.crunch();
    seen.add(k);speak(said[k],$('#helpBtn'));check()}));
  window.LIFE_FOOD={get bugs(){return bugs},get gone(){return bugsGone}};},
 monkey(el){
  const P=[[170,600],[470,600],[470,390],[800,390],[800,180],[1010,180]];
  let s=`<svg viewBox="0 0 1200 700" class="life-svg"><rect width="1200" height="700" fill="#3a2616"/>
   <rect x="0" y="40" width="1200" height="160" fill="#b88a58"/><rect x="0" y="250" width="1200" height="160" fill="#a07444"/><rect x="0" y="460" width="1200" height="160" fill="#7a5532"/>
   <rect x="40" y="470" width="330" height="140" fill="#b56a3e" stroke="#7a3e1c" stroke-width="6"/>${[0,1,2,3,4].map(i=>[0,1].map(j=>`<rect x="${60+i*58}" y="${500+j*46}" width="44" height="34" rx="6" fill="#d9c49c" stroke="#7a5a30" stroke-width="3"/>`).join('')).join('')}<circle cx="345" cy="500" r="40" fill="url(#mLamp)"/><rect x="333" y="485" width="24" height="30" fill="#ffe9a8" stroke="#555" stroke-width="3"/>
   <defs><radialGradient id="mLamp"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
   ${[200,410,620].map(y=>`<rect x="0" y="${y}" width="1200" height="50" fill="#5a3a1f"/><rect x="0" y="${y}" width="1200" height="8" fill="#c08a52"/>`).join('')}
   ${[[470,410,620],[800,200,410]].map(([x,a,b])=>`<g><path d="M${x-30} ${a-10}V${b}M${x+30} ${a-10}V${b}" stroke="#6b4423" stroke-width="9"/>${Array.from({length:7},(_,i)=>`<path d="M${x-30} ${a+12+i*((b-a)/7)}h60" stroke="#8a5d33" stroke-width="8"/>`).join('')}<rect x="${x-46}" y="${a-6}" width="92" height="12" fill="#2a1a0d"/></g>`).join('')}
   <path id="mPath" d="M${P.map(p=>p.join(' ')).join('L')}" stroke="#ffd34d" stroke-width="10" stroke-dasharray="2 22" stroke-linecap="round" fill="none" opacity=".8"/>
   <g transform="translate(1060,200)">${gunEnd(0,0,30)}</g>${man(1130,200,'s',2.6,{flip:1,arm:-90})}${man(960,200,'s',2.6,{arm:-50})}
   <g id="mBoy"><circle r="70" fill="rgba(255,211,77,.18)" stroke="#ffd34d" stroke-width="4" class="mb-ring"/><g transform="translate(0,${0})">${man(0,62,'b',2.4)}<rect x="6" y="-14" width="44" height="30" rx="4" fill="#7a4e26" stroke="#3b2412" stroke-width="3"/></g></g>
   <g id="mTrips" transform="translate(40,90)"></g></svg>`;el.innerHTML=s;
  const segs=[];let L=0;for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);segs.push({a:P[i-1],b:P[i],l,s:L});L+=l}
  const at=d=>{d=clamp(d,0,L);for(const g of segs)if(d<=g.s+g.l){const t=(d-g.s)/g.l;return [g.a[0]+(g.b[0]-g.a[0])*t,g.a[1]+(g.b[1]-g.a[1])*t]}return P[P.length-1]};
  const proj=(x,y)=>{let best=0,bd=1e9;for(const g of segs){const vx=g.b[0]-g.a[0],vy=g.b[1]-g.a[1];let t=((x-g.a[0])*vx+(y-g.a[1])*vy)/(g.l*g.l);t=clamp(t,0,1);const px=g.a[0]+vx*t,py=g.a[1]+vy*t;const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=g.s+t*g.l}}return best};
  let pos=0,trips=0,busy=false;const boy=$('#mBoy',el),svg=$('svg',el);
  const place=()=>{const [x,y]=at(pos);boy.setAttribute('transform',`translate(${x},${y-60})`)};place();
  const trip=()=>{$('#mTrips',el).innerHTML=Array.from({length:3},(_,i)=>`<g transform="translate(${i*56},0)"><rect x="0" y="0" width="44" height="30" rx="4" fill="${i<trips?'#7a4e26':'none'}" stroke="#ffd34d" stroke-width="3" stroke-dasharray="${i<trips?0:5}"/></g>`).join('')};trip();
  let drag=false,lastStep=0;
  const toSvg=e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse())};
  svg.addEventListener('pointerdown',e=>{if(busy)return;const p=toSvg(e);const [bx,by]=at(pos);if(Math.hypot(p.x-bx,p.y-by+60)<130){drag=true;svg.setPointerCapture(e.pointerId)}});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const p=toSvg(e);const np=proj(p.x,p.y+40);if(np>pos+160)return;if(np>pos||np<pos){pos=Math.max(pos-40,np)}place();const t=performance.now();if(t-lastStep>180){lastStep=t;SFX.step()}
    if(pos>=L-8){drag=false;deliver()}});
  const up=()=>{drag=false};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  function deliver(){busy=true;trips++;trip();SFX.thud();setTimeout(()=>SFX.farBoom(),500);speak(trips<3?['Thank you, powder monkey! Go get more!','Well done! One more trip!'][trips-1]:'',null);
    if(trips>=3){setTimeout(()=>lifeDone('Great job, powder monkey! Ship\'s boys did this important job. Some of them were only about 12 years old. They carried the powder in closed boxes so no spark could reach it.'),900)}
    setTimeout(()=>{const t0=performance.now();(function f(t){const k=clamp((t-t0)/1200,0,1);pos=L*(1-k);place();if(k<1)requestAnimationFrame(f);else busy=false})(t0)},1300)}
  window.LIFE_MONKEY={get trips(){return trips},get pos(){return pos},L,at};},
 music(el){
  let s=`<svg viewBox="0 0 1200 700" class="life-svg"><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f78"/><stop offset=".55" stop-color="#e98a5b"/><stop offset="1" stop-color="#f6c87a"/></linearGradient></defs><rect width="1200" height="700" fill="url(#dusk)"/><circle cx="980" cy="360" r="60" fill="#ffd27a" opacity=".9"/>
   <path d="M0 420H1200" stroke="#7a5aa0" stroke-width="2"/><rect y="420" width="1200" height="40" fill="#5a6aa0" opacity=".6"/>
   <path d="M260 0V470M760 0V470" stroke="#2a1a10" stroke-width="22"/><path d="M60 80H460M560 70H960M90 230H430M590 220H930" stroke="#2a1a10" stroke-width="12"/><path d="M260 20L60 470M260 20L460 470M760 20L560 470M760 20L960 470" stroke="#2a1a10" stroke-width="3" opacity=".7"/>
   <rect y="470" width="1200" height="230" fill="#9a6a3a"/><rect y="470" width="1200" height="8" fill="#c99a62"/>${Array.from({length:8},(_,i)=>`<path d="M0 ${500+i*28}H1200" stroke="#7a5030" stroke-width="2"/>`).join('')}
   <path d="M0 470H1200" stroke="#3a2414" stroke-width="5"/><rect y="440" width="1200" height="30" fill="#5a3a1f"/>
   <g class="fiddler" id="fiddler"><rect x="120" y="560" width="120" height="70" rx="10" fill="#6b4423"/><ellipse cx="180" cy="560" rx="62" ry="14" fill="#8a5a2b"/>${man(180,560,'s',3.2)}<g class="fid"><path d="M198 440c-16 -4 -16 -26 0 -30 6 -12 22 -12 26 0 16 4 16 26 0 30 0 14 -26 14 -26 0z" fill="#a0522d" stroke="#5a2d12" stroke-width="3" transform="rotate(-30 210 430)"/><path class="bow" d="M150 470L290 400" stroke="#e8d6b0" stroke-width="4"/></g><rect x="100" y="380" width="170" height="260" fill="transparent"/></g>
   ${[380,560,740,920].map((x,i)=>`<g class="dancer" data-i="${i}" style="animation-delay:${i*.12}s">${man(x,640,i===2?'m':'s',3.4,{arm:-150+i*30})}<rect x="${x-60}" y="440" width="120" height="210" fill="transparent"/></g>`).join('')}
   <g class="drum" id="drum"><rect x="1030" y="560" width="110" height="80" rx="8" fill="#b3242a" stroke="#f1c40f" stroke-width="4"/><ellipse cx="1085" cy="560" rx="55" ry="14" fill="#efe2c2" stroke="#7a5a30" stroke-width="3"/><path d="M1030 580l110 50M1140 580l-110 50" stroke="#f1c40f" stroke-width="3"/><rect x="1020" y="530" width="130" height="120" fill="transparent"/></g>
   <g id="notes"></g></svg>`;el.innerHTML=s;let playing=0,danced=new Set(),ni=0;
  const notes=()=>{const g=$('#notes',el);for(let i=0;i<3;i++){const n=document.createElementNS(NS,'text');n.textContent='\u266A';n.setAttribute('x',230+i*30);n.setAttribute('y',400);n.setAttribute('font-size',44);n.setAttribute('fill','#fff');n.setAttribute('class','note');n.style.animationDelay=i*.3+'s';g.appendChild(n);setTimeout(()=>n.remove(),2400)}};
  onTap($('#fiddler',el),()=>{if(playing)return;const d=SFX.hornpipe();el.classList.add('playing');notes();ni=setInterval(notes,900);playing=setTimeout(()=>{el.classList.remove('playing');clearInterval(ni);playing=0;if(!LIFE.musicDone){LIFE.musicDone=true;lifeDone('What a party! Sailors loved music. A fiddle or a fife played while they danced, sang, and even while they worked, to keep everyone pulling together.')}},d*1000+300)});
  $$('.dancer',el).forEach(dn=>onTap(dn,()=>{dn.classList.remove('spin');void dn.getBBox();dn.classList.add('spin');SFX.boing();danced.add(dn.dataset.i)}));
  onTap($('#drum',el),()=>{SFX.drum();const d=$('#drum',el);d.classList.remove('hit');void d.getBBox();d.classList.add('hit')});
  LIFE.musicDone=false;return ()=>{clearInterval(ni);if(playing){clearTimeout(playing);playing=0}}},
 bell(el){
  const SKY=[['#7fb2d9','#f3e9d2','Morning'],['#5c9bd1','#cfe6f5','Afternoon'],['#3b3f78','#f6a86a','Evening'],['#0b1530','#27365e','Night']];
  let s=`<svg viewBox="0 0 1200 700" class="life-svg"><defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop id="bs1" offset="0" stop-color="${SKY[0][0]}"/><stop id="bs2" offset="1" stop-color="${SKY[0][1]}"/></linearGradient><linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#8a6508"/><stop offset=".35" stop-color="#f7d76a"/><stop offset=".6" stop-color="#d4a017"/><stop offset="1" stop-color="#7a5806"/></linearGradient></defs>
   <rect width="1200" height="700" fill="url(#bsky)"/><g id="stars" opacity="0">${Array.from({length:40},()=>`<circle cx="${rnd(0,1200)}" cy="${rnd(0,380)}" r="${rnd(1,3)}" fill="#fff"/>`).join('')}</g><circle id="sun" cx="200" cy="140" r="50" fill="#ffd27a"/>
   <rect y="470" width="1200" height="230" fill="#9a6a3a"/><rect y="470" width="1200" height="8" fill="#c99a62"/><rect y="400" width="1200" height="70" fill="#5a3a1f"/>
   <g id="belfry"><path d="M400 470V150M640 470V150" stroke="#6b4423" stroke-width="26"/><path d="M370 150H670" stroke="#5a3a1f" stroke-width="30"/><path d="M380 140Q520 80 660 140" stroke="#5a3a1f" stroke-width="16" fill="none"/>
    <g id="bellG" style="transform-origin:520px 168px"><rect x="510" y="160" width="20" height="24" fill="#5a3a1f"/><path d="M520 175c-60 0-86 52-86 110v40l-24 26h220l-24-26v-40c0-58-26-110-86-110z" fill="url(#brass)" stroke="#6a4c06" stroke-width="4"/><path d="M430 340h180" stroke="#6a4c06" stroke-width="5"/><text x="520" y="318" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="24" fill="#7a5806">VICTORY</text>
     <g id="clapper"><path d="M520 300V380" stroke="#555" stroke-width="6"/><circle cx="520" cy="384" r="14" fill="#444"/><path d="M520 398C510 430 540 440 530 470" stroke="#e8d6b0" stroke-width="6" fill="none"/></g><rect x="400" y="170" width="240" height="320" fill="transparent"/></g></g>
   <g id="glassG" transform="translate(900,330)"><g id="glassRot"><rect x="-70" y="-150" width="140" height="16" rx="4" fill="#6b4423"/><rect x="-70" y="134" width="140" height="16" rx="4" fill="#6b4423"/><path d="M-56 -134V134M56 -134V134" stroke="#6b4423" stroke-width="8"/>
     <path d="M-44 -134C-44 -40 -8 -20 -8 0S-44 40 -44 134H44C44 40 8 20 8 0S44 -40 44 -134Z" fill="rgba(220,240,255,.35)" stroke="#cfe3ee" stroke-width="4"/>
     <clipPath id="topC"><path d="M-44 -134C-44 -40 -8 -20 -8 0H8C8 -20 44 -40 44 -134Z"/></clipPath><clipPath id="botC"><path d="M-8 0C-8 20 -44 40 -44 134H44C44 40 8 20 8 0Z"/></clipPath>
     <rect id="sandTop" clip-path="url(#topC)" x="-50" y="-100" width="100" height="100" fill="#e6c27a"/><rect id="sandBot" clip-path="url(#botC)" x="-50" y="134" width="100" height="0" fill="#e6c27a"/><path id="stream" d="M0 0V130" stroke="#e6c27a" stroke-width="4"/></g><rect x="-90" y="-170" width="180" height="340" fill="transparent"/></g>
   <g id="bellDots" transform="translate(600,560)"></g><text id="watchName" x="600" y="660" text-anchor="middle" font-family="Fraunces,Georgia" font-weight="800" font-size="40" fill="#fff"></text></svg>`;
  el.innerHTML=s;const B={half:0,need:0,rung:0,sand:1,state:'run',watch:0};
  const dots=()=>{let h='';const n=Math.max(B.need,0);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*56+(i%2?-8:8)*0+Math.floor(i/2)*0;h+=`<circle cx="${(i-(n-1)/2)*60+(i%2?-6:6)}" cy="0" r="22" fill="${i<B.rung?'#ffd34d':'rgba(255,255,255,.15)'}" stroke="#fff" stroke-width="4"/>`}$('#bellDots',el).innerHTML=h};
  const sky=()=>{const k=SKY[B.watch%4];$('#bs1',el).setAttribute('stop-color',k[0]);$('#bs2',el).setAttribute('stop-color',k[1]);$('#stars',el).setAttribute('opacity',B.watch%4===3?1:0);$('#sun',el).setAttribute('cx',200+(B.watch%4)*260);$('#sun',el).setAttribute('fill',B.watch%4===3?'#f4f1de':'#ffd27a');$('#watchName',el).textContent=''};
  sky();
  const SAND_MS=8000;let t0=performance.now(),raf=0;
  (function loop(t){if(B.state==='run'){B.sand=clamp(1-(t-t0)/SAND_MS,0,1);if(B.sand<=0){B.state='flip';$('#glassG',el).classList.add('ready');SFX.chime();speak('The sand ran out! Flip the glass.',$('#helpBtn'))}}
    $('#sandTop',el).setAttribute('y',-100*B.sand);$('#sandTop',el).setAttribute('height',100*B.sand+2);$('#sandBot',el).setAttribute('height',134*(1-B.sand));$('#sandBot',el).setAttribute('y',134-134*(1-B.sand));$('#stream',el).setAttribute('opacity',B.state==='run'?1:0);raf=requestAnimationFrame(loop)})(t0);
  onTap($('#glassG',el),()=>{if(B.state!=='flip')return;B.state='ring';$('#glassG',el).classList.remove('ready');SFX.glassFlip();const g=$('#glassRot',el);g.classList.add('flip');setTimeout(()=>{g.style.transition='none';g.classList.remove('flip');B.sand=1;void g.getBBox();g.style.transition=''},620);
    B.half++;B.need=((B.half-1)%8)+1;B.rung=0;dots();$('#bellG',el).classList.add('ready');speak(`Half an hour went by. Now ring ${B.need===1?'one bell':B.need+' bells'}!`,$('#helpBtn'))});
  onTap($('#bellG',el),()=>{const bg=$('#bellG',el);bg.classList.remove('swing');void bg.getBBox();bg.classList.add('swing');SFX.bellStrike();
    if(B.state!=='ring')return;B.rung++;dots();
    if(B.rung>=B.need){B.state='run';bg.classList.remove('ready');t0=performance.now();
      if(B.need===8){B.watch++;setTimeout(()=>{sky();SFX.pipe();lifeDone('Eight bells! Four hours are done. That is one watch. Now the other half of the crew comes up to work, and the tired sailors go to sleep.')},700)}
      else setTimeout(()=>speak(`${B.need} bell${B.need>1?'s':''}! Good job. Wait for the sand again.`,$('#helpBtn')),600)}});
  dots();window.LIFE_BELL={B,flipNow(){t0=performance.now()-SAND_MS}};
  return ()=>cancelAnimationFrame(raf)}};
registerView('life',{t:'Life on Board',ico:'i-bell',help:()=>SCENES.find(s=>s.id===LIFE.cur)?.help||'',enter(){lifeGo(LIFE.cur||'wake')},leave(){if(LIFE.clean){LIFE.clean();LIFE.clean=null}LS.innerHTML='';LIFE.cur=LIFE.cur}});
window.LIFEAPI={lifeGo,LIFE};
