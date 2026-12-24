'use strict';
/* ---------- 3. The Road Continues: Egypt & Home Again ---------- */
const RSTEPS=LINES.road;
// legs: 0 Bethlehem (Wise Men), 1 warning dream (still Bethlehem), 2 Egypt, 3 Nazareth, 4 growing up (Nazareth)
const RLEG=[[[486,790]],[[486,790]],[[486,790],[440,850],[380,890],[310,905],[240,905],[170,895]],[[170,895],[240,905],[310,905],[330,880],[300,800],[286,760],[300,640],[330,520],[380,420],[440,330],[470,250],[400,190],[318,172]],[[318,172]]];
const RPOS=[[486,790],[486,790],[170,895],[318,172],[318,172]];
let roadStep=0,roadBuilt=false,roadAnim=0,roadPaths=[];
function buildRoad(){const svg=$('#rdSvg');
 let o=mapBase({night:true});
 o+='<rect width="1000" height="1000" fill="#0b1030" opacity=".28" pointer-events="none"/>';
 o+='<g class="rd-star">'+starShape(486,690,26)+'<circle cx="486" cy="690" r="46" fill="#ffe08a" opacity=".18"/></g>';
 RLEG.forEach((pts,i)=>{if(pts.length<2)return;o+='<path class="rl rl'+i+'" id="rl'+i+'" d="'+smoothPath(pts)+'"/>'});
 o+=placeMarker(486,790,'star','Bethlehem','',{k:'r0',ly:46});
 o+=placeMarker(170,895,'town','Egypt','',{k:'r2',ly:42,wall:'#e6cf9c',roof:'#b98a55'});
 o+=palm(80,930,1.3)+palm(262,940,1.1);
 o+='<g transform="translate(60 800)"><path d="M0 40L30 0l30 40z" fill="#d2ad6a"/><path d="M30 0l12 16-12-4-8 6z" fill="#e6cf9c"/><path d="M40 40l26-30 26 30z" fill="#c39d5c"/></g>';
 o+=placeMarker(318,172,'town','Nazareth','',{k:'r3',ly:-40});
 o+='<g id="rdWise"></g><g id="rdTrav" class="trav"></g>';
 svg.innerHTML=o;
 roadPaths=[null,null,$('#rl2'),$('#rl3'),null];
 $$('.mk',svg).forEach(m=>onTap(m,()=>{const k=+m.dataset.k.slice(1);SFX.tap();if(k===0)setRoadStep(roadStep===0?1:0,true);else setRoadStep(k,true)}));
 $('#rdSteps').innerHTML='<button class="rnd" id="rdPrev" aria-label="Back"><svg><use href="#i-left"/></svg></button>'
  +'<div class="rd-dots">'+RSTEPS.map((s,i)=>'<button class="rd-dot" data-i="'+i+'"><i>'+(i+1)+'</i><span>'+s.name+'</span></button>').join('')+'</div>'
  +'<button class="rnd" id="rdNext" aria-label="Next"><svg><use href="#i-right"/></svg></button>';
 onTap($('#rdPrev'),()=>{SFX.tap();setRoadStep(roadStep-1,true)});
 onTap($('#rdNext'),()=>{SFX.tap();if(roadStep===RSTEPS.length-1){setRoadStep(0,true)}else setRoadStep(roadStep+1,true)});
 $$('.rd-dot').forEach(b=>onTap(b,()=>{SFX.tap();setRoadStep(+b.dataset.i,true)}));
 roadBuilt=true}
function roadTravelerAt(step,f){const g=$('#rdTrav');const path=roadPaths[step];
 if(path){const L=path.getTotalLength(),p=path.getPointAtLength(L*f),q=path.getPointAtLength(Math.min(L,L*f+6));g.innerHTML=travelers(p.x,p.y-4,.95,q.x<p.x-.5)}
 else{const p=RPOS[step];g.innerHTML=travelers(p[0]+(step===4?70:60),p[1]+4,.95,true)}}
function renderRoad(){const s=RSTEPS[roadStep];
 $$('#rdSvg .rl').forEach(p=>{const i=+p.id.slice(2);const on=i<=roadStep;p.classList.toggle('on',on);p.style.strokeDashoffset=on?0:p.getTotalLength();p.style.strokeDasharray=p.getTotalLength()});
 $$('#rdSvg .mk').forEach(m=>{const k=+m.dataset.k.slice(1);m.classList.toggle('cur',k===roadStep||(k===0&&roadStep===1)||(k===3&&roadStep===4))});
 $('#rdSvg .rd-star').style.opacity=roadStep<=1?1:.25;
 $('#rdWise').innerHTML=roadStep<=1?wiseMan(400,812,.95,'#6a3f8f')+camel(350,806,.8)+wiseMan(560,830,.95,'#3f6f8f')+wiseMan(610,806,.9,'#8f4a3f'):'';
 $$('.rd-dot').forEach(b=>{const i=+b.dataset.i;b.classList.toggle('on',i===roadStep);b.classList.toggle('done',i<roadStep)});
 $('#rdCard').innerHTML='<div class="card-h"><div><h2>'+s.title+'</h2><span class="ref">'+s.ref+'</span></div>'+speakBtnHTML()+'</div><p>'+s.text+'</p>';
 onTap($('.mini-speak',$('#rdCard')),e=>speak(s.say,e.currentTarget));
 if(CUR==='road')$('#tbExtra').innerHTML='<div class="count"><svg><use href="#i-road"/></svg>'+(roadStep+1)+' / 5</div>'}
function setRoadStep(i,say){i=clamp(i,0,RSTEPS.length-1);const from=roadStep;roadStep=i;cancelAnimationFrame(roadAnim);
 if(roadPaths[i]&&from!==i){const t0=performance.now(),dur=1600;SFX.steps(5);if(i===2)setTimeout(()=>SFX.donkey(),300);
  const tick=t=>{const k=clamp((t-t0)/dur,0,1);roadTravelerAt(i,k);if(k<1)roadAnim=requestAnimationFrame(tick)};roadAnim=requestAnimationFrame(tick)}
 else if(i===3&&from>3){roadTravelerAt(3,1)}
 else roadTravelerAt(i,1);
 renderRoad();if(say)speak(RSTEPS[i].say);if(i===4&&from!==4)setTimeout(()=>SFX.chime(),400)}
registerView('road',{t:'The Road Continues',ico:'i-road',help:LINES.roadHelp,enter(){if(!roadBuilt)buildRoad();roadTravelerAt(roadStep,1);renderRoad()},leave(){cancelAnimationFrame(roadAnim)}});
