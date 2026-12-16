'use strict';
(function(){
const AR=509/590;
const H={mode:'brush',mudReady:false,clean:false,fed:new Set(),tack:[],box:null,mask:null,mud0:0,strokes:0};
const HELP={
 brush:'A good page or squire took care of the horses. This horse is dusty and muddy. Rub the horse with your finger to brush him clean! Brushing keeps his coat healthy and shiny.',
 feed:'Time to feed the horse! Horses eat hay and grain like oats, and they need lots of clean water. Drag each one to the horse, or just tap it.',
 saddle:'Now get the horse ready to ride. First the saddle cloth, then the saddle, then the bridle. Drag each one to the horse, or tap it.'};
const ITEMS={
 feed:[{id:'hay',name:'Hay',say:'Hay. Dried grass. Horses munch lots of it every day.',pic:hayPic()},{id:'oats',name:'Oats',say:'Oats. A grain that gives a working horse extra energy.',pic:oatsPic()},{id:'water',name:'Water',say:'Water. A horse drinks many buckets of water every day.',pic:waterPic()},{id:'apple',name:'Apple',say:'An apple. A sweet treat for a hard-working horse. Just a little!',pic:applePic(),extra:true}],
 saddle:[{id:'cloth',name:'Saddle cloth',say:'The saddle cloth goes on first, so the saddle won\'t rub his back.',pic:clothPic()},{id:'saddle',name:'Saddle',say:'The saddle. A knight\'s saddle had a high front and back to hold him steady.',pic:saddlePic()},{id:'bridle',name:'Bridle',say:'The bridle goes on his head, so the rider can gently guide him.',pic:bridlePic()}]
};
registerView('horse',{t:'Care for the Horse',ico:'i-horse',help:()=>HELP[H.mode],enter,fit,leave(){$('#hsCur').classList.remove('on')}});
function enter(){tabs($('#hsTabs'),[{id:'brush',ico:'i-brush',label:'Brush'},{id:'feed',ico:'i-bread',label:'Feed'},{id:'saddle',ico:'i-horse',label:'Saddle'}],H.mode,m=>{H.mode=m;setMode();speak(HELP[m],$('#helpBtn'))});
  if(H.clean)tabDone($('#hsTabs'),'brush');if(H.fed.size>=3)tabDone($('#hsTabs'),'feed');if(H.tack.length>=3)tabDone($('#hsTabs'),'saddle');
  fit();setMode()}
function fit(){const st=$('#hsStage'),{W,H:HH}=stageSize(st);const b=fitBox($('#hsBox'),AR,W,HH);H.box=b;
  ['#hsMud','#hsTack'].forEach(s=>sizeCanvas($(s)));
  const img=$('#hsImg');if(img.complete&&img.naturalWidth)prep();else img.onload=prep;}
function prep(){if(!H.mask){const img=$('#hsImg');const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d');x.drawImage(img,0,0);
   let d;try{d=x.getImageData(0,0,c.width,c.height)}catch(e){d=null}
   if(d){const p=d.data;for(let i=0;i<p.length;i+=4){const L=.3*p[i]+.59*p[i+1]+.11*p[i+2];const y=Math.floor(i/4/c.width)/c.height;const a=(L<62&&y<.97)?255:(L<85&&y<.97?120:0);p[i]=p[i+1]=p[i+2]=0;p[i+3]=a}x.putImageData(d,0,0)}else{x.clearRect(0,0,c.width,c.height);x.fillStyle='#000';x.beginPath();x.ellipse(c.width*.55,c.height*.45,c.width*.33,c.height*.16,0,0,7);x.fill()}
   H.mask=c}
  if(!H.clean){drawMud()}else{const {x,w,h}=sizeCanvas($('#hsMud'));x.clearRect(0,0,w,h)}
  drawTack()}
function drawMud(){const {x,w,h}=sizeCanvas($('#hsMud'));x.clearRect(0,0,w,h);const R=srand(7);
  const blob=(cx,cy,r,col,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.6,'rgba('+col+','+(a*.75)+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  const cols=['146,104,62','122,86,50','170,130,86','108,76,44'];
  // dust over the whole body
  for(let i=0;i<70;i++){blob(w*(.15+R()*.75),h*(.15+R()*.45),w*(.05+R()*.08),cols[i%4],.55)}
  // heavy mud on legs and belly
  for(let i=0;i<90;i++){const leg=[.29,.4,.73,.86][i%4];blob(w*(leg+(R()-.5)*.09),h*(.55+R()*.4),w*(.03+R()*.05),cols[(i+1)%4],.85)}
  for(let i=0;i<30;i++){blob(w*(.35+R()*.4),h*(.48+R()*.1),w*(.04+R()*.05),cols[(i+2)%4],.8)}
  // speckles
  for(let i=0;i<500;i++){x.fillStyle='rgba('+cols[i%4]+','+(.5+R()*.5)+')';x.beginPath();x.arc(w*(.1+R()*.85),h*(.1+R()*.88),1+R()*3,0,7);x.fill()}
  x.globalCompositeOperation='destination-in';x.drawImage(H.mask,0,0,w,h);x.globalCompositeOperation='source-over';
  H.mud0=countMud();H.mudReady=true;meter(0)}
function countMud(){const cv=$('#hsMud');const t=document.createElement('canvas');t.width=80;t.height=93;const x=t.getContext('2d');x.drawImage(cv,0,0,80,93);let n=0;try{const d=x.getImageData(0,0,80,93).data;for(let i=3;i<d.length;i+=4)if(d[i]>50)n++}catch(e){return 0}return n}
function meter(p){const m=$('#hsMeter');if(m)m.style.width=Math.round(p*100)+'%'}
/* brushing */
(function(){const cv=$('#hsMud');const box=$('#hsBox');let down=false,last=null;
 const pos=e=>{const r=box.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 box.addEventListener('pointerdown',e=>{if(CUR!=='horse'||H.mode!=='brush'||H.clean)return;unlockAudio();down=true;last=pos(e);try{box.setPointerCapture(e.pointerId)}catch(_){}scrub(last,last);cur(last)});
 box.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);scrub(last,p);last=p;cur(p)});
 const up=()=>{if(!down)return;down=false;$('#hsCur').classList.remove('on');check()};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 function cur(p){const c=$('#hsCur');c.classList.add('on');c.style.left=p.x+'px';c.style.top=p.y+'px'}
 let snd=0;
 function scrub(a,b){const x=cv.getContext('2d');const d=Math.min(2,devicePixelRatio||1);x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=Math.max(36,H.box.w*.11);x.strokeStyle='rgba(0,0,0,.55)';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x+.1,b.y);x.stroke();x.globalCompositeOperation='source-over';
   const now=performance.now();if(now-snd>130){snd=now;SFX.brush()}H.strokes++;if(H.strokes%14===0)check(true)}
})();
function check(quiet){if(H.clean||!H.mudReady)return;const n=countMud();const p=H.mud0?1-n/H.mud0:1;meter(Math.min(1,p/.9));
  if(p>.9){H.clean=true;const {x,w,h}=sizeCanvas($('#hsMud'));x.clearRect(0,0,w,h);meter(1);SFX.whinny();const r=$('#hsBox').getBoundingClientRect();sparkleAt(r.left+r.width*.5,r.top+r.height*.4,14);setTimeout(()=>sparkleAt(r.left+r.width*.25,r.top+r.height*.3,10),250);
   tabDone($('#hsTabs'),'brush');renderSide();say('All clean! Look how his black coat shines. He says thank you! Next, tap Feed.')}}
/* modes */
function setMode(){$('#hsCur').classList.remove('on');$('#hsGlow').classList.remove('on');$('#hsHint').textContent=H.mode==='brush'&&!H.clean?'Rub the horse to brush him clean':'';renderSide()}
function renderSide(){const b=$('#hsBody');const m=H.mode;
 if(m==='brush'){b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>Brush the horse</h2><p>Rub away the dust and mud. Brushing keeps a horse\'s coat clean and healthy.</p></div></div><div class="meter"><i id="hsMeter"></i></div>'+(H.clean?doneBox('Shiny and clean! Now feed him.','feed'):'<p style="font-size:15px;opacity:.8">Squires and pages groomed their knight\'s horses every day.</p>');bindSpeak(b,HELP.brush);meter(H.clean?1:Math.max(0,H.mud0?1-countMud()/H.mud0:0));bindNext(b);return}
 const list=ITEMS[m];const done=m==='feed'?H.fed:new Set(H.tack);
 b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>'+(m==='feed'?'Feed the horse':'Saddle up')+'</h2><p>'+(m==='feed'?'Drag or tap each food. Hay, oats, and water!':'First the cloth, then the saddle, then the bridle.')+'</p></div></div><div class="items">'+list.map(it=>'<div class="item'+(done.has(it.id)?' used':'')+'" data-id="'+it.id+'"><span class="it-pic">'+it.pic+'</span><b>'+it.name+'</b></div>').join('')+'</div>'+
  (m==='feed'&&H.fed.size>=3?doneBox('Full and happy! Now get him ready to ride.','saddle'):'')+(m==='saddle'&&H.tack.length>=3?doneBox('Ready to ride! A squire got his knight\'s horse ready like this.',null):'');
 bindSpeak(b,HELP[m]);bindNext(b);
 if(m==='saddle'){const nx=list.find(it=>!H.tack.includes(it.id));if(nx)b.querySelector('[data-id="'+nx.id+'"]').classList.add('next')}
 $$('.item',b).forEach(el=>{const it=list.find(i=>i.id===el.dataset.id);dragItem(el,(x,y,tap)=>use(it,el,x,y,tap))});
 const glow=$('#hsGlow');const z=m==='feed'?{l:2,t:12,w:20,h:24}:{l:30,t:18,w:40,h:36};glow.style.left=z.l+'%';glow.style.top=z.t+'%';glow.style.width=z.w+'%';glow.style.height=z.h+'%';glow.classList.toggle('on',!(m==='feed'?H.fed.size>=3:H.tack.length>=3))}
function doneBox(t,next){return '<div class="donebox"><svg class="ck"><use href="#i-check"/></svg><p>'+t+'</p></div>'+(next?'<button class="btn wide" data-next="'+next+'">Next <svg><use href="#i-right"/></svg></button>':'')}
function bindNext(b){$$('[data-next]',b).forEach(n=>onTap(n,()=>{SFX.tap();const t=$('#hsTabs [data-t="'+n.dataset.next+'"]');$$('#hsTabs .tab').forEach(x=>x.classList.toggle('on',x===t));H.mode=n.dataset.next;setMode();speak(HELP[H.mode],$('#helpBtn'))}))}
function use(it,el,x,y,tap){const m=H.mode;const box=$('#hsBox');const r=box.getBoundingClientRect();
 if(el.classList.contains('used'))return;
 if(!tap&&!inRect(x,y,box)){speak(it.say,el);return}
 if(m==='saddle'){const nx=ITEMS.saddle.find(i=>!H.tack.includes(i.id));if(nx.id!==it.id){SFX.wrong();el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),450);speak('Not yet. First the '+nx.name.toLowerCase()+'. '+nx.say,el);return}}
 const tx=m==='feed'?r.left+r.width*.1:r.left+r.width*.52,ty=m==='feed'?r.top+r.height*.28:r.top+r.height*.33;
 flyTo(el,tx,ty,'<span class="it-pic">'+it.pic+'</span>',()=>{
  if(m==='feed'){H.fed.add(it.id);it.id==='water'?SFX.gulp():SFX.munch();setTimeout(()=>SFX.snort(),700)}
  else{H.tack.push(it.id);it.id==='bridle'?SFX.buckle():SFX.leather();drawTack()}
  sparkleAt(tx,ty,8);el.classList.add('used');speak(it.say,el);
  const fin=m==='feed'?['hay','oats','water'].every(i=>H.fed.has(i)):H.tack.length>=3;
  if(fin){tabDone($('#hsTabs'),m);setTimeout(()=>{SFX.whinny();if(m==='saddle'){confetti(50);}checkAll()},900)}
  renderSide()})}
function checkAll(){if(H.clean&&H.fed.size>=3&&H.tack.length>=3&&!DONE.has('horse')){markDone('horse');toast('The horse is cared for! Well done, page.',3000)}}
/* tack drawn on canvas in image % coordinates */
function drawTack(){const {x,w,h}=sizeCanvas($('#hsTack'));x.clearRect(0,0,w,h);const X=p=>p/100*w,Y=p=>p/100*h;
 const has=id=>H.tack.includes(id);
 x.lineJoin='round';x.lineCap='round';
 if(has('cloth')){x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=8;x.shadowOffsetY=3;
   const g=x.createLinearGradient(0,Y(29),0,Y(48));g.addColorStop(0,'#b3261e');g.addColorStop(1,'#6e120d');x.fillStyle=g;
   x.beginPath();x.moveTo(X(40.5),Y(30.2));x.quadraticCurveTo(X(52),Y(32.6),X(64.5),Y(31.4));x.quadraticCurveTo(X(66.5),Y(40),X(65.2),Y(48));x.quadraticCurveTo(X(52),Y(49.5),X(40),Y(47));x.quadraticCurveTo(X(38.8),Y(38),X(40.5),Y(30.2));x.fill();x.restore();
   x.strokeStyle='#e3b54d';x.lineWidth=Math.max(2,w*.008);x.beginPath();x.moveTo(X(41),Y(45.4));x.quadraticCurveTo(X(52),Y(47.8),X(64.6),Y(46.4));x.stroke();
   x.setLineDash([2,4]);x.lineWidth=Math.max(1.5,w*.004);x.beginPath();x.moveTo(X(41.3),Y(44));x.quadraticCurveTo(X(52),Y(46.4),X(64.4),Y(45));x.stroke();x.setLineDash([]);
   // little gold cross badge
   x.fillStyle='#e3b54d';x.beginPath();x.arc(X(58.5),Y(41),w*.018,0,7);x.fill();x.fillStyle='#8a1a12';x.fillRect(X(58.5)-w*.004,Y(41)-w*.012,w*.008,w*.024);x.fillRect(X(58.5)-w*.012,Y(41)-w*.004,w*.024,w*.008)}
 if(has('saddle')){x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10;x.shadowOffsetY=4;
   // girth strap and stirrup
   x.strokeStyle='#3d2614';x.lineWidth=w*.022;x.beginPath();x.moveTo(X(47.5),Y(38));x.quadraticCurveTo(X(46.8),Y(48),X(46.4),Y(57.5));x.stroke();
   x.strokeStyle='#4a2f19';x.lineWidth=w*.012;x.beginPath();x.moveTo(X(52.5),Y(36));x.lineTo(X(52.8),Y(55));x.stroke();
   x.strokeStyle='#9a9a9a';x.lineWidth=w*.008;x.beginPath();x.moveTo(X(51),Y(55));x.lineTo(X(50.4),Y(59.5));x.lineTo(X(55.2),Y(59.5));x.lineTo(X(54.6),Y(55));x.closePath();x.stroke();
   const g=x.createLinearGradient(0,Y(21),0,Y(40));g.addColorStop(0,'#a8703c');g.addColorStop(.5,'#7a4a22');g.addColorStop(1,'#4b2b12');x.fillStyle=g;
   x.beginPath();x.moveTo(X(43),Y(31.5));x.quadraticCurveTo(X(43.6),Y(24),X(45.8),Y(21.6));x.quadraticCurveTo(X(47.8),Y(22.6),X(48),Y(28.4));x.quadraticCurveTo(X(53),Y(31.2),X(57.4),Y(28.6));x.quadraticCurveTo(X(58),Y(23),X(60.6),Y(22.4));x.quadraticCurveTo(X(62.4),Y(26),X(61.6),Y(32));
   x.quadraticCurveTo(X(61),Y(38),X(58.6),Y(40.6));x.lineTo(X(45.6),Y(40.6));x.quadraticCurveTo(X(43),Y(37),X(43),Y(31.5));x.fill();x.restore();
   x.strokeStyle='rgba(255,220,160,.35)';x.lineWidth=Math.max(1,w*.004);x.beginPath();x.moveTo(X(48.4),Y(29.4));x.quadraticCurveTo(X(53),Y(32),X(57),Y(29.6));x.stroke();
   x.strokeStyle='#2c180a';x.lineWidth=Math.max(1,w*.004);x.setLineDash([3,3]);x.beginPath();x.moveTo(X(45),Y(38.5));x.lineTo(X(59),Y(38.5));x.stroke();x.setLineDash([]);
   x.fillStyle='#e0b15a';[[45.9,23.6],[60.4,24.4]].forEach(([a,b])=>{x.beginPath();x.arc(X(a),Y(b),w*.007,0,7);x.fill()})}
 if(has('bridle')){x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=4;x.strokeStyle='#5a3418';x.lineWidth=Math.max(3,w*.012);
   x.beginPath();x.moveTo(X(19.6),Y(7.4));x.quadraticCurveTo(X(15),Y(17),X(9.4),Y(27));x.stroke(); // cheek
   x.beginPath();x.moveTo(X(11.6),Y(10.6));x.quadraticCurveTo(X(15.5),Y(8.6),X(19.6),Y(7.4));x.stroke(); // browband
   x.beginPath();x.moveTo(X(19.6),Y(7.4));x.quadraticCurveTo(X(21.6),Y(15),X(21),Y(23));x.stroke(); // throatlatch
   x.beginPath();x.moveTo(X(4.2),Y(22.4));x.quadraticCurveTo(X(8.5),Y(25),X(13.2),Y(23.4));x.stroke(); // noseband
   x.lineWidth=Math.max(2,w*.008);x.beginPath();x.moveTo(X(9.4),Y(27));x.quadraticCurveTo(X(24),Y(45),X(44),Y(29.5));x.stroke(); // reins
   x.fillStyle='#d9b45a';x.beginPath();x.arc(X(9.4),Y(27),w*.012,0,7);x.fill();x.fillStyle='#e8c46a';x.beginPath();x.arc(X(15.6),Y(9),w*.008,0,7);x.fill();x.restore()}
}
/* item pictures (drawn) */
function hayPic(){return '<svg viewBox="0 0 100 100"><defs><linearGradient id="hy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd27a"/><stop offset="1" stop-color="#b8923e"/></linearGradient></defs><rect x="12" y="34" width="76" height="48" rx="8" fill="url(#hy)" stroke="#8d6b26" stroke-width="2"/><g stroke="#9c7a30" stroke-width="1.4" opacity=".8"><path d="M16 44l20-4M30 52l26-6M50 60l30-6M18 66l24-3M44 72l30-4M60 42l22-3"/></g><path d="M28 34v48M72 34v48" stroke="#6b4f1c" stroke-width="3"/><g stroke="#e9cf78" stroke-width="2" stroke-linecap="round"><path d="M20 34l-6-12M30 34l-2-14M44 34l2-15M58 34l-1-13M70 34l5-12M82 34l7-10"/></g></svg>'}
function oatsPic(){return '<svg viewBox="0 0 100 100"><defs><linearGradient id="bk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b4422"/><stop offset=".5" stop-color="#9c6a38"/><stop offset="1" stop-color="#5a381a"/></linearGradient></defs><path d="M18 40h64l-7 46H25z" fill="url(#bk)" stroke="#3e2410" stroke-width="2"/><path d="M20 52h60M22 66h56M24 78h52" stroke="#3e2410" stroke-width="2.5" opacity=".7"/><ellipse cx="50" cy="40" rx="32" ry="8" fill="#d9bf86"/><g fill="#c9a965" stroke="#a5843f" stroke-width=".8">'+Array.from({length:16},(_,i)=>'<ellipse cx="'+(24+(i*37)%52)+'" cy="'+(34+(i*7)%10)+'" rx="4.2" ry="2" transform="rotate('+((i*47)%180)+' '+(24+(i*37)%52)+' '+(34+(i*7)%10)+')"/>').join('')+'</g></svg>'}
function waterPic(){return '<svg viewBox="0 0 100 100"><defs><linearGradient id="wb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b3a1e"/><stop offset=".5" stop-color="#8f6235"/><stop offset="1" stop-color="#4c2f16"/></linearGradient></defs><path d="M30 30c0-18 40-18 40 0" fill="none" stroke="#555" stroke-width="3"/><path d="M20 34h60l-6 52H26z" fill="url(#wb)" stroke="#3a2210" stroke-width="2"/><path d="M22 46h56M25 74h50" stroke="#777" stroke-width="4"/><ellipse cx="50" cy="34" rx="30" ry="7" fill="#4a90c2"/><ellipse cx="44" cy="33" rx="12" ry="2.5" fill="#bfe3f7" opacity=".7"/></svg>'}
function applePic(){return '<svg viewBox="0 0 100 100"><defs><radialGradient id="ap" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ff7a62"/><stop offset=".6" stop-color="#c8261b"/><stop offset="1" stop-color="#7d120c"/></radialGradient></defs><path d="M50 30c-10-8-34-4-34 20 0 22 16 36 26 36 4 0 6-2 8-2s4 2 8 2c10 0 26-14 26-36 0-24-24-28-34-20z" fill="url(#ap)"/><path d="M50 30c0-8 2-14 6-18" stroke="#5a3a1a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 20c8-8 18-6 22-2-6 6-14 8-22 2z" fill="#4f9a3a"/></svg>'}
function clothPic(){return '<svg viewBox="0 0 100 100"><defs><linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c33027"/><stop offset="1" stop-color="#701410"/></linearGradient></defs><path d="M12 26c24 6 52 6 76 0 4 18 4 34 0 52-24 6-52 6-76 0-4-18-4-34 0-52z" fill="url(#cl)" stroke="#4d0b08" stroke-width="2"/><path d="M14 70c24 5 48 5 72 0" stroke="#e3b54d" stroke-width="4" fill="none"/><circle cx="50" cy="48" r="9" fill="#e3b54d"/><path d="M50 41v14M43 48h14" stroke="#8a1a12" stroke-width="3.4"/></svg>'}
function saddlePic(){return '<svg viewBox="0 0 100 100"><defs><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b17a44"/><stop offset=".55" stop-color="#7a4a22"/><stop offset="1" stop-color="#4b2b12"/></linearGradient></defs><path d="M50 42v40" stroke="#3d2614" stroke-width="5"/><path d="M44 80h12l-1 8H45z" fill="none" stroke="#999" stroke-width="3"/><path d="M10 50c0-16 6-28 12-30 6 2 6 10 8 20 12 6 28 6 40 0 2-10 2-18 8-20 6 2 12 14 12 30 0 8-4 14-10 16H20c-6-2-10-8-10-16z" fill="url(#sd)" stroke="#2c180a" stroke-width="2"/><circle cx="22" cy="24" r="3" fill="#e0b15a"/><circle cx="78" cy="24" r="3" fill="#e0b15a"/></svg>'}
function bridlePic(){return '<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round"><path d="M38 14c8-6 20-6 28 0M66 14c4 16 2 30-6 44M38 14c-4 16-2 30 6 44M40 26h24M42 60c4 4 16 4 20 0" stroke="#5a3418" stroke-width="5"/><circle cx="44" cy="62" r="5" stroke="#d9b45a" stroke-width="3"/><circle cx="60" cy="62" r="5" stroke="#d9b45a" stroke-width="3"/><path d="M44 66c-14 10-24 18-30 26M60 66c14 10 24 18 30 26" stroke="#6b4022" stroke-width="3"/><circle cx="52" cy="26" r="3" fill="#e0b15a" stroke="none"/></svg>'}
})();
