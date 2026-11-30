'use strict';
/* HMS Victory side view + cutaway, drawn in code. Local coordinates; the whole ship is shifted down 200 in the scene. */
const SA={WL:745,POOP:405,WD:455,UD:535,MD:615,LD:695,OR:770,KEEL:892,MZ:520,MN:930,FR:1380};
const HULL='M262 380L520 380L528 424Q940 444 1330 432L1336 414L1612 412C1662 414 1690 446 1702 490C1714 600 1692 788 1612 880Q1592 894 1560 894L432 898L374 818Q334 700 314 600L292 560Q250 470 262 380Z';
function man(x,y,k='s',sc=1,o={}){ // y is the floor under his feet
  const C={s:['#f3efe3','#e9e1c9','#1d2633'],o:['#1f2f57','#f3efe3','#111'],m:['#b3242a','#f3efe3','#111'],b:['#e8d6b0','#7a6a50','#5b3a1e'],c:['#f3efe3','#e9e1c9','#fff']}[k];
  const flip=o.flip?' scale(-1,1)':'',cls=o.cls?` class="${o.cls}"`:'';
  let hat='';
  if(k==='o')hat='<path d="M-9 -44q9 -9 18 0q-9 3 -18 0z" fill="#111"/>';
  else if(k==='m')hat='<rect x="-5" y="-50" width="10" height="8" rx="2" fill="#111"/>';
  else if(k==='c')hat='<path d="M-6 -44q6 -12 12 0z" fill="#fff"/>';
  else if(k==='s')hat='<path d="M-6 -43q6 -6 12 0z" fill="#1d2633"/>';
  else hat='<path d="M-5 -43q5 -4 10 0" stroke="#5b3a1e" stroke-width="3" fill="none"/>';
  const stripes=k==='s'?'<path d="M-6.5 -28h13M-6.5 -24h13" stroke="#2a5fa3" stroke-width="1.6"/>':k==='m'?'<path d="M-6 -33l12 12M6 -33l-12 12" stroke="#fff" stroke-width="1.6"/>':'';
  return `<g transform="translate(${x},${y}) scale(${sc})${flip}"${cls}><rect x="-5.5" y="-19" width="4.6" height="19" rx="2" fill="${C[1]}"/><rect x=".9" y="-19" width="4.6" height="19" rx="2" fill="${C[1]}"/><rect x="-7" y="-36" width="14" height="19" rx="5" fill="${C[0]}"/>${stripes}<rect class="arm" x="5" y="-34" width="4" height="14" rx="2" fill="${C[0]}" transform="rotate(${o.arm||-10} 7 -33)"/><circle cy="-40" r="5.6" fill="#efc39a"/>${hat}</g>`}
function gunEnd(x,y,r){ // a cannon seen end-on from inside, on its wooden carriage
  return `<g transform="translate(${x},${y})"><path d="M${-r*1.7} 0L${-r*1.4} ${-r*1.6}H${r*1.4}L${r*1.7} 0Z" fill="#5e3b1f"/><rect x="${-r*1.8}" y="-3" width="${r*3.6}" height="3" fill="#3b2412"/><circle cx="${-r*1.1}" cy="-1" r="${r*.45}" fill="#2a1a0d"/><circle cx="${r*1.1}" cy="-1" r="${r*.45}" fill="#2a1a0d"/><circle cy="${-r*2}" r="${r}" fill="#22262b"/><circle cy="${-r*2}" r="${r*.62}" fill="#0b0c0e"/><circle cx="${-r*.3}" cy="${-r*2.35}" r="${r*.25}" fill="#5b636c" opacity=".7"/></g>`}
function portsX(n,a,b){const o=[];for(let i=0;i<n;i++)o.push(Math.round(a+(b-a)*i/(n-1)));return o}
const PORTS={UD:portsX(15,430,1560),MD:portsX(14,450,1530),LD:portsX(15,478,1545)};
function sail(x,y1,y2,hw,id){const b=hw*1.07;return `<path class="sail" d="M${x-hw} ${y1}L${x+hw} ${y1}L${x+b} ${y2}Q${x} ${y2-26} ${x-b} ${y2}Z" fill="url(#sailG)"/><path d="M${x-hw*.5} ${y1}L${x-b*.5} ${y2-14}M${x} ${y1}V${y2-24}M${x+hw*.5} ${y1}L${x+b*.5} ${y2-14}" stroke="#b9a983" stroke-width="1.2" opacity=".5"/><path d="M${x-hw} ${y1+16}H${x+hw}" stroke="#b9a983" stroke-width="1.5" stroke-dasharray="3 7" opacity=".7"/>`}
function yard(x,y,hw){return `<rect x="${x-hw-8}" y="${y-4}" width="${hw*2+16}" height="8" rx="4" fill="#3a2716"/>`}
function shrouds(x,top,hw,bot,spread){let s='';const n=5;for(let i=0;i<n;i++){const t=i/(n-1);s+=`M${x-hw+t*hw*2} ${top}L${x-spread+t*spread*2} ${bot}`}
  let r='';for(let y=top+14;y<bot-6;y+=13){const t=(y-top)/(bot-top);const w=hw+(spread-hw)*t;r+=`M${x-w} ${y}H${x+w}`}
  return `<path d="${s}" stroke="#1d1712" stroke-width="2.2" fill="none"/><path d="${r}" stroke="#1d1712" stroke-width=".9" opacity=".7"/>`}
function mast(x,o){ // o:{top,cross,tip,pole,yards:[[y,hw,sailBottom]],w}
  let s=`<path d="M${x-o.w} ${SA.KEEL-10}V${o.top}H${x+o.w}V${SA.KEEL-10}Z" fill="#9a6b3c"/><rect x="${x-o.w*.75}" y="${o.top-6}" width="${o.w*1.5}" height="${o.cross-o.top+30}" fill="#8d6034" transform="translate(0,${-o.cross+o.top-24})"/>`;
  s=`<g class="mast-low"><rect x="${x-o.w}" y="${o.top}" width="${o.w*2}" height="${SA.WD-o.top+2}" fill="#9a6b3c"/><rect x="${x-o.w}" y="${o.top}" width="${o.w*.6}" height="${SA.WD-o.top}" fill="#b98a55" opacity=".6"/></g>`+
    `<rect x="${x-o.w*.7}" y="${o.cross-6}" width="${o.w*1.4}" height="${o.top-o.cross+34}" fill="#8d6034"/>`+
    `<rect x="${x-o.w*.45}" y="${o.tip}" width="${o.w*.9}" height="${o.cross-o.tip+30}" fill="#80552d"/>`+
    `<rect x="${x-2}" y="${o.pole}" width="4" height="${o.tip-o.pole+20}" fill="#6d4826"/>`+
    `<rect x="${x-46}" y="${o.top-4}" width="92" height="10" rx="3" fill="#2d1f12"/><rect x="${x-30}" y="${o.cross-3}" width="60" height="6" rx="2" fill="#2d1f12"/>`+
    shrouds(x,o.top+4,8,SA.WD+4,92)+shrouds(x,o.cross+2,6,o.top,40)+shrouds(x,o.tip+10,3,o.cross,24);
  o.yards.forEach(([y,hw,b])=>{if(b)s+=sail(x,y,b,hw);s+=yard(x,y,hw)});
  return s}
function shipDefs(){return `<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2d9"/><stop offset=".6" stop-color="#cfe3ee"/><stop offset="1" stop-color="#f3e9d2"/></linearGradient>
 <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6f93" stop-opacity=".78"/><stop offset="1" stop-color="#0f3550" stop-opacity=".95"/></linearGradient>
 <linearGradient id="sailG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dccfa9"/><stop offset=".35" stop-color="#f8f0da"/><stop offset=".7" stop-color="#efe3c3"/><stop offset="1" stop-color="#cbbb92"/></linearGradient>
 <linearGradient id="hullG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b1d"/><stop offset="1" stop-color="#0d0d0e"/></linearGradient>
 <linearGradient id="copG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c47a45"/><stop offset="1" stop-color="#7b4423"/></linearGradient>
 <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2a872"/><stop offset="1" stop-color="#b48650"/></linearGradient>
 <pattern id="copP" width="22" height="14" patternUnits="userSpaceOnUse"><rect width="22" height="14" fill="url(#copG)"/><path d="M0 .5H22M.5 0V14" stroke="#6b3a1c" stroke-width="1" opacity=".5"/></pattern>
 <pattern id="chkP" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="#f2efe6"/><rect width="8" height="4" fill="#1b1b1b"/><rect x="8" y="4" width="8" height="4" fill="#1b1b1b"/></pattern>
 <clipPath id="hullClip"><path d="${HULL}"/></clipPath>
 <clipPath id="cutClip"><rect id="cutRect" x="0" y="0" width="0" height="1200"/></clipPath>
 <radialGradient id="glowG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>`}
function shipInterior(){
  const {POOP,WD,UD,MD,LD,OR,KEEL}=SA;let s='';
  // back walls by level
  [[380,WD,'#d9b88a'],[WD,UD,'#cfa877'],[UD,MD,'#c09566'],[MD,LD,'#a77d4f'],[LD,OR,'#87623d'],[OR,KEEL+10,'#5f4329']].forEach(([a,b,c])=>s+=`<rect x="240" y="${a}" width="1480" height="${b-a}" fill="${c}"/>`);
  // far-side gunports letting light in
  [[UD,PORTS.UD,WD],[MD,PORTS.MD,UD],[LD,PORTS.LD,MD]].forEach(([f,xs,c])=>xs.forEach(x=>s+=`<rect x="${x+16}" y="${c+18}" width="22" height="20" fill="#f7e7c0" opacity=".55"/><path d="M${x+16} ${c+38}L${x+4} ${f}H${x+52}L${x+38} ${c+38}Z" fill="#fff4d6" opacity=".12"/>`));
  // plank texture lines on walls
  let pl='';for(let y=390;y<KEEL;y+=12)pl+=`M240 ${y}H1720`;s+=`<path d="${pl}" stroke="#000" stroke-width="1" opacity=".07"/>`;
  // the masts going through the decks
  [[SA.MZ,9],[SA.MN,13],[SA.FR,12]].forEach(([x,w])=>s+=`<rect x="${x-w}" y="380" width="${w*2}" height="${KEEL-380}" fill="#9a6b3c"/><rect x="${x-w}" y="380" width="${w*.6}" height="${KEEL-380}" fill="#c0935c" opacity=".5"/>`);
  // hold: ballast stones and barrels
  let st='';for(let x=450;x<1560;x+=17){const y=KEEL-10-Math.random()*4;st+=`<ellipse cx="${x+Math.random()*6}" cy="${y}" rx="${8+Math.random()*4}" ry="${5+Math.random()*2}" fill="${['#8d8a83','#77746e','#a19d94'][Math.floor(Math.random()*3)]}"/>`}
  s+=`<g id="ballast">${st}</g>`;
  let br='';const barrel=(x,y,w,h)=>`<g transform="translate(${x},${y})"><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="${w*.35}" fill="#8b5a2b"/><rect x="${-w/2}" y="${-h}" width="${w*.3}" height="${h}" rx="${w*.2}" fill="#a7743f" opacity=".7"/><path d="M${-w/2} ${-h*.2}H${w/2}M${-w/2} ${-h*.8}H${w/2}" stroke="#3a3a3a" stroke-width="2.4"/></g>`;
  for(let x=500;x<1330;x+=34){br+=barrel(x,KEEL-20,30,40);if(x>540&&x<1290)br+=barrel(x+17,KEEL-62,28,36)}
  s+=`<g id="barrels">${br}</g>`;
  // magazine (forward hold)
  s+=`<g id="magazine"><rect x="1352" y="${OR+8}" width="200" height="${KEEL-OR-30}" fill="#b56a3e"/><rect x="1352" y="${OR+8}" width="200" height="${KEEL-OR-30}" fill="none" stroke="#7a3e1c" stroke-width="5"/>`;
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)s+=`<rect x="${1366+i*36}" y="${OR+26+j*26}" width="26" height="20" rx="4" fill="#d9c49c" stroke="#7a5a30" stroke-width="2"/>`;
  s+=`<rect x="1524" y="${OR+20}" width="22" height="30" fill="#ffe9a8" stroke="#555" stroke-width="2"/><circle cx="1535" cy="${OR+35}" r="18" fill="url(#glowG)"/></g>`;
  // orlop: cable coils, store rooms, the doctor
  let oc='';for(let i=0;i<3;i++){const cx=760+i*120;for(let r=34;r>4;r-=6)oc+=`<ellipse cx="${cx}" cy="${OR-14}" rx="${r*1.4}" ry="${r*.32}" fill="none" stroke="${r%12?'#c9a46a':'#a8834f'}" stroke-width="5"/>`}
  s+=`<g id="cables">${oc}</g>`;
  let shelves='';for(let x=1130;x<1330;x+=50)shelves+=`<rect x="${x}" y="${LD+12}" width="44" height="${OR-LD-14}" fill="#6e4f30" stroke="#4a321c" stroke-width="2"/><path d="M${x} ${LD+34}h44M${x} ${LD+54}h44" stroke="#4a321c" stroke-width="2"/><rect x="${x+6}" y="${LD+20}" width="14" height="13" fill="#d9c49c"/><rect x="${x+24}" y="${LD+40}" width="14" height="13" fill="#c9b07c"/>`;
  s+=shelves;
  s+=`<g id="cockpit"><rect x="400" y="${OR-26}" width="90" height="8" fill="#5a3b1e"/><rect x="408" y="${OR-18}" width="6" height="18" fill="#5a3b1e"/><rect x="476" y="${OR-18}" width="6" height="18" fill="#5a3b1e"/><circle cx="530" cy="${LD+22}" r="30" fill="url(#glowG)"/><rect x="524" y="${LD+12}" width="12" height="18" rx="3" fill="#ffe08a" stroke="#4a3a20" stroke-width="2"/></g>`;
  s+=man(560,OR,'c',1)+man(1240,KEEL-58,'s',.9);
  // lower gun deck: hammocks between the big guns, and mess tables
  let hm='';PORTS.LD.forEach((x,i)=>{if(i===PORTS.LD.length-1)return;const mx=x+38;for(let k=0;k<2;k++){const hx=mx-14+k*28;hm+=`<path d="M${hx-14} ${MD+10}Q${hx} ${MD+40} ${hx+14} ${MD+10}" fill="#efe6cf" stroke="#b5a47c" stroke-width="1.5"/><circle cx="${hx-6}" cy="${MD+20}" r="4" fill="#efc39a"/><path d="M${hx-4} ${MD+23}Q${hx+4} ${MD+30} ${hx+12} ${MD+16}" stroke="#3a5d8c" stroke-width="5" fill="none"/>`}});
  s+=`<g id="hammocks" class="hammocks">${hm}</g>`;
  PORTS.LD.forEach(x=>s+=gunEnd(x+10,LD,13));
  // middle gun deck
  PORTS.MD.forEach(x=>{if(x<1420)s+=gunEnd(x+10,MD,11)});
  s+=`<g id="galley"><rect x="1446" y="${MD-56}" width="84" height="56" rx="4" fill="#2b2b2e"/><rect x="1452" y="${MD-30}" width="30" height="18" rx="3" fill="#ff8a2a"/><circle cx="1467" cy="${MD-21}" r="22" fill="url(#glowG)"/><rect x="1490" y="${MD-50}" width="32" height="20" rx="3" fill="#3c3c40"/><rect x="1480" y="${WD-30}" width="14" height="${MD-56-WD+30}" fill="#2b2b2e"/>${man(1420,MD,'s',1,{arm:-60})}</g>`;
  s+=`<g id="wardroom"><rect x="350" y="${UD+12}" width="8" height="${MD-UD-12}" fill="#e8d8b4" opacity=".8"/><rect x="380" y="${MD-26}" width="100" height="6" fill="#6b4423"/><rect x="384" y="${MD-20}" width="5" height="20" fill="#6b4423"/><rect x="471" y="${MD-20}" width="5" height="20" fill="#6b4423"/>${man(430,MD,'o',1)}</g>`;
  // upper gun deck
  PORTS.UD.forEach(x=>{if(x>540&&x<1470)s+=gunEnd(x+10,UD,9)});
  // great cabin at the stern: checker floor, stern windows, table
  s+=`<g id="greatcabin"><rect x="262" y="${UD-8}" width="270" height="8" fill="url(#chkP)"/>${[0,1,2,3].map(i=>`<rect x="${270+i*5}" y="${WD+12+i*0}" width="4" height="54" fill="#bfe1f2" opacity=".0"/>`).join('')}<rect x="270" y="${WD+14}" width="18" height="52" fill="#cfe9f6" stroke="#6b4a2a" stroke-width="3"/><path d="M270 ${WD+40}h18M279 ${WD+14}v52" stroke="#6b4a2a" stroke-width="2"/><rect x="532" y="${WD+4}" width="6" height="${UD-WD-4}" fill="#efe2c2"/><rect x="380" y="${UD-30}" width="110" height="6" fill="#7a4e26"/><rect x="386" y="${UD-24}" width="5" height="16" fill="#7a4e26"/><rect x="480" y="${UD-24}" width="5" height="16" fill="#7a4e26"/><circle cx="430" cy="${WD+18}" r="16" fill="url(#glowG)"/>${man(350,UD-8,'o',1.05)}</g>`;
  s+=`<g id="sickbay"><rect x="1500" y="${UD-20}" width="60" height="12" rx="3" fill="#efe6cf"/><rect x="1500" y="${UD-8}" width="5" height="8" fill="#6b4423"/><rect x="1555" y="${UD-8}" width="5" height="8" fill="#6b4423"/></g>`;
  // gun crews
  s+=man(640,UD,'s')+man(668,UD,'s',1,{flip:1})+man(1020,UD,'s',1,{arm:-70})+man(1240,UD,'b',.75)+man(800,MD,'s')+man(1110,MD,'s',1,{flip:1})+man(900,LD,'s',.95,{arm:-40});
  // captain's cabin under the poop
  s+=`<g id="captcabin"><rect x="270" y="${POOP+10}" width="16" height="34" fill="#cfe9f6" stroke="#6b4a2a" stroke-width="3"/><rect x="528" y="${POOP+2}" width="5" height="${WD-POOP-2}" fill="#efe2c2"/><rect x="420" y="${WD-24}" width="50" height="5" fill="#7a4e26"/></g>`;
  // decks (floors) and beams
  [POOP,WD,UD,MD,LD,OR].forEach((y,i)=>{const x1=i===0?262:240,x2=i===0?528:1720;s+=`<rect x="${x1}" y="${y}" width="${x2-x1}" height="9" fill="#6e4726"/><rect x="${x1}" y="${y}" width="${x2-x1}" height="3" fill="#b8854f"/>`;let b='';for(let x=280;x<x2;x+=44)b+=`M${x} ${y+9}v6`;s+=`<path d="${b}" stroke="#4d3018" stroke-width="7"/>`});
  return `<g id="mwInteriorWrap"><g id="mwInterior" clip-path="url(#hullClip)">${s}</g><path d="${HULL}" fill="none" stroke="#3b2412" stroke-width="10"/><path d="${HULL}" fill="none" stroke="#8a5a30" stroke-width="3"/></g>`}
function shipExterior(){
  const {POOP,WD,UD,MD,LD,WL}=SA;let s=`<path d="${HULL}" fill="url(#hullG)"/>`;
  let bands='';[[466,520],[546,600],[626,680]].forEach(([a,b])=>bands+=`<path d="M200 ${a+4}Q960 ${a+14} 1760 ${a-2}V${b-2}Q960 ${b+14} 200 ${b+4}Z" fill="#d6a243"/>`);
  bands+=`<path d="M200 434Q960 452 1760 424" stroke="#d6a243" stroke-width="6" fill="none"/><path d="M200 ${WL-50}Q960 ${WL-40} 1760 ${WL-56}" stroke="#2a2a2a" stroke-width="6" fill="none"/>`;
  let ports='';const portY={UD:478,MD:558,LD:638};
  Object.entries(PORTS).forEach(([d,xs])=>xs.forEach(x=>{const y=portY[d]+(Math.abs(x-960)/960)*-4;ports+=`<g class="port" data-x="${x}"><rect class="port-hole" x="${x}" y="${y}" width="30" height="28" fill="#120c08"/><g class="muzzle"><circle cx="${x+15}" cy="${y+15}" r="${d==='LD'?10:d==='MD'?9:7.5}" fill="#2a2e33"/><circle cx="${x+15}" cy="${y+15}" r="${d==='LD'?6:5}" fill="#050505"/></g><rect class="lid" x="${x}" y="${y}" width="30" height="28" fill="#171310" stroke="#0a0a0a" stroke-width="1.5"/></g>`}));
  // copper below the waterline
  s+=`<g clip-path="url(#hullClip)">${bands}<rect x="200" y="${WL-6}" width="1600" height="300" fill="url(#copP)"/>${ports}</g>`;
  // quarter gallery and stern carving
  s+=`<g id="qgallery"><path d="M266 400H352Q362 470 348 560Q320 590 300 586Q280 520 266 400Z" fill="#d6a243" stroke="#6e4a14" stroke-width="3"/>${[0,1,2].map(i=>`<rect x="${285+i*0}" y="${418+i*52}" width="46" height="30" rx="3" fill="#cfe9f6" stroke="#6e4a14" stroke-width="3"/><path d="M${308} ${418+i*52}v30" stroke="#6e4a14" stroke-width="2"/>`).join('')}<path d="M270 384h250" stroke="#d6a243" stroke-width="5"/></g>`;
  // rudder
  s+=`<path d="M354 700L378 690L436 896L404 900Z" fill="#7b4423" stroke="#4a2914" stroke-width="2"/>`;
  // channels, anchor, figurehead
  [[SA.MZ,70],[SA.MN,95],[SA.FR,95]].forEach(([x,w])=>s+=`<rect x="${x-w}" y="${WD+2}" width="${w*2}" height="8" fill="#141414"/>`);
  s+=`<g id="anchorArt"><rect x="1560" y="440" width="44" height="10" fill="#2b2b2b"/><path d="M1590 450V560M1574 470H1606M1562 540Q1590 580 1618 540" stroke="#1d1d1d" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  s+=`<g id="figurehead"><path d="M1690 466Q1722 470 1730 500Q1714 520 1700 512Z" fill="#d6a243" stroke="#6e4a14" stroke-width="2"/><circle cx="1712" cy="490" r="11" fill="#c0392b" stroke="#f1c40f" stroke-width="3"/><circle cx="1724" cy="475" r="5" fill="#f3e5c8"/><circle cx="1724" cy="506" r="5" fill="#f3e5c8"/></g>`;
  s+=`<path d="${HULL}" fill="none" stroke="#0a0a0a" stroke-width="3"/>`;
  return `<g id="mwExterior" clip-path="url(#cutClip)">${s}</g>`}
function shipRig(){
  let s='';
  // bowsprit and jib boom
  s+=`<path d="M1620 452L1900 352" stroke="#7a5230" stroke-width="18" stroke-linecap="round"/><path d="M1860 368L2010 314" stroke="#6d4826" stroke-width="9" stroke-linecap="round"/>`;
  // spanker and jibs (fore-and-aft sails)
  s+=`<path class="sail" d="M512 300L330 248L278 432L512 438Z" fill="url(#sailG)" opacity=".96"/><path d="M512 300L330 248M512 438H266" stroke="#3a2716" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<path class="sail" d="M1392 96L1980 324L1690 446Z" fill="url(#sailG)"/><path class="sail" d="M1390 214L1840 370L1600 446Z" fill="url(#sailG)" opacity=".97"/>`;
  // stays
  s+=`<path d="M930 50L1380 250M1380 82L1880 360M520 150L930 236M930 -110L1380 -80M1380 -76L2000 316M520 20L930 70" stroke="#1d1712" stroke-width="2" fill="none"/>`;
  s+=mast(SA.MZ,{w:9,top:300,cross:150,tip:20,pole:-50,yards:[[320,140,0],[170,118,292],[40,84,140]]});
  s+=mast(SA.MN,{w:13,top:236,cross:50,tip:-110,pole:-182,yards:[[256,218,420],[78,174,230],[-70,120,46],[-150,76,-86]]});
  s+=mast(SA.FR,{w:12,top:250,cross:68,tip:-80,pole:-148,yards:[[272,200,425],[96,160,244],[-48,112,62],[-122,70,-60]]});
  // flags: white ensign at the stern, pennants at the mast heads
  s+=`<path d="M268 384L236 262" stroke="#4a3018" stroke-width="5"/><g class="flag-wave" style="transform-origin:236px 266px"><rect x="96" y="262" width="140" height="84" fill="#fff"/><path d="M96 304H236M166 262V346" stroke="#c8102e" stroke-width="16"/><rect x="96" y="262" width="70" height="42" fill="#012169"/><path d="M96 262L166 304M166 262L96 304" stroke="#fff" stroke-width="7"/><path d="M96 262L166 304M166 262L96 304" stroke="#c8102e" stroke-width="2.5"/><path d="M131 262V304M96 283H166" stroke="#fff" stroke-width="10"/><path d="M131 262V304M96 283H166" stroke="#c8102e" stroke-width="6"/></g>`;
  s+=`<path class="pennant" d="M930 -180L780 -170L930 -164Z" fill="#c8102e"/><path class="pennant" d="M1380 -146L1260 -138L1380 -133Z" fill="#fff" stroke="#c8102e" stroke-width="1"/>`;
  // a few sailors up on the yards
  s+=man(870,256,'s',.8)+man(990,78,'s',.8,{flip:1})+man(1330,272,'s',.8)+man(938,236,'s',.8,{arm:-120});
  // people on the open deck: officers, helmsmen, marines
  s+=`<g id="wheel"><circle cx="575" cy="${SA.WD-26}" r="24" fill="none" stroke="#6b4423" stroke-width="5"/><path d="M575 ${SA.WD-56}v60M545 ${SA.WD-26}h60M554 ${SA.WD-47}l42 42M596 ${SA.WD-47}l-42 42" stroke="#6b4423" stroke-width="3"/><rect x="571" y="${SA.WD-26}" width="8" height="26" fill="#4a2e14"/></g>`;
  s+=man(553,SA.WD,'s',1,{arm:-70})+man(600,SA.WD,'s',1,{flip:1,arm:-70})+man(680,SA.WD,'o',1.05)+man(720,SA.WD,'o',1,{flip:1})+man(330,SA.POOP,'m')+man(360,SA.POOP,'m')+man(1440,SA.WD-6,'s',1)+man(1100,SA.WD,'s',1,{arm:-80});
  s+=`<g id="boats"><path d="M1000 ${SA.WD-36}H1240L1220 ${SA.WD-10}H1020Z" fill="#e8dcc0" stroke="#7a5a30" stroke-width="3"/></g><g id="belfry"><rect x="1460" y="${SA.WD-60}" width="34" height="6" fill="#6b4423"/><path d="M1468 ${SA.WD-54}h18l4 20h-26z" fill="#d4a017"/></g>`;
  s+=`<g class="smoke" id="galleySmoke"><circle cx="1487" cy="390" r="10" fill="#ddd" opacity=".7"/><circle cx="1480" cy="370" r="14" fill="#e6e6e6" opacity=".5"/></g>`;
  return `<g id="mwRig">${s}</g>`}
function shipScene({cut=true,sea=true}={}){
  const inner=`<g transform="translate(0,200)">${shipRig()}${cut?shipInterior():''}${shipExterior()}</g>`;
  return `<svg viewBox="0 0 2040 1200" class="mw-svg" xmlns="http://www.w3.org/2000/svg"><defs>${shipDefs()}</defs>
   ${sea?`<rect width="2040" height="1200" fill="url(#skyG)"/><g class="clouds" opacity=".8"><ellipse cx="300" cy="160" rx="160" ry="34" fill="#fff"/><ellipse cx="380" cy="140" rx="90" ry="34" fill="#fff"/><ellipse cx="1650" cy="120" rx="170" ry="30" fill="#fff"/><ellipse cx="1750" cy="104" rx="80" ry="30" fill="#fff"/></g><path d="M0 ${SA.WL+200}H2040" stroke="#9fc3d8" stroke-width="2"/>`:''}
   ${inner}
   ${sea?`<g class="sea"><path class="sea-wave" d="M-200 ${SA.WL+200}${Array.from({length:30},(_,i)=>`q40 -12 80 0t80 0`).join('')}V1200H-200Z" fill="url(#seaG)"/></g>`:''}
   <g id="mwHot"></g></svg>`}
