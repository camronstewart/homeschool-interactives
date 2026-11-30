'use strict';
/* The Giving Tree: every part of the tree gives a gift (after The Ancient Tradition, ep. 24) */
const GIFTS=[
 {k:'wood',name:'Wood',img:'rings.jpg',ref:'Mark 6:3',at:[800,818],say:'The tree gives us wood: for houses, boats, tables, and toys. Jesus grew up learning to work with wood, like Joseph the carpenter.'},
 {k:'shade',name:'Shade and a home',img:'branches.jpg',ref:'Matthew 13:31–32',at:[598,583],say:'Its branches give cool shade on hot days, and a safe home for birds. Jesus said heaven is like a tiny seed that grows into a tree, where the birds come and rest in its branches.'},
 {k:'leaves',name:'Healing leaves',img:'mapleleaves.jpg',ref:'Revelation 22:2 · Genesis 3:7',at:[666,398],say:'The Bible says the leaves of the tree of life are for the healing of the nations. Leaves can be like medicine. And Adam and Eve made their very first clothes from leaves!'},
 {k:'sap',name:'Healing sap',img:'myrrh.jpg',ref:'Jeremiah 8:22',at:[829,684],say:'When a tree gets a cut, sticky sap flows out and seals it, so the tree can heal. Long ago, people used sweet-smelling tree sap, like myrrh, as a healing balm for hurts.'},
 {k:'smell',name:'Gifts for a King',img:'magi.jpg',ref:'Matthew 2:11',at:[1018,499],say:'Frankincense and myrrh are dried tree sap that smells sweet. The wise men brought them, with gold, as gifts to baby Jesus: gifts fit for a King!'},
 {k:'fruit',name:'The sweetest fruit',img:'lehi.jpg',ref:'1 Nephi 8:10–12',at:[934,356],say:'In the Book of Mormon, Lehi dreamed of a tree with white fruit, sweeter than anything he ever tasted. It filled him with great joy, and he wanted his family to taste it too.'}];
const GV_END='Nephi wanted to know what his father\'s tree meant. An angel showed him Mary, holding baby Jesus. The tree means the love of God, the most joyful thing of all. A tree that gives and gives and gives is a picture of Jesus Christ. He gives us healing, shelter, light and life. That is why a Christmas tree can remind us of Him.';
const GV={got:new Set(),built:false};
function gvBuild(){const R=srand(77);const t=leafTree({h:760,seed:8,p:'g',spread:1.25,leafR:80,clusters:46});
 const cl=t.leaves.map(c=>`<circle cx="${f1(c.x)}" cy="${f1(c.y)}" r="${f1(c.r*1.25)}" fill="url(#gvCl)"/>`).join('');
 let dots='';for(const c of t.leaves){for(let i=0;i<9;i++){const a=R()*6.28,r=Math.sqrt(R())*c.r*1.15;dots+=`<use href="#gvLf" transform="translate(${f1(c.x+Math.cos(a)*r)},${f1(c.y+Math.sin(a)*r)}) rotate(${Math.round(R()*360)}) scale(${(1+R()*.8).toFixed(2)})" fill="${['#3d8a3e','#58a547','#2a6a33','#7cc05a'][Math.floor(R()*4)]}"/>`}}
 const fruit=t.leaves.filter((_,i)=>i%2===0).slice(0,22).map((c,i)=>`<g class="gv-fruit" style="animation-delay:${(i*.17).toFixed(2)}s"><circle cx="${f1(c.x)}" cy="${f1(c.y+c.r*.4)}" r="26" fill="url(#gvFg)"/><circle cx="${f1(c.x)}" cy="${f1(c.y+c.r*.4)}" r="13" fill="#fffef6" stroke="#e8dca0" stroke-width="2"/></g>`).join('');
 $('#gvSvg').innerHTML=`<defs>${barkDef('g')}
  <linearGradient id="gvSky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#2b4a7a"/><stop offset=".55" stop-color="#e9a77a"/><stop offset="1" stop-color="#ffe0a8"/></linearGradient>
  <radialGradient id="gvCl" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4f9a48"/><stop offset=".7" stop-color="#2a6a30"/><stop offset="1" stop-color="#1b4a22" stop-opacity=".0"/></radialGradient>
  <radialGradient id="gvFg"><stop offset="0" stop-color="#fffdf0"/><stop offset=".4" stop-color="#fff6c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
  <radialGradient id="gvHalo" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#fff7d0" stop-opacity=".9"/><stop offset="1" stop-color="#fff7d0" stop-opacity="0"/></radialGradient>
  <linearGradient id="gvRiver" x1="0" x2="1"><stop offset="0" stop-color="#8fc6e8"/><stop offset="1" stop-color="#d9f0ff"/></linearGradient>
  <path id="gvLf" d="M0 -9C5 -5 5 4 0 9C-5 4 -5 -5 0 -9Z"/></defs>
  <rect x="-3000" y="-3000" width="7600" height="4000" fill="#2b4a7a"/><rect x="-3000" y="-3000" width="7600" height="4000" fill="url(#gvSky)"/><rect x="-3000" y="990" width="7600" height="1000" fill="#4c7a30"/><circle cx="1240" cy="600" r="120" fill="#fff4cf" opacity=".85"/>
  <circle class="gv-halo" cx="800" cy="420" r="560" fill="url(#gvHalo)"/>
  <path d="M0 640C220 590 420 630 620 600S1100 560 1320 610 1600 600 1600 600V1000H0Z" fill="#7a9a5a" opacity=".55"/>
  <path d="M-3000 750H0V1000H-3000ZM1600 740H4600V1000H1600Z" fill="#5f8a3c"/><path d="M0 760C260 720 560 760 800 740S1300 700 1600 740V1000H0Z" fill="#5f8a3c"/>
  <path d="M1600 760C1400 790 1180 800 1060 840C900 890 760 900 560 940C420 970 260 990 120 1000H560C700 960 860 930 1000 900C1160 860 1380 830 1600 820Z" fill="url(#gvRiver)" opacity=".9"/>
  <path d="M0 860C300 830 600 870 820 850S1300 820 1600 870V1000H0Z" fill="#4c7a30" opacity=".7"/>
  <g id="gvTree" transform="translate(800,860) scale(.84)"><ellipse rx="340" ry="30" fill="#000" opacity=".2"/>${t.branches}<g class="gv-crown">${cl}${dots}</g><g class="gv-fruits">${fruit}</g>
   <path d="M30 -210c8 10 8 22 0 30c-8-8-8-20 0-30z" fill="#c8741e" class="gv-sapdrop"/></g>
  <g id="gvSpots">${GIFTS.map(g=>`<g class="gv-hs" data-k="${g.k}" transform="translate(${g.at[0]},${g.at[1]})"><circle r="74" fill="transparent"/><circle class="hs-ring" r="46"/><circle class="gv-core" r="40"/><g transform="translate(-22,-22) scale(1.85)" class="gv-ico"><use href="#i-gift" width="24" height="24"/></g></g>`).join('')}</g>`;
 $('#gvShelf').innerHTML=GIFTS.map(g=>`<button class="gv-slot" data-k="${g.k}" aria-label="${g.name}"><span style="background-image:url(assets/${g.img})"></span><svg><use href="#i-gift"/></svg></button>`).join('')+`<button class="gv-slot end" id="gvEndBtn" aria-label="What the tree means"><svg><use href="#i-star"/></svg></button>`;
 $$('.gv-hs').forEach(h=>onTap(h,()=>gvOpen(h.dataset.k)));$$('.gv-slot[data-k]').forEach(b=>onTap(b,()=>{if(GV.got.has(b.dataset.k))gvShow(GIFTS.find(g=>g.k===b.dataset.k));else{SFX.tap();const h=$(`.gv-hs[data-k=${b.dataset.k}]`);h.classList.add('flash');setTimeout(()=>h.classList.remove('flash'),1500)}}));
 onTap($('#gvEndBtn'),()=>{if(GV.got.size===GIFTS.length)gvEnd();else{SFX.oops();speak('Open all six gifts of the tree first!',$('#helpBtn'))}});
 GV.built=true}
function gvOpen(k){const g=GIFTS.find(g=>g.k===k);SFX.tap();
 if(GV.got.has(k))return gvShow(g);
 const c=openModal(`<div class="gv-box" id="gvBox"><div class="gv-lid"></div><div class="gv-body"></div><div class="gv-ribbon"></div><p>Tap to open!</p></div>`,'giftbox');
 onTap($('#gvBox'),()=>{const b=$('#gvBox');if(b.classList.contains('open'))return;b.classList.add('open');SFX.unwrap();setTimeout(()=>{SFX.glow();GV.got.add(k);gvMark();gvShow(g)},650)})}
function gvMark(){$$('.gv-slot[data-k]').forEach(b=>b.classList.toggle('got',GV.got.has(b.dataset.k)));$$('.gv-hs').forEach(h=>h.classList.toggle('seen',GV.got.has(h.dataset.k)));
 $('#tbExtra').innerHTML=`<div class="count"><svg><use href="#i-gift"/></svg>${GV.got.size}/${GIFTS.length}</div>`;
 if(GV.got.size===GIFTS.length){$('#gvStage').classList.add('glowing');$('#gvEndBtn').classList.add('glow')}}
function gvShow(g){const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/${g.img})"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>${g.name}</h2><small>${g.ref}</small></div></div>`,'photo');
 const b=$('.mini-speak',c);onTap(b,()=>speak(g.say,b));speak(g.say,b);
 closeModal.cb=()=>{if(GV.got.size===GIFTS.length&&!GV.done){GV.done=true;setTimeout(gvEnd,400)}}}
function gvEnd(){confetti(70);SFX.choir(3.2);const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/honthorst.jpg)"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>The love of God</h2><small>1 Nephi 11:20–22</small></div></div>`,'photo');const b=$('.mini-speak',c);onTap(b,()=>speak(GV_END,b));speak(GV_END,b)}
registerView('give',{t:'The Giving Tree',ico:'i-gift',help:'Long ago, people all over the world told about a special tree of life, a tree that gives gifts. Every part of a tree gives us something! Tap the glowing gifts on the tree to open them.',enter(){if(!GV.built)gvBuild();gvMark();gvFit()},fit:()=>gvFit(),leave(){}});
function gvFit(){fitSVG($('#gvSvg'),360,1240)}
window.GIVE={GV,gvOpen,gvEnd,GIFTS};
