'use strict';
/* The Long Night: hour by hour, Christmas Day 1776 to the morning at Trenton */
const NT_STEPS=[
 {time:'2 PM',day:'Dec 25',t:'Off to the river',sky:'day',show:'march0',snow:.05,sleet:0,wind:.25,wx:['cold'],say:'It is Christmas Day, 1776. Washington\'s soldiers march to the river at McConkey\'s Ferry. Each one carries food for three days. The secret password is: Victory or Death!',more:'Washington had about 2,400 soldiers with him.'},
 {time:'6 PM',day:'Dec 25',t:'The crossing begins',sky:'dusk',show:'boats',snow:.1,sleet:0,wind:.3,wx:['cold','wind'],say:'The sun goes down, and the boats begin to cross. It is very cold, and the river is full of floating ice.',more:'Henry Knox shouts directions with his big booming voice so everyone can hear.'},
 {time:'11 PM',day:'Dec 25',t:'The storm comes',sky:'night',show:'boats',snow:1,sleet:1,wind:1,wx:['snow','sleet','wind'],say:'Now a big storm blows in, called a nor\'easter. The wind howls. Snow falls, and then sleet. Sleet is rain that freezes into tiny balls of ice. It stings your face!',more:'The storm made everything slow and hard, but it also hid the army from the enemy.'},
 {time:'3 AM',day:'Dec 26',t:'The last cannon',sky:'night',show:'boats',snow:.8,sleet:.6,wind:.75,wx:['snow','sleet','wind'],say:'At 3 in the morning, the last cannon finally lands in New Jersey. They are three hours late! Washington could have turned back. But he decided to keep going.',more:'He knew they might reach Trenton in daylight and lose the surprise. He went anyway.'},
 {time:'4 AM',day:'Dec 26',t:'The long march',sky:'night',show:'march4',snow:.9,sleet:.5,wind:.8,wx:['snow','sleet','wind'],say:'Now the soldiers march nine miles through the snow and sleet to Trenton. Some have no shoes, so they wrap rags around their feet. Washington rides along beside them and tells them: Press on, boys! Press on!',more:'The army split into two groups, so it could reach Trenton from two sides at once.'},
 {time:'8 AM',day:'Dec 26',t:'Morning at Trenton',sky:'dawn',show:'town',snow:.4,sleet:0,wind:.35,wx:['snow','cold'],say:'At 8 in the morning, in the falling snow, the American army reaches Trenton from two sides at once. Surprise! Go to The Story to find out what happened next.',more:'The night was over. The army had done something very hard together.'}];
const NT={i:0,flakes:[]};const ntSvg=$('#ntSvg'),ntCan=$('#ntCan'),ntX=ntCan.getContext('2d');
function ntTree(x,y,h,seed){let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280};let p=`M${x} ${y}L${x} ${y-h}`;for(let k=0;k<6;k++){const yy=y-h*(.35+k*.1),d=(r()>.5?1:-1),l=h*(.25+r()*.25);p+=`M${x} ${yy}L${x+d*l} ${yy-l*.7}`;p+=`M${x+d*l*.5} ${yy-l*.35}L${x+d*l*.75} ${yy-l*.9}`}return `<path d="${p}" stroke="#1a2230" stroke-width="${Math.max(3,h/45)}" fill="none" stroke-linecap="round"/>`}
function ntSoldier(x,y,s,i){const b=i%2?2:0;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-8 0L-6 -44C-12 -46 -14 -58 -13 -70C-12 -82 -8 -88 0 -90C8 -88 12 -82 13 -70C14 -58 12 -46 6 -44L8 0Z" fill="#141a26"/><circle cy="-99" r="9" fill="#141a26"/><path d="M-16 -104L0 -113L16 -104L0 -100Z" fill="#141a26"/><path d="M10 -84L22 -150" stroke="#141a26" stroke-width="4"/></g>`}
function ntBoat(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160 -10Q-150 10 -120 14H120Q150 10 160 -10L140 -4H-140Z" fill="#0e1118"/>${[-100,-60,-20,20,60,100].map((p,i)=>`<g transform="translate(${p},-4)"><path d="M-7 0L-6 -34C-9 -36 -11 -44 -10 -52C-9 -60 -6 -64 0 -66C6 -64 9 -60 10 -52C11 -44 9 -36 6 -34L7 0Z" fill="#0e1118"/><circle cy="-72" r="7" fill="#0e1118"/></g>`).join('')}<path d="M-120 10L-150 50M110 10L140 52" stroke="#0e1118" stroke-width="5"/><circle cx="150" cy="-30" r="30" fill="url(#ntLamp)"/><rect x="146" y="-36" width="8" height="12" fill="#ffe7a0"/></g>`}
function ntBuild(){let trees='';[[-600,560,190],[-380,580,240],[-150,570,170],[60,600,260],[230,585,200],[1380,590,250],[1560,575,190],[1760,600,230],[2000,570,200],[2250,590,240]].forEach(([x,y,h],i)=>trees+=ntTree(x,y,h,i*7+3));
 let far='';for(let i=0;i<60;i++){const x=-2600+i*120,h=40+(i*37%50);far+=ntTree(x,430,h,i+11)}
 let floes='';for(let i=0;i<34;i++){const x=-2000+i*170+((i*53)%80),y=470+((i*37)%110),w=40+((i*31)%70);floes+=`<ellipse class="nt-floe" style="animation-delay:${-(i%7)}s" cx="${x}" cy="${y}" rx="${w}" ry="${w*.18}" fill="#c9d8e4" opacity=".85"/>`}
 let sol0='',sol4='';for(let i=0;i<14;i++){sol0+=ntSoldier(380+i*62,690+((i*13)%14),.95,i)}for(let i=0;i<16;i++){sol4+=ntSoldier(-200+i*70,700+((i*11)%12),1,i)}
 let town='';[[620,420,120,90],[760,400,90,110],[880,425,140,85],[1050,410,100,100],[1180,425,120,85]].forEach(([x,y,w,h])=>town+=`<path d="M${x} ${y+h}V${y}L${x+w/2} ${y-w*.4}L${x+w} ${y}V${y+h}Z" fill="#2a3446"/><rect x="${x+w*.3}" y="${y+h*.35}" width="${w*.16}" height="${h*.2}" fill="#ffd27a" opacity=".85"/>`);town+=`<path d="M985 520V330L1000 250L1015 330V520Z" fill="#2a3446"/>`;
 ntSvg.innerHTML=`<defs>
  <linearGradient id="ntDay" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#7b8796"/><stop offset=".45" stop-color="#b9c2cc"/></linearGradient>
  <linearGradient id="ntDusk" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#2c3557"/><stop offset=".3" stop-color="#7c5a78"/><stop offset=".45" stop-color="#e2956a"/></linearGradient>
  <linearGradient id="ntNight" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#05080f"/><stop offset=".45" stop-color="#18233a"/></linearGradient>
  <linearGradient id="ntDawn" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000"><stop offset="0" stop-color="#4c5a78"/><stop offset=".3" stop-color="#a99bb0"/><stop offset=".45" stop-color="#f0c9a0"/></linearGradient>
  <radialGradient id="ntLamp"><stop offset="0" stop-color="#ffe7a0"/><stop offset=".35" stop-color="#ffbe55" stop-opacity=".5"/><stop offset="1" stop-color="#ffbe55" stop-opacity="0"/></radialGradient>
  <linearGradient id="ntRiver" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5d6f82"/><stop offset="1" stop-color="#26384a"/></linearGradient></defs>
  ${['day','dusk','night','dawn'].map(k=>`<rect class="nt-sky" data-k="${k}" x="-3000" y="-3000" width="7600" height="3600" fill="url(#nt${k[0].toUpperCase()+k.slice(1)})"/>`).join('')}
  <path d="M-3000 440Q-1500 380 0 420T1600 410T4600 430V470H-3000Z" fill="#b8c3cd"/><g opacity=".7">${far}</g>
  <g class="nt-g" data-g="town">${town}</g>
  <rect x="-3000" y="455" width="7600" height="160" fill="url(#ntRiver)"/>${floes}
  <g class="nt-g" data-g="boats">${ntBoat(700,520,.9)}${ntBoat(1250,480,.55)}${ntBoat(300,470,.45)}</g>
  <path d="M-3000 590Q-1000 560 200 600T1600 590T4600 600V2000H-3000Z" fill="#dfe6ec"/>
  <path d="M-3000 640Q0 610 800 650T4600 640" stroke="#c4ced8" stroke-width="10" fill="none"/>
  ${trees}
  <g class="nt-g" data-g="march0">${sol0}</g><g class="nt-g" data-g="march4">${sol4}</g>
  <g class="nt-g" data-g="march4"><g transform="translate(1250,700)"><path d="M-70 0L-60 -60Q-20 -95 40 -80L70 -90L95 -70L70 -40L60 0H45L40 -45H-30L-45 0Z" fill="#141a26"/>${ntSoldier(0,-70,1.05,0)}</g></g>
  <rect class="nt-dark" x="-3000" y="-3000" width="7600" height="6000" fill="#02040a"/>`;
 $('#ntBar').innerHTML=NT_STEPS.map((s,i)=>`<button class="nt-btn" data-i="${i}"><small>${s.day}</small><b>${s.time}</b></button>`).join('');
 $$('#ntBar .nt-btn').forEach(b=>onTap(b,()=>ntShow(+b.dataset.i)));NT.built=true}
const NT_WX={cold:['i-snow','Freezing'],snow:['i-snow','Snow'],sleet:['i-sleet','Sleet'],wind:['i-wind','Wind']};
function ntShow(i,quiet){NT.i=i;const s=NT_STEPS[i];$$('.nt-sky').forEach(r=>r.classList.toggle('on',r.dataset.k===s.sky));$$('.nt-g').forEach(g=>g.classList.toggle('on',g.dataset.g===s.show));
 $('.nt-dark').style.opacity=s.sky==='night'?.25:0;$$('#ntBar .nt-btn').forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('past',k<i)});
 $('#ntCard').innerHTML=`${speakBtnHTML('mini-speak big')}<div><small class="nt-time">${s.day}, 1776 · ${s.time}</small><b>${s.t}</b><p>${s.more}</p><div class="nt-wx">${s.wx.map(w=>`<span><svg><use href="#${NT_WX[w][0]}"/></svg>${NT_WX[w][1]}</span>`).join('')}</div></div>${i<NT_STEPS.length-1?`<button class="nt-next" id="ntNext" aria-label="Next hour"><svg><use href="#i-right"/></svg></button>`:`<button class="nt-next" id="ntNext" aria-label="The story"><svg><use href="#i-book"/></svg></button>`}`;
 const sp=$('#ntCard .mini-speak');onTap(sp,()=>speak(s.say+' '+s.more,sp));onTap($('#ntNext'),()=>{if(i<NT_STEPS.length-1)ntShow(i+1);else{if(window.STORY)STORY.ST.i=5;go('story')}});
 SFX.tick();if(s.wind>.7)SFX.gust();if(s.sleet>.5)setTimeout(SFX.sleet,400);if(s.show.startsWith('march'))SFX.march(5);if(i===5)SFX.drumroll(1);
 if(!quiet)speak(s.say,sp)}
function ntSize(){const r=$('#ntStage').getBoundingClientRect();if(!r.width)return;const d=Math.min(2,devicePixelRatio||1);ntCan.width=r.width*d;ntCan.height=r.height*d;ntCan.style.width=r.width+'px';ntCan.style.height=r.height+'px';ntX.setTransform(d,0,0,d,0,0);NT.W=r.width;NT.H=r.height;
 if(!NT.flakes.length)NT.flakes=Array.from({length:220},()=>({x:rnd(0,r.width),y:rnd(0,r.height),z:rnd(.4,1.2),k:Math.random()}));fitSVG(ntSvg,150,1450)}
function ntLoop(ts){if(CUR!=='night'){NT.raf=null;return}const dt=Math.min(.05,((ts-(NT.last||ts))/1000)||0);NT.last=ts;const s=NT_STEPS[NT.i],c=ntX,{W,H}=NT;c.clearRect(0,0,W,H);
 if(!document.body.classList.contains('mopen')){NT.cur=NT.cur||{snow:0,sleet:0,wind:0};for(const k of ['snow','sleet','wind'])NT.cur[k]=lerp(NT.cur[k],s[k],Math.min(1,dt*1.5));
  const gust=NT.cur.wind*(220+Math.sin(ts/900)*90);
  for(const f of NT.flakes){const isS=f.k<NT.cur.sleet*.45;const on=isS||f.k<NT.cur.snow;if(!on)continue;f.x+=(gust*f.z*(isS?1.4:1))*dt;f.y+=(isS?520:90)*f.z*dt;if(f.y>H+10){f.y=-10;f.x=rnd(-200,W)}if(f.x>W+20)f.x=-20;
   if(isS){c.strokeStyle=`rgba(225,238,250,${.35+f.z*.3})`;c.lineWidth=1.4;c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x-gust*f.z*.03,f.y-14*f.z);c.stroke()}else{c.fillStyle=`rgba(255,255,255,${.45+f.z*.4})`;c.beginPath();c.arc(f.x,f.y,f.z*3,0,7);c.fill()}}}
 NT.raf=requestAnimationFrame(ntLoop)}
registerView('night',{t:'The Long Night',ico:'i-clock',help:'Follow the long, stormy night, hour by hour. Tap a time, or the arrow, to see what happened next.',enter(){if(!NT.built)ntBuild();requestAnimationFrame(()=>{ntSize();ntShow(NT.i,true);NT.last=0;if(!NT.raf)NT.raf=requestAnimationFrame(ntLoop)})},fit:ntSize});
window.NIGHT={NT,ntShow};
