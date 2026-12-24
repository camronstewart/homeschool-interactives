'use strict';
/* ---------- 2. Walk the Map: Nazareth to Bethlehem ---------- */
const WSTOPS=LINES.walk; // 6 stops, day 0..5
let walkDay=0,walkBuilt=false,walkPath=null,walkLen=0,walkAnim=0;
function stopFrac(i){return i/(WSTOPS.length-1)}
function buildWalk(){const svg=$('#wkSvg');
 let o=mapBase();
 const d=smoothPath(ROUTE_PTS);
 o+='<path class="rt-base" d="'+d+'"/><path class="rt-done" id="wkDone" d="'+d+'"/>';
 // stops
 const tmp=document.createElementNS('http://www.w3.org/2000/svg','path');tmp.setAttribute('d',d);walkLen=tmp.getTotalLength();walkPath=tmp;
 WSTOPS.forEach((s,i)=>{const p=tmp.getPointAtLength(walkLen*stopFrac(i));s.x=p.x;s.y=p.y});
 // towns
 o+=placeMarker(318,172,'town','Nazareth','',{k:'s0',ly:-40});
 WSTOPS.forEach((s,i)=>{if(i===0||i===5)return;o+=placeMarker(s.x,s.y,'dot','',i===4?'':('Day '+i),{k:'s'+i,ly:i===1||i===2?-26:34,dx:i===3?-46:46,anchor:i===3?'end':'start'})});
 o+=placeMarker(470,706,'temple','Jerusalem','',{k:'jer',ly:36});
 o+=placeMarker(486,790,'star','Bethlehem','',{k:'s5',ly:44,dx:30,anchor:'start'});
 o+='<g id="wkTrav" class="trav"></g>';
 svg.innerHTML=o;
 $$('.mk',svg).forEach(m=>onTap(m,()=>{const k=m.dataset.k;if(k==='jer'){SFX.tap();setWalkDay(4,true);return}const i=+k.slice(1);SFX.tap();setWalkDay(i,true)}));
 // slider
 $('#wkSlider').innerHTML='<button class="rnd" id="wkPrev" aria-label="Previous day"><svg><use href="#i-left"/></svg></button>'
  +'<div class="sl-track" id="wkTrack"><div class="sl-fill" id="wkFill"></div>'+WSTOPS.map((s,i)=>'<button class="sl-dot" data-i="'+i+'" style="left:'+(stopFrac(i)*100)+'%"><span>'+(i===0?'Start':'Day '+i)+'</span></button>').join('')+'<div class="sl-thumb" id="wkThumb" role="slider" aria-label="Day of the journey" aria-valuemin="0" aria-valuemax="5" tabindex="0"></div></div>'
  +'<button class="rnd" id="wkNext" aria-label="Next day"><svg><use href="#i-right"/></svg></button>';
 onTap($('#wkPrev'),()=>{SFX.tap();setWalkDay(walkDay-1,true)});
 onTap($('#wkNext'),()=>{SFX.tap();setWalkDay(walkDay+1,true)});
 $$('.sl-dot').forEach(b=>onTap(b,()=>{SFX.tap();setWalkDay(+b.dataset.i,true)}));
 dragSlider($('#wkTrack'),$('#wkThumb'),f=>{const i=Math.round(f*(WSTOPS.length-1));if(i!==walkDay){SFX.step();setWalkDay(i,false)}else renderWalkThumb(f)},()=>{renderWalk();speak(WSTOPS[walkDay].say)});
 walkBuilt=true}
// generic draggable track: reports fraction 0..1
function dragSlider(track,thumb,onMove,onEnd){let active=null;
 const frac=e=>{const r=track.getBoundingClientRect();return clamp((e.clientX-r.left)/r.width,0,1)};
 track.addEventListener('pointerdown',e=>{unlockAudio();active=e.pointerId;try{track.setPointerCapture(e.pointerId)}catch(x){}onMove(frac(e))});
 track.addEventListener('pointermove',e=>{if(e.pointerId!==active)return;onMove(frac(e))});
 const end=e=>{if(e.pointerId!==active)return;active=null;onEnd&&onEnd(frac(e))};
 track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);
 thumb.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){setWalkDay(walkDay+1,true)}if(e.key==='ArrowLeft'){setWalkDay(walkDay-1,true)}})}
function renderWalkThumb(f){$('#wkThumb').style.left=(f*100)+'%';$('#wkFill').style.width=(f*100)+'%'}
function placeTraveler(f){const p=walkPath.getPointAtLength(walkLen*f),p2=walkPath.getPointAtLength(Math.min(walkLen,walkLen*f+6));const flip=p2.x<p.x-0.5;
 // walk beside the trail so the travelers don't hide the stops; at Bethlehem they stand by the star
 const off=f>0.97?-150:64;
 $('#wkTrav').innerHTML='<circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="#c0392b" stroke="#fff" stroke-width="3"/>'+travelers(p.x+off,p.y+10,1.1,off<0)}
function renderWalk(){const s=WSTOPS[walkDay],f=stopFrac(walkDay);
 renderWalkThumb(f);placeTraveler(f);
 const done=$('#wkDone');done.style.strokeDasharray=walkLen;done.style.strokeDashoffset=walkLen*(1-f);
 $$('.sl-dot').forEach(b=>b.classList.toggle('on',+b.dataset.i<=walkDay));
 $$('#wkSvg .mk').forEach(m=>{const k=m.dataset.k;m.classList.toggle('cur',k==='s'+walkDay||(k==='jer'&&walkDay===4))});
 $('#wkStats').innerHTML='<div class="stat"><small>'+(walkDay===0?'Getting ready':'Day '+walkDay+' of 5')+'</small><b>'+s.name+'</b></div><div class="stat miles"><small>Miles walked</small><b>about '+s.miles+'</b></div>';
 $('#wkCard').innerHTML='<div class="card-h"><div><h2>'+s.title+'</h2><span class="ref">'+s.ref+'</span></div>'+speakBtnHTML()+'</div><p>'+s.text+'</p>'
  +(walkDay===5?'<div class="card-foot">'+manger(0,0,1)+'<span>About 90 miles · 5 days of walking</span></div>':'');
 onTap($('.mini-speak',$('#wkCard')),e=>speak(s.say,e.currentTarget));
 if(CUR==='walk')$('#tbExtra').innerHTML='<div class="count"><svg><use href="#i-foot"/></svg>'+s.miles+' mi</div>'}
function setWalkDay(i,say){i=clamp(i,0,WSTOPS.length-1);const from=walkDay;walkDay=i;
 if(from!==i){cancelAnimationFrame(walkAnim);const t0=performance.now(),a=stopFrac(from),b=stopFrac(i),dur=700;
  SFX.steps(Math.min(4,Math.abs(i-from)+1));
  const tick=t=>{const k=clamp((t-t0)/dur,0,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,f=lerp(a,b,e);placeTraveler(f);renderWalkThumb(f);const dn=$('#wkDone');dn.style.strokeDashoffset=walkLen*(1-f);if(k<1)walkAnim=requestAnimationFrame(tick)};
  walkAnim=requestAnimationFrame(tick)}
 renderWalk();
 if(say)speak(WSTOPS[walkDay].say);
 if(walkDay===5&&from!==5){setTimeout(()=>{SFX.bell()},500)}}
registerView('walk',{t:'Walk the Map',ico:'i-map',help:LINES.walkHelp,enter(){if(!walkBuilt)buildWalk();renderWalk()},leave(){cancelAnimationFrame(walkAnim)}});
