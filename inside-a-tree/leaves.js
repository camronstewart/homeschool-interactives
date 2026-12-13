'use strict';
/* LEAVES MAKE FOOD */
const LEAVES=(()=>{
 const svg=$('#lfSvg');let on={sun:false,air:false,water:false},sugar=0,raf=0,parts=[],t0=0,lastMake=0,told={},lastT=0;
 const rr=(a,b)=>a+Math.random()*(b-a);
 // leaf in local coords: stem at 0,0, tip at 0,-600; placed with transform
 const LT='translate(820 820) rotate(-28)';
 function leafPath(){const pts=[];const bez=(p0,p1,p2,p3,t)=>{const u=1-t;return[u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]};
  const A=[[0,-20],[-300,-80],[-330,-380],[0,-620]],Bc=[[0,-620],[330,-380],[300,-80],[0,-20]];
  const side=(C,sgn)=>{for(let i=0;i<=60;i++){const t=i/60;const p=bez(...C,t);const q=bez(...C,Math.min(1,t+.01));const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l*sgn,ny=dx/l*sgn;const s=(i%2?1:0)*Math.min(1,Math.sin(t*Math.PI)*2)*9;pts.push([p[0]+nx*s,p[1]+ny*s])}};
  side(A,1);side(Bc,1);return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z'}
 const VEINS=[];for(let i=0;i<7;i++){const y=-110-i*68;const len=250-Math.abs(i-2.5)*30-(i>4?60:0);[-1,1].forEach(s=>VEINS.push([[0,y],[s*len*.55,y-len*.35],[s*len,y-len*.55]]))}
 function lp(x,y){// local leaf coords -> scene coords
  const a=-28*Math.PI/180;return[820+x*Math.cos(a)-y*Math.sin(a),820+x*Math.sin(a)+y*Math.cos(a)]}
 function build(){let h='<defs><linearGradient id="lfSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc3ea"/><stop offset="1" stop-color="#e3f1e0"/></linearGradient>'+
  '<linearGradient id="lfNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1630"/><stop offset="1" stop-color="#2a3a5a"/></linearGradient>'+
  '<radialGradient id="lfFill" cx=".45" cy=".45" r=".7"><stop offset="0" stop-color="#9fd062"/><stop offset=".55" stop-color="#5f9e3a"/><stop offset="1" stop-color="#3b7426"/></radialGradient>'+
  '<radialGradient id="lfSunG"><stop offset="0" stop-color="#fff7c0"/><stop offset=".55" stop-color="#ffd84d"/><stop offset="1" stop-color="#ffb000" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="lfBeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2a0" stop-opacity=".75"/><stop offset="1" stop-color="#fff2a0" stop-opacity="0"/></linearGradient></defs>';
  h+='<rect x="-800" y="-1600" width="3200" height="2800" fill="url(#lfSky)"/><rect id="lfDark" x="-800" y="-1600" width="3200" height="2800" fill="url(#lfNight)" opacity="0"/>';
  h+='<g id="lfStars" opacity="0">'+Array.from({length:40},()=>'<circle cx="'+rr(-300,1900).toFixed(0)+'" cy="'+rr(-600,500).toFixed(0)+'" r="'+rr(1.5,3.5).toFixed(1)+'" fill="#fff"/>').join('')+'</g>';
  // soft background foliage
  h+='<rect x="-800" y="980" width="3200" height="2000" fill="#6f9f4c"/><g opacity=".35">'+Array.from({length:16},(_,i)=>'<circle cx="'+(i*110-100)+'" cy="'+(1000+rr(-60,40)).toFixed(0)+'" r="'+rr(90,150).toFixed(0)+'" fill="#4f8a35"/>').join('')+'</g>';
  h+='<g id="lfBeams"></g>';
  h+='<g id="lfSunB" class="tapme"><circle cx="230" cy="150" r="160" fill="url(#lfSunG)"/><circle cx="230" cy="150" r="70" fill="#ffe066"/></g>';
  // twig
  h+='<path d="M1600 1080C1350 990 1100 930 860 850" stroke="#5a3e2b" stroke-width="26" stroke-linecap="round" fill="none"/>';
  h+='<path d="M860 850L'+lp(0,-10).map(v=>v.toFixed(0)).join(' ')+'" stroke="#6f8f3a" stroke-width="16" stroke-linecap="round"/>';
  // leaf
  h+='<g id="lfLeaf" transform="'+LT+'"><path d="'+leafPath()+'" fill="url(#lfFill)" stroke="#2f5e1e" stroke-width="5"/>';
  h+='<path d="M0 0L0 -600" stroke="#d6eaa0" stroke-width="10" stroke-linecap="round" opacity=".85"/>';
  VEINS.forEach(v=>{h+='<path d="M'+v[0].join(' ')+'Q'+v[1].join(' ')+' '+v[2].join(' ')+'" stroke="#cfe596" stroke-width="5" fill="none" opacity=".8"/>'});
  h+='<path d="M-150 -420C-120 -500 -60 -560 -10 -590" stroke="#fff" stroke-width="14" opacity=".18" fill="none" stroke-linecap="round"/>';
  // tiny doors (stomata) shown big for kids
  [[-150,-170],[-90,-300],[140,-210],[100,-380],[-60,-460]].forEach(([x,y],i)=>{h+='<g class="lfDoor" transform="translate('+x+' '+y+')"><ellipse rx="22" ry="14" fill="#3e7a2a" stroke="#cfe596" stroke-width="3"/><ellipse class="lfGap" rx="14" ry="2" fill="#18350f"/></g>'});
  h+='<path id="lfGlow" d="'+leafPath()+'" fill="#fff6a0" opacity="0" pointer-events="none"/></g>';
  // air source (wind swirls) and water hint
  h+='<g id="lfAirB" class="tapme" transform="translate(110 610)"><circle r="78" fill="#fff" opacity=".85"/><path d="M-46 -18h50a18 18 0 10-18-18M-46 6h66a18 18 0 11-18 18M-46 30h32" fill="none" stroke="#5b86a8" stroke-width="10" stroke-linecap="round"/></g>';
  h+='<g id="lfWaterB" class="tapme" transform="translate(1440 860)"><circle r="70" fill="#fff" opacity=".9"/><path d="M0 -44C-24 -10 -36 8 -36 24a36 36 0 0072 0C36 8 24 -10 0 -44z" fill="#3d93c9"/></g>';
  h+='<g id="lfParts"></g>';
  svg.innerHTML=h;
  onTap($('#lfSunB'),()=>toggle('sun'));onTap($('#lfAirB'),()=>toggle('air'));onTap($('#lfWaterB'),()=>toggle('water'));onTap($('#lfLeaf'),()=>{if(ready())speak('Yum! This leaf is busy making sugar.');else{SFX.rustle();hintNext()}})}
 function ready(){return on.sun&&on.air&&on.water}
 function say(t,sp=true){const s=$('#lfSay');s.innerHTML='<p>'+t+'</p>'+speakBtnHTML();const b=$('.mini-speak',s);onTap(b,()=>speak(t,b));if(sp)speak(t,b)}
 function hintNext(){const m=!on.sun?'Tap the sun.':!on.air?'Tap the air swirl to let air in.':!on.water?'Tap the water drop to bring water from the roots.':'';if(m)say('This leaf still needs something. '+m)}
 const TX={sun:['Sunshine! The green in the leaf catches sunlight, like a tiny solar panel.','Nighttime. Without sunlight, the leaf cannot make food. It rests until morning.'],
  air:['Air comes in through tiny doors on the leaf, much too small to see. The leaf takes in a gas from the air called carbon dioxide. You breathe that gas out!','The tiny doors close.'],
  water:['Water comes up from the roots, through the stem, and into the leaf\u2019s veins.','The water stops.']};
 function toggle(k){on[k]=!on[k];if(k==='sun')SFX.sun();else if(k==='air')SFX.air();else SFX.drip();
  $('#lf'+k[0].toUpperCase()+k.slice(1)+'B').classList.toggle('tapme',!on[k]);upd();
  if(ready()){say('Now the leaf uses the sun\u2019s energy to mix air and water into sugar, food for the whole tree! And it lets out oxygen, the fresh air we breathe. Thank you, trees!');if(!told.made){told.made=1;setTimeout(()=>{SFX.yay();confetti(40)},600)}}
  else say(TX[k][on[k]?0:1]+(on[k]?nextWord():''))}
 function nextWord(){const m=!on.sun?' Now tap the sun.':!on.air?' Now tap the air swirl.':!on.water?' Now tap the water drop.':'';return m}
 function upd(){$('#lfDark').setAttribute('opacity',on.sun?0:.0);$$('.lfGap',svg).forEach(g=>g.setAttribute('ry',on.air?9:2));$$('#lfBar .bb[data-k]').forEach(b=>b.classList.toggle('on',on[b.dataset.k]))}
 let night=false;function setNight(n){night=n;$('#lfDark').setAttribute('opacity',n?.85:0);$('#lfStars').setAttribute('opacity',n?1:0);if(n&&on.sun){on.sun=false;upd();say(TX.sun[1])}else if(!n){say('Good morning! Tap the sun to wake up the leaf.')}$('#lfNightB').classList.toggle('on',n);$('#lfSunB').style.opacity=n?.15:1}
 function tick(now){if(CUR!=='leaves')return;const dt=Math.min(30,lastT?(now-lastT)/16.67:1);lastT=now;
  // spawn
  if(on.sun&&!night&&Math.random()<.25)parts.push({k:'sun',x:rr(250,420),y:rr(120,240),tx:rr(600,1000),ty:rr(300,700),t:0,sp:rr(.012,.02)});
  if(on.air&&Math.random()<.18){const d=[[-150,-170],[-90,-300],[140,-210],[100,-380],[-60,-460]][Math.random()*5|0];const [tx,ty]=lp(d[0],d[1]);parts.push({k:'air',x:rr(160,260),y:rr(560,660),tx,ty,t:0,sp:rr(.008,.012)})}
  if(on.water&&Math.random()<.2){const v=Math.random()<.4?null:VEINS[Math.random()*VEINS.length|0];parts.push({k:'water',path:v,t:0,sp:rr(.008,.012)})}
  if(ready()&&!night&&now-lastMake>650){lastMake=now;const [x,y]=lp(rr(-120,120),rr(-450,-150));parts.push({k:'sugar',x,y,t:0,sp:.014});parts.push({k:'o2',x,y,t:0,sp:.006,dx:rr(-160,160)})}
  let h='';parts=parts.filter(p=>{p.t+=p.sp*dt;if(p.t>=1){if(p.k==='sugar'){sugar++;$('#lfMeter span').textContent=sugar;if(sugar%5===0)SFX.sparkle()}return false}
   if(p.k==='sun'){const x=p.x+(p.tx-p.x)*p.t,y=p.y+(p.ty-p.y)*p.t;h+='<line x1="'+(x-26)+'" y1="'+(y-20)+'" x2="'+x.toFixed(0)+'" y2="'+y.toFixed(0)+'" stroke="#ffe066" stroke-width="7" stroke-linecap="round" opacity="'+(1-p.t).toFixed(2)+'"/>'}
   else if(p.k==='air'){const x=p.x+(p.tx-p.x)*p.t,y=p.y+(p.ty-p.y)*p.t+Math.sin(p.t*12)*16;h+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="9" fill="#e6f2fb" stroke="#5b86a8" stroke-width="3"/>'}
   else if(p.k==='water'){let x,y;if(p.t<.4){const s=p.t/.4;const a=[860,850],b=lp(0,-10);x=a[0]+(b[0]-a[0])*s;y=a[1]+(b[1]-a[1])*s}else{const s=(p.t-.4)/.6;if(!p.path){[x,y]=lp(0,-10-s*560)}else{const v=p.path;const u=1-s;const lx=u*u*v[0][0]+2*u*s*v[1][0]+s*s*v[2][0],ly=u*u*v[0][1]+2*u*s*v[1][1]+s*s*v[2][1];[x,y]=lp(lx,ly)}}
    h+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="8" fill="#3d93c9" stroke="#fff" stroke-width="2"/>'}
   else if(p.k==='sugar'){let x,y;const b=lp(0,-10);if(p.t<.5){const s=p.t/.5;x=p.x+(b[0]-p.x)*s;y=p.y+(b[1]-p.y)*s}else{const s=(p.t-.5)/.5;x=b[0]+(1500-b[0])*s;y=b[1]+(1040-b[1])*s*.9}
    h+='<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') rotate('+(p.t*200).toFixed(0)+')"><rect x="-11" y="-11" width="22" height="22" rx="3" fill="#f6d55c" stroke="#9a7413" stroke-width="2.5"/><path d="M-11 -4h22M-4 -11v22" stroke="#fff6c2" stroke-width="2"/></g>'}
   else if(p.k==='o2'){const x=p.x+p.dx*p.t,y=p.y-p.t*520;h+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(10+p.t*10).toFixed(0)+'" fill="#ffffff" fill-opacity=".25" stroke="#fff" stroke-width="3" opacity="'+(1-p.t).toFixed(2)+'"/>'}
   return true});
  $('#lfParts').innerHTML=h;$('#lfGlow').setAttribute('opacity',on.sun&&!night?(.16+.06*Math.sin(now/300)).toFixed(2):0);
  raf=requestAnimationFrame(tick)}
 function words(){SFX.tap();const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>Big words '+speakBtnHTML()+'</h2><div class="pimg"><figure><img src="assets/leaf.jpg" alt="A leaf with sunlight shining through" style="max-height:40vh"></figure><figure><img src="assets/maple.jpg" alt="Red bigtooth maple leaves in Utah" style="max-height:40vh"></figure></div><p><b>Photosynthesis</b> (say FOH-toh-SIN-thuh-sis). Photo means light, and synthesis means putting together. So it means putting together with light!</p><p><b>Chlorophyll</b> (say KLOR-uh-fill) is what makes leaves green. It catches the sunlight. In fall, trees stop making it, the green fades, and hidden yellows and oranges show through. Some trees, like Utah\u2019s bigtooth maples, also make bright reds.</p></div>','wide');const b=$('.mini-speak',c);onTap(b,()=>speak($$('p',c).map(p=>p.textContent).join(' '),b))}
 $('#lfBar').innerHTML='<button class="bb" data-k="sun"><svg style="color:#ffd84d"><use href="#i-sun"/></svg><b>Sunlight</b></button><button class="bb" data-k="air"><svg style="color:#bfe0f5"><use href="#i-air"/></svg><b>Air</b></button><button class="bb" data-k="water"><svg style="color:#7cc4f2"><use href="#i-drop"/></svg><b>Water</b></button><button class="bb" id="lfNightB"><svg><use href="#i-star"/></svg><b>Night</b></button><button class="bb go" id="lfWordsB"><svg><use href="#i-book"/></svg><b>Big words</b></button>';
 $$('#lfBar .bb[data-k]').forEach(b=>onTap(b,()=>{if(b.dataset.k==='sun'&&night)setNight(false);toggle(b.dataset.k)}));
 onTap($('#lfNightB'),()=>{SFX.tap();setNight(!night)});onTap($('#lfWordsB'),words);
 build();
 registerView('leaves',{t:'Leaves Make Food',ico:'i-sun',help:"Leaves are the tree's kitchen! To make food, a leaf needs three things: sunlight, air, and water. Tap the sun, the air swirl, and the water drop.",
  enter(){fit();lastT=0;if(!told.start){told.start=1;say("Leaves are the tree's kitchen! To make food, a leaf needs three things. Tap the sun, the air swirl, and the water drop.",false)}cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},leave(){cancelAnimationFrame(raf)},fit});
 function fit(){const r=svg.getBoundingClientRect();if(!r.width)return;const a=r.width/r.height;if(a<1.25){const W=1600,H=W/a;svg.setAttribute('viewBox','0 '+(560-H/2).toFixed(0)+' '+W+' '+H.toFixed(0));svg.setAttribute('preserveAspectRatio','xMidYMid meet')}else fitSVG(svg,0,1600)}
 return{toggle,setNight,words,get sugar(){return sugar},on}})();
