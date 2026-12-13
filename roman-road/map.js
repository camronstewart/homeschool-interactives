'use strict';
(()=>{
const MW=2400,MH=1468;
const PINS=[
 {id:'rome',x:1043,y:832,lab:'Rome',img:'assets/golden.jpg',t:'Rome and the Golden Milestone',when:'20 BC',w:'Rome was the heart of the empire. Emperor Augustus set up the Golden Milestone in the Forum, a column covered in gold-colored bronze. Romans thought of it as the place where the great roads began, and nearly 30 big highways ran out from Rome. That is why people still say, all roads lead to Rome. Only its base is left today.',cls:'rome'},
 {id:'appia',x:1290,y:858,lab:'Via Appia',img:'assets/appia3.jpg',t:'The Via Appia, Queen of Roads',when:'Begun 312 BC',w:'A Roman leader named Appius Claudius started this road in 312 BC. It ran south from Rome and later stretched all the way to Brundisium, a port on the heel of Italy\u2019s boot, about 335 miles. Its big, tight-fitting stones are still there, and you can walk on them today.'},
 {id:'paul',x:1105,y:985,lab:'Paul lands',img:'assets/appia2.jpg',t:'Paul walks the Via Appia',when:'Acts 28',w:'The Apostle Paul sailed to Italy and landed at Puteoli. Then he walked toward Rome on the Via Appia. Christians from Rome came out to meet him at Appii Forum and the Three Taverns. When Paul saw them, he thanked God and took courage. Acts 28, verses 13 to 15.'},
 {id:'beth',x:2132,y:1064,lab:'Bethlehem',img:'assets/bloch.jpg',t:'Jesus is born in Bethlehem',when:'Luke 2',w:'When Jesus was born, the land of Judea was ruled by Rome. Luke tells us that Caesar Augustus sent out a decree, and so Joseph and Mary traveled to Bethlehem, where Jesus was born. Luke 2, verses 1 to 7. The painting is The Shepherds and the Angel by Carl Bloch.'},
 {id:'nimes',x:668,y:716,lab:'Pont du Gard',img:'assets/pdg3.jpg',t:'The Pont du Gard, France',when:'About AD 40 to 60',w:'Near the town of N\u00eemes, Roman builders made a giant stone bridge that carried water, not people! It is three rows of arches tall, about 160 feet. You can build one yourself in The Aqueduct.',go:'aq',goLab:'Build an aqueduct'},
 {id:'brit',x:262,y:352,lab:'Britain',img:'assets/mile2.jpg',t:'Roman roads in Britain',when:'Far to the north',w:'Romans built roads even in faraway, rainy Britain, thousands of miles of them. Some English roads today still follow the old Roman ones. This Roman milestone stands beside a little church in Middleton, England.'},
 {id:'seg',x:280,y:972,lab:'Segovia',img:'assets/segovia.jpg',t:'The Aqueduct of Segovia, Spain',when:'About 2,000 years old',w:'In Spain, Romans stacked big granite blocks into tall arches, with no mortar holding them together! The aqueduct carried water to the town of Segovia, and it is still standing.'}
];
const stage=$('#mpStage'),map=$('#mpMap'),pins=$('#mpPins'),card=$('#mpCard');
let S=1,TX=0,TY=0,seen=new Set();
PINS.forEach(p=>{const b=document.createElement('button');b.className='mp-pin '+(p.cls||'');b.style.left=p.x+'px';b.style.top=p.y+'px';b.innerHTML='<span class="pp" style="background-image:url('+p.img+')"></span><span class="tick"></span><span class="lab">'+p.lab+'</span>';b.dataset.id=p.id;pins.appendChild(b);p.el=b;onTap(b,()=>openPin(p))});
function apply(){const r=stage.getBoundingClientRect();const mw=MW*S,mh=MH*S;
  TX=mw<=r.width?(r.width-mw)/2:clamp(TX,r.width-mw,0);TY=mh<=r.height?(r.height-mh)/2:clamp(TY,r.height-mh,0);
  map.style.transform='translate('+TX+'px,'+TY+'px) scale('+S+')';map.style.setProperty('--ps',(1/S).toFixed(3))}
function fit(){const r=stage.getBoundingClientRect();if(!r.width)return;S=Math.max(r.width/MW,r.height/MH);if(isPhone())S=Math.max(S,r.height/MH*1.15);
  centerOn(1000,820)}
function centerOn(x,y){const r=stage.getBoundingClientRect();TX=r.width/2-x*S;TY=r.height*0.42-y*S;apply()}
let drag=null;
stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,tx:TX,ty:TY,id:e.pointerId}});
stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;TX=drag.tx+e.clientX-drag.x;TY=drag.ty+e.clientY-drag.y;apply()});
const end=e=>{if(drag&&drag.id===e.pointerId)drag=null};stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
function openPin(p){SFX.tap();seen.add(p.id);p.el.classList.add('seen');$$('.mp-pin').forEach(x=>x.classList.toggle('on',x===p.el));
  card.hidden=false;card.innerHTML='<div class="pic" style="background-image:url('+p.img+')"></div><div class="body"><div class="when">'+p.when+'</div><h3>'+p.t+'</h3><p>'+p.w+'</p>'+(p.go?'<div><button class="btn go">'+p.goLab+'</button></div>':'')+'</div>'+speakBtnHTML()+'<button class="x" aria-label="Close"><svg><use href="#i-close"/></svg></button>';
  bindSpeak(card,p.t+'. '+p.w);onTap($('.x',card),()=>{card.hidden=true;stopSpeak();$$('.mp-pin').forEach(x=>x.classList.remove('on'))});
  onTap($('.pic',card),()=>openPhoto(p.img,p.t,p.w));if(p.go)onTap($('.go',card),()=>go(p.go));
  speak(p.t+'. '+p.w,$('.mini-speak',card));
  const r=stage.getBoundingClientRect();const sx=TX+p.x*S,sy=TY+p.y*S;if(sx<60||sx>r.width-60||sy<60||sy>r.height*0.55){TX+=r.width/2-sx;TY+=r.height*0.3-sy;apply()}
  if(seen.size===PINS.length&&!openPin.done){openPin.done=true;setTimeout(()=>{SFX.cheer();confetti(60);toast('You visited every place on the map!')},600)}}
registerView('map',{t:'All Roads to Rome',ico:'i-map',
 help:'Long ago, the Romans ruled lands all around the Mediterranean Sea. To hold it all together, they built roads, more than fifty thousand miles of them paved with stone! Every dark line on this map is a Roman road. Soldiers marched on them, merchants carried goods, and messengers hurried with news. Tap the glowing places to hear their stories. You can drag the map to see more.',
 enter(){requestAnimationFrame(fit);tbButton('i-photo','A Roman road map',()=>openPhoto('assets/tabula.jpg','The Peutinger Map','This long, skinny map shows Roman roads, towns, and the miles between them. It was copied by hand in the Middle Ages from a Roman map. Rome sits on her throne in the middle.'))},
 fit});
})();
