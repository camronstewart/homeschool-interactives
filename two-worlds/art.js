'use strict';
/* Inline SVG artwork: people, sheep, stars, angels, buildings */
let ART_N=0;
function seeded(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function starPath(cx,cy,R,r,n=5,rot=-Math.PI/2){let d='';for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,rr=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return d+'Z'}
function starsField(w,h,n,seed,maxR=2.2){const R=seeded(seed);let s='';for(let i=0;i<n;i++){const x=(R()*w).toFixed(1),y=(R()*h).toFixed(1),r=(.6+R()*maxR).toFixed(2),o=(.45+R()*.55).toFixed(2),d=(R()*4).toFixed(2);s+=R()<.12?`<path class="tw" style="animation-delay:${d}s" d="${starPath(+x,+y,r*3.2,r*1.3)}" fill="#fff6d8" opacity="${o}"/>`:`<circle class="tw" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`}return s}
function glowStar(x,y,s=1,cls=''){return `<g class="gstar ${cls}" transform="translate(${x},${y}) scale(${s})"><circle r="70" fill="url(#gGlow)"/><path d="M0 -150L7 -20L150 0L7 20L0 150L-7 20L-150 0L-7 -20Z" fill="#fff4c8" opacity=".5"/><path d="${starPath(0,0,34,14,8)}" fill="#fffbe8"/><path d="${starPath(0,0,22,9)}" fill="#ffd86b"/></g>`}

/* a simple, warm robed person. feet at (x,y) */
function person(x,y,o={}){const robe=o.robe||'#8a5a3b',skin=o.skin||'#e8b98e',hair=o.hair||'#3b2616',sc=(o.scale||1)*(o.flip?-1:1),sy=o.scale||1;
  const arms=o.arms||'down';let arm='';
  if(arms==='up')arm=`<path d="M-26 -78Q-46 -104 -44 -132" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M26 -78Q46 -104 44 -132" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="-44" cy="-134" r="8" fill="${skin}"/><circle cx="44" cy="-134" r="8" fill="${skin}"/>`;
  else if(arms==='pray')arm=`<path d="M-27 -76Q-30 -52 -8 -50" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M27 -76Q30 -52 8 -50" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="-54" rx="9" ry="12" fill="${skin}"/>`;
  else if(arms==='hold')arm=`<path d="M-28 -76Q-30 -46 -10 -44" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M28 -76Q30 -46 10 -44" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  else arm=`<path d="M-27 -78Q-36 -50 -32 -30" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M27 -78Q36 -50 32 -30" stroke="${robe}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="-32" cy="-28" r="7" fill="${skin}"/><circle cx="32" cy="-28" r="7" fill="${skin}"/>`;
  const body=o.kneel?`<path d="M-22 -92C-34 -70 -36 -30 -30 -6L-78 -2Q-86 0 -78 6L30 6Q40 4 34 -8L26 -92Z" fill="${robe}"/>`
    :`<path d="M-24 -92C-36 -60 -44 -20 -46 0L46 0C44 -20 36 -60 24 -92Z" fill="${robe}"/><path d="M-6 -88L-10 -2M8 -88L12 -2" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`;
  const hy=-118;
  let head=`<circle cy="${hy}" r="25" fill="${skin}"/>`;
  if(o.head){head+=`<path d="M-30 ${hy-4}Q-30 ${hy-34} 0 ${hy-34}Q30 ${hy-34} 30 ${hy-4}L34 ${hy+34}L22 ${hy+30}L20 ${hy+2}Q0 ${hy-14} -20 ${hy+2}L-22 ${hy+30}L-34 ${hy+34}Z" fill="${o.head}"/>`}
  else{head+=`<path d="M-25 ${hy-2}Q-26 ${hy-30} 0 ${hy-30}Q26 ${hy-30} 25 ${hy-2}Q18 ${hy-16} 0 ${hy-15}Q-18 ${hy-16} -25 ${hy-2}Z" fill="${hair}"/>`}
  if(o.beard)head+=`<path d="M-18 ${hy+6}Q-16 ${hy+40} 0 ${hy+44}Q16 ${hy+40} 18 ${hy+6}Q10 ${hy+18} 0 ${hy+18}Q-10 ${hy+18} -18 ${hy+6}Z" fill="${o.beard===true?hair:o.beard}"/>`;
  head+=`<circle cx="-8" cy="${hy+1}" r="2.4" fill="#2a1c12"/><circle cx="8" cy="${hy+1}" r="2.4" fill="#2a1c12"/><path d="M-6 ${hy+11}Q0 ${hy+15} 6 ${hy+11}" stroke="#9a5a44" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const staff=o.staff?`<path d="M40 4V-150Q40 -172 22 -170" stroke="#6b4524" stroke-width="7" fill="none" stroke-linecap="round"/>`:'';
  const baby=o.baby?`<g transform="translate(0,-46)"><path d="M-30 2Q-10 -16 12 -12L30 -2Q10 14 -30 6Z" fill="#fffaf0" stroke="#d9c9a8" stroke-width="2"/><circle cx="21" cy="-10" r="11" fill="#f3c9a4"/><path d="M14 -18Q20 -24 28 -18" stroke="#7a5230" stroke-width="3" fill="none"/></g>`:'';
  const sash=o.sash?`<path d="M-22 -70L24 -30" stroke="${o.sash}" stroke-width="9"/>`:'';
  return `<g class="person ${o.cls||''}" transform="translate(${x},${y}) scale(${sc},${sy})"><ellipse cy="4" rx="48" ry="8" fill="#000" opacity=".22"/>${staff}${body}${sash}${arm}${head}${baby}</g>`}

function sheep(x,y,s=1,flip=false){return `<g class="sheep" transform="translate(${x},${y}) scale(${flip?-s:s},${s})"><ellipse cy="2" rx="30" ry="5" fill="#000" opacity=".18"/><path d="M-16 -8v10M-6 -8v10M8 -8v10M17 -8v10" stroke="#3a3028" stroke-width="4" stroke-linecap="round"/><g fill="#f4efe4"><circle cx="-16" cy="-22" r="13"/><circle cx="0" cy="-28" r="15"/><circle cx="15" cy="-22" r="13"/><circle cx="-6" cy="-16" r="13"/><circle cx="8" cy="-15" r="12"/></g><ellipse cx="26" cy="-30" rx="9" ry="11" fill="#3d342c"/><ellipse cx="31" cy="-38" rx="5" ry="3" fill="#3d342c"/><circle cx="28" cy="-32" r="1.6" fill="#fff"/></g>`}

function angel(x,y,s=1,cls=''){const id='ag'+(ART_N++);return `<g class="angel ${cls}" transform="translate(${x},${y}) scale(${s})"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff8dc" stop-opacity=".95"/><stop offset="1" stop-color="#ffe39a" stop-opacity="0"/></radialGradient></defs><circle r="120" fill="url(#${id})"/>
 <path d="M-14 -40Q-90 -80 -120 -20Q-80 -30 -60 0Q-40 -20 -16 -10Z" fill="#fffdf4" stroke="#f1dfaa" stroke-width="2"/><path d="M14 -40Q90 -80 120 -20Q80 -30 60 0Q40 -20 16 -10Z" fill="#fffdf4" stroke="#f1dfaa" stroke-width="2"/>
 <path d="M-18 -50C-30 -20 -36 30 -40 70L40 70C36 30 30 -20 18 -50Z" fill="#fffaf0"/><path d="M-10 0L-16 66M10 0L16 66" stroke="#e9dcb8" stroke-width="2"/>
 <path d="M-22 -44Q-40 -10 -30 10" stroke="#fffaf0" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M22 -44Q44 -30 60 -44" stroke="#fffaf0" stroke-width="12" stroke-linecap="round" fill="none"/>
 <circle cy="-70" r="20" fill="#f3c9a4"/><path d="M-21 -74Q-22 -96 0 -96Q22 -96 21 -74Q10 -84 0 -82Q-12 -84 -21 -74Z" fill="#e6c27a"/><ellipse cy="-98" rx="26" ry="6" fill="none" stroke="#ffe9a0" stroke-width="4"/>
 <circle cx="-7" cy="-70" r="2" fill="#2a1c12"/><circle cx="7" cy="-70" r="2" fill="#2a1c12"/><path d="M-5 -62Q0 -58 5 -62" stroke="#9a5a44" stroke-width="2" fill="none"/></g>`}

function bethlehemTown(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})" fill="#1b2240" stroke="#0d1126" stroke-width="2">${[[0,0,60,44],[64,-10,50,54],[118,4,56,40],[40,-40,40,30],[150,-30,34,34],[-40,10,36,34]].map(([a,b,w,h])=>`<rect x="${a}" y="${b-h}" width="${w}" height="${h}"/><rect x="${a+4}" y="${b-h-8}" width="${w-8}" height="8"/>`).join('')}${[[14,-30],[78,-44],[132,-24],[52,-58]].map(([a,b])=>`<rect x="${a}" y="${b}" width="8" height="11" fill="#ffcf6e" stroke="none"/>`).join('')}</g>`}
function zarahemlaTown(x,y,s=1){return `<g class="ztown" transform="translate(${x},${y}) scale(${s})"><g class="zwall" fill="#e9dcc0" stroke="#8a7350" stroke-width="2">${[[0,0,70,60],[80,6,54,54],[144,-4,64,64],[-50,12,44,48]].map(([a,b,w,h])=>`<path d="M${a} ${b}V${b-h}L${a+w/2} ${b-h-22}L${a+w} ${b-h}V${b}Z"/>`).join('')}</g><path class="zwall" d="M226 0V-120L262 -150L298 -120V0Z" fill="#f1e6cc" stroke="#8a7350" stroke-width="3"/><path class="zwall" d="M236 -120L262 -170L288 -120Z" fill="#d8c49a" stroke="#8a7350" stroke-width="3"/><rect x="254" y="-60" width="16" height="60" fill="#6b4a2a"/>${[[20,-34],[98,-30],[160,-40],[250,-90]].map(([a,b])=>`<rect x="${a}" y="${b}" width="10" height="14" rx="2" fill="#ffcf6e"/>`).join('')}<g fill="#2f6b3a"><path d="M-80 0Q-90 -60 -70 -90Q-50 -60 -60 0Z"/><path d="M320 0Q312 -70 332 -100Q352 -70 342 0Z"/></g></g>`}

function palm(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0Q-6 -60 6 -110" stroke="#6b4a2a" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#2e6b3f">${[-160,-120,-70,-20,20].map(a=>{const c=Math.cos(a*Math.PI/180),n=Math.sin(a*Math.PI/180);return `<path d="M6 -110Q${(6+c*50).toFixed(1)} ${(-110+n*50-10).toFixed(1)} ${(6+c*90).toFixed(1)} ${(-110+n*70+16).toFixed(1)}Q${(6+c*46).toFixed(1)} ${(-110+n*40+4).toFixed(1)} 6 -110Z"/>`}).join('')}</g></g>`}
function cypress(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="-20" width="8" height="20" fill="#4a3420"/><path d="M0 -150Q26 -100 16 -20H-16Q-26 -100 0 -150Z" fill="#234a33"/></g>`}

function portraitBg(c,seed){return `<defs><radialGradient id="pb${seed}" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#3b4a86"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><rect width="300" height="300" fill="url(#pb${seed})"/>${starsField(300,170,26,seed*7+3,1.6)}`}
function portrait(kind){const P={
 mary:{robe:'#3f5d9e',head:'#f4efe6',skin:'#f0c6a0',baby:true,arms:'hold'},
 joseph:{robe:'#7a5232',head:'#b8452f',skin:'#d9a77c',beard:'#4a301c'},
 shepherd:{robe:'#8c6a3f',head:'#d8c7a0',skin:'#d9a77c',beard:'#3b2616',staff:true},
 nephi:{robe:'#f1ead8',skin:'#b97a4e',hair:'#1d1410',sash:'#b23a3a',arms:'pray'},
 samuel:{robe:'#a8703a',skin:'#b97a4e',hair:'#1d1410',arms:'up'}}[kind]||{};
 const amer=kind==='nephi'||kind==='believers'||kind==='samuel';
 if(kind==='believers')return `<svg viewBox="0 0 300 300" class="portrait" preserveAspectRatio="xMidYMid slice">${portraitBg('#1d3b4a',5)}${person(86,262,{robe:'#3e7a6a',skin:'#c98a5a',hair:'#1d1410',arms:'pray',scale:.95})}${person(214,262,{robe:'#8a4f6a',skin:'#d9a070',hair:'#1d1410',arms:'pray',scale:.95,head:'#e8d9b0'})}${person(150,278,{robe:'#c9a24a',skin:'#c98a5a',hair:'#1d1410',arms:'up',scale:1.02})}</svg>`;
 return `<svg viewBox="0 0 300 300" class="portrait" preserveAspectRatio="xMidYMid slice">${portraitBg(amer?'#1d3b4a':'#1a2248',kind.length)}${person(150,272,{...P,scale:1.55})}</svg>`}
window.ART={starPath,starsField,glowStar,person,sheep,angel,bethlehemTown,zarahemlaTown,palm,cypress,portrait,seeded};
