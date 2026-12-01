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
  oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.18})},
  oar(){noise({dur:.28,f:1800,f2:500,vol:.32,a:.02});noise({t:.08,dur:.22,type:'bandpass',f:700,q:1.2,vol:.18});tone({t:.05,f:rnd(180,260),f2:rnd(90,140),dur:.18,vol:.06})},
  splash(){noise({dur:.45,f:2200,f2:400,vol:.35,a:.005});for(let i=0;i<4;i++)tone({t:.06+i*.05,f:rnd(500,1100),f2:rnd(900,1600),dur:.06,vol:.05})},
  drip(){tone({f:rnd(700,1100),f2:rnd(1200,1800),dur:.08,vol:.07})},
  water(){noise({dur:1.4,type:'bandpass',f:500,f2:300,q:.8,vol:.12,a:.4});noise({t:.3,dur:1,type:'bandpass',f:900,f2:400,q:1.2,vol:.08,a:.3})},
  dock(){tone({f:392,dur:.35,type:'triangle',vol:.18});tone({t:.12,f:523,dur:.5,type:'triangle',vol:.16});tone({t:.12,f:784,dur:.4,vol:.06})},
  pigeon(){tone({f:rnd(900,1300),f2:rnd(500,800),dur:.14,type:'triangle',vol:.07});tone({t:.1,f:rnd(800,1200),f2:rnd(400,700),dur:.12,type:'triangle',vol:.05});noise({dur:.2,type:'bandpass',f:1800,q:2,vol:.08,a:.01})},
  wing(){noise({dur:.18,type:'bandpass',f:2000,f2:800,q:1,vol:.2,a:.005})},
  furnace(){noise({dur:1.2,type:'lowpass',f:400,f2:200,vol:.28,a:.2});noise({t:.1,dur:1,type:'bandpass',f:800,q:.6,vol:.12,a:.2});tone({dur:1.1,f:90,f2:70,type:'sawtooth',vol:.04,a:.2})},
  blow(){noise({dur:.8,type:'bandpass',f:900,f2:1400,q:.7,vol:.22,a:.15});noise({t:.1,dur:.6,type:'highpass',f:2000,vol:.08,a:.1})},
  glass(){tone({f:1240,dur:.6,type:'sine',vol:.16});tone({t:.02,f:1860,dur:.4,vol:.08});tone({t:.04,f:2480,dur:.3,vol:.04})},
  paint(){noise({dur:.08,type:'bandpass',f:rnd(600,1400),q:3,vol:.2,a:.002})},
  hammer(){tone({f:180,f2:90,dur:.1,type:'square',vol:.1});noise({dur:.1,type:'bandpass',f:1600,q:2,vol:.35,a:.002})},
  rise(){noise({dur:1.6,type:'lowpass',f:600,f2:300,vol:.2,a:.4});tone({dur:1.4,f:80,f2:50,vol:.08,a:.4})}
};

/* ---------- Vivaldi ---------- */
const BGM=new Audio('assets/vivaldi-winter.mp3');
BGM.loop=true;BGM.preload='auto';BGM.volume=0;
let musicOn=false, musicFade=0;
function setMusicBtn(){$$('#musicBtn,#homeMusic').forEach(b=>{b.classList.toggle('on',musicOn);b.setAttribute('aria-label',musicOn?'Pause Vivaldi':'Play Vivaldi')})}
function fadeMusic(to,ms=700){clearInterval(musicFade);const from=BGM.volume,t0=performance.now();
  musicFade=setInterval(()=>{const t=clamp((performance.now()-t0)/ms,0,1);BGM.volume=lerp(from,to,t);if(t>=1)clearInterval(musicFade)},40)}
function playMusic(){unlockAudio();musicOn=true;const p=BGM.play();if(p&&p.catch)p.catch(()=>{});fadeMusic(.36,900);setMusicBtn()}
function pauseMusic(){musicOn=false;fadeMusic(0,500);setTimeout(()=>{if(!musicOn)BGM.pause()},520);setMusicBtn()}
function toggleMusic(){if(musicOn)pauseMusic();else playMusic()}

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
  if(it&&VOICE_IT){u.voice=VOICE_IT;u.lang=VOICE_IT.lang||'it-IT'}
  else if(it){u.lang='it-IT'}
  else if(VOICE){u.voice=VOICE}
  u.rate=opts.rate||(it?.85:.9);u.pitch=opts.pitch||(it?1:1.05);
  if(btn){btn.classList.add('speaking');speakBtn=btn;u.onend=u.onerror=()=>{btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}}
  speechSynthesis.speak(u)}
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}
function bindSpeak(el,text,opts){const b=el&&(el.matches&&el.matches('.mini-speak,.big-speak')?el:el.querySelector&&el.querySelector('.mini-speak,.big-speak'));if(!b)return;onTap(b,()=>speak(typeof text==='function'?text():text,b,opts||{}))}

/* ---------- views ---------- */
const VIEWS={home:{t:'Venice by Gondola!',ico:'i-boat',help:'Ciao! Welcome to Venice, a city built on water. We will ride a gondola through the canals, visit St. Mark\'s Square, the Doge\'s Palace, the glassblowers of Murano, and the colorful houses of Burano. Tap a picture to start. Tap the speaker any time to hear me talk. You can also play Vivaldi\'s Winter while you explore.'}};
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
onTap($('#musicBtn'),()=>{SFX.tap();toggleMusic()});
onTap($('#homeMusic'),()=>{SFX.tap();toggleMusic()});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' Ride the canals. St. Mark\'s Square. The Doge\'s Palace and the Bridge of Sighs. Murano glass. Colorful Burano. And how Venice is built on water. Ciao, grazie, gondola!',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));
$$('#homeWords .word').forEach(b=>onTap(b,()=>{unlockAudio();SFX.tap();
  speak(b.dataset.it,b,{lang:'it-IT'});
  const en=b.dataset.en;
  setTimeout(()=>{if(CUR==='home')speak(en,b)},1100);
}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#eb5757','#2d9cdb','#27ae60','#fff','#f2994a','#9b59b6'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

function openPhoto(img,title,words){
  const card=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <div class="ph-img" style="background-image:url(${img})"></div>
    <div class="ph-body">${speakBtnHTML('mini-speak big')}<div><h2>${title}</h2><p>${words}</p></div></div>`,'photo');
  bindSpeak(card,title+'. '+words);
  setTimeout(()=>speak(title+'. '+words,card.querySelector('.mini-speak')),200);
}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits</h2><ul>${(window.CREDITS||[]).map(c=>`<li><b>${c.title.replace(/\.(jpe?g|png|tiff?|ogg|mp3)$/i,'')}</b> \u2014 ${c.artist||'Unknown'}. ${c.license}${c.licurl?` (<a href="${c.licurl}" target="_blank" rel="noopener">license</a>)`:''}. <a href="${c.page}" target="_blank" rel="noopener">Source</a>${c.note?'. '+c.note:''}</li>`).join('')}<li>Paintings by Canaletto (Giovanni Antonio Canal) and Francesco Guardi are in the public domain. The city map is Lodovico Ughi’s 1729 plan of Venice (National Gallery of Art, CC0); Murano and Burano are drawn to the north of that sheet. Music: Antonio Vivaldi, Winter (first movement) from The Four Seasons, 1725, public domain; recording by the Modena Chamber Orchestra via Wikimedia Commons / Musopen (Public Domain Mark). The gondola, oar, glass workshop, Burano house painter, and wooden-pile cutaway are drawn by this app. Sounds are made in the browser. Read-aloud uses your device’s voice. Fonts: Fraunces and Nunito (SIL Open Font License). Gondolas are boats, too — see <a href="../ships/">Ships Ahoy!</a></li></ul></div>`,'wide'));

document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});
