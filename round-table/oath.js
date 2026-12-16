'use strict';
/* ---------- The Knights' Promise (the Pentecostal Oath) ---------- */
const OATH=[
 {ico:'i-shield',t:'Never do cruel harm',p:'Never do cruel harm to anyone, and never murder.',talk:'Never do cruel harm, and never murder.'},
 {ico:'i-heart',t:'Always flee treason',p:'Never betray your friends or your king.',talk:'Always flee treason. Never betray your friends or your king.'},
 {ico:'i-dove',t:'Show mercy',p:'Never be cruel. Give mercy to anyone who asks for mercy.',talk:'By no means be cruel, but give mercy to anyone who asks for mercy.'},
 {ico:'i-star',t:'Help those in need',p:'Always help ladies, and anyone who needs help.',talk:'Always help ladies, damsels and gentlewomen, and anyone who needs help.'},
 {ico:'i-sword',t:'Never fight for a wrong cause',p:'Never fight a battle for a wrong quarrel, or for money.',talk:'Never fight a battle for a wrong quarrel, or for money.'}
];
const OA={seen:new Set(),built:false};
function oaBuild(){
  if(OA.built)return;OA.built=true;
  $('#scroll').innerHTML=`<div class="scroll-roll top"></div><div class="scroll-paper"><div class="scroll-head"><div class="kicker2">The Pentecostal Oath</div><h2>The Knights\u2019 Promise</h2><p class="scroll-intro">Every year at Pentecost, the knights of the Round Table promised to keep these rules. Tap each promise to hear it.</p></div><ol class="oath-list">${OATH.map((o,i)=>`<li><button class="oath-item" data-i="${i}"><span class="oath-ico"><svg><use href="#${o.ico}"/></svg></span><span class="oath-tx"><b>${o.t}</b><small>${o.p}</small></span><span class="oath-num">${i+1}</span></button></li>`).join('')}</ol><div class="scroll-foot">From Sir Thomas Malory\u2019s <i>Le Morte d\u2019Arthur</i>, told here in simple words.</div></div><div class="scroll-roll bot"></div>`;
  $$('.oath-item').forEach(b=>onTap(b,()=>oaTap(+b.dataset.i)));
  $('#oathBar').innerHTML=`<button class="bb" id="oaAll"><svg><use href="#i-speak"/></svg><b>Read all</b></button><button class="bb go" id="oaSwear"><svg><use href="#i-sword"/></svg><b>Make the promise</b></button><div class="oa-count"><span id="oaN">0</span>/5</div>`;
  onTap($('#oaAll'),()=>{SFX.page();speak('The Knights Promise. Every year at Pentecost, the knights of the Round Table promised: '+OATH.map(o=>o.talk).join(' '),$('#oaAll'))});
  onTap($('#oaSwear'),()=>oaSwear());
}
function oaCount(){$('#oaN').textContent=OA.seen.size;$$('.oath-item').forEach(b=>b.classList.toggle('seen',OA.seen.has(+b.dataset.i)))}
function oaTap(i){
  const o=OATH[i];OA.seen.add(i);
  $$('.oath-item').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
  SFX.quill();
  speak(o.talk,null);
  oaCount();
  if(OA.seen.size===OATH.length&&!OA.allDone){OA.allDone=true;setTimeout(()=>{SFX.chime();toast('You heard all five promises!')},1400)}
}
function oaSwear(){
  SFX.sword();
  const html=`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="swear"><div class="swear-ico"><svg><use href="#i-sword"/></svg></div><h2>Will you make the promise too?</h2><p>Put your hand on your heart. Knights promised to be kind, to tell the truth, to show mercy, to help people, and to stand up for what is right.</p><div class="swear-hands"><button class="big-choice" id="swYes"><svg><use href="#i-heart"/></svg><b>I promise</b></button></div><div class="swear-done" id="swDone"></div>${speakBtnHTML('mini-speak swear-speak')}</div>`;
  const card=openModal(html,'swear-card');
  onTap($('.swear-speak',card),()=>speak('Will you make the promise too? Put your hand on your heart. Knights promised to be kind, to tell the truth, to show mercy, to help people, and to stand up for what is right.',$('.swear-speak',card)));
  onTap($('#swYes',card),()=>{SFX.trumpet();setTimeout(()=>SFX.cheer(),900);confetti(100);
    $('#swYes',card).classList.add('done');$('#swYes b',card).textContent='Promised!';
    $('#swDone',card).innerHTML='<p>Well done, brave knight! Now go and keep your promise today. Maybe you can help someone at home.</p>';
    speak('Well done, brave knight! Now go and keep your promise today. Maybe you can help someone at home.');});
}
registerView('oath',{t:"The Knights' Promise",ico:'i-scroll',help:'This is the promise the knights of the Round Table made every year at Pentecost. Tap each promise on the scroll to hear it.',
  enter(){oaBuild();oaCount()},leave(){}});
