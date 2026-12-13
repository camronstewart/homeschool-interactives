'use strict';
(()=>{
const CW=880,CH=660,DRY_MS=90000;
const DAYS=[
 {name:'Adam\'s hand',cart:'assets/cart1.png',real:'assets/real1.jpg',intro:'Today you will paint Adam\'s hand, from The Creation of Adam.'},
 {name:'God\'s hand',cart:'assets/cart2.png',real:'assets/real2.jpg',intro:'Today you will paint God\'s hand, reaching out toward Adam. Put it next to yesterday\'s patch and the fingers will almost touch!'},
 {name:'Your own idea',cart:null,intro:'Today, paint your very own idea! What would you put on a ceiling? A sun, a dove, a rainbow, your family?'}
];
const COLORS=[['Lime white','#f3eee2'],['Yellow ochre','#c9962e'],['Red earth','#a8442c'],['Rose','#d98c7a'],['Green earth','#6f7d4f'],['Blue','#3c5f9c'],['Umber','#5e3b24'],['Black','#26221f']];
const SIZES=[8,18,36];
const cv=$('#frCanvas'),ctx=cv.getContext('2d');
const mk=()=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;return c};
const base=mk(),plast=mk(),pounce=mk(),paintW=mk(),paintD=mk(),tmp=mk(),tex=mk();
const small=document.createElement('canvas');small.width=88;small.height=66;const sctx=small.getContext('2d',{willReadFrequently:true});
// textures
(function(){const b=base.getContext('2d');b.fillStyle='#9a8466';b.fillRect(0,0,CW,CH);for(let i=0;i<9000;i++){const v=rnd(-40,40);b.fillStyle='rgba('+(v>0?'255,240,220,':'40,25,10,')+Math.abs(v)/160+')';b.fillRect(rnd(0,CW),rnd(0,CH),rnd(1,4),rnd(1,4))}
 const t=tex.getContext('2d');t.clearRect(0,0,CW,CH);for(let i=0;i<5000;i++){t.fillStyle='rgba(0,0,0,'+rnd(.02,.07)+')';t.fillRect(rnd(0,CW),rnd(0,CH),rnd(1,3),rnd(1,3))}
 for(let i=0;i<60;i++){t.strokeStyle='rgba(255,255,255,.05)';t.lineWidth=rnd(10,30);t.beginPath();const x=rnd(0,CW),y=rnd(0,CH);t.moveTo(x,y);t.quadraticCurveTo(x+rnd(-60,60),y+rnd(-20,20),x+rnd(-120,120),y+rnd(-30,30));t.stroke()}})();
let dryShown=false,pausedAt=0,day=0,step='plaster',t0=0,dryStrokes=false,warned=false,cartImg=null,color=COLORS[2][1],size=SIZES[1],thumbs=[],raf=0,running=false,tool=null;
function dryness(){return step==='plaster'||!t0?0:clamp((performance.now()-t0)/DRY_MS,0,1)}
function plasterColor(d){const a=[178,170,156],b=[238,231,216];return 'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],d))).join(',')+')'}
function render(){const d=dryness();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.drawImage(base,0,0);
 const t=tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,CW,CH);t.fillStyle=plasterColor(d);t.fillRect(0,0,CW,CH);t.drawImage(tex,0,0);
 if(d<.98){t.fillStyle='rgba(255,255,255,'+(0.06*(1-d))+')';t.fillRect(0,0,CW,CH)}
 t.globalCompositeOperation='destination-in';t.drawImage(plast,0,0);ctx.drawImage(tmp,0,0);
 if(cartImg&&cartImg.complete){t.globalCompositeOperation='source-over';t.clearRect(0,0,CW,CH);t.drawImage(cartImg,0,0,CW,CH);t.globalCompositeOperation='destination-in';t.drawImage(pounce,0,0);ctx.globalAlpha=.8;ctx.drawImage(tmp,0,0);ctx.globalAlpha=1}
 ctx.drawImage(paintW,0,0);
 if(d>0){t.globalCompositeOperation='source-over';t.clearRect(0,0,CW,CH);t.drawImage(paintW,0,0);t.globalCompositeOperation='source-atop';t.fillStyle='rgba(255,250,240,'+(d*.14)+')';t.fillRect(0,0,CW,CH);ctx.drawImage(tmp,0,0)}
 ctx.drawImage(paintD,0,0)}
function loop(){render();updTimer();if(running)raf=requestAnimationFrame(loop)}
function startLoop(){if(!running){running=true;raf=requestAnimationFrame(loop)}}
function stopLoop(){running=false;cancelAnimationFrame(raf)}
function coverage(c){sctx.clearRect(0,0,88,66);sctx.drawImage(c,0,0,88,66);const a=sctx.getImageData(0,0,88,66).data;let n=0;for(let i=3;i<a.length;i+=4)if(a[i]>110)n++;return n/(88*66)}
function pos(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*CW,y:(e.clientY-r.top)/r.height*CH,cx:e.clientX,cy:e.clientY}}
function moveTool(p){const ft=$('#frTool'),vr=$('#frVault').getBoundingClientRect();ft.style.left=(p.cx-vr.left)+'px';ft.style.top=(p.cy-vr.top)+'px'}
let lockStep=null,last=null,pid=null,sndT=0,covT=0;
cv.addEventListener('pointerdown',e=>{unlockAudio();pid=e.pointerId;cv.setPointerCapture&&cv.setPointerCapture(pid);lockStep=step;last=pos(e);const ft=$('#frTool');ft.style.display='block';moveTool(last);act(last,last)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||lockStep!==step)return;const p=pos(e);moveTool(p);act(last,p);last=p});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerId!==pid)return;pid=null;last=null;$('#frTool').style.display='none';check(true)}));
function act(a,b){const now=performance.now();
 if(step==='plaster'){const g=plast.getContext('2d');g.strokeStyle='#000';g.lineCap='round';g.lineJoin='round';g.lineWidth=120;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
   for(let i=0;i<4;i++){g.beginPath();g.arc(b.x+rnd(-70,70),b.y+rnd(-70,70),rnd(10,26),0,7);g.fill()}
   if(now-sndT>140){SFX.scrape();sndT=now}}
 else if(step==='pounce'){const g=pounce.getContext('2d');const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/30));for(let s=0;s<=n;s++){const x=lerp(a.x,b.x,s/n),y=lerp(a.y,b.y,s/n);const gr=g.createRadialGradient(x,y,10,x,y,85);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-85,y-85,170,170)}
   if(now-sndT>220){SFX.puff();sndT=now}}
 else if(step==='paint'){const d=dryness();if(d<1){const g=paintW.getContext('2d');g.globalCompositeOperation='source-over';g.strokeStyle=color;g.lineCap='round';g.lineJoin='round';g.lineWidth=size;g.globalAlpha=.85;g.shadowColor=color;g.shadowBlur=size*.35;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.shadowBlur=0;g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(plast,0,0);g.globalCompositeOperation='source-over'}
   else{const g=paintD.getContext('2d');g.fillStyle=color;const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/3));for(let s=0;s<=n;s++){const x=lerp(a.x,b.x,s/n),y=lerp(a.y,b.y,s/n);for(let j=0;j<3;j++){g.globalAlpha=rnd(.4,.9);g.fillRect(x+rnd(-size/2,size/2),y+rnd(-size/2,size/2),rnd(1,3),rnd(1,3))}}g.globalAlpha=1;
     if(!dryStrokes){dryStrokes=true;SFX.oops();speak('Uh oh! The plaster is dry. The paint just sits on top and will not soak in. It could flake off. A fresco painter would scrape this patch off and start fresh.');panel()}}
   if(now-sndT>90){SFX.dab();sndT=now}}
 if(!running)render();
 if(now-covT>350){covT=now;check(false)}}
function check(final){if(step==='plaster'){const c=coverage(plast);setProg(c/.93);if(c>=.93){const g=plast.getContext('2d');g.fillRect(0,0,CW,CH);SFX.chime();t0=performance.now();startLoop();
   if(DAYS[day].cart){step='pounce';panel();speak('Now copy the drawing. Pat the dust bag all over the patch, and watch the lines appear.')}else{step='paint';panel();speak('The plaster is wet and ready. Paint your own idea before it dries!')}}}
 else if(step==='pounce'){const c=coverage(pounce);setProg(c/.85);if(c>=.85){const g=pounce.getContext('2d');g.fillRect(0,0,CW,CH);SFX.chime();step='paint';panel();speak('There is the drawing! Now pick a color and paint, quickly, before the plaster dries.')}}
 render()}
function setProg(v){const b=$('#frProg i');if(b)b.style.width=Math.round(clamp(v,0,1)*100)+'%'}
function updTimer(){const el=$('#frTimer');if(!el)return;const d=dryness();const c=$('#frRing');if(c)c.style.strokeDashoffset=String(150.8*d);
 const s=Math.ceil((1-d)*DRY_MS/1000);$('#frTimeTxt').textContent=d>=1?'The plaster is dry!':d>.75?'Hurry! Drying\u2026 '+s+'s':'Wet and ready: '+s+'s';
 if(c)c.style.stroke=d>=1?'#c0392b':d>.75?'#e2b25c':'#9fd18a';
 if(d>.75&&!warned&&step==='paint'){warned=true;speak('Hurry! The plaster is starting to dry.')}
 if(d>=1&&step==='paint'&&!dryShown){dryShown=true;SFX.oops();panel()}}
function stepIco(id,ico,lab){const order=DAYS[day].cart?['plaster','pounce','paint']:['plaster','paint'];const i=order.indexOf(id),cur=order.indexOf(step);if(i<0)return'';return '<span class="'+(i===cur?'on':i<cur?'done':'')+'"><svg><use href="#'+ico+'"/></svg>'+lab+'</span>'}
function panel(){const D=DAYS[day];let h='<div class="fr-day">Day '+(day+1)+' of 3 \u00b7 '+D.name+'</div><div class="fr-steps">'+stepIco('plaster','i-trowel','Plaster')+stepIco('pounce','i-bag','Drawing')+stepIco('paint','i-brush','Paint')+'</div>';let say='';
 if(step==='plaster'){h+='<h3>Spread the plaster</h3><p>'+D.intro+' First, drag the trowel across the patch to spread fresh, wet plaster. Cover it all!</p><div class="ps-timer" id="frProg"><i></i></div>';say=D.intro+' First, drag across the patch to spread fresh, wet plaster. Cover it all!';tool='i-trowel'}
 else if(step==='pounce'){h+='<h3>Copy the drawing</h3><p>Painters drew on big paper first, called a cartoon. They poked tiny holes along the lines and patted charcoal dust through them. Pat the dust bag all over the patch!</p><div class="ps-timer" id="frProg"><i></i></div>'+timerHTML();say='Copy the drawing. Painters drew on big paper first, called a cartoon. They poked tiny holes along the lines, and patted charcoal dust through them. Pat the dust bag all over the patch!';tool='i-bag'}
 else{const d=dryness();h+='<h3>'+(d>=1?'The plaster is dry':'Paint before it dries!')+'</h3><p>'+(d>=1?'Paint on dry plaster won\u2019t soak in, so it can flake off. You can finish today, or scrape it off and start fresh.':'Colors made from earth and stones soak into the wet plaster. Real plaster stays wet for most of a day. We sped it up!')+'</p>'+timerHTML()+
   '<div class="fr-pal">'+COLORS.map(c=>'<button data-c="'+c[1]+'" class="'+(c[1]===color?'on':'')+'" style="background:'+c[1]+'" aria-label="'+c[0]+'"><small>'+c[0]+'</small></button>').join('')+'</div>'+
   '<div class="fr-sizes">'+SIZES.map(s=>'<button data-s="'+s+'" class="'+(s===size?'on':'')+'" aria-label="Brush size"><i style="width:'+(s/1.6+4)+'px;height:'+(s/1.6+4)+'px"></i></button>').join('')+'</div>'+
   '<div class="fr-row"><button class="btn gold" id="frDone"><svg><use href="#i-check"/></svg>Finish today</button><button class="btn ghost" id="frScrape"><svg><use href="#i-reset"/></svg>Scrape off</button></div>';
   say=d>=1?'The plaster is dry. You can finish today, or scrape it off and start fresh.':'Paint before it dries! Pick a color and paint.';tool='i-brush'}
 h+='<div class="fr-thumbs">'+DAYS.map((x,i)=>'<div class="'+(i<day?'done':i===day?'cur':'')+'" style="'+(thumbs[i]?'background-image:url('+thumbs[i]+')':'')+'">'+(thumbs[i]?'':'Day '+(i+1))+'</div>').join('')+'</div>';
 $('#frSide').innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:-46px">'+speakBtnHTML()+'</div>'+h;
 bindSpeak($('#frSide'),say);
 $('#frTool').innerHTML='<svg><use href="#'+tool+'"/></svg>';
 $$('#frSide .fr-pal button').forEach(b=>onTap(b,()=>{color=b.dataset.c;SFX.tap();$$('#frSide .fr-pal button').forEach(x=>x.classList.toggle('on',x===b));speak(b.getAttribute('aria-label'))}));
 $$('#frSide .fr-sizes button').forEach(b=>onTap(b,()=>{size=+b.dataset.s;SFX.tap();$$('#frSide .fr-sizes button').forEach(x=>x.classList.toggle('on',x===b))}));
 const dn=$('#frDone');if(dn)onTap(dn,finish);const sc=$('#frScrape');if(sc)onTap(sc,()=>{SFX.scrape();setTimeout(SFX.scrape,180);resetDay();speak('Scraped clean! Spread fresh plaster and try again.')});
 updTimer();return say}
function timerHTML(){return '<div class="fr-timer" id="frTimer"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="8"/><circle id="frRing" cx="30" cy="30" r="24" fill="none" stroke="#9fd18a" stroke-width="8" stroke-dasharray="150.8" stroke-dashoffset="0" stroke-linecap="round"/></svg><div><b id="frTimeTxt">Wet and ready</b><small>Plaster drying</small></div></div>'}
function clearC(c){c.getContext('2d').clearRect(0,0,CW,CH)}
function resetDay(){[plast,pounce,paintW,paintD].forEach(clearC);step='plaster';t0=0;dryStrokes=false;warned=false;dryShown=false;stopLoop();const D=DAYS[day];cartImg=null;if(D.cart){cartImg=new Image();cartImg.onload=render;cartImg.src=D.cart}panel();render()}
function finish(){SFX.tap();const flake=dryStrokes;
 const done=()=>{const o=mk(),g=o.getContext('2d');paintD.getContext('2d').clearRect(0,0,CW,CH);render();g.drawImage(cv,0,0);const th=document.createElement('canvas');th.width=440;th.height=330;th.getContext('2d').drawImage(o,0,0,440,330);thumbs[day]=th.toDataURL('image/jpeg',.85);stopLoop();SFX.bell();
  if(day<2){const msg='Day '+(day+1)+' is done! Tomorrow, fresh plaster goes on the next patch.';day++;resetDay();toast(msg,2600);speak(msg+' '+DAYS[day].intro)}else{finale()}};
 if(flake){$('#frCanvas').animate([{filter:'none'},{filter:'contrast(1.2)'}],{duration:300});speak('Look! The paint on the dry plaster flaked off. That is why fresco painters had to hurry.');toast('The dry paint flaked off!',2200);
  const g=paintD.getContext('2d');let n=0;const iv=setInterval(()=>{for(let i=0;i<30;i++){g.clearRect(rnd(0,CW),rnd(0,CH),rnd(20,60),rnd(10,40))}render();if(++n>14){clearInterval(iv);setTimeout(done,500)}},90)}
 else done()}
function finale(){confetti(90);SFX.cheer();const say='You painted three days of fresco! Here is your ceiling. Michelangelo painted hundreds of patches like these, one day at a time, for four years.';
 const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ceil"><h2>Your ceiling!</h2><p>'+say+'</p><div class="ceil-vault"><img src="'+thumbs[0]+'" alt="Day 1"><img src="'+thumbs[1]+'" alt="Day 2"><img class="wide" src="'+thumbs[2]+'" alt="Day 3"></div>'+
  '<div class="ceil-cmp" id="cmp"><img src="assets/real1.jpg" alt="Michelangelo\'s Adam\'s hand"><img src="assets/real2.jpg" alt="Michelangelo\'s God\'s hand"></div>'+
  '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px">'+speakBtnHTML()+'<button class="btn gold" id="cmpBtn"><svg><use href="#i-eye"/></svg>See Michelangelo\'s</button><button class="btn ghost" id="againBtn"><svg><use href="#i-reset"/></svg>Paint again</button></div></div>','ceil');
 bindSpeak(card,say);setTimeout(()=>speak(say,$('.ceil .mini-speak')),300);
 onTap($('#cmpBtn'),()=>{$('#cmp').classList.toggle('on');SFX.tap();if($('#cmp').classList.contains('on'))speak('Here are the same two hands, painted by Michelangelo five hundred years ago. Look at the cracks in the old plaster.')});
 onTap($('#againBtn'),()=>{closeModal();day=0;thumbs=[];resetDay()})}
function fit(){const st=$('#frStage').getBoundingClientRect();const pad=Math.max(16,Math.min(40,st.width*.035)),top=pad*1.6;const W=st.width-28-pad*2,H=st.height-28-pad-top;let w=Math.min(W,H*4/3);w=Math.max(200,w);const h=w*3/4;
 cv.style.width=w+'px';cv.style.height=h+'px';$('#frVault').style.padding=top+'px '+pad+'px '+pad+'px'}
let inited=false;window.__fr={dry(){if(t0)t0-=DRY_MS},state(){return {day,step,thumbs:thumbs.length,cov:coverage(plast),lock:lockStep,pid}}};
registerView('fresco',{t:'Fresco Studio',ico:'i-brush',help:()=>'Fresco Studio. Paint like Michelangelo! '+panel(),heard:false,
 enter(){requestAnimationFrame(()=>{fit();if(!inited){inited=true;resetDay()}else{if(pausedAt&&t0)t0+=performance.now()-pausedAt;pausedAt=0;panel();render();if(step!=='plaster'&&t0)startLoop()}})},leave(){pausedAt=performance.now();stopLoop()},fit});
})();
