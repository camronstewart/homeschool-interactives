'use strict';
(function(){
const CARDS=[
 {kick:'King Arthur\'s Round Table',title:'The Knight\'s Promise',ico:'i-scroll',img:'assets/p-arthur.jpg',
  text:'In Thomas Malory\'s old book of King Arthur, the knights of the Round Table made a promise. They promised never to be cruel, to show mercy to anyone who asked for it, to help people in need, to stay loyal, and never to fight for a wrong cause or for riches. Every year at Pentecost they made the promise again.',
  quote:'\u201cto give mercy unto him that asketh mercy\u201d',src:'Sir Thomas Malory, Le Morte d\'Arthur, Book III, chapter 15. Picture: Howard Pyle, King Arthur of Britain (1903).'},
 {kick:'Virtue 1',title:'Courage',ico:'i-shield',img:'assets/p-kaybreak.jpg',
  text:'Courage means doing what is right even when you feel afraid. A true knight stood up for people who could not protect themselves. You can be brave too: trying hard things, saying sorry, and standing up for someone who is being teased.',
  quote:'\u201cBe strong and of a good courage; be not afraid\u201d',src:'Joshua 1:9 (King James Version). Picture: Howard Pyle, Sir Kay breaketh his sword at ye Tournament (1903).'},
 {kick:'Virtue 2',title:'Honesty',ico:'i-check',img:'assets/p-kay.jpg',
  text:'When young Arthur brought Sir Kay the sword from the stone, Sir Kay asked where he got it. Arthur said, \u201cI will tell the entire truth.\u201d Sir Kay wanted the glory and said he had pulled it out himself. But the truth came out, because only Arthur could do it. A true knight tells the truth.',
  quote:'\u201cI will tell the entire truth.\u201d',src:'Howard Pyle, The Story of King Arthur and His Knights (1903), Part I, The Winning of Kinghood. Picture: Sir Kay showeth the mystic sword unto Sir Ector.'},
 {kick:'Virtue 3',title:'Kindness',ico:'i-heart',img:'assets/p-pellias.jpg',
  text:'Arthur\'s knights promised never to be cruel and to be merciful. Howard Pyle called Sir Pellias \u201cthe Gentle Knight.\u201d Being gentle and kind is part of being truly strong. A kind word, a shared toy, or a helping hand is a knightly deed.',
  quote:'\u201cby no means to be cruel\u201d',src:'Malory, Le Morte d\'Arthur, Book III, chapter 15. Picture: Howard Pyle, Sir Pellias, the Gentle Knight (1903).'},
 {kick:'Virtue 4',title:'Keep Your Word',ico:'i-sword',img:'assets/adoub.jpg',
  text:'A knight\'s word was his bond. When he made a promise, he kept it, even when it was hard. The knights of the Round Table renewed their promise every single year. When we are baptized, we make a promise with Heavenly Father too, and we can keep it every day.',
  quote:'\u201cUnto this were all the knights sworn of the Table Round, both old and young.\u201d',src:'Malory, Le Morte d\'Arthur, Book III, chapter 15. Picture: King John II of France knighting new knights, from a medieval French manuscript.'},
 {kick:'Virtue 5',title:'Help Those in Need',ico:'i-bread',img:'assets/p-draw.jpg',
  text:'Arthur first found the famous sword because he was helping. His brother Sir Kay had no sword for the tournament, so Arthur went to find one. In Malory\'s words, Arthur thought his brother \u201cshould not be swordless.\u201d Knights promised to always help people who needed help.',
  quote:'\u201cmy brother Sir Kay should not be swordless\u201d',src:'Malory, Le Morte d\'Arthur, Book I, chapter 5. Picture: Howard Pyle, How Arthur drew forth ye sword (1903).'}
];
const QS=[
 {v:'Help',ico:'i-bread',q:'Your little brother can\'t reach his shoes on the high shelf.',a:['Help him get them down','Walk away and keep playing'],ok:'Yes! A true knight helps those in need.'},
 {v:'Honesty',ico:'i-check',q:'You broke a cup by accident. Mom asks what happened.',a:['Tell the truth','Say, \u201cI don\'t know\u201d'],ok:'Yes! Like young Arthur, a true knight tells the whole truth.'},
 {v:'Keep your word',ico:'i-sword',q:'You promised to play a game with your sister after lunch. Now you want to do something else.',a:['Keep your promise and play with her','Forget about the promise'],ok:'Yes! A knight keeps his word, even when it\'s hard.'},
 {v:'Courage',ico:'i-shield',q:'Dad asks you to get something from a dark room. You feel a little scared.',a:['Say a little prayer and go bravely','Hide under a blanket'],ok:'Yes! Courage means doing the right thing even when you feel afraid.'},
 {v:'Kindness',ico:'i-heart',q:'Your friend made a mistake in a game and feels sad.',a:['Laugh at the mistake','Say, \u201cThat\'s okay! Let\'s try again\u201d'],right:1,ok:'Yes! A true knight is gentle and kind.'},
 {v:'Kindness',ico:'i-heart',q:'A new child at church is sitting all alone.',a:['Sit by them and say hello','Stay with your own friends'],ok:'Yes! Kindness helps someone feel welcome.'}
];
const C={tab:'code',i:0,q:0,qdone:new Set(),cdone:new Set([0])};
const HELP={code:'Knights promised to live by a code: to be brave, honest, and kind, to keep their word, and to help people in need. Tap the arrows to read each part of the code.',
 quest:'What would a true knight do? Listen to each story, then tap what a true knight would do.'};
registerView('code',{t:'The Knight\'s Code',ico:'i-scroll',help:()=>C.tab==='code'?HELP.code:qText(QS[C.q]),enter(){render()}});
function render(){const w=$('#cdWrap');
 w.innerHTML='<nav class="cd-top"><button class="tab'+(C.tab==='code'?' on':'')+'" data-t="code"><svg><use href="#i-scroll"/></svg><span>The Code</span></button><button class="tab'+(C.tab==='quest'?' on':'')+'" data-t="quest"><svg><use href="#i-shield"/></svg><span>What Would a Knight Do?</span></button></nav><div class="cd-body" id="cdBody"></div>';
 $$('.cd-top .tab',w).forEach(b=>onTap(b,()=>{SFX.tap();C.tab=b.dataset.t;render();speak(C.tab==='code'?HELP.code:qText(QS[C.q]),$('#helpBtn'))}));
 C.tab==='code'?card():quest()}
function card(){const c=CARDS[C.i];const b=$('#cdBody');
 b.innerHTML='<div class="vcard"><div class="v-img" style="background-image:url('+c.img+')"></div><div class="v-body"><div class="kick">'+c.kick+'</div><h2><svg><use href="#'+c.ico+'"/></svg>'+c.title+'</h2><p>'+c.text+'</p><div class="quote">'+c.quote+'</div><div class="src">'+c.src+'</div><div class="nav"><button class="tb-btn" id="cdPrev" style="background:#e2d3b2;color:var(--ink)" aria-label="Back"><svg style="transform:scaleX(-1)"><use href="#i-right"/></svg></button>'+speakBtnHTML()+'<div class="dots">'+CARDS.map((_,k)=>'<i class="'+(k===C.i?'on':'')+'"></i>').join('')+'</div><button class="btn" id="cdNext">'+(C.i<CARDS.length-1?'Next':'Quest!')+' <svg><use href="#i-right"/></svg></button></div></div></div>';
 bindSpeak(b,c.title+'. '+c.text);
 onTap($('.v-img',b),()=>{SFX.tap();openPhoto(c.img,c.title,c.src)});
 onTap($('#cdPrev'),()=>{SFX.tap();C.i=(C.i+CARDS.length-1)%CARDS.length;C.cdone.add(C.i);card();speak(CARDS[C.i].title+'. '+CARDS[C.i].text,$('.vcard .mini-speak'))});
 onTap($('#cdNext'),()=>{SFX.tap();if(C.i<CARDS.length-1){C.i++;C.cdone.add(C.i);card();speak(CARDS[C.i].title+'. '+CARDS[C.i].text,$('.vcard .mini-speak'))}else{C.tab='quest';render();speak(HELP.quest+' '+qText(QS[C.q]),$('#helpBtn'))}});
}
function qText(q){return q.q+' What would a true knight do? '+q.a[0]+'? Or '+q.a[1]+'?'}
function quest(){const b=$('#cdBody');const q=QS[C.q];const right=q.right||0;
 b.innerHTML='<div class="qcard"><div class="q-prog">'+QS.map((_,k)=>'<i class="'+(C.qdone.has(k)?'ok':'')+'"><svg><use href="#i-check"/></svg></i>').join('')+'</div><div class="q-scene"><div class="q-pic" style="background:radial-gradient(circle,#f6dc8e,#b8892e);display:grid;place-items:center;color:#2b1d07"><svg style="width:70%;height:70%"><use href="#'+q.ico+'"/></svg></div><p>'+q.q+'</p>'+speakBtnHTML()+'</div><div class="q-opts">'+q.a.map((a,k)=>'<button class="q-opt" data-k="'+k+'"><span class="q-ico"><svg style="width:60%;height:60%"><use href="#'+(k===right?'i-shield':'i-close')+'" /></svg></span><span>'+a+'</span></button>').join('')+'</div><div class="q-msg" id="qMsg"></div></div>';
 // hide which is right: same neutral icon for both
 $$('.q-ico use',b).forEach(u=>u.setAttribute('href','#i-right'));
 bindSpeak(b,()=>qText(q));
 $$('.q-opt',b).forEach(o=>onTap(o,()=>{const k=+o.dataset.k;
  if(k===right){SFX.chime();o.classList.add('right');$$('.q-opt',b).forEach(x=>{if(x!==o)x.classList.add('soft')});C.qdone.add(C.q);$('#qMsg').innerHTML=q.ok+' <button class="btn" id="qNext" style="margin-left:10px">'+(C.qdone.size>=QS.length?'Done!':'Next')+' <svg><use href="#i-right"/></svg></button>';
    $$('.q-prog i',b)[C.q].classList.add('ok');speak(a(q,k)+'. '+q.ok,o);sparkleAt(o.getBoundingClientRect().left+40,o.getBoundingClientRect().top+40,10);
    onTap($('#qNext'),()=>{SFX.tap();if(C.qdone.size>=QS.length){finish()}else{let n=(C.q+1)%QS.length;while(C.qdone.has(n))n=(n+1)%QS.length;C.q=n;quest();speak(qText(QS[C.q]),$('.q-scene .mini-speak'))}})}
  else{SFX.wrong();o.classList.add('shake');setTimeout(()=>o.classList.remove('shake'),450);$('#qMsg').textContent='Hmm. What would a true knight do? Try the other one.';speak(a(q,k)+'? Hmm. What would a true knight do? Try the other one.',o)}}));
}
function a(q,k){return q.a[k]}
function finish(){markDone('code');SFX.fanfare();confetti(70);const b=$('#cdBody');b.innerHTML='<div class="q-scene" style="max-width:760px;flex-direction:column;text-align:center"><div class="q-pic" style="background-image:url(assets/p-draw.jpg);width:180px;height:200px"></div><p>You know the knight\'s code! Brave, honest, kind, true to your word, and ready to help. Now you are ready for Knighting Day.</p><button class="btn" id="toKn">Go to Knighting Day <svg><use href="#i-right"/></svg></button></div>';
 speak('You know the knight\'s code! Brave, honest, kind, true to your word, and ready to help. Now you are ready for Knighting Day.',$('#helpBtn'));
 onTap($('#toKn'),()=>{SFX.tap();go('knight')});C.qdone.clear();C.q=0}
})();
