'use strict';
let MODE='play';
let PATH='map';
let STEP=0;
const HOME_HELP='Welcome to Canada. We will find Canada on the map, pack a birchbark canoe, paddle the Saint Lawrence River, meet Jacques Cartier and Samuel de Champlain, and spot beavers, moose, loons, and maple trees through the seasons.';

const PATHS={
  map:[
    {bg:'img/map.webp',say:'Canada is a large country in the north of North America. The United States is south of Canada. Tap Canada.',need:'canada',
      spots:[{id:'canada',label:'Canada',x:52,y:38}]},
    {bg:'img/map.webp',say:'The Saint Lawrence River flows from the Great Lakes toward the Atlantic Ocean. Early French explorers traveled this river. Later, French Canadian voyageurs paddled birchbark canoes here to trade. Tap the river.',need:'river',
      spots:[{id:'river',label:'St. Lawrence',x:74,y:64}]}
  ],
  pack:[
    {bg:'img/hero.webp',say:'A birchbark canoe is light and strong. Indigenous peoples of the Northeast made canoes from birch bark, cedar, and spruce roots. Tap each thing to pack the canoe.',pack:true},
    {bg:'img/cartier.webp',say:'Jacques Cartier sailed from France. In 1534 and 1535 he explored the Saint Lawrence. He heard the word kanata, meaning village, and later the land was called Canada. Tap Cartier.',need:'cartier',
      spots:[{id:'cartier',label:'Cartier 1534',x:50,y:42}]}]
  ,
  river:[
    {bg:'img/wildlife.webp',say:'Paddle and spot. Tap the beaver, the moose, the loon, and the maple tree.',need:'allWild',
      spots:[{id:'beaver',label:'Beaver',x:22,y:52},{id:'moose',label:'Moose',x:80,y:50},{id:'loon',label:'Loon',x:62,y:78},{id:'maple',label:'Maple',x:18,y:22}]},
    {bg:'img/quebec.webp',portrait:'img/champlain.webp',portraitAlt:'Samuel de Champlain',say:'In 1608 Samuel de Champlain founded Quebec on a high cape above the Saint Lawrence. It became a lasting French settlement. Tap the cape.',need:'quebec',
      spots:[{id:'quebec',label:'Quebec 1608',x:34,y:28}]},
    {bg:'img/seasons.webp',say:'The river changes with the seasons. Tap each season: spring ice, summer green, autumn maples, and winter snow.',seasons:true}
  ],
  review:[
    {review:true,q:'Where is Canada?',a:['North of the United States','South of France','In the Swiss Alps'],ok:0,say:'Where is Canada?'},
    {review:true,q:'Who explored the Saint Lawrence in 1534?',a:['Jacques Cartier','Gustave Eiffel','William Tell'],ok:0,say:'Who explored the Saint Lawrence in 1534?'},
    {review:true,q:'Who founded Quebec in 1608?',a:['Samuel de Champlain','Jacques Cartier','A beaver'],ok:0,say:'Who founded Quebec in 1608?'},
    {review:true,q:'Which animal slaps its tail on the water?',a:['A beaver','A cow','A loon'],ok:0,say:'Which animal slaps its tail on the water?'},
    {review:true,q:'Canada\'s famous tree with red leaves is the...',a:['Maple','Palm','Olive'],ok:0,say:'Canada\'s famous tree is the maple.'},
    {review:true,q:'A birchbark canoe is...',a:['Light and strong','Made of iron','A Swiss chalet'],ok:0,say:'A birchbark canoe is light and strong.'}
  ]
};

let found=new Set();
let packed=new Set();
let seasons=new Set();
let reviewI=0;
const PACK=['Paddle','Blanket','Water','Map'];
const SEASONS=['Spring','Summer','Autumn','Winter'];

function currentList(){return PATHS[PATH]}
function scene(){return currentList()[STEP]}
function setMode(m){MODE=m;document.body.dataset.mode=m;$$('#modePick button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));SFX.tap()}
$$('#modePick button').forEach(b=>onTap(b,()=>setMode(b.dataset.mode)));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();startPath(t.dataset.go)}));
onTap($('#homeSpeak'),()=>speak(HOME_HELP,$('#homeSpeak')));
onTap($('#helpBtn'),()=>{const s=scene();const card=$('.card p');speak(card?card.textContent:(s?(s.say||s.q):HOME_HELP),$('#helpBtn'))});
onTap($('#backBtn'),()=>{SFX.tap();if(STEP>0){STEP--;render()}else go('home')});
onTap($('#nextBtn'),()=>{SFX.tap();advance()});

function startPath(id){PATH=id;STEP=0;found=new Set();packed=new Set();seasons=new Set();reviewI=0;go('play');render();speak(scene().say||scene().q,$('#helpBtn'))}
function advance(){
  const list=currentList();
  if(STEP<list.length-1){STEP++;found=new Set();render();speak(scene().say||scene().q,$('#helpBtn'))}
  else{SFX.cheer();confetti();toast('You finished this path!');go('home')}
}

function render(){
  const s=scene();
  $('#tbTitle').textContent=PATH==='map'?'Find Canada':PATH==='pack'?'Pack the Canoe':PATH==='river'?'Paddle and Spot':'Remember';
  $('#dots').innerHTML=currentList().map((_,i)=>`<i class="${i===STEP?'on':''}"></i>`).join('');
  const stage=$('#stage');
  if(s.review){renderReview(stage);return}
  const say=s.seasons&&MODE==='challenge'?'The river changes with the seasons. Tap them in order: spring, summer, autumn, then winter.':s.say;
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(${s.bg})"></div>`+(s.portrait?`<img class="portrait" src="${s.portrait}" alt="${s.portraitAlt||''}">`:'')+`<div class="hotspots" id="hots"></div><div class="card"><p>${say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div>`;
  onTap($('#cardSpeak'),()=>speak(say,$('#cardSpeak')));
  if(s.pack)renderPack();
  else if(s.seasons)renderSeasons();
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
      SFX.tap();found.add(sp.id);b.classList.add('found');
      speak(fact(sp.id));
      const need=s.need;
      const ok=need==='allWild'?['beaver','moose','loon','maple'].every(x=>found.has(x)):found.has(need);
      if(ok){SFX.chime();setTimeout(advance,700)}
    });
    box.appendChild(b);
    if(!stacked)placeOnImage(b,$('#stage'),box,s.bg,sp.x,sp.y);
  });
}
function fact(id){
  return {
    canada:'Canada is north of the United States.',
    river:'The Saint Lawrence River leads to the sea. Voyageurs later paddled this river to trade.',
    cartier:'Jacques Cartier explored in 1534 and 1535.',
    beaver:'A beaver builds a lodge and slaps its tail.',
    moose:'A moose is the largest deer, with wide antlers.',
    loon:'A loon is a diving bird with a haunting call.',
    maple:'Maple trees turn red and gold in autumn.',
    quebec:'Samuel de Champlain founded Quebec in 1608.'
  }[id]||id;
}

function renderPack(){
  const row=document.createElement('div');row.className='pack-row';
  const items=MODE==='easy'?PACK.slice(0,3):PACK;
  items.forEach(name=>{
    const b=document.createElement('button');
    b.textContent=name;if(packed.has(name))b.classList.add('on');
    onTap(b,()=>{packed.add(name);b.classList.add('on');SFX.splash();speak(name+' is packed.');
      if(items.every(x=>packed.has(x))){SFX.chime();speak('The canoe is packed. Let’s paddle.');setTimeout(advance,800)}});
    row.appendChild(b);
  });
  $('#stage').appendChild(row);
}
function renderSeasons(){
  const row=document.createElement('div');row.className='season-row';
  SEASONS.forEach(name=>{
    const b=document.createElement('button');
    b.textContent=name;if(seasons.has(name))b.classList.add('on');
    onTap(b,()=>{
      if(MODE==='challenge'&&!seasons.has(name)&&name!==SEASONS[seasons.size]){SFX.oops();speak('Travel in order: spring, then summer, then autumn, then winter.');return}
      seasons.add(name);b.classList.add('on');SFX.tap();speak(seasonSay(name));
      const bg=$('.stage-bg');
      if(bg){bg.classList.remove('season-spring','season-summer','season-autumn','season-winter');bg.classList.add('season-'+name.toLowerCase())}
      let note=$('.season-note');
      if(!note){note=document.createElement('div');note.className='season-note';$('#stage').appendChild(note)}
      note.textContent=name+': '+seasonSay(name);
      if(SEASONS.every(x=>seasons.has(x))){SFX.cheer();speak('You traveled the river through all four seasons.');setTimeout(advance,900)}});
    row.appendChild(b);
  });
  $('#stage').appendChild(row);
}
function seasonSay(n){
  return {Spring:'In spring the ice breaks and the river wakes.',Summer:'In summer the water is blue and the forests are green.',Autumn:'In autumn the maple leaves turn red.',Winter:'In winter snow covers the shore, and the river grows quiet.'}[n];
}

function renderReview(stage){
  const item=PATHS.review[reviewI];
  const choices=MODE==='easy'?item.a.slice(0,2):item.a;
  stage.innerHTML=`<div class="stage-bg" style="background-image:url(img/hero.webp)"></div><div class="review"><h2>${item.q}</h2><div class="choices">${choices.map((c,i)=>`<button class="choice" data-i="${i}">${c}</button>`).join('')}</div><div class="card"><p>${item.say}</p><button class="mini-speak" id="cardSpeak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button></div></div>`;
  onTap($('#cardSpeak'),()=>speak(item.say,$('#cardSpeak')));
  $$('.choice',stage).forEach(b=>onTap(b,()=>{
    const i=+b.dataset.i;
    if(i===item.ok){b.classList.add('good');SFX.chime();speak('Yes. '+item.a[item.ok]);setTimeout(()=>{reviewI++;if(reviewI>=PATHS.review.length){SFX.cheer();confetti();speak('You remembered Canada, the explorers, and the river.');setTimeout(()=>go('home'),1400)}else render()},800)}
    else{b.classList.add('bad');SFX.oops();speak('Try another answer.')}
  }));
}
