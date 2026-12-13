'use strict';
/* ===== 6. My day on the clock ===== */
const DAYICON={
 breakfast:'<path d="M-19 -2h38a19 19 0 0 1-38 0z" fill="#f0b25c" stroke="#7a4a1a" stroke-width="2.6"/><path d="M-9 -8q-5-6 0-12M2 -8q-5-6 0-12M13 -8q-5-6 0-12" stroke="#9a9a9a" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-22 -14l16 12" stroke="#8a8a8a" stroke-width="3" stroke-linecap="round"/>',
 school:'<path d="M-21 -13q10.5-5 21 0q10.5-5 21 0v27q-10.5-5-21 0q-10.5-5-21 0z" fill="#fff6dc" stroke="#6b4a1e" stroke-width="2.6" stroke-linejoin="round"/><path d="M0 -13v27" stroke="#6b4a1e" stroke-width="2.6"/><path d="M-15 -5q5-2 10 0M-15 2q5-2 10 0M5 -5q5-2 10 0M5 2q5-2 10 0" stroke="#b79a62" stroke-width="2" fill="none" stroke-linecap="round"/>',
 lunch:'<path d="M0 -9c-10-9-23 0-21 13c2 11 11 15 21 9c10 6 19 2 21-9c2-13-11-22-21-13z" fill="#d6483a" stroke="#7a1f16" stroke-width="2.6"/><path d="M0 -9q0-10 6-15" stroke="#5b3a16" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4 -17q11-6 15 2q-11 4-15-2z" fill="#4c9a3f" stroke="#2c6a22" stroke-width="1.6"/>',
 walk:'<rect x="-4" y="6" width="8" height="16" rx="2" fill="#7a4e26"/><circle cx="0" cy="-8" r="15" fill="#4c9a3f" stroke="#2c6a22" stroke-width="2.4"/><circle cx="-11" cy="2" r="10" fill="#5fae4f" stroke="#2c6a22" stroke-width="2.4"/><circle cx="11" cy="2" r="10" fill="#5fae4f" stroke="#2c6a22" stroke-width="2.4"/><circle cx="-3" cy="-12" r="4" fill="#fff" fill-opacity=".3"/>',
 dinner:'<circle r="14" fill="#fff" stroke="#8a7a5a" stroke-width="2.6"/><circle r="8.5" fill="none" stroke="#cdbf9d" stroke-width="2"/><path d="M-24 -16v14q0 4 4 4v16M-28 -16v10M-20 -16v10" stroke="#7a7a7a" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M23 -16q-6 6-3 20v8" stroke="#7a7a7a" stroke-width="3" fill="none" stroke-linecap="round"/>',
 bed:'<path d="M9 -20a19 19 0 1 0 13 27a15 15 0 0 1-13-27z" fill="#f4d56a" stroke="#a9861e" stroke-width="2.6" stroke-linejoin="round"/><path d="M-18 -16l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#fff3b0" stroke="#a9861e" stroke-width="1.4"/><circle cx="14" cy="-14" r="2.4" fill="#fff3b0"/>'
};
const DAY_DEF=[
 {id:'breakfast',label:'Breakfast',hour:8,ap:'am',col:'#f7e1b5'},
 {id:'school',label:'School time',hour:10,ap:'am',col:'#cfe4f5'},
 {id:'lunch',label:'Lunch',hour:12,ap:'pm',col:'#f6c7bf'},
 {id:'walk',label:'Nature walk',hour:3,ap:'pm',col:'#cfe9c3'},
 {id:'dinner',label:'Dinner',hour:6,ap:'pm',col:'#f1dcc0'},
 {id:'bed',label:'Bedtime',hour:8,ap:'pm',col:'#d6d3f0'}];
let DAY={cards:[],sel:null,misses:{},playTok:0};
function dayLoad(){let saved=null;try{saved=JSON.parse(localStorage.getItem('rc-routine')||'null')}catch(e){}
  DAY.cards=DAY_DEF.map(c=>{const s=saved&&saved.find(x=>x.id===c.id);return Object.assign({},c,s?{hour:+s.hour,ap:s.ap}:{},{placed:false})})}
dayLoad();
const dayWhen=c=>c.hour===12&&c.ap==='pm'?'noon':c.ap==='am'?'in the morning':(c.hour>=6?'in the evening':'in the afternoon');
const daySay=c=>c.label+' is at '+numWord(c.hour)+' o\u2019clock'+(c.hour===12&&c.ap==='pm'?', noon':' '+dayWhen(c))+'. On the clock, that is the number '+clockRoman(c.hour,true).split('').join(' ')+'.';
const MDV=$('#v-myday');
MDV.innerHTML='<div class="md-wrap" id="mdWrap"><div class="md-clockbox" id="mdBox"><div class="md-clock" id="mdClock"></div><div class="md-cap" id="mdCap"></div></div>'+
 '<div class="md-side"><div class="panel md-intro" id="mdIntro"></div><div class="md-tray" id="mdTray"></div><div class="bar md-btns"><button class="btn" id="mdPlay"><svg><use href="#i-play"/></svg>Play my day</button><button class="btn ghost" id="mdReset"><svg><use href="#i-reset"/></svg>Start over</button><button class="btn ghost" id="mdGrown">Grown-ups: times</button></div></div></div>';
let mdClock=null;
function dayIconSVG(id,sz){return '<svg viewBox="-26 -26 52 52" width="'+sz+'" height="'+sz+'">'+DAYICON[id]+'</svg>'}
function mdPlaceBadges(){const bd=$('.badges',mdClock.svg);const cnt={};let h='';
  DAY.cards.filter(c=>c.placed).forEach(c=>{const n=c.hour,k=cnt[n]||0;cnt[n]=k+1;const r=k?46:76,a=n*Math.PI/6;
    h+='<g class="mdb" transform="translate('+(200+Math.sin(a)*r).toFixed(1)+' '+(200-Math.cos(a)*r).toFixed(1)+')"><circle r="19" fill="'+c.col+'" stroke="#b8892e" stroke-width="3"/><g transform="scale(.6)">'+DAYICON[c.id]+'</g></g>'});
  bd.innerHTML=h}
function mdDraw(){
  const done=DAY.cards.filter(c=>c.placed).length;
  $('#mdTray').innerHTML=DAY.cards.map(c=>'<button class="md-card'+(c.placed?' placed':'')+(DAY.sel===c.id?' sel':'')+'" data-id="'+c.id+'" style="--cc:'+c.col+'"><span class="md-ico">'+dayIconSVG(c.id,64)+'</span><b>'+c.label+'</b><small>'+(c.placed?clockRoman(c.hour,true)+' \u2713':(c.ap==='am'?'\u2600 morning':c.hour===12?'\u2600 noon':c.hour>=6?'\u263e evening':'\u2600 afternoon'))+'</small></button>').join('');
  $$('#mdTray .md-card').forEach(mdBindCard);
  $('#mdIntro').innerHTML=done===6?'<b>Your whole day is on the clock!</b> Tap <b>Play my day</b> to watch it go round.':'<b>Drag each picture</b> to the number where it belongs on the clock <small>(or tap a picture, then tap a number)</small>. '+done+' of 6 placed.';
  $('#mdPlay').disabled=done===0;$('#mdPlay').classList.toggle('pulse',done===6);
  mdPlaceBadges();
}
function mdTry(c,n,quiet){
  if(c.placed)return;
  if(n===c.hour){c.placed=true;DAY.sel=null;mdClock.animateTo(c.hour,0,{done(){}});SFX.good();
    $('#mdCap').innerHTML='<span class="roman">'+clockRoman(c.hour,true)+'</span> '+c.label;
    speak(daySay(c),null,{rate:.95});mdDraw();
    if(DAY.cards.every(x=>x.placed)){setTimeout(()=>{confetti(90);SFX.cheer()},900)}
  }else{DAY.misses[c.id]=(DAY.misses[c.id]||0)+1;SFX.oops();
    const msg=c.label+' is not at '+clockRoman(n,true)+'. Think: what hour is it?';toast(msg,2200);
    if(DAY.misses[c.id]>=2){const el=$$('.cn',mdClock.svg)[c.hour-1];if(el){el.classList.add('glow');setTimeout(()=>el.classList.remove('glow'),4000)}
      speak(c.label+' is at '+numWord(c.hour)+' o\u2019clock. Look for the glowing number.',null,{rate:.95});mdDraw()}
    else speak(c.label+' is not at '+numWord(n)+'. Try another number.',null,{rate:.95})}}
function mdNumAt(e){const r=mdClock.svg.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),R=r.width/2,rad=Math.hypot(dx,dy)/R;
  if(rad>1.02||rad<.12)return null;const a=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;return Math.round(a/30)||12}
function mdBindCard(el){const c=DAY.cards.find(x=>x.id===el.dataset.id);let ghost=null,sx=0,sy=0,moved=false,id=null;
  el.addEventListener('pointerdown',e=>{if(c.placed)return;id=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;unlockAudio();try{el.setPointerCapture(id)}catch(_){}});
  el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>12){moved=true;ghost=document.createElement('div');ghost.className='md-ghost';ghost.style.setProperty('--cc',c.col);ghost.innerHTML=dayIconSVG(c.id,78)+'<b>'+c.label+'</b>';document.body.appendChild(ghost);el.classList.add('drag');SFX.pop()}
    if(ghost){ghost.style.transform='translate('+(e.clientX-60)+'px,'+(e.clientY-70)+'px)';const n=mdNumAt(e);$$('.cn',mdClock.svg).forEach((t,i)=>t.classList.toggle('hot',n===i+1))}e.preventDefault()});
  const end=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('drag');$$('.cn',mdClock.svg).forEach(t=>t.classList.remove('hot'));
    if(ghost){const n=mdNumAt(e);ghost.remove();ghost=null;if(n)mdTry(c,n);else{SFX.tap()}}
    else if(e.type==='pointerup'&&!c.placed&&Date.now()-lastGo>320){DAY.sel=DAY.sel===c.id?null:c.id;SFX.tap();speak(c.label+'. What hour does it happen? Drag it to the clock, or tap a number.',null,{rate:.95});mdDraw()}};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
onTap($('#mdReset'),()=>{DAY.playTok++;DAY.cards.forEach(c=>c.placed=false);DAY.sel=null;DAY.misses={};mdClock.set(12,0);$('#mdCap').textContent='';SFX.whoosh();mdDraw()});
onTap($('#mdPlay'),()=>{const list=DAY.cards.filter(c=>c.placed).sort((a,b)=>((a.hour%12)+(a.ap==='pm'?12:0))-((b.hour%12)+(b.ap==='pm'?12:0)));if(!list.length)return;
  const tok=++DAY.playTok;let i=0;mdClock.set(12,0);$('#mdCap').textContent='';SFX.tap();
  const step=()=>{if(tok!==DAY.playTok||CUR!=='myday')return;if(i>=list.length){$('#mdCap').innerHTML='<b>That is a good day!</b>';SFX.good();speak('That is a good day!',null);return}
    const c=list[i++];mdClock.animateTo(c.hour,0,{ms:1800,done(){if(tok!==DAY.playTok)return;SFX.ding(660+i*60);$('#mdCap').innerHTML='<span class="roman">'+clockRoman(c.hour,true)+'</span> '+c.label+' <small>'+dayWhen(c)+'</small>';speak(c.label+' at '+numWord(c.hour)+'.',null,{rate:1});setTimeout(step,2300)}})};
  step()});
onTap($('#mdGrown'),()=>{SFX.tap();
  const rows=DAY.cards.map(c=>'<div class="gu-row"><span class="gu-ico">'+dayIconSVG(c.id,40)+'</span><b>'+c.label+'</b><select data-id="'+c.id+'" data-k="hour">'+[...Array(12)].map((_,i)=>'<option value="'+(i+1)+'"'+(c.hour===i+1?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select><select data-id="'+c.id+'" data-k="ap"><option value="am"'+(c.ap==='am'?' selected':'')+'>AM</option><option value="pm"'+(c.ap==='pm'?' selected':'')+'>PM</option></select></div>').join('');
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="grown"><h2>Grown-ups: your family\u2019s times</h2><p>Set the hour for each part of your day. It is saved on this device.</p>'+rows+'<div class="bar" style="margin-top:12px"><button class="btn" id="guSave">Save</button><button class="btn ghost" id="guReset">Back to the usual</button></div></div>','info');
  onTap($('#guSave',card),()=>{const out=DAY.cards.map(c=>{const h=+$('select[data-id="'+c.id+'"][data-k="hour"]',card).value,ap=$('select[data-id="'+c.id+'"][data-k="ap"]',card).value;return {id:c.id,hour:h,ap}});
    try{localStorage.setItem('rc-routine',JSON.stringify(out))}catch(e){}dayLoad();mdClock.set(12,0);$('#mdCap').textContent='';closeModal();SFX.good();mdDraw();toast('Saved!')});
  onTap($('#guReset',card),()=>{try{localStorage.removeItem('rc-routine')}catch(e){}dayLoad();mdClock.set(12,0);closeModal();mdDraw();toast('Back to the usual times.')})});
registerView('myday',{t:'My Day on the Clock',ico:'i-day',help:'This is your day! Drag each picture to the number on the clock where it happens. Breakfast, school time, lunch, a nature walk, dinner and bedtime. Some numbers get two pictures, because the clock goes around twice in a day. When you have placed them all, tap Play my day to watch the hands go round.',
 enter(){if(!mdClock){mdClock=new Clock($('#mdClock'),{h:12,m:0,iiii:true});mdClock.svg.classList.add('find');$('#mdClock').classList.add('find');
   $('#mdClock').addEventListener('pointerup',e=>{const hit=e.target.closest&&e.target.closest('.nhit');if(!hit||Date.now()-lastGo<320)return;const c=DAY.cards.find(x=>x.id===DAY.sel);if(c)mdTry(c,+hit.dataset.n);else{SFX.tap();toast('Tap a picture first, or drag it here.')}})}
   mdDraw()},leave(){DAY.playTok++;stopChime()},fit(){mdFit()}});
function mdFit(){const w=$('#mdWrap');if(!w)return;const r=w.getBoundingClientRect();if(!r.width)return;const land=r.width>r.height*1.05&&!(innerWidth<720&&innerHeight>innerWidth);
  let size=land?Math.min(r.height-70,r.width*.5):Math.min(r.width-24,r.height*.42);size=Math.max(150,Math.floor(size));const b=$('#mdClock');b.style.width=size+'px';b.style.height=size+'px';w.classList.toggle('land',land)}
