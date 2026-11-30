'use strict';
/* Up the Rigging: climb the mainmast, set the sails, look through the spyglass, send flag messages */
const RG={y:2620,vy:0,target:null,sails:[false,false,false],sailK:[0,0,0],reached:{},mode:'climb',t:0,spyX:0,spyY:0,found:new Set(),hold:0,last:0};
const RW={deck:2700,top:1800,cross:1000,tg:470,cx:500};
const MILE=[{y:1830,id:'top',say:'You made it to the top platform! It is called the top. Sailors stood here to work on the sails. Keep climbing!'},
 {y:1030,id:'cross',say:'These are the crosstrees, very high up! Look how small the deck is. Hold on tight!'},
 {y:540,id:'look',say:'Way up high at the lookout! From here sailors could see ships very far away. Tap the spyglass button to look!'}];
const YARDS=[{y:1850,hw:380,bot:2560},{y:1050,hw:300,bot:1790},{y:520,hw:215,bot:990}];
const rc=$('#rigCanvas'),rx=rc.getContext('2d');let RWd=0,RHt=0,rdpr=1;
function rigSize(){const R=$('#rigStage').getBoundingClientRect();rdpr=Math.min(2,devicePixelRatio||1);RWd=R.width;RHt=R.height;rc.width=RWd*rdpr;rc.height=RHt*rdpr}
new ResizeObserver(()=>{if(CUR==='rig')rigSize()}).observe($('#rigStage'));
const gulls=Array.from({length:5},(_,i)=>({x:rnd(-300,1300),y:rnd(300,1600),v:rnd(30,70)*(i%2?1:-1),p:rnd(0,6)}));
const clouds=Array.from({length:9},()=>({x:rnd(-600,1600),y:rnd(0,2400),w:rnd(120,300)}));
function drawSail(i,k){const Y=YARDS[i],x=RW.cx;const h=(Y.bot-Y.y)*k;if(k<=0)return;const b=Y.hw*1.06;const bil=28*k+Math.sin(RG.t*3+i)*4*(k<1?3:1);
  const g=rx.createLinearGradient(x-b,0,x+b,0);g.addColorStop(0,'#d9cba3');g.addColorStop(.4,'#fbf3dd');g.addColorStop(1,'#cdbd93');rx.fillStyle=g;
  rx.beginPath();rx.moveTo(x-Y.hw,Y.y);rx.lineTo(x+Y.hw,Y.y);rx.quadraticCurveTo(x+b+bil*.4,Y.y+h*.5,x+b,Y.y+h);rx.quadraticCurveTo(x,Y.y+h-30*k,x-b,Y.y+h);rx.quadraticCurveTo(x-b-bil*.4,Y.y+h*.5,x-Y.hw,Y.y);rx.fill();
  rx.strokeStyle='rgba(150,130,90,.45)';rx.lineWidth=2;for(let s=-2;s<=2;s++){rx.beginPath();rx.moveTo(x+s*Y.hw/2.5,Y.y);rx.lineTo(x+s*b/2.5,Y.y+h-16*k);rx.stroke()}
  rx.strokeStyle='rgba(150,130,90,.35)';rx.setLineDash([4,10]);rx.beginPath();rx.moveTo(x-Y.hw,Y.y+40);rx.lineTo(x+Y.hw,Y.y+40);rx.stroke();rx.setLineDash([])}
function drawFurled(i){const Y=YARDS[i],x=RW.cx;rx.fillStyle='#efe3c3';rx.strokeStyle='#a8976b';rx.lineWidth=3;rx.beginPath();rx.roundRect(x-Y.hw+10,Y.y+2,Y.hw*2-20,26,13);rx.fill();rx.stroke();
  rx.strokeStyle='#6b5a3a';for(let s=-Y.hw+50;s<Y.hw-30;s+=70){rx.beginPath();rx.moveTo(x+s,Y.y+2);rx.lineTo(x+s,Y.y+28);rx.stroke()}
  if(RG.mode==='climb'&&Math.abs(RG.y-Y.y)<500){rx.strokeStyle=`rgba(255,211,77,${.5+.4*Math.sin(RG.t*5)})`;rx.lineWidth=6;rx.beginPath();rx.roundRect(x-Y.hw,Y.y-8,Y.hw*2,46,20);rx.stroke()}}
function shroudFan(top,tw,bot,bw){rx.strokeStyle='#1d1712';rx.lineWidth=4;for(let i=0;i<7;i++){const t=i/6;rx.beginPath();rx.moveTo(RW.cx-tw+2*tw*t,top);rx.lineTo(RW.cx-bw+2*bw*t,bot);rx.stroke()}
  rx.lineWidth=2;rx.strokeStyle='rgba(29,23,18,.8)';for(let y=top+30;y<bot-10;y+=38){const t=(y-top)/(bot-top);const w=tw+(bw-tw)*t;rx.beginPath();rx.moveTo(RW.cx-w,y);rx.lineTo(RW.cx+w,y);rx.stroke()}}
function drawSailor(x,y,climbing){rx.save();rx.translate(x,y);const s=2.2;rx.scale(s,s);const ph=climbing?Math.sin(RG.t*12):0;
  rx.fillStyle='#e9e1c9';rx.fillRect(-7,-2+ph*3,6,22);rx.fillRect(1,-2-ph*3,6,22);rx.fillStyle='#f3efe3';rx.beginPath();rx.roundRect(-9,-26,18,26,6);rx.fill();rx.strokeStyle='#2a5fa3';rx.lineWidth=2;rx.beginPath();rx.moveTo(-9,-14);rx.lineTo(9,-14);rx.moveTo(-9,-9);rx.lineTo(9,-9);rx.stroke();
  rx.strokeStyle='#f3efe3';rx.lineWidth=5;rx.lineCap='round';rx.beginPath();rx.moveTo(-7,-22);rx.lineTo(-13,-38-ph*5);rx.moveTo(7,-22);rx.lineTo(13,-38+ph*5);rx.stroke();
  rx.fillStyle='#efc39a';rx.beginPath();rx.arc(0,-33,7.5,0,7);rx.fill();rx.beginPath();rx.arc(-13,-39-ph*5,3,0,7);rx.arc(13,-39+ph*5,3,0,7);rx.fill();rx.fillStyle='#1d2633';rx.beginPath();rx.ellipse(0,-39,8,4,0,Math.PI,0);rx.fill();rx.restore()}
function rigFrame(dt){RG.t+=dt;const W=RWd,H=RHt;if(!W)return;rx.setTransform(rdpr,0,0,rdpr,0,0);
  // movement
  if(RG.hold){RG.y=clamp(RG.y-RG.hold*420*dt,RW.tg+70,2620)}
  const climbing=RG.hold!==0||Math.abs(RG.y-RG.last)>.5;RG.last=RG.y;
  MILE.forEach(m=>{if(RG.y<=m.y&&!RG.reached[m.id]){RG.reached[m.id]=true;SFX.chime();speak(m.say,$('#helpBtn'));if(m.id==='look'){$('#rMode [data-m=spy]').classList.add('glow');confetti(40)}}});
  if(climbing&&Math.floor(RG.t*4)!==Math.floor((RG.t-dt)*4))SFX.creak&&Math.random()<.25&&SFX.wood();
  const hk=clamp((2620-RG.y)/2100,0,1);
  // world -> screen: scale so mast area is ~ 1.2 screen widths
  const sc=Math.min(W/1000,H/1150);const camY=clamp(RG.y-H*.55/sc,0,2950-H/sc);
  // sky
  const g=rx.createLinearGradient(0,0,0,H);const top=hk;g.addColorStop(0,`rgb(${70-30*top|0},${130-40*top|0},${200-20*top|0})`);g.addColorStop(1,'#cfe5f2');rx.fillStyle=g;rx.fillRect(0,0,W,H);
  rx.save();rx.translate(W/2,0);rx.scale(sc,sc);rx.translate(-RW.cx,-camY);
  // distant sea + horizon
  rx.fillStyle='#2f6f93';rx.fillRect(-2000,2760,5000,400);rx.fillStyle='#4f8fb3';rx.fillRect(-2000,2756,5000,8);
  const sp=RG.sails.filter(Boolean).length;
  rx.strokeStyle='rgba(255,255,255,.5)';rx.lineWidth=3;for(let i=0;i<30;i++){const wx=((i*173-RG.t*(30+sp*60))%3000+3000)%3000-1000;rx.beginPath();rx.moveTo(wx,2790+(i%5)*30);rx.quadraticCurveTo(wx+20,2782+(i%5)*30,wx+40,2790+(i%5)*30);rx.stroke()}
  clouds.forEach(c=>{const cx=((c.x-RG.t*(8+sp*10))%2400+2400)%2400-700;rx.fillStyle='rgba(255,255,255,.75)';rx.beginPath();rx.ellipse(cx,c.y,c.w,c.w*.22,0,0,7);rx.ellipse(cx+c.w*.3,c.y-c.w*.12,c.w*.45,c.w*.2,0,0,7);rx.fill()});
  // sway the whole ship a little more the higher you are
  const sway=(Math.sin(RG.t*.9)*.6+Math.sin(RG.t*1.7)*.25)*Math.PI/180*(1+sp*.3);rx.translate(RW.cx,RW.deck);rx.rotate(sway);rx.translate(-RW.cx,-RW.deck);
  // hull and deck
  rx.fillStyle='#141414';rx.beginPath();rx.moveTo(-900,RW.deck-40);rx.lineTo(1900,RW.deck-40);rx.lineTo(1900,2950);rx.lineTo(-900,2950);rx.fill();rx.fillStyle='#d6a243';rx.fillRect(-900,RW.deck+40,2800,70);rx.fillStyle='#120c08';for(let x=-860;x<1900;x+=150)rx.fillRect(x,RW.deck+55,40,40);
  rx.fillStyle='#8a5d33';rx.fillRect(-900,RW.deck-60,2800,24);rx.fillStyle='#c08a52';rx.fillRect(-900,RW.deck-60,2800,6);
  for(const p of [[200,'s'],[760,'o'],[860,'s']]){rx.save();rx.translate(p[0],RW.deck-60);rx.fillStyle=p[1]==='o'?'#1f2f57':'#f3efe3';rx.fillRect(-14,-62,28,40);rx.fillStyle='#e9e1c9';rx.fillRect(-12,-24,10,24);rx.fillRect(2,-24,10,24);rx.fillStyle='#efc39a';rx.beginPath();rx.arc(0,-72,11,0,7);rx.fill();rx.restore()}
  // mast pieces
  const mw=(a,b,w,c)=>{rx.fillStyle=c;rx.fillRect(RW.cx-w,a,w*2,b-a);rx.fillStyle='rgba(255,255,255,.18)';rx.fillRect(RW.cx-w,a,w*.5,b-a)};
  mw(RW.top-30,RW.deck-40,26,'#9a6b3c');mw(RW.cross-30,RW.top+40,18,'#8d6034');mw(RW.tg-60,RW.cross+40,11,'#80552d');rx.fillStyle='#6d4826';rx.fillRect(RW.cx-4,RW.tg-150,8,100);
  // flag at the very top
  rx.save();rx.translate(RW.cx,RW.tg-150);const fw=Math.sin(RG.t*6)*6;rx.fillStyle='#c8102e';rx.beginPath();rx.moveTo(0,0);rx.quadraticCurveTo(-60,fw,-130,8+fw);rx.lineTo(0,24);rx.fill();rx.restore();
  shroudFan(RW.top+10,110,RW.deck-56,300);shroudFan(RW.cross+8,60,RW.top,120);shroudFan(RW.tg+10,24,RW.cross,70);
  // platforms
  rx.fillStyle='#2d1f12';rx.beginPath();rx.roundRect(RW.cx-150,RW.top-6,300,24,6);rx.fill();rx.fillRect(RW.cx-90,RW.cross-4,180,14);
  // sails and yards
  YARDS.forEach((Y,i)=>{const tgt=RG.sails[i]?1:0;RG.sailK[i]+=(tgt-RG.sailK[i])*Math.min(1,dt*2.5);if(RG.sailK[i]>.02)drawSail(i,RG.sailK[i]);rx.fillStyle='#3a2716';rx.beginPath();rx.roundRect(RW.cx-Y.hw-14,Y.y-7,Y.hw*2+28,14,7);rx.fill();if(RG.sailK[i]<.5)drawFurled(i)});
  drawSailor(RW.cx,RG.y,climbing);
  rx.restore();
  // gulls (screen-ish)
  gulls.forEach(gl=>{gl.x+=gl.v*dt;if(gl.x>1400)gl.x=-300;if(gl.x<-400)gl.x=1300;const gy=(gl.y-camY)*sc;if(gy<-40||gy>H+40)return;const gx=W/2+(gl.x-500)*sc*.7;const f=Math.sin(RG.t*6+gl.p)*8;rx.strokeStyle='#333';rx.lineWidth=3;rx.beginPath();rx.moveTo(gx-18,gy-f);rx.quadraticCurveTo(gx-8,gy-8,gx,gy);rx.quadraticCurveTo(gx+8,gy-8,gx+18,gy-f);rx.stroke()});
  $('#hmFill').style.height=(hk*100)+'%';$('#hMeter .hm-kid').style.bottom=`calc(${hk*100}% - 18px)`;
  RG.cam={sc,camY,W,H}}
// tap a furled / set sail
function rigTap(cx,cy){if(RG.mode!=='climb'||!RG.cam)return;const {sc,camY,W}=RG.cam;const wx=(cx-W/2)/sc+RW.cx,wy=cy/sc+camY;
  for(let i=0;i<YARDS.length;i++){const Y=YARDS[i];const bot=RG.sails[i]?Y.bot:Y.y+40;if(wx>RW.cx-Y.hw-20&&wx<RW.cx+Y.hw+20&&wy>Y.y-30&&wy<bot){RG.sails[i]=!RG.sails[i];SFX.flap();SFX.whoosh();
    const n=RG.sails.filter(Boolean).length;if(RG.sails[i])speak(n===3?'All the sails are set! Feel the wind. The ship is flying along!':['Let fall the sail!','Another sail set!'][n-1],$('#helpBtn'));else speak('Sail rolled up. That is called furling.',$('#helpBtn'));if(n===3&&RG.sails[i]){SFX.wind(2.4,.4);confetti(40)}return true}}return false}
// drag to climb
(function(){const st=$('#rigStage');let y0=null,Y0=0,moved=false,x0=0;
  st.addEventListener('pointerdown',e=>{if(RG.mode!=='climb'||e.target.closest('button'))return;y0=e.clientY;x0=e.clientX;Y0=RG.y;moved=false});
  st.addEventListener('pointermove',e=>{if(y0===null||!RG.cam)return;const dy=e.clientY-y0;if(Math.abs(dy)>10)moved=true;if(moved)RG.y=clamp(Y0+dy/RG.cam.sc*1.4,RW.tg+70,2620)});
  const up=e=>{if(y0!==null&&!moved){const R=st.getBoundingClientRect();rigTap(e.clientX-R.left,e.clientY-R.top)}y0=null};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',()=>{y0=null})})();
function holdBtn(el,d){const on=e=>{e.preventDefault();unlockAudio();RG.hold=d},off=()=>{RG.hold=0};el.addEventListener('pointerdown',on);el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('pointerleave',off)}
holdBtn($('#climbUp'),1);holdBtn($('#climbDown'),-1);
addEventListener('keydown',e=>{if(CUR!=='rig')return;if(e.key==='ArrowUp')RG.hold=1;if(e.key==='ArrowDown')RG.hold=-1});addEventListener('keyup',()=>{RG.hold=0});
/* ---------- spyglass ---------- */
const SPY=[{id:'friend',x:420,say:'A British warship, a friend! See the white flag with the red cross?'},{id:'french',x:1150,say:'A French warship! Its flag is blue, white and red. Tell the captain!'},{id:'merchant',x:1820,say:'A merchant ship, carrying things to sell, like tea and cloth.'},{id:'island',x:2380,say:'Land ho! An island with a lighthouse.'},{id:'whale',x:2820,say:'Thar she blows! A whale! See it spout water?'}];
const PANO=3200;
function spyShip(x,y,s,flag,sails='#f4ecd6',hull='#1a1a1a'){rx.save();rx.translate(x,y);rx.scale(s,s);rx.rotate(Math.sin(RG.t*1.3+x)*.03);
  rx.fillStyle=hull;rx.beginPath();rx.moveTo(-120,0);rx.lineTo(120,0);rx.lineTo(95,40);rx.lineTo(-100,40);rx.fill();if(hull==='#1a1a1a'){rx.fillStyle='#d6a243';rx.fillRect(-112,10,222,10);rx.fillStyle='#111';for(let i=-100;i<100;i+=24)rx.fillRect(i,11,10,8)}
  rx.strokeStyle='#3a2a1a';rx.lineWidth=5;[-60,0,60].forEach(m=>{rx.beginPath();rx.moveTo(m,0);rx.lineTo(m,-170);rx.stroke()});rx.fillStyle=sails;
  [-60,0,60].forEach(m=>{[[-150,-110],[-104,-60],[-54,-8]].forEach(([a,b],k)=>{const w=26+k*6;rx.beginPath();rx.moveTo(m-w,a);rx.lineTo(m+w,a);rx.quadraticCurveTo(m+w+8,(a+b)/2,m+w+3,b);rx.lineTo(m-w-3,b);rx.quadraticCurveTo(m-w+4,(a+b)/2,m-w,a);rx.fill()})});
  rx.beginPath();rx.moveTo(120,0);rx.lineTo(190,-30);rx.lineTo(60,-130);rx.closePath();rx.fill();
  const f=Math.sin(RG.t*5)*4;rx.save();rx.translate(-112,-12);rx.strokeStyle='#3a2a1a';rx.lineWidth=3;rx.beginPath();rx.moveTo(0,0);rx.lineTo(-10,-50);rx.stroke();rx.translate(-10,-50);
  if(flag==='uk'){rx.fillStyle='#fff';rx.fillRect(-56,f*.2,56,34);rx.fillStyle='#c8102e';rx.fillRect(-56,13+f*.2,56,8);rx.fillRect(-32,f*.2,8,34);rx.fillStyle='#012169';rx.fillRect(-56,f*.2,24,15)}
  else if(flag==='fr'){[['#002395',-56],['#fff',-37],['#ed2939',-18]].forEach(([c,xx])=>{rx.fillStyle=c;rx.fillRect(xx,f*.2,19,34)})}
  else if(flag==='mer'){rx.fillStyle='#c0392b';rx.fillRect(-48,f*.2,48,30)}rx.restore();rx.restore()}
function spyFrame(dt){RG.t+=dt;const W=RWd,H=RHt;if(!W)return;rx.setTransform(rdpr,0,0,rdpr,0,0);
  const R=Math.min(W,H)*.44,cx=W/2,cy=H*.5;const hz=cy+RG.spyY;const ox=RG.spyX;
  rx.fillStyle='#000';rx.fillRect(0,0,W,H);rx.save();rx.beginPath();rx.arc(cx,cy,R,0,7);rx.clip();
  const g=rx.createLinearGradient(0,hz-400,0,hz);g.addColorStop(0,'#6fa6d4');g.addColorStop(1,'#dbe9f0');rx.fillStyle=g;rx.fillRect(0,0,W,hz);const s=rx.createLinearGradient(0,hz,0,H);s.addColorStop(0,'#3b84ad');s.addColorStop(1,'#123f5c');rx.fillStyle=s;rx.fillRect(0,hz,W,H);
  rx.strokeStyle='rgba(255,255,255,.4)';rx.lineWidth=2;for(let i=0;i<40;i++){const wx=((i*137-ox-RG.t*20)%W+W)%W;const wy=hz+20+(i*53)%(H);rx.beginPath();rx.moveTo(wx,wy);rx.quadraticCurveTo(wx+12,wy-5,wx+24,wy);rx.stroke()}
  const place=x=>{let sx=((x-ox)%PANO+PANO)%PANO;if(sx>PANO/2)sx-=PANO;return cx+sx};
  RG.spyPos={};
  SPY.forEach(o=>{const sx=place(o.x);RG.spyPos[o.id]=[sx,hz];if(sx<-300||sx>W+300)return;
    if(o.id==='friend')spyShip(sx,hz-8,.85,'uk');else if(o.id==='french')spyShip(sx,hz-6,.8,'fr');else if(o.id==='merchant')spyShip(sx,hz-4,.6,'mer','#e9d2a8','#6b4423');
    else if(o.id==='island'){rx.fillStyle='#4f7a3a';rx.beginPath();rx.moveTo(sx-200,hz+2);rx.quadraticCurveTo(sx-60,hz-90,sx+40,hz-60);rx.quadraticCurveTo(sx+120,hz-40,sx+200,hz+2);rx.fill();rx.fillStyle='#e8dcc0';rx.fillRect(sx-14,hz-150,28,90);rx.fillStyle='#c0392b';rx.fillRect(sx-14,hz-130,28,14);rx.fillRect(sx-14,hz-100,28,14);rx.fillStyle='#ffe08a';rx.fillRect(sx-12,hz-168,24,18);rx.fillStyle='#333';rx.beginPath();rx.moveTo(sx-18,hz-168);rx.lineTo(sx,hz-186);rx.lineTo(sx+18,hz-168);rx.fill();rx.fillStyle=`rgba(255,230,120,${.4+.3*Math.sin(RG.t*3)})`;rx.beginPath();rx.moveTo(sx,hz-160);rx.lineTo(sx+260,hz-200);rx.lineTo(sx+260,hz-120);rx.fill()}
    else{rx.fillStyle='#2c3e50';rx.beginPath();rx.ellipse(sx,hz+6,90,22,0,Math.PI,0);rx.fill();rx.beginPath();rx.moveTo(sx+80,hz);rx.lineTo(sx+130,hz-30);rx.lineTo(sx+120,hz+4);rx.fill();const sp=(Math.sin(RG.t*2)+1)/2;rx.strokeStyle='rgba(255,255,255,.85)';rx.lineWidth=5;for(let k=-2;k<=2;k++){rx.beginPath();rx.moveTo(sx-40,hz-18);rx.quadraticCurveTo(sx-40+k*12,hz-60-sp*50,sx-40+k*28,hz-40-sp*30);rx.stroke()}}
    if(RG.found.has(o.id)){rx.strokeStyle='#7ed29a';rx.lineWidth=6;rx.beginPath();rx.arc(sx,hz-60,120,0,7);rx.stroke()}});
  // crosshair + lens shine
  rx.strokeStyle='rgba(0,0,0,.35)';rx.lineWidth=2;rx.beginPath();rx.moveTo(cx-R,cy);rx.lineTo(cx-20,cy);rx.moveTo(cx+20,cy);rx.lineTo(cx+R,cy);rx.moveTo(cx,cy-R);rx.lineTo(cx,cy-20);rx.moveTo(cx,cy+20);rx.lineTo(cx,cy+R);rx.stroke();
  const lg=rx.createRadialGradient(cx,cy,R*.6,cx,cy,R);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.55)');rx.fillStyle=lg;rx.fillRect(cx-R,cy-R,R*2,R*2);rx.restore();
  rx.lineWidth=R*.09;const bg=rx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);bg.addColorStop(0,'#f7d76a');bg.addColorStop(.5,'#a8790e');bg.addColorStop(1,'#f0c850');rx.strokeStyle=bg;rx.beginPath();rx.arc(cx,cy,R+R*.045,0,7);rx.stroke();
  // little arrows hint
  rx.fillStyle='rgba(255,255,255,.5)';[[-1],[1]].forEach(([d])=>{const ax=cx+d*(R+R*.25);rx.beginPath();rx.moveTo(ax+d*20,cy);rx.lineTo(ax-d*6,cy-22);rx.lineTo(ax-d*6,cy+22);rx.fill()})}
function spyFoundUI(){$('#spyFound').innerHTML=SPY.map(o=>`<i class="${RG.found.has(o.id)?'on':''}"></i>`).join('')}
(function(){const st=$('#rigStage');let p0=null,moved=false;
  st.addEventListener('pointerdown',e=>{if(RG.mode!=='spy')return;p0={x:e.clientX,y:e.clientY,sx:RG.spyX,sy:RG.spyY};moved=false});
  st.addEventListener('pointermove',e=>{if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(Math.hypot(dx,dy)>10)moved=true;if(moved){RG.spyX=p0.sx-dx*1.3;RG.spyY=clamp(p0.sy+dy*.4,-80,80)}});
  st.addEventListener('pointerup',e=>{if(RG.mode==='spy'&&p0&&!moved){const R=st.getBoundingClientRect();spyTap(e.clientX-R.left,e.clientY-R.top)}p0=null});st.addEventListener('pointercancel',()=>{p0=null})})();
function spyTap(x,y){if(!RG.spyPos)return;const cx=RWd/2,cy=RHt/2,R=Math.min(RWd,RHt)*.44;if(Math.hypot(x-cx,y-cy)>R){SFX.tap();return}
  for(const o of SPY){const [sx,hz]=RG.spyPos[o.id];if(Math.abs(x-sx)<130&&y>hz-200&&y<hz+60){if(!RG.found.has(o.id)){RG.found.add(o.id);SFX.chime();spyFoundUI();if(RG.found.size===SPY.length){setTimeout(()=>{confetti(80);SFX.huzzah()},800);speak(o.say+' You found everything! Great lookout!',$('#helpBtn'));return}}else SFX.tap();speak(o.say,$('#helpBtn'));return}}
  SFX.waves();speak('Just sea. Keep looking!',null)}
/* ---------- signal flags (international code) ---------- */
function flagSVG(L){const b=(c)=>`<rect width="60" height="40" fill="${c}"/>`;const Y='#f5c400',B='#1f4fa3',R='#d8202a',K='#111',Wt='#fff';let s='';
  switch(L){case'A':s=`<path d="M0 0H30V40H0Z" fill="${Wt}"/><path d="M30 0H60L48 20L60 40H30Z" fill="${B}"/>`;break;case'B':s=`<path d="M0 0H60L48 20L60 40H0Z" fill="${R}"/>`;break;
   case'C':s=`${b(B)}<rect y="8" width="60" height="24" fill="${Wt}"/><rect y="16" width="60" height="8" fill="${R}"/>`;break;case'D':s=`${b(Y)}<rect y="10" width="60" height="20" fill="${B}"/>`;break;
   case'E':s=`${b(B)}<rect y="20" width="60" height="20" fill="${R}"/>`;break;case'F':s=`${b(Wt)}<path d="M30 3L57 20L30 37L3 20Z" fill="${R}"/>`;break;
   case'G':s=`${b(Y)}${[10,30,50].map(x=>`<rect x="${x}" width="10" height="40" fill="${B}"/>`).join('')}`;break;case'H':s=`${b(Wt)}<rect x="30" width="30" height="40" fill="${R}"/>`;break;
   case'I':s=`${b(Y)}<circle cx="30" cy="20" r="11" fill="${K}"/>`;break;case'J':s=`${b(B)}<rect y="13" width="60" height="14" fill="${Wt}"/>`;break;case'K':s=`${b(Y)}<rect x="30" width="30" height="40" fill="${B}"/>`;break;
   case'L':s=`${b(Y)}<rect x="30" width="30" height="20" fill="${K}"/><rect y="20" width="30" height="20" fill="${K}"/>`;break;case'M':s=`${b(B)}<path d="M0 0L60 40M60 0L0 40" stroke="${Wt}" stroke-width="9"/>`;break;
   case'N':s=`${b(Wt)}${[0,1,2,3].map(r=>[0,1,2,3].map(c=>(r+c)%2?'':`<rect x="${c*15}" y="${r*10}" width="15" height="10" fill="${B}"/>`).join('')).join('')}`;break;
   case'O':s=`<path d="M0 0H60V40Z" fill="${R}"/><path d="M0 0V40H60Z" fill="${Y}"/>`;break;case'P':s=`${b(B)}<rect x="18" y="12" width="24" height="16" fill="${Wt}"/>`;break;case'Q':s=b(Y);break;
   case'R':s=`${b(R)}<rect x="25" width="10" height="40" fill="${Y}"/><rect y="15" width="60" height="10" fill="${Y}"/>`;break;case'S':s=`${b(Wt)}<rect x="18" y="12" width="24" height="16" fill="${B}"/>`;break;
   case'T':s=`<rect width="20" height="40" fill="${R}"/><rect x="20" width="20" height="40" fill="${Wt}"/><rect x="40" width="20" height="40" fill="${B}"/>`;break;
   case'U':s=`${b(Wt)}<rect width="30" height="20" fill="${R}"/><rect x="30" y="20" width="30" height="20" fill="${R}"/>`;break;case'V':s=`${b(Wt)}<path d="M0 0L60 40M60 0L0 40" stroke="${R}" stroke-width="9"/>`;break;
   case'W':s=`${b(B)}<rect x="8" y="7" width="44" height="26" fill="${Wt}"/><rect x="20" y="14" width="20" height="12" fill="${R}"/>`;break;case'X':s=`${b(Wt)}<rect x="25" width="10" height="40" fill="${B}"/><rect y="15" width="60" height="10" fill="${B}"/>`;break;
   case'Y':s=`${b(Y)}${[-40,-20,0,20,40,60].map(o=>`<path d="M${o} 40L${o+40} 0" stroke="${R}" stroke-width="7"/>`).join('')}`;break;
   case'Z':s=`<path d="M0 0H60L30 20Z" fill="${Y}"/><path d="M60 0V40L30 20Z" fill="${B}"/><path d="M0 40H60L30 20Z" fill="${R}"/><path d="M0 0V40L30 20Z" fill="${K}"/>`;break}
  return `<svg viewBox="0 0 60 40" class="sflag"><defs><clipPath id="fc${L}"><rect width="60" height="40"/></clipPath></defs><g clip-path="url(#fc${L})">${s}</g><rect width="60" height="40" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/></svg>`}
const FL={word:[]};const WORDS={IAN:'Ian',HI:'Hi',MOM:'Mom',DAD:'Dad',SHIP:'Ship',YES:'Yes',NO:'No'};
$('#flagKeys').innerHTML='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>`<button class="fkey" data-l="${L}">${flagSVG(L)}<b>${L}</b></button>`).join('');
$('#flagQuick').innerHTML=`<button class="fq" data-w="IAN"><svg viewBox="0 0 20 60" class="kid"><use href="#i-kid"/></svg>IAN</button><button class="fq" data-w="HI">HI</button><button class="fq" data-w="MOM">MOM</button><button class="fq" data-w="DAD">DAD</button><button class="fq clear" id="fClear" aria-label="Clear"><svg><use href="#i-reset"/></svg></button><button class="fq say" id="fSay" aria-label="Read the flags"><svg><use href="#i-speak"/></svg></button>`;
function flagUI(){$('#hoistLine').innerHTML=FL.word.map((L,i)=>`<div class="hflag" style="--i:${i}">${flagSVG(L)}</div>`).join('');$('#flagWord').innerHTML=FL.word.map(L=>`<span>${L}</span>`).join('')||'<em>?</em>'}
function addFlag(L,quiet){if(FL.word.length>=5)FL.word.shift();FL.word.push(L);flagUI();SFX.flutter();if(!quiet)speak(L,null)}
$$('.fkey').forEach(b=>onTap(b,()=>addFlag(b.dataset.l)));
function sayFlags(){if(!FL.word.length){speak('Tap the flags to make a message. Each flag is a letter!',$('#fSay'));return}const w=FL.word.join('');speak(FL.word.join(', ')+'. '+(WORDS[w]?`That spells ${WORDS[w]}!`:'That is your flag message!'),$('#fSay'));const h=$('#hoist');h.classList.remove('raise');void h.offsetWidth;h.classList.add('raise')}
onTap($('#fSay'),sayFlags);onTap($('#fClear'),()=>{FL.word=[];flagUI();SFX.whoosh()});
$$('.fq[data-w]').forEach(b=>onTap(b,()=>{FL.word=[];flagUI();b.dataset.w.split('').forEach((L,i)=>setTimeout(()=>addFlag(L,true),i*350));setTimeout(sayFlags,b.dataset.w.length*350+200)}));
flagUI();
/* ---------- mode + loop ---------- */
let rRaf=0,rLast=0;function rLoop(t){const dt=Math.min(.05,(t-rLast)/1000||0);rLast=t;if(RG.mode==='climb')rigFrame(dt);else if(RG.mode==='spy')spyFrame(dt);rRaf=requestAnimationFrame(rLoop)}
function rSetMode(m){RG.mode=m;$('#v-rig').dataset.m=m;$$('#rMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));if(m==='spy'){$('#rMode [data-m=spy]').classList.remove('glow');spyFoundUI()}
  stopSpeak();setTimeout(()=>speak(m==='climb'?'Drag up to climb the mast, or hold the up arrow. Tap a rolled up sail to let it fall!':m==='spy'?'Look through the spyglass! Drag to look around. Tap anything you spot. Can you find five things?':'Sailors talked to other ships with flags. Each flag is a letter. Tap the flags to spell a word, then tap the speaker.',$('#helpBtn')),200)}
$$('#rMode button').forEach(b=>onTap(b,()=>{SFX.tap();rSetMode(b.dataset.m)}));
registerView('rig',{t:'Up the Rigging',ico:'i-mast',help:()=>RG.mode==='climb'?'Drag up to climb the mast, or hold the up arrow. Tap a rolled up sail to let it fall!':RG.mode==='spy'?'Drag to look around. Tap ships and other things you spot.':'Tap the flags to spell a word. Tap the speaker to read your message.',
  enter(){rigSize();rSetMode(RG.mode);rLast=performance.now();cancelAnimationFrame(rRaf);rRaf=requestAnimationFrame(rLoop);VIEWS.rig.heard=true},leave(){cancelAnimationFrame(rRaf);RG.hold=0}});
window.RIG={RG,rSetMode,rigTap,spyTap,addFlag,FL,SPY,YARDS};
