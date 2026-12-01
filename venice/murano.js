'use strict';
const GLASS_COLORS=[
  {id:'gold',hex:'#e0b15a',name:'gold'},
  {id:'ruby',hex:'#c0392b',name:'ruby red'},
  {id:'teal',hex:'#1e7a8a',name:'lagoon teal'},
  {id:'cobalt',hex:'#1f4e99',name:'cobalt blue'},
  {id:'white',hex:'#f3efe6',name:'milky white'}
];
const SHAPES=['vase','ornament','bowl','fish'];
const Mu={step:0,color:GLASS_COLORS[0],heat:0,size:.35,shape:'vase',done:false};

function muGlassSVG(){
  const c=Mu.color.hex, glow=clamp(Mu.heat,0,1);
  const inc=Math.round(255*glow*.45);
  const lit=/* mix toward orange */ `rgb(${Math.min(255,parseInt(c.slice(1,3),16)+inc)},${Math.min(255,parseInt(c.slice(3,5),16)+inc/2)},${Math.max(0,parseInt(c.slice(5,7),16)-inc/4)})`;
  const s=Mu.size;
  if(Mu.step>=4||Mu.done){
    if(Mu.shape==='ornament')return `<svg viewBox="0 0 200 200">${muGrad(c,lit)}<circle cx="100" cy="110" r="${40+s*30}" fill="url(#gg)" stroke="#fff8" stroke-width="2"/><rect x="92" y="${110-40-s*30-14}" width="16" height="16" rx="3" fill="#c9a44a"/></svg>`;
    if(Mu.shape==='bowl')return `<svg viewBox="0 0 200 200">${muGrad(c,lit)}<path d="M40 90 Q100 ${70-s*20} 160 90 L150 140 Q100 165 50 140 Z" fill="url(#gg)" stroke="#fff8" stroke-width="2"/></svg>`;
    if(Mu.shape==='fish')return `<svg viewBox="0 0 200 200">${muGrad(c,lit)}<ellipse cx="100" cy="110" rx="${50+s*20}" ry="${22+s*10}" fill="url(#gg)" stroke="#fff8" stroke-width="2"/><path d="M${50-s*10} 110 L20 85 L20 135 Z" fill="url(#gg)"/><circle cx="130" cy="104" r="5" fill="#1a1a1a"/></svg>`;
    return `<svg viewBox="0 0 200 200">${muGrad(c,lit)}<path d="M70 40 L130 40 L120 ${90+s*20} Q100 ${150+s*20} 80 ${90+s*20} Z" fill="url(#gg)" stroke="#fff8" stroke-width="2"/><ellipse cx="100" cy="${148+s*20}" rx="${18+s*6}" ry="6" fill="${c}"/></svg>`;
  }
  // molten blob, grows with blow
  const r=28+s*50;
  return `<svg viewBox="0 0 200 200">${muGrad(c,lit)}
    <ellipse cx="100" cy="${120-s*10}" rx="${r*.85}" ry="${r}" fill="url(#gg)" stroke="#fff6" stroke-width="2">
      <animate attributeName="ry" values="${r};${r*1.04};${r}" dur="1.6s" repeatCount="indefinite"/>
    </ellipse>
    <rect x="96" y="20" width="8" height="${100-s*10}" fill="#888" rx="2"/>
  </svg>`;
}
function muGrad(c,lit){return `<defs><radialGradient id="gg" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="18%" stop-color="${lit}"/><stop offset="100%" stop-color="${c}"/></radialGradient></defs>`}

function muPaintGlass(){const g=$('#muGlass');if(g)g.innerHTML=muGlassSVG()}
function muRender(){
  const steps=['Pick a color','Heat the glass','Blow','Shape it','Bravo!'];
  const work=$('#muWork');
  const title=Mu.done?'Bravo! Grazie!':steps[Mu.step];
  work.innerHTML=`<div class="mu-title">${speakBtnHTML()}<span>${title}</span></div>
    <div class="mu-glass" id="muGlass">${muGlassSVG()}</div>
    ${Mu.step===0?`<div class="mu-colors">${GLASS_COLORS.map(c=>`<button class="mu-col${Mu.color.id===c.id?' on':''}" data-id="${c.id}" style="background:${c.hex}" aria-label="${c.name}"></button>`).join('')}</div>`:''}
    ${Mu.done?`<p style="margin:8px 0 0;font-family:var(--serif);font-size:20px">You made a ${Mu.color.name} glass ${Mu.shape}.</p>`:''}`;
  bindSpeak(work, muHelp());
  if(Mu.step===0)$$('.mu-col',work).forEach(b=>onTap(b,()=>{SFX.tap();Mu.color=GLASS_COLORS.find(c=>c.id===b.dataset.id);muRender()}));
  $('#muBg').style.backgroundImage=`url(${Mu.step<=1?'assets/furnace.jpg':'assets/glassblower.jpg'})`;
  muBar();
}
function muHelp(){
  if(Mu.done)return `Bravo! Grazie! You made a ${Mu.color.name} glass ${Mu.shape}. In Murano, a maestro — a master glassmaker — would smile and say grazie, thank you, for your careful work. Tap Make another to try a new color.`;
  if(Mu.step===0)return 'First, pick a color for your glass. Gold, ruby red, lagoon teal, cobalt blue, or milky white.';
  if(Mu.step===1)return 'Hold Heat to soften the glass in the furnace. The fire is very hot — that is how the glass becomes soft like honey.';
  if(Mu.step===2)return 'Now blow! Hold Blow and watch the glass grow into a bubble, just like a real glassblower.';
  if(Mu.step===3)return 'Choose a shape: a vase, an ornament, a bowl, or a little fish. Then tap Finish.';
  return 'Make a piece of Murano glass.';
}
function muBar(){
  const bar=$('#muBar');
  const steps=5;
  const dots=Array.from({length:steps},(_,i)=>`<i class="${i<Mu.step?'done':i===Mu.step?'on':''}"></i>`).join('');
  let acts='';
  if(Mu.done)acts=`<button class="mu-act" id="muAgain">Make another</button>`;
  else if(Mu.step===0)acts=`<button class="mu-act" id="muNext">This color</button>`;
  else if(Mu.step===1)acts=`<button class="mu-act" id="muHeat">Hold to heat</button>`;
  else if(Mu.step===2)acts=`<button class="mu-act" id="muBlow">Hold to blow</button>`;
  else if(Mu.step===3)acts=SHAPES.map(s=>`<button class="mu-act mu-shape${Mu.shape===s?' on':''}" data-sh="${s}" style="background:${Mu.shape===s?'#27ae60':'#e07a2a'}">${s}</button>`).join('')+`<button class="mu-act" id="muFinish" style="background:var(--brass);color:#2b1d07">Finish</button>`;
  bar.innerHTML=`<div class="mu-steps">${dots}</div>${acts}`;
  const next=$('#muNext');if(next)onTap(next,()=>{SFX.tap();Mu.step=1;muRender();speak(muHelp(),$('#helpBtn'))});
  const heat=$('#muHeat');
  if(heat){
    let hold=null,t0=0;
    const start=e=>{t0=performance.now();SFX.furnace();hold=setInterval(()=>{Mu.heat=clamp(Mu.heat+0.05,0,1);muPaintGlass();if(Mu.heat>=1){clearInterval(hold);hold=null;SFX.chime();Mu.step=2;muRender();speak(muHelp(),$('#helpBtn'))}},80);e.preventDefault()};
    const end=()=>{if(hold){clearInterval(hold);hold=null}};
    heat.addEventListener('pointerdown',start);heat.addEventListener('pointerup',end);heat.addEventListener('pointercancel',end);heat.addEventListener('pointerleave',end);
  }
  const blow=$('#muBlow');
  if(blow){
    let hold=null;
    const start=e=>{SFX.blow();hold=setInterval(()=>{Mu.size=clamp(Mu.size+0.03,0.2,1);muPaintGlass();if(Mu.size>=.75){/* ready but let them keep going a bit */}},90);e.preventDefault()};
    const end=()=>{if(hold){clearInterval(hold);hold=null;if(Mu.size>=.5){Mu.step=3;SFX.glass();muRender();speak(muHelp(),$('#helpBtn'))}}};
    blow.addEventListener('pointerdown',start);blow.addEventListener('pointerup',end);blow.addEventListener('pointercancel',end);
  }
  $$('.mu-shape',bar).forEach(b=>onTap(b,()=>{SFX.tap();Mu.shape=b.dataset.sh;muRender()}));
  const fin=$('#muFinish');if(fin)onTap(fin,()=>{SFX.glass();SFX.cheer();confetti(50);Mu.done=true;Mu.step=4;muRender();speak(muHelp(),$('#helpBtn'));
    setTimeout(()=>{if(CUR==='murano')speak('Grazie!',null,{lang:'it-IT'})},2200)});
  const again=$('#muAgain');if(again)onTap(again,()=>{SFX.tap();Mu.step=0;Mu.heat=0;Mu.size=.35;Mu.done=false;Mu.shape='vase';muRender()});
}

registerView('murano',{
  t:'Murano Glass',ico:'i-glass',
  help:'Welcome to Murano, the island of glass. We will make a glass piece the way a maestro does: pick a color, heat it in the furnace, blow a bubble, and choose a shape. When you finish, we will say grazie — thank you.',
  enter(){muRender()},
  leave(){}
});
