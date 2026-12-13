'use strict';
(()=>{
const IMG={src:'assets/study.jpg',w:2400,h:1088};
const LOOK_S=45;
const CHECK=[
 {t:'Adam lying on a green hill',x:.17,y:.6,r:.11},
 {t:'God flying, wrapped in a big red cloak',x:.73,y:.38,r:.17},
 {t:'Two fingers that almost touch',x:.385,y:.45,r:.045},
 {t:'God\u2019s white hair and beard',x:.585,y:.24,r:.045},
 {t:'Angels holding on to God',x:.8,y:.3,r:.1},
 {t:'A pale, cloudy sky',x:.33,y:.13,r:.09}
];
const KIDS=[['Luke','4','Point to the picture in your mind. Tell one thing you remember.'],['Ian','6','Tell three things you saw in the picture.'],['Eliza','8','Tell the whole picture, from left to right, in your own words. Then tell one thing you wonder about.']];
const WONDER=['Why do you think the fingers don\u2019t quite touch?','How do you think Adam feels as he wakes up to life?','Look at God\u2019s face. What do you think He is feeling?','The Bible says God created man in His own image. What does that tell you about you?','If you could ask Michelangelo one question, what would it be?'];
let curSay='',phase=0,timer=0,left=LOOK_S,box={};const checked=new Set();
function layout(){const st=$('#psStage').getBoundingClientRect();const pad=14;const s=Math.min((st.width-pad*2)/IMG.w,(st.height-pad*2)/IMG.h);box={w:IMG.w*s,h:IMG.h*s};box.x=(st.width-box.w)/2;box.y=(st.height-box.h)/2;
 [$('#psImg'),$('#psCover')].forEach(el=>Object.assign(el.style,{left:box.x+'px',top:box.y+'px',width:box.w+'px',height:box.h+'px'}));$('#psImg').style.backgroundImage='url('+IMG.src+')';
 $$('#psMarks .ps-ring').forEach(m=>place(m,CHECK[+m.dataset.i]))}
function place(m,c){m.style.left=(box.x+c.x*box.w)+'px';m.style.top=(box.y+c.y*box.h)+'px';const d=c.r*box.w*2;m.style.width=d+'px';m.style.height=d+'px'}
const PH=['Look','Tell','Look again','Wonder'];
function head(){return '<div class="ps-phase">'+PH.map((p,i)=>'<span class="'+(i===phase?'on':'')+'">'+p+'</span>').join('')+'</div>'}
function set(p){phase=p;clearInterval(timer);$('#psMarks').innerHTML='';const S=$('#psSide');let say='';
 $('#psCover').classList.toggle('on',p===1);
 if(p===0){left=LOOK_S;say='Picture study. This is The Creation of Adam, by Michelangelo. Look at it very carefully, for as long as you can. Look at the people, the hands, the colors, and the faces. Soon we will hide it, and you will tell what you saw.';
  S.innerHTML=head()+'<h3>Look closely</h3><p>This is <b>The Creation of Adam</b>, painted by Michelangelo around 1511. Look at the people, the hands, the colors, and the faces. Try to remember everything!</p><div class="ps-timer"><i id="psBar"></i></div><p id="psLeft" style="font-weight:800">'+left+' seconds of looking</p><div class="grow"></div><div style="display:flex;gap:10px;align-items:center">'+speakBtnHTML('mini-speak big')+'<button class="btn gold" id="psGo">I\u2019m ready <svg><use href="#i-right"/></svg></button></div>';
  timer=setInterval(()=>{left--;const b=$('#psBar');if(b)b.style.width=(100*(1-left/LOOK_S))+'%';const l=$('#psLeft');if(l)l.textContent=left>0?left+' seconds of looking':'Ready when you are!';if(left<=0){clearInterval(timer);SFX.bell()}},1000);
  onTap($('#psGo'),()=>{SFX.hush();set(1)})}
 else if(p===1){say='The picture is hidden! Now tell what you saw. Tap your name to hear what to do.';
  S.innerHTML=head()+'<h3>Tell what you saw</h3><p>The picture is hidden. Take turns telling everything you remember. Tap your name.</p><div class="ps-chips">'+KIDS.map((k,i)=>'<button class="ps-chip" data-i="'+i+'"><span class="who">'+k[0]+'</span>'+k[2]+'</button>').join('')+'</div><p style="font-size:13px;opacity:.85">Grown-ups: just listen. No corrections. Write down a sentence or two if you like.</p><div class="grow"></div><div style="display:flex;gap:10px;align-items:center">'+speakBtnHTML('mini-speak big')+'<button class="btn gold" id="psGo">Look again <svg><use href="#i-eye"/></svg></button></div>';
  $$('#psSide .ps-chip').forEach(b=>onTap(b,()=>{SFX.tap();const k=KIDS[+b.dataset.i];speak(k[0]+', '+k[2],b)}));
  onTap($('#psGo'),()=>{SFX.chime();set(2)})}
 else if(p===2){say='Here it is again! Did you remember these things? Tap each one you remembered, and it will light up in the picture.';
  S.innerHTML=head()+'<h3>Did you remember\u2026</h3><p>Tap each thing you remembered. It will light up in the picture.</p><div class="ps-chips">'+CHECK.map((c,i)=>'<button class="ps-chip'+(checked.has(i)?' on':'')+'" data-i="'+i+'"><svg><use href="#i-check"/></svg>'+c.t+'</button>').join('')+'</div><div class="grow"></div><div style="display:flex;gap:10px;align-items:center">'+speakBtnHTML('mini-speak big')+'<button class="btn gold" id="psGo">Wonder <svg><use href="#i-right"/></svg></button></div>';
  $$('#psSide .ps-chip').forEach(b=>onTap(b,()=>{const i=+b.dataset.i;SFX.find();checked.add(i);b.classList.add('on');$('#psMarks').innerHTML='';const m=document.createElement('div');m.className='ps-ring';m.dataset.i=i;$('#psMarks').appendChild(m);place(m,CHECK[i]);speak(CHECK[i].t,b)}));
  onTap($('#psGo'),()=>{SFX.tap();set(3)})}
 else{say='Let\u2019s wonder together. Tap a question and talk about it. There are no wrong answers.';
  S.innerHTML=head()+'<h3>Let\u2019s wonder</h3><p>Tap a question and talk about it together. There are no wrong answers.</p><div class="ps-chips">'+WONDER.map((w,i)=>'<button class="ps-chip" data-i="'+i+'"><svg><use href="#i-star"/></svg>'+w+'</button>').join('')+'</div><div class="bc-verse" style="color:var(--ink)">\u201cSo God created man in his own image\u2026\u201d<cite>Genesis 1:27 (KJV)</cite></div><div class="grow"></div><div style="display:flex;gap:10px;align-items:center">'+speakBtnHTML('mini-speak big')+'<button class="btn gold" id="psGo">All done <svg><use href="#i-check"/></svg></button></div>';
  $$('#psSide .ps-chip').forEach(b=>onTap(b,()=>{SFX.tap();b.classList.add('on');speak(WONDER[+b.dataset.i],b)}));
  onTap($('#psGo'),()=>{SFX.cheer();confetti(70);speak('Wonderful looking and telling! You studied a picture just like an artist. Tonight, tell someone in your family about The Creation of Adam.');setTimeout(()=>{if(CUR==='study')set(0)},5200)})}
 bindSpeak(S,say);curSay=say;return say}
let say0='';
registerView('study',{t:'Picture Study',ico:'i-frame',help:()=>curSay,heard:true,
 enter(){requestAnimationFrame(()=>{layout();const s=set(phase===3?0:phase);setTimeout(()=>{if(CUR==='study')speak(s,$('#psSide .mini-speak'))},300)})},leave(){clearInterval(timer)},fit:layout});
$('#psImg').addEventListener('pointerdown',()=>{});
})();
