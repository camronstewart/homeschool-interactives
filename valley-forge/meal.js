'use strict';
const MEAL={step:0,flour:0,water:0,mixed:0,cakes:0,baked:0,given:0,done:false};
function mealReset(){MEAL.step=0;MEAL.flour=0;MEAL.water=0;MEAL.mixed=0;MEAL.cakes=0;MEAL.baked=0;MEAL.given=0;MEAL.done=false}
mealReset();
function mealSay(){
  if(!MEAL.flour)return 'Food was scarce that winter. Often the men ate firecake: just flour and water, cooked on a hot stone. It was hard and plain. Tap the sack to pour the flour.';
  if(!MEAL.water)return 'Now add a little water from the bucket. Only flour and water. That is the whole recipe.';
  if(!MEAL.mixed)return 'Stir the flour and water together until it becomes a thick dough.';
  if(MEAL.cakes<4)return 'Pat the dough into flat cakes. We need four firecakes, one for each friend.';
  if(!MEAL.baked)return 'Set the cakes on the hot stone over the coals. Watch them brown.';
  if(MEAL.given<4)return 'The firecakes are ready. They are hard and plain, but they are food. Tap a soldier to share a cake.';
  return 'They shared what they had. A simple meal, and a kind one. That is how the army got through many winter days.';
}
function mealTitle(){
  if(!MEAL.flour)return ['Firecake','Flour and water, that is all'];
  if(!MEAL.water)return ['Add water','Just a little'];
  if(!MEAL.mixed)return ['Stir the dough','Tap the bowl'];
  if(MEAL.cakes<4)return ['Pat the cakes',`${MEAL.cakes} of 4 cakes`];
  if(!MEAL.baked)return ['Bake on the stone','Tap the hot stone'];
  if(MEAL.given<4)return ['Share a meal',`${MEAL.given} of 4 friends`];
  return ['They shared','A hard, plain bread'];
}
function mealDraw(){
  const svg=$('#mealSvg');if(!svg)return;svg.innerHTML='';
  winterSky(svg);snowGround(svg,720);
  // hut corner
  drawHut(svg,{logs:6,roof:3,door:1,chimney:1,chink:new Set(),fire:1,smoke:1},1280,760);
  // table
  svgNS('rect',{x:80,y:560,width:900,height:40,rx:6,fill:'#6a4a2a'},svg);
  svgNS('rect',{x:110,y:600,width:30,height:220,fill:'#4a3018'},svg);
  svgNS('rect',{x:900,y:600,width:30,height:220,fill:'#4a3018'},svg);
  svgNS('rect',{x:60,y:520,width:940,height:50,rx:10,fill:'#8a6238'},svg);

  // flour sack
  const sack=svgNS('g',{class:'hit',id:'sack',cursor:'pointer',transform:'translate(180 470)'},svg);
  svgNS('path',{d:'M-40 20 C -50 80 50 80 40 20 L 30 -70 L -30 -70 Z',fill:'#e8d9b0',stroke:'#8a7a50','stroke-width':3},sack);
  svgNS('path',{d:'M-30 -70 q 30 -20 60 0',fill:'#d8c490',stroke:'#8a7a50','stroke-width':3},sack);
  svgNS('text',{x:0,y:10,'text-anchor':'middle',fill:'#5a3a1f','font-size':20,'font-weight':'800','font-family':'Fraunces',text:'FLOUR'},sack);
  if(!MEAL.flour)svgNS('circle',{class:'hs-ring',cx:0,cy:-20,r:48},sack);

  // water bucket
  const buck=svgNS('g',{class:'hit',id:'bucket',cursor:'pointer',transform:'translate(360 500)'},svg);
  svgNS('path',{d:'M-32 -10 L -26 70 Q 0 82 26 70 L 32 -10 Z',fill:'#5a6a78',stroke:'#2a3038','stroke-width':3},buck);
  svgNS('ellipse',{cx:0,cy:-10,rx:32,ry:10,fill:MEAL.water?'#5a6a78':'#6a9ac8',stroke:'#2a3038','stroke-width':2},buck);
  svgNS('path',{d:'M-32 -10 a 32 14 0 0 1 64 0',fill:'none',stroke:'#c4a056','stroke-width':4},buck);
  if(MEAL.flour&&!MEAL.water)svgNS('circle',{class:'hs-ring',cx:0,cy:20,r:40},buck);

  // bowl
  const bowl=svgNS('g',{class:'hit',id:'bowl',cursor:'pointer',transform:'translate(560 500)'},svg);
  svgNS('ellipse',{cx:0,cy:36,rx:90,ry:28,fill:'#6a4a2a'},bowl);
  svgNS('path',{d:'M-90 20 Q -80 80 0 86 Q 80 80 90 20',fill:'#c4a070',stroke:'#6a4a2a','stroke-width':3},bowl);
  svgNS('ellipse',{cx:0,cy:20,rx:90,ry:24,fill:MEAL.mixed?'#d8c090':(MEAL.water?'#c8b898':(MEAL.flour?'#efe4c4':'#eee8da'))},bowl);
  if(MEAL.flour&&!MEAL.mixed)svgNS('image',{href:'assets/flour.jpg',x:-70,y:-4,width:140,height:48,preserveAspectRatio:'xMidYMid slice',opacity:MEAL.water?.7:.95},bowl);
  if(MEAL.flour&&MEAL.water&&!MEAL.mixed)svgNS('circle',{class:'hs-ring',cx:0,cy:20,r:50},bowl);

  // cakes on the table
  for(let i=0;i<MEAL.cakes;i++){
    const cx=480+i*80, cy=505;
    mealCake(svg,cx,cy,MEAL.baked);
  }
  // hot stone
  const stone=svgNS('g',{class:'hit',id:'stone',cursor:'pointer',transform:'translate(820 470)'},svg);
  drawFire(stone,0,70,.8);
  svgNS('ellipse',{cx:0,cy:10,rx:70,ry:22,fill:'#5a534c',stroke:'#3a3834','stroke-width':3},stone);
  svgNS('ellipse',{cx:0,cy:4,rx:58,ry:14,fill:'#7a736c'},stone);
  if(MEAL.baked){
    for(let i=0;i<4;i++)mealCake(stone,-36+i*24,-6,1,0.55);
  }else if(MEAL.cakes>=4){
    svgNS('circle',{class:'hs-ring',cx:0,cy:0,r:40},stone);
  }

  // four soldiers waiting
  const seats=[{x:200,y:900},{x:380,y:910},{x:560,y:900},{x:740,y:910}];
  seats.forEach((p,i)=>{
    const g=drawSoldier(svg,'rest',p.x,p.y,.55,{cls:'hit seat'+(i<MEAL.given?' got':'')});
    g.setAttribute('data-i',i);
    if(MEAL.baked&&i>=MEAL.given){
      svgNS('circle',{class:'hs-ring',cx:p.x,cy:p.y-160*.55,r:36},svg);
    }
    if(i<MEAL.given){
      mealCake(svg,p.x+40,p.y-80,1,0.7);
    }
  });

  // bind
  if(!MEAL.flour)onTap($('#sack',svg),mealFlour);
  if(MEAL.flour&&!MEAL.water)onTap($('#bucket',svg),mealWater);
  if(MEAL.flour&&MEAL.water&&!MEAL.mixed)onTap($('#bowl',svg),mealMix);
  if(MEAL.mixed&&MEAL.cakes<4){
    // big pat button also in tray; also tap bowl
    onTap($('#bowl',svg),mealPat);
  }
  if(MEAL.cakes>=4&&!MEAL.baked)onTap($('#stone',svg),mealBake);
  if(MEAL.baked&&MEAL.given<4){
    $$('.seat',svg).forEach(g=>{
      const i=+g.getAttribute('data-i');
      if(i===MEAL.given)onTap(g,()=>mealGive(i));
    });
  }

  const [t,s]=mealTitle();
  setCard($('#mealCard'),t,s,mealSay());
  mealTray();
  fitSVG(svg,0,1400);
}
function mealCake(parent,x,y,baked,s=1){
  const g=svgNS('g',{transform:`translate(${x} ${y}) scale(${s})`},parent);
  svgNS('ellipse',{cx:0,cy:0,rx:34,ry:16,fill:baked?'#8a5a2a':'#e8d3a0',stroke:baked?'#5a3a18':'#c4a878','stroke-width':3},g);
  if(baked)svgNS('ellipse',{cx:-4,cy:-2,rx:12,ry:5,fill:'#c48a48',opacity:'.5'},g);
}
function mealTray(){
  const t=$('#mealTray');
  let html='';
  if(!MEAL.flour)html=`<button class="tbtn wide go" id="mFlour"><svg><use href="#i-bread"/></svg><b>Pour the flour</b></button>`;
  else if(!MEAL.water)html=`<button class="tbtn wide go" id="mWater"><svg><use href="#i-bread"/></svg><b>Add water</b></button>`;
  else if(!MEAL.mixed)html=`<button class="tbtn wide go" id="mMix"><svg><use href="#i-bread"/></svg><b>Stir</b></button>`;
  else if(MEAL.cakes<4)html=`<button class="tbtn wide go" id="mPat"><svg><use href="#i-bread"/></svg><b>Pat a cake (${MEAL.cakes}/4)</b></button>`;
  else if(!MEAL.baked)html=`<button class="tbtn wide go" id="mBake"><svg><use href="#i-fire"/></svg><b>Bake on the stone</b></button>`;
  else if(MEAL.given<4)html=`<div class="tbtn"><svg><use href="#i-heart"/></svg><b>Share with a friend</b></div>`;
  else html=`<button class="tbtn wide" id="mAgain"><svg><use href="#i-reset"/></svg><b>Cook again</b></button>`;
  t.innerHTML=html;
  const map=[['mFlour',mealFlour],['mWater',mealWater],['mMix',mealMix],['mPat',mealPat],['mBake',mealBake],['mAgain',()=>{mealReset();SFX.tap();mealDraw()}]];
  map.forEach(([id,fn])=>{const b=$('#'+id);if(b)onTap(b,fn)});
}
function mealFlour(){if(MEAL.flour)return;MEAL.flour=1;SFX.pour();mealDraw()}
function mealWater(){if(!MEAL.flour||MEAL.water)return;MEAL.water=1;SFX.pour();mealDraw()}
function mealMix(){if(!MEAL.water||MEAL.mixed)return;MEAL.mixed=1;SFX.stir();mealDraw()}
function mealPat(){if(!MEAL.mixed||MEAL.cakes>=4)return;MEAL.cakes++;SFX.place();mealDraw()}
function mealBake(){if(MEAL.cakes<4||MEAL.baked)return;MEAL.baked=1;SFX.sizzle();SFX.crackle();mealDraw();toast('The firecakes are brown.')}
function mealGive(i){
  if(!MEAL.baked||i!==MEAL.given)return;
  MEAL.given++;SFX.place();
  if(MEAL.given>=4&&!MEAL.done){MEAL.done=true;completeSection('meal');setTimeout(()=>speak(mealSay(),$('#helpBtn')),300)}
  mealDraw();
}

registerView('meal',{
  t:'Share a Meal',ico:'i-bread',
  help(){return mealSay()},
  enter(){mealDraw()},
  fit(){fitSVG( $('#mealSvg'),0,1400)}
});
