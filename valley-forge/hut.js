'use strict';
const HUT={step:0,logs:0,roof:0,door:0,chimney:0,chink:new Set(),done:false};
const HUT_GAPS=15; // 5 joints * 3
const HSTEPS=[
  {id:'plan',title:'The hut plan',sub:'14 feet by 16 feet. Twelve soldiers in one hut.',say:'General Washington had a plan. Every hut would be 14 feet by 16 feet, and about as tall as a grown man at the sides. Twelve soldiers would live in each hut. That is like a small bedroom! Tap Let\'s build, and we will raise the walls.'},
  {id:'logs',title:'Stack the logs',sub:'Tap Add a log. Notch the corners so they lock.',say:'The soldiers cut logs and notched the ends so they locked at the corners, like folded fingers. Tap Add a log. We need six rows to make the walls.'},
  {id:'roof',title:'Raise the roof',sub:'Split slabs of wood, then a cap of snow.',say:'The roof was made of boards or split slabs of wood. Tap to put on the roof, then the snow will rest on top.'},
  {id:'door',title:'Door and fireplace',sub:'Door on the street. Fireplace at the back.',say:'Each hut had a door facing the company street, and a fireplace at the back to keep the men warm. Tap to add the door, then the chimney.'},
  {id:'chink',title:'Chink with mud',sub:'Pack mud in every crack to keep out the wind.',say:'Wind whistled through the cracks. The soldiers packed mud and clay between the logs. That is called chinking. Tap each golden crack to pack it with mud.'},
  {id:'home',title:'A tight little home',sub:'Twelve friends shared this hut all winter.',say:'The hut is finished! It was tight, smoky and small, but it was home for the winter. Twelve soldiers slept here on bunks along the walls. A good start at Valley Forge.'}
];

function hutReset(){HUT.step=0;HUT.logs=0;HUT.roof=0;HUT.door=0;HUT.chimney=0;HUT.chink=new Set();HUT.done=false}
function hutSay(){const s=HSTEPS[HUT.step];return s.say}

function hutDraw(){
  const svg=$('#hutSvg');if(!svg)return;
  svg.innerHTML='';
  winterSky(svg);distantHuts(svg);snowGround(svg);
  const st={logs:HUT.logs,roof:HUT.roof,door:HUT.door,chimney:HUT.chimney,chink:HUT.chink,chinking:HUT.step===4,fire:HUT.step>=5,smoke:HUT.step>=5,interior:HUT.step>=5};
  drawHut(svg,st,800,800);
  if(HUT.step===0)hutPlanOverlay();
  else $('#hutPlan')&&$('#hutPlan').remove();
  if(HUT.step===4){
    $$('.chink',svg).forEach(el=>{
      onTap(el,()=>hutFill(el.getAttribute('data-id')||el.id));
    });
  }
  hutCard();hutTray();
  fitSVG(svg,200,1400);
}
function hutPlanOverlay(){
  let p=$('#hutPlan');
  if(!p){p=document.createElement('div');p.className='plan';p.id='hutPlan';$('#hutStage').appendChild(p)}
  p.innerHTML=`<h2>A hut for twelve</h2>
    <div class="plan-box">
      <span class="dim" style="left:-8px;top:40%;writing-mode:vertical-rl;transform:rotate(180deg)">14 feet</span>
      <span class="dim" style="left:50%;top:-22px;transform:translateX(-50%)">16 feet</span>
      <span class="dim" style="right:8px;bottom:8px;font-size:13px">6\u00bd feet high</span>
    </div>
    <div class="facts"><span>12 soldiers</span><span>Door on the street</span><span>Fireplace at the back</span></div>`;
}
function hutCard(){
  const s=HSTEPS[HUT.step];
  setCard($('#hutCard'),s.title,s.sub,s.say);
}
function hutTray(){
  const t=$('#hutTray');const s=HUT.step;
  let html='';
  if(s===0)html=`<button class="tbtn wide go" id="hutGo"><svg><use href="#i-hut"/></svg><b>Let\u2019s build</b></button>`;
  if(s===1)html=`<button class="tbtn wide go" id="hutAdd"><svg><use href="#i-hut"/></svg><b>Add a log (${HUT.logs}/6)</b></button>`;
  if(s===2)html=`<button class="tbtn wide go" id="hutRoof"><svg><use href="#i-hut"/></svg><b>${HUT.roof===0?'Put on the roof':HUT.roof===1?'Add the snow':'Roof is on'}</b></button>`;
  if(s===3)html=`<button class="tbtn wide ${HUT.door? '':'go'}" id="hutDoor"><svg><use href="#i-hut"/></svg><b>${HUT.door?'Door is on':'Add the door'}</b></button>
                 <button class="tbtn wide ${HUT.door&&!HUT.chimney?'go':''}" id="hutChim" ${HUT.door?'':'disabled'}><svg><use href="#i-fire"/></svg><b>${HUT.chimney?'Chimney is on':'Add the chimney'}</b></button>`;
  if(s===4)html=`<div class="tbtn"><svg><use href="#i-check"/></svg><b>${HUT.chink.size} packed</b></div>`;
  if(s===5)html=`<button class="tbtn wide" id="hutAgain"><svg><use href="#i-reset"/></svg><b>Build again</b></button>`;
  t.innerHTML=html;
  const go=$('#hutGo');if(go)onTap(go,()=>{SFX.tap();HUT.step=1;hutDraw();speak(HSTEPS[1].say,$('#helpBtn'))});
  const add=$('#hutAdd');if(add)onTap(add,hutAddLog);
  const rf=$('#hutRoof');if(rf)onTap(rf,hutAddRoof);
  const dr=$('#hutDoor');if(dr)onTap(dr,()=>{if(HUT.door)return;HUT.door=1;SFX.wood();hutDraw();if(HUT.chimney)hutAfterDoor()});
  const ch=$('#hutChim');if(ch)onTap(ch,()=>{if(!HUT.door||HUT.chimney)return;HUT.chimney=1;SFX.place();hutDraw();hutAfterDoor()});
  const ag=$('#hutAgain');if(ag)onTap(ag,()=>{SFX.tap();hutReset();hutDraw()});
}
function hutAddLog(){
  if(HUT.logs>=6)return;
  HUT.logs++;SFX.wood();SFX.hammer(2);hutDraw();
  if(HUT.logs>=6){HUT.step=2;setTimeout(()=>{hutDraw();speak(HSTEPS[2].say,$('#helpBtn'))},450)}
}
function hutAddRoof(){
  if(HUT.roof>=3)return;
  HUT.roof++;SFX.wood();if(HUT.roof>=2)SFX.crunch();hutDraw();
  if(HUT.roof>=3){HUT.step=3;setTimeout(()=>{hutDraw();speak(HSTEPS[3].say,$('#helpBtn'))},450)}
}
function hutAfterDoor(){
  if(HUT.door&&HUT.chimney){HUT.step=4;setTimeout(()=>{hutDraw();speak(HSTEPS[4].say,$('#helpBtn'))},400)}
}
function hutFill(id){
  if(HUT.step!==4||HUT.chink.has(id))return;
  HUT.chink.add(id);SFX.mud();hutDraw();
  const left=$$('#hutSvg .chink').filter(el=>!HUT.chink.has(el.getAttribute('data-id')));
  if(HUT.chink.size>0 && left.length===0){HUT.step=5;HUT.done=true;completeSection('hut');setTimeout(()=>{hutDraw();speak(HSTEPS[5].say,$('#helpBtn'))},400)}
}

registerView('hut',{
  t:'Build a Hut',ico:'i-hut',
  help(){return hutSay()},
  enter(){if(HUT.done&&HUT.step===5){/* keep finished hut */}else if(!HUT.logs&&HUT.step===0){}hutDraw();if(HUT.step===0)SFX.wind(2,.25)},
  fit(){fitSVG($('#hutSvg'),200,1400)},
  leave(){const p=$('#hutPlan');if(p)p.remove()}
});
