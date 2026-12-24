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
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 bell(){[1047,1319,1568].forEach((f,i)=>{tone({t:i*.05,f,dur:.9,type:'sine',vol:.12})})},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.18});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.16})},
 plop(){tone({f:300,f2:900,dur:.09,vol:.3});noise({dur:.12,f:1500,vol:.12})},
 whoosh(){noise({dur:.5,type:'bandpass',f:500,f2:2000,q:1,vol:.3,a:.1})},
 step(){noise({dur:.09,type:'lowpass',f:700,vol:.35,a:.003});tone({f:140,f2:90,dur:.08,type:'triangle',vol:.08})},
 steps(n=4){for(let i=0;i<n;i++)setTimeout(()=>SFX.step(),i*260)},
 donkey(){[0,.16,.34].forEach((t,i)=>tone({t,f:i<2?420:330,f2:i<2?300:190,dur:.22,type:'sawtooth',vol:.05}))},
 cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},350)}
};

/* ---------- read aloud (recorded clips via AUDIO_EXACT when added, device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Clip-ready: map a narration line (exact text) to an audio file name in audio/, e.g. "Welcome! ...":"01_welcome"
const AUDIO_EXACT={
  "Welcome to Journey to Bethlehem! Tap a picture to begin, and tap the speaker any time to hear me talk.":"01_home_help",
  "Welcome to Journey to Bethlehem! Long ago, Mary and Joseph traveled from Nazareth to the little town of Bethlehem, where Jesus was born. Tap a picture to begin. Pack for a first-century journey. Walk the map from Nazareth to Bethlehem. Follow the road to Egypt and home again. And find out how far they walked.":"02_home_speak",
  "Mary and Joseph are getting ready to leave Nazareth. Tap each thing on the table. If it belongs in a first-century travel bundle, it will hop into the bundle. Watch out for silly things from today!":"03_pack_help",
  "Wonderful! The bundle is packed. Mary and Joseph have water, food, a warm cloak, a little lamp, and soft swaddling cloths for the baby. Now they are ready to walk to Bethlehem.":"04_pack_done",
  "A waterskin! It is a bag made from goatskin that holds water. There were no water bottles back then, so travelers carried their water like this. Into the bundle it goes!":"05_pack_waterskin",
  "Flatbread and dried figs! These foods kept well on a long walk and gave strength for many miles. A good choice for the bundle.":"06_pack_bread",
  "A wool cloak! Nights in the hill country could be cold, and a thick cloak kept travelers warm. It could even be a blanket when they stopped to rest.":"07_pack_cloak",
  "A little clay oil lamp! It burned olive oil and gave a gentle glow after dark. There were no street lights on the road to Bethlehem.":"08_pack_lamp",
  "Swaddling cloths! These are long strips of soft cloth for wrapping a newborn baby snug and warm. Luke tells us that Mary wrapped baby Jesus in swaddling clothes.":"09_pack_swaddle",
  "A flashlight? Flashlights run on batteries, and they would not be invented for almost two thousand years! Mary and Joseph used a little oil lamp instead.":"10_pack_flashlight",
  "A rolling suitcase with wheels? Suitcases like this are from our time. Long ago, travelers tied their things into bundles or carried them in bags, sometimes on a donkey.":"11_pack_suitcase",
  "Sneakers? These sporty shoes did not exist yet. People in Bible times wore simple sandals made of leather, good for dusty, rocky roads.":"12_pack_sneakers",
  "Slide along the days, or tap a stop on the map, to walk with Mary and Joseph from Nazareth to Bethlehem. Watch the miles and days add up.":"13_walk_help",
  "Nazareth, in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David.":"14_walk_day_0",
  "Day one. Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles.":"15_walk_day_1",
  "Day two. Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time.":"16_walk_day_2",
  "Day three. By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them.":"17_walk_day_3",
  "Day four. The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther.":"18_walk_day_4",
  "Day five. At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born.":"19_walk_day_5",
  "After Jesus was born, the journey was not over. Tap each stop, or press Next, to follow the Wise Men, the warning dream, the night flight to Egypt, and the way home to Nazareth.":"20_road_help",
  "The Wise Men visit. Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh.":"21_road_step_0",
  "Joseph's warning dream. King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt.":"22_road_step_1",
  "The night flight to Egypt. Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died.":"23_road_step_2",
  "Home again to Nazareth. When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth.":"24_road_step_3",
  "Jesus grows up in Nazareth. In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man.":"25_road_step_4",
  "How far is about ninety miles on foot? Tap each picture to compare, and press Walk to watch the little travelers go.":"26_far_help",
  "About ninety miles is about four or five full days of walking. Mary and Joseph walked about fifteen to twenty miles each day, and rested at night.":"27_far_days",
  "Spanish Fork is about forty-five miles from Salt Lake City. Walking from Spanish Fork to Salt Lake City and back again is about ninety miles, just about as far as Mary and Joseph walked!":"28_far_utah",
  "Ninety miles is about one hundred eighty thousand steps! Imagine how tired their feet must have been. Mary and Joseph kept walking because they trusted Heavenly Father.":"29_far_steps",
  "Today, a car could drive ninety miles in about an hour and a half. Mary and Joseph had no cars, buses, or trains. They walked, or perhaps rode a donkey, for many days.":"30_far_today",
  "Mary and Joseph made this long journey because they were obedient and trusted God. Because of their faith, Jesus was born in Bethlehem, just as the prophets had said.":"31_far_faith"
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

/* ---------- narration lines (every spoken line lives here) ---------- */
const LINES={
 home:'Welcome to Journey to Bethlehem! Long ago, Mary and Joseph traveled from Nazareth to the little town of Bethlehem, where Jesus was born. Tap a picture to begin. Pack for a first-century journey. Walk the map from Nazareth to Bethlehem. Follow the road to Egypt and home again. And find out how far they walked.',
 homeHelp:'Welcome to Journey to Bethlehem! Tap a picture to begin, and tap the speaker any time to hear me talk.',
 packHelp:'Mary and Joseph are getting ready to leave Nazareth. Tap each thing on the table. If it belongs in a first-century travel bundle, it will hop into the bundle. Watch out for silly things from today!',
 packDone:'Wonderful! The bundle is packed. Mary and Joseph have water, food, a warm cloak, a little lamp, and soft swaddling cloths for the baby. Now they are ready to walk to Bethlehem.',
 walkHelp:'Slide along the days, or tap a stop on the map, to walk with Mary and Joseph from Nazareth to Bethlehem. Watch the miles and days add up.',
 roadHelp:'After Jesus was born, the journey was not over. Tap each stop, or press Next, to follow the Wise Men, the warning dream, the night flight to Egypt, and the way home to Nazareth.',
 farHelp:'How far is about ninety miles on foot? Tap each picture to compare, and press Walk to watch the little travelers go.',
 about:'About this story. The story of Mary and Joseph traveling to Bethlehem is told in the Gospel of Luke, chapters one and two. The visit of the Wise Men, the flight into Egypt, and the return to Nazareth are told in the Gospel of Matthew, chapter two. Scripture words are from the King James Bible. The distances are approximate, because the Bible does not say which road the family took. All the maps, pictures, and sounds are drawn and made by this app. Read-aloud uses your device\'s voice. Fonts: Fraunces and Nunito.',
 pack:{
  waterskin:{ok:true,name:'Waterskin',say:'A waterskin! It is a bag made from goatskin that holds water. There were no water bottles back then, so travelers carried their water like this. Into the bundle it goes!'},
  bread:{ok:true,name:'Flatbread & Figs',say:'Flatbread and dried figs! These foods kept well on a long walk and gave strength for many miles. A good choice for the bundle.'},
  cloak:{ok:true,name:'Wool Cloak',say:'A wool cloak! Nights in the hill country could be cold, and a thick cloak kept travelers warm. It could even be a blanket when they stopped to rest.'},
  lamp:{ok:true,name:'Oil Lamp',say:'A little clay oil lamp! It burned olive oil and gave a gentle glow after dark. There were no street lights on the road to Bethlehem.'},
  swaddle:{ok:true,name:'Swaddling Cloths',say:'Swaddling cloths! These are long strips of soft cloth for wrapping a newborn baby snug and warm. Luke tells us that Mary wrapped baby Jesus in swaddling clothes.'},
  flashlight:{ok:false,name:'Flashlight',say:'A flashlight? Flashlights run on batteries, and they would not be invented for almost two thousand years! Mary and Joseph used a little oil lamp instead.'},
  suitcase:{ok:false,name:'Suitcase',say:'A rolling suitcase with wheels? Suitcases like this are from our time. Long ago, travelers tied their things into bundles or carried them in bags, sometimes on a donkey.'},
  sneakers:{ok:false,name:'Sneakers',say:'Sneakers? These sporty shoes did not exist yet. People in Bible times wore simple sandals made of leather, good for dusty, rocky roads.'}
 },
 walk:[
  {name:'Nazareth',day:0,miles:0,title:'Nazareth: Where the Journey Begins',ref:'Luke 1:26–38; Luke 2:1–5',
   text:'Nazareth was a small town in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David.',
   say:'Nazareth, in the hills of Galilee. Here the angel Gabriel came to Mary and told her she would be the mother of Jesus, the Son of God. Later, Caesar Augustus sent out a decree that everyone should be counted and taxed. So Joseph took Mary and went up from Nazareth to Bethlehem, the city of David, because Joseph was of the house and lineage of David.'},
  {name:'Hills of Galilee',day:1,miles:18,title:'Day 1: Leaving the Hills of Galilee',ref:'About 18 miles walked',
   text:'Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles.',
   say:'Day one. Mary and Joseph set out from Nazareth and walked down through the hills of Galilee. Travelers in Bible times often walked about fifteen to twenty miles in a day, along dusty paths, with their bundles.'},
  {name:'Jordan Valley',day:2,miles:36,title:'Day 2: Down into the Jordan Valley',ref:'About 36 miles walked',
   text:'Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time.',
   say:'Day two. Many travelers went around Samaria by walking down into the warm Jordan Valley, beside the Jordan River. The road was long, but Mary and Joseph kept going, one step at a time.'},
  {name:'Jericho Road',day:3,miles:54,title:'Day 3: South Along the Jordan',ref:'About 54 miles walked',
   text:'By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them.',
   say:'Day three. By the third day they were far south in the valley, near Jericho. Mary was soon to have her baby, so the long walk was tiring. Joseph cared for her, and Heavenly Father watched over them.'},
  {name:'Jerusalem on the Horizon',day:4,miles:72,title:'Day 4: Up to the Hill Country of Judea',ref:'About 72 miles walked',
   text:'The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther.',
   say:'Day four. The road climbed up out of the valley into the hill country of Judea. From the hills, travelers could see Jerusalem on the horizon, with the temple of the Lord. Bethlehem was only about six miles farther.'},
  {name:'Bethlehem',day:5,miles:90,title:'Day 5: Bethlehem, the Little Town',ref:'Luke 2:4–7',
   text:'At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born.',
   say:'Day five. At last they reached Bethlehem! But the town was crowded with travelers, and there was no room for them in the inn. Mary brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger. The Savior of the world was born.'}
 ],
 road:[
  {name:'Bethlehem',title:'The Wise Men Visit',ref:'Matthew 2:1–11',
   text:'Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh.',
   say:'The Wise Men visit. Wise men from the east saw a new star and followed it to find the newborn King. They came into the house, saw the young child with Mary his mother, and fell down and worshipped him. They gave him gifts of gold, frankincense, and myrrh.'},
  {name:'A Warning Dream',title:'Joseph\'s Warning Dream',ref:'Matthew 2:12–13',
   text:'King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt.',
   say:'Joseph\'s warning dream. King Herod wanted to hurt the young child. The Wise Men were warned in a dream not to go back to Herod, so they went home another way. Then the angel of the Lord appeared to Joseph in a dream and said to take the young child and his mother and flee into Egypt.'},
  {name:'Egypt',title:'The Night Flight to Egypt',ref:'Matthew 2:14–15',
   text:'Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died.',
   say:'The night flight to Egypt. Joseph got up in the night, took the young child and his mother, and they left for Egypt. The road was long, across the desert, but Heavenly Father kept Jesus safe. They stayed in Egypt until Herod died.'},
  {name:'Home to Nazareth',title:'Home Again to Nazareth',ref:'Matthew 2:19–23',
   text:'When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth.',
   say:'Home again to Nazareth. When Herod was dead, an angel appeared to Joseph in a dream in Egypt and told him to go back. Joseph was warned in another dream, so he took his family to Galilee, to the town of Nazareth.'},
  {name:'Growing Up',title:'Jesus Grows Up in Nazareth',ref:'Luke 2:40, 52',
   text:'In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man.',
   say:'Jesus grows up in Nazareth. In Nazareth, Jesus grew up with Mary and Joseph. The child grew, and waxed strong in spirit, filled with wisdom. And Jesus increased in wisdom and stature, and in favour with God and man.'}
 ],
 far:{
  days:{name:'4–5 Days of Walking',say:'About ninety miles is about four or five full days of walking. Mary and Joseph walked about fifteen to twenty miles each day, and rested at night.'},
  utah:{name:'Spanish Fork to Salt Lake and Back',say:'Spanish Fork is about forty-five miles from Salt Lake City. Walking from Spanish Fork to Salt Lake City and back again is about ninety miles, just about as far as Mary and Joseph walked!'},
  steps:{name:'About 180,000 Steps',say:'Ninety miles is about one hundred eighty thousand steps! Imagine how tired their feet must have been. Mary and Joseph kept walking because they trusted Heavenly Father.'},
  today:{name:'Today by Car',say:'Today, a car could drive ninety miles in about an hour and a half. Mary and Joseph had no cars, buses, or trains. They walked, or perhaps rode a donkey, for many days.'},
  faith:{name:'A Journey of Faith',say:'Mary and Joseph made this long journey because they were obedient and trusted God. Because of their faith, Jesus was born in Bethlehem, just as the prophets had said.'}
 }
};

/* ---------- views ---------- */
const VIEWS={home:{t:'Journey to Bethlehem',ico:'i-star',help:LINES.homeHelp}};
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
onTap($('#homeSpeak'),()=>speak(LINES.home,$('#homeSpeak')));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#eb5757','#2d9cdb','#27ae60','#fff','#f2994a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
onTap($('#creditsBtn'),()=>{const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>About this story</h2><ul><li>The journey of Mary and Joseph to Bethlehem is told in the Gospel of <b>Luke, chapters 1–2</b>. The Wise Men, the flight into Egypt, and the return to Nazareth are told in <b>Matthew, chapter 2</b>. Scripture words are from the King James Bible.</li><li>Distances are approximate. The Bible does not say which road Mary and Joseph took; many travelers went by way of the Jordan Valley, a journey of roughly 90 miles.</li><li>All maps, pictures, and sounds are drawn and made by this app. Read-aloud uses your device's voice. Fonts: Fraunces and Nunito (SIL Open Font License).</li></ul></div>`,'wide');});

// ignore ghost clicks that land right after a screen change or a closing box
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
