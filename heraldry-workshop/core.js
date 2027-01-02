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
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 pick(){tone({f:520,f2:780,dur:.1,type:'triangle',vol:.14})},
 paint(){noise({dur:.28,type:'bandpass',f:500,f2:1600,q:1.2,vol:.22,a:.04});tone({t:.02,f:300,f2:420,dur:.18,type:'sine',vol:.05})},
 place(){noise({dur:.07,type:'bandpass',f:700,q:3,vol:.35,a:.002});tone({f:220,f2:150,dur:.12,type:'triangle',vol:.14})},
 clang(){ // little sword-on-shield clink
   [2093,2793,3520,4186].forEach((f,i)=>tone({t:0,f,dur:.5-i*.08,vol:.07/(i*.5+1)}));noise({dur:.05,type:'highpass',f:4000,vol:.12,a:.001})},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.16});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.14})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 page(){noise({dur:.22,type:'bandpass',f:1800,f2:900,q:.8,vol:.16,a:.02})},
 fanfare(){ // tiny trumpet call
   const seq=[[392,0,.16],[523,.16,.16],[659,.32,.16],[784,.48,.5],[659,.8,.14],[784,.94,.7]];
   seq.forEach(([f,t,d])=>{tone({t,f,dur:d,type:'sawtooth',vol:.07,a:.02});tone({t,f:f*2,dur:d,type:'square',vol:.015,a:.02});tone({t,f:f/2,dur:d,type:'triangle',vol:.05,a:.02})});
   setTimeout(()=>SFX.chime(),1500)}
};

/* ---------- read aloud (Clara modular audio + device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}

const AUDIO_EXACT={
  "Welcome to the Heraldry Workshop! Heralds were the people who kept track of the coats of arms that knights painted on their shields. Here you can design your very own coat of arms: pick a shield, split it, choose colors and symbols, and add a motto. Then print it, or save it to your photos. Tap a picture to start.":["home_help"],
  "Heralds call the colors of a coat of arms tinctures. There are two metals, gold and silver, and five colors: red, blue, green, purple and black. Old heralds gave each one a meaning. Tap a color to hear it.":["colors_help"],
  "The pictures on a coat of arms are called charges. Long ago, heralds said that each one had a meaning, like a lion for courage or a dove for peace. Tap a symbol to hear what it means.":["symbols_help"],
  "Here are some famous coats of arms. Look for King Arthur's three gold crowns on blue, the three gold lions of the kings of England, and the gold fleurs-de-lis of the kings of France. Tap a shield to hear its story.":["famous_help"],
  "These are the coats of arms you kept. Tap one to open it again, print it, or save it.":["gallery_help"],
  "Pick a shield shape. Knights carried shields of different shapes in different times and places.":["step_shape"],
  "Would you like to split your shield? Heralds have names for each way of splitting it.":["step_divide"],
  "Tap a part of the shield, then tap a color. Rule of tincture: metal goes next to a color, never metal on metal or color on color, so shields are easy to see from far away.":["step_colors"],
  "Add a symbol, called a charge. Each symbol has a meaning. Then choose its color, keeping the rule of tincture.":["step_charges"],
  "A motto is a short saying under a coat of arms. Pick one, or type your own. You can also add your name.":["step_motto"],
  "Your coat of arms is ready! Print it big, print a color-in copy, or save it to your photos.":["step_finish"],
  "Gold stands for generosity and a noble mind.":["tinct_kid_or"],
  "Silver, or white, stands for peace and sincerity.":["tinct_kid_argent"],
  "Red stands for courage.":["tinct_kid_gules"],
  "Blue stands for loyalty and truth.":["tinct_kid_azure"],
  "Green stands for hope and joy.":["tinct_kid_vert"],
  "Purple stands for royalty and justice.":["tinct_kid_purpure"],
  "Black stands for constancy, which means staying true.":["tinct_kid_sable"],
  "A lion stands for courage.":["charge_lion"],
  "An eagle stands for strength and a noble spirit.":["charge_eagle"],
  "A cross stands for Christian faith.":["charge_cross"],
  "A star stands for a gift from heaven that helps you shine by being good.":["charge_star"],
  "A tree, especially an oak, stands for strength. A growing tree can also remind us to keep growing in goodness.":["charge_tree"],
  "A fleur-de-lis is a lily. It stands for purity, a clean and good heart.":["charge_fleur"],
  "A crown stands for royalty and authority.":["charge_crown"],
  "A sword stands for justice and honor.":["charge_sword"],
  "A horse stands for being ready to serve.":["charge_horse"],
  "A castle stands for strength and safety.":["charge_castle"],
  "A heart stands for sincerity and charity: speaking the truth, and loving others.":["charge_heart"],
  "A sun stands for glory and splendor.":["charge_sun"],
  "A dove stands for peace and loving constancy.":["charge_dove"],
  "King Arthur. King Arthur probably never had a real coat of arms, because heraldry began hundreds of years after the time the stories are set. Later storytellers gave him arms anyway. From the 1200s, he was most often shown with three gold crowns on a blue shield. Some later books show thirteen crowns instead, probably because someone misread the word for three.":["famous_arthur"],
  "Kings of England. The kings of England bore three gold lions walking and looking out at you, on a red shield. The three lions took their lasting form under King Richard the Lionheart, and they still stand for England today.":["famous_england"],
  "Kings of France. The kings of France bore gold fleurs-de-lis, or lilies, on a blue shield. At first the lilies were scattered all over the shield, and later the kings used just three.":["famous_france"],
  "The heater shield. Knights carried shields like this in the twelve hundreds.":["shape_heater"],
  "The kite shield, long and pointed. Norman knights carried kite shields before heater shields.":["shape_kite"],
  "The French shield, with a flat top and a small point at the bottom.":["shape_french"],
  "The Spanish shield, with a flat top and a rounded bottom.":["shape_spanish"],
  "A plain shield, all one color.":["div_plain"],
  "Per pale. Split down the middle, from top to bottom.":["div_pale"],
  "Per fess. Split across the middle, from side to side.":["div_fess"],
  "Per bend. Split slantwise, from the top left to the bottom right.":["div_bend"],
  "Per bend sinister. Split slantwise the other way, from the top right to the bottom left.":["div_bendsin"],
  "Quarterly. Split into four quarters.":["div_quarterly"],
  "Per chevron. Split by a chevron, shaped like a roof.":["div_chevron"],
  "Per saltire. Split by a big X into four parts.":["div_saltire"],
  "No symbol. Your shield shows just its colors.":["charge_none"],
  "The rule of tincture: a metal symbol on a metal would be hard to see. Try red, blue, green.":["rot_sym_metal"],
  "The rule of tincture: a color symbol on a color would be hard to see. Try gold, silver.":["rot_sym_color"]
};
const TINCT_BY_NAME={Or:'or',Argent:'argent',Gules:'gules',Azure:'azure',Vert:'vert',Purpure:'purpure',Sable:'sable'};
const TINCT_BY_COLOR={gold:'or',silver:'argent',red:'gules',blue:'azure',green:'vert',purple:'purpure',black:'sable'};
const MOTTO_CLIPS={
  'be brave':'motto_be_brave','be kind':'motto_be_kind','be true':'motto_be_true',
  'love one another':'motto_love_one_another','keep your word':'motto_keep_your_word',
  'help one another':'motto_help_one_another','choose the right':'motto_choose_the_right',
  'stand for truth':'motto_stand_for_truth','be of good courage':'motto_be_of_good_courage',
  'faith and courage':'motto_faith_and_courage'
};

function resolveAudioClips(text){
  const t=(text||'').trim();
  if(!t)return null;
  if(AUDIO_EXACT[t])return AUDIO_EXACT[t];
  // Colors & Meanings: "<Name>, <color>. It is a <metal|colour>. <kid>"
  let m=t.match(/^(Or|Argent|Gules|Azure|Vert|Purpure|Sable),\s+[a-z]+\.\s+It is a (?:metal|colou?r)\.\s+/);
  if(m){const k=TINCT_BY_NAME[m[1]];if(k)return ['tinct_intro_'+k,'tinct_kid_'+k]}
  // Division + "Tap Colors next..."
  const divSuffix=' Tap Colors next to choose a color for each part.';
  if(t.endsWith(divSuffix)){
    const base=AUDIO_EXACT[t.slice(0,-divSuffix.length)];
    if(base)return base.concat(['div_next']);
  }
  // Region rule-of-tincture conflict
  if(/^Hmm, .+ breaks the rule of tincture\. /.test(t)){
    return [t.includes('Metal should not go next to metal.')?'rot_metal_on_metal':'rot_color_on_color'];
  }
  // Shield color + charge conflict warning
  m=t.match(/^(.+?) Now your [a-z-]+ is hard to see\. Try a new color for it in Symbols\.$/);
  if(m&&AUDIO_EXACT[m[1]])return AUDIO_EXACT[m[1]].concat(['warn_charge_hard']);
  // Charge + halo note
  const haloSuffix=' It sits on both metal and color, so it gets a light outline to stand out.';
  if(t.endsWith(haloSuffix)){
    const base=AUDIO_EXACT[t.slice(0,-haloSuffix.length)];
    if(base)return base.concat(['charge_halo']);
  }
  // Charge count (1, 2, 3) with optional hard-to-see warning
  m=t.match(/^(One|Two|Three) [a-z-]+\.( Some are hard to see now\. Try another color\.)?$/);
  if(m){
    const cId=m[1]==='One'?'count_1':m[1]==='Two'?'count_2':'count_3';
    return m[2]?[cId,'warn_some_hard']:[cId];
  }
  // Charge color picked: "A <color> <charge>. <kid>"
  m=t.match(/^A (gold|silver|red|blue|green|purple|black) [a-z-]+\. (.+)$/);
  if(m){
    const k=TINCT_BY_COLOR[m[1]];
    if(k)return ['tinct_kid_'+k];
  }
  // Preset motto ("Motto: ..." or "Your motto: ...")
  m=t.match(/^(?:Your )?[Mm]otto:\s*(.+?)[.!?]?$/);
  if(m){
    const id=MOTTO_CLIPS[m[1].trim().toLowerCase()];
    if(id)return [id];
  }
  return null;
}

let speakBtn=null,speakText='',speakSeqId=0,speakTimer=0;
function stopSpeak(){
  speakSeqId++;
  if(speakTimer){clearTimeout(speakTimer);speakTimer=0}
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

/* ---------- views ---------- */
const VIEWS={home:{t:'Heraldry Workshop',ico:'i-shield',help:'Welcome to the Heraldry Workshop! Heralds were the people who kept track of the coats of arms that knights painted on their shields. Here you can design your very own coat of arms: pick a shield, split it, choose colors and symbols, and add a motto. Then print it, or save it to your photos. Tap a picture to start.'}};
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
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help,$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#c8102e','#1d5fbf','#2e8b47','#fff','#7b3f98'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
