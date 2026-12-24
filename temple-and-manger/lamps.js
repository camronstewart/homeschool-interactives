'use strict';
/* ---------- 4. Light the Temple Courtyard (closing reflection) ---------- */
const LAMP_LINES=[
 {t:'The baby born in Bethlehem is Jesus Christ, the Son of God.',s:'The baby born in Bethlehem is Jesus Christ, the Son of God.'},
 {t:'He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.',s:'He is the Lord of the Temple, the promised Savior Simeon and Anna rejoiced to see.'},
 {t:'Jesus knows your name, and He knows your heart.',s:'Jesus knows your name, and He knows your heart.'},
 {t:'He is the Light of the World. His light can shine in our home.',s:'He is the Light of the World. His light can shine in our home.'},
 {t:'He is the Bread of Life. He nourishes our souls.',s:'He is the Bread of Life. He nourishes our souls.'},
 {t:'He is the Lamb of God. Because of Him, we can live with Heavenly Father again.',s:'He is the Lamb of God. Because of Him, we can live with Heavenly Father again.'}
];
const LAMPS_DONE='All six lamps are shining. The baby in the manger is the Lord of the Temple. He loves you, and He knows you. Merry Christmas!';
const LAMP_POS=[[330,880],[520,830],[710,800],[890,800],[1080,830],[1270,880]];

function lampsScene(lit){
  let n=lit.filter(Boolean).length;
  let s=ART.defs+`<rect width="1600" height="1000" fill="url(#gNight)"/>`+ART.stars(120,21,1600,420);
  s+=ART.bethStar(800,120,.7);
  // courtyard walls left/right
  s+=`<rect x="0" y="300" width="1600" height="420" fill="#cdbb96"/>`;
  s+=`<rect x="0" y="290" width="1600" height="26" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/>`;
  // temple front center
  s+=`<g transform="translate(608 300) scale(0.96)">`+templeFront(0,0,1).replace('<rect x="170" y="-120" width="60" height="120" fill="#5a3f26"/>','<rect x="170" y="-120" width="60" height="120" fill="#5a3f26"/>')+`</g>`;
  // glow from temple door grows with lamps
  s+=`<ellipse class="lp-doorglow" cx="800" cy="250" rx="220" ry="160" fill="url(#gWarmGlow)" opacity="${(0.15+n*0.14).toFixed(2)}"/>`;
  // colonnades on both sides
  [40,150,260,1340,1450,1560].forEach(x=>{s+=ART.column(x,700,330,46)});
  s+=`<rect x="0" y="330" width="300" height="40" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/><rect x="1300" y="330" width="300" height="40" fill="url(#gStone)" stroke="#a38d66" stroke-width="3"/>`;
  // courtyard floor
  s+=`<rect x="0" y="700" width="1600" height="300" fill="#d8c59e"/>`;
  s+=`<rect x="0" y="700" width="1600" height="22" fill="#d3c199"/>`;
  s+=`<g stroke="#b39c74" stroke-width="2" opacity=".5"><path d="M0 800H1600M0 905H1600M400 722L250 1000M1200 722L1350 1000M800 722V1000"/></g>`;
  // overall warm wash as lamps light
  LAMP_POS.forEach((p,i)=>{s+=ART.oilLamp(p[0],p[1],1.45,!!lit[i],i)});
  return s;
}
const LP={lit:[0,0,0,0,0,0],cur:-1};
function lpDraw(){const svg=$('#lpSvg');svg.innerHTML=lampsScene(LP.lit);
  $$('.oil',svg).forEach(g=>{onTap(g,()=>lpTap(+g.dataset.lamp));g.setAttribute('tabindex','0');g.setAttribute('role','button');g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lpTap(+g.dataset.lamp)}})});
}
function lpCard(){
  const c=$('#lpCard'),n=LP.lit.filter(Boolean).length;
  if(LP.cur<0){c.innerHTML=`<div class="lp-inner">${speakBtnHTML()}<p>Tap the golden oil lamps to light the temple courtyard.</p><span class="lp-count">${n} of 6 lit</span></div>`;
    onTap($('.mini-speak',c),()=>speak(VIEWS.lamps.help,$('.mini-speak',c)));return}
  const L=LAMP_LINES[LP.cur],all=n===6;
  c.innerHTML=`<div class="lp-inner${all?' all':''}">${speakBtnHTML()}<p><span class="lp-n">Lamp ${LP.cur+1}</span>${L.t}${all?`<br><b>${LAMPS_DONE}</b>`:''}</p><span class="lp-count">${n} of 6 lit</span>${all?'<button class="lp-again" aria-label="Light them again"><svg><use href="#i-reset"/></svg></button>':''}</div>`;
  onTap($('.mini-speak',c),()=>speak(L.s+(all?' '+LAMPS_DONE:''),$('.mini-speak',c)));
  const ag=$('.lp-again',c);if(ag)onTap(ag,()=>{SFX.tap();LP.lit=[0,0,0,0,0,0];LP.cur=-1;lpDraw();lpCard()});
}
function lpTap(i){const isNew=!LP.lit[i];LP.lit[i]=1;LP.cur=i;lpDraw();lpCard();SFX.lamp(i);
  const n=LP.lit.filter(Boolean).length,btn=$('#lpCard .mini-speak');
  if(isNew&&n===6){sparkles(60);setTimeout(()=>SFX.finish(),700);speak(LAMP_LINES[i].s+' '+LAMPS_DONE,btn)}
  else speak(LAMP_LINES[i].s,btn);
}
function lpInit(){lpDraw();lpCard()}
registerView('lamps',{t:'Light the Temple Courtyard',ico:'i-lamp',help:'The temple courtyard is waiting for light. Tap each golden oil lamp to light it, and listen. Each lamp tells how the baby born in Bethlehem is the Lord of the Temple, who loves you and knows you.',enter:lpInit});

/* ---------- start ---------- */
drawHome();
