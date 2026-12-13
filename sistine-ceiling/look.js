'use strict';
(()=>{
const pz=new PanZoom($('#lkStage'),$('#lkLayer'),$('#lkSpots'));
let mode='floor';
const SPOTS=[
 {x:.5,y:.26,title:'The Flood',ico:'i-eye',text:'This is the Flood. It was one of the first big pictures Michelangelo painted. Can you find Noah\'s ark?',z:3.2},
 {x:.5,y:.497,title:'The very middle',ico:'i-eye',text:'Right in the middle of the ceiling is God creating Eve. Michelangelo painted nine Bible pictures in a row down the center.',z:3.4},
 {x:.5,y:.548,title:'The Creation of Adam',ico:'i-hand',text:'Here is the most famous picture on the ceiling: God reaching out to give life to Adam. Their fingers almost touch.',z:3.6},
 {x:.5,y:.645,title:'Light and darkness',ico:'i-sun',text:'This little picture, right above the altar, shows God dividing the light from the darkness. It was the last of the nine that Michelangelo painted.',z:3.6},
 {x:.5,y:.83,title:'The Last Judgment',ico:'i-eye',text:'On the wall behind the altar is The Last Judgment. Michelangelo came back and painted it more than twenty years later, from 1536 to 1541.',z:1.6},
 {x:.19,y:.79,title:'A modern scaffold',ico:'i-up',text:'See the metal tower? Workers still use scaffolds to reach the high walls. Michelangelo\'s scaffold was made of wood, and it stood up high, like a bridge, just under the ceiling.',z:2},
 {x:.95,y:.41,title:'Windows',ico:'i-sun',text:'Daylight comes in through tall windows high on the walls. Michelangelo painted the curved spaces around and above the windows too.',z:2.2}
];
function card(sp){const c=$('#lkCard');c.hidden=false;c.innerHTML=speakBtnHTML()+'<div><h3>'+sp.title+'</h3><p>'+sp.text+'</p></div><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button>';
 bindSpeak(c,sp.title+'. '+sp.text);onTap($('.mx',c),()=>{c.hidden=true;stopSpeak()});speak(sp.title+'. '+sp.text,$('.mini-speak',c))}
function setMode(m){mode=m;$$('#lkSeg button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$('#lkCard').hidden=true;
 if(m==='floor'){pz.startY=.18;pz.load('assets/look-floor.jpg',2400,3600,'cover');pz.setSpots(SPOTS.map(s=>Object.assign({},s,{tap:(sp)=>{SFX.chime();pz.animateTo(sp.x,sp.y,pz.min*sp.z);card(sp)}})));$('#lkHint').textContent='Drag to look around. Pinch to zoom. Tap the gold circles.'}
 else{pz.startY=undefined;pz.load('assets/look-flat.jpg',3129,1125,'cover');pz.setSpots([]);$('#lkHint').textContent='Now you are up close, like Michelangelo on his scaffold. Find the nine Bible pictures down the middle!';
   if(CUR==='look')speak('Now you are up close, as if you climbed the scaffold. This photo shows the whole ceiling laid out flat. Drag and pinch to explore. Can you find the nine Bible pictures down the middle, and the prophets sitting along the sides?')}}
const FACTS=[['68 ft','high up','The ceiling is about 68 feet above the floor. That is as high as a six-story building!'],['4 years','1508 to 1512','Michelangelo worked on the ceiling for about four years, from 1508 to 1512.'],['300+','people painted','Michelangelo painted more than 300 people on the ceiling.']];
$('#lkFacts').innerHTML=FACTS.map((f,i)=>'<button class="lk-fact" data-i="'+i+'"><b>'+f[0]+'</b><small>'+f[1]+'</small></button>').join('');
$$('#lkFacts .lk-fact').forEach(b=>onTap(b,()=>{SFX.tap();speak(FACTS[b.dataset.i][2],b)}));
$$('#lkSeg button').forEach(b=>onTap(b,()=>{SFX.tap();setMode(b.dataset.m)}));
let loaded=false;
registerView('look',{t:'Look Up!',ico:'i-up',help:'Look up! You are standing on the floor of the Sistine Chapel in Rome, looking up at the ceiling Michelangelo painted. Drag to look around, and pinch to zoom in. Tap the gold circles to learn more. Then tap Up on the scaffold, to see the ceiling up close.',
 enter(){requestAnimationFrame(()=>{if(!loaded){loaded=true;setMode('floor')}else pz.fit()})},fit(){pz.fit()}});
})();
