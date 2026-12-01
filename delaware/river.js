'use strict';
/* Cross the River: steer a Durham boat through drifting ice on a stormy night */
const RV_TRIPS=[
 {k:'soldiers',ico:'i-soldier',name:'Soldiers',spd:1,time:'11 PM',start:'First, the soldiers! Drag your finger to steer the boat across the icy river to the lantern on the other side.',done:'Soldiers across! About 2,400 soldiers crossed that night, boat after boat. They were cold and wet, but they kept going.'},
 {k:'horses',ico:'i-horse',name:'Horses',spd:.85,time:'1 AM',start:'Now the horses. They are scared of the rocking boat, so steer gently!',done:'Horses across! The horses were frightened by the cracking ice, but the soldiers calmed them and led them safely to shore.'},
 {k:'cannon',ico:'i-cannon',name:'Cannons',spd:.7,time:'3 AM',start:'Last, the heavy cannons! The boat is slower now. Watch out for the ice!',done:'Cannons across! Henry Knox brought all 18 cannons over the river. The last one landed about 3 o\'clock in the morning, three hours late.'}];
const RV={trip:0,run:false,floes:[],flakes:[],wake:[],bumps:0,t:0};
const rvCan=$('#rvCan'),rvX=rvCan.getContext('2d');
function rvSize(){const r=$('#rvStage').getBoundingClientRect();if(!r.width)return false;const d=Math.min(2,devicePixelRatio||1);rvCan.width=r.width*d;rvCan.height=r.height*d;rvCan.style.width=r.width+'px';rvCan.style.height=r.height+'px';rvX.setTransform(d,0,0,d,0,0);
 const W=r.width,H=r.height,old=RV.W;RV.W=W;RV.H=H;RV.u=Math.min(W,H)/800;RV.bl=Math.max(64,W*.13);RV.br=Math.max(64,W*.13);RV.L=clamp(Math.min(W,H)*.15,62,124);
 RV.A={x:RV.bl-RV.L*.15,y:H*.42};RV.B={x:W-RV.br+RV.L*.15,y:H*.6};
 if(!old||Math.abs(old-W)>4){rvTrees();if(RV.floes.length)rvFloes()}return true}
function rvTrees(){const {W,H,bl,br}=RV;RV.trees=[];for(let side=0;side<2;side++){const n=Math.ceil(H/46);for(let i=0;i<n;i++){const x=side?W-br*rnd(.15,.55):bl*rnd(.12,.55);RV.trees.push({x,y:i*46+rnd(-14,14),r:rnd(12,22)*Math.max(.7,RV.u)})}}
 RV.fires=[{x:RV.bl*.55,y:H*.2},{x:RV.bl*.5,y:H*.72}];RV.camp=Array.from({length:22},()=>({x:rnd(RV.bl*.15,RV.bl*.8),y:rnd(H*.1,H*.9)}))}
function rvFloe(y){const {bl,br,W,u}=RV;const r=rnd(22,56)*Math.max(.65,u);const n=Math.floor(rnd(7,11));const pts=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+rnd(-.2,.2);return [Math.cos(a),Math.sin(a),rnd(.7,1.08)]});
 return {x:rnd(bl+r*.6,W-br-r*.6),y:y??rnd(0,RV.H),r,pts,sp:rnd(.7,1.35),rot:rnd(0,6.28),vr:rnd(-.25,.25),vx:0,vy:0,shade:rnd(.85,1)}}
function rvFloes(){const area=(RV.W-RV.bl-RV.br)*RV.H;const n=clamp(Math.round(area/24000),10,34);RV.floes=[];let tries=0;
 while(RV.floes.length<n&&tries++<600){const f=rvFloe();if(Math.hypot(f.x-RV.A.x,f.y-RV.A.y)<f.r+RV.L*1.1||Math.hypot(f.x-RV.B.x,f.y-RV.B.y)<f.r+RV.L*1.1)continue;if(RV.floes.some(g=>Math.hypot(g.x-f.x,g.y-f.y)<g.r+f.r+6))continue;RV.floes.push(f)}}
function rvBoatReset(){RV.boat={x:RV.A.x+RV.L*.4,y:RV.A.y,a:0,vx:0,vy:0,shake:0,oar:0};RV.target=null;RV.wake=[]}
function rvMsg(html){const m=$('#rvMsg');m.innerHTML=html;m.classList.toggle('show',!!html)}
function rvHud(){$('#rvHud').innerHTML=`<div class="rv-cargo">${RV_TRIPS.map((t,i)=>`<span class="${i<RV.trip?'done':i===RV.trip?'now':''}"><svg><use href="#${t.ico}"/></svg>${i<RV.trip?'<em><svg><use href="#i-check"/></svg></em>':''}</span>`).join('')}</div><div class="rv-clock"><svg><use href="#i-clock"/></svg>${(RV_TRIPS[Math.min(RV.trip,2)]||{}).time}</div>`}
function rvIntro(){RV.run=false;RV.trip=0;rvBoatReset();rvHud();
 rvMsg(`<div class="rv-card">${speakBtnHTML('mini-speak big')}<div><b>Cross the icy river!</b><p>Drag your finger to steer. Bring the soldiers, horses and cannons to the lantern.</p></div><button class="rv-go" id="rvGo"><svg><use href="#i-play"/></svg></button></div>`);
 const sp=$('#rvMsg .mini-speak');const say='It is a dark, stormy night. Help the soldiers cross the Delaware River in a Durham boat. Drag your finger where you want the boat to go. Try not to bump the ice!';onTap(sp,()=>speak(say,sp));onTap($('#rvGo'),()=>rvStart());}
function rvStart(){const T=RV_TRIPS[RV.trip];rvMsg('');rvBoatReset();RV.run=true;rvHud();SFX.oars();speak(T.start,$('#helpBtn'));if(T.k==='horses')setTimeout(SFX.neigh,600)}
function rvArrive(){RV.run=false;const T=RV_TRIPS[RV.trip];SFX.land();RV.trip++;rvHud();
 if(RV.trip<RV_TRIPS.length){SFX.cheer();rvMsg(`<div class="rv-card">${speakBtnHTML('mini-speak big')}<div><b>${T.name} across!</b><p>${T.done}</p></div><button class="rv-go" id="rvGo" aria-label="Next trip"><svg><use href="#i-right"/></svg></button></div>`);
  const sp=$('#rvMsg .mini-speak');onTap(sp,()=>speak(T.done,sp));speak(T.done,sp);onTap($('#rvGo'),()=>rvStart())}
 else{SFX.huzzah();confetti(80);const say=T.done+' Hooray! The whole army is across the Delaware! But the hardest part is still ahead: a nine mile march through the snow to Trenton.';
  rvMsg(`<div class="rv-card end">${speakBtnHTML('mini-speak big')}<div><b>The army is across!</b><p>Now they march 9 miles through the snow to Trenton.</p></div><button class="rv-go alt" id="rvAgain" aria-label="Play again"><svg><use href="#i-reset"/></svg></button><button class="rv-go" id="rvNext" aria-label="The story"><svg><use href="#i-book"/></svg></button></div>`);
  const sp=$('#rvMsg .mini-speak');onTap(sp,()=>speak(say,sp));speak(say,sp);onTap($('#rvAgain'),()=>{SFX.tap();rvIntro()});onTap($('#rvNext'),()=>{SFX.tap();if(window.STORY)STORY.ST.i=4;go('story')})}}
// steering
(function(){const st=$('#rvStage');let id=null;const pos=e=>{const r=st.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
 st.addEventListener('pointerdown',e=>{if(e.target.closest('.rv-card,.rv-hud'))return;id=e.pointerId;RV.target=pos(e);unlockAudio()});
 st.addEventListener('pointermove',e=>{if(e.pointerId===id)RV.target=pos(e)});
 const up=e=>{if(e.pointerId===id){id=null;RV.target=null}};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)})();
function rvStep(dt){const {W,H,bl,br,L,u}=RV;const cur=34*u;RV.t+=dt;
 for(const f of RV.floes){f.vx*=.96;f.vy*=.96;f.x+=f.vx*dt;f.y+=(cur*f.sp+f.vy)*dt;f.rot+=f.vr*dt;f.x=clamp(f.x,bl+f.r*.4,W-br-f.r*.4);
  for(const P of [RV.A,RV.B]){const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy),m=f.r+L*.7;if(d<m){const k=(m-d)*Math.min(1,dt*6);f.x+=(P===RV.A?1:-1)*k;f.y+=(dy>=0?1:-1)*k*.5}}
  if(f.y-f.r>H+10){Object.assign(f,rvFloe(-f.r-rnd(10,120)))}}
 // floes push each other a little
 for(let i=0;i<RV.floes.length;i++)for(let j=i+1;j<RV.floes.length;j++){const a=RV.floes[i],b=RV.floes[j];const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),m=a.r+b.r;if(d<m&&d>0){const p=(m-d)/2/d;a.x-=dx*p;a.y-=dy*p;b.x+=dx*p;b.y+=dy*p}}
 const B=RV.boat;if(!B)return;const T=RV_TRIPS[Math.min(RV.trip,2)];
 if(RV.run){const vmax=(44+W*.085)*T.spd;let dvx=0,dvy=0;
  if(RV.target){const dx=RV.target.x-B.x,dy=RV.target.y-B.y,d=Math.hypot(dx,dy);if(d>8){const s=Math.min(1,d/(L*1.2));dvx=dx/d*vmax*s;dvy=dy/d*vmax*s}}
  B.vx=lerp(B.vx,dvx,Math.min(1,dt*2.2));B.vy=lerp(B.vy,dvy,Math.min(1,dt*2.2))}else{B.vx*=.92;B.vy*=.92}
 const inRiver=B.x>bl&&B.x<W-br;B.x+=B.vx*dt;B.y+=(B.vy+(inRiver&&RV.run?cur*.45:0))*dt;
 B.x=clamp(B.x,bl-L*.2,W-br+L*.35);B.y=clamp(B.y,L*.4,H-L*.4);
 const sp=Math.hypot(B.vx,B.vy);if(sp>12){const ta=Math.atan2(B.vy,B.vx);let da=ta-B.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;B.a+=da*Math.min(1,dt*4)}
 B.oar+=dt*(2+sp/40);B.shake=Math.max(0,B.shake-dt*3);
 // collisions: three circles along the hull
 const ca=Math.cos(B.a),sa=Math.sin(B.a),br2=L*.17;
 for(const k of [-.32,0,.32]){const cx=B.x+ca*L*k,cy=B.y+sa*L*k;for(const f of RV.floes){const dx=cx-f.x,dy=cy-f.y,d=Math.hypot(dx,dy),m=f.r*.92+br2;if(d<m&&d>0){const nx=dx/d,ny=dy/d,p=m-d;B.x+=nx*p*.55;B.y+=ny*p*.55;f.x-=nx*p*.45;f.y-=ny*p*.45;
   const vn=B.vx*nx+B.vy*ny;if(vn<0){B.vx-=1.5*vn*nx;B.vy-=1.5*vn*ny;f.vx-=vn*nx*.5;f.vy-=vn*ny*.5;if(-vn>25&&RV.t-(RV.lastBump||0)>.5){RV.lastBump=RV.t;RV.bumps++;B.shake=1;SFX.bump()}}}}}
 if(sp>15&&Math.random()<dt*30)RV.wake.push({x:B.x-ca*L*.48,y:B.y-sa*L*.48,t:0});RV.wake.forEach(w=>{w.t+=dt;w.y+=cur*dt});RV.wake=RV.wake.filter(w=>w.t<1.6);
 if(RV.run&&Math.hypot(B.x-RV.B.x,B.y-RV.B.y)<L*.75)rvArrive()}
function rvDraw(){const c=rvX,{W,H,bl,br,L,u}=RV;const t=RV.t;
 // river
 const g=c.createLinearGradient(bl,0,W-br,0);g.addColorStop(0,'#0e2234');g.addColorStop(.5,'#163451');g.addColorStop(1,'#0e2234');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.strokeStyle='rgba(160,200,230,.10)';c.lineWidth=2;for(let i=0;i<26;i++){const x=bl+((i*97)%(W-bl-br)),y=((t*34*u*1.3+i*173)%(H+120))-60;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+8,y+30,x,y+60);c.stroke()}
 // banks
 const bank=(x0,x1,edge,dir)=>{c.fillStyle='#c9d3dc';c.beginPath();c.moveTo(x0,0);for(let y=0;y<=H;y+=20)c.lineTo(edge+Math.sin(y*.05+dir)*6+Math.sin(y*.013)*10*dir,y);c.lineTo(x0,H);c.closePath();c.fill();
  c.strokeStyle='rgba(60,80,100,.5)';c.lineWidth=4;c.beginPath();for(let y=0;y<=H;y+=20)c.lineTo(edge+Math.sin(y*.05+dir)*6+Math.sin(y*.013)*10*dir,y);c.stroke()};
 bank(0,0,bl,1);bank(W,W,W-br,-1);
 c.fillStyle='rgba(120,135,150,.35)';for(const p of RV.camp||[]){c.beginPath();c.arc(p.x,p.y,4*Math.max(.8,u),0,7);c.fill()}
 for(const tr of RV.trees||[]){c.fillStyle='rgba(40,50,58,.75)';c.beginPath();c.arc(tr.x,tr.y,tr.r,0,7);c.fill();c.strokeStyle='rgba(30,36,40,.6)';c.lineWidth=2;for(let k=0;k<5;k++){const a=k*1.26;c.beginPath();c.moveTo(tr.x,tr.y);c.lineTo(tr.x+Math.cos(a)*tr.r*1.35,tr.y+Math.sin(a)*tr.r*1.35);c.stroke()}}
 for(const f of RV.fires||[]){const fl=.8+Math.sin(t*9+f.y)*.1+Math.random()*.08;const rg=c.createRadialGradient(f.x,f.y,2,f.x,f.y,46*fl*Math.max(.8,u));rg.addColorStop(0,'rgba(255,200,90,.95)');rg.addColorStop(.25,'rgba(255,120,30,.6)');rg.addColorStop(1,'rgba(255,100,20,0)');c.fillStyle=rg;c.beginPath();c.arc(f.x,f.y,50*Math.max(.8,u),0,7);c.fill()}
 // landings
 for(const [P,lab] of [[RV.A,'PA'],[RV.B,'NJ']]){c.fillStyle='#5b4330';const dx=P===RV.A?-1:1;c.fillRect(P.x+(dx<0?-L*.5:0),P.y-L*.16,L*.5,L*.32);
  const glow=P===RV.B&&RV.run;const lr=(glow?70+Math.sin(t*4)*10:46)*Math.max(.8,u);const rg=c.createRadialGradient(P.x+dx*L*.35,P.y-L*.3,2,P.x+dx*L*.35,P.y-L*.3,lr);rg.addColorStop(0,'rgba(255,225,140,1)');rg.addColorStop(.3,'rgba(255,190,80,.45)');rg.addColorStop(1,'rgba(255,190,80,0)');c.fillStyle=rg;c.beginPath();c.arc(P.x+dx*L*.35,P.y-L*.3,lr,0,7);c.fill();
  c.fillStyle='#ffe9a8';c.fillRect(P.x+dx*L*.35-5,P.y-L*.3-7,10,14);
  c.fillStyle='rgba(20,30,45,.75)';c.font=`900 ${Math.round(15*Math.max(.85,u))}px Nunito,system-ui`;c.textAlign='center';c.fillText(P===RV.A?'Pennsylvania':'New Jersey',P===RV.A?bl*.5:W-br*.5,P.y+L*.55)}
 // wake
 for(const w of RV.wake){c.fillStyle=`rgba(220,235,245,${.35*(1-w.t/1.6)})`;c.beginPath();c.arc(w.x,w.y,3+w.t*6,0,7);c.fill()}
 // ice
 for(const f of RV.floes){c.save();c.translate(f.x,f.y);c.rotate(f.rot);c.beginPath();f.pts.forEach(([x,y,k],i)=>{const X=x*f.r*k,Y=y*f.r*k;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();
  c.fillStyle='rgba(8,18,30,.45)';c.save();c.translate(3,5);c.fill();c.restore();
  const ig=c.createLinearGradient(-f.r,-f.r,f.r,f.r);ig.addColorStop(0,`rgba(${235*f.shade|0},${245*f.shade|0},252,1)`);ig.addColorStop(1,`rgba(${150*f.shade|0},${180*f.shade|0},${200*f.shade|0},1)`);c.fillStyle=ig;c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.stroke();
  c.strokeStyle='rgba(120,150,175,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(-f.r*.4,-f.r*.1);c.lineTo(f.r*.1,f.r*.15);c.lineTo(f.r*.35,-f.r*.3);c.stroke();c.restore()}
 // boat
 const B=RV.boat;if(B){const T=RV_TRIPS[Math.min(RV.trip,2)];c.save();c.translate(B.x+(B.shake?rnd(-3,3)*B.shake:0),B.y);c.rotate(B.a);const l=L/2,w=L*.13;
  c.fillStyle='rgba(5,10,18,.45)';c.beginPath();c.ellipse(4,6,l,w*1.1,0,0,7);c.fill();
  // oars
  c.strokeStyle='#c9a46a';c.lineWidth=Math.max(2,L*.025);for(const s of [-1,1])for(const k of [-.25,.05,.35]){const sw=Math.sin(B.oar*3+k*4)*.5;c.beginPath();c.moveTo(l*k,s*w*.8);c.lineTo(l*k-Math.sin(sw)*w*2.2,s*(w*.8+w*2.4*Math.cos(sw)));c.stroke()}
  const hull=new Path2D(`M${-l} 0Q${-l*.55} ${-w*1.15} 0 ${-w*1.1}Q${l*.55} ${-w*1.15} ${l} 0Q${l*.55} ${w*1.15} 0 ${w*1.1}Q${-l*.55} ${w*1.15} ${-l} 0Z`);
  c.fillStyle='#2a1c12';c.fill(hull);c.strokeStyle='#8a6440';c.lineWidth=Math.max(2,L*.03);c.stroke(hull);
  c.fillStyle='#5a3e26';c.beginPath();c.ellipse(0,0,l*.82,w*.72,0,0,7);c.fill();
  c.strokeStyle='rgba(30,20,10,.8)';c.lineWidth=2;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(k*l*.22,-w*.7);c.lineTo(k*l*.22,w*.7);c.stroke()}
  // cargo
  if(T.k==='soldiers'||T.k==='horses'||T.k==='cannon'){const R=w*.36;
   if(T.k==='cannon'){c.fillStyle='#1b1b1e';c.fillRect(-l*.45,-w*.18,l*.75,w*.36);c.fillStyle='#4b3424';c.fillRect(-l*.1,-w*.6,w*.4,w*1.2);c.fillRect(-l*.5,-w*.5,w*.35,w);}
   if(T.k==='horses'){for(const k of [-.25,.25]){c.fillStyle='#6b4a2b';c.beginPath();c.ellipse(l*k,0,l*.2,w*.42,0,0,7);c.fill();c.beginPath();c.ellipse(l*k+l*.2,0,l*.07,w*.2,0,0,7);c.fill()}}
   const ppl=T.k==='soldiers'?[[-.6,-.4],[-.6,.4],[-.3,-.4],[-.3,.4],[0,-.4],[0,.4],[.3,-.4],[.3,.4],[.6,0]]:[[-.6,0],[.6,0],[0,-.5],[0,.5]];
   for(const [px,py] of ppl){c.fillStyle='#1a2233';c.beginPath();c.arc(l*px,w*py,R*1.15,0,7);c.fill();c.fillStyle='#0d0f14';c.beginPath();c.moveTo(l*px-R*1.1,w*py-R*.7);c.lineTo(l*px+R*1.2,w*py);c.lineTo(l*px-R*1.1,w*py+R*.7);c.closePath();c.fill()}}
  // Washington standing at the bow with lantern
  c.fillStyle='#1d2a44';c.beginPath();c.arc(l*.78,0,w*.42,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.moveTo(l*.7,-w*.4);c.lineTo(l*.95,0);c.lineTo(l*.7,w*.4);c.closePath();c.fill();
  c.restore();
  const lx=B.x-Math.cos(B.a)*L*.42,ly=B.y-Math.sin(B.a)*L*.42;const rg=c.createRadialGradient(lx,ly,1,lx,ly,L*.55);rg.addColorStop(0,'rgba(255,220,130,.95)');rg.addColorStop(.25,'rgba(255,190,90,.35)');rg.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=rg;c.beginPath();c.arc(lx,ly,L*.55,0,7);c.fill()}
 // darkness with a light around the boat
 const bx=B?B.x:W/2,by=B?B.y:H/2;const dg=c.createRadialGradient(bx,by,L*.8,bx,by,Math.max(W,H)*.75);dg.addColorStop(0,'rgba(4,8,20,0)');dg.addColorStop(1,'rgba(4,8,20,.5)');c.fillStyle=dg;c.fillRect(0,0,W,H);
 // snow blowing
 const wind=60*u+Math.sin(t*.4)*30*u;for(const s of RV.flakes){s.x+=(wind*s.z)*RV.dt;s.y+=(70*s.z*u)*RV.dt;if(s.x>W+5)s.x=-5;if(s.y>H+5){s.y=-5;s.x=rnd(-40,W)}c.fillStyle=`rgba(255,255,255,${.35+s.z*.45})`;c.beginPath();c.arc(s.x,s.y,s.z*2.6,0,7);c.fill()}}
function rvLoop(ts){if(CUR!=='river'){RV.raf=null;return}const dt=Math.min(.05,((ts-(RV.last||ts))/1000)||0);RV.last=ts;RV.dt=dt;if(!document.body.classList.contains('mopen'))rvStep(dt);rvDraw();RV.raf=requestAnimationFrame(rvLoop)}
function rvEnter(){requestAnimationFrame(()=>{if(!rvSize())return;if(!RV.floes.length)rvFloes();if(!RV.flakes.length)RV.flakes=Array.from({length:120},()=>({x:rnd(0,RV.W),y:rnd(0,RV.H),z:rnd(.4,1.2)}));if(!RV.boat)rvIntro();RV.last=0;if(!RV.raf)RV.raf=requestAnimationFrame(rvLoop);RV.wind=setInterval(()=>{if(CUR==='river'&&Math.random()<.5)SFX.gust()},6000)})}
registerView('river',{t:'Cross the River',ico:'i-boat',help:'Drag your finger to steer the boat across the icy Delaware River. Bring the soldiers, the horses, and the cannons to the lantern on the New Jersey side.',enter:rvEnter,leave(){clearInterval(RV.wind)},fit(){const B=RV.boat;const ox=RV.W,oy=RV.H;if(rvSize()&&B&&ox){B.x*=RV.W/ox;B.y*=RV.H/oy;RV.flakes.forEach(s=>{s.x*=RV.W/ox;s.y*=RV.H/oy})}}});
window.RIVER={RV,rvStart,rvArrive,rvIntro};
