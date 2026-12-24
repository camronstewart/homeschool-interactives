'use strict';
/* ---------- shared scene pieces ---------- */
// stone stable built into a hillside, opening facing us
function stableShape(){
  return `<path d="M-40 470C-20 300 120 210 330 190C560 170 760 250 800 470Z" fill="#6b5a40"/>
  <path d="M-40 470C-20 300 120 210 330 190C560 170 760 250 800 470Z" fill="#000" opacity=".08"/>
  <path d="M40 470V330C40 250 150 210 260 214C330 150 520 150 600 220C700 230 740 290 740 340V470Z" fill="url(#gStoneDk)" stroke="#8d7854" stroke-width="4"/>
  <path d="M120 470V350C120 280 210 250 300 262C360 220 480 222 530 270C620 280 650 330 650 360V470Z" fill="url(#gCave)"/>
  <path d="M150 470V360C150 310 220 284 300 292C360 262 470 262 510 296C590 304 620 340 620 366V470Z" fill="#4a3324"/>
  <g stroke="#8d7854" stroke-width="3" opacity=".7" fill="none"><path d="M60 400H118M80 350H130M200 240H260M560 250H640M680 330H730M660 410H735M300 180V214"/></g>
  <path d="M250 214L330 150L420 150" stroke="#7a6646" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M300 262V470M470 256V300" stroke="#5a3a1f" stroke-width="14"/>
  <path d="M290 262H480" stroke="#5a3a1f" stroke-width="16" stroke-linecap="round"/>
  <path d="M300 270L470 262" stroke="#000" stroke-opacity=".0"/>
  `;
}
// small Bethlehem town on a far hill
function townFar(x,y,s=1){const r=srnd(11);let b='';for(let i=0;i<9;i++){const bx=i*46+r()*10,by=-r()*26,w=34+r()*16,h=30+r()*26;b+=`<rect x="${bx}" y="${by-h}" width="${w}" height="${h+30}" fill="#d9c9a6"/><rect x="${bx}" y="${by-h}" width="${w}" height="8" fill="#bfa97f"/>`;if(i%3===0)b+=`<rect x="${bx+w*.35}" y="${by-h-14}" width="${w*.3}" height="16" fill="#cdb991"/>`}
  let win='';for(let i=0;i<12;i++)win+=`<rect x="${10+r()*400}" y="${-r()*30-6}" width="6" height="8" fill="#ffd98c" opacity=".9"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${b}${win}</g>`;
}
// temple facade (used on home hero)
function templeFront(x,y,s=1){let cols='';for(let i=0;i<6;i++)cols+=ART.column(40+i*64,0,170,34);
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="0" width="420" height="26" fill="url(#gStoneDk)"/><rect x="10" y="-20" width="380" height="22" fill="url(#gStone)"/>
  <rect x="30" y="-190" width="340" height="170" fill="#e6d6b2"/>${cols}
  <path d="M0-206L200-320L400-206Z" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/><path d="M20-214H380" stroke="#c9a24a" stroke-width="6"/>
  <rect x="170" y="-120" width="60" height="120" fill="#5a3f26"/></g>`;
}

/* ---------- 1. Inside the Manger: Hidden Symbols ---------- */
const MANGER_ITEMS=[
 {id:'town',n:1,x:300,y:470,title:'Bethlehem',sub:'“House of Bread”',
  text:'The little town of Bethlehem means “House of Bread.” Jesus said, “I am the bread of life” (John 6:35). Every week, when we take the sacrament, we remember Him with bread.',
  say:'Look at the little town of Bethlehem. Bethlehem means House of Bread. Jesus said, I am the bread of life. Every week, when we take the sacrament, we remember Him with bread.'},
 {id:'manger',n:2,x:640,y:760,title:'The Manger',sub:'A humble feeding trough',
  text:'A manger is a feeding trough where animals eat. Baby Jesus was laid in a manger (Luke 2:7). The One who feeds and nourishes our souls came in the humblest place.',
  say:'This is the manger. A manger is a feeding trough, where animals eat their food. Baby Jesus was laid in a manger. The One who feeds and nourishes our souls came in the humblest place.'},
 {id:'swaddle',n:3,x:560,y:690,title:'Swaddling Cloths',sub:'Wrapped with tender love',
  text:'Mary wrapped baby Jesus snugly in swaddling cloths, strips of soft linen (Luke 2:7). It was a sign for the shepherds. Later, His body was wrapped in clean linen (Luke 23:53). He knows how to care for us, tenderly.',
  say:'See the swaddling cloths. Mary wrapped baby Jesus snugly in soft linen cloths, with tender love and care. That was the sign the shepherds were told to look for. Later, His body was wrapped in clean linen. Jesus knows how to care for us, tenderly.'},
 {id:'lambs',n:4,x:1230,y:760,title:'Shepherds & Lambs',sub:'The Lamb of God',
  text:'Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, the Lamb of God (John 1:29).',
  say:'Here are the shepherds and their lambs. Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, Jesus, the Lamb of God.'},
 {id:'star',n:5,x:1060,y:150,title:'The Star',sub:'Light of the World',
  text:'A bright new star shone over Bethlehem on the night Jesus was born. Jesus said, “I am the light of the world” (John 8:12). His light shines in darkness, and the darkness cannot put it out.',
  say:'Look up at the bright star. A new star shone over Bethlehem on the night Jesus was born. Jesus said, I am the light of the world. His light shines in darkness, and the darkness cannot put it out.'},
 {id:'gifts',n:6,x:880,y:790,title:'Frankincense & Myrrh',sub:'Gifts of the Wise Men',
  text:'Later, Wise Men brought gifts: gold, frankincense and myrrh (Matthew 2:11). Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to His Atonement and burial.',
  say:'These jars hold frankincense and myrrh. Later, Wise Men brought gifts of gold, frankincense, and myrrh. Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to the Atonement of Jesus Christ.'}
];
const MANGER_DONE='You found all six hidden symbols! The town, the manger, the cloths, the lambs, the star, and the gifts all point to Jesus Christ. He is the Bread of Life, the Lamb of God, and the Light of the World.';

function mangerScene(withHots=true){
  let s=ART.defs+`<rect width="1600" height="1000" fill="url(#gNight)"/>`+ART.stars(150,3,1600,620);
  s+=ART.bethStar(1060,150,1.05);
  s+=`<path d="M0 520C200 440 420 470 640 440C900 400 1200 470 1600 420V1000H0Z" fill="url(#gHillFar)"/>`;
  s+=townFar(120,470,.9);
  // Bethlehem label stone
  s+=`<g transform="translate(300 520)"><path d="M-70 0V-34C-70-60 70-60 70-34V0Z" fill="url(#gStone)" stroke="#8d7854" stroke-width="3"/><text y="-18" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="24" font-weight="700" fill="#5a4326" letter-spacing="2">BETHLEHEM</text></g>`;
  s+=`<path d="M0 640C300 580 620 640 960 600C1240 566 1420 620 1600 590V1000H0Z" fill="url(#gHill)"/>`;
  s+=`<path d="M0 760C400 720 1000 760 1600 720V1000H0Z" fill="url(#gGround)"/>`;
  // stable
  s+=`<g transform="translate(300 330)">`+stableShape()+`</g>`;
  // warm glow inside the stable
  s+=`<ellipse cx="690" cy="690" rx="260" ry="190" fill="url(#gWarmGlow)" opacity=".85"/>`;
  // hay
  s+=`<path d="M470 790C520 750 640 740 720 760C800 740 880 760 900 790C860 810 520 812 470 790Z" fill="#d9b767"/><path d="M500 780l30-16M560 770l30-10M760 768l30 10M820 776l24-12" stroke="#b3924a" stroke-width="3"/>`;
  // animals peeking
  s+=`<g transform="translate(880 640)"><ellipse cx="0" cy="0" rx="46" ry="30" fill="#8b6a4a"/><ellipse cx="36" cy="-14" rx="26" ry="22" fill="#9a7654"/><ellipse cx="58" cy="-6" rx="14" ry="10" fill="#c9a585"/><circle cx="44" cy="-20" r="3" fill="#221"/><path d="M22-32L14-52M50-34L60-54" stroke="#6b4f36" stroke-width="6" stroke-linecap="round"/></g>`;
  // Mary kneeling and Joseph standing behind
  s+=ART.person(440,800,1.15,{robe:'#8a6a45',robe2:'#6b4f30',head:'#c9b48a',beard:'#5a3d26',staff:true});
  s+=ART.mary(520,806,1.1);
  // manger with baby
  s+=ART.trough(560,690,1.05);
  s+=ART.baby(592,690,1.0);
  // gifts
  s+=ART.goldbox(846,812,.9)+ART.jar(890,814,.95,'#c9a06a','#9a7444')+ART.jar(930,812,.85,'#7d8a5a','#586338');
  // olive tree
  s+=ART.olive(1110,720,.9);
  // shepherds and sheep
  s+=ART.person(1190,780,1.1,{robe:'#7d6a4a',robe2:'#5d4d33',head:'#b5493a',staff:true,beard:'#3e2c1e'});
  s+=ART.person(1420,760,.95,{robe:'#5f6f86',robe2:'#46536a',head:'#e3d3ad',staff:true});
  s+=ART.sheep(1290,830,1)+ART.sheep(1520,830,.9,true)+ART.lamb(1225,850,.95)+ART.lamb(1360,860,.8);
  // campfire glow near shepherds
  s+=`<g transform="translate(1330 800)"><ellipse rx="70" ry="30" fill="url(#gWarmGlow)" opacity=".7"/><path d="M-16 0L16 0M-10 4L12-6M-12-6L10 4" stroke="#5a3a1f" stroke-width="6" stroke-linecap="round"/><path d="M0-4C-8-16-2-26 0-36C4-26 10-18 6-6Z" fill="url(#gFlame)"/></g>`;
  if(withHots)MANGER_ITEMS.forEach(it=>{s+=ART.hotspot(it.id,it.x,it.y,it.n)});
  return s;
}

const MG={found:new Set(),cur:null};
function mgPanelIntro(){
  $('#mgPanel').innerHTML=`<div class="p-head"><h2>Inside the Manger</h2>${speakBtnHTML()}</div>
   <p class="p-lead">Tap the glowing circles to uncover six hidden symbols of the night Jesus was born.</p>
   <div class="p-list">${MANGER_ITEMS.map(it=>`<button class="p-item${MG.found.has(it.id)?' done':''}" data-hot="${it.id}"><span class="p-num">${MG.found.has(it.id)?'✓':it.n}</span><span>${it.title}</span></button>`).join('')}</div>
   <div class="p-count">${MG.found.size} of 6 found</div>`;
  mgBindPanel();
}
function mgPanelItem(it){
  $('#mgPanel').innerHTML=`<div class="p-head"><div><h2>${it.title}</h2><div class="p-sub">${it.sub}</div></div>${speakBtnHTML()}</div>
   <p class="p-text">${it.text}</p>
   <div class="p-list small">${MANGER_ITEMS.map(x=>`<button class="p-item${MG.found.has(x.id)?' done':''}${x.id===it.id?' cur':''}" data-hot="${x.id}"><span class="p-num">${MG.found.has(x.id)?'✓':x.n}</span><span>${x.title}</span></button>`).join('')}</div>
   <div class="p-foot"><button class="p-back" data-back>All symbols</button><div class="p-count">${MG.found.size} of 6 found</div></div>`;
  mgBindPanel();
}
function mgBindPanel(){const p=$('#mgPanel');
  onTap($('.mini-speak',p),e=>{const it=MG.cur;speak(it?it.say:$('#v-manger').dataset.help||VIEWS.manger.help,$('.mini-speak',p))});
  $$('.p-item',p).forEach(b=>onTap(b,()=>mgPick(b.dataset.hot)));
  const bk=$('[data-back]',p);if(bk)onTap(bk,()=>{MG.cur=null;SFX.tap();mgPanelIntro()});
}
function mgMark(){$$('#mgSvg .hot').forEach(h=>h.classList.toggle('found',MG.found.has(h.dataset.hot)))}
function mgPick(id){const it=MANGER_ITEMS.find(x=>x.id===id);if(!it)return;MG.cur=it;const isNew=!MG.found.has(id);MG.found.add(id);
  mgMark();mgPanelItem(it);SFX.chime();
  const btn=$('#mgPanel .mini-speak');
  if(isNew&&MG.found.size===MANGER_ITEMS.length){sparkles(50);setTimeout(()=>SFX.finish(),500);speak(it.say+' '+MANGER_DONE,btn)}
  else speak(it.say,btn);
}
function mgInit(){const svg=$('#mgSvg');if(!svg.dataset.built){svg.innerHTML=mangerScene(true);svg.dataset.built=1;
  $$('.hot',svg).forEach(h=>{onTap(h,()=>mgPick(h.dataset.hot));h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mgPick(h.dataset.hot)}})})}
  mgMark();if(MG.cur)mgPanelItem(MG.cur);else mgPanelIntro();
}
registerView('manger',{t:'Inside the Manger',ico:'i-manger',help:'This is Bethlehem, the night Jesus was born. Tap the glowing numbered circles to find six hidden symbols, and hear what each one teaches us about Him.',enter:mgInit});
