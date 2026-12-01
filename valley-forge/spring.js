'use strict';
const SP={part:0,melt:0,fish:0,caught:{},france:0,done:false};
function spReset(){SP.part=0;SP.melt=0;SP.fish=0;SP.caught={};SP.france=0;SP.done=false}
spReset();
const FISHES=[{x:280,y:700,s:1.55,flip:0},{x:500,y:760,s:1.35,flip:1},{x:720,y:720,s:1.7,flip:0},{x:940,y:780,s:1.4,flip:1},{x:1140,y:730,s:1.5,flip:0},{x:1340,y:800,s:1.3,flip:1}];

function spSay(){
  if(SP.part===0)return 'At last the snow began to melt. Tap the sun, and winter will let go. Birds come back. Green comes back. The long winter is ending.';
  if(SP.part===1)return 'In May, fish called shad swam up the Schuylkill River beside the camp. At last there was fresh food! Tap the silver fish to scoop them into the basket. We need six.';
  if(SP.part===2)return 'Then came wonderful news. The King of France promised to help the United States. France would be our friend in the war. Open the letter, and raise the two flags. On May 6 the army celebrated.';
  return 'On June 19, 1778, the army marched out of Valley Forge, stronger than when they came. They had huts, training, friends, and hope. You helped them through the winter.';
}
function spTitle(){
  if(SP.part===0)return ['The snow melts','Tap the sun'];
  if(SP.part===1)return ['The shad run',`${SP.fish} of 6 fish`];
  if(SP.part===2)return ['News from France','A new friend'];
  return ['June 19, 1778','The army marches on'];
}
function spPhoto(){
  const el=$('#spPhoto');
  if(SP.part===0)el.style.backgroundImage=`url(assets/${SP.melt?'huts-sunrise.jpg':'artillery.jpg'})`;
  else if(SP.part===1)el.style.backgroundImage='url(assets/river.jpg)';
  else if(SP.part===2)el.style.backgroundImage='url(assets/lafayette.jpg)';
  else el.style.backgroundImage='url(assets/trego.jpg)';
  el.style.filter=SP.part===0&&!SP.melt?'brightness(.55) saturate(.6)':'brightness(.8)';
}
function spDraw(){
  spPhoto();
  const svg=$('#spSvg');svg.innerHTML='';
  if(SP.part===0){
    // sun to tap
    const sun=svgNS('g',{class:'hit',id:'sun',cursor:'pointer',transform:'translate(1280 140)'},svg);
    svgNS('circle',{cx:0,cy:0,r:54,fill:SP.melt?'#ffe28a':'#f0d48a'},sun);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      svgNS('line',{x1:Math.cos(a)*66,y1:Math.sin(a)*66,x2:Math.cos(a)*86,y2:Math.sin(a)*86,stroke:'#ffe28a','stroke-width':6,'stroke-linecap':'round'},sun);
    }
    if(!SP.melt)svgNS('circle',{class:'hs-ring',cx:0,cy:0,r:70},sun);
    onTap(sun,spMelt);
    if(!SP.melt){
      // leftover snow flakes overlay
      for(let i=0;i<12;i++)svgNS('circle',{cx:150+i*110,cy:200+((i*47)%200),r:3+i%3,fill:'#fff',opacity:'.7'},svg);
    }
  }else if(SP.part===1){
    // river band and fish
    svgNS('ellipse',{cx:800,cy:780,rx:900,ry:220,fill:'#3a6a88',opacity:'.35'},svg);
    // basket
    const bx=200,by=820;
    svgNS('path',{d:`M${bx-50} ${by-30} L ${bx-40} ${by+40} Q ${bx} ${by+55} ${bx+40} ${by+40} L ${bx+50} ${by-30} Z`,fill:'#8a6238',stroke:'#4a3018','stroke-width':3},svg);
    svgNS('text',{x:bx,y:by+80,'text-anchor':'middle',fill:'#fff','font-size':22,'font-weight':'800','font-family':'Nunito',text:SP.fish+' / 6'},svg);
    // a reference photo of a shad
    const card=svgNS('g',{transform:'translate(1260 40)'},svg);
    svgNS('rect',{x:0,y:0,width:280,height:200,rx:16,fill:'#f7f0e0',stroke:'#e0b14a','stroke-width':6},card);
    svgNS('image',{href:'assets/shad.jpg',x:10,y:10,width:260,height:150,preserveAspectRatio:'xMidYMid slice'},card);
    svgNS('text',{x:140,y:184,'text-anchor':'middle',fill:'#1c2430','font-size':18,'font-weight':'800','font-family':'Fraunces',text:'American shad'},card);
    FISHES.forEach((f,i)=>{
      if(SP.caught[i]){
        const cg=drawFish(svg, bx-20+(i%3)*22, by-8-Math.floor(i/3)*14, .35, i%2);
        cg.classList.add('caught');
        return;
      }
      const g=drawFish(svg,f.x,f.y,f.s,f.flip);
      g.setAttribute('data-i',i);
      svgNS('circle',{class:'hs-ring',cx:0,cy:0,r:36},g);
      onTap(g,()=>spCatch(i));
    });
  }else if(SP.part===2){
    // letter / treaty
    const letter=svgNS('g',{class:'hit',id:'letter',cursor:'pointer',transform:'translate(280 180)'},svg);
    if(!SP.france){
      svgNS('rect',{x:0,y:0,width:280,height:200,rx:8,fill:'#efe4c4',stroke:'#c4a056','stroke-width':4},letter);
      svgNS('rect',{x:0,y:0,width:280,height:200,rx:8,fill:'none',stroke:'#8a2a2a','stroke-width':0},letter);
      // folded letter
      svgNS('path',{d:'M0 0 L 140 110 L 280 0',fill:'#e8d9b0',stroke:'#c4a056','stroke-width':3},letter);
      svgNS('circle',{cx:140,cy:100,r:16,fill:'#8c2a2a'},letter);
      svgNS('text',{x:140,y:230,'text-anchor':'middle',fill:'#fff','font-size':22,'font-weight':'800','font-family':'Fraunces',text:'Open the letter'},letter);
      svgNS('circle',{class:'hs-ring',cx:140,cy:100,r:36},letter);
      onTap(letter,spOpen);
    }else{
      svgNS('image',{href:'assets/treaty.jpg',x:0,y:0,width:280,height:360,preserveAspectRatio:'xMidYMid slice'},letter);
      svgNS('rect',{x:0,y:0,width:280,height:360,rx:6,fill:'none',stroke:'#e0b14a','stroke-width':6},letter);
      drawFlag(svg,700,200,'us',2.2);
      drawFlag(svg,980,200,'fr',2.2);
      svgNS('text',{x:840,y:520,'text-anchor':'middle',fill:'#ffe08a','font-size':32,'font-weight':'800','font-family':'Fraunces',text:'France is our friend!'},svg);
    }
  }else{
    // march out + sister links are HTML
    svgNS('text',{x:800,y:140,'text-anchor':'middle',fill:'#ffe08a','font-size':42,'font-weight':'800','font-family':'Fraunces',text:'The army marches on'},svg);
  }
  const [t,s]=spTitle();
  setCard($('#spCard'),t,s,spSay());
  spTray();
  fitSVG(svg,0,1600);
}
function spTray(){
  const t=$('#spTray');
  const parts=[['Melt','i-sun'],['Shad','i-fish'],['France','i-flag'],['March','i-flag']];
  const unlocked=[true,!!SP.melt,SP.fish>=6,!!SP.france];
  t.innerHTML=parts.map((p,i)=>`<button class="tbtn${SP.part===i?' on':''}${((i===1&&SP.melt&&SP.fish<6)||(i===2&&SP.fish>=6&&!SP.france)||(i===3&&SP.france&&!SP.done)?' go':'')}${((i===0&&SP.melt)||(i===1&&SP.fish>=6)||(i===2&&SP.france)||(i===3&&SP.done))?' done':''}" data-p="${i}" ${unlocked[i]?'':'disabled'}><svg><use href="#${p[1]}"/></svg><b>${p[0]}</b></button>`).join('');
  // sister links after done
  const links=$('.sp-links')||(SP.part===3?spEnsureLinks():null);
  if(SP.part===3)spEnsureLinks(); else {const l=$('.sp-links');if(l)l.remove()}
  $$('#spTray .tbtn[data-p]').forEach(b=>onTap(b,()=>{if(b.disabled)return;SFX.tap();SP.part=+b.dataset.p;spDraw();speak(spSay(),$('#helpBtn'))}));
}
function spEnsureLinks(){
  let box=$('.sp-links');
  if(!box){box=document.createElement('div');box.className='sp-links';$('#spStage').appendChild(box)}
  box.innerHTML=`<a class="sister" href="../george-map/"><span class="sister-img" style="background-image:url(assets/washington.jpg)"></span><b>Young George\'s Map</b></a>
    <a class="sister" href="../delaware/"><span class="sister-img" style="background-image:url(assets/leutze.jpg)"></span><b>Crossing the Delaware</b></a>`;
  $$('a',box).forEach(a=>a.addEventListener('click',e=>{if(Date.now()-lastGo<700){e.preventDefault();return}SFX.tap()}));
  return box;
}
function spMelt(){
  if(SP.melt)return;
  SP.melt=1;SFX.thaw();SFX.bird();spDraw();toast('Spring is coming.');
  setTimeout(()=>{SP.part=1;spDraw();speak(spSay(),$('#helpBtn'))},900);
}
function spCatch(i){
  if(SP.caught[i])return;
  SP.caught[i]=1;SP.fish++;SFX.splash();spDraw();
  if(SP.fish>=6){toast('Fresh fish for the camp!');setTimeout(()=>{SP.part=2;spDraw();speak(spSay(),$('#helpBtn'))},800)}
}
function spOpen(){
  if(SP.france)return;
  SP.france=1;SFX.flag();SFX.cannonSoft();setTimeout(()=>SFX.cannonSoft(),400);setTimeout(()=>SFX.cannonSoft(),800);
  completeSection('spring');SP.done=true;confetti(80);
  spDraw();
  setTimeout(()=>{SP.part=3;spDraw();speak(spSay(),$('#helpBtn'))},1400);
}

registerView('spring',{
  t:'Spring Comes',ico:'i-sun',
  help(){return spSay()},
  enter(){spDraw()},
  leave(){const l=$('.sp-links');if(l)l.remove()},
  fit(){fitSVG($('#spSvg'),0,1600)}
});
window.__ready=true;
