'use strict';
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
// stop iOS pinch/double-tap zoom and rubber-banding
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
// keep Safari's edge swipe (back / forward) from leaving the app by accident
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
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 soft(){[523,659,784].forEach((f,i)=>tone({t:i*.05,f,dur:.9,type:'sine',vol:.1,a:.04}))},
 lamp(n=0){const base=[523,587,659,784,880,988][n%6];[base,base*1.5,base*2].forEach((f,i)=>tone({t:i*.06,f,dur:1.4,type:'sine',vol:.12,a:.03}))},
 match(){[659,784,988,1319].forEach((f,i)=>tone({t:i*.09,f,dur:.6,type:'sine',vol:.14}))},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.14});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.12})},
 finish(){[523,659,784,1047,1319,1568].forEach((f,i)=>{tone({t:i*.14,f,dur:1.1,type:'sine',vol:.13,a:.02});tone({t:i*.14,f:f*2,dur:.5,vol:.03})})}
};

/* ---------- read aloud (recorded clips when present + device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Clip-ready: map each exact narration line to an mp3 file name (without .mp3) inside audio/.
// Empty for now, so every line uses the device voice. Add entries later to play recorded clips.
const AUDIO_EXACT={
  "Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk.":"01_home_help",
  "Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk. Inside the manger, hidden symbols. At the Jerusalem temple, Simeon and Anna. Manger to temple connector. And light the temple courtyard.":"02_home_speak",
  "This is Bethlehem, the night Jesus was born. Tap the glowing numbered circles to find six hidden symbols, and hear what each one teaches us about Him.":"03_manger_help",
  "Look at the little town of Bethlehem. Bethlehem means House of Bread. Jesus said, I am the bread of life. Every week, when we take the sacrament, we remember Him with bread.":"04_manger_town",
  "This is the manger. A manger is a feeding trough, where animals eat their food. Baby Jesus was laid in a manger. The One who feeds and nourishes our souls came in the humblest place.":"05_manger_manger",
  "See the swaddling cloths. Mary wrapped baby Jesus snugly in soft linen cloths, with tender love and care. That was the sign the shepherds were told to look for. Later, His body was wrapped in clean linen. Jesus knows how to care for us, tenderly.":"06_manger_swaddle",
  "Here are the shepherds and their lambs. Shepherds near Bethlehem watched over lambs that were raised to be offered at the temple. Angels invited these shepherds to be the first to see the newborn Savior, Jesus, the Lamb of God.":"07_manger_lambs",
  "Look up at the bright star. A new star shone over Bethlehem on the night Jesus was born. Jesus said, I am the light of the world. His light shines in darkness, and the darkness cannot put it out.":"08_manger_star",
  "These jars hold frankincense and myrrh. Later, Wise Men brought gifts of gold, frankincense, and myrrh. Frankincense was burned as incense in the temple, like prayers rising to God. Myrrh was used in holy anointing oil, and it points us to the Atonement of Jesus Christ.":"09_manger_gifts",
  "You found all six hidden symbols! The town, the manger, the cloths, the lambs, the star, and the gifts all point to Jesus Christ. He is the Bread of Life, the Lamb of God, and the Light of the World.":"10_manger_done",
  "Forty days after Jesus was born, Mary and Joseph brought Him to the temple in Jerusalem, with a humble offering of two turtledoves. Tap Simeon, who waited faithfully and held baby Jesus, and tap Anna, who shared the good news with everyone.":"11_temple_help",
  "Mary and Joseph brought baby Jesus to the temple in Jerusalem, to present Him to the Lord.":"12_temple_family",
  "Here are two turtledoves in a little basket. The law asked for an offering, and Mary and Joseph brought a pair of turtledoves, or two young pigeons. It was the humble offering of a family who could not bring a lamb.":"13_temple_doves",
  "This is Simeon. Simeon was a good man, and the Holy Ghost was upon him. The Spirit promised him that he would not die before he had seen the Lord’s Christ. He waited faithfully. Then the Spirit led him into the temple. He took baby Jesus in his arms and blessed God, saying that his eyes had seen the salvation of the Lord, a light to lighten the Gentiles, and the glory of thy people Israel.":"14_temple_simeon",
  "This is Anna. Anna was a prophetess who served God in the temple with fastings and prayers, night and day. She came in at that very moment and gave thanks to the Lord. Then she shared the good news, speaking of Jesus to everyone who was looking for redemption in Jerusalem.":"15_temple_anna",
  "Simeon and Anna both recognized the baby Jesus as the promised Savior, right there in the temple, the House of the Lord.":"16_temple_done",
  "Let’s connect the manger to the temple. Tap a symbol from the story of Jesus’ birth on the left. Then tap how we remember Him today on the right.":"17_connect_help",
  "Bethlehem means House of Bread. Today we remember Jesus, the Bread of Life, when we take the sacrament each week.":"18_connect_bread",
  "The lambs near Bethlehem were cared for by shepherds, and some were raised for temple offerings. Jesus is the Lamb of God, who gave Himself for us.":"19_connect_lamb",
  "Simeon and Anna rejoiced when they saw baby Jesus in the temple. Today our temples are Houses of the Lord, where we can feel close to Him and make sacred covenants.":"20_connect_temple",
  "The star led people to the newborn Jesus. Today we follow Jesus, the Light of the World, and His light helps us find the way.":"21_connect_star",
  "Baby Jesus was laid in a manger, a humble feeding trough. Today we remember that Jesus feeds our souls and cares for us, the way a good shepherd cares for his flock.":"22_connect_manger",
  "Frankincense was burned as incense in the temple, and the smoke rose up. Today our prayers can rise to Heavenly Father, in the name of Jesus Christ.":"23_connect_incense",
  "Those two don’t go together yet. Try again!":"24_connect_wrong",
  "You connected them all! The manger and the temple both teach us about Jesus Christ, and we remember Him every week and in His holy temples.":"25_connect_done",
  "The temple courtyard is waiting for light. Tap each golden oil lamp to light it, and listen. Each lamp tells how the baby born in Bethlehem is the Lord of the Temple, who loves you and knows you.":"26_lamps_help",
  "The baby born in Bethlehem is Jesus Christ, the Son of God.":"27_lamp_1",
  "He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.":"28_lamp_2",
  "Jesus knows your name, and He knows your heart.":"29_lamp_3",
  "He is the Light of the World. His light can shine in our home.":"30_lamp_4",
  "He is the Bread of Life. He nourishes our souls.":"31_lamp_5",
  "He is the Lamb of God. Because of Him, we can live with Heavenly Father again.":"32_lamp_6",
  "All six lamps are shining. The baby in the manger is the Lord of the Temple. He loves you, and He knows you. Merry Christmas!":"33_lamps_done"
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
  const clips=AUDIO?resolveAudioClips(text):null;
  if(!clips){speakDevice(text,btn,opts);return}
  const myId=++speakSeqId;
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const finish=()=>{if(myId!==speakSeqId)return;audioPlaying=false;if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const fallback=()=>{if(myId!==speakSeqId)return;audioPlaying=false;speakDevice(text,btn,opts)};
  let idx=0;
  const playNext=()=>{
    if(myId!==speakSeqId)return;
    audioPlaying=true;
    AUDIO.muted=false;
    AUDIO.onended=()=>{if(myId!==speakSeqId)return;idx++;if(idx<clips.length)playNext();else finish()};
    AUDIO.onerror=fallback;
    AUDIO.src='audio/'+clips[idx]+'.mp3';
    const p=AUDIO.play();
    if(p&&p.catch)p.catch(fallback);
  };
  playNext();
}
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}

/* ---------- views ---------- */
const VIEWS={home:{t:'Symbols of the Temple & the Manger',ico:'i-star',help:'Welcome! On the night Jesus was born in Bethlehem, and when Mary and Joseph brought Him to the temple in Jerusalem, there were quiet symbols that teach us about Him. Tap a picture to begin. Tap the speaker any time to hear me talk.'}};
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
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' Inside the manger, hidden symbols. At the Jerusalem temple, Simeon and Anna. Manger to temple connector. And light the temple courtyard.',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / sparkles ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function sparkles(n=40){const box=$('#sparkles');const cols=['#f6d98a','#fff6dc','#e2b24c','#fff','#f3cf72'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.6)+'s';s.style.animationDuration=rnd(1.8,3)+'s';s.style.setProperty('--dx',rnd(-70,70)+'px');box.appendChild(s);setTimeout(()=>s.remove(),4000)}}

/* ---------- about ---------- */
onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>About this activity</h2><p>Symbols of the Temple &amp; the Manger is a Christ-centered Christmas activity for the Stewart family. It looks at the night Jesus was born in Bethlehem (Luke 2:1–20) and the day Mary and Joseph brought Him to the temple in Jerusalem (Luke 2:22–38), and connects those symbols to the sacrament and to temples today.</p><p>Scripture references are from the King James Bible. All pictures, including the Bethlehem stable, the Jerusalem temple courtyard, the people, lambs, doves and oil lamps, are drawn by this app. Sounds are gentle chimes made in the browser. Read-aloud uses your device's voice. Fonts: Fraunces and Nunito (SIL Open Font License).</p></div>`,'wide'));

// ignore ghost clicks that land right after a screen change or a closing box
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

/* ---------- home artwork ---------- */
function drawHome(){
  const svg=$('#heroSvg');
  svg.innerHTML=ART.defs+`<rect width="1600" height="1000" fill="url(#gNight)"/>`+ART.stars(160,7,1600,640)+
   ART.bethStar(1180,170,1.25)+
   `<path d="M0 560C250 470 480 520 760 470C1040 420 1300 500 1600 440V1000H0Z" fill="url(#gHillFar)"/>
    <path d="M0 680C300 600 600 660 900 610C1200 560 1400 640 1600 600V1000H0Z" fill="url(#gHill)"/>
    <path d="M0 800C400 760 900 790 1600 750V1000H0Z" fill="#2c3324"/>`+
   `<g transform="translate(250 470)">`+templeFront(0,0,.62)+`</g>`+
   `<g transform="translate(560 520) scale(.8)">`+stableShape()+`</g>`;
  $('#tileManger').innerHTML=`<svg viewBox="260 300 1100 700" preserveAspectRatio="xMidYMid slice">${mangerScene(false)}</svg>`;
  $('#tileTemple').innerHTML=`<svg viewBox="200 200 1200 800" preserveAspectRatio="xMidYMid slice">${templeScene()}</svg>`;
  $('#tileConnect').innerHTML=`<svg viewBox="0 0 600 760" preserveAspectRatio="xMidYMid slice"><rect width="600" height="760" fill="#f4ead6"/>
    <g transform="translate(40 60)"><rect width="230" height="200" rx="26" fill="#1b2a55"/>${ART.bethStar(115,100,.62)}</g>
    <g transform="translate(330 60)">${ART.trough(10,40,1.2)}</g>
    <g transform="translate(40 300)">${ART.lamb(90,150,2.6)}</g>
    <g transform="translate(330 300) scale(1.5)">${ART.oilLamp(75,150,1,true)}</g>
    <path d="M270 160C300 160 300 400 330 400M270 400C300 400 300 160 330 160" stroke="#c9962f" stroke-width="8" fill="none" stroke-dasharray="16 12"/>
    <g transform="translate(40 540)"><rect width="520" height="180" rx="26" fill="#e7d6b0"/>${ART.dove(180,120,3)}${ART.dove(340,120,3,true)}</g></svg>`;
  $('#tileLamps').innerHTML=`<svg viewBox="150 150 1300 850" preserveAspectRatio="xMidYMid slice">${lampsScene([1,1,0,1,0,0])}</svg>`;
}
