'use strict';
(()=>{
const R=[
 {img:'spy-adam.jpg',w:2400,h:1600,x:.466,y:.47,r:.05,t:'Two pointing fingers',q:'Can you find two fingers that almost touch?',f:'You found it! God reaches out to give life to Adam. Their fingers almost touch, but not quite.'},
 {img:'spy-flood.jpg',w:2400,h:1145,x:.426,y:.15,r:.07,t:'Noah\'s ark',q:'Can you find Noah\'s ark?',f:'There it is! Michelangelo painted the ark like a big wooden house floating on the water.'},
 {img:'spy-sun.jpg',w:2400,h:1105,x:.40,y:.08,r:.08,t:'The sun',q:'Can you find the golden sun?',f:'Yes! God points, and the great golden sun appears to rule the day.'},
 {img:'spy-sun.jpg',w:2400,h:1105,x:.05,y:.82,r:.07,t:'Green plants',q:'Now find the little green plants.',f:'Good looking! God is making the plants grow, here in the corner.'},
 {img:'spy-fall.jpg',w:1758,h:770,x:.53,y:.55,r:.06,t:'The serpent',q:'Can you find the serpent coiled around the tree?',f:'You found the serpent, twisting around the tree in the Garden of Eden.'},
 {img:'spy-fall.jpg',w:1758,h:770,x:.59,y:.1,r:.06,t:'The angel in red',q:'Can you find the angel dressed in red?',f:'There is the angel, sent to guide Adam and Eve out of the garden.'},
 {img:'pro-jonah.jpg',w:900,h:895,x:.80,y:.40,r:.12,t:'The great fish',q:'Can you find Jonah\'s great fish?',f:'Yes! The great fish is right beside Jonah, with its big round eye.'},
 {img:'pro-daniel.jpg',w:900,h:899,x:.49,y:.62,r:.1,t:'A helper',q:'Can you find the little boy holding up Daniel\'s book?',f:'You found him! He is working hard to hold up that big, heavy book.'}
];
let k=0,miss=0,box={x:0,y:0,w:0,h:0},done=false;
function layout(){const st=$('#spStage').getBoundingClientRect();const r=R[k];const pad=14;const s=Math.min((st.width-pad*2)/r.w,(st.height-pad*2)/r.h);
 box={w:r.w*s,h:r.h*s};box.x=(st.width-box.w)/2;box.y=(st.height-box.h)/2;
 Object.assign($('#spImg').style,{left:box.x+'px',top:box.y+'px',width:box.w+'px',height:box.h+'px',backgroundImage:'url(assets/'+r.img+')'});
 $$('#spMarks .sp-ring,#spMarks .sp-hint').forEach(m=>place(m,r))}
function place(m,r){m.style.left=(box.x+r.x*box.w)+'px';m.style.top=(box.y+r.y*box.h)+'px';const d=r.r*box.w*2.2;m.style.width=d+'px';m.style.height=d+'px'}
function lens(r){const L=200;const zoom=L/(r.r*r.w*2.4);const bw=r.w*zoom,bh=r.h*zoom;return 'background-image:url(assets/'+r.img+');background-size:'+bw+'px '+bh+'px;background-position:'+(L/2-r.x*bw)+'px '+(L/2-r.y*bh)+'px'}
function side(){const r=R[k];$('#spSide').innerHTML='<div class="sp-lens" style="'+lens(r)+'"></div><div class="txt"><h3>'+(done?'Found it!':'I spy\u2026')+'</h3><p>'+(done?r.f:r.q)+'</p></div><div class="sp-prog">'+R.map((_,i)=>'<i class="'+(i<k||(i===k&&done)?'done':i===k?'cur':'')+'"></i>').join('')+'</div><div class="grow"></div>'+
  '<div style="display:flex;gap:10px;align-items:center">'+speakBtnHTML('mini-speak big')+(done?'<button class="btn gold" id="spNext">'+(k===R.length-1?'Play again':'Next')+' <svg><use href="#i-right"/></svg></button>':'')+'</div>';
 // fix lens scale for actual lens size
 const le=$('.sp-lens'),L=le.clientWidth||200;if(L!==200){const zoom=L/(r.r*r.w*2.4),bw=r.w*zoom,bh=r.h*zoom;le.style.backgroundSize=bw+'px '+bh+'px';le.style.backgroundPosition=(L/2-r.x*bw)+'px '+(L/2-r.y*bh)+'px'}
 bindSpeak($('#spSide'),done?r.f:'I spy. '+r.q);
 if(done)onTap($('#spNext'),()=>{SFX.tap();if(k===R.length-1)k=0;else k++;start()})}
function start(){done=false;miss=0;$('#spMarks').innerHTML='';layout();side();setTimeout(()=>{if(CUR==='spy'&&!done)speak('I spy. '+R[k].q,$('#spSide .mini-speak'))},300)}
$('#spImg').addEventListener('pointerup',e=>{if(done)return;unlockAudio();const r=R[k];const b=$('#spImg').getBoundingClientRect();const px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height;
 const d=Math.hypot((px-r.x)*r.w,(py-r.y)*r.h)/r.w;
 if(d<=r.r*1.35){done=true;SFX.find();$('#spMarks').innerHTML='';const m=document.createElement('div');m.className='sp-ring';$('#spMarks').appendChild(m);place(m,r);side();speak(r.f,$('#spSide .mini-speak'));if(k===R.length-1){setTimeout(()=>{SFX.cheer();confetti(80);toast('You found everything! \u2b50',2600)},600)}}
 else{miss++;SFX.oops();const st=$('#spStage').getBoundingClientRect();const m=document.createElement('div');m.className='sp-miss';m.style.left=(e.clientX-st.left)+'px';m.style.top=(e.clientY-st.top)+'px';$('#spMarks').appendChild(m);setTimeout(()=>m.remove(),800);
  if(miss===3){const h=document.createElement('div');h.className='sp-hint';$('#spMarks').appendChild(h);place(h,r);speak('Here is a hint. Look inside the dashed circle.')}else if(miss<3)toast('Keep looking!',1200)}});
registerView('spy',{t:'I Spy',ico:'i-glass',help:'I spy! Look at the little round picture. It is a close-up of something hiding in the big painting. Find it and tap it!',heard:true,enter(){requestAnimationFrame(start)},fit(){layout();side()}});
})();
