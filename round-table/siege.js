'use strict';
/* ---------- The Siege Perilous ---------- */
const SG={step:0,built:false};
const SG_STEPS=[
 {t:'The empty seat',say:'Merlin said one seat at the Round Table must stay empty. It was called the Siege Perilous, which means the Perilous Seat.',talk:'Merlin, the wise wizard, said that one seat at the Round Table must stay empty. It was called the Siege Perilous. Siege is an old word for seat, so it means the Perilous Seat. Anyone else who dared to sit there would be in great danger. Only one knight could sit there safely: the knight who would find the Holy Grail.',btn:'Tap the empty seat'},
 {t:'Letters of gold',say:'One Pentecost morning, letters of gold appeared on the empty seat: \u201cFour hundred and fifty-four years\u2026\u201d',talk:'Many years later, on the morning of Pentecost, the knights found letters of gold written on the empty seat. The letters said that the seat would be filled four hundred and fifty-four years after the time of Jesus. Sir Lancelot worked out that the day had come.',btn:'Look at the letters'},
 {t:'A young knight',say:'An old man dressed in white led in a young knight in red, with no sword and no shield.',talk:'Suddenly the doors and windows shut by themselves, though the hall did not grow dark. Then an old man dressed in white came in, leading a young knight in red, who carried no sword and no shield. The old man said, Peace be with you, fair lords.',btn:'Open the doors'},
 {t:'The seat of Galahad',say:'Under the cloth on the seat were new letters: \u201cThis is the seat of Galahad.\u201d Galahad sat down, and he was safe.',talk:'The old man led the young knight to the Siege Perilous and lifted the cloth. Underneath were new letters that said, This is the seat of Galahad. He sat down safely, and all the knights marveled. The young knight was Sir Galahad, son of Sir Lancelot, and the legends say he was the one who found the Holy Grail.',btn:'Lift the cloth'}
];
function sgBuild(){
  if(SG.built)return;SG.built=true;
  const seats=KNIGHTS;
  $('#sgBox').innerHTML=tableSVG({uid:'sg',seats})+'<div class="sg-glow" id="sgGlow"></div><div class="sg-letters" id="sgLetters"></div>';
  // small knight markers on the chairs (drawn portraits as circles)
  const box=$('#sgBox');
  seats.forEach((k,i)=>{const a=-Math.PI/2+i*2*Math.PI/seats.length;const rr=44.5;const x=50+Math.cos(a)*rr,y=50+Math.sin(a)*rr;
    const d=document.createElement('div');d.className='sg-mark'+(k.seat?' siege':'');d.dataset.id=k.id;d.style.left=x+'%';d.style.top=y+'%';
    d.innerHTML=k.img?`<i style="background-image:url(${k.img});background-position:${k.pos||'50% 25%'}"></i>`:'<i class="empty"><svg viewBox="0 0 24 24"><use href="#i-star"/></svg></i>';
    box.appendChild(d);});
  const galahad=$('.sg-mark[data-id=galahad]',box);
  // Galahad arrives: hide him until step 3? keep simple: he appears beside the siege at step 2
  const gal=document.createElement('div');gal.className='sg-arrive';gal.id='sgArrive';gal.innerHTML='<img src="assets/k-galahad.jpg" alt="Sir Galahad"><b>Sir Galahad</b>';box.appendChild(gal);
  onTap($('.sg-mark.siege',box),()=>{if(SG.step<SG_STEPS.length-1)sgGo(SG.step+1,true);else sgGo(0,false)});
  onTap($('#sgGlow'),()=>{if(SG.step<SG_STEPS.length-1)sgGo(SG.step+1,true)});
  const bar=$('#sgBar');
  bar.innerHTML=SG_STEPS.map((s,i)=>`<button class="bb" data-step="${i}"><svg><use href="#${['i-seat','i-scroll','i-castle','i-star'][i]}"/></svg><b>${s.t}</b></button>`).join('')+`<button class="bb go" id="sgNext"><svg><use href="#i-right"/></svg><b>Next</b></button>`;
  $$('.bb[data-step]',bar).forEach(b=>onTap(b,()=>sgGo(+b.dataset.step,true)));
  onTap($('#sgNext'),()=>{if(SG.step<SG_STEPS.length-1)sgGo(SG.step+1,true);else sgGo(0,false)});
}
function sgGo(i,talk){
  SG.step=i;const st=SG_STEPS[i];
  $$('#sgBar .bb[data-step]').forEach(b=>b.classList.toggle('on',+b.dataset.step===i));
  $('#sgNext b').textContent=i===SG_STEPS.length-1?'Again':'Next';
  $('#sgNext svg use').setAttribute('href',i===SG_STEPS.length-1?'#i-reset':'#i-right');
  const box=$('#sgBox');box.dataset.step=i;
  const siege=$('.sg-mark.siege',box);
  const L=$('#sgLetters');
  L.innerHTML=i===1?'<span>Four hundred<br>and fifty-four<br>years\u2026</span>':i===3?'<span>This is the<br>seat of<br>Galahad</span>':'';
  L.classList.toggle('on',i===1||i===3);
  // position letters over the siege seat
  if(siege){$('#sgGlow').style.left=siege.style.left;$('#sgGlow').style.top=siege.style.top;L.style.left=siege.style.left;L.style.top=siege.style.top;}
  if(i===1)SFX.sparkle();else if(i===2){SFX.steps()}else if(i===3){SFX.glow();setTimeout(()=>confetti(60),500)}else SFX.tap();
  $('#sgRight').innerHTML=`<div class="k-card"><div class="why-dots">${SG_STEPS.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><h3>${st.t}</h3><p>${st.say}</p>${i===0?'<div class="k-fact"><svg><use href="#i-star"/></svg><span>${st.btn} to go on</span></div>':''}<div class="k-nav"><button class="kn prev" aria-label="Back"><svg><use href="#i-left"/></svg></button><button class="kn next" aria-label="Next"><svg><use href="#i-right"/></svg></button>${speakBtnHTML()}</div></div>`;
  const c=$('#sgRight .k-card');
  onTap($('.prev',c),()=>{if(i>0)sgGo(i-1,true)});
  onTap($('.next',c),()=>{if(i<SG_STEPS.length-1)sgGo(i+1,true)});
  $('.prev',c).classList.toggle('dim',i===0);$('.next',c).classList.toggle('dim',i===SG_STEPS.length-1);
  onTap($('.mini-speak',c),()=>speak(st.talk,$('.mini-speak',c)));
  if(talk)speak(st.talk,$('.mini-speak',c));
}
registerView('siege',{t:'The Siege Perilous',ico:'i-seat',help:'One seat at the Round Table was kept empty. It was called the Siege Perilous. Tap Next, or tap the shining empty seat, to hear who finally sat there.',
  enter(){sgBuild();sgGo(0,false)},leave(){}});
