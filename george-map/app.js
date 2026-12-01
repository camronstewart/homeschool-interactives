'use strict';

/* ========== data ========== */
/* Pin coordinates are fractions of assets/map.jpg (Wallis 1783, margins trimmed). */
const STOPS=[
 {id:'farm', t:'Ferry Farm', year:'1738', age:'Age 6', ico:'i-barn',
  pin:[0.549,0.558], off:[72,24], lab:'Ferry Farm', img:'p-farm.jpg', tile:'t-farm.jpg', art:'ferryfarm.jpg',
  help:'George grew up at a farm called Ferry Farm in Virginia. Tap the pictures to hear about his boyhood, and a famous story people tell about a cherry tree.'},
 {id:'rules', t:'Rules of Civility', year:'1747', age:'Age 16', ico:'i-quill',
  pin:[0.549,0.558], off:[150,-70], lab:'Rules', img:'p-rules.jpg', tile:'t-rules.jpg', art:'plat.jpg',
  help:'When George was a teenager, he copied a long list of good manners, called the Rules of Civility. Let\'s practice choosing the kind way.'},
 {id:'survey', t:'The Surveyor', year:'1748', age:'Age 16', ico:'i-compass',
  pin:[0.500,0.548], off:[-88,8], lab:'Surveyor', img:'p-survey.jpg', tile:'t-survey.jpg', art:'shenandoah.jpg',
  help:'At only 16, George went into the mountains of the Shenandoah Valley to measure land. He used a compass and a long chain, and he drew maps by hand.'},
 {id:'soldier', t:'Young Soldier', year:'1753', age:'Age 21', ico:'i-hat',
  pin:[0.498,0.478], off:[-24,-18], lab:'Young Soldier', img:'p-soldier.jpg', tile:'t-soldier.jpg', art:'peale.jpg',
  help:'When George was 21, he carried a letter through the winter woods to a French fort, far away. It was a hard, icy trip. He was learning how to lead.'},
 {id:'vernon', t:'Mount Vernon', year:'1759', age:'Age 27', ico:'i-barn',
  pin:[0.552,0.542], off:[-100,-8], lab:'Mount Vernon', img:'p-vernon.jpg', tile:'t-vernon.jpg', art:'vernon-west.jpg',
  help:'At 27, George married Martha and made his home at Mount Vernon, a farm on the Potomac River. Tap the pictures to look around.'},
 {id:'command', t:'The Commander', year:'1775', age:'Age 43', ico:'i-flag',
  pin:[0.558,0.502], off:[54,-28], lab:'Commander', img:'p-command.jpg', tile:'t-command.jpg', art:'trenton.jpg',
  help:'In 1775 the colonies asked George to lead their army. He was 43. Tap the four pictures to walk through Boston, the Delaware River, Valley Forge, and Yorktown.'},
 {id:'power', t:'Giving Up Power', year:'1783', age:'Age 51', ico:'i-scroll',
  pin:[0.560,0.528], off:[118,16], lab:'Gave Power Back', img:'p-power.jpg', tile:'t-power.jpg', art:'resign.jpg',
  help:'When the war was over, some people wanted George to keep the army — or even be a king. What did he do? Choose, then see a famous painting of the day he gave the power back.'},
 {id:'pres', t:'First President', year:'1789', age:'Age 57', ico:'i-star',
  pin:[0.572,0.468], off:[22,-16], lab:'First President', img:'p-pres.jpg', tile:'t-pres.jpg', art:'inauguration.jpg',
  help:'In 1789, George became the first president of the United States. He was 57. He served two times, then said no to a third. He still did not want to be a king.'},
 {id:'home', t:'Coming Home', year:'1797', age:'Age 65', ico:'i-home',
  pin:[0.552,0.542], off:[20,88], lab:'Coming Home', img:'p-home.jpg', tile:'t-home.jpg', art:'family.jpg',
  help:'After eight years as president, George went home to Mount Vernon. A friend said he was first in war, first in peace, and first in the hearts of his countrymen.'}
];

const DONE=new Set((()=>{try{return JSON.parse(localStorage.getItem('gm-done')||'[]')}catch(e){return []}})());
function markDone(id){DONE.add(id);try{localStorage.setItem('gm-done',JSON.stringify([...DONE]))}catch(e){}paintHome()}

/* ========== home map ========== */
let ZOOMED=true;
/* crop of the seaboard so pins are easy to tap; "Whole map" shows the cartouche too */
const ZOOM={x0:.40,y0:.30,x1:.68,y1:.74};

function layoutMap(){
  const stage=$('#mapStage'), world=$('#mapWorld'), img=$('#mapImg');
  if(!stage||!img||!img.naturalWidth)return;
  const W=img.naturalWidth, H=img.naturalHeight;
  world.style.width=W+'px';
  const box=ZOOMED?ZOOM:{x0:0,y0:0,x1:1,y1:1};
  const vw=stage.clientWidth, vh=stage.clientHeight;
  const rw=(box.x1-box.x0)*W, rh=(box.y1-box.y0)*H;
  const scale=Math.min(vw/rw, vh/rh);
  const ox=(vw-rw*scale)/2 - box.x0*W*scale;
  const oy=(vh-rh*scale)/2 - box.y0*H*scale;
  world.style.transform=`translate(${ox}px,${oy}px) scale(${scale})`;
  // path in svg user units 0-1000
  const svg=$('#mapSvg');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('width',W);svg.setAttribute('height',H);
  let d='';
  STOPS.forEach((s,i)=>{
    const x=s.pin[0]*W,y=s.pin[1]*H;
    d+=(i?' L':'M')+x.toFixed(1)+','+y.toFixed(1);
  });
  svg.innerHTML=`<path class="pin-path" d="${d}"/>`+STOPS.map(s=>`<circle cx="${s.pin[0]*W}" cy="${s.pin[1]*H}" r="${Math.max(10,8)}" fill="#8c2430" stroke="#f3e2b0" stroke-width="3"/>`).join('');
}

function paintHome(){
  const pins=$('#mapPins');
  pins.innerHTML=STOPS.map((s,i)=>{
    const done=DONE.has(s.id)?' done':'';
    const ox=s.off?s.off[0]:0, oy=s.off?s.off[1]:0;
    return `<button class="pin${done}" data-id="${s.id}" style="left:${s.pin[0]*100}%;top:${s.pin[1]*100}%;margin-left:${ox}px;margin-top:${oy}px" aria-label="${s.t}">
      <span class="head" style="background-image:url(assets/${s.img})"><span class="num">${i+1}</span></span>
      <span class="lab">${s.lab||s.t}</span>
    </button>`;
  }).join('');
  $$('.pin',pins).forEach(p=>onTap(p,()=>{SFX.tap();openStop(p.dataset.id)}));
  const tl=$('#timeline');
  tl.innerHTML=STOPS.map((s,i)=>`<button class="tl${DONE.has(s.id)?' done':''}" data-id="${s.id}">
    <span class="pic" style="background-image:url(assets/${s.tile})"></span>
    <b>${s.t}</b><i>${s.year} · ${s.age}</i>
  </button>`).join('');
  $$('.tl',tl).forEach(p=>onTap(p,()=>{SFX.tap();openStop(p.dataset.id)}));
  $('#mapToggle').textContent=ZOOMED?'Whole map':'The colonies';
  layoutMap();
}

onTap($('#mapToggle'),()=>{ZOOMED=!ZOOMED;SFX.tap();paintHome()});

if(location.search.includes('pins')){
  $('#mapStage').addEventListener('pointerdown',e=>{
    const img=$('#mapImg'), world=$('#mapWorld');
    const r=world.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    console.log('pin', x.toFixed(3), y.toFixed(3));
    toast(x.toFixed(3)+', '+y.toFixed(3), 2500);
  });
}

registerView('home',{t:"Young George's Map",ico:'i-map',help:VIEWS.home.help,enter(){paintHome();layoutMap()},fit:layoutMap});

let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});
if($('#mapImg').complete){/* later */}else $('#mapImg').addEventListener('load',()=>layoutMap());

/* ========== stop shell ========== */
let SI=0, inGame=false;

function openStop(id){
  const i=STOPS.findIndex(s=>s.id===id);
  if(i<0)return;
  SI=i;
  go('stop');
}
function stopHelp(){return STOPS[SI].help}
registerView('stop',{
  t:'George',ico:'i-map',
  help:stopHelp,
  enter(){showStop(true)},
  leave(){inGame=false;stopGameClear()},
  fit(){}
});

function stopGameClear(){const g=$('#stopGame');g.hidden=true;g.innerHTML='';g.onpointerdown=g.onpointermove=g.onpointerup=null}

function showStop(first){
  const s=STOPS[SI];
  inGame=false;document.body.dataset.game='0';stopGameClear();
  VIEWS.stop.t=s.t;VIEWS.stop.ico=s.ico;VIEWS.stop.help=s.help;VIEWS.stop.heard=true;
  VIEWS.stop._sid=s.id;
  $('#tbTitle').textContent=s.t;
  $('#tbIco use').setAttribute('href','#'+s.ico);
  $('#tbExtra').innerHTML=`<span class="count">${SI+1} / ${STOPS.length}</span>`;
  $('#stopBg').style.backgroundImage=`url(assets/${s.art})`;
  $('#stopArt').style.backgroundImage=`url(assets/${s.art})`;
  $('#stopArt').classList.toggle('cover', /vernon|ferry|shenandoah|family|farmer|inauguration|resign|yorktown|delaware|valley|lafayette|allegheny/.test(s.art));
  $('#stopPrev').hidden=SI===0;
  $('#stopNext').hidden=false;
  renderDock(s);
  buildStopLayer(s);
  if(!first){setTimeout(()=>{if(CUR==='stop'&&!inGame)speak(s.help,$('#helpBtn'))},300)}
}

function renderDock(s, extra){
  const dock=$('#stopDock');
  const more=extra||{};
  dock.innerHTML=`${speakBtnHTML()}
    <div class="who"><h2><span class="age">${s.year} · ${s.age}</span> ${more.title||s.t}</h2><p>${more.line||caption(s)}</p></div>
    ${more.hidePlay?'':`<button class="play-btn" id="playBtn">${more.play||'Let\'s try'}</button>`}`;
  onTap($('.mini-speak',dock),()=>speak(more.say||s.help,$('.mini-speak',dock)));
  const pb=$('#playBtn');
  if(pb) onTap(pb,()=>{SFX.tap();startGame(s)});
}
function caption(s){
  return {
    farm:'Born in 1732. At age 6 he moved to Ferry Farm.',
    rules:'He copied good manners in a little book.',
    survey:'He measured land in the Shenandoah mountains.',
    soldier:'He carried a letter through a winter wilderness.',
    vernon:'He married Martha and farmed by the Potomac.',
    command:'He led the army from Boston to Yorktown.',
    power:'He gave the power back, and went home.',
    pres:'The first president. He said no to being a king.',
    home:'First in war, first in peace, first in the hearts of his countrymen.'
  }[s.id];
}

onTap($('#stopPrev'),()=>{SFX.tap();if(SI>0){SI--;showStop()}});
onTap($('#stopNext'),()=>{SFX.tap();if(inGame){showStop();return}if(SI<STOPS.length-1){SI++;showStop()}else go('home')});

/* ========== per-stop layers & games ========== */
function buildStopLayer(s){
  // decorative / intro hotspots are not required; games start with Let's try
}

function startGame(s){
  inGame=true;document.body.dataset.game='1';
  const g=$('#stopGame');g.hidden=false;g.innerHTML='';
  ({farm:gameFarm,rules:gameRules,survey:gameSurvey,soldier:gameSoldier,
    vernon:gameVernon,command:gameCommand,power:gamePower,pres:gamePres,home:gameHome})[s.id](g,s);
}

function finishStop(s,msg){
  inGame=false;document.body.dataset.game='0';
  markDone(s.id);
  SFX.cheer();confetti(56);
  if(msg)toast(msg,2600);
}

/* ----- Ferry Farm / cherry tree story ----- */
function gameFarm(g,s){
  const beats=[
    {art:'birthplace.jpg', title:'A boy is born', say:'George was born in 1732, beside a little river called Popes Creek, in Virginia. The house you see is a memorial house that stands near that place today.'},
    {art:'ferryfarm.jpg', title:'Ferry Farm', say:'When George was six, his family moved to Ferry Farm, beside the Rappahannock River. This house is a copy of the one he grew up in. The original house is gone.'},
    {art:'cherry.jpg', title:'A story people tell', say:'A story people have told for a long time says that when George was a boy, he chopped his father\'s cherry tree. When his father asked who did it, George told the truth. We do not know if this really happened. But the story reminds us that George tried to be honest.'}
  ];
  let b=0;
  const draw=()=>{
    const k=beats[b];
    $('#stopArt').style.backgroundImage=`url(assets/${k.art})`;
    $('#stopBg').style.backgroundImage=`url(assets/${k.art})`;
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>${k.title}</b><span>${k.say}</span></div></div></div>`;
    renderDock(s,{title:k.title,line:b===2?'A story, not a known fact. George tried to be honest.':'Tap next to keep going.',play:b<beats.length-1?'Next picture':'I did it',hidePlay:false,say:k.say});
    onTap($('.mini-speak',g),()=>speak(k.say,$('.mini-speak',g)));
    onTap($('#playBtn'),()=>{SFX.tap();if(b===0){/*nothing*/}if(b===2){SFX.chop()}else if(b===1)SFX.wood();
      if(b<beats.length-1){b++;draw();speak(beats[b].say,$('#helpBtn'))}
      else{finishStop(s,'George tried to tell the truth.');if(SI<STOPS.length-1){SI++;setTimeout(()=>showStop(),900)}}}
    );
    speak(k.say,$('#helpBtn'));
  };
  draw();
}

/* ----- Rules of Civility ----- */
function gameRules(g,s){
  const Q=[
    {q:'A boy drops his books in the path. What do you do?',
     say:'A boy drops his books in the path. What is the kind thing to do?',
     ok:1, a:['Laugh and walk past him.','Help him pick them up.'],
     ico:['i-close','i-check'],
     why:'George copied this idea: treat people with respect, and help when you can.'},
    {q:'You have something to say. What do you do?',
     say:'You have something to say while others are talking. What is the kind thing to do?',
     ok:1, a:['Shout so everyone has to hear you.','Wait, then speak kindly and not too loud.'],
     ico:['i-close','i-speak'],
     why:'One rule said: do not speak so loud in company. Wait your turn, and be gentle.'},
    {q:'Someone makes a mistake. What do you do?',
     say:'Someone makes a mistake. What is the kind thing to do?',
     ok:1, a:['Make fun of them.','Be kind. Do not laugh at them.'],
     ico:['i-close','i-check'],
     why:'A rule said: do not show yourself glad at someone else\'s misfortune. Be kind when someone has a hard moment.'},
    {q:'You promised to help. What do you do?',
     say:'You promised to help. What is the right thing to do?',
     ok:1, a:['Forget, and go play instead.','Keep your promise.'],
     ico:['i-close','i-star'],
     why:'A rule said: do not start what you cannot finish, and be careful to keep your promise.'}
  ];
  let i=0;
  const last='George copied one last rule that is very beautiful: keep alive the little spark inside you that helps you choose what is right. He tried to listen to that spark all his life.';
  const draw=()=>{
    if(i>=Q.length){
      $('#stopArt').style.backgroundImage='url(assets/plat.jpg)';
      g.innerHTML=`<div class="game-wrap" style="justify-content:center;align-items:center;text-align:center">
        <h3>The little spark</h3><p class="hint" style="max-width:640px">${last}</p>${speakBtnHTML('mini-speak big')}</div>`;
      renderDock(s,{title:'Rules of Civility',line:'Keep alive the little spark that helps you choose what is right.',hidePlay:true,say:last});
      onTap($('.mini-speak',g),()=>speak(last,$('.mini-speak',g)));
      speak(last,$('#helpBtn'));
      finishStop(s,'Well done. Kind choices!');
      return;
    }
    const q=Q[i];
    $('#stopArt').style.backgroundImage='url(assets/plat.jpg)';
    g.innerHTML=`<div class="game-wrap"><h3>${q.q}</h3><p class="hint">Tap the kind choice.</p>
      <div class="choices">${q.a.map((t,k)=>`<button class="choice" data-k="${k}"><span class="pic icon"><svg><use href="#${q.ico[k]}"/></svg></span><b>${t}</b></button>`).join('')}</div></div>`;
    renderDock(s,{title:'Rules of Civility',line:`${i+1} of ${Q.length} · Choose the kind way.`,hidePlay:true,say:q.say});
    $$('.choice',g).forEach(c=>onTap(c,()=>{
      const k=+c.dataset.k;
      if(k===q.ok){c.classList.add('good');SFX.chime();toast(q.why,2800);speak(q.why,$('#helpBtn'));i++;setTimeout(draw,900)}
      else{c.classList.add('bad');SFX.oops();toast('Try the kind way.',1600);speak('Oops! Try the kind way. '+q.say,$('#helpBtn'));setTimeout(()=>c.classList.remove('bad'),450)}
    }));
    speak(q.say,$('#helpBtn'));
  };
  draw();
}

/* ----- Surveyor ----- */
function gameSurvey(g,s){
  const tools=[
    {id:'compass', name:'Compass', why:'The compass shows north, so George knew which way he was facing.', img:'compass.jpg', label:'Finds north'},
    {id:'chain', name:'Chain', why:'A long metal chain measured the land, link by link.', ico:'i-link', label:'Measures length'},
    {id:'book', name:'Journal', why:'George wrote the numbers down in a book so he would not forget.', ico:'i-book', label:'Writes it down'},
    {id:'plat', name:'A plat', why:'Then he drew a plat — a map of the land he had just measured.', img:'plat.jpg', label:'The map he draws'}
  ];
  let phase='match', picked=null, locked=new Set();
  const sayIntro='First, match each surveyor\'s tool to what it does. George used tools just like these when he was only 16.';
  const drawMatch=()=>{
    $('#stopArt').style.backgroundImage='url(assets/shenandoah.jpg)';
    const labels=[...tools].sort(()=>Math.random()-.5);
    g.innerHTML=`<div class="game-wrap"><h3>A surveyor's kit</h3><p class="hint">Tap a tool, then tap what it does.</p>
      <div class="grid4" id="tools">${tools.map(t=>`<button class="tool" data-id="${t.id}">${t.img?`<img src="assets/${t.img}" alt="">`:`<span class="ico"><svg><use href="#${t.ico}"/></svg></span>`}<b>${t.name}</b></button>`).join('')}</div>
      <div class="grid4" id="labs">${labels.map(t=>`<button class="label-slot" data-id="${t.id}"><b>${t.label}</b></button>`).join('')}</div>
    </div>`;
    renderDock(s,{title:'The Surveyor',line:'Match each tool to its job.',hidePlay:true,say:sayIntro});
    const sel=()=>{$$('.tool',g).forEach(el=>el.classList.toggle('picked',el.dataset.id===picked&&!locked.has(el.dataset.id)))};
    $$('.tool',g).forEach(el=>onTap(el,()=>{if(locked.has(el.dataset.id))return;SFX.tap();picked=el.dataset.id;sel()}));
    $$('.label-slot',g).forEach(el=>onTap(el,()=>{
      if(locked.has(el.dataset.id)||!picked)return;
      if(picked===el.dataset.id){
        locked.add(picked);el.classList.add('locked');$(`.tool[data-id="${picked}"]`,g).classList.add('locked');
        SFX.chime();const t=tools.find(x=>x.id===picked);toast(t.why,2400);speak(t.why,$('#helpBtn'));picked=null;sel();
        if(locked.size===tools.length) setTimeout(()=>startMeasure(),700);
      }else{SFX.oops();toast('Not quite. Try another.',1400);speak('Not quite. Try another one.',$('#helpBtn'))}
    }));
    speak(sayIntro,$('#helpBtn'));
  };
  const startMeasure=()=>{
    phase='measure';
    const say='Now stretch the chain from one stake to the other, the way George measured a field. Then I will show you a real map he drew himself!';
    $('#stopArt').style.opacity='0';
    g.innerHTML=`<div class="game-wrap"><h3>Measure a field</h3><p class="hint">Drag from the first stake to the second.</p>
      <div class="measure" id="field" style="background-image:url(assets/shenandoah.jpg)">
        <div class="chain-line" id="chain" hidden></div>
        <div class="stake" id="stA" style="left:22%;top:62%"></div>
        <div class="stake" id="stB" style="left:74%;top:48%"></div>
      </div></div>`;
    renderDock(s,{title:'The Surveyor',line:'Drag a chain from stake to stake.',hidePlay:true,say});
    speak(say,$('#helpBtn'));
    const field=$('#field',g), chain=$('#chain',g), A=$('#stA',g), B=$('#stB',g);
    let drag=false;
    const pt=el=>{const r=field.getBoundingClientRect(), a=el.getBoundingClientRect();return {x:a.left+a.width/2-r.left,y:a.top+8-r.top}};
    const setChain=(x1,y1,x2,y2)=>{
      const len=Math.hypot(x2-x1,y2-y1), ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
      chain.hidden=false;chain.style.left=x1+'px';chain.style.top=y1+'px';chain.style.width=len+'px';chain.style.transform=`rotate(${ang}deg)`;
    };
    const end=e=>{
      if(!drag)return;drag=false;
      const r=field.getBoundingClientRect(), bp=pt(B);
      const x=e.clientX-r.left, y=e.clientY-r.top;
      if(Math.hypot(x-bp.x,y-bp.y)<48){
        setChain(pt(A).x,pt(A).y,bp.x,bp.y);SFX.chain();SFX.chime();
        setTimeout(showPlat,500);
      }else{chain.hidden=true;SFX.oops();toast('Stretch it all the way to the other stake.',1800)}
    };
    field.addEventListener('pointerdown',e=>{
      const r=field.getBoundingClientRect(), ap=pt(A);
      if(Math.hypot(e.clientX-r.left-ap.x,e.clientY-r.top-ap.y)<40){drag=true;field.setPointerCapture(e.pointerId);setChain(ap.x,ap.y,e.clientX-r.left,e.clientY-r.top);SFX.tap()}
    });
    field.addEventListener('pointermove',e=>{if(!drag)return;const r=field.getBoundingClientRect(),ap=pt(A);setChain(ap.x,ap.y,e.clientX-r.left,e.clientY-r.top)});
    field.addEventListener('pointerup',end);
    field.addEventListener('pointercancel',()=>{drag=false;chain.hidden=true});
  };
  const showPlat=()=>{
    $('#stopArt').style.opacity='';
    $('#stopArt').style.backgroundImage='url(assets/plat.jpg)';
    const say='This is a real map George drew himself, of land on the Cacapon River in the Virginia mountains. He was still a teenager! He even helped plan the town of Alexandria.';
    g.innerHTML=`<div class="game-wrap"><h3>A map in his own hand</h3><p class="hint">${say}</p>
      <div class="gallery"><button class="gcard" data-k="plat"><span class="pic" style="background-image:url(assets/plat.jpg)"></span><b>George's plat</b></button>
      <button class="gcard" data-k="alex"><span class="pic" style="background-image:url(assets/alexandria.jpg)"></span><b>Plan of Alexandria</b></button></div></div>`;
    renderDock(s,{title:'The Surveyor',line:'A real map in George\'s own hand.',hidePlay:true,say});
    const open=(k)=>{
      const art=k==='plat'?'plat.jpg':'alexandria.jpg';
      const t=k==='plat'?'A survey George drew':'A plan of Alexandria, by George';
      openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url(assets/${art})"></div><div class="ph-body">${speakBtnHTML()}<p>${t}</p></div>`,'photo');
      onTap($('.mini-speak', $('#modal')),()=>speak(t,$('.mini-speak',$('#modal'))));
    };
    $$('.gcard',g).forEach(c=>onTap(c,()=>{c.classList.add('seen');SFX.tap();open(c.dataset.k)}));
    speak(say,$('#helpBtn'));
    finishStop(s,'A real map George drew!');
  };
  drawMatch();
}

/* ----- Young soldier / Allegheny ----- */
function gameSoldier(g,s){
  let phase=0;
  const intro=()=>{
    $('#stopArt').style.backgroundImage='url(assets/peale.jpg)';
    $('#stopArt').classList.remove('cover');
    const say='This painting shows George as a young officer from Virginia. When he was 21, the governor asked him to carry a letter through the winter woods to a French fort, very far away.';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>A long winter journey</b><span>${say}</span></div></div></div>`;
    renderDock(s,{title:'Young Soldier',line:'He was 21, carrying a letter through the woods.',play:'Next picture',say});
    onTap($('.mini-speak',g),()=>speak(say,$('.mini-speak',g)));
    onTap($('#playBtn'),()=>{SFX.tap();riverIntro()});
    speak(say,$('#helpBtn'));
  };
  const riverIntro=()=>{
    $('#stopArt').style.backgroundImage='url(assets/allegheny.jpg)';
    $('#stopArt').classList.add('cover');
    const say='On the way home, George and a guide named Christopher Gist had to cross an icy river, the Allegheny. The water was cold and full of floating ice. Help them pole the raft across!';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>An icy river</b><span>${say}</span></div></div></div>`;
    renderDock(s,{title:'Young Soldier',line:'Help George and Gist cross the icy river.',play:'Pole the raft',say});
    onTap($('.mini-speak',g),()=>speak(say,$('.mini-speak',g)));
    onTap($('#playBtn'),()=>{SFX.tap();playRaft()});
    speak(say,$('#helpBtn'));
  };
  const playRaft=()=>{
    $('#stopArt').style.opacity='0';
    const say='Tap Pole! to push the raft. Stay away from the ice.';
    g.innerHTML=`<div class="game-wrap"><h3>Cross the Allegheny</h3><p class="hint">${say}</p>
      <div class="raft-stage" id="river"><div class="bank l"></div><div class="bank r"></div>
        <div class="raft" id="raft"><div class="log"></div><div class="man"></div></div>
        <button class="pole-btn" id="pole">Pole!</button>
      </div></div>`;
    renderDock(s,{title:'Young Soldier',line:'Tap Pole! to cross. Watch the ice.',hidePlay:true,say});
    speak(say,$('#helpBtn'));
    const river=$('#river',g), raft=$('#raft',g);
    let x=22,y=50, ices=[], won=false, t0=performance.now();
    const place=()=>{raft.style.left=x+'%';raft.style.top=y+'%'};
    place();
    const mkIce=()=>{
      const el=document.createElement('div');el.className='ice';
      const sz=rnd(28,56);el.style.width=sz+'px';el.style.height=sz*.7+'px';
      const it={el,x:rnd(30,70),y:rnd(-20,0),vy:rnd(.08,.22),vx:rnd(-.04,.04),sz};
      el.style.left=it.x+'%';el.style.top=it.y+'%';river.appendChild(el);ices.push(it);
    };
    for(let i=0;i<5;i++)mkIce();
    const tick=(now)=>{
      if(won||!inGame||CUR!=='stop')return;
      const dt=Math.min(40,now-t0);t0=now;
      ices.forEach(it=>{
        it.y+=it.vy*dt*.06;it.x+=it.vx*dt*.06;
        if(it.y>110){it.y=-15;it.x=rnd(28,72)}
        it.el.style.left=it.x+'%';it.el.style.top=it.y+'%';
        if(Math.abs(it.x-x)<6 && Math.abs(it.y-y)<8){
          SFX.splash();x=22;y=50;place();toast('Ice! Try again.',1400);
        }
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    onTap($('#pole',g),()=>{
      if(won)return;
      SFX.whoosh();x=Math.min(84,x+9);y+=rnd(-4,4);y=clamp(y,28,72);place();
      if(x>=80){won=true;SFX.cheer();$('#stopArt').style.opacity='';coda()}
    });
  };
  const coda=()=>{
    $('#stopArt').style.backgroundImage='url(assets/allegheny.jpg)';
    const say='They made it across. It was a hard, cold trip. Later George was a young officer in a hard war in these same woods. He made mistakes, and he learned from them. He was learning how to lead.';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>They made it</b><span>${say}</span></div></div></div>`;
    renderDock(s,{title:'Young Soldier',line:'A hard trip, and a young leader in the making.',hidePlay:true,say});
    onTap($('.mini-speak',g),()=>speak(say,$('.mini-speak',g)));
    speak(say,$('#helpBtn'));
    finishStop(s,'They made it across!');
  };
  intro();
}

/* ----- Mount Vernon ----- */
function gameVernon(g,s){
  const spots=[
    {id:'house', title:'The house', art:'vernon-west.jpg', say:'This is the west front of Mount Vernon, the side visitors still walk up to today. George kept building and changing the house for many years.'},
    {id:'river', title:'The river lawn', art:'vernon-east.jpg', say:'The other side looks over the Potomac River. George loved this view. Ships could come right up to the farm.'},
    {id:'barn', title:'The 16-sided barn', art:'barn.jpg', say:'George designed a barn with 16 sides! Horses walked in a circle inside to tread the wheat. It was a clever idea.'},
    {id:'martha', title:'Martha', art:'martha.jpg', say:'George married Martha in 1759. She had two children, Patsy and Jacky, and George loved them as his family. Martha was kind, and she ran the house with great care.'}
  ];
  const seen=new Set();
  const say='Tap the four pictures to look around George and Martha\'s farm.';
  const draw=()=>{
    $('#stopArt').style.backgroundImage='url(assets/farmer.jpg)';
    $('#stopArt').classList.add('cover');
    g.innerHTML=`<div class="game-wrap"><h3>A farm on the Potomac</h3><p class="hint">${say}</p>
      <div class="gallery">${spots.map(p=>`<button class="gcard${seen.has(p.id)?' seen':''}" data-id="${p.id}"><span class="pic" style="background-image:url(assets/${p.art});background-position:${p.pos||'center'}"></span><b>${p.title}</b></button>`).join('')}</div></div>`;
    renderDock(s,{title:'Mount Vernon',line:`${seen.size} of 4 places · Tap a picture.`,hidePlay:true,say});
    $$('.gcard',g).forEach(c=>onTap(c,()=>{
      const p=spots.find(x=>x.id===c.dataset.id);
      SFX.tap();c.classList.add('seen');seen.add(p.id);
      $('#stopArt').style.backgroundImage=`url(assets/${p.art})`;
      openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url(assets/${p.art})"></div><div class="ph-body">${speakBtnHTML()}<p><b>${p.title}.</b> ${p.say}</p></div>`,'photo');
      onTap($('.mini-speak',$('#modal')),()=>speak(p.say,$('.mini-speak',$('#modal'))));
      speak(p.say,$('#helpBtn'));
      closeModal.cb=()=>{if(seen.size>=4&&!DONE.has(s.id)){finishStop(s,'A beautiful farm by the river.');}draw()};
    }));
    speak(say,$('#helpBtn'));
  };
  draw();
}

/* ----- Commander ----- */
function gameCommand(g,s){
  const camps=[
    {id:'boston', title:'Boston, 1776', art:'dorchester.jpg', pos:'center 12%', say:'George and the army put big guns on a hill called Dorchester Heights, looking over Boston. When the British saw the guns, they left the city. A victory without a huge battle.',
     more:null},
    {id:'del', title:'The Delaware, 1776', art:'delaware.jpg', say:'On a stormy Christmas night, George led boats across an icy river. In the morning they surprised the enemy at Trenton. It gave the tired army new hope.',
     more:{href:'../delaware/', name:'Crossing the Delaware', line:'Want to cross the river yourself?'}},
    {id:'vf', title:'Valley Forge, 1777', art:'valley.jpg', say:'A long, cold winter. The army was hungry and cold, but they stayed together and trained. A friend from Prussia, Baron von Steuben, helped them practice. In the spring they were stronger.',
     more:{href:'../valley-forge/', name:'Valley Forge Winter', line:'Want to help the camp?'}},
    {id:'york', title:'Yorktown, 1781', art:'yorktown.jpg', say:'The last great fight of the war. French friends helped on land and at sea. The British general surrendered, and the long war was nearly over. This painting by John Trumbull shows that day.',
     more:null}
  ];
  const seen=new Set();
  const say='Tap the four pictures. They tell the story of the long war, from Boston to Yorktown.';
  const draw=()=>{
    $('#stopArt').style.backgroundImage='url(assets/trenton.jpg)';
    g.innerHTML=`<div class="game-wrap"><h3>Four moments</h3><p class="hint">${say}</p>
      <div class="gallery">${camps.map(p=>`<button class="gcard${seen.has(p.id)?' seen':''}" data-id="${p.id}"><span class="pic" style="background-image:url(assets/${p.art});background-position:${p.pos||'center'}"></span><b>${p.title}</b></button>`).join('')}</div></div>`;
    renderDock(s,{title:'The Commander',line:`${seen.size} of 4 · Tap a painting.`,hidePlay:true,say});
    $$('.gcard',g).forEach(c=>onTap(c,()=>{
      const p=camps.find(x=>x.id===c.dataset.id);
      SFX.tap();c.classList.add('seen');seen.add(p.id);
      $('#stopArt').style.backgroundImage=`url(assets/${p.art})`;
      const link=p.more?`<a class="xlink" href="${p.more.href}"><svg><use href="#i-flag"/></svg> ${p.more.name}</a>`:'';
      openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url(assets/${p.art})"></div><div class="ph-body">${speakBtnHTML()}<div><p><b>${p.title}.</b> ${p.say}</p>${link}</div></div>`,'photo');
      onTap($('.mini-speak',$('#modal')),()=>speak(p.say+(p.more?' '+p.more.line:''),$('.mini-speak',$('#modal'))));
      const xl=$('.xlink',$('#modal')); if(xl) guardLink(xl);
      speak(p.say,$('#helpBtn'));
      closeModal.cb=()=>{if(seen.size>=4&&!DONE.has(s.id)){finishStop(s,'From Boston to Yorktown!');}draw()};
    }));
    speak(say,$('#helpBtn'));
  };
  draw();
}

/* ----- Giving up power ----- */
function gamePower(g,s){
  const say='The war was over. George was the most famous man in America. Some people wanted him to keep the army, or even be a king. What did George do?';
  const draw=()=>{
    $('#stopArt').style.backgroundImage='url(assets/farewell.jpg)';
    $('#stopArt').classList.add('cover');
    g.innerHTML=`<div class="game-wrap"><h3>What did George do?</h3><p class="hint">${say}</p>
      <div class="choices">
        <button class="choice" data-k="0"><span class="pic icon"><svg><use href="#i-crown"/></svg></span><b>Stay in charge forever, like a king.</b></button>
        <button class="choice" data-k="1"><span class="pic icon"><svg><use href="#i-scroll"/></svg></span><b>Give the power back, and go home.</b></button>
      </div></div>`;
    renderDock(s,{title:'Giving Up Power',line:'Choose what George did.',hidePlay:true,say});
    $$('.choice',g).forEach(c=>onTap(c,()=>{
      if(c.dataset.k==='1'){c.classList.add('good');SFX.chime();setTimeout(win,500)}
      else{c.classList.add('bad');SFX.oops();const t='That is what a king might do. George chose a braver way. Try again.';toast(t,2200);speak(t,$('#helpBtn'));setTimeout(()=>c.classList.remove('bad'),450)}
    }));
    speak(say,$('#helpBtn'));
  };
  const win=()=>{
    $('#stopArt').style.backgroundImage='url(assets/resign.jpg)';
    const end='At Annapolis, in 1783, George stood before Congress and gave his command back. Then he went home to Mount Vernon. People around the world were amazed. A winning general who would not be a king!';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>He gave it back</b><span>${end}</span></div></div></div>`;
    renderDock(s,{title:'Giving Up Power',line:'A winning general who would not be a king.',hidePlay:true,say:end});
    onTap($('.mini-speak',g),()=>speak(end,$('.mini-speak',g)));
    speak(end,$('#helpBtn'));
    finishStop(s,'He gave the power back!');
  };
  draw();
}

/* ----- First president ----- */
function gamePres(g,s){
  let phase=0;
  const intro=()=>{
    $('#stopArt').style.backgroundImage='url(assets/inauguration.jpg)';
    $('#stopArt').classList.add('cover');
    const say='In 1789, in New York City, George became the first president of the United States. He put his hand out and made a promise to the country. Tap the hand to make a promise too.';
    g.innerHTML=`<div class="game-wrap"><h3>A promise</h3><p class="hint">${say}</p>
      <div class="oath"><button class="hand" id="hand" aria-label="Make a promise">✋</button><b>I promise to do my very best for our country.</b></div></div>`;
    renderDock(s,{title:'First President',line:'Tap the hand to make a promise.',hidePlay:true,say});
    onTap($('#hand',g),()=>{SFX.bell();$('#hand',g).classList.add('up');speak('I promise to do my very best for our country.',$('#helpBtn'));setTimeout(jobs,900)});
    speak(say,$('#helpBtn'));
  };
  const jobs=()=>{
    const items=[
      {ok:true, t:'Work for fair laws.', ico:'i-scroll'},
      {ok:true, t:'Try to keep peace.', ico:'i-flag'},
      {ok:true, t:'Be a good example.', ico:'i-star'},
      {ok:false, t:'Wear a crown and rule forever.', ico:'i-crown'}
    ];
    const got=new Set();
    const say='A president has hard jobs. Tap the three good ones. Leave the crown alone!';
    const draw=()=>{
      $('#stopArt').style.backgroundImage='url(assets/lansdowne.jpg)';
      $('#stopArt').classList.remove('cover');
      g.innerHTML=`<div class="game-wrap"><h3>What does a president do?</h3><p class="hint">${say}</p>
        <div class="choices">${items.map((it,k)=>`<button class="choice${got.has(k)?' good':''}" data-k="${k}"><span class="pic icon"><svg><use href="#${it.ico}"/></svg></span><b>${it.t}</b></button>`).join('')}</div></div>`;
      renderDock(s,{title:'First President',line:`${got.size} of 3 good jobs.`,hidePlay:true,say});
      $$('.choice',g).forEach(c=>onTap(c,()=>{
        const it=items[+c.dataset.k];
        if(!it.ok){c.classList.add('bad');SFX.oops();const t='No crown! George would not be a king.';toast(t,1800);speak(t,$('#helpBtn'));setTimeout(()=>c.classList.remove('bad'),450);return}
        if(got.has(+c.dataset.k))return;
        c.classList.add('good');got.add(+c.dataset.k);SFX.chime();
        if(got.size>=3) setTimeout(coda,600);
      }));
    };
    draw();speak(say,$('#helpBtn'));
  };
  const coda=()=>{
    $('#stopArt').style.backgroundImage='url(assets/lansdowne.jpg)';
    const say='This famous painting is called the Lansdowne portrait. George served as president two times. Then he said no to a third time, and went home. He still did not want too much power.';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>Two times, then home</b><span>${say}</span></div></div></div>`;
    renderDock(s,{title:'First President',line:'Two terms, then he said no to a third.',hidePlay:true,say});
    onTap($('.mini-speak',g),()=>speak(say,$('.mini-speak',g)));
    speak(say,$('#helpBtn'));
    finishStop(s,'The first president!');
  };
  intro();
}

/* ----- Coming home ----- */
function gameHome(g,s){
  const spots=[
    {id:'family', title:'The family', art:'family.jpg', say:'This painting shows George and Martha with her grandchildren. After the presidency, George was glad to be a family man and a farmer again.'},
    {id:'farmer', title:'The farmer', art:'farmer.jpg', say:'George loved farm work — the fields, the horses, the river. He said he would rather be at Mount Vernon than anywhere else in the world.'},
    {id:'house', title:'Home', art:'vernon-east.jpg', say:'He lived out his days at Mount Vernon, looking over the Potomac. He died at home in 1799, when he was 67. The country still remembers him.'}
  ];
  const seen=new Set();
  const say='George went home. Tap the pictures, then hear the words a friend used to remember him.';
  const draw=()=>{
    $('#stopArt').style.backgroundImage='url(assets/family.jpg)';
    $('#stopArt').classList.add('cover');
    g.innerHTML=`<div class="game-wrap"><h3>Home to Mount Vernon</h3><p class="hint">${say}</p>
      <div class="gallery">${spots.map(p=>`<button class="gcard${seen.has(p.id)?' seen':''}" data-id="${p.id}"><span class="pic" style="background-image:url(assets/${p.art});background-position:${p.pos||'center'}"></span><b>${p.title}</b></button>`).join('')}</div></div>`;
    renderDock(s,{title:'Coming Home',line:`${seen.size} of 3 · Then a last sentence.`,hidePlay:true,say});
    $$('.gcard',g).forEach(c=>onTap(c,()=>{
      const p=spots.find(x=>x.id===c.dataset.id);
      SFX.tap();c.classList.add('seen');seen.add(p.id);
      $('#stopArt').style.backgroundImage=`url(assets/${p.art})`;
      openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url(assets/${p.art})"></div><div class="ph-body">${speakBtnHTML()}<p><b>${p.title}.</b> ${p.say}</p></div>`,'photo');
      onTap($('.mini-speak',$('#modal')),()=>speak(p.say,$('.mini-speak',$('#modal'))));
      speak(p.say,$('#helpBtn'));
      closeModal.cb=()=>{if(seen.size>=3) coda(); else draw()};
    }));
    speak(say,$('#helpBtn'));
  };
  const coda=()=>{
    $('#stopArt').style.backgroundImage='url(assets/vernon-east.jpg)';
    const end='A friend named Henry Lee said George was first in war, first in peace, and first in the hearts of his countrymen. You walked all of his life, from a boy on a Virginia farm to the first president. Well done!';
    g.innerHTML=`<div class="beats"><div class="cap">${speakBtnHTML()}<div><b>First in the hearts of his countrymen</b><span>${end}</span></div></div></div>`;
    renderDock(s,{title:'Coming Home',line:'You walked all of George\'s life.',hidePlay:true,say:end});
    onTap($('.mini-speak',g),()=>speak(end,$('.mini-speak',g)));
    speak(end,$('#helpBtn'));
    if(!DONE.has(s.id)) finishStop(s,'You walked all of George\'s life!');
    else {SFX.cheer();confetti(70)}
  };
  draw();
}

/* ========== boot ========== */
paintHome();
window.__ready=true;
