'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a);
function onTap(el,fn){
  if(!el||!window.SHRSpeech)return;
  SHRSpeech.onTap(el,e=>{unlockAudio();fn(e)});
}
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());

let AC=null,MASTER=null,MUTED=false;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
function unlockAudio(){if(window.SHRSpeech)SHRSpeech.unlock();const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}}
function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){if(MUTED)return;const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
function noise({t=0,dur=.2,f=1200,vol=.3}={}){if(MUTED)return;const c=ac();if(!c)return;const T=c.currentTime+t;const buf=c.createBuffer(1,c.sampleRate*dur,c.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=buf;const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;const g=c.createGain();env(g,T,.005,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T)}
const SFX={
  tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
  snap(){noise({dur:.08,f:1800,vol:.35});tone({f:220,f2:140,dur:.1,type:'triangle',vol:.16})},
  splash(){noise({dur:.22,f:700,vol:.28});tone({f:180,f2:90,dur:.18,type:'sine',vol:.1})},
  glass(){tone({f:980,dur:.18,vol:.12});tone({t:.04,f:1470,dur:.22,vol:.08})},
  chime(){[784,988,1175,1568].forEach((f,i)=>tone({t:i*.08,f,dur:.45,vol:.14}))},
  oops(){tone({f:330,f2:240,dur:.22,type:'triangle',vol:.16})},
  cheer(){SFX.chime();setTimeout(()=>[523,659,784,1047].forEach((f,i)=>tone({t:i*.1,f,dur:.3,type:'triangle',vol:.12})),280)}
};

let speakBtn=null;
function stopSpeak(){if(window.SHRSpeech)SHRSpeech.stop();if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}}
function speak(text,btn){
  if(!text)return;
  if(MUTED){toast(text,3200);return}
  if(!window.SHRSpeech){toast(text,3200);return}
  if(btn&&btn===speakBtn&&SHRSpeech.isSpeaking()){stopSpeak();return}
  if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const done=()=>{if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const opts={rate:.92,pitch:1.04,onend:done,onerror:done};
  const clip=(window.SHR_CLIPS||{})[text];
  if(clip&&SHRSpeech.play)SHRSpeech.play(clip,Object.assign({text:text},opts));
  else if(SHRSpeech.supported)SHRSpeech.speak(text,opts);
  else{toast(text,3200);done()}
}
function setMuted(on){MUTED=!!on;if(MASTER)MASTER.gain.value=MUTED?0:.8;if(MUTED)stopSpeak();$('#muteBtn').setAttribute('aria-pressed',MUTED?'true':'false');$('#muteBtn').style.opacity=MUTED?'.55':'1'}

let CUR='home';document.body.dataset.view='home';
function go(id){stopSpeak();$$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));CUR=id;document.body.dataset.view=id}
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#muteBtn'),()=>{setMuted(!MUTED);SFX.tap()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.textContent=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=60){const box=$('#confetti');const cols=['#f2c94c','#eb5757','#2d9cdb','#27ae60','#fff','#f2994a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}
function openModal(html){const m=$('#modal');$('#modalCard').innerHTML=html;m.classList.add('open');$$('.mx',m).forEach(b=>onTap(b,()=>m.classList.remove('open')))}
const IMG_CACHE={};
function loadImg(src){if(IMG_CACHE[src])return IMG_CACHE[src];const img=new Image();img.src=src;IMG_CACHE[src]=img;return img}
function placeOnImage(btn,stage,box,src,ix,iy){
  const img=loadImg(src);
  const apply=()=>{
    const bg=stage.querySelector('.stage-bg')||stage;
    const sr=stage.getBoundingClientRect(),br=box.getBoundingClientRect();
    const iw=img.naturalWidth||1280,ih=img.naturalHeight||720;
    const cs=getComputedStyle(bg),fit=(cs.backgroundSize||'').includes('contain')?'contain':'cover';
    const scale=fit==='contain'?Math.min(sr.width/iw,sr.height/ih):Math.max(sr.width/iw,sr.height/ih);
    const dw=iw*scale,dh=ih*scale;
    const pos=cs.backgroundPosition||'50% 50%';
    const ox=(sr.width-dw)/2;
    const oy=/\btop\b/.test(pos)||pos.startsWith('50% 0')||pos.endsWith(' 0%')?0:(sr.height-dh)/2;
    const half=(btn.offsetWidth||72)/2;
    btn.style.left=(sr.left+ox+(ix/100)*dw-half-br.left)+'px';
    btn.style.top=(sr.top+oy+(iy/100)*dh-half-br.top)+'px';
  };
  btn._place=apply;
  const kick=()=>{apply();requestAnimationFrame(apply)};
  if(img.complete&&img.naturalWidth)kick();else img.addEventListener('load',kick,{once:true});
}
function replaceHots(){$$('.hot').forEach(b=>{if(b._place)b._place()})}
window.addEventListener('resize',replaceHots);
onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Picture credits</h2><p>Custom picture-book illustrations for Stewart Homeschooling Resources. Read-aloud uses the local Kokoro voice, with your device's built-in voice as a fallback. Sounds are made in the browser. Fonts: Fraunces and Nunito.</p></div>`));
