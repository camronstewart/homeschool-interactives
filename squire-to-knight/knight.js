'use strict';
(function(){
const ACC_AR=960/1649;
const NAMES=['Eliza','Ian','Luke','Theo','Mom','Dad'];
const GIRLS=['Eliza','Mom'];
const VIRT=[['the Brave','i-shield'],['the True','i-check'],['the Kind','i-heart'],['the Faithful','i-sword'],['the Helper','i-bread']];
const K={step:'vigil',lit:0,name:null,title:'Sir',virtue:null,taps:new Set()};
const HELP={vigil:'Knighting Day is coming! Long ago, a squire was often made a knight at a great feast, like Christmas or Easter. The night before, he kept a vigil: he stayed in the chapel all night, praying. Tap each candle to light it.',
 name:'Who is being knighted today? Tap your name. Then choose the virtue you want to be known for.',
 dub:'Kneel down, squire. The sword will gently touch one shoulder, then the other. This is called the accolade, or dubbing. Tap each glowing shoulder.',
 cert:''};
registerView('knight',{t:'Knighting Day',ico:'i-crown',help:()=>K.step==='cert'?certText():HELP[K.step],enter(){if(K.step==='cert')K.step='name';render()},fit(){if(K.step==='dub')fitAcc()}});
function render(){const w=$('#knWrap');K.taps.clear();
 if(K.step==='vigil'){w.innerHTML='<div class="kn-scene"><div class="kn-bg" id="knBg" style="background-image:url(assets/vigil.jpg);background-position:center 35%;--b:'+(.3+K.lit*.23)+'"></div><div class="candles">'+[0,1,2].map(i=>'<button class="candle'+(i<K.lit?' lit':'')+'" aria-label="Candle"><i class="halo"></i><i class="wax"></i><i class="wick"></i><i class="flame"></i></button>').join('')+'</div><div class="kn-panel side-r scrolly"><div class="say-row" style="display:flex;gap:12px;align-items:flex-start">'+speakBtnHTML()+'<div><h2>The night before: the vigil</h2><p id="knTxt">Light the candles in the chapel. Tap each one.</p></div></div></div></div>';
  bindSpeak(w,HELP.vigil);
  $$('.candle',w).forEach((c,i)=>onTap(c,()=>{if(c.classList.contains('lit'))return;c.classList.add('lit');K.lit++;SFX.candle();$('#knBg').style.setProperty('--b',.3+K.lit*.23);
   if(K.lit>=3){setTimeout(()=>{SFX.bell();$('#knTxt').innerHTML='The squire prayed through the night and asked God to help him be a good knight. In this painting by Edmund Blair Leighton, called The Dedication, a knight offers his sword at the altar.';
    const p=$('.kn-panel',w);const bt=document.createElement('button');bt.className='btn wide';bt.innerHTML='Morning has come <svg><use href="#i-right"/></svg>';p.appendChild(bt);onTap(bt,()=>{SFX.tap();K.step='name';render();speak(HELP.name,$('#helpBtn'))});
    speak('The squire prayed through the night and asked God to help him be a good knight. Morning has come!',$('.kn-panel .mini-speak'))},500)}}));
  if(K.lit>=3){K.lit=0;render()}
 }
 else if(K.step==='name'){w.innerHTML='<div class="kn-scene"><div class="kn-bg" style="background-image:url(assets/hero.jpg);background-position:center 40%;--b:.45"></div><div class="kn-panel scrolly"><div style="display:flex;gap:12px;align-items:flex-start">'+speakBtnHTML()+'<div><h2>Who will be knighted?</h2><p>Tap your name.</p></div></div><div class="choices" id="knNames">'+NAMES.map(n=>'<button class="choice'+(K.name===n?' on':'')+'" data-n="'+n+'">'+n+'</button>').join('')+'</div><div class="choices" id="knTitle" style="'+(K.name?'':'display:none')+'"><button class="choice'+(K.title==='Sir'?' on':'')+'" data-t="Sir">Sir</button><button class="choice'+(K.title==='Dame'?' on':'')+'" data-t="Dame">Dame</button></div><p style="'+(K.name?'':'display:none')+'" id="knVq">Which virtue will you be known for?</p><div class="choices" id="knVirt" style="'+(K.name?'':'display:none')+'">'+VIRT.map(([v,ic])=>'<button class="choice'+(K.virtue===v?' on':'')+'" data-v="'+v+'" style="display:flex;align-items:center;gap:8px"><svg style="width:24px;height:24px;color:#b8892e"><use href="#'+ic+'"/></svg>'+v.replace('the ','')+'</button>').join('')+'</div><button class="btn wide" id="knGo" '+(K.name&&K.virtue?'':'disabled')+'>Kneel for the accolade <svg><use href="#i-sword"/></svg></button></div></div>';
  bindSpeak(w,HELP.name);
  $$('#knNames .choice').forEach(b=>onTap(b,()=>{SFX.tap();K.name=b.dataset.n;K.title=GIRLS.includes(K.name)?'Dame':'Sir';render();speak(K.title+' '+K.name+'! Which virtue will you be known for? The brave, the true, the kind, the faithful, or the helper?',$('#helpBtn'))}));
  $$('#knTitle .choice').forEach(b=>onTap(b,()=>{SFX.tap();K.title=b.dataset.t;render();speak(K.title==='Dame'?'Dame. Today, a woman can be honored with the title Dame.':'Sir.',$('#helpBtn'))}));
  $$('#knVirt .choice').forEach(b=>onTap(b,()=>{SFX.tap();K.virtue=b.dataset.v;render();speak(K.title+' '+K.name+' '+K.virtue+'. Now tap kneel!',$('#helpBtn'))}));
  onTap($('#knGo'),()=>{if(!K.name||!K.virtue)return;SFX.tap();K.step='dub';render();speak(HELP.dub,$('#helpBtn'))});
 }
 else if(K.step==='dub'){w.innerHTML='<div class="kn-scene"><div class="kn-bg" style="background-image:url(assets/hero.jpg);filter:blur(18px) brightness(.4)"></div><div class="acc-box" id="accBox"><div class="pbox" id="accP"><img src="assets/hero.jpg" alt="The Accolade, a painting by Edmund Blair Leighton" draggable="false"><button class="shoulder" data-s="l" style="left:51%;top:60%" aria-label="Left shoulder"></button><button class="shoulder" data-s="r" style="left:70%;top:59%" aria-label="Right shoulder"></button></div></div><div class="kn-panel side-r scrolly"><div style="display:flex;gap:12px;align-items:flex-start">'+speakBtnHTML()+'<div><h2>The accolade</h2><p id="knTxt">Kneel, '+K.name+'. Tap each glowing shoulder.</p></div></div></div></div>';
  bindSpeak(w,HELP.dub);fitAcc();
  onTap($('#accP'),e=>{const t=e&&e.target&&e.target.closest&&e.target.closest('.shoulder:not(.tapped)');const s=t||$('#accP .shoulder:not(.tapped)');if(!s)return;s.classList.add('tapped');K.taps.add(s.dataset.s);SFX.swish();setTimeout(()=>SFX.clink(),220);const r=s.getBoundingClientRect();sparkleAt(r.left+r.width/2,r.top+r.height/2,10);
   if(K.taps.size===1)speak('One shoulder.',$('#helpBtn'));
   if(K.taps.size>=2){setTimeout(()=>{SFX.trumpet();setTimeout(()=>{SFX.cheer();confetti(110)},1600);K.step='cert';markDone('knight');showCert()},500)}});
 }}
function fitAcc(){const st=$('#accBox');if(!st)return;const wide=innerWidth>innerHeight;const W=wide?innerWidth*(innerHeight<500?.5:.52):innerWidth*.92;const H=wide?$('#knWrap').clientHeight*.94:$('#knWrap').clientHeight*(innerWidth<720?.6:.62);fitBox($('#accP'),ACC_AR,W,H);
 st.style.position='absolute';if(wide){st.style.left=(innerWidth*.04)+'px';st.style.top='50%';st.style.transform='translateY(-50%)'}else{st.style.left='50%';st.style.top='12px';st.style.transform='translateX(-50%)'}}
function certText(){return 'Arise, '+K.title+' '+K.name+' '+K.virtue+'! You are now a knight. Be brave. Tell the truth. Be kind. Keep your word. And always help those in need.'}
function showCert(){const w=$('#knWrap');const d=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
 const sc=document.createElement('div');sc.className='kn-scene';sc.style.zIndex=5;sc.style.background='rgba(8,10,22,.6)';
 sc.innerHTML='<div class="cert"><div class="ck1">Arise, good knight</div><h2>'+K.title+' '+K.name+'<br><small style="font-size:.6em">'+K.virtue+'</small></h2><p>Be brave. Tell the truth. Be kind.<br>Keep your word. Help those in need.</p><p style="font-size:14px;opacity:.75">Knighted on '+d+'</p><div class="seal"><svg><use href="#i-crown"/></svg></div><div class="row">'+speakBtnHTML()+'<button class="btn" id="knAgain"><svg><use href="#i-reset"/></svg> Knight someone else</button><button class="btn alt" id="knHome" style="color:#3a2a14;border-color:#cdb68a"><svg><use href="#i-home"/></svg> Home</button></div></div>';
 w.appendChild(sc);bindSpeak(sc,certText);setTimeout(()=>speak(certText(),sc.querySelector('.mini-speak')),1700);
 onTap($('#knAgain'),()=>{SFX.tap();K.step='name';K.name=null;K.virtue=null;render()});onTap($('#knHome'),()=>{SFX.tap();go('home')})}
})();
