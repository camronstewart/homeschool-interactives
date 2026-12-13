'use strict';
/* ===== 3. Big clock towers ===== */
const TOWERS=[
 {id:'bigben',name:'Big Ben',sub:'Elizabeth Tower \u00b7 London, England',img:'bigben-tower.jpg',thumb:'t-bigben.jpg',pos:'center top',
  facts:['\u201cBig Ben\u201d is really the name of the giant bell inside. The tower is called the Elizabeth Tower.','Each of its four clock faces is about 23 feet (7 meters) across. The numbers are about 2 feet tall.','Most clocks write 4 as IIII. Big Ben writes it IV!'],
  say:'Big Ben. Big Ben is really the name of the giant bell inside. The tower is called the Elizabeth Tower. Each of its four clock faces is about twenty three feet across, and the numbers are about two feet tall. Most clocks write four as I I I I, but Big Ben writes it I V. Tap Find the number to hunt for numbers on the clock face.',
  act:[{k:'find',ico:'i-clock',label:'Find the number'},{k:'chime',ico:'i-bell',label:'Hear it chime'}]},
 {id:'slc',name:'Salt Lake City & County Building',sub:'Salt Lake City, Utah',img:'slc-tower.jpg',thumb:'slc-tower.jpg',pos:'center 8%',
  facts:['This sandstone building with a tall clock tower was finished in 1894, just a few years before Utah became a state.','After statehood, lawmakers met here until the big State Capitol was finished in 1915.','Look near the top of the tower: there are clock faces on the sides, and the numbers around them look Roman, too!'],
  say:'The Salt Lake City and County Building. This stone building with a tall clock tower was finished in 1894, a few years before Utah became a state. After statehood, lawmakers met here until the big State Capitol was finished in 1915. Look near the top of the tower. There are clock faces on the sides, and the numbers around them look Roman, too. Tap Zoom in to look closer.',
  act:[{k:'zoom',ico:'i-photo',label:'Zoom in on the clock'}]},
 {id:'venice',name:"St. Mark's Clock Tower",sub:'Venice, Italy',img:'venice-tower.jpg',thumb:'venice-tower.jpg',pos:'center 20%',
  facts:['It was finished in 1499, on the edge of St. Mark\u2019s Square. Its blue and gold dial counts 24 hours in Roman numerals.','Above the arch, little windows show the hour in Roman numerals and the minutes in plain numbers. This photo says V and 10!','A big bell on the roof is struck by two bronze figures.'],
  say:"Saint Mark's Clock Tower in Venice. It was finished in 1499 on the edge of Saint Mark's Square. Its blue and gold dial counts twenty four hours in Roman numerals. Look above the arch. Little windows show the hour in Roman numerals, and the minutes in plain numbers. In this photo they say V, and ten. A big bell on the roof is struck by two bronze figures.",
  link:{href:'../venice/',label:'Visit Venice by Gondola!'},act:[]},
 {id:'indep',name:'Independence Hall Clock',sub:'Philadelphia, Pennsylvania',img:'indep-clock.jpg',thumb:'indep-clock.jpg',pos:'center',
  facts:['This tower clock belongs to Independence Hall, where the Declaration of Independence was signed.','The photo was taken from inside the tower. We are looking at the clock face from behind!','The numbers are Roman numerals, too.'],
  say:'The clock of Independence Hall in Philadelphia, where the Declaration of Independence was signed. This photo was taken from inside the tower. We are looking at the clock face from behind! The numbers are Roman numerals, too.',
  link:{href:'../liberty-hall/',label:'Visit Liberty Hall, 1776'},act:[]}
];
let TW={i:0};
const TWV=$('#v-towers');
TWV.innerHTML='<div class="tw-wrap"><nav class="tw-rail" id="twRail"></nav><section class="tw-photo wood" id="twPhoto"><div class="tw-img" id="twImg"></div><div class="tw-credit" id="twCredit"></div></section><aside class="tw-info panel" id="twInfo"></aside><div class="tw-find" id="twFind" hidden></div></div>';
function twCredit(file){const c=(window.CREDITS||[]).find(x=>x.file===file);if(!c)return '';const a=(c.artist||'').replace(/\s+from\s.*$/,'').replace(/\u00a0/g,' ').trim();return 'Photo: '+a+' \u00b7 '+c.license+(c.note?' \u00b7 '+c.note:'')}
function twRender(){const T=TOWERS[TW.i];
  $('#twRail').innerHTML=TOWERS.map((t,i)=>'<button class="tw-th'+(i===TW.i?' on':'')+'" data-i="'+i+'" aria-label="'+t.name+'"><span style="background-image:url(assets/'+t.thumb+');background-position:'+t.pos+'"></span><b>'+t.name.replace("Salt Lake City & County Building",'SLC City & County').replace(' Clock Tower','').replace(' Clock','')+'</b></button>').join('');
  $$('#twRail .tw-th').forEach(b=>onTap(b,()=>{TW.i=+b.dataset.i;SFX.ding(660+TW.i*110);twRender();speak(TOWERS[TW.i].say,null,{rate:.92})}));
  const im=$('#twImg');im.style.backgroundImage='url(assets/'+T.img+')';im.className='tw-img';im.style.backgroundPosition='center';
  $('#twCredit').textContent=twCredit(T.img);
  const inf=$('#twInfo');
  inf.innerHTML='<div class="tw-head">'+speakBtnHTML('mini-speak big')+'<div><h2>'+T.name+'</h2><div class="tw-sub">'+T.sub+'</div></div></div><ul>'+T.facts.map(f=>'<li>'+f+'</li>').join('')+'</ul><div class="bar tw-acts">'+
   T.act.map(a=>'<button class="btn" data-k="'+a.k+'"><svg><use href="#'+a.ico+'"/></svg>'+a.label+'</button>').join('')+(T.link?'<a class="btn ghost" href="'+T.link.href+'">'+T.link.label+'</a>':'')+'</div>';
  bindSpeak(inf,T.say,{rate:.92});
  $$('[data-k]',inf).forEach(b=>onTap(b,()=>{const k=b.dataset.k;
    if(k==='find')twFindStart();
    else if(k==='chime'){SFX.tap();chimeHour(3)}
    else if(k==='zoom'){openPhoto('assets/slc-clock.jpg','A closer look','This is the clock on the tower, zoomed in. The photo was taken from far away, so it is a little blurry. Can you see dark numbers around the white face?')}}));
}
/* find-the-number game on the real Big Ben face photo */
let FD={q:[],i:0,ok:0};
function twFindStart(){FD.q=shuffle([12,4,8,6,3,9,10,2]).slice(0,5);FD.i=0;FD.ok=0;
  const f=$('#twFind');f.hidden=false;
  f.innerHTML='<div class="fd-bar"><div class="fd-prompt panel" id="fdPrompt"></div><button class="btn ghost" id="fdClose"><svg><use href="#i-close"/></svg>Done</button></div><div class="fd-img" id="fdImg"><div class="fd-pic" id="fdPic" style="background-image:url(assets/bigben-face.jpg)"></div><div class="fd-ring" id="fdRing" hidden></div></div><div class="fd-credit">'+twCredit('bigben-face.jpg')+'</div>';
  onTap($('#fdClose'),()=>{f.hidden=true;SFX.tap()});
  const pic=$('#fdPic');
  pic.addEventListener('pointerup',e=>{if(Date.now()-lastGo<320)return;fdTap(e)});
  fdAsk()}
function fdAsk(){const n=FD.q[FD.i];const t=clockRoman(n,false);
  $('#fdPrompt').innerHTML='<span>Find the number</span> <b class="roman">'+t+'</b>'+(n===4?' <small>(Big Ben writes four as IV)</small>':'');
  $('#fdRing').hidden=true;
  speak('Can you find '+numWord(n)+'? '+t.split('').join(' ')+(n===4?'. Big Ben writes four as I V.':'.'),null,{rate:.95})}
function fdTap(e){if(FD.busy)return;const pic=$('#fdPic'),r=pic.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,rad=Math.hypot(x,y);
  const ang=(Math.atan2(x,-y)*180/Math.PI+360)%360,n=Math.round(ang/30)||12,want=FD.q[FD.i];
  if(rad<.17||rad>.42){SFX.tap();toast('Look for the big numbers in the ring.');return}
  const pos=nn=>({x:.5+Math.sin(nn*Math.PI/6)*.3,y:.5-Math.cos(nn*Math.PI/6)*.3});
  const ring=$('#fdRing');
  if(n===want){const p=pos(n);ring.hidden=false;ring.style.left=p.x*100+'%';ring.style.top=p.y*100+'%';ring.className='fd-ring ok';FD.ok++;SFX.good();FD.busy=true;
    speak('Yes! '+clockRoman(n,false).split('').join(' ')+'.',null);
    setTimeout(()=>{FD.busy=false;FD.i++;if(FD.i>=FD.q.length){confetti(60);SFX.cheer();$('#fdPrompt').innerHTML='<b>You found them all! \u2605</b>';speak('You found them all! Great looking.',null);ring.hidden=true}else fdAsk()},1600)}
  else{SFX.oops();const p=pos(n);ring.hidden=false;ring.style.left=p.x*100+'%';ring.style.top=p.y*100+'%';ring.className='fd-ring no';setTimeout(()=>{ring.hidden=true},900);
    toast('That one is <b class="roman">'+clockRoman(n,false)+'</b>. Keep looking for <b class="roman">'+clockRoman(want,false)+'</b>!',2000)}}
registerView('towers',{t:'Big Clock Towers',ico:'i-tower',help:()=>TOWERS[TW.i].say,enter(){$('#twFind').hidden=true;twRender()},leave(){stopChime()},fit(){}});
