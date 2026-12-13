'use strict';
/* A TREE'S YEAR */
const SEASONS=(()=>{
 const svg=$('#ssSvg'),cv=$('#ssSlice');const GY=820,TX=720;
 let r0=12345;const R=()=>{r0=(r0*16807)%2147483647;return r0/2147483647};
 const seg=[],tips=[];
 function grow(x,y,a,len,w,d){const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;seg.push([x,y,x2,y2,w]);if(d===0||len<26){tips.push([x2,y2]);return}
  const n=d>3?2:R()<.5?2:3;for(let i=0;i<n;i++){const na=a+(i-(n-1)/2)*(.5+R()*.35)+(R()-.5)*.3;grow(x2,y2,na,len*(.68+R()*.12),w*.66,d-1)}if(d<3)tips.push([x2,y2])}
 grow(TX,GY,-Math.PI/2,190,46,6);
 const LV=[];tips.forEach(t=>{for(let k=0;k<5;k++)LV.push({x:t[0]+(R()-.5)*70,y:t[1]+(R()-.5)*60,r:R()*360,o:R(),drop:9.2+R()*1.6,s:.8+R()*.5})});
 let m=0,year=1,playing=false,last=0,lastSeason='',falling=[],snow=[],sliceKey='',raf=0,heard={};
 const baseRings=[1.2,1.1,1.25,.7,1.15];
 const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
 function season(mm){const i=Math.floor(mm)%12;return i<2||i===11?'winter':i<5?'spring':i<8?'summer':'fall'}
 const TXT={winter:'Winter. The tree is resting. Its leaves are gone, and its buds are tucked in tight, waiting for spring. Inside, the cambium rests too, so no new wood grows.',
  spring:'Spring! Buds open and new leaves unfold. The cambium wakes up and makes big, light-colored wood cells. That is the light part of this year\u2019s ring.',
  summer:'Summer. The leaves make lots of food in the sunshine. Later in summer, the cambium makes smaller, darker wood. That is the dark part of the ring.',
  fall:'Fall. The tree stops making green, so hidden yellows and oranges show, and some leaves turn red. This year\u2019s ring is finished, and the leaves fall to the ground.'};
 const lerpC=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 const rgb=c=>'rgb('+c.join(',')+')';
 function leafState(L,mm){// returns null (no leaf) or {c,s}
  if(mm<3||mm>=L.drop+ (mm>=11?0:0)&&mm>=L.drop)return null;
  let s=Math.min(1,Math.max(.25,(mm-3)/1.3))*L.s;let c;
  const G1=[150,205,90],G2=[70,140,50],Y=[232,190,50],O=[224,120,30],Rd=[196,52,38];
  if(mm<4.5)c=lerpC(G1,G2,(mm-3)/1.5);else if(mm<8.2+L.o*.6)c=G2;else{const t=Math.min(1,(mm-8.2-L.o*.6)/1.2);const tgt=L.o<.35?Y:L.o<.7?O:Rd;c=lerpC(G2,tgt,t)}
  return{c,s}}
 function skyCol(mm){const s=season(mm);return{winter:['#a9bccb','#e4ecf1'],spring:['#8ec5ea','#e6f4ea'],summer:['#5fa9e0','#d9eefa'],fall:['#9db7cf','#f3e3c8']}[s]}
 function draw(now){const s=season(m);const [s1,s2]=skyCol(m);let h='<defs><linearGradient id="ssSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s1+'"/><stop offset="1" stop-color="'+s2+'"/></linearGradient><linearGradient id="ssTr" x1="0" x2="1"><stop offset="0" stop-color="#3e2c1f"/><stop offset=".4" stop-color="#6b4f39"/><stop offset="1" stop-color="#33241a"/></linearGradient></defs>';
  h+='<rect x="-800" y="-1600" width="3200" height="'+(1600+GY)+'" fill="url(#ssSky)"/>';
  const snowy=m<2.3||m>=11.2;
  h+='<path d="M-800 '+(GY-40)+'L-300 520L0 600L250 430L520 560L760 470L1050 590L1300 420L1600 560L2000 470L2400 600V'+GY+'H-800Z" fill="#7d93a6"/>';
  h+='<path d="M250 430L320 480L285 478L360 520L190 500ZM1300 420L1370 470L1340 468L1410 510L1240 492Z" fill="#fff" opacity="'+(s==='summer'?.4:.95)+'"/>';
  const ground=snowy?'#f4f7fa':s==='fall'?'#a39050':s==='spring'?'#86b85a':'#6da544';
  h+='<rect x="-800" y="'+(GY-10)+'" width="3200" height="700" fill="'+ground+'"/>';
  // fallen leaves on ground in fall
  if(m>=9.3&&m<11.4){const k=Math.min(1,(m-9.3)/1.2)*(m>11?Math.max(0,1-(m-11)/.4):1);for(let i=0;i<60*k;i++){const L=LV[i*3%LV.length];h+='<ellipse cx="'+(TX-330+(i*37)%660)+'" cy="'+(GY+8+(i*13)%60)+'" rx="10" ry="5" fill="'+(['#d9a030','#c96a24','#a8402a'][i%3])+'"/>'}}
  // little evergreen
  h+='<g id="ssPine" transform="translate(1210 '+GY+')"><path d="M0 -330L70 -200H40L105 -90H60L130 10H-130L-60 -90H-105L-40 -200H-70Z" fill="#2f5e33"/><rect x="-14" y="8" width="28" height="30" fill="#4a3526"/>'+(snowy?'<path d="M0 -330L30 -275L-30 -275ZM-60 -190L60 -190L45 -175L-45 -175ZM-90 -80L90 -80L75 -66L-75 -66Z" fill="#fff"/>':'')+'<circle cx="0" cy="-150" r="170" fill="transparent"/></g>';
  // branches
  seg.forEach(([x1,y1,x2,y2,w])=>{h+='<path d="M'+x1.toFixed(0)+' '+y1.toFixed(0)+'L'+x2.toFixed(0)+' '+y2.toFixed(0)+'" stroke="url(#ssTr)" stroke-width="'+w.toFixed(1)+'" stroke-linecap="round"/>'});
  if(snowy)seg.forEach(([x1,y1,x2,y2,w])=>{if(w>6&&Math.abs(y2-y1)<Math.abs(x2-x1)*1.2)h+='<path d="M'+x1.toFixed(0)+' '+(y1-w*.45).toFixed(0)+'L'+x2.toFixed(0)+' '+(y2-w*.45).toFixed(0)+'" stroke="#fff" stroke-width="'+(w*.35).toFixed(1)+'" stroke-linecap="round"/>'});
  // buds
  if(m>=1.5&&m<3.6)tips.forEach((t,i)=>{if(i%2)return;const sw=Math.min(1,(m-1.5)/1.5);h+='<circle cx="'+t[0].toFixed(0)+'" cy="'+t[1].toFixed(0)+'" r="'+(3+sw*4).toFixed(1)+'" fill="'+(m<3?'#9c3b2a':'#a8d26a')+'"/>'});
  // leaves
  let lh='';LV.forEach(L=>{const st=leafState(L,m);if(!st)return;const sz=15*st.s;lh+='<path transform="translate('+L.x.toFixed(0)+' '+L.y.toFixed(0)+') rotate('+L.r.toFixed(0)+') scale('+(sz/15).toFixed(2)+')" d="M0 -16C10 -10 12 6 0 14C-12 6 -10 -10 0 -16Z" fill="'+rgb(st.c)+'"/>'});h+=lh;
  // falling leaves
  falling.forEach(f=>{h+='<path transform="translate('+f.x.toFixed(0)+' '+f.y.toFixed(0)+') rotate('+f.r.toFixed(0)+')" d="M0 -12C8 -7 9 5 0 11C-9 5 -8 -7 0 -12Z" fill="'+f.c+'"/>'});
  snow.forEach(f=>{h+='<circle cx="'+f.x.toFixed(0)+'" cy="'+f.y.toFixed(0)+'" r="'+f.r.toFixed(1)+'" fill="#fff" opacity=".9"/>'});
  // month badge
  h+='<g transform="translate(430 '+(GY+92)+')"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="rgba(14,30,18,.82)" stroke="#e8b84a" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="40" font-weight="800" fill="#fff">'+MN[Math.floor(m)%12]+'</text></g>';
  svg.innerHTML=h;onTap($('#ssPine'),pine)}
 function pine(){SFX.rustle();const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>Evergreens '+speakBtnHTML()+'</h2><p>Pines, firs and spruces keep their needles all winter, so they stay green all year. They still grow one ring every year, just like the maple! Want to learn why evergreens stay green, and what the Christmas tree can remind us of?</p><div class="row"><a class="chip on" href="../christmas-tree/" style="text-decoration:none">Open O Christmas Tree!</a></div></div>','wide');const b=$('.mini-speak',c);onTap(b,()=>speak($('p',c).textContent,b));speak($('p',c).textContent,b)}
 function slice(force){const g=Math.max(0,Math.min(1,(m-3)/5.5));const key=year+':'+(g*40|0);if(!force&&key===sliceKey)return;sliceKey=key;
  const ws=baseRings.concat(Array.from({length:year-1},(_,i)=>[1.1,.8,1.25,.6,1.0][i%5]));let opts={seed:3,pal:'pine',cracks:1};
  const S=Math.round(cv.getBoundingClientRect().width*Math.min(2,devicePixelRatio||1))||300;
  if(g>0){ws.push(1.05);opts.grow=g}const mm=WOOD.make(Object.assign(opts,{widths:ws}));WOOD.render(mm,cv,S);
  if(g>0&&g<1){const c=cv.getContext('2d');const gg=WOOD.geom(mm,S);c.save();c.strokeStyle='rgba(255,230,120,.95)';c.lineWidth=Math.max(2,S/110);c.stroke(WOOD.ringPath(mm,gg,mm.n-1));c.restore()}
  $('#ssSliceLbl').textContent=g>0&&g<1?'New ring growing!':'Inside the trunk'}
 function say(t,sp=true){const s=$('#ssSay');s.innerHTML='<p>'+t+'</p>'+speakBtnHTML();const b=$('.mini-speak',s);onTap(b,()=>speak(t,b));if(sp)speak(t,b)}
 function setM(v,fromPlay){const prev=m;m=v;if(m>=12){m-=12;year++;$('#ssYear b').textContent=year;SFX.chime();say('One whole year, one new ring! A light part from spring and a dark part from summer. The tree is one year older.');lastSeason='winter'}
  const s=season(m);if(s!==lastSeason&&!(prev>=11&&m<1&&fromPlay)){lastSeason=s;say(TXT[s],fromPlay||true);if(s==='spring')SFX.bird();if(s==='winter')SFX.snow();if(s==='fall')SFX.rustle()}
  const th=$('#ssTh');if(th)th.style.left='calc(24px + (100% - 48px) * '+(m/12).toFixed(4)+')';}
 function tick(now){if(CUR!=='seasons')return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(playing)setM(m+dt/2.6,true);
  // falling leaves & snow
  if(m>=9.2&&m<11&&Math.random()<.35){const L=LV[Math.random()*LV.length|0];const st=leafState(L,m);if(st)falling.push({x:L.x,y:L.y,r:0,vx:(Math.random()-.5)*1.5,vy:1.2+Math.random(),c:rgb(st.c)})}
  if((m<2.2||m>=11.2)&&Math.random()<.6)snow.push({x:-200+Math.random()*2000,y:-20-Math.random()*200,r:2+Math.random()*3,v:1+Math.random()*1.5});
  falling=falling.filter(f=>{f.x+=f.vx+Math.sin(f.y/30);f.y+=f.vy;f.r+=3;return f.y<GY+20});snow=snow.filter(f=>{f.y+=f.v;f.x+=Math.sin(f.y/40)*.5;return f.y<GY+40});
  if(!(tick.f=(tick.f||0)+1)%2||!playing)draw(now);slice();raf=requestAnimationFrame(tick)}
 function play(){playing=!playing;$('#ssPlay use').setAttribute('href',playing?'#i-pause':'#i-play');SFX.tap();last=0}
 function buildBar(){$('#ssBar').innerHTML='<button class="ss-play" id="ssPlay" aria-label="Play"><svg><use href="#i-play"/></svg></button><div class="ss-track" id="ssTrack"><div class="ln"></div><div class="ms">'+'JFMAMJJASOND'.split('').map(c=>'<span>'+c+'</span>').join('')+'</div><div class="th" id="ssTh"><svg><use href="#i-maple"/></svg></div></div><div class="ss-year" id="ssYear"><small>year</small><b>1</b></div>';
  onTap($('#ssPlay'),play);const tr=$('#ssTrack');let drag=false;
  const at=e=>{const r=tr.getBoundingClientRect();return Math.max(0,Math.min(11.99,(e.clientX-r.left-24)/(r.width-48)*12))};
  tr.addEventListener('pointerdown',e=>{drag=true;tr.setPointerCapture(e.pointerId);unlockAudio();if(playing)play();setM(at(e));sliceKey=''});
  tr.addEventListener('pointermove',e=>{if(drag){setM(at(e))}});tr.addEventListener('pointerup',()=>{drag=false});tr.addEventListener('pointercancel',()=>{drag=false})}
 buildBar();
 registerView('seasons',{t:"A Tree's Year",ico:'i-maple',help:'Watch one whole year in the life of a tree. Tap play, or slide the leaf along the months. Watch the little slice: a new ring grows each spring and summer.',
  enter(){fitSVG(svg,250,1450);last=0;if(!heard.s){heard.s=1;lastSeason=season(m);say('Watch one whole year go by! Tap play, or slide the leaf through the months. Watch the slice in the corner grow a new ring.',false)}setM(m);sliceKey='';cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},leave(){cancelAnimationFrame(raf);if(playing)play()},fit(){fitSVG(svg,250,1450);sliceKey=''}});
 return{setM,play,pine,get m(){return m},get year(){return year}}})();
