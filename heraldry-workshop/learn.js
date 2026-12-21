'use strict';
/* ================= Colors & Meanings ================= */
function hatchSVG(t){
  // traditional engraver's hatching for each tincture (as drawn in old printed books)
  const L=(x1,y1,x2,y2)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
  let lines='';
  if(t==='or'){for(let y=6;y<100;y+=12)for(let x=6;x<100;x+=12)lines+='<circle cx="'+x+'" cy="'+y+'" r="2.2" fill="#333" stroke="none"/>'}
  if(t==='azure'){for(let y=8;y<100;y+=12)lines+=L(0,y,100,y)}
  if(t==='gules'){for(let x=8;x<100;x+=12)lines+=L(x,0,x,100)}
  if(t==='vert'){for(let k=-100;k<200;k+=12)lines+=L(k,0,k+100,100)}
  if(t==='purpure'){for(let k=-100;k<200;k+=12)lines+=L(k+100,0,k,100)}
  if(t==='sable'){for(let y=8;y<100;y+=12)lines+=L(0,y,100,y);for(let x=8;x<100;x+=12)lines+=L(x,0,x,100)}
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#333" stroke-width="2.4">'+lines+'</g></svg>';
}
let COLSEL='gules';
function colSay(t){return t.name+', '+t.color+'. It is a '+t.kind+'. '+t.kid}
function renderColors(){
  const box=$('#colorsLearn');
  box.innerHTML='<div class="learn-grid tincts">'+TORDER.map(t=>'<button class="lcard'+(COLSEL===t?' on':'')+'" data-lt="'+t+'"><span class="swatch" style="background:'+TINCT[t].hex+'">'+hatchSVG(t)+'</span><b>'+TINCT[t].name+'</b><small>'+TINCT[t].color+'</small><em>'+TINCT[t].kind+'</em></button>').join('')+'</div>'+
   '<div class="learn-info" id="colInfo"></div>';
  $$('[data-lt]',box).forEach(b=>onTap(b,()=>{COLSEL=b.dataset.lt;SFX.pick();renderColors();speak(colSay(TINCT[COLSEL]),$('#colInfo .mini-speak'))}));
  const t=TINCT[COLSEL];
  $('#colInfo').innerHTML='<button class="mini-speak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><h3>'+t.name+' <span>('+t.color+')</span></h3><p class="kindline">'+(t.kind==='metal'?'A metal':'A colour')+'</p><p>'+t.kid+'</p><p class="note">The small picture shows the lines old printers used for '+t.color+' in black-and-white books'+(COLSEL==='argent'?': silver is left plain.':COLSEL==='or'?': little dots for gold.':'.')+'</p></div>';
  onTap($('#colInfo .mini-speak'),()=>speak(colSay(t),$('#colInfo .mini-speak')));
}
registerView('colors',{t:'Colors & Meanings',ico:'i-palette',help:'Heralds call the colors of a coat of arms tinctures. There are two metals, gold and silver, and five colors: red, blue, green, purple and black. Old heralds gave each one a meaning. Tap a color to hear it.',enter(){renderColors()}});

/* ================= Symbols & Meanings ================= */
let SYMSEL='lion';
function renderSymbols(){
  const box=$('#symbolsLearn');
  box.innerHTML='<div class="learn-grid syms">'+CORDER.map(k=>'<button class="lcard sym'+(SYMSEL===k?' on':'')+'" data-ls="'+k+'"><span class="symimg">'+chargeThumb(k,'or')+'</span><b>'+CHARGES[k].name+'</b></button>').join('')+'</div>'+
   '<div class="learn-info" id="symInfo"></div>';
  $$('[data-ls]',box).forEach(b=>onTap(b,()=>{SYMSEL=b.dataset.ls;SFX.pick();renderSymbols();speak(CHARGES[SYMSEL].say,$('#symInfo .mini-speak'))}));
  const c=CHARGES[SYMSEL];
  $('#symInfo').innerHTML='<button class="mini-speak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><span class="bigsym">'+chargeThumb(SYMSEL,'or')+'</span><div><h3>'+c.name+'</h3><p>'+c.say+'</p><p class="note">Meanings like these were written down by heralds long ago. Families often chose symbols that told something about themselves.</p></div>';
  onTap($('#symInfo .mini-speak'),()=>speak(c.say,$('#symInfo .mini-speak')));
}
registerView('symbols',{t:'Symbols & Meanings',ico:'i-lion',help:'The pictures on a coat of arms are called charges. Long ago, heralds said that each one had a meaning, like a lion for courage or a dove for peace. Tap a symbol to hear what it means.',enter(){renderSymbols()}});

/* ================= Famous Shields ================= */
let FAMSEL=0;
function renderFamous(){
  const box=$('#famousBox');
  box.innerHTML='<div class="fam-row">'+FAMOUS.map((f,i)=>'<button class="fam'+(FAMSEL===i?' on':'')+'" data-fam="'+i+'"><span class="fam-img">'+shieldSVG(f.design)+'</span><b>'+f.title+'</b><small>'+f.sub+'</small></button>').join('')+'</div>'+
   '<div class="fam-info" id="famInfo"></div>';
  $$('[data-fam]',box).forEach(b=>onTap(b,()=>{FAMSEL=+b.dataset.fam;SFX.pick();renderFamous();const f=FAMOUS[FAMSEL];speak(f.title+'. '+f.text,$('#famInfo .mini-speak'))}));
  const f=FAMOUS[FAMSEL];
  $('#famInfo').innerHTML='<button class="mini-speak" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><h3>'+f.title+'</h3><p class="bl">'+f.blazon+'</p><p>'+f.text+'</p>'+(f.id==='arthur'?'<button class="trybtn" id="tryArthur"><svg><use href="#i-shield"/></svg>Try Arthur\'s shield in Make a Shield</button>':'')+'</div>';
  onTap($('#famInfo .mini-speak'),()=>speak(f.title+'. '+f.text,$('#famInfo .mini-speak')));
  const tb=$('#tryArthur'); if(tb)onTap(tb,()=>{D=Object.assign(freshDesign(),JSON.parse(JSON.stringify(f.design)));STEP=3;persist();SFX.clang();go('make')});
}
registerView('famous',{t:'Famous Shields',ico:'i-crown',help:'Here are some famous coats of arms. Look for King Arthur\'s three gold crowns on blue, the three gold lions of the kings of England, and the gold fleurs-de-lis of the kings of France. Tap a shield to hear its story.',enter(){renderFamous()}});

/* ================= My Shields ================= */
function renderGallery(){
  const box=$('#galleryBox');
  if(!SAVED.length){box.innerHTML='<div class="empty"><span class="empty-img">'+shieldSVG(freshDesign())+'</span><p>No shields kept yet. Make a shield, then tap <b>Keep in My Shields</b> on the Finish step.</p><button class="trybtn" id="goMake"><svg><use href="#i-shield"/></svg>Make a Shield</button></div>';
    onTap($('#goMake'),()=>{SFX.tap();go('make')});return}
  box.innerHTML='<div class="gal-grid">'+SAVED.map((s,i)=>'<div class="gal"><button class="gal-open" data-open="'+i+'"><span class="gal-img">'+shieldSVG(s.d)+(s.d.motto?'<em>'+esc(s.d.motto)+'</em>':'')+'</span><b>'+esc(s.d.owner||'My shield')+'</b><small>'+esc(blazon(s.d))+'</small></button><button class="gal-del" data-del="'+i+'" aria-label="Remove">✕</button></div>').join('')+'</div>';
  $$('[data-open]',box).forEach(b=>onTap(b,()=>{const s=SAVED[+b.dataset.open];D=Object.assign(freshDesign(),JSON.parse(JSON.stringify(s.d)));STEP=5;persist();SFX.tap();go('make')}));
  $$('[data-del]',box).forEach(b=>onTap(b,()=>{const i=+b.dataset.del;const s=SAVED[i];
    openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="confirm"><h2>Remove this shield?</h2><p>'+esc(s.d.owner||'My shield')+': '+esc(blazon(s.d))+'</p><div class="crow2"><button class="navbtn" id="delNo">Keep it</button><button class="navbtn primary" id="delYes">Remove</button></div></div>');
    onTap($('#delNo'),()=>closeModal());onTap($('#delYes'),()=>{SAVED.splice(i,1);persist();closeModal();renderGallery();SFX.page()});
  }));
}
registerView('gallery',{t:'My Shields',ico:'i-star',help:'These are the coats of arms you kept. Tap one to open it again, print it, or save it.',enter(){renderGallery()}});

/* ================= credits ================= */
window.CREDITS=[
 {title:'Lion rampant or (armed and langued gules)',artist:'Wikimedia Commons contributor',license:'CC BY-SA 4.0',licurl:'https://creativecommons.org/licenses/by-sa/4.0/',page:'https://commons.wikimedia.org/wiki/File:Lion_rampant_or_(armed_and_langued_gules).svg',note:'recolored in the app'},
 {title:'Lion passant guardant or',artist:'Czar Brodie',license:'CC BY-SA 3.0',licurl:'https://creativecommons.org/licenses/by-sa/3.0/',page:'https://commons.wikimedia.org/wiki/File:Lion_passant_guardant_or.svg',note:'the lions of England; recolored in the app'},
 {title:'Heraldic displayed eagle',artist:'Wikimedia Commons contributor',license:'CC BY-SA 3.0',licurl:'https://creativecommons.org/licenses/by-sa/3.0/',page:'https://commons.wikimedia.org/wiki/File:Heraldic_displayed_eagle.svg',note:'recolored in the app'},
 {title:'Tree eradicated 1',artist:'Wikimedia Commons contributor',license:'CC BY-SA 4.0',licurl:'https://creativecommons.org/licenses/by-sa/4.0/',page:'https://commons.wikimedia.org/wiki/File:Tree_eradicated_1.svg',note:'recolored in the app'},
 {title:'Fleur-de-lis-gold',artist:'Wikimedia Commons contributor',license:'Public domain',page:'https://commons.wikimedia.org/wiki/File:Fleur-de-lis-gold.svg',note:'recolored in the app'},
 {title:'Heraldic Crown',artist:'Adsummumbonum',license:'CC BY-SA 4.0',licurl:'https://creativecommons.org/licenses/by-sa/4.0/',page:'https://commons.wikimedia.org/wiki/File:Heraldic_Crown.svg',note:'recolored in the app'},
 {title:'Coa Illustration Elements Arms Sword v2',artist:'Arthur Charles Fox-Davies, A Complete Guide to Heraldry (1909)',license:'Public domain',page:'https://commons.wikimedia.org/wiki/File:Coa_Illustration_Elements_Arms_Sword_v2.svg',note:'recolored in the app'},
 {title:'Coa Illustration Elements Animal Horse Salient',artist:'Gustav Völker',license:'CC0',licurl:'https://creativecommons.org/publicdomain/zero/1.0/',page:'https://commons.wikimedia.org/wiki/File:Coa_Illustration_Elements_Animal_Horse_Salient.svg',note:'recolored in the app'},
 {title:'Coa Illustration Elements Building Castle',artist:'Wikimedia Commons contributor',license:'CC BY-SA 4.0',licurl:'https://creativecommons.org/licenses/by-sa/4.0/',page:'https://commons.wikimedia.org/wiki/File:Coa_Illustration_Elements_Building_Castle.svg',note:'recolored in the app'},
 {title:'Coeur2 (heart)',artist:'Elisabeth stilton',license:'CC BY-SA 3.0',licurl:'https://creativecommons.org/licenses/by-sa/3.0/',page:'https://commons.wikimedia.org/wiki/File:Coeur2.svg',note:'recolored in the app'},
 {title:'Heraldic Sun',artist:'Bruno Vallette',license:'CC BY-SA 3.0',licurl:'https://creativecommons.org/licenses/by-sa/3.0/',page:'https://commons.wikimedia.org/wiki/File:Heraldic_Sun.svg',note:'recolored in the app'},
 {title:'Héraldique meuble Colombe (dove)',artist:'Wikimedia Commons contributor',license:'CC BY-SA 3.0',licurl:'https://creativecommons.org/licenses/by-sa/3.0/',page:'https://commons.wikimedia.org/wiki/File:H%C3%A9raldique_meuble_Colombe.svg',note:'recolored in the app'}
];
window.SOURCES='The cross and the star, the shield shapes, motto ribbons and backgrounds are drawn by this app. Recolored versions of the Creative Commons drawings are shared under the same license as the original. <b>Heraldry sources</b> (retold in simple words): Wikipedia, “Rule of tincture” (metal should not be put on metal, nor colour on colour); Wikipedia, “Division of the field” (per pale, per fess, per bend, per bend sinister, quarterly, per saltire, per chevron); Wikipedia, “Escutcheon (heraldry)” (kite shields, then shorter heater shields by about 1250); W. Cecil Wade, <i>The Symbolisms of Heraldry</i> (1898), pp. 35–36 for the meanings of the tinctures, and its chapters on charges for the lion (courage), eagle, cross, star (mullet), oak (strength), lily (purity), crown, sword, horse, castle, heart, sun and dove; heraldica.org, “Arthurian Heraldry” and Wikipedia, “Attributed arms” (King Arthur: Azure, three crowns Or, later thirteen crowns); Wikipedia, “Royal arms of England”; Wikipedia, “Armorial of the Capetian dynasty” (kings of France). Hatching patterns follow the traditional engraver\'s marks for tinctures. Sounds are made in the browser. Read-aloud uses recorded narration, with your device\'s voice for custom mottos. Fonts: Fraunces and Nunito (SIL Open Font License).';
onTap($('#creditsBtn'),()=>openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Photo credits and sources</h2><ul>'+(window.CREDITS||[]).map(c=>'<li><b>'+c.title+'</b> — '+c.artist+'. '+c.license+(c.licurl?' (<a href="'+c.licurl+'" target="_blank" rel="noopener">license</a>)':'')+'. <a href="'+c.page+'" target="_blank" rel="noopener">Source</a>'+(c.note?'. '+c.note:'')+'</li>').join('')+'<li>'+window.SOURCES+'</li></ul></div>','wide'));

/* ================= home art ================= */
function homeArt(){
  const hero=$('#heroBg');
  hero.innerHTML='<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>'+
   '<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2a55"/><stop offset="1" stop-color="#15142c"/></linearGradient>'+
   '<pattern id="stones" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 30H120M0 60H120M60 0V30M30 30V60M90 30V60" stroke="#fff" stroke-opacity=".05" stroke-width="3"/></pattern>'+
   '<radialGradient id="glow" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#6b5aa8" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>'+
   '<rect width="1600" height="1000" fill="url(#wall)"/><rect width="1600" height="1000" fill="url(#stones)"/><rect width="1600" height="1000" fill="url(#glow)"/>'+
   [[120,'#a3202e'],[1330,'#1d4f91']].map(([x,c])=>'<g transform="translate('+x+' 0)"><path d="M0 0H150V330L75 290 0 330Z" fill="'+c+'"/><path d="M10 10H140V318" fill="none" stroke="#e8c46a" stroke-width="5" opacity=".8"/><rect x="-14" y="0" width="178" height="14" rx="6" fill="#b98a2a"/></g>').join('')+
   '</svg>';
  const put=(id,dd)=>{$('#'+id).innerHTML=shieldSVG(dd)};
  put('tileMake',{shape:'heater',div:'quarterly',cols:['azure','or','or','azure'],charges:[{type:'lion',t:'gules',n:1}]});
  $('#tileColors').innerHTML='<div class="tile-swatches">'+TORDER.map(t=>'<i style="background:'+TINCT[t].hex+'"></i>').join('')+'</div>';
  $('#tileSymbols').innerHTML='<div class="tile-syms">'+['lion','eagle','crown','fleur'].map(k=>chargeThumb(k,'or')).join('')+'</div>';
  put('tileFamous',FAMOUS[0].design);
  put('tileGallery',{shape:'spanish',div:'fess',cols:['vert','argent'],charges:[{type:'tree',t:'vert',n:1}]});
}
loadImages().then(()=>{homeArt(); if(CUR!=='home'&&VIEWS[CUR].enter)VIEWS[CUR].enter();});
