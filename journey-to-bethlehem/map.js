'use strict';
/* ---------- illustrated Holy Land map (shared by Walk and Road) ---------- */
const MAP={W:1000,H:1000};
// route Nazareth -> Jordan Valley -> Jericho -> up to Jerusalem -> Bethlehem
const ROUTE_PTS=[[318,172],[372,222],[436,262],[482,292],[520,330],[540,380],[548,430],[552,480],[556,530],[548,580],[532,612],[520,640],[540,668],[566,690],[560,716],[546,740],[520,772],[486,790]];
function smoothPath(pts){let d='M'+pts[0][0]+' '+pts[0][1];for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
  d+='C'+c1[0].toFixed(1)+' '+c1[1].toFixed(1)+' '+c2[0].toFixed(1)+' '+c2[1].toFixed(1)+' '+p2[0]+' '+p2[1]}return d}
function mapLabel(x,y,t,cls='',anchor='middle'){return '<text class="ml '+cls+'" x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+t+'</text>'}
function compass(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')" class="compass"><circle r="34" fill="#fbf5e6" opacity=".85" stroke="#8a6238" stroke-width="2"/><path d="M0-28L8 0 0 28-8 0z" fill="#b5453a"/><path d="M0 0L8 0 0 28-8 0z" fill="#5a3a1f"/><path d="M-28 0L0-8 28 0 0 8z" fill="#8a6238" opacity=".6"/><text y="-38" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="20" fill="#5a3a1f">N</text></g>'}
function mapBase(opts={}){const night=!!opts.night;
 let o='<defs>'
 +'<linearGradient id="msea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+(night?'#1d3a63':'#6fa6cf')+'"/><stop offset="1" stop-color="'+(night?'#142a4a':'#4d86b5')+'"/></linearGradient>'
 +'<linearGradient id="mland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+(night?'#4a4362':'#e6cf9c')+'"/><stop offset="1" stop-color="'+(night?'#3a3450':'#d8bb82')+'"/></linearGradient>'
 +'<radialGradient id="mvig" cx=".5" cy=".5" r=".75"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2410" stop-opacity=".35"/></radialGradient>'
 +'<filter id="mshadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".35"/></filter>'
 +'</defs>';
 o+='<rect width="1000" height="1000" fill="url(#msea)"/>';
 // waves
 let waves='';for(let y=40;y<1000;y+=46)for(let x=10;x<240;x+=52){waves+='<path d="M'+x+' '+y+'q8-6 16 0t16 0" stroke="#fff" stroke-opacity=".28" stroke-width="2.5" fill="none"/>'}
 o+=waves;
 // land
 o+='<path d="M262 0c10 120-8 230 6 340s30 190 8 330c-2 40-8 70-40 84-60 26-150 10-236 36v210h1000V0z" fill="url(#mland)"/>';
 o+='<path d="M262 0c10 120-8 230 6 340s30 190 8 330c-2 40-8 70-40 84-60 26-150 10-236 36" stroke="#f6e7bf" stroke-width="8" fill="none" opacity=".8"/>';
 // desert east & south
 o+='<path d="M640 560c80-20 200 0 360 20v420H600c20-140 10-300 40-440z" fill="'+(night?'#5a4a52':'#e3c48a')+'" opacity=".55"/>';
 o+='<path d="M300 860c120-30 300-10 420 10s200 0 280-10v140H290z" fill="'+(night?'#5d4d4a':'#e8c98e')+'" opacity=".6"/>';
 // Galilee hills (green)
 const hillC=night?'#4f5a55':'#a9b878';
 let hills='';const hp=[[330,120],[380,90],[420,140],[350,180],[300,150],[400,200],[450,170],[470,230],[380,250],[330,220],[440,120]];
 hp.forEach((p,i)=>{hills+='<path d="M'+(p[0]-34)+' '+(p[1]+18)+'q34-'+(40+(i%3)*8)+' 68 0z" fill="'+hillC+'" stroke="'+(night?'#3b4540':'#8a9a5c')+'" stroke-width="2"/>'});
 o+=hills;
 // Judean hills
 const jp=[[470,640],[520,600],[440,700],[560,640],[500,700],[420,640],[470,760],[560,780],[400,760],[530,560]];
 jp.forEach((p,i)=>{o+='<path d="M'+(p[0]-30)+' '+(p[1]+16)+'q30-'+(36+(i%3)*8)+' 60 0z" fill="'+(night?'#55505a':'#c8ad74')+'" stroke="'+(night?'#44404a':'#a98d58')+'" stroke-width="2"/>'});
 // mountains east of Jordan
 [[700,300],[760,360],[720,440],[780,480],[700,520]].forEach(p=>{o+='<path d="M'+(p[0]-36)+' '+(p[1]+18)+'q36-50 72 0z" fill="'+(night?'#514a5e':'#c2a26e')+'" stroke="'+(night?'#403a4c':'#a1844f')+'" stroke-width="2"/>'});
 // Jordan river, Sea of Galilee, Dead Sea
 o+='<path d="M604 262c-8 60 14 110-2 170s-14 110 4 170" stroke="'+(night?'#2f5d8a':'#5b9bc9')+'" stroke-width="12" fill="none" stroke-linecap="round"/>';
 o+='<ellipse cx="604" cy="215" rx="46" ry="64" fill="url(#msea)" stroke="#f6e7bf" stroke-width="4"/>';
 o+='<ellipse cx="606" cy="720" rx="40" ry="120" fill="url(#msea)" stroke="#f6e7bf" stroke-width="4"/>';
 // trees
 [[300,300],[350,330],[290,380],[640,180],[660,250],[470,520],[440,470]].forEach(p=>{o+=olive(p[0],p[1],1.1)});
 [[680,820],[720,860],[300,900]].forEach(p=>{o+=palm(p[0],p[1],1.1)});
 // labels
 o+=mapLabel(120,520,'Great Sea','sea')+mapLabel(120,548,'(Mediterranean)','sea small');
 o+=mapLabel(604,222,'Sea of','water small')+mapLabel(604,240,'Galilee','water small');
 o+=mapLabel(606,716,'Dead','water small')+mapLabel(606,734,'Sea','water small');
 o+=mapLabel(640,420,'Jordan River','water small riv');
 o+=mapLabel(380,70,'GALILEE','region')+mapLabel(420,520,'SAMARIA','region')+mapLabel(380,850,'JUDEA','region');
 o+=mapLabel(800,600,'Desert','region small');
 o+=compass(900,110,1.1);
 o+='<rect width="1000" height="1000" fill="url(#mvig)" pointer-events="none"/>';
 return o}
function placeMarker(x,y,kind,label,sub,opts={}){let g='<g class="mk '+(opts.cls||'')+'" data-k="'+(opts.k||'')+'" transform="translate('+x+' '+y+')">';
 g+='<circle class="mk-hit" r="44" fill="#fff" fill-opacity="0"/>';
 if(kind==='star'){g+='<circle class="mk-glow" r="30" fill="#ffe08a" opacity=".45"/>'+starShape(0,-6,24)}
 else if(kind==='town'){g+='<g transform="translate(0 6) scale(1.15)">'+house(0,0,1.1,opts.wall||'#f1dfb8',opts.roof||'#a8603e')+'</g><circle r="4" cy="8" fill="#000" opacity="0"/>'}
 else if(kind==='temple'){g+='<rect x="-18" y="-16" width="36" height="22" fill="#f4ead0" stroke="#8a6238" stroke-width="2"/><path d="M-22-16h44l-22-14z" fill="#e8b84a" stroke="#8a6238" stroke-width="2"/><path d="M-10 6v-12h6v12M4 6v-12h6v12" fill="#b8956a"/>'}
 else {g+='<circle r="13" fill="#fbf5e6" stroke="#8a4b2a" stroke-width="4"/><circle r="5" fill="#8a4b2a"/>'}
 if(label)g+='<text class="mk-lab" y="'+(opts.ly==null?34:opts.ly)+'" text-anchor="'+(opts.anchor||'middle')+'" dx="'+(opts.dx||0)+'">'+label+'</text>';
 if(sub)g+='<text class="mk-sub" y="'+((opts.ly==null?34:opts.ly)+20)+'" text-anchor="'+(opts.anchor||'middle')+'" dx="'+(opts.dx||0)+'">'+sub+'</text>';
 return g+'</g>'}
