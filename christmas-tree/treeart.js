'use strict';
/* Drawn trees: a realistic layered fir, a broadleaf (maple) tree, and the tree of life */
function srand(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const f1=n=>Math.round(n*10)/10;
function treeDefs(p='t'){return `
 <linearGradient id="${p}Back" x1="0" x2="1"><stop offset="0" stop-color="#06210f"/><stop offset="1" stop-color="#0f3a20"/></linearGradient>
 <linearGradient id="${p}Front" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#123f22"/><stop offset=".6" stop-color="#1f5a30"/><stop offset="1" stop-color="#3b7a40"/></linearGradient>
 <linearGradient id="${p}FrontL" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123f22"/><stop offset=".6" stop-color="#1d5530"/><stop offset="1" stop-color="#33703c"/></linearGradient>
 <linearGradient id="${p}Trunk" x1="0" x2="1"><stop offset="0" stop-color="#2b170b"/><stop offset=".45" stop-color="#6b4325"/><stop offset="1" stop-color="#24130a"/></linearGradient>
 <radialGradient id="${p}Shade" cx=".5" cy=".4" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>`}
/* fir tree: base of trunk at 0,0; top at 0,-h. Built from hundreds of needle-covered branches seen in 3D,
   drawn back to front. returns {svg, slots:[{x,y,z}], top:{x,y}} */
const FIR_COLS=['#05180c','#0a2614','#10351c','#164426','#1d5330','#28663a','#3a7d45','#5a9a58'];
function firTree({h=900,w=620,tiers=16,seed=7,snow=0,p='t',trunk=true,density=1,cols=FIR_COLS}={}){
  const R=srand(seed);const bins=cols.map(()=>[]);const snowP=[];const br=[];const slots=[];
  const top=-h,base=-h*.16;const B=[];
  for(let i=0;i<tiers;i++){const k=(i+.6)/tiers;const yb=top+(base-top)*Math.pow(k,1.05);const L0=w/2*Math.pow(k,.9)+10;
    const n=Math.max(5,Math.round((5+k*12)*density));const off=R()*Math.PI*2;
    for(let s=0;s<n;s++){const az=off+s/n*Math.PI*2+(R()-.5)*.5;B.push({yb:yb+(R()-.5)*h/tiers*.5,az,L:L0*(.8+R()*.3),k})}}
  // small top spire
  B.forEach(b=>b.z=Math.sin(b.az));B.sort((a,b)=>a.z-b.z);
  const pt=(b,t)=>{const c=Math.cos(b.az),z=b.z;const r=b.L*t;return [c*r,b.yb+r*(.32+.12*b.k)*t-r*.18*t*t*t+z*r*.1]};
  for(const b of B){const c=Math.cos(b.az);const light=(.55+.45*b.z)*(.8+.2*(-c))*(0.85+R()*.3);
    const ci=Math.max(0,Math.min(cols.length-1,Math.round(light*(cols.length-1))));
    const steps=Math.max(6,Math.round(b.L/9));let prev=pt(b,0);
    br.push(`M${f1(prev[0])} ${f1(prev[1])}`);
    for(let si=1;si<=steps;si++){const t=si/steps;const q=pt(b,t);br.push(`L${f1(q[0])} ${f1(q[1])}`);
      const dx=q[0]-prev[0],dy=q[1]-prev[1],dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl;
      const nl=(15+9*(1-t))*(.75+R()*.5)*Math.min(1,b.L/90+.4);
      for(const sg of [-1,1]){for(let m=0;m<2;m++){const a=sg*(1.0+R()*.5);const ca=Math.cos(a),sa=Math.sin(a);
        const vx=ux*ca-uy*sa,vy=ux*sa+uy*ca+.35;const ox=q[0]-dx*m*.5,oy=q[1]-dy*m*.5;
        const cj=Math.max(0,Math.min(cols.length-1,ci+(R()<.35?(R()<.5?-1:1):0)+(sg<0&&vy<.3?1:0)));
        bins[cj].push(`M${f1(ox)} ${f1(oy)}l${f1(vx*nl)} ${f1(vy*nl)}`)}}
      prev=q}
    // tip highlight needles
    const tp=pt(b,1);for(let m=0;m<4;m++){const a=(R()-.5)*1.6;bins[Math.min(cols.length-1,ci+1)].push(`M${f1(tp[0])} ${f1(tp[1])}l${f1(Math.cos(b.az>Math.PI/2&&b.az<3*Math.PI/2?Math.PI-a:a)*9)} ${f1(Math.sin(a)*9+3)}`)}
    if(b.z>.25&&b.k>.15){const sp=pt(b,.86);slots.push({x:sp[0],y:sp[1]+6,z:b.z,k:b.k})}
    if(snow>0&&b.z>-.3&&R()<snow){for(let si=Math.round(steps*.25);si<=Math.round(steps*.92);si++){if(R()<.35)continue;const t=si/steps,q=pt(b,t);const rx=(7+9*(1-t))*(.7+R()*.6);snowP.push(`<ellipse cx="${f1(q[0]+(R()-.5)*6)}" cy="${f1(q[1]-5-R()*3)}" rx="${f1(rx)}" ry="${f1(rx*.45)}"/>`)}}}
  const tr=trunk?`<path d="M-${f1(w*.04)} 0 C-${f1(w*.03)} -40 -${f1(w*.022)} ${-h*.3} 0 ${-h*.98} C${f1(w*.022)} ${-h*.3} ${f1(w*.03)} -40 ${f1(w*.04)} 0Z" fill="url(#${p}Trunk)"/>`:'';
  const svg=`<g class="fir">${tr}<path d="${br.join('')}" stroke="#2a1a0e" stroke-width="2.2" fill="none" opacity=".8"/>
   ${bins.map((b,i)=>b.length?`<path d="${b.join('')}" stroke="${cols[i]}" stroke-width="${i<2?3:2.6}" stroke-linecap="round" fill="none"/>`:'').join('')}
   ${snowP.length?`<g class="fir-snow" fill="#f3f7fb">${snowP.join('')}</g>`:''}</g>`;
  slots.sort((a,b)=>a.y-b.y);
  return {svg,slots,top:{x:0,y:top}}}
/* broadleaf tree (maple / tree of life): base at 0,0 */
function leafTree({h=700,seed=3,p='m',spread=1,leafR=26,clusters=46}={}){
  const R=srand(seed);const br=[];const tips=[];
  const grow=(x,y,a,len,wd,d)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;const mx=(x+x2)/2+(R()-.5)*len*.25,my=(y+y2)/2+(R()-.5)*len*.2;
    br.push(`<path d="M${f1(x)} ${f1(y)} Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" stroke-width="${f1(wd)}"/>`);
    if(d===0||len<20){tips.push([x2,y2]);return}
    const n=d>3?2:2+(R()<.5?1:0);for(let i=0;i<n;i++){const na=a+(i-(n-1)/2)*(.55+R()*.25)*spread+(R()-.5)*.3;grow(x2,y2,na,len*(.68+R()*.12),wd*.66,d-1)}};
  grow(0,0,-Math.PI/2,h*.3,h*.055,6);
  const leaves=[];for(let i=0;i<clusters;i++){const t=tips[Math.floor(R()*tips.length)];leaves.push({x:t[0]+(R()-.5)*leafR*2,y:t[1]+(R()-.5)*leafR*1.6,r:leafR*(.7+R()*.7)})}
  return {branches:`<g class="branches" stroke="url(#${p}Bark)" fill="none" stroke-linecap="round">${br.join('')}</g>`,tips,leaves}}
function barkDef(p){return `<linearGradient id="${p}Bark" x1="0" x2="1"><stop offset="0" stop-color="#3a2618"/><stop offset=".5" stop-color="#6e5440"/><stop offset="1" stop-color="#2e1d12"/></linearGradient>`}
