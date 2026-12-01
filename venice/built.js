'use strict';
const BTABS=[
  {id:'gondola',label:'The Gondola',ico:'i-boat'},
  {id:'piles',label:'Wooden Posts',ico:'i-post'},
  {id:'acqua',label:'Acqua Alta',ico:'i-water'}
];
let btCur='gondola';
const FerroParts=[
  {id:'hat',title:"The Doge's hat",say:'The curl at the very top is like the hat the Doge used to wear.',t:8,l:38,w:28,h:22},
  {id:'teeth',title:'Six teeth',say:'The six teeth stand for the six parts of the city of Venice, called sestieri.',t:28,l:8,w:50,h:36},
  {id:'canal',title:'The Grand Canal',say:'The long S-shaped blade at the bottom is the Grand Canal, the watery main street we just rode.',t:68,l:8,w:70,h:24}
];

function pileSVG(n){
  // cutaway: sky, house, stone platform, water, mud, piles
  const piles=[];
  for(let i=0;i<n;i++){
    const x=70+i*28;
    piles.push(`<rect x="${x}" y="210" width="14" height="200" rx="3" fill="#6a4a28"/>
      <rect x="${x+2}" y="210" width="4" height="200" fill="#8a6a40" opacity=".5"/>`);
  }
  return `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMax meet" style="width:100%;height:100%;background:linear-gradient(#7eb6d4 0 160px,#c9b48a 160px 230px,#3b6e86 230px 340px,#6b4f2e 340px 520px)">
    <rect x="0" y="0" width="800" height="160" fill="#8ec4e0"/>
    <rect x="0" y="160" width="800" height="70" fill="#d7c39a"/>
    <!-- water -->
    <rect x="0" y="230" width="800" height="120" fill="#2f6d86" opacity=".85"/>
    <path d="M0 230 c40 8 80-8 120 0 s80-8 120 0 80 8 120 0 80-8 120 0 80 8 120 0 80-8 120 0 80 8 80 0 v20 H0Z" fill="#3e8aa3"/>
    <!-- mud -->
    <rect x="0" y="340" width="800" height="180" fill="#5a4024"/>
    ${piles.join('')}
    <!-- stone platform -->
    <rect x="50" y="188" width="${Math.max(80,n*28+40)}" height="28" fill="#b9b3a6" stroke="#7a7468" stroke-width="2"/>
    <rect x="50" y="176" width="${Math.max(80,n*28+40)}" height="14" fill="#8a8680"/>
    <!-- house appears after a few piles -->
    ${n>=4?`<g transform="translate(70,40)">
      <rect x="20" y="70" width="160" height="70" fill="#c45c3e"/>
      <polygon points="10,70 100,18 190,70" fill="#6a2a1c"/>
      <rect x="40" y="90" width="28" height="28" fill="#87c8e8"/>
      <rect x="130" y="90" width="28" height="28" fill="#87c8e8"/>
      <rect x="85" y="100" width="24" height="40" fill="#3a2414"/>
    </g>`:''}
    <text x="400" y="30" text-anchor="middle" fill="#1c2830" font-size="22" font-family="Georgia">Venice stands on a forest of wooden posts</text>
    <text x="20" y="154" fill="#1c2830" font-size="14" font-family="Nunito,sans-serif">stone platform</text>
    <text x="20" y="280" fill="#eaf6fb" font-size="14">water — the wood stays wet, with no air to make it rot</text>
    <text x="20" y="400" fill="#f3e6d0" font-size="14">mud of the lagoon</text>
  </svg>`;
}

function lopsidedSVG(straight){
  // top-down gondola: lopsided (real) vs straight (veers)
  const skew=straight?0:16;
  return `<svg viewBox="0 0 640 280" style="width:100%;height:100%">
    <rect width="640" height="280" fill="#1e5a6c"/>
    <path d="M0 150 c80-8 160 8 240 0 s160-8 240 0 160 8 160 0" stroke="#8fd4e0" stroke-width="3" fill="none" opacity=".4"/>
    <g transform="translate(80,140)">
      <path d="M0 0 C 40 ${-22-skew}, 140 ${-20-skew}, 240 -8 C 300 0, 360 6, 440 0 C 360 18, 300 14, 240 12 C 140 ${16-skew/2}, 40 ${14-skew/2}, 0 0 Z" fill="#141416" stroke="#c9a44a" stroke-width="2"/>
      <path d="M8 -6 L 4 -36 L 14 -8" fill="#d0d4da"/>
      <circle cx="300" cy="-4" r="6" fill="#c45c3e"/>
    </g>
    ${straight?`<path d="M80 140 Q 260 80, 560 40" fill="none" stroke="#e07a2a" stroke-width="4" stroke-dasharray="8 6"/>
      <text x="320" y="36" fill="#ffd98c" font-size="18" font-family="Georgia" text-anchor="middle">A straight boat with one oar turns in a circle!</text>`:
      `<path d="M80 140 L 600 140" fill="none" stroke="#9ee0a0" stroke-width="4" stroke-dasharray="8 6"/>
      <text x="320" y="36" fill="#ffd98c" font-size="18" font-family="Georgia" text-anchor="middle">Built a little lopsided, it goes straight with one oar.</text>`}
  </svg>`;
}

function renderBuilt(id){
  btCur=id;
  $$('#btBar .bt-btn').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
  const stage=$('#btStage');
  if(id==='gondola'){
    stage.innerHTML=`<div class="bt-panel on">
      <div class="bt-vis" id="btVis">
        <img src="assets/gondola.jpg" alt="A gondola on the Grand Canal" id="btMainImg">
        <div class="bt-tools">
          <button id="btWhy">Why is it crooked?</button>
          <button id="btFerro">The ferro</button>
          <button id="btSquero">The workshop</button>
        </div>
      </div>
      <div class="bt-words" id="btWords">${speakBtnHTML()}<div><h3>The gondola</h3><p>A gondola is long, black, and built just for Venice. The gondolier stands at the back and rows with one oar.</p></div></div>
    </div>`;
    const say0='A gondola is long, black, and built just for Venice. The gondolier stands at the back and rows with one oar. Look carefully: the boat is not the same on both sides. It is built a little lopsided on purpose.';
    bindSpeak($('#btWords'),say0);
    let mode='photo';
    onTap($('#btWhy'),()=>{
      SFX.tap();mode='lop';
      let straight=false;
      const vis=$('#btVis');
      const draw=()=>{vis.querySelector('.bt-art')?.remove();vis.querySelector('img')&& (vis.querySelector('img').style.display='none');
        let art=vis.querySelector('.bt-art');if(!art){art=document.createElement('div');art.className='bt-art';vis.insertBefore(art,vis.querySelector('.bt-tools'))}
        art.innerHTML=lopsidedSVG(straight);
      };
      draw();
      const words='A gondolier uses just one oar, on the right side. If the boat were perfectly even, that one oar would push it in a circle. So builders make the left side a little longer and the boat a little crooked. Then one oar sends it straight down the canal. Tap the button to see what a straight boat would do.';
      $('#btWords').innerHTML=`${speakBtnHTML()}<div><h3>Why is it crooked?</h3><p>${words}</p></div>`;
      bindSpeak($('#btWords'),words);speak(words,$('#btWords').querySelector('.mini-speak'));
      $('#btWhy').textContent=straight?'Show the real gondola':'Show a straight boat';
      onTap($('#btWhy'),()=>{straight=!straight;SFX.tap();draw();$('#btWhy').textContent=straight?'Show the real gondola':'Show a straight boat'});
    });
    onTap($('#btFerro'),()=>{
      SFX.tap();
      const vis=$('#btVis');
      vis.querySelector('img').src='assets/ferro2.jpg';vis.querySelector('img').style.display='block';vis.querySelector('img').style.objectFit='contain';vis.querySelector('img').style.background='#1a2430';
      vis.querySelector('.bt-art')?.remove();
      FerroParts.forEach(p=>{
        const h=document.createElement('button');h.className='ferro-hot';
        h.style.top=p.t+'%';h.style.left=p.l+'%';h.style.width=p.w+'%';h.style.height=p.h+'%';
        vis.insertBefore(h,vis.querySelector('.bt-tools'));
        onTap(h,()=>{SFX.tap();$$('.ferro-hot',vis).forEach(x=>x.classList.remove('on'));h.classList.add('on');
          $('#btWords').innerHTML=`${speakBtnHTML()}<div><h3>${p.title}</h3><p>${p.say}</p></div>`;
          bindSpeak($('#btWords'),p.title+'. '+p.say);speak(p.title+'. '+p.say,$('#btWords').querySelector('.mini-speak'));
        });
      });
      const words='The ferro is the iron blade at the front of the gondola. Tap the parts to hear what they stand for.';
      $('#btWords').innerHTML=`${speakBtnHTML()}<div><h3>The ferro</h3><p>${words}</p></div>`;
      bindSpeak($('#btWords'),words);speak(words,$('#btWords').querySelector('.mini-speak'));
    });
    onTap($('#btSquero'),()=>openPhoto('assets/squero.jpg','The squero','A squero is a little wooden yard by the water. Builders still make and mend gondolas here, almost the same way they did hundreds of years ago.'));
  }
  if(id==='piles'){
    let n=0;
    stage.innerHTML=`<div class="bt-panel on">
      <div class="bt-vis" id="btVis">${pileSVG(0)}<div class="bt-tools"><button id="btDrive">Drive a post</button><button id="btDriveMany">Drive a row</button></div></div>
      <div class="bt-words" id="btWords">${speakBtnHTML()}<div><h3>A city on wooden posts</h3><p>Venice is not built on dry ground. Under every house is a forest of wooden posts, driven down into the mud of the lagoon.</p></div></div>
    </div>`;
    const words0='Venice is not built on dry ground. Under every house is a forest of wooden posts, driven down into the mud of the lagoon. The water keeps the wood wet, so there is no air for rot. Then builders lay a stone platform on top, and a house on the stone. Tap Drive a post to build one.';
    bindSpeak($('#btWords'),words0);
    const vis=$('#btVis');
    function draw(){const tools=vis.querySelector('.bt-tools');vis.innerHTML=pileSVG(n);vis.appendChild(tools)}
    onTap($('#btDrive'),()=>{n=Math.min(18,n+1);SFX.hammer();draw();if(n===4){SFX.chime();const w='Now the stone platform can hold a house! The wood stays strong under the water because it never dries out.';$('#btWords').innerHTML=`${speakBtnHTML()}<div><h3>The house can stand</h3><p>${w}</p></div>`;bindSpeak($('#btWords'),w);speak(w,$('#btWords').querySelector('.mini-speak'))}if(n===18)SFX.cheer()});
    onTap($('#btDriveMany'),()=>{const add=()=>{if(n>=18){SFX.cheer();return}n++;SFX.hammer();draw();if(n===4){const w='Now the stone platform can hold a house! The wood stays strong under the water because it never dries out.';$('#btWords').innerHTML=`${speakBtnHTML()}<div><h3>The house can stand</h3><p>${w}</p></div>`;bindSpeak($('#btWords'),w)}if(n<18)setTimeout(add,140)};add()});
  }
  if(id==='acqua'){
    stage.innerHTML=`<div class="bt-panel on">
      <div class="bt-vis">
        <div class="acqua-wrap">
          <img src="assets/acqua.jpg" alt="Acqua alta in St. Mark's Square" id="acqImg">
          <div class="acqua-water" id="acqWater" style="height:18%"></div>
          <input class="acqua-slider" id="acqSlide" type="range" min="0" max="70" value="18" aria-label="Raise the water">
        </div>
        <div class="bt-tools acqua-tools"><button id="btWalk">The walkways</button><button id="btSay">Say acqua alta</button></div>
      </div>
      <div class="bt-words" id="btWords">${speakBtnHTML()}<div><h3>Acqua alta</h3><p>Sometimes the sea comes up into the square. Venetians call it acqua alta — high water. Slide to raise the water, then watch it go back down.</p></div></div>
    </div>`;
    const words='Sometimes the sea comes up into St. Mark\'s Square. Venetians call it acqua alta — that means high water. People put on boots and walk on raised boards. It looks surprising, but it is a part of life in a city built on a lagoon. Then the water goes back down.';
    bindSpeak($('#btWords'),words);
    const water=$('#acqWater'), sl=$('#acqSlide');
    sl.addEventListener('input',()=>{water.style.height=sl.value+'%';if(+sl.value>40)SFX.drip()});
    onTap($('#btWalk'),()=>openPhoto('assets/passerelle.jpg','Walkways in the square','When the water rises, Venetians lay out long wooden walkways, like a little high street above the sea. People go to work and school with dry feet.'));
    onTap($('#btSay'),()=>{SFX.tap();speak('acqua alta', $('#btSay'),{lang:'it-IT'});
      setTimeout(()=>speak('Acqua alta means high water.',$('#helpBtn')),1100)});
  }
}

registerView('built',{
  t:'Built on Water',ico:'i-post',
  help:'Three secrets of Venice. First, the gondola is built a little lopsided so one oar can send it straight, and the iron blade at the front is called a ferro. Second, the whole city stands on a forest of wooden posts in the mud. Third, sometimes the sea comes up into the square — acqua alta, high water.',
  enter(){
    const bar=$('#btBar');
    bar.innerHTML=BTABS.map(t=>`<button class="bt-btn" data-id="${t.id}"><svg><use href="#${t.ico}"/></svg>${t.label}</button>`).join('');
    $$('.bt-btn',bar).forEach(b=>onTap(b,()=>{SFX.tap();renderBuilt(b.dataset.id);
      const helps={gondola:'A gondola is long, black, and built just for Venice. Tap the buttons to see why it is crooked, and to look at the ferro at the front.',
        piles:'Tap Drive a post. Under every Venetian house is a forest of wooden posts in the mud. The water keeps the wood from rotting.',
        acqua:'Slide to raise the water in St. Mark\'s Square. This is acqua alta, high water. Then look at the walkways people use.'};
      speak(helps[b.dataset.id],$('#helpBtn'));
    }));
    renderBuilt(btCur);
  }
});
