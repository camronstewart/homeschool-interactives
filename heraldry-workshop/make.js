'use strict';
/* ================= Make a Shield ================= */
const STORE='heraldryWorkshop.v1';
function freshDesign(){return {shape:'heater', div:'plain', cols:['azure'], charges:[], motto:'', name:'', owner:''}}
let D=freshDesign();
let SAVED=[];
try{const s=JSON.parse(localStorage.getItem(STORE)||'{}'); if(s.D)D=Object.assign(freshDesign(),s.D); if(Array.isArray(s.saved))SAVED=s.saved;}catch(e){}
function persist(){try{localStorage.setItem(STORE,JSON.stringify({D,saved:SAVED}))}catch(e){}}

const STEPS=[
 {id:'shape', label:'Shape', say:'Pick a shield shape. Knights carried shields of different shapes in different times and places.'},
 {id:'divide', label:'Split', say:'Would you like to split your shield? Heralds have names for each way of splitting it.'},
 {id:'colors', label:'Colors', say:'Tap a part of the shield, then tap a color. Rule of tincture: metal goes next to a color, never metal on metal or color on color, so shields are easy to see from far away.'},
 {id:'charges', label:'Symbols', say:'Add a symbol, called a charge. Each symbol has a meaning. Then choose its color, keeping the rule of tincture.'},
 {id:'motto', label:'Motto', say:'A motto is a short saying under a coat of arms. Pick one, or type your own. You can also add your name.'},
 {id:'finish', label:'Finish', say:'Your coat of arms is ready! Print it big, print a color-in copy, or save it to your photos.'}
];
let STEP=0, SEL=0, CHARGE_SEL=0;

function say(text, speakIt=false){$('#mkSayText').textContent=text; if(speakIt)speak(text,$('#mkSpeak'))}
onTap($('#mkSpeak'),()=>speak($('#mkSayText').textContent,$('#mkSpeak')));

function renderShield(){
  const box=$('#mkShield');
  box.innerHTML=shieldSVG(D,{selectRegions:STEPS[STEP].id==='colors', sel:SEL});
  if(D.motto){const r=document.createElement('div');r.className='mk-motto';r.innerHTML='<span>'+esc(D.motto)+'</span>';box.appendChild(r)}
  $('#mkBlazon').innerHTML='<b>'+esc(blazon(D))+'</b><small>'+esc(plainWords(D))+'</small>';
  if(STEPS[STEP].id==='colors'){
    $$('.rg',box).forEach(p=>{p.addEventListener('pointerup',()=>{SEL=+p.dataset.region;SFX.pick();renderShield();renderStep(false)})});
  }
}
function renderSteps(){
  $('#mkSteps').innerHTML=STEPS.map((s,i)=>'<button class="stp'+(i===STEP?' on':'')+(i<STEP?' done':'')+'" data-step="'+i+'"><i>'+(i<STEP?'✓':i+1)+'</i><span>'+s.label+'</span></button>').join('');
  $$('.stp').forEach(b=>onTap(b,()=>{STEP=+b.dataset.step;SFX.page();enterStep()}));
  $('#mkBack').disabled = STEP===0;
  $('#mkNext').querySelector('span').textContent = STEP===STEPS.length-1 ? 'Home' : 'Next';
}
function fixCols(){
  const n=DIVS[D.div].n; const cols=D.cols.slice(0,n);
  while(cols.length<n) cols.push('azure');
  // parts that break the rule with an earlier neighbour switch to gold (next to a colour) or blue (next to a metal)
  for(let i=1;i<n;i++){
    const nb=DIVS[D.div].adj.filter(([a,b])=>a===i||b===i).map(([a,b])=>a===i?b:a).filter(j=>j<i).map(j=>cols[j]);
    if(nb.some(t=>isMetal(t)===isMetal(cols[i]))) cols[i]= isMetal(nb[0]) ? 'azure' : 'or';
  }
  D.cols=cols; if(SEL>=n)SEL=0;
}
function miniShield(dd,opt){return shieldSVG(dd,opt)}

function renderStep(resetSay=true){
  const id=STEPS[STEP].id; const body=$('#mkBody'); let h='';
  if(id==='shape'){
    h='<div class="opts shapes">'+SHORDER.map(k=>{const dd=Object.assign({},D,{shape:k,div:'plain',cols:[D.cols[0]],charges:[]});return '<button class="opt'+(D.shape===k?' on':'')+'" data-shape="'+k+'"><span class="opt-img">'+miniShield(dd)+'</span><b>'+SHAPES[k].name+'</b></button>'}).join('')+'</div>';
  } else if(id==='divide'){
    h='<div class="opts divs">'+DIVORDER.map(k=>{const n=DIVS[k].n; const cols=[];for(let i=0;i<n;i++)cols.push(n===1?D.cols[0]:(i===0||i===3?'azure':(i===1||i===2?'or':'azure')));
      const dd={shape:D.shape,div:k,cols,charges:[]};return '<button class="opt'+(D.div===k?' on':'')+'" data-div="'+k+'"><span class="opt-img">'+miniShield(dd)+'</span><b>'+DIVS[k].name+'</b></button>'}).join('')+'</div>';
  } else if(id==='colors'){
    const n=DIVS[D.div].n;
    const names = D.div==='saltire'?['Top','Bottom','Left','Right']:['Top left','Top right','Bottom left','Bottom right'];
    h+='<div class="rgpick">'+(n===1?'<span class="lbl">Shield color</span>':DIVS[D.div].polys.map((_,i)=>'<button class="rgbtn'+(SEL===i?' on':'')+'" data-rgsel="'+i+'"><i style="background:'+TINCT[D.cols[i]].hex+'"></i>'+(n===2?(D.div==='pale'?['Left','Right']:D.div==='fess'?['Top','Bottom']:D.div==='bend'?['Top right','Bottom left']:D.div==='bendsin'?['Top left','Bottom right']:['Top','Bottom'])[i]:names[i])+'</button>').join(''))+'</div>';
    h+='<div class="swatches">'+TORDER.map(t=>{const bad=regionConflicts(D,SEL,t).length>0 && D.cols[SEL]!==t;return '<button class="sw'+(D.cols[SEL]===t?' on':'')+(bad?' bad':'')+'" data-tinct="'+t+'"><i style="background:'+TINCT[t].hex+'"></i><b>'+TINCT[t].color[0].toUpperCase()+TINCT[t].color.slice(1)+'</b><small>'+TINCT[t].name+'</small></button>'}).join('')+'</div>';
    h+='<p class="rule"><svg><use href="#i-book"/></svg><span><b>Rule of tincture:</b> metal (gold, silver) goes next to a color, never metal on metal or color on color.</span></p>';
  } else if(id==='charges'){
    const c=D.charges[0];
    h+='<div class="opts charges"><button class="opt none'+(!c?' on':'')+'" data-charge=""><span class="opt-img nonebox">∅</span><b>None</b></button>'+CORDER.map(k=>{return '<button class="opt'+(c&&c.type===k?' on':'')+'" data-charge="'+k+'"><span class="opt-img chimg" data-ch="'+k+'"></span><b>'+CHARGES[k].name+'</b></button>'}).join('')+'</div>';
    if(c){
      h+='<div class="crow"><div class="cnt"><span class="lbl">How many?</span>'+[1,2,3].map(n=>'<button class="cntbtn'+(c.n===n?' on':'')+'" data-n="'+n+'">'+n+'</button>').join('')+'</div>';
      const good=chargeGoodColors(D,c);
      h+='<div class="swatches small">'+TORDER.map(t=>{const bad=good.length>0&&!good.includes(t)&&c.t!==t;return '<button class="sw'+(c.t===t?' on':'')+(bad?' bad':'')+'" data-chtinct="'+t+'"><i style="background:'+TINCT[t].hex+'"></i><b>'+TINCT[t].color[0].toUpperCase()+TINCT[t].color.slice(1)+'</b></button>'}).join('')+'</div></div>';
    }
  } else if(id==='motto'){
    h+='<div class="motto-box"><label class="lbl" for="mottoIn">Motto</label><div class="inrow"><input id="mottoIn" maxlength="28" placeholder="Type a motto…" value="'+esc(D.motto)+'" autocomplete="off"><button class="clr" id="mottoClear" aria-label="Clear motto">✕</button></div>';
    h+='<div class="chips">'+MOTTOS.map(mt=>'<button class="chip'+(D.motto===mt?' on':'')+'" data-motto="'+esc(mt)+'">'+esc(mt)+'</button>').join('')+'</div>';
    h+='<label class="lbl" for="nameIn">Whose shield is it?</label><div class="inrow"><input id="nameIn" maxlength="22" placeholder="Your name…" value="'+esc(D.owner)+'" autocomplete="off"></div>';
    h+='<div class="chips owners">'+['Eliza','Ian','Luke','Theo','Family'].map(nm=>'<button class="chip own'+(D.owner===nm?' on':'')+'" data-owner="'+nm+'">'+nm+'</button>').join('')+'</div></div>';
  } else if(id==='finish'){
    h+='<div class="finish"><div class="fin-blazon"><small>In heralds\' words</small><b>'+esc(blazon(D))+'</b><span>'+esc(plainWords(D))+'</span></div>';
    h+='<div class="fin-btns">';
    h+='<button class="fbtn" id="btnPrint"><svg><use href="#i-print"/></svg><b>Print</b><small>Big, in color</small></button>';
    h+='<button class="fbtn" id="btnPrintLines"><svg><use href="#i-print"/></svg><b>Color-In Page</b><small>Black outlines to color</small></button>';
    h+='<button class="fbtn" id="btnSave"><svg><use href="#i-save"/></svg><b>Save to Photos</b><small>Picture file</small></button>';
    h+='<button class="fbtn" id="btnKeep"><svg><use href="#i-star"/></svg><b>Keep in My Shields</b><small>Save in this app</small></button>';
    h+='</div><button class="newbtn" id="btnNew"><svg><use href="#i-undo"/></svg>Start a new shield</button></div>';
  }
  body.innerHTML=h;
  wireStep(id);
  if(resetSay) say(STEPS[STEP].say);
}
function chargeThumb(k,t='or'){const img=recolor(k,t);return img?'<img alt="" src="'+img.toDataURL('image/png')+'">':''}

function wireStep(id){
  const body=$('#mkBody');
  if(id==='shape') $$('[data-shape]',body).forEach(b=>onTap(b,()=>{D.shape=b.dataset.shape;SFX.pick();persist();renderShield();renderStep(false);say(SHAPES[D.shape].say,true)}));
  if(id==='divide') $$('[data-div]',body).forEach(b=>onTap(b,()=>{D.div=b.dataset.div;fixCols();SEL=0;SFX.pick();persist();renderShield();renderStep(false);
    let msg=DIVS[D.div].say; if(DIVS[D.div].n>1) msg+=' Tap Colors next to choose a color for each part.';
    // check charges still ok
    say(msg,true)}));
  if(id==='colors'){
    $$('[data-rgsel]',body).forEach(b=>onTap(b,()=>{SEL=+b.dataset.rgsel;SFX.pick();renderShield();renderStep(false)}));
    $$('[data-tinct]',body).forEach(b=>onTap(b,()=>{
      const t=b.dataset.tinct; const conf=regionConflicts(D,SEL,t);
      if(conf.length && D.cols[SEL]!==t){SFX.oops();
        const other=TINCT[D.cols[conf[0]]];
        say('Hmm, '+TINCT[t].color+' next to '+other.color+' breaks the rule of tincture. '+(isMetal(t)?'Metal should not go next to metal.':'A color should not go next to another color.')+' Try '+(isMetal(D.cols[conf[0]])?'a color, like red or blue.':'a metal, gold or silver.'),true);
        b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);return}
      D.cols[SEL]=t;SFX.paint();persist();renderShield();renderStep(false);
      let msg=TINCT[t].kid;
      const c=D.charges[0]; if(c){const cc=chargeConflicts(D,c); if(cc.length) msg+=' Now your '+CHARGES[c.type].name.toLowerCase()+' is hard to see. Try a new color for it in Symbols.'}
      say(msg,true);
    }));
  }
  if(id==='charges'){
    $$('.chimg',body).forEach(s=>{s.innerHTML=chargeThumb(s.dataset.ch, D.charges[0]&&D.charges[0].type===s.dataset.ch?D.charges[0].t:'or')});
    $$('[data-charge]',body).forEach(b=>onTap(b,()=>{
      const k=b.dataset.charge;
      if(!k){D.charges=[];SFX.pick();persist();renderShield();renderStep(false);say('No symbol. Your shield shows just its colors.',true);return}
      const old=D.charges[0]; const c={type:k,t:old?old.t:'or',n:old?old.n:1,layout:'tri'};
      const good=chargeGoodColors(D,c); if(good.length&&!good.includes(c.t)) c.t=good[0];
      D.charges=[c];SFX.place();persist();renderShield();renderStep(false);
      say(CHARGES[k].say+(chargeNeedsHalo(D,c)?' It sits on both metal and color, so it gets a light outline to stand out.':''),true);
    }));
    $$('[data-n]',body).forEach(b=>onTap(b,()=>{const c=D.charges[0];if(!c)return;c.n=+b.dataset.n;SFX.pick();persist();renderShield();renderStep(false);
      const cc=chargeConflicts(D,c); say(c.n===1?'One '+CHARGES[c.type].name.toLowerCase()+'.':NUMW[c.n][0].toUpperCase()+NUMW[c.n].slice(1)+' '+CHARGES[c.type].pl.toLowerCase()+'.'+(cc.length?' Some are hard to see now. Try another color.':''),true)}));
    $$('[data-chtinct]',body).forEach(b=>onTap(b,()=>{const c=D.charges[0];if(!c)return;const t=b.dataset.chtinct;const good=chargeGoodColors(D,c);
      if(good.length>0&&!good.includes(t)&&c.t!==t){SFX.oops();const under=underTinctures(D,c);
        say('The rule of tincture: a '+(isMetal(t)?'metal':'color')+' symbol on a '+(isMetal(t)?'metal':'color')+' would be hard to see. '+(good.length?'Try '+good.map(g=>TINCT[g].color).slice(0,3).join(', ')+'.':'Try putting your symbol on one part of the shield.'),true);
        b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),500);return}
      c.t=t;SFX.paint();persist();renderShield();renderStep(false);say('A '+TINCT[t].color+' '+CHARGES[c.type].name.toLowerCase()+'. '+TINCT[t].kid,true)}));
  }
  if(id==='motto'){
    const mi=$('#mottoIn'), ni=$('#nameIn');
    const upd=()=>{D.motto=mi.value.replace(/\s+/g,' ').slice(0,28);persist();renderShield();$$('.chip[data-motto]',body).forEach(ch=>ch.classList.toggle('on',ch.dataset.motto===D.motto))};
    mi.addEventListener('input',upd);
    mi.addEventListener('focus',()=>{document.body.classList.add('typing')});mi.addEventListener('blur',()=>{document.body.classList.remove('typing');if(D.motto){if(MOTTO_CLIPS[D.motto.trim().toLowerCase()])speak('Your motto: '+D.motto);else speak('Your motto is on the shield.')}});
    ni.addEventListener('input',()=>{D.owner=ni.value.slice(0,22);persist();$$('.chip.own',body).forEach(ch=>ch.classList.toggle('on',ch.dataset.owner===D.owner))});
    onTap($('#mottoClear'),()=>{mi.value='';upd();SFX.tap()});
    $$('[data-motto]',body).forEach(b=>onTap(b,()=>{D.motto=b.dataset.motto;mi.value=D.motto;SFX.pick();persist();renderShield();renderStep(false);speak('Motto: '+D.motto)}));
    $$('[data-owner]',body).forEach(b=>onTap(b,()=>{D.owner=b.dataset.owner;ni.value=D.owner;SFX.pick();persist();renderStep(false)}));
  }
  if(id==='finish'){
    onTap($('#btnPrint'),()=>printShield(false));
    onTap($('#btnPrintLines'),()=>printShield(true));
    onTap($('#btnSave'),()=>savePNG());
    onTap($('#btnKeep'),()=>keepShield());
    onTap($('#btnNew'),()=>{D=freshDesign();STEP=0;SEL=0;persist();enterStep();SFX.page()});
  }
}
function enterStep(){renderSteps();renderShield();renderStep(true);$('#mkBody').scrollTop=0}
onTap($('#mkBack'),()=>{if(STEP>0){STEP--;SFX.page();enterStep()}});
onTap($('#mkNext'),()=>{if(STEP<STEPS.length-1){STEP++;SFX.page();enterStep();if(STEPS[STEP].id==='finish'){SFX.fanfare();confetti(60)}}else{SFX.tap();go('home')}});

registerView('make',{t:'Make a Shield',ico:'i-shield',help:()=>STEPS[STEP].say,enter(){enterStep()}});

/* ================= output: print page + PNG ================= */
function outputCanvas(lines, W=1275, H=1650){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,W,H);
  return new Promise(res=>{
    const svg=shieldSVG(D,{lines});
    const img=new Image();
    img.onload=()=>{
      const title = D.owner ? esc(D.owner)+'’s Coat of Arms' : 'My Coat of Arms';
      // decorative frame
      x.strokeStyle=lines?'#222':'#8a6a2a';x.lineWidth=4;x.strokeRect(46,46,W-92,H-92);
      x.lineWidth=1.5;x.strokeRect(58,58,W-116,H-116);
      x.fillStyle='#111';x.textAlign='center';
      x.font='700 74px Fraunces, Georgia, serif';
      x.fillText(D.owner ? D.owner+'’s Coat of Arms' : 'My Coat of Arms', W/2, 170);
      if(lines){x.font='500 30px Nunito, sans-serif';x.fillStyle='#333';x.fillText('Color it in with the heraldic colors!',W/2,222)}
      // shield
      const sh=Math.min(W*0.74, 940), sw=sh*308/368;
      const sy=lines?262:236;
      x.drawImage(img,(W-sw)/2,sy,sw,sh);
      let y=sy+sh+30;
      // motto ribbon
      if(D.motto){
        x.font='700 52px Fraunces, Georgia, serif';
        const tw=Math.max(420,x.measureText(D.motto).width+150), rh=92, rx=(W-tw)/2;
        x.beginPath();x.moveTo(rx,y);x.lineTo(rx+tw,y);x.lineTo(rx+tw-26,y+rh/2);x.lineTo(rx+tw,y+rh);x.lineTo(rx,y+rh);x.lineTo(rx+26,y+rh/2);x.closePath();
        x.fillStyle=lines?'#fff':'#f6e7bd';x.fill();x.lineWidth=3;x.strokeStyle=lines?'#222':'#8a6a2a';x.stroke();
        x.fillStyle='#111';x.fillText(D.motto,W/2,y+rh/2+18);
        y+=rh+26;
      } else if(lines){
        // blank ribbon to write a motto
        const tw=560, rh=84, rx=(W-tw)/2;
        x.beginPath();x.moveTo(rx,y);x.lineTo(rx+tw,y);x.lineTo(rx+tw-26,y+rh/2);x.lineTo(rx+tw,y+rh);x.lineTo(rx,y+rh);x.lineTo(rx+26,y+rh/2);x.closePath();
        x.lineWidth=3;x.strokeStyle='#222';x.stroke();
        x.fillStyle='#777';x.font='500 26px Nunito, sans-serif';x.fillText('My motto',W/2,y+rh/2+9);
        y+=rh+26;
      }
      // blazon
      const bottom=H-90;
      x.fillStyle='#222';
      if(!lines){
        x.font='italic 600 36px Fraunces, Georgia, serif';x.fillText(blazon(D),W/2,Math.min(y+44,bottom-44));
        x.font='500 26px Nunito, sans-serif';x.fillStyle='#444';x.fillText(plainWords(D),W/2,Math.min(y+88,bottom));
      } else {
        x.font='500 26px Nunito, sans-serif';x.fillStyle='#444';
        const items=TORDER.map(t=>[TINCT[t].name+' = '+TINCT[t].color.charAt(0).toLowerCase()+TINCT[t].color.slice(1).toLowerCase(), t]);
        x.font='600 27px Nunito, sans-serif';
        const gap=34;
        [items.slice(0,4),items.slice(4)].forEach((row,r)=>{
          const ws=row.map(it=>x.measureText(it[0]).width+44), tot=ws.reduce((a,b)=>a+b,0)+gap*(row.length-1);
          let kx=(W-tot)/2; const ky=Math.min(y+40+r*46,bottom-30);
          row.forEach((it,i)=>{ x.fillStyle='#fff'; x.beginPath(); x.arc(kx+15,ky-9,14,0,Math.PI*2); x.fill(); x.lineWidth=2.5; x.strokeStyle='#222'; x.stroke();
            x.fillStyle='#222'; x.textAlign='left'; x.fillText(it[0],kx+38,ky); kx+=ws[i]+gap; });
        });
        x.textAlign='center';
        y+=46;
        x.font='italic 500 26px Fraunces, Georgia, serif';x.fillText(blazon(D),W/2,Math.min(y+80,bottom));
      }
      x.font='500 20px Nunito, sans-serif';x.fillStyle='#888';x.fillText('Heraldry Workshop · Stewart Family Homeschool',W/2,H-66);
      res(c);
    };
    img.onerror=()=>res(c);
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  });
}
async function ensureFonts(){try{await Promise.all([document.fonts.load('700 74px Fraunces'),document.fonts.load('500 30px Nunito')])}catch(e){}}
let PRINT_LINES=false;
async function printShield(lines){
  SFX.tap(); PRINT_LINES=lines;
  await ensureFonts();
  const c=await outputCanvas(lines, 1275, 1650);
  const url=c.toDataURL('image/png');
  const pa=$('#printArea'); pa.innerHTML='<img alt="Coat of arms" src="'+url+'">';
  const im=pa.querySelector('img');
  if(!im.complete) await new Promise(r=>{im.onload=r;im.onerror=r});
  document.body.classList.add('printing');
  setTimeout(()=>{window.print()},120);
}
addEventListener('afterprint',()=>{document.body.classList.remove('printing')});
async function savePNG(){
  SFX.tap(); await ensureFonts();
  const c=await outputCanvas(false,1275,1650);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));
  const fname=((D.owner?D.owner+'-':'')+'coat-of-arms.png').toLowerCase().replace(/[^a-z0-9.-]+/g,'-');
  const url=URL.createObjectURL(blob);
  let shared=false;
  try{const f=new File([blob],fname,{type:'image/png'}); if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'My Coat of Arms'});shared=true}}catch(e){ if(e&&e.name==='AbortError')shared=true }
  if(!shared){const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove()}
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="savecard"><h2>Your coat of arms picture</h2><img alt="Your coat of arms" src="'+url+'"><p>On an iPad, touch and hold the picture, then tap <b>Save to Photos</b>. Or use the download or share sheet that just opened.</p><a class="dl" href="'+url+'" download="'+fname+'"><svg><use href="#i-save"/></svg>Download PNG</a></div>','wide');
  SFX.chime();
}
function keepShield(){
  const copy=JSON.parse(JSON.stringify(D));
  SAVED.unshift({d:copy, when:Date.now()}); SAVED=SAVED.slice(0,12); persist();
  SFX.chime(); toast('Saved to My Shields');
}
