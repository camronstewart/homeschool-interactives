'use strict';
/* Grow a Fir: from a winged seed to a Christmas tree, year by year */
const FT=80; // svg units per foot
const GR_H=[0,.15,.4,1,1.6,2.4,3.3,4.3,5.3,6.3,7.3];
const GR_SAY=['The seed is tucked in the soil. Press play to watch the years go by!','Year one: a tiny sprout, smaller than your finger!','Year two: about as tall as a crayon.','Year three: about one foot tall. Count the rings of branches: each year, the fir grows one new ring!','Year four: as tall as your knee.','Year five: about as tall as a kitchen chair.','Year six: about as tall as Luke!','Year seven: taller than Ian and Eliza!','Year eight: big enough to be a Christmas tree! Most Christmas trees grow for seven to ten years.','Year nine: almost as tall as a grown-up.','Year ten: taller than Dad! And it can keep growing for a hundred years.'];
const GR_PH=[{img:'seeds.jpg',name:'Fir seeds',say:'Real fir seeds have a thin wing, like a tiny helicopter blade. The wind spins them far from their mother tree.'},{img:'cone.jpg',name:'A fir cone',say:'Fir cones stand straight up on the branches, like candles. When the seeds are ripe, the cone falls apart and lets them fly.'},{img:'seedling.jpg',name:'A baby fir',say:'This is a real baby fir tree, peeking up through the moss. It is only a few weeks old.'},{img:'farm.jpg',name:'A tree farm',say:'On a Christmas tree farm, farmers plant rows and rows of baby trees, and take care of them for seven to ten years.'},{img:'rings.jpg',name:'Tree rings',say:'Inside the trunk, a tree grows one new ring of wood every year. Count the rings to find out how old a tree is!'}];
const GR_ALMA='Here is something wonderful. In the Book of Mormon, Alma taught that God\'s word is like a seed. If we plant it in our hearts and take care of it with faith and patience, it grows and grows into a tree springing up unto everlasting life. Alma 32, verse 41.';
const GR={y:0,p:0,phase:'seed',play:false,raf:0,cache:{},built:false,said:-1,alma:false};
function grBuild(){const mom=firTree({h:700,w:440,seed:61,p:'r'});
 const kid=(x,ft,name,c)=>{const h=ft*FT;const hr=h*.13;return `<g class="gr-kid" transform="translate(${x},860)"><circle cy="${-h+hr}" r="${hr}" fill="${c}"/><path d="M${-h*.13} ${-h+hr*2.1}Q0 ${-h+hr*1.7} ${h*.13} ${-h+hr*2.1}L${h*.16} ${-h*.42}H${h*.08}L${h*.07} 0H${h*.01}V${-h*.38}H${-h*.01}V0H${-h*.07}L${-h*.08} ${-h*.42}H${-h*.16}Z" fill="${c}"/><text y="40" text-anchor="middle">${name}</text></g>`};
 $('#grSvg').innerHTML=`<defs>${treeDefs('r')}${treeDefs('g2')}<linearGradient id="grSky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" class="sky1"/><stop offset="1" class="sky2"/></linearGradient>
  <linearGradient id="grConeG" x1="0" x2="1"><stop offset="0" stop-color="#5a3518"/><stop offset=".5" stop-color="#9a6a3a"/><stop offset="1" stop-color="#4a2a10"/></linearGradient></defs>
  <rect x="-3000" y="-3000" width="7600" height="4000" fill="url(#grSky)"/>
  ${Array.from({length:40},(_,i)=>{const x=i*125-1000,h=180+((i*53)%90);return `<path class="eg-dist" d="M${x} ${700-h}L${x-h*.3} 700H${x+h*.3}Z"/>`}).join('')}
  <path class="eg-ground" d="M-3000 840H0V1000H-3000ZM1600 850H4600V1000H1600ZM0 840C300 830 600 860 900 852S1300 835 1600 850V1000H0Z"/><rect class="eg-ground" x="-3000" y="990" width="7600" height="1000"/>
  <g class="gr-scale">${Array.from({length:11},(_,i)=>`<g transform="translate(1000,${860-i*FT})"><path d="M0 0H${i%5===0?36:22}" stroke="#fff" stroke-width="3" opacity=".75"/>${i%2===0&&i?`<text x="44" y="8">${i} ft</text>`:''}</g>`).join('')}<path d="M1000 860V${860-10*FT}" stroke="#fff" stroke-width="3" opacity=".6"/></g>
  ${kid(1110,3.4,'Luke','#3b5f8a')}${kid(1200,3.8,'Ian','#8a4b3b')}${kid(1295,4.2,'Eliza','#6b3b8a')}
  <g id="grMom" transform="translate(330,870)">${mom.svg}<g id="grCone" class="gr-cone" transform="translate(26,-520)"><circle r="56" fill="transparent"/><circle class="hs-ring" r="44"/><path d="M-11 18C-15 0 -13 -22 0 -32C13 -22 15 0 11 18Z" fill="url(#grConeG)"/>${Array.from({length:5},(_,i)=>`<path d="M-12 ${12-i*9}Q0 ${6-i*9} 12 ${12-i*9}" stroke="#3a2010" stroke-width="2" fill="none"/>`).join('')}</g></g>
  <g id="grSeeds"></g>
  <g id="grPlant" transform="translate(800,860)"><ellipse rx="70" ry="10" fill="#4a3018" opacity=".6"/><g id="grTree"></g></g>
  <path class="eg-snowcap" d="M-3000 842H0V1000H-3000ZM1600 852H4600V1000H1600ZM0 842C300 832 600 862 900 854S1300 837 1600 852V1000H0Z"/>`;
 $('#grBar').innerHTML=`<button class="gr-play" id="grPlay" aria-label="Play"><svg><use href="#i-play"/></svg></button>
  <div class="gr-track" id="grTrack"><div class="gr-fill" id="grFill"></div>${Array.from({length:11},(_,i)=>`<i style="left:${i*10}%">${i}</i>`).join('')}<div class="gr-thumb" id="grThumb"><svg><use href="#i-sprout"/></svg></div></div>
  <div class="gr-year" id="grYear"><b>0</b><small>years</small></div>
  <button class="gr-ph" id="grPh" aria-label="Real photos"><svg><use href="#i-photo"/></svg></button>`;
 onTap($('#grCone'),grDrop);onTap($('#grPlay'),grToggle);onTap($('#grPh'),grPhotos);grTrack();
 GR.built=true;grReset()}
function grReset(){GR.y=0;GR.p=0;GR.phase='seed';GR.play=false;GR.said=-1;$('#grTree').innerHTML='';$('#grStage').dataset.s='fall';$('#grStage').dataset.phase='seed';$('#grCone').classList.remove('open');grUI()}
function grDrop(){if(GR.phase!=='seed')return;GR.phase='drop';$('#grCone').classList.add('open');SFX.whirr();
 const g=$('#grSeeds');g.innerHTML=Array.from({length:6},(_,i)=>{const x1=356,y1=350,x2=i===0?800:rnd(450,1300),y2=i===0?858:rnd(840,880);return `<g class="gr-seed" style="--x1:${x1}px;--y1:${y1}px;--x2:${x2}px;--y2:${y2}px;animation-delay:${i*.15}s"><g class="spin"><path d="M0 0C10 -4 30 -6 40 0C30 6 10 4 0 0Z" fill="#c9a26a" opacity=".85"/><ellipse rx="6" ry="4" fill="#6b4422"/></g></g>`}).join('');
 setTimeout(()=>{GR.phase='grow';$('#grStage').dataset.phase='grow';SFX.sprout();grDraw();speak('Whee! The wind spun the seeds through the air like little helicopters. One landed in the soft ground. Press play to watch it grow!',$('#helpBtn'));$('#grPlay').classList.add('glow')},2600)}
function grTreeSVG(y){if(GR.cache[y])return GR.cache[y];let s;
 if(y===0)s=`<ellipse cy="-4" rx="7" ry="5" fill="#6b4422"/>`;
 else if(y<=2){const h=GR_H[y]*FT;s=`<path d="M0 0V${-h}" stroke="#7a5a2a" stroke-width="3"/>${Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2;return `<path d="M0 ${-h}l${f1(Math.cos(a)*h*.45)} ${f1(Math.sin(a)*h*.25-h*.1)}" stroke="#4f9a4e" stroke-width="2.5" stroke-linecap="round"/>`}).join('')}${y===2?Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return `<path d="M0 ${-h*.5}l${f1(Math.cos(a)*h*.5)} ${f1(Math.sin(a)*h*.2+h*.05)}" stroke="#2f7a3c" stroke-width="2.5" stroke-linecap="round"/>`}).join(''):''}`}
 else{const h=GR_H[y]*FT;s=firTree({h,w:h*.62,tiers:y+1,seed:90+y,p:'g2',density:.55+y*.04}).svg}
 return GR.cache[y]=s}
function grDraw(){const y=Math.floor(GR.y),f=GR.y-y;const t=$('#grTree');
 if(t.dataset.y!=String(y)){t.dataset.y=y;t.innerHTML=`<g id="grTi">${grTreeSVG(y)}</g>`;if(y>0)SFX.grow()}
 // grow smoothly toward next year
 const h0=GR_H[y]||.01,h1=GR_H[Math.min(10,y+1)]||h0;const sc=y>=3&&y<10?(h0+(h1-h0)*f)/h0:1;$('#grTi').setAttribute('transform',`scale(${sc.toFixed(3)})`);
 const seas=['spring','summer','fall','winter'][Math.floor(f*4)%4];if($('#grStage').dataset.s!==seas){$('#grStage').dataset.s=seas}
 if(y!==GR.said){GR.said=y;if(y>0||GR.play)speak(GR_SAY[y],$('#helpBtn'));if(y===8&&!GR.cheer){GR.cheer=true;SFX.cheer();confetti(50)}}
 if(y>=10&&!GR.alma){GR.alma=true;GR.play=false;grUI();setTimeout(grAlma,2600)}
 grUI()}
function grUI(){const y=GR.y;$('#grFill').style.width=(y*10)+'%';$('#grThumb').style.left=(y*10)+'%';$('#grYear b').textContent=Math.floor(y);$('#grPlay use').setAttribute('href',GR.play?'#i-pause':'#i-play');$('#v-grow').classList.toggle('seedmode',GR.phase!=='grow')}
function grToggle(){if(GR.phase!=='grow'){SFX.oops();$('#grCone').classList.add('flash');setTimeout(()=>$('#grCone').classList.remove('flash'),1500);speak('First, tap the cone at the top of the big tree to let a seed fly!',$('#helpBtn'));return}
 $('#grPlay').classList.remove('glow');if(GR.y>=10){GR.y=0;GR.said=-1;GR.alma=true}GR.play=!GR.play;SFX.tap();grUI();if(GR.play){let last=performance.now();const step=t=>{if(!GR.play||CUR!=='grow')return;const dt=Math.min(.1,(t-last)/1000);last=t;GR.y=Math.min(10,GR.y+dt/3.2);grDraw();if(GR.y>=10){GR.play=false;grUI();return}GR.raf=requestAnimationFrame(step)};GR.raf=requestAnimationFrame(step)}}
function grTrack(){const tr=$('#grTrack');let on=false;const set=e=>{if(GR.phase!=='grow')return;const r=tr.getBoundingClientRect();GR.y=clamp((e.clientX-r.left)/r.width*10,0,10);GR.y=Math.round(GR.y*4)/4;grDraw()};
 tr.addEventListener('pointerdown',e=>{if(GR.phase!=='grow'){grToggle();return}on=true;GR.play=false;tr.setPointerCapture(e.pointerId);set(e)});tr.addEventListener('pointermove',e=>{if(on)set(e)});const end=()=>{if(!on)return;on=false;GR.y=Math.round(GR.y);GR.said=-1;grDraw()};tr.addEventListener('pointerup',end);tr.addEventListener('pointercancel',end)}
function grPhotos(){SFX.tap();const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><h2 class="eg-h">Real fir trees</h2><div class="eg-secrets five">${GR_PH.map((p,i)=>`<button class="eg-sec" data-i="${i}"><span style="background-image:url(assets/${p.img})"></span><b>${p.name}</b></button>`).join('')}</div>`,'wide eg-modal');
 $$('.eg-sec',c).forEach(b=>onTap(b,()=>{const p=GR_PH[+b.dataset.i];const c2=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/${p.img})"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>${p.name}</h2></div></div>`,'photo');const s=$('.mini-speak',c2);onTap(s,()=>speak(p.say,s));speak(p.say,s);closeModal.cb=()=>setTimeout(grPhotos,30)}))}
function grAlma(){if(CUR!=='grow')return;const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/seedling.jpg)"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>A seed of faith</h2><small>Alma 32:41</small></div></div>`,'photo');const b=$('.mini-speak',c);onTap(b,()=>speak(GR_ALMA,b));speak(GR_ALMA,b)}
registerView('grow',{t:'Grow a Fir',ico:'i-sprout',help:()=>GR.phase==='grow'?'Press play, or slide the little sprout along the line, to watch the fir tree grow year by year. Count the rings of branches!':'Every Christmas tree starts as a tiny seed. Tap the cone at the top of the big tree to let the seeds fly!',enter(){if(!GR.built)grBuild();grFit()},fit:()=>grFit(),leave(){GR.play=false;cancelAnimationFrame(GR.raf);grUI()}});
window.GROW={GR,grDrop,grDraw,grToggle};

function grFit(){fitSVG($('#grSvg'),200,1360)}
