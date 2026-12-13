'use strict';
/* ===== 5. A Roman day: sundial, water clock, Roman hours ===== */
const ROM={tab:'sun',t:.3,playing:false,lastHr:0,wk:{run:false,L:0,speed:1,hr:0},season:'eq',selHr:0,raf:0};
const RMV=$('#v-roman');
RMV.innerHTML='<div class="rm-wrap"><nav class="rm-tabs bar" id="rmTabs">'+
 [['sun','Sundial','i-sun'],['water','Water clock','i-bell'],['hours','Roman hours','i-clock']].map(([k,n,i])=>'<button class="chip" data-t="'+k+'"><svg width="22" height="22"><use href="#'+i+'"/></svg>'+n+'</button>').join('')+'</nav><div class="rm-body" id="rmBody"></div></div>';
const LAT=41.9*Math.PI/180;
const ROM_HR=k=>-90+15*k;
const dialAng=H=>Math.atan2(Math.sin(LAT)*Math.sin(H*Math.PI/180),Math.cos(H*Math.PI/180)); /* radians from north, clockwise */
function clockStr(t){const mins=Math.round((6+12*t)*60/5)*5,h24=Math.floor(mins/60)%24,m=mins%60;const h=h24%12||12;return h+':'+pad2(m)+(h24<12?' in the morning':' in the afternoon')}
function rmShow(tab){ROM.tab=tab;stopChime();ROM.playing=false;ROM.wk.run=false;cancelAnimationFrame(ROM.raf);
  $$('#rmTabs .chip').forEach(c=>c.classList.toggle('on',c.dataset.t===tab));
  if(tab==='sun')rmSun();else if(tab==='water')rmWater();else rmHours();
  VIEWS.roman.t=({sun:'A Roman Day: Sundial',water:'A Roman Day: Water Clock',hours:'A Roman Day: Hours'})[tab];$('#tbTitle').textContent=VIEWS.roman.t}
$$('#rmTabs .chip').forEach(c=>onTap(c,()=>{SFX.tap();rmShow(c.dataset.t);speak(rmHelp(),null,{rate:.92})}));
function rmHelp(){
  if(ROM.tab==='sun')return 'The Romans told time with the sun. Drag the sun across the sky and watch the shadow move on the sundial. Each line is one Roman hour. The Romans split the daylight into twelve hours, from sunrise to sunset. When the shadow reaches the line marked V I, it is midday. The Latin word for sixth is sexta, and that is where the word siesta comes from!';
  if(ROM.tab==='water')return 'A water clock, called a clepsydra, works on cloudy days and at night. Water drips slowly into the tall glass tube. A float rises, and its pointer shows the hour. Tap Start and watch the twelve hours go by.';
  return 'The Romans always cut the daylight into twelve hours. In summer the days are long, so each hour was longer, about seventy five minutes. In winter the days are short, so each hour was shorter, about forty five minutes. Pick a season and tap an hour to see when it starts on our clocks.'}
/* ---- sundial ---- */
function rmSun(){const B=$('#rmBody');
  let lines='',labs='';
  for(let k=0;k<=12;k++){const th=dialAng(ROM_HR(k)),x=210+Math.sin(th)*186,y=262-Math.cos(th)*186;
    lines+='<line x1="210" y1="262" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#5a4326" stroke-width="'+(k===6?3.6:2)+'" stroke-linecap="round"/>';
    if(k>0){const rr=(k===5||k===7)?132:(k===12?150:158),lx=210+Math.sin(th)*rr-(k===12?6:0),ly=262-Math.cos(th)*rr-(k===12?16:0);labs+='<text x="'+lx.toFixed(1)+'" y="'+ly.toFixed(1)+'" class="rm-dn" data-k="'+k+'" text-anchor="middle" dominant-baseline="central" font-size="'+(k===4?'17':'20')+'">'+(k===4?'IIII':toRoman(k))+'</text>'}}
  /* sky ticks */
  let skyT='';for(let k=1;k<=12;k++){const tt=(k-.5)/12,p=rmSunPos(tt);skyT+='<text x="'+(p.x).toFixed(0)+'" y="'+(p.y-52).toFixed(0)+'" text-anchor="middle" class="rm-sk" data-k="'+k+'" font-size="17">'+(k===4?'IIII':toRoman(k))+'</text>'}
  B.innerHTML='<div class="rm-sun"><div class="rm-sky" id="rmSky"><svg viewBox="0 0 640 470" id="rmSkySvg" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop id="sk0" offset="0" stop-color="#7fc4e8"/><stop id="sk1" offset="1" stop-color="#e5f3fb"/></linearGradient><radialGradient id="sunG"><stop offset="0" stop-color="#fff7c4"/><stop offset=".55" stop-color="#ffd23f"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs>'+
   '<rect x="3" y="3" width="634" height="464" rx="24" fill="url(#skyG)" stroke="#7a4e26" stroke-width="6"/><path id="rmArc" d="'+rmArcPath()+'" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-dasharray="3 12" stroke-linecap="round"/>'+skyT+
   '<g id="rmSunG" style="cursor:grab"><circle r="62" fill="url(#sunG)"/><circle r="27" fill="#ffd23f" stroke="#fff6c0" stroke-width="4"/><path d="M-9 -3q9 -9 18 0" stroke="#d9a000" stroke-width="2.4" fill="none" opacity=".0"/></g>'+
   '<path d="M0 408q120-34 240-8t240-6 160 14V470H0z" fill="#8aa05a"/><path d="M0 436q160-26 330-6t310-4V470H0z" fill="#6d8643"/>'+
   '<g transform="translate(420 352)" fill="#efe4cc" stroke="#a89873" stroke-width="2"><path d="M-12 30l92-0 0-8-92 0z"/><path d="M-4 -8L36 -34 76 -8z" fill="#e2d4b4"/><rect x="-4" y="-8" width="80" height="8"/>'+[0,16,32,48,64].map(x=>'<rect x="'+x+'" y="0" width="10" height="22" fill="#f6efdf"/>').join('')+'</g>'+
   '<text x="320" y="460" text-anchor="middle" fill="#fff" font-size="14" font-weight="800" opacity=".9">sunrise \u2190 drag the sun \u2192 sunset</text></svg></div>'+
   '<div class="rm-dial"><svg viewBox="0 0 420 300" id="rmDialSvg" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="stoneG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4ead5"/><stop offset="1" stop-color="#cdbd98"/></linearGradient></defs>'+
   '<path d="M14 262A196 196 0 0 1 406 262Z" fill="url(#stoneG)" stroke="#7a6743" stroke-width="5"/><path d="M26 262A184 184 0 0 1 394 262Z" fill="none" stroke="#9c8a62" stroke-width="2"/>'+
   '<path id="rmWedge" d="" fill="#e0b15a" fill-opacity=".38"/>'+lines+labs+
   '<g id="rmGn"><path d="M205 262L215 262L214 146L206 146Z" fill="#f9f2e0" stroke="#8c7a52" stroke-width="2.2"/><circle cx="210" cy="146" r="5" fill="#8c7a52"/></g>'+
   '<path id="rmShadow" d="" fill="#2a1b10" fill-opacity=".7"/>'+
   '<rect x="14" y="262" width="392" height="30" rx="8" fill="#b9a67c" stroke="#7a6743" stroke-width="4"/></svg></div></div>'+
   '<div class="rm-bottom"><div class="rm-read panel" id="rmRead"></div><div class="bar"><button class="btn" id="rmPlay"><svg><use href="#i-play"/></svg>Run the day</button><button class="btn ghost" id="rmPhoto1"><svg><use href="#i-photo"/></svg>A real sundial</button><button class="btn ghost" id="rmPhoto2"><svg><use href="#i-photo"/></svg>Tower of the Winds</button></div></div>';
  const sky=$('#rmSkySvg');let drag=null;
  const setX=e=>{const r=sky.getBoundingClientRect(),sc=Math.min(r.width/640,r.height/470),vb=(e.clientX-(r.left+r.width/2))/sc+320;ROM.t=clamp((vb-70)/500,0,1);rmSunDraw()};
  sky.addEventListener('pointerdown',e=>{drag=e.pointerId;ROM.playing=false;setPlayBtn();try{sky.setPointerCapture(e.pointerId)}catch(_){}unlockAudio();setX(e);e.preventDefault()});
  sky.addEventListener('pointermove',e=>{if(drag===e.pointerId){setX(e);e.preventDefault()}});
  const up=e=>{if(drag===e.pointerId)drag=null};sky.addEventListener('pointerup',up);sky.addEventListener('pointercancel',up);
  onTap($('#rmPlay'),()=>{ROM.playing=!ROM.playing;if(ROM.playing&&ROM.t>=.99)ROM.t=0;setPlayBtn();SFX.tap();if(ROM.playing)rmLoop()});
  onTap($('#rmPhoto1'),()=>openPhoto('assets/sundial.jpg','A Roman sundial','A stone sundial from Roman times with lion paws for feet. It is in a museum in Berlin. In Rome, the first public sundial came from Sicily in 263 BC, and its lines were made for another city, so its hours were a little wrong!'));
  onTap($('#rmPhoto2'),()=>openPhoto('assets/tower-winds.jpg','The Tower of the Winds','In Athens, about two thousand years ago, this tower had eight sundials on its walls and a water clock inside. People could tell time in the sun, and when it was cloudy, too.'));
  rmSunDraw(true)}
function rmArcPath(){let d='';for(let i=0;i<=24;i++){const p=rmSunPos(i/24);d+=(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}return d}
function rmSunPos(t){return {x:70+500*t,y:392-Math.sin(Math.PI*t)*262}}
function setPlayBtn(){const b=$('#rmPlay');if(!b)return;b.innerHTML='<svg><use href="#i-'+(ROM.playing?'pause':'play')+'"/></svg>'+(ROM.playing?'Pause':'Run the day')}
function rmLoop(){cancelAnimationFrame(ROM.raf);let last=performance.now();const f=now=>{if(!ROM.playing||ROM.tab!=='sun')return;ROM.t+=(now-last)/1000/24;last=now;if(ROM.t>=1){ROM.t=1;ROM.playing=false;setPlayBtn()}rmSunDraw();if(ROM.playing)ROM.raf=requestAnimationFrame(f)};ROM.raf=requestAnimationFrame(f)}
function rmSunDraw(first){const t=ROM.t,p=rmSunPos(t),g=$('#rmSunG');if(!g)return;g.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')');
  const k=Math.max(1,Math.min(12,Math.ceil(t*12-1e-9))),s=Math.sin(Math.PI*t);
  const mix=(a,b,u)=>a.map((v,i)=>Math.round(v+(b[i]-v)*u));
  const top=mix([40,60,110],[107,182,230],Math.pow(s,.6)),bot=mix([246,170,110],[226,242,250],Math.pow(s,.5));
  $('#sk0').setAttribute('stop-color','rgb('+top+')');$('#sk1').setAttribute('stop-color','rgb('+bot+')');
  $$('.rm-sk').forEach(e=>{e.setAttribute('fill',+e.dataset.k===k?'#fff':'rgba(255,255,255,.55)');e.setAttribute('font-weight',+e.dataset.k===k?'900':'700')});
  $$('.rm-dn').forEach(e=>{e.setAttribute('fill',+e.dataset.k===k||+e.dataset.k===k-1&&false?'#b5483a':'#3a2a14');e.setAttribute('font-weight',+e.dataset.k===k?'900':'800')});
  const H=-90+180*t,th=dialAng(H),R=186,w=9;
  const sx=Math.sin(th),sy=-Math.cos(th),px=-sy,py=sx;
  $('#rmShadow').setAttribute('d','M'+(210+px*w)+' '+(262+py*w)+'L'+(210+sx*R+px*4)+' '+(262+sy*R+py*4)+'L'+(210+sx*R-px*4)+' '+(262+sy*R-py*4)+'L'+(210-px*w)+' '+(262-py*w)+'Z');
  const a0=dialAng(ROM_HR(k-1)),a1=dialAng(ROM_HR(k)),RR=186;
  $('#rmWedge').setAttribute('d','M210 262L'+(210+Math.sin(a0)*RR).toFixed(1)+' '+(262-Math.cos(a0)*RR).toFixed(1)+'A'+RR+' '+RR+' 0 0 1 '+(210+Math.sin(a1)*RR).toFixed(1)+' '+(262-Math.cos(a1)*RR).toFixed(1)+'Z');
  const rd=$('#rmRead');
  
  rd.innerHTML='<span class="rm-hr roman">'+(k===4?'IIII':toRoman(k))+'</span><span class="rm-rt">It is the <b>'+['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'][k-1]+' hour</b> of the day. <small>On our clocks: about '+clockStr(t)+'.</small>'+(Math.abs(t-.5)<.04?' <em>Midday! The sixth hour, <i>sexta</i>, ends now. That is where <i>siesta</i> comes from.</em>':'')+'</span>';
  if(k!==ROM.lastHr){if(ROM.lastHr&&!first)SFX.ding(520+k*40);ROM.lastHr=k}}
/* ---- water clock ---- */
function rmWater(){const B=$('#rmBody');
  let marks='';for(let i=1;i<=12;i++){const y=390-300*i/12;marks+='<line x1="350" y1="'+y+'" x2="366" y2="'+y+'" stroke="#5a4326" stroke-width="3"/><text x="378" y="'+(y+1)+'" class="wm-n" data-i="'+i+'" dominant-baseline="central" font-size="19" font-weight="800">'+(i===4?'IIII':toRoman(i))+'</text>'}
  B.innerHTML='<div class="rm-water"><div class="rm-wsvg"><svg viewBox="0 0 470 430" id="wmSvg" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0f0"/><stop offset="1" stop-color="#2b78b8"/></linearGradient><linearGradient id="clay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b5a34"/><stop offset=".45" stop-color="#d79762"/><stop offset="1" stop-color="#8a4c2a"/></linearGradient><clipPath id="tubeC"><rect x="270" y="90" width="76" height="300" rx="6"/></clipPath></defs>'+
   '<rect x="20" y="388" width="430" height="26" rx="8" fill="#6b4328" stroke="#3b2414" stroke-width="3"/><rect x="40" y="170" width="16" height="220" fill="#7a4e26"/><rect x="190" y="170" width="16" height="220" fill="#7a4e26"/><rect x="30" y="164" width="190" height="14" rx="5" fill="#8a5a30" stroke="#3b2414" stroke-width="2"/>'+
   '<path d="M62 40q-30 34-20 82q8 40 40 46h60q32-6 40-46q10-48-20-82z" fill="url(#clay)" stroke="#5b3216" stroke-width="3"/><rect x="82" y="32" width="64" height="14" rx="6" fill="#b87846" stroke="#5b3216" stroke-width="3"/><path d="M60 70q58 14 120 0" stroke="#5b3216" stroke-opacity=".5" stroke-width="3" fill="none"/><path d="M72 96q48 10 96 0" stroke="#f6d6a8" stroke-opacity=".5" stroke-width="3" fill="none"/>'+
   '<path d="M170 144L236 144 306 100 306 90" fill="none" stroke="#b87846" stroke-width="12" stroke-linejoin="round"/><path d="M170 144L236 144 306 100 306 90" fill="none" stroke="#5b3216" stroke-width="3" stroke-opacity=".6" stroke-linejoin="round"/>'+
   '<rect x="266" y="86" width="84" height="308" rx="10" fill="rgba(225,240,250,.35)" stroke="#6b4328" stroke-width="5"/>'+
   '<g clip-path="url(#tubeC)"><rect id="wmWater" x="270" y="390" width="76" height="0" fill="url(#wtr)"/><rect id="wmShine" x="276" y="90" width="9" height="300" fill="#fff" opacity=".25"/></g>'+
   '<circle id="wmDrop" cx="306" cy="104" r="5.5" fill="#6cc0f0" opacity="0"/>'+
   '<g id="wmFloat"><ellipse cx="308" cy="0" rx="30" ry="6" fill="#d79762" stroke="#5b3216" stroke-width="2.4"/><rect x="304" y="-8" width="8" height="8" fill="#7a4e26"/><path d="M312 -3H348" stroke="#5b3216" stroke-width="5" stroke-linecap="round"/><path d="M344 -11L360 -3 344 5Z" fill="#b5483a" stroke="#5b3216" stroke-width="2"/></g>'+marks+
   '<text x="395" y="70" text-anchor="middle" fill="#fff" font-size="14" font-weight="800" opacity=".85">hours</text></svg></div>'+
   '<div class="rm-wside"><div class="panel rm-read" id="wmRead"></div><div class="panel rm-facts"><p>A <b>clepsydra</b> (say \u201cKLEP-sih-druh\u201d) means \u201cwater thief.\u201d Water drips slowly, so it works at night and on cloudy days.</p><p>Rome set up its first public water clock in 159 BC.</p></div>'+
   '<div class="bar"><button class="btn" id="wmGo"><svg><use href="#i-play"/></svg>Start</button><button class="btn ghost" id="wmReset"><svg><use href="#i-reset"/></svg>Empty it</button><button class="btn ghost" id="wmSpeed">Slow</button></div>'+
   '<div class="bar"><button class="btn ghost" id="wmP1"><svg><use href="#i-photo"/></svg>A real one from Athens</button><button class="btn ghost" id="wmP2"><svg><use href="#i-photo"/></svg>A rebuilt Greek one</button></div></div></div>';
  onTap($('#wmGo'),()=>{unlockAudio();ROM.wk.run=!ROM.wk.run;if(ROM.wk.L>=1){ROM.wk.L=0;ROM.wk.hr=0}SFX.tap();wmBtn();if(ROM.wk.run)wmLoop()});
  onTap($('#wmReset'),()=>{ROM.wk.run=false;ROM.wk.L=0;ROM.wk.hr=0;wmBtn();wmDraw();SFX.whoosh()});
  onTap($('#wmSpeed'),()=>{ROM.wk.speed=ROM.wk.speed===1?3:1;$('#wmSpeed').textContent=ROM.wk.speed===1?'Speed: slow':'Speed: fast';SFX.tap()});
  $('#wmSpeed').textContent=ROM.wk.speed===1?'Speed: slow':'Speed: fast';
  onTap($('#wmP1'),()=>openPhoto('assets/agora-klepsydra.jpg','A water clock from Athens','A clay water clock from ancient Athens, in a museum. Water ran out through a small hole. In Athenian courts, a speaker could talk until the water ran out.'));
  onTap($('#wmP2'),()=>openPhoto('assets/ctesibius.jpg','A water clock rebuilt','A modern copy of a water clock like those of Ctesibius, who lived in Alexandria, Egypt, about 2,200 years ago. A float rises as the water fills, just like in our picture.'));
  wmBtn();wmDraw()}
function wmBtn(){const b=$('#wmGo');if(!b)return;b.innerHTML='<svg><use href="#i-'+(ROM.wk.run?'pause':'play')+'"/></svg>'+(ROM.wk.run?'Pause':(ROM.wk.L>0&&ROM.wk.L<1?'Keep going':'Start'))}
function wmLoop(){cancelAnimationFrame(ROM.raf);let last=performance.now();const f=now=>{if(!ROM.wk.run||ROM.tab!=='water')return;const dt=(now-last)/1000;last=now;ROM.wk.L=Math.min(1,ROM.wk.L+dt*ROM.wk.speed/60);
    const hr=Math.floor(ROM.wk.L*12+1e-6);if(hr>ROM.wk.hr){ROM.wk.hr=hr;bell(392+hr*20,{vol:.2,dur:1.6});speak(hr+'',null,{rate:1})}
    wmDraw(now);if(ROM.wk.L>=1){ROM.wk.run=false;wmBtn();SFX.cheer();speak('Twelve hours! The day is done.',null);return}
    ROM.raf=requestAnimationFrame(f)};ROM.raf=requestAnimationFrame(f)}
function wmDraw(now){const L=ROM.wk.L,h=300*L,wt=$('#wmWater');if(!wt)return;wt.setAttribute('y',390-h);wt.setAttribute('height',h);
  $('#wmFloat').setAttribute('transform','translate(0 '+(390-h)+')');
  const drop=$('#wmDrop');if(ROM.wk.run&&L<1){const ph=((now||0)/380)%1;drop.setAttribute('opacity','1');drop.setAttribute('cy',104+ph*(390-h-104-6)*1);if(ph<.04&&now)SFX.drip()}else drop.setAttribute('opacity','0');
  const hr=Math.min(12,Math.floor(L*12+1e-6));$$('.wm-n').forEach(e=>e.setAttribute('fill',+e.dataset.i<=hr?'#d4a017':'#fff'));
  const r=$('#wmRead');if(r)r.innerHTML=hr===0?'<span class="rm-rt">The tube is empty. Tap <b>Start</b>!</span>':'<span class="rm-hr roman">'+(hr===4?'IIII':toRoman(hr))+'</span><span class="rm-rt">Hour <b>'+hr+'</b> is done. The float points at <b class="roman">'+(hr===4?'IIII':toRoman(hr))+'</b>.</span>'}
/* ---- Roman hours across the seasons ---- */
const SEAS={sum:{n:'Summer',len:15.17,txt:'long days'},eq:{n:'Spring or fall',len:12,txt:'equal day and night'},win:{n:'Winter',len:9.17,txt:'short days'}};
function rmHours(){const B=$('#rmBody');
  B.innerHTML='<div class="rm-hrs"><div class="bar" id="seasons">'+Object.entries(SEAS).map(([k,s])=>'<button class="chip" data-s="'+k+'"><svg width="22" height="22"><use href="#i-'+(k==='win'?'bell':'sun')+'"/></svg>'+s.n+'</button>').join('')+'</div>'+
   '<div class="rm-bar panel"><div class="rm-24" id="rm24"></div><div class="rm-24l"><span>midnight</span><span>6 AM</span><span>noon</span><span>6 PM</span><span>midnight</span></div></div>'+
   '<div class="rm-cells" id="rmCells"></div><div class="panel rm-read" id="rhRead"></div>'+
   '<div class="bar"><button class="btn ghost" id="rhFun"><svg><use href="#i-bulb"/></svg>Fun word: siesta</button></div></div>';
  $$('#seasons .chip').forEach(c=>onTap(c,()=>{ROM.season=c.dataset.s;ROM.selHr=0;SFX.whoosh();rhDraw();speak(SEAS[ROM.season].n+': '+rhMinSay(),null,{rate:.95})}));
  onTap($('#rhFun'),()=>openInfo('Fun words from Roman hours','<p>The sixth hour, <i>hora sexta</i>, ended at midday. A rest then was a <b>siesta</b>, from \u201csexta.\u201d</p><p>The ninth hour was <i>nona</i>. That is where our word <b>noon</b> comes from, even though noon moved to the middle of the day!</p>','Fun words from Roman hours. The sixth hour, hora sexta, ended at midday. A rest then was a siesta, from sexta. The ninth hour was called nona. That is where our word noon comes from, even though noon moved to the middle of the day.'));
  rhDraw()}
function rhMinSay(){const L=SEAS[ROM.season].len;return 'each Roman hour is about '+Math.round(L*60/12)+' minutes long.'}
function hhmm(x){const m=Math.round(x*60),h=Math.floor(m/60)%24,mm=m%60;const hh=h%12||12;return hh+':'+pad2(mm)+(h<12?' AM':' PM')}
function rhDraw(){const S=SEAS[ROM.season],L=S.len,rise=12-L/2,set=12+L/2,hl=L/12;
  $$('#seasons .chip').forEach(c=>c.classList.toggle('on',c.dataset.s===ROM.season));
  const p=x=>(x/24*100).toFixed(2)+'%';
  let bar='<div class="n" style="left:0;width:'+p(rise)+'"></div><div class="n" style="left:'+p(set)+';right:0"></div>';
  for(let i=0;i<12;i++){bar+='<div class="d'+(ROM.selHr===i+1?' sel':'')+'" style="left:'+p(rise+i*hl)+';width:'+p(hl)+'"><b class="roman">'+(i===3?'IIII':toRoman(i+1))+'</b></div>'}
  $('#rm24').innerHTML=bar;
  $('#rmCells').innerHTML=[...Array(12)].map((_,i)=>'<button class="rh-c'+(ROM.selHr===i+1?' on':'')+'" data-i="'+(i+1)+'"><b class="roman">'+(i===3?'IIII':toRoman(i+1))+'</b><small>starts '+hhmm(rise+i*hl)+'</small></button>').join('');
  $$('#rmCells .rh-c').forEach(b=>onTap(b,()=>{ROM.selHr=+b.dataset.i;SFX.ding(500+ROM.selHr*40);rhDraw();const i=ROM.selHr-1;speak('Hour '+numWord(ROM.selHr)+' starts at '+hhmm(rise+i*hl).replace('AM','in the morning').replace('PM','in the afternoon')+'.',null,{rate:.95})}));
  const mins=Math.round(hl*60);
  $('#rhRead').innerHTML='<span class="rm-hr">'+mins+'<small>min</small></span><span class="rm-rt"><b>'+S.n+'</b> has '+S.txt+'. The Romans always used <b>12 hours of daylight</b>, so each Roman hour was about <b>'+mins+' minutes</b> long. Sunrise \u2248 '+hhmm(rise)+', sunset \u2248 '+hhmm(set)+' <small>(sun time)</small></span>'}
registerView('roman',{t:'A Roman Day',ico:'i-sun',help:()=>rmHelp(),enter(){rmShow(ROM.tab)},leave(){ROM.playing=false;ROM.wk.run=false;cancelAnimationFrame(ROM.raf);stopChime()},fit(){}});
