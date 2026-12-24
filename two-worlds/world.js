'use strict';
/* One Savior for the Whole World: light stars over both hemispheres */
const WD={lit:new Set(),done:false};
const GLOBE_STARS={beth:[[470,250],[560,190],[640,300],[520,380],[690,420],[600,470],[450,470],[720,250]],zar:[[1120,230],[1210,300],[1040,330],[1160,410],[1260,440],[1080,480],[1230,170],[1000,200]]};
function continent(d,fill){return `<path d="${d}" fill="${fill}" stroke="#d9c48e" stroke-width="3" stroke-linejoin="round"/>`}
function globeSVG(){const st=(arr,side)=>arr.map(([x,y],i)=>`<g class="wstar" data-id="${side}${i}" transform="translate(${x},${y})"><circle r="44" fill="transparent"/><circle class="halo" r="40" fill="url(#gGlow)"/><path class="sp" d="${ART.starPath(0,0,26,10)}" /><circle class="dot" r="7"/></g>`).join('');
 return `<svg id="wdSvg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>
 <radialGradient id="gGlow"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd86b" stop-opacity=".35"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
 <radialGradient id="ocean" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#2d5f9e"/><stop offset=".7" stop-color="#173a6e"/><stop offset="1" stop-color="#0b2046"/></radialGradient>
 <radialGradient id="atmo"><stop offset=".86" stop-color="#9fc5ff" stop-opacity="0"/><stop offset=".95" stop-color="#bcd6ff" stop-opacity=".45"/><stop offset="1" stop-color="#bcd6ff" stop-opacity="0"/></radialGradient>
 <clipPath id="globeClip"><circle cx="800" cy="640" r="470"/></clipPath></defs>
 <rect width="1600" height="1000" fill="#070c26"/>${ART.starsField(1600,1000,160,77,2)}
 <circle cx="800" cy="640" r="520" fill="url(#atmo)"/>
 <circle cx="800" cy="640" r="470" fill="url(#ocean)"/>
 <g clip-path="url(#globeClip)">
  <g fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="2">${[-300,-150,0,150,300].map(d=>`<ellipse cx="800" cy="${640+d}" rx="${Math.sqrt(Math.max(0,470*470-d*d)).toFixed(0)}" ry="30"/>`).join('')}${[-300,-150,150,300].map(d=>`<ellipse cx="${800+d}" cy="640" rx="40" ry="${Math.sqrt(Math.max(0,470*470-d*d)).toFixed(0)}"/>`).join('')}<line x1="800" y1="170" x2="800" y2="1110"/></g>
  <!-- old world: Europe, Africa, Asia -->
  <!-- old world: Europe, Africa, Asia (Bethlehem is in Judea) -->
  ${continent('M372 392L392 352L432 342L452 362L442 392L470 402L482 382L520 372L532 392L512 422L482 432L470 470L452 520L432 552L412 530L402 490L382 460L362 430Z','#d8c08a')}
  ${continent('M470 300Q520 270 580 290L640 300L690 330L660 360L620 350L600 380L560 370L540 340L500 340Z','#cdb67c')}
  ${continent('M560 380Q600 370 620 400L610 450Q590 470 570 440Z','#d8c08a')}
  ${continent('M640 380L680 370L690 420L670 470L650 440Z','#cdb67c')}
  <g class="wd-pin" transform="translate(520,404)"><circle r="9" fill="#b3263a" stroke="#fff" stroke-width="3"/></g>
  <!-- new world: the Americas (Zarahemla) -->
  ${continent('M930 330L990 310L1060 320L1110 350L1090 380L1050 390L1030 420L1000 440L990 420L960 400L930 370Z','#c4cf8e')}
  ${continent('M1000 450L1050 440L1090 470L1080 530L1060 600L1030 660L1010 640L1000 580L990 510Z','#b9c98a')}
  <g class="wd-pin" transform="translate(1040,520)"><circle r="9" fill="#b3263a" stroke="#fff" stroke-width="3"/></g>
  <path d="M330 640a470 470 0 0 1 940 0" fill="none"/>
  <ellipse cx="640" cy="420" rx="200" ry="140" fill="#fff" opacity=".05"/>
 </g>
 <circle cx="800" cy="640" r="470" fill="none" stroke="#e8d9a8" stroke-width="5" opacity=".7"/>
 <g class="wd-beth-label"><text x="540" y="150" text-anchor="middle">Bethlehem</text><text x="540" y="180" text-anchor="middle" class="sub">Luke 2</text></g>
 <g class="wd-zar-label"><text x="1060" y="130" text-anchor="middle">Zarahemla</text><text x="1060" y="160" text-anchor="middle" class="sub">3 Nephi 1</text></g>
 <g id="wdStars">${st(GLOBE_STARS.beth,'b')}${st(GLOBE_STARS.zar,'z')}</g>
 <g id="wdBigStar" opacity="0">${ART.glowStar(800,230,1.3)}</g>
 </svg>`}
$('#wdStage').innerHTML=globeSVG()+`<div class="wd-card" id="wdCard"></div>`;
const WD_TOTAL=GLOBE_STARS.beth.length+GLOBE_STARS.zar.length;
const WD_INTRO='Tap the stars to light up the sky over Bethlehem and over Zarahemla. Jesus Christ came for every child of God, everywhere in the world.';
const WD_END_SAY='The angel said, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord. And the Lord told Nephi, On the morrow come I into the world, to show unto the world that I will fulfill all that which I have caused to be spoken by the mouth of my holy prophets. Two worlds, one night, one Savior. Jesus Christ came for every child of God, everywhere. Merry Christmas!';
function wdCount(){$('#tbExtra').innerHTML=CUR==='world'?`<div class="count"><svg><use href="#i-star"/></svg>${WD.lit.size} / ${WD_TOTAL}</div>`:''}
function wdCard(){const c=$('#wdCard');
 if(WD.done){c.innerHTML=`${speakBtnHTML()}<div class="sc-txt"><div class="sc-t">One Savior for the Whole World</div><p class="verse">\u201cI bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.\u201d <small>Luke 2:10\u201311</small></p><p class="verse">\u201cOn the morrow come I into the world, to shew unto the world that I will fulfil all that which I have caused to be spoken by the mouth of my holy prophets.\u201d <small>3 Nephi 1:13</small></p><button class="wd-again" id="wdAgain"><svg><use href="#i-reset"/></svg> Light the stars again</button></div>`;
  onTap($('#wdAgain'),()=>{SFX.tap();stopSpeak();wdReset()})}
 else{const b=[...WD.lit].filter(x=>x[0]==='b').length,z=WD.lit.size-b;
  c.innerHTML=`${speakBtnHTML()}<div class="sc-txt"><div class="sc-t">Light the stars</div><p>Bethlehem: ${b} of ${GLOBE_STARS.beth.length} &nbsp;\u00b7&nbsp; Zarahemla: ${z} of ${GLOBE_STARS.zar.length}</p><p>${WD_INTRO}</p></div>`}
 onTap($('#wdCard .mini-speak'),e=>{e.stopPropagation();speak(WD.done?WD_END_SAY:WD_INTRO,$('#wdCard .mini-speak'))});
}
function wdReset(){WD.lit=new Set();WD.done=false;$$('#wdStars .wstar').forEach(s=>s.classList.remove('lit'));$('#wdBigStar').setAttribute('opacity','0');wdCard();wdCount()}
$$('#wdStars .wstar').forEach(s=>onTap(s,()=>{const id=s.dataset.id;if(s.classList.contains('lit')){SFX.star(WD.lit.size);return}s.classList.add('lit');WD.lit.add(id);SFX.star(WD.lit.size);wdCard();wdCount();
 if(WD.lit.size===WD_TOTAL&&!WD.done){WD.done=true;setTimeout(()=>{if(CUR!=='world')return;WD.done=true;$('#wdBigStar').setAttribute('opacity','1');SFX.joy();confetti(90);wdCard();speak(WD_END_SAY,$('#wdCard .mini-speak'))},700)}}));
registerView('world',{t:'One Savior for the Whole World',ico:'i-globe',help:WD_INTRO,enter(){wdCard();wdCount()}});

/* fit the globe view: keep the globe and both labels in view on narrow screens */
function wdFit(){const svg=$('#wdSvg');const r=svg.getBoundingClientRect();if(!r.width||!r.height)return;const a=r.width/r.height;
  if(a>=1.6){svg.setAttribute('viewBox','0 0 1600 1000');svg.setAttribute('preserveAspectRatio','xMidYMid slice')}
  else{const W=Math.max(1180,1000*a),H=W/a;svg.setAttribute('viewBox',`${(800-W/2).toFixed(1)} ${(560-H*0.56).toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet')}}
let wdFitT=0;addEventListener('resize',()=>{clearTimeout(wdFitT);wdFitT=setTimeout(wdFit,60)});
const _wdEnter=VIEWS.world.enter;VIEWS.world.enter=function(){_wdEnter&&_wdEnter();wdFit()};
