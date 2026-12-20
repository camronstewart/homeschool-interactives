(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* ---------- content ---------- */
const AGES={
 luke:{name:'Luke',steps:[
  {k:'look',t:'Look'},
  {k:'shapes',t:'Big Shapes'},
  {k:'contour',t:'Simple Outline'}]},
 ian:{name:'Ian',steps:[
  {k:'look',t:'Look'},
  {k:'shapes',t:'Basic Shapes'},
  {k:'construction',t:'Connect Shapes'},
  {k:'contour',t:'Details'}]},
 eliza:{name:'Eliza',steps:[
  {k:'look',t:'Real Subject'},
  {k:'shapes',t:'Proportions & Shapes'},
  {k:'construction',t:'Light Construction'},
  {k:'contour',t:'Slow Contour & Details'},
  {k:'shadow',t:'Light & Shadow'}]}
};
const SUBJ={
 owl:{name:'Barn Owl',img:'assets/owl.jpg',ar:'865 / 1300',
  warm:['Look at the owl. Follow the edge of her heart-shaped face with your eyes.','Now look at her whole body. Is it tall or wide? Which way does it tilt?','Find where the light is brightest, and where the wing is darkest.'],
  cues:{
   look:{luke:'Look at the owl. She has a big round face and a long body. Look before you draw!',
         ian:'Look first! Find the heart-shaped face, and follow the wing all the way down to the tail.',
         eliza:'Look closely before you draw. Notice the outline of her body, how big the head is compared with the body, and where the light comes from.'},
   shapes:{luke:'Draw a big circle for her head, and a long, tilted oval for her body. Draw whisper-light!',
           ian:'Start with a circle for the head and a long, tilted oval for the body. Keep your pencil whisper-light.',
           eliza:'Block in a circle for the head and a long, tilted oval for the body. Check the tilt of the body, and draw whisper-light.'},
   construction:{ian:'Join the head to the body with light lines. Her head is about one head tall, and her body is about two heads tall.',
                 eliza:'Add light construction lines: the center line down her face, the line across her eyes, and the tilt of her body. Her head is about one head tall, and her body about two heads.'},
   contour:{luke:'Now trace around the outside of the owl, slowly, like your pencil is a little snail.',
            ian:'Slowly draw the outline. Then add her two round eyes and her little pointed beak.',
            eliza:'Draw the contour slowly, letting your eye follow the edge. Then add the heart-shaped face, the two eyes, and the beak.'},
   shadow:{eliza:'The light comes from the upper left, so her pale front stays light. The wing on the right is the shadow side. Shade it with gentle lines that follow the feathers.'}
  }},
 fox:{name:'Red Fox',img:'assets/fox.jpg',ar:'1330 / 998',
  warm:['Look at the fox. Follow the curve of his back with your eyes, from his tail to his ears.','Look at his face. How big is his head compared with his body?','Find the darkest places: his legs, and the underside of his tail.'],
  cues:{
   look:{luke:'Look at the fox. He has a big bushy tail, a long body, and a round face with pointy ears!',
         ian:'Look first! Follow his bushy tail, along his back, and up to his pointy ears.',
         eliza:'Look closely before you draw. Notice his outline, how long his tail is compared with his body, and where the light comes from.'},
   shapes:{luke:'Draw a long oval for his body, a circle for his head, and a long oval for his tail. Whisper-light!',
           ian:'Start with a long oval for the body, a circle for the head, and a long tilted oval for the tail. Add triangles for the ears. Draw whisper-light.',
           eliza:'Block in a long oval for the body, a circle for the head, a long tilted oval for the tail, triangles for the ears, and slim ovals for the legs. Keep your lines whisper-light.'},
   construction:{ian:'Join the shapes with light lines. Look along his back, and down his tail. His tail is almost as long as his body!',
                 eliza:'Add light construction lines along his back and down his tail, and a center line on his face. Compare lengths: his tail is almost as long as his body.'},
   contour:{luke:'Now trace around the outside of the fox, slowly, like your pencil is a little snail.',
            ian:'Slowly draw the outline, around the ears, the fluffy chest and the legs. Then add his eyes and black nose.',
            eliza:'Draw the contour slowly. Follow the ears, the fluffy white chest, the legs and the bushy tail, then place the eyes and the nose.'},
   shadow:{eliza:'The light comes from the upper left. The shadow side is underneath: under his belly, on his legs, and under his tail. Hatch those places gently.'}
  }}
};
const CREDITS=[
 {title:'Barn Owl Perched (16874567748)',artist:'Eric Kilby from Somerville, MA, USA',license:'CC BY-SA 2.0',licurl:'https://creativecommons.org/licenses/by-sa/2.0',page:'https://commons.wikimedia.org/wiki/File:Barn_Owl_Perched_(16874567748).jpg',note:'cropped'},
 {title:'Portrait of a red fox in Rautas fjällurskog',artist:'ClaudiaTen',license:'CC BY-SA 4.0',licurl:'https://creativecommons.org/licenses/by-sa/4.0',page:'https://commons.wikimedia.org/wiki/File:Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog.jpg',note:'cropped'}
];

/* ---------- state ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let subj=store.get('sc.subj','owl'); if(!SUBJ[subj]) subj='owl';
let age=store.get('sc.age','ian'); if(!AGES[age]) age='ian';
let step=0, opacity=1;

/* ---------- sound ---------- */
let AC=null, MASTER=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.5;MASTER.connect(AC.destination)}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,t,d,type='sine',g=.18){const c=ac();if(!c)return;const o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.value=f;const t0=c.currentTime+t;a.gain.setValueAtTime(0,t0);a.gain.linearRampToValueAtTime(g,t0+.01);a.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(a);a.connect(MASTER);o.start(t0);o.stop(t0+d+.05)}
function tick(){const c=ac();if(!c)return;const n=c.createBuffer(1,c.sampleRate*.05,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=2400;g.gain.value=.25;s.connect(f);f.connect(g);g.connect(MASTER);s.start()}
function chime(){tone(660,0,.5);tone(880,.12,.6);tone(1320,.24,.9)}
function stampSound(){tone(180,0,.12,'triangle',.3);tone(523,.08,.5);tone(784,.2,.7)}

/* ---------- speech ---------- */
let voice=null;
function pickVoice(){if(!('speechSynthesis' in window))return;const v=speechSynthesis.getVoices();voice=v.find(x=>/Samantha|Ava|Allison|Karen|Serena|Google US English|Natural/i.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/.test(x.lang))||v.find(x=>/^en/.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function speak(text){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(voice)u.voice=voice;u.rate=.92;u.pitch=1.02;const b=$('#speakBtn');u.onstart=()=>b.classList.add('speaking');u.onend=u.onerror=()=>b.classList.remove('speaking');speechSynthesis.speak(u)}
function stopSpeak(){if('speechSynthesis' in window)speechSynthesis.cancel();$('#speakBtn').classList.remove('speaking')}

/* ---------- layers ---------- */
function layerFor(kind){
 const s=subj;
 if(kind==='shapes') return age==='luke'? s+'-shapes-luke' : s+'-shapes';
 if(kind==='construction') return s+'-construction';
 if(kind==='contour') return age==='luke'? s+'-outline-luke' : s+'-contour';
 if(kind==='shadow') return s+'-shadow';
 return null;
}
// which overlays are visible at a step, with opacity
function visibleLayers(){
 const steps=AGES[age].steps, k=steps[step].k, out={};
 if(k==='shapes') out[layerFor('shapes')]=1;
 if(k==='construction'){out[layerFor('shapes')]=.38; out[layerFor('construction')]=1;}
 if(k==='contour'){out[layerFor('contour')]=1;}
 if(k==='shadow'){out[layerFor('contour')]=.75; out[layerFor('shadow')]=1;}
 return out;
}
function buildOverlay(){
 const svg=$('#ov'); const L=window.LAYERS; const vb=L[subj+'-shapes'].vb;
 svg.setAttribute('viewBox',vb);
 svg.innerHTML=Object.keys(L).filter(k=>k.startsWith(subj+'-')).map(k=>'<g class="lay" data-k="'+k+'" opacity="0">'+L[k].svg+'</g>').join('');
}
function paintLayers(){
 const vis=visibleLayers();
 $$('#ov .lay').forEach(g=>{g.setAttribute('opacity', vis[g.dataset.k]!=null? vis[g.dataset.k] : 0)});
}

/* ---------- render ---------- */
function renderSteps(){
 const steps=AGES[age].steps;
 $('#steps').innerHTML=steps.map((s,i)=>'<button class="step'+(i<step?' done':'')+'" role="tab" data-i="'+i+'" aria-selected="'+(i===step)+'"><i>'+(i+1)+'</i>'+s.t+'</button>').join('');
 const sc=$('#scrub'); sc.max=steps.length-1; sc.value=step; sc.style.setProperty('--p',(steps.length>1? step/(steps.length-1)*100:0)+'%');
 $('#prev').disabled=step===0; $('#next').disabled=step===steps.length-1;
}
function renderCue(){
 const steps=AGES[age].steps, s=steps[step], S=SUBJ[subj];
 $('#cueStep').textContent='Step '+(step+1)+' of '+steps.length;
 $('#cueTitle').textContent=s.t;
 $('#cueText').textContent=S.cues[s.k][age];
 $('#stagelabel').textContent=S.name+' · '+AGES[age].name+' · '+s.t;
}
function renderOpacity(){
 $('#photo').style.opacity=opacity;
 $('#opSlider').value=Math.round(opacity*100); $('#opSlider').style.setProperty('--p',Math.round(opacity*100)+'%');
 $$('#photoSeg button').forEach(b=>b.classList.toggle('on', Math.abs(+b.dataset.op-opacity)<.01));
}
function renderSubject(){
 const S=SUBJ[subj];
 $('#photo').src=S.img; $('#photo').alt=S.name+' photograph';
 $('#stage').style.setProperty('--ar',S.ar); $('.stagewrap').style.setProperty('--sar', subj==='owl'? '0.6654':'1.3327');
 $$('.subj').forEach(b=>b.setAttribute('aria-selected', b.dataset.subj===subj));
 buildOverlay();
}
function renderAge(){ $$('.age').forEach(b=>b.setAttribute('aria-checked', b.dataset.age===age)); }
function renderAll(){ renderAge(); renderSteps(); renderCue(); paintLayers(); renderOpacity(); renderStamps(); }

function setStep(i,sound=true){
 const n=AGES[age].steps.length; i=Math.max(0,Math.min(n-1,i));
 if(i!==step && sound) tick();
 step=i; renderSteps(); renderCue(); paintLayers();
}
function setSubject(s){ if(s===subj) return; subj=s; step=0; store.set('sc.subj',s); stopWarm(); renderSubject(); renderAll(); }
function setAge(a){ if(a===age){return} const k=AGES[age].steps[step].k; age=a; store.set('sc.age',a); const ns=AGES[age].steps; let i=ns.findIndex(x=>x.k===k); if(i<0) i=Math.min(step,ns.length-1); step=i; stopWarm(); renderAll(); }

/* ---------- stamps ---------- */
function renderStamps(){
 const st=store.get('sc.stamps',{});
 const keys=Object.keys(st);
 const btn=$('#stampBtn'); const key=subj+'|'+age;
 btn.classList.toggle('done', !!st[key]);
 btn.querySelector('span').textContent= st[key]? 'Drawn '+st[key]+'× in my sketchbook!' : 'I drew this in my sketchbook!';
 $('#stamps').innerHTML= keys.length? '<span>Sketchbook stamps:</span>'+keys.map(k=>{const [s,a]=k.split('|');return '<span class="chip">'+SUBJ[s].name+' · '+AGES[a].name+' <b>×'+st[k]+'</b></span>'}).join('') : '';
}
function stamp(){
 const st=store.get('sc.stamps',{}); const key=subj+'|'+age; st[key]=(st[key]||0)+1; store.set('sc.stamps',st);
 stampSound();
 const m=$('#stampmark'); m.querySelector('span').innerHTML='Sketchbook<br>stamp<br>'+SUBJ[subj].name;
 m.classList.remove('on'); void m.offsetWidth; m.classList.add('on');
 renderStamps();
}

/* ---------- warm-up ---------- */
let wuTimer=null, wuLeft=60;
function startWarm(){
 stopSpeak(); ac(); wuLeft=60; const W=SUBJ[subj].warm;
 $('#warmup').hidden=false; $('#wuText').textContent=W[0]; speak(W[0]); updateWu();
 clearInterval(wuTimer);
 wuTimer=setInterval(()=>{ wuLeft--; updateWu();
  if(wuLeft===40){$('#wuText').textContent=W[1]; speak(W[1]); tone(880,0,.3)}
  if(wuLeft===20){$('#wuText').textContent=W[2]; speak(W[2]); tone(880,0,.3)}
  if(wuLeft<=0){ stopWarm(); chime(); speak('Time to draw. Pick up your pencil and start whisper-light.'); }
 },1000);
}
function updateWu(){ $('#wuNum').textContent=Math.max(0,wuLeft); $('#wuFg').style.strokeDashoffset=(276.5*(1-wuLeft/60)).toFixed(1); }
function stopWarm(){ clearInterval(wuTimer); wuTimer=null; $('#warmup').hidden=true; }

/* ---------- credits ---------- */
function credits(){
 $('#sheet').innerHTML='<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits</h2><ul>'+CREDITS.map(c=>'<li><b>'+c.title+'</b> — '+c.artist+'. '+c.license+' (<a href="'+c.licurl+'" target="_blank" rel="noopener">license</a>). <a href="'+c.page+'" target="_blank" rel="noopener">Source</a>. Image '+c.note+' and resized for this app.</li>').join('')+'</ul><h3>About the drawing guides</h3><p class="cr-note">The shape, construction, contour and shading guides are drawn by this app over the photographs, as a way to learn to look closely. Studio Coach is a companion for drawing on real paper. Sounds are made in the browser, and read-aloud uses your device’s voice. Fonts: Fraunces and Nunito (SIL Open Font License).</p></div>';
 $('#modal').hidden=false;
}

/* ---------- events ---------- */
$$('.subj').forEach(b=>b.addEventListener('click',()=>{ac();setSubject(b.dataset.subj)}));
$$('.age').forEach(b=>b.addEventListener('click',()=>{ac();setAge(b.dataset.age)}));
$('#steps').addEventListener('click',e=>{const b=e.target.closest('.step'); if(b){ac();setStep(+b.dataset.i)}});
$('#scrub').addEventListener('input',e=>setStep(+e.target.value));
$('#prev').addEventListener('click',()=>{ac();setStep(step-1)});
$('#next').addEventListener('click',()=>{ac();setStep(step+1)});
$$('#photoSeg button').forEach(b=>b.addEventListener('click',()=>{opacity=+b.dataset.op; renderOpacity()}));
$('#opSlider').addEventListener('input',e=>{opacity=+e.target.value/100; renderOpacity()});
$('#speakBtn').addEventListener('click',()=>{ac(); if($('#speakBtn').classList.contains('speaking')) stopSpeak(); else speak($('#cueText').textContent)});
$('#warmBtn').addEventListener('click',()=>{ if($('#warmup').hidden) startWarm(); else stopWarm(); });
$('#wuSkip').addEventListener('click',()=>{stopWarm(); stopSpeak();});
$('#stampBtn').addEventListener('click',()=>{ac();stamp()});
$('#creditsBtn').addEventListener('click',credits);
$('#modal').addEventListener('click',e=>{ if(e.target===$('#modal')||e.target.closest('.mx')) $('#modal').hidden=true; });
document.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') setStep(step+1); if(e.key==='ArrowLeft') setStep(step-1); if(e.key==='Escape') $('#modal').hidden=true; });

renderSubject(); renderAll();
window.SC={setStep,setSubject,setAge,setOpacity(o){opacity=o;renderOpacity()},get state(){return {subj,age,step,opacity}}};
})();
