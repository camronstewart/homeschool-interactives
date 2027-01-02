'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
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
  if(window.SHRSpeech)SHRSpeech.unlockPlayback();
  const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}
}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
// gentle FM bell, like light touching glass
function bell({t=0,f=880,dur=1.8,vol=.14}={}){const c=ac();if(!c)return;const T=c.currentTime+t;
  const car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain(),g=c.createGain();car.frequency.value=f;mod.frequency.value=f*3.5;mg.gain.setValueAtTime(f*1.2,T);mg.gain.exponentialRampToValueAtTime(1,T+dur);
  mod.connect(mg);mg.connect(car.frequency);car.connect(g);g.connect(MASTER);env(g,T,.004,vol,dur);car.start(T);mod.start(T);car.stop(T+dur+.1);mod.stop(T+dur+.1)}
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.1})},
 light(i=0){const s=[523,587,659,698,784,880,988,1047];bell({f:s[i%8]*2,dur:2.2,vol:.13});tone({t:.02,f:s[i%8],dur:1.2,vol:.08,a:.05})},
 chime(){[784,988,1175,1568].forEach((f,i)=>bell({t:i*.1,f,dur:1.6,vol:.1}))},
 star(){bell({f:1568,dur:1.4,vol:.12});bell({t:.12,f:2093,dur:1.6,vol:.08})},
 soft(){tone({f:392,f2:330,dur:.25,type:'sine',vol:.1})},
 phrase(i=0){const s=[523,587,659,698,784,880,988,1047,1175];tone({f:s[i%9],dur:.7,type:'sine',vol:.14,a:.005});tone({f:s[i%9]*2,dur:.35,vol:.04,a:.004})},
 glow(){[523,659,784,1047,1319].forEach((f,i)=>bell({t:i*.16,f,dur:2.4,vol:.11}))},
 cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.12}))},350)}
};

/* ---------- read aloud (recorded clips when present, device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// Map exact narration text -> clip file name in audio/ (without .mp3). Empty until the lines are recorded.
const AUDIO_EXACT={
  "Welcome to Names of the Savior! Jesus has many beautiful names, and each name tells us something wonderful about Him. Tap a picture to begin. Tap the speaker any time to hear me talk. Lantern Gallery. Match the Name. Isaiah 9 verse 6. And My Christmas Name Card.":"01_home",
  "This is the Lantern Gallery. Tap any stained glass window to light it up. You will hear one of the names of Jesus and a scripture about Him.":"02_gallery_help",
  "Wonderful. And his name shall be called Wonderful. Isaiah 9:6. Jesus is Wonderful. Everything He does is full of wonder and love. He healed the sick, calmed the storm, and He can fill our hearts with wonder too.":"03_gallery_wonderful",
  "Counsellor. And his name shall be called Counsellor. Isaiah 9:6. A counsellor is a wise friend who listens and helps us choose what is right. Jesus is our Counsellor. When we pray, He can guide us and help us know what to do.":"04_gallery_counsellor",
  "Prince of Peace. The Prince of Peace. Isaiah 9:6. Jesus is the Prince of Peace. He can calm our hearts when we feel worried, and He helps us be kind and make peace with others.":"05_gallery_peace",
  "Good Shepherd. I am the good shepherd: the good shepherd giveth his life for the sheep. John 10:11. The good shepherd doth call you; yea, and in his own name he doth call you, which is the name of Christ. Alma 5:38. Jesus is the Good Shepherd. A shepherd knows every sheep, calls them, and keeps them safe. Jesus knows you by name, and He watches over you with love.":"06_gallery_shepherd",
  "Light of the World. I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life. John 8:12. I am the light and the life of the world. 3 Nephi 11:11. Jesus is the Light of the World. When we follow Him, we do not have to walk in darkness. His light shows us the way and helps us feel safe and happy.":"07_gallery_light",
  "Lamb of God. Behold the Lamb of God, which taketh away the sin of the world. John 1:29. Behold the Lamb of God, yea, even the Son of the Eternal Father! 1 Nephi 11:21. Jesus is the Lamb of God. He was gentle and pure. He gave His life for us so we can be forgiven and come back to live with Heavenly Father.":"08_gallery_lamb",
  "Redeemer. I the Lord am thy Saviour and thy Redeemer, the mighty One of Jacob. Isaiah 49:26. He hath sent his angels to declare the tidings of the conditions of repentance, which bringeth unto the power of the Redeemer, unto the salvation of their souls. Helaman 5:11. To redeem means to rescue and bring back home. Jesus is our Redeemer. When we make a mistake, He helps us repent, be forgiven, and come home to Heavenly Father.":"09_gallery_redeemer",
  "Bread of Life. I am the bread of life: he that cometh to me shall never hunger. John 6:35. Bread helps our bodies grow strong. Jesus is the Bread of Life. He feeds our spirits with His love and His words. Bethlehem, the town where He was born, means House of Bread.":"10_gallery_bread",
  "How does Jesus do this for you? What wonderful thing has Jesus done that fills your heart with wonder?":"11_reflect_wonderful",
  "How does Jesus do this for you? When do you like to ask Jesus for help and guidance?":"12_reflect_counsellor",
  "How does Jesus do this for you? When has Jesus helped you feel peaceful inside?":"13_reflect_peace",
  "How does Jesus do this for you? How does it feel to know that Jesus knows you and cares for you?":"14_reflect_shepherd",
  "How does Jesus do this for you? How can you follow the light of Jesus today?":"15_reflect_light",
  "How does Jesus do this for you? How can you thank Jesus for giving His life for you?":"16_reflect_lamb",
  "How does Jesus do this for you? How does Jesus help you when you make a mistake?":"17_reflect_redeemer",
  "How does Jesus do this for you? How does Jesus feed your spirit and fill your heart?":"18_reflect_bread",
  "You lit every window in the gallery! Each name shines because of Jesus Christ, the Light of the World.":"19_gallery_all",
  "Match the Name to the Moment. Listen to the little story, then tap the name of Jesus that fits. Every right answer lights a star on your window.":"20_match_help",
  "When I feel scared in the dark and need someone to show me the way.":"21_match_story_light",
  "Yes! Jesus is the Light of the World. When I feel scared in the dark and need someone to show me the way.":"22_match_right_light",
  "When two brothers are arguing, and they need help to be calm and kind.":"23_match_story_peace",
  "Yes! Jesus is the Prince of Peace. When two brothers are arguing, and they need help to be calm and kind.":"24_match_right_peace",
  "When a little lamb wanders away, and someone loving goes to find it and bring it home.":"25_match_story_shepherd",
  "Yes! Jesus is the Good Shepherd. When a little lamb wanders away, and someone loving goes to find it and bring it home.":"26_match_right_shepherd",
  "When I have a hard choice to make and need wise help to know what is right.":"27_match_story_counsellor",
  "Yes! Jesus is Counsellor. When I have a hard choice to make and need wise help to know what is right.":"28_match_right_counsellor",
  "When I look up at the stars and feel wonder at all the beautiful things God made.":"29_match_story_wonderful",
  "Yes! Jesus is Wonderful. When I look up at the stars and feel wonder at all the beautiful things God made.":"30_match_right_wonderful",
  "When I am sorry for a mistake, and I need Jesus to forgive me and help me come back.":"31_match_story_redeemer",
  "Yes! Jesus is the Redeemer. When I am sorry for a mistake, and I need Jesus to forgive me and help me come back.":"32_match_right_redeemer",
  "When John the Baptist saw Jesus coming and said, Behold the Lamb of God!":"33_match_story_lamb",
  "Yes! Jesus is the Lamb of God. When John the Baptist saw Jesus coming and said, Behold the Lamb of God!":"34_match_right_lamb",
  "When my tummy is full of bread, and I remember that Jesus fills my heart too. Bethlehem, where He was born, means House of Bread.":"35_match_story_bread",
  "Yes! Jesus is the Bread of Life. When my tummy is full of bread, and I remember that Jesus fills my heart too. Bethlehem, where He was born, means House of Bread.":"36_match_right_bread",
  "Good try! That is a beautiful name of Jesus too. Listen to the story once more, and find the name that fits.":"37_match_wrong",
  "You lit all eight stars! Jesus has many names, and every one of them is a gift to us. Merry Christmas!":"38_match_done",
  "Let's learn Isaiah chapter 9, verse 6. Tap the glowing phrase, and it will light up. Then tap the next one, until the whole verse shines.":"39_echo_help",
  "For unto us a child is born":"40_echo_1",
  "unto us a son is given":"41_echo_2",
  "and the government shall be upon his shoulder":"42_echo_3",
  "and his name shall be called":"43_echo_4",
  "Wonderful":"44_echo_5",
  "Counsellor":"45_echo_6",
  "The mighty God":"46_echo_7",
  "The everlasting Father":"47_echo_8",
  "The Prince of Peace.":"48_echo_9",
  "Not that one yet. Tap the glowing phrase.":"49_echo_wrong",
  "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace. Isaiah chapter 9, verse 6. You lit the whole verse! Now try saying it all together.":"50_echo_done",
  "My Christmas Name Card. Pick one name of Jesus that you want to remember this Christmas. Then see your glowing keepsake card.":"51_card_help",
  "Your Christmas name is Wonderful. And his name shall be called Wonderful. This Christmas, remember that Jesus is Wonderful. May His love fill your days with wonder and joy.":"52_card_wonderful",
  "Your Christmas name is Counsellor. And his name shall be called Counsellor. This Christmas, remember that Jesus is your Counsellor. When you need help, you can pray, and He will guide you.":"53_card_counsellor",
  "Your Christmas name is Prince of Peace. The Prince of Peace. This Christmas, remember that Jesus is the Prince of Peace. May His peace fill your heart and your home.":"54_card_peace",
  "Your Christmas name is Good Shepherd. I am the good shepherd: the good shepherd giveth his life for the sheep. This Christmas, remember that Jesus is the Good Shepherd. He knows you by name and watches over you.":"55_card_shepherd",
  "Your Christmas name is Light of the World. I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life. This Christmas, remember that Jesus is the Light of the World. Follow Him, and His light will show you the way.":"56_card_light",
  "Your Christmas name is Lamb of God. Behold the Lamb of God, which taketh away the sin of the world. This Christmas, remember that Jesus is the Lamb of God. He gave His life for you because He loves you.":"57_card_lamb",
  "Your Christmas name is Redeemer. I the Lord am thy Saviour and thy Redeemer, the mighty One of Jacob. This Christmas, remember that Jesus is your Redeemer. He can rescue you, forgive you, and bring you home.":"58_card_redeemer",
  "Your Christmas name is Bread of Life. I am the bread of life: he that cometh to me shall never hunger. This Christmas, remember that Jesus is the Bread of Life. Come unto Him, and He will fill your heart.":"59_card_bread"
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
function speakBtnHTML(cls='mini-speak'){return '<button class="'+cls+'" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>'}

/* ---------- views ---------- */
const VIEWS={};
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

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function sparkle(n=60){const box=$('#confetti');const cols=['#f6d36b','#fff3b0','#e8b84a','#fff','#f2a65a','#ffd34d'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.8,3)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3800)}}

// ignore ghost clicks that land right after a screen change or a closing box
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
