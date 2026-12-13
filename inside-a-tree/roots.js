'use strict';
/* ROOTS DRINK */
const ROOTS=(()=>{
 const svg=$('#rtSvg');const GY=560,TX=800;
 const RP=[[[TX,GY],[700,615],[560,668],[410,690]],[[TX,GY],[730,660],[650,780],[610,870]],[[TX,GY],[812,680],[792,820],[806,930]],[[TX,GY],[885,650],[975,770],[1015,866]],[[TX,GY],[915,606],[1065,652],[1200,676]],[[TX,GY],[655,585],[505,603],[350,594]]];
 const BR=[[[TX,300],[700,190]],[[TX,300],[905,180]],[[TX,300],[790,110]],[[TX,330],[640,260]],[[TX,330],[965,255]]];
 let rLast=0,moist=0,count=0,parts=[],drops=[],vapor=[],raf=0,stage=0,raining=0,soak=[];
 const rr=(a,b)=>a+Math.random()*(b-a);
 function build(){let h='<defs><linearGradient id="rtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb6e0"/><stop offset="1" stop-color="#d9ecf5"/></linearGradient>'+
  '<linearGradient id="rtSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a2e"/><stop offset=".45" stop-color="#5a3c24"/><stop offset="1" stop-color="#3e2816"/></linearGradient>'+
  '<linearGradient id="rtTrunk" x1="0" x2="1"><stop offset="0" stop-color="#3a281b"/><stop offset=".35" stop-color="#6e5038"/><stop offset=".6" stop-color="#5a4130"/><stop offset="1" stop-color="#2e2016"/></linearGradient>'+
  '<radialGradient id="rtLeaf" cx=".4" cy=".35"><stop offset="0" stop-color="#8fca5a"/><stop offset=".7" stop-color="#4f8f2f"/><stop offset="1" stop-color="#2f6420"/></radialGradient>'+
  '<pattern id="rtBark" patternUnits="userSpaceOnUse" width="120" height="90"><image href="assets/bark.jpg" width="120" height="90" preserveAspectRatio="xMidYMid slice"/></pattern>'+
  '<radialGradient id="rtGlow"><stop offset="0" stop-color="#bfe6ff" stop-opacity=".95"/><stop offset="1" stop-color="#bfe6ff" stop-opacity="0"/></radialGradient></defs>';
  h+='<rect x="-600" y="-1600" width="2800" height="'+(1600+GY)+'" fill="url(#rtSky)"/>';
  h+='<circle cx="1380" cy="110" r="60" fill="#fff3b0" opacity=".9"/>';
  h+='<path d="M-600 '+(GY-10)+'L-200 400L60 470L300 360L520 450L700 380L1000 470L1250 330L1500 440L1800 380L2200 470V'+GY+'H-600Z" fill="#8aa5b8" opacity=".55"/>';
  h+='<path d="M-600 '+(GY-6)+'Q400 '+(GY-40)+' 1000 '+(GY-20)+'T2200 '+(GY-14)+'V'+(GY+10)+'H-600Z" fill="#7cae4a"/>';
  h+='<rect x="-600" y="'+GY+'" width="2800" height="900" fill="url(#rtSoil)"/><rect id="rtWet" x="-600" y="'+GY+'" width="2800" height="900" fill="#1d2d4a" opacity="0"/>';
  let pb='';for(let i=0;i<70;i++){const x=rr(-600,2200),y=rr(GY+40,1000),r=rr(4,14);pb+='<ellipse cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="'+r.toFixed(1)+'" ry="'+(r*.7).toFixed(1)+'" fill="'+(['#8a7a68','#9b8d7b','#6f604f','#a89880'][i%4])+'" opacity=".8"/>'}h+=pb;
  h+='<path d="M1290 820q20-16 40 0t40 0 40 0" fill="none" stroke="#c97b84" stroke-width="13" stroke-linecap="round"/><circle cx="1412" cy="818" r="2.5" fill="#222"/>';
  h+='<path d="M-600 '+GY+'H2200" stroke="#4d7a2c" stroke-width="10"/>';
  RP.forEach((p,i)=>{const segs=p.length-1;for(let s=0;s<segs;s++){h+='<path d="M'+p[s].join(' ')+'L'+p[s+1].join(' ')+'" stroke="#8a6a4a" stroke-width="'+(30-s*8)+'" stroke-linecap="round"/>'}
   for(let s=1;s<p.length;s++){const [x,y]=p[s];for(let k=0;k<3;k++){const a=rr(0,6.28),l=rr(25,60);h+='<path d="M'+x+' '+y+'q'+(Math.cos(a)*l*.5).toFixed(0)+' '+(Math.sin(a)*l*.3+10).toFixed(0)+' '+(Math.cos(a)*l).toFixed(0)+' '+(Math.abs(Math.sin(a))*l*.6+8).toFixed(0)+'" stroke="#9a7a58" stroke-width="'+(5-s)+'" fill="none" stroke-linecap="round"/>'}}
   const t=p[p.length-1];let hair='';for(let k=0;k<16;k++){const a=k/16*6.28;hair+='<path d="M'+t[0]+' '+t[1]+'l'+(Math.cos(a)*16).toFixed(1)+' '+(Math.sin(a)*16).toFixed(1)+'" stroke="#e7d6b8" stroke-width="1.6"/>'}h+=hair});
  RP.forEach((p,i)=>{const t=p[p.length-1];h+='<g class="rt-tip" data-i="'+i+'"><circle cx="'+t[0]+'" cy="'+t[1]+'" r="54" fill="transparent"/><circle class="gl" cx="'+t[0]+'" cy="'+t[1]+'" r="30" fill="url(#rtGlow)" opacity="0"/><circle cx="'+t[0]+'" cy="'+t[1]+'" r="10" fill="#f1e4c8" stroke="#8a6a4a" stroke-width="3"/></g>'});
  h+='<g id="rtSoak"></g>';
  h+='<path d="M748 '+GY+'C770 520 772 420 776 300L824 300C828 420 830 520 852 '+GY+'Z" fill="url(#rtBark)"/><path d="M748 '+GY+'C770 520 772 420 776 300L824 300C828 420 830 520 852 '+GY+'Z" fill="url(#rtTrunk)" opacity=".55"/>';
  h+='<rect x="788" y="330" width="24" height="210" rx="12" fill="#efd9a6" stroke="#3a281b" stroke-width="3"/>';
  BR.forEach(b=>{h+='<path d="M'+b[0].join(' ')+'L'+b[1].join(' ')+'" stroke="#4a3526" stroke-width="18" stroke-linecap="round"/>'});
  const C=[[800,170,170],[650,230,120],[950,220,125],[720,110,120],[890,100,125],[800,60,110],[580,300,80],[1020,300,80],[800,270,120]];
  h+='<g id="rtCan">'+C.map(c=>'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="url(#rtLeaf)"/>').join('');
  let lv='';for(let i=0;i<120;i++){const c=C[i%C.length];const a=rr(0,6.28),d=rr(0,c[2]*.9);const x=(c[0]+Math.cos(a)*d).toFixed(0),y=(c[1]+Math.sin(a)*d).toFixed(0);lv+='<ellipse cx="'+x+'" cy="'+y+'" rx="9" ry="5" transform="rotate('+rr(0,180).toFixed(0)+' '+x+' '+y+')" fill="'+(i%3?'#6fae44':'#3f7a28')+'" opacity=".8"/>'}h+=lv+'</g>';
  h+='<g id="rtCloud" class="tapme"><g transform="translate(330 120)"><ellipse cx="0" cy="0" rx="120" ry="52" fill="#fff"/><circle cx="-50" cy="-30" r="50" fill="#fff"/><circle cx="30" cy="-46" r="62" fill="#fff"/><circle cx="90" cy="-10" r="44" fill="#fff"/><ellipse cx="0" cy="22" rx="130" ry="26" fill="#dfe8ef"/></g></g>';
  h+='<g transform="translate(1180 170) scale(.7)"><ellipse cx="0" cy="0" rx="120" ry="52" fill="#fff" opacity=".9"/><circle cx="-50" cy="-30" r="50" fill="#fff" opacity=".9"/><circle cx="30" cy="-46" r="62" fill="#fff" opacity=".9"/></g>';
  h+='<g id="rtRain"></g><g id="rtParts"></g><g id="rtVap"></g>';
  svg.innerHTML=h;
  onTap($('#rtCloud'),rain);$$('.rt-tip',svg).forEach(g=>onTap(g,()=>drink(+g.dataset.i)));}
 function path(i){const p=RP[i].slice().reverse();const b=BR[(i+count)%BR.length];return p.concat([[TX,540],[TX,330],b[0],b[1]])}
 function along(pts,t){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(l);L+=l}let d=t*L;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const f=d/seg[i];return[pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f]}d-=seg[i]}return pts[pts.length-1]}
 function say(t,speakIt=true){const s=$('#rtSay');s.innerHTML='<p>'+t+'</p>'+speakBtnHTML();const b=$('.mini-speak',s);onTap(b,()=>speak(t,b));if(speakIt)speak(t,b)}
 function rain(){if(raining)return;raining=performance.now();SFX.rain(2.6);$('#rtCloud').classList.remove('tapme');
  setTimeout(()=>{raining=0;moist=1;soak=RP.map(p=>p[p.length-1]).flatMap(t=>[0,1,2].map(()=>[t[0]+rr(-50,50),t[1]+rr(-40,30)]));
   $$('.rt-tip .gl',svg).forEach(g=>{g.setAttribute('opacity','1');g.parentNode.classList.add('tapme')});if(stage<1){stage=1;say('The soil is wet! Now tap a glowing root tip to drink.')}},2600);
  if(stage<1)say('Pitter-patter! Rain soaks down into the soil.',false)}
 function drink(i){if(moist<=0){SFX.knock();say('The soil is dry. Tap the rain cloud first!');return}SFX.slurp();moist=Math.max(0,moist-.1);
  const pts=path(i);for(let k=0;k<5;k++)parts.push({pts,t:-k*.06,sp:rr(.0045,.006)});
  if(stage<2){stage=2;say('Slurp! Tiny root hairs soak up the water. Watch it travel up through the sapwood, all the way to the leaves.')}
  if(moist<=0){$$('.rt-tip .gl',svg).forEach(g=>{g.setAttribute('opacity','0');g.parentNode.classList.remove('tapme')});$('#rtCloud').classList.add('tapme');setTimeout(()=>{if(CUR==='roots'&&moist<=0)toast('Thirsty! Tap the cloud for more rain.')},1800)}}
 function drinkAll(){if(moist<=0){rain();return}RP.forEach((_,i)=>setTimeout(()=>drink(i),i*160))}
 function tick(now){if(CUR!=='roots')return;const dt=Math.min(30,rLast?(now-rLast)/16.67:1);rLast=now;
  if(raining)for(let k=0;k<3;k++)drops.push({x:rr(230,450),y:150,v:rr(9,13)});
  let h='';drops=drops.filter(d=>{d.y+=d.v*dt;if(d.y>GY)return false;h+='<path d="M'+d.x.toFixed(0)+' '+d.y.toFixed(0)+'l-3 16" stroke="#5aa9df" stroke-width="4" stroke-linecap="round"/>';return true});$('#rtRain').innerHTML=h;
  $('#rtWet').setAttribute('opacity',(moist*.35).toFixed(2));
  $('#rtSoak').innerHTML=moist>0?soak.slice(0,Math.ceil(soak.length*moist)).map(p=>'<circle cx="'+p[0].toFixed(0)+'" cy="'+p[1].toFixed(0)+'" r="7" fill="#5aa9df" opacity=".85"/>').join(''):'';
  let ph='';parts=parts.filter(p=>{p.t+=p.sp*dt;if(p.t<0)return true;if(p.t>=1){count++;$('#rtMeter span').textContent=count;vapor.push({x:p.pts[p.pts.length-1][0]+rr(-40,40),y:p.pts[p.pts.length-1][1]-20,a:1});SFX.drip();
    if(count===5)say('Psst! Most of the water floats out of tiny holes in the leaves as invisible water vapor. As it leaves, it pulls more water up behind it, like sipping through a straw!');
    if(count===30)say('Wow! A big tree can drink a lot. A large oak can move about 40,000 gallons of water in a year. That could fill about two backyard swimming pools!');
    return false}const [x,y]=along(p.pts,p.t);ph+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="9" fill="#3d93c9" stroke="#fff" stroke-width="2.5"/>';return true});$('#rtParts').innerHTML=ph;
  let vh='';vapor=vapor.filter(v=>{v.y-=1.6*dt;v.a-=.012*dt;if(v.a<=0)return false;vh+='<circle cx="'+v.x.toFixed(0)+'" cy="'+v.y.toFixed(0)+'" r="'+(18+(1-v.a)*30).toFixed(0)+'" fill="#fff" opacity="'+(v.a*.45).toFixed(2)+'"/>';return true});$('#rtVap').innerHTML=vh;
  raf=requestAnimationFrame(tick)}
 function photo(kind){SFX.tap();const P={hairs:{t:'Root hairs',img:'roothair.jpg',p:'These are tiny seedlings. See the white fuzz on their roots? Those are root hairs, much thinner than the hair on your head. Plants have huge numbers of them near their root tips. They soak up water and the minerals in it, the way a sponge soaks up water.'},
   spread:{t:'Roots spread out',img:'roots.jpg',p:'Here a river washed the dirt away so we can see a tree\u2019s roots. Most tree roots grow in the top part of the soil, where they can find water and air. They spread out wide, often much wider than the branches above. Roots also hold the tree steady in the wind.'}}[kind];
  const c=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="pcard"><h2>'+P.t+' '+speakBtnHTML()+'</h2><div class="pimg"><figure><img src="assets/'+P.img+'" alt="'+P.t+'"></figure></div><p>'+P.p+'</p></div>','wide');const b=$('.mini-speak',c);onTap(b,()=>speak(P.t+'. '+P.p,b));speak(P.t+'. '+P.p,b)}
 $('#rtBar').innerHTML='<button class="bb go" id="rtRainB"><svg><use href="#i-rain"/></svg><b>Rain</b></button><button class="bb" id="rtDrinkB"><svg><use href="#i-drop"/></svg><b>Drink!</b></button><button class="bb" id="rtHairB"><svg><use href="#i-search"/></svg><b>Root hairs</b></button><button class="bb" id="rtSpreadB"><svg><use href="#i-root"/></svg><b>Real roots</b></button>';
 onTap($('#rtRainB'),rain);onTap($('#rtDrinkB'),drinkAll);onTap($('#rtHairB'),()=>photo('hairs'));onTap($('#rtSpreadB'),()=>photo('spread'));
 build();
 registerView('roots',{t:'Roots Drink',ico:'i-drop',help:'Roots grow under the ground. They drink water for the whole tree. Tap the rain cloud to water the soil, then tap the glowing root tips to drink.',
  enter(){rLast=0;fitSVG(svg,300,1300);if(!stage)say('Roots grow under the ground and drink water for the whole tree. Tap the rain cloud to water the soil.',false);cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},leave(){cancelAnimationFrame(raf)},fit(){fitSVG(svg,300,1300)}});
 return{rain,drink,drinkAll,photo,get count(){return count},get moist(){return moist}}})();
