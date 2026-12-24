'use strict';
/* ---------- custom SVG artwork: items, travelers, scenery ---------- */
const ITEMS={
waterskin:'<svg viewBox="0 0 100 100"><path d="M42 12h16v7H42z" fill="#8a5a32"/><path d="M40 20c-14 6-20 20-18 36 2 18 12 30 28 30s26-12 28-30c2-16-4-30-18-36z" fill="#9c6a3c"/><path d="M40 20c-14 6-20 20-18 36 2 18 12 30 28 30 4 0 7-.6 10-1.6-12-4-18-16-18-30 0-14 4-26 10-33-4-1-8-1.6-12-1.4z" fill="#b5814d" opacity=".7"/><path d="M36 22h28" stroke="#5a3a1f" stroke-width="3"/><path d="M30 50c6 4 34 4 40 0" stroke="#6e4726" stroke-width="2.5" fill="none" stroke-dasharray="3 3"/><ellipse cx="64" cy="40" rx="5" ry="9" fill="#fff" opacity=".18"/></svg>',
bread:'<svg viewBox="0 0 100 100"><ellipse cx="40" cy="62" rx="32" ry="16" fill="#d9a65b"/><ellipse cx="40" cy="58" rx="32" ry="16" fill="#e9bd74"/><ellipse cx="40" cy="56" rx="26" ry="11" fill="#f3d29a"/><path d="M26 54c4-3 8-3 12 0M42 52c4-3 8-3 12 0" stroke="#c7904a" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="46" rx="30" ry="13" fill="#e3b36a"/><ellipse cx="40" cy="43" rx="24" ry="9" fill="#f1cd92"/><g transform="translate(70 62)"><circle r="15" fill="#6e3f6b"/><circle cx="-4" cy="-4" r="6" fill="#8d5a88" opacity=".7"/><path d="M0-15c1-4 3-5 5-5" stroke="#5b7a3a" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(80 38) rotate(20)"><circle r="11" fill="#7d4a2a"/><path d="M-6-3c3 3 9 3 12 0" stroke="#a86a3c" stroke-width="1.6" fill="none"/><circle cx="0" cy="-11" r="2" fill="#5b7a3a"/></g></svg>',
cloak:'<svg viewBox="0 0 100 100"><path d="M50 12c-10 0-16 6-18 12L14 80c8 6 22 9 36 9s28-3 36-9L68 24c-2-6-8-12-18-12z" fill="#8c6a4a"/><path d="M50 12c-10 0-16 6-18 12L14 80c6 4 14 7 22 8L40 26c2-6 5-10 10-14z" fill="#a37f5a" opacity=".8"/><path d="M32 24c6 6 30 6 36 0" stroke="#5e4329" stroke-width="4" fill="none"/><path d="M22 70c18 6 38 6 56 0M18 78c20 7 44 7 64 0" stroke="#6e5036" stroke-width="2" fill="none" opacity=".7"/><circle cx="50" cy="27" r="4" fill="#e8b84a"/></svg>',
lamp:'<svg viewBox="0 0 100 100"><path d="M62 30c-8-10 2-16-2-24 10 6 12 16 6 24z" fill="#ffb13b"/><path d="M62 28c-4-6 1-9-1-14 5 3 6 9 3 14z" fill="#fff1a8"/><path d="M20 52c0-10 12-16 28-16s26 6 26 14c0 4-8 6-14 6l-6 10H34l-4-10c-6-1-10-2-10-4z" fill="#b5653a"/><path d="M20 52c0-10 12-16 28-16 3 0 6 .2 9 .6-10 2-16 8-16 15 0 3 3 5 7 6H30c-6-1-10-2-10-5.6z" fill="#cc7c4a" opacity=".8"/><ellipse cx="46" cy="44" rx="10" ry="4" fill="#5a2f1a"/><path d="M60 46l16-14" stroke="#3a2414" stroke-width="3" stroke-linecap="round"/><path d="M28 70h36l-4 8H32z" fill="#9c5430"/><ellipse cx="46" cy="80" rx="22" ry="4" fill="#7d4124"/></svg>',
swaddle:'<svg viewBox="0 0 100 100"><path d="M50 10c-16 0-26 14-26 34v40c0 6 10 8 26 8s26-2 26-8V44c0-20-10-34-26-34z" fill="#f4ead6"/><ellipse cx="50" cy="26" rx="20" ry="15" fill="#f7c9a3"/><path d="M32 22c4-10 32-10 36 0-6-4-30-4-36 0z" fill="#e9dcc4"/><path d="M26 44c14 8 34 8 48 0M25 56c15 8 35 8 50 0M25 68c15 8 35 8 50 0M25 80c15 7 35 7 50 0" stroke="#cdbb9a" stroke-width="3" fill="none"/><path d="M40 28c2 2 4 2 6 0M54 28c2 2 4 2 6 0" stroke="#6b4a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M47 34c2 1.5 4 1.5 6 0" stroke="#b5654a" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
flashlight:'<svg viewBox="0 0 100 100"><path d="M70 24l26-12v52L70 52z" fill="#fff3a0" opacity=".6"/><path d="M22 36h40l10-12v40L62 52H22z" fill="#3b6fb5"/><path d="M62 24h10v40H62z" fill="#c9d2dc"/><path d="M22 36h8v16h-8z" fill="#2b4f85"/><rect x="36" y="40" width="12" height="6" rx="2" fill="#e8b84a"/><path d="M22 38h40" stroke="#fff" stroke-opacity=".25" stroke-width="3"/></svg>',
suitcase:'<svg viewBox="0 0 100 100"><path d="M40 22V10h20v12" stroke="#8a9099" stroke-width="4" fill="none"/><rect x="18" y="22" width="64" height="62" rx="8" fill="#c8443c"/><rect x="18" y="22" width="64" height="62" rx="8" fill="none" stroke="#8e2a26" stroke-width="3"/><path d="M50 24v58" stroke="#8e2a26" stroke-width="3"/><rect x="26" y="30" width="8" height="46" rx="3" fill="#e0655c" opacity=".7"/><circle cx="30" cy="88" r="5" fill="#333"/><circle cx="70" cy="88" r="5" fill="#333"/><rect x="62" y="44" width="12" height="10" rx="2" fill="#f2d27a"/></svg>',
sneakers:'<svg viewBox="0 0 100 100"><path d="M10 62c0-10 4-22 10-30 4 6 8 8 12 6l4-6c6 8 14 12 26 14 12 2 26 6 28 14 1 6-2 10-8 10H16c-4 0-6-3-6-8z" fill="#e8eef5"/><path d="M10 66h80c0 6-3 9-8 9H16c-4 0-6-3-6-9z" fill="#3f7fd1"/><path d="M40 42l14 6M36 48l14 6M32 54l14 6" stroke="#3f7fd1" stroke-width="2.5" stroke-linecap="round"/><path d="M62 46c8 2 20 6 26 14" stroke="#c9d3df" stroke-width="3" fill="none"/><path d="M22 34l8 4" stroke="#d64545" stroke-width="3" stroke-linecap="round"/></svg>'
};
function itemSVG(k){return ITEMS[k]||''}
// inline version (a <g>) for drawing items inside another SVG, where a nested <svg> would ignore transforms
function itemG(k){return (ITEMS[k]||'').replace(/^<svg[^>]*>/,'<g>').replace(/<\/svg>$/,'</g>')}

/* travelers: Joseph leading a donkey with Mary riding (a traditional picture) */
function travelers(x,y,s=1,flip=false){return '<g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')">'
 +'<ellipse cx="6" cy="4" rx="52" ry="6" fill="#000" opacity=".18"/>'
 +'<g class="dn"><path d="M-8-14v16M4-14v16M22-14v16M32-14v16" stroke="#6f6a63" stroke-width="5" stroke-linecap="round"/>'
 +'<ellipse cx="12" cy="-24" rx="28" ry="13" fill="#9a948b"/><path d="M32-30c6-8 8-16 12-22l8 4c-2 8-6 16-10 22z" fill="#9a948b"/>'
 +'<ellipse cx="50" cy="-54" rx="10" ry="7" fill="#a8a299" transform="rotate(-20 50 -54)"/><path d="M44-60l-2-12 6 8zM52-61l4-11 1 10z" fill="#8a847b"/><circle cx="53" cy="-55" r="1.6" fill="#222"/>'
 +'<path d="M-16-26c-4 4-4 10-2 14" stroke="#7d786f" stroke-width="3" fill="none"/><path d="M-8-36h30v10h-30z" fill="#b5453a"/><path d="M-4-34h6v8h-6zM10-34h6v8h-6z" fill="#e8b84a" opacity=".8"/></g>'
 +'<g class="mary"><path d="M-2-36c-6-16-2-34 10-36 12 2 16 20 10 36z" fill="#3d5f9e"/><circle cx="8" cy="-76" r="8" fill="#f1c6a0"/>'
 +'<path d="M-2-76c0-10 20-10 20 0v8c-4-6-16-6-20 0z" fill="#f4efe2"/><path d="M-2-72c-4 4-4 10-2 14" stroke="#f4efe2" stroke-width="4" fill="none"/></g>'
 +'<g class="joseph"><path d="M-44-2l3-22h12l3 22z" fill="#7a5636"/><path d="M-41-24v-18c0-6 12-6 12 0v18z" fill="#9c7444"/>'
 +'<circle cx="-35" cy="-50" r="7.5" fill="#e8b78f"/><path d="M-43-51c0-8 16-8 16 0-3-3-13-3-16 0z" fill="#efe6d2"/><path d="M-41-47c1 6 11 6 12 0-2 4-10 4-12 0z" fill="#5a3a22"/>'
 +'<path d="M-22-4l2-40" stroke="#6b4a2b" stroke-width="2.6" stroke-linecap="round"/></g></g>'}
function camel(x,y,s=1,col='#c89a5b'){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-20 0v-16M-12 0v-16M12 0v-16M20 0v-16" stroke="'+col+'" stroke-width="4"/><ellipse cx="0" cy="-22" rx="24" ry="10" fill="'+col+'"/><path d="M-12-28c2-12 12-12 14 0zM2-28c2-10 10-10 12 0z" fill="'+col+'"/><path d="M20-26c6-8 6-18 10-24l6 3c-2 8-4 16-8 23z" fill="'+col+'"/><ellipse cx="37" cy="-52" rx="7" ry="4" fill="'+col+'"/><rect x="-14" y="-40" width="26" height="10" rx="3" fill="#8e3b4a"/></g>'}
function wiseMan(x,y,s=1,col='#6a3f8f'){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-10 0l2-30h16l2 30z" fill="'+col+'"/><circle cx="0" cy="-38" r="8" fill="#d9a77e"/><path d="M-9-40l9-10 9 10z" fill="#e8b84a"/><path d="M-6-34c1 6 11 6 12 0-2 4-10 4-12 0z" fill="#4a3020"/><rect x="8" y="-22" width="9" height="7" rx="1.5" fill="#e8b84a"/></g>'}
function starShape(cx,cy,r,fill='#ffe08a'){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return '<path d="'+d+'z" fill="'+fill+'"/>'}
function starsField(w,h,n,seed=1){let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280};let o='';for(let i=0;i<n;i++){const x=r()*w,y=r()*h,rr=.8+r()*1.8;o+='<circle class="tw" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rr.toFixed(1)+'" fill="#fff" opacity="'+(0.4+r()*0.6).toFixed(2)+'" style="animation-delay:'+(r()*3).toFixed(2)+'s"/>'}return o}
function house(x,y,s=1,wall='#e8d3a8',roof='#b9805a'){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-16" y="-20" width="32" height="20" fill="'+wall+'"/><path d="M-19-20h38l-3-6h-32z" fill="'+roof+'"/><rect x="-4" y="-12" width="8" height="12" fill="#6b4a2b"/><rect x="7" y="-14" width="6" height="6" fill="#ffd98c"/></g>'}
function palm(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0c-2-14 0-26 3-36" stroke="#8a6238" stroke-width="4" fill="none"/><g fill="#4f8a45"><path d="M3-36c-10-6-20-4-26 2 8-2 16 0 26 2z"/><path d="M3-36c10-8 20-6 26 0-8-2-16 0-26 4z"/><path d="M3-36c-4-10-2-18 4-22-2 8-2 14-2 22z"/><path d="M3-36c-12-2-18-10-18-16 6 6 12 10 18 16z"/><path d="M3-36c12-2 18-8 20-16-6 6-12 12-20 16z"/></g></g>'}
function olive(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0v-12" stroke="#6b4a2b" stroke-width="3"/><ellipse cx="0" cy="-18" rx="14" ry="9" fill="#7d9456"/><ellipse cx="-4" cy="-20" rx="8" ry="5" fill="#93a868" opacity=".7"/></g>'}
function cypress(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0c-5-4-5-22 0-34 5 12 5 30 0 34z" fill="#3f6b3a"/></g>'}
function manger(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-26" y="-14" width="52" height="14" rx="3" fill="#a67c4a"/><path d="M-24-14l6-7h36l6 7z" fill="#e9cf7a"/><circle cx="0" cy="-20" r="8" fill="#ffe6a3"/><path d="M-8-20a8 8 0 0116 0" fill="#fff6dc"/></g>'}

/* ---------- home hero: Bethlehem under the star ---------- */
function drawHero(svg){const W=1600,H=1000;svg.setAttribute('viewBox','0 0 '+W+' '+H);
 svg.innerHTML='<defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1030"/><stop offset=".55" stop-color="#2a2756"/><stop offset="1" stop-color="#6b4a6a"/></linearGradient>'
 +'<radialGradient id="hglow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd36b" stop-opacity=".35"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>'
 +'<linearGradient id="hh1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4a6e"/><stop offset="1" stop-color="#3b3150"/></linearGradient></defs>'
 +'<rect width="'+W+'" height="'+H+'" fill="url(#hsky)"/>'+starsField(W,560,140,7)
 +'<circle cx="1180" cy="190" r="260" fill="url(#hglow)"/><g class="hero-star">'+starShape(1180,190,54)+'<path d="M1180 60v-40M1180 320v60M1050 190h-60M1310 190h60" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>'
 +'<path d="M0 600c200-80 380-40 560-70s340-90 560-40 320 40 480 10v520H0z" fill="url(#hh1)"/>'
 +'<path d="M0 700c260-60 420-10 700-40s520-60 900-10v360H0z" fill="#3a2e44"/>'
 +'<g opacity=".95">'+house(980,700,2.2,'#d9c49c','#a8744e')+house(1060,712,2.8,'#e3cfa6','#b27d55')+house(1150,700,2.2,'#d2bc93','#a06d49')+house(905,716,1.8)+house(1230,716,1.9)+'</g>'
 +'<g transform="translate(1090 790)"><path d="M-90 0v-70h180V0z" fill="#c9ae82"/><path d="M-100-70l100-50 100 50z" fill="#8a5a36"/><rect x="-70" y="-50" width="140" height="50" fill="#7a5a3a"/>'
 +'<circle cx="0" cy="-30" r="70" fill="url(#hglow)" opacity=".8"/>'+manger(0,-4,1.2)+'</g>'
 +travelers(990,800,1.3,false)
 +'<path d="M0 830c300-40 600 20 900 0s500-30 700-10v200H0z" fill="#2a2233"/>'
 +olive(300,860,2.4)+olive(1420,880,2.6)+cypress(150,850,2.2)+palm(1330,820,2)}

/* ---------- pack room: Nazareth house interior ---------- */
function drawPackRoom(svg){
 svg.innerHTML='<defs><linearGradient id="pwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd7ab"/><stop offset="1" stop-color="#d2b585"/></linearGradient></defs>'
 +'<rect width="600" height="760" fill="url(#pwall)"/>'
 +'<path d="M0 0h600v40H0z" fill="#8a6238"/><path d="M0 40h600" stroke="#6b4a2b" stroke-width="4"/>'
 +'<path d="M60 90h150v170c0 40-150 40-150 0z" fill="#8fb3d1"/><path d="M60 90h150v170c0 40-150 40-150 0z" fill="none" stroke="#6b4a2b" stroke-width="10"/><path d="M135 90v190M60 180h150" stroke="#6b4a2b" stroke-width="6"/>'+olive(135,262,1.8)
 +'<g transform="translate(440 130)"><rect x="-70" y="0" width="140" height="10" fill="#6b4a2b"/><path d="M-44 10v34c0 14 60 14 60 0V10z" fill="#b5653a"/><rect x="26" y="-40" width="26" height="40" rx="6" fill="#c98a52"/></g>'
 +'<text x="300" y="330" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="30" fill="#6b4a2b" opacity=".55">A home in Nazareth</text>'
 +'<rect x="0" y="560" width="600" height="200" fill="#a8814f"/><path d="M0 560h600" stroke="#7a5a34" stroke-width="5"/>'
 +'<g id="pkBundleT" transform="translate(300 575) scale(1.6)"><g id="pkBundle"></g></g>'}
function bundleSVG(items){const pos={cloak:[0,-34],waterskin:[-62,-40],bread:[60,-40],lamp:[-30,-84],swaddle:[32,-82]};
 let o='<ellipse cx="0" cy="50" rx="140" ry="16" fill="#000" opacity=".15"/>';
 for(const k of items){const p=pos[k]||[0,0];o+='<g class="in-bundle" transform="translate('+p[0]+' '+p[1]+') scale(.78)"><g transform="translate(-50 -50)">'+itemG(k)+'</g></g>'}
 o+='<path d="M-118-8h236l-16 62c-2 8-10 12-20 12h-164c-10 0-18-4-20-12z" fill="#c89a55"/>'
  +'<path d="M-118-8h40l-8 74h-14c-10 0-18-4-20-12z" fill="#d8ad68" opacity=".7"/>'
  +'<path d="M-124-20h248v16h-248z" rx="6" fill="#a87a3e"/>'
  +'<path d="M-104 6l8 56M-78 6l5 56M-52 6l3 56M-26 6l1 56M0 6v56M26 6l-1 56M52 6l-3 56M78 6l-5 56M104 6l-8 56" stroke="#9c6f36" stroke-width="3"/>'
  +'<path d="M-112 16h224M-108 36h216M-104 54h208" stroke="#e0b878" stroke-width="3" opacity=".8"/>';
 return o}
/* ---------- home tile artwork ---------- */
function tileArt(kind){const head=bg=>'<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice"><rect width="300" height="300" fill="'+bg+'"/>';
 if(kind==='pack'){let o=head('#f3e2bf');o+='<rect y="215" width="300" height="85" fill="#b98a55"/><g transform="translate(150 220) scale(1.15)">'+bundleSVG(['waterskin','bread','cloak','lamp','swaddle'])+'</g>';
  o+='<g transform="translate(14 22) scale(.66)">'+itemG('cloak')+'</g><g transform="translate(222 18) scale(.62)">'+itemG('lamp')+'</g>';return o+'</svg>'}
 if(kind==='far'){let o=head('#dcebf2');o+='<circle cx="240" cy="56" r="26" fill="#ffe08a"/><path d="M0 190c60-50 110-20 160-40s90-50 140-20v170H0z" fill="#9fb98a"/><path d="M0 236h300v64H0z" fill="#c9b48a"/><path d="M0 266h300" stroke="#fff" stroke-width="4" stroke-dasharray="18 14"/>';
  o+=travelers(110,240,1.45);o+='<g transform="translate(232 140)"><rect x="-44" y="-32" width="88" height="64" rx="8" fill="#fbf5e6" stroke="#5a3a1f" stroke-width="4"/><text y="10" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="36" fill="#5a3a1f">90</text><text y="26" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="12" fill="#5a3a1f">MILES</text></g>';return o+'</svg>'}
 return ''}
