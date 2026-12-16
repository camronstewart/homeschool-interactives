'use strict';
(function(){
const ST=[
 {id:'page',age:'7',name:'Page',img:'assets/manesse.jpg',pos:'center 70%',
  text:'At about seven, a boy from a noble family left home to live in another lord\'s castle. As a page he ran messages, served at the table, cared for clothes and armor, and helped with the horses. He learned good manners, riding, and how to be polite and kind.',
  photo:'This picture was painted about seven hundred years ago, in a book of songs called the Codex Manesse. A young helper holds the horse by its bridle while the knight, Wolfram von Eschenbach, stands ready in his helmet with his banner and shield. Look at the saddle: it has a high front and back!'},
 {id:'squire',age:'14',name:'Squire',img:'assets/chaucer.jpg',pos:'center 30%',
  text:'At about fourteen, a page became a squire. A squire looked after his knight\'s horse and armor, helped him put the armor on, and kept practicing riding and sword skills. A squire was learning to be brave and loyal.',
  photo:'This is the Squire from an old book of Geoffrey Chaucer\'s Canterbury Tales, made about six hundred years ago. He rides a fine horse and wears a short gown with long, wide sleeves.'},
 {id:'knight',age:'21',name:'Knight',img:'assets/godspeed.jpg',pos:'center 20%',
  text:'A squire who had learned well could be made a knight, often around twenty-one, though the age could be different. A knight promised to be brave, to tell the truth, to be kind, and to help people who need help.',
  photo:'This painting is called God Speed, by Edmund Blair Leighton. A knight rides away to keep his duty, and a lady waves goodbye from the castle steps.'}
];
const seen=new Set();
registerView('path',{t:'The Long Road',ico:'i-path',help:'Becoming a knight took a long time! First a page, then a squire, then a knight. Tap each card to hear about it. Tap a picture to see it big.',
 enter(){render()}});
function render(){const w=$('#ptWrap');
 w.innerHTML='<div class="pt-row">'+ST.map(s=>'<div class="stagecard'+(seen.has(s.id)?' seen':'')+'" data-id="'+s.id+'"><div class="sc-img" style="background-image:url('+s.img+');background-position:'+s.pos+'"><div class="age"><small>age</small><b>'+s.age+'</b></div></div>'+speakBtnHTML()+'<div class="sc-body"><h2>'+s.name+'</h2><p>'+s.text+'</p></div></div>').join('')+'</div>'+
 '<div class="pt-story"><div class="ps-img" style="background-image:url(assets/p-draw.jpg)"></div><div style="flex:1"><h3>Young Arthur was a squire, too</h3><p>In Howard Pyle\'s story, Arthur was eighteen and served as squire to his brother, Sir Kay. When Sir Kay needed a sword, Arthur went to find one, and pulled a sword from an anvil on a stone that no one else could move. That is how everyone learned he was meant to be king!</p></div>'+speakBtnHTML('mini-speak big')+'</div>'+
 '<p class="pt-note">Long ago, only boys from noble families trained this way. But anyone can be brave, honest and kind like a true knight.</p>';
 $$('.stagecard',w).forEach(c=>{const s=ST.find(x=>x.id===c.dataset.id);
   bindSpeak(c,s.name+'. Age about '+s.age+'. '+s.text);
   onTap(c.querySelector('.sc-img'),()=>{SFX.tap();openPhoto(s.img,s.name,s.photo)});
   onTap(c.querySelector('.sc-body'),()=>{SFX.tap();speak(s.name+'. '+s.text,c.querySelector('.mini-speak'))});
   c.querySelector('.mini-speak').addEventListener('pointerup',()=>{seen.add(s.id);c.classList.add('seen');check()});
   c.querySelector('.sc-body').addEventListener('pointerup',()=>{seen.add(s.id);c.classList.add('seen');check()});
 });
 const st=$('.pt-story',w);bindSpeak(st,'Young Arthur was a squire, too. '+st.querySelector('p').textContent);
 onTap(st.querySelector('.ps-img'),()=>{SFX.tap();openPhoto('assets/p-draw.jpg','How Arthur drew forth the sword','Howard Pyle drew this for his book The Story of King Arthur and His Knights in 1903. Young Arthur draws the sword out of the anvil.')});
}
function check(){if(seen.size===3&&!DONE.has('path')){markDone('path');SFX.chime();toast('Page, squire, knight! You know the long road.')}}
})();
