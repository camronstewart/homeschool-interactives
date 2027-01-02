'use strict';
let MODE='play';
let PATH='map';
let STEP=0;
const HOME_HELP='Welcome to Paris, the capital of France. We will find France on the map, raise the Eiffel Tower with iron lattice pieces, and fill Notre-Dame\'s rose window with colored glass. Easy tap is for little hands. Play is for builders. Symmetry challenge asks you to match both sides.';

const PATHS={
  map:[
    {bg:'img/map.webp',say:'This is a map of Europe. France is the big country in the middle, shaped a little like a hexagon. Tap France.',need:'france',
      spots:[{id:'france',label:'France',x:50,y:42}]},
    {bg:'img/hero.webp',say:'Paris is the capital city of France. Two famous landmarks stand there: the Eiffel Tower and Notre-Dame. Tap each one.',need:'both',
      spots:[{id:'eiffel',label:'Eiffel Tower',x:28,y:36},{id:'dame',label:'Notre-Dame',x:74,y:40}]},
    {bg:'img/eiffel-build.webp',portrait:'img/eiffel.webp',say:'Gustave Eiffel designed the Eiffel Tower. It was built for the Paris World\'s Fair in 1889. It is made of iron lattice, like a giant erector set. Tap the tower.',need:'tower',
      spots:[{id:'tower',label:'1889',x:50,y:38}]}
  ],
  tower:[
    {bg:'img/eiffel-build.webp',say:'Let\'s raise the Eiffel Tower from the wide base up to the spire. Tap each glowing iron lattice piece. The tower is symmetrical: the left side matches the right.',build:'tower'},
    {bg:'img/hero.webp',say:'The Eiffel Tower stands on the Champ de Mars in Paris. Many people thought it would be taken down, but it stayed and became a symbol of France. Tap the finished tower.',need:'doneTower',
      spots:[{id:'doneTower',label:'Eiffel Tower',x:28,y:40}]}
  ],
  glass:[
    {bg:'img/notredame.webp',say:'Notre-Dame is a great cathedral on an island in the Seine River. Building began in 1163. Assemble the facade: the two square towers, the rose window, and the doors. The left tower matches the right.',need:'facade',facade:true,
      spots:[{id:'leftTower',label:'Left tower',x:30,y:20},{id:'rightTower',label:'Right tower',x:70,y:20},{id:'rose',label:'Rose window',x:50,y:42},{id:'doors',label:'Doors',x:50,y:72}]},
    {bg:'img/notredame.webp',say:'A rose window is made of colored glass. Light shines through and paints the church with color. Tap each empty petal to set a glass piece. In challenge mode, the opposite petal must match.',build:'rose'}
  ],
  review:[
    {review:true,q:'Where is Paris?',a:['The capital of France','A city in Canada','A village in the Alps'],ok:0,say:'Where is Paris?'},
    {review:true,q:'Who designed the Eiffel Tower?',a:['Gustave Eiffel','Samuel de Champlain','William Tell'],ok:0,say:'Who designed the Eiffel Tower?'},
    {review:true,q:'When was the Eiffel Tower built?',a:['1889','1608','1291'],ok:0,say:'When was the Eiffel Tower built?'},
    {review:true,q:'What is Notre-Dame?',a:['A cathedral in Paris','A canoe','An alphorn'],ok:0,say:'What is Notre-Dame?'},
    {review:true,q:'What does symmetrical mean?',a:['Both sides match','Only one side is finished','The pieces are all different'],ok:0,say:'What does symmetrical mean?'},
    {review:true,q:'The Eiffel Tower is made of...',a:['Iron lattice','Birchbark','Stained glass only'],ok:0,say:'The Eiffel Tower is made of what?'}
  ]
};

function slotsForMode(){return MODE==='easy'?4:MODE==='play'?6:4}
let found=new Set();
let placed=0;
let roseFill=[];
let reviewI=0,reviewScore=0;

function currentList(){return PATHS[PATH]}
function scene(){return currentList()[STEP]}

function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();startPath(t.dataset.go)}));
onTap($('#homeSpeak'),()=>speak(HOME_HELP,$('#homeSpeak')));
onTap($('#helpBtn'),()=>{const s=scene();speak(s?(s.say||s.q):HOME_HELP,$('#helpBtn'))});
onTap($('#backBtn'),()=>{SFX.tap();if(STEP>0){STEP--;render()}else go('home')});
onTap($('#nextBtn'),()=>{SFX.tap();advance()});

function startPath(id){PATH=id;STEP=0;found=new Set();placed=0;roseFill=[];reviewI=0;reviewScore=0;go('play');render();speak(scene().say||scene().q,$('#helpBtn'))}
function advance(){
  const list=currentList();
  if(STEP<list.length-1){STEP++;found=new Set();placed=0;roseFill=[];render();speak(scene().say||scene().q,$('#helpBtn'))}
  else{SFX.cheer();confetti();toast('You finished this path!');go('home')}
}

function render(){
  const s=scene();
  $('#tbTitle').textContent=PATH==='map'?'Find France':PATH==='tower'?'Raise the Tower':PATH==='glass'?'Notre-Dame Glass':'Remember';
  const dots=$('#dots');dots.innerHTML=currentList().map((_,i)=>`<i class="${i===STEP?'on':''}"></i>`).join('');
  const stage=$('#stage');
  const oldSnap=$('.tray .snap-btn');
  if(oldSnap)oldSnap.remove();
  if(s.review){renderReview(stage,s);return}
  stage.classList.toggle('building',!!s.build);
  stage.innerHTML=`<div class="stage-bg${s.build==='tower'?' dim':''}" style="background-image:url(${s.bg})"></div>`+(s.portrait?`<img class="portrait" src="${s.portrait}" alt="Gustave Eiffel">`:'')+`<div class="hotspots" id="hots"></div><div class="card"><p>${s.say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak(s.say,$('#cardSpeak')));
  if(s.build==='tower')renderTower();
  else if(s.build==='rose')renderRose();
  else renderSpots(s);
}
function facadeSpots(s){
  const spots=s.spots||[];
  if(MODE==='easy')return spots.filter(sp=>sp.id!=='doors');
  return spots;
}
function placeNext(total){
  if(placed>=total)return;
  placed++;SFX.snap();
  if(placed>=total){SFX.cheer();speak('The Eiffel Tower is standing. Gustave Eiffel finished it in 1889.');setTimeout(advance,900)}
  else render();
}

function renderSpots(s){
  const box=$('#hots');
  const spots=s.facade?facadeSpots(s):(s.spots||[]);
  const stacked=spots.length>1 && window.innerWidth<=720;
  box.classList.toggle('many', stacked);
  spots.forEach(sp=>{
    const b=document.createElement('button');
    b.className='hot'+(found.has(sp.id)?' found':'');
    b.textContent=sp.label;
    onTap(b,()=>{
      if(s.facade&&MODE==='challenge'&&sp.id==='rightTower'&&!found.has('leftTower')){
        SFX.oops();speak('Start with the left tower, then match the right tower.');return;
      }
      SFX.tap();found.add(sp.id);b.classList.add('found');
      speak(sp.label+'. '+extraFact(sp.id));
      const need=s.need;
      let ok=found.has(need);
      if(need==='both')ok=found.has('eiffel')&&found.has('dame');
      if(need==='facade')ok=spots.every(x=>found.has(x.id));
      if(ok){SFX.chime();setTimeout(advance,700)}
    });
    box.appendChild(b);
    if(!stacked)placeOnImage(b,$('#stage'),box,s.bg,sp.x,sp.y);
  });
}
function extraFact(id){
  return {france:'France is in Europe.',eiffel:'The Eiffel Tower is made of iron.',dame:'Notre-Dame has a rose window.',tower:'Gustave Eiffel built it in 1889.',doneTower:'It is a symbol of Paris.',rose:'Colored glass lets light shine through.',leftTower:'The left tower matches the right.',rightTower:'Both towers are square and tall.',doors:'Three great doors open into the cathedral.'}[id]||'';
}

function tierBox(i,n){
  const top=90,bottom=388;
  const gap=(bottom-top)/Math.max(n,1);
  const y=top+i*gap;
  const t=n<=1?1:i/(n-1);
  const half=28+t*52;
  return {y,half,h:Math.max(28,gap-8)};
}
function renderTower(){
  const n=slotsForMode();
  const wrap=document.createElement('div');wrap.className='tower-wrap';
  const total=MODE==='challenge'?n*2:n;
  let svg='<svg class="tower" viewBox="0 0 280 420" role="img" aria-label="Eiffel Tower lattice">';
  svg+='<path d="M140 18 L152 78 L128 78 Z" fill="#6a4a32"/>';
  svg+='<path d="M128 78 L96 250 L52 392 L92 392 L118 268 L140 248 L162 268 L188 392 L228 392 L184 250 L152 78 Z" fill="rgba(74,52,36,.22)" stroke="#5a3d2a" stroke-width="4"/>';
  svg+='<path d="M112 268 Q140 312 168 268" fill="none" stroke="#5a3d2a" stroke-width="6"/>';
  for(let i=0;i<n;i++){
    const {y,half,h}=tierBox(i,n);
    const order=n-1-i;
    if(MODE==='challenge'){
      const li=order*2, ri=order*2+1;
      svg+=`<g class="slot${placed===li?' lit':''}${placed>li?' done':''}" data-i="${li}"><rect x="${140-half}" y="${y}" width="${half-6}" height="${h}" rx="6"/><path d="M${140-half+6} ${y+8} L${134} ${y+h-8} M${134} ${y+8} L${140-half+6} ${y+h-8}" /></g>`;
      svg+=`<g class="slot${placed===ri?' lit':''}${placed>ri?' done':''}" data-i="${ri}"><rect x="${146}" y="${y}" width="${half-6}" height="${h}" rx="6"/><path d="M${152} ${y+8} L${140+half-6} ${y+h-8} M${140+half-6} ${y+8} L${152} ${y+h-8}" /></g>`;
    }else{
      svg+=`<g class="slot${placed===order?' lit':''}${placed>order?' done':''}" data-i="${order}"><rect x="${140-half}" y="${y}" width="${half*2}" height="${h}" rx="6"/><path d="M${146-half} ${y+8} L${134+half} ${y+h-8} M${134+half} ${y+8} L${146-half} ${y+h-8}" /></g>`;
    }
  }
  svg+='</svg>';
  wrap.innerHTML=svg;
  $('#stage').appendChild(wrap);
  $$('.slot',wrap).forEach(el=>onTap(el,()=>{
    const i=+el.dataset.i;
    if(MODE==='easy'){placeNext(total);return}
    if(i!==placed){SFX.oops();speak(MODE==='challenge'?'Match the other side. Left, then right.':'Start at the wide base and snap the next glowing piece.');return}
    placeNext(total);
  }));
  if(MODE==='easy')onTap(wrap,()=>placeNext(total));
  const snap=document.createElement('button');
  snap.className='snap-btn';
  snap.textContent=MODE==='challenge'?'Snap the next side':'Snap iron piece';
  onTap(snap,()=>placeNext(total));
  const tray=$('.tray');
  const old=tray.querySelector('.snap-btn');
  if(old)old.remove();
  tray.insertBefore(snap,$('#nextBtn'));
}

function renderRose(){
  const n=MODE==='easy'?6:8;
  if(!roseFill.length)roseFill=Array(n).fill(null);
  const colors=['#2b5ea8','#b3263a','#d4a017','#2f7d4a','#6b3fa0','#d46a2a','#1f7a8c','#c94b7a'];
  const wrap=document.createElement('div');wrap.className='rose-wrap';
  const rose=document.createElement('div');rose.className='rose';
  for(let i=0;i<n;i++){
    const ang=(i/n)*Math.PI*2-Math.PI/2;
    const p=document.createElement('button');
    p.className='petal'+(roseFill[i]?'':' empty');
    p.style.left=(50+Math.cos(ang)*32)+'%';
    p.style.top=(50+Math.sin(ang)*32)+'%';
    p.setAttribute('aria-label',roseFill[i]?'Glass piece set':'Empty glass petal');
    if(roseFill[i])p.style.background=roseFill[i];
    onTap(p,()=>{
      if(roseFill[i])return;
      const pair=Math.min(i,(i+n/2)%n);
      const color=colors[pair%colors.length];
      if(MODE==='challenge'){
        const opp=(i+n/2)%n;
        const waiting=roseFill.findIndex((v,idx)=>v&&!roseFill[(idx+n/2)%n]);
        if(waiting>=0&&i!==(waiting+n/2)%n){SFX.oops();speak('Tap the matching petal across the circle.');return}
        roseFill[i]=roseFill[opp]||color;
        if(!roseFill[opp]){SFX.glass();speak('Now tap the matching petal across the circle.');render();return}
      }else roseFill[i]=color;
      SFX.glass();
      if(roseFill.every(Boolean)){SFX.cheer();speak('The rose window is complete. Notre-Dame is full of colored light.');setTimeout(advance,900)}
      else render();
    });
    rose.appendChild(p);
  }
  wrap.appendChild(rose);$('#stage').appendChild(wrap);
}

function renderReview(stage,s){
  const item=PATHS.review[reviewI];
  const choices=MODE==='easy'?item.a.slice(0,2):item.a;
  if(MODE==='easy'&&item.ok>1){/* keep first two; ok is 0 */}
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div><div class="review"><h2>${item.q}</h2><div class="choices">${choices.map((c,i)=>`<button class="choice" data-i="${i}">${c}</button>`).join('')}</div><div class="card"><p>${item.say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div></div>`;
  onTap($('#cardSpeak'),()=>speak(item.say,$('#cardSpeak')));
  $$('.choice',stage).forEach(b=>onTap(b,()=>{
    const i=+b.dataset.i;
    if(i===item.ok){b.classList.add('good');SFX.chime();reviewScore++;speak('Yes. '+item.a[item.ok]);setTimeout(()=>{reviewI++;if(reviewI>=PATHS.review.length){STEP=PATHS.review.length-1;SFX.cheer();confetti();speak('You remembered Paris, the Eiffel Tower, and Notre-Dame.');setTimeout(()=>go('home'),1400)}else render()},800)}
    else{b.classList.add('bad');SFX.oops();speak('Try another picture answer.')}
  }));
}

