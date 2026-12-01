'use strict';
/* Ride the Canals — oar-drag a gondola along the 1729 map */
const MAP_W=1590, MAP_H=1510;
const N={
  chiara:{x:12.6,y:47.7},
  upperM:{x:28.0,y:47.2},
  upperE:{x:40.9,y:49.0},
  midN:{x:42.8,y:53.0},
  rialto:{x:39.0,y:58.0},
  midS:{x:36.5,y:66.2},
  lowerW:{x:37.7,y:70.9},
  salute2:{x:47.2,y:71.5},
  grand:{x:56.6,y:71.5},
  basin:{x:62.9,y:68.9},
  mark:{x:67.9,y:63.6},
  palace:{x:71.7,y:65.6},
  squero:{x:37.7,y:75.5},
  fonda:{x:50.3,y:45.0},
  lagoon1:{x:51.5,y:28.0},
  murano:{x:52.0,y:13.9},
  lagoon2:{x:65.0,y:11.5},
  burano:{x:78.0,y:8.6}
};
const EDGES=[
  ['chiara','upperM'],['upperM','upperE'],['upperE','midN'],['midN','rialto'],
  ['rialto','midS'],['midS','lowerW'],['lowerW','salute2'],['salute2','grand'],
  ['grand','basin'],['basin','mark'],['mark','palace'],
  ['lowerW','squero'],['upperE','fonda'],['midN','fonda'],
  ['fonda','lagoon1'],['lagoon1','murano'],['murano','lagoon2'],['lagoon2','burano']
];
const STOPS=[
  {id:'grand',name:'Grand Canal',img:'assets/hero.jpg',
    say:'This is the Grand Canal, the main street of Venice — only it is made of water. Painters like Canaletto sat here and painted the church of Santa Maria della Salute, with its big white dome, and all the boats going by.',
    go:null},
  {id:'rialto',name:'Rialto Bridge',img:'assets/rialto.jpg',
    say:'The Rialto is the oldest bridge across the Grand Canal. For hundreds of years it was the only place to walk from one side to the other. Shops still sit on the bridge. Francesco Guardi painted it too, with gondolas slipping underneath.',
    go:null,img2:'assets/guardi-rialto.jpg'},
  {id:'mark',name:"St. Mark's Square",img:'assets/piazza.jpg',
    say:"St. Mark's Square is the heart of Venice. The basilica shines with gold mosaics. The tall bell tower watches over the pigeons. Step ashore to look closer.",
    go:'mark'},
  {id:'palace',name:"Doge's Palace",img:'assets/molo.jpg',
    say:"The Doge was the leader of Venice. His pink palace stands by the water, next to a small covered bridge — the Bridge of Sighs. Step ashore to go inside the story.",
    go:'palace'},
  {id:'murano',name:'Murano',img:'assets/glassblower.jpg',
    say:'We have crossed the lagoon to Murano, the island of glass. For hundreds of years, the glassmakers have kept their fire burning here. Step ashore to blow a piece of glass.',
    go:'murano'},
  {id:'burano',name:'Burano',img:'assets/burano2.jpg',
    say:'Burano is a little island of fishermen. The houses are painted bright colors — red, blue, yellow, pink — so a boat can find home even in the fog. Step ashore to paint a house.',
    go:'burano'},
  {id:'squero',name:'The Gondola Yard',img:'assets/squero.jpg',
    say:'This is a squero, a little wooden yard where gondolas are built and repaired. A gondola is not straight — it is built a little lopsided on purpose. Step ashore to see why, and how Venice itself stands on water.',
    go:'built'}
];

const adj={};Object.keys(N).forEach(k=>adj[k]=[]);
EDGES.forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});

function nodePx(id){const n=N[id];return {x:n.x/100*MAP_W,y:n.y/100*MAP_H,id}}
function distN(a,b){const A=N[a],B=N[b];const dx=(A.x-B.x),dy=(A.y-B.y)*MAP_H/MAP_W;return Math.hypot(dx,dy)}
function shortest(from,to){
  if(from===to)return [from];
  const q=[from],prev={[from]:null};
  while(q.length){
    const u=q.shift();
    for(const v of adj[u]){if(v in prev)continue;prev[v]=u;if(v===to){const path=[];let x=to;while(x){path.push(x);x=prev[x]}path.reverse();return path}q.push(v)}
  }
  return [from];
}

const Ride={
  at:'grand', dest:null, route:[], ri:0, // ri = index on route, boat between route[ri] and route[ri+1]
  t:0, // 0-1 along current segment
  x:0,y:0,ang:0,
  seen:Object.create(null),
  arriving:null,
  dragging:false
};

function boatPos(){
  if(!Ride.route.length){const p=nodePx(Ride.at);return {x:p.x,y:p.y,ang:Ride.ang}}
  const a=nodePx(Ride.route[Ride.ri]||Ride.at);
  const b=nodePx(Ride.route[Math.min(Ride.ri+1,Ride.route.length-1)]);
  const t=Ride.t;
  const x=lerp(a.x,b.x,t),y=lerp(a.y,b.y,t);
  const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  return {x,y,ang};
}

function setDest(id){
  const from=Ride.route[Ride.ri]||Ride.at;
  // if mid-segment, start from current node
  const path=shortest(from,id);
  Ride.dest=id;Ride.route=path;Ride.ri=0;Ride.t=0;
  $$('.rd-pin').forEach(p=>p.classList.toggle('target',p.dataset.id===id));
  const s=STOPS.find(s=>s.id===id);
  if(s)$('#rdHint').textContent='Row toward '+s.name+'. Drag the oar!';
}

function advance(distPct){
  // distPct is in map-percent units (~1 is a short stroke)
  if(!Ride.route.length||Ride.route.length<2){
    if(Ride.dest&&Ride.at===Ride.dest){arrive(Ride.dest);return}
    return;
  }
  let left=distPct;
  while(left>0&&Ride.ri<Ride.route.length-1){
    const a=Ride.route[Ride.ri],b=Ride.route[Ride.ri+1];
    const seg=Math.max(0.001,distN(a,b));
    const remain=(1-Ride.t)*seg;
    if(left<remain){Ride.t+=left/seg;left=0}
    else{left-=remain;Ride.ri++;Ride.t=0;Ride.at=b}
  }
  if(Ride.ri>=Ride.route.length-1){
    Ride.at=Ride.route[Ride.route.length-1];Ride.t=0;Ride.route=[Ride.at];
    if(Ride.dest&&Ride.at===Ride.dest)arrive(Ride.dest);
  }
  placeBoat();
}

function arrive(id){
  if(Ride.arriving===id)return;
  Ride.arriving=id;Ride.seen[id]=true;
  SFX.dock();
  const s=STOPS.find(x=>x.id===id);if(!s)return;
  const pin=$(`.rd-pin[data-id="${id}"]`);if(pin)pin.classList.add('seen');
  const card=$('#rdCard');
  card.hidden=false;$('#rdHint').textContent='You have arrived!';
  card.innerHTML=`<div class="pic" style="background-image:url(${s.img})"></div>
    <div class="body">
      <div class="row">${speakBtnHTML()}<h3>${s.name}</h3></div>
      <p>${s.say}</p>
      <div class="row">
        ${s.go?`<button class="rd-go" data-go="${s.go}">Step ashore</button>`:''}
        ${s.img2?`<button class="rd-go" data-photo="${s.img2}" data-title="${s.name}" style="background:#7a4e1c">Another painting</button>`:''}
      </div>
    </div>`;
  bindSpeak(card,s.name+'. '+s.say);
  const goB=card.querySelector('.rd-go[data-go]');
  if(goB)onTap(goB,()=>{SFX.tap();go(goB.dataset.go)});
  const ph=card.querySelector('.rd-go[data-photo]');
  if(ph)onTap(ph,()=>openPhoto(ph.dataset.photo,s.name,'Francesco Guardi painted the same bridge, with gondolas slipping under it.'));
  speak(s.name+'. '+s.say,card.querySelector('.mini-speak'));
  updateCount();
}

function updateCount(){
  const n=Object.keys(Ride.seen).length;
  $('#tbExtra').innerHTML=`<div class="count"><svg><use href="#i-boat"/></svg> ${n} / ${STOPS.length}</div>`;
}

function boatSVG(){
  // 3/4 top-ish black gondola with ferro at the bow (left in local coords, we rotate)
  return `<svg viewBox="0 0 120 48" width="108" height="48">
    <ellipse cx="60" cy="34" rx="52" ry="10" fill="rgba(20,40,50,.28)"/><circle cx="60" cy="24" r="28" fill="rgba(255,220,120,.22)"/>
    <path d="M8 28 C 14 16, 30 14, 50 16 L 78 16 C 96 16, 108 18, 114 22 C 110 30, 96 32, 78 32 L 48 32 C 28 32, 14 32, 8 28 Z" fill="#141416" stroke="#c9a44a" stroke-width="1.2"/>
    <path d="M8 24 C 6 18, 7 10, 10 6 L 12 18" fill="none" stroke="#d0d4da" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M10 6 l 5 2 -1 3z" fill="#d0d4da"/>
    <rect x="52" y="12" width="16" height="8" rx="1.5" fill="#2a1c12"/>
    <circle cx="86" cy="18" r="3.2" fill="#c45c3e"/>
    <path d="M96 18 Q 108 8, 112 20" fill="none" stroke="#5a3a1c" stroke-width="1.4"/>
  </svg>`;
}

function buildRide(){
  const map=$('#rdMap'), paths=$('#rdPaths');
  // canal paths
  let d='';
  EDGES.forEach(([a,b])=>{
    const A=nodePx(a),B=nodePx(b);
    d+=`M${A.x.toFixed(1)} ${A.y.toFixed(1)} L${B.x.toFixed(1)} ${B.y.toFixed(1)} `;
  });
  paths.innerHTML=`<path class="canal" d="${d}"/><path class="canal-core" d="${d}"/>`;
  // pins
  $$('.rd-pin',map).forEach(p=>p.remove());
  STOPS.forEach(s=>{
    const p=nodePx(s.id);
    const el=document.createElement('button');
    el.className='rd-pin'+(Ride.seen[s.id]?' seen':'');
    el.dataset.id=s.id;
    el.style.left=p.x+'px';el.style.top=p.y+'px';
    el.innerHTML=`<img src="${s.img}" alt="${s.name}"><i class="tick"></i><span class="lab">${s.name}</span>`;
    map.appendChild(el);
    onTap(el,()=>{SFX.tap();setDest(s.id);hideCardIfAway()});
  });
  $('#rdBoat').innerHTML=boatSVG();
  Ride.at='grand';Ride.route=['grand'];Ride.ri=0;Ride.t=0;Ride.dest=null;Ride.arriving=null;
  placeBoat(true);
}

function hideCardIfAway(){/* keep card until next arrival replaces it */}

function placeBoat(instant){
  const p=boatPos();
  Ride.x=p.x;Ride.y=p.y;if(!isNaN(p.ang))Ride.ang=p.ang;
  const b=$('#rdBoat');
  b.style.left=Ride.x+'px';b.style.top=Ride.y+'px';
  b.style.transform=`translate(-50%,-50%) rotate(${Ride.ang}deg)`;
  panTo(Ride.x,Ride.y,instant);
}

function panTo(x,y,instant){
  const stage=$('#rdStage');if(!stage)return;
  const r=stage.getBoundingClientRect();
  const card=$('#rdCard');
  const ch=(card&&!card.hidden)?Math.min(card.getBoundingClientRect().height,r.height*.4):0;
  const oar=$('#rdOar');
  const ow=(oar&&innerWidth>720)?(oar.getBoundingClientRect().width+20):0;
  const scale=clamp(Math.min((r.width-ow)/1080,(r.height-ch)/860),0.34,0.68);
  const tx=(r.width-ow)/2-x*scale, ty=(r.height-ch)/2-y*scale;
  const map=$('#rdMap');
  map.style.transition=instant?'none':'transform .35s ease-out';
  map.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;
}

/* oar drag */
(function(){
  const oar=$('#rdOar'), blade=$('#rdOarSvg');
  let pid=null,sx=0,sy=0,last=0;
  function start(e){pid=e.pointerId;sx=e.clientX;sy=e.clientY;oar.classList.add('pulling');try{oar.setPointerCapture(pid)}catch(err){}unlockAudio();e.preventDefault()}
  function move(e){if(e.pointerId!==pid)return;
    const dx=e.clientX-sx,dy=e.clientY-sy;
    const ang=clamp(dx*0.25,-35,35);
    blade.style.transform=`rotate(${ang}deg)`;
  }
  function end(e){if(e.pointerId!==pid)return;pid=null;oar.classList.remove('pulling');
    blade.style.transform='rotate(0deg)';
    const dx=e.clientX-sx,dy=e.clientY-sy;
    const len=Math.hypot(dx,dy);
    if(len<24)return;
    // a real stroke is a pull; any long drag counts for kids
    const now=performance.now();if(now-last<180)return;last=now;
    SFX.oar();
    if(!Ride.dest){
      // pick nearest unvisited stop, or nearest stop in drag direction
      const cur=boatPos();
      let best=null,bestS=-1;
      STOPS.forEach(s=>{
        const p=nodePx(s.id);
        const vx=p.x-cur.x,vy=p.y-cur.y;
        const mag=Math.hypot(vx,vy)||1;
        // drag down/back should still go toward a chosen visual direction: use -dy as forward-ish, dx as steer
        const dirx=dx,diry=dy;
        const score=(vx*dirx+vy*diry)/mag;
        if(score>bestS){bestS=score;best=s.id}
      });
      if(best)setDest(best);
    }
    const amt=clamp(len/55,3,9);
    advance(amt);
  }
  oar.addEventListener('pointerdown',start);
  oar.addEventListener('pointermove',move);
  oar.addEventListener('pointerup',end);
  oar.addEventListener('pointercancel',end);
  // also allow dragging on the map water (not pins)
  $('#rdStage').addEventListener('pointerdown',e=>{
    if(e.target.closest('.rd-pin,.rd-card,.rd-oar,.rd-go,.mini-speak'))return;
    start(e);
  });
  $('#rdStage').addEventListener('pointermove',move);
  $('#rdStage').addEventListener('pointerup',end);
  $('#rdStage').addEventListener('pointercancel',end);
})();

registerView('ride',{
  t:'Ride the Canals',ico:'i-oar',
  help:'This old map shows Venice in 1729. Tap a picture on the map to choose a place — the Grand Canal, the Rialto Bridge, St. Mark\'s Square, the Doge\'s Palace, the gondola yard, or sail across the lagoon to Murano and Burano. Then drag the oar to row there.',
  enter(){if(!Ride.built){buildRide();Ride.built=true}else{placeBoat(true);$$('.rd-pin').forEach(p=>p.classList.toggle('seen',!!Ride.seen[p.dataset.id]))}updateCount();$('#rdHint').textContent='Tap a place. Then drag the oar to row.';},
  fit(){placeBoat(true)},
  leave(){}
});
