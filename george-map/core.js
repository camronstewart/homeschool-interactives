'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const isPhone=()=>innerWidth<720;
function onTap(el,fn){if(!el)return;let sx=0,sy=0,id=null;
  el.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;if(Math.hypot(e.clientX-sx,e.clientY-sy)<14){unlockAudio();fn(e)}});
  el.addEventListener('pointercancel',()=>{id=null});
  el.addEventListener('click',e=>{if(e.detail===0){unlockAudio();fn(e)}});
}
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&(t.clientX<24||t.clientX>innerWidth-24)){if(e.cancelable)e.preventDefault()}},{passive:false});

let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function unlockAudio(){if(window.SHRSpeech)SHRSpeech.unlockPlayback();const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}}
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.18});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.16})},
 wood(){noise({dur:.1,type:'bandpass',f:600,q:3,vol:.4,a:.002});tone({f:220,f2:160,dur:.12,type:'triangle',vol:.15})},
 chop(){noise({dur:.16,type:'bandpass',f:900,q:2,vol:.5,a:.002});tone({f:180,f2:90,dur:.14,type:'square',vol:.12})},
 chain(){for(let i=0;i<10;i++){const t=i*.06;noise({t,dur:.05,type:'bandpass',f:rnd(1800,3200),q:5,vol:.28,a:.002})}},
 scratch(){noise({dur:.25,type:'bandpass',f:2200,f2:1400,q:3,vol:.2,a:.01});tone({f:900,f2:400,dur:.2,vol:.04})},
 wind(dur=1.4,vol=.3){noise({dur,type:'bandpass',f:400,f2:1100,q:1.2,vol,a:dur*.4})},
 whoosh(){noise({dur:.5,type:'bandpass',f:500,f2:2000,q:1,vol:.3,a:.1})},
 splash(){noise({dur:.45,f:2600,f2:500,vol:.35,a:.005});tone({f:300,f2:120,dur:.2,vol:.1})},
 drum(){noise({dur:.18,type:'lowpass',f:400,vol:.45,a:.002});tone({f:90,f2:50,dur:.25,type:'sine',vol:.3,a:.002})},
 bell(){[523,659,784].forEach((f,i)=>tone({t:i*.08,f,dur:.8,type:'sine',vol:.16}))},
 cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},350)}
};

let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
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
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}

const VIEWS={home:{t:"Young George's Map",ico:'i-map',help:'Come walk through George Washington\'s life! He grew up in Virginia, learned to measure the land, led an army, and became the first president. Tap a picture on the timeline, or a pin on the map, to start. Tap the speaker any time to hear me talk.'}};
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
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' First, Ferry Farm, where George grew up. Then the rules he copied as a boy. Then surveying in the mountains, a hard winter journey, his farm at Mount Vernon with Martha, leading the army, giving the power back, becoming the first president, and coming home again.',$('#homeSpeak')));

function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#d4a44a','#8c2430','#2d6a4f','#fff','#f4ead3','#3a5468'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits</h2><ul>${(window.CREDITS||[]).map(c=>`<li><b>${c.title.replace(/\.(jpe?g|png|tiff?)$/i,'')}</b> \u2014 ${c.artist||'Unknown'}. ${c.license}${c.licurl?` (license)`:''}. Source${c.note?'. '+c.note:''}</li>`).join('')}<li>The cherry-tree tale is an old story first written down by Parson Weems. It is told here as a story people have long shared, not as a known fact. The map path, pins, raft and other drawings are made by this app. Sounds are made in the browser. Read-aloud uses your device's voice. Fonts: Fraunces and Nunito (SIL Open Font License).</li></ul></div>`,'wide'));

document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
function guardLink(el){if(!el)return;el.addEventListener('click',e=>{if(Date.now()-lastGo<700){e.preventDefault();return}SFX.tap()})}
guardLink($('#sisDel'));guardLink($('#sisVF'));
