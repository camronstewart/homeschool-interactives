'use strict';
let MODE='play';
let PATH='map';
let STEP=0;
const HOME_HELP='Welcome to Switzerland. We will find Switzerland in the Alps, visit a valley with cows and chalets, blow an alphorn and hear the echo, learn how the cantons joined in 1291, and hear the legend of William Tell.';

const PATHS={
  map:[
    {bg:'img/map.webp',say:'Switzerland is a small mountain country in the middle of Europe. The Alps are high, snowy mountains. Tap Switzerland.',need:'swiss',
      spots:[{id:'swiss',label:'Switzerland',x:50,y:48}]},
    {bg:'img/hero.webp',say:'The Alps have steep peaks, green valleys, and villages. Tap the snowy peaks, then the valley.',need:'both',
      spots:[{id:'peaks',label:'Alps',x:52,y:28},{id:'valley',label:'Valley',x:40,y:62}]}]
  ,
  valley:[
    {bg:'img/chalet.webp',say:'A chalet is a wooden mountain house. Cows wear bells so herders can find them. Tap the chalet and a cow.',need:'farm',
      spots:[{id:'chalet',label:'Chalet',x:22,y:32},{id:'cow',label:'Cow',x:64,y:52}]},
    {bg:'img/alphorn.webp',say:'An alphorn is a long wooden horn. Its call echoes from the mountains. Tap Blow the alphorn, then tap the echo.',horn:true},
    {bg:'img/cantons.webp',say:'In 1291 three forest cantons, Uri, Schwyz, and Unterwalden, joined together and promised to help one another. This was a beginning of Switzerland and a stand for liberty. Tap all three names.',need:'cantons',
      spots:[{id:'uri',label:'Uri',x:28,y:62},{id:'schwyz',label:'Schwyz',x:50,y:70},{id:'unter',label:'Unterwalden',x:72,y:62}]}]
  ,
  tell:[
    {bg:'img/tell.webp',legend:true,say:'This is a legend. William Tell would not bow to a harsh ruler, who ordered him to shoot an apple. In our gentle story the apple sits on a post, and the child stands safely beside it. Tap the apple.',need:'apple',
      spots:[{id:'apple',label:'Apple',x:68,y:52}]},
    {bg:'img/tell.webp',legend:true,say:'Tell hit the apple. The story says he loved liberty and would not be bullied. Remember: this is a legend, not a proven history page. Tap Tell to finish the story.',need:'tell',
      spots:[{id:'tell',label:'William Tell',x:50,y:52}]}]
  ,
  review:[
    {review:true,q:'Where is Switzerland?',a:['In the Alps in Europe','On the Saint Lawrence River','In Paris'],ok:0,say:'Where is Switzerland?'},
    {review:true,q:'What are the Alps?',a:['High mountains','A kind of canoe','A rose window'],ok:0,say:'What are the Alps?'},
    {review:true,q:'What is a chalet?',a:['A wooden mountain house','An iron tower','A birchbark boat'],ok:0,say:'What is a chalet?'},
    {review:true,q:'When did the forest cantons join together?',a:['1291','1889','1608'],ok:0,say:'When did the forest cantons join together?'},
    {review:true,q:'William Tell is...',a:['A legend','The builder of the Eiffel Tower','A Canadian explorer'],ok:0,say:'William Tell is a legend.'},
    {review:true,q:'An alphorn call...',a:['Echoes in the mountains','Builds a beaver lodge','Fills a rose window'],ok:0,say:'An alphorn call echoes in the mountains.'}
  ]
};

let found=new Set();
let horn=0;
let reviewI=0;
function currentList(){return PATHS[PATH]}
function scene(){return currentList()[STEP]}
function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();startPath(t.dataset.go)}));
onTap($('#homeSpeak'),()=>speak(HOME_HELP,$('#homeSpeak')));
onTap($('#helpBtn'),()=>{const s=scene();const card=$('.card p');speak(card?card.textContent:(s?(s.say||s.q):HOME_HELP),$('#helpBtn'))});
onTap($('#backBtn'),()=>{SFX.tap();if(STEP>0){STEP--;render()}else go('home')});
onTap($('#nextBtn'),()=>{SFX.tap();advance()});

function startPath(id){PATH=id;STEP=0;found=new Set();horn=0;reviewI=0;go('play');render();speak(scene().say||scene().q,$('#helpBtn'))}
function advance(){
  const list=currentList();
  if(STEP<list.length-1){STEP++;found=new Set();horn=0;render();speak(scene().say||scene().q,$('#helpBtn'))}
  else{SFX.cheer();confetti();toast('You finished this path!');go('home')}
}

function alphorn(){
  tone({f:146,dur:1.1,type:'sawtooth',vol:.12,a:.08});
  tone({t:.18,f:220,dur:1,type:'triangle',vol:.08});
  setTimeout(()=>{tone({f:146,dur:1.2,type:'sawtooth',vol:.06,a:.1});tone({t:.2,f:220,dur:1,type:'triangle',vol:.04})},900);
}

function render(){
  const s=scene();
  $('#tbTitle').textContent=PATH==='map'?'Find Switzerland':PATH==='valley'?'Alpine Valley':PATH==='tell'?'William Tell':'Remember';
  $('#dots').innerHTML=currentList().map((_,i)=>`<i class="${i===STEP?'on':''}"></i>`).join('');
  const stage=$('#stage');
  if(s.review){renderReview(stage);return}
  const say=s.need==='cantons'&&MODE==='challenge'?'In 1291 the forest cantons joined for liberty. Tap them in order: Uri, then Schwyz, then Unterwalden.':s.say;
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(${s.bg})"></div><div class="hotspots" id="hots"></div><div class="card">${s.legend?'<div class="legend-banner">Legend, not proven history</div>':''}<p>${say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak(say,$('#cardSpeak')));
  if(s.horn)renderHorn();
  else renderSpots(s);
}

function renderSpots(s){
  const box=$('#hots');
  const spots=s.spots||[];
  const stacked=spots.length>1 && window.innerWidth<=720;
  box.classList.toggle('many', stacked);
  spots.forEach(sp=>{
    const b=document.createElement('button');
    b.className='hot'+(found.has(sp.id)?' found':'');
    b.textContent=sp.label;
    onTap(b,()=>{
      if(MODE==='challenge'&&s.need==='cantons'&&!found.has(sp.id)){
        const order=['uri','schwyz','unter'];
        if(sp.id!==order[found.size]){SFX.oops();speak('Tap the cantons in order: Uri, then Schwyz, then Unterwalden.');return}
      }
      SFX.tap();found.add(sp.id);b.classList.add('found');
      speak(fact(sp.id));
      const need=s.need;
      let ok=found.has(need);
      if(need==='both')ok=found.has('peaks')&&found.has('valley');
      if(need==='farm')ok=found.has('chalet')&&found.has('cow');
      if(need==='cantons')ok=found.has('uri')&&found.has('schwyz')&&found.has('unter');
      if(ok){SFX.chime();setTimeout(advance,700)}
    });
    box.appendChild(b);
    if(!stacked)placeOnImage(b,$('#stage'),box,s.bg,sp.x,sp.y);
  });
}
function fact(id){
  return {
    swiss:'Switzerland is in the Alps.',
    peaks:'The Alps are high mountains, often snowy on top.',
    valley:'Valleys are the green low places between mountains.',
    chalet:'A chalet is a wooden house in the mountains.',
    cow:'Swiss cows wear bells in the high meadows.',
    uri:'Uri is one of the three forest cantons.',
    schwyz:'Schwyz gave its name to Switzerland.',
    unter:'Unterwalden joined Uri and Schwyz in 1291.',
    apple:'The apple pops off the post. No one is hurt.',
    tell:'William Tell is a legend about courage and liberty.'
  }[id]||id;
}
function renderHorn(){
  const b=document.createElement('button');
  b.className='horn-btn';
  b.textContent=horn?'Hear the echo':'Blow the alphorn';
  onTap(b,()=>{
    alphorn();
    if(horn===0){horn=1;speak('The alphorn sings. Listen for the echo.');b.textContent='Tap the echo';
      const e=document.createElement('button');e.className='hot';e.textContent='Echo';
      onTap(e,()=>{alphorn();SFX.chime();speak('The mountains send the song back.');setTimeout(advance,800)});
      $('#hots').appendChild(e);
      placeOnImage(e,$('#stage'),$('#hots'),'img/alphorn.webp',72,32);
      if(MODE==='easy')setTimeout(()=>{if(horn===1){SFX.chime();advance()}},1600);
    }
  });
  $('#stage').appendChild(b);
}

function renderReview(stage){
  const item=PATHS.review[reviewI];
  const choices=MODE==='easy'?item.a.slice(0,2):item.a;
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div><div class="review"><h2>${item.q}</h2><div class="choices">${choices.map((c,i)=>`<button class="choice" data-i="${i}">${c}</button>`).join('')}</div><div class="card"><p>${item.say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div></div>`;
  onTap($('#cardSpeak'),()=>speak(item.say,$('#cardSpeak')));
  $$('.choice',stage).forEach(b=>onTap(b,()=>{
    const i=+b.dataset.i;
    if(i===item.ok){b.classList.add('good');SFX.chime();speak('Yes. '+item.a[item.ok]);setTimeout(()=>{reviewI++;if(reviewI>=PATHS.review.length){SFX.cheer();confetti();speak('You remembered Switzerland, the Alps, and the legend of William Tell.');setTimeout(()=>go('home'),1400)}else render()},800)}
    else{b.classList.add('bad');SFX.oops();speak('Try another answer.')}
  }));
}
