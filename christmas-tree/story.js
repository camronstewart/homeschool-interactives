'use strict';
/* Tree Story: how the Christmas tree came to be, told with old pictures */
const SLIDES=[
 {img:'s-forest.jpg',cap:'Green in winter',kb:'kb1',say:'Long, long ago, in the cold lands of the north, winter was long and dark. People brought green branches into their homes. Green in the middle of winter reminded them that life would come back again.'},
 {draw:'paradise',cap:'The paradise tree',act:'apples',say:'About 600 years ago in Germany, people put on a play about Adam and Eve every year on December 24th. On the stage stood an evergreen tree hung with red apples. It was called the paradise tree, and it stood for the tree of life in the Garden of Eden. Tap the tree to hang the apples!'},
 {img:'s-luther.jpg',cap:'Candles and stars',kb:'kb2',pos:'50% 40%',say:'A favorite story says that Martin Luther was walking home through a forest on a winter night. Stars twinkled through the branches of the fir trees. It was so beautiful that he brought a tree home and put little candles on it for his children.'},
 {img:'s-germany.jpg',cap:'O Tannenbaum',kb:'kb3',pos:'50% 45%',act:'song',say:'Soon many German families had a Christmas tree, with candles, apples, cookies and paper stars. In 1824 a teacher wrote new words for an old song: O Tannenbaum! It means: O Christmas tree, how faithful are your leaves! You are green in summer, and green in winter too. Tap the music button to hear it.'},
 {img:'s-windsor.jpg',cap:'A queen\'s tree',kb:'kb1',pos:'50% 35%',say:'In 1848, a newspaper in England printed this picture of Queen Victoria, Prince Albert and their children around their Christmas tree. Prince Albert grew up in Germany, and he loved Christmas trees. Soon families all over England wanted one too!'},
 {img:'s-krimmel.jpg',cap:'Coming to America',kb:'kb2',say:'German families who moved to America brought the Christmas tree with them. This painting from about 1812 shows a family in Pennsylvania with a little Christmas tree on the table.'},
 {img:'s-godey.jpg',cap:'Trees everywhere',kb:'kb3',pos:'50% 30%',say:'In 1850, an American magazine printed the Queen\'s tree picture, so it looked like an American family. Families across America loved it, and Christmas trees spread everywhere.'},
 {img:'s-gather.jpg',cap:'Gathering evergreens',kb:'kb1',say:'Families went out to the snowy woods to cut a tree and gather evergreen branches for their homes. Winslow Homer drew this picture in 1858.'},
 {img:'s-today.jpg',cap:'Our trees today',kb:'kb2',pos:'50% 40%',act:'end',say:'In 1882, a friend of Thomas Edison made the first electric Christmas lights. They were much safer than candles! Today, millions of families have a Christmas tree. Every green branch and every light can remind us of Jesus Christ.'}];
const ST={i:0};const stStage=$('#stStage');
$('#stDots').innerHTML=SLIDES.map((s,i)=>`<i data-i="${i}"></i>`).join('');
function paradiseSVG(){const t=firTree({h:700,w:480,seed:41,p:'p'});return `<svg class="st-draw" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs>${treeDefs('p')}
 <radialGradient id="pApple" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ff6b5a"/><stop offset=".5" stop-color="#c8152b"/><stop offset="1" stop-color="#5e0714"/></radialGradient>
 <linearGradient id="pCurtain" x1="0" x2="1"><stop offset="0" stop-color="#5e0f1a"/><stop offset=".5" stop-color="#9b1f2e"/><stop offset="1" stop-color="#4a0a14"/></linearGradient>
 <radialGradient id="pSpot" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient></defs>
 <rect width="1600" height="1000" fill="#1c120c"/><rect x="0" y="0" width="1600" height="1000" fill="url(#pSpot)"/>
 <path d="M0 0H330C300 300 320 700 280 1000H0Z" fill="url(#pCurtain)"/><path d="M1600 0H1270C1300 300 1280 700 1320 1000H1600Z" fill="url(#pCurtain)"/>
 <path d="M0 0H1600V90C1400 140 1200 70 1000 120S600 70 400 120 100 80 0 110Z" fill="#7d1624"/>
 <path d="M160 820H1440L1520 1000H80Z" fill="#6b4524"/><path d="M160 820H1440" stroke="#3a2412" stroke-width="10"/>
 ${Array.from({length:8},(_,i)=>`<path d="M${200+i*160} 820L${150+i*175} 1000" stroke="#4a2f17" stroke-width="3"/>`).join('')}
 <g transform="translate(800,840)" id="pTree"><image href="img/painted-fir.webp" x="-245" y="-735" width="490" height="770" preserveAspectRatio="xMidYMax meet"/><g id="pApples"></g></g>
 ${[[420,700],[1180,700]].map(([x,y])=>`<g transform="translate(${x},${y})"><path d="M0 120V0" stroke="#3a2412" stroke-width="10"/><rect x="-22" y="-44" width="44" height="50" rx="6" fill="#3a2412"/><rect x="-16" y="-38" width="32" height="38" rx="4" fill="#ffd27a"/><circle cy="-20" r="60" fill="url(#pSpot)"/></g>`).join('')}
</svg>`}
function stShow(i){ST.i=clamp(i,0,SLIDES.length-1);const s=SLIDES[ST.i];stopSpeak();stopSong();
 stStage.innerHTML=(s.draw?paradiseSVG():`<div class="st-bg" style="background-image:url(assets/${s.img})"></div><div class="st-img ${s.kb}" style="background-image:url(assets/${s.img});${s.pos?'background-position:'+s.pos:''}"></div>`)+`<div class="st-cap"><button class="mini-speak" id="stSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><b>${s.cap}</b></div>${s.act?`<div class="st-act" id="stAct"></div>`:''}`;
 onTap($('#stSay'),()=>speak(s.say,$('#stSay')));
 $$('#stDots i').forEach((d,k)=>d.classList.toggle('on',k===ST.i));$('#stPrev').classList.toggle('hide',ST.i===0);$('#stNext').classList.toggle('hide',ST.i===SLIDES.length-1);
 if(s.act==='apples')actApples();if(s.act==='song')actSong();
 if(s.act==='end'){$('#stAct').innerHTML=`<button class="st-again" id="stAgain" aria-label="Start again"><svg><use href="#i-reset"/></svg></button><button class="st-go" id="stGo" aria-label="The light of the world"><img src="assets/t-light.jpg" alt=""><svg><use href="#i-candle"/></svg></button>`;onTap($('#stAgain'),()=>{SFX.tap();stShow(0)});onTap($('#stGo'),()=>{SFX.tap();go('light')});setTimeout(()=>SFX.twinkle(),400)}
 setTimeout(()=>{if(CUR==='story'&&ST.i===i)speak(s.say,$('#stSay'))},350);SFX.whoosh()}
onTap($('#stPrev'),()=>stShow(ST.i-1));onTap($('#stNext'),()=>stShow(ST.i+1));
$$('#stDots i').forEach(d=>onTap(d,()=>stShow(+d.dataset.i)));
(function(){let x0=null;stStage.addEventListener('pointerdown',e=>{if(e.target.closest('.st-act,#pTree'))return;x0=e.clientX});stStage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>70)stShow(ST.i+(dx<0?1:-1))})})();
function actApples(){ST.apples=0;const spots=[[-60,-470],[50,-420],[-110,-330],[100,-300],[-20,-250],[-150,-170],[150,-150],[20,-120],[-70,-60],[110,-40]];
 $('#stAct').style.pointerEvents='none';
 onTap($('#pTree'),()=>{if(ST.apples>=spots.length)return;const [x,y]=spots[ST.apples++];$('#pApples').insertAdjacentHTML('beforeend',`<g transform="translate(${x},${y})"><g class="orn-in drop"><path d="M0 -15C-4 -19 -18 -19 -19 -4C-20 10 -9 20 0 16C9 20 20 10 19 -4C18 -19 4 -19 0 -15Z" fill="url(#pApple)" transform="scale(1.4)"/><ellipse cx="-10" cy="-8" rx="6" ry="9" fill="#fff" opacity=".4"/><path d="M0 -20V-36" stroke="#4a2a12" stroke-width="3"/></g></g>`);SFX.place();
  if(ST.apples===spots.length){SFX.cheer();confetti(40);speak('The paradise tree! The apples remind us of the tree of life. Later, people made shiny glass balls instead of apples. That is where our round ornaments come from!',$('#stSay'))}})}
function actSong(){$('#stAct').innerHTML=`<div class="st-song"><button class="st-play" id="stPlay" aria-label="Play O Tannenbaum"><svg><use href="#i-music"/></svg></button><div class="st-lyr"><i>O Tannenbaum, o Tannenbaum,<br>wie treu sind deine Blätter!</i><b>O Christmas tree, O Christmas tree,<br>how faithful are your leaves!</b></div></div>`;
 onTap($('#stPlay'),()=>{stopSpeak();playSong('tannenbaum',$('#stPlay'))})}
registerView('story',{t:'Tree Story',ico:'i-book',help:()=>SLIDES[ST.i].say,enter(){VIEWS.story.heard=true;stShow(ST.i)},leave(){stopSong()}});
window.STORY={ST,stShow,SLIDES};
