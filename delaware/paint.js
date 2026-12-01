'use strict';
/* The Painting: explore Leutze's "Washington Crossing the Delaware" (1851) */
const PT_SPOTS=[
 {id:'gw',x:35,y:38,box:[26,24,47,74],t:'General Washington',say:'This is General George Washington, standing tall in the boat. He was the leader of the American army. He crossed the icy river with his soldiers, not after them. In a real rocking boat he probably held on tight!',more:'Washington was 44 years old. His army had lost battle after battle that year, but he did not give up.'},
 {id:'monroe',x:45,y:30,box:[38,18,56,52],t:'James Monroe',say:'The young man holding the flag is James Monroe. He was only 18 years old! Many years later, he became the fifth President of the United States.',more:'At Trenton, Monroe was hurt in the shoulder. A doctor helped him, and he got well.'},
 {id:'flag',x:56,y:22,box:[46,6,66,44],t:'The flag',say:'Look at the flag! A flag with stars in a circle was not made until 1777, half a year after the crossing. The painter put it in to show that a new country was being born.',more:'Leutze painted this 75 years later, in 1851, in Germany. Painters often change small things to tell a bigger story.'},
 {id:'pole',x:16,y:48,box:[0,30,30,78],t:'Pushing the ice',say:'In front, a soldier pushes the ice away with a long pole, and another kicks at it with his boot. Crash! Big chunks of ice could crack a wooden boat.',more:'The ice was moving with the river current, so the boats had to dodge it in the dark.'},
 {id:'ice',x:33,y:86,box:[12,70,56,100],t:'Chunks of ice',say:'The river was full of floating ice, cold and sharp. It was so cold that the river was starting to freeze.',more:'Two other groups of soldiers tried to cross farther south that night, but the ice was too thick and they had to turn back.'},
 {id:'sailors',x:46,y:63,box:[34,46,62,82],t:'Sailors at the oars',say:'Many of the rowers were fishermen and sailors from Marblehead, Massachusetts, led by Colonel John Glover. Black and white sailors rowed side by side. They knew how to handle boats in rough water.',more:'Glover\'s men had rescued the army once before, rowing it across the East River in New York on a foggy night in August.'},
 {id:'rifle',x:90,y:58,box:[76,40,100,80],t:'A frontier rifleman',say:'This man in the fur hat and green hunting shirt is a rifleman from the frontier woods. The soldiers came from farms, towns, forests and the sea. Together, they were Americans.',more:'Many soldiers did not have real uniforms. They wore their own coats, hats and hunting shirts.'},
 {id:'horses',x:83,y:41,box:[66,28,100,56],t:'Horses and cannons',say:'Behind them, more boats carry soldiers and horses. Washington needed his 18 cannons on the other side, too. The heavy cannons and horses went across on flat ferry boats.',more:'Henry Knox, the chief of the cannons, had a big booming voice. He shouted directions across the river all night.'},
 {id:'boat',x:63,y:79,box:[40,62,96,92],t:'A bigger boat',say:'The real boats were bigger than this! They were Durham boats, about as long as a school bus, with high sides. The painter made the boat small so we could see everyone.',more:'Durham boats were made to carry iron ore and grain down the Delaware River. Each one could carry about 40 soldiers.'},
 {id:'sky',x:20,y:20,box:[0,4,44,44],t:'Night or day?',say:'The real crossing happened in the dark of night, in a howling storm of snow and sleet. The painter made the sky look like the sunrise, bright with hope.',more:'The storm made the crossing hard, but it also hid the army, so the enemy did not see them coming.'}];
const PT={found:new Set(),zoom:null};
const PT_INTRO='This famous painting was made by Emanuel Leutze in 1851. It is huge: 12 feet tall and 21 feet wide! It shows General Washington crossing the Delaware River on Christmas night, 1776. Tap a glowing circle to look closer.';
function ptBuild(){$('#ptSpots').innerHTML=PT_SPOTS.map(s=>`<button class="pt-spot" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="${s.t}"><i></i></button>`).join('');
 $$('#ptSpots .pt-spot').forEach(b=>onTap(b,()=>ptOpen(b.dataset.id)));onTap($('#ptOut'),()=>{SFX.whoosh();ptZoom(null);ptIntro()});PT.built=true}
function ptLayout(){const st=$('#ptStage').getBoundingClientRect();if(!st.width)return;const A=2800/1793;let w=st.width,h=w/A;if(h>st.height){h=st.height;w=h*A}
 PT.W=w;PT.H=h;PT.sw=st.width;PT.sh=st.height;const f=$('#ptFrame');f.style.width=w+'px';f.style.height=h+'px';ptZoom(PT.zoom,true)}
function ptZoom(s,instant){PT.zoom=s;const f=$('#ptFrame');f.classList.toggle('zoomed',!!s);$('#ptOut').classList.toggle('show',!!s);if(instant)f.style.transition='none';
 let sc=1,tx=(PT.sw-PT.W)/2,ty=(PT.sh-PT.H)/2;
 if(s){const card=$('#ptCard').getBoundingClientRect();const availH=PT.sh-card.height-30,availW=PT.sw;
  const [x0,y0,x1,y1]=s.box;const bw=(x1-x0)/100*PT.W,bh=(y1-y0)/100*PT.H;sc=clamp(Math.min(availW/bw,availH/bh)*.96,1,3.2);
  const cx=(x0+x1)/200*PT.W,cy=(y0+y1)/200*PT.H;const ox=PT.sw/2,oy=availH/2+6;
  tx=ox-cx*sc;ty=oy-cy*sc;tx=clamp(tx,Math.min(PT.sw-PT.W*sc,0),Math.max(0,(PT.sw-PT.W*sc)/2));ty=clamp(ty,Math.min(PT.sh-PT.H*sc,0),Math.max(0,(PT.sh-PT.H*sc)/2))}
 f.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`;if(instant){f.offsetWidth;f.style.transition=''}}
function ptCount(){return `<span class="pt-count"><svg><use href="#i-search"/></svg>${PT.found.size}/${PT_SPOTS.length}</span>`}
function ptIntro(){const c=$('#ptCard');c.className='pt-card intro';c.innerHTML=`${speakBtnHTML('mini-speak big')}<div><b>The famous painting</b><p>Emanuel Leutze, 1851. Tap a glowing circle!</p></div>${ptCount()}`;onTap($('.mini-speak',c),e=>speak(PT_INTRO,e.currentTarget))}
function ptOpen(id){const s=PT_SPOTS.find(q=>q.id===id);SFX.page();PT.found.add(id);$(`.pt-spot[data-id="${id}"]`).classList.add('seen');
 const c=$('#ptCard');c.className='pt-card';c.innerHTML=`${speakBtnHTML('mini-speak big')}<div><b>${s.t}</b><p>${s.more}</p></div>${ptCount()}`;
 const sp=$('.mini-speak',c);onTap(sp,()=>speak(s.say+' '+s.more,sp));
 requestAnimationFrame(()=>ptZoom(s));speak(s.say,sp);
 if(PT.found.size===PT_SPOTS.length&&!PT.done){PT.done=true;setTimeout(()=>{SFX.medal();confetti(60);toast('<b>You explored the whole painting!</b>',3000)},900)}}
registerView('paint',{t:'The Painting',ico:'i-paint',help:()=>PT_INTRO,enter(){if(!PT.built)ptBuild();ptIntro();requestAnimationFrame(ptLayout)},fit:ptLayout});
window.PAINT={PT,ptOpen,ptZoom,ptLayout};
