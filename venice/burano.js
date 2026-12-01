'use strict';
const BU_COLORS=['#d44a3a','#f0c43a','#3aa0c8','#e58ab0','#5aa86a','#f3efe6','#6b5bd4','#e07a2a','#1e7a8a','#2c3e50'];
const BU_PARTS=['wall','shutters','door','trim'];
const Bu={part:'wall',color:BU_COLORS[0],houses:[
  {wall:'#d44a3a',shutters:'#f3efe6',door:'#2c3e50',trim:'#f0c43a'},
  {wall:'#3aa0c8',shutters:'#f0c43a',door:'#1e7a8a',trim:'#f3efe6'},
  {wall:'#f0c43a',shutters:'#d44a3a',door:'#2c3e50',trim:'#5aa86a'}
],sel:1,photo:0};
const BU_PHOTOS=[
  {img:'assets/burano2.jpg',title:'Welcome to Burano',say:'Look at these houses! Red, blue, pink, yellow, green. Fishermen painted them bright so they could find their own front door after a long day on the lagoon, even when the fog came in.'},
  {img:'assets/burano.jpg',title:'A colorful street',say:'Every house has its own color. Neighbors try not to pick the same one. A leaning bell tower watches over the island — it tilts a little, like a friendly hat.'},
  {img:'assets/burano3.jpg',title:'By the canal',say:'Even the canals on Burano are lined with painted houses and little boats. It feels like a toy town, but real families live here.'}
];

function houseSVG(h,i){
  const w=140,H=210;
  return `<svg class="bu-house${Bu.sel===i?' on':''}" data-i="${i}" viewBox="0 0 ${w} ${H}" role="img">
    <ellipse cx="70" cy="200" rx="58" ry="8" fill="rgba(30,60,80,.18)"/>
    <rect class="bu-wall" x="18" y="70" width="104" height="122" fill="${h.wall}" stroke="#2a1c12" stroke-width="1.6"/>
    <rect x="18" y="70" width="14" height="122" fill="#000" opacity=".12"/>
    <rect x="108" y="70" width="14" height="122" fill="#fff" opacity=".1"/>
    <polygon points="12,74 70,16 128,74" fill="${h.trim}" stroke="#2a1c12" stroke-width="1.6"/>
    <g stroke="#6a3a22" stroke-width="1.2" opacity=".55">
      <line x1="24" y1="66" x2="66" y2="24"/><line x1="36" y1="66" x2="70" y2="32"/>
      <line x1="48" y1="66" x2="78" y2="36"/><line x1="92" y1="66" x2="74" y2="48"/>
      <line x1="104" y1="66" x2="86" y2="48"/><line x1="116" y1="66" x2="98" y2="48"/>
    </g>
    <rect x="86" y="28" width="14" height="28" fill="${h.trim}" stroke="#2a1c12" stroke-width="1.2"/>
    <rect x="84" y="24" width="18" height="6" fill="#6a3a22"/>
    <rect x="28" y="88" width="28" height="32" fill="#9fd4ef" stroke="#2a1c12" stroke-width="1.2"/>
    <rect x="26" y="88" width="8" height="32" fill="${h.shutters}"/><rect x="50" y="88" width="8" height="32" fill="${h.shutters}"/>
    <rect x="84" y="88" width="28" height="32" fill="#9fd4ef" stroke="#2a1c12" stroke-width="1.2"/>
    <rect x="82" y="88" width="8" height="32" fill="${h.shutters}"/><rect x="106" y="88" width="8" height="32" fill="${h.shutters}"/>
    <rect x="26" y="120" width="32" height="7" fill="#6a4a28"/>
    <circle cx="30" cy="118" r="3.2" fill="#3a8a3a"/><circle cx="40" cy="116" r="3.6" fill="#c45c3e"/><circle cx="50" cy="118" r="3" fill="#d4a024"/>
    <rect x="58" y="140" width="28" height="52" fill="${h.door}" stroke="#2a1c12" stroke-width="1.4"/>
    <rect x="60" y="144" width="10" height="20" fill="#000" opacity=".15"/><rect x="74" y="144" width="10" height="20" fill="#000" opacity=".15"/>
    <circle cx="80" cy="168" r="2.2" fill="#e0b15a"/>
    <rect x="18" y="186" width="104" height="8" fill="#c9b89a" stroke="#2a1c12" stroke-width="1"/>
  </svg>`;
}

function buPhoto(){
  const P=BU_PHOTOS[Bu.photo];
  const el=$('#buPhoto');
  el.style.backgroundImage=`url(${P.img})`;
  el.innerHTML=`<div class="bu-note">${speakBtnHTML()}<div><h3>${P.title}</h3><p>${P.say}</p></div></div>`;
  bindSpeak(el,P.title+'. '+P.say);
}
function buPaint(){
  const el=$('#buPaint');
  el.innerHTML=`<div class="bu-street">${Bu.houses.map((h,i)=>houseSVG(h,i)).join('')}</div>`;
  $$('.bu-house',el).forEach(h=>onTap(h,()=>{SFX.tap();Bu.sel=+h.dataset.i;buPaint();buBar()}));
}
function buBar(){
  const bar=$('#buBar');
  bar.innerHTML=`
    <button class="bu-part" data-ph="-1" aria-label="Last photo"><svg style="width:22px;height:22px"><use href="#i-left"/></svg></button>
    <button class="bu-part" data-ph="1" aria-label="Next photo"><svg style="width:22px;height:22px"><use href="#i-right"/></svg></button>
    ${BU_PARTS.map(p=>`<button class="bu-part${Bu.part===p?' on':''}" data-part="${p}">${p}</button>`).join('')}
    ${BU_COLORS.map(c=>`<button class="bu-sw${Bu.color===c?' on':''}" data-c="${c}" style="background:${c}"></button>`).join('')}`;
  $$('.bu-part[data-ph]',bar).forEach(b=>onTap(b,()=>{SFX.tap();Bu.photo=(Bu.photo+ +b.dataset.ph+BU_PHOTOS.length)%BU_PHOTOS.length;buPhoto();
    const P=BU_PHOTOS[Bu.photo];speak(P.title+'. '+P.say, $('#helpBtn'))}));
  $$('.bu-part[data-part]',bar).forEach(b=>onTap(b,()=>{SFX.tap();Bu.part=b.dataset.part;buBar()}));
  $$('.bu-sw',bar).forEach(b=>onTap(b,()=>{SFX.paint();Bu.color=b.dataset.c;Bu.houses[Bu.sel][Bu.part]=Bu.color;buPaint();buBar()}));
}

registerView('burano',{
  t:'Colorful Burano',ico:'i-house',
  help:'Burano is a little island of bright houses. Look at the real street, then paint your own houses. Tap a house, pick a part — the wall, shutters, door, or trim — and tap a color. Fishermen used bright colors so they could find home in the fog.',
  enter(){buPhoto();buPaint();buBar()}
});
