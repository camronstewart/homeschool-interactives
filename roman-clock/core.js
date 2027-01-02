'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const isPhone=()=>innerWidth<720;
let lastGo=0;
function onTap(el,fn){if(!el)return;let sx=0,sy=0,id=null;
  el.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;if(Date.now()-lastGo<320)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)<14){unlockAudio();fn(e)}});
  el.addEventListener('pointercancel',()=>{id=null});
  el.addEventListener('click',e=>{if(e.detail===0){unlockAudio();fn(e)}});
}
/* guards: no pinch/zoom, no edge-swipe back gesture, no context menu */
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&(t.clientX<24||t.clientX>innerWidth-24)){if(e.cancelable)e.preventDefault()}},{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});

/* ---------- sound (all made in the browser) ---------- */
let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function unlockAudio(){if(window.SHRSpeech)SHRSpeech.unlockPlayback();const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}}
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
/* a soft bell: a few inharmonic partials that ring and fade */
function bell(f=330,{t=0,vol=.2,dur=2.2}={}){[[1,1,1],[2,.5,.7],[2.76,.32,.5],[4.1,.16,.35],[5.4,.1,.25]].forEach(([m,v,d])=>tone({t,f:f*m,dur:dur*d,vol:vol*v,a:.004}))}
let tickAlt=false;
const SFX={
  tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
  tick(){tickAlt=!tickAlt;noise({dur:.035,type:'bandpass',f:tickAlt?2800:2100,q:7,vol:.3,a:.001});tone({f:tickAlt?1560:1180,dur:.05,type:'triangle',vol:.035,a:.001})},
  ding(f=988){bell(f,{vol:.16,dur:1.4})},
  good(){[784,988,1175,1568].forEach((f,i)=>bell(f,{t:i*.1,vol:.12,dur:1.2}))},
  cheer(){SFX.good();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},380)},
  oops(){tone({f:330,f2:240,dur:.22,type:'triangle',vol:.16})},
  pop(){tone({f:300,f2:560,dur:.09,type:'sine',vol:.2});noise({dur:.05,type:'bandpass',f:900,q:2,vol:.12,a:.002})},
  clack(){noise({dur:.09,type:'bandpass',f:700,q:3,vol:.4,a:.002});tone({f:150,f2:90,dur:.1,type:'square',vol:.06})},
  drip(){tone({f:rnd(900,1300),f2:rnd(1500,2100),dur:.07,vol:.08})},
  whoosh(){noise({dur:.5,type:'bandpass',f:500,f2:1600,q:.9,vol:.14,a:.15})},
  scratch(){noise({dur:.12,type:'bandpass',f:rnd(2200,3400),q:4,vol:.26,a:.002})}
};
/* Westminster-style quarter chime (the old Cambridge tune, public domain) then N hour strikes */
let chimeToken=0;
function chimeHour(n,done){const tok=++chimeToken;n=clamp(n|0,0,12);
  const Q=[415.3,370,329.6,246.9];Q.forEach((f,i)=>setTimeout(()=>{if(tok===chimeToken)bell(f,{vol:.2,dur:1.8})},i*520));
  const t0=2500;
  for(let i=0;i<n;i++)setTimeout(()=>{if(tok===chimeToken)bell(164.8,{vol:.34,dur:2.6})},t0+i*1050);
  if(done)setTimeout(()=>{if(tok===chimeToken)done()},t0+n*1050+200);
  return (t0+n*1050)}
function chimeHalf(){const tok=++chimeToken;bell(329.6,{vol:.22,dur:1.8});setTimeout(()=>{if(tok===chimeToken)bell(246.9,{vol:.22,dur:2})},520)}
function stopChime(){chimeToken++}
let tickOn=false,tickTimer=0;
function setTickBtn(){$$('#tickBtn,#homeTick').forEach(b=>{b.classList.toggle('on',tickOn);b.setAttribute('aria-label',tickOn?'Turn ticking off':'Turn soft ticking on')})}
function toggleTick(){tickOn=!tickOn;clearInterval(tickTimer);if(tickOn){unlockAudio();SFX.tick();tickTimer=setInterval(()=>{if(!document.hidden&&(CUR==='home'||CUR==='set'||CUR==='myday'))SFX.tick()},1000)}setTickBtn()}

/* ---------- read aloud ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();
  VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let speakBtn=null;
function stopSpeak(){if(window.SHRSpeech)SHRSpeech.stop();else if('speechSynthesis' in window)speechSynthesis.cancel();if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}}
function speak(text,btn,opts={}){
  if(typeof text==='function')text=text();
  text=String(text||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  if(!text)return;
  if(btn&&btn===speakBtn&&window.SHRSpeech&&SHRSpeech.isSpeaking()){stopSpeak();return}
  stopSpeak();
  const done=()=>{if(btn){btn.classList.remove('speaking');btn._on=false}if(speakBtn===btn)speakBtn=null};
  if(btn){btn.classList.add('speaking');speakBtn=btn;btn._on=true}
  const clip=(window.SHR_CLIPS||{})[text];
  const playOpts={text:text,rate:(opts&&opts.rate)||.92,pitch:(opts&&opts.pitch)||1.04,onend:done,onerror:done};
  if(clip&&window.SHRSpeech&&SHRSpeech.play)SHRSpeech.play(clip,playOpts);
  else if(window.SHRSpeech&&SHRSpeech.supported)SHRSpeech.speak(text,playOpts);
  else done();
}
function speakBtnHTML(cls='mini-speak'){return '<button class="'+cls+'" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>'}
function bindSpeak(el,text,opts){const b=el&&(el.matches&&el.matches('.mini-speak,.big-speak')?el:el.querySelector&&el.querySelector('.mini-speak,.big-speak'));if(!b)return;onTap(b,()=>speak(typeof text==='function'?text():text,b,opts||{}))}

/* ---------- views ---------- */
const VIEWS={home:{t:'Roman Numeral Clock!',ico:'i-clock',help:'Welcome to the Roman Numeral Clock! The Romans wrote numbers with letters, and many clocks still do. Tap a picture to start. Count on your fingers like a Roman. Build the numbers one to twelve. See big clock towers. Set the hands of a brass clock. Find out how Romans told time with the sun and with water. And place your own day on the clock. Tap the speaker any time to hear me talk.'}};
let CUR='home';document.body.dataset.view='home';
function registerView(id,cfg){VIEWS[id]=cfg}
function go(id){if(!VIEWS[id])return;lastGo=Date.now();stopSpeak();stopChime();closeModal(true);
  if(VIEWS[CUR]&&VIEWS[CUR].leave)VIEWS[CUR].leave();
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));CUR=id;
  document.body.dataset.view=id;$('#tbTitle').textContent=VIEWS[id].t;$('#tbIco use').setAttribute('href','#'+VIEWS[id].ico);
  $('#tbExtra').innerHTML='';
  if(VIEWS[id].enter)VIEWS[id].enter();
  if(VIEWS[id].fit)requestAnimationFrame(()=>VIEWS[id].fit());
  if(id!=='home'&&VIEWS[id].help&&!VIEWS[id].heard){VIEWS[id].heard=true;setTimeout(()=>{if(CUR===id&&!$('#modal').classList.contains('open'))speak(typeof VIEWS[id].help==='function'?VIEWS[id].help():VIEWS[id].help,$('#helpBtn'))},350)}
}
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#tickBtn'),()=>{toggleTick()});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help,$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#c45c3e','#2d9cdb','#27ae60','#fff','#f2994a','#9b59b6'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
function openInfo(title,html,speech){
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="row">'+speakBtnHTML('mini-speak big')+'<div style="flex:1;min-width:0"><h2>'+title+'</h2>'+html+'</div></div>','info');
  bindSpeak(card,speech||(title+'. '+card.textContent));setTimeout(()=>speak(speech||title,card.querySelector('.mini-speak')),200);return card}
function openPhoto(img,title,words){
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-img" style="background-image:url('+img+')"></div><div class="ph-body">'+speakBtnHTML('mini-speak big')+'<div><h2>'+title+'</h2><p>'+words+'</p></div></div>','photo');
  bindSpeak(card,title+'. '+words);
  setTimeout(()=>speak(title+'. '+words,card.querySelector('.mini-speak')),200);
}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits</h2><ul>'+(window.CREDITS||[]).map(c=>'<li><b>'+c.title.replace(/\.(jpe?g|png|tiff?|ogg|mp3)$/i,'')+'</b> \u2014 '+(c.artist||'Unknown')+'. '+c.license+(c.licurl?' (license)':'')+'. Source'+(c.note?'. Photo '+c.note+' for this app':'')+'</li>').join('')+'<li>The brass clock, the hands, the sundial, the water clock, the stone blocks and all the little pictures are drawn by this app. Sounds are made in the browser: the ticking, the bells and the Westminster-style chime tune (an old public-domain melody). Read-aloud uses your device\u2019s voice. Fonts: Fraunces and Nunito (SIL Open Font License). Facts come from the UK Parliament’s Big Ben facts page, the Torre dell’Orologio museum pages in Venice, and reference summaries of Pliny’s Natural History, Aristotle’s Constitution of the Athenians and the Tower of the Winds. St. Mark’s Clock Tower is also in <a href="../venice/">Venice by Gondola!</a></li></ul></div>','wide'));
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});

/* ---------- Roman numeral helpers ---------- */
const RV=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function toRoman(n){let s='';for(const [v,r] of RV){while(n>=v){s+=r;n-=v}}return s}
function clockRoman(n,iiii=true){return n===4&&iiii?'IIII':toRoman(n)}
function parseRoman(s){const V={I:1,V:5,X:10,L:50,C:100};let t=0;for(let i=0;i<s.length;i++){const v=V[s[i]],nx=V[s[i+1]]||0;t+=nx>v?-v:v}return t}
function validRoman(s){const n=parseRoman(s);return n>0&&(toRoman(n)===s||(s==='IIII'))}
const HWORD=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const NWORD=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
function numWord(n){if(n<=20)return NWORD[n];const t=['','','twenty','thirty','forty','fifty'][Math.floor(n/10)];return n%10?t+'-'+NWORD[n%10]:t}
function timeWords(h,m){h=((h-1)%12+12)%12+1;const nh=h%12+1;
  if(m===0)return HWORD[h]+" o'clock";
  if(m===15)return 'quarter past '+HWORD[h];
  if(m===30)return 'half past '+HWORD[h];
  if(m===45)return 'quarter to '+HWORD[nh];
  if(m%5===0)return m<30?numWord(m)+' past '+HWORD[h]:numWord(60-m)+' to '+HWORD[nh];
  return HWORD[h]+' '+(m<10?'oh '+numWord(m):numWord(m))}
const pad2=n=>(n<10?'0':'')+n;
