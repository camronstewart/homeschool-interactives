'use strict';
(()=>{
const SCAF='<svg class="scaf" viewBox="0 0 800 640" role="img" aria-label="Drawing of the chapel with Michelangelo\'s wooden scaffold">'+
 '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c39a"/><stop offset="1" stop-color="#bfa57a"/></linearGradient>'+
 '<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87443"/><stop offset="1" stop-color="#6d4523"/></linearGradient>'+
 '<pattern id="fresco" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#e8d6b4"/><circle cx="14" cy="20" r="9" fill="#c98b6b" opacity=".55"/><rect x="30" y="8" width="22" height="24" fill="#8fa3b8" opacity=".5"/></pattern></defs>'+
 '<rect x="0" y="0" width="800" height="640" fill="#2a1d16"/>'+
 '<path d="M90 600V250Q90 70 400 50Q710 70 710 250V600z" fill="url(#sky)" stroke="#e9dcc2" stroke-width="6"/>'+
 '<path d="M110 250Q115 92 400 72Q685 92 690 250" fill="none" stroke="url(#fresco)" stroke-width="34"/>'+
 '<g fill="#f5ead2" stroke="#8a6d48" stroke-width="3"><path d="M118 360v-70a22 22 0 0144 0v70z"/><path d="M638 360v-70a22 22 0 0144 0v70z"/></g>'+
 '<g fill="#6d4523"><rect x="90" y="236" width="70" height="12"/><rect x="640" y="236" width="70" height="12"/></g>'+
 '<path d="M150 240Q160 150 400 128Q640 150 650 240" fill="none" stroke="url(#wood)" stroke-width="16"/>'+
 '<g stroke="#5a3a1c" stroke-width="5">'+[180,240,300,360,440,500,560,620].map(x=>{const t=(x-150)/500;const y=240-4*112*t*(1-t);return '<line x1="'+x+'" y1="'+(y+8)+'" x2="'+x+'" y2="'+(y+34)+'"/>'}).join('')+'</g>'+
 '<path d="M150 266Q160 176 400 154Q640 176 650 266" fill="none" stroke="#5a3a1c" stroke-width="5" stroke-dasharray="2 0"/>'+
 '<g transform="translate(470 136) scale(1.15)"><circle cx="0" cy="-50" r="9" fill="#e9c39b"/><path d="M-6 -42q6 6 12 0" stroke="#5a3a1c" stroke-width="3" fill="none"/><path d="M-8 -40l-4 40h24l-4-40z" fill="#4a5a7a"/><path d="M6 -36l18 -34" stroke="#e9c39b" stroke-width="5" stroke-linecap="round"/><path d="M24 -70l4 -8" stroke="#5a3a1c" stroke-width="3"/><path d="M-4 0v-2M4 0v-2" stroke="#333" stroke-width="5"/></g>'+
 '<g fill="#3b2a20" opacity=".8">'+[230,300,500,560].map(x=>'<g transform="translate('+x+' 584)"><circle cx="0" cy="-26" r="6"/><rect x="-6" y="-20" width="12" height="20" rx="3"/></g>').join('')+'</g>'+
 '<rect x="90" y="588" width="620" height="14" fill="#7a6650"/>'+
 '<g font-family="Nunito,sans-serif" font-weight="800" font-size="23" fill="#fff">'+
 '<text x="400" y="30" text-anchor="middle">Wet plaster and paint go here</text>'+
 '<text x="330" y="215" text-anchor="middle" fill="#2a1d16">Wooden scaffold, like a bridge</text>'+
 '<text x="400" y="530" text-anchor="middle" fill="#2a1d16">The floor below stays open</text>'+
 '<text x="520" y="300" fill="#2a1d16" font-size="19">Michelangelo stands</text><text x="520" y="322" fill="#2a1d16" font-size="19">and leans back</text>'+
 '</g></svg>';
const PAGES=[
 {img:'assets/portrait.jpg',t:'Meet Michelangelo',yr:'1475',p:['Michelangelo Buonarroti was born in Italy in 1475.','More than anything, he loved to carve statues out of marble. He thought of himself as a sculptor.']},
 {img:'assets/pieta.jpg',t:'A sculptor first',yr:'1499',p:['When he was about 24 years old, he finished this statue, called the Piet\u00e0. It shows Mary holding Jesus after He died on the cross.','It is the only work Michelangelo ever signed. His name is carved on the ribbon across Mary\'s chest.']},
 {img:'assets/julius.jpg',t:'A big job from the Pope',yr:'1508',p:['In 1508, Pope Julius II asked Michelangelo to paint the ceiling of the Sistine Chapel in Rome.','Michelangelo was a sculptor, not a painter, and sometimes he even signed his letters \u201cMichelangelo, sculptor.\u201d But he said yes. He was 33 years old.']},
 {img:'assets/look-floor.jpg',pos:'center 30%',t:'The Sistine Chapel',yr:'1473\u20131481',p:['The chapel is named for Pope Sixtus IV, who built it. Sistine means \u201cof Sixtus.\u201d','Its ceiling is about 68 feet up, as high as a six-story building, and it is longer than a basketball court.']},
 {svg:SCAF,t:'Climbing up high',p:['How do you paint so high? At first, a scaffold was hung from ropes through holes in the ceiling. Michelangelo did not like that. He would have to paint around the holes!','So a new wooden scaffold was built that stood on its own, high up like a bridge, and the floor below stayed open.']},
 {img:'assets/sonnet.jpg',t:'Standing, not lying down',p:['Many people think Michelangelo painted lying on his back. He didn\'t! He stood up and tipped his head far back for hours.','He wrote a funny poem about it: his beard pointed up to heaven, and paint dripped onto his face. In the margin he drew himself painting the ceiling. Can you find him? At the very end he wrote, \u201cI am not a painter.\u201d']},
 {img:'assets/hands.jpg',t:'Painting in fresco',p:['Fresco means \u201cfresh\u201d in Italian. Each morning, fresh wet plaster went onto just one patch of the ceiling, as much as he could paint that day.','The colors soak into the wet plaster and become part of the wall as it dries. Each day\'s patch is called a giornata, \u201ca day\'s work.\u201d Look closely and you can see cracks in the old plaster.']},
 {img:'assets/pan1.jpg',t:'From the door to the altar',p:['Michelangelo started at the door end, with the stories of Noah, and worked his way toward the altar.','Early on, mold grew on his wet plaster. A friend showed him how to fix it, and he kept going. He painted nearly the whole ceiling himself. The last of the nine Bible pictures shows God dividing light from darkness.']},
 {img:'assets/look-flat.jpg',t:'Finished at last!',yr:'1512',p:['On October 31, 1512, after about four years, the ceiling was finished. Michelangelo was 37.','He had painted more than 300 people. People came from everywhere to see it, and they were amazed.']},
 {img:'assets/up2.jpg',t:'The ceiling today',yr:'1980\u20131994',p:['Years later, Michelangelo came back to paint The Last Judgment on the wall behind the altar, from 1536 to 1541.','Over the centuries, smoke from candles made the ceiling dark. From 1980 to 1994, careful restorers cleaned it, and the bright colors came back. Millions of people visit every year and look up, just like you!']}
];
let i=0;const seen=new Set();
function txt(pg){return pg.t+'. '+pg.p.join(' ')}
function show(n,quiet){i=clamp(n,0,PAGES.length-1);const pg=PAGES[i];seen.add(i);
 $('#stPic').innerHTML=pg.svg?pg.svg:'<div class="pic" style="background-image:url('+pg.img+')'+(pg.pos?';background-size:cover;background-position:'+pg.pos+';border-radius:18px':'')+'"></div>';
 $('#stText').innerHTML='<div class="st-head">'+speakBtnHTML('mini-speak big')+'<div><div class="num">Page '+(i+1)+' of '+PAGES.length+'</div><h2>'+pg.t+'</h2></div></div>'+
  '<div class="st-body">'+pg.p.map((p,k)=>'<p>'+(k===0&&pg.yr?'<span class="yr">'+pg.yr+'</span>':'')+p+'</p>').join('')+'</div>'+
  '<div class="st-nav"><button class="arrow" id="stPrev" aria-label="Back"'+(i===0?' disabled':'')+'><svg><use href="#i-left"/></svg></button><div class="st-dots">'+PAGES.map((_,k)=>'<i class="'+(k===i?'on':seen.has(k)?'seen':'')+'"></i>').join('')+'</div><button class="arrow" id="stNext" aria-label="Next"><svg><use href="#'+(i===PAGES.length-1?'i-check':'i-right')+'"/></svg></button></div>';
 bindSpeak($('#stText'),txt(pg));
 onTap($('#stPrev'),()=>{if(i>0){SFX.page();show(i-1)}});
 onTap($('#stNext'),()=>{if(i<PAGES.length-1){SFX.page();show(i+1)}else{SFX.cheer();confetti(60);speak('The end! Now go and look up at the ceiling, or try painting a fresco yourself.');}});
 if(!quiet)setTimeout(()=>{if(CUR==='story')speak(txt(pg),$('#stText .mini-speak'))},250);
}
let sx=null;$('#stPic').addEventListener('pointerdown',e=>{sx=e.clientX});$('#stPic').addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60){SFX.page();show(i+(e.clientX<sx?1:-1))}sx=null});
registerView('story',{t:"Michelangelo's Story",ico:'i-book',help:()=>txt(PAGES[i]),heard:true,enter(){show(i)}});
})();
