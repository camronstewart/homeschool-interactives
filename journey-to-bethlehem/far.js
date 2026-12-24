'use strict';
/* ---------- 4. How Far Did They Walk? ---------- */
let farBuilt=false,farSel='days',farWalk=0;
function farIcon(k){const w=s=>'<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid meet">'+s+'</svg>';
 if(k==='days'){let s='';for(let i=0;i<5;i++){const x=14+i*23;s+='<g transform="translate('+x+' 8)"><circle cx="10" cy="12" r="9" fill="'+(i<4?'#ffd36b':'#ffe9b0')+'"/><path d="M0 40a10 10 0 0120 0z" fill="#3a4a7a"/><rect x="-2" y="40" width="24" height="4" fill="#3a4a7a"/><text x="10" y="62" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#5a3a1f">'+(i+1)+'</text></g>'}return w(s)}
 if(k==='utah'){return w('<path d="M0 60l22-34 12 16 14-26 16 26 14-14 20 32z" fill="#8aa0b8"/><path d="M22 26l-6 9 6-3 4 5 6-7z" fill="#fff"/><path d="M48 16l-6 9 6-3 4 5 5-6z" fill="#fff"/><rect y="60" width="120" height="20" fill="#cdbb92"/><path d="M14 70h92" stroke="#8a6238" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(14 72)"><circle r="6" fill="#b5453a"/></g><g transform="translate(106 72)"><circle r="6" fill="#3d5f9e"/></g><text x="34" y="77" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="9" fill="#5a3a1f">Spanish Fork</text><text x="92" y="77" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="9" fill="#5a3a1f">Salt Lake</text><path d="M30 52h60" stroke="#b5453a" stroke-width="2.5" marker-end=""/><path d="M86 48l6 4-6 4M34 48l-6 4 6 4" stroke="#b5453a" stroke-width="2.5" fill="none"/>')}
 if(k==='steps'){let s='';for(let i=0;i<6;i++){const x=16+i*18,y=i%2?30:50;s+='<g transform="translate('+x+' '+y+') rotate('+(i%2?-8:8)+')" opacity="'+(0.45+i*0.1).toFixed(2)+'"><ellipse rx="6" ry="10" fill="#8a5a32"/><circle cy="-13" r="3.5" fill="#8a5a32"/></g>'}return w(s+'<text x="60" y="76" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="14" fill="#5a3a1f">≈ 180,000</text>')}
 if(k==='today'){return w('<path d="M0 62h120" stroke="#6b6b6b" stroke-width="10"/><path d="M0 62h120" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/><g transform="translate(60 50)"><path d="M-34 6v-10l8-4 8-12h30l10 12 10 4v10z" fill="#c8443c"/><path d="M-14-18h12v10h-18zM2-18h10l7 10H2z" fill="#cfe6f5"/><circle cx="-20" cy="7" r="7" fill="#222"/><circle cx="20" cy="7" r="7" fill="#222"/><circle cx="-20" cy="7" r="3" fill="#aaa"/><circle cx="20" cy="7" r="3" fill="#aaa"/></g>')}
 return w('<circle cx="60" cy="40" r="30" fill="#ffe08a" opacity=".5"/>'+starShape(60,38,24,'#f2c14e')+'<path d="M20 70h80" stroke="#8a6238" stroke-width="3" stroke-linecap="round"/>')}
function buildFar(){const F=LINES.far;
 $('#frStage').innerHTML='<div class="fr-top"><div class="fr-route"><svg id="frRoute" viewBox="0 0 1000 230" preserveAspectRatio="none"></svg></div>'
  +'<div class="fr-bar"><div class="fr-prog"><div class="fr-fill" id="frFill"></div><span id="frMiles">0 miles</span></div><button class="fr-walk" id="frWalk"><svg><use href="#i-foot"/></svg><b>Walk</b></button></div></div>'
  +'<div class="fr-cards">'+Object.keys(F).map(k=>'<button class="fr-card" data-k="'+k+'"><span class="fr-ico">'+farIcon(k)+'</span><b>'+F[k].name+'</b></button>').join('')+'</div>'
  +'<div class="fr-say" id="frSay"></div>';
 drawFarRoute();
 $$('.fr-card').forEach(b=>onTap(b,()=>{SFX.tap();selectFar(b.dataset.k,true)}));
 onTap($('#frWalk'),()=>walkFar());
 farBuilt=true;selectFar('days',false)}
function drawFarRoute(){const svg=$('#frRoute');
 svg.innerHTML='<defs><linearGradient id="frsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d9a0"/><stop offset="1" stop-color="#fbeed0"/></linearGradient></defs>'
 +'<rect width="1000" height="230" rx="20" fill="url(#frsky)"/>'
 +'<path d="M0 150c120-50 200-10 320-30s220-60 340-30 220 20 340-10v150H0z" fill="#c9b27a"/><path d="M0 180c200-30 400 10 600 0s300-20 400-10v60H0z" fill="#b89d66"/>'
 +olive(300,176,1.3)+olive(720,170,1.2)+cypress(640,170,1.2)+palm(880,184,1)
 +'<path id="frPath" d="M90 196C260 150 380 210 520 176S780 150 910 190" stroke="#8a6238" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round" fill="none"/>'
 +placeMarker(90,196,'town','Nazareth','',{ly:-44})+placeMarker(910,190,'star','Bethlehem','',{ly:-44})
 +'<g id="frTrav"></g><text x="500" y="40" text-anchor="middle" class="fr-title">About 90 miles on foot</text>'}
function farTraveler(f){const p=$('#frPath'),L=p.getTotalLength(),q=p.getPointAtLength(L*f);$('#frTrav').innerHTML=travelers(q.x,q.y-2,1.05,false)}
function selectFar(k,say){farSel=k;$$('.fr-card').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 const F=LINES.far;$('#frSay').innerHTML='<div><b>'+F[k].name+'</b><p>'+farText(k)+'</p></div>'+speakBtnHTML('mini-speak');
 onTap($('.mini-speak',$('#frSay')),e=>speak(F[k].say,e.currentTarget));
 if(say)speak(F[k].say)}
function farText(k){return {days:'About 4–5 full days of walking, 15–20 miles each day.',utah:'Spanish Fork → Salt Lake City → back again ≈ 90 miles.',steps:'About 180,000 steps on dusty roads!',today:'A car today: about 1½ hours. Long ago: many days.',faith:'Mary and Joseph trusted Heavenly Father every step of the way.'}[k]}
function walkFar(){cancelAnimationFrame(farWalk);SFX.steps(6);const t0=performance.now(),dur=6000;
 const tick=t=>{const k=clamp((t-t0)/dur,0,1);farTraveler(k);$('#frFill').style.width=(k*100)+'%';$('#frMiles').textContent=Math.round(k*90)+' miles · Day '+Math.min(5,Math.floor(k*5)+(k<1?1:0));
  if(k<1)farWalk=requestAnimationFrame(tick);else{SFX.bell();confetti(50);selectFar('faith',true)}};
 farWalk=requestAnimationFrame(tick)}
registerView('far',{t:'How Far Did They Walk?',ico:'i-ruler',help:LINES.farHelp,enter(){if(!farBuilt)buildFar();cancelAnimationFrame(farWalk);farTraveler(0);$('#frFill').style.width='0%';$('#frMiles').textContent='0 miles'},leave(){cancelAnimationFrame(farWalk)}});

/* ---------- home ---------- */
const TILES=[['pack','Pack for the Journey','i-bag'],['walk','Walk the Map','i-map'],['road','The Road Continues','i-road'],['far','How Far Did They Walk?','i-ruler']];
function miniMapTile(kind){const night=kind==='road';
 let o='<svg viewBox="200 40 560 860" preserveAspectRatio="xMidYMid slice">'+mapBase({night});
 if(kind==='walk'){o+='<path class="rt-base" d="'+smoothPath(ROUTE_PTS)+'"/>'+placeMarker(318,172,'town','','')+placeMarker(486,790,'star','','')}
 else{o+='<rect width="1000" height="1000" fill="#0b1030" opacity=".28"/>'+'<g>'+starShape(486,690,26)+'</g>'+'<path class="rl on" d="'+smoothPath(RLEG[2])+'"/>'+'<path class="rl on" d="'+smoothPath(RLEG[3])+'"/>'+placeMarker(486,790,'star','','')+placeMarker(318,172,'town','','')}
 return o+'</svg>'}
$('#tiles').innerHTML=TILES.map(t=>'<button class="tile" data-go="'+t[0]+'"><span class="tile-img">'+(tileArt(t[0])||miniMapTile(t[0]))+'</span><span class="tile-badge"><svg><use href="#'+t[2]+'"/></svg></span><b>'+t[1]+'</b></button>').join('');
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));
drawHero($('#homeHero'));
