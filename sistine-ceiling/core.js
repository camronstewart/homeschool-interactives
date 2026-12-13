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
  scrape(){noise({dur:.22,type:'bandpass',f:rnd(900,1500),f2:rnd(500,800),q:1.4,vol:.22,a:.01})},
  puff(){noise({dur:.18,type:'lowpass',f:900,f2:300,vol:.2,a:.01})},
  dab(){noise({dur:.06,type:'bandpass',f:rnd(500,900),q:2,vol:.12,a:.003})},
  page(){noise({dur:.35,type:'highpass',f:1800,f2:3500,vol:.12,a:.05});noise({t:.05,dur:.25,type:'bandpass',f:900,q:.8,vol:.08,a:.05})},
  bell(){[523,784,1047].forEach((f,i)=>{tone({t:i*.18,f,dur:1.2,type:'sine',vol:.14});tone({t:i*.18,f:f*2.01,dur:.6,vol:.04})})},
  hush(){noise({dur:1.2,type:'lowpass',f:500,f2:200,vol:.1,a:.4})},
  find(){[659,880,1175].forEach((f,i)=>tone({t:i*.07,f,dur:.35,type:'triangle',vol:.14}))}
};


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
  stopSpeak();const u=new SpeechSynthesisUtterance(text.replace(/LORD/g,'Lord'));
  const it=opts.lang&&/^it/i.test(opts.lang);
  if(it&&VOICE_IT){u.voice=VOICE_IT;u.lang=VOICE_IT.lang||'it-IT'}
  else if(it){u.lang='it-IT'}
  else if(VOICE){u.voice=VOICE}
  u.rate=opts.rate||(it?.85:.9);u.pitch=opts.pitch||(it?1:1.05);
  if(btn){btn.classList.add('speaking');speakBtn=btn;u.onend=u.onerror=()=>{btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}}
  speechSynthesis.speak(u)}
function speakBtnHTML(cls='mini-speak'){return '<button class="'+cls+'" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>'}
function bindSpeak(el,text,opts){const b=el&&(el.matches&&el.matches('.mini-speak,.big-speak')?el:el.querySelector&&el.querySelector('.mini-speak,.big-speak'));if(!b)return;onTap(b,()=>speak(typeof text==='function'?text():text,b,opts||{}))}

/* ---------- views ---------- */
const VIEWS={home:{t:"Michelangelo's Ceiling",ico:'i-brush',help:"Look up! Five hundred years ago, in Rome, Michelangelo painted the ceiling of the Sistine Chapel. It took him four years, and it is covered with stories from the Bible. Tap a picture to start. You can look up at the whole ceiling, hear Michelangelo's story, tap the Bible stories, play I spy, paint your own fresco, and study a famous picture. Tap the speaker any time to hear me talk."}};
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
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' Fresco means fresh. Cappella means chapel. Soffitto means ceiling.',$('#homeSpeak')));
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
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#c0392b','#3c5f9c','#6f7d4f','#fff','#e0a040','#d98c8c'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits &amp; sources</h2><ul>'+(window.CREDITS||[]).map(c=>'<li><b>'+c.title.replace(/\.(jpe?g|png|tiff?|gif)$/i,'')+'</b> \u2014 '+(c.artist||'Unknown')+'. '+c.license+(c.licurl?' (<a href="'+c.licurl+'" target="_blank" rel="noopener">license</a>)':'')+'. <a href="'+c.page+'" target="_blank" rel="noopener">Source</a>'+(c.note?'. '+c.note:'')+'</li>').join('')+(window.SOURCES||'')+'</ul></div>','wide'));

document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});

/* ---------- pan & zoom ---------- */
class PanZoom{
  constructor(stage,layer,spots){this.stage=stage;this.layer=layer;this.spotsEl=spots;this.w=1;this.h=1;this.s=1;this.tx=0;this.ty=0;this.min=1;this.max=4;this.pts=new Map();this.spots=[];this.vx=0;this.vy=0;this.raf=0;
    stage.addEventListener('pointerdown',e=>this.down(e));stage.addEventListener('pointermove',e=>this.move(e));
    ['pointerup','pointercancel','pointerleave'].forEach(t=>stage.addEventListener(t,e=>this.up(e)));
    stage.addEventListener('wheel',e=>{e.preventDefault();const r=stage.getBoundingClientRect();this.zoomAt(e.clientX-r.left,e.clientY-r.top,Math.exp(-e.deltaY*.0015))},{passive:false});}
  load(src,w,h,startMode){this.w=w;this.h=h;this.layer.style.width=w+'px';this.layer.style.height=h+'px';this.layer.style.backgroundImage='url('+src+')';this.startMode=startMode||'cover';this.fit();}
  fit(){const r=this.stage.getBoundingClientRect();this.sw=r.width;this.sh=r.height;if(!this.sw)return;
    const contain=Math.min(this.sw/this.w,this.sh/this.h),cover=Math.max(this.sw/this.w,this.sh/this.h);
    this.min=contain;this.max=Math.max(cover*3,contain*6);
    if(this.startMode==='cover'){this.s=cover;this.tx=(this.sw-this.w*this.s)/2;this.ty=typeof this.startY==='number'?-(this.h*this.s-this.sh)*this.startY:(this.sh-this.h*this.s)/2}
    else{this.s=contain;this.tx=(this.sw-this.w*this.s)/2;this.ty=(this.sh-this.h*this.s)/2}
    this.clamp();this.render()}
  clamp(){this.s=clamp(this.s,this.min,this.max);const cw=this.w*this.s,ch=this.h*this.s;
    this.tx=cw<=this.sw?(this.sw-cw)/2:clamp(this.tx,this.sw-cw,0);this.ty=ch<=this.sh?(this.sh-ch)/2:clamp(this.ty,this.sh-ch,0)}
  render(){this.layer.style.transform='translate3d('+this.tx+'px,'+this.ty+'px,0) scale('+this.s+')';
    for(const sp of this.spots){sp.el.style.left=(this.tx+sp.x*this.w*this.s)+'px';sp.el.style.top=(this.ty+sp.y*this.h*this.s)+'px'}}
  zoomAt(px,py,f){const ns=clamp(this.s*f,this.min,this.max);const k=ns/this.s;this.tx=px-(px-this.tx)*k;this.ty=py-(py-this.ty)*k;this.s=ns;this.clamp();this.render()}
  animateTo(x,y,s,ms=700){const s0=this.s,tx0=this.tx,ty0=this.ty;const ns=clamp(s,this.min,this.max);let tx1=this.sw/2-x*this.w*ns,ty1=this.sh/2-y*this.h*ns;
    const save={s:this.s,tx:this.tx,ty:this.ty};this.s=ns;this.tx=tx1;this.ty=ty1;this.clamp();tx1=this.tx;ty1=this.ty;Object.assign(this,save);
    const t0=performance.now();cancelAnimationFrame(this.raf);const step=()=>{const t=clamp((performance.now()-t0)/ms,0,1),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      this.s=lerp(s0,ns,e);this.tx=lerp(tx0,tx1,e);this.ty=lerp(ty0,ty1,e);this.render();if(t<1)this.raf=requestAnimationFrame(step)};step()}
  down(e){if(e.target.closest('.spot'))return;cancelAnimationFrame(this.raf);this.stage.setPointerCapture&&this.stage.setPointerCapture(e.pointerId);this.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});this.last=performance.now();this.vx=this.vy=0;
    if(this.pts.size===2){const [a,b]=[...this.pts.values()];this.pd=Math.hypot(a.x-b.x,a.y-b.y)}}
  move(e){if(!this.pts.has(e.pointerId))return;const p=this.pts.get(e.pointerId);const r=this.stage.getBoundingClientRect();
    if(this.pts.size===1){const dx=e.clientX-p.x,dy=e.clientY-p.y;this.tx+=dx;this.ty+=dy;const now=performance.now(),dt=Math.max(1,now-this.last);this.vx=dx/dt*16;this.vy=dy/dt*16;this.last=now;this.clamp();this.render()}
    p.x=e.clientX;p.y=e.clientY;
    if(this.pts.size===2){const [a,b]=[...this.pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const mx=(a.x+b.x)/2-r.left,my=(a.y+b.y)/2-r.top;if(this.pd){this.zoomAt(mx,my,d/this.pd)}this.pd=d}}
  up(e){if(!this.pts.has(e.pointerId))return;this.pts.delete(e.pointerId);this.pd=0;
    if(this.pts.size===0&&(Math.abs(this.vx)>1||Math.abs(this.vy)>1)&&performance.now()-this.last<80){const glide=()=>{this.vx*=.92;this.vy*=.92;this.tx+=this.vx;this.ty+=this.vy;this.clamp();this.render();if(Math.abs(this.vx)>.3||Math.abs(this.vy)>.3)this.raf=requestAnimationFrame(glide)};this.raf=requestAnimationFrame(glide)}}
  setSpots(list){this.spotsEl.innerHTML='';this.spots=list.map(sp=>{const el=document.createElement('button');el.className='spot';el.innerHTML='<svg><use href="#'+(sp.ico||'i-eye')+'"/></svg>';el.setAttribute('aria-label',sp.title);this.spotsEl.appendChild(el);onTap(el,()=>{el.classList.add('seen');sp.tap&&sp.tap(sp,el)});return Object.assign({el},sp)});this.render()}
}
