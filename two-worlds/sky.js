'use strict';
/* Split-Screen Night Sky: Bethlehem (Luke 2) and Zarahemla (3 Nephi 1) at the same moment */

const SKY_MOMENTS=[
 {k:'day',t:'Afternoon',beth:'It is afternoon in Bethlehem, the little town where King David was born long ago.',zar:'Five years ago, the prophet Samuel the Lamanite stood on the wall of Zarahemla. He promised that in five years, Jesus Christ would come into the world, and he told the signs to watch for.'},
 {k:'set',t:'Sunset',beth:'The sun begins to go down over the hills of Judea. Shepherds are out in the fields, watching their flocks.',zar:'The sun begins to go down over Zarahemla. The believers are watching the sky. Will Samuel\u2019s words come true?'},
 {k:'night',t:'Night',beth:'Night comes to Bethlehem. The shepherds keep watch over their flock by night, just as Luke tells us.',zar:'In Zarahemla, the believers are praying. Some people said that if the sign did not come, the believers would be put to death. Still, they kept watching and praying.'},
 {k:'angel',t:'The Angel & the Voice',beth:'Look! The angel of the Lord came upon the shepherds, and the glory of the Lord shone round about them, and they were sore afraid. The angel said, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.',zar:'Nephi, the son of Nephi, went out and bowed down and prayed mightily for his people. And the voice of the Lord came to him: Lift up your head and be of good cheer; for behold, the time is at hand, and on this night shall the sign be given, and on the morrow come I into the world.'},
 {k:'sign',t:'The Sign',beth:'Suddenly there was with the angel a multitude of the heavenly host, praising God and saying, Glory to God in the highest, and on earth peace, good will toward men.',zar:'At the going down of the sun, there was no darkness! The night was as light as if it were midday. Slide back and forth and watch: the sun goes down, but the sky stays bright.'},
 {k:'star',t:'The New Star',beth:'The shepherds said, Let us now go even unto Bethlehem. They came with haste and found Mary and Joseph, and the babe lying in a manger.',zar:'And behold, a new star appeared, just as the prophets had said. It was a day and a night and a day, as if it were one day. Jesus was coming into the world!'}];
const SK={t:0,raf:0,focus:'both'};
const skyStage=$('#skyStage');
function skyDefs(){return `<defs>
 <radialGradient id="gGlow"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffd86b" stop-opacity=".35"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunGlow"><stop offset="0" stop-color="#fff1b0"/><stop offset=".5" stop-color="#ffb347" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
 <radialGradient id="moonG"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#e8e0c0"/></radialGradient>
 <linearGradient id="bGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5a3a"/><stop offset="1" stop-color="#2a3322"/></linearGradient>
 <linearGradient id="zGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6b3a"/><stop offset="1" stop-color="#23401f"/></linearGradient>
 <linearGradient id="stableW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a45"/><stop offset="1" stop-color="#5e4529"/></linearGradient>
</defs>`}
function bethlehemSVG(){return `<svg class="sky-svg" id="bethSvg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">${skyDefs()}
 <rect class="sk" x="-800" y="-1200" width="2400" height="3400" fill="#0b1233"/>
 <g class="stars" transform="translate(0,-60)">${starsField(800,640,110,11)}</g>
 <circle class="moon" cx="560" cy="100" r="44" fill="url(#moonG)"/><circle class="moon" cx="544" cy="88" r="40" fill="#0b1233" opacity=".0"/>
 <g class="sun"><circle r="90" fill="url(#sunGlow)"/><circle r="40" fill="#ffe08a"/></g>
 <path d="M-800 470Q160 390 330 450T1600 410V2400H-800Z" fill="#232c4a" class="hill far"/>
 ${bethlehemTown(520,470,.9)}
 <path d="M-800 560Q200 480 420 550T1600 520V2400H-800Z" fill="url(#bGround)" class="ground"/>
 <path d="M-800 560Q200 480 420 550T1600 520" stroke="#6b7a4a" stroke-width="3" fill="none" opacity=".4"/>
 ${cypress(60,600,.9)}${cypress(740,600,1.1)}${palm(700,740,.8)}
 <!-- stable -->
 <g class="stable" transform="translate(440,690)">
  <ellipse class="stable-glow" cx="70" cy="-60" rx="190" ry="150" fill="url(#gGlow)"/>
  <path d="M-10 0V-110L70 -180L150 -110V0Z" fill="url(#stableW)"/>
  <path d="M-30 -104L70 -196L170 -104L150 -96L70 -172L-10 -96Z" fill="#a8834a"/>
  <path d="M30 -100V0H112V-100Q71 -128 30 -100Z" fill="#2a1d10"/>
  <g class="manger-scene">
   <path d="M40 -22H104L98 -4H46Z" fill="#8a5a2b"/><path d="M36 -26H108" stroke="#c9a24a" stroke-width="5"/>
   <path d="M46 -26Q70 -40 98 -26Z" fill="#e8cf7a"/>
   <ellipse cx="72" cy="-32" rx="24" ry="9" fill="#fffaf0"/><circle cx="92" cy="-36" r="8" fill="#f3c9a4"/>
   ${person(14,0,{robe:'#3f5d9e',head:'#f4efe6',skin:'#f0c6a0',scale:.8,kneel:true})}
   ${person(134,0,{robe:'#7a5232',head:'#b8452f',skin:'#d9a77c',beard:'#4a301c',scale:.82,flip:true})}
  </g>
  ${glowStar(70,-235,.5,'stable-star')}
 </g>
 <!-- shepherds -->
 <g class="shepherds">
  ${sheep(250,720,1.2)}${sheep(330,755,1.3,true)}${sheep(395,705,1.0)}
  <g class="shep afraid">${person(110,665,{robe:'#8c6a3f',head:'#d8c7a0',skin:'#d9a77c',beard:'#3b2616',staff:true,scale:1.15})}</g>
  <g class="shep">${person(205,690,{robe:'#6d5a7a',head:'#c9b48a',skin:'#e0b088',scale:1.0,flip:true})}</g>
  <g class="shep kneel">${person(45,725,{robe:'#9a5a3a',head:'#d8c7aa',skin:'#d9a77c',beard:true,kneel:true,scale:1.05})}</g>
  <g class="fire" transform="translate(300,745)"><ellipse rx="30" ry="8" fill="#3a2a1a"/><path d="M0 0Q-16 -26 0 -52Q6 -30 16 -22Q20 -8 0 0Z" fill="#ff9a3c"/><path d="M0 -2Q-8 -18 0 -34Q4 -20 9 -14Q10 -6 0 -2Z" fill="#ffe08a"/><circle r="70" fill="url(#gGlow)" opacity=".5"/></g>
 </g>
 <g class="angels-beth">${angel(300,250,.85,'a-main')}
  <g class="host">${[[110,150,.5],[215,95,.46],[385,100,.5],[480,150,.46],[150,260,.42],[440,255,.44],[300,60,.4],[540,230,.38]].map(([x,y,s],i)=>angel(x,y,s,'a-host h'+i)).join('')}</g>
 </g>
 ${glowStar(130,80,.6,'beth-star')}
 <g class="sky-hit" data-side="beth"><rect x="-800" y="-1200" width="2400" height="3400" fill="transparent"/></g>
</svg>`}
function zarahemlaSVG(){return `<svg class="sky-svg" id="zarSvg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">${skyDefs()}
 <rect class="sk" x="-800" y="-1200" width="2400" height="3400" fill="#0b1233"/>
 <rect class="zar-bright" x="-800" y="-1200" width="2400" height="3400" fill="#f6c98a" opacity="0"/>
 <g class="stars" transform="translate(0,-60)">${starsField(800,640,110,29)}</g>
 <g class="sun"><circle r="90" fill="url(#sunGlow)"/><circle r="40" fill="#ffe08a"/></g>
 <g class="lights" opacity="0">${[[120,140],[260,60],[420,170],[560,50],[680,180],[340,260],[80,300],[720,320]].map(([x,y],i)=>`<g transform="translate(${x},${y})" class="lt l${i}"><circle r="46" fill="url(#gGlow)"/><path d="${ART.starPath(0,0,16,6,6)}" fill="#fff8dc"/></g>`).join('')}</g>
 <path d="M-800 430L120 290L230 410L360 250L500 400L640 300L1600 430V2400H-800Z" fill="#2b3a5a" class="hill far"/>
 <path d="M-800 500Q200 420 420 490T1600 460V2400H-800Z" fill="url(#zGround)" class="ground"/>
 ${zarahemlaTown(420,580,.95)}
 <!-- believers -->
 <g class="believers">
  ${person(120,670,{robe:'#3e7a6a',skin:'#c98a5a',hair:'#1d1410',arms:'pray',kneel:true,scale:1.1})}
  ${person(250,700,{robe:'#8a4f6a',skin:'#d9a070',hair:'#1d1410',arms:'pray',head:'#e8d9b0',scale:1.05})}
  ${person(340,665,{robe:'#4a6a9a',skin:'#c98a5a',hair:'#1d1410',arms:'up',scale:.95})}
  <g class="nephi">${person(200,735,{robe:'#f1ead8',skin:'#b97a4e',hair:'#1d1410',sash:'#b23a3a',kneel:true,arms:'pray',scale:1.2})}<circle class="voice-glow" cx="200" cy="605" r="110" fill="url(#gGlow)" opacity="0"/></g>
 </g>
 <g class="samuel" opacity=".0">${person(672,440,{robe:'#a8703a',skin:'#b97a4e',hair:'#1d1410',arms:'up',scale:.8})}</g>
 ${glowStar(330,110,.8,'zar-star')}
 <g class="sky-hit" data-side="zar"><rect x="-800" y="-1200" width="2400" height="3400" fill="transparent"/></g>
</svg>`}
skyStage.innerHTML=`<div class="sky-half beth" id="bethHalf"><div class="sky-tag l"><b>Bethlehem</b><small>Luke 2</small></div>${bethlehemSVG()}</div>
 <div class="sky-half zar" id="zarHalf"><div class="sky-tag r"><b>Zarahemla</b><small>3 Nephi 1</small></div>${zarahemlaSVG()}</div>
 <div class="sky-card" id="skyCard"></div>`;
const skyBar=$('#skyBar');
skyBar.innerHTML=`<div class="seg focus-seg" role="group" aria-label="Which sky">
  <button data-f="beth">Bethlehem</button><button data-f="both" class="on">Both</button><button data-f="zar">Zarahemla</button></div>
 <div class="slider-wrap"><span class="sl-ico"><svg><use href="#i-sun"/></svg></span>
  <input type="range" id="skySlider" min="0" max="1000" value="0" step="1" aria-label="Time of day">
  <span class="sl-ico moon-ico"><svg><use href="#i-moon"/></svg></span></div>
 <button class="play-btn" id="skyPlay" aria-label="Play the night"><svg><use href="#i-play"/></svg></button>
 <div class="moments" id="skyMoments">${SKY_MOMENTS.map((m,i)=>`<button class="mom" data-i="${i}"><i></i><span>${m.t}</span></button>`).join('')}</div>`;
const MOM_T=[0,.2,.38,.55,.74,.93];
function skyMomentAt(t){let k=0;MOM_T.forEach((m,i)=>{if(t>=m-.001)k=i});return k}
// color helpers
function hex(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(a,b,t){const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')}
function mixStops(stops,t){for(let i=0;i<stops.length-1;i++){const [t0,c0]=stops[i],[t1,c1]=stops[i+1];if(t<=t1)return mix(c0,c1,clamp((t-t0)/(t1-t0),0,1))}return stops[stops.length-1][1]}
const BETH_SKY=[[0,'#6fb3e6'],[.18,'#f2a45c'],[.32,'#5a4a86'],[.42,'#0b1233'],[1,'#070c26']];
const ZAR_SKY=[[0,'#6fb3e6'],[.18,'#f2a45c'],[.32,'#f0b27a'],[.45,'#e9b98a'],[1,'#e3b483']];
const ZAR_REAL=[[0,'#6fb3e6'],[.18,'#f2a45c'],[.32,'#5a4a86'],[.42,'#0b1233'],[1,'#070c26']];
function skyRender(){const t=SK.t,m=skyMomentAt(t);
 const b=$('#bethSvg'),z=$('#zarSvg');
 const sunX=lerp(120,700,t),sunY=lerp(110,640,Math.pow(t/.42,1.3));
 // Bethlehem
 $('.sk',b).setAttribute('fill',mixStops(BETH_SKY,t));
 const nightB=clamp((t-.3)/.14,0,1);
 $('.stars',b).setAttribute('opacity',nightB.toFixed(2));
 $('.moon',b).setAttribute('opacity',(nightB*.95).toFixed(2));
 const bs=$('.sun',b);bs.setAttribute('transform',`translate(${sunX.toFixed(1)},${sunY.toFixed(1)})`);bs.setAttribute('opacity',t<.46?(1-clamp((t-.4)/.06,0,1)).toFixed(2):'0');
 const showAngel=t>=MOM_T[3]-.02&&t<MOM_T[5]+.2;
 $('.a-main',b).style.opacity=showAngel?1:0;
 $$('.a-host',b).forEach((a,i)=>{a.style.opacity=(t>=MOM_T[4]-.02)?1:0;a.style.transitionDelay=(i*.08)+'s'});
 const stableOn=t>=MOM_T[5]-.02;$('.stable-glow',b).style.opacity=stableOn?1:.15;$('.manger-scene',b).style.opacity=stableOn?1:.35;
 $('.stable-star',b).style.opacity=stableOn?1:0;
 $('.beth-star',b).style.opacity=0;
 $$('.shep',b).forEach(s=>s.classList.toggle('look-up',showAngel));
 // Zarahemla: the sun sets but there is NO darkness (3 Nephi 1:15, 19)
 const zn=clamp((t-.3)/.14,0,1);
 $('.sk',z).setAttribute('fill',mixStops(ZAR_SKY,t));
 $('.zar-bright',z).setAttribute('opacity','0');
 $('.stars',z).setAttribute('opacity',(zn*.25).toFixed(2));
 const zs=$('.sun',z);zs.setAttribute('transform',`translate(${(800-sunX).toFixed(1)},${sunY.toFixed(1)})`);zs.setAttribute('opacity',(t<.5?1-clamp((t-.42)/.08,0,1)*.35:.65).toFixed(2));
 $('.lights',z).setAttribute('opacity',t>=MOM_T[4]-.02?1:0);
 $('.samuel',z).setAttribute('opacity',t<MOM_T[1]?'.95':'0');
 $('.voice-glow',z).setAttribute('opacity',(t>=MOM_T[3]-.02&&t<MOM_T[5])?'.9':'0');
 $('.zar-star',z).style.opacity=t>=MOM_T[5]-.02?1:0;
 $$('.zwall',z).forEach(w=>{});
 // labels & controls
 $$('#skyMoments .mom').forEach((e,i)=>e.classList.toggle('on',i===m));
 $('#skySlider').value=Math.round(t*1000);
 if(SK.moment!==m){const prev=SK.moment;SK.moment=m;skyCard(m);if(prev!==undefined&&CUR==='sky'){if(m===4)SFX.dawn();else if(m===5)SFX.star(2);else if(m===3)SFX.chime()}}
}
function skyCard(m){const M=SKY_MOMENTS[m];const side=SK.focus;
 const body=side==='beth'?`<p><b>Bethlehem:</b> ${M.beth}</p>`:side==='zar'?`<p><b>Zarahemla:</b> ${M.zar}</p>`:`<div class="sc-cols"><p><b>Bethlehem:</b> ${M.beth}</p><p><b>Zarahemla:</b> ${M.zar}</p></div>`;
 $('#skyCard').innerHTML=`${speakBtnHTML()}<div class="sc-txt"><div class="sc-t">${M.t}</div>${body}</div>`;
 onTap($('#skyCard .mini-speak'),e=>{e.stopPropagation();speak(skySay(m),$('#skyCard .mini-speak'))});
}
function skySay(m){const M=SKY_MOMENTS[m];return SK.focus==='beth'?'Bethlehem. '+M.beth:SK.focus==='zar'?'Zarahemla. '+M.zar:'Bethlehem. '+M.beth+' Zarahemla. '+M.zar}
function skySet(t,quiet){SK.t=clamp(t,0,1);skyRender()}
function skyStopPlay(){if(SK.raf){cancelAnimationFrame(SK.raf);SK.raf=0}$('#skyPlay').classList.remove('playing');$('#skyPlay use').setAttribute('href','#i-play')}
function skyPlay(){if(SK.raf){skyStopPlay();return}if(SK.t>.98)skySet(0);stopSpeak();$('#skyPlay').classList.add('playing');$('#skyPlay use').setAttribute('href','#i-pause');
 let last=performance.now();const step=now=>{const dt=(now-last)/1000;last=now;skySet(SK.t+dt/26);if(SK.t>=1){skyStopPlay();return}SK.raf=requestAnimationFrame(step)};SK.raf=requestAnimationFrame(step)}
onTap($('#skyPlay'),skyPlay);
$('#skySlider').addEventListener('input',e=>{skyStopPlay();skySet(+e.target.value/1000)});
$('#skySlider').addEventListener('pointerdown',()=>unlockAudio());
$$('#skyMoments .mom').forEach(b=>onTap(b,()=>{skyStopPlay();SFX.tap();const i=+b.dataset.i;skySet(MOM_T[i]+.01);speak(skySay(i),$('#skyCard .mini-speak'))}));
$$('.focus-seg button').forEach(b=>onTap(b,()=>{SFX.tap();SK.focus=b.dataset.f;$$('.focus-seg button').forEach(x=>x.classList.toggle('on',x===b));skyStage.dataset.focus=SK.focus;skyCard(SK.moment)}));
$$('.sky-hit',skyStage).forEach(h=>onTap(h,()=>{const s=h.dataset.side;if(SK.focus!==s){SK.focus=s;$$('.focus-seg button').forEach(x=>x.classList.toggle('on',x.dataset.f===s));skyStage.dataset.focus=s;SFX.tap()}skyCard(SK.moment);speak(skySay(SK.moment),$('#skyCard .mini-speak'))}));
skyStage.dataset.focus='both';
registerView('sky',{t:'Two Night Skies',ico:'i-moon',help:'Here are two skies at the very same time. On the left is Bethlehem, where Jesus was born. On the right is Zarahemla, far across the sea. Slide the sun, or press play, to watch the day turn into night. In Bethlehem the sky grows dark, but in Zarahemla the night stays bright! Tap a sky to hear its story.',
 enter(){skyRender()},leave(){skyStopPlay()}});

/* fit each half so the band y=0..870 (sky down to the people, above the story card) always shows */
function skyFit(){$$('.sky-svg').forEach(svg=>{const r=svg.getBoundingClientRect();if(!r.width||!r.height)return;const a=r.width/r.height,H=870,W=H*a;
  if(a>=800/H){svg.setAttribute('viewBox',`${(400-W/2).toFixed(1)} 0 ${W.toFixed(1)} ${H}`)}
  else{const h=800/a,y0=h>H?-(h-H)*.3:0;svg.setAttribute('viewBox',`0 ${y0.toFixed(1)} 800 ${h.toFixed(1)}`)}
  svg.setAttribute('preserveAspectRatio','xMidYMin slice')})}
let skyFitT=0;addEventListener('resize',()=>{clearTimeout(skyFitT);skyFitT=setTimeout(skyFit,60)});
const _skyEnter=VIEWS.sky.enter;VIEWS.sky.enter=function(){_skyEnter&&_skyEnter();skyFit();setTimeout(skyFit,50)};
$$('.focus-seg button').forEach(b=>onTap(b,()=>{setTimeout(skyFit,30);setTimeout(skyFit,480)}));
$$('.sky-hit',skyStage).forEach(h=>onTap(h,()=>{setTimeout(skyFit,30);setTimeout(skyFit,480)}));
$$('.sky-half').forEach(h=>h.addEventListener('transitionend',skyFit));
