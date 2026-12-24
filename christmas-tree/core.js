'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const isPhone=()=>innerWidth<720;
// tap helper: fires on pointerup if the finger didn't travel (so scrolling strips still scroll)
function onTap(el,fn){if(!el)return;let sx=0,sy=0,id=null;
  el.addEventListener('pointerdown',e=>{id=e.pointerId;sx=e.clientX;sy=e.clientY});
  el.addEventListener('pointerup',e=>{if(e.pointerId!==id)return;id=null;if(Math.hypot(e.clientX-sx,e.clientY-sy)<14){unlockAudio();fn(e)}});
  el.addEventListener('pointercancel',()=>{id=null});
  el.addEventListener('click',e=>{if(e.detail===0){unlockAudio();fn(e)}}); // keyboard
}
// stop iOS pinch/double-tap zoom and rubber-banding
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>e.preventDefault());
// keep Safari's edge swipe (back / forward) from leaving the app by accident
document.addEventListener('touchstart',e=>{const t=e.touches[0];if(t&&(t.clientX<24||t.clientX>innerWidth-24)){if(e.cancelable)e.preventDefault()}},{passive:false});

/* ---------- sound (all made in the browser) ---------- */
let AC=null,MASTER=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();MASTER=AC.createGain();MASTER.gain.value=.8;MASTER.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const SILENT_WAV='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const AUDIO=typeof Audio!=='undefined'?new Audio():null;
if(AUDIO){AUDIO.preload='auto';AUDIO.playsInline=true}
let audioPlaying=false;
function unlockAudio(){
  if(AUDIO&&!unlockAudio.el&&!audioPlaying){unlockAudio.el=true;try{AUDIO.muted=true;AUDIO.src=SILENT_WAV;const p=AUDIO.play();if(p&&p.then)p.then(()=>{if(!audioPlaying){AUDIO.pause();AUDIO.currentTime=0}AUDIO.muted=false}).catch(()=>{AUDIO.muted=false})}catch(e){AUDIO.muted=false}}
  if(!unlockAudio.sp&&'speechSynthesis' in window){unlockAudio.sp=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
  const c=ac();if(c&&!unlockAudio.done){const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(MASTER);s.start(0);unlockAudio.done=true}
}
let NOISE=null;function noiseBuf(){const c=ac();if(!NOISE){NOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NOISE}
function env(g,t,a,peak,dec,end=0.0001){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(end,t+a+dec)}
function noise({t=0,dur=.4,type='lowpass',f=1200,f2=null,q=1,vol=.5,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;
  const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,T);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,T+dur);fl.Q.value=q;const g=c.createGain();env(g,T,a,vol,dur);s.connect(fl);fl.connect(g);g.connect(MASTER);s.start(T,Math.random());s.stop(T+a+dur+.05)}
function tone({t=0,f=440,f2=null,dur=.3,type='sine',vol=.3,a=.01}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);const g=c.createGain();env(g,T,a,vol,dur);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
const SFX={
 tap(){tone({f:660,f2:880,dur:.08,type:'triangle',vol:.12})},
 splash(sz=1){noise({dur:.5*sz+.2,f:2600,f2:500,vol:.45*Math.min(1.3,sz),a:.005});noise({t:.03,dur:.35,type:'bandpass',f:900,q:.8,vol:.25});for(let i=0;i<5;i++)tone({t:.08+i*.06+Math.random()*.05,f:rnd(500,1100),f2:rnd(1200,2000),dur:.06,vol:.06})},
 plop(){tone({f:300,f2:900,dur:.09,vol:.3});noise({dur:.12,f:1500,vol:.12})},
 glug(){for(let i=0;i<7;i++)tone({t:i*.11+Math.random()*.04,f:rnd(160,260),f2:rnd(380,620),dur:.07,vol:.22})},
 bubble(){tone({f:rnd(400,700),f2:rnd(900,1400),dur:.05,vol:.07})},
 chime(){[784,988,1175,1568].forEach((f,i)=>{tone({t:i*.08,f,dur:.5,type:'sine',vol:.16});tone({t:i*.08,f:f*2,dur:.3,vol:.04})})},
 oops(){tone({f:330,f2:250,dur:.22,type:'triangle',vol:.18});tone({t:.18,f:262,f2:200,dur:.3,type:'triangle',vol:.16})},
 hammer(n=3){for(let i=0;i<n;i++){const t=i*.18;tone({t,f:180,f2:90,dur:.09,type:'square',vol:.12});noise({t,dur:.08,type:'bandpass',f:1800,q:2,vol:.4,a:.002});tone({t,f:1250,f2:1100,dur:.12,vol:.05})}},
 wood(){noise({dur:.1,type:'bandpass',f:600,q:3,vol:.4,a:.002});tone({f:220,f2:160,dur:.12,type:'triangle',vol:.15})},
 creak(){const c=ac();if(!c)return;const T=c.currentTime;const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(70,T);o.frequency.linearRampToValueAtTime(110,T+.5);o.frequency.linearRampToValueAtTime(80,T+.9);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=700;f.Q.value=6;const g=c.createGain();env(g,T,.05,.2,.9);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);o.stop(T+1)},
 wind(dur=1.6,vol=.35){noise({dur,type:'bandpass',f:400,f2:1100,q:1.2,vol,a:dur*.4});noise({t:.2,dur:dur*.8,type:'bandpass',f:900,f2:500,q:2,vol:vol*.5,a:dur*.3})},
 waves(){for(let i=0;i<3;i++)noise({t:i*.9,dur:.9,f:700,f2:300,vol:.3,a:.35})},
 oars(){for(let i=0;i<4;i++){noise({t:i*.55,dur:.25,f:1800,f2:600,vol:.35,a:.02});noise({t:i*.55+.12,dur:.2,type:'bandpass',f:500,q:2,vol:.15})}},
 horn(dur=1.6,f=110){const c=ac();if(!c)return;const T=c.currentTime;[1,1.5,2].forEach((m,i)=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f*m*(1+i*.003);const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=900;const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.16/(i+1),T+.12);g.gain.setValueAtTime(.16/(i+1),T+dur-.2);g.gain.exponentialRampToValueAtTime(.0001,T+dur);o.connect(fl);fl.connect(g);g.connect(MASTER);o.start(T);o.stop(T+dur+.05)})},
 liner(){SFX.horn(2.2,82)},
 whistle(){const c=ac();if(!c)return;const T=c.currentTime;[523,659,784].forEach(f=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.08,T+.08);g.gain.setValueAtTime(.08,T+1.1);g.gain.exponentialRampToValueAtTime(.0001,T+1.4);o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+1.5)});noise({dur:1.3,type:'bandpass',f:2500,q:3,vol:.08,a:.08})},
 steam(){for(let i=0;i<6;i++)noise({t:i*.28,dur:.18,type:'highpass',f:1500,vol:.25,a:.01});setTimeout(()=>SFX.whistle(),1700)},
 cannon(){tone({f:90,f2:30,dur:.9,type:'sine',vol:.6,a:.005});noise({dur:1.1,f:900,f2:120,vol:.7,a:.003})},
 jet(){noise({dur:2.2,type:'bandpass',f:600,f2:3200,q:.7,vol:.4,a:.6});tone({dur:2,f:180,f2:900,type:'sawtooth',vol:.03,a:.5})},
 sonar(){[0,1.4].forEach(t=>{tone({t,f:1320,dur:1.2,vol:.18,a:.005});tone({t:t+.25,f:1320,dur:.8,vol:.05,a:.005})})},
 ice(){for(let i=0;i<9;i++)noise({t:i*.09+Math.random()*.06,dur:.08,type:'highpass',f:rnd(1500,4000),vol:.35,a:.002});tone({f:70,f2:40,dur:.6,vol:.3})},
 chain(){for(let i=0;i<14;i++){const t=i*.07;noise({t,dur:.05,type:'bandpass',f:rnd(2500,4200),q:6,vol:.35,a:.002});tone({t,f:rnd(1800,2600),dur:.05,vol:.04})}},
 chug(n=6){for(let i=0;i<n;i++){noise({t:i*.3,dur:.16,type:'lowpass',f:500,vol:.4,a:.01});noise({t:i*.3+.15,dur:.12,type:'highpass',f:2500,vol:.12})}},
 engine(){const c=ac();if(!c)return;const T=c.currentTime;const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(45,T);o.frequency.linearRampToValueAtTime(70,T+1.2);const l=c.createOscillator();l.frequency.value=14;const lg=c.createGain();lg.gain.value=12;l.connect(lg);lg.connect(o.frequency);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=400;const g=c.createGain();env(g,T,.3,.3,1.8);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);l.start(T);o.stop(T+2.2);l.stop(T+2.2)},
 gull(){[0,.35,.6].forEach(t=>tone({t,f:1500,f2:900,dur:.22,type:'triangle',vol:.07}))},
 flap(){for(let i=0;i<5;i++)noise({t:i*.07,dur:.05,type:'bandpass',f:900,q:1.5,vol:.18,a:.003})},
 whoosh(){noise({dur:.5,type:'bandpass',f:500,f2:2000,q:1,vol:.3,a:.1})},
 cheer(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.12,f,dur:.35,type:'triangle',vol:.14}))},350)}
};
function shipSound(k){(SFX[k]||SFX.waves)()}

/* ---------- read aloud (Clara recorded audio + device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const AUDIO_EXACT={
  "Welcome! Let's learn about the Christmas tree: why evergreens stay green all winter, and how the Christmas tree can remind us of Jesus Christ. Tap a picture to start. Tap the speaker any time to hear me talk. Trim the tree. Ever green. The giving tree. The tree story. Grow a fir. And the light of the world.":"00_home_read_aloud_button",
  "Tap a decoration to put it on the tree, or drag it to the spot you like. Each one tells what it means. When every kind is on, tap the candle to light the tree!":"01_trim_the_tree_help_first_visit",
  "Tap the seasons to watch the two trees change. Tap a tree to hear about it. In winter, tap Why to learn the fir tree's secrets!":"02_ever_green_help_first_visit",
  "Long ago, people all over the world told about a special tree of life, a tree that gives gifts. Every part of a tree gives us something! Tap the glowing gifts on the tree to open them.":"03_the_giving_tree_help_first_visit",
  "Long, long ago, in the cold lands of the north, winter was long and dark. People brought green branches into their homes. Green in the middle of winter reminded them that life would come back again.":"04_the_tree_story_slide_1_green_in_winter",
  "Every Christmas tree starts as a tiny seed. Tap the cone at the top of the big tree to let the seeds fly!":"05_grow_a_fir_help_first_visit",
  "It is dark. Tap each candle to light it. Each one tells how a part of the Christmas tree points to Jesus Christ.":"06_the_light_of_the_world_help_first_visit",
  "The star on top reminds us of the bright new star that shone when Jesus was born. Wise men followed it to find Him. In the Book of Mormon, people far away in America saw the new star too!":"07_trim_the_tree_the_star",
  "A favorite story says Martin Luther saw stars twinkling through the fir trees one winter night, so he put little candles on his tree. Lights remind us that Jesus said, I am the light of the world.":"08_trim_the_tree_little_lights",
  "Long ago, people hung red apples on an evergreen called the paradise tree, to remember the Garden of Eden and the tree of life. Our round, shiny ornaments come from those apples!":"09_trim_the_tree_red_apples",
  "An angel told the shepherds the good news: unto you is born this day a Saviour, which is Christ the Lord! The angel reminds us of that happy night.":"10_trim_the_tree_the_angel",
  "Bells ring to share good news. The angel said, I bring you good tidings of great joy. Christmas bells ring for joy, because Jesus came.":"11_trim_the_tree_bells",
  "A candy cane looks like a shepherd's crook. Shepherds were the first to visit baby Jesus. And Jesus called Himself the Good Shepherd, who takes care of His sheep.":"12_trim_the_tree_shepherds_crooks",
  "The wise men brought gifts to Jesus: gold, frankincense and myrrh. Frankincense and myrrh come from the sap of trees! Our gifts remind us of the greatest gift of all: God gave us His Son.":"13_trim_the_tree_gifts",
  "This is an evergreen tree. It stays green all winter long, when other trees look bare. Green that never fades can remind us of everlasting life, which Jesus gives us. Long ago, people all over the world told stories about a special tree of life. A Christmas tree is a little like that tree, and it can remind us of Jesus Christ.":"14_trim_the_tree_the_evergreen",
  "Put every kind of decoration on the tree first. Look for the glowing buttons!":"15_trim_the_tree_not_finished_yet",
  "Beautiful! Every part of our tree points to Jesus: the evergreen, the star, the lights, the apples, the angel, the bells, the shepherd's crooks and the gifts. Listen: this is the old German song, O Tannenbaum. O Christmas tree, how faithful are your branches!":"16_trim_the_tree_finished",
  "In spring, the maple grows soft new green leaves.":"17_ever_green_tap_the_maple_spring",
  "In summer, the maple's big flat leaves soak up sunshine to make food for the tree.":"18_ever_green_tap_the_maple_summer",
  "In fall, the days get short and cold. The maple's leaves turn red, orange and yellow, and then they fall off!":"19_ever_green_tap_the_maple_fall",
  "In winter, the maple is bare. It dropped its leaves and is resting. It is still alive, waiting for spring!":"20_ever_green_tap_the_maple_winter",
  "In spring, the fir tree grows bright new tips on its branches.":"21_ever_green_tap_the_fir_spring",
  "In summer, the fir tree is green.":"22_ever_green_tap_the_fir_summer",
  "In fall, the maple changes color. But the fir tree stays green!":"23_ever_green_tap_the_fir_fall",
  "In winter, the fir tree is still green! That is why it is called an evergreen: it is ever green, always green. Tap it to shake off the snow!":"24_ever_green_tap_the_fir_winter",
  "Winter! The maple is bare, but the fir tree is still green. Why? Tap the Why button to find out its secrets!":"25_ever_green_season_change",
  "Fall! Look at the maple's colors. What about the fir tree?":"26_ever_green_season_change",
  "Spring! New leaves are growing.":"27_ever_green_season_change",
  "Summer! Both trees are green and full of leaves.":"28_ever_green_season_change",
  "Fir leaves are skinny needles. They are like tiny rolled-up leaves, so they lose very little water when winter air is cold and dry.":"29_ever_green_why_skinny_needles",
  "Every needle wears a shiny, waxy coat, like a raincoat. The wax keeps water in, and keeps ice and frost from hurting the needle.":"30_ever_green_why_a_waxy_coat",
  "Inside, evergreens have special sugary sap that works like antifreeze. It keeps the needles from freezing solid, even in the snow.":"31_ever_green_why_antifreeze_sap",
  "A fir tree is shaped like a cone, and its bendy branches point down. Heavy snow slides right off, so the branches don't break.":"32_ever_green_why_snow_slide_shape",
  "A maple has big, flat, thin leaves. In freezing winter, they would dry out and freeze. So in fall the maple drops its leaves and rests all winter. Tiny buds on its twigs wait for spring.":"33_ever_green_why_is_the_maple_bare",
  "Because evergreens stay green all through winter, people long ago saw them as a sign of life that never ends. That is called everlasting life. The Bible says: For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life. An evergreen Christmas tree can remind us of that promise.":"34_ever_green_finish",
  "The tree gives us wood: for houses, boats, tables, and toys. Jesus grew up learning to work with wood, like Joseph the carpenter.":"35_the_giving_tree_wood",
  "Its branches give cool shade on hot days, and a safe home for birds. Jesus said heaven is like a tiny seed that grows into a tree, where the birds come and rest in its branches.":"36_the_giving_tree_shade_and_a_home",
  "The Bible says the leaves of the tree of life are for the healing of the nations. Leaves can be like medicine. And Adam and Eve made their very first clothes from leaves!":"37_the_giving_tree_healing_leaves",
  "When a tree gets a cut, sticky sap flows out and seals it, so the tree can heal. Long ago, people used sweet-smelling tree sap, like myrrh, as a healing balm for hurts.":"38_the_giving_tree_healing_sap",
  "Frankincense and myrrh are dried tree sap that smells sweet. The wise men brought them, with gold, as gifts to baby Jesus: gifts fit for a King!":"39_the_giving_tree_gifts_for_a_king",
  "In the Book of Mormon, Lehi dreamed of a tree with white fruit, sweeter than anything he ever tasted. It filled him with great joy, and he wanted his family to taste it too.":"40_the_giving_tree_the_sweetest_fruit",
  "Open all six gifts of the tree first!":"41_the_giving_tree_finish_button_too_early",
  "Nephi wanted to know what his father's tree meant. An angel showed him Mary, holding baby Jesus. The tree means the love of God, the most joyful thing of all. A tree that gives and gives and gives is a picture of Jesus Christ. He gives us healing, shelter, light and life. That is why a Christmas tree can remind us of Him.":"42_the_giving_tree_finish",
  "About 600 years ago in Germany, people put on a play about Adam and Eve every year on December 24th. On the stage stood an evergreen tree hung with red apples. It was called the paradise tree, and it stood for the tree of life in the Garden of Eden. Tap the tree to hang the apples!":"43_the_tree_story_slide_2_the_paradise_tree",
  "A favorite story says that Martin Luther was walking home through a forest on a winter night. Stars twinkled through the branches of the fir trees. It was so beautiful that he brought a tree home and put little candles on it for his children.":"44_the_tree_story_slide_3_candles_and_stars",
  "Soon many German families had a Christmas tree, with candles, apples, cookies and paper stars. In 1824 a teacher wrote new words for an old song: O Tannenbaum! It means: O Christmas tree, how faithful are your leaves! You are green in summer, and green in winter too. Tap the music button to hear it.":"45_the_tree_story_slide_4_o_tannenbaum",
  "In 1848, a newspaper in England printed this picture of Queen Victoria, Prince Albert and their children around their Christmas tree. Prince Albert grew up in Germany, and he loved Christmas trees. Soon families all over England wanted one too!":"46_the_tree_story_slide_5_a_queens_tree",
  "German families who moved to America brought the Christmas tree with them. This painting from about 1812 shows a family in Pennsylvania with a little Christmas tree on the table.":"47_the_tree_story_slide_6_coming_to_america",
  "In 1850, an American magazine printed the Queen's tree picture, so it looked like an American family. Families across America loved it, and Christmas trees spread everywhere.":"48_the_tree_story_slide_7_trees_everywhere",
  "Families went out to the snowy woods to cut a tree and gather evergreen branches for their homes. Winslow Homer drew this picture in 1858.":"49_the_tree_story_slide_8_gathering_evergreens",
  "In 1882, a friend of Thomas Edison made the first electric Christmas lights. They were much safer than candles! Today, millions of families have a Christmas tree. Every green branch and every light can remind us of Jesus Christ.":"50_the_tree_story_slide_9_our_trees_today",
  "The paradise tree! The apples remind us of the tree of life. Later, people made shiny glass balls instead of apples. That is where our round ornaments come from!":"51_the_tree_story_paradise_tree",
  "Whee! The wind spun the seeds through the air like little helicopters. One landed in the soft ground. Press play to watch it grow!":"52_grow_a_fir_seed_flies",
  "The seed is tucked in the soil. Press play to watch the years go by!":"53_grow_a_fir_year_0",
  "Year one: a tiny sprout, smaller than your finger!":"54_grow_a_fir_year_1",
  "Year two: about as tall as a crayon.":"55_grow_a_fir_year_2",
  "Year three: about one foot tall. Count the rings of branches: each year, the fir grows one new ring!":"56_grow_a_fir_year_3",
  "Year four: as tall as your knee.":"57_grow_a_fir_year_4",
  "Year five: about as tall as a kitchen chair.":"58_grow_a_fir_year_5",
  "Year six: about as tall as Luke!":"59_grow_a_fir_year_6",
  "Year seven: taller than Ian and Eliza!":"60_grow_a_fir_year_7",
  "Year eight: big enough to be a Christmas tree! Most Christmas trees grow for seven to ten years.":"61_grow_a_fir_year_8",
  "Year nine: almost as tall as a grown-up.":"62_grow_a_fir_year_9",
  "Year ten: taller than Dad! And it can keep growing for a hundred years.":"63_grow_a_fir_year_10",
  "First, tap the cone at the top of the big tree to let a seed fly!":"64_grow_a_fir_play_before_seed",
  "Real fir seeds have a thin wing, like a tiny helicopter blade. The wind spins them far from their mother tree.":"65_grow_a_fir_fir_seeds",
  "Fir cones stand straight up on the branches, like candles. When the seeds are ripe, the cone falls apart and lets them fly.":"66_grow_a_fir_a_fir_cone",
  "This is a real baby fir tree, peeking up through the moss. It is only a few weeks old.":"67_grow_a_fir_a_baby_fir",
  "On a Christmas tree farm, farmers plant rows and rows of baby trees, and take care of them for seven to ten years.":"68_grow_a_fir_a_tree_farm",
  "Inside the trunk, a tree grows one new ring of wood every year. Count the rings to find out how old a tree is!":"69_grow_a_fir_tree_rings",
  "Here is something wonderful. In the Book of Mormon, Alma taught that God's word is like a seed. If we plant it in our hearts and take care of it with faith and patience, it grows and grows into a tree springing up unto everlasting life. Alma 32, verse 41.":"70_grow_a_fir_a_seed_of_faith_alma",
  "The evergreen tree reminds us of everlasting life.":"71_the_light_of_the_world_candle_1_evergreen",
  "The star reminds us of the new star that showed the way to Jesus.":"72_the_light_of_the_world_candle_2_star",
  "The lights remind us that Jesus is the Light of the World.":"73_the_light_of_the_world_candle_3_lights",
  "The red apples remind us of the tree of life, and of God's love.":"74_the_light_of_the_world_candle_4_apples",
  "The angel reminds us of the good news on the night Jesus was born.":"75_the_light_of_the_world_candle_5_angel",
  "The bells ring for joy, because the Saviour came.":"76_the_light_of_the_world_candle_6_bells",
  "The gifts remind us that God gave the greatest gift: His Son.":"77_the_light_of_the_world_candle_7_gifts",
  "Look! This painting shows the night Jesus was born. All the light comes from the baby. Jesus said: I am the light of the world. He that followeth me shall not walk in darkness, but shall have the light of life. Every time you see a Christmas tree, you can think of Him. Merry Christmas!":"78_the_light_of_the_world_all_candles_lit",
  "Press play, or slide the little sprout along the line, to watch the fir tree grow year by year. Count the rings of branches!":"79_grow_a_fir_help_while_growing"
};
function resolveAudioClip(text){const t=(text||'').replace(/\s+/g,' ').trim();return AUDIO_EXACT[t]||null}
let speakBtn=null,speakText='',speakSeqId=0;
function stopSpeak(){
  speakSeqId++;
  if(AUDIO){AUDIO.onended=null;AUDIO.onerror=null;try{AUDIO.pause();AUDIO.currentTime=0}catch(e){}}
  audioPlaying=false;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  if(speakBtn){speakBtn.classList.remove('speaking');speakBtn=null}speakText='';
}
function speakDevice(text,btn,opts={}){
  if(!('speechSynthesis' in window)||!text)return;
  const u=new SpeechSynthesisUtterance(text);if(VOICE)u.voice=VOICE;u.rate=opts.rate||.9;u.pitch=opts.pitch||1.05;
  if(btn){btn.classList.add('speaking');speakBtn=btn;u.onend=u.onerror=()=>{btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null}}
  speechSynthesis.speak(u);
}
function speak(text,btn,opts={}){
  if(typeof text==='function')text=text();
  if(!text)return;
  const wasSpeaking=audioPlaying||('speechSynthesis' in window&&speechSynthesis.speaking);
  if(btn&&btn===speakBtn&&text===speakText&&wasSpeaking){stopSpeak();return}
  stopSpeak();
  speakText=text;
  const id=AUDIO?resolveAudioClip(text):null;
  if(!id){speakDevice(text,btn,opts);return}
  const myId=++speakSeqId;
  if(btn){btn.classList.add('speaking');speakBtn=btn}
  const finish=()=>{if(myId!==speakSeqId)return;audioPlaying=false;if(btn)btn.classList.remove('speaking');if(speakBtn===btn)speakBtn=null};
  const fallback=()=>{if(myId!==speakSeqId)return;audioPlaying=false;speakDevice(text,btn,opts)};
  audioPlaying=true;
  AUDIO.muted=false;
  AUDIO.onended=finish;
  AUDIO.onerror=fallback;
  AUDIO.src='audio/'+id+'.mp3';
  const p=AUDIO.play();
  if(p&&p.catch)p.catch(fallback);
}
function speakBtnHTML(cls='mini-speak'){return `<button class="${cls}" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button>`}

/* ---------- views ---------- */
const VIEWS={home:{t:'O Christmas Tree!',ico:'i-tree',help:'Welcome! Let\'s learn about the Christmas tree: why evergreens stay green all winter, and how the Christmas tree can remind us of Jesus Christ. Tap a picture to start. Tap the speaker any time to hear me talk.'}};
let CUR='home';document.body.dataset.view='home';
function registerView(id,cfg){VIEWS[id]=cfg}
let lastGo=0;function go(id){if(!VIEWS[id])return;lastGo=Date.now();stopSpeak();closeModal(true);
  if(VIEWS[CUR]&&VIEWS[CUR].leave)VIEWS[CUR].leave();
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+id));CUR=id;
  document.body.dataset.view=id;$('#tbTitle').textContent=VIEWS[id].t;$('#tbIco use').setAttribute('href','#'+VIEWS[id].ico);
  $('#tbExtra').innerHTML='';
  if(VIEWS[id].enter)VIEWS[id].enter();
  if(id!=='home'&&VIEWS[id].help&&!VIEWS[id].heard){VIEWS[id].heard=true;setTimeout(()=>{if(CUR===id&&!$('#modal').classList.contains('open'))speak(VIEWS[id].help,$('#helpBtn'))},350)}
}
onTap($('#homeBtn'),()=>{SFX.tap();go('home')});
onTap($('#helpBtn'),()=>{const v=VIEWS[CUR];speak(typeof v.help==='function'?v.help():v.help,$('#helpBtn'))});
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' Trim the tree. Ever green. The giving tree. The tree story. Grow a fir. And the light of the world.',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#eb5757','#2d9cdb','#27ae60','#fff','#f2994a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Picture credits</h2><ul>${(window.CREDITS||[]).map(c=>`<li><b>${c.title.replace(/\.(jpe?g|png|tiff?)$/i,'')}</b> \u2014 ${c.artist||'Unknown'}. ${c.license}${c.licurl?` (license)`:''}. Source${c.note?'. '+c.note:''}</li>`).join('')}<li>Ideas and structure: “#24 – O Christmas Tree,” The Ancient Tradition podcast (Dr. Jack Logan), retold in simple words. Scriptures are from the King James Bible and the Book of Mormon. “O Tannenbaum” (Ernst Anschütz, 1824) and “Silent Night” (Franz Gruber and Joseph Mohr, 1818) are public-domain songs, played here as a music box. Custom heirloom watercolor illustrations & interactive scenes for Stewart Homeschooling Resources. Voice narration by Clara (ElevenLabs), with browser Web Audio sound effects. Fonts: Fraunces, IM Fell English, and Nunito (SIL Open Font License).</li></ul></div>`,'wide'));

// ignore ghost clicks that land right after a screen change or a closing box
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

/* fit a 1600x1000 scene so the important x-range always shows; extra room becomes sky or wider ground */
function fitSVG(svg,x0,x1){if(!svg)return;const r=svg.getBoundingClientRect();if(!r.width||!r.height)return;const a=r.width/r.height,W=x1-x0,cx=(x0+x1)/2;
  const vb=a>=W/1000?[cx-500*a,0,1000*a,1000]:[x0,1000-W/a,W,W/a];svg.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '));svg.setAttribute('preserveAspectRatio','xMidYMax meet')}
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});
