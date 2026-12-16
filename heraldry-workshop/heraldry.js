'use strict';
/* ================= heraldry data ================= */
const TINCT = {
  or:     {name:'Or', say:'or', color:'gold', hex:'#f2c544', kind:'metal', mean:'generosity and a noble mind', kid:'Gold stands for generosity and a noble mind.'},
  argent: {name:'Argent', say:'argent', color:'silver', hex:'#eceef2', kind:'metal', mean:'peace and sincerity', kid:'Silver, or white, stands for peace and sincerity.'},
  gules:  {name:'Gules', say:'gules', color:'red', hex:'#c8202f', kind:'colour', mean:'courage', kid:'Red stands for courage.'},
  azure:  {name:'Azure', say:'azure', color:'blue', hex:'#1d55a5', kind:'colour', mean:'loyalty and truth', kid:'Blue stands for loyalty and truth.'},
  vert:   {name:'Vert', say:'vert', color:'green', hex:'#2e8a45', kind:'colour', mean:'hope and joy', kid:'Green stands for hope and joy.'},
  purpure:{name:'Purpure', say:'purpure', color:'purple', hex:'#6e3486', kind:'colour', mean:'royalty and justice', kid:'Purple stands for royalty and justice.'},
  sable:  {name:'Sable', say:'sable', color:'black', hex:'#23232a', kind:'colour', mean:'constancy, staying true', kid:'Black stands for constancy, which means staying true.'}
};
const TORDER = ['or','argent','gules','azure','vert','purpure','sable'];
const isMetal = t => TINCT[t].kind==='metal';

const CHARGES = {
  lion:  {name:'Lion', pl:'Lions', file:'lion', mean:'courage', say:'A lion stands for courage.'},
  eagle: {name:'Eagle', pl:'Eagles', file:'eagle', mean:'strength and a noble spirit', say:'An eagle stands for strength and a noble spirit.'},
  cross: {name:'Cross', pl:'Crosses', draw:'cross', mean:'Christian faith', say:'A cross stands for Christian faith.'},
  star:  {name:'Star', pl:'Stars', draw:'star', mean:'a heavenly gift that helps you shine in goodness', say:'A star stands for a gift from heaven that helps you shine by being good.'},
  tree:  {name:'Tree', pl:'Trees', file:'tree', mean:'strength, like an old oak', say:'A tree, especially an oak, stands for strength. A growing tree can also remind us to keep growing in goodness.'},
  fleur: {name:'Fleur-de-lis', pl:'Fleurs-de-lis', file:'fleur', sayName:'fleur de lee', sayPl:'fleurs de lee', mean:'purity, a lily with a clean and good heart', say:'A fleur-de-lis is a lily. It stands for purity, a clean and good heart.'},
  crown: {name:'Crown', pl:'Crowns', file:'crown', mean:'royalty and authority', say:'A crown stands for royalty and authority.'},
  sword: {name:'Sword', pl:'Swords', file:'sword', mean:'justice and honor', say:'A sword stands for justice and honor.'},
  horse: {name:'Horse', pl:'Horses', file:'horse', mean:'being ready to serve', say:'A horse stands for being ready to serve.'},
  castle:{name:'Castle', pl:'Castles', file:'castle', mean:'strength and safety', say:'A castle stands for strength and safety.'},
  heart: {name:'Heart', pl:'Hearts', file:'heart', mean:'sincerity and charity, speaking the truth and loving others', say:'A heart stands for sincerity and charity: speaking the truth, and loving others.'},
  sun:   {name:'Sun', pl:'Suns', file:'sun', mean:'glory and splendor', say:'A sun stands for glory and splendor.'},
  dove:  {name:'Dove', pl:'Doves', file:'dove', mean:'peace and loving constancy', say:'A dove stands for peace and loving constancy.'}
};
const CORDER = ['lion','eagle','cross','star','tree','fleur','crown','sword','horse','castle','heart','sun','dove'];

const SHAPES = {
  heater:  {name:'Heater', d:'M14 14 H286 V160 C286 262 226 326 150 352 C74 326 14 262 14 160 Z', say:'The heater shield. Knights carried shields like this in the twelve hundreds.'},
  kite:    {name:'Kite', d:'M150 10 C222 10 286 30 286 92 C286 214 222 318 150 354 C78 318 14 214 14 92 C14 30 78 10 150 10 Z', say:'The kite shield, long and pointed. Norman knights carried kite shields before heater shields.'},
  french:  {name:'French', d:'M16 14 H284 V236 C284 250 282 262 276 272 L172 344 C158 353 142 353 128 344 L24 272 C18 262 16 250 16 236 Z', say:'The French shield, with a flat top and a small point at the bottom.'},
  spanish: {name:'Spanish', d:'M16 14 H284 V214 C284 296 226 350 150 350 C74 350 16 296 16 214 Z', say:'The Spanish shield, with a flat top and a rounded bottom.'}
};
const SHORDER = ['heater','kite','french','spanish'];

/* divisions: regions are polygons in the 300x360 shield box; adj = pairs sharing an edge; lab = anchor points */
const DIVS = {
  plain:   {name:'Plain', term:'plain', n:1, say:'A plain shield, all one color.', adj:[], polys:[null]},
  pale:    {name:'Per Pale', term:'per pale', n:2, say:'Per pale. Split down the middle, from top to bottom.', adj:[[0,1]],
            polys:[[[0,0],[150,0],[150,360],[0,360]],[[150,0],[300,0],[300,360],[150,360]]]},
  fess:    {name:'Per Fess', term:'per fess', n:2, say:'Per fess. Split across the middle, from side to side.', adj:[[0,1]],
            polys:[[[0,0],[300,0],[300,176],[0,176]],[[0,176],[300,176],[300,360],[0,360]]]},
  bend:    {name:'Per Bend', term:'per bend', n:2, say:'Per bend. Split slantwise, from the top left to the bottom right.', adj:[[0,1]],
            polys:[[[0,0],[300,0],[300,360]],[[0,0],[300,360],[0,360]]]},
  bendsin: {name:'Per Bend Sinister', term:'per bend sinister', n:2, say:'Per bend sinister. Split slantwise the other way, from the top right to the bottom left.', adj:[[0,1]],
            polys:[[[0,0],[300,0],[0,360]],[[300,0],[300,360],[0,360]]]},
  quarterly:{name:'Quarterly', term:'quarterly', n:4, say:'Quarterly. Split into four quarters.', adj:[[0,1],[0,2],[1,3],[2,3]],
            polys:[[[0,0],[150,0],[150,176],[0,176]],[[150,0],[300,0],[300,176],[150,176]],[[0,176],[150,176],[150,360],[0,360]],[[150,176],[300,176],[300,360],[150,360]]]},
  chevron: {name:'Per Chevron', term:'per chevron', n:2, say:'Per chevron. Split by a chevron, shaped like a roof.', adj:[[0,1]],
            polys:[[[0,0],[300,0],[300,236],[150,116],[0,236]],[[0,236],[150,116],[300,236],[300,360],[0,360]]]},
  saltire: {name:'Per Saltire', term:'per saltire', n:4, say:'Per saltire. Split by a big X into four parts.', adj:[[0,2],[0,3],[1,2],[1,3]],
            polys:[[[0,0],[300,0],[150,176]],[[0,360],[300,360],[150,176]],[[0,0],[0,360],[150,176]],[[300,0],[300,360],[150,176]]]}
};
const DIVORDER = ['plain','pale','fess','bend','bendsin','quarterly','chevron','saltire'];

const MOTTOS = ['Be Brave','Be Kind','Be True','Love One Another','Keep Your Word','Help One Another','Choose the Right','Stand for Truth','Be of Good Courage','Faith and Courage'];

/* famous examples (drawn by this app) */
const FAMOUS = [
  {id:'arthur', title:'King Arthur', sub:'Arms given to him in stories',
   design:{shape:'heater', div:'plain', cols:['azure'], charges:[{type:'crown', t:'or', n:3, layout:'tri'}], motto:''},
   blazon:'Azure, three crowns Or',
   text:'King Arthur probably never had a real coat of arms, because heraldry began hundreds of years after the time the stories are set. Later storytellers gave him arms anyway. From the 1200s, he was most often shown with three gold crowns on a blue shield. Some later books show thirteen crowns instead, probably because someone misread the word for three.',
   src:'heraldica.org, “Arthurian Heraldry”; Wikipedia, “Attributed arms”'},
  {id:'england', title:'Kings of England', sub:'Three gold lions',
   design:{shape:'heater', div:'plain', cols:['gules'], charges:[{type:'lionpass', t:'or', n:3, layout:'pale'}], motto:''},
   blazon:'Gules, three lions passant guardant Or',
   text:'The kings of England bore three gold lions walking and looking out at you, on a red shield. The three lions took their lasting form under King Richard the Lionheart, and they still stand for England today.',
   src:'Wikipedia, “Royal arms of England”'},
  {id:'france', title:'Kings of France', sub:'Three gold fleurs-de-lis',
   design:{shape:'french', div:'plain', cols:['azure'], charges:[{type:'fleur', t:'or', n:3, layout:'tri'}], motto:''},
   blazon:'Azure, three fleurs-de-lis Or',
   text:'The kings of France bore gold fleurs-de-lis, or lilies, on a blue shield. At first the lilies were scattered all over the shield, and later the kings used just three.',
   src:'Wikipedia, “Armorial of the Capetian dynasty”'}
];

/* ================= shield geometry ================= */
const VB = {w:300, h:360};
function polyPts(p){return p.map(q=>q.join(',')).join(' ')}
function starPath(cx,cy,R,r,n=5){let d='';for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n, rr=i%2?r:R;d+=(i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2)}return d+'Z'}
const DRAWN = {
  cross: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M40 4h20v34h34v20H60v38H40V58H6V38h34z" fill="#f2c544" stroke="#3a2c05" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  star:  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="'+starPath(50,52,47,19)+'" fill="#f2c544" stroke="#3a2c05" stroke-width="2.5" stroke-linejoin="round"/></svg>'
};

/* ================= charge raster + recolor ================= */
const IMG = {};      // key -> HTMLImageElement
const BASE = {};     // key -> {canvas, L, A, Lmax}
const RECOL = {};    // key|tinct -> canvas
const OUTL = {};     // key -> canvas
const RS = 480;      // raster size
function loadImages(){
  const jobs=[];
  for(const k of [...CORDER,'lionpass']){
    const c=CHARGES[k];
    const src = (k==='lionpass') ? 'assets/lionpass.svg' : (c && c.draw) ? 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(DRAWN[c.draw]) : 'assets/'+c.file+'.svg';
    jobs.push(new Promise(res=>{const im=new Image();im.onload=()=>{IMG[k]=im;res()};im.onerror=()=>{console.warn('charge failed',k);res()};im.src=src}));
  }
  return Promise.all(jobs);
}
function lum(r,g,b){return (0.299*r+0.587*g+0.114*b)/255}
function hexRGB(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function baseRaster(k){
  if(BASE[k])return BASE[k];
  const im=IMG[k]; if(!im)return null;
  const iw=im.naturalWidth||im.width||300, ih=im.naturalHeight||im.height||300;
  const c=document.createElement('canvas');c.width=RS;c.height=RS;const x=c.getContext('2d');
  const s=Math.min(RS/iw,RS/ih)*.96, w=iw*s, h=ih*s;
  x.drawImage(im,(RS-w)/2,(RS-h)/2,w,h);
  const d=x.getImageData(0,0,RS,RS).data;
  const L=new Float32Array(RS*RS), A=new Float32Array(RS*RS);
  const hist=new Float32Array(RS*RS); let n=0;
  for(let i=0;i<RS*RS;i++){A[i]=d[i*4+3]/255;L[i]=lum(d[i*4],d[i*4+1],d[i*4+2]); if(A[i]>.9){hist[n++]=L[i]}}
  const arr=Array.from(hist.subarray(0,n)).sort((a,b)=>a-b);
  const Lmax=n?arr[Math.floor(n*.97)]:.9, Lmin=n?arr[Math.floor(n*.03)]:0;
  BASE[k]={canvas:c,L,A,data:d,Lmax:Math.max(Lmax,.3),Lmin};
  return BASE[k];
}
function recolor(k,t){
  const key=k+'|'+t; if(RECOL[key])return RECOL[key];
  const b=baseRaster(k); if(!b)return null;
  const c=document.createElement('canvas');c.width=RS;c.height=RS;const x=c.getContext('2d');
  const out=x.createImageData(RS,RS), o=out.data, d=b.data;
  const T=hexRGB(TINCT[t].hex);
  const dark = t==='sable';
  for(let i=0;i<RS*RS;i++){
    const a=b.A[i]; if(a<=0)continue;
    const r=d[i*4],g=d[i*4+1],bb=d[i*4+2];
    const L=b.L[i];
    const mx=Math.max(r,g,bb), mn=Math.min(r,g,bb), sat=mx?(mx-mn)/mx:0;
    let col;
    const isRedDetail = r>110 && r>g*1.6 && r>bb*1.6;
    if(isRedDetail && !dark){col=[r,g,bb]}
    else if(L<0.2 && !dark){col=[r,g,bb]}
    else if(dark){ // black charge: keep lines visible with lighter edges
      const rel=clamp((L-b.Lmin)/Math.max(.05,b.Lmax-b.Lmin),0,1);
      const v=L<0.2? 92 : 30+rel*34; col=[v,v,v+6];
    } else {
      const rel=clamp((L-b.Lmin)/Math.max(.05,b.Lmax-b.Lmin),0,1);
      const f=.62+.5*rel;
      col=T.map(v=>v*f);
      if(rel>.88){const w=(rel-.88)/.12*(t==='argent'?.25:.35);col=col.map(v=>v+(255-v)*w)}
      if(t==='argent'){col=col.map(v=>Math.min(250,v*1.02))}
    }
    o[i*4]=clamp(col[0],0,255);o[i*4+1]=clamp(col[1],0,255);o[i*4+2]=clamp(col[2],0,255);o[i*4+3]=a*255;
  }
  x.putImageData(out,0,0); RECOL[key]=c; return c;
}
/* color-in version: outer silhouette + strong internal lines */
function outlineRaster(k){
  if(OUTL[k])return OUTL[k];
  const b=baseRaster(k); if(!b)return null;
  const S=RS, A=b.A;
  const E=new Uint8Array(S*S);
  const nb=[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[-2,-2],[2,2],[2,-2],[-2,2]];
  for(let y=2;y<S-2;y++)for(let x=2;x<S-2;x++){const kk=y*S+x;let e=false;
    for(const [dx,dy] of nb){const j=(y+dy)*S+x+dx; if(Math.abs(A[kk]-A[j])>.5){e=true;break}}
    if(e)E[kk]=1}
  const c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');const od=x.createImageData(S,S);
  for(let i=0;i<S*S;i++){if(E[i]){od.data[i*4]=20;od.data[i*4+1]=20;od.data[i*4+2]=20;od.data[i*4+3]=255}}
  x.putImageData(od,0,0); OUTL[k]=c; return c;
}
/* pale halo behind a charge, used when no single tincture can follow the rule on every part beneath it */
const HALO={};
function haloRaster(k){
  if(HALO[k])return HALO[k];
  const b=baseRaster(k); if(!b)return null;
  const S=RS, A=b.A, R=9;
  const M=new Uint8Array(S*S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){ if(A[y*S+x]>.5){ for(let dy=-R;dy<=R;dy++){const yy=y+dy; if(yy<0||yy>=S)continue; const w=Math.floor(Math.sqrt(R*R-dy*dy)); for(let dx=-w;dx<=w;dx++){const xx=x+dx; if(xx>=0&&xx<S)M[yy*S+xx]=1}}} }
  const c=document.createElement('canvas');c.width=S;c.height=S;const x=c.getContext('2d');const od=x.createImageData(S,S);
  for(let i=0;i<S*S;i++){if(M[i]){od.data[i*4]=255;od.data[i*4+1]=250;od.data[i*4+2]=235;od.data[i*4+3]=235}}
  x.putImageData(od,0,0); HALO[k]=c; return c;
}
function chargeNeedsHalo(D,c){ if(c.type==='lionpass')return false; return chargeGoodColors(D,c).length===0 }

/* ================= layouts ================= */
function chargeLayout(n, layout, div){
  // returns [{x,y,s}] centers and size (in shield units)
  if(layout==='pale' && n===3) return [{x:150,y:78,s:104},{x:150,y:180,s:104},{x:150,y:282,s:104}];
  if(n===3) return [{x:92,y:100,s:104},{x:208,y:100,s:104},{x:150,y:236,s:104}];
  if(n===2) return [{x:150,y:100,s:120},{x:150,y:246,s:120}];
  // one charge: a bit smaller on kite/... just center
  return [{x:150,y:172,s:176}];
}

/* ================= render a shield to SVG string ================= */
let UID=0;
function shieldSVG(D, opt={}){
  const uid='s'+(++UID);
  const line = opt.lines ? '#1a1a1a' : '#2a2118';
  const shape=SHAPES[D.shape]||SHAPES.heater;
  const dv=DIVS[D.div]||DIVS.plain;
  let defs='<clipPath id="cl'+uid+'"><path d="'+shape.d+'"/></clipPath>';
  let body='';
  if(opt.lines){
    body+='<path d="'+shape.d+'" fill="#fff"/>';
  } else {
    body+='<g clip-path="url(#cl'+uid+')">';
    if(dv.n===1){ body+='<rect x="0" y="0" width="300" height="360" fill="'+TINCT[D.cols[0]].hex+'"/>'; }
    else dv.polys.forEach((p,i)=>{body+='<polygon points="'+polyPts(p)+'" fill="'+TINCT[D.cols[i]||D.cols[0]].hex+'"/>'});
    // subtle shading for depth
    body+='<path d="'+shape.d+'" fill="url(#sh'+uid+')" opacity=".55"/>';
    body+='</g>';
    defs+='<linearGradient id="sh'+uid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>';
  }
  // division lines (always drawn; stronger in line mode)
  let lines='';
  if(dv.n>1){
    const seg={pale:'M150 0V360',fess:'M0 176H300',bend:'M0 0L300 360',bendsin:'M300 0L0 360',quarterly:'M150 0V360M0 176H300',chevron:'M0 236L150 116L300 236',saltire:'M0 0L300 360M300 0L0 360'}[D.div];
    lines='<g clip-path="url(#cl'+uid+')"><path d="'+seg+'" fill="none" stroke="'+(opt.lines?'#1a1a1a':'#1c1712')+'" stroke-opacity="'+(opt.lines?'1':'.55')+'" stroke-width="'+(opt.lines?3:2.5)+'"/></g>';
  }
  // charges
  let ch='';
  (D.charges||[]).forEach((c,ci)=>{
    const pos=chargeLayout(c.n,c.layout,D.div);
    pos.forEach((p,pi)=>{
      const img = opt.lines ? outlineRaster(c.type) : recolor(c.type,c.t);
      if(!img)return;
      if(!opt.lines && chargeNeedsHalo(D,c)){const hl=haloRaster(c.type); if(hl) ch+='<image href="'+hl.toDataURL('image/png')+'" x="'+(p.x-p.s/2)+'" y="'+(p.y-p.s/2)+'" width="'+p.s+'" height="'+p.s+'" preserveAspectRatio="xMidYMid meet"/>';}
      const url=img.toDataURL('image/png');
      ch+='<image href="'+url+'" x="'+(p.x-p.s/2)+'" y="'+(p.y-p.s/2)+'" width="'+p.s+'" height="'+p.s+'" preserveAspectRatio="xMidYMid meet"/>';
    });
  });
  ch = ch ? '<g clip-path="url(#cl'+uid+')">'+ch+'</g>' : '';
  const rim = opt.lines ? '<path d="'+shape.d+'" fill="none" stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round"/>'
    : '<path d="'+shape.d+'" fill="none" stroke="#3b2e1c" stroke-width="6" stroke-linejoin="round"/><path d="'+shape.d+'" fill="none" stroke="#d9b25a" stroke-width="2.2" stroke-linejoin="round" transform="translate(150 180) scale(.975) translate(-150 -180)"/>';
  const sel = opt.selectRegions && dv.n>1 ? dv.polys.map((p,i)=>'<polygon class="rg'+(opt.sel===i?' sel':'')+'" data-region="'+i+'" points="'+polyPts(p)+'" clip-path="url(#cl'+uid+')"/>').join('') : '';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 308 368" class="shieldsvg'+(opt.cls?' '+opt.cls:'')+'"><defs>'+defs+'</defs>'+body+lines+ch+rim+sel+'</svg>';
}

/* ================= rule of tincture helpers ================= */
function regionConflicts(D, i, t){
  const dv=DIVS[D.div]; const out=[];
  dv.adj.forEach(([a,b])=>{ if(a===i||b===i){const j=a===i?b:a; if(isMetal(D.cols[j])===isMetal(t)) out.push(j)} });
  return out;
}
function pointRegion(D, x, y){
  const dv=DIVS[D.div]; if(dv.n===1)return 0;
  for(let i=0;i<dv.polys.length;i++){ if(inPoly(x,y,dv.polys[i])) return i }
  return 0;
}
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [xi,yi]=p[i],[xj,yj]=p[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
/* which field tinctures lie under a charge placement */
function underTinctures(D, c){
  const pos=chargeLayout(c.n,c.layout,D.div); const set=new Set();
  pos.forEach(p=>{ const r=p.s*.36; [[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]].forEach(([dx,dy])=>{set.add(D.cols[pointRegion(D,p.x+dx,p.y+dy)]||D.cols[0])}) });
  return [...set];
}
function chargeConflicts(D, c){
  const under=underTinctures(D,c);
  return under.filter(u=>isMetal(u)===isMetal(c.t));
}
function chargeGoodColors(D, c){
  const under=underTinctures(D,c); const metalUnder=under.some(isMetal), colUnder=under.some(u=>!isMetal(u));
  return TORDER.filter(t=> !((isMetal(t)&&metalUnder) || (!isMetal(t)&&colUnder)) );
}

/* ================= blazon ================= */
const NUMW=['','','two','three'];
function cap(s){return s[0].toUpperCase()+s.slice(1)}
function fieldBlazon(D){
  const dv=DIVS[D.div], c=D.cols.map(t=>TINCT[t].name);
  if(dv.n===1) return c[0];
  if(D.div==='quarterly') return c[0]===c[3]&&c[1]===c[2] ? 'Quarterly '+c[0]+' and '+c[1] : 'Quarterly '+c.join(', ');
  if(D.div==='saltire') return c[0]===c[1]&&c[2]===c[3] ? 'Per saltire '+c[0]+' and '+c[2] : 'Per saltire '+c.join(', ');
  return cap(dv.term)+' '+c[0]+' and '+c[1];
}
function chargeBlazon(c){
  const C=CHARGES[c.type]||{name:'Lion',pl:'Lions'};
  const nm = c.type==='lionpass' ? (c.n>1?'lions passant guardant':'lion passant guardant') : (c.n>1?C.pl.toLowerCase():C.name.toLowerCase());
  return (c.n>1?NUMW[c.n]+' ':'a ')+nm+' '+(c.n>1&&c.layout==='pale'?'in pale ':'')+TINCT[c.t].name;
}
function blazon(D){
  let s=fieldBlazon(D);
  if(D.charges&&D.charges.length) s+=', '+D.charges.map(chargeBlazon).join(' and ');
  return s;
}
function plainWords(D){
  const dv=DIVS[D.div];
  const col=t=>TINCT[t].color;
  let s;
  if(dv.n===1) s='A '+col(D.cols[0])+' shield';
  else if(dv.n===2) s='A shield split '+dv.term.replace('per ','')+', '+col(D.cols[0])+' and '+col(D.cols[1]);
  else if((D.div==='quarterly'&&D.cols[0]===D.cols[3]&&D.cols[1]===D.cols[2])||(D.div==='saltire'&&D.cols[0]===D.cols[1]&&D.cols[2]===D.cols[3])) s='A shield split '+dv.term+' into '+col(D.cols[0])+' and '+(D.div==='quarterly'?col(D.cols[1]):col(D.cols[2]));
  else s='A shield split '+dv.term+' into '+D.cols.map(col).join(', ');
  if(D.charges&&D.charges.length){ s+=' with '+D.charges.map(c=>{const C=CHARGES[c.type];const nm=c.n>1?C.pl.toLowerCase():C.name.toLowerCase();return (c.n>1?NUMW[c.n]:'a')+' '+col(c.t)+' '+nm}).join(' and ')}
  if(D.motto) s+='. Motto: '+D.motto;
  return s+'.';
}
function blazonSay(D){
  return 'Heralds would describe your shield like this: '+blazon(D).replace(/-/g,' ')+'.';
}
