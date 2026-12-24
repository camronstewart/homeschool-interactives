'use strict';
/* ---------- custom SVG artwork (all drawn by this app) ---------- */
const ART={};
// seeded random so scenes look the same every time
function srnd(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}

ART.defs=`<defs>
 <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d24"/><stop offset=".55" stop-color="#152454"/><stop offset="1" stop-color="#3a3f78"/></linearGradient>
 <linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8fc9"/><stop offset=".6" stop-color="#c9c1d8"/><stop offset="1" stop-color="#f3dcb4"/></linearGradient>
 <radialGradient id="gStarGlow"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".25" stop-color="#ffe79a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>
 <radialGradient id="gWarmGlow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".45" stop-color="#f6c65a" stop-opacity=".45"/><stop offset="1" stop-color="#f0a93a" stop-opacity="0"/></radialGradient>
 <linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe3c8"/><stop offset="1" stop-color="#cdb991"/></linearGradient>
 <linearGradient id="gStoneDk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c8a3"/><stop offset="1" stop-color="#a8916a"/></linearGradient>
 <linearGradient id="gCave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a22"/><stop offset="1" stop-color="#6a4a32"/></linearGradient>
 <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8713f"/><stop offset="1" stop-color="#6e4422"/></linearGradient>
 <linearGradient id="gHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6a45"/><stop offset="1" stop-color="#3d4a30"/></linearGradient>
 <linearGradient id="gHillFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4468"/><stop offset="1" stop-color="#2a3150"/></linearGradient>
 <linearGradient id="gGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7a55"/><stop offset="1" stop-color="#5e5238"/></linearGradient>
 <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe49a"/><stop offset=".5" stop-color="#e2b24c"/><stop offset="1" stop-color="#a97a22"/></linearGradient>
 <linearGradient id="gLinen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#e9dec6"/></linearGradient>
 <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d7b6"/><stop offset="1" stop-color="#bfa97f"/></linearGradient>
 <linearGradient id="gOlive" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8f55"/><stop offset="1" stop-color="#4f6136"/></linearGradient>
 <radialGradient id="gFlame"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffd45e"/><stop offset="1" stop-color="#f08a2a" stop-opacity=".9"/></radialGradient>
</defs>`;

ART.stars=(n,seed,w=1600,h=600,max=2.6)=>{const r=srnd(seed);let s='';for(let i=0;i<n;i++){const x=r()*w,y=r()*h,rad=.6+r()*max,o=.35+r()*.65;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}" fill="#fff" opacity="${o.toFixed(2)}"/>`}return s};

// eight-pointed star of Bethlehem
ART.bethStar=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="150" fill="url(#gStarGlow)" class="twinkle"/><g fill="#fff7d6"><path d="M0-70L9-9L70 0L9 9L0 70L-9 9L-70 0L-9-9Z"/><path d="M0-34L6-6L34 0L6 6L0 34L-6 6L-34 0L-6-6Z" transform="rotate(45)" opacity=".9"/></g><circle r="7" fill="#fff"/></g>`;

// baby wrapped in swaddling cloths, lying in a manger (local coords, head at left)
ART.baby=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="60" cy="40" rx="120" ry="70" fill="url(#gWarmGlow)" opacity=".8"/>
 <path d="M8 22C8 4 34-4 60-2C100 0 128 8 132 26C134 42 120 52 96 54L30 52C14 50 8 40 8 22Z" fill="url(#gLinen)" stroke="#cdbf9f" stroke-width="2"/>
 <path d="M40 2C46 20 44 38 36 52M62 0C70 20 68 38 60 54M86 2C94 20 92 40 84 54M108 8C114 22 112 38 106 52" fill="none" stroke="#cbbd9c" stroke-width="2.2" opacity=".8"/>
 <circle cx="16" cy="22" r="19" fill="#f3d3b0"/>
 <path d="M0 14C4 4 24 2 32 12C26 8 12 8 0 14Z" fill="#8a5a36"/>
 <path d="M10 24q3 2 6 0M22 24q3 2 6 0" stroke="#6b4a30" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <circle cx="19" cy="31" r="2.2" fill="#d98c7a" opacity=".6"/>
 <path d="M-6 16C-8 0 30-8 40 6C28 2 4 4-6 16Z" fill="#fbf6ea" opacity=".95"/>
</g>`;

// wooden manger / feeding trough
ART.trough=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M14 70L0 128M146 70L160 128" stroke="#5a3719" stroke-width="12" stroke-linecap="round"/>
 <path d="M-10 30L170 30L156 104L4 104Z" fill="url(#gWood)" stroke="#4e2f14" stroke-width="3"/>
 <path d="M-10 30L170 30L166 44L-6 44Z" fill="#c08a52"/>
 <path d="M10 56L150 56M8 80L152 80" stroke="#5a3719" stroke-width="2" opacity=".5"/>
 <path d="M0 26C30 8 140 8 170 26C140 36 30 36 0 26Z" fill="#e2c37a"/>
 <path d="M20 22l14-8M50 18l16-6M90 16l14 6M120 20l12-6" stroke="#b8964a" stroke-width="2"/>
</g>`;

// standing figure in robe and head covering. o: robe, robe2, head (scarf color), skin, beard, arms ('hold'|'up'|'down'|'staff'), flip
ART.person=(x,y,s=1,o={})=>{const robe=o.robe||'#7a4b3a',robe2=o.robe2||'#5c3528',head=o.head||'#e9dcc0',skin=o.skin||'#d9a87c',flip=o.flip?-1:1;
 let arms='';
 if(o.arms==='hold')arms=`<path d="M-34-118C-20-96 20-96 36-116" fill="none" stroke="${robe2}" stroke-width="20" stroke-linecap="round"/><path d="M-34-118C-20-96 20-96 36-116" fill="none" stroke="${robe}" stroke-width="14" stroke-linecap="round"/>`;
 else if(o.arms==='up')arms=`<path d="M-30-124L-62-176M30-124L62-176" stroke="${robe}" stroke-width="18" stroke-linecap="round"/><circle cx="-64" cy="-180" r="9" fill="${skin}"/><circle cx="64" cy="-180" r="9" fill="${skin}"/>`;
 else arms=`<path d="M-32-124C-44-100-46-78-42-60M32-124C44-100 46-78 42-60" stroke="${robe}" stroke-width="18" stroke-linecap="round" fill="none"/>`;
 const staff=o.staff?`<path d="M58 4C60-80 54-150 66-214C70-228 84-226 80-212" fill="none" stroke="#6b4826" stroke-width="7" stroke-linecap="round"/>`:'';
 const beard=o.beard?`<path d="M-17-160C-16-132 16-132 17-160C12-146-12-146-17-160Z" fill="${o.beard===true?'#e8e2d6':o.beard}"/><path d="M-18-166C-12-160 12-160 18-166" stroke="${o.beard===true?'#d8d2c6':o.beard}" stroke-width="4" fill="none"/>`:'';
 return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">
  <ellipse cx="0" cy="2" rx="52" ry="9" fill="#000" opacity=".18"/>
  ${staff}
  <path d="M-30-130C-46-90-52-40-56 0L56 0C52-40 46-90 30-130Z" fill="${robe}"/>
  <path d="M-30-130C-46-90-52-40-56 0L-30 0C-28-44-24-90-16-128Z" fill="${robe2}" opacity=".55"/>
  <path d="M-6-128L-10 0M14-120L20 0" stroke="${robe2}" stroke-width="2.5" opacity=".5"/>
  ${o.sash?`<path d="M-40-80C-10-70 14-72 42-84L44-72C14-60-12-58-42-68Z" fill="${o.sash}"/>`:''}
  ${arms}
  <circle cx="0" cy="-160" r="24" fill="${skin}"/>
  ${beard}
  <path d="M-30-166C-32-196 32-196 30-166C34-140 40-120 44-104L26-112C24-132 24-150 22-160C10-172-10-172-22-160C-24-150-24-132-26-112L-44-104C-40-120-34-140-30-166Z" fill="${head}"/>
  <path d="M-28-150C-20-140 20-140 28-150" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>
  <circle cx="-8" cy="-162" r="2.2" fill="#3a2a1e"/><circle cx="8" cy="-162" r="2.2" fill="#3a2a1e"/>
 </g>`};

// kneeling Mary (facing right)
ART.mary=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="0" cy="2" rx="70" ry="10" fill="#000" opacity=".18"/>
 <path d="M-50-120C-80-80-90-30-80 0L70 0C60-30 40-60 30-90L20-120Z" fill="#3d5a8c"/>
 <path d="M-50-120C-80-80-90-30-80 0L-40 0C-44-40-40-80-30-116Z" fill="#2c4370" opacity=".7"/>
 <path d="M20-100C40-86 60-84 74-92" stroke="#3d5a8c" stroke-width="18" stroke-linecap="round" fill="none"/>
 <circle cx="8" cy="-150" r="23" fill="#e2b48c"/>
 <path d="M-22-156C-26-190 40-192 36-154C44-120 48-90 52-70L30-80C28-110 28-140 24-150C10-166-8-164-16-150C-22-130-26-100-34-72L-54-66C-44-96-34-130-22-156Z" fill="#f4efe3"/>
 <path d="M-16-140C-30-110-40-70-46-30" stroke="#d9cfb8" stroke-width="3" fill="none"/>
 <circle cx="6" cy="-152" r="2.2" fill="#3a2a1e"/><circle cx="18" cy="-152" r="2.2" fill="#3a2a1e"/>
 <path d="M8-142q5 3 10 0" stroke="#a8644e" stroke-width="1.8" fill="none"/>
</g>`;

ART.sheep=(x,y,s=1,flip=false)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">
 <ellipse cx="0" cy="2" rx="46" ry="7" fill="#000" opacity=".16"/>
 <path d="M-28-14v16M-12-12v14M14-12v14M28-14v16" stroke="#4a3a2c" stroke-width="6" stroke-linecap="round"/>
 <g fill="#f7f3ea" stroke="#d8d0c0" stroke-width="2"><circle cx="-30" cy="-36" r="18"/><circle cx="-12" cy="-48" r="20"/><circle cx="12" cy="-48" r="20"/><circle cx="30" cy="-36" r="18"/><circle cx="0" cy="-30" r="24"/><circle cx="-20" cy="-24" r="16"/><circle cx="20" cy="-24" r="16"/></g>
 <ellipse cx="44" cy="-44" rx="15" ry="12" fill="#5a4636"/><ellipse cx="36" cy="-54" rx="8" ry="5" fill="#4a382a" transform="rotate(-30 36 -54)"/>
 <circle cx="48" cy="-46" r="2" fill="#fff"/>
</g>`;

ART.lamb=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="0" cy="2" rx="30" ry="5" fill="#000" opacity=".16"/>
 <path d="M-16-10v10M-6-8v8M8-8v8M16-10v10" stroke="#4a3a2c" stroke-width="4" stroke-linecap="round"/>
 <g fill="#fffdf8" stroke="#ddd5c4" stroke-width="1.6"><circle cx="-18" cy="-24" r="12"/><circle cx="-4" cy="-31" r="13"/><circle cx="12" cy="-30" r="12"/><circle cx="0" cy="-20" r="15"/></g>
 <ellipse cx="27" cy="-30" rx="10" ry="8" fill="#6a5442"/><circle cx="30" cy="-32" r="1.6" fill="#fff"/>
</g>`;

ART.olive=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-6 0C-8-40 4-60-4-100C-10-120 6-130 2-150" stroke="#6a5236" stroke-width="14" fill="none" stroke-linecap="round"/>
 <path d="M0-90C-20-100-40-96-60-110M-2-110C20-120 40-118 58-134" stroke="#6a5236" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g fill="url(#gOlive)"><ellipse cx="-30" cy="-150" rx="60" ry="36"/><ellipse cx="34" cy="-160" rx="62" ry="38"/><ellipse cx="0" cy="-186" rx="56" ry="34"/></g>
 <g fill="#a9b57a" opacity=".6"><ellipse cx="-40" cy="-160" rx="26" ry="12"/><ellipse cx="30" cy="-176" rx="28" ry="12"/></g>
</g>`;

ART.dove=(x,y,s=1,flip=false)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">
 <path d="M-26 0C-30-16-10-24 8-20C22-18 28-8 22 2C14 10-16 10-26 0Z" fill="#fbfaf6" stroke="#cfc8b8" stroke-width="1.5"/>
 <path d="M-24-2L-40-10L-36 2L-42 8Z" fill="#e9e4d8"/>
 <circle cx="20" cy="-18" r="9" fill="#fbfaf6" stroke="#cfc8b8" stroke-width="1.5"/>
 <path d="M28-18L36-15L28-13Z" fill="#d9a441"/>
 <circle cx="22" cy="-20" r="1.6" fill="#222"/>
 <path d="M-6-14C0-22 14-18 12-8C6-4-4-6-6-14Z" fill="#e3ded2"/>
</g>`;

// clay jar with lid (gifts)
ART.jar=(x,y,s=1,col='#b5793f',col2='#8a5528')=>`<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="0" cy="2" rx="30" ry="6" fill="#000" opacity=".18"/>
 <path d="M-14-70C-30-64-34-30-26-10C-22 0 22 0 26-10C34-30 30-64 14-70Z" fill="${col}" stroke="${col2}" stroke-width="2.5"/>
 <path d="M-12-70L-10-82L10-82L12-70Z" fill="${col2}"/>
 <ellipse cx="0" cy="-84" rx="15" ry="5" fill="${col}"/>
 <path d="M-20-46C-8-40 8-40 20-46" stroke="${col2}" stroke-width="3" fill="none" opacity=".7"/>
</g>`;

// small gold box
ART.goldbox=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="32" ry="6" fill="#000" opacity=".18"/><rect x="-28" y="-34" width="56" height="34" rx="3" fill="url(#gGold)" stroke="#8a6218" stroke-width="2"/><rect x="-31" y="-44" width="62" height="12" rx="3" fill="#f3cf72" stroke="#8a6218" stroke-width="2"/><path d="M0-44V0" stroke="#8a6218" stroke-width="3" opacity=".5"/></g>`;

// limestone column
ART.column=(x,y,h,w=54)=>`<g transform="translate(${x} ${y})">
 <rect x="${-w/2-10}" y="${-h-26}" width="${w+20}" height="26" rx="3" fill="url(#gStone)" stroke="#a38d66" stroke-width="2"/>
 <rect x="${-w/2-16}" y="${-h-40}" width="${w+32}" height="16" rx="3" fill="#e8dab9" stroke="#a38d66" stroke-width="2"/>
 <rect x="${-w/2}" y="${-h}" width="${w}" height="${h-14}" fill="url(#gStone)" stroke="#a38d66" stroke-width="2"/>
 <path d="M${-w/4} ${-h+6}V-20M0 ${-h+6}V-20M${w/4} ${-h+6}V-20" stroke="#b9a47c" stroke-width="2" opacity=".7"/>
 <rect x="${-w/2-12}" y="-16" width="${w+24}" height="16" rx="2" fill="url(#gStoneDk)" stroke="#a38d66" stroke-width="2"/>
</g>`;

// golden temple oil lamp on a stand. lit toggles flame
ART.oilLamp=(x,y,s=1,lit=false,id='')=>`<g class="oil${lit?' lit':''}" ${id!==''&&id!=null?`data-lamp="${id}"`:''} transform="translate(${x} ${y}) scale(${s})">
 <circle class="oil-glow" cx="0" cy="-176" r="130" fill="url(#gWarmGlow)"/><circle class="oil-hint" cx="0" cy="-120" r="80" fill="none" stroke="#ffe49a" stroke-width="5" stroke-dasharray="12 10" opacity=".8"/>
 <ellipse cx="0" cy="2" rx="44" ry="8" fill="#000" opacity=".2"/>
 <path d="M-34 0L-26-14H26L34 0Z" fill="url(#gGold)" stroke="#8a6218" stroke-width="2"/>
 <path d="M-7-14C-9-50-9-80-5-104H5C9-80 9-50 7-14Z" fill="url(#gGold)" stroke="#8a6218" stroke-width="2"/>
 <ellipse cx="0" cy="-106" rx="22" ry="6" fill="#f3cf72" stroke="#8a6218" stroke-width="2"/>
 <path d="M-46-128C-46-112-26-104 0-104C26-104 46-112 46-128C40-120 30-118 0-118C-30-118-40-120-46-128Z" fill="url(#gGold)" stroke="#8a6218" stroke-width="2"/>
 <ellipse cx="0" cy="-128" rx="46" ry="12" fill="#f6d98a" stroke="#8a6218" stroke-width="2"/>
 <ellipse cx="0" cy="-128" rx="34" ry="7" fill="#b8862c"/>
 <path d="M44-128C58-130 64-124 60-120C56-124 50-124 44-124Z" fill="#c9962f" stroke="#8a6218" stroke-width="1.5"/>
 <g class="oil-flame"><path d="M0-132C-14-150-8-172 0-194C4-176 16-166 13-148C11-138 6-132 0-132Z" fill="url(#gFlame)"/><path d="M0-136C-6-146-3-158 0-170C3-160 8-152 6-144C5-139 3-136 0-136Z" fill="#fffbe0"/></g>
 <circle class="hit" cx="0" cy="-90" r="95" fill="#fff" fill-opacity="0"/>
</g>`;

// glowing tap marker for hotspots
ART.hotspot=(id,x,y,n)=>`<g class="hot" data-hot="${id}" transform="translate(${x} ${y})" tabindex="0" role="button">
 <circle class="hot-pulse" r="44" fill="#ffe49a" opacity=".35"/>
 <circle class="hot-ring" r="34" fill="#fff8e2" fill-opacity=".92" stroke="#d9a83c" stroke-width="5"/>
 <text class="hot-num" y="12" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="38" fill="#5a3a10">${n}</text>
 <g class="hot-check" opacity="0"><circle r="34" fill="#e2b24c" stroke="#fff6dc" stroke-width="5"/><path d="M-15 1l10 11 21-23" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
 <circle r="60" fill="#fff" fill-opacity="0"/>
</g>`;
