'use strict';
/* COUNT THE RINGS */
const RINGS=(()=>{
 const cv=$('#rgCanvas'),ov=$('#rgOver'),box=$('#rgBox');
 const SL={small:{seed:11,w:[1.2,1.3,.55,1.1],pal:'pine'},medium:{seed:4,w:[1.3,1.1,1.25,.5,1.2,.55,1.15],pal:'pine'},big:{seed:21,w:[1.3,1.2,1.1,.5,1.25,1.15,.45,.5,1.2,1.1,.6],pal:'oak',heart:.55}};
 const AGE={2:'Theo',4:'Luke',6:'Ian',8:'Eliza'};
 let st={mode:'count',slice:'small',m:null,g:null,n:0,counted:0,wx:{},grow:[]},S=600,rendering=0;
 const wet=w=>w>=1;
 function sq(){const w=box.parentNode.getBoundingClientRect();const s=Math.floor(Math.min(w.width,w.height)-16);box.style.width=box.style.height=Math.max(160,s)+'px'}
 function size(){sq();const r=box.getBoundingClientRect();return Math.max(200,Math.min(1000,Math.round(Math.min(r.width,r.height)*Math.min(2,devicePixelRatio||1))))}
 function paint(widths,opts={}){S=size();st.m=WOOD.make(Object.assign({seed:opts.seed||5,widths,pal:opts.pal||'pine',heart:opts.heart||0,cracks:widths.length>3?2:1,grow:opts.grow==null?1:opts.grow},{}));
  const maxR=S/2/(1+.085*1.35)*.97;const wr=opts.scale?maxR*opts.scale:maxR;st.g=WOOD.render(st.m,cv,S,wr);ov.width=S;ov.height=S;overlay()}
 function overlay(){const c=ov.getContext('2d');c.clearRect(0,0,S,S);if(!st.m)return;const m=st.m,g=st.g;
  if(st.mode==='count'){for(let k=0;k<st.counted;k++){c.fillStyle=k%2?'rgba(255,211,77,.28)':'rgba(255,240,170,.22)';c.fill(WOOD.ringPath(m,g,k),'evenodd')}
   if(st.counted<m.n){const k=st.counted;c.save();c.lineWidth=Math.max(3,S/160);c.strokeStyle='rgba(255,211,77,'+(.55+.45*Math.sin(performance.now()/220))+')';c.setLineDash([S/60,S/90]);c.stroke(WOOD.ringPath(m,g,k));c.restore()}
   const a=-Math.PI*.32;c.font='900 '+Math.round(S/22)+'px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';
   for(let k=0;k<st.counted;k++){const [x,y]=WOOD.ringMid(m,g,k,a+(k%2?.13:-.13));c.fillStyle='rgba(20,30,20,.85)';c.beginPath();c.arc(x,y,S/34,0,7);c.fill();c.fillStyle='#ffe08a';c.fillText(String(k+1),x,y+1)}}
  if(st.mode==='wx'){Object.keys(st.wx).forEach(k=>{k=+k;const w=st.wx[k];c.fillStyle=w?'rgba(90,180,240,.3)':'rgba(245,175,60,.34)';c.fill(WOOD.ringPath(m,g,k),'evenodd');const [x,y]=WOOD.ringMid(m,g,k,-Math.PI/2+(k%2?.25:-.25)+k*.35);icon(c,x,y,w)})}
  if(st.mode==='grow'){const k=m.n-1;if(k>=0&&st.grow.length){c.save();c.lineWidth=Math.max(3,S/200);c.strokeStyle='rgba(255,255,255,.7)';c.stroke(WOOD.ringPath(m,g,k));c.restore()}}}
 function icon(c,x,y,w){const r=S/30;c.save();c.translate(x,y);c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.arc(0,0,r,0,7);c.fill();
  if(w){c.fillStyle='#2d86c4';c.beginPath();c.moveTo(0,-r*.7);c.bezierCurveTo(r*.55,-r*.05,r*.55,r*.6,0,r*.6);c.bezierCurveTo(-r*.55,r*.6,-r*.55,-r*.05,0,-r*.7);c.fill()}
  else{c.fillStyle='#e29a2a';c.beginPath();c.arc(0,0,r*.38,0,7);c.fill();c.strokeStyle='#e29a2a';c.lineWidth=r*.13;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*r*.52,Math.sin(a)*r*.52);c.lineTo(Math.cos(a)*r*.75,Math.sin(a)*r*.75);c.stroke()}}c.restore()}
 let pulse=0;function loop(){if(CUR!=='rings')return;if(st.mode==='count'&&st.m&&st.counted<st.m.n)overlay();pulse=requestAnimationFrame(loop)}
 function side(html,sayText){$('#rgSide').innerHTML=html;const b=$('#rgSide .mini-speak');if(b)onTap(b,()=>speak(sayText||$('#rgSide p').textContent,b));return b}
 function startCount(which){st.mode='count';st.slice=which;st.counted=0;st.wx={};const s=SL[which];paint(s.w,{seed:s.seed,pal:s.pal,heart:s.heart});
  side('<div class="rg-count"><div class="rg-num" id="rgNum">0</div><div class="rg-lbl">rings<br>counted</div></div><div class="rg-say"><p>Start at the tiny dot in the middle. Tap the slice to count each ring, from the middle out to the bark.</p>'+speakBtnHTML()+'</div>');updBar()}
 function tapSlice(e){if(!st.m)return;const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*S,y=(e.clientY-r.top)/r.height*S;const k=WOOD.hit(st.m,st.g,x,y);if(k<0)return;
  if(st.mode==='count'){if(st.counted>=st.m.n){SFX.knock();if(k===st.m.n)speak('That is the bark. It is not a ring.');return}
   st.counted++;SFX.count(st.counted);const n=$('#rgNum');n.textContent=st.counted;n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop');overlay();
   if(st.counted===st.m.n){const N=st.m.n;const who=AGE[N];setTimeout(()=>{SFX.yay();confetti(60)},250);
    const t='You counted '+N+' rings! One ring grows each year, so this tree was '+N+' years old.'+(who?' That is as old as '+who+'!':'')+' Now tap Wet and dry to see what the rings tell us.';
    $('#rgSide .rg-say p').textContent=t;speak(t,$('#rgSide .mini-speak'))}else speak(String(st.counted))}
  else if(st.mode==='wx'){if(k>=st.m.n){SFX.knock();return}const w=wet(st.ws[k]);st.wx[k]=w;overlay();
   if(w){SFX.drip();setTimeout(SFX.drip,120)}else SFX.crunch();
   const t=w?'A wide ring! That was a wet year with lots of rain to drink, so the tree grew a lot.':'A thin ring. That was a dry year. With little water, the tree grew just a little.';$('#rgSide .rg-say p').textContent=t;speak(t,$('#rgSide .mini-speak'));
   if(Object.keys(st.wx).length===st.m.n){setTimeout(()=>{SFX.yay();toast('You read the whole tree!')},600)}}
  else if(st.mode==='grow'){SFX.knock()}}
 function startWx(){const s=SL[st.slice];st.mode='wx';st.wx={};st.ws=s.w;paint(s.w,{seed:s.seed,pal:s.pal,heart:s.heart});
  side('<div class="rg-legend"><span><svg style="color:#3d93c9"><use href="#i-drop"/></svg>wide = wet year</span><span><svg style="color:#e29a2a"><use href="#i-sun"/></svg>thin = dry year</span></div><div class="rg-say"><p>Some rings are wide and some are thin. Tap a ring to find out what kind of year it was.</p>'+speakBtnHTML()+'</div><div class="rg-say"><p style="font-size:15px">Lots of rain and a good growing year make a wide ring. A dry or hard year makes a thin one. Scientists read rings to learn about rain long ago.</p></div>');updBar()}
 function startGrow(){st.mode='grow';st.grow=[];cv.getContext('2d').clearRect(0,0,cv.width,cv.height);paint([.9],{seed:8,scale:.12});
  side('<div class="rg-count"><div class="rg-num" id="rgNum">1</div><div class="rg-lbl">year old</div></div><div class="rg-wx" id="rgWx"><button class="wet" id="rgWet"><svg><use href="#i-rain"/></svg>Rainy year</button><button class="dry" id="rgDry"><svg><use href="#i-sun"/></svg>Dry year</button></div><div class="rg-say"><p>Here is a little sprout\u2019s first ring. You choose the weather! Tap Rainy year or Dry year to grow a new ring.</p>'+speakBtnHTML()+'</div>');
  onTap($('#rgWet'),()=>addRing(true));onTap($('#rgDry'),()=>addRing(false));updBar()}
 let growing=false;
 function addRing(w){if(growing)return;if(st.grow.length>=9){toast('Your tree is 10 years old! Tap Grow rings to start again.');return}growing=true;st.grow.push(w);
  if(w)SFX.rain(1.2);else SFX.sun();
  const ws=[.9].concat(st.grow.map(x=>x?1.35:.45));const tot=ws.reduce((a,b)=>a+b,0),maxTot=.9+9*1.35;
  let f=0;const step=()=>{f+=1;const p=Math.min(1,f/7);const sc=(tot-ws[ws.length-1]*(1-p))/maxTot;paint(ws,{seed:8,grow:Math.max(.02,p),scale:Math.max(.12,Math.sqrt(sc)*.98)});if(p<1)setTimeout(step,45);else{growing=false;const n=ws.length;$('#rgNum').textContent=n;$('#rgNum').classList.remove('pop');void $('#rgNum').offsetWidth;$('#rgNum').classList.add('pop');$('#rgSide .rg-lbl').textContent='years old';
    const t=(w?'Rain! The tree drank lots of water and grew a wide ring.':'Dry! Not much water, so the ring is thin.')+' Your tree is '+n+' years old.'+(AGE[n]?' As old as '+AGE[n]+'!':'');$('#rgSide .rg-say p').textContent=t;speak(t,$('#rgSide .mini-speak'))}};step()}
 function realSlices(){SFX.tap();const P=[
   {t:'A real log',img:'logreal.jpg',p:'This laburnum log was cut in a garden. Look closely at the dark heartwood: the thin lines are its rings. Big kids can try counting a few with a finger, starting at the center.'},
   {t:'A pine that saw fires',img:'ponderosa.jpg',p:'This slice of a ponderosa pine from Oregon was photographed in 1937. Scientists marked its rings with dates. Its rings go from the year 1255 to 1930, which is about 675 years! The dark scars are from forest fires it lived through.'},
   {t:'Rings on a pine log',img:'realslice.jpg',p:'A freshly cut pine log. Each ring has a light part from spring and a darker line from late summer. One light part plus one dark line is one year.'},
   {t:'The ring reader',img:'douglass.jpg',p:'In 1901, an astronomer named Andrew Ellicott Douglass, in Flagstaff, Arizona, started studying tree rings. He found that trees in the same place share the same pattern of wide and thin rings, like a secret code of wet and dry years. In 1929 he used that code to find out when ancient Pueblo homes in the Southwest were built, by reading the rings in their wooden beams. The study of tree rings is called dendrochronology.'}];
  let i=0;const show=()=>{const x=P[i];const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>'+x.t+' '+speakBtnHTML()+'</h2><div class="pimg"><figure><img src="assets/'+x.img+'" alt="'+x.t+'" style="max-height:48vh;object-fit:contain;background:#222"></figure></div><p>'+x.p+'</p><div class="row">'+P.map((y,j)=>'<button class="chip'+(j===i?' on':'')+'" data-j="'+j+'">'+y.t+'</button>').join('')+'</div></div>','wide');
   const b=$('.mini-speak',c);onTap(b,()=>speak(x.t+'. '+x.p,b));$$('.chip',c).forEach(ch=>onTap(ch,()=>{SFX.tap();i=+ch.dataset.j;show()}))};show()}
 function oldest(){SFX.tap();const P=[
   {t:'The oldest trees',img:'bristlecone.jpg',p:'This twisty tree is a Great Basin bristlecone pine. Bristlecones grow high on dry, windy mountains, and only in three states: California, Nevada, and Utah. They grow so slowly that dozens of their rings can fit across your fingernail.'},
   {t:'Methuselah',img:'grain.jpg',p:'One bristlecone named Methuselah grows in the White Mountains of California. In 1957, a scientist named Edmund Schulman took out a pencil-thin core, which does not hurt the tree, and counted 4,789 rings. That makes Methuselah about 4,850 years old today! Its exact spot is kept secret to protect it.'},
   {t:'Prometheus',img:'prometheus.jpg',p:'Another very old bristlecone, named Prometheus, grew on Wheeler Peak in Nevada. In 1964 it was cut down for study, and people counted 4,862 rings. Many people were sad, and it helped people decide to protect these old trees. Today you can see a slice of Prometheus at the Great Basin National Park visitor center.'},
   {t:'In Utah too',img:'bryce.jpg',p:'You can see bristlecone pines here in Utah, at Bryce Canyon National Park, on the Bristlecone Loop trail near Rainbow Point. They cling to the edge of the cliffs.'}];
  let i=0;const show=()=>{const x=P[i];const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>'+x.t+' '+speakBtnHTML()+'</h2><div class="pimg"><figure><img src="assets/'+x.img+'" alt="'+x.t+'" style="max-height:48vh;object-fit:contain;background:#222"></figure></div><p>'+x.p+'</p><div class="row">'+P.map((y,j)=>'<button class="chip'+(j===i?' on':'')+'" data-j="'+j+'">'+y.t+'</button>').join('')+'</div></div>','wide');
   const b=$('.mini-speak',c);onTap(b,()=>speak(x.t+'. '+x.p,b));$$('.chip',c).forEach(ch=>onTap(ch,()=>{SFX.tap();i=+ch.dataset.j;show()}))};show()}
 function updBar(){$$('#rgBar .bb').forEach(b=>b.classList.toggle('on',(b.dataset.s&&st.mode==='count'&&b.dataset.s===st.slice)||(b.id==='rgWxB'&&st.mode==='wx')||(b.id==='rgGrowB'&&st.mode==='grow')))}
 $('#rgBar').innerHTML='<button class="bb" data-s="small"><svg><use href="#i-ring"/></svg><b>Small slice</b></button><button class="bb" data-s="medium"><svg><use href="#i-ring"/></svg><b>Medium slice</b></button><button class="bb" data-s="big"><svg><use href="#i-ring"/></svg><b>Big slice</b></button><button class="bb" id="rgWxB"><svg><use href="#i-rain"/></svg><b>Wet and dry</b></button><button class="bb" id="rgGrowB"><svg><use href="#i-sprout"/></svg><b>Grow rings</b></button><button class="bb" id="rgRealB"><svg><use href="#i-photo"/></svg><b>Real slices</b></button><button class="bb go" id="rgOldB"><svg><use href="#i-pine"/></svg><b>Oldest trees</b></button>';
 $$('#rgBar .bb[data-s]').forEach(b=>onTap(b,()=>{SFX.tap();startCount(b.dataset.s)}));
 onTap($('#rgWxB'),()=>{SFX.tap();startWx()});onTap($('#rgGrowB'),()=>{SFX.tap();startGrow()});onTap($('#rgRealB'),realSlices);onTap($('#rgOldB'),oldest);
 onTap(box,tapSlice);
 let started=false;
 registerView('rings',{t:'Count the Rings',ico:'i-ring',help:()=>st.mode==='count'?'Every year, a tree grows one new ring. Start at the tiny dot in the middle, and tap to count each ring out to the bark. The number of rings tells how old the tree was.':st.mode==='wx'?'Wide rings mean wet years, thin rings mean dry years. Tap a ring to find out.':'Choose rainy or dry years to grow your own tree rings.',
  enter(){requestAnimationFrame(()=>{if(!started){started=true;startCount('small')}else{if(st.mode==='grow'){const ws=[.9].concat(st.grow.map(x=>x?1.35:.45));const tot=ws.reduce((a,b)=>a+b,0);paint(ws,{seed:8,scale:Math.max(.12,Math.sqrt(tot/(.9+9*1.35))*.98)})}else{const s=SL[st.slice];paint(s.w,{seed:s.seed,pal:s.pal,heart:s.heart})}}loop()})},
  leave(){cancelAnimationFrame(pulse)},fit(){if(CUR==='rings')this.enter()}});
 return{startCount,startWx,startGrow,addRing,realSlices,oldest,tap:tapSlice,get st(){return st}}})();
