'use strict';
/* The Durham Boat: parts, size, and loading 40 soldiers */
const BT_PARTS=[
 {id:'ends',ico:'i-boat',name:'Two pointy ends',say:'A Durham boat is pointed at both ends, like a giant canoe. It could go forward or backward without turning around!',more:'That was handy on a narrow, crowded river.'},
 {id:'long',ico:'i-search',name:'Long and narrow',say:'Durham boats were long and skinny: about 40 to 60 feet long, but only about 8 feet wide. That is as long as a school bus!',more:'Tap "How big?" to see it next to a bus and you.',photo:'durham1.jpg',ptitle:'A real Durham boat',pcap:'Washington Crossing Historic Park'},
 {id:'flat',ico:'i-ice',name:'Flat bottom',say:'The bottom of the boat was flat, so it could float in water only a few feet deep, even with a heavy load.',more:'They were built to carry iron ore and grain down the Delaware River from the mines and farms.'},
 {id:'poles',ico:'i-hat',name:'Poles',say:'In shallow water, men walked along the sides of the boat and pushed long poles against the river bottom. Push, walk, push, walk!',more:'In deep water, they used oars instead.'},
 {id:'oars',ico:'i-wind',name:'Oars',say:'Strong rowers pulled big oars to move the boat across the river. Many were fishermen from Marblehead, Massachusetts.',more:'The rowers had to dodge chunks of ice all night long.',photo:'reen2.jpg',ptitle:'Rowing across today',pcap:'Every Christmas, people row across again to remember'},
 {id:'steer',ico:'i-right',name:'Steering oar',say:'At the back, one man steered with a very long oar called a sweep. He kept the boat pointed the right way while the current pushed it downstream.',more:'The boats crossed in the dark, aiming for a lantern on the far shore.'}];
const BT={load:0,big:false,sel:null};
const btSvg=$('#btSvg');
function btPerson(x,y,s=1,col='#141a26',hat=true){return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><path d="M-9 0L-8 -46C-12 -48 -16 -60 -15 -72C-14 -84 -10 -92 0 -94C10 -92 14 -84 15 -72C16 -60 12 -48 8 -46L9 0Z"/><circle cy="-104" r="10"/>${hat?'<path d="M-17 -110L0 -120L17 -110L0 -106Z"/>':''}</g>`}
function btKid(x,h,name,col){const s=h/108;return `<g class="bt-kid">${btPerson(x,460,s,col,false)}<text x="${x}" y="490" text-anchor="middle">${name}</text></g>`}
function btBuild(){const FT=20,len=1200;let trees='';for(let i=0;i<70;i++){const x=-3000+i*110+((i*37)%50),h=60+((i*53)%70);trees+=`<path d="M${x} 455L${x} ${455-h}M${x} ${455-h*.6}L${x-18} ${455-h*.85}M${x} ${455-h*.5}L${x+20} ${455-h*.8}M${x} ${455-h*.8}L${x+10} ${455-h}" stroke="#2b3444" stroke-width="5" fill="none" stroke-linecap="round"/>`}
 let ice='';for(let i=0;i<40;i++){const x=-3000+i*190+((i*71)%90),y=640+((i*43)%320),w=60+((i*29)%90);ice+=`<path d="M${x} ${y}l${w*.3} -${w*.12} ${w*.5} ${w*.04} ${w*.2} ${w*.12} -${w*.35} ${w*.12}z" fill="#dfeef6" opacity=".9"/>`}
 let planks='';for(let k=0;k<4;k++)planks+=`<path d="M${230+k*12} ${535+k*20}Q800 ${548+k*22} ${1370-k*12} ${535+k*20}" stroke="#3a2d22" stroke-width="2.5" fill="none"/>`;
 btSvg.innerHTML=`<defs><linearGradient id="btSky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#3a4f72"/><stop offset=".45" stop-color="#8ea3bd"/><stop offset=".6" stop-color="#c7cfd8"/></linearGradient>
  <linearGradient id="btWater" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f6b82"/><stop offset="1" stop-color="#1c3346"/></linearGradient>
  <linearGradient id="btHull" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b3530"/><stop offset=".5" stop-color="#1d1a18"/><stop offset="1" stop-color="#0d0c0b"/></linearGradient></defs>
  <rect x="-3000" y="-3000" width="7600" height="4000" fill="url(#btSky)"/>
  <path d="M-3000 470Q-1000 430 0 455T1600 450T4600 460V600H-3000Z" fill="#e3e9ee"/>${trees}
  <rect x="-3000" y="590" width="7600" height="2000" fill="url(#btWater)"/>${ice}
  <g id="btCompare" class="bt-compare" opacity="0">
   <g transform="translate(200,250)"><rect width="${40*FT}" height="200" rx="22" fill="#f4c20d" stroke="#8a6a00" stroke-width="4"/><rect x="20" y="30" width="${40*FT-60}" height="70" fill="#2b3a4a" opacity=".85"/>${Array.from({length:10},(_,i)=>`<path d="M${40+i*72} 30V100" stroke="#f4c20d" stroke-width="6"/>`).join('')}<rect y="130" width="${40*FT}" height="10" fill="#111"/><circle cx="130" cy="200" r="34" fill="#222"/><circle cx="${40*FT-150}" cy="200" r="34" fill="#222"/><text x="${20*FT}" y="175" text-anchor="middle" class="bt-lab">School bus · 40 feet</text></g>
   ${btKid(1120,3.4*FT,'Luke','#2f6db3')}${btKid(1200,3.8*FT,'Ian','#2f9e5b')}${btKid(1290,4.2*FT,'Eliza','#b3367a')}${btKid(1390,5.8*FT,'Soldier','#3b3b55')}
   <path d="M200 520V500M${200+len} 520V500M200 510H${200+len}" stroke="#ffd34d" stroke-width="5"/><text x="${200+len/2}" y="500" text-anchor="middle" class="bt-lab y">Durham boat · up to 60 feet</text></g>
  <g id="btBoat"><g id="btRide">
   <g id="btPoleG" class="bt-part" data-p="poles"><path d="M330 330L240 700" stroke="#b08a58" stroke-width="10" stroke-linecap="round"/><path d="M1270 330L1360 700" stroke="#b08a58" stroke-width="10" stroke-linecap="round"/>${btPerson(330,520,1.05,'#1c2433')}${btPerson(1270,520,1.05,'#1c2433')}</g>
   <g id="btPeople"></g>
   <g class="bt-part" data-p="oars">${[520,680,840,1000].map(x=>`<path d="M${x} 545L${x-90} 690" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/><path d="M${x-112} 668l30 -14 14 52 -30 12z" fill="#c9a46a"/>`).join('')}</g>
   <g class="bt-part" data-p="steer"><path d="M1380 500L1590 700" stroke="#c9a46a" stroke-width="13" stroke-linecap="round"/><path d="M1560 665l50 10 -6 60 -48 -12z" fill="#c9a46a"/>${btPerson(1370,505,1.05,'#1c2433')}</g>
   <path class="bt-part" data-p="ends" id="btHullP" d="M170 470Q200 500 260 528L1340 528Q1400 500 1430 470Q1440 520 1390 580Q1330 630 1200 640H400Q270 630 210 580Q160 520 170 470Z" fill="url(#btHull)" stroke="#5c4a3a" stroke-width="5"/>
   ${planks}<path d="M260 528H1340" stroke="#7a6248" stroke-width="10"/>
   <path class="bt-part" data-p="flat" d="M400 640H1200" stroke="transparent" stroke-width="30"/>
   <path class="bt-part" data-p="long" d="M200 500H1400" stroke="transparent" stroke-width="60"/>
  </g></g>
  <rect x="-3000" y="602" width="7600" height="1400" fill="#28465e" opacity=".55"/>
  <g id="btHi"></g>`;
 BT.built=true;btBar();btDraw()}
function btHi(id){const H={ends:`<ellipse cx="200" cy="520" rx="80" ry="90"/><ellipse cx="1400" cy="520" rx="80" ry="90"/>`,long:`<path d="M170 470H1430" /><path d="M170 450V490M1430 450V490"/>`,flat:`<path d="M400 640H1200"/>`,poles:`<ellipse cx="290" cy="500" rx="110" ry="230"/><ellipse cx="1310" cy="500" rx="110" ry="230"/>`,oars:`<ellipse cx="700" cy="620" rx="330" ry="100"/>`,steer:`<ellipse cx="1480" cy="590" rx="150" ry="150"/>`}[id]||'';
 $('#btHi').innerHTML=`<g class="bt-hi" transform="translate(0,${BT.load*.55})">${H}</g>`}
function btDraw(){let h='';const n=BT.load;const slots=[];for(let i=0;i<20;i++)slots.push(420+i*44);for(let k=0;k<n;k++){const row=k%2,i=Math.floor(k/2);const x=slots[i]+(row?22:0);h+=btPerson(x,row?520:528,row?.92:1,row?'#2d3850':'#1a2233')}
 $('#btPeople').innerHTML=h;$('#btRide').setAttribute('transform',`translate(0,${n*.55})`);const c=$('#btLoad b');if(c)c.textContent=n}
function btCard(html){$('#btCard').innerHTML=html}
function btPick(id){BT.sel=id;const p=BT_PARTS.find(q=>q.id===id);SFX.wood();$$('#btBar .bt-btn').forEach(b=>b.classList.toggle('on',b.dataset.id===id));btHi(id);
 btCard(`${speakBtnHTML('mini-speak big')}<div><b>${p.name}</b><p>${p.more}</p></div>${p.photo?`<button class="bt-photo" aria-label="See a photo"><img src="assets/${p.photo}" alt=""><svg><use href="#i-photo"/></svg></button>`:''}`);
 const sp=$('#btCard .mini-speak');onTap(sp,()=>speak(p.say+' '+p.more,sp));speak(p.say,sp);
 if(p.photo)onTap($('#btCard .bt-photo'),()=>photoCard(p.photo,p.ptitle,p.pcap,p.say))}
function photoCard(img,title,cap,say){const m=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/${img})"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>${title}</h2><small>${cap||''}</small></div></div>`,'photo');
 const sp=$('.mini-speak',m);onTap(sp,()=>speak(say||title,sp));if(say)speak(say,sp)}
function btBar(){$('#btBar').innerHTML=BT_PARTS.map(p=>`<button class="bt-btn" data-id="${p.id}"><svg><use href="#${p.ico}"/></svg><b>${p.name}</b></button>`).join('')+`<button class="bt-btn big" id="btBig"><svg><use href="#i-search"/></svg><b>How big?</b></button><button class="bt-btn load" id="btLoad"><svg><use href="#i-soldier"/></svg><b>0</b></button>`;
 $$('#btBar .bt-btn[data-id]').forEach(b=>onTap(b,()=>btPick(b.dataset.id)));
 onTap($('#btBig'),()=>{BT.big=!BT.big;$('#btCompare').setAttribute('opacity',BT.big?1:0);$('#btBig').classList.toggle('on',BT.big);SFX.whoosh();
  const say='A Durham boat could be 60 feet long. A school bus is about 40 feet long. Look how small Luke, Ian and Eliza are next to it! A grown up soldier was about as tall as your dad.';if(BT.big){btCard(`${speakBtnHTML('mini-speak big')}<div><b>How big?</b><p>Longer than a school bus!</p></div>`);const sp=$('#btCard .mini-speak');onTap(sp,()=>speak(say,sp));speak(say,sp)}});
 onTap($('#btLoad'),()=>{if(BT.load>=40){BT.load=0;btDraw();SFX.splash(.6);btIntro();return}BT.load=Math.min(40,BT.load+4);btDraw();SFX.march(2);if(BT.sel)btHi(BT.sel);
  if(BT.load===40){SFX.huzzah();const say='Forty soldiers! The boat is full, and it sits low in the water. Durham boats carried about 40 soldiers on every trip.';btCard(`${speakBtnHTML('mini-speak big')}<div><b>40 soldiers!</b><p>The boat is full. Tap again to unload.</p></div>`);const sp=$('#btCard .mini-speak');onTap(sp,()=>speak(say,sp));speak(say,sp)}})}
function btIntro(){const say='This is a Durham boat, the kind of boat Washington\'s army used to cross the river. Tap the buttons to learn its parts. Tap the soldier button to load the boat!';
 btCard(`${speakBtnHTML('mini-speak big')}<div><b>A Durham boat</b><p>Tap a part below. Tap the soldier to load it!</p></div><button class="bt-photo" aria-label="See the real boat"><img src="assets/durham2.jpg" alt=""><svg><use href="#i-photo"/></svg></button>`);
 const sp=$('#btCard .mini-speak');onTap(sp,()=>speak(say,sp));onTap($('#btCard .bt-photo'),()=>photoCard('durham2.jpg','A real Durham boat','A copy of a Durham boat at Washington Crossing Historic Park','This is a copy of a real Durham boat. It is kept at Washington Crossing Historic Park in Pennsylvania, right where the army crossed.'))}
function btFit(){fitSVG(btSvg,140,1620)}
registerView('boat',{t:'The Durham Boat',ico:'i-ice',help:'This is a Durham boat. Tap the buttons to learn its parts, see how big it is, and load it with soldiers.',enter(){if(!BT.built)btBuild();btIntro();requestAnimationFrame(btFit)},fit:btFit});
window.BOAT={BT,btPick,photoCard};
