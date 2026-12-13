'use strict';
/* WOOD: paints a realistic tree slice (rings, rays, cracks, bark) pixel by pixel on a canvas */
const WOOD=(()=>{
 const TAU=Math.PI*2,N=2048;
 function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
 function table(r,terms,amp){const t=new Float32Array(N);const ph=terms.map(()=>r()*TAU),am=terms.map(()=>.5+r());for(let i=0;i<N;i++){const a=i/N*TAU;let v=0;for(let k=0;k<terms.length;k++)v+=Math.sin(a*terms[k]+ph[k])*am[k]/(1+k*.7);t[i]=v*amp}return t}
 const PAL={
  pine:{early:[232,196,146],late:[176,116,64],heart:[.86,.8,.74],bark:[74,54,40],inner:[160,112,70],pith:[120,80,45]},
  oak:{early:[214,170,118],late:[150,96,54],heart:[.78,.7,.62],bark:[70,62,56],inner:[150,104,66],pith:[100,66,40]},
  old:{early:[222,180,128],late:[160,104,58],heart:[.82,.74,.66],bark:[90,70,52],inner:[170,120,74],pith:[110,70,40]}};
 function make(o){o=Object.assign({seed:7,widths:[1,1,1],grow:1,bark:.085,heart:0,cracks:2,pal:'pine',cambium:false},o);
  const r=rng(o.seed);
  const m={o,pal:PAL[o.pal]||PAL.pine,wob:table(r,[2,3,5],.016),wob2:table(r,[2,3,4],.035),barkN:table(r,[13,23,37,61],.09),fis:table(r,[71,113,167,229],.5),ecc:[(r()-.5)*.12,(r()-.5)*.12],hue:Array.from({length:4096},()=>r()),ray:new Float32Array(N)};
  for(let i=0;i<N;i++)m.ray[i]=r();
  const w=o.widths.slice();const last=w.length-1;const full=w[last];w[last]=full*Math.max(.0001,o.grow);
  const tot=w.reduce((a,b)=>a+b,0);m.R=[0];w.forEach(x=>m.R.push(m.R[m.R.length-1]+x/tot));m.fullLast=full/tot;m.n=w.length;
  m.cr=[];for(let i=0;i<o.cracks;i++)m.cr.push({a:r()*TAU,len:.25+r()*.55,w:.003+r()*.004});
  return m}
 const idx=a=>(((a/TAU)%1+1)%1*N)|0;
 function smooth(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
 // rr = ideal radius (0 center .. 1 wood edge) at pixel distance d (in woodR units) and angle a
 function ideal(m,d,a){const i=idx(a);let rr=d/(1+m.wob[i]);rr=rr*(1+m.wob2[i]*rr*.5);return rr}
 function idealXY(m,dx,dy){const d=Math.hypot(dx,dy);const s=Math.max(0,1-d);const ex=dx-m.ecc[0]*s,ey=dy-m.ecc[1]*s;const d2=Math.hypot(ex,ey);const a=Math.atan2(ey,ex);return[ideal(m,d2,a),a,idx(a)]}
 function ringAt(m,rr){let lo=0,hi=m.n;if(rr>=1)return m.n;while(lo<hi){const mid=(lo+hi)>>1;if(m.R[mid+1]<=rr)lo=mid+1;else hi=mid}return lo}
 // fit: canvas pixel size S, wood radius in px
 function geom(m,S,woodR){const R=woodR||S/2/(1+m.o.bark*1.35)*.97;return{cx:S/2,cy:S/2,R}}
 function render(m,cv,S,woodR){cv.width=S;cv.height=S;const ctx=cv.getContext('2d');const img=ctx.createImageData(S,S);const D=img.data;const g=geom(m,S,woodR);
  const P=m.pal,bk=m.o.bark,heartR=m.o.heart;const px=1/g.R;
  for(let y=0;y<S;y++){const dy=(y+.5-g.cy)*px;for(let x=0;x<S;x++){const dx=(x+.5-g.cx)*px;const d=Math.sqrt(dx*dx+dy*dy);if(d>1+bk*1.5)continue;
    const q=idealXY(m,dx,dy);const rr=q[0],a=q[1],i=q[2];let R,G,Bc,A=255;
    const bo=1+bk*(1+m.barkN[i]);
    if(rr>=1){ if(rr>bo)continue; // bark
      const t=(rr-1)/(bo-1);
      if(m.o.cambium&&t<.07){R=150;G=178;Bc=96}
      else if(t<.32){const n=.85+.25*m.ray[(i*7)%N];R=P.inner[0]*n;G=P.inner[1]*n;Bc=P.inner[2]*n}
      else{const f1=m.fis[i],f2=m.fis[(i*3+7)%N];const n=.75+.45*Math.abs(f1)+.12*Math.sin(rr*900+f2*6);const fis=(f1>.32||f2>.42)?.5:1;const edge=t>.85?.8:1;R=P.bark[0]*n*fis*edge;G=P.bark[1]*n*fis*edge;Bc=P.bark[2]*n*fis*edge}
      A=255*Math.min(1,(bo-rr)*g.R*.8);
    } else {
      const k=ringAt(m,rr);const r0=m.R[k],r1=m.R[k+1];let f;
      if(k===m.n-1&&m.o.grow<1)f=(rr-r0)/m.fullLast;else f=(rr-r0)/Math.max(1e-6,r1-r0);
      const wpx=(r1-r0)*g.R;const lw=wpx<3?.45:wpx<8?.3:.22; // latewood share
      let t=.18*smooth(0,1-lw,f)+.82*smooth(1-lw-.08,1-lw+.03,f);if(f>.97)t*=.9;
      const hv=m.hue[k%4096];
      if(k===m.n-1&&m.o.grow<1&&f<1-lw-.12)t=0;
      // soften ring edge when rings are tiny (avoid moire)
      if(wpx<1.6)t=.25+.45*m.hue[(k*7+((a*40)|0))%4096]*(.5+.5*hv);
      const cv=.94+.1*hv;
      R=(P.early[0]+(P.late[0]-P.early[0])*t)*cv;G=(P.early[1]+(P.late[1]-P.early[1])*t)*cv;Bc=(P.early[2]+(P.late[2]-P.early[2])*t)*cv;
      if(heartR&&rr<heartR){const h=smooth(heartR,heartR-.02,rr);R*=1-(1-P.heart[0])*h;G*=1-(1-P.heart[1])*h;Bc*=1-(1-P.heart[2])*h}
      // rays
      const rv=m.ray[i];if(rv>.975){const s=.93;R*=s;G*=s;Bc*=s}
      // grain
      const gn=1+((m.ray[(i*31+((rr*2600)|0))%N]-.5)*.09)+.04*m.wob2[(i*5+((rr*60)|0))%N];R*=gn;G*=gn;Bc*=gn;
      // cracks
      for(const c of m.cr){let da=Math.abs(((a-c.a+Math.PI)%TAU+TAU)%TAU-Math.PI)*Math.max(rr,.02);const ww=c.w*(1-rr/c.len);if(rr<c.len&&da<ww){const s=.35+.5*(da/ww);R*=s;G*=s;Bc*=s}}
      if(rr<.012){R=P.pith[0];G=P.pith[1];Bc=P.pith[2]}
      // very gentle edge shading
      const sh=1-.08*rr*rr;R*=sh;G*=sh;Bc*=sh;
    }
    const o=(y*S+x)*4;D[o]=R;D[o+1]=G;D[o+2]=Bc;D[o+3]=A}}
  ctx.putImageData(img,0,0);return g}
 // pixel point -> ring index (0..n-1), n for bark, -1 outside
 function hit(m,g,x,y){const dx=(x-g.cx)/g.R,dy=(y-g.cy)/g.R;const d=Math.hypot(dx,dy);if(d>1+m.o.bark*2)return -1;const rr=idealXY(m,dx,dy)[0];return rr>=1?m.n:ringAt(m,rr)}
 // boundary at ideal radius t -> array of [x,y]
 function boundary(m,g,t,steps=360){const pts=[];for(let s=0;s<=steps;s++){const a=s/steps*TAU;const c=Math.cos(a),sn=Math.sin(a);let lo=0,hi=1+m.o.bark*2;for(let it=0;it<22;it++){const mid=(lo+hi)/2;const rr=idealXY(m,c*mid,sn*mid)[0];if(rr<t)lo=mid;else hi=mid}const d=(lo+hi)/2;pts.push([g.cx+c*d*g.R,g.cy+sn*d*g.R])}return pts}
 function ringPath(m,g,k){const p=new Path2D();const o=boundary(m,g,m.R[k+1]),inn=boundary(m,g,m.R[k]);o.forEach(([x,y],j)=>j?p.lineTo(x,y):p.moveTo(x,y));p.closePath();if(k>0){inn.reverse().forEach(([x,y],j)=>j?p.lineTo(x,y):p.moveTo(x,y));p.closePath()}return p}
 function ringMid(m,g,k,a){const t=(m.R[k]+m.R[k+1])/2;const c=Math.cos(a),sn=Math.sin(a);let lo=0,hi=1.3;for(let it=0;it<22;it++){const mid=(lo+hi)/2;if(idealXY(m,c*mid,sn*mid)[0]<t)lo=mid;else hi=mid}const d=(lo+hi)/2;return[g.cx+c*d*g.R,g.cy+sn*d*g.R]}
 return{make,render,hit,ringPath,boundary,ringMid,geom}})();
