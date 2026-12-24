'use strict';
/* ---------- Mode 3: Old World & New World Together ---------- */
let WD_BUILT=false,WD_SEEN=new Set();
function wdCard(p){
  return `<button class="wd-prophet ${p.world}" data-id="${p.id}">
    <span class="wd-port">${portraitSVG(p)}</span>
    <span class="wd-txt"><b>${p.name}</b><small>${p.when} · ${p.ref}</small><em>${p.short}</em></span>
  </button>`;
}
function buildWorlds(){
  const old=PROPHETS.filter(p=>p.world==='old'),nw=PROPHETS.filter(p=>p.world==='new');
  $('#wdStage').innerHTML=`<div class="wd-wrap">
    <section class="wd-col old">
      <div class="wd-banner">
        <img src="img/old-world.webp" alt="Ancient Jerusalem and the hills toward Bethlehem at dusk">
        <div class="wd-banner-cap"><h3><span>Old World</span><small>Old Testament · Jerusalem &amp; Bethlehem</small></h3></div>
      </div>
      <div class="wd-list">${old.map(wdCard).join('')}</div>
    </section>

    <section class="wd-col new">
      <div class="wd-banner">
        <img src="img/new-world.webp" alt="Ancient New World temple plaza and tower in Zarahemla">
        <div class="wd-banner-cap"><h3><span>New World</span><small>Book of Mormon · Zarahemla &amp; Promised Land</small></h3></div>
      </div>
      <div class="wd-list">${nw.map(wdCard).join('')}</div>
    </section>

    <section class="wd-mid">
      <div class="wd-read" id="wdRead">
        <div class="wd-read-copy">
          <div class="wd-read-k" id="wdReadK">One Savior, two sides of the ocean</div>
          <p id="wdReadT">Tap a prophet on either side to hear his witness.</p>
        </div>
        <div class="wd-read-b">${speakBtnHTML('mini-speak')}<button class="pill parch" id="wdSame">Same Savior</button></div>
      </div>
    </section>
  </div>`;
  $$('.wd-prophet').forEach(b=>onTap(b,()=>wdPick(b.dataset.id,b)));
  const sb=$('#wdRead .mini-speak');
  onTap(sb,()=>speak($('#wdRead').dataset.say||LINES.worldsHelp,sb));
  onTap($('#wdSame'),()=>{SFX.glow();wdShow(null);speak(LINES.worldsSame,sb)});
  WD_BUILT=true;
}
function wdShow(p){
  const r=$('#wdRead');
  if(!p){r.dataset.say=LINES.worldsSame;$('#wdReadK').textContent='One Savior, two sides of the ocean';$('#wdReadT').textContent=LINES.worldsSame;r.className='wd-read same';return}
  r.dataset.say=p.say;r.className='wd-read '+p.world;
  $('#wdReadK').textContent=`${p.name} · ${p.ref} · ${p.book}`;
  $('#wdReadT').textContent='“'+p.clue+'”';
}
function wdPick(id,b){
  const p=PBY[id];SFX.chime();WD_SEEN.add(id);
  $$('.wd-prophet').forEach(x=>x.classList.toggle('sel',x===b));
  b.classList.add('heard');
  wdShow(p);
  speak(p.say,$('#wdRead .mini-speak'));
  const e=$('#tbExtra');if(CUR==='worlds')e.innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${WD_SEEN.size} / 8</div>`;
}
registerView('worlds',{t:'Old World & New World Together',ico:'i-globe',help:LINES.worldsHelp,enter(){if(!WD_BUILT)buildWorlds();$('#tbExtra').innerHTML=`<div class="count"><svg><use href="#i-star"/></svg>${WD_SEEN.size} / 8</div>`}});
