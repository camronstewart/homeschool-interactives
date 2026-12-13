'use strict';
/* ===== 4. Set the clock ===== */
const SC={mode:'free',t:null,round:0,fails:0,iiii:true,locked:false,lukeQ:[],stars:{luke:0,ian:0,eliza:0}};
const SCV=$('#v-set');
SCV.innerHTML='<div class="sc-wrap" id="scWrap"><div class="sc-clockbox" id="scBox"><div class="sc-clock" id="scClock"></div></div>'+
 '<div class="sc-side"><div class="bar sc-modes" id="scModes">'+
 [['luke','Luke'],['ian','Ian'],['eliza','Eliza'],['free','Free play']].map(([k,n])=>'<button class="chip" data-m="'+k+'">'+n+'</button>').join('')+'</div>'+
 '<div class="sc-panel panel" id="scPanel"></div>'+
 '<div class="bar sc-tools" id="scTools"></div></div></div>';
let scClock=null;
function scNew(){
  if(!scClock){scClock=new Clock($('#scClock'),{drag:true,snap:'magnet',h:12,m:0,hintTips:true,iiii:SC.iiii,
    enabled:()=>!SC.locked&&(SC.mode==='free'||(SC.t&&SC.t.type==='set')),
    onChange:(h,m)=>scLive(),onRelease:(h,m)=>scReleased(h,m)});
    $('#scClock').addEventListener('pointerup',e=>{const hit=e.target.closest&&e.target.closest('.nhit');if(hit&&SC.mode==='luke'&&scClock.svg.classList.contains('find'))scLukeTap(+hit.dataset.n)})}
}
function scFaceRebuild(){const {h,m}=scClock.time;scClock.setNumerals(SC.iiii);scClock.svg.classList.toggle('find',SC.mode==='luke');
  if(SC.mode==='luke')$('#scClock').classList.add('find');else $('#scClock').classList.remove('find')}
function scSetMode(m){SC.mode=m;SC.round=0;SC.fails=0;SC.locked=false;stopChime();scClock.ghost(null);
  $$('#scModes .chip').forEach(c=>c.classList.toggle('on',c.dataset.m===m));
  scClock.svg.classList.toggle('find',m==='luke');
  scClock.o.snap=(m==='ian'||m==='eliza')?5:'magnet';
  scClock.o.hintTips=(m==='free'||m==='ian'||m==='eliza');
  if(m==='free'){SC.t=null;scTools();scPanelFree();scClock.set(scClock.h,scClock.m);return}
  scNext(true)}
/* ---- tasks ---- */
function scMake(){const m=SC.mode;
  if(m==='luke'){if(!SC.lukeQ.length)SC.lukeQ=shuffle([...Array(12)].map((_,i)=>i+1));return {type:'find',n:SC.lukeQ.pop()}}
  if(m==='ian'){const type=SC.round%2===0?'set':'read';let h=1+Math.floor(Math.random()*12),mm=Math.random()<.5?0:30;
    if(SC.t&&SC.t.h===h&&SC.t.m===mm)h=h%12+1;return {type,h,m:mm}}
  const seq=['set','read','face4','set','read','set'],type=seq[SC.round%6];
  let h=1+Math.floor(Math.random()*12),mm=pick([0,15,30,45,15,45,5,10,20,25,35,40,50,55]);
  if(SC.t&&SC.t.h===h&&SC.t.m===mm)h=h%12+1;return {type,h,m:mm}}
function scNext(first){stopChime();$$('.cn',scClock.svg).forEach(c=>c.classList.remove('hit','glow'));SC.fails=0;SC.locked=false;scClock.ghost(null);SC.t=scMake();const t=SC.t;
  scClock.svg.classList.toggle('find',t.type==='find');$('#scClock').classList.toggle('find',t.type==='find');
  if(t.type==='set'){scClock.touched=false;const sh=SC.mode==='ian'?scRandStart(t):scRandStart(t);scClock.set(sh.h,sh.m)}
  else if(t.type==='read'){scClock.set(t.h,t.m);t.opts=scChoices(t)}
  else if(t.type==='find'){scClock.set(10,10)}
  else if(t.type==='face4'){scClock.set(4,0);const want=Math.random()<.5;SC.iiii=want;scClock.setNumerals(SC.iiii);scClock.svg.classList.remove('find');t.ans=SC.iiii?'IIII':'IV'}
  scPanelTask();scTools();scLive();
  speak(scSay(),null,{rate:.95})}
function scRandStart(t){let h,m;do{h=1+Math.floor(Math.random()*12);m=pick([0,0,30,15,45])}while(h===t.h&&m===t.m);return {h,m}}
function scChoices(t){const set=new Map();const add=(h,m)=>{h=((h-1+12)%12)+1;set.set(h+':'+m,{h,m})};add(t.h,t.m);
  if(SC.mode==='ian'){add(t.h,t.m===0?30:0);add(t.h%12+1,t.m);add(t.h===1?12:t.h-1,t.m)}
  else{add(t.h,(t.m+30)%60);add(t.h%12+1,t.m);add(t.h,(t.m+15)%60);add(t.h===1?12:t.h-1,t.m);add(t.h,(t.m+45)%60)}
  const arr=[...set.values()];const right=arr[0];let rest=shuffle(arr.slice(1)).slice(0,2);return shuffle([right,...rest]).map(o=>Object.assign(o,{ok:o.h===t.h&&o.m===t.m}))}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fmt=(h,m)=>h+':'+pad2(m);
function scSay(){const t=SC.t;if(!t)return '';
  if(t.type==='find')return 'Find the number '+numWord(t.n)+' on the clock.';
  if(t.type==='set')return 'Set the clock to '+timeWords(t.h,t.m)+'. Drag the hands with your finger.';
  if(t.type==='read')return 'What time does the clock say?';
  return 'Four can be written two ways. Which one is on this clock?'}
function scPanelTask(){const t=SC.t,P=$('#scPanel');let h='';const names={luke:'Luke',ian:'Ian',eliza:'Eliza'};
  const stars='<div class="sc-stars" id="scStars">'+[...Array(6)].map((_,i)=>'<i class="'+(i<SC.round%6||(SC.round>0&&SC.round%6===0&&SC.round>=6&&false)?'on':'')+'">\u2605</i>').join('')+'</div>';
  if(t.type==='find')h='<div class="sc-q"><div class="sc-kicker">Find this number</div><div class="sc-big">'+t.n+'</div><div class="sc-sub">'+cap(numWord(t.n))+'</div></div>';
  else if(t.type==='set')h='<div class="sc-q"><div class="sc-kicker">Set the clock to</div><div class="sc-big">'+fmt(t.h,t.m)+'</div><div class="sc-sub">'+cap(timeWords(t.h,t.m))+'</div><div class="sc-now" id="scNow"></div></div>';
  else if(t.type==='read')h='<div class="sc-q"><div class="sc-kicker">What time is it?</div><div class="sc-opts" id="scOpts">'+t.opts.map((o,i)=>'<button class="sc-opt" data-i="'+i+'"><b>'+fmt(o.h,o.m)+'</b><small>'+cap(timeWords(o.h,o.m))+'</small></button>').join('')+'</div></div>';
  else h='<div class="sc-q"><div class="sc-kicker">Four, written two ways</div><div class="sc-opts" id="scOpts"><button class="sc-opt" data-a="IIII"><b class="roman">IIII</b><small>four strokes</small></button><button class="sc-opt" data-a="IV"><b class="roman">IV</b><small>one before five</small></button></div><div class="sc-sub">Look at the clock: which one is at the bottom right?</div></div>';
  P.innerHTML='<div class="sc-ph">'+speakBtnHTML('mini-speak')+'<span class="sc-who">'+names[SC.mode]+'\u2019s clock</span>'+stars+'</div>'+h;
  bindSpeak(P,()=>scSay(),{rate:.95});
  $$('#scOpts .sc-opt').forEach(b=>onTap(b,()=>{if(SC.locked)return;
    if(t.type==='read'){const o=t.opts[+b.dataset.i];if(o.ok){b.classList.add('good');scWin(t)}else{b.classList.add('bad');scMiss(t,'That is '+timeWords(o.h,o.m)+'. Look at the short hand first.')}}
    else{if(b.dataset.a===t.ans){b.classList.add('good');scWin(t)}else{b.classList.add('bad');scMiss(t,'This clock shows '+t.ans+'. Look at the bottom right.')}}}));
  scNow()}
function scNow(){const e=$('#scNow');if(!e||!SC.t||SC.t.type!=='set')return;const {h,m}=scClock.time;e.innerHTML='Your clock: <b>'+timeWords(h,m)+'</b>'}
function scPanelFree(){const P=$('#scPanel');
  P.innerHTML='<div class="sc-ph">'+speakBtnHTML('mini-speak')+'<span class="sc-who">Free play</span></div><div class="sc-q"><div class="sc-big" id="scDig"></div><div class="sc-sub" id="scWords"></div><div class="sc-rom roman" id="scRom"></div><div class="sc-note">Drag the long hand or the short hand. Watch the numbers change!</div></div>';
  bindSpeak(P,()=>{const {h,m}=scClock.time;return 'The clock says '+timeWords(h,m)+'. Drag the hands to make any time you like.'},{rate:.95});scLive()}
function scLive(){const {h,m}=scClock.time;
  if(SC.mode==='free'){const d=$('#scDig');if(d){d.textContent=fmt(h,m);$('#scWords').textContent=cap(timeWords(h,m));$('#scRom').innerHTML=toRoman(h)+' : '+(m===0?'<small>(no zero in Rome!)</small>':toRoman(m))}}
  else scNow()}
function scTools(){const T=$('#scTools');let h='';
  h+='<button class="btn ghost" id="scFace"><span class="roman">'+(SC.iiii?'IIII':'IV')+'</span> \u21c4 <span class="roman">'+(SC.iiii?'IV':'IIII')+'</span></button>';
  h+='<button class="btn ghost" id="scWhy"><svg><use href="#i-bulb"/></svg>Why IIII?</button>';
  if(SC.mode==='free')h+='<button class="btn" id="scChime"><svg><use href="#i-bell"/></svg>Chime</button><button class="btn ghost" id="scNowBtn"><svg><use href="#i-clock"/></svg>Now</button>';
  else{h+='<button class="btn ghost" id="scHint"><svg><use href="#i-bulb"/></svg>Show me</button><button class="btn'+(SC.locked?' pulse':'')+'" id="scSkip">'+(SC.locked?'Next':'Skip')+'<svg><use href="#i-right"/></svg></button>'}
  T.innerHTML=h;
  onTap($('#scFace'),()=>{if(SC.t&&SC.t.type==='face4'){toast('Try the question first!');return}SC.iiii=!SC.iiii;SFX.tap();scClock.setNumerals(SC.iiii);scClock.svg.classList.toggle('find',SC.mode==='luke');scTools();speak(SC.iiii?'Now the clock says I I I I.':'Now the clock says I V.',null)});
  onTap($('#scWhy'),()=>scWhy());
  if($('#scChime'))onTap($('#scChime'),()=>{const {h,m}=scClock.time;if(m===0)chimeHour(h);else if(m===30)chimeHalf();else{stopChime();SFX.ding(784)}});
  if($('#scNowBtn'))onTap($('#scNowBtn'),()=>{const d=new Date();scClock.animateTo(d.getHours()%12||12,d.getMinutes(),{done:scLive});SFX.tap()});
  if($('#scHint'))onTap($('#scHint'),()=>scHint());
  if($('#scSkip'))onTap($('#scSkip'),()=>{SFX.tap();if(SC.locked)scNext();else scNext()});
}
function scWhy(){SFX.tap();openInfo('IIII or IV?','<p>The Romans wrote four as <b class="roman">IV</b> (one before five) and sometimes as <b class="roman">IIII</b> (four strokes, like four fingers).</p><p>Most clocks use <b class="roman">IIII</b>. Some people say it looks tidier opposite <b class="roman">VIII</b>. Nobody is completely sure why!</p><p>A few famous clocks, like Big Ben in London, use <b class="roman">IV</b>. Check the towers to see for yourself.</p>','I I I I or I V? The Romans wrote four as I V, one before five, and sometimes as I I I I, four strokes, like four fingers. Most clocks use I I I I. Some people say it looks tidier opposite V I I I. Nobody is completely sure why! A few famous clocks, like Big Ben in London, use I V. Check the towers to see for yourself.')}
function scExplain(t){const hr=toRoman(t.h);const mr=t.m===0?'XII':toRoman(t.m/5);
  if(t.m===0)return 'The short hand tells the hour. It points at '+clockRoman(t.h,SC.iiii).split('').join(' ')+', that is '+numWord(t.h)+'. The long hand points straight up at X I I, so it is exactly '+numWord(t.h)+" o'clock.";
  const nm=t.m%5===0?t.m/5:null;return 'The short hand points at '+clockRoman(t.h,SC.iiii).split('').join(' ')+', that is '+numWord(t.h)+'. The long hand points at '+(nm?clockRoman(nm,SC.iiii).split('').join(' ')+', which is '+t.m+' minutes':'minute '+t.m)+'. So it is '+timeWords(t.h,t.m)+'.'}
function scHint(){const t=SC.t;if(!t||SC.locked)return;SFX.tap();
  if(t.type==='set'){scClock.ghost(t.h,t.m);speak(scExplain(t),null,{rate:.92})}
  else if(t.type==='read'){speak(scExplain(t),null,{rate:.92})}
  else if(t.type==='find'){const n=t.n;const c=$$('.cn',scClock.svg)[n-1];if(c)c.classList.add('glow');speak('Look for '+clockRoman(n,SC.iiii).split('').join(' ')+'.',null)}
  else speak('Look at the bottom right of the clock. The number four is there.',null)}
function scMiss(t,msg){SC.fails++;SFX.oops();toast(msg,2600);speak(msg,null,{rate:.95});if(SC.fails>=2&&t.type==='set')scClock.ghost(t.h,t.m)}
function scWin(t){SC.locked=true;SC.round++;scClock.ghost(null);
  const stars=SC.round%6;if(SC.round%6===0){SC.stars[SC.mode]++;setTimeout(()=>{confetti(80);SFX.cheer()},300)}
  $$('#scStars i').forEach((s,i)=>s.classList.toggle('on',i<(SC.round%6||6)));
  if(t.type==='set'||t.type==='read'){
    if(t.m===0&&t.type!=='read'){chimeHour(t.h)}else if(t.m===30){chimeHalf()}else SFX.good();
    if(t.type==='read'){scClock.set(t.h,t.m)}
    speak('Yes! '+timeWords(t.h,t.m)+'.',null,{rate:.95})}
  else if(t.type==='find'){SFX.good();speak('Yes! '+clockRoman(t.n,SC.iiii).split('').join(' ')+' is '+numWord(t.n)+'.',null,{rate:.95});setTimeout(()=>{if(CUR==='set'&&SC.locked&&SC.mode==='luke')scNext()},1900)}
  else{SFX.good();speak('Yes! This clock says '+t.ans.split('').join(' ')+'. Both mean four.',null,{rate:.95})}
  scTools()}
function scReleased(h,m){const t=SC.t;
  if(SC.mode==='free'){scLive();return}
  if(!t||t.type!=='set'||SC.locked)return;
  if(h===t.h&&m===t.m){scWin(t);return}
  if(m===t.m){scMiss(t,'The long hand is right! Now point the short hand at '+clockRoman(t.h,SC.iiii)+'.')}
  else if(h===t.h){scMiss(t,'The short hand is right! Now point the long hand at '+(t.m===0?'XII':clockRoman(t.m/5,SC.iiii))+'.')}
  else scMiss(t,'Not quite. Try again!')}
function scLukeTap(n){const t=SC.t;if(!t||t.type!=='find'||SC.locked)return;
  if(n===t.n){const el=$$('.cn',scClock.svg)[n-1];if(el)el.classList.add('hit');scWin(t)}
  else{SC.fails++;SFX.oops();toast('That is <b class="roman">'+clockRoman(n,SC.iiii)+'</b>, '+numWord(n)+'. Keep looking for '+t.n+'!',2000);speak('That is '+numWord(n)+'. Keep looking for '+numWord(t.n)+'.',null,{rate:.95});if(SC.fails>=2)scHint()}}
$$('#scModes .chip').forEach(c=>onTap(c,()=>{SFX.tap();scSetMode(c.dataset.m);if(c.dataset.m==='free')speak('Free play. Drag the hands to make any time you like.',null)}));
registerView('set',{t:'Set the Clock',ico:'i-clock',help:()=>SC.mode==='free'?'Drag the long hand to move the minutes. Drag the short hand to change the hour. Tap Chime to hear the bells. Pick a name above for a game: Luke finds numbers, Ian sets o clock and half past, Eliza tries quarters and fives.':scSay()+' '+(SC.mode==='ian'||SC.mode==='eliza'?'The short hand is the hour. The long hand is the minutes.':''),
 enter(){scNew();if(!scClock.svg.isConnected)scClock.render();scSetMode(SC.mode)},leave(){stopChime()},
 fit(){scFit()}});
function scFit(){const w=$('#scWrap');if(!w)return;const r=w.getBoundingClientRect();if(!r.width)return;const pad=28;const land=r.width>r.height*1.05&&!(innerWidth<720&&innerHeight>innerWidth);
  let size=land?Math.min(r.height-pad,r.width*.5):Math.min(r.width-pad,r.height*.46);size=Math.max(150,Math.floor(size));
  const b=$('#scBox');b.style.width=size+'px';b.style.height=size+'px';w.classList.toggle('land',land)}
