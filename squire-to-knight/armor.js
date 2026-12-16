'use strict';
(function(){
const AR=960/1695;
const PARTS=[
 {id:'helmet',x:45,y:15,z:3.4,name:'Helmet',say:'The helmet protects the head. The part that lifts up in front is the visor, so the knight can see and breathe.'},
 {id:'breast',x:44,y:33,z:2.6,name:'Breastplate',say:'The breastplate covers the chest and protects the heart.'},
 {id:'pauldron',x:57,y:30,z:3.6,name:'Pauldron',say:'The pauldron covers the shoulder. Say it with me: pall-dron!'},
 {id:'vambrace',x:64,y:43,z:3.4,name:'Vambrace',say:'The vambrace covers the arm. The round piece at the elbow is called a couter.'},
 {id:'gauntlet',x:63,y:52.5,z:4,name:'Gauntlet',say:'The gauntlet is a metal glove that protects the hand.'},
 {id:'cuisse',x:55,y:57,z:3.6,name:'Cuisse',say:'The cuisse covers the thigh, the top of the leg. Say it: kwiss!'},
 {id:'greave',x:57,y:70,z:3.4,name:'Greave',say:'The greave covers the shin, the front of the lower leg.'},
 {id:'sabaton',x:56,y:82,z:3.6,name:'Sabaton',say:'The sabaton is a metal shoe that covers the foot.'}
];
const ORDER=['sabaton','greave','cuisse','breast','vambrace','gauntlet','helmet'];
const OSAY={sabaton:'Sabatons first, on the feet!',greave:'Then greaves on the shins.',cuisse:'Then cuisses on the thighs.',breast:'Then the breastplate.',vambrace:'Then the arm pieces.',gauntlet:'Then the gauntlets on the hands.',helmet:'And last of all, the helmet!'};
const RUST=[[45,15,6,7],[45,33,8,9],[36,29,5,5],[57,30,6,5],[32,43,4,9],[64,43,4,9],[45,47,9,5],[39,57,5,6],[55,57,5,6],[40,70,4,9],[57,70,4,9],[35,82,5,3],[56,82,5,3],[31,52,3,4],[63,52,3,4]];
const A={mode:'polish',clean:false,rust0:0,strokes:0,seen:new Set(),dressed:[]};
const HELP={polish:'A squire kept his knight\'s armor clean and bright, because rust could make the steel weak. Rub the rusty spots with your polishing cloth until the armor shines!',
 name:'Each piece of armor has a name. Tap a glowing dot to hear the name of that piece.',
 dress:'A squire helped his knight put on his armor. An old book from about 1450 tells the order: start at the feet and work up, and put the helmet on last! Tap the piece that goes on next.'};
registerView('armor',{t:'Polish the Armor',ico:'i-helm',help:()=>HELP[A.mode],enter,fit,leave(){$('#arCur').classList.remove('on')}});
function enter(){tabs($('#arTabs'),[{id:'polish',ico:'i-sparkle',label:'Polish'},{id:'name',ico:'i-tag',label:'Name it'},{id:'dress',ico:'i-helm',label:'Arm the knight'}],A.mode,m=>{A.mode=m;setMode();speak(HELP[m],$('#helpBtn'))});
 if(A.clean)tabDone($('#arTabs'),'polish');if(A.seen.size>=PARTS.length)tabDone($('#arTabs'),'name');if(A.dressed.length>=ORDER.length)tabDone($('#arTabs'),'dress');fit();setMode()}
function fit(){const {W,H}=stageSize($('#arStage'));fitBox($('#arBox'),AR,W,H);sizeCanvas($('#arRust'));if(!A.clean)drawRust();else{const {x,w,h}=sizeCanvas($('#arRust'));x.clearRect(0,0,w,h)}hots();crops()}
function drawRust(){const {x,w,h}=sizeCanvas($('#arRust'));x.clearRect(0,0,w,h);const R=srand(11);
 const cols=['150,62,22','172,84,38','128,52,20','190,110,58','104,48,22'];
 RUST.forEach(([cx,cy,rx,ry],k)=>{for(let i=0;i<26;i++){const a=R()*6.28,d=Math.sqrt(R());const px=w*(cx+Math.cos(a)*rx*d)/100,py=h*(cy+Math.sin(a)*ry*d)/100;const r=w*(.01+R()*.024);const g=x.createRadialGradient(px,py,0,px,py,r);const c=cols[(i+k)%5];g.addColorStop(0,'rgba('+c+',.95)');g.addColorStop(.6,'rgba('+c+',.6)');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
   for(let i=0;i<60;i++){const a=R()*6.28,d=Math.sqrt(R());x.fillStyle='rgba('+cols[i%5]+',.9)';x.beginPath();x.arc(w*(cx+Math.cos(a)*rx*d*1.1)/100,h*(cy+Math.sin(a)*ry*d*1.1)/100,.6+R()*2,0,7);x.fill()}});
 A.rust0=count();meter(0)}
function count(){const cv=$('#arRust');const t=document.createElement('canvas');t.width=56;t.height=99;const x=t.getContext('2d');x.drawImage(cv,0,0,56,99);let n=0;try{const d=x.getImageData(0,0,56,99).data;for(let i=3;i<d.length;i+=4)if(d[i]>40)n++}catch(e){return 0}return n}
function meter(p){const m=$('#arMeter');if(m)m.style.width=Math.round(p*100)+'%'}
(function(){const box=$('#arBox');let down=false,last=null,snd=0;const pos=e=>{const r=box.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 box.addEventListener('pointerdown',e=>{if(CUR!=='armor'||A.mode!=='polish'||A.clean)return;unlockAudio();down=true;last=pos(e);try{box.setPointerCapture(e.pointerId)}catch(_){}rub(last,last)});
 box.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);rub(last,p);last=p});
 const up=()=>{if(!down)return;down=false;$('#arCur').classList.remove('on');check()};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 function rub(a,b){const cv=$('#arRust'),x=cv.getContext('2d');const d=Math.min(2,devicePixelRatio||1);x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=Math.max(30,box.clientWidth*.14);x.strokeStyle='rgba(0,0,0,.5)';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x+.1,b.y);x.stroke();x.globalCompositeOperation='source-over';
  const c=$('#arCur');c.classList.add('on');c.style.left=b.x+'px';c.style.top=b.y+'px';const now=performance.now();if(now-snd>110){snd=now;SFX.rub()}
  if(Math.random()<.12){const r=box.getBoundingClientRect();sparkleAt(r.left+b.x,r.top+b.y,2)}A.strokes++;if(A.strokes%14===0)check()}
})();
function check(){if(A.clean||!A.rust0)return;const p=1-count()/A.rust0;meter(Math.min(1,p/.92));if(p>.92){A.clean=true;const {x,w,h}=sizeCanvas($('#arRust'));x.clearRect(0,0,w,h);SFX.shine();const r=$('#arBox').getBoundingClientRect();sparkleAt(r.left+r.width*.45,r.top+r.height*.3,16);setTimeout(()=>sparkleAt(r.left+r.width*.5,r.top+r.height*.65,12),250);tabDone($('#arTabs'),'polish');renderSide();say('It shines like a mirror! Good work, squire. Next, learn the names of the pieces.');fin()}}
function setMode(){$('#arCur').classList.remove('on');$('#arHint').textContent=A.mode==='polish'&&!A.clean?'Rub the rust to polish the armor':'';hots();renderSide()}
function hots(){const L=$('#arHots');L.innerHTML='';if(A.mode==='name'){L.innerHTML=PARTS.map(p=>'<button class="dot'+(A.seen.has(p.id)?' seen':'')+'" data-id="'+p.id+'" style="left:'+p.x+'%;top:'+p.y+'%" aria-label="'+p.name+'"></button>').join('');
  $$('.dot',L).forEach(d=>onTap(d,()=>{const p=PARTS.find(q=>q.id===d.dataset.id);SFX.clink();A.seen.add(p.id);d.classList.add('seen');$$('.lbl',L).forEach(l=>l.remove());const lb=document.createElement('div');lb.className='lbl';lb.style.left=p.x+'%';lb.style.top=p.y+'%';lb.textContent=p.name;L.appendChild(lb);speak(p.name+'. '+p.say,$('#helpBtn'));renderSide();if(A.seen.size>=PARTS.length){tabDone($('#arTabs'),'name');fin()}}))}
 else if(A.mode==='dress'){A.dressed.forEach(id=>{const p=PARTS.find(q=>q.id===id);const g=document.createElement('div');g.className='glow-part';g.style.left=p.x+'%';g.style.top=p.y+'%';g.style.width=(id==='breast'?22:id==='helmet'?16:12)+'%';g.style.height=(id==='breast'?12:7)+'%';L.appendChild(g)})}}
function crops(){$$('#arBody .crop').forEach(c=>{const p=PARTS.find(x=>x.id===c.dataset.id);const cw=c.clientWidth||60,ch=c.clientHeight||60;const IW=cw*p.z,IH=IW/AR;c.style.backgroundImage='url(assets/armor.jpg)';c.style.backgroundSize=IW+'px '+IH+'px';c.style.backgroundPosition=(-(p.x/100*IW-cw/2))+'px '+(-(p.y/100*IH-ch/2))+'px'})}
let shuffled=null;
function renderSide(){const b=$('#arBody');const m=A.mode;
 if(m==='polish'){b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>Polish the armor</h2><p>Rub away the rust with your cloth. A squire kept the steel bright and strong.</p></div></div><div class="meter"><i id="arMeter"></i></div>'+(A.clean?'<div class="donebox"><svg class="ck"><use href="#i-check"/></svg><p>Shining bright! Now learn the names.</p></div><button class="btn wide" data-next="name">Next <svg><use href="#i-right"/></svg></button>':'<button class="chip" id="arArmory" style="color:var(--ink);background:#fff;border-color:#e2d3b2"><span class="ci" style="background-image:url(assets/armory.jpg)"></span>A squire in the armory</button>');
  bindSpeak(b,HELP.polish);meter(A.clean?1:(A.rust0?Math.max(0,1-count()/A.rust0):0));const ab=$('#arArmory');if(ab)onTap(ab,()=>{SFX.tap();openPhoto('assets/armory.jpg','A squire in the armory','In this painting from the 1800s by J. Mathuysen, a young squire sits among helmets, shields and weapons. Squires spent many hours caring for their knight\'s armor.')})}
 else if(m==='name'){b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>Name the pieces</h2><p>Tap a glowing dot on the armor, or a little picture here. Found: '+A.seen.size+' of '+PARTS.length+'</p></div></div><div class="pieces">'+PARTS.map(p=>'<button class="piece'+(A.seen.has(p.id)?' used':'')+'" data-p="'+p.id+'"><span class="crop" data-id="'+p.id+'"></span>'+(A.seen.has(p.id)?p.name:'?')+'</button>').join('')+'</div>'+(A.seen.size>=PARTS.length?'<button class="btn wide" data-next="dress">Next: arm the knight <svg><use href="#i-right"/></svg></button>':'');
  bindSpeak(b,HELP.name);$$('.piece',b).forEach(el=>onTap(el,()=>{const p=PARTS.find(q=>q.id===el.dataset.p);SFX.tap();const d=$('#arHots .dot[data-id="'+p.id+'"]');if(d){d.dispatchEvent(new PointerEvent('pointerdown',{pointerId:99,clientX:0,clientY:0}));d.dispatchEvent(new PointerEvent('pointerup',{pointerId:99,clientX:0,clientY:0}))}}))}
 else{if(!shuffled){shuffled=[...ORDER].sort(()=>Math.random()-.5)}
  const nxt=ORDER[A.dressed.length];
  b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>Arm the knight</h2><p>From the feet up! Tap the piece that goes on next.</p></div></div><div class="order">'+ORDER.map((o,i)=>'<i class="'+(i<A.dressed.length?'ok':'')+'">'+(i+1)+'</i>').join('')+'</div><div class="pieces">'+shuffled.map(id=>{const p=PARTS.find(q=>q.id===id);return '<button class="piece'+(A.dressed.includes(id)?' used':'')+'" data-p="'+id+'"><span class="crop" data-id="'+id+'"></span>'+(id==='vambrace'?'Arm pieces':id==='sabaton'?'Sabatons':id==='greave'?'Greaves':id==='cuisse'?'Cuisses':id==='gauntlet'?'Gauntlets':p.name)+'</button>'}).join('')+'</div>'+
  (A.dressed.length>=ORDER.length?'<div class="donebox"><svg class="ck"><use href="#i-check"/></svg><p>Fully armed, from feet to helmet! You are a true squire.</p></div><button class="btn wide alt" id="arAgain" style="color:var(--ink);border-color:#cdb68a"><svg><use href="#i-reset"/></svg> Again</button>':'');
  bindSpeak(b,HELP.dress);
  $$('.piece',b).forEach(el=>onTap(el,()=>{const id=el.dataset.p;if(A.dressed.includes(id))return;const want=ORDER[A.dressed.length];
   if(id===want){A.dressed.push(id);SFX.clank();speak(OSAY[id],$('#helpBtn'));hots();renderSide();if(A.dressed.length>=ORDER.length){tabDone($('#arTabs'),'dress');setTimeout(()=>{SFX.fanfare();confetti(50);fin()},500)}}
   else{SFX.wrong();el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),450);speak(A.dressed.length===0?'Start at the feet! Which piece covers the feet?':'Not yet. Remember, we go from the feet up. '+(want==='helmet'?'The helmet goes on last.':''),el)}}));
  const ag=$('#arAgain');if(ag)onTap(ag,()=>{SFX.tap();A.dressed=[];shuffled=null;hots();renderSide()})}
 $$('[data-next]',b).forEach(n=>onTap(n,()=>{SFX.tap();const t=$('#arTabs [data-t="'+n.dataset.next+'"]');$$('#arTabs .tab').forEach(x=>x.classList.toggle('on',x===t));A.mode=n.dataset.next;setMode();speak(HELP[A.mode],$('#helpBtn'))}));
 crops()}
function fin(){if(A.clean&&A.seen.size>=PARTS.length&&A.dressed.length>=ORDER.length&&!DONE.has('armor')){markDone('armor');toast('The armor is ready! Well done, squire.',3000)}}
})();
