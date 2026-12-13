'use strict';
(()=>{
const cv=$('#aqCv'),stage=$('#aqStage'),bar=$('#aqBar'),hint=$('#aqHint'),hl=$('#aqHandles');
const TP=[[0,.17],[.07,.23],[.14,.29],[.2,.40],[.27,.335],[.34,.45],[.42,.80],[.5,.87],[.58,.87],[.64,.72],[.72,.55],[.82,.56],[.93,.54],[1,.53]];
function T(u){for(let i=0;i<TP.length-1;i++){const [a,ya]=TP[i],[b,yb]=TP[i+1];if(u<=b){const t=(u-a)/(b-a);const s=(1-Math.cos(t*Math.PI))/2;return ya+(yb-ya)*s}}return TP[TP.length-1][1]}
const XS=[.07,.2,.34,.5,.66,.8,.93];const START=[.25,.215,.36,.30,.44,.40,.49];
let st,Y,tiers,flow,raf=0,W=0,H=0,spark=0,wrongs=new Set();
function reset(){st='spring';Y=START.slice();tiers=[0,0,0];flow=-1;wrongs.clear();buildBar();handles();spots();draw()}
function chY(u){for(let i=0;i<XS.length-1;i++){if(u<=XS[i+1]){const t=(u-XS[i])/(XS[i+1]-XS[i]);return Y[i]+(Y[i+1]-Y[i])*t}}return Y[Y.length-1]}
function segState(i){const d=Y[i+1]-Y[i];return d<0.004?'up':d>0.075?'steep':'ok'}
function allOk(){for(let i=0;i<XS.length-1;i++)if(segState(i)!=='ok')return false;return true}
function draw(){const s=sizeCanvas(cv),x=s.x,w=s.w,h=s.h;W=w;H=h;
 let sk=x.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#78b0da');sk.addColorStop(.6,'#dfe9e6');sk.addColorStop(1,'#efe4c8');x.fillStyle=sk;x.fillRect(0,0,w,h);
 x.fillStyle='rgba(255,255,255,.7)';[[.25,.1,1],[.6,.07,.8],[.82,.14,1.1]].forEach(([a,b,c])=>{x.beginPath();x.ellipse(a*w,b*h,60*c,16*c,0,0,7);x.ellipse(a*w+30*c,b*h-10*c,40*c,18*c,0,0,7);x.fill()});
 x.fillStyle='#b9c7a4';x.beginPath();x.moveTo(0,h);for(let i=0;i<=40;i++){const u=i/40;x.lineTo(u*w,(T(u)-.07-.03*Math.sin(u*9))*h)}x.lineTo(w,h);x.fill();
 /* arcade */const ar=arcade(x,w,h);
 /* terrain */let tg=x.createLinearGradient(0,.2*h,0,h);tg.addColorStop(0,'#7f9a55');tg.addColorStop(1,'#5f7a3c');x.fillStyle=tg;x.beginPath();x.moveTo(0,h);for(let i=0;i<=120;i++){const u=i/120;x.lineTo(u*w,T(u)*h)}x.lineTo(w,h);x.fill();
 x.strokeStyle='#4f6a32';x.lineWidth=3;x.beginPath();for(let i=0;i<=120;i++){const u=i/120;x[i?'lineTo':'moveTo'](u*w,T(u)*h)}x.stroke();
 /* bushes */for(let i=0;i<26;i++){const u=(i*0.0383+0.01)%1;if(u>.83)continue;const yy=T(u)*h;x.fillStyle=i%3?'#4d6b30':'#5d7d3a';x.beginPath();x.ellipse(u*w,yy-4,8+(i%4)*3,6+(i%3)*2,0,0,7);x.fill()}
 /* river */x.fillStyle='#4b93c4';x.beginPath();x.moveTo(.45*w,T(.45)*h+2);x.quadraticCurveTo(.54*w,.9*h,.62*w,T(.62)*h+2);x.lineTo(.6*w,T(.6)*h+6);x.quadraticCurveTo(.54*w,.885*h+6,.47*w,T(.47)*h+6);x.fill();
 x.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<4;k++)x.fillRect(.49*w+k*w*.025+(spark%40),.87*h+4,14,2);
 /* spring features */const sp=(u,dy=-0.006)=>[u*w,(T(u)+dy)*h];
 {const [a,b]=sp(.03);x.fillStyle='#8c8577';x.beginPath();x.ellipse(a-8,b,12,8,0,0,7);x.ellipse(a+8,b+2,10,7,0,0,7);x.fill()}
 {const [a,b]=sp(.07,.012);x.fillStyle='#6fc0ea';x.beginPath();x.ellipse(a,b,20,7,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.85)';for(let k=0;k<3;k++){x.beginPath();x.arc(a-8+k*8,b-3-((spark+k*7)%14)/2,2.2,0,7);x.fill()}}
 {const [a,b]=sp(.155,.004);x.fillStyle='#7a5a32';x.beginPath();x.ellipse(a,b,22,6,0,0,7);x.fill()}
 /* town */drawTown(x,w,h);
 /* channel */if(st!=='spring'){const segs=XS.length-1;for(let i=0;i<segs;i++){const ua=XS[i],ub=XS[i+1];const ss=segState(i);
   for(let k=0;k<20;k++){const u0=ua+(ub-ua)*k/20,u1=ua+(ub-ua)*(k+1)/20;const y0=chY(u0)*h,y1=chY(u1)*h;const under=chY((u0+u1)/2)>T((u0+u1)/2)+.004;
    x.lineCap='round';x.lineWidth=12;x.strokeStyle=under?'rgba(60,40,25,.55)':'#d9cdb3';x.setLineDash(under?[8,8]:[]);x.beginPath();x.moveTo(u0*w,y0);x.lineTo(u1*w,y1);x.stroke();
    if(!under){x.lineWidth=3;x.strokeStyle='#8f816a';x.beginPath();x.moveTo(u0*w,y0-6);x.lineTo(u1*w,y1-6);x.stroke()}}
   x.setLineDash([]);if(st==='slope'&&ss!=='ok'){x.lineWidth=20;x.strokeStyle=ss==='up'?'rgba(226,87,76,.55)':'rgba(242,153,74,.6)';x.beginPath();x.moveTo(ua*w,Y[i]*h);x.lineTo(ub*w,Y[i+1]*h);x.stroke();
    const mx=(ua+ub)/2*w,my=(Y[i]+Y[i+1])/2*h-26;x.fillStyle=ss==='up'?'#e2574c':'#f2994a';x.beginPath();x.arc(mx,my,15,0,7);x.fill();x.fillStyle='#fff';x.font='900 18px Nunito';x.textAlign='center';x.textBaseline='middle';x.fillText(ss==='up'?'\u2191':'!',mx,my+1)}}
  if(flow>=0){x.lineWidth=7;x.strokeStyle='#3fa3e0';x.lineCap='round';x.beginPath();const end=XS[0]+(XS[6]-XS[0])*Math.min(1,flow);let first=true;for(let u=XS[0];u<=end;u+=.004){x[first?'moveTo':'lineTo'](u*w,chY(u)*h-1);first=false}x.stroke();
   if(flow<1){const u=end;x.fillStyle='#fff';x.beginPath();x.arc(u*w,chY(u)*h-1,5,0,7);x.fill()}}}
 /* tunnel label */if(st!=='spring'){const u=.27;if(chY(u)>T(u)+.01){x.fillStyle='rgba(40,18,10,.75)';const lab='tunnel';x.font='800 13px Nunito';const tw=x.measureText(lab).width+14;x.fillRect(u*w-tw/2,(chY(u)+.035)*h-10,tw,20);x.fillStyle='#ffe2a0';x.textAlign='center';x.textBaseline='middle';x.fillText(lab,u*w,(chY(u)+.035)*h)}}
}
function arcade(x,w,h){/* region where channel is high above ground */let ua=null,ub=null;for(let u=.3;u<=.8;u+=.002){if(T(u)-chY(u)>.06){if(ua===null)ua=u;ub=u}}if(ua===null||st==='spring')return;
 const top=Math.min(chY(ua),chY(ub));let maxGap=0;for(let u=ua;u<=ub;u+=.005)maxGap=Math.max(maxGap,T(u)-chY(u));
 const xa=ua*w-6,xb=ub*w+6,ytop=top*h+6,y1=ytop+maxGap*h*.22,y2=y1+maxGap*h*.30,yb=h;
 const bands=[[y2,yb,6,'#d6c29a'],[y1,y2,11,'#dcc9a2'],[ytop,y1,30,'#e2d0aa']];
 if(st==='slope'){x.setLineDash([6,6]);x.strokeStyle='rgba(80,60,40,.35)';x.lineWidth=2;x.strokeRect(xa,ytop,xb-xa,yb-ytop);x.setLineDash([]);return}
 for(let k=0;k<3;k++){const p=tiers[k];if(p<=0)continue;const [yt,ybb,n,col]=bands[k];const bh=ybb-yt;x.save();x.beginPath();x.rect(xa-10,ybb-bh*p,xb-xa+20,bh*p+1);x.clip();
  const sw=(xb-xa)/n,pier=sw*(k===2?.28:.22);x.beginPath();x.rect(xa,yt,xb-xa,bh);for(let i=0;i<n;i++){const ox=xa+i*sw+pier/2,ow=sw-pier,r=ow/2;const oy=yt+Math.min(bh*.16,14)+r;const obot=k===0?ybb+10:ybb-Math.min(bh*.12,10);if(obot-oy<2)continue;x.moveTo(ox,obot);x.lineTo(ox,oy);x.arc(ox+r,oy,r,Math.PI,0,false);x.lineTo(ox+ow,obot);x.closePath()}
  x.fillStyle=col;x.fill('evenodd');x.strokeStyle='rgba(110,90,60,.55)';x.lineWidth=1.5;x.stroke();
  x.strokeStyle='rgba(120,100,70,.25)';x.lineWidth=1;for(let yy=yt+8;yy<ybb;yy+=9){x.beginPath();x.moveTo(xa,yy);x.lineTo(xb,yy);x.stroke()}
  x.restore()}}
function drawTown(x,w,h){const base=T(.9)*h;const B=[[.84,.05,.05,'#f1e6d0'],[.885,.04,.065,'#efe0c4'],[.95,.06,.045,'#f4ead8'],[.99,.04,.06,'#eadbc0']];
 B.forEach(([u,bw,bh,c])=>{const bx=u*w-bw*w/2,by=T(u)*h-bh*h;x.fillStyle=c;x.fillRect(bx,by,bw*w,bh*h+4);x.fillStyle='#b5523a';x.beginPath();x.moveTo(bx-4,by);x.lineTo(bx+bw*w/2,by-bh*h*.35);x.lineTo(bx+bw*w+4,by);x.fill();x.fillStyle='rgba(60,40,20,.35)';x.fillRect(bx+bw*w*.4,by+bh*h*.45,bw*w*.2,bh*h*.55)});
 const cu=.93,cx=cu*w,cy=Y[6]*h;x.fillStyle='#e8dcc2';x.fillRect(cx-16,cy-2,32,T(cu)*h-cy+4);x.fillStyle='#b5523a';x.beginPath();x.moveTo(cx-20,cy-2);x.lineTo(cx,cy-16);x.lineTo(cx+20,cy-2);x.fill();
 if(st==='done'){x.strokeStyle='#5fb6ea';x.lineWidth=3;for(let k=-1;k<=1;k+=2){x.beginPath();x.moveTo(cx+k*10,cy+10);x.quadraticCurveTo(cx+k*26,cy-6-((spark%10)),cx+k*34,T(cu+k*.02)*h);x.stroke()}}
 x.fillStyle='rgba(40,18,10,.75)';x.font='800 13px Nunito';const lab='town';const tw=x.measureText(lab).width+14;x.fillRect(cx-tw/2,T(cu)*h+8,tw,20);x.fillStyle='#ffe2a0';x.textAlign='center';x.textBaseline='middle';x.fillText(lab,cx,T(cu)*h+18)}
function handles(){hl.innerHTML='';if(st!=='slope')return;for(let i=1;i<XS.length-1;i++){const b=document.createElement('div');b.className='aq-h';b.dataset.i=i;hl.appendChild(b);let p=null;
 b.addEventListener('pointerdown',e=>{p={id:e.pointerId,y:e.clientY,v:Y[i]};try{b.setPointerCapture(e.pointerId)}catch(_){}unlockAudio()});
 b.addEventListener('pointermove',e=>{if(!p||p.id!==e.pointerId)return;const nv=clamp(p.v+(e.clientY-p.y)/H,.12,.86);if(Math.round(nv*60)!==Math.round(Y[i]*60))SFX.tok();Y[i]=nv;posHandles();draw()});
 const up=e=>{if(!p||p.id!==e.pointerId)return;p=null;checkSlope()};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}posHandles()}
function posHandles(){$$('.aq-h',hl).forEach(b=>{const i=+b.dataset.i;b.style.left=(XS[i]*W)+'px';b.style.top=(Y[i]*H)+'px';const bad=segState(i-1)!=='ok'||segState(i)!=='ok';b.classList.toggle('bad',bad)})}
function spots(){$$('.aq-spot',hl).forEach(s=>s.remove());if(st!=='spring')return;[[.03,'rocks'],[.07,'spring'],[.155,'mud']].forEach(([u,k])=>{const s=document.createElement('button');s.className='aq-spot';s.style.left=(u*W)+'px';s.style.top=((T(u)-.005)*H)+'px';hl.appendChild(s);onTap(s,()=>pickSpring(k,s))})}
function pickSpring(k,s){if(k==='spring'){SFX.splash();setTimeout(SFX.chime,250);st='slope';say('Yes! A clear, cool spring, bubbling out of the hill. Romans looked for clean springs high in the hills. Now the water must flow all the way to the town by itself, always going gently downhill. Drag the gold handles up and down. Red means uphill, and water cannot climb. Orange means too steep, and the rushing water would wear out the channel.');buildBar();handles();draw();return}
 SFX.oops();s.classList.add('wrong');wrongs.add(k);say(k==='rocks'?'Just dry rocks. No water here!':'That water is muddy and still. Romans wanted clean water for drinking. Try another spot!')}
function checkSlope(){draw();if(st!=='slope')return;if(allOk()){st='arches';SFX.cheer();handles();buildBar();draw();say('A perfect gentle slope! Roman builders checked their slope with a long wooden table called a chorobates. It had water in a groove on top, like a giant level. See the tunnel through the hill? Most of an aqueduct was underground or along the ground. But here a deep valley is in the way. Tap Build to stack the arches.')}
 else{const bad=[...Array(XS.length-1).keys()].map(segState);if(bad.includes('up'))hint.textContent='Red goes uphill. Water can\u2019t climb!';else hint.textContent='Orange is too steep. Make it gentler.'}}
function buildTier(){const k=tiers.findIndex(t=>t===0);if(k<0)return;const t0=performance.now();let lastHit=0;
 (function an(){const p=Math.min(1,(performance.now()-t0)/1400);tiers[k]=Math.max(.001,p);if(performance.now()-lastHit>140){lastHit=performance.now();SFX.hammer()}draw();if(p<1)requestAnimationFrame(an);else{SFX.clunk();if(k===2){st='flow';buildBar();say('Three rows of arches, just like the Pont du Gard in France! Now, let the water flow!')}else buildBar()}})()}
function startFlow(){if(flow>=0)return;SFX.water();const t0=performance.now();let lastS=0;
 (function an(){flow=(performance.now()-t0)/5000;spark++;if(performance.now()-lastS>1500){lastS=performance.now();SFX.water()}draw();if(flow<1)requestAnimationFrame(an);else{flow=1;st='done';SFX.splash();setTimeout(SFX.fanfare,300);confetti(80);buildBar();anim();
  say('The water made it to town! The real Pont du Gard is about 160 feet tall, as tall as a 15 story building. Its aqueduct wound about 31 miles from the spring to the town of N\u00eemes, but it dropped only about 56 feet the whole way. That is a very gentle slope! The water took a little more than a day to make the trip. Tap the pictures to see the real Pont du Gard.')}})()}
function anim(){if(CUR!=='aq'||st!=='done')return;spark++;draw();setTimeout(()=>requestAnimationFrame(anim),60)}
function buildBar(){const steps=['spring','slope','arches','flow'];const idx=st==='done'?4:steps.indexOf(st);
 const T2={spring:['Find the spring','Tap the place with clean water to start your aqueduct.'],slope:['Keep a gentle slope','Drag the gold handles. The channel must go gently downhill all the way to town.'],arches:['Build the arches','Tap Build three times to stack three rows of arches across the valley.'],flow:['Let the water flow!','Your aqueduct is ready.'],done:['Water for the town!','Like the Pont du Gard: 3 rows of arches, about 160 feet tall, carrying water about 31 miles.']}[st];
 let act='';if(st==='arches')act='<button class="btn" id="aqBuild">Build row '+(tiers.filter(t=>t>0).length+1)+'</button>';if(st==='flow')act='<button class="btn" id="aqFlow"><svg><use href="#i-drop"/></svg>Let it flow</button>';if(st==='done')act='<button class="btn alt" id="aqAgain"><svg><use href="#i-reset"/></svg>Again</button>';
 const chips=st==='done'||st==='flow'||st==='arches'?'<div class="bar-chips scrolly"><button class="chip" data-photo="assets/pdg1.jpg" data-title="The Pont du Gard" data-words="The real Pont du Gard in southern France, built about 2,000 years ago. The water ran in a covered channel along the very top."><img src="assets/pdg1.jpg" alt="">Pont du Gard</button><button class="chip" data-photo="assets/pdg2.jpg" data-title="Three rows of arches" data-words="Six big arches on the bottom, eleven in the middle, and many small arches on top. The bridge is made of big limestone blocks."><img src="assets/pdg2.jpg" alt="">Up close</button><button class="chip" data-photo="assets/pdg4.jpg" data-title="Over the Gardon River" data-words="The Pont du Gard crosses the Gardon River. The whole bridge drops only about one inch from one end to the other!"><img src="assets/pdg4.jpg" alt="">The river</button><button class="chip" data-photo="assets/segovia.jpg" data-title="The Aqueduct of Segovia" data-words="Another Roman aqueduct, in Segovia, Spain. Its granite blocks stay up without any mortar."><img src="assets/segovia.jpg" alt="">Segovia</button></div>':'';
 bar.innerHTML='<div class="steps">'+steps.map((s,i)=>'<i class="'+(i<idx?'done':i===idx?'on':'')+'"></i>').join('')+'</div><div class="bar-text"><h3>'+T2[0]+'</h3><p>'+T2[1]+'</p></div>'+chips+act;
 bindPhotoChips(bar);onTap($('#aqBuild'),()=>{SFX.tap();buildTier()});onTap($('#aqFlow'),()=>{startFlow()});onTap($('#aqAgain'),()=>{SFX.tap();reset()});
 hint.textContent=st==='spring'?'Where is the clean water?':st==='slope'?'Drag the gold handles':'';}
registerView('aq',{t:'The Aqueduct',ico:'i-aq',
 help:()=>st==='spring'?'A Roman town needs fresh water! Romans built aqueducts, long stone channels that carried water from springs in the hills to their towns, using nothing but gravity. First, find a good spring. Tap the place with clean water.':st==='slope'?'Drag the gold handles up and down so the channel goes gently downhill all the way to town. Red means uphill. Orange means too steep.':st==='arches'?'Tap Build to stack the arches across the valley.':st==='flow'?'Tap Let it flow!':'The water made it to town! Tap the pictures to see the real Pont du Gard, or go to Water to Town to see where the water went next.',
 enter(){if(!st)reset();tbButton('i-reset','Start over',reset);requestAnimationFrame(()=>{draw();handles();spots();if(st==='done')anim()})},
 fit(){draw();posHandles();spots()}});
})();
