'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const isPhone=()=>innerWidth<720;

// tap helper: fires on pointerup if the finger didn't travel (so scrolling strips still scroll)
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

/* ---------- tactile Web Audio sound effects ---------- */
let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const SILENT_WAV='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const AUDIO=typeof Audio!=='undefined'?new Audio():null;
if(AUDIO){AUDIO.preload='auto';AUDIO.playsInline=true}
let audioPlaying=false;
function unlockAudio(){
  if(AUDIO&&!unlockAudio.el&&!audioPlaying){unlockAudio.el=true;try{AUDIO.muted=true;AUDIO.src=SILENT_WAV;const p=AUDIO.play();if(p&&p.then)p.then(()=>{if(!audioPlaying){AUDIO.pause();AUDIO.currentTime=0}AUDIO.muted=false}).catch(()=>{AUDIO.muted=false})}catch(e){AUDIO.muted=false}}
  if(window.SHRSpeech)SHRSpeech.unlockPlayback();
  const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}
}
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
function harp({t=0,f=523,dur=1.35,vol=.14}={}){
  tone({t,f,dur,type:'triangle',vol,a:.004});
  tone({t,f:f*2,dur:dur*.55,type:'sine',vol:vol*.42,a:.003});
  tone({t,f:f*3,dur:dur*.24,type:'sine',vol:vol*.14,a:.002});
}
const SFX={
  tap(){tone({f:520,f2:740,dur:.07,type:'triangle',vol:.1});noise({dur:.05,type:'bandpass',f:1900,q:1.6,vol:.06,a:.004})},
  page(){noise({dur:.22,type:'bandpass',f:1100,f2:2400,q:1.1,vol:.11,a:.03});tone({t:.02,f:440,f2:587,dur:.09,type:'sine',vol:.05})},
  chime(){[587.3,739.9,880,1174.7].forEach((f,i)=>harp({t:i*.07,f,dur:1.3,vol:.11}))},
  good(){[523.3,659.3,784,1046.5,1318.5].forEach((f,i)=>harp({t:i*.075,f,dur:1.4,vol:.12}))},
  soft(){tone({f:290,f2:220,dur:.24,type:'triangle',vol:.09});tone({t:.08,f:210,f2:180,dur:.2,type:'sine',vol:.06})},
  unroll(){
    noise({dur:.88,type:'bandpass',f:520,f2:1950,q:.85,vol:.17,a:.12});
    noise({t:.24,dur:.56,type:'bandpass',f:1500,f2:900,q:1.2,vol:.09,a:.08});
    tone({t:.06,f:180,f2:130,dur:.22,type:'triangle',vol:.06,a:.02});
  },
  seal(){
    tone({f:140,f2:68,dur:.24,type:'sine',vol:.22,a:.005});
    noise({dur:.12,type:'lowpass',f:900,q:.9,vol:.14,a:.004});
    [392,523.3,659.3,784,1046.5,1318.5,1568].forEach((f,i)=>harp({t:.09+i*.095,f,dur:2.0,vol:.11}));
  },
  glow(){[523.3,659.3,784,987.8,1318.5].forEach((f,i)=>harp({t:i*.1,f,dur:1.8,vol:.1}))},
  joy(){SFX.glow();setTimeout(()=>[1046.5,1318.5,1568,2093].forEach((f,i)=>harp({t:i*.11,f,dur:1.7,vol:.09})),520)}
};

/* ---------- read aloud (72 normalized ElevenLabs James clips + device fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}

const AUDIO_EXACT={
  "Welcome to Prophets Who Saw His Birth! Long before the first Christmas, prophets in the Bible and the Book of Mormon saw that Jesus would be born. Tap a picture to begin. Unroll the prophecy scroll. Connect the clue to Christmas night. Old World and New World together. And the night every promise came true.":"01_home",
  "Unroll the prophecy scroll. Tap each prophet to hear the clue he saw about the birth of Jesus, and see how many years before Bethlehem he lived. Swipe the scroll to see all eight prophets.":"02_scroll_help",
  "You met all eight prophets! The golden seal on the night every promise came true is ready to open.":"03_scroll_done",
  "This is Bethlehem, where Jesus was born. 1 more prophet to meet on the scroll.":"04_scroll_beth_1",
  "This is Bethlehem, where Jesus was born. 2 more prophets to meet on the scroll.":"05_scroll_beth_2",
  "This is Bethlehem, where Jesus was born. 3 more prophets to meet on the scroll.":"06_scroll_beth_3",
  "This is Bethlehem, where Jesus was born. 4 more prophets to meet on the scroll.":"07_scroll_beth_4",
  "This is Bethlehem, where Jesus was born. 5 more prophets to meet on the scroll.":"08_scroll_beth_5",
  "This is Bethlehem, where Jesus was born. 6 more prophets to meet on the scroll.":"09_scroll_beth_6",
  "This is Bethlehem, where Jesus was born. 7 more prophets to meet on the scroll.":"10_scroll_beth_7",
  "This is Bethlehem, where Jesus was born. 8 more prophets to meet on the scroll.":"11_scroll_beth_8",
  "Isaiah lived in Jerusalem about seven hundred forty years before Jesus was born. Isaiah saw that a virgin would bring forth a son, and His name would be called Immanuel, which means God with us. Isaiah said He would be called Wonderful, Counsellor, and The Prince of Peace.":"12_prophet_isaiah",
  "Micah lived about seven hundred years before Jesus was born. He saw that out of little Bethlehem, a small town, would come the ruler of Israel. That ruler was Jesus.":"13_prophet_micah",
  "Lehi was a prophet in Jerusalem. The Lord told him to take his family into the wilderness, and they sailed across the sea to a promised land. Lehi saw that six hundred years after he left Jerusalem, a Messiah would come, a Savior of the world. That Savior is Jesus Christ.":"14_prophet_lehi",
  "Nephi was Lehi's son. In a vision, an angel showed Nephi a beautiful virgin in the city of Nazareth. Her name was Mary. Then Nephi saw her holding a child in her arms. The angel said, behold the Lamb of God, the Son of the Eternal Father.":"15_prophet_nephi",
  "Abinadi was a brave prophet. He testified that God Himself would come down among the children of men and redeem His people. God's Son, Jesus Christ, came down to earth as a baby.":"16_prophet_abinadi",
  "King Benjamin was a good king and a prophet. An angel told him the good news. He taught that the Savior would be called Jesus Christ, the Son of God, and His mother would be called Mary.":"17_prophet_benjamin",
  "Alma was a prophet and the leader of the church in the new land. He taught that the Son of God would be born of Mary, at Jerusalem, the land of their forefathers. Bethlehem is very close to Jerusalem.":"18_prophet_alma",
  "Samuel was a Lamanite prophet. He stood on the city wall and told the people that in five years the Son of God would come. He said there would be great lights in heaven, and one day, one night, and one day with no darkness, as if it were day. And a new star would appear.":"19_prophet_samuel",
  "Connect the clue to Christmas night. Read the clue, then tap the prophet who saw it. Next, tap what happened on the night Jesus was born. There are eight clues to match!":"20_match_help",
  "Who saw it?":"21_match_who_saw_it",
  "What happened on Christmas night?":"22_match_what_happened",
  "Yes! You found the prophet who saw it.":"23_match_right1",
  "Not quite. Listen to the clue again, and try another prophet.":"24_match_wrong1",
  "That's right! The clue came true on Christmas night.":"25_match_right2",
  "Not quite. Try another picture of Christmas night.":"26_match_wrong2",
  "You matched every clue! All the prophets saw the same Savior, and every promise came true.":"27_match_done",
  "Clue: A virgin shall bring forth a son, and His name shall be called Immanuel. He shall be called Wonderful, Counsellor, and The Prince of Peace.":"28_match_clue_isaiah",
  "Isaiah saw it. Now, what happened on Christmas night?":"29_match_saw_isaiah",
  "The angel told Mary she would have a son named Jesus. He is Immanuel, God with us, and the Prince of Peace.":"30_match_fulfill_isaiah",
  "Clue: Out of little Bethlehem would come the ruler of Israel.":"31_match_clue_micah",
  "Micah saw it. Now, what happened on Christmas night?":"32_match_saw_micah",
  "Mary and Joseph went to Bethlehem, and there Jesus was born.":"33_match_fulfill_micah",
  "Clue: Six hundred years from the time Lehi left Jerusalem, the Messiah would come.":"34_match_clue_lehi",
  "Lehi saw it. Now, what happened on Christmas night?":"35_match_saw_lehi",
  "About six hundred years after Lehi left Jerusalem, Jesus was born, just as Lehi said.":"36_match_fulfill_lehi",
  "Clue: In a vision, Nephi saw a beautiful virgin in Nazareth, and then a mother holding a child, the Lamb of God.":"37_match_clue_nephi",
  "Nephi saw it. Now, what happened on Christmas night?":"38_match_saw_nephi",
  "Mary, who lived in Nazareth, gave birth to Jesus, the Lamb of God.":"39_match_fulfill_nephi",
  "Clue: God Himself would come down among the children of men and redeem His people.":"40_match_clue_abinadi",
  "Abinadi saw it. Now, what happened on Christmas night?":"41_match_saw_abinadi",
  "God's Son came down to earth. Jesus was born as a little baby.":"42_match_fulfill_abinadi",
  "Clue: He shall be called Jesus Christ, and His mother shall be called Mary.":"43_match_clue_benjamin",
  "King Benjamin saw it. Now, what happened on Christmas night?":"44_match_saw_benjamin",
  "The baby was named Jesus Christ, and His mother was Mary.":"45_match_fulfill_benjamin",
  "Clue: He shall be born of Mary, at Jerusalem, which is the land of our forefathers.":"46_match_clue_alma",
  "Alma saw it. Now, what happened on Christmas night?":"47_match_saw_alma",
  "Jesus was born of Mary in Bethlehem, near Jerusalem, the land of their forefathers.":"48_match_fulfill_alma",
  "Clue: In five years the Son of God would come. There would be a day, a night, and a day with no darkness, and a new star.":"49_match_clue_samuel",
  "Samuel the Lamanite saw it. Now, what happened on Christmas night?":"50_match_saw_samuel",
  "Five years later, when Jesus was born, the night in the New World stayed light, and a new star appeared.":"51_match_fulfill_samuel",
  "Look at the two sides. Isaiah and Micah lived in the Old World, in the land of Jerusalem. Lehi and his family traveled across the sea to the New World, and their prophets wrote in the Book of Mormon. Tap a prophet on either side to hear his witness. Both sides testified of the same Savior, Jesus Christ.":"52_worlds_help",
  "Did you notice? Prophets on both sides of the ocean saw the same Savior, Jesus Christ. The Book of Mormon is another testament of Jesus Christ.":"53_worlds_same",
  "The night every promise came true. Tap the golden seal to open it.":"54_night_help",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 0 of eight.":"55_night_locked_0",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 1 of eight.":"56_night_locked_1",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 2 of eight.":"57_night_locked_2",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 3 of eight.":"58_night_locked_3",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 4 of eight.":"59_night_locked_4",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 5 of eight.":"60_night_locked_5",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 6 of eight.":"61_night_locked_6",
  "The golden seal is still closed. Meet all eight prophets on the scroll first. You have met 7 of eight.":"62_night_locked_7",
  "The seal is opening! Look, the night every promise came true.":"63_night_open",
  "Jesus was born in Bethlehem, just as the prophets said. The angels sang, the shepherds came, a new star shone, and a night in the New World stayed light. Every promise came true, because God always keeps His promises. Merry Christmas!":"64_night_close",
  "Isaiah said: A virgin shall bring forth a son, and His name shall be called Immanuel. He shall be called Wonderful, Counsellor, and The Prince of Peace. It came true! The angel told Mary she would have a son named Jesus. He is Immanuel, God with us, and the Prince of Peace.":"65_night_isaiah",
  "Micah said: Out of little Bethlehem would come the ruler of Israel. It came true! Mary and Joseph went to Bethlehem, and there Jesus was born.":"66_night_micah",
  "Lehi said: Six hundred years from the time Lehi left Jerusalem, the Messiah would come. It came true! About six hundred years after Lehi left Jerusalem, Jesus was born, just as Lehi said.":"67_night_lehi",
  "Nephi said: In a vision, Nephi saw a beautiful virgin in Nazareth, and then a mother holding a child, the Lamb of God. It came true! Mary, who lived in Nazareth, gave birth to Jesus, the Lamb of God.":"68_night_nephi",
  "Abinadi said: God Himself would come down among the children of men and redeem His people. It came true! God's Son came down to earth. Jesus was born as a little baby.":"69_night_abinadi",
  "King Benjamin said: He shall be called Jesus Christ, and His mother shall be called Mary. It came true! The baby was named Jesus Christ, and His mother was Mary.":"70_night_benjamin",
  "Alma said: He shall be born of Mary, at Jerusalem, which is the land of our forefathers. It came true! Jesus was born of Mary in Bethlehem, near Jerusalem, the land of their forefathers.":"71_night_alma",
  "Samuel the Lamanite said: In five years the Son of God would come. There would be a day, a night, and a day with no darkness, and a new star. It came true! Five years later, when Jesus was born, the night in the New World stayed light, and a new star appeared.":"72_night_samuel"
};

function resolveAudioClips(text){
  const raw=typeof text==='function'?text():text;
  const t=(typeof raw==='string'?raw:String(raw||'')).replace(/\s+/g,' ').trim();
  if(!t)return null;
  if(AUDIO_EXACT[t])return [AUDIO_EXACT[t]];
  for(let i=t.indexOf(' ');i!==-1;i=t.indexOf(' ',i+1)){
    const a=AUDIO_EXACT[t.slice(0,i)],b=AUDIO_EXACT[t.slice(i+1)];
    if(a&&b)return [a,b];
  }
  return null;
}
function resolveAudioClip(text){const c=resolveAudioClips(text);return c?c[0]:null}
let speakBtn=null,speakText='',speakSeqId=0;
function stopSpeak(){
  speakSeqId++;
  if(AUDIO){AUDIO.onended=null;AUDIO.onerror=null;try{AUDIO.pause();AUDIO.currentTime=0}catch(e){}}
  audioPlaying=false;
  if(window.SHRSpeech)SHRSpeech.stop();else if('speechSynthesis' in window)speechSynthesis.cancel();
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
  const clean=String(text).replace(/\s+/g,' ').trim();
  const wasSpeaking=audioPlaying||(window.SHRSpeech&&SHRSpeech.isSpeaking());
  if(btn&&btn===speakBtn&&clean===speakText&&wasSpeaking){stopSpeak();return}
  stopSpeak();
  speakText=clean;
  text=clean;
  let clips=AUDIO?resolveAudioClips(clean):null;
  if((!clips||!clips.length)&&(window.SHR_CLIPS||{})[clean]) clips=[window.SHR_CLIPS[clean]];
  if(!clips||!clips.length){
    if(window.SHRSpeech&&SHRSpeech.supported){
      if(btn){btn.classList.add('speaking');speakBtn=btn}
      SHRSpeech.speak(clean,{onend:function(){if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}});
    }
    return;
  }
  const myId=++speakSeqId;
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const finish=()=>{if(myId!==speakSeqId)return;audioPlaying=false;if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const list=(clips||[]).map(c=>String(c).indexOf('audio/')===0?c:('audio/'+c+'.mp3'));
  let idx=0;
  const playNext=()=>{
    if(myId!==speakSeqId)return;
    if(idx>=list.length){finish();return}
    audioPlaying=true;
    const src=list[idx++];
    if(window.SHRSpeech&&SHRSpeech.play){
      SHRSpeech.play(src,{text:text,onend:playNext,onerror:finish});
    }else finish();
  };
  playNext();
}
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}

/* ---------- progress (remembered on this device) ---------- */
const STORE='prophetsBirth.v1';
let PROG={seen:[],matched:false};
try{const s=JSON.parse(localStorage.getItem(STORE)||'null');if(s&&Array.isArray(s.seen))PROG=s}catch(e){}
function saveProg(){try{localStorage.setItem(STORE,JSON.stringify(PROG))}catch(e){}}
function markSeen(id){if(!PROG.seen.includes(id)){PROG.seen.push(id);saveProg()}updateNightTile()}
function nightUnlocked(){return PROG.seen.length>=PROPHETS.length}
function updateNightTile(){
  const n=PROG.seen.length,u=nightUnlocked();
  $('#nightTile').classList.toggle('locked',!u);
  $('#nightLock').style.display=u?'none':'';
  $('#nightTileSub').textContent=u?'open the golden seal':(n?`${n} of 8 prophets met`:'meet the prophets first');
}

/* ---------- views ---------- */
const VIEWS={home:{t:'Prophets Who Saw His Birth',ico:'i-star',help:LINES.home}};
let CUR='home';document.body.dataset.view='home';
function registerView(id,cfg){VIEWS[id]=cfg}
let lastGo=0;
function go(id){
  if(!VIEWS[id])return;
  lastGo=Date.now();stopSpeak();closeModal(true);
  if(VIEWS[CUR]&&VIEWS[CUR].leave)VIEWS[CUR].leave();
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));
  CUR=id;document.body.dataset.view=id;
  $('#tbTitle').textContent=VIEWS[id].t;
  $('#tbIco use').setAttribute('href','#'+VIEWS[id].ico);
  $('#tbExtra').innerHTML='';
  if(VIEWS[id].enter)VIEWS[id].enter();
  if(id!=='home'&&VIEWS[id].help&&!VIEWS[id].heard){
    VIEWS[id].heard=true;
    setTimeout(()=>{if(CUR===id&&!$('#modal').classList.contains('open'))speak(VIEWS[id].help,$('#helpBtn'))},450);
  }
}
onTap($('#homeBtn'),()=>{SFX.page();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#homeSpeak'),()=>speak(LINES.home,$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.page();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#fff3bf','#e8b84a','#fff','#f2994a','#b3263a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------- drifting golden stardust & starlight canvas ---------- */
(function initSkyParticles(){
  const cv=$('#skyCanvas');
  if(!cv||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const ctx=cv.getContext('2d');if(!ctx)return;
  let W=0,H=0,DPR=1,motes=[];
  function resize(){
    DPR=Math.min(window.devicePixelRatio||1,2);
    W=window.innerWidth;H=window.innerHeight;
    cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
    const count=Math.min(64,Math.max(26,Math.floor(W*H/24000)));
    motes=Array.from({length:count},()=>({
      x:Math.random()*W,y:Math.random()*H,
      r:rnd(.7,2.1),vy:rnd(-.18,-.04),vx:rnd(-.09,.09),
      p:Math.random()*Math.PI*2,sp:rnd(.008,.024),
      gold:Math.random()<.65
    }));
  }
  resize();
  window.addEventListener('resize',resize);
  function frame(){
    ctx.clearRect(0,0,W,H);
    for(const m of motes){
      m.x+=m.vx;m.y+=m.vy;m.p+=m.sp;
      if(m.y<-8){m.y=H+8;m.x=Math.random()*W}
      if(m.x<-8)m.x=W+8;if(m.x>W+8)m.x=-8;
      const a=.22+.55*(.5+.5*Math.sin(m.p));
      ctx.beginPath();
      ctx.arc(m.x,m.y,m.r,0,Math.PI*2);
      ctx.fillStyle=m.gold?`rgba(252,226,140,${a.toFixed(2)})`:`rgba(255,250,236,${(a*.85).toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

updateNightTile();
