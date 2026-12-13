'use strict';
/* ===== the brass clock: one drawing, used everywhere ===== */
let CLK_ID=0;
function faceSVG(o={}){
  const p='k'+(++CLK_ID)+'-',iiii=o.iiii!==false;
  const num=o.numerals===false?'':[...Array(12)].map((_,i)=>{const n=i+1,a=n*30*Math.PI/180,r=117,x=200+Math.sin(a)*r,y=200-Math.cos(a)*r,t=clockRoman(n,iiii),fs=t.length>=4?27:(t.length===3?30:34);
    return '<text class="cn" data-n="'+n+'" x="'+x.toFixed(1)+'" y="'+(y+1).toFixed(1)+'" font-size="'+fs+'" text-anchor="middle" dominant-baseline="central">'+t+'</text>'}).join('');
  const hits=[...Array(12)].map((_,i)=>{const n=i+1,a=n*30*Math.PI/180;return '<circle class="nhit" data-n="'+n+'" cx="'+(200+Math.sin(a)*117).toFixed(1)+'" cy="'+(200-Math.cos(a)*117).toFixed(1)+'" r="30"/>'}).join('');
  let ticks='';for(let i=0;i<60;i++){const a=i*6*Math.PI/180,big=i%5===0,r1=big?145:154,r2=162,s=Math.sin(a),c=-Math.cos(a);
    ticks+='<line x1="'+(200+s*r1).toFixed(1)+'" y1="'+(200+c*r1).toFixed(1)+'" x2="'+(200+s*r2).toFixed(1)+'" y2="'+(200+c*r2).toFixed(1)+'" stroke="#2a1e14" stroke-width="'+(big?3.4:1.3)+'" stroke-linecap="round"/>'}
  const hand='<g class="hd" filter="url(#'+p+'sh)">'
  return '<svg class="clk" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brass clock with Roman numerals">'+
  '<defs>'+
  '<linearGradient id="'+p+'br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdeeb5"/><stop offset=".22" stop-color="#dfae48"/><stop offset=".5" stop-color="#8d6420"/><stop offset=".72" stop-color="#ecc56f"/><stop offset="1" stop-color="#6f4c14"/></linearGradient>'+
  '<linearGradient id="'+p+'br2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fdeeb5"/><stop offset=".3" stop-color="#cf9d3c"/><stop offset=".6" stop-color="#80591a"/><stop offset="1" stop-color="#e7c06a"/></linearGradient>'+
  '<radialGradient id="'+p+'dl" cx=".5" cy=".44" r=".62"><stop offset="0" stop-color="#fffdf6"/><stop offset=".72" stop-color="#f8efd6"/><stop offset="1" stop-color="#e2d0a0"/></radialGradient>'+
  '<radialGradient id="'+p+'vg" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-color="#5a3a10" stop-opacity="0"/><stop offset="1" stop-color="#5a3a10" stop-opacity=".34"/></radialGradient>'+
  '<linearGradient id="'+p+'gl" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="'+p+'hg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a4553"/><stop offset=".5" stop-color="#12171d"/><stop offset="1" stop-color="#2b333d"/></linearGradient>'+
  '<radialGradient id="'+p+'cap" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff2c0"/><stop offset=".5" stop-color="#cf9d3c"/><stop offset="1" stop-color="#6f4c14"/></radialGradient>'+
  '<filter id="'+p+'sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="2.5" dy="4" stdDeviation="2.4" flood-color="#2a1b10" flood-opacity=".42"/></filter>'+
  '<clipPath id="'+p+'cp"><circle cx="200" cy="200" r="170"/></clipPath>'+
  '</defs>'+
  '<circle cx="200" cy="200" r="198" fill="url(#'+p+'br)"/>'+
  '<circle cx="200" cy="200" r="191" fill="none" stroke="#fff6d0" stroke-opacity=".55" stroke-width="1.6"/>'+
  '<circle cx="200" cy="200" r="178" fill="url(#'+p+'br2)"/>'+
  '<circle cx="200" cy="200" r="171.5" fill="#4a3210"/>'+
  '<circle cx="200" cy="200" r="170" fill="url(#'+p+'dl)"/>'+
  '<circle cx="200" cy="200" r="170" fill="url(#'+p+'vg)"/>'+
  '<circle cx="200" cy="200" r="163" fill="none" stroke="#2a1e14" stroke-width="1.6"/>'+
  ticks+num+
  '<text x="200" y="266" font-size="11" letter-spacing="4" text-anchor="middle" fill="#8a6a30" font-family="Fraunces,serif" font-weight="700">ROMA</text>'+
  '<g class="badges"></g>'+
  (o.hands===false?'':
  '<g class="gh" style="display:none;opacity:.5"><g class="ghh"><path d="M200 92C214 112 222 134 200 156C178 134 186 112 200 92Z M197 150h6v72h-6z" fill="#2e8b57"/></g><g class="ghm"><path d="M200 44L204.5 150L203 226L197 226L195.5 150Z" fill="#2e8b57"/></g></g>'+
  '<g class="hh" filter="url(#'+p+'sh)"><path d="M200 92C215 112 224 134 200 158C176 134 185 112 200 92Z" fill="url(#'+p+'hg)"/><path d="M200 106C207 119 210 131 200 144C190 131 193 119 200 106Z" fill="#f8efd6" fill-opacity=".28"/><path d="M196.8 154h6.4v70h-6.4z" fill="url(#'+p+'hg)"/><circle cx="200" cy="222" r="6" fill="url(#'+p+'hg)"/></g>'+
  '<g class="mh" filter="url(#'+p+'sh)"><path d="M200 44L205 150L203.4 226L196.6 226L195 150Z" fill="url(#'+p+'hg)"/><path d="M200 112L209 126L200 140L191 126Z" fill="url(#'+p+'hg)"/><circle cx="200" cy="230" r="8" fill="url(#'+p+'hg)"/></g>'+
  (o.sec?'<g class="sh2" filter="url(#'+p+'sh)"><path d="M199 52h2v178h-2z" fill="#b5483a"/><circle cx="200" cy="232" r="6" fill="#b5483a"/><circle cx="200" cy="82" r="5" fill="#b5483a"/></g>':'')+
  '<g class="tips" style="display:none"><circle class="tipm pulseR" cx="200" cy="46" r="17" fill="none" stroke="#e0b15a" stroke-width="3.5" stroke-dasharray="6 5"/></g>'+
  '<circle cx="200" cy="200" r="10" fill="url(#'+p+'cap)" stroke="#5a3d10" stroke-width="1"/><circle cx="200" cy="200" r="3.2" fill="#2a1b10"/>')+
  '<g class="hits">'+hits+'</g>'+
  '<g clip-path="url(#'+p+'cp)" style="pointer-events:none"><ellipse cx="140" cy="96" rx="120" ry="58" transform="rotate(-32 140 96)" fill="url(#'+p+'gl)"/></g>'+
  '</svg>'}
const angDiff=(a,b)=>{let d=Math.abs(a-b)%360;return d>180?360-d:d};
class Clock{
  constructor(host,o={}){this.host=host;this.o=o;this.h=o.h||12;this.m=o.m||0;this.T=(this.h%12)*60+this.m;this.drag=null;this.anim=0;this.lastTick=0;this.render()}
  render(){this.host.innerHTML=faceSVG(this.o);this.svg=this.host.querySelector('svg');this.eh=$('.hh',this.svg);this.em=$('.mh',this.svg);this.es=$('.sh2',this.svg);
    this.egh=$('.ghh',this.svg);this.egm=$('.ghm',this.svg);
    if(this.o.drag){this.svg.style.touchAction='none';this.svg.classList.add('drag');this.bind()}
    if(this.o.live)this.liveStart();
    this.draw(this.T)}
  setNumerals(iiii){this.o.iiii=iiii;const hh=this.h,mm=this.m,badges=$('.badges',this.svg).innerHTML;this.render();$('.badges',this.svg).innerHTML=badges;this.set(hh,mm)}
  draw(T){const m=((T%60)+60)%60,hA=((T%720)+720)%720/2;
    if(this.eh)this.eh.setAttribute('transform','rotate('+hA.toFixed(2)+' 200 200)');
    if(this.em)this.em.setAttribute('transform','rotate('+(m*6).toFixed(2)+' 200 200)');
    const tp=$('.tips',this.svg);if(tp)tp.style.display=this.o.hintTips&&!this.touched?'':'none';
    if(tp){const mp=$('.tipm',this.svg);if(mp)mp.setAttribute('transform','rotate('+(m*6).toFixed(2)+' 200 200)')}}
  set(h,m){this.h=h;this.m=m;this.T=(h%12)*60+m;this.draw(this.T)}
  get time(){return {h:this.h,m:this.m}}
  ghost(h,m){const g=$('.gh',this.svg);if(!g)return;if(h==null){g.style.display='none';return}
    g.style.display='';this.egh.setAttribute('transform','rotate('+(((h%12)*30+m/2)).toFixed(1)+' 200 200)');this.egm.setAttribute('transform','rotate('+(m*6)+' 200 200)')}
  animateTo(h,m,{ms,sound=true,done}={}){cancelAnimationFrame(this.anim);
    const from=this.T,to=(h%12)*60+m;let d=(to-from+720)%720;if(d===0){this.set(h,m);if(done)done();return}
    ms=ms||clamp(d*14,700,2400);const t0=performance.now();let lastInt=Math.floor(from);const step=d>150?5:1;
    const f=now=>{const t=clamp((now-t0)/ms,0,1),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,T=from+d*e;this.draw(T);
      const ti=Math.floor(T);if(sound&&ti!==lastInt&&(ti%step===0)&&now-this.lastTick>45){this.lastTick=now;SFX.tick()}lastInt=ti;
      if(t<1)this.anim=requestAnimationFrame(f);else{this.set(h,m);if(done)done()}};
    this.anim=requestAnimationFrame(f)}
  /* ---- dragging the hands ---- */
  pt(e){const r=this.svg.getBoundingClientRect(),k=400/r.width,dx=(e.clientX-(r.left+r.width/2)),dy=(e.clientY-(r.top+r.height/2));
    return {a:(Math.atan2(dx,-dy)*180/Math.PI+360)%360,r:Math.hypot(dx,dy)*k}}
  bind(){const s=this.svg;
    s.addEventListener('pointerdown',e=>{if(this.o.enabled&&!this.o.enabled())return;if(e.target.closest&&e.target.closest('.nhit')&&s.classList.contains('find'))return;
      const p=this.pt(e);if(p.r>182)return;cancelAnimationFrame(this.anim);
      const hA=this.T%720/2,mA=(this.T%60)*6,dh=angDiff(p.a,hA),dm=angDiff(p.a,mA);
      let which;const hv=p.r<=128&&dh<30,mv=p.r>=28&&dm<30;
      if(hv&&mv)which=(p.r<92&&dh<=dm+10)||dh+8<dm?'h':'m';else if(hv)which='h';else if(mv)which='m';else which=p.r>108?'m':'h';
      this.drag={id:e.pointerId,which};this.touched=true;unlockAudio();try{s.setPointerCapture(e.pointerId)}catch(_){}
      s.classList.add('grab');this.move(e);e.preventDefault();if(this.o.onGrab)this.o.onGrab(which)});
    s.addEventListener('pointermove',e=>{if(this.drag&&e.pointerId===this.drag.id){this.move(e);e.preventDefault()}});
    const up=e=>{if(!this.drag||e.pointerId!==this.drag.id)return;this.drag=null;s.classList.remove('grab');
      if(this.o.snap===5||this.o.snap==='magnet'){const sn=Math.round(this.m/5)*5;if(this.o.snap===5&&sn!==this.m){this.m=sn%60;if(sn===60){this.h=this.h%12+1}this.T=(this.h%12)*60+this.m;this.draw(this.T)}}
      if(this.o.onRelease)this.o.onRelease(this.h,this.m)};
    s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)}
  move(e){const p=this.pt(e),d=this.drag;if(!d)return;let tick=false;
    if(d.which==='m'){let raw=p.a/6,nm=Math.round(raw)%60;const sn=this.o.snap;
      if(sn===5){nm=(Math.round(raw/5)*5)%60}
      else if(sn==='magnet'){const f=Math.round(raw/5)*5;if(Math.abs(raw-f)<1.1)nm=f%60}
      const pm=this.m;if(nm!==pm){if(pm>=40&&nm<=20)this.h=this.h%12+1;else if(pm<=20&&nm>=40)this.h=this.h===1?12:this.h-1;this.m=nm;tick=true}}
    else{let h=Math.round((p.a-this.m/2)/30);h=((h%12)+12)%12;if(h===0)h=12;if(h!==this.h){this.h=h;tick=true}}
    this.T=(this.h%12)*60+this.m;this.draw(this.T);
    if(tick){const n=performance.now();if(n-this.lastTick>40){this.lastTick=n;SFX.tick()}if(this.o.onChange)this.o.onChange(this.h,this.m)}}
  /* ---- real time (home screen) ---- */
  liveStart(){const f=()=>{if(!this.host.isConnected)return;const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60,h=d.getHours()%12;
      this.draw(h*60+m);if(this.es)this.es.setAttribute('transform','rotate('+(Math.floor(s)*6+(s%1<.08?s%1*30:2.4)).toFixed(1)+' 200 200)');this.raf=requestAnimationFrame(f)};cancelAnimationFrame(this.raf);f()}
  liveStop(){cancelAnimationFrame(this.raf)}
}
/* tiny still clock for tiles and badges */
function miniClockSVG(h,m,o={}){const s=faceSVG(Object.assign({numerals:false},o));return s}
