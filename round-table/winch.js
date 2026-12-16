'use strict';
/* ---------- A Real Round Table (Winchester) ---------- */
const WC=[
 {t:'A real table in England',p:'In the Great Hall at Winchester, in England, a huge round table hangs on the wall. It is about 18 feet across.',talk:'In the Great Hall at Winchester, in England, a huge round table hangs on the wall. It is made of oak and is about eighteen feet across.'},
 {t:'Made long ago',p:'It was made more than 700 years ago, in the 1200s, long after the time the Arthur legends are set in.',talk:'It was made more than seven hundred years ago, in the twelve hundreds. That was long after the time when the Arthur legends are set.'},
 {t:'Painted like a legend',p:'Later, in the time of King Henry the Eighth, it was painted. King Arthur sits at the top, and the names of his knights are written around the edge.',talk:'Later, in the time of King Henry the Eighth, it was painted. King Arthur sits on a throne at the top, and the names of his knights are written around the edge. In the middle is a Tudor rose, white and red.'},
 {t:'Legends, not history',p:'No one has found King Arthur\u2019s real table. The stories are legends, told and retold because people love courage, kindness and keeping promises.',talk:'No one has found King Arthur\u2019s real table. The stories of Arthur and his knights are legends. They have been told and retold for hundreds of years, because people love stories about courage, kindness, and keeping promises.'}
];
const WCS={i:0,built:false};
function wcBuild(){
  if(WCS.built)return;WCS.built=true;
  wcShow(0,false);
  $$('.wc-fig img').forEach(im=>onTap(im,()=>{SFX.tap();wcShow((WCS.i+1)%WC.length,true)}));
}
function wcShow(i,talk){
  WCS.i=i;const s=WC[i];
  $('#wcRight').innerHTML=`<div class="wc-list">${WC.map((x,j)=>`<button class="wc-item ${j===i?'on':''}" data-i="${j}"><span class="wc-n">${j+1}</span><span class="wc-tx"><b>${x.t}</b><small>${x.p}</small></span></button>`).join('')}</div><div class="wc-speak">${speakBtnHTML()}<span>Tap the picture to see the next part.</span></div>`;
  $$('.wc-item').forEach(b=>onTap(b,()=>{SFX.tap();wcShow(+b.dataset.i,true)}));
  const sb=$('#wcRight .mini-speak');onTap(sb,()=>speak(s.talk,sb));
  if(talk)speak(s.talk,sb);
}
registerView('winch',{t:'A Real Round Table',ico:'i-castle',help:'This is a real round table that hangs in the Great Hall at Winchester, in England. Tap each part to learn about it. The stories of King Arthur are legends.',
  enter(){wcBuild();wcShow(WCS.i,false)},leave(){}});
