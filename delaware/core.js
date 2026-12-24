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

/* ---------- read aloud (James recorded audio + device voice fallback) ---------- */
let VOICE=null;
function pickVoice(){const v=speechSynthesis.getVoices();VOICE=v.find(x=>/Samantha|Karen|Moira|Daniel/.test(x.name)&&/^en/.test(x.lang))||v.find(x=>/^en[-_]US/i.test(x.lang)&&/Google|Natural|Enhanced|Premium/i.test(x.name))||v.find(x=>/^en[-_]US/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const AUDIO_EXACT={
  "It is Christmas night, 1776. A storm is blowing, and the river is full of ice. General George Washington and his soldiers must cross the Delaware River in the dark. Tap a picture to start. Tap the speaker any time to hear me talk. The famous painting. Cross the river. The Durham boat. The long night. The story of Trenton. And Washington the leader.":"00_home_read_aloud_button",
  "Drag your finger to steer the boat across the icy Delaware River. Bring the soldiers, the horses, and the cannons to the lantern on the New Jersey side.":"01_cross_the_river_help_first_visit",
  "This is a Durham boat. Tap the buttons to learn its parts, see how big it is, and load it with soldiers.":"02_the_durham_boat_help_first_visit",
  "Follow the long, stormy night, hour by hour. Tap a time, or the arrow, to see what happened next.":"03_the_long_night_help_first_visit",
  "George Washington was the leader of the American army. What made him a good leader? Tap each medal to find out.":"04_washington_the_leader_help_first_visit_washington_the_leader_intro",
  "This famous painting was made by Emanuel Leutze in 1851. It is huge: 12 feet tall and 21 feet wide! It shows General Washington crossing the Delaware River on Christmas night, 1776. Tap a glowing circle to look closer.":"05_the_painting_intro",
  "This is General George Washington, standing tall in the boat. He was the leader of the American army. He crossed the icy river with his soldiers, not after them. In a real rocking boat he probably held on tight!":"06_the_painting_general_washington",
  "This is General George Washington, standing tall in the boat. He was the leader of the American army. He crossed the icy river with his soldiers, not after them. In a real rocking boat he probably held on tight! Washington was 44 years old. His army had lost battle after battle that year, but he did not give up.":"07_the_painting_general_washington_read_aloud_button",
  "The young man holding the flag is James Monroe. He was only 18 years old! Many years later, he became the fifth President of the United States.":"08_the_painting_james_monroe",
  "The young man holding the flag is James Monroe. He was only 18 years old! Many years later, he became the fifth President of the United States. At Trenton, Monroe was hurt in the shoulder. A doctor helped him, and he got well.":"09_the_painting_james_monroe_read_aloud_button",
  "Look at the flag! A flag with stars in a circle was not made until 1777, half a year after the crossing. The painter put it in to show that a new country was being born.":"10_the_painting_the_flag",
  "Look at the flag! A flag with stars in a circle was not made until 1777, half a year after the crossing. The painter put it in to show that a new country was being born. Leutze painted this 75 years later, in 1851, in Germany. Painters often change small things to tell a bigger story.":"11_the_painting_the_flag_read_aloud_button",
  "In front, a soldier pushes the ice away with a long pole, and another kicks at it with his boot. Crash! Big chunks of ice could crack a wooden boat.":"12_the_painting_pushing_the_ice",
  "In front, a soldier pushes the ice away with a long pole, and another kicks at it with his boot. Crash! Big chunks of ice could crack a wooden boat. The ice was moving with the river current, so the boats had to dodge it in the dark.":"13_the_painting_pushing_the_ice_read_aloud_button",
  "The river was full of floating ice, cold and sharp. It was so cold that the river was starting to freeze.":"14_the_painting_chunks_of_ice",
  "The river was full of floating ice, cold and sharp. It was so cold that the river was starting to freeze. Two other groups of soldiers tried to cross farther south that night, but the ice was too thick and they had to turn back.":"15_the_painting_chunks_of_ice_read_aloud_button",
  "Many of the rowers were fishermen and sailors from Marblehead, Massachusetts, led by Colonel John Glover. Black and white sailors rowed side by side. They knew how to handle boats in rough water.":"16_the_painting_sailors_at_the_oars",
  "Many of the rowers were fishermen and sailors from Marblehead, Massachusetts, led by Colonel John Glover. Black and white sailors rowed side by side. They knew how to handle boats in rough water. Glover's men had rescued the army once before, rowing it across the East River in New York on a foggy night in August.":"17_the_painting_sailors_at_the_oars_read_aloud_button",
  "This man in the fur hat and green hunting shirt is a rifleman from the frontier woods. The soldiers came from farms, towns, forests and the sea. Together, they were Americans.":"18_the_painting_a_frontier_rifleman",
  "This man in the fur hat and green hunting shirt is a rifleman from the frontier woods. The soldiers came from farms, towns, forests and the sea. Together, they were Americans. Many soldiers did not have real uniforms. They wore their own coats, hats and hunting shirts.":"19_the_painting_a_frontier_rifleman_read_aloud_button",
  "Behind them, more boats carry soldiers and horses. Washington needed his 18 cannons on the other side, too. The heavy cannons and horses went across on flat ferry boats.":"20_the_painting_horses_and_cannons",
  "Behind them, more boats carry soldiers and horses. Washington needed his 18 cannons on the other side, too. The heavy cannons and horses went across on flat ferry boats. Henry Knox, the chief of the cannons, had a big booming voice. He shouted directions across the river all night.":"21_the_painting_horses_and_cannons_read_aloud_button",
  "The real boats were bigger than this! They were Durham boats, about as long as a school bus, with high sides. The painter made the boat small so we could see everyone.":"22_the_painting_a_bigger_boat",
  "The real boats were bigger than this! They were Durham boats, about as long as a school bus, with high sides. The painter made the boat small so we could see everyone. Durham boats were made to carry iron ore and grain down the Delaware River. Each one could carry about 40 soldiers.":"23_the_painting_a_bigger_boat_read_aloud_button",
  "The real crossing happened in the dark of night, in a howling storm of snow and sleet. The painter made the sky look like the sunrise, bright with hope.":"24_the_painting_night_or_day",
  "The real crossing happened in the dark of night, in a howling storm of snow and sleet. The painter made the sky look like the sunrise, bright with hope. The storm made the crossing hard, but it also hid the army, so the enemy did not see them coming.":"25_the_painting_night_or_day_read_aloud_button",
  "It is a dark, stormy night. Help the soldiers cross the Delaware River in a Durham boat. Drag your finger where you want the boat to go. Try not to bump the ice!":"26_cross_the_river_intro",
  "First, the soldiers! Drag your finger to steer the boat across the icy river to the lantern on the other side.":"27_cross_the_river_trip_1_start_soldiers",
  "Soldiers across! About 2,400 soldiers crossed that night, boat after boat. They were cold and wet, but they kept going.":"28_cross_the_river_trip_1_done_soldiers",
  "Now the horses. They are scared of the rocking boat, so steer gently!":"29_cross_the_river_trip_2_start_horses",
  "Horses across! The horses were frightened by the cracking ice, but the soldiers calmed them and led them safely to shore.":"30_cross_the_river_trip_2_done_horses",
  "Last, the heavy cannons! The boat is slower now. Watch out for the ice!":"31_cross_the_river_trip_3_start_cannons",
  "Cannons across! Henry Knox brought all 18 cannons over the river. The last one landed about 3 o'clock in the morning, three hours late. Hooray! The whole army is across the Delaware! But the hardest part is still ahead: a nine mile march through the snow to Trenton.":"32_cross_the_river_all_trips_done",
  "This is a Durham boat, the kind of boat Washington's army used to cross the river. Tap the buttons to learn its parts. Tap the soldier button to load the boat!":"33_the_durham_boat_intro",
  "This is a copy of a real Durham boat. It is kept at Washington Crossing Historic Park in Pennsylvania, right where the army crossed.":"34_the_durham_boat_real_boat_photo",
  "A Durham boat is pointed at both ends, like a giant canoe. It could go forward or backward without turning around!":"35_the_durham_boat_two_pointy_ends",
  "A Durham boat is pointed at both ends, like a giant canoe. It could go forward or backward without turning around! That was handy on a narrow, crowded river.":"36_the_durham_boat_two_pointy_ends_read_aloud_button",
  "Durham boats were long and skinny: about 40 to 60 feet long, but only about 8 feet wide. That is as long as a school bus!":"37_the_durham_boat_long_and_narrow",
  "Durham boats were long and skinny: about 40 to 60 feet long, but only about 8 feet wide. That is as long as a school bus! Tap \"How big?\" to see it next to a bus and you.":"38_the_durham_boat_long_and_narrow_read_aloud_button",
  "The bottom of the boat was flat, so it could float in water only a few feet deep, even with a heavy load.":"39_the_durham_boat_flat_bottom",
  "The bottom of the boat was flat, so it could float in water only a few feet deep, even with a heavy load. They were built to carry iron ore and grain down the Delaware River from the mines and farms.":"40_the_durham_boat_flat_bottom_read_aloud_button",
  "In shallow water, men walked along the sides of the boat and pushed long poles against the river bottom. Push, walk, push, walk!":"41_the_durham_boat_poles",
  "In shallow water, men walked along the sides of the boat and pushed long poles against the river bottom. Push, walk, push, walk! In deep water, they used oars instead.":"42_the_durham_boat_poles_read_aloud_button",
  "Strong rowers pulled big oars to move the boat across the river. Many were fishermen from Marblehead, Massachusetts.":"43_the_durham_boat_oars",
  "Strong rowers pulled big oars to move the boat across the river. Many were fishermen from Marblehead, Massachusetts. The rowers had to dodge chunks of ice all night long.":"44_the_durham_boat_oars_read_aloud_button",
  "At the back, one man steered with a very long oar called a sweep. He kept the boat pointed the right way while the current pushed it downstream.":"45_the_durham_boat_steering_oar",
  "At the back, one man steered with a very long oar called a sweep. He kept the boat pointed the right way while the current pushed it downstream. The boats crossed in the dark, aiming for a lantern on the far shore.":"46_the_durham_boat_steering_oar_read_aloud_button",
  "A Durham boat could be 60 feet long. A school bus is about 40 feet long. Look how small Luke, Ian and Eliza are next to it! A grown up soldier was about as tall as your dad.":"47_the_durham_boat_how_big",
  "Forty soldiers! The boat is full, and it sits low in the water. Durham boats carried about 40 soldiers on every trip.":"48_the_durham_boat_40_soldiers_loaded",
  "It is Christmas Day, 1776. Washington's soldiers march to the river at McConkey's Ferry. Each one carries food for three days. The secret password is: Victory or Death!":"49_the_long_night_1_off_to_the_river",
  "It is Christmas Day, 1776. Washington's soldiers march to the river at McConkey's Ferry. Each one carries food for three days. The secret password is: Victory or Death! Washington had about 2,400 soldiers with him.":"50_the_long_night_1_off_to_the_river_read_aloud_button",
  "The sun goes down, and the boats begin to cross. It is very cold, and the river is full of floating ice.":"51_the_long_night_2_the_crossing_begins",
  "The sun goes down, and the boats begin to cross. It is very cold, and the river is full of floating ice. Henry Knox shouts directions with his big booming voice so everyone can hear.":"52_the_long_night_2_the_crossing_begins_read_aloud_button",
  "Now a big storm blows in, called a nor'easter. The wind howls. Snow falls, and then sleet. Sleet is rain that freezes into tiny balls of ice. It stings your face!":"53_the_long_night_3_the_storm_comes",
  "Now a big storm blows in, called a nor'easter. The wind howls. Snow falls, and then sleet. Sleet is rain that freezes into tiny balls of ice. It stings your face! The storm made everything slow and hard, but it also hid the army from the enemy.":"54_the_long_night_3_the_storm_comes_read_aloud_button",
  "At 3 in the morning, the last cannon finally lands in New Jersey. They are three hours late! Washington could have turned back. But he decided to keep going.":"55_the_long_night_4_the_last_cannon",
  "At 3 in the morning, the last cannon finally lands in New Jersey. They are three hours late! Washington could have turned back. But he decided to keep going. He knew they might reach Trenton in daylight and lose the surprise. He went anyway.":"56_the_long_night_4_the_last_cannon_read_aloud_button",
  "Now the soldiers march nine miles through the snow and sleet to Trenton. Some have no shoes, so they wrap rags around their feet. Washington rides along beside them and tells them: Press on, boys! Press on!":"57_the_long_night_5_the_long_march",
  "Now the soldiers march nine miles through the snow and sleet to Trenton. Some have no shoes, so they wrap rags around their feet. Washington rides along beside them and tells them: Press on, boys! Press on! The army split into two groups, so it could reach Trenton from two sides at once.":"58_the_long_night_5_the_long_march_read_aloud_button",
  "At 8 in the morning, in the falling snow, the American army reaches Trenton from two sides at once. Surprise! Go to The Story to find out what happened next.":"59_the_long_night_6_morning_at_trenton",
  "At 8 in the morning, in the falling snow, the American army reaches Trenton from two sides at once. Surprise! Go to The Story to find out what happened next. The night was over. The army had done something very hard together.":"60_the_long_night_6_morning_at_trenton_read_aloud_button",
  "In the summer of 1776, America said it would be a free country. But that fall, the American army lost battle after battle. The British army pushed them out of New York and chased them all the way across New Jersey.":"61_the_story_slide_1_a_hard_year",
  "In December, Washington's army crossed the Delaware River into Pennsylvania to be safe. It was cold. Many soldiers had worn out shoes and thin coats. And many planned to go home on December 31st, when their time in the army was over.":"62_the_story_slide_2_cold_and_tired",
  "Thomas Paine wrote words to give the soldiers courage. Washington had them read out loud to his army: These are the times that try men's souls. That means: this is a very hard time, and it tests how brave and faithful we are.":"63_the_story_slide_3_words_of_courage",
  "Across the river, in the town of Trenton, were about 1,500 Hessian soldiers. They came from Germany and were paid to fight for the British king. Washington made a bold plan: cross the river on Christmas night, and surprise them in the morning.":"64_the_story_slide_4_a_bold_plan",
  "On Christmas night, the army crossed the icy Delaware River in a howling storm of snow and sleet. Washington crossed with his men. This painting by Thomas Sully shows him on the riverbank, watching the boats. Tap the boat button to steer a boat yourself!":"65_the_story_slide_5_christmas_night",
  "Then the soldiers marched nine miles through the snow to Trenton. Some had no shoes and wrapped rags around their feet. Today, people dress like the soldiers of 1776 to remember them.":"66_the_story_slide_6_the_long_march",
  "At 8 in the morning, the Americans came into Trenton from two sides. The Hessians were surprised! The fight was short, less than an hour. Most of the Hessian soldiers surrendered, which means they gave up. Very few Americans were hurt.":"67_the_story_slide_7_surprise_at_trenton",
  "About 900 Hessians became prisoners. Washington told his soldiers to treat them kindly. In this painting by John Trumbull, Washington reaches out his hand to the Hessian commander, Colonel Rall, who was badly hurt.":"68_the_story_slide_8_kind_to_prisoners",
  "A week later, Washington surprised the British army again, at the town of Princeton, and won again. The painter Charles Willson Peale was a soldier there. He painted Washington after the battle.":"69_the_story_slide_9_princeton",
  "The army had almost given up. After Trenton, hope came back! Many soldiers agreed to stay longer, and new soldiers joined. The war went on for years, but the new country was alive. Every Christmas, people row across the Delaware River to remember that brave night.":"70_the_story_slide_10_why_it_mattered",
  "Washington was brave. He crossed the icy river in the same storm and the same cold as his soldiers. A good leader does not ask others to do what he will not do himself.":"71_washington_the_leader_brave",
  "After losing battle after battle, many people thought the war was over. Washington did not give up. He made a new plan and tried again. And it worked!":"72_washington_the_leader_never_gives_up",
  "Washington cared about his soldiers. When their time in the army was almost over, he asked them to stay six more weeks. A soldier remembered him saying: My brave fellows, you have done all I asked you to do, and more. But your country is at stake. Many of them stayed.":"73_washington_the_leader_cares_for_others",
  "Washington was kind, even to the enemy soldiers he captured. He told his officers to treat the prisoners with humanity. That means with kindness and respect.":"74_washington_the_leader_kind_to_all",
  "Washington listened to his helpers and let each one do what he did best. Henry Knox, in this painting, was in charge of the cannons. John Glover and his sailors handled the boats.":"75_washington_the_leader_works_together",
  "Washington believed God was watching over America. Later, he wrote that the hand of Providence was easy to see in the war. Providence means God's loving help.":"76_washington_the_leader_faith_in_god",
  "You earned all six medals! The Book of Mormon tells that God would help the people in America become free. And the Lord said He set up the Constitution of this land by the hands of wise men whom He raised up for this very purpose. Like Washington, you can be brave, keep trying, care for others, be kind, work together, and trust in God.":"77_washington_the_leader_all_six_medals"
};
function resolveAudioClip(text){const t=(typeof text==='string'?text:String(text||'')).replace(/\s+/g,' ').trim();return AUDIO_EXACT[t]||null}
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
const VIEWS={home:{t:'Crossing the Delaware',ico:'i-boat',help:'It is Christmas night, 1776. A storm is blowing, and the river is full of ice. General George Washington and his soldiers must cross the Delaware River in the dark. Tap a picture to start. Tap the speaker any time to hear me talk.'}};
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
onTap($('#homeSpeak'),()=>speak(VIEWS.home.help+' The famous painting. Cross the river. The Durham boat. The long night. The story of Trenton. And Washington the leader.',$('#homeSpeak')));
$$('.tile').forEach(t=>onTap(t,()=>{SFX.tap();go(t.dataset.go)}));

/* ---------- modal / toast / confetti ---------- */
function openModal(html,cls=''){const m=$('#modal');$('#modalCard').className='modal-card '+cls;$('#modalCard').innerHTML=html;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('mopen');
  $$('.mx',m).forEach(b=>onTap(b,()=>closeModal()));return $('#modalCard')}
function closeModal(quiet){const m=$('#modal');if(!m.classList.contains('open'))return;lastGo=Date.now();m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('mopen');if(!quiet)stopSpeak();if(closeModal.cb){const f=closeModal.cb;closeModal.cb=null;f()}}
$('#modal').addEventListener('pointerdown',e=>{if(e.target.id==='modal')closeModal()});
let toastT=0;function toast(html,ms=2200){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms)}
function confetti(n=70){const box=$('#confetti');const cols=['#f2c94c','#eb5757','#2d9cdb','#27ae60','#fff','#f2994a'];for(let i=0;i<n;i++){const s=document.createElement('i');s.style.left=rnd(0,100)+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=rnd(0,.5)+'s';s.style.animationDuration=rnd(1.6,2.8)+'s';s.style.setProperty('--dx',rnd(-80,80)+'px');s.style.setProperty('--r',rnd(-720,720)+'deg');box.appendChild(s);setTimeout(()=>s.remove(),3600)}}

/* ---------- credits ---------- */
onTap($('#creditsBtn'),()=>openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button><div class="credits"><h2>Picture credits</h2><ul>${(window.CREDITS||[]).map(c=>`<li><b>${c.title.replace(/\.(jpe?g|png|tiff?)$/i,'')}</b> \u2014 ${c.artist||'Unknown'}. ${c.license}${c.licurl?` (license)`:''}. Source${c.note?'. '+c.note:''}</li>`).join('')}<li>History is retold in simple words from the National Park Service, Washington Crossing Historic Park, George Washington's Mount Vernon, and David Hackett Fischer's <i>Washington's Crossing</i> (2004). Quotations: Thomas Paine, <i>The American Crisis</i> (1776); George Washington to Thomas Nelson, 20 August 1778. Scriptures are from the Book of Mormon and the Doctrine and Covenants. “Yankee Doodle” is a public-domain tune, played here on a fife and drum made in the browser. The river game, the Durham boat, and the night scenes are drawn by this app. Sounds are made in the browser. Read-aloud uses your device's voice. Fonts: Fraunces and Nunito (SIL Open Font License).</li></ul></div>`,'wide'));

// ignore ghost clicks that land right after a screen change or a closing box
document.addEventListener('click',e=>{if(Date.now()-lastGo<450&&e.detail!==0){const a=e.target.closest('a');if(a){e.preventDefault()}}},true);

/* fit a 1600x1000 scene so the important x-range always shows; extra room becomes sky or wider ground */
function fitSVG(svg,x0,x1){if(!svg)return;const r=svg.getBoundingClientRect();if(!r.width||!r.height)return;const a=r.width/r.height,W=x1-x0,cx=(x0+x1)/2;
  const vb=a>=W/1000?[cx-500*a,0,1000*a,1000]:[x0,1000-W/a,W,W/a];svg.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '));svg.setAttribute('preserveAspectRatio','xMidYMax meet')}
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{const v=VIEWS[CUR];if(v&&v.fit)v.fit()},60)});
