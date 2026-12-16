'use strict';
(function(){
const AR=960/1079;
const FINDS=[
 {id:'duke',x:78,y:47,r:10,z:3.2,name:'The lord of the hall',say:'You found the lord of the hall! This is Jean, the Duke of Berry, at his New Year\'s Day feast. He wears a blue robe and a fur hat. Pages served lords like him.'},
 {id:'jug',x:5,y:70,r:8,z:3.2,name:'Golden jug',say:'You found a server with a golden jug. Pages learned to pour drinks carefully and politely at the table.'},
 {id:'servers',x:64,y:66,r:10,z:2.6,name:'Servers',say:'You found the servers! They bring the food and cut the meat for the guests. Squires learned to carve and serve at the lord\'s table.'},
 {id:'dog',x:80,y:92,r:8,z:3.2,name:'White dog',say:'You found the white dog resting on the floor. Dogs often stayed close to their people in the great hall.'},
 {id:'knights',x:30,y:18,r:12,z:2.4,name:'Knights in battle',say:'You found the knights! Behind the feast hangs a big wall cloth with knights in armor riding into battle.'},
 {id:'fire',x:81,y:37,r:8,z:3.2,name:'Fire screen',say:'You found the big round woven screen in front of the fireplace. It keeps the fire\'s heat off the duke\'s back on a cold January day.'}
];
const S={got:new Set(),stage:'find',bread:0};
const HELP={find:'Here is a real feast, painted over six hundred years ago in a book for the Duke of Berry. Pages and squires served at feasts like this one. Tap a little picture on the side to hear what to look for. Then find it in the big painting!',
 share:'At the gate, some hungry travelers are waiting. In castles, gifts of food and money for poor people were called alms. Tap each loaf of bread to share it.'};
let target=null;
registerView('hall',{t:'Serve in the Hall',ico:'i-cup',help:()=>HELP[S.stage],enter(){fit();render()},fit});
function fit(){const {W,H}=stageSize($('#hlStage'));fitBox($('#hlBox'),AR,W,H);placeHots();if(S.stage==='find')crops()}
function placeHots(){const L=$('#hlHots');L.innerHTML=FINDS.filter(f=>S.got.has(f.id)).map(f=>'<div class="hot found" style="left:'+f.x+'%;top:'+f.y+'%;width:'+(f.r*2)+'%;aspect-ratio:1"></div>').join('')}
function crops(){$$('.find .crop').forEach(c=>{const f=FINDS.find(x=>x.id===c.parentNode.dataset.id);const cw=c.clientWidth||64,ch=c.clientHeight||64;const IW=cw*f.z,IH=IW/AR;c.style.backgroundImage='url(assets/hall.jpg)';c.style.backgroundSize=IW+'px '+IH+'px';c.style.backgroundPosition=(-(f.x/100*IW-cw/2))+'px '+(-(f.y/100*IH-ch/2))+'px'})}
function render(){const b=$('#hlBody');
 if(S.stage==='find'){
  b.innerHTML='<div class="say-row">'+speakBtnHTML()+'<div><h2>Find it in the feast</h2><p>Tap a little picture, then find it in the painting.</p></div></div><div class="finds">'+FINDS.map(f=>'<button class="find'+(S.got.has(f.id)?' got':'')+(target===f.id?' on':'')+'" data-id="'+f.id+'"><span class="crop"></span><span>'+f.name+'</span></button>').join('')+'</div>'+
  (S.got.size>=FINDS.length?'<div class="donebox"><svg class="ck"><use href="#i-check"/></svg><p>You found them all! A good page also shared with people in need.</p></div><button class="btn wide" id="toShare">Go to the castle gate <svg><use href="#i-right"/></svg></button>':'');
  bindSpeak(b,HELP.find);crops();
  $$('.find',b).forEach(el=>onTap(el,()=>{SFX.tap();const f=FINDS.find(x=>x.id===el.dataset.id);target=f.id;$$('.find',b).forEach(x=>x.classList.toggle('on',x===el));
   if(S.got.has(f.id))speak(f.say,$('#helpBtn'));else{speak('Can you find the '+f.name.toLowerCase()+'? Look for it in the painting and tap it.',$('#helpBtn'));$('#hlHint').textContent='Find: '+f.name}}));
  const ts=$('#toShare');if(ts)onTap(ts,()=>{SFX.tap();openShare()});
  if(!$('#hlHint').textContent)$('#hlHint').textContent='Tap the painting to find things';
 }}
onTap($('#hlBox'),e=>{if(CUR!=='hall')return;const r=$('#hlBox').getBoundingClientRect();const px=(e.clientX-r.left)/r.width*100,py=(e.clientY-r.top)/r.height*100;
 let best=null,bd=1e9;FINDS.forEach(f=>{const d=Math.hypot((px-f.x)*AR,(py-f.y));if(d<f.r*1.25&&d<bd){bd=d;best=f}});
 if(best){if(!S.got.has(best.id)){S.got.add(best.id);SFX.chime();sparkleAt(e.clientX,e.clientY,10)}else SFX.tap();target=best.id;placeHots();$('#hlHint').textContent=best.name;render();speak(best.say,$('#helpBtn'))}
 else{SFX.tap();if(target&&!S.got.has(target)){const f=FINDS.find(x=>x.id===target);speak('Hmm, not there. Keep looking for the '+f.name.toLowerCase()+'.',$('#helpBtn'))}}});
function openShare(){S.stage='share';S.bread=0;
 const loaves=[0,1,2].map(i=>'<button class="loaf" data-i="'+i+'" aria-label="Bread"><svg viewBox="0 0 100 70"><defs><radialGradient id="br'+i+'" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#e9b66a"/><stop offset=".7" stop-color="#b9762f"/><stop offset="1" stop-color="#7d4a1a"/></radialGradient></defs><ellipse cx="50" cy="40" rx="44" ry="26" fill="url(#br'+i+')"/><path d="M26 30c4 6 4 12 0 18M44 24c4 8 4 16 0 24M62 24c4 8 4 16 0 24M78 30c3 6 3 12 0 18" stroke="#f6d9a0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg></button>').join('');
 const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="share"><div class="sh-scene"><div class="sh-gate"></div><div class="sh-people">'+[0,1,2].map(i=>'<div class="sh-p p'+i+'"><svg viewBox="0 0 60 120"><circle cx="30" cy="18" r="12" fill="#d9a77c"/><path d="M14 16c2-12 30-12 32 0-6-4-26-4-32 0z" fill="'+['#5b4a3a','#7a5a3a','#3d3d4a'][i]+'"/><path d="M10 40c0-8 8-12 20-12s20 4 20 12l4 70H6z" fill="'+['#6d5a46','#4f5e48','#5c4c64'][i]+'"/><path d="M44 50l10 18" stroke="#d9a77c" stroke-width="6" stroke-linecap="round"/></svg><i class="sh-heart"><svg><use href="#i-heart"/></svg></i></div>').join('')+'</div></div><div class="sh-body">'+speakBtnHTML()+'<div><h2>Share at the gate</h2><p>Hungry travelers are waiting. Tap each loaf of bread to share it.</p></div></div><div class="sh-loaves">'+loaves+'</div></div>','share-card');
 bindSpeak(card,HELP.share);setTimeout(()=>speak(HELP.share,card.querySelector('.mini-speak')),250);
 $$('.loaf',card).forEach(l=>onTap(l,()=>{if(l.classList.contains('given'))return;const i=S.bread;const p=card.querySelectorAll('.sh-p')[i];const r=p.getBoundingClientRect();
   flyTo(l,r.left+r.width*.6,r.top+r.height*.5,l.innerHTML.replace(/id="br/g,'id="bx'),()=>{p.classList.add('fed');SFX.chime()});l.classList.add('given');S.bread++;
   if(S.bread>=3){setTimeout(()=>{SFX.cheer();confetti(60);speak('Thank you, kind page! Sharing with people in need is what a true knight does. When we help others, we are serving God too.',card.querySelector('.mini-speak'));markDone('hall');card.querySelector('.sh-body p').textContent='Thank you, kind page! Sharing with people in need is what a true knight does.'},700)}}));
 closeModal.cb=()=>{S.stage='find';render()};
}
})();
