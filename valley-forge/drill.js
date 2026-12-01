'use strict';
const DSTEPS=[
  {id:'attention',pose:'attention',title:'Attention!',say:'Attention! Stand tall, heels together, eyes front. Tap the picture that shows Attention.'},
  {id:'shoulder',pose:'shoulder',title:'Shoulder your firelock!',say:'Shoulder your firelock! That means your musket. Lift it up onto your shoulder. Tap the matching picture.'},
  {id:'march',pose:'march',title:'March!',say:'March! Step together, left, right, left, right. The whole line moves as one. Tap March.'},
  {id:'halt',pose:'halt',title:'Halt!',say:'Halt! Stop still. The line must freeze together. Tap Halt.'},
  {id:'face',pose:'face',title:'Face to the right!',say:'Face to the right! Every soldier turns the same way. Tap Face to the right.'},
  {id:'ready',pose:'ready',title:'Make ready!',say:'Make ready! Hold the musket in front, ready and careful. This is practice. Tap Make ready.'},
  {id:'rest',pose:'rest',title:'Order firelock! Rest.',say:'Order your firelock! Rest the musket on the ground, and rest. The drill is done. Tap Rest.'}
];
const DRILL={intro:true,step:0,stars:0,busy:false,done:false,picked:null};
function drillReset(){DRILL.intro=false;DRILL.step=0;DRILL.busy=false;DRILL.picked=null}

function drillSay(){
  if(DRILL.intro)return 'Baron von Steuben came from Prussia in February. He taught the soldiers to move together, like one army. He started with a small model company, and those men taught the rest. Tap Start the drill, and follow his commands.';
  if(DRILL.done&&DRILL.step>=DSTEPS.length)return 'Well done! The army was learning to move as one. With practice, the men at Valley Forge became a real army. You earned seven stars.';
  return DSTEPS[Math.min(DRILL.step,DSTEPS.length-1)].say;
}
function drillCard(){
  if(DRILL.intro){setCard($('#drillCard'),'Meet the Baron','He taught the army to drill',drillSay());return}
  if(DRILL.done&&DRILL.step>=DSTEPS.length){setCard($('#drillCard'),'The army moves as one','Seven stars for you',drillSay());return}
  const s=DSTEPS[DRILL.step];
  setCard($('#drillCard'),s.title,'Follow the Baron',s.say);
}
function starRow(n){
  return `<div class="stars">${[0,1,2,3,4,5,6].map(i=>`<i class="${i<n?'on':''}"><svg><use href="#i-star"/></svg></i>`).join('')}</div>`;
}
function drillTray(){
  const t=$('#drillTray');
  if(DRILL.intro){
    t.innerHTML=`<button class="tbtn wide go" id="dStart"><svg><use href="#i-drum"/></svg><b>Start the drill</b></button>`;
    onTap($('#dStart'),()=>{SFX.fife();SFX.drum();DRILL.intro=false;DRILL.step=0;drillDraw();speak(DSTEPS[0].say,$('#helpBtn'))});
    return;
  }
  if(DRILL.done&&DRILL.step>=DSTEPS.length){
    t.innerHTML=`${starRow(7)}<button class="tbtn wide" id="dAgain"><svg><use href="#i-reset"/></svg><b>Drill again</b></button>`;
    onTap($('#dAgain'),()=>{SFX.tap();drillReset();DRILL.stars=0;drillDraw();speak(DSTEPS[0].say,$('#helpBtn'))});
    return;
  }
  // 7 pose buttons, current one should be chosen from shuffled-looking set — show all, correct answers only
  // For early readers: all buttons visible, the spoken command is the hint. After 5s the correct one can glow.
  const order=drillButtonOrder(DRILL.step);
  t.innerHTML=starRow(DRILL.stars)+order.map(id=>{
    const s=DSTEPS.find(x=>x.id===id);
    const on=DRILL.picked===id?' on':'';
    return `<button class="tbtn${on}" data-id="${id}"><svg viewBox="0 0 80 110">${drillIcon(s.pose)}</svg><b>${s.title.replace('!','')}</b></button>`;
  }).join('');
  $$('#drillTray .tbtn[data-id]').forEach(b=>onTap(b,()=>drillPick(b.dataset.id)));
  // gentle glow on the right one after a short wait
  clearTimeout(drillTray.t);
  const need=DSTEPS[DRILL.step].id;
  drillTray.t=setTimeout(()=>{if(CUR!=='drill'||DRILL.busy)return;const b=$(`#drillTray .tbtn[data-id="${need}"]`);if(b)b.classList.add('go')},5000);
}
function drillButtonOrder(step){
  // stable-ish shuffle seeded by step so layout changes but is not random-jarring every redraw
  const ids=DSTEPS.map(s=>s.id);
  const a=ids.slice();
  for(let i=a.length-1;i>0;i--){const j=(step*3+i*5)%(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
function drillIcon(pose){
  // tiny silhouette marks for tray buttons — a simplified standing soldier
  const mus={
    attention:'<rect x="50" y="40" width="6" height="55" rx="2" fill="#4a321c" transform="rotate(8 50 40)"/>',
    shoulder:'<rect x="18" y="8" width="6" height="58" rx="2" fill="#4a321c" transform="rotate(-20 18 8)"/>',
    march:'<rect x="16" y="10" width="6" height="58" rx="2" fill="#4a321c" transform="rotate(-25 16 10)"/>',
    halt:'<rect x="18" y="8" width="6" height="58" rx="2" fill="#4a321c" transform="rotate(-20 18 8)"/>',
    face:'<rect x="48" y="20" width="6" height="58" rx="2" fill="#4a321c"/>',
    ready:'<rect x="22" y="28" width="58" height="6" rx="2" fill="#4a321c"/>',
    rest:'<rect x="52" y="40" width="6" height="55" rx="2" fill="#4a321c" transform="rotate(8 52 40)"/>'
  }[pose]||'';
  const leg=pose==='march'?'<rect x="28" y="78" width="8" height="22" rx="3" fill="#d4b483" transform="rotate(-20 28 78)"/><rect x="42" y="78" width="8" height="22" rx="3" fill="#d4b483" transform="rotate(18 42 78)"/>':'<rect x="28" y="78" width="8" height="24" rx="3" fill="#d4b483"/><rect x="42" y="78" width="8" height="24" rx="3" fill="#d4b483"/>';
  const head=pose==='face'?'<circle cx="48" cy="18" r="10" fill="#e8c8a0"/><path d="M36 14 Q48 6 60 14 L56 20 H40 Z" fill="#1a1a18"/>':'<circle cx="40" cy="18" r="10" fill="#e8c8a0"/><path d="M26 14 Q40 4 54 14 L50 20 H30 Z" fill="#1a1a18"/>';
  return `${head}<rect x="26" y="30" width="28" height="50" rx="8" fill="#2a4a6e"/>${leg}${mus}`;
}
function drillDraw(){
  const bg=$('#drillBg');
  bg.style.backgroundImage='url(assets/drill-abbey.jpg)';
  const svg=$('#drillSvg');svg.innerHTML='';
  // baron portrait card
  const pg=svgNS('g',{transform:'translate(80 80)'},svg);
  svgNS('rect',{x:0,y:0,width:200,height:260,rx:16,fill:'#f7f0e0',stroke:'#e0b14a','stroke-width':6},pg);
  svgNS('image',{href:'assets/steuben.jpg',x:10,y:10,width:180,height:200,preserveAspectRatio:'xMidYMid slice'},pg);
  svgNS('text',{x:100,y:236,'text-anchor':'middle',fill:'#1c2430','font-size':16,'font-weight':'800','font-family':'Fraunces',text:'Baron von Steuben'},pg);

  const pose=(DRILL.intro)?'attention':(DSTEPS[Math.min(DRILL.step,DSTEPS.length-1)]||DSTEPS[0]).pose;
  // If we just picked wrong, keep previous; if intro, attention; after success show the pose of current (already advanced)? 
  // Show current command pose as a model after? Better: the big soldier performs the pose once the child picks correctly; before pick, show a "waiting" attention, except after a correct pick we already advanced step.
  // Simpler: big soldier always shows the pose of the current command (the answer), like a living model — too easy.
  // Better: soldier starts at previous pose and snaps to the new pose when correct.
  const showPose=DRILL.picked&&DRILL.picked===((DSTEPS[DRILL.step]||{}).id)?pose: (DRILL.step>0&&!DRILL.intro?DSTEPS[DRILL.step-1].pose:'attention');
  // Wait that's wrong after advancing. I'll keep a DRILL.pose field.
  drawSoldier(svg, DRILL.pose||(DRILL.intro?'attention':'attention'), 900, 860, 1.35);
  if(!DRILL.intro){
    // small steuben figure pointing? skip
  }
  drillCard();drillTray();
  fitSVG(svg,0,1600);
}
DRILL.pose='attention';
function drillPick(id){
  if(DRILL.busy||DRILL.intro)return;
  const need=DSTEPS[DRILL.step].id;
  DRILL.picked=id;
  if(id!==need){SFX.oops();toast('Try again — listen to the Baron.');drillDraw();return}
  DRILL.busy=true;SFX.drum();
  if(id==='march')SFX.march();
  if(id==='fife'||id==='attention')SFX.fife();
  DRILL.pose=DSTEPS[DRILL.step].pose;
  DRILL.stars=Math.max(DRILL.stars,DRILL.step+1);
  drillDraw();
  setTimeout(()=>{
    DRILL.step++;DRILL.picked=null;DRILL.busy=false;
    if(DRILL.step>=DSTEPS.length){
      DRILL.done=true;completeSection('drill');SFX.cheer();
      drillDraw();speak(drillSay(),$('#helpBtn'));
    }else{
      drillDraw();speak(DSTEPS[DRILL.step].say,$('#helpBtn'));
    }
  },700);
}

registerView('drill',{
  t:'Drill with Steuben',ico:'i-drum',
  help(){return drillSay()},
  enter(){if(!DRILL.done){DRILL.intro=true;DRILL.step=0;DRILL.pose='attention'}drillDraw();},
  leave(){clearTimeout(drillTray.t)},
  fit(){fitSVG($('#drillSvg'),0,1600)}
});
