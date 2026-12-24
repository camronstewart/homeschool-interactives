'use strict';
/* Samuel's Five Signs: match each prophecy (Helaman 14) to what happened (3 Nephi 1) */
const SIGNS=[
 {ico:'night',p:'There shall be no darkness',pd:'In the night before He comes, there shall be no darkness. It shall seem to people as if it were day. (Helaman 14:3)',f:'The night stayed light',fd:'At the going down of the sun there was no darkness. All that night it was as light as though it was midday. (3 Nephi 1:15, 19)',say:'Samuel said there would be no darkness in the night before Jesus came. And it happened! When the sun went down in Zarahemla, there was no darkness. The night was as light as midday.'},
 {ico:'days',p:'A day and a night and a day',pd:'There shall be one day and a night and a day, as if it were one day and there were no night. (Helaman 14:4)',f:'Two days and a night, with no dark',fd:'The people saw the sun rise and the sun set, and still the night was not dark. It was as if it were one long day. (3 Nephi 1:15\u201319)',say:'Samuel said there would be a day and a night and a day, as if it were one day. And it happened! The people saw the sun rise and set, but the night was never dark.'},
 {ico:'star',p:'A new star shall arise',pd:'There shall a new star arise, such a one as ye never have beheld. (Helaman 14:5)',f:'A new star appeared',fd:'And it came to pass also that a new star did appear, according to the word. (3 Nephi 1:21)',say:'Samuel said a new star would arise, one that no one had ever seen before. And it happened! A new star appeared, according to the word.'},
 {ico:'lights',p:'Great lights in heaven',pd:'There shall be great lights in heaven, and many signs and wonders. (Helaman 14:3, 6)',f:'The heavens were filled with light',fd:'The whole night was filled with light, and the people were astonished at the great sign in the heavens. (3 Nephi 1)',say:'Samuel said there would be great lights in heaven. And it happened! The heavens were filled with light, and the people were astonished.'},
 {ico:'born',p:'The Son of God cometh',pd:'In five years the Son of God cometh, to redeem all those who believe on His name. (Helaman 14:2)',f:'The Lord\u2019s words were fulfilled',fd:'The Lord said, On the morrow come I into the world. And all things came to pass, every whit, according to the words of the prophets. (3 Nephi 1:13, 20)',say:'Samuel promised that in five years, the Son of God would come. And it happened! The Lord told Nephi, On the morrow come I into the world. Every word of the prophets came true.'}];
function signIcon(k){const S={night:'<circle cx="40" cy="50" r="40" fill="#f6c98a"/><circle cx="40" cy="50" r="40" fill="none" stroke="#e8b84a" stroke-width="4"/><path d="M62 26a24 24 0 1 0 0 44 28 28 0 0 1 0-44z" fill="#fff6d8" opacity=".9"/><g fill="#fffbe8"><circle cx="22" cy="30" r="3"/><circle cx="30" cy="66" r="2.5"/><circle cx="16" cy="50" r="2"/></g>',
 days:'<rect x="4" y="44" width="92" height="6" rx="3" fill="#8a7350"/><circle cx="18" cy="34" r="13" fill="#ffd45c"/><path d="M40 47a14 14 0 1 0 14-20 17 17 0 0 1-14 20z" fill="#fff3c0" stroke="#e8b84a" stroke-width="2"/><circle cx="82" cy="34" r="13" fill="#ffd45c"/><g stroke="#ffd45c" stroke-width="3" stroke-linecap="round"><path d="M18 14v-6M4 34h-0M8 22l-4-4M28 22l4-4"/><path d="M82 14v-6M92 22l4-4M72 22l-4-4"/></g><path d="M8 66h84" stroke="#f6c98a" stroke-width="8" stroke-linecap="round"/>',
 star:`<circle cx="50" cy="50" r="42" fill="#141c44"/><path d="M50 -0L54 40L100 50L54 60L50 100L46 60L0 50L46 40Z" fill="#fff4c8" opacity=".35" transform="translate(0,0)"/><path d="${ART.starPath(50,50,30,12,8)}" fill="#fffbe8"/><path d="${ART.starPath(50,50,19,8)}" fill="#ffd86b"/>`,
 lights:`<circle cx="50" cy="50" r="42" fill="#1a2456"/>${[[24,30,10],[52,20,13],[76,36,9],[36,62,12],[66,66,10]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+8}" fill="#ffe9a0" opacity=".25"/><path d="${ART.starPath(x,y,r,r*.4,6)}" fill="#fff8dc"/>`).join('')}`,
 born:'<circle cx="50" cy="50" r="42" fill="#1a2456"/><path d="M18 70h64v8H18z" fill="#8a5a2b"/><path d="M22 62q28-12 56 0z" fill="#e8cf7a"/><ellipse cx="50" cy="56" rx="24" ry="9" fill="#fffaf0"/><circle cx="70" cy="52" r="8" fill="#f3c9a4"/><path d="M50 6L53 26L74 30L53 34L50 54L47 34L26 30L47 26Z" fill="#fff4c8" opacity=".8"/><path d="'+''+'"/>'}[k];
 return `<svg viewBox="0 0 100 100" class="sign-ico">${S}</svg>`}
const SG={sel:null,done:new Set(),order:[]};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function signsBuild(){SG.sel=null;SG.done=new Set();SG.order=shuffle(SIGNS.map((_,i)=>i));
 $('#sgProphecies').innerHTML=SIGNS.map((s,i)=>`<button class="sg-card p" data-i="${i}"><span class="sg-num">${i+1}</span>${signIcon(s.ico)}<b>${s.p}</b><small>${s.pd}</small><span class="tick"><svg><use href="#i-check"/></svg></span></button>`).join('');
 $('#sgFulfilled').innerHTML=SG.order.map(i=>`<button class="sg-card f" data-i="${i}">${signIcon(SIGNS[i].ico)}<b>${SIGNS[i].f}</b><small>${SIGNS[i].fd}</small><span class="tick"><svg><use href="#i-check"/></svg></span></button>`).join('');
 $$('#sgProphecies .sg-card').forEach(c=>onTap(c,()=>pickProphecy(c)));
 $$('#sgFulfilled .sg-card').forEach(c=>onTap(c,()=>pickFulfilled(c)));
 signsCount()}
function signsCount(){$('#tbExtra').innerHTML=CUR==='signs'?`<div class="count"><svg><use href="#i-star"/></svg>${SG.done.size} / ${SIGNS.length}</div>`:''}
function pickProphecy(c){const i=+c.dataset.i;SFX.flip();
 if(SG.done.has(i)){speak(SIGNS[i].say);return}
 SG.sel=i;$$('#sgProphecies .sg-card').forEach(x=>x.classList.toggle('sel',x===c));$$('#sgFulfilled .sg-card').forEach(x=>x.classList.remove('wrong'));
 speak('Samuel said: '+SIGNS[i].p+'. Now find what happened in Zarahemla!')}
function pickFulfilled(c){const j=+c.dataset.i;
 if(SG.done.has(j)){speak(SIGNS[j].say);return}
 if(SG.sel===null){SFX.tap();speak('First tap one of Samuel\u2019s signs on the left. Then find what happened.');return}
 if(j===SG.sel){SG.done.add(j);SFX.match();
  const p=$(`#sgProphecies .sg-card[data-i="${j}"]`);p.classList.add('done');p.classList.remove('sel');c.classList.add('done');
  SG.sel=null;signsCount();speak(SIGNS[j].say);
  if(SG.done.size===SIGNS.length)setTimeout(()=>{if(CUR!=='signs')return;SFX.cheer();confetti(60);speak('You found all five signs! Every word Samuel prophesied came true. Heavenly Father keeps His promises, and Jesus Christ came into the world just as the prophets said.')},9000)}
 else{SFX.oops();c.classList.add('wrong');setTimeout(()=>c.classList.remove('wrong'),700);speak('Not that one. Listen again: Samuel said, '+SIGNS[SG.sel].p+'. Try another card.')}}
onTap($('#sgReset'),()=>{SFX.tap();stopSpeak();signsBuild()});
registerView('signs',{t:"Samuel's Five Signs",ico:'i-scroll',help:'Samuel the Lamanite stood on the wall and told the people what signs would come when Jesus was born. Tap a sign Samuel prophesied on the left. Then tap the card on the right that shows what happened in Zarahemla. Find all five!',enter(){if(!SG.order.length)signsBuild();signsCount()}});
