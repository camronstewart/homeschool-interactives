'use strict';
const FRSLIDES=[
  {img:'trego.jpg',pos:'50% 45%',kb:'kb1',cap:'The army arrives',say:'On December 19, 1777, General Washington led the Continental Army into Valley Forge, in Pennsylvania. The men were tired and cold. They would spend the winter here, close enough to watch the British in Philadelphia, and far enough to be safe.'},
  {img:'hq.jpg',pos:'50% 50%',kb:'kb2',cap:'Washington\'s headquarters',say:'General Washington stayed in this stone house, the Isaac Potts house, near the camp. From here he wrote letters, made plans, and looked after his army.'},
  {img:'martha.jpg',pos:'50% 20%',kb:'kb3',cap:'Martha comes to camp',say:'In February, Martha Washington came to Valley Forge. She was the general\'s wife, and she wanted to help. The journey was long and cold, but she came anyway.'},
  {img:'knit.jpg',pos:'50% 40%',kb:'kb1',cap:'Sewing and knitting',say:'Martha and other officers\' wives sewed shirts and knitted socks for the soldiers. Warm hands, warm feet, and a kind visit could lift a tired heart.'},
  {img:'reenactors.jpg',pos:'50% 40%',kb:'kb2',cap:'Cheering the sick',say:'Some soldiers were sick that winter. Martha visited them in their huts. She brought food, kind words, and company. The men were glad to see her.'},
  {img:'prayer.jpg',pos:'50% 50%',kb:'kb3',contain:true,cap:'A story says\u2026',say:'A story says that a man walking in the snowy woods saw General Washington on his knees, asking God to help the army. We do not know if it happened just this way. We do know Washington was a man who prayed, and the army needed help that winter. This picture is an engraving from 1866. It is a story people have loved to tell.'},
  {img:'washington.jpg',pos:'50% 20%',kb:'kb1',cap:'A friend to his men',say:'Washington stayed with his army all winter. He did not leave them. With huts, fire, food, friends, and faith, the camp held on until spring.'}
];
let FRi=0, FRheard=false;
function frRender(){
  const s=FRSLIDES[FRi], stage=$('#frStage');
  stage.innerHTML=`<div class="st-bg" style="background-image:url(assets/${s.img})"></div>
    <div class="st-img ${s.kb||''}${s.contain?' contain':''}" style="background-image:url(assets/${s.img});background-position:${s.pos||'center'}"></div>
    <div class="st-cap">${speakBtnHTML()}<b>${s.cap}</b></div>`;
  const b=$('.mini-speak',stage);onTap(b,()=>speak(s.say,b));
  $('#frPrev').classList.toggle('hide',FRi===0);
  $('#frNext').classList.toggle('hide',false);
  $('#frDots').innerHTML=FRSLIDES.map((_,i)=>`<i class="${i===FRi?'on':''}"></i>`).join('');
  $$('#frDots i').forEach((d,i)=>onTap(d,()=>frGo(i)));
  if(FRi===FRSLIDES.length-1)completeSection('friends');
}
function frGo(i){
  FRi=clamp(i,0,FRSLIDES.length-1);SFX.tap();frRender();
  const s=FRSLIDES[FRi];speak(s.say,$('.mini-speak',$('#frStage')));
}
onTap($('#frPrev'),()=>frGo(FRi-1));
onTap($('#frNext'),()=>{if(FRi<FRSLIDES.length-1)frGo(FRi+1);else {SFX.tap();go('home')}});

registerView('friends',{
  t:'Friends in Camp',ico:'i-heart',
  help(){return FRSLIDES[FRi].say},
  enter(){if(!FRheard){FRi=0;FRheard=true}frRender()}
});
