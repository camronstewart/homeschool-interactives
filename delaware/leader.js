'use strict';
/* Washington the Leader: six medals for six good qualities, ending with his faith */
const MEDALS=[
 {id:'brave',ico:'i-boat',name:'Brave',img:'sully.jpg',say:'Washington was brave. He crossed the icy river in the same storm and the same cold as his soldiers. A good leader does not ask others to do what he will not do himself.'},
 {id:'try',ico:'i-reset',name:'Never gives up',img:'continentals.jpg',say:'After losing battle after battle, many people thought the war was over. Washington did not give up. He made a new plan and tried again. And it worked!'},
 {id:'care',ico:'i-heart',name:'Cares for others',img:'soldiers.jpg',say:'Washington cared about his soldiers. When their time in the army was almost over, he asked them to stay six more weeks. A soldier remembered him saying: My brave fellows, you have done all I asked you to do, and more. But your country is at stake. Many of them stayed.'},
 {id:'kind',ico:'i-hat',name:'Kind to all',img:'trumbull.jpg',say:'Washington was kind, even to the enemy soldiers he captured. He told his officers to treat the prisoners with humanity. That means with kindness and respect.'},
 {id:'team',ico:'i-soldier',name:'Works together',img:'knox.jpg',say:'Washington listened to his helpers and let each one do what he did best. Henry Knox, in this painting, was in charge of the cannons. John Glover and his sailors handled the boats.'},
 {id:'faith',ico:'i-star',name:'Faith in God',img:'stuart.jpg',say:'Washington believed God was watching over America. Later, he wrote that the hand of Providence was easy to see in the war. Providence means God\'s loving help.'}];
const LD={got:new Set()};
const LD_INTRO='George Washington was the leader of the American army. What made him a good leader? Tap each medal to find out.';
const LD_END='You earned all six medals! The Book of Mormon tells that God would help the people in America become free. And the Lord said He set up the Constitution of this land by the hands of wise men whom He raised up for this very purpose. Like Washington, you can be brave, keep trying, care for others, be kind, work together, and trust in God.';
function ldBuild(){$('#ldPortrait').innerHTML=`<div class="ld-pic" style="background-image:url(assets/peale1776.jpg)"></div><div class="ld-cap">${speakBtnHTML('mini-speak big')}<div><b>General Washington</b><small>Painted by Charles Willson Peale, 1776</small></div></div>`;
 onTap($('#ldPortrait .mini-speak'),e=>speak(LD_INTRO,e.currentTarget));
 $('#ldMedals').innerHTML=MEDALS.map(m=>`<button class="ld-medal" data-id="${m.id}"><span class="ld-disc"><svg><use href="#${m.ico}"/></svg></span><b>${m.name}</b></button>`).join('');
 $$('#ldMedals .ld-medal').forEach(b=>onTap(b,()=>ldOpen(b.dataset.id)));LD.built=true}
function ldOpen(id){const m=MEDALS.find(q=>q.id===id);SFX.medal();LD.got.add(id);$(`.ld-medal[data-id="${id}"]`).classList.add('got');
 const card=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ph-card"><div class="ph-img" style="background-image:url(assets/${m.img})"></div><div class="ph-body">${speakBtnHTML('mini-speak big')}<h2>${m.name}</h2><small>${LD.got.size} of 6 medals</small></div></div>`,'photo');
 const sp=$('.mini-speak',card);onTap(sp,()=>speak(m.say,sp));speak(m.say,sp);
 if(LD.got.size===MEDALS.length&&!LD.done){LD.done=true;closeModal.cb=()=>setTimeout(ldEnd,300)}}
function ldEnd(){SFX.huzzah();confetti(90);const c=openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="ld-end">${speakBtnHTML('mini-speak big')}<h2>All six medals!</h2>
 <blockquote>“The Gentiles that had gone out of captivity were delivered by the power of God out of the hands of all other nations.”<cite>1 Nephi 13:19</cite></blockquote>
 <blockquote>“For this purpose have I established the Constitution of this land, by the hands of wise men whom I raised up unto this very purpose.”<cite>Doctrine and Covenants 101:80</cite></blockquote>
 <blockquote>“The hand of Providence has been so conspicuous in all this…”<cite>George Washington, letter to Thomas Nelson, 1778</cite></blockquote>
 <div class="ld-end-btns"><button class="rv-go alt" id="ldAgain" aria-label="Start again"><svg><use href="#i-reset"/></svg></button><button class="rv-go" id="ldSong" aria-label="Play Yankee Doodle"><svg><use href="#i-music"/></svg></button></div></div>`,'wide');
 const sp=$('.mini-speak',c);onTap(sp,()=>speak(LD_END,sp));speak(LD_END,sp);onTap($('#ldSong'),()=>{stopSpeak();playSong('yankee',$('#ldSong'))});
 onTap($('#ldAgain'),()=>{LD.got.clear();LD.done=false;$$('.ld-medal').forEach(b=>b.classList.remove('got'));closeModal()})}
registerView('leader',{t:'Washington the Leader',ico:'i-medal',help:LD_INTRO,enter(){if(!LD.built)ldBuild()},leave(){stopSong()}});
window.LEADER={LD,ldOpen,ldEnd};

// snow on the home screen
$$('.snowfall').forEach(box=>{let h='';for(let i=0;i<46;i++)h+=`<i style="left:${rnd(0,100).toFixed(1)}%;--s:${rnd(3,8).toFixed(1)}px;--o:${rnd(.4,.95).toFixed(2)};--t:${rnd(7,15).toFixed(1)}s;--d:${(-rnd(0,15)).toFixed(1)}s;--dx:${rnd(-60,60).toFixed(0)}px"></i>`;box.innerHTML=h});
window.__ready=true;
