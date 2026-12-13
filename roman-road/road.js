'use strict';
(()=>{
const cv=$('#rdCv'),stage=$('#rdStage'),tray=$('#rdTray'),hint=$('#rdHint'),crownBtn=$('#rdCrown');
const LAYERS=[
 {id:'statumen',b:'Big flat stones',la:'STATUMEN',f:[0,.30],snd:'clunk',say:'Statumen! Big flat stones go in first, at the very bottom. They make a strong, solid floor for the road.'},
 {id:'rudus',b:'Rubble and lime',la:'RUDUS',f:[.30,.58],snd:'gravel',say:'Rudus! Next comes rubble: broken stones mixed with lime mortar and pounded down hard.'},
 {id:'nucleus',b:'Fine gravel mix',la:'NUCLEUS',f:[.58,.80],snd:'slosh',say:'Nucleus! A smooth layer of fine gravel and sand mixed with lime, a kind of Roman concrete. It makes a bed for the paving stones.'},
 {id:'crusta',b:'Paving stones',la:'SUMMA CRUSTA',f:[.80,1],snd:'tok',say:'Summa crusta! Big, hard stones fitted tightly together like a puzzle. This is the top of the road, where feet, hooves, and wheels go.'},
 {id:'curbs',b:'Curbstones',la:'UMBONES',snd:'clunk',say:'Umbones! Tall edge stones hold the paving in place, like the sides of a box. Beside them is a path for people walking.'}
];
const N=28;let st,dig,placed,fillAnim,curbs,crown,puddle,ditch,rain,parts,walker,raf=0,lastSnd=0,G={};
function reset(){st='dig';dig=new Array(N).fill(0);placed=0;fillAnim=null;curbs=0;crown=0;puddle=0;ditch=0;rain=0;parts=[];walker=-1;crownBtn.hidden=true;crown=0;G.pile=0;tray.innerHTML='';buildTray();setHint()}
/* ---- textures in unit space ---- */
const TEX={};
(function(){let r=srand(7);const a=[];for(let row=0;row<3;row++){let u=-.02;while(u<1.02){const w=rnd2(r,.07,.11);a.push({u,w,v:row/3+rnd2(r,-.02,.02),h:rnd2(r,.26,.33),c:Math.floor(rnd2(r,0,4)),k:rnd2(r,-.2,.2)});u+=w+rnd2(r,.004,.012)}}TEX.statumen=a;
 r=srand(11);const b=[];for(let i=0;i<300;i++)b.push({u:r(),v:r(),s:rnd2(r,.012,.03),c:Math.floor(r()*5),k:r()*6});TEX.rudus=b;
 r=srand(5);const c=[];for(let i=0;i<700;i++)c.push({u:r(),v:r(),s:rnd2(r,.002,.006),c:Math.floor(r()*4)});TEX.nucleus=c;
 r=srand(3);const d=[];let u=0;while(u<0.97){const w=Math.min(1-u,rnd2(r,.075,.115));d.push({u,w,j:[rnd2(r,-.15,.15),rnd2(r,-.15,.15),rnd2(r,.55,.8),rnd2(r,.55,.8)],c:Math.floor(r()*3)});u+=w}TEX.crusta=d;
 r=srand(21);const s=[];for(let i=0;i<220;i++)s.push({u:r(),v:r(),s:rnd2(r,1.5,5),c:Math.floor(r()*3)});TEX.soil=s;})();
function rnd2(r,a,b){return a+r()*(b-a)}
const SC=['#9c9384','#b3a993','#8a8170','#c2b8a2'],RC=['#8d8676','#a39a86','#76705f','#b8ad97','#6e6a60'],NC=['#a69c88','#8f8776','#c4baa5','#7d7566'],PC=['#4a4f58','#555b63','#3f444c'];
/* ---- geometry ---- */
function geo(w,h){const g={w,h};g.gy=h*0.34;g.L=w*0.22;g.R=w*0.78;g.D=Math.min(h*0.42,(g.R-g.L)*0.75);g.bot=g.gy+g.D;g.cH=Math.min(h*0.05,g.D*0.13);return g}
function bandY(g,f){return g.bot-f*g.D}
function surf(g,u){return g.gy-crown*g.cH*(1-Math.pow(2*u-1,2))}
function colX(g,i){return g.L+(i+.5)/N*(g.R-g.L)}
/* ---- drawing ---- */
function drawScene(){const {x,w,h}=sizeCanvas(cv);const g=geo(w,h);G=Object.assign(G,g);
 const d=Math.min(2,devicePixelRatio||1),key=w+'x'+h+'x'+d;if(BGkey!==key){BGkey=key;BG=document.createElement('canvas');BG.width=Math.round(w*d);BG.height=Math.round(h*d);const bx=BG.getContext('2d');bx.setTransform(d,0,0,d,0,0);drawBg(bx,g,w,h)}x.drawImage(BG,0,0,w,h);
 /* trench (dug) */const fl=i=>g.gy+dig[i]*g.D;
 x.fillStyle='#3e2414';x.beginPath();x.moveTo(g.L,g.gy);for(let i=0;i<N;i++){x.lineTo(colX(g,i),fl(i))}x.lineTo(g.R,g.gy);x.closePath();x.fill();
 if(st!=='dig'){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(g.L,g.gy,4,g.D);x.fillRect(g.R-4,g.gy,4,g.D)}
 /* layers */const lw=g.R-g.L;
 for(let li=0;li<4;li++){const Ly=LAYERS[li];let p=0;if(li<placed)p=1;else if(fillAnim&&fillAnim.li===li)p=fillAnim.p;if(p<=0)continue;
  const y0=bandY(g,Ly.f[0]),y1=bandY(g,Ly.f[1]),bh=y0-y1;
  x.save();x.beginPath();
  if(li===3){const n=TEX.crusta.length,shown=Math.ceil(p*n);x.rect(g.L,y1-g.cH*1.2,lw,bh+g.cH*1.2);x.clip();drawCrusta(x,g,y0,y1,shown);x.restore();continue}
  const top=y0-bh*p;x.rect(g.L,top,lw,y0-top+1);x.clip();
  if(li===0){x.fillStyle='#b9ad95';x.fillRect(g.L,y1,lw,bh);TEX.statumen.forEach(s=>{const sx=g.L+s.u*lw,sw=s.w*lw,sy=y1+s.v*bh+bh*.02,sh=s.h*bh;const cx2=sx+sw/2,cy2=sy+sh/2;x.beginPath();for(let k=0;k<9;k++){const an=k/9*6.283,j=0.82+0.18*Math.sin(k*2.3+s.k*9+s.u*40);const ex=Math.cos(an),ey=Math.sin(an);const sq=Math.pow(Math.abs(ex),.6)*Math.sign(ex),sq2=Math.pow(Math.abs(ey),.6)*Math.sign(ey);x.lineTo(cx2+sq*sw/2*j,cy2+sq2*sh/2*j)}x.closePath();let sg=x.createLinearGradient(0,sy,0,sy+sh);sg.addColorStop(0,'rgba(255,255,255,.22)');sg.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=SC[s.c];x.fill();x.fillStyle=sg;x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1;x.stroke()})}
  if(li===1){x.fillStyle='#d2c9b4';x.fillRect(g.L,y1,lw,bh);TEX.rudus.forEach(s=>{const sx=g.L+s.u*lw,sy=y1+s.v*bh,r=s.s*lw;x.fillStyle=RC[s.c];x.beginPath();for(let k=0;k<6;k++){const a=k/6*6.283+s.k,rr2=r*(0.7+((k*37+s.c*13)%10)/25);x.lineTo(sx+Math.cos(a)*rr2,sy+Math.sin(a)*rr2*.75)}x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.2)';x.stroke()})}
  if(li===2){let ng=x.createLinearGradient(0,y1,0,y0);ng.addColorStop(0,'#e4dccb');ng.addColorStop(1,'#cfc5b1');x.fillStyle=ng;x.fillRect(g.L,y1,lw,bh);TEX.nucleus.forEach(s=>{x.fillStyle=NC[s.c];x.fillRect(g.L+s.u*lw,y1+s.v*bh,s.s*lw,s.s*lw)})}
  x.restore();
  if(fillAnim&&fillAnim.li===li&&p<1){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(g.L,y0-bh*p-2,lw,3)}
 }
 /* layer labels after done */
 if(st==='done'||st==='rain'||st==='crown'){x.font='700 '+Math.max(11,Math.min(16,w*0.013))+'px Cinzel, Georgia, serif';x.textAlign='left';x.textBaseline='middle';
  for(let li=0;li<4;li++){const Ly=LAYERS[li];const ym=(bandY(G,Ly.f[0])+bandY(G,Ly.f[1]))/2;const tw=x.measureText(Ly.la).width+16;x.fillStyle='rgba(40,18,10,.72)';rr(x,g.L+10,ym-12,tw,24,10);x.fill();x.fillStyle='#ffe2a0';x.fillText(Ly.la,g.L+18,ym+1)}}
 /* footpaths and ditches (appear after digging) */
 if(st!=='dig'){const dw=w*0.05;[[g.L-w*0.11,1],[g.R+w*0.06,-1]].forEach(([dx])=>{x.fillStyle='#3e2414';x.beginPath();x.moveTo(dx,g.gy);x.lineTo(dx+dw/2,g.gy+dw*.6);x.lineTo(dx+dw,g.gy);x.fill();
   if(ditch>0){x.fillStyle='rgba(60,140,200,.85)';const lv=dw*.6*ditch;x.beginPath();x.moveTo(dx+dw/2-lv/1.2*.83,g.gy+dw*.6-lv);x.lineTo(dx+dw/2,g.gy+dw*.6);x.lineTo(dx+dw/2+lv/1.2*.83,g.gy+dw*.6-lv);x.fill()}});
  if(curbs>0){x.globalAlpha=Math.min(1,curbs);[[g.L-w*0.06,g.L],[g.R,g.R+w*0.06]].forEach(([a,b])=>{x.fillStyle='#c9b48c';x.fillRect(a,g.gy-h*0.012,b-a,h*0.012+6);for(let k=0;k<14;k++){x.fillStyle='rgba(90,70,40,.35)';x.fillRect(a+((k*53)%100)/100*(b-a),g.gy-h*0.008+((k*29)%10)/10*h*0.012,3,3)}});
   const cw=Math.max(12,w*0.016),ch=g.D*0.32;[[g.L-cw*.6],[g.R-cw*.4]].forEach(([cx])=>{const cy=g.gy-h*0.03-(1-Math.min(1,curbs))*h*.2;let cg=x.createLinearGradient(cx,0,cx+cw,0);cg.addColorStop(0,'#8a8170');cg.addColorStop(.5,'#cbc2ae');cg.addColorStop(1,'#7d7464');x.fillStyle=cg;rr(x,cx,cy,cw,ch,3);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.stroke()});x.globalAlpha=1}
 }
 /* spoil piles */if(G.pile>0){const pr=Math.min(1,G.pile);x.fillStyle='#6d4428';[[w*0.04,1],[w*0.96,-1]].forEach(([px])=>{x.beginPath();x.ellipse(px,g.gy,w*0.06*pr+4,h*0.05*pr+2,0,Math.PI,0);x.fill()});x.fillStyle='#4f8a3a'}
 /* grass edge */x.fillStyle='#5f8f3e';const grassSeg=(a,b)=>{x.fillRect(a,g.gy-3,b-a,6)};if(st==='dig'){grassSeg(0,g.L);grassSeg(g.R,w);for(let i=0;i<N;i++)if(dig[i]<0.05)grassSeg(colX(g,i)-lw/N/2,colX(g,i)+lw/N/2)}else{grassSeg(0,g.L-w*0.11);grassSeg(g.R+w*0.11,w)}
 /* puddle */if(puddle>0&&placed>=4){const ph=Math.max(3,puddle*g.cH*.9);x.fillStyle='rgba(70,150,210,.75)';const pw=lw*(0.25+0.6*puddle);x.beginPath();x.ellipse((g.L+g.R)/2,g.gy-1,pw/2,ph,0,Math.PI,0);x.fill();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.ellipse((g.L+g.R)/2-pw*.1,g.gy-ph*.4,pw*.2,ph*.2,0,Math.PI,0);x.stroke()}
 /* ruler */const rx=Math.min(w-30,g.R+w*0.13);if(st!=='dig'&&rx<w-20){x.strokeStyle='#ffe2a0';x.lineWidth=3;x.beginPath();x.moveTo(rx,g.gy);x.lineTo(rx,g.bot);x.moveTo(rx-8,g.gy);x.lineTo(rx+8,g.gy);x.moveTo(rx-8,g.bot);x.lineTo(rx+8,g.bot);x.stroke();x.save();x.translate(rx+16,(g.gy+g.bot)/2);x.rotate(Math.PI/2);x.fillStyle='#ffe2a0';x.font='800 '+Math.max(11,Math.min(15,h*0.022))+'px Nunito, sans-serif';x.textAlign='center';x.fillText('about 3 feet (1 m) deep',0,0);x.restore()}
 /* storm clouds */if(st==='rain'||st==='crown'||(st==='done'&&parts.some(p=>p.k==='drop'))){x.fillStyle='rgba(60,70,90,.18)';x.fillRect(0,0,w,g.gy);x.fillStyle='rgba(110,118,132,.95)';for(let k=0;k<7;k++){const cx=(k+.5)/7*w,cy=h*0.05+(k%2)*h*0.02,r=Math.max(w/14,40);x.beginPath();x.ellipse(cx,cy,r*1.2,r*.45,0,0,7);x.ellipse(cx+r*.4,cy-r*.25,r*.7,r*.4,0,0,7);x.fill()}}
 /* particles */parts.forEach(p=>{x.fillStyle=p.c;if(p.k==='drop'){x.fillRect(p.x,p.y,2.5,14)}else{x.beginPath();x.ellipse(p.x,p.y,p.s,p.s*.8,p.r||0,0,7);x.fill()}});
 /* walker */if(walker>=0){const u=walker,px=g.L+u*lw,py=surf(g,u);drawPerson(x,px,py,Math.min(h*0.12,70),u)}
}
let BG=null,BGkey='';function drawBg(x,g,w,h){
 /* sky */let sk=x.createLinearGradient(0,0,0,g.gy);sk.addColorStop(0,'#7fb6dd');sk.addColorStop(1,'#e9e1c9');x.fillStyle=sk;x.fillRect(0,0,w,g.gy+2);
 x.fillStyle='rgba(255,246,214,.9)';x.beginPath();x.arc(w*0.86,g.gy*0.3,Math.min(w,h)*0.045,0,7);x.fill();
 /* hills */x.fillStyle='#a9b98f';x.beginPath();x.moveTo(0,g.gy);for(let i=0;i<=20;i++){const xx=i/20*w;x.lineTo(xx,g.gy-h*0.07-Math.sin(i*.9)*h*0.025-Math.sin(i*.37)*h*0.03)}x.lineTo(w,g.gy);x.fill();
 x.fillStyle='#8ea472';x.beginPath();x.moveTo(0,g.gy);for(let i=0;i<=20;i++){const xx=i/20*w;x.lineTo(xx,g.gy-h*0.035-Math.sin(i*1.3+1)*h*0.012)}x.lineTo(w,g.gy);x.fill();
 /* umbrella pines and cypress */[[.06,1],[.15,.8],[.9,1.1],[.97,.75],[.62,.6]].forEach(([p,s],i)=>{const px=p*w,py=g.gy-h*0.03,sz=h*0.09*s;x.strokeStyle='#5b4632';x.lineWidth=Math.max(2,sz*.08);x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+sz*.1,py-sz*.6,px+sz*.05,py-sz*1.05);x.stroke();x.fillStyle='#3f5a33';x.beginPath();x.ellipse(px+sz*.05,py-sz*1.15,sz*.75,sz*.28,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.08)';x.beginPath();x.ellipse(px-sz*.05,py-sz*1.25,sz*.5,sz*.12,0,0,7);x.fill()});
 [[.36,1],[.39,.8]].forEach(([p,s])=>{const px=p*w,py=g.gy-h*0.03,sz=h*0.12*s;x.fillStyle='#34502e';x.beginPath();x.ellipse(px,py-sz*.5,sz*.13,sz*.55,0,0,7);x.fill()});
 /* soil block */let so=x.createLinearGradient(0,g.gy,0,h);so.addColorStop(0,'#8a5f3c');so.addColorStop(.5,'#74492c');so.addColorStop(1,'#5b3820');x.fillStyle=so;x.fillRect(0,g.gy,w,h-g.gy);
 x.fillStyle='rgba(0,0,0,.08)';for(let k=1;k<5;k++){x.fillRect(0,g.gy+k*(h-g.gy)/5,w,2)}
 TEX.soil.forEach(p=>{x.fillStyle=['#a07a55','#5f3c22','#b8946c'][p.c];x.beginPath();x.ellipse(p.u*w,g.gy+8+p.v*(h-g.gy-8),p.s*1.4,p.s,0,0,7);x.fill()});
}
function drawCrusta(x,g,y0,y1,shown){const lw=g.R-g.L;x.fillStyle='#bfb5a0';x.fillRect(g.L,y1-g.cH,lw,y0-y1+g.cH);
 TEX.crusta.slice(0,shown).forEach((b,i)=>{const xa=g.L+b.u*lw,xb=g.L+(b.u+b.w)*lw-2;const ta=surf(g,b.u),tb=surf(g,b.u+b.w),bh=y0-y1;
  x.fillStyle=PC[b.c];x.beginPath();x.moveTo(xa,ta);x.lineTo(xb,tb);x.lineTo(xb-Math.abs(b.j[1])*bh*.25,y0-2);x.lineTo(xa+Math.abs(b.j[0])*bh*.25,y0-2);x.closePath();x.fill();let pg=x.createLinearGradient(0,Math.min(ta,tb),0,y0);pg.addColorStop(0,'rgba(255,255,255,.12)');pg.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=pg;x.fill();
  x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.2;x.stroke();x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=2;x.beginPath();x.moveTo(xa+2,ta+2);x.lineTo(xb-2,tb+2);x.stroke()})}
function drawPerson(x,px,py,s,u){const ph=Math.sin(u*60);x.save();x.translate(px,py);x.strokeStyle='#7a4a2a';x.lineWidth=s*.08;x.lineCap='round';x.beginPath();x.moveTo(0,-s*.42);x.lineTo(-s*.12*ph,0);x.moveTo(0,-s*.42);x.lineTo(s*.12*ph,0);x.stroke();x.fillStyle='#a8322a';x.beginPath();x.moveTo(-s*.16,-s*.82);x.lineTo(s*.16,-s*.82);x.lineTo(s*.2,-s*.38);x.lineTo(-s*.2,-s*.38);x.fill();x.fillStyle='#e8b98f';x.beginPath();x.arc(0,-s*.92,s*.11,0,7);x.fill();x.strokeStyle='#6b4a2a';x.lineWidth=s*.04;x.beginPath();x.moveTo(s*.22,-s*.95);x.lineTo(s*.26,0);x.stroke();x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
/* ---- loop ---- */
let lastT=0;function loop(now){raf=0;let busy=false;const g=G;const dt=Math.min(120,lastT?now-lastT:16);lastT=now;
 if(fillAnim){fillAnim.p=Math.min(1,fillAnim.p+dt/1500);busy=true;
  const L=LAYERS[fillAnim.li];if(L.id==='crusta'){const n=TEX.crusta.length,sh=Math.ceil(fillAnim.p*n);if(sh!==fillAnim.last){fillAnim.last=sh;SFX.tok()}}
  else if(Math.random()<.35){parts.push({x:rnd(g.L,g.R),y:g.gy-rnd(10,60),vx:0,vy:rnd(2,4),s:L.id==='statumen'?rnd(6,10):L.id==='rudus'?rnd(3,6):rnd(1.5,3),c:L.id==='nucleus'?'#d9cfbd':RC[Math.floor(rnd(0,5))],k:'fall',ty:bandY(g,L.f[0])-(bandY(g,L.f[0])-bandY(g,L.f[1]))*fillAnim.p});if(L.id==='statumen'&&Math.random()<.3)SFX.clunk();if(L.id==='rudus'&&Math.random()<.12)SFX.gravel()}
  if(fillAnim.p>=1){placed++;fillAnim=null;afterPlace()}}
 if(curbs>0&&curbs<1){curbs=Math.min(1,curbs+dt/500);busy=true;if(curbs>=1){SFX.clunk();setTimeout(()=>SFX.clunk(),120)}}
 if(st==='rain'||st==='crown'){busy=true;rain++;for(let k=0;k<5;k++)parts.push({x:rnd(0,g.w),y:rnd(g.h*0.04,g.h*0.1),vx:-.5,vy:rnd(9,13),c:'rgba(70,140,215,.85)',k:'drop'});
  if(crown<0.6){puddle=Math.min(1,puddle+dt/4000)}else{puddle=Math.max(0,puddle-dt/1400);ditch=Math.min(1,ditch+dt/1600);if(Math.random()<.5){const side=Math.random()<.5?-1:1;parts.push({x:(g.L+g.R)/2+side*rnd(0,20),y:g.gy-g.cH*crown,vx:side*rnd(3,5),vy:0,c:'rgba(90,170,230,.9)',s:2.5,k:'run'})}}
  if(st==='rain'&&puddle>0.45&&!loop.askedCrown){loop.askedCrown=true;st='crown';crownBtn.hidden=false;placeCrown();buildTray();say('Oh no, puddles! Water sitting on a road makes it soft and broken. Roman builders made the middle of the road a little higher, so rain runs off to the sides. Drag the gold button up to raise the middle.')}
  if(st==='crown'&&crown>=0.6&&puddle<=0&&ditch>0.6){finish()}}
 for(const p of parts){if(p.k==='drop'){p.x+=p.vx;p.y+=p.vy;const u=(p.x-g.L)/(g.R-g.L);const top=(u>0&&u<1&&placed>=4)?surf(g,u):g.gy;if(p.y>top){p.dead=1;if(Math.random()<.03)SFX.drip()}}
  else if(p.k==='run'){p.x+=p.vx;const u=(p.x-g.L)/(g.R-g.L);p.y=u>0&&u<1?surf(g,u)-2:g.gy+4;if(u<-.25||u>1.25)p.dead=1}
  else if(p.k==='fall'){p.vy+=.5;p.y+=p.vy;if(p.y>p.ty)p.dead=1}
  else{p.vy+=.6;p.x+=p.vx;p.y+=p.vy;if(p.y>g.gy&&p.vy>0&&(p.x<g.L||p.x>g.R)){p.dead=1;G.pile=Math.min(1,G.pile+0.004)}else if(p.y>g.h)p.dead=1}}
 parts=parts.filter(p=>!p.dead);if(parts.length)busy=true;
 if(walker>=0&&walker<1){walker+=dt/5000;busy=true;if(Math.floor(walker*60)%8===0&&Math.random()<.4)SFX.step();if(walker>=1)walker=-1}
 drawScene();if(busy&&CUR==='road')raf=requestAnimationFrame(loop)}
function kick(){if(!raf){lastT=0;raf=requestAnimationFrame(loop)}}
/* ---- dig input ---- */
let dp=null;
stage.addEventListener('pointerdown',e=>{if(st!=='dig'||e.target!==cv)return;dp={x:e.clientX,y:e.clientY,id:e.pointerId};digAt(e)});
stage.addEventListener('pointermove',e=>{if(!dp||dp.id!==e.pointerId)return;const d=Math.hypot(e.clientX-dp.x,e.clientY-dp.y);if(d>4){dp.x=e.clientX;dp.y=e.clientY;digAt(e,d)}});
const dend=e=>{if(dp&&dp.id===e.pointerId)dp=null};stage.addEventListener('pointerup',dend);stage.addEventListener('pointercancel',dend);
function digAt(e,d=6){if(st!=='dig')return;unlockAudio();const r=cv.getBoundingClientRect(),px=e.clientX-r.left;const g=G;if(px<g.L-30||px>g.R+30)return;
 const ci=(px-g.L)/(g.R-g.L)*N-.5;let any=false;for(let i=0;i<N;i++){const k=Math.abs(i-ci);if(k<2.6&&dig[i]<1){dig[i]=Math.min(1,dig[i]+0.022*Math.min(d,30)/6*(1-k/3));any=true}}
 if(any){const now=performance.now();if(now-lastSnd>90){lastSnd=now;SFX.dig()}for(let k=0;k<3;k++){const side=px<(g.L+g.R)/2?-1:1;parts.push({x:px,y:g.gy+dig[clamp(Math.round(ci),0,N-1)]*g.D,vx:side*rnd(3,8),vy:-rnd(7,12),s:rnd(3,6),c:['#6d4428','#8a5f3c','#4e301b'][k],k:'clod'})}}
 const avg=dig.reduce((a,b)=>a+b,0)/N;if(avg>0.97){dig.fill(1);doneDig()}kick()}
function autoDig(){let t=0;const iv=setInterval(()=>{if(st!=='dig'||CUR!=='road'){clearInterval(iv);return}const g=G;const px=g.L+((Math.sin(t)*0.5+0.5))*(g.R-g.L);t+=0.35;const r=cv.getBoundingClientRect();digAt({clientX:r.left+px,clientY:0},24)},60)}
function doneDig(){if(st!=='dig')return;st='layers';SFX.cheer();setHint();buildTray();say('Great digging! Romans called this trench the fossa. They dug down until they reached firm ground. Now fill it with layers, from the bottom up. Drag the layer that goes at the very bottom into the trench.')}
/* ---- tray ---- */
function swatch(id){const c=document.createElement('canvas');c.width=112;c.height=140;const x=c.getContext('2d');const g={L:0,R:112,gy:0,D:140,bot:140,cH:0};
 const map={statumen:()=>{x.fillStyle='#b9ad95';x.fillRect(0,0,112,140);TEX.statumen.slice(0,14).forEach((s,i)=>{x.fillStyle=SC[s.c];rr(x,(i%3)*38+2,Math.floor(i/3)*30+4,34,24,8);x.fill()})},
  rudus:()=>{x.fillStyle='#d2c9b4';x.fillRect(0,0,112,140);TEX.rudus.slice(0,120).forEach(s=>{x.fillStyle=RC[s.c];x.beginPath();x.arc(s.u*112,s.v*140,s.s*160,0,7);x.fill()})},
  nucleus:()=>{x.fillStyle='#ddd4c2';x.fillRect(0,0,112,140);TEX.nucleus.forEach(s=>{x.fillStyle=NC[s.c];x.fillRect(s.u*112,s.v*140,2,2)})},
  crusta:()=>{x.fillStyle='#bfb5a0';x.fillRect(0,0,112,140);[[4,4,50,40],[58,4,50,56],[4,48,46,46],[54,64,54,40],[4,98,60,38],[68,108,40,28]].forEach((r,i)=>{x.fillStyle=PC[i%3];rr(x,r[0],r[1],r[2],r[3],6);x.fill()})},
  curbs:()=>{x.fillStyle='#c9b48c';x.fillRect(0,0,112,140);let cg=x.createLinearGradient(30,0,82,0);cg.addColorStop(0,'#8a8170');cg.addColorStop(.5,'#cbc2ae');cg.addColorStop(1,'#7d7464');x.fillStyle=cg;rr(x,34,10,44,120,6);x.fill()}};
 map[id]();return c.toDataURL()}
let order=null;
function buildTray(){tray.innerHTML='';
 if(st==='dig'){tray.innerHTML='<div class="tray-msg"><span>Scrub back and forth in the dirt to dig!</span><button class="btn alt" id="rdAuto">Help me dig</button></div>';onTap($('#rdAuto'),()=>{SFX.tap();autoDig()});return}
 if(st==='layers'){if(!order){order=[0,1,2,3,4];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
  order.forEach(li=>{const L=LAYERS[li];const c=document.createElement('div');c.className='lc'+(li<placed+(fillAnim?1:0)||(li===4&&curbs>0)?' used':'');c.dataset.li=li;c.innerHTML='<span class="sw" style="background-image:url('+swatch(L.id)+')"></span><span><b>'+L.b+'</b><i>'+L.la+'</i></span>';tray.appendChild(c);dragCard(c)});return}
 if(st==='rain'){tray.innerHTML='<div class="tray-msg"><span>The road is built! But will it stay dry?</span><button class="btn" id="rdRain"><svg><use href="#i-cloud"/></svg>Make it rain</button></div>';onTap($('#rdRain'),()=>{SFX.rain();rainLoop();kick();$('#rdRain').disabled=true});return}
 if(st==='crown'){tray.innerHTML='<div class="tray-msg"><span>Drag the gold button <b>up</b> to make the middle higher.</span></div>';return}
 if(st==='done'){tray.innerHTML='<div class="tray-msg"><button class="chip" data-photo="assets/appia6.jpg" data-title="Paving stones of the Via Appia" data-words="These are real Roman paving stones on the Via Appia, near Rome. They have been there for more than two thousand years."><img src="assets/appia6.jpg" alt="">Via Appia stones</button><button class="chip" data-photo="assets/steps.jpg" data-title="Stepping stones in Pompeii" data-words="In the Roman town of Pompeii, big stepping stones let people cross the street without stepping in mud and water. Cart wheels rolled through the gaps."><img src="assets/steps.jpg" alt="">Pompeii stepping stones</button><button class="chip" data-photo="assets/groma.jpg" data-title="A groma" data-words="Before digging, Roman surveyors used a tool called a groma, with hanging weights, to line up their roads nice and straight. This one is a model in a museum."><img src="assets/groma.jpg" alt="">The groma</button><button class="btn alt" id="rdAgain"><svg><use href="#i-reset"/></svg>Build again</button></div>';bindPhotoChips(tray);onTap($('#rdAgain'),()=>{SFX.tap();order=null;loop.askedCrown=false;reset();kick()})}}
let rainT=0;function rainLoop(){st='rain';kick();clearInterval(rainT);rainT=setInterval(()=>{if(CUR!=='road'||st==='done'){clearInterval(rainT);return}SFX.rain()},2300)}
function dragCard(c){let gh=null,ox=0,oy=0,id=null;
 c.addEventListener('pointerdown',e=>{if(st!=='layers')return;if(fillAnim){placed++;fillAnim=null;afterPlace()}unlockAudio();id=e.pointerId;const r=c.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;gh=c.cloneNode(true);gh.classList.add('dragging');gh.style.width=r.width+'px';gh.style.height=r.height+'px';gh.style.left=r.left+'px';gh.style.top=r.top+'px';document.body.appendChild(gh);c.style.opacity=.3;SFX.tap();try{c.setPointerCapture(id)}catch(_){}} );
 c.addEventListener('pointermove',e=>{if(!gh||e.pointerId!==id)return;gh.style.left=(e.clientX-ox)+'px';gh.style.top=(e.clientY-oy)+'px'});
 const up=e=>{if(!gh||e.pointerId!==id)return;gh.remove();gh=null;c.style.opacity='';const r=cv.getBoundingClientRect();const inside=e.clientX>r.left+G.L-40&&e.clientX<r.left+G.R+40&&e.clientY>r.top+G.gy-80&&e.clientY<r.top+G.bot+20;
   if(e.type==='pointercancel')return;const li=+c.dataset.li;if(!inside){if(Math.hypot(e.movementX||0,0)<1)tapHint(li);return}tryPlace(li,c)};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
function tapHint(li){const L=LAYERS[li];speak(L.b+'. '+L.la+'. Drag it into the trench when it is its turn.',$('#helpBtn'))}
function tryPlace(li,c){const want=placed<4?placed:4;
 if(li===want&&li<4){c.classList.add('used');fillAnim={li,p:0,last:0};say(LAYERS[li].say);setHint();kick();return}
 if(li===4&&want===4&&!curbs){c.classList.add('used');curbs=0.01;say(LAYERS[4].say);kick();setTimeout(()=>{if(st==='layers'){st='rain';buildTray();setHint()}},2200);return}
 SFX.oops();c.classList.add('wiggle');setTimeout(()=>c.classList.remove('wiggle'),450);
 const msg=want===0?'Not yet! What goes at the very bottom? Something big and flat and strong.':want===4?'Almost done! What holds the paving stones in at the edges?':'Not yet! Which layer goes right on top of the '+LAYERS[want-1].b.toLowerCase()+'?';say(msg)}
function afterPlace(){SFX.chime();if(placed===4)say('The paving stones are in! Now hold them in place at the edges.');setHint()}
function setHint(){hint.textContent=st==='dig'?'Dig the trench! Scrub back and forth.':st==='layers'?(placed<4?'Drag layer '+(placed+1)+' of 4 into the trench':'Add the curbstones'):st==='rain'?'Rain test!':st==='crown'?'Raise the middle!':''}
/* ---- crown handle ---- */
function placeCrown(){const r=cv.getBoundingClientRect();crownBtn.style.left=((G.L+G.R)/2)+'px';crownBtn.style.top=(G.gy-G.cH*crown-50)+'px'}
let cp=null;crownBtn.addEventListener('pointerdown',e=>{cp={y:e.clientY,c:crown,id:e.pointerId};try{crownBtn.setPointerCapture(e.pointerId)}catch(_){}});
crownBtn.addEventListener('pointermove',e=>{if(!cp||cp.id!==e.pointerId)return;const nc=clamp(cp.c+(cp.y-e.clientY)/(G.cH*1.6),0,1);if(Math.floor(nc*8)!==Math.floor(crown*8))SFX.tok();crown=nc;placeCrown();kick()});
const cup=e=>{if(cp&&cp.id===e.pointerId){cp=null;if(crown>=0.6){crown=Math.max(crown,0.8);placeCrown();crownBtn.hidden=true;say('Look! Now the rain runs off the sides into the ditches.');kick()}}};crownBtn.addEventListener('pointerup',cup);crownBtn.addEventListener('pointercancel',cup);
function finish(){if(st==='done')return;st='done';clearInterval(rainT);SFX.fanfare();confetti(80);buildTray();setHint();walker=0;kick();
 setTimeout(()=>say('You built a Roman road! Big stones, rubble, fine gravel, and paving stones on top, with curbs, a high middle, and ditches for the rain. Real Roman roads were not all exactly alike, because builders used the stones they could find nearby, but the best roads were made in layers like this. Some are still here after two thousand years! Tap a layer to hear its name.'),900)}
cv.addEventListener('pointerup',e=>{if(st!=='done')return;const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;if(px<G.L||px>G.R)return;for(let li=0;li<4;li++){const L=LAYERS[li];if(py<=bandY(G,L.f[0])&&py>=bandY(G,L.f[1])-(li===3?G.cH:0)){SFX.tap();speak(L.la+'. '+L.b+'.',$('#helpBtn'));return}}});
registerView('road',{t:'Build the Road',ico:'i-layers',
 help:()=>st==='dig'?'Let\u2019s build a Roman road, the way the Romans did! This is a slice of ground, like a piece of cake, so we can see inside. First, dig a deep trench. Scrub your finger back and forth across the dirt.':st==='layers'?'Drag the layers into the trench in the right order, from the bottom up. Big flat stones, then rubble, then fine gravel, then paving stones, and curbstones at the edges.':st==='crown'?'Drag the gold button up to make the middle of the road higher, so the rain runs off.':st==='rain'?'Tap make it rain to test your road.':'You built a Roman road! Tap a layer to hear its name, or tap the pictures to see real Roman roads.',
 enter(){if(!st)reset();tbButton('i-reset','Start over',()=>{order=null;loop.askedCrown=false;reset();kick()});requestAnimationFrame(()=>{drawScene();if(st==='crown')placeCrown();kick()})},
 leave(){clearInterval(rainT)},
 fit(){drawScene();if(st==='crown')placeCrown()}});
})();
