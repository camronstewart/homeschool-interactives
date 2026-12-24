'use strict';
/* Two Worlds, One Night: core helpers, sound, read-aloud, views */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const isPhone=()=>innerWidth<720;
// tap helper: fires on pointerup if the finger didn't travel (so scrolling strips still scroll)
function onTap(el,fn){if(!el)return;let sx=0,sy=0,id=null;
  el.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;if(Math.hypot(e.clientX-sx,e.clientY-sy)<14){unlockAudio();fn(e)}});
  el.addEventListener('pointercancel',()=>{id=null});
  el.addEventListener('click',e=>{if(e.detail===0){unlockAudio();fn(e)}}); // keyboard
}
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&(t.clientX<24||t.clientX>innerWidth-24)){if(e.cancelable)e.preventDefault()}},{passive:false});

/* ---------- sound (all made in the browser) ---------- */
let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const SILENT_WAV='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const AUDIO=typeof Audio!=='undefined'?new Audio():null;
if(AUDIO){AUDIO.preload='auto';AUDIO.playsInline=true}
let audioPlaying=false;
function unlockAudio(){
  if(AUDIO&&!unlockAudio.el&&!audioPlaying){unlockAudio.el=true;try{AUDIO.muted=true;AUDIO.src=SILENT_WAV;const p=AUDIO.play();if(p&&p.then)p.then(()=>{if(!audioPlaying){AUDIO.pause();AUDIO.currentTime=0}AUDIO.muted=false}).catch(()=>{AUDIO.muted=false})}catch(e){AUDIO.muted=false}}
  if(!unlockAudio.sp&&'speechSynthesis' in window){unlockAudio.sp=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
  const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}
}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
function bell({t=0,f=880,dur=1.6,vol=.16}={}){const c=ac();if(!c)return;const T=c.currentTime+t;
  const car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain(),g=c.createGain();car.frequency.value=f;mod.frequency.value=f*3.5;mg.gain.setValueAtTime(f*1.6,T);mg.gain.exponentialRampToValueAtTime(1,T+dur);
  mod.connect(mg);mg.connect(car.frequency);car.connect(g);g.connect(MASTER);env(g,T,.004,vol,dur);car.start(T);mod.start(T);car.stop(T+dur+.1);mod.stop(T+dur+.1)}
function mbox({t=0,f=880,dur=1.1,vol=.14}={}){tone({t,f,dur,type:'sine',vol,a:.003});tone({t,f:f*2,dur:dur*.45,type:'sine',vol:vol*.35,a:.002});tone({t,f:f*3.01,dur:dur*.2,type:'sine',vol:vol*.12,a:.002})}
const NOTE=n=>440*Math.pow(2,(n-69)/12);
const NOTE_NAME=s=>{const m=s.match(/^([A-G])(b|#)?(\d)$/);const b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return NOTE(12*(+m[3]+1)+b)};
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.16});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.14})},
 whoosh(){tone({f:400,f2:900,dur:.25,type:'triangle',vol:.05})},
 twinkle(){for(let i=0;i<6;i++)tone({t:i*.05,f:rnd(1800,3600),dur:.25,vol:.05})},
 star(k=0){const f=[1047,1175,1319,1568,1760,2093][k%6];bell({f,dur:1.8,vol:.12});tone({f:f*2,dur:.3,vol:.03});SFX.twinkle()},
 match(){mbox({f:NOTE_NAME('E5'),dur:1});mbox({t:.12,f:NOTE_NAME('B5'),dur:1.2})},
 flip(){tone({f:520,f2:780,dur:.09,type:'triangle',vol:.09})},
 sheep(){const c=ac();if(!c)return;[0,.09,.18,.27].forEach((t,i)=>tone({t,f:520-i*14,f2:470-i*14,dur:.08,type:'sawtooth',vol:.035}))},
 choir(dur=3,root=523){const c=ac();if(!c)return;const T=c.currentTime;[1,1.26,1.5,2].forEach((m,i)=>{[-4,4].forEach(dt=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=root*m;o.detune.value=dt;const v=c.createOscillator(),vg=c.createGain();v.frequency.value=5;vg.gain.value=4;v.connect(vg);vg.connect(o.detune);
   const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=1.2;const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.028,T+.6);g.gain.setValueAtTime(.028,T+dur-.7);g.gain.exponentialRampToValueAtTime(.0001,T+dur);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);v.start(T);o.stop(T+dur+.05);v.stop(T+dur+.05)})})},
 glow(){[523,659,784,1047,1319].forEach((f,i)=>mbox({t:i*.12,f,dur:1.6,vol:.1}))},
 dawn(){[392,494,587,784,988].forEach((f,i)=>mbox({t:i*.16,f,dur:2,vol:.09}))},
 cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},350)},
 joy(){SFX.glow();setTimeout(()=>SFX.choir(3.2),400)}
};

/* ---------- read aloud (ElevenLabs clips via AUDIO_EXACT + device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Map each spoken line (whitespace-normalized) to a clip name in audio/, e.g. "Welcome! ...":"00_home". Empty until clips are recorded.
const AUDIO_EXACT={
};
function resolveAudioClip(text){const t=(text||'').replace(/\s+/g,' ').trim();return AUDIO_EXACT[t]||null}
let speakBtn=null,speakText='',speakSeqId=0;
function stopSpeak(){
  speakSeqId++;
  if(AUDIO){AUDIO.onended=null;AUDIO.onerror=null;try{AUDIO.pause();AUDIO.currentTime=0}catch(e){}}
  audioPlaying=false;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}speakText='';
}
function speakDevice(text,btn,opts={}){
  if(!('speechSynthesis' in window)||!text)return;
  const u=new SpeechSynthesisUtterance(text);if(VOICE)u.voice=VOICE;u.rate=opts.rate||.9;u.pitch=opts.pitch||1.05;
  if(btn){btn.classList.add('speaking');speakBtn=btn;u.onend=u.onerror=()=>{btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}}
  speechSynthesis.speak(u);
}
function speak(text,btn,opts={}){
  if(typeof text==='function')text=text();
  if(!text)return;
  const wasSpeaking=audioPlaying||('speechSynthesis' in window&&speechSynthesis.speaking);
  if(btn&&btn===speakBtn&&text===speakText&&wasSpeaking){stopSpeak();return}
  stopSpeak();
  speakText=text;
  const id=AUDIO?resolveAudioClip(text):null;
  if(!id){speakDevice(text,btn,opts);return}
  const myId=++speakSeqId;
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const finish=()=>{if(myId!==speakSeqId)return;audioPlaying=false;if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const fallback=()=>{if(myId!==speakSeqId)return;audioPlaying=false;speakDevice(text,btn,opts)};
  audioPlaying=true;
  AUDIO.muted=false;
  AUDIO.onended=finish;
  AUDIO.onerror=fallback;
  AUDIO.src='audio/'+id+'.mp3';
  const p=AUDIO.play();
  if(p&&p.catch)p.catch(fallback);
}
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}

/* ---------- views ---------- */
const VIEWS={home:{t:'Two Worlds, One Night',ico:'i-star',help:'Welcome to Two Worlds, One Night! On the night Jesus was born in Bethlehem, the sky stayed bright all night long in the land of Zarahemla, far across the sea. Tap a picture to begin. Tap the speaker any time to hear me talk.'}};
let CUR='home';document.body.dataset.view='home';
function registerView(id,cfg){VIEWS[id]=cfg}
let lastGo=0;function go(id){if(!VIEWS[id])return;lastGo=Date.now();stopSpeak();closeModal(true);
  if(VIEWS[CUR]&&VIEWS[CUR].leave)VIEWS[CUR].leave();
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));CUR=id;
  document.body.dataset.view=id;$('#tbTitle').textContent=VIEWS[id].t;$('#tbIco use').setAttribute('href','#'+VIEWS[id].ico);
  $('#tbExtra').innerHTML='';
  if(VIEWS[id].enter)VIEWS[id].enter();
  if(id!=='home'&&VIEWS[id].help&&!VIEWS[id].heard){VIEWS[id].heard=true;setTimeout(()=>{if(CUR===id&&!$('#modal').classList.contains('open'))speak(VIEWS[id].help,$('#helpBtn'))},350)}
}
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' '+TILES.map(t=>t.name).join('. ')+'.',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#ffe9a8','#fff','#f2994a','#9fc5ff','#e8b84a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

/* ---------- about ---------- */
onTap($('#aboutBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>About this story</h2><ul><li>The Bethlehem story is in Luke 2:1\u201320. The Zarahemla story is in 3 Nephi 1, and Samuel the Lamanite's prophecy is in Helaman 14:2\u20136. Scripture words are from the King James Bible and the Book of Mormon, sometimes told in simpler words for young children.</li><li>Every picture, star and person is drawn by this app. Sounds are made in the browser. Read-aloud uses your device's voice until recorded clips are added. Fonts: Fraunces and Nunito (SIL Open Font License).</li></ul></div>`,'wide'));

document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
