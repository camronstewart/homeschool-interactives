'use strict';
/* A TREE AS OLD AS... */
const AGEV=(()=>{
 const cv=$('#agCanvas');const NOW=2026;
 const P=[
  {k:'theo',name:'Theo',n:2,y:2024,av:'T',col:'#f6c9a8',say:'A tree that sprouted the year Theo was born would have 2 rings now, one for each year. Count them!'},
  {k:'luke',name:'Luke',n:4,y:2022,av:'L',col:'#a8d8f0',say:'A tree as old as Luke has 4 rings. Count them from the middle out!'},
  {k:'ian',name:'Ian',n:6,y:2020,av:'I',col:'#b9e3a0',say:'A tree as old as Ian has 6 rings. One ring for every year of growing.'},
  {k:'eliza',name:'Eliza',n:8,y:2018,av:'E',col:'#f3b8c8',say:'A tree as old as Eliza has 8 rings. Can you find the thin, dry years?'},
  {k:'mom',name:'Mom',n:33,y:1993,av:'M',col:'#e8c46a',say:'Mom was born in 1993. A tree that sprouted that year would have 33 rings. That is about 4 times as old as Eliza!'},
  {k:'dad',name:'Dad',n:34,y:1992,av:'D',col:'#c7b2e8',say:'Dad was born in 1992. A tree that sprouted that year would have 34 rings.'},
  {k:'pioneer',name:'Pioneers',n:179,y:1847,ico:'i-wagon',col:'#d9a36a',num:'about 180',say:'In July 1847, the first pioneer company came into the Salt Lake Valley. A tree that sprouted that year would have about 180 rings today. That is about 22 times as old as Eliza!'},
  {k:'gw',name:'George Washington',n:294,y:1732,ico:'i-hat',col:'#9ab3d6',num:'about 294',say:'George Washington was born in 1732. A tree that sprouted that year would have about 294 rings. Some trees alive today are even older than that!'},
  {k:'jesus',name:'Jesus\u2019 birth',n:2000,y:0,ico:'i-star',col:'#ffe08a',num:'about 2,000',say:'Jesus was born in Bethlehem about 2,000 years ago. A tree that sprouted then would have about 2,000 rings! A few giant sequoias and bristlecone pines alive today are even older.'},
  {k:'meth',name:'Methuselah',n:4850,y:-2830,ico:'i-pine',col:'#b7d39a',num:'about 4,850',say:'Methuselah, a bristlecone pine in California, is about 4,850 years old. When Jesus was born, Methuselah was already about 2,800 years old! Its rings are so thin you would need a magnifying glass to count them.'}];
 let cur=-1;
 function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647}}
 function pick(i){cur=i;const p=P[i];SFX.tap();$$('.ag-p').forEach((b,j)=>b.classList.toggle('on',j===i));
  const r=rnd(77+i*13);const ws=Array.from({length:p.n},(_,k)=>k<2?1.2:.45+r()*.95);
  if(p.k==='eliza'){ws[3]=.42;ws[6]=.45}
  const bx=$('#agBox'),pw=bx.parentNode.getBoundingClientRect();const sz=Math.max(160,Math.floor(Math.min(pw.width-24,pw.height-24)));bx.style.width=bx.style.height=sz+'px';bx.style.flex='none';
  const S=Math.max(240,Math.min(1000,Math.round(sz*Math.min(2,devicePixelRatio||1))));
  const m=WOOD.make({seed:31+i,widths:ws,pal:p.k==='meth'?'old':p.n>30?'oak':'pine',heart:p.n>100?.72:p.n>30?.6:0,cracks:p.n>30?3:1});
  const g=WOOD.render(m,cv,S);
  if(p.n<=8){const c=cv.getContext('2d');c.font='900 '+Math.round(S/20)+'px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';for(let k=0;k<p.n;k++){const [x,y]=WOOD.ringMid(m,g,k,-Math.PI*.3+(k%2?.14:-.14));c.fillStyle='rgba(20,30,20,.85)';c.beginPath();c.arc(x,y,S/30,0,7);c.fill();c.fillStyle='#ffe08a';c.fillText(String(k+1),x,y+1)}}
  $('#agBig').innerHTML='<b>'+(p.num||p.n)+'</b><small>rings</small>';$('#agBig').style.top=p.n<=8?'auto':'50%';$('#agBig').style.bottom=p.n<=8?'-6px':'auto';$('#agBig').style.transform=p.n<=8?'translateX(-50%)':'translate(-50%,-50%)';
  const s=$('#agSay');s.innerHTML='<p>'+p.say+'</p>'+speakBtnHTML();const b=$('.mini-speak',s);onTap(b,()=>speak(p.say,b));speak(p.say,b);
  line(i);if(p.n<=8)SFX.count(p.n);else if(p.n>1000)SFX.yay()}
 function line(i){const x0=-2900,x1=NOW;const pos=y=>((y-x0)/(x1-x0)*100);let h='<div class="ax"></div>';
  P.forEach((p,j)=>{if(j<4&&j!==i)return;h+='<i class="'+(j===i?'on':'')+'" style="left:'+pos(p.y).toFixed(2)+'%"></i>'});
  h+='<span style="left:'+pos(-2830).toFixed(1)+'%;transform:none">Methuselah sprouts</span><span style="left:'+pos(0).toFixed(1)+'%">Jesus</span><span class="now">Today</span>';
  $('#agLine').innerHTML=h}
 $('#agGrid').innerHTML=P.map((p,i)=>'<button class="ag-p" data-i="'+i+'"><span class="av" style="background:'+p.col+'">'+(p.ico?'<svg><use href="#'+p.ico+'"/></svg>':p.av)+'</span><b>'+p.name+'</b><small>'+(p.num||p.n)+'</small></button>').join('');
 $$('.ag-p').forEach(b=>onTap(b,()=>pick(+b.dataset.i)));
 registerView('age',{t:'As Old As\u2026',ico:'i-hour',help:'How many rings would a tree have if it were as old as you? Tap a person to find out. Then try Mom and Dad, the pioneers, and the oldest tree of all.',
  enter(){requestAnimationFrame(()=>{if(cur<0){cur=2;pickQuiet(2)}else pickQuiet(cur)})},fit(){if(CUR==='age')pickQuiet(cur)}});
 function pickQuiet(i){const sp=window.speak;window.speak=()=>{};const t=SFX.tap,c=SFX.count,y=SFX.yay;SFX.tap=SFX.count=SFX.yay=()=>{};try{pick(i)}finally{window.speak=sp;SFX.tap=t;SFX.count=c;SFX.yay=y}}
 return{pick,P}})();
