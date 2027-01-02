'use strict';
let MODE='play';
let STAGE=0;
let STARS=0;
let STAMPS=[];
let GALLERY=[];
let raf=0;
const HOME='Pip the pigeon here. We will steer a boat on the Seine, balance the Eiffel Tower, catch hot rivets, paint a rose window, and hunt gargoyles. Easy is gentle. Challenge is speedy.';
const FACTS=[
  {q:'Where is Paris?',a:['The capital of France','A city in Canada','A Swiss village'],ok:0},
  {q:'Who finished the Eiffel Tower in 1889?',a:['Gustave Eiffel','Samuel de Champlain','William Tell'],ok:0},
  {q:'Why does the tower need a wide base?',a:['So it stays balanced','So it can float','So cows can climb it'],ok:0},
  {q:'What is Notre-Dame?',a:['A cathedral on the Seine','A birchbark canoe','An alphorn'],ok:0},
  {q:'What does a rose window use?',a:['Colored glass and radial symmetry','Iron rivets only','Maple leaves'],ok:0}
];
const STAGES=['Seine ride','Raise the tower','Hot rivets','Rose window','Gargoyle hunt','Remember'];

function pace(){return MODE==='easy'?{spd:.72,win:1.45,n:.7}:MODE==='challenge'?{spd:1.28,win:.78,n:1.25}:{spd:1,win:1,n:1}}
function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
onTap($('#homeSpeak'),()=>speak(HOME,$('#homeSpeak')));
onTap($('#startBtn'),()=>{SFX.tap();begin()});
onTap($('#helpBtn'),()=>speak(LAST||HOME,$('#helpBtn')));

function hud(){$('#hudStage').textContent=STAGES[STAGE]||'Paris';$('#hudStars').textContent='Stars '+STARS}
function say(text){const p=$('#cardText');if(p)p.textContent=text;speak(text)}
function shell(bg,line){
  cancelAnimationFrame(raf);
  const stage=$('#stage');
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(${bg})"></div>
    <div class="guide"><div class="face" aria-hidden="true">🐦</div><div class="bubble" id="guideLine">Pip</div></div>
    <div class="card"><p id="cardText">${line}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak($('#cardText').textContent,$('#cardSpeak')));
  hud();
  return stage;
}
function guide(text){const g=$('#guideLine');if(g)g.textContent=text}
function award(stamp){STARS++;if(stamp&&!STAMPS.includes(stamp))STAMPS.push(stamp);SFX.cheer();confetti(36);hud()}
function begin(){STAGE=0;STARS=0;STAMPS=[];GALLERY=[];go('play');startAmbient('river');runStage()}
function nextStage(){STAGE++;if(STAGE>=STAGES.length){finish();return}runStage()}
function runStage(){
  if(STAGE===0)seine();
  else if(STAGE===1)tower();
  else if(STAGE===2)rivets();
  else if(STAGE===3)rose();
  else if(STAGE===4)gargoyles();
  else quiz();
}

function seine(){
  const stage=shell('img/hero.webp','Steer the boat down the Seine. France is the big country in the middle of Europe. Paris is its capital. Dock at the Eiffel Tower, then Notre-Dame.');
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const tray=document.createElement('div');tray.className='tray';
  tray.innerHTML='<button class="pad" id="leftBtn">Left</button><button class="pad" id="rightBtn">Right</button>';
  stage.appendChild(tray);
  const ctx=canvas.getContext('2d');
  const marks=[
    {name:'Eiffel Tower',x:.32,need:'eiffel'},
    {name:'Notre-Dame',x:.68,need:'dame'}
  ];
  let w=0,h=0,boat=0.5,dist=0,found=new Set(),hold=0,pigeon=false;
  const goal=MODE==='easy'?1.1:MODE==='challenge'?2.2:1.7;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  const steer=d=>{hold=d};
  onTap($('#leftBtn'),()=>{});
  $('#leftBtn').addEventListener('pointerdown',()=>steer(-1));
  $('#rightBtn').addEventListener('pointerdown',()=>steer(1));
  window.addEventListener('pointerup',()=>hold=0);
  canvas.addEventListener('pointermove',e=>{if(e.buttons){const r=canvas.getBoundingClientRect();boat=clamp((e.clientX-r.left)/r.width,.12,.88)}});
  say('Steer the boat down the Seine. France is the big country in the middle of Europe. Paris is its capital. Dock at the Eiffel Tower, then Notre-Dame.');
  function loop(){
    dist+=0.00022*pace().spd;
    boat=clamp(boat+hold*0.012,.12,.88);
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='rgba(40,90,140,.35)';ctx.fillRect(w*.18,0,w*.64,h);
    marks.forEach(m=>{
      const y=h*(0.22+((m.x*3+dist*4)%1)*0.5);
      ctx.fillStyle=found.has(m.need)?'#2f7d4a':'#e0b15a';
      ctx.beginPath();ctx.arc(w*m.x,y,MODE==='easy'?28:20,0,7);ctx.fill();
      ctx.fillStyle='#1f2430';ctx.font='bold 14px Nunito';ctx.fillText(m.name,w*m.x-36,y-26);
      if(Math.abs(boat-m.x)<(MODE==='easy'?.16:.1)&&Math.abs((h*.78)-y)<36&&!found.has(m.need)){
        found.add(m.need);SFX.chime();
        say(m.need==='eiffel'?'The Eiffel Tower is made of iron lattice. Gustave Eiffel finished it in 1889.':'Notre-Dame is a cathedral on an island in the Seine. Building began in 1163.');
      }
    });
    if(!pigeon&&dist>goal*.45){pigeon=true;guide('A pigeon just landed on the boat. Keep steering!');SFX.whoosh()}
    ctx.fillStyle='#f4efe4';ctx.beginPath();ctx.ellipse(w*boat,h*.78,34,16,0,0,7);ctx.fill();
    ctx.fillStyle='#8a4b2f';ctx.fillRect(w*boat-4,h*.78-28,8,22);
    if(pigeon){ctx.font='28px serif';ctx.fillText('🐦',w*boat+18,h*.78-18)}
    if(found.size===2&&dist>goal){award('Seine');say('You found both landmarks. Paris is the capital of France.');setTimeout(nextStage,900);return}
    if(dist>goal+0.35){dist=goal*.2;guide('The current spun you around. Try the docks again.');SFX.splash()}
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.ParisGame={skip(){found.add('eiffel');found.add('dame');dist=goal+1}};
}

function tower(){
  const stage=shell('img/eiffel-build.webp','Drag each iron girder onto the glowing side. The left side must match the right. A wide base keeps the tower from wobbling.');
  startAmbient('wind');
  const tiers=MODE==='easy'?3:MODE==='challenge'?5:4;
  let placed=0,side='L';
  const board=document.createElement('div');board.className='tower-board';stage.appendChild(board);
  const yard=document.createElement('div');yard.className='tray';stage.appendChild(yard);
  function layout(){
    board.innerHTML='';
    for(let i=0;i<tiers;i++){
      const y=18+i*(62/tiers);
      const inset=28+i*3;
      ['L','R'].forEach(s=>{
        const slot=document.createElement('div');
        slot.className='slot';
        slot.dataset.i=String(i*2+(s==='R'?1:0));
        slot.style.top=y+'%';
        slot.style.width='16%';
        slot.style.height=(48/tiers)+'%';
        slot.style.left=s==='L'?inset+'%':'auto';
        slot.style.right=s==='R'?inset+'%':'auto';
        if(+slot.dataset.i<placed)slot.classList.add('filled');
        else if(+slot.dataset.i===placed)slot.classList.add('lit');
        board.appendChild(slot);
      });
    }
  }
  function spawn(){
    yard.innerHTML='';
    const g=document.createElement('button');
    g.className='girder';g.textContent=side==='L'?'Left girder':'Right girder';
    g.style.left='50%';g.style.bottom='150px';g.style.transform='translateX(-50%)';
    yard.appendChild(g);
    let ox=0,oy=0,drag=false;
    g.addEventListener('pointerdown',e=>{drag=true;ox=e.clientX;oy=e.clientY;g.setPointerCapture(e.pointerId)});
    g.addEventListener('pointermove',e=>{if(!drag)return;g.style.transform=`translate(${e.clientX-ox}px,${e.clientY-oy}px)`});
    g.addEventListener('pointerup',e=>{
      drag=false;
      const slot=board.querySelector('.slot.lit');
      if(!slot)return;
      const r=slot.getBoundingClientRect();
      const hit=e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-20&&e.clientY<r.bottom+20;
      const want=placed%2===0?'L':'R';
      if(hit&&side===want){
        placed++;SFX.snap();burst(e.clientX,e.clientY,'#e0b15a');
        side=placed%2===0?'L':'R';
        if(placed>=tiers*2){award('Tower');say('The Eiffel Tower stands. Gustave Eiffel finished it in 1889, and both sides match.');setTimeout(nextStage,900);return}
        say(placed%2===1?'Good. Now match the other side. Symmetry means both sides match.':'Wide and even. Keep building up.');
        layout();spawn();
      }else{
        board.classList.remove('wobble');void board.offsetWidth;board.classList.add('wobble');
        SFX.bonk();guide('Whoops, the tower wobbled! Put the matching girder on the glowing side.');
        say('The tower wobbles when one side is heavier. Match left, then right.');
        g.style.transform='translateX(-50%)';
      }
    });
  }
  layout();spawn();
  say('Drag each iron girder onto the glowing side. The left side must match the right. A wide base keeps the tower from wobbling.');
  window.ParisGame={skip(){placed=tiers*2;award('Tower');nextStage()}};
}

function rivets(){
  const stage=shell('img/eiffel.webp','Hot rivets! In 1889 workers tossed hot rivets up the tower. Tap the glowing rivet when it is over the bucket.');
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  let w=0,h=0,caught=0,miss=0,t=0;
  const need=MODE==='easy'?5:MODE==='challenge'?10:8;
  const waves=MODE==='easy'?2:MODE==='challenge'?5:4;
  let wave=1;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  let rivet={x:.5,y:1,hot:false};
  function spawn(){rivet={x:rnd(.25,.75),y:1.05,hot:false}}
  spawn();
  canvas.addEventListener('pointerdown',e=>{
    const r=canvas.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(rivet.hot&&Math.hypot(x-rivet.x,y-rivet.y)<(MODE==='easy'?.16:.1)){
      caught++;SFX.snap();burst(e.clientX,e.clientY,'#ffb347');spawn();
      if(caught>=need){
        if(wave>=waves){award('Rivets');say('You caught the hot rivets. Iron lattice and rivets held the Eiffel Tower together.');setTimeout(nextStage,800);return}
        wave++;caught=0;guide('Wave '+wave+'! The rivets fly faster.');say('Another wave of hot rivets. Catch them in the air.');
      }
    }else{miss++;SFX.oops();guide('The rivet bounced away. Funny, but try the next one.')}
  });
  say('Hot rivets! In 1889 workers tossed hot rivets up the tower. Tap the glowing rivet when it is over the bucket.');
  function loop(){
    t+=0.016;
    rivet.y-=0.006*pace().spd*(1+wave*.12);
    rivet.hot=rivet.y<0.62&&rivet.y>0.28;
    if(rivet.y<0.08){miss++;spawn()}
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='rgba(20,30,50,.25)';ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#6b5344';ctx.fillRect(w*.42,h*.78,w*.16,18);
    ctx.fillStyle=rivet.hot?'#ffb347':'#c9844a';
    ctx.beginPath();ctx.arc(rivet.x*w,rivet.y*h,MODE==='easy'?22:16,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='bold 16px Nunito';ctx.fillText('Caught '+caught+' / '+need+'   Wave '+wave+'/'+waves,16,28);
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.ParisGame={skip(){award('Rivets');nextStage()}};
}

function rose(){
  const stage=shell('img/rose.webp','Paint one petal. The rose window copies your color around the circle. That is radial symmetry.');
  const colors=['#2b5ea8','#b3263a','#d4a017','#2f7d4a','#6b3fa0'];
  let color=colors[0],made=0;
  const need=MODE==='easy'?2:MODE==='challenge'?4:3;
  const n=MODE==='easy'?6:8;
  const wrap=document.createElement('div');wrap.className='tower-board';stage.appendChild(wrap);
  const sw=document.createElement('div');sw.className='swatches';
  colors.forEach(c=>{const b=document.createElement('button');b.className='swatch';b.style.background=c;onTap(b,()=>{color=c;SFX.tap()});sw.appendChild(b)});
  stage.appendChild(sw);
  const save=document.createElement('button');save.className='primary';save.textContent='Save this window';save.style.position='absolute';save.style.right='12px';save.style.top='84px';save.style.zIndex='6';
  stage.appendChild(save);
  let fill=Array(n).fill(null);
  function draw(){
    wrap.innerHTML='';
    for(let i=0;i<n;i++){
      const ang=(i/n)*Math.PI*2-Math.PI/2;
      const p=document.createElement('button');
      p.className='petal';
      p.style.left=(50+Math.cos(ang)*32)+'%';
      p.style.top=(50+Math.sin(ang)*32)+'%';
      if(fill[i])p.style.background=fill[i];
      onTap(p,()=>{
        fill[i]=color;
        const opp=(i+n/2)%n;
        fill[opp]=color;
        SFX.glass();
        draw();
        guide('The opposite petal matched. Radial symmetry!');
      });
      wrap.appendChild(p);
    }
  }
  onTap(save,()=>{
    if(fill.some(v=>!v)){SFX.oops();say('Paint every petal pair before you save the window.');return}
    GALLERY.push(fill.slice());made++;SFX.chime();
    if(made>=need){award('Rose');say('Your rose windows are saved in this visit. Notre-Dame is full of colored light.');setTimeout(nextStage,800);return}
    fill=Array(n).fill(null);draw();
    say('Saved. Paint another rose window. Light shines through the colored glass.');
  });
  draw();
  say('Paint one petal. The rose window copies your color around the circle. That is radial symmetry.');
  window.ParisGame={skip(){award('Rose');nextStage()}};
}

function gargoyles(){
  const stage=shell('img/notredame.webp','Hunt the gargoyles on Notre-Dame. They are stone creatures on the cathedral. A pigeon may photobomb you.');
  const spots=MODE==='easy'
    ?[{x:22,y:28},{x:74,y:30},{x:48,y:58}]
    :[{x:18,y:24},{x:78,y:26},{x:30,y:48},{x:68,y:50},{x:50,y:18},{x:42,y:70}];
  let found=0;
  spots.forEach((sp,i)=>{
    const b=document.createElement('button');
    b.className='garg';b.style.left=sp.x+'%';b.style.top=sp.y+'%';b.setAttribute('aria-label','Gargoyle');
    onTap(b,()=>{
      if(b.classList.contains('found'))return;
      b.classList.add('found');b.textContent='🗿';found++;SFX.tap();
      if(found===2){guide('A pigeon landed on a gargoyle. Keep looking!');SFX.whoosh()}
      if(found>=spots.length){award('Gargoyles');say('You found the gargoyles. Notre-Dame is a cathedral on the Seine, begun in 1163.');setTimeout(nextStage,800)}
      else say('Gargoyle found. Notre-Dame still has more stone creatures to spot.');
    });
    stage.appendChild(b);
  });
  say('Hunt the gargoyles on Notre-Dame. They are stone creatures on the cathedral. A pigeon may photobomb you.');
  window.ParisGame={skip(){award('Gargoyles');nextStage()}};
}

function quiz(){
  let i=0,score=0;
  const order=FACTS.map((_,n)=>n).sort(()=>Math.random()-.5);
  function show(){
    const item=FACTS[order[i]];
    const stage=shell('img/hero.webp',item.q);
    const box=document.createElement('div');box.className='choices';
    const answers=MODE==='easy'?item.a.slice(0,2):item.a;
    answers.forEach((text,idx)=> {
      const b=document.createElement('button');b.className='choice';b.textContent=text;
      onTap(b,()=>{
        if(idx===item.ok){b.classList.add('good');score++;SFX.chime();say('Yes. '+item.a[item.ok]);setTimeout(()=>{i++;if(i>=order.length)finish(score);else show()},700)}
        else{b.classList.add('bad');SFX.oops();say('Try another answer. '+item.q)}
      });
      box.appendChild(b);
    });
    stage.appendChild(box);
    say(item.q);
  }
  show();
  window.ParisGame={skip(){finish(FACTS.length)}};
}

function finish(score){
  cancelAnimationFrame(raf);stopAmbient();
  const stage=$('#stage');
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div>
    <div class="end"><h2>Paris adventure complete</h2>
    <p>Stars ${STARS}. Challenge score ${score||0} of ${FACTS.length}.</p>
    <div class="stamps">${STAMPS.map(s=>'<b>'+s+'</b>').join('')}</div>
    <div class="gallery">${GALLERY.map(w=>'<i style="background:'+(w[0]||'#ccc')+'"></i>').join('')}</div>
    <button class="primary" id="againBtn">Play again</button></div>`;
  onTap($('#againBtn'),()=>begin());
  speak('You remembered Paris, the Eiffel Tower, and Notre-Dame.');
  SFX.cheer();confetti();
}
window.ParisGame={skip(){}};
