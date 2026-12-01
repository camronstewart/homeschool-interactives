'use strict';
function defsWinter(svg){
  if($('#vfDefs',svg))return;
  const d=svgNS('defs',{id:'vfDefs'},svg);
  const sky=svgNS('linearGradient',{id:'skyWinter',x1:'0',y1:'0',x2:'0',y2:'1'},d);
  svgNS('stop',{offset:'0','stop-color':'#6a7d96'},sky);
  svgNS('stop',{offset:'.55','stop-color':'#b7c4d4'},sky);
  svgNS('stop',{offset:'1','stop-color':'#e4eaf0'},sky);
  const skyS=svgNS('linearGradient',{id:'skySpring',x1:'0',y1:'0',x2:'0',y2:'1'},d);
  svgNS('stop',{offset:'0','stop-color':'#7eb0d6'},skyS);
  svgNS('stop',{offset:'1','stop-color':'#dcecc8'},skyS);
  const gnd=svgNS('linearGradient',{id:'gndSnow',x1:'0',y1:'0',x2:'0',y2:'1'},d);
  svgNS('stop',{offset:'0','stop-color':'#f4f7fb'},gnd);
  svgNS('stop',{offset:'1','stop-color':'#c5d0dc'},gnd);
  const fire=svgNS('linearGradient',{id:'fireGrad',x1:'0',y1:'1',x2:'0',y2:'0'},d);
  svgNS('stop',{offset:'0','stop-color':'#7a1e0a'},fire);
  svgNS('stop',{offset:'.5','stop-color':'#e35a12'},fire);
  svgNS('stop',{offset:'1','stop-color':'#ffd56a'},fire);
  const wood=svgNS('linearGradient',{id:'logGrad',x1:'0',y1:'0',x2:'0',y2:'1'},d);
  svgNS('stop',{offset:'0','stop-color':'#8a5a32'},wood);
  svgNS('stop',{offset:'.45','stop-color':'#6a4224'},wood);
  svgNS('stop',{offset:'1','stop-color':'#3f2614'},wood);
  const bark=svgNS('linearGradient',{id:'endGrad',x1:'0',y1:'0',x2:'1',y2:'0'},d);
  svgNS('stop',{offset:'0','stop-color':'#5a3a22'},bark);
  svgNS('stop',{offset:'.5','stop-color':'#c4a078'},bark);
  svgNS('stop',{offset:'1','stop-color':'#4a2e18'},bark);
}
function winterSky(svg,season='winter'){
  defsWinter(svg);
  svgNS('rect',{x:-400,y:0,width:2400,height:1000,fill:season==='spring'?'url(#skySpring)':'url(#skyWinter)'},svg);
  if(season==='winter'){
    // pale sun
    svgNS('circle',{cx:1280,cy:140,r:46,fill:'#f0e2b8',opacity:'.85'},svg);
    // distant hills
    svgNS('path',{d:'M-200 430 C 200 360 400 400 700 370 C 980 340 1100 400 1400 360 C 1600 330 1800 380 2000 350 L 2000 620 L -200 620 Z',fill:'#8b9aab'},svg);
    svgNS('path',{d:'M-200 500 C 150 450 500 520 820 470 C 1100 430 1400 500 2000 460 L 2000 720 L -200 720 Z',fill:'#9aa8b8'},svg);
  }else{
    svgNS('circle',{cx:1280,cy:150,r:52,fill:'#ffe28a'},svg);
    svgNS('path',{d:'M-200 430 C 200 360 400 400 700 370 C 980 340 1100 400 1400 360 C 1600 330 1800 380 2000 350 L 2000 620 L -200 620 Z',fill:'#7a9a6a'},svg);
    svgNS('path',{d:'M-200 500 C 150 450 500 520 820 470 C 1100 430 1400 500 2000 460 L 2000 720 L -200 720 Z',fill:'#8faf74'},svg);
  }
}
function snowGround(svg,y=620,season='winter'){
  svgNS('path',{d:`M-400 ${y} C 200 ${y-40} 700 ${y+20} 1100 ${y-30} C 1400 ${y-60} 1800 ${y} 2000 ${y-20} L 2000 1100 L -400 1100 Z`,fill:season==='spring'?'#6d8f4e':'url(#gndSnow)'},svg);
  if(season==='winter'){
    svgNS('path',{d:`M-400 ${y+40} C 400 ${y+10} 900 ${y+70} 2000 ${y+20} L 2000 1100 L -400 1100 Z`,fill:'#dce3ec',opacity:'.8'},svg);
  }
}
function distantHuts(svg,y=560){
  const spots=[[180,y,0.35],[320,y+8,0.28],[1480,y-4,0.32]];
  spots.forEach(([x,yy,s])=>{
    const g=svgNS('g',{transform:`translate(${x} ${yy}) scale(${s})`},svg);
    svgNS('polygon',{points:'-80,-90 0,-160 80,-90 80,40 -80,40',fill:'#4a3424'},g);
    svgNS('rect',{x:-80,y:-90,width:160,height:130,fill:'#5a4030'},g);
    svgNS('rect',{x:-18,y:-20,width:36,height:60,fill:'#2a2018'},g);
  });
}
function drawLog(parent,x,y,w,h,opts={}){
  const g=svgNS('g',{class:opts.cls||''},parent);
  const r=h/2;
  svgNS('rect',{x,y,width:w,height:h,rx:r,fill:opts.fill||'url(#logGrad)',stroke:opts.stroke||'#3a2414','stroke-width':1.2},g);
  // bark lines
  for(let i=1;i<5;i++)svgNS('line',{x1:x+r+10,y1:y+h*(i/6),x2:x+w-r-10,y2:y+h*(i/6)+rnd(-1,1),stroke:'#4a301c','stroke-width':.8,opacity:'.35'},g);
  if(opts.snow)svgNS('ellipse',{cx:x+w/2,cy:y+2,rx:w*0.42,ry:3.2,fill:'#f6f8fb',opacity:'.85'},g);
  if(opts.end!== 'none'){
    const ex=opts.end==='left'?x+r:x+w-r;
    svgNS('ellipse',{cx:ex,cy:y+r,rx:r*0.95,ry:r,fill:'url(#endGrad)',stroke:'#3a2414','stroke-width':1},g);
    svgNS('ellipse',{cx:ex,cy:y+r,rx:r*0.35,ry:r*0.38,fill:'#2e1c10',opacity:'.45'},g);
    svgNS('ellipse',{cx:ex-r*0.2,cy:y+r-r*0.2,rx:r*0.18,ry:r*0.16,fill:'#e8d0a8',opacity:'.35'},g);
  }
  return g;
}
/* st: {logs:0-6, roof:0-3, door:0/1, chimney:0/1, chink:Set of ids, fire, smoke, interior} */
function drawHut(parent, st={}, ox=800, oy=780){
  const g=svgNS('g',{id:'theHut',transform:`translate(${ox} ${oy})`},parent);
  const rows=st.logs||0;
  const logH=28, wallW=420, wallH=6*logH, left=-wallW/2;
  // floor / pad
  svgNS('ellipse',{cx:0,cy:16,rx:280,ry:28,fill:'#d8c8a8',opacity:'.5'},g);
  // chimney behind / to the right, first so logs overlap
  if(st.chimney){
    const ch=svgNS('g',{transform:'translate(200 -210)'},g);
    svgNS('rect',{x:0,y:0,width:54,height:230,rx:4,fill:'#8a7a6a',stroke:'#4a3a30','stroke-width':2},ch);
    for(let i=0;i<8;i++)svgNS('rect',{x:2,y:10+i*26,width:50,height:12,rx:1,fill:i%2?'#7a6a5a':'#9a8a7a',opacity:'.7'},ch);
    svgNS('rect',{x:-6,y:-18,width:66,height:22,rx:2,fill:'#6a5a4a'},ch);
    if(st.smoke||st.fire){
      const sm=svgNS('g',{opacity:'.7'},ch);
      svgNS('ellipse',{cx:27,cy:-40,rx:16,ry:22,fill:'#c5c8ce'},sm);
      svgNS('ellipse',{cx:40,cy:-70,rx:20,ry:26,fill:'#d5d8de',opacity:'.8'},sm);
      svgNS('ellipse',{cx:18,cy:-100,rx:24,ry:28,fill:'#e0e3e8',opacity:'.6'},sm);
    }
  }
  // back wall suggestion
  if(rows>0)svgNS('rect',{x:left+20,y:-wallH-20,width:wallW-20,height:wallH-20,fill:'#4a3220'},g);
  // stacked front logs
  const nShow=Math.min(rows,6);
  for(let i=0;i<nShow;i++){
    const y=-26-i*logH;
    const lg=drawLog(g,left,y,wallW,logH,{snow:i===nShow-1&&!st.roof,cls:'log-drop',end:'right'});
    // left end
    svgNS('ellipse',{cx:left+14,cy:y+logH/2,rx:13,ry:14,fill:'url(#endGrad)',stroke:'#3a2414','stroke-width':1},g);
  }
  // chink gaps on front
  if(nShow>=2){
    const gaps=st.chink||new Set();
    let gi=0;
    for(let i=0;i<nShow-1;i++){
      for(let k=0;k<3;k++){
        const id='g'+gi++;
        // skip the center gap on the lower joints, where the door sits
        if(k===1 && i<3) continue;
        const x=left+60+k*125;
        const y=-26-i*logH-4;
        const filled=gaps.has(id);
        // large invisible hit target
        svgNS('rect',{class:'hit chink'+(filled?' packed':''),id,'data-id':id,x:x-4,y:y-10,width:100,height:24,rx:4,fill:'transparent',cursor:'pointer'},g);
        svgNS('rect',{'data-id':id,x,y,width:92,height:8,rx:3,fill:filled?'#8a6a3a':(st.chinking?'#f0d56a':'#2a1c10'),opacity:filled?1:(st.chinking?.95:.55),style:'pointer-events:none'},g);
        if(st.chinking&&!filled){
          svgNS('circle',{class:'hs-ring',cx:x+46,cy:y+4,r:16},g);
        }
      }
    }
  }
  // side wall receding (right)
  if(nShow>0){
    const side=svgNS('g',{},g);
    for(let i=0;i<nShow;i++){
      const y=-26-i*logH;
      svgNS('polygon',{points:`${left+wallW} ${y} ${left+wallW+90} ${y-30} ${left+wallW+90} ${y-30+logH} ${left+wallW} ${y+logH}`,fill:i%2?'#5a3a22':'#6a4628',stroke:'#3a2414','stroke-width':.8},side);
    }
  }
  // gable + roof
  if(st.roof>0){
    const top=-26-nShow*logH;
    // gable triangle
    svgNS('polygon',{points:`${left} ${top+8} 0 ${top-110} ${left+wallW} ${top+8}`,fill:'#5c3e26',stroke:'#3a2414'},g);
    // roof planes
    const snow=st.roof>=2;
    svgNS('polygon',{points:`${left-20} ${top+16} 0 ${top-128} ${left+wallW+16} ${top+16} ${left+wallW+50} ${top+8} 0 ${top-150} ${left-50} ${top+8}`,fill:snow?'#eef2f6':'#6a4a2c',stroke:'#3a2414','stroke-width':2},g);
    if(st.roof>=2){
      // shake lines
      for(let i=0;i<6;i++)svgNS('line',{x1:left-30+i*20,y1:top+8-i*8,x2:0,y2:top-128-i*2,stroke:'#cfd6e0','stroke-width':1.2,opacity:'.6'},g);
    }
    if(st.roof>=3){
      svgNS('polygon',{points:`${left-50} ${top+8} 0 ${top-150} ${left-20} ${top+16}`,fill:'#dfe5ee',opacity:'.9'},g);
    }
  }
  // door
  if(st.door){
    const dy=-26-3*logH;
    svgNS('rect',{x:-36,y:dy,width:72,height:3*logH+20,rx:2,fill:'#3a2818',stroke:'#2a1c10','stroke-width':2},g);
    svgNS('rect',{x:-30,y:dy+6,width:28,height:3*logH+8,rx:1,fill:'#5a3c24'},g);
    svgNS('rect',{x:2,y:dy+6,width:28,height:3*logH+8,rx:1,fill:'#523820'},g);
    svgNS('circle',{cx:26,cy:dy+70,r:4,fill:'#c4a056'},g);
  }
  // interior peek
  if(st.interior){
    // 12 simple bunk marks on a floor plan inset? drawn as bedrolls beside hut
    for(let i=0;i<12;i++){
      const col=i%4, row=Math.floor(i/4);
      svgNS('rect',{x:-200+col*28,y:40+row*16,width:22,height:10,rx:3,fill:'#6a3a2a',opacity:'.85'},g);
    }
  }
  if(st.fire){
    drawFire(g,-180,-40,1);
  }
  return g;
}
function drawFire(parent,x,y,s=1){
  const g=svgNS('g',{class:'flame',transform:`translate(${x} ${y}) scale(${s})`},parent);
  svgNS('ellipse',{cx:0,cy:16,rx:36,ry:10,fill:'#f4c26a',opacity:'.35'},g);
  svgNS('path',{d:'M-18 20 C -20 -10 -6 -28 0 -44 C 4 -20 8 -10 18 20 Z',fill:'url(#fireGrad)'},g);
  svgNS('path',{d:'M-8 20 C -8 -4 0 -18 2 -30 C 6 -10 8 0 10 20 Z',fill:'#ffe08a',opacity:'.85'},g);
  // logs
  svgNS('rect',{x:-28,y:14,width:40,height:9,rx:4,fill:'#4a2e18',transform:'rotate(-18 0 18)'},g);
  svgNS('rect',{x:-12,y:14,width:40,height:9,rx:4,fill:'#3a2414',transform:'rotate(16 8 18)'},g);
  return g;
}
function drawTree(parent,x,y,s=1,cut=false){
  const g=svgNS('g',{class:'hit tree'+(cut?' cut':''),transform:`translate(${x} ${y}) scale(${s})`,'data-cut':cut?1:0},parent);
  svgNS('rect',{x:-11,y:-30,width:22,height:90,rx:3,fill:'#4a321e'},g);
  if(!cut){
    const layers=[[0,-40,70,50,'#1e3a28'],[0,-80,56,44,'#244a30'],[0,-118,40,38,'#2c5a38']];
    layers.forEach(([cx,cy,w,h,col])=>{
      svgNS('polygon',{points:`${cx},${cy-h} ${cx-w},${cy+h*.45} ${cx+w},${cy+h*.45}`,fill:col,stroke:'#163022','stroke-width':2},g);
      // snow on the upper edges
      svgNS('polygon',{points:`${cx},${cy-h} ${cx-w*.45},${cy-h*.25} ${cx+w*.45},${cy-h*.25}`,fill:'#f4f7fb',opacity:'.85'},g);
    });
    svgNS('circle',{class:'hs-ring',cx:0,cy:-80,r:40},g);
  }else{
    svgNS('polygon',{points:'-11,-30 11,-30 0,-16',fill:'#6a4a2c'},g);
    svgNS('polygon',{points:'30,10 110,40 100,70 20,40',fill:'#244a30',stroke:'#163022','stroke-width':2},g);
    svgNS('polygon',{points:'40,8 80,12 70,22 38,16',fill:'#f4f7fb',opacity:'.8'},g);
  }
  return g;
}
function drawSock(parent,x,y,holes=[]){
  const g=svgNS('g',{transform:`translate(${x} ${y})`},parent);
  svgNS('path',{d:'M-30 -80 h40 v70 c0 10 4 18 18 30 c12 10 20 24 20 38 a28 28 0 1 1 -56 0 c0 -12 0 -20 -8 -30 c-10 -14 -14 -28 -14 -40 z',fill:'#c4d0dc',stroke:'#6a7380','stroke-width':3},g);
  svgNS('path',{d:'M-30 -80 h40 v14 h-40z',fill:'#8a2a2a'},g);
  holes.forEach((h,i)=>{
    if(h.open){
      svgNS('ellipse',{class:'hit hole','data-i':i,cx:h.x,cy:h.y,rx:12,ry:10,fill:'#3a2418',stroke:'#c45a1a','stroke-width':3},g);
      svgNS('circle',{class:'hs-ring',cx:h.x,cy:h.y,r:16},g);
    }else{
      // stitches
      svgNS('path',{d:`M${h.x-10} ${h.y} l8 -6 l8 6 l-8 6 z`,fill:'none',stroke:'#5a2a2a','stroke-width':2.5,stroke:'#6a2030'},g);
      svgNS('path',{d:`M${h.x-8} ${h.y-4} l16 8 M${h.x-8} ${h.y+4} l16 -8`,stroke:'#6a2030','stroke-width':2},g);
    }
  });
  return g;
}
function drawShoe(parent,x,y,fixed=false){
  const g=svgNS('g',{transform:`translate(${x} ${y})`},parent);
  svgNS('path',{d:'M-60 10 C -60 -10 -20 -22 10 -18 C 40 -14 70 -4 80 10 C 84 18 70 28 -40 28 C -60 28 -64 20 -60 10 Z',fill:'#5a3a22',stroke:'#2a1c10','stroke-width':3},g);
  svgNS('path',{d:'M-50 8 C -40 -16 -10 -20 10 -16 L 10 12 L -52 16 Z',fill:'#6a4a2c'},g);
  if(!fixed){
    svgNS('circle',{class:'hit sole',cx:20,cy:28,r:36,fill:'transparent',cursor:'pointer'},g);
    svgNS('path',{d:'M-40 26 C 0 34 50 28 78 14 L 70 32 C 40 40 0 42 -44 34 Z',fill:'#3a2414',stroke:'#c45a1a','stroke-width':3,style:'pointer-events:none'},g);
    svgNS('circle',{class:'hs-ring',cx:20,cy:28,r:28},g);
  }else{
    svgNS('path',{d:'M-40 26 C 0 30 50 24 78 12 L 74 22 C 40 32 0 34 -44 30 Z',fill:'#4a2e1a'},g);
    // stitches
    for(let i=0;i<6;i++)svgNS('line',{x1:-30+i*18,y1:24,x2:-26+i*18,y2:30,stroke:'#c4a078','stroke-width':2},g);
  }
  return g;
}
/* pose: attention, shoulder, ready, march, halt, face, rest */
function drawSoldier(parent,pose='attention',x=800,y=820,s=1,opts={}){
  const g=svgNS('g',{class:'soldier '+(opts.cls||''),transform:`translate(${x} ${y}) scale(${s})`},parent);
  const face = pose==='face';
  // shadow
  svgNS('ellipse',{cx:0,cy:8,rx:46,ry:12,fill:'#000',opacity:'.18'},g);
  // boots
  if(pose==='march'){
    svgNS('rect',{x:-22,y:-8,width:16,height:18,rx:3,fill:'#1a1410',transform:'rotate(-25 -14 0)'},g);
    svgNS('rect',{x:6,y:-4,width:16,height:18,rx:3,fill:'#1a1410',transform:'rotate(20 14 4)'},g);
    g.classList.add('marching');
  }else{
    svgNS('rect',{x:-22,y:-6,width:16,height:16,rx:3,fill:'#1a1410'},g);
    svgNS('rect',{x:6,y:-6,width:16,height:16,rx:3,fill:'#1a1410'},g);
  }
  // legs / breeches
  svgNS('rect',{x:-20,y:-70,width:16,height:66,rx:6,fill:'#d4b483'},g);
  svgNS('rect',{x:4,y:-70,width:16,height:66,rx:6,fill:'#d4b483'},g);
  // gaiters
  svgNS('rect',{x:-20,y:-28,width:16,height:26,rx:2,fill:'#2a2a28'},g);
  svgNS('rect',{x:4,y:-28,width:16,height:26,rx:2,fill:'#2a2a28'},g);
  // body / coat
  const coat=svgNS('path',{d:'M-28 -78 C -32 -140 32 -140 28 -78 L 22 -70 L -22 -70 Z',fill:'#2a4a6e',stroke:'#1a2a40','stroke-width':2},g);
  // facings
  svgNS('path',{d:'M-8 -140 L 0 -78 L 8 -140',fill:'#8c2a2a'},g);
  svgNS('rect',{x:-10,y:-120,width:20,height:36,rx:2,fill:'#eee3c8'},g); // waistcoat
  // cross belts
  svgNS('path',{d:'M-16 -130 L 18 -78',stroke:'#eee8d8','stroke-width':4},g);
  svgNS('path',{d:'M16 -130 L -18 -78',stroke:'#eee8d8','stroke-width':4},g);
  // head
  const hx=face?10:0;
  svgNS('circle',{cx:hx,cy:-160,r:20,fill:'#e8c8a0'},g);
  // tricorn
  svgNS('path',{d:`M${hx-30} -168 Q ${hx} -186 ${hx+30} -168 L ${hx+22} -160 L ${hx-22} -160 Z`,fill:'#1a1a18'},g);
  svgNS('path',{d:`M${hx-28} -170 Q ${hx} -178 ${hx+8} -168`,fill:'#2a2a28'},g);
  // cockade
  svgNS('circle',{cx:hx+16,cy:-172,r:4,fill:'#c0a050'},g);
  // hair queue
  svgNS('path',{d:`M${hx+16} -150 q 10 8 6 24`,fill:'none',stroke:'#3a2a1c','stroke-width':5,stroke:'#3a2a1c','stroke-linecap':'round'},g);
  // musket
  const musket=(gx,gy,rot,len=160)=>{
    const m=svgNS('g',{transform:`translate(${gx} ${gy}) rotate(${rot})`},g);
    svgNS('rect',{x:0,y:-4,width:len,height:8,rx:2,fill:'#4a321c'},m);
    svgNS('rect',{x:len-24,y:-3,width:28,height:6,rx:1,fill:'#6a6a68'},m);
    svgNS('rect',{x:40,y:-7,width:10,height:14,fill:'#3a3a38'},m);
  };
  if(pose==='shoulder'||pose==='halt'){musket(-36,-130,-80,170)}
  else if(pose==='ready'){musket(-10,-150,-10,170)}
  else if(pose==='rest'||pose==='attention'){musket(28,-70,8,150)}
  else if(pose==='march'){musket(-36,-120,-70,170)}
  else if(pose==='face'){musket(30,-130,-60,170)}
  else {musket(28,-70,8,150)}
  // arms
  if(pose==='ready'){
    svgNS('rect',{x:-6,y:-130,width:14,height:50,rx:6,fill:'#2a4a6e',transform:'rotate(-70 -6 -130)'},g);
    svgNS('rect',{x:-2,y:-128,width:14,height:48,rx:6,fill:'#2a4a6e',transform:'rotate(20 -2 -128)'},g);
  }else if(pose==='shoulder'||pose==='march'||pose==='halt'){
    svgNS('rect',{x:-28,y:-128,width:14,height:54,rx:6,fill:'#2a4a6e',transform:'rotate(15 -28 -128)'},g);
    svgNS('rect',{x:14,y:-128,width:14,height:50,rx:6,fill:'#2a4a6e',transform:'rotate(-8 14 -128)'},g);
  }else{
    svgNS('rect',{x:-30,y:-128,width:14,height:54,rx:6,fill:'#2a4a6e',transform:'rotate(8 -30 -128)'},g);
    svgNS('rect',{x:16,y:-128,width:14,height:54,rx:6,fill:'#2a4a6e',transform:'rotate(-8 16 -128)'},g);
  }
  return g;
}
function drawFish(parent,x,y,s=1,flip=false){
  const wrap=svgNS('g',{class:'hit fish-hit',transform:`translate(${x} ${y}) scale(${flip?-s:s},${s})`},parent);
  const g=svgNS('g',{class:'fish'},wrap);
  svgNS('ellipse',{cx:2,cy:4,rx:44,ry:18,fill:'#0a2030',opacity:'.35'},g);
  svgNS('ellipse',{cx:0,cy:0,rx:42,ry:16,fill:'#dfe6ee',stroke:'#1a2a38','stroke-width':3},g);
  svgNS('polygon',{points:'-40 0 -68 -18 -58 0 -68 18',fill:'#b8c4d0',stroke:'#1a2a38','stroke-width':2},g);
  svgNS('polygon',{points:'8 -16 24 -30 20 -12',fill:'#9aabba',stroke:'#1a2a38','stroke-width':2},g);
  svgNS('polygon',{points:'4 14 18 26 16 12',fill:'#9aabba',stroke:'#1a2a38','stroke-width':2},g);
  svgNS('circle',{cx:24,cy:-3,r:3,fill:'#1a1a18'},g);
  svgNS('circle',{cx:23,cy:-4,r:1,fill:'#fff'},g);
  svgNS('path',{d:'M-8 6 q 18 10 32 0',fill:'none',stroke:'#6a7a88','stroke-width':2},g);
  return wrap;
}
function drawFlag(parent,x,y,kind='us',s=1){
  const g=svgNS('g',{transform:`translate(${x} ${y}) scale(${s})`},parent);
  svgNS('rect',{x:0,y:0,width:5,height:160,fill:'#d8c49a'},g);
  if(kind==='us'){
    // Grand Union / early stars? 13-star Betsy-style simplified
    svgNS('rect',{x:5,y:0,width:90,height:56,fill:'#6a0f16'},g);
    for(let i=0;i<7;i++)svgNS('rect',{x:5,y:i*8,width:90,height:4,fill:i%2?'#6a0f16':'#f2efe6'},g);
    svgNS('rect',{x:5,y:0,width:36,height:28,fill:'#1c3a6e'},g);
    for(let i=0;i<13;i++){
      const a=i/13*Math.PI*2-Math.PI/2;
      svgNS('circle',{cx:23+Math.cos(a)*10,cy:14+Math.sin(a)*8,r:1.4,fill:'#f2efe6'},g);
    }
  }else{
    // white Bourbon flag with gold fleur-de-lis (simplified royal France)
    svgNS('rect',{x:5,y:0,width:90,height:56,fill:'#f2efe6',stroke:'#c0b8a0','stroke-width':1},g);
    const fleur=(fx,fy)=>{
      svgNS('path',{d:`M${fx} ${fy-10} c 2 4 6 6 6 10 c 0 4 -4 4 -6 2 c -2 2 -6 2 -6 -2 c 0 -4 4 -6 6 -10 z`,fill:'#c4a035'},g);
    };
    fleur(28,28);fleur(50,22);fleur(72,28);
  }
  return g;
}
