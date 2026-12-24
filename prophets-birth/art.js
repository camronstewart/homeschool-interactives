'use strict';
/* ---------- custom SVG artwork (all drawn by this app) ---------- */
let ARTN=0;
function starPts(cx,cy,R,r,n=5,rot=-Math.PI/2){const p=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,rr=i%2?r:R;p.push((cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1))}return p.join(' ')}
function starsSVG(w,h,n,seed=1,maxR=1.8){let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280};let o='';for(let i=0;i<n;i++){const x=(r()*w).toFixed(1),y=(r()*h).toFixed(1),rr=(.5+r()*maxR).toFixed(2),d=(r()*4).toFixed(2);o+=`<circle class="tw" cx="${x}" cy="${y}" r="${rr}" fill="#fff6d8" style="animation-delay:${d}s" opacity="${(.45+r()*.55).toFixed(2)}"/>`}return o}

/* prophet portrait, viewBox 0 0 200 200 (circular) */
function portraitSVG(p){
  const k=++ARTN, robe2=shade(p.color,-28);
  const hairC={gray:'#b9b3aa',white:'#ece7dd',brown:'#5a3a22',black:'#231a14'}[p.hair];
  let beard='';
  if(p.beard==='long')beard=`<path d="M62 104 C60 150 76 182 100 186 C124 182 140 150 138 104 C132 126 118 134 100 134 C82 134 68 126 62 104Z" fill="${hairC}"/><path d="M84 118 Q100 126 116 118" stroke="${shade(hairC,-30)}" stroke-width="2" fill="none" opacity=".5"/>`;
  else if(p.beard==='short')beard=`<path d="M64 104 C64 140 80 156 100 158 C120 156 136 140 136 104 C130 122 116 130 100 130 C84 130 70 122 64 104Z" fill="${hairC}"/>`;
  let hat='';
  if(p.hat==='crown')hat=`<path d="M60 62 L66 34 L80 50 L100 26 L120 50 L134 34 L140 62 Z" fill="#f2c94c" stroke="#a8761a" stroke-width="2.5" stroke-linejoin="round"/><rect x="59" y="58" width="82" height="9" rx="3" fill="#e0ad33" stroke="#a8761a" stroke-width="2"/><circle cx="100" cy="44" r="4" fill="#b3263a"/><circle cx="76" cy="52" r="3" fill="#2d6fb5"/><circle cx="124" cy="52" r="3" fill="#2d6fb5"/>`;
  else if(p.hat==='band')hat=`<path d="M58 70 Q100 52 142 70 L142 80 Q100 63 58 80Z" fill="#c8452f"/><path d="M136 66 l14 -16 l-4 20z" fill="#e0b13a"/>`;
  const hairTop=p.hat==='crown'?'':`<path d="M58 92 C56 52 76 42 100 42 C124 42 144 52 142 92 C140 74 132 64 124 62 C116 72 84 72 76 62 C68 64 60 74 58 92Z" fill="${hairC}"/>`;
  const sideHair=`<path d="M60 90 q-4 30 6 44 l6 -4 q-6 -18 -4 -38zM140 90 q4 30 -6 44 l-6 -4 q6 -18 4 -38z" fill="${hairC}"/>`;
  return `<svg viewBox="0 0 200 200" class="portrait" aria-hidden="true">
  <defs><clipPath id="pc${k}"><circle cx="100" cy="100" r="94"/></clipPath>
   <radialGradient id="pg${k}" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fff4d6"/><stop offset="1" stop-color="${shade(p.color,40)}"/></radialGradient></defs>
  <circle cx="100" cy="100" r="98" fill="#e8b84a"/><circle cx="100" cy="100" r="94" fill="url(#pg${k})"/>
  <g clip-path="url(#pc${k})">
   <circle cx="100" cy="100" r="70" fill="#fff" opacity=".18"/>
   <path d="M30 200 C34 160 62 146 100 146 C138 146 166 160 170 200Z" fill="${p.color}"/>
   <path d="M84 140 h32 v18 q-16 10 -32 0z" fill="${shade(p.skin,-18)}"/>
   <path d="M62 160 Q100 176 138 160 L146 200 H54Z" fill="${robe2}" opacity=".55"/>
   <path d="M70 150 Q100 168 130 150" stroke="#e8b84a" stroke-width="4" fill="none"/>
   ${sideHair}
   <ellipse cx="64" cy="98" rx="7" ry="10" fill="${p.skin}"/><ellipse cx="136" cy="98" rx="7" ry="10" fill="${p.skin}"/>
   <path d="M64 92 C64 60 78 50 100 50 C122 50 136 60 136 92 C136 118 120 134 100 134 C80 134 64 118 64 92Z" fill="${p.skin}"/>
   ${beard}
   <path d="M76 84 Q84 79 92 84 M108 84 Q116 79 124 84" stroke="#3a2618" stroke-width="3" fill="none" stroke-linecap="round"/>
   <ellipse cx="85" cy="93" rx="3.4" ry="4" fill="#2b1d12"/><ellipse cx="115" cy="93" rx="3.4" ry="4" fill="#2b1d12"/>
   <circle cx="86" cy="91.6" r="1.2" fill="#fff"/><circle cx="116" cy="91.6" r="1.2" fill="#fff"/>
   <path d="M100 96 q-4 10 0 12 q4 -1 3 -4" stroke="${shade(p.skin,-35)}" stroke-width="2" fill="none" stroke-linecap="round"/>
   ${p.beard==='none'?`<path d="M90 114 Q100 122 110 114" stroke="#8a4a36" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:`<path d="M88 114 Q100 120 112 114" stroke="#8a4a36" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>`}
   <ellipse cx="76" cy="106" rx="6" ry="3.5" fill="#d9705a" opacity=".28"/><ellipse cx="124" cy="106" rx="6" ry="3.5" fill="#d9705a" opacity=".28"/>
   ${hairTop}${hat}
  </g>
  <circle cx="100" cy="100" r="94" fill="none" stroke="#f6dc95" stroke-width="2" opacity=".8"/>
  </svg>`;
}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;r=clamp(r,0,255);g=clamp(g,0,255);b=clamp(b,0,255);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}

/* small emblem for each prophet */
function emblemSVG(kind){
  const g={
   scroll:'<path d="M8 8h26v26H8z" fill="#f6e7c1" stroke="#8a6230" stroke-width="2"/><path d="M6 6h30v5H6zM6 31h30v5H6z" fill="#c9a05a" stroke="#8a6230" stroke-width="1.5"/><path d="M13 16h16M13 21h16M13 26h10" stroke="#7a5a30" stroke-width="1.8"/>',
   town:'<path d="M6 34V20l7-6 7 6v14zM22 34V16l8-7 8 7v18z" fill="#e9d3a3" stroke="#8a6230" stroke-width="2"/><rect x="11" y="25" width="5" height="9" fill="#7a5230"/><rect x="27" y="22" width="6" height="6" fill="#f6c95a"/><polygon points="'+starPts(33,8,5,2)+'" fill="#f6c95a"/>',
   ship:'<path d="M5 28h32l-5 8H10z" fill="#8a5a30" stroke="#5a3a1c" stroke-width="2"/><path d="M21 4v24" stroke="#5a3a1c" stroke-width="2.5"/><path d="M22 6c8 4 9 12 8 19H22z" fill="#fbf3df" stroke="#8a6230" stroke-width="1.5"/><path d="M20 9c-7 4-8 10-7 16h7z" fill="#f3e3bf" stroke="#8a6230" stroke-width="1.5"/><path d="M3 37q5-3 9 0t9 0 9 0 9 0" stroke="#4d86b0" stroke-width="2" fill="none"/>',
   tree:'<path d="M20 38V22" stroke="#7a5230" stroke-width="3"/><circle cx="20" cy="16" r="12" fill="#f4f0e2" stroke="#c9b98a" stroke-width="2"/><circle cx="11" cy="22" r="7" fill="#f4f0e2" stroke="#c9b98a" stroke-width="2"/><circle cx="29" cy="22" r="7" fill="#f4f0e2" stroke="#c9b98a" stroke-width="2"/><circle cx="16" cy="14" r="2" fill="#fff"/><circle cx="24" cy="18" r="2" fill="#fff"/>',
   flame:'<path d="M20 4c6 8 11 12 11 20a11 11 0 01-22 0c0-5 3-8 5-11 1 4 3 5 4 6 0-6 0-10 2-15z" fill="#f2a33a" stroke="#b5652a" stroke-width="2"/><path d="M20 18c3 4 5 6 5 10a5 5 0 01-10 0c0-3 2-5 5-10z" fill="#ffe08a"/>',
   crown:'<path d="M6 30 L8 12 L15 21 L20 8 L25 21 L32 12 L34 30Z" fill="#f2c94c" stroke="#a8761a" stroke-width="2" stroke-linejoin="round"/><rect x="6" y="29" width="28" height="6" rx="2" fill="#e0ad33" stroke="#a8761a" stroke-width="1.5"/>',
   plates:'<path d="M8 10h24v24H8z" fill="#e2b84e" stroke="#9a7420" stroke-width="2"/><path d="M8 16h24M8 28h24" stroke="#9a7420" stroke-width="1.5"/><circle cx="12" cy="13" r="1.5" fill="#7a5a14"/><circle cx="28" cy="13" r="1.5" fill="#7a5a14"/><path d="M13 21h14M13 24h14" stroke="#9a7420" stroke-width="1.2"/>',
   star:'<polygon points="'+starPts(20,20,17,7)+'" fill="#ffe08a" stroke="#d09a2a" stroke-width="2" stroke-linejoin="round"/><polygon points="'+starPts(20,20,8,3)+'" fill="#fff8dc"/>'
  };
  return `<svg viewBox="0 0 40 40" class="emblem" aria-hidden="true">${g[kind]||g.star}</svg>`;
}

/* hero background: night sky over Bethlehem hills with a scroll */
function heroSVG(){
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1130"/><stop offset=".55" stop-color="#1d2a5c"/><stop offset="1" stop-color="#3b3a6b"/></linearGradient>
   <radialGradient id="hglow"><stop offset="0" stop-color="#fff3bf" stop-opacity=".95"/><stop offset=".25" stop-color="#ffd86b" stop-opacity=".45"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
   <linearGradient id="hhill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d55"/><stop offset="1" stop-color="#141634"/></linearGradient></defs>
  <rect width="1600" height="1000" fill="url(#hsky)"/>${starsSVG(1600,700,150,7)}
  <circle cx="1180" cy="230" r="260" fill="url(#hglow)"/>
  <polygon points="${starPts(1180,230,62,26)}" fill="#fff4c2"/><polygon points="${starPts(1180,230,30,12)}" fill="#fff"/>
  <path d="M1180 290 L1120 640 L1240 640Z" fill="#fff3bf" opacity=".10"/>
  <path d="M0 640 Q300 560 620 630 T1200 610 T1600 640 V1000 H0Z" fill="#232650"/>
  <path d="M0 720 Q360 640 760 720 T1600 700 V1000 H0Z" fill="url(#hhill)"/>
  <g fill="#1a1c3d" opacity=".95"><rect x="380" y="640" width="70" height="46"/><rect x="460" y="620" width="56" height="66"/><path d="M456 622l32-24 32 24z"/><rect x="524" y="650" width="80" height="40"/><rect x="330" y="660" width="44" height="30"/><rect x="612" y="636" width="50" height="50"/></g>
  <g fill="#f6c95a" opacity=".8"><rect x="474" y="640" width="8" height="10"/><rect x="494" y="640" width="8" height="10"/><rect x="548" y="664" width="7" height="9"/></g>
  </svg>`;
}

/* tile art */
function tileArtSVG(kind){
  const sky='<defs><linearGradient id="tsk'+kind+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2350"/><stop offset="1" stop-color="#4a4478"/></linearGradient></defs><rect width="300" height="260" fill="url(#tsk'+kind+')"/>'+starsSVG(300,180,26,kind.length*13+3,1.4);
  if(kind==='scroll')return `<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice">${sky}
    <g transform="translate(30 70)"><rect x="16" y="0" width="210" height="150" rx="6" fill="#f3e2b8" stroke="#b58b4a" stroke-width="3"/>
    <rect x="0" y="-10" width="26" height="170" rx="12" fill="#d9b677" stroke="#9a7436" stroke-width="3"/><rect x="216" y="-10" width="26" height="170" rx="12" fill="#d9b677" stroke="#9a7436" stroke-width="3"/>
    <path d="M46 110 H196" stroke="#b58b4a" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    ${[60,95,130,165].map((x,i)=>`<circle cx="${x}" cy="${i%2?110:110}" r="9" fill="${['#7b4b9e','#b5652a','#2f6f8f','#2e7d6b'][i]}" stroke="#e8b84a" stroke-width="3"/>`).join('')}
    <path d="M56 40h130M56 58h110M56 76h120" stroke="#a98a55" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
    <polygon points="${starPts(250,40,20,8)}" fill="#fff1b0"/></svg>`;
  if(kind==='match')return `<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice">${sky}
    <rect x="26" y="50" width="90" height="70" rx="12" fill="#fbf3df" stroke="#e8b84a" stroke-width="4"/><path d="M40 72h60M40 88h44" stroke="#a98a55" stroke-width="5" stroke-linecap="round"/>
    <circle cx="222" cy="86" r="40" fill="#7b4b9e" stroke="#e8b84a" stroke-width="4"/><circle cx="222" cy="74" r="14" fill="#e8c39a"/><path d="M198 116q24-26 48 0z" fill="#5a3478"/>
    <path d="M116 86 C150 86 150 86 182 86" stroke="#ffe08a" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>
    <path d="M150 130 V160" stroke="#ffe08a" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>
    <g transform="translate(100 170)">${mangerMini(100,70)}</g></svg>`;
  if(kind==='worlds')return `<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice">${sky}
    <circle cx="150" cy="150" r="88" fill="#2d5f8a" stroke="#e8b84a" stroke-width="4"/>
    <path d="M92 110q30-16 44 6q-8 30-20 36q-20-8-24-42zM150 180q22-10 34 6q-6 30-24 36q-16-14-10-42z" fill="#6f9a5a"/>
    <path d="M196 96q26 6 26 30q-14 26-30 20q-10-24 4-50z" fill="#6f9a5a"/>
    <polygon points="${starPts(150,40,24,10)}" fill="#fff1b0"/>
    <path d="M150 62 V90" stroke="#fff1b0" stroke-width="3" opacity=".6"/></svg>`;
  return `<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice">${sky}
    <polygon points="${starPts(150,56,30,12)}" fill="#fff1b0"/><path d="M150 86 L80 250 H220Z" fill="#fff3bf" opacity=".12"/>
    <g transform="translate(50 110) scale(1)">${mangerMini(200,130)}</g>
    <circle cx="238" cy="196" r="30" fill="#a8232a" stroke="#e8b84a" stroke-width="4"/><polygon points="${starPts(238,196,14,6)}" fill="#f2c94c"/></svg>`;
}
function mangerMini(w,h){return `<g>
  <path d="M0 ${h} L${w*.1} ${h*.35} L${w*.9} ${h*.35} L${w} ${h}Z" fill="#7a5230"/>
  <path d="M${w*.1} ${h*.35} L${w*.9} ${h*.35} L${w*.84} ${h*.55} L${w*.16} ${h*.55}Z" fill="#9a6a3c"/>
  <ellipse cx="${w/2}" cy="${h*.34}" rx="${w*.26}" ry="${h*.14}" fill="#f4e3b2"/>
  <circle cx="${w*.36}" cy="${h*.3}" r="${h*.12}" fill="#f1cfaa"/><path d="M${w*.4} ${h*.3} q${w*.12} -${h*.12} ${w*.24} 0 q-${w*.12} ${h*.1} -${w*.24} 0z" fill="#fffaf0"/>
  <circle cx="${w*.36}" cy="${h*.3}" r="${h*.2}" fill="#ffe9a8" opacity=".35"/>
  </g>`}
