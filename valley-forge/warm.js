'use strict';
const WARM={part:0,wood:0,cut:{},fire:0,holes:[],shoe:0,done:false};
function warmReset(){WARM.part=0;WARM.wood=0;WARM.cut={};WARM.fire=0;WARM.holes=[{x:-6,y:-20,open:1},{x:10,y:20,open:1},{x:18,y:50,open:1}];WARM.shoe=0;WARM.done=false}
warmReset();

const WTREES=[{x:280,y:640,s:1.15},{x:470,y:600,s:.9},{x:720,y:630,s:1.2},{x:980,y:590,s:1},{x:1220,y:640,s:1.1}];

function warmSay(){
  if(WARM.part===0)return 'It is bitter cold. The huts need firewood. Tap a tree to gather a log. We need five logs for the woodpile.';
  if(WARM.part===1)return 'Good work. Carry the wood to the hut and light a fire on the hearth. A good fire kept the men warm at night.';
  if(WARM.part===2)return 'Many soldiers had worn-out socks and shoes. Some wrapped their feet in cloth. Friends knitted new socks and mended what they could. Tap the holes in the sock to stitch them, then mend the shoe.';
  return 'The fire is burning, and the sock and shoe are mended. The camp will be a little warmer tonight.';
}
function warmCard(){
  const title=WARM.part===0?'Gather firewood':WARM.part===1?'Light the fire':WARM.part===2?'Mend socks and shoes':'Warm for the night';
  const sub=WARM.part===0?`${WARM.wood} of 5 logs`:WARM.part===1?'Tap the hearth to light it':WARM.part===2?'Stitch the holes, then fix the sole':'Fire, socks, and shoes';
  setCard($('#warmCard'),title,sub,warmSay());
}
function warmTray(){
  const t=$('#warmTray');
  const parts=[['Wood','i-axe'],['Fire','i-fire'],['Mend','i-sock']];
  t.innerHTML=parts.map((p,i)=>`<button class="tbtn${WARM.part===i?' on':''}${i===1&&WARM.wood>=5&&!WARM.fire?' go':''}${i===2&&WARM.fire&&!(WARM.done)?' go':''}${((i===1&&WARM.fire)||(i===2&&WARM.holes.every(h=>!h.open)&&WARM.shoe))?' done':''}" data-p="${i}" ${i>0&&((i===1&&WARM.wood<5)||(i===2&&!WARM.fire))?'disabled':''}><svg><use href="#${p[1]}"/></svg><b>${p[0]}</b></button>`).join('')
    +(WARM.done?`<button class="tbtn" id="warmAgain"><svg><use href="#i-reset"/></svg><b>Again</b></button>`:'');
  $$('#warmTray .tbtn[data-p]').forEach(b=>onTap(b,()=>{const p=+b.dataset.p;if(b.disabled)return;if(p===1&&WARM.wood<5)return;if(p===2&&!WARM.fire)return;SFX.tap();WARM.part=p;warmDraw();speak(warmSay(),$('#helpBtn'))}));
  const ag=$('#warmAgain');if(ag)onTap(ag,()=>{SFX.tap();warmReset();warmDraw()});
}
function warmDraw(){
  const svg=$('#warmSvg');if(!svg)return;svg.innerHTML='';
  if(WARM.part===0){
    winterSky(svg);
    svgNS('image',{href:'assets/forest.jpg',x:-200,y:-40,width:2000,height:1080,preserveAspectRatio:'xMidYMid slice'},svg);
    // soft snow fade at the feet of the trees
    svgNS('path',{d:'M-400 760 C 400 700 900 800 2000 740 L 2000 1100 L -400 1100 Z',fill:'#e8eef4',opacity:'.55'},svg);
    WTREES.forEach((tr,i)=>{
      const g=drawTree(svg,tr.x,tr.y,tr.s,!!WARM.cut[i]);
      g.setAttribute('data-i',i);
      if(!WARM.cut[i])onTap(g,()=>warmChop(i));
    });
    // woodpile
    warmPile(svg,140,820,WARM.wood);
  }else if(WARM.part===1){
    winterSky(svg);distantHuts(svg);snowGround(svg);
    drawHut(svg,{logs:6,roof:3,door:1,chimney:1,chink:new Set('g0 g1 g2 g3 g4 g5 g6 g7 g8 g9 g10 g11 g12 g13 g14 g15 g16 g17 g18 g19'.split(' ')),fire:WARM.fire,smoke:WARM.fire},860,800);
    // hearth hotspot in front
    const hx=680,hy=780;
    if(!WARM.fire){
      const hs=svgNS('g',{class:'hit',id:'hearth',cursor:'pointer'},svg);
      svgNS('circle',{class:'hs-ring',cx:hx,cy:hy,r:50},hs);
      svgNS('ellipse',{cx:hx,cy:hy,rx:48,ry:22,fill:'#4a3a2a',stroke:'#e0b14a','stroke-width':4},hs);
      onTap(hs,warmLight);
    }else{
      drawFire(svg,hx,hy,1.2);
    }
    warmPile(svg,240,840,5);
  }else{
    // mend bench
    winterSky(svg);snowGround(svg,700);
    svgNS('image',{href:'assets/knit.jpg',x:1000,y:80,width:520,height:420,preserveAspectRatio:'xMidYMid slice',opacity:'.9'},svg);
    svgNS('rect',{x:1000,y:80,width:520,height:420,fill:'none',stroke:'#e0b14a','stroke-width':8,rx:12},svg);
    // table
    svgNS('rect',{x:200,y:620,width:900,height:260,rx:16,fill:'#6a4a2c'},svg);
    svgNS('rect',{x:200,y:600,width:900,height:30,rx:8,fill:'#8a6a3e'},svg);
    drawSock(svg,420,700,WARM.holes);
    drawShoe(svg,820,730,!!WARM.shoe);
    $$('.hole',svg).forEach(el=>onTap(el,()=>warmStitch(+el.dataset.i)));
    const sole=$('.sole',svg);if(sole)onTap(sole,warmFixShoe);
  }
  warmCard();warmTray();
  fitSVG(svg,100,1500);
}
function warmPile(svg,x,y,n){
  const g=svgNS('g',{transform:`translate(${x} ${y})`},svg);
  for(let i=0;i<n;i++){
    const col=i%3,row=Math.floor(i/3);
    drawLog(g,col*36, -row*18, 90,16,{end:'right',snow:false});
  }
  if(n)svgNS('text',{x:20,y:36,fill:'#1c2430','font-size':20,'font-family':'Nunito','font-weight':'800',text:n+' log'+(n===1?'':'s')},g);
}
function warmChop(i){
  if(WARM.cut[i]||WARM.wood>=5)return;
  WARM.cut[i]=1;WARM.wood++;SFX.chop();warmDraw();
  if(WARM.wood>=5){toast('Five logs \u2014 enough for a fire!');setTimeout(()=>{WARM.part=1;warmDraw();speak(warmSay(),$('#helpBtn'))},700)}
}
function warmLight(){
  if(WARM.fire)return;
  WARM.fire=1;SFX.crackle();SFX.fire();warmDraw();
  toast('A good fire for the hut.');
  setTimeout(()=>{WARM.part=2;warmDraw();speak(warmSay(),$('#helpBtn'))},900);
}
function warmStitch(i){
  if(!WARM.holes[i]||!WARM.holes[i].open)return;
  WARM.holes[i].open=0;SFX.stitch();warmDraw();warmMaybeDone();
}
function warmFixShoe(){
  if(WARM.shoe)return;
  WARM.shoe=1;SFX.stitch();SFX.place();warmDraw();warmMaybeDone();
}
function warmMaybeDone(){
  if(WARM.holes.every(h=>!h.open)&&WARM.shoe&&!WARM.done){WARM.done=true;completeSection('warm');setTimeout(()=>{warmDraw();speak(warmSay(),$('#helpBtn'))},300)}
}

registerView('warm',{
  t:'Keep Warm',ico:'i-fire',
  help(){return warmSay()},
  enter(){warmDraw()},
  fit(){fitSVG($('#warmSvg'),100,1500)}
});
