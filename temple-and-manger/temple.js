'use strict';
/* ---------- 2. At the Jerusalem Temple: Simeon & Anna ---------- */
const TEMPLE_ITEMS=[
 {id:'family',title:'Mary, Joseph & Baby Jesus',sub:'Presented to the Lord',
  text:'When the days of her purification were accomplished, Mary and Joseph brought baby Jesus to the temple in Jerusalem, “to present him to the Lord” (Luke 2:22).',
  say:'Mary and Joseph brought baby Jesus to the temple in Jerusalem, to present Him to the Lord.'},
 {id:'doves',title:'Two Turtledoves',sub:'A humble offering',
  text:'The law asked for an offering. Mary and Joseph brought “a pair of turtledoves, or two young pigeons” (Luke 2:24), the humble offering of a family who could not bring a lamb.',
  say:'Here are two turtledoves in a little basket. The law asked for an offering, and Mary and Joseph brought a pair of turtledoves, or two young pigeons. It was the humble offering of a family who could not bring a lamb.'},
 {id:'simeon',title:'Simeon',sub:'He waited for the promise',
  text:'Simeon was just and devout, and the Holy Ghost was upon him. It was revealed to him that he would not die before he had seen the Lord’s Christ. Led by the Spirit, he came into the temple, took baby Jesus in his arms, and blessed God: “mine eyes have seen thy salvation… a light to lighten the Gentiles, and the glory of thy people Israel” (Luke 2:25–32).',
  say:'This is Simeon. Simeon was a good man, and the Holy Ghost was upon him. The Spirit promised him that he would not die before he had seen the Lord’s Christ. He waited faithfully. Then the Spirit led him into the temple. He took baby Jesus in his arms and blessed God, saying that his eyes had seen the salvation of the Lord, a light to lighten the Gentiles, and the glory of thy people Israel.'},
 {id:'anna',title:'Anna',sub:'She shared the good news',
  text:'Anna was a prophetess, a widow of great age, who “departed not from the temple, but served God with fastings and prayers night and day.” She came in that very moment, gave thanks to the Lord, and “spake of him to all them that looked for redemption in Jerusalem” (Luke 2:36–38).',
  say:'This is Anna. Anna was a prophetess who served God in the temple with fastings and prayers, night and day. She came in at that very moment and gave thanks to the Lord. Then she shared the good news, speaking of Jesus to everyone who was looking for redemption in Jerusalem.'}
];
const TEMPLE_DONE='Simeon and Anna both recognized the baby Jesus as the promised Savior, right there in the temple, the House of the Lord.';

function templeScene(){
  let s=ART.defs;
  s+=`<rect width="1600" height="1000" fill="url(#gDawn)"/>`;
  // distant hills of Jerusalem and sky
  s+=`<path d="M0 330C300 280 600 320 900 290C1200 260 1400 310 1600 280V520H0Z" fill="#b9b3a8" opacity=".55"/>`;
  // temple wall and colonnade behind
  s+=`<rect x="0" y="120" width="1600" height="560" fill="#e3d3b0"/>`;
  s+=`<rect x="0" y="100" width="1600" height="40" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/>`;
  s+=`<rect x="0" y="140" width="1600" height="10" fill="#c9a24a" opacity=".8"/>`;
  // great doorway in the middle
  s+=`<g><path d="M640 680V330C640 230 960 230 960 330V680Z" fill="#5a4630"/><path d="M670 680V340C670 262 930 262 930 340V680Z" fill="#3b2c1e"/><path d="M700 680V350C700 290 900 290 900 350V680Z" fill="#2a1f16"/>
    <path d="M630 330C630 214 970 214 970 330" fill="none" stroke="url(#gStone)" stroke-width="26"/><path d="M630 330C630 214 970 214 970 330" fill="none" stroke="#c9a24a" stroke-width="5" opacity=".8"/></g>`;
  // columns left and right
  [60,200,340,480,1120,1260,1400,1540].forEach(x=>{s+=ART.column(x,690,470,58)});
  s+=`<rect x="0" y="180" width="1600" height="46" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/><rect x="0" y="172" width="1600" height="10" fill="#e9dcbc"/>`;
  // warm light from the sanctuary
  s+=`<ellipse cx="800" cy="560" rx="260" ry="220" fill="url(#gWarmGlow)" opacity=".55"/>`;
  // floor with steps
  s+=`<rect x="0" y="680" width="1600" height="320" fill="url(#gFloor)"/>`;
  s+=`<rect x="0" y="680" width="1600" height="26" fill="#d3c199"/><rect x="0" y="706" width="1600" height="6" fill="#a8916a" opacity=".6"/>`;
  s+=`<g stroke="#b39c74" stroke-width="2" opacity=".5"><path d="M0 800H1600M0 910H1600M300 712L200 1000M800 712L800 1000M1300 712L1400 1000"/></g>`;
  // altar of incense hint at left with rising smoke
  s+=`<g transform="translate(150 800)"><rect x="-50" y="-110" width="100" height="110" fill="url(#gGold)" stroke="#8a6218" stroke-width="3"/><rect x="-60" y="-124" width="120" height="18" rx="3" fill="#f3cf72" stroke="#8a6218" stroke-width="3"/><path d="M-44-124v-14h12v14M32-124v-14h12v14" fill="#e2b24c"/>
    <g class="smoke" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="6" stroke-linecap="round"><path d="M0-130C-20-170 20-200 0-240C-16-270 14-300 0-330"/></g></g>`;
  // people
  s+=ART.person(560,880,1.3,{robe:'#8a6a45',robe2:'#6b4f30',head:'#c9b48a',beard:'#5a3d26',staff:true}); // Joseph
  s+=ART.mary(680,890,1.3); // Mary
  // baby held between Mary and Simeon
  s+=`<g transform="translate(766 742) rotate(-8)"><ellipse cx="60" cy="26" rx="110" ry="60" fill="url(#gWarmGlow)" opacity=".9"/>`+ART.baby(0,0,1.15)+`</g>`;
  // Simeon, arms holding
  s+=ART.person(930,890,1.32,{robe:'#e9e1cf',robe2:'#c9bfa6',head:'#f4efe3',beard:true,arms:'hold',flip:true});
  // basket with doves
  s+=`<g transform="translate(560 905)"><path d="M-60-40H60L48 0H-48Z" fill="#b98a4e" stroke="#7a5528" stroke-width="3"/><path d="M-56-28H56M-52-14H52" stroke="#7a5528" stroke-width="2" opacity=".6"/><path d="M-40-40C-40-90 40-90 40-40" fill="none" stroke="#7a5528" stroke-width="6"/></g>`;
  s+=ART.dove(536,862,1.5)+ART.dove(586,862,1.5,true);
  // Anna, arms raised in thanks
  s+=ART.person(1190,880,1.22,{robe:'#6d5a7a',robe2:'#51425c',head:'#d8cfc0',arms:'up'});
  // olive branches in planters at the sides
  
  return s;
}
const TEMPLE_HOTS=[{id:'family',x:640,y:700,n:1},{id:'doves',x:560,y:880,n:2},{id:'simeon',x:950,y:660,n:3},{id:'anna',x:1190,y:650,n:4}];

const TP={found:new Set(),cur:null};
function tpPanelIntro(){
  $('#tpPanel').innerHTML=`<div class="p-head"><h2>At the Jerusalem Temple</h2>${speakBtnHTML()}</div>
   <p class="p-lead">Mary and Joseph brought baby Jesus to the temple. Tap the glowing circles to meet Simeon and Anna.</p>
   <div class="p-list col">${TEMPLE_ITEMS.map((it,i)=>`<button class="p-item${TP.found.has(it.id)?' done':''}" data-hot="${it.id}"><span class="p-num">${TP.found.has(it.id)?'✓':i+1}</span><span>${it.title}</span></button>`).join('')}</div>
   <div class="p-ref">Luke 2:22–38</div>`;
  tpBind();
}
function tpPanelItem(it){
  $('#tpPanel').innerHTML=`<div class="p-head"><div><h2>${it.title}</h2><div class="p-sub">${it.sub}</div></div>${speakBtnHTML()}</div>
   <p class="p-text">${it.text}</p>
   <div class="p-list col small">${TEMPLE_ITEMS.map((x,i)=>`<button class="p-item${TP.found.has(x.id)?' done':''}${x.id===it.id?' cur':''}" data-hot="${x.id}"><span class="p-num">${TP.found.has(x.id)?'✓':i+1}</span><span>${x.title}</span></button>`).join('')}</div>
   <div class="p-foot"><button class="p-back" data-back>Everyone</button><div class="p-ref">Luke 2:22–38</div></div>`;
  tpBind();
}
function tpBind(){const p=$('#tpPanel');
  onTap($('.mini-speak',p),()=>{const it=TP.cur;speak(it?it.say:VIEWS.temple.help,$('.mini-speak',p))});
  $$('.p-item',p).forEach(b=>onTap(b,()=>tpPick(b.dataset.hot)));
  const bk=$('[data-back]',p);if(bk)onTap(bk,()=>{TP.cur=null;SFX.tap();tpPanelIntro()});
}
function tpMark(){$$('#tpSvg .hot').forEach(h=>h.classList.toggle('found',TP.found.has(h.dataset.hot)))}
function tpPick(id){const it=TEMPLE_ITEMS.find(x=>x.id===id);if(!it)return;TP.cur=it;const isNew=!TP.found.has(id);TP.found.add(id);
  tpMark();tpPanelItem(it);SFX.chime();
  const btn=$('#tpPanel .mini-speak');
  const key=TP.found.has('simeon')&&TP.found.has('anna');
  if(isNew&&key&&!TP.told){TP.told=true;sparkles(40);speak(it.say+' '+TEMPLE_DONE,btn)}
  else speak(it.say,btn);
}
function tpInit(){const svg=$('#tpSvg');if(!svg.dataset.built){let s=templeScene();TEMPLE_HOTS.forEach(h=>{s+=ART.hotspot(h.id,h.x,h.y,h.n)});svg.innerHTML=s;svg.dataset.built=1;
  $$('.hot',svg).forEach(h=>{onTap(h,()=>tpPick(h.dataset.hot));h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tpPick(h.dataset.hot)}})})}
  tpMark();if(TP.cur)tpPanelItem(TP.cur);else tpPanelIntro();
}
registerView('temple',{t:'At the Jerusalem Temple',ico:'i-temple',help:'Forty days after Jesus was born, Mary and Joseph brought Him to the temple in Jerusalem, with a humble offering of two turtledoves. Tap Simeon, who waited faithfully and held baby Jesus, and tap Anna, who shared the good news with everyone.',enter:tpInit});
