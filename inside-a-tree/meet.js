'use strict';
/* MEET THE TREE: a peel-apart trunk */
const MEET=(()=>{
 const L=[
  {k:'bark',name:'Outer bark',kid:"The tree's coat",rx:330,top:610,col:'#5b4331',
   say:"The bark is the tree's coat. It keeps out bugs and sickness, keeps water in, and helps protect the tree from cold and fire. As the tree grows wider, old bark cracks and stretches.",bw:'Outer bark is made of old, dead cells, a bit like your fingernails.'},
  {k:'inner',name:'Inner bark',kid:'The food slide',rx:282,top:530,col:'#b98454',
   say:"Under the coat is the inner bark. It carries sugar, the food made by the leaves, down to the trunk and roots, so every part of the tree gets to eat.",bw:'<b>Big word:</b> phloem (say FLOW-em)'},
  {k:'cambium',name:'Cambium',kid:'The growing layer',rx:264,top:462,col:'#a7c449',
   say:"This layer is thinner than a sheet of paper, but it is where the tree grows wider! Every year it makes new wood on its inside and new inner bark on its outside. The new wood it makes each year is a new ring.",bw:'<b>Big word:</b> cambium (say KAM-bee-um)'},
  {k:'sap',name:'Sapwood',kid:'The water straws',rx:252,top:385,col:'#ead39c',
   say:"This young, pale wood is full of tiny tubes, like drinking straws. They carry water from the roots all the way up to the leaves.",bw:'<b>Big word:</b> xylem (say ZY-lem)'},
  {k:'heart',name:'Heartwood',kid:'The strong backbone',rx:160,top:255,col:'#8a4f2b',
   say:"The old wood in the middle doesn't carry water anymore. It is hard and strong, like a backbone, and holds the whole tree up tall. In many trees it is darker. The tiny dot in the very center is the pith, where the trunk began as a little sprout.",bw:'Heartwood was sapwood once. It is old wood that keeps the tree standing.'}];
 const CX=500,BASE=880,K=.3;let tops=L.map(()=>L[4].top),peeled=0,sel=-1,mode='draw',raf=0,dots=[],anim=null;
 const svg=$('#mtSvg');
 const defs='<defs>'+
  '<pattern id="pBark" patternUnits="userSpaceOnUse" width="330" height="248"><image href="assets/bark.jpg" width="330" height="248" preserveAspectRatio="xMidYMid slice"/></pattern>'+
  '<pattern id="pInner" patternUnits="userSpaceOnUse" width="14" height="60"><rect width="14" height="60" fill="#c08c5a"/><path d="M3 0v60M9 0v60" stroke="#9b6a3f" stroke-width="1.6" opacity=".55"/><path d="M6 10v20M12 34v18" stroke="#e0b07c" stroke-width="1.2" opacity=".6"/></pattern>'+
  '<pattern id="pSap" patternUnits="userSpaceOnUse" width="26" height="90"><rect width="26" height="90" fill="#efdcab"/><path d="M5 0c2 30-2 60 0 90M15 0c-2 30 2 60 0 90M22 0v90" stroke="#d2b47a" stroke-width="1.3" fill="none" opacity=".7"/></pattern>'+
  '<pattern id="pHeart" patternUnits="userSpaceOnUse" width="22" height="90"><rect width="22" height="90" fill="#93582f"/><path d="M4 0c2 30-2 60 0 90M13 0c-2 30 2 60 0 90M19 0v90" stroke="#6e3c1d" stroke-width="1.4" fill="none" opacity=".7"/></pattern>'+
  '<linearGradient id="gCamb" x1="0" x2="1"><stop offset="0" stop-color="#6f8f2a"/><stop offset=".35" stop-color="#d8ee7a"/><stop offset="1" stop-color="#5e7c22"/></linearGradient>'+
  '<linearGradient id="gShade" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".62"/><stop offset=".3" stop-color="#000" stop-opacity=".05"/><stop offset=".42" stop-color="#fff" stop-opacity=".1"/><stop offset=".75" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>'+
  '<radialGradient id="gTopBark"><stop offset=".8" stop-color="#6d523c"/><stop offset="1" stop-color="#3b2a1d"/></radialGradient>'+
  '<radialGradient id="gHeartTop"><stop offset="0" stop-color="#7a4425"/><stop offset=".7" stop-color="#94592f"/><stop offset="1" stop-color="#7e4726"/></radialGradient>'+
  '<filter id="glowF" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="9" flood-color="#ffd34d" flood-opacity=".95"/></filter>'+
  '<radialGradient id="gShadow"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
  '</defs>';
 const sideFill=['url(#pBark)','url(#pInner)','url(#gCamb)','url(#pSap)','url(#pHeart)'];
 const topFill=['url(#gTopBark)','#cf9a66','#bcd864','#f2e1b4','url(#gHeartTop)'];
 function side(rx,yT,yB){const ry=rx*K;return 'M'+(CX-rx)+' '+yT+'L'+(CX-rx)+' '+yB+'A'+rx+' '+ry+' 0 0 0 '+(CX+rx)+' '+yB+'L'+(CX+rx)+' '+yT+'A'+rx+' '+ry+' 0 0 1 '+(CX-rx)+' '+yT+'Z'}
 function ell(rx,y){const ry=rx*K;return 'M'+(CX-rx)+' '+y+'A'+rx+' '+ry+' 0 1 0 '+(CX+rx)+' '+y+'A'+rx+' '+ry+' 0 1 0 '+(CX-rx)+' '+y+'Z'}
 function draw(){let h=defs+'<ellipse cx="500" cy="905" rx="430" ry="95" fill="url(#gShadow)"/>';
  L.forEach((l,i)=>{const yT=tops[i],yB=i?tops[i-1]:BASE;const hl=i===sel?' hl':'';
   h+='<g class="lay'+hl+'" data-i="'+i+'">';
   if(yB-yT>.5){const d=side(l.rx,yT,yB);h+='<path d="'+d+'" fill="'+sideFill[i]+'"/><path d="'+d+'" fill="url(#gShade)"/>';
    if(i===0)h+='<path d="'+d+'" fill="#3a2a1c" opacity=".25"/>'}
   const inner=i<4?' '+ell(L[i+1].rx,yT):'';
   h+='<path d="'+ell(l.rx,yT)+inner+'" fill-rule="evenodd" fill="'+topFill[i]+'"/>';
   if(i===3){for(let r=170;r<252;r+=20)h+='<ellipse cx="500" cy="'+yT+'" rx="'+r+'" ry="'+(r*K)+'" fill="none" stroke="#cfae6c" stroke-width="2" opacity=".7"/>'}
   if(i===4){for(let r=12;r<160;r+=r<60?13:17)h+='<ellipse cx="'+(500+(160-r)*.03)+'" cy="'+yT+'" rx="'+r+'" ry="'+(r*K)+'" fill="none" stroke="#5f3317" stroke-width="'+(r%2?2.2:1.6)+'" opacity=".75"/>';h+='<ellipse cx="505" cy="'+yT+'" rx="5" ry="2.2" fill="#3b1e0c"/>'}
   if(i===sel){h+='<path d="'+(yB-yT>.5?side(l.rx,yT,yB):ell(l.rx,yT))+'" fill="none" stroke="#ffd34d" stroke-width="6"/><path d="'+ell(l.rx,yT)+'" fill="none" stroke="#ffd34d" stroke-width="5"/>'}
   h+='</g>'});
  h+='<g id="mtDots"></g>';
  // leader numbers for peeled layers
  svg.innerHTML=h;$$('.lay',svg).forEach(g=>onTap(g,()=>pick(+g.dataset.i)))}
 function animateTops(target,ms=650,cb){cancelAnimationFrame(anim);const from=tops.slice(),t0=performance.now();const step=now=>{const t=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-t,3);tops=from.map((v,i)=>v+(target[i]-v)*e);draw();if(t<1)anim=requestAnimationFrame(step);else{anim=0;cb&&cb()}};anim=requestAnimationFrame(step)}
 function targetFor(p){return L.map((l,i)=>i<p?l.top:L[4].top).map((v,i,a)=>{// a peeled layer i drops to its own top; unpeeled stay level with the next unpeeled
   return v})}
 function peel(){if(peeled>=4){toast('All the layers are showing!');return}peeled++;SFX.peel();const t=targetFor(peeled);animateTops(t,700,()=>{pick(peeled,true)});updBar()}
 function reset(){peeled=0;sel=-1;SFX.knock();animateTops(targetFor(0));$('#mtInfo').classList.remove('on');$$('.mt-item').forEach(b=>b.classList.remove('on'));updBar()}
 function pick(i,fromPeel){sel=i;if(i>peeled&&i>0&&mode==='draw'){peeled=Math.max(peeled,i);animateTops(targetFor(peeled))}
  if(!fromPeel)SFX.tap();$$('.mt-item').forEach((b,j)=>b.classList.toggle('on',j===i));
  const l=L[i];const box=$('#mtInfo');box.innerHTML='<div class="tx"><h3>'+l.name+'</h3><p>'+l.say+'</p><span class="bw">'+l.bw+'</span></div>'+speakBtnHTML();box.classList.add('on');
  const b=$('.mini-speak',box);onTap(b,()=>speak(l.name+'. '+l.say+' '+l.bw.replace(/<[^>]+>/g,''),b));
  speak(l.name+'. '+l.say,b);
  draw();if(mode==='real')realDraw();startDots(i);updBar()}
 // little moving dots: water up the sapwood, sugar down the inner bark, growth sparkle in cambium
 function startDots(i){cancelAnimationFrame(raf);dots=[];const g=()=>$('#mtDots');if(![1,2,3].includes(i)||mode!=='draw'){if(g())g().innerHTML='';return}
  const l=L[i];for(let n=0;n<14;n++)dots.push({x:(n/14),p:Math.random()});
  const tick=()=>{const G=g();if(!G||CUR!=='meet'){return}const yT=tops[i],yB=i?tops[i-1]:BASE;let h='';
   dots.forEach(d=>{d.p+=i===3?.006:i===1?-.005:.004;if(d.p>1)d.p-=1;if(d.p<0)d.p+=1;const ang=Math.PI*(.12+.76*d.x);const x=CX-Math.cos(ang)*l.rx*.98;const yy=yT+(yB-yT)*(i===3?1-d.p:d.p)+Math.sin(ang)*l.rx*K;
    if(yB-yT<20)return;
    if(i===3)h+='<circle cx="'+x+'" cy="'+yy+'" r="7" fill="#3d93c9" stroke="#fff" stroke-width="2"/>';
    else if(i===1)h+='<rect x="'+(x-6)+'" y="'+(yy-6)+'" width="12" height="12" rx="2" fill="#f2c94c" stroke="#7a5a10" stroke-width="1.5" transform="rotate(20 '+x+' '+yy+')"/>';
    else h+='<circle cx="'+x+'" cy="'+yy+'" r="'+(3+3*Math.abs(Math.sin(d.p*12)))+'" fill="#fffbd0" opacity=".9"/>'});
   G.innerHTML=h;raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
 // REAL LOG view: labels placed on the photo (1120 x 1080 px)
 const RL=[{i:0,pt:[46,600],lb:[190,880],t:'Outer bark'},{i:1,pt:[1060,560],lb:[905,720],t:'Inner bark + cambium'},{i:3,pt:[556,88],lb:[556,190],t:'Sapwood'},{i:4,pt:[420,420],lb:[420,420],t:'Heartwood'},{i:4,pt:[530,708],lb:[640,800],t:'Pith'}];
 function realDraw(){const ph=$('#mtPh');let o=ph.querySelector('svg');if(!o){o=document.createElementNS('http://www.w3.org/2000/svg','svg');o.setAttribute('viewBox','0 0 1120 1080');o.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible';ph.appendChild(o)}
  let h='';RL.forEach((r,j)=>{const on=(r.i===sel)||(sel===2&&r.i===1);const w=r.t.length*21+44;
   h+='<g class="rl" data-j="'+j+'"><line x1="'+r.pt[0]+'" y1="'+r.pt[1]+'" x2="'+r.lb[0]+'" y2="'+r.lb[1]+'" stroke="#fff" stroke-width="5"/><circle cx="'+r.pt[0]+'" cy="'+r.pt[1]+'" r="15" fill="#ffd34d" stroke="#fff" stroke-width="5"/>'+
   '<rect x="'+(r.lb[0]-w/2)+'" y="'+(r.lb[1]-32)+'" width="'+w+'" height="64" rx="32" fill="'+(on?'#e8b84a':'rgba(14,30,18,.88)')+'" stroke="#e8b84a" stroke-width="4"/><text x="'+r.lb[0]+'" y="'+(r.lb[1]+12)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="36" fill="'+(on?'#2a1c05':'#fff')+'">'+r.t+'</text></g>'});
  o.innerHTML=h;$$('.rl',o).forEach(g=>onTap(g,()=>{const r=RL[+g.dataset.j];if(r.t==='Pith'){SFX.tap();speak('The pith is the tiny center, where the trunk began as a little sprout. Count out from here to find the age.');return}pick(r.i)}))}
 function setMode(m){mode=m;$('#mtReal').classList.toggle('on',m==='real');svg.style.visibility=m==='real'?'hidden':'visible';if(m==='real'){realDraw();SFX.tap();speak('This is a real log from a laburnum tree. See the pale sapwood ring and the dark heartwood inside? Its bark is thin, because it is a young tree. Tap a label.')}else draw();startDots(sel);updBar()}
 function closer(){SFX.tap();const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>Wood up close '+speakBtnHTML()+'</h2><div class="pimg"><figure><img src="assets/earlylate.jpg" alt="pine wood under a microscope"><figcaption>Pine wood under a microscope: big spring cells, then small, thick summer cells. Together they make one ring.</figcaption></figure><figure><img src="assets/cambium.jpg" alt="cambium under a microscope"><figcaption>A thin slice of a young linden stem. The cambium is the thin band between the wood and the inner bark.</figcaption></figure></div><p>Wood is made of millions of tiny cells, packed like a honeycomb. In spring the tree makes big, thin-walled cells. In summer it makes small, thick-walled ones. That is why each ring has a light part and a dark part.</p></div>','wide');
  const b=$('.mini-speak',c);onTap(b,()=>speak($('p',c).textContent,b))}
 function updBar(){$('#mtPeel').classList.toggle('dim',peeled>=4||mode==='real');$('#mtDraw').classList.toggle('on',mode==='draw');$('#mtRealB').classList.toggle('on',mode==='real')}
 function build(){
  $('#mtList').innerHTML=L.map((l,i)=>'<button class="mt-item" data-i="'+i+'"><i style="background:'+l.col+'"></i><span><b>'+l.name+'</b><small>'+l.kid+'</small></span></button>').join('');
  $$('.mt-item').forEach(b=>onTap(b,()=>{if(mode==='real'&&+b.dataset.i===2){}pick(+b.dataset.i)}));
  $('#mtBar').innerHTML='<button class="bb go" id="mtPeel"><svg><use href="#i-peel"/></svg><b>Peel a layer</b></button><button class="bb" id="mtReset"><svg><use href="#i-reset"/></svg><b>Whole log</b></button><button class="bb on" id="mtDraw"><svg><use href="#i-layers"/></svg><b>Drawing</b></button><button class="bb" id="mtRealB"><svg><use href="#i-photo"/></svg><b>Real log</b></button><button class="bb" id="mtCloser"><svg><use href="#i-search"/></svg><b>Look closer</b></button>';
  onTap($('#mtPeel'),()=>{if(mode==='real')setMode('draw');peel()});onTap($('#mtReset'),()=>{if(mode==='real')setMode('draw');reset()});onTap($('#mtDraw'),()=>setMode('draw'));onTap($('#mtRealB'),()=>setMode('real'));onTap($('#mtCloser'),closer);
  draw()}
 build();
 registerView('meet',{t:'Meet the Tree',ico:'i-layers',help:"This is a piece of a tree trunk. Tap Peel a layer to peel off one layer at a time, like an onion. Or tap any layer to find out what it does.",enter(){draw();startDots(sel)},leave(){cancelAnimationFrame(raf)}});
 return{peel,pick,reset,setMode,closer,L,get peeled(){return peeled}}})();
