'use strict';
const SECTIONS=['hut','warm','meal','friends','drill','spring'];
const MILESTONES=[
  {id:'start',date:'December 19, 1777',short:'Dec 19',label:'The army arrives'},
  {id:'hut',date:'January 1778',short:'January',label:'The huts go up'},
  {id:'warm',date:'January 1778',short:'Fire',label:'The camp stays warm'},
  {id:'meal',date:'January 1778',short:'Meal',label:'They share what they have'},
  {id:'friends',date:'February 1778',short:'February',label:'Friends come to camp'},
  {id:'drill',date:'March 1778',short:'March',label:'The army learns to drill'},
  {id:'spring',date:'June 19, 1778',short:'June 19',label:'Spring, and a march'}
];
function loadCamp(){
  try{return JSON.parse(localStorage.getItem('vf-camp')||'{}')}catch(e){return {}}
}
function saveCamp(){try{localStorage.setItem('vf-camp',JSON.stringify({done:CAMP.done}))}catch(e){}}
const CAMP={done:Object.assign({hut:false,warm:false,meal:false,friends:false,drill:false,spring:false},loadCamp().done||{})};

function latestMilestone(){
  let last=MILESTONES[0];
  for(const m of MILESTONES){if(m.id==='start'||CAMP.done[m.id])last=m}
  return last;
}
function renderDateBadge(){
  const m=latestMilestone();
  const box=$('#tbExtra');if(!box)return;
  box.innerHTML=`<div class="count"><svg><use href="#i-cal"/></svg><span>${m.short}</span></div>`;
}
function renderHomeCal(){
  const el=$('#homeCal');if(!el)return;
  const last=latestMilestone();
  el.innerHTML=MILESTONES.map(m=>{
    const on=m.id==='start'||CAMP.done[m.id];
    const now=m.id===last.id;
    return `<div class="cal-m${on?' on':''}${now?' now':''}" data-id="${m.id}"><i></i><b>${m.short}</b></div>`;
  }).join('');
}
function markTiles(){
  $$('.tile').forEach(t=>{t.classList.toggle('done',!!CAMP.done[t.dataset.go])});
}
function completeSection(id){
  if(CAMP.done[id])return;
  CAMP.done[id]=true;saveCamp();
  const m=MILESTONES.find(x=>x.id===id);
  renderDateBadge();renderHomeCal();markTiles();
  if(m){toast(m.date+' \u2014 '+m.label,2800);if(id==='spring'){SFX.cheer();confetti(90)}else SFX.chime()}
}

registerView('home',{t:'Valley Forge Winter',ico:'i-snow',help:VIEWS.home.help,enter(){renderHomeCal();markTiles();snowflakes($('#homeSnow'),40)}});
renderHomeCal();markTiles();
