'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const isPhone=()=>innerWidth<720||innerHeight<500;
function onTap(el,fn){if(!el)return;let sx=0,sy=0,id=null;
  el.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;if(Math.hypot(e.clientX-sx,e.clientY-sy)<14){unlockAudio();fn(e)}});
  el.addEventListener('pointercancel',()=>{id=null});
  el.addEventListener('click',e=>{if(e.detail===0){unlockAudio();fn(e)}});
}
/* seeded random for stable art */
function srand(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}

document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&(t.clientX<24||t.clientX>innerWidth-24)){if(e.cancelable)e.preventDefault()}},{passive:false});
document.addEventListener('touchmove',e=>{if(!e.target.closest('.scrolly')&&e.cancelable)e.preventDefault()},{passive:false});

/* ---------- sound ---------- */
let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function unlockAudio(){if(!unlockAudio.sp&&'speechSynthesis' in window){unlockAudio.sp=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}}
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
const SFX={
  tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
  chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
  cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},350)},
  fanfare(){[[392,0],[523,.15],[659,.3],[784,.45],[659,.62],[784,.78]].forEach(([f,t])=>{tone({t,f,dur:.28,type:'sawtooth',vol:.05});tone({t,f,dur:.3,type:'triangle',vol:.12})})},
  oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.18})},
  dig(){noise({dur:.16,type:'bandpass',f:rnd(500,900),f2:rnd(200,300),q:1.2,vol:.35,a:.005});tone({f:rnd(110,150),f2:70,dur:.08,type:'triangle',vol:.06})},
  clunk(){tone({f:rnd(120,160),f2:60,dur:.14,type:'triangle',vol:.22});noise({dur:.12,type:'bandpass',f:rnd(900,1500),q:2,vol:.3,a:.002})},
  gravel(){noise({dur:.5,type:'bandpass',f:2400,f2:1200,q:.8,vol:.22,a:.02});for(let i=0;i<6;i++)noise({t:i*.06,dur:.05,type:'highpass',f:3000,vol:.08,a:.002})},
  slosh(){noise({dur:.7,type:'lowpass',f:700,f2:250,q:2,vol:.32,a:.08});tone({dur:.5,f:rnd(90,120),f2:60,vol:.06,a:.05})},
  tok(){tone({f:rnd(600,800),f2:rnd(300,400),dur:.06,type:'square',vol:.06});noise({dur:.06,type:'bandpass',f:2400,q:4,vol:.25,a:.001})},
  step(){noise({dur:.07,type:'lowpass',f:500,vol:.25,a:.003});tone({f:90,f2:60,dur:.05,vol:.08})},
  splash(){noise({dur:.45,f:2200,f2:400,vol:.35,a:.005});for(let i=0;i<4;i++)tone({t:.06+i*.05,f:rnd(500,1100),f2:rnd(900,1600),dur:.06,vol:.05})},
  drip(){tone({f:rnd(700,1100),f2:rnd(1200,1800),dur:.08,vol:.07})},
  water(){noise({dur:1.6,type:'bandpass',f:500,f2:300,q:.8,vol:.14,a:.4});noise({t:.3,dur:1.2,type:'bandpass',f:900,f2:400,q:1.2,vol:.09,a:.3})},
  rain(){noise({dur:2.4,type:'highpass',f:2500,vol:.12,a:.5});noise({dur:2.4,type:'bandpass',f:1200,q:.5,vol:.08,a:.5})},
  valve(){tone({f:220,f2:330,dur:.18,type:'sawtooth',vol:.05});noise({dur:.18,type:'bandpass',f:1500,q:3,vol:.15,a:.01})},
  hammer(){tone({f:180,f2:90,dur:.1,type:'square',vol:.1});noise({dur:.1,type:'bandpass',f:1600,q:2,vol:.35,a:.002})},
  whoosh(){noise({dur:.5,type:'bandpass',f:400,f2:1800,q:1,vol:.2,a:.05})},
  steam(){noise({dur:1.2,type:'highpass',f:3000,f2:1500,vol:.1,a:.3})}
};

/* ---------- read aloud ---------- */
let VOICE=null,VOICE_IT=null;
function pickVoice(){const v=speechSynthesis.getVoices();
  VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;
  VOICE_IT=v.find(x=>/^it/i.test(x.lang)&&/Google|Natural|Enhanced|Premium|Sara|Alice|Luca|Paolo/i.test(x.name))||v.find(x=>/^it/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let speakBtn=null;
function stopSpeak(){if('speechSynthesis' in window)speechSynthesis.cancel();if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}}
function speak(text,btn,opts={}){if(!('speechSynthesis' in window)||!text)return;
  if(btn&&btn===speakBtn&&speechSynthesis.speaking){stopSpeak();return}
  stopSpeak();const u=new SpeechSynthesisUtterance(text);
  const it=opts.lang&&/^it/i.test(opts.lang);
  if(it&&VOICE_IT){u.voice=VOICE_IT;u.lang=VOICE_IT.lang||'it-IT'}else if(it){u.lang='it-IT'}else if(VOICE){u.voice=VOICE}
  u.rate=opts.rate||(it?.8:.9);u.pitch=opts.pitch||(it?1:1.05);
  if(btn){btn.classList.add('speaking');speakBtn=btn;u.onend=u.onerror=()=>{btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}}
  speechSynthesis.speak(u)}
function speakBtnHTML(cls='mini-speak'){return '<button class="'+cls+'" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>'}
function bindSpeak(el,text,opts){const b=el&&(el.matches&&el.matches('.mini-speak,.big-speak')?el:el.querySelector&&el.querySelector('.mini-speak,.big-speak'));if(!b)return;onTap(b,()=>speak(typeof text==='function'?text():text,b,opts||{}))}
/* say(): speak into the topbar speaker so the button pulses */
function say(t){speak(t,$('#helpBtn'))}

/* ---------- views ---------- */
const VIEWS_PLACEHOLDER=0;
const VIEWS={home:{t:'Squire to Knight',ico:'i-shield',help:'Long ago, in the days of castles and King Arthur, a boy who would one day be a knight began as a page when he was about seven. At about fourteen he became a squire and helped a knight. If he learned well, he could become a knight himself. Knights promised to be brave, honest, and kind, to keep their word, and to help people in need. Today you can grow from page to squire to knight! Tap a picture to start. Tap the speaker any time to hear me talk.'}};
let CUR='home';document.body.dataset.view='home';
function registerView(id,cfg){VIEWS[id]=cfg}
let lastGo=0;function go(id){if(!VIEWS[id])return;lastGo=Date.now();stopSpeak();closeModal(true);
  if(VIEWS[CUR]&&VIEWS[CUR].leave)VIEWS[CUR].leave();
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));CUR=id;
  document.body.dataset.view=id;$('#tbTitle').textContent=VIEWS[id].t;$('#tbIco use').setAttribute('href','#'+VIEWS[id].ico);
  $('#tbExtra').innerHTML='';
  if(VIEWS[id].enter)VIEWS[id].enter();
  if(id!=='home'&&VIEWS[id].help&&!VIEWS[id].heard){VIEWS[id].heard=true;setTimeout(()=>{if(CUR===id&&!$('#modal').classList.contains('open'))speak(typeof VIEWS[id].help==='function'?VIEWS[id].help():VIEWS[id].help,$('#helpBtn'))},350)}
}
function tbButton(icon,label,fn){const b=document.createElement('button');b.className='tb-btn small';b.setAttribute('aria-label',label);b.innerHTML='<svg><use href="#'+icon+'"/></svg>';$('#tbExtra').appendChild(b);onTap(b,()=>{SFX.tap();fn()});return b}
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' The long road. Care for the horse. Serve in the hall. Polish the armor. The knight\'s code. And knighting day.',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));
$$('#ranks .rank').forEach(b=>onTap(b,()=>{SFX.tap();speak(b.dataset.say,b)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();
  /* ghost-tap guard: swallow the pointer that closed the modal */
  document.body.classList.add('guard');setTimeout(()=>document.body.classList.remove('guard'),400);
  if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerup',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2400){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#c0392b','#e0b15a','#27ae60','#fff','#f2994a','#8e44ad'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
function openPhoto(img,title,words){
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url('+img+')"></div><div class="ph-body">'+speakBtnHTML('mini-speak big')+'<div><h2>'+title+'</h2><p>'+words+'</p></div></div>','photo');
  bindSpeak(card,title+'. '+words);setTimeout(()=>speak(title+'. '+words,card.querySelector('.mini-speak')),200)}
/* photo chip buttons: <button class="chip" data-photo="assets/x.jpg" data-title=".." data-words=".."> */
function bindPhotoChips(root){$$('[data-photo]',root).forEach(b=>onTap(b,()=>{SFX.tap();openPhoto(b.dataset.photo,b.dataset.title,b.dataset.words)}))}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits scrolly"><h2>Photo credits and sources</h2><h3>Pictures</h3><ul>'+(window.CREDITS||[]).map(c=>'<li><b>'+c.title.replace(/\.(jpe?g|png|tiff?)$/i,'')+'</b> \u2014 '+(c.artist||'Unknown')+'. '+c.license+(c.licurl?' (<a href="'+c.licurl+'" target="_blank" rel="noopener">license</a>)':'')+'. <a href="'+c.page+'" target="_blank" rel="noopener">Source</a></li>').join('')+'</ul><h3>Where the facts come from</h3><ul>'+(window.SOURCES||[]).map(s=>'<li>'+s+'</li>').join('')+'</ul><p class="cr-note">The mud, rust, horse tack, candles and sword in this app are drawn by the app over the photos. Sounds are made in the browser. Read-aloud uses your device\u2019s voice. Fonts: Fraunces, Nunito and Cinzel (SIL Open Font License). King Arthur\u2019s stories are legends, not history: Malory (1470s) and Howard Pyle (1903) dressed Arthur\u2019s knights in the armor and customs of later centuries, and this app does the same.</p></div>','wide'));

document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});
/* canvas helper: size a canvas to its box at device pixel ratio */
function sizeCanvas(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width)),h=Math.max(1,Math.round(r.height));if(cv.width!==w*d||cv.height!==h*d){cv.width=w*d;cv.height=h*d}const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return {x,w,h}}

Object.assign(SFX,{
  brush(){noise({dur:.18,type:'bandpass',f:rnd(2500,3800),f2:rnd(1200,1800),q:.7,vol:.16,a:.02})},
  rub(){noise({dur:.12,type:'bandpass',f:rnd(4200,6000),q:2.5,vol:.1,a:.01});tone({f:rnd(1800,2400),f2:rnd(2400,3000),dur:.06,vol:.015})},
  whinny(){const c=ac();if(!c)return;const T=c.currentTime;const o=c.createOscillator(),g=c.createGain(),lf=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';f.type='bandpass';f.frequency.value=1400;f.Q.value=1.4;lf.frequency.value=11;lg.gain.value=55;lf.connect(lg);lg.connect(o.frequency);o.frequency.setValueAtTime(880,T);o.frequency.linearRampToValueAtTime(1150,T+.25);o.frequency.exponentialRampToValueAtTime(420,T+1.25);env(g,T,.06,.16,1.2);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);lf.start(T);o.stop(T+1.4);lf.stop(T+1.4)},
  snort(){noise({dur:.35,type:'bandpass',f:700,f2:300,q:1,vol:.3,a:.02})},
  munch(){for(let i=0;i<4;i++)noise({t:i*.16,dur:.09,type:'bandpass',f:rnd(1200,2200),q:1.5,vol:.28,a:.005})},
  gulp(){for(let i=0;i<3;i++)tone({t:i*.22,f:rnd(180,230),f2:rnd(90,120),dur:.12,vol:.18})},
  leather(){noise({dur:.25,type:'bandpass',f:500,q:3,vol:.22,a:.03});tone({f:140,f2:110,dur:.15,type:'triangle',vol:.08})},
  buckle(){[2400,3100].forEach((f,i)=>tone({t:i*.07,f,f2:f*.9,dur:.12,type:'triangle',vol:.06}))},
  clink(){[1870,2630,3420,4800].forEach((f,i)=>tone({f:f*rnd(.97,1.03),dur:.5+i*.1,type:'sine',vol:.05/(i+1)}));noise({dur:.04,type:'highpass',f:4000,vol:.15,a:.001})},
  clank(){tone({f:rnd(300,380),f2:200,dur:.18,type:'triangle',vol:.12});[1250,1730,2310].forEach(f=>tone({f:f*rnd(.95,1.05),dur:.4,vol:.04}));noise({dur:.06,type:'bandpass',f:2500,q:2,vol:.25,a:.002})},
  shine(){[1568,2093,2637,3136].forEach((f,i)=>tone({t:i*.06,f,dur:.4,vol:.05}))},
  swish(){noise({dur:.35,type:'bandpass',f:600,f2:3500,q:1.4,vol:.3,a:.04})},
  bell(){[523,1046,1318,1568].forEach((f,i)=>tone({f,dur:2.2-i*.3,vol:.09/(i+1)}))},
  candle(){noise({dur:.25,type:'lowpass',f:900,f2:300,vol:.18,a:.03});tone({t:.05,f:660,dur:.6,vol:.04})},
  plate(){tone({f:rnd(900,1100),dur:.25,type:'triangle',vol:.06});noise({dur:.05,type:'bandpass',f:3000,q:3,vol:.15,a:.002})},
  pour(){noise({dur:.9,type:'bandpass',f:900,f2:1600,q:2,vol:.18,a:.1})},
  wrong(){tone({f:392,f2:330,dur:.25,type:'triangle',vol:.14})},
  trumpet(){[[523,0,.25],[523,.27,.12],[523,.41,.12],[659,.55,.25],[784,.82,.5],[659,1.34,.2],[784,1.56,.8]].forEach(([f,t,d])=>{tone({t,f,dur:d,type:'sawtooth',vol:.045});tone({t,f:f*2,dur:d,type:'triangle',vol:.03});tone({t,f,dur:d,type:'triangle',vol:.1})})},
  cheer(){noise({dur:2.2,type:'bandpass',f:1200,q:.6,vol:.12,a:.25});for(let i=0;i<10;i++)noise({t:rnd(0,1.6),dur:.05,type:'bandpass',f:rnd(1500,2500),q:2,vol:.15,a:.002});SFX.chime()}
});
/* helpers shared by the sections */
const DONE=new Set((()=>{try{return JSON.parse(localStorage.getItem('stk-done')||'[]')}catch(e){return[]}})());
function updateHome(){$$('.tile').forEach(t=>t.classList.toggle('done',DONE.has(t.dataset.go)));
  [['page',['horse','hall']],['squire',['armor','code']],['knight',['knight']]].forEach(([k,req])=>{const el=$('#rank-'+k);if(el)el.classList.toggle('lit',req.every(r=>DONE.has(r)))})}
function markDone(id){if(!DONE.has(id)){DONE.add(id);try{localStorage.setItem('stk-done',JSON.stringify([...DONE]))}catch(e){}}updateHome()}
updateHome();
function fitBox(el,ar,W,H){let w=W,h=W/ar;if(h>H){h=H;w=H*ar}w=Math.max(10,Math.floor(w));h=Math.max(10,Math.floor(h));el.style.width=w+'px';el.style.height=h+'px';return{w,h}}
function stageSize(st){const r=st.getBoundingClientRect();return{W:r.width-(isPhone()?12:28),H:r.height-(isPhone()?12:28)}}
/* drag OR tap an item; onUse(x,y,wasTap) */
function dragItem(src,onUse){let id=null,sx=0,sy=0,g=null,moved=false;
  src.addEventListener('pointerdown',e=>{if(src.classList.contains('used'))return;unlockAudio();id=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;try{src.setPointerCapture(id)}catch(_){}e.preventDefault()});
  src.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>12){moved=true;g=document.createElement('div');g.className='ghost';g.innerHTML=src.querySelector('.it-pic')?src.querySelector('.it-pic').outerHTML:src.innerHTML;document.body.appendChild(g);src.classList.add('lift')}
    if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}});
  const end=e=>{if(e.pointerId!==id)return;id=null;src.classList.remove('lift');if(g){g.remove();g=null}if(e.type!=='pointerup')return;onUse(e.clientX,e.clientY,!moved)};
  src.addEventListener('pointerup',end);src.addEventListener('pointercancel',end);
  src.addEventListener('click',e=>{if(e.detail===0)onUse(0,0,true)})}
function inRect(x,y,el){const r=el.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom}
function flyTo(fromEl,toX,toY,html,cb){const r=fromEl.getBoundingClientRect();const g=document.createElement('div');g.className='ghost fly';g.innerHTML=html;g.style.left=(r.left+r.width/2)+'px';g.style.top=(r.top+r.height/2)+'px';document.body.appendChild(g);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.left=toX+'px';g.style.top=toY+'px';g.style.transform='translate(-50%,-50%) scale(.6)';g.style.opacity='.2'}));setTimeout(()=>{g.remove();cb&&cb()},560)}
function sparkleAt(x,y,n=8){for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark';s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',rnd(-60,60)+'px');s.style.setProperty('--dy',rnd(-60,30)+'px');s.style.animationDelay=rnd(0,.15)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}
function tabs(nav,list,cur,fn){nav.innerHTML=list.map(t=>'<button class="tab'+(t.id===cur?' on':'')+'" data-t="'+t.id+'"><svg><use href="#'+t.ico+'"/></svg><span>'+t.label+'</span><i class="tab-ok"><svg><use href="#i-check"/></svg></i></button>').join('');$$('.tab',nav).forEach(b=>onTap(b,()=>{SFX.tap();$$('.tab',nav).forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.t)}))}
function tabDone(nav,id){const b=nav.querySelector('[data-t="'+id+'"]');if(b)b.classList.add('ok')}
