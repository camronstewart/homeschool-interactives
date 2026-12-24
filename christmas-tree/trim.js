'use strict';
/* Trim the Tree: each decoration tells what it stands for */
const ORN=[
 {k:'star',name:'The Star',ref:'Matthew 2:2 · 3 Nephi 1:21',say:'The star on top reminds us of the bright new star that shone when Jesus was born. Wise men followed it to find Him. In the Book of Mormon, people far away in America saw the new star too!'},
 {k:'lights',name:'Little Lights',ref:'John 8:12',say:'A favorite story says Martin Luther saw stars twinkling through the fir trees one winter night, so he put little candles on his tree. Lights remind us that Jesus said, I am the light of the world.'},
 {k:'apples',name:'Red Apples',ref:'Genesis 2:9',say:'Long ago, people hung red apples on an evergreen called the paradise tree, to remember the Garden of Eden and the tree of life. Our round, shiny ornaments come from those apples!'},
 {k:'angel',name:'The Angel',ref:'Luke 2:10–11',say:'An angel told the shepherds the good news: unto you is born this day a Saviour, which is Christ the Lord! The angel reminds us of that happy night.'},
 {k:'bells',name:'Bells',ref:'Luke 2:10',say:'Bells ring to share good news. The angel said, I bring you good tidings of great joy. Christmas bells ring for joy, because Jesus came.'},
 {k:'canes',name:'Shepherd\'s Crooks',ref:'John 10:11',say:'A candy cane looks like a shepherd\'s crook. Shepherds were the first to visit baby Jesus. And Jesus called Himself the Good Shepherd, who takes care of His sheep.'},
 {k:'gifts',name:'Gifts',ref:'Matthew 2:11 · John 3:16',say:'The wise men brought gifts to Jesus: gold, frankincense and myrrh. Frankincense and myrrh come from the sap of trees! Our gifts remind us of the greatest gift of all: God gave us His Son.'}];
const TREE_SAY='This is an evergreen tree. It stays green all winter long, when other trees look bare. Green that never fades can remind us of everlasting life, which Jesus gives us. Long ago, people all over the world told stories about a special tree of life. A Christmas tree is a little like that tree, and it can remind us of Jesus Christ.';
const TR={placed:{},lit:false,built:false,tree:null,items:[],used:new Set()};
const trTree=$('#trTree'),trRoom=$('#trRoom'),trCard=$('#trCard'),trTray=$('#trTray');
function ornSVG(k,s=1){switch(k){
 case 'apple':return `<g transform="scale(${s})"><path d="M0 -15C-4 -19 -18 -19 -19 -4C-20 10 -9 20 0 16C9 20 20 10 19 -4C18 -19 4 -19 0 -15Z" fill="url(#gApple)"/><ellipse cx="-8" cy="-6" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(25 -8 -6)"/><path d="M0 -15C0 -20 1 -24 3 -26" stroke="#4a2a12" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M2 -22C6 -28 13 -27 14 -24C9 -20 5 -21 2 -22Z" fill="#3f7d3a"/></g>`;
 case 'bell':return `<g transform="scale(${s})"><path d="M0 -20C-9 -20 -11 -10 -11 -2C-11 6 -15 9 -17 12H17C15 9 11 6 11 -2C11 -10 9 -20 0 -20Z" fill="url(#gGold)"/><circle cy="15" r="4.5" fill="#a77a1e"/><path d="M-6 -13C-8 -8 -8 -2 -8 3" stroke="#fff6c8" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/><path d="M0 -20V-25" stroke="#c71f2e" stroke-width="3"/><path d="M0 -24C-9 -32 -14 -24 -4 -22M0 -24C9 -32 14 -24 4 -22" fill="#c71f2e"/></g>`;
 case 'cane':return `<g transform="scale(${s})"><path d="M5 26V-12C5 -26 -15 -26 -15 -12" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M5 26V-12C5 -26 -15 -26 -15 -12" fill="none" stroke="#d1223a" stroke-width="8" stroke-dasharray="5 6" stroke-linecap="round"/></g>`;
 case 'candle':return `<g transform="scale(${s})" class="cdl"><rect x="-3.5" y="-16" width="7" height="20" rx="1.5" fill="#f6efd9"/><rect x="-3.5" y="-16" width="2.5" height="20" fill="#fff" opacity=".6"/><path d="M-7 4h14l-2 4h-10z" fill="url(#gGold)"/><g class="flame"><ellipse cy="-24" rx="9" ry="11" fill="url(#gGlow)"/><path d="M0 -32C4 -27 4 -22 0 -19C-4 -22 -4 -27 0 -32Z" fill="#ffd257"/><path d="M0 -28C2 -25 2 -22 0 -21C-2 -22 -2 -25 0 -28Z" fill="#fff6d8"/></g></g>`;
 case 'star':return `<g transform="scale(${s})" class="tstar"><circle r="70" fill="url(#gGlow)" class="star-glow"/><path d="M0 -46L11 -15L44 -14L18 6L27 38L0 19L-27 38L-18 6L-44 -14L-11 -15Z" fill="url(#gGold)" stroke="#8a5d0e" stroke-width="2"/><path d="M0 -46L11 -15L0 0Z M44 -14L18 6L0 0Z M27 38L0 19L0 0Z M-27 38L-18 6L0 0Z M-44 -14L-11 -15L0 0Z" fill="#fff6c0" opacity=".45"/></g>`;
 case 'angel':return `<g transform="scale(${s})"><circle r="34" fill="url(#gGlow)" opacity=".6"/><path d="M-4 -8C-30 -22 -40 -6 -36 12C-28 6 -18 4 -6 4Z" fill="#f8f1dc"/><path d="M4 -8C30 -22 40 -6 36 12C28 6 18 4 6 4Z" fill="#f2e7c8"/><path d="M0 -12C-7 -12 -9 -4 -10 4L-18 34H18L10 4C9 -4 7 -12 0 -12Z" fill="#fffaf0"/><path d="M-18 34H18L15 28H-15Z" fill="#e0b54a"/><circle cy="-18" r="8" fill="#f3d2b0"/><path d="M-8 -20C-8 -28 8 -28 8 -20C6 -24 -6 -24 -8 -20Z" fill="#e9c46a"/><ellipse cy="-30" rx="10" ry="3" fill="none" stroke="#ffd34d" stroke-width="2.5"/><path d="M-6 0L-2 12M6 0L2 12" stroke="#e6d8b4" stroke-width="3" stroke-linecap="round"/></g>`;
 case 'gift':return '';}}
function giftSVG(x,y,w,h,c1,c2,i){return `<g class="gift" style="animation-delay:${i*.12}s" transform="translate(${x},${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${c1}"/><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="url(#gBoxShade)"/><rect x="${-w/2-4}" y="${-h-12}" width="${w+8}" height="16" rx="3" fill="${c1}"/><rect x="${-w/2-4}" y="${-h-12}" width="${w+8}" height="16" rx="3" fill="#fff" opacity=".12"/><rect x="-6" y="${-h-12}" width="12" height="${h+12}" fill="${c2}"/><path d="M0 ${-h-12}C-10 ${-h-34} -30 ${-h-30} -22 ${-h-16}C-16 ${-h-10} -6 ${-h-12} 0 ${-h-12}ZM0 ${-h-12}C10 ${-h-34} 30 ${-h-30} 22 ${-h-16}C16 ${-h-10} 6 ${-h-12} 0 ${-h-12}Z" fill="${c2}"/></g>`}
function trDefs(){return `<defs>${treeDefs('t')}
 <radialGradient id="gApple" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ff6b5a"/><stop offset=".5" stop-color="#c8152b"/><stop offset="1" stop-color="#5e0714"/></radialGradient>
 <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#e5b437"/><stop offset="1" stop-color="#8f5f10"/></linearGradient>
 <radialGradient id="gGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffcf5a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>
 <linearGradient id="gBoxShade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>`}
function trRoomSVG(){const flakes=Array.from({length:40},(_,i)=>`<circle cx="${rnd(1060,1450)}" cy="${rnd(140,560)}" r="${rnd(1.5,4)}" fill="#fff" opacity="${rnd(.5,1)}"/>`).join('');
 return `<defs><linearGradient id="rWall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3a1c1c"/><stop offset="1" stop-color="#552a24"/></linearGradient>
  <pattern id="rPaper" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M40 8c8 10 8 20 0 30c-8-10-8-20 0-30zM0 48c8 10 8 20 0 30M80 48c-8 10-8 20 0 30" fill="#6b3a30" opacity=".45"/></pattern>
  <linearGradient id="rFloor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a3518"/><stop offset="1" stop-color="#2c180a"/></linearGradient>
  <linearGradient id="rNight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0c1f3d"/><stop offset="1" stop-color="#36507a"/></linearGradient>
  <radialGradient id="rLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd58a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="1000" fill="url(#rWall)"/><rect width="1600" height="800" fill="url(#rPaper)"/>
  <rect y="760" width="1600" height="16" fill="#2a130c"/><rect y="700" width="1600" height="62" fill="#4b2419"/><rect y="704" width="1600" height="6" fill="#6e3a2a"/>
  <rect y="776" width="1600" height="224" fill="url(#rFloor)"/>${Array.from({length:9},(_,i)=>`<path d="M0 ${790+i*26+i*i*.6}H1600" stroke="#1e0f05" stroke-width="2" opacity=".6"/>`).join('')}
  <g transform="translate(1050,120)"><rect x="-14" y="-14" width="428" height="488" fill="#e8dcc2"/><rect width="400" height="460" fill="url(#rNight)"/>
   <path d="M0 360C80 330 140 350 210 335C280 320 340 345 400 330V460H0Z" fill="#dfe8f2"/>
   ${[[60,360,120],[150,340,90],[300,330,150],[360,345,100]].map(([x,y,h])=>`<path d="M${x} ${y-h}L${x-h*.28} ${y}H${x+h*.28}Z" fill="#14301f"/><path d="M${x} ${y-h}L${x-h*.2} ${y-h*.4}H${x+h*.12}Z" fill="#e9f0f6" opacity=".8"/>`).join('')}
   <g class="win-snow">${flakes.replace(/cx="(\d+\.?\d*)"/g,(m,v)=>`cx="${v-1050}"`).replace(/cy="(\d+\.?\d*)"/g,(m,v)=>`cy="${v-120}"`)}</g>
   <rect x="193" width="14" height="460" fill="#e8dcc2"/><rect y="223" width="400" height="14" fill="#e8dcc2"/><rect x="-30" y="460" width="460" height="24" rx="4" fill="#d9ccb0"/></g>
  <ellipse cx="800" cy="930" rx="420" ry="60" fill="#000" opacity=".35"/>
  <rect class="room-dim" width="1600" height="1000" fill="#050812" opacity="0"/>`}
function trBuild(){TR.tree=firTree({h:820,w:600,seed:12,p:'t'});
 // choose spaced slots
 const S=[];for(const s of TR.tree.slots){if(s.y<-760)continue;if(S.every(o=>Math.hypot(o.x-s.x,o.y-s.y)>46))S.push(s)}TR.slots=S;
 if(trRoom)trRoom.innerHTML='';
 trTree.setAttribute('viewBox','-370 -905 740 975');
 trTree.innerHTML=`${trDefs()}<g id="trFir" class="tr-fir-wrap" transform="translate(0,-50)"><ellipse cx="0" cy="64" rx="220" ry="28" fill="#000" opacity=".42"/><image href="img/painted-fir.webp" x="-290" y="-852" width="580" height="926" preserveAspectRatio="xMidYMax meet" class="painted-fir-img"/></g><g id="trGarland" transform="translate(0,-50)"></g><g id="trOrn" transform="translate(0,-50)"></g><g id="trGifts"></g><g id="trTop" transform="translate(0,-50)"></g>`;
 trTray.innerHTML=ORN.map(o=>`<button class="tr-btn" data-k="${o.k}" aria-label="${o.name}"><svg viewBox="-40 -40 80 80">${trayIcon(o.k)}</svg><i class="tick"><svg><use href="#i-check"/></svg></i></button>`).join('')+
  `<button class="tr-btn light" id="trLight" aria-label="Light the tree"><svg><use href="#i-candle"/></svg></button><button class="tr-btn reset" id="trReset" aria-label="Start over"><svg><use href="#i-reset"/></svg></button>`;
 $$('.tr-btn[data-k]',trTray).forEach(b=>trDrag(b));
 onTap($('#trLight'),trLightUp);onTap($('#trReset'),()=>{SFX.tap();trClear()});
 onTap($('#trFir'),e=>{trCardShow({k:'tree',name:'The Evergreen',ref:'John 3:16',say:TREE_SAY});SFX.rustle()});
 TR.built=true}
function trayIcon(k){switch(k){case 'star':return `<g transform="translate(0,3) scale(.62)">${ornSVG('star').replace('<circle r="70" fill="url(#gGlow)" class="star-glow"/>','')}</g>`;
 case 'lights':return `<g class="lit-icon"><g transform="translate(-18,18) scale(.9)">${ornSVG('candle')}</g><g transform="translate(0,8) scale(1.05)">${ornSVG('candle')}</g><g transform="translate(18,18) scale(.9)">${ornSVG('candle')}</g></g>`;case 'apples':return `<g transform="translate(0,6) scale(1.35)">${ornSVG('apple')}</g>`;
 case 'angel':return `<g transform="translate(0,2) scale(.95)">${ornSVG('angel').replace('<circle r="34" fill="url(#gGlow)" opacity=".6"/>','')}</g>`;case 'bells':return `<g transform="translate(0,4) scale(1.3)">${ornSVG('bell')}</g>`;
 case 'canes':return `<g transform="translate(4,0) scale(1.15)">${ornSVG('cane')}</g>`;case 'gifts':return giftSVG(0,26,46,36,'#2f6db5','#f2c94c',0)}}
function trCardShow(o){trCard.innerHTML=`<button class="mini-speak" id="trSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><b>${o.name}</b><small>${o.ref}</small></div>`;trCard.classList.add('show');
 onTap($('#trSay'),()=>speak(o.say,$('#trSay')));speak(o.say,$('#trSay'))}
const SLOT_KIND={apples:'apple',bells:'bell',canes:'cane',lights:'candle'};
function freeSlots(){return TR.slots.filter((s,i)=>!TR.used.has(i)).map(s=>({s,i:TR.slots.indexOf(s)}))}
function putOrn(kind,i,delay=0){const s=TR.slots[i];TR.used.add(i);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','orn '+kind);
 const sc=(.75+.45*s.k)*(kind==='candle'?1:1.05);g.setAttribute('transform',`translate(${s.x.toFixed(1)},${s.y.toFixed(1)})`);g.innerHTML=`<g class="orn-in" style="animation-delay:${delay}s">${kind==='candle'?`<g transform="translate(0,-4)">${ornSVG('candle',sc)}</g>`:`<path d="M0 -14V${kind==='apple'?-30:-26}" stroke="#c9a54a" stroke-width="1.5"/>${ornSVG(kind,sc*.95)}`}</g>`;g.dataset.k=Object.keys(SLOT_KIND).find(k=>SLOT_KIND[k]===kind);
 $('#trOrn').appendChild(g);onTap(g,()=>{const o=ORN.find(o=>o.k===g.dataset.k);trCardShow(o);(kind==='bell'?SFX.bells:SFX.clink)()});return g}
function pineBounce(){const f=$('#trFir');if(!f)return;f.classList.remove('bounce');void f.getBoundingClientRect();f.classList.add('bounce')}
function trPlace(k,at){const o=ORN.find(o=>o.k===k);let first=!TR.placed[k];TR.placed[k]=(TR.placed[k]||0)+1;pineBounce();
 if(k==='star'){if($('#trTop').innerHTML)return trCardShow(o);$('#trTop').innerHTML=`<g transform="translate(0,${TR.tree.top.y-6})"><g class="orn-in drop">${ornSVG('star',.95)}</g></g>`;SFX.star();onTap($('#trTop'),()=>{trCardShow(o);SFX.star()})}
 else if(k==='angel'){if($('#trAngel'))return trCardShow(o);const s=TR.slots.filter(s=>s.y>-640&&s.y<-520).sort((a,b)=>Math.abs(a.x)-Math.abs(b.x))[0]||TR.slots[3];const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='trAngel';g.setAttribute('transform',`translate(${s.x*.4},${s.y-6})`);g.innerHTML=`<g class="orn-in">${ornSVG('angel',1)}</g>`;$('#trOrn').appendChild(g);SFX.choir(2);onTap(g,()=>{trCardShow(o);SFX.choir(2)})}
 else if(k==='gifts'){if($('#trGifts').innerHTML)return trCardShow(o);const G=[[-230,0,110,80,'#2f6db5','#f2c94c'],[-120,10,86,110,'#b3263a','#f6efd9'],[140,6,120,70,'#2b7a4b','#d1223a'],[250,-4,80,66,'#e0b54a','#8a1c2b'],[30,14,96,58,'#6b3fa0','#f2c94c']];
  $('#trGifts').innerHTML=G.map((g,i)=>giftSVG(g[0],g[1],g[2],g[3],g[4],g[5],i)).join('');SFX.unwrap();onTap($('#trGifts'),()=>{trCardShow(o);SFX.unwrap()})}
 else{const kind=SLOT_KIND[k];let fs=freeSlots();if(!fs.length)return trCardShow(o);
  if(at){fs.sort((a,b)=>Math.hypot(a.s.x-at.x,a.s.y-at.y)-Math.hypot(b.s.x-at.x,b.s.y-at.y));putOrn(kind,fs[0].i);SFX.place()}
  else{const n=k==='lights'?14:k==='apples'?9:k==='bells'?5:6;// spread over the tree
   fs.sort((a,b)=>a.s.y-b.s.y);const pick=[];const step=Math.max(1,fs.length/n);const off=Math.floor(Math.random()*step);for(let j=0;j<n&&j*step+off<fs.length;j++)pick.push(fs[Math.floor(j*step+off)]);
   pick.forEach((p,j)=>putOrn(kind,p.i,j*.06));(k==='bells'?SFX.jingle:SFX.twinkle)()}}
 $(`.tr-btn[data-k=${k}]`).classList.add('done');if(first||!at)trCardShow(o);
 const all=ORN.every(o=>TR.placed[o.k]);$('#trLight').classList.toggle('glow',all&&!TR.lit);$('#trLight').classList.toggle('ready',all)}
function trDrag(b){let sx,sy,id=null,ghost=null;const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY;b.setPointerCapture(e.pointerId)});
 b.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!ghost&&Math.hypot(e.clientX-sx,e.clientY-sy)>14&&SLOT_KIND[k]){ghost=document.createElement('div');ghost.className='tr-ghost';ghost.innerHTML=b.querySelector('svg').outerHTML;document.body.appendChild(ghost)}
  if(ghost){ghost.style.transform=`translate(${e.clientX-40}px,${e.clientY-40}px)`}});
 const end=e=>{if(e.pointerId!==id)return;id=null;unlockAudio();
  if(ghost){ghost.remove();ghost=null;const p=trTree.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform($('#trOrn').getScreenCTM().inverse());
   if(Math.abs(q.x)<330&&q.y>-830&&q.y<-40)trPlace(k,{x:q.x,y:q.y});return}
  if(Math.hypot(e.clientX-sx,e.clientY-sy)<14&&e.type==='pointerup'){trPlace(k)}};
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',e=>{if(ghost){ghost.remove();ghost=null}id=null});
 b.addEventListener('click',e=>{if(e.detail===0)trPlace(k)})}
function trLightUp(){if(!ORN.every(o=>TR.placed[o.k])){SFX.oops();const miss=ORN.filter(o=>!TR.placed[o.k]);miss.forEach(o=>$(`.tr-btn[data-k=${o.k}]`).classList.add('glow'));setTimeout(()=>miss.forEach(o=>$(`.tr-btn[data-k=${o.k}]`).classList.remove('glow')),2400);speak('Put every kind of decoration on the tree first. Look for the glowing buttons!',$('#helpBtn'));return}
 TR.lit=!TR.lit;$('#trStage').classList.toggle('lit',TR.lit);$('#trLight').classList.remove('glow');
 if(window.ATMO)window.ATMO.setTrimLit(TR.lit);
 if(TR.lit){SFX.harpChord();setTimeout(()=>SFX.glow(),380);setTimeout(()=>{playSong('tannenbaum',$('#trLight'));confetti(40)},1200);trCard.innerHTML=`<button class="mini-speak" id="trSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><b>O Tannenbaum!</b><small>O Christmas Tree, how faithful are your branches!</small></div>`;trCard.classList.add('show');const t='Beautiful! Every part of our tree points to Jesus: the evergreen, the star, the lights, the apples, the angel, the bells, the shepherd\'s crooks and the gifts. Listen: this is the old German song, O Tannenbaum. O Christmas tree, how faithful are your branches!';onTap($('#trSay'),()=>speak(t,$('#trSay')));setTimeout(()=>speak(t,$('#trSay')),400)}
 else stopSong()}
function trClear(){stopSong();if(window.ATMO)window.ATMO.setTrimLit(false);TR.placed={};TR.used.clear();TR.lit=false;$('#trStage').classList.remove('lit');$('#trOrn').innerHTML='';$('#trTop').innerHTML='';$('#trGifts').innerHTML='';$$('.tr-btn').forEach(b=>b.classList.remove('done','glow','ready'));trCard.classList.remove('show')}
registerView('trim',{t:'Trim the Tree',ico:'i-star',help:'Tap a decoration to put it on the tree, or drag it to the spot you like. Each one tells what it means. When every kind is on, tap the candle to light the tree!',enter(){if(!TR.built)trBuild()},leave(){stopSong()}});
window.TRIM={TR,trPlace,trLightUp,trClear};
