'use strict';
/* Ever Green: why a fir stays green when a maple goes bare */
const EG={s:'summer',built:false,found:new Set(),fallen:false};
const SEASONS=[{k:'spring',ico:'i-flower',name:'Spring'},{k:'summer',ico:'i-sun',name:'Summer'},{k:'fall',ico:'i-maple',name:'Fall'},{k:'winter',ico:'i-snow',name:'Winter'}];
const EG_SAY={
 maple:{spring:'In spring, the maple grows soft new green leaves.',summer:'In summer, the maple\'s big flat leaves soak up sunshine to make food for the tree.',fall:'In fall, the days get short and cold. The maple\'s leaves turn red, orange and yellow, and then they fall off!',winter:'In winter, the maple is bare. It dropped its leaves and is resting. It is still alive, waiting for spring!'},
 fir:{spring:'In spring, the fir tree grows bright new tips on its branches.',summer:'In summer, the fir tree is green.',fall:'In fall, the maple changes color. But the fir tree stays green!',winter:'In winter, the fir tree is still green! That is why it is called an evergreen: it is ever green, always green. Tap it to shake off the snow!'}};
const SECRETS=[
 {k:'needles',name:'Skinny needles',img:'needles.jpg',say:'Fir leaves are skinny needles. They are like tiny rolled-up leaves, so they lose very little water when winter air is cold and dry.'},
 {k:'wax',name:'A waxy coat',img:'rime.jpg',say:'Every needle wears a shiny, waxy coat, like a raincoat. The wax keeps water in, and keeps ice and frost from hurting the needle.'},
 {k:'sap',name:'Antifreeze sap',img:'sprucesnow.jpg',say:'Inside, evergreens have special sugary sap that works like antifreeze. It keeps the needles from freezing solid, even in the snow.'},
 {k:'shape',name:'Snow-slide shape',img:'firsnow.jpg',say:'A fir tree is shaped like a cone, and its bendy branches point down. Heavy snow slides right off, so the branches don\'t break.'}];
const MAPLE_WHY={name:'Why is the maple bare?',img:'maplewinter.jpg',say:'A maple has big, flat, thin leaves. In freezing winter, they would dry out and freeze. So in fall the maple drops its leaves and rests all winter. Tiny buds on its twigs wait for spring.'};
const EG_END='Because evergreens stay green all through winter, people long ago saw them as a sign of life that never ends. That is called everlasting life. The Bible says: For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life. An evergreen Christmas tree can remind us of that promise.';
function egBuild(){const m=leafTree({h:760,seed:21,p:'m',spread:1.05,leafR:58,clusters:110});const R=srand(4);
 const fc=['#c0262d','#e0532b','#f08a24','#f4b73b','#d8432b','#b81f3a','#f2a02a'];
 let lv='';for(const c of m.leaves){const n=13;for(let i=0;i<n;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*c.r;const x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r*.8;
   lv+=`<use href="#mLeaf" class="lf" transform="translate(${f1(x)},${f1(y)}) rotate(${Math.round(R()*360)}) scale(${(.8+R()*.5).toFixed(2)})" style="--fc:${fc[Math.floor(R()*fc.length)]};--sh:${(R()*.35).toFixed(2)};--d:${(R()*1.6).toFixed(2)}s;--fx:${Math.round((R()-.5)*240)}px;--fy:${Math.round(760+y*-1+R()*30)}px"/>`}}
 const pile=Array.from({length:120},()=>`<use href="#mLeaf" transform="translate(${Math.round(rnd(-320,320))},${Math.round(rnd(-14,14))}) rotate(${Math.round(rnd(0,360))}) scale(.7)" style="--fc:${fc[Math.floor(Math.random()*fc.length)]}"/>`).join('');
 const fir=firTree({h:760,w:560,seed:33,p:'e',snow:.75});
 $('#egSvg').innerHTML=`<defs>${treeDefs('e')}${barkDef('m')}
  <path id="mLeaf" d="M0 -11L2.5 -5.5L6 -7L5 -2L10 -3L7.5 1.5L11 3.5L4 5L5 8L1 7V12H-1V7L-5 8L-4 5L-11 3.5L-7.5 1.5L-10 -3L-5 -2L-6 -7L-2.5 -5.5Z"/>
  <linearGradient id="egSky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" class="sky1"/><stop offset="1" class="sky2"/></linearGradient>
  <radialGradient id="egSun"><stop offset="0" stop-color="#fff8d8"/><stop offset=".3" stop-color="#ffe9a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>
  <rect x="-3000" y="-3000" width="7600" height="4000" fill="url(#egSky)"/><circle class="eg-sun" cx="800" cy="170" r="160" fill="url(#egSun)"/>
  <path class="eg-hill far" d="M-3000 690H0V1000H-3000ZM1600 650H4600V1000H1600ZM0 700C200 640 400 680 600 650S1000 620 1200 660 1500 640 1600 650V1000H0Z"/>
  ${[[90,700,170],[200,690,130],[1450,680,180],[1540,700,120],[700,660,90],[760,665,70]].map(([x,y,h])=>`<path class="eg-dist" d="M${x} ${y-h}L${x-h*.3} ${y}H${x+h*.3}Z"/>`).join('')}
  <path class="eg-ground" d="M-3000 850H0V1000H-3000ZM1600 850H4600V1000H1600ZM0 850C300 830 600 860 800 845S1300 830 1600 850V1000H0Z"/><rect class="eg-ground" x="-3000" y="990" width="7600" height="1000"/>
  <g id="egMaple" class="eg-tree" transform="translate(440,880)"><ellipse rx="300" ry="26" fill="#000" opacity=".18"/><g class="eg-pile">${pile}</g>${m.branches}<g class="eg-leaves">${lv}</g><g class="eg-buds"></g></g>
  <g id="egFir" class="eg-tree" transform="translate(1160,890)"><ellipse rx="300" ry="26" fill="#000" opacity=".18"/>${fir.svg}</g>
  <path class="eg-snowcap" d="M-3000 852H0V1000H-3000ZM1600 852H4600V1000H1600ZM0 852C300 832 600 862 800 847S1300 832 1600 852V1000H0Z"/>`;
 $('#egBar').innerHTML=SEASONS.map(s=>`<button class="eg-btn" data-s="${s.k}" aria-label="${s.name}"><svg><use href="#${s.ico}"/></svg><b>${s.name}</b></button>`).join('')+`<button class="eg-btn why" id="egWhy" aria-label="Why"><svg><use href="#i-search"/></svg><b>Why?</b><i id="egN">0/4</i></button>`;
 $$('.eg-btn[data-s]').forEach(b=>onTap(b,()=>egSeason(b.dataset.s,true)));onTap($('#egWhy'),egWhy);
 onTap($('#egMaple'),()=>{SFX.rustle();speak(EG_SAY.maple[EG.s],$('#helpBtn'));const g=$('#egMaple');g.classList.remove('wiggle');void g.getBBox();g.classList.add('wiggle')});
 onTap($('#egFir'),()=>{speak(EG_SAY.fir[EG.s],$('#helpBtn'));const g=$('#egFir');if(EG.s==='winter'){SFX.poof();g.classList.add('shake');setTimeout(()=>g.classList.remove('shake'),2600)}else{SFX.rustle();g.classList.remove('wiggle');void g.getBBox();g.classList.add('wiggle')}});
 EG.built=true;egSeason('summer')}
function egSeason(s,say){const st=$('#egStage');const prev=EG.s;EG.s=s;st.dataset.s=s;$$('.eg-btn[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===s));
 st.classList.toggle('dropping',s==='winter'&&prev==='fall');st.classList.toggle('bare',s==='winter');clearTimeout(EG.ht);const lg=$('.eg-leaves');if(s==='winter')EG.ht=setTimeout(()=>{if(EG.s==='winter')lg.style.display='none'},prev==='fall'?4400:1200);else lg.style.display='';
 if(s==='winter'){SFX.wind(2,.25);if(prev==='fall')SFX.leaf()}else if(s==='fall')SFX.rustle();else if(s==='spring')SFX.bird();else SFX.bird();
 if(say){const t=s==='winter'?'Winter! The maple is bare, but the fir tree is still green. Why? Tap the Why button to find out its secrets!':s==='fall'?'Fall! Look at the maple\'s colors. What about the fir tree?':s==='spring'?'Spring! New leaves are growing.':'Summer! Both trees are green and full of leaves.';speak(t,$('#helpBtn'))}}
function egWhy(){SFX.tap();const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><h2 class="eg-h">The fir tree's secrets</h2><div class="eg-secrets">${SECRETS.map(s=>`<button class="eg-sec${EG.found.has(s.k)?' seen':''}" data-k="${s.k}"><span style="background-image:url(assets/${s.img})"></span><b>${s.name}</b></button>`).join('')}</div><button class="eg-maple" id="egMapleWhy"><span style="background-image:url(assets/maplewinter.jpg)"></span><b>Why is the maple bare?</b></button>`,'wide eg-modal');
 $$('.eg-sec',c).forEach(b=>onTap(b,()=>egSecret(SECRETS.find(s=>s.k===b.dataset.k))));onTap($('#egMapleWhy'),()=>egSecret(MAPLE_WHY))}
function egSecret(s){SFX.chime();if(s.k){EG.found.add(s.k);$('#egN').textContent=EG.found.size+'/4'}
 const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/${s.img})"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>${s.name}</h2></div></div>`,'photo');
 const b=$('.mini-speak',c);onTap(b,()=>speak(s.say,b));speak(s.say,b);
 closeModal.cb=()=>{if(EG.found.size===4&&!EG.done){EG.done=true;$('#egWhy').classList.add('done');setTimeout(egEnd,300)}else if(s.k)setTimeout(egWhy,50)}}
function egEnd(){confetti(60);SFX.joy();const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/firsnow.jpg)"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>Ever green, ever living</h2><small>John 3:16</small></div></div>`,'photo');const b=$('.mini-speak',c);onTap(b,()=>speak(EG_END,b));speak(EG_END,b)}
registerView('green',{t:'Ever Green',ico:'i-snow',help:()=>'Tap the seasons to watch the two trees change. Tap a tree to hear about it. In winter, tap Why to learn the fir tree\'s secrets!',enter(){if(!EG.built)egBuild();egFit()},fit:egFit,leave(){}});
function egFit(){fitSVG($('#egSvg'),100,1460);const st=$('#egStage').getBoundingClientRect();[['#egMaple','#egLabL',-640],['#egFir','#egLabR',-800]].forEach(([t,l,y])=>{const m=$(t).getScreenCTM();if(!m)return;const L=$(l);L.style.left=(m.e-st.left)+'px';L.style.top=Math.max(8,(m.f+y*m.d-st.top-50))+'px'})}
window.GREEN={EG,egSeason,egWhy,egSecret};
