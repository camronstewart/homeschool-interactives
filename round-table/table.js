'use strict';
/* ---------- shared drawing helpers ---------- */
const SVGNS='http://www.w3.org/2000/svg';
function shieldSVG(k,cls=''){ // small heraldic shield with the knight's first letter
  const c=k.color||'#8a5a2b';
  return `<svg class="shield ${cls}" viewBox="0 0 60 70" aria-hidden="true"><path d="M3 3h54v34c0 15-11 26-27 31C14 63 3 52 3 37z" fill="${c}" stroke="#f3d27a" stroke-width="3"/><path d="M3 3h54v34c0 15-11 26-27 31C14 63 3 52 3 37z" fill="url(#shShine)" opacity=".35"/>${k.seat?'<path d="M30 14l4 9 10 1-7.5 6.5 2.3 9.8L30 35l-8.8 5.3 2.3-9.8L16 24l10-1z" fill="#fff6d6"/>':`<text x="30" y="45" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="30" fill="#fff6d6">${k.short[0]}</text>`}</svg>`;
}
const SHINE_DEF='<svg width="0" height="0" style="position:absolute;pointer-events:none"><defs><linearGradient id="shShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs></svg>';
document.body.insertAdjacentHTML('beforeend',SHINE_DEF);

/* Draw a round table seen from above into an SVG string. opts: seats [{id,label,img,pos,seat,color}], showNames */
function tableSVG(opts={}){
  const seats=opts.seats||KNIGHTS, n=seats.length, R=opts.R||300, cx=500, cy=500;
  const uid=opts.uid||'t';
  let s=`<svg class="tblsvg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-label="The Round Table">
  <defs>
   <radialGradient id="${uid}wood" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#b07a45"/><stop offset=".55" stop-color="#8a5a2e"/><stop offset=".9" stop-color="#5e3a1b"/><stop offset="1" stop-color="#3f2611"/></radialGradient>
   <radialGradient id="${uid}floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <radialGradient id="${uid}gold" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fbe7a1"/><stop offset=".5" stop-color="#d8ad4e"/><stop offset="1" stop-color="#8d6a22"/></radialGradient>
   <clipPath id="${uid}clip"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>
  </defs>
  <ellipse cx="${cx}" cy="${cy+18}" rx="${R+150}" ry="${R+140}" fill="url(#${uid}floor)"/>`;
  // chairs behind the table edge
  seats.forEach((k,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const rr=R+62;const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;const deg=a*180/Math.PI+90;
    s+=`<g class="chair ${k.seat?'siege':''}" data-id="${k.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})"><rect x="-46" y="-40" width="92" height="84" rx="16" fill="${k.seat?'#6d5320':'#4a2d16'}" stroke="#2a180a" stroke-width="3"/><rect x="-36" y="-32" width="72" height="50" rx="10" fill="${k.seat?'#e8c766':'#7a4a25'}"/><rect x="-40" y="20" width="80" height="16" rx="6" fill="#3a2210"/></g>`;});
  // table top
  s+=`<circle cx="${cx}" cy="${cy}" r="${R+14}" fill="#3a2210"/><circle cx="${cx}" cy="${cy}" r="${R+8}" fill="url(#${uid}gold)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${uid}wood)"/>`;
  // painted wedges like the Winchester table
  s+=`<g clip-path="url(#${uid}clip)">`;
  const W=48;for(let i=0;i<W;i++){const a0=i*2*Math.PI/W,a1=(i+1)*2*Math.PI/W;const r0=R*.36,r1=R*.93;
    const p=(r,a)=>`${(cx+Math.cos(a)*r).toFixed(1)} ${(cy+Math.sin(a)*r).toFixed(1)}`;
    s+=`<path d="M${p(r0,a0)} L${p(r1,a0)} A${r1} ${r1} 0 0 1 ${p(r1,a1)} L${p(r0,a1)} A${r0} ${r0} 0 0 0 ${p(r0,a0)}z" fill="${i%2?'#e9dcc0':'#2f5a45'}" opacity=".55"/>`;}
  // wood grain rings
  for(let i=0;i<7;i++){s+=`<circle cx="${cx}" cy="${cy}" r="${(R*(.2+i*.11)).toFixed(1)}" fill="none" stroke="#3d2410" stroke-opacity=".18" stroke-width="${2+i%3}"/>`;}
  s+=`</g>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="${R*.95}" fill="none" stroke="url(#${uid}gold)" stroke-width="5" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${R*.35}" fill="#7a1f2b" stroke="url(#${uid}gold)" stroke-width="6"/>`;
  // rose in the middle
  s+=`<g transform="translate(${cx} ${cy})">`;
  for(let i=0;i<8;i++){s+=`<ellipse rx="17" ry="34" cy="-30" fill="#f4efe2" stroke="#caa9a0" stroke-width="1.5" transform="rotate(${i*45})"/>`;}
  for(let i=0;i<8;i++){s+=`<ellipse rx="12" ry="22" cy="-18" fill="#fbf8f0" transform="rotate(${i*45+22})"/>`;}
  s+=`<circle r="12" fill="#e8b84a" stroke="#8d6a22" stroke-width="2"/></g>`;
  s+=opts.centerHTML||'';
  s+='</svg>';
  return s;
}
/* place HTML seat buttons around the table. returns nothing */
function placeSeats(box,seats,opt={}){
  const n=seats.length;
  seats.forEach((k,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;const rr=opt.rr||44.5;
    const x=50+Math.cos(a)*rr,y=50+Math.sin(a)*rr;
    const b=document.createElement('button');b.className='seat'+(k.seat?' siege':'');b.dataset.id=k.id;b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',k.name);
    b.innerHTML=(k.img?`<span class="seat-img" style="background-image:url(${k.img});background-position:${k.pos||'50% 25%'}"></span>`:`<span class="seat-img empty"><svg viewBox="0 0 24 24"><use href="#i-star"/></svg></span>`)+`<span class="seat-name">${k.short}</span><span class="seat-check"><svg><use href="#i-star"/></svg></span>`;
    box.appendChild(b);
  });
}

/* ---------- Meet the Knights ---------- */
const RT={met:new Set(),cur:null,built:false};
function rtBuild(){
  if(RT.built)return;RT.built=true;
  const box=$('#rtBox');
  box.innerHTML=tableSVG({uid:'rt'});
  placeSeats(box,KNIGHTS);
  $$('.seat',box).forEach(b=>onTap(b,()=>rtShow(b.dataset.id,true)));
  const strip=$('#rtStrip');
  strip.innerHTML=KNIGHTS.map(k=>`<button class="st-chip" data-id="${k.id}" aria-label="${k.name}">${k.img?`<i style="background-image:url(${k.img});background-position:${k.pos||'50% 25%'}"></i>`:'<i class="empty"><svg viewBox="0 0 24 24"><use href="#i-star"/></svg></i>'}<b>${k.short}</b></button>`).join('');
  $$('.st-chip',strip).forEach(b=>onTap(b,()=>rtShow(b.dataset.id,true)));
  rtIdle();
}
function rtIdle(){
  $('#rtSide').innerHTML=`<div class="k-card idle"><div class="idle-ico"><svg><use href="#i-table"/></svg></div><h3>Meet the Knights</h3><p>Tap a seat to meet the knight who sits there. Every knight is remembered for something good.</p><div class="met-row"><span class="met-count" id="metCount">0</span><span>of 10 seats visited</span></div>${speakBtnHTML()}</div>`;
  const c=$('#rtSide .k-card');onTap($('.mini-speak',c),e=>speak('Tap a seat to meet the knight who sits there. Every knight is remembered for something good.',$('.mini-speak',c)));
  rtCount();
}
function rtCount(){const e=$('#metCount');if(e)e.textContent=RT.met.size;
  $('#tbExtra').innerHTML=CUR==='table'?`<div class="count"><svg><use href="#i-star"/></svg><span>${RT.met.size}/10</span></div>`:'';}
function rtShow(id,talk){
  const k=KNIGHTS.find(x=>x.id===id);if(!k)return;RT.cur=id;
  const first=!RT.met.has(id);RT.met.add(id);
  $$('.seat').forEach(b=>{b.classList.toggle('on',b.dataset.id===id);b.classList.toggle('met',RT.met.has(b.dataset.id))});
  $$('.st-chip').forEach(b=>{b.classList.toggle('on',b.dataset.id===id);b.classList.toggle('met',RT.met.has(b.dataset.id))});
  if(k.seat)SFX.glow();else{SFX.chair();setTimeout(()=>(SFX[k.snd]||SFX.sword)(),160)}
  const idx=KNIGHTS.indexOf(k);
  const side=$('#rtSide');
  side.innerHTML=`<div class="k-card ${k.seat?'siege':''}">
    <div class="k-top">${k.img?`<div class="k-pic"><img src="${k.img}" alt="${k.name}" style="object-position:${k.pos||'50% 25%'}"></div>`:`<div class="k-pic empty"><svg viewBox="0 0 24 24"><use href="#i-star"/></svg><b>Empty seat</b></div>`}
      <div class="k-head"><h3>${k.name}</h3><div class="virtue"><svg><use href="#${k.seat?'i-star':'i-shield'}"/></svg><span>${k.seat?'Remembered as':'Remembered for'} <b>${k.virtue}</b></span></div></div>
    </div>
    <p class="k-story">${k.story}</p>
    <div class="k-fact"><svg><use href="#i-book"/></svg><span>${k.fact}</span></div>
    <div class="k-nav"><button class="kn prev" aria-label="Previous seat"><svg><use href="#i-left"/></svg></button><span class="met-row"><span class="met-count">${RT.met.size}</span><span>of 10 seats visited</span></span><button class="kn next" aria-label="Next seat"><svg><use href="#i-right"/></svg></button>${speakBtnHTML()}</div>
  </div>`;
  const card=$('.k-card',side);
  onTap($('.prev',card),()=>rtShow(KNIGHTS[(idx+KNIGHTS.length-1)%KNIGHTS.length].id,true));
  onTap($('.next',card),()=>rtShow(KNIGHTS[(idx+1)%KNIGHTS.length].id,true));
  const txt=`${k.name}. ${k.seat?'Remembered as':'Remembered for'} ${k.virtue}. ${k.story} ${k.fact}`;
  onTap($('.mini-speak',card),()=>speak(txt,$('.mini-speak',card)));
  if(talk)speak(txt,$('.mini-speak',card));
  rtCount();
  if(first&&RT.met.size===KNIGHTS.length){setTimeout(()=>{confetti(90);SFX.cheer();toast('You met everyone at the Round Table!');speak('Well done! You met everyone at the Round Table. Which knight would you like to be like?')},900)}
}
registerView('table',{t:'Meet the Knights',ico:'i-table',help:'Here is the Round Table. Every seat is the same distance from the middle. Tap a seat to meet the knight who sits there and hear what he is remembered for. One seat, the shining one, is the Siege Perilous.',
  enter(){rtBuild();rtCount();if(RT.cur)rtShow(RT.cur,false);else rtIdle()},
  leave(){}});
