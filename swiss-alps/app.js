'use strict';
let MODE='play',STAGE=0,STARS=0,STAMPS=[],raf=0;
const HOME='Glockli the goat here. Climb the goat path, echo the alphorn, find cows by their bells, aim at an apple on a post, and join the cantons of 1291. The William Tell story is a legend.';
const FACTS=[
  {q:'Where is Switzerland?',a:['In the Alps in Europe','On the Saint Lawrence River','In Paris'],ok:0},
  {q:'What are the Alps?',a:['High mountains','A kind of canoe','A rose window'],ok:0},
  {q:'What is a chalet?',a:['A wooden mountain house','An iron tower','A birchbark boat'],ok:0},
  {q:'When did the forest cantons join together?',a:['1291','1889','1608'],ok:0},
  {q:'William Tell is...',a:['A legend','The builder of the Eiffel Tower','A Canadian explorer'],ok:0}
];
const STAGES=['Goat path','Alphorn echo','Cow bells','Apple shot','1291 oath','Remember'];
function pace(){return MODE==='easy'?{spd:.72}:MODE==='challenge'?{spd:1.28}:{spd:1}}
function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
onTap($('#homeSpeak'),()=>speak(HOME,$('#homeSpeak')));
onTap($('#startBtn'),()=>{SFX.tap();begin()});
onTap($('#helpBtn'),()=>speak(LAST||HOME,$('#helpBtn')));
function hud(){$('#hudStage').textContent=STAGES[STAGE]||'Alps';$('#hudStars').textContent='Stars '+STARS}
function say(text){const p=$('#cardText');if(p)p.textContent=text;speak(text)}
function guide(text){const g=$('#guideLine');if(g)g.textContent=text}
function shell(bg,line){
  cancelAnimationFrame(raf);
  const stage=$('#stage');
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(${bg})"></div>
    <div class="guide"><div class="face" aria-hidden="true">🐐</div><div class="bubble" id="guideLine">Glockli</div></div>
    <div class="card"><p id="cardText">${line}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak($('#cardText').textContent,$('#cardSpeak')));
  hud();return stage;
}
function award(stamp){STARS++;if(stamp&&!STAMPS.includes(stamp))STAMPS.push(stamp);SFX.cheer();confetti(32);hud()}
function begin(){STAGE=0;STARS=0;STAMPS=[];go('play');startAmbient('wind');run()}
function next(){STAGE++;if(STAGE>=STAGES.length)finish();else run()}
function run(){if(STAGE===0)climb();else if(STAGE===1)echo();else if(STAGE===2)cows();else if(STAGE===3)tell();else if(STAGE===4)oath();else quiz()}
function alphorn(f){tone({f:f||146,dur:.7,type:'sawtooth',vol:.1,a:.05});setTimeout(()=>tone({f:f||146,dur:.8,type:'sawtooth',vol:.05,a:.08}),700)}

function climb(){
  const stage=shell('img/hero.webp','Climb the goat path. Tap a foothold when it glows. Switzerland is in the Alps, high mountains with green valleys. Wind can wobble you.');
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  let w=0,h=0,step=0,t=0,weather=0;
  const need=MODE==='easy'?10:MODE==='challenge'?22:16;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  canvas.addEventListener('pointerdown',e=>{
    const glow=Math.sin(t*2.2)>.35;
    if(!glow){SFX.oops();guide('The hold is icy. Wait for the glow.');return}
    step++;SFX.tap();
    if(step===4){weather=1;guide('A cow photobombed the path. Keep climbing!');say('Cows wear bells in the high meadows.')}
    if(step>=need){award('Climb');say('You reached the valley. The Alps are high mountains, often snowy on top.');setTimeout(next,700)}
  });
  say('Climb the goat path. Tap a foothold when it glows. Switzerland is in the Alps, high mountains with green valleys. Wind can wobble you.');
  function loop(){
    t+=0.016*pace().spd;
    ctx.clearRect(0,0,w,h);
    const glow=Math.sin(t*2.2)>.35;
    for(let i=0;i<5;i++){
      ctx.fillStyle=i===step%5&&glow?'#e0b15a':'#f4efe4';
      ctx.strokeStyle='#1c3328';ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(w*(.3+i*.1),h*(.7-i*.08),26,14,0,0,7);ctx.fill();ctx.stroke();
    }
    if(weather){ctx.font='36px serif';ctx.fillText('🐄',w*.7,h*.4)}
    ctx.fillStyle='#fff';ctx.font='bold 16px Nunito';ctx.fillText('Steps '+step+' / '+need,16,28);
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.AlpGame={skip(){award('Climb');next()}};
}

function echo(){
  const stage=shell('img/alphorn.webp','Listen to the alphorn, then tap the same calls back. An alphorn call echoes in the mountains. The song gets longer.');
  const notes=[{n:'Low',f:146},{n:'Mid',f:196},{n:'High',f:247}];
  let seq=[],input=[],round=0;
  const rounds=MODE==='easy'?3:MODE==='challenge'?6:5;
  const tray=document.createElement('div');tray.className='tray';
  notes.forEach(note=>{
    const b=document.createElement('button');b.className='pad';b.textContent=note.n;
    onTap(b,()=>{
      alphorn(note.f);input.push(note.n);
      const i=input.length-1;
      if(input[i]!==seq[i]){SFX.oops();guide('The echo got mixed up. Listen again.');input=[];playSeq();return}
      if(input.length===seq.length){
        round++;SFX.chime();
        if(round>=rounds){award('Echo');say('You echoed the alphorn. Its call comes back from the mountains.');setTimeout(next,700);return}
        input=[];nextRound();
      }
    });
    tray.appendChild(b);
  });
  stage.appendChild(tray);
  function nextRound(){seq.push(notes[Math.floor(Math.random()*notes.length)].n);input=[];playSeq();say('Listen, then tap the alphorn calls in order.')}
  function playSeq(){seq.forEach((name,i)=>setTimeout(()=>{const note=notes.find(n=>n.n===name);alphorn(note.f);guide('Hear '+name)},i*700))}
  nextRound();
  window.AlpGame={skip(){award('Echo');next()}};
}

function cows(){
  const stage=shell('img/chalet.webp','Find the cows by their bells. Tap the meadow that just rang. Then herd them to the chalet, a wooden mountain house.');
  let heard=0,target=0;
  const need=MODE==='easy'?3:MODE==='challenge'?6:4;
  const tray=document.createElement('div');tray.className='tray';
  ['Left meadow','Middle meadow','Right meadow'].forEach((name,i)=>{
    const b=document.createElement('button');b.className='pad';b.textContent=name;
    onTap(b,()=>{
      if(i===target){heard++;SFX.chime();tone({f:880,dur:.2,vol:.12});
        if(heard>=need){award('Cows');say('The cows are home. A chalet is a wooden house in the mountains.');setTimeout(next,700);return}
        ring();
      }else{SFX.oops();guide('That meadow is quiet. Listen for the bell.')}
    });
    tray.appendChild(b);
  });
  stage.appendChild(tray);
  function ring(){target=Math.floor(Math.random()*3);setTimeout(()=>{tone({f:740+target*80,dur:.25,vol:.16});guide('A bell rang. Find that meadow.')},400)}
  ring();
  say('Find the cows by their bells. Tap the meadow that just rang. Then herd them to the chalet, a wooden mountain house.');
  window.AlpGame={skip(){award('Cows');next()}};
}

function tell(){
  const stage=shell('img/tell.webp','This is a legend. Aim the crossbow at the apple on the post. The child stands safely beside it. Wind can push the arrow, and silly targets bounce it away.');
  const banner=document.createElement('div');banner.className='guide';banner.style.top='84px';banner.innerHTML='<div class="bubble">Legend, not proven history</div>';stage.appendChild(banner);
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  let w=0,h=0,aim=.5,wind=0,hits=0,shot=null;
  const need=MODE==='easy'?3:MODE==='challenge'?6:4;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();aim=clamp((e.clientX-r.left)/r.width,.15,.85)});
  canvas.addEventListener('pointerdown',e=>{
    const r=canvas.getBoundingClientRect();aim=clamp((e.clientX-r.left)/r.width,.15,.85);
    shot={x:.18,y:.72,vx:.018,vy:-.012};SFX.whoosh();
  });
  say('This is a legend. Aim the crossbow at the apple on the post. The child stands safely beside it. Wind can push the arrow, and silly targets bounce it away.');
  function loop(){
    wind=Math.sin(performance.now()/900)*(MODE==='challenge'?.004:.002);
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#c9844a';ctx.fillRect(w*.68,h*.42,10,h*.28);
    ctx.fillStyle='#d23';ctx.beginPath();ctx.arc(w*.70,h*.40,MODE==='easy'?22:16,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='28px serif';ctx.fillText('🧒',w*.78,h*.68);
    ctx.fillStyle='#f4efe4';ctx.fillRect(aim*w-8,h*.78,16,28);
    if(shot){
      shot.x+=shot.vx;shot.y+=shot.vy;shot.vy+=.0007;shot.x+=wind;
      ctx.fillStyle='#333';ctx.fillRect(shot.x*w,shot.y*h,16,4);
      if(Math.hypot(shot.x-.70,shot.y-.40)<(MODE==='easy'?.08:.05)){
        hits++;shot=null;SFX.chime();guide('The apple pops off the post. No one is hurt.');
        if(hits>=need){award('Tell');say('Tell hit the apple on the post. William Tell is a legend about courage and liberty.');setTimeout(next,800);return}
      }else if(shot.y>.9||shot.x>1){shot=null;SFX.bonk();guide('Boing! The arrow bounced off a hay bale. Try again.')}
    }
    ctx.fillStyle='#fff';ctx.font='bold 16px Nunito';ctx.fillText('Apples '+hits+' / '+need,16,28);
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.AlpGame={skip(){award('Tell');next()}};
}

function oath(){
  const stage=shell('img/cantons.webp','In 1291 the forest cantons joined for liberty. Tap them in order: Uri, then Schwyz, then Unterwalden.');
  const order=['Uri','Schwyz','Unterwalden'];
  let i=0;
  const box=document.createElement('div');box.className='choices';
  order.slice().sort(()=>Math.random()-.5).forEach(name=>{
    const b=document.createElement('button');b.className='choice';b.textContent=name;
    onTap(b,()=>{
      if(name!==order[i]){SFX.oops();say('Tap the cantons in order: Uri, then Schwyz, then Unterwalden.');return}
      b.classList.add('good');i++;SFX.tap();
      say(name==='Uri'?'Uri is one of the three forest cantons.':name==='Schwyz'?'Schwyz gave its name to Switzerland.':'Unterwalden joined Uri and Schwyz in 1291.');
      if(i===3){award('Oath');setTimeout(next,800)}
    });
    box.appendChild(b);
  });
  stage.appendChild(box);
  say('In 1291 the forest cantons joined for liberty. Tap them in order: Uri, then Schwyz, then Unterwalden.');
  window.AlpGame={skip(){award('Oath');next()}};
}

function quiz(){
  let i=0,score=0;const order=FACTS.map((_,n)=>n).sort(()=>Math.random()-.5);
  function show(){
    const item=FACTS[order[i]];
    const stage=shell('img/hero.webp',item.q);
    const box=document.createElement('div');box.className='choices';
    (MODE==='easy'?item.a.slice(0,2):item.a).forEach((text,idx)=>{
      const b=document.createElement('button');b.className='choice';b.textContent=text;
      onTap(b,()=>{
        if(idx===item.ok){b.classList.add('good');score++;SFX.chime();say('Yes. '+item.a[item.ok]);setTimeout(()=>{i++;if(i>=order.length)finish(score);else show()},700)}
        else{b.classList.add('bad');SFX.oops();say('Try another answer.')}
      });
      box.appendChild(b);
    });
    stage.appendChild(box);say(item.q);
  }
  show();
  window.AlpGame={skip(){finish(FACTS.length)}};
}
function finish(score){
  cancelAnimationFrame(raf);stopAmbient();
  $('#stage').innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div>
    <div class="end"><h2>Alpine adventure complete</h2><p>Stars ${STARS}. Challenge ${score||0} of ${FACTS.length}.</p>
    <div class="stamps">${STAMPS.map(s=>'<b>'+s+'</b>').join('')}</div>
    <button class="primary" id="againBtn">Climb again</button></div>`;
  onTap($('#againBtn'),()=>begin());
  speak('You remembered Switzerland, the Alps, and the legend of William Tell.');
  SFX.cheer();confetti();
}
window.AlpGame={skip(){}};
