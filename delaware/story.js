'use strict';
/* The Story: from a hard year to the surprise at Trenton, told gently with old pictures */
const SLIDES=[
 {img:'continentals.jpg',cap:'A hard year',kb:'kb1',pos:'50% 30%',say:'In the summer of 1776, America said it would be a free country. But that fall, the American army lost battle after battle. The British army pushed them out of New York and chased them all the way across New Jersey.'},
 {img:'crosssite.jpg',cap:'Cold and tired',kb:'kb2',say:'In December, Washington\'s army crossed the Delaware River into Pennsylvania to be safe. It was cold. Many soldiers had worn out shoes and thin coats. And many planned to go home on December 31st, when their time in the army was over.'},
 {img:'paine.jpg',cap:'Words of courage',kb:'kb3',pos:'50% 25%',act:'quote',say:'Thomas Paine wrote words to give the soldiers courage. Washington had them read out loud to his army: These are the times that try men\'s souls. That means: this is a very hard time, and it tests how brave and faithful we are.'},
 {img:'hessian.jpg',cap:'A bold plan',kb:'kb1',pos:'50% 20%',fit:true,say:'Across the river, in the town of Trenton, were about 1,500 Hessian soldiers. They came from Germany and were paid to fight for the British king. Washington made a bold plan: cross the river on Christmas night, and surprise them in the morning.'},
 {img:'sully.jpg',cap:'Christmas night',kb:'kb2',act:'river',say:'On Christmas night, the army crossed the icy Delaware River in a howling storm of snow and sleet. Washington crossed with his men. This painting by Thomas Sully shows him on the riverbank, watching the boats. Tap the boat button to steer a boat yourself!'},
 {img:'soldiers.jpg',cap:'The long march',kb:'kb3',pos:'50% 35%',say:'Then the soldiers marched nine miles through the snow to Trenton. Some had no shoes and wrapped rags around their feet. Today, people dress like the soldiers of 1776 to remember them.'},
 {img:'mcbarron.jpg',cap:'Surprise at Trenton',kb:'kb1',say:'At 8 in the morning, the Americans came into Trenton from two sides. The Hessians were surprised! The fight was short, less than an hour. Most of the Hessian soldiers surrendered, which means they gave up. Very few Americans were hurt.'},
 {img:'trumbull.jpg',cap:'Kind to prisoners',kb:'kb2',say:'About 900 Hessians became prisoners. Washington told his soldiers to treat them kindly. In this painting by John Trumbull, Washington reaches out his hand to the Hessian commander, Colonel Rall, who was badly hurt.'},
 {img:'princeton.jpg',cap:'Princeton',kb:'kb3',pos:'50% 25%',fit:true,say:'A week later, Washington surprised the British army again, at the town of Princeton, and won again. The painter Charles Willson Peale was a soldier there. He painted Washington after the battle.'},
 {img:'reen3.jpg',cap:'Why it mattered',kb:'kb1',act:'end',say:'The army had almost given up. After Trenton, hope came back! Many soldiers agreed to stay longer, and new soldiers joined. The war went on for years, but the new country was alive. Every Christmas, people row across the Delaware River to remember that brave night.'}];
const ST={i:0};const stStage=$('#stStage');
$('#stDots').innerHTML=SLIDES.map((s,i)=>`<i data-i="${i}"></i>`).join('');
function stShow(i){ST.i=clamp(i,0,SLIDES.length-1);const s=SLIDES[ST.i];stopSpeak();stopSong();
 stStage.innerHTML=`<div class="st-bg" style="background-image:url(assets/${s.img})"></div><div class="st-img ${s.kb}${s.fit?' fit':''}" style="background-image:url(assets/${s.img});${s.pos?'background-position:'+s.pos:''}"></div><div class="st-cap"><button class="mini-speak" id="stSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><b>${s.cap}</b></div>${s.act?'<div class="st-act" id="stAct"></div>':''}`;
 onTap($('#stSay'),()=>speak(s.say,$('#stSay')));
 $$('#stDots i').forEach((d,k)=>d.classList.toggle('on',k===ST.i));$('#stPrev').classList.toggle('hide',ST.i===0);$('#stNext').classList.toggle('hide',ST.i===SLIDES.length-1);
 if(s.act==='quote'){$('#stAct').innerHTML=`<div class="st-quote"><img src="assets/crisis.jpg" alt="The American Crisis, 1776"><div><b>“These are the times that try men’s souls.”</b><small>Thomas Paine, <i>The American Crisis</i>, December 1776</small></div></div>`}
 if(s.act==='river'){$('#stAct').innerHTML=`<button class="st-go" id="stGo" aria-label="Cross the river"><img src="assets/t-river.jpg" alt=""><svg><use href="#i-boat"/></svg></button>`;onTap($('#stGo'),()=>{SFX.tap();go('river')})}
 if(s.act==='end'){$('#stAct').innerHTML=`<button class="st-again" id="stAgain" aria-label="Start again"><svg><use href="#i-reset"/></svg></button><button class="st-go" id="stGo" aria-label="Washington the leader"><img src="assets/t-leader.jpg" alt=""><svg><use href="#i-medal"/></svg></button>`;onTap($('#stAgain'),()=>{SFX.tap();stShow(0)});onTap($('#stGo'),()=>{SFX.tap();go('leader')});setTimeout(()=>{if(CUR==='story'&&ST.i===SLIDES.length-1)playSong('yankee')},600)}
 if(s.act)$('#stAct').style.pointerEvents='none';
 setTimeout(()=>{if(CUR==='story'&&ST.i===i)speak(s.say,$('#stSay'))},350);SFX.page()}
onTap($('#stPrev'),()=>stShow(ST.i-1));onTap($('#stNext'),()=>stShow(ST.i+1));
$$('#stDots i').forEach(d=>onTap(d,()=>stShow(+d.dataset.i)));
(function(){let x0=null;stStage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=e.clientX});stStage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>70)stShow(ST.i+(dx<0?1:-1))})})();
registerView('story',{t:'The Story of Trenton',ico:'i-book',help:()=>SLIDES[ST.i].say,enter(){VIEWS.story.heard=true;stShow(ST.i)},leave(){stopSong()}});
window.STORY={ST,stShow,SLIDES};
