'use strict';
/* ---------- 1. Pack for a First-Century Journey ---------- */
const PACK_ORDER=['waterskin','bread','cloak','lamp','swaddle','flashlight','suitcase','sneakers'];
let packed=[],packDoneSaid=false;
function buildPack(){drawPackRoom($('#pkRoom'));
  $('#pkItems').innerHTML=PACK_ORDER.map(k=>{const it=LINES.pack[k];return '<button class="pk-item" data-k="'+k+'" aria-label="'+it.name+'"><span class="pk-art">'+itemSVG(k)+'</span><b>'+it.name+'</b><span class="pk-mark"></span></button>'}).join('');
  $$('.pk-item').forEach(b=>onTap(b,()=>tapPack(b)));
  renderBundle();updatePackCount()}
function renderBundle(){$('#pkBundle').innerHTML=bundleSVG(packed)}
function updatePackCount(){$('#tbExtra').innerHTML=CUR==='pack'?'<div class="count"><svg><use href="#i-bag"/></svg>'+packed.length+' / 5</div>':''}
function tapPack(b){const k=b.dataset.k,it=LINES.pack[k];
  if(it.ok){if(packed.includes(k)){SFX.tap();speak(it.say,null);return}
    packed.push(k);b.classList.add('got');b.querySelector('.pk-mark').innerHTML='<svg><use href="#i-check"/></svg>';
    SFX.plop();setTimeout(()=>SFX.chime(),120);renderBundle();updatePackCount();
    if(packed.length===5&&!packDoneSaid){packDoneSaid=true;setTimeout(()=>{confetti(90);SFX.cheer();speak(it.say+' '+LINES.packDone)},900);toast('🧳 The bundle is packed!',2600)}
    else speak(it.say);
  }else{b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');SFX.oops();speak(it.say)}}
function resetPack(){packed=[];packDoneSaid=false;$$('.pk-item').forEach(b=>{b.classList.remove('got','nope');b.querySelector('.pk-mark').innerHTML=''});renderBundle();updatePackCount()}
registerView('pack',{t:'Pack for the Journey',ico:'i-bag',help:LINES.packHelp,enter(){if(!$('#pkItems').children.length)buildPack();updatePackCount();
  $('#tbExtra').insertAdjacentHTML('beforeend','<button class="tb-btn small" id="pkReset" aria-label="Start over"><svg><use href="#i-reset"/></svg></button>');onTap($('#pkReset'),()=>{SFX.tap();resetPack()})}});
