'use strict';
let MODE='play',STAGE=0,STARS=0,STAMPS=[],PHOTOS=[],FOOD=6,raf=0;
const HOME='Maple the beaver here. Pack the canoe, steer the Saint Lawrence, meet Cartier and Champlain, trade furs, snap animal photos, and snowshoe when winter freezes the river.';
const FACTS=[
  {q:'Where is Canada?',a:['North of the United States','South of France','In the Swiss Alps'],ok:0},
  {q:'Who explored the Saint Lawrence in 1534?',a:['Jacques Cartier','Gustave Eiffel','William Tell'],ok:0},
  {q:'Who founded Quebec in 1608?',a:['Samuel de Champlain','Jacques Cartier','A beaver'],ok:0},
  {q:'Which animal slaps its tail and builds a lodge?',a:['A beaver','A cow','A loon'],ok:0},
  {q:'What happens to the river in winter?',a:['It can freeze, so travelers use snowshoes','It turns into sand','It flows uphill'],ok:0}
];
const STAGES=['Pack','River run','Trading post','Winter trail','Remember'];
function pace(){return MODE==='easy'?{spd:.7}:MODE==='challenge'?{spd:1.3}:{spd:1}}
function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
onTap($('#homeSpeak'),()=>speak(HOME,$('#homeSpeak')));
onTap($('#startBtn'),()=>{SFX.tap();begin()});
onTap($('#helpBtn'),()=>speak(LAST||HOME,$('#helpBtn')));
function hud(){$('#hudStage').textContent=(STAGES[STAGE]||'River')+' · food '+FOOD;$('#hudStars').textContent='Stars '+STARS}
function say(text){const p=$('#cardText');if(p)p.textContent=text;speak(text)}
function guide(text){const g=$('#guideLine');if(g)g.textContent=text}
function shell(bg,line){
  cancelAnimationFrame(raf);
  const stage=$('#stage');
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(${bg})"></div>
    <div class="guide"><div class="face" aria-hidden="true">🦫</div><div class="bubble" id="guideLine">Maple</div></div>
    <div class="card"><p id="cardText">${line}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak($('#cardText').textContent,$('#cardSpeak')));
  hud();return stage;
}
function award(stamp){STARS++;if(stamp&&!STAMPS.includes(stamp))STAMPS.push(stamp);SFX.cheer();confetti(32);hud()}
function begin(){STAGE=0;STARS=0;STAMPS=[];PHOTOS=[];FOOD=MODE==='easy'?8:MODE==='challenge'?5:6;go('play');startAmbient('river');run()}
function next(){STAGE++;if(STAGE>=STAGES.length)finish();else run()}
function run(){if(STAGE===0)pack();else if(STAGE===1)river();else if(STAGE===2)trade();else if(STAGE===3)winter();else quiz()}

function pack(){
  const stage=shell('img/hero.webp','Drag the paddle, blanket, water, and map into the canoe. Canada is north of the United States. A birchbark canoe is light and strong.');
  const items=['Paddle','Blanket','Water','Map'];
  const tray=document.createElement('div');tray.className='tray';stage.appendChild(tray);
  const boat=document.createElement('div');boat.className='slot lit';boat.style.left='30%';boat.style.top='38%';boat.style.width='40%';boat.style.height='22%';stage.appendChild(boat);
  let packed=0;
  items.forEach((name,i)=>{
    const b=document.createElement('button');b.className='primary';b.textContent=name;b.style.touchAction='none';
    let drag=false,sx=0,sy=0;
    b.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;b.setPointerCapture(e.pointerId)});
    b.addEventListener('pointermove',e=>{if(!drag)return;b.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px)`});
    b.addEventListener('pointerup',e=>{
      drag=false;const r=boat.getBoundingClientRect();
      if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom){
        packed++;b.disabled=true;b.style.opacity=.4;SFX.snap();
        say(name+' is packed. A birchbark canoe is light and strong.');
        if(packed===items.length){award('Packed');setTimeout(next,700)}
      }else{b.style.transform='none';SFX.oops();guide('Drop it in the canoe, not the river.')}
    });
    tray.appendChild(b);
  });
  say('Drag the paddle, blanket, water, and map into the canoe. Canada is north of the United States. A birchbark canoe is light and strong.');
  window.RiverGame={skip(){award('Packed');next()}};
}

function river(){
  const stage=shell('img/wildlife.webp','Paddle left and right. Dodge rocks and logs. Snap a beaver, a moose, and a loon. Meet Cartier, then Champlain at Quebec.');
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const tray=document.createElement('div');tray.className='tray';
  tray.innerHTML='<button class="pad" id="leftBtn">Left</button><button class="pad" id="snapBtn">Snap</button><button class="pad" id="rightBtn">Right</button><button class="pad" id="portBtn">Portage</button>';
  stage.appendChild(tray);
  const ctx=canvas.getContext('2d');
  let w=0,h=0,x=.5,hold=0,dist=0,season=0;
  const seasons=['Spring','Summer','Autumn'];
  const hazards=[], critters=[
    {name:'Beaver',at:.18,got:false},{name:'Moose',at:.42,got:false},{name:'Loon',at:.66,got:false}
  ];
  let metCart=false, metChamp=false, stolen=false;
  const end=MODE==='easy'?1.6:MODE==='challenge'?3.1:2.4;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  $('#leftBtn').addEventListener('pointerdown',()=>hold=-1);
  $('#rightBtn').addEventListener('pointerdown',()=>hold=1);
  window.addEventListener('pointerup',()=>hold=0);
  canvas.addEventListener('pointermove',e=>{if(e.buttons){const r=canvas.getBoundingClientRect();x=clamp((e.clientX-r.left)/r.width,.14,.86)}});
  onTap($('#snapBtn'),()=>{
    const near=critters.find(c=>!c.got&&Math.abs(dist-c.at)<.06);
    if(!near){SFX.oops();guide('No animal in the picture yet. Paddle closer.');return}
    near.got=true;PHOTOS.push(near.name);SFX.chime();
    say(near.name==='Beaver'?'A beaver builds a lodge and slaps its tail.':near.name==='Moose'?'A moose is the largest deer, with wide antlers.':'A loon is a diving bird with a haunting call.');
  });
  onTap($('#portBtn'),()=>{
    guide('Portage! You waddle the canoe around the rapids.');
    SFX.whoosh();dist+=.04;FOOD=Math.max(0,FOOD-1);hud();
    say('A portage means carrying the canoe around rough water.');
  });
  say('Paddle left and right. Dodge rocks and logs. Snap a beaver, a moose, and a loon. Meet Cartier, then Champlain at Quebec.');
  function loop(){
    dist+=0.00016*pace().spd;
    x=clamp(x+hold*0.012,.14,.86);
    season=dist<.4?0:dist<.85?1:2;
    if(Math.random()<(MODE==='challenge'?.03:.016))hazards.push({x:rnd(.2,.8),y:-.05,kind:Math.random()<.5?'rock':'log'});
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle=season===0?'rgba(70,120,160,.28)':season===1?'rgba(40,110,90,.25)':'rgba(160,70,40,.22)';
    ctx.fillRect(w*.12,0,w*.76,h);
    for(let i=hazards.length-1;i>=0;i--){
      const hz=hazards[i];hz.y+=0.008*pace().spd;
      ctx.fillStyle=hz.kind==='rock'?'#6d6a66':'#7a5230';
      ctx.beginPath();ctx.ellipse(hz.x*w,hz.y*h,18,12,0,0,7);ctx.fill();
      if(hz.y>.72&&hz.y<.86&&Math.abs(hz.x-x)<.08){
        FOOD=Math.max(0,FOOD-1);hazards.splice(i,1);SFX.splash();guide('Splash! You bumped a '+hz.kind+'.');hud();
      }else if(hz.y>1.1)hazards.splice(i,1);
    }
    critters.forEach(c=>{
      if(c.got)return;
      const y=h*(0.25+((c.at-dist+1)%1)*0.5);
      ctx.font='28px serif';ctx.fillText(c.name==='Beaver'?'🦫':c.name==='Moose'?'🫎':'🐦',w*(c.name==='Moose'?.72:.22),y);
    });
    if(!stolen&&dist>.3){stolen=true;guide('A beaver stole a spare paddle and looks very proud.');SFX.bonk()}
    if(!metCart&&dist>.5){metCart=true;say('Jacques Cartier explored the Saint Lawrence in 1534 and 1535. He heard the word kanata, meaning village.');}
    if(!metChamp&&dist>1.05){metChamp=true;say('In 1608 Samuel de Champlain founded Quebec on a high cape above the Saint Lawrence.');}
    ctx.fillStyle='#f3e2c4';ctx.beginPath();ctx.ellipse(x*w,h*.8,36,14,0,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='bold 16px Nunito';ctx.fillText(seasons[season]+'  '+Math.min(99,Math.round(dist/end*100))+'%',16,28);
    if(FOOD<=0){FOOD=2;dist=Math.max(0,dist-.08);say('You ran low on food and drifted back to a quiet shore. Pack a snack and paddle on.')}
    const photos=critters.every(c=>c.got);
    if(dist>=end&&metCart&&metChamp&&(MODE==='easy'||photos)){award('River');setTimeout(next,700);return}
    if(dist>=end&&!photos&&MODE!=='easy'){dist=end-.12;guide('Snap the last animal before the trading post.')}
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.RiverGame={skip(){award('River');next()}};
}

function trade(){
  const stage=shell('img/quebec.webp','Trading post. Voyageurs paddled this river to trade. Count the furs and choose the fair bundle.');
  const want=MODE==='easy'?3:MODE==='challenge'?8:5;
  const box=document.createElement('div');box.className='choices';
  [want-1,want,want+2].forEach(n=>{
    const b=document.createElement('button');b.className='choice';b.textContent=n+' furs';
    onTap(b,()=>{
      if(n===want){b.classList.add('good');award('Trade');say('Yes. '+want+' furs is the fair trade. Voyageurs later paddled the Saint Lawrence to trade.');setTimeout(next,800)}
      else{b.classList.add('bad');SFX.oops();say('Count again. The trader asked for '+want+' furs.')}
    });
    box.appendChild(b);
  });
  stage.appendChild(box);
  say('Trading post. Voyageurs paddled this river to trade. Count the furs and choose the fair bundle. The trader wants '+want+' furs.');
  window.RiverGame={skip(){award('Trade');next()}};
}

function winter(){
  const stage=shell('img/seasons.webp','Winter freezes the river. Tap the snowshoe prints in time and follow the trail. Maple leaves turned red in autumn, and now snow covers the shore.');
  const canvas=document.createElement('canvas');canvas.className='game';stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  let w=0,h=0,step=0,mark=0;
  const need=MODE==='easy'?8:MODE==='challenge'?16:12;
  function size(){const r=stage.getBoundingClientRect();w=canvas.width=r.width;h=canvas.height=r.height}
  size();
  canvas.addEventListener('pointerdown',()=>{
    const beat=Math.abs((mark%1)-0.5);
    if(beat<(MODE==='easy'?.28:.16)){step++;SFX.tap();if(step>=need){award('Winter');say('You crossed the frozen river on snowshoes. In winter the Saint Lawrence grows quiet.');setTimeout(next,700)}}
    else{SFX.oops();guide('Too soon or too late. Wait for the glowing print.')}
  });
  say('Winter freezes the river. Tap the snowshoe prints in time and follow the trail. Maple leaves turned red in autumn, and now snow covers the shore.');
  function loop(){
    mark+=0.012*pace().spd;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='rgba(230,240,250,.35)';ctx.fillRect(0,0,w,h);
    const glow=Math.abs((mark%1)-0.5)<.16;
    ctx.fillStyle=glow?'#e0b15a':'#fff';
    ctx.beginPath();ctx.ellipse(w*.5,h*.55,40,22,0,0,7);ctx.fill();
    ctx.fillStyle='#1f2430';ctx.font='bold 18px Nunito';ctx.fillText('Prints '+step+' / '+need,16,28);
    raf=requestAnimationFrame(loop);
  }
  raf=requestAnimationFrame(loop);
  window.RiverGame={skip(){award('Winter');next()}};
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
  window.RiverGame={skip(){finish(FACTS.length)}};
}
function finish(score){
  cancelAnimationFrame(raf);stopAmbient();
  $('#stage').innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div>
    <div class="end"><h2>River trip complete</h2><p>Stars ${STARS}. Photos: ${PHOTOS.join(', ')||'none'}. Challenge ${score||0} of ${FACTS.length}.</p>
    <div class="stamps">${STAMPS.map(s=>'<b>'+s+'</b>').join('')}</div>
    <button class="primary" id="againBtn">Paddle again</button></div>`;
  onTap($('#againBtn'),()=>begin());
  speak('You remembered Canada, the explorers, and the river.');
  SFX.cheer();confetti();
}
window.RiverGame={skip(){}};
