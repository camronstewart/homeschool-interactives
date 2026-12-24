'use strict';
/* ---------- 3. Manger to Temple Connector ---------- */
const CN_PAIRS=[
 {id:'bread',left:'Bethlehem, “House of Bread”',right:'The Sacrament',
  icon:'town',ricon:'sacrament',
  say:'Bethlehem means House of Bread. Today we remember Jesus, the Bread of Life, when we take the sacrament each week.'},
 {id:'lamb',left:'Temple lambs & the shepherds',right:'Jesus, the Lamb of God',
  icon:'lamb',ricon:'lamb2',
  say:'The lambs near Bethlehem were cared for by shepherds, and some were raised for temple offerings. Jesus is the Lamb of God, who gave Himself for us.'},
 {id:'temple',left:'Simeon & Anna’s joy in the temple',right:'Temples today, Houses of the Lord',
  icon:'anna',ricon:'temple',
  say:'Simeon and Anna rejoiced when they saw baby Jesus in the temple. Today our temples are Houses of the Lord, where we can feel close to Him and make sacred covenants.'},
 {id:'star',left:'The star over Bethlehem',right:'Following Jesus, the Light of the World',
  icon:'star',ricon:'light',
  say:'The star led people to the newborn Jesus. Today we follow Jesus, the Light of the World, and His light helps us find the way.'},
 {id:'manger',left:'Baby Jesus in the manger',right:'Jesus feeds and cares for us',
  icon:'manger',ricon:'care',
  say:'Baby Jesus was laid in a manger, a humble feeding trough. Today we remember that Jesus feeds our souls and cares for us, the way a good shepherd cares for his flock.'},
 {id:'incense',left:'Frankincense, temple incense',right:'Our prayers rising to Heavenly Father',
  icon:'jar',ricon:'pray',
  say:'Frankincense was burned as incense in the temple, and the smoke rose up. Today our prayers can rise to Heavenly Father, in the name of Jesus Christ.'}
];
const CN_WRONG='Those two don’t go together yet. Try again!';
const CN_START='Tap a picture from the story of Jesus’ birth. Then tap how we remember Him today.';
const CN_PICKED='Now tap the matching card on the other side.';
const CN_DONE='You connected them all! The manger and the temple both teach us about Jesus Christ, and we remember Him every week and in His holy temples.';

function cnIcon(k){
  const wrap=(inner,bg)=>`<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="18" fill="${bg}"/>${inner}</svg>`;
  switch(k){
    case 'town':return wrap(`${ART.stars(18,5,120,80,1.4)}<path d="M0 90C30 80 80 86 120 78V120H0Z" fill="#4b5438"/><g fill="#d9c9a6"><rect x="20" y="62" width="22" height="26"/><rect x="46" y="52" width="26" height="36"/><rect x="76" y="64" width="24" height="24"/></g><rect x="54" y="70" width="8" height="10" fill="#ffd98c"/>`,'#1b2a55');
    case 'sacrament':return wrap(`<ellipse cx="60" cy="92" rx="44" ry="10" fill="#d8d0c0"/><path d="M24 70C24 92 96 92 96 70Z" fill="#ece6da" stroke="#bdb5a6" stroke-width="2"/><ellipse cx="60" cy="70" rx="36" ry="9" fill="#f8f5ee" stroke="#bdb5a6" stroke-width="2"/><g fill="#f3efe6" stroke="#cfc7b8" stroke-width="1.5"><rect x="36" y="50" width="22" height="16" rx="3"/><rect x="60" y="46" width="22" height="16" rx="3"/><rect x="48" y="34" width="22" height="16" rx="3"/></g>`,'#f4ead6');
    case 'lamb':return wrap(ART.sheep(50,92,1.05)+ART.lamb(92,96,.8),'#dfe6cf');
    case 'lamb2':return wrap(`<circle cx="60" cy="60" r="46" fill="#fff8e2" stroke="#e2b24c" stroke-width="4"/>`+ART.lamb(52,92,1.2)+`<path d="M84 30V70" stroke="#b98a2a" stroke-width="4"/><path d="M84 40L104 46L84 52Z" fill="#e2b24c"/>`,'#f6ecd2');
    case 'anna':return wrap(ART.person(40,108,.5,{robe:'#e9e1cf',robe2:'#c9bfa6',head:'#f4efe3',beard:true,arms:'hold'})+ART.person(86,108,.46,{robe:'#6d5a7a',robe2:'#51425c',head:'#d8cfc0',arms:'up'}),'#efe3c8');
    case 'temple':return wrap(`<g transform="translate(14 14) scale(.23)">`+templeFront(0,420,1)+`</g><rect x="6" y="104" width="108" height="8" fill="#cdb991"/>`,'#f4ead6');
    case 'star':return wrap(`${ART.stars(16,9,120,120,1.3)}`+ART.bethStar(60,60,.55),'#1b2a55');
    case 'light':return wrap(`<circle cx="60" cy="60" r="48" fill="url(#gWarmGlow)"/>`+ART.oilLamp(56,104,.5,true),'#23305e');
    case 'manger':return wrap(ART.trough(10,50,.6)+ART.baby(28,50,.6),'#efe3c8');
    case 'care':return wrap(`<path d="M60 100C20 74 12 46 30 32C44 22 56 32 60 42C64 32 76 22 90 32C108 46 100 74 60 100Z" fill="#d96b6b"/><g transform="translate(0 4)">`+ART.lamb(56,76,.75)+`</g>`,'#f6ecd2');
    case 'jar':return wrap(ART.jar(44,100,1,'#c9a06a','#9a7444')+ART.jar(80,100,.9,'#7d8a5a','#586338'),'#efe3c8');
    case 'pray':return wrap(`<circle cx="60" cy="40" r="34" fill="url(#gWarmGlow)"/>`+ART.person(60,110,.42,{robe:'#3d5a8c',robe2:'#2c4370',head:'#f4efe3'}),'#e7dcf0');
  }
  return '';
}
const CN={matched:new Set(),sel:null,order:[]};
function cnShuffle(){const a=CN_PAIRS.map(p=>p.id);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}CN.order=a}
function cnRender(){
  if(!CN.order.length)cnShuffle();
  $('#cnLeft').innerHTML=`<div class="cn-label">From the story of His birth</div>`+CN_PAIRS.map(p=>`<button class="cn-card${CN.matched.has(p.id)?' matched':''}${CN.sel&&CN.sel.id===p.id?' sel':''}" data-id="${p.id}" data-side="l"><span class="cn-ico">${cnIcon(p.icon)}</span><span class="cn-txt">${p.left}</span><span class="cn-tick"><svg><use href="#i-check"/></svg></span></button>`).join('');
  $('#cnRight').innerHTML=`<div class="cn-label">How we remember Him today</div>`+CN.order.map(id=>{const p=CN_PAIRS.find(x=>x.id===id);return `<button class="cn-card${CN.matched.has(p.id)?' matched':''}${CN.sel&&CN.sel.id===p.id?' sel':''}" data-id="${p.id}" data-side="r"><span class="cn-ico">${cnIcon(p.ricon)}</span><span class="cn-txt">${p.right}</span><span class="cn-tick"><svg><use href="#i-check"/></svg></span></button>`}).join('');
  $$('.cn-card').forEach(b=>onTap(b,()=>cnTap(b)));
  cnLines();
}
function cnLines(){
  const svg=$('#cnLines'),wrap=$('#cnWrap');const wr=wrap.getBoundingClientRect();if(!wr.width)return;
  svg.setAttribute('viewBox',`0 0 ${wr.width} ${wr.height}`);
  let s='';
  CN.matched.forEach(id=>{
    const a=$(`.cn-card[data-side=l][data-id="${id}"]`,wrap),b=$(`.cn-card[data-side=r][data-id="${id}"]`,wrap);if(!a||!b)return;
    const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
    const x1=ra.right-wr.left,y1=ra.top+ra.height/2-wr.top,x2=rb.left-wr.left,y2=rb.top+rb.height/2-wr.top;
    s+=`<path d="M${x1} ${y1} C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}" fill="none" stroke="#e2b24c" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
  });
  svg.innerHTML=s;
}
function cnMsg(html,say,kind=''){
  const m=$('#cnMsg');m.className='cn-msg '+kind;m.innerHTML=`${speakBtnHTML()}<p>${html}</p><button class="cn-again" aria-label="Start over"><svg><use href="#i-reset"/></svg></button>`;
  onTap($('.mini-speak',m),()=>speak(say,$('.mini-speak',m)));
  onTap($('.cn-again',m),()=>{SFX.tap();cnReset()});
}
function cnTap(b){
  const id=b.dataset.id,side=b.dataset.side;
  if(CN.matched.has(id)){const p=CN_PAIRS.find(x=>x.id===id);SFX.soft();cnMsg(`<b>${p.left}</b> ↔ <b>${p.right}</b>`,p.say,'ok');speak(p.say,$('#cnMsg .mini-speak'));return}
  if(!CN.sel||CN.sel.side===side){CN.sel={id,side};SFX.tap();cnRender();cnMsg(CN_PICKED,CN_PICKED);return}
  if(CN.sel.id===id){
    CN.matched.add(id);CN.sel=null;const p=CN_PAIRS.find(x=>x.id===id);SFX.match();cnRender();
    if(CN.matched.size===CN_PAIRS.length){sparkles(50);setTimeout(()=>SFX.finish(),600);cnMsg(`<b>${p.left}</b> ↔ <b>${p.right}</b><br>${CN_DONE}`,p.say+' '+CN_DONE,'ok');speak(p.say+' '+CN_DONE,$('#cnMsg .mini-speak'))}
    else{cnMsg(`<b>${p.left}</b> ↔ <b>${p.right}</b>`,p.say,'ok');speak(p.say,$('#cnMsg .mini-speak'))}
  }else{
    CN.sel=null;SFX.oops();b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);cnRender();
    cnMsg(CN_WRONG,CN_WRONG,'no');speak(CN_WRONG,$('#cnMsg .mini-speak'));
  }
}
function cnReset(){CN.matched.clear();CN.sel=null;cnShuffle();cnRender();cnMsg(CN_START,CN_START)}
function cnInit(){if(!CN.order.length||CN.matched.size===CN_PAIRS.length){cnReset()}else{cnRender();cnMsg(CN_START,CN_START)}setTimeout(cnLines,60)}
addEventListener('resize',()=>{if(CUR==='connect')setTimeout(cnLines,80)});
registerView('connect',{t:'Manger to Temple Connector',ico:'i-link',help:'Let’s connect the manger to the temple. Tap a symbol from the story of Jesus’ birth on the left. Then tap how we remember Him today on the right.',enter:cnInit});
