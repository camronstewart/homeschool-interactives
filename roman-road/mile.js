'use strict';
(()=>{
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const TOK=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
function roman(n){let s='',t=[];for(const [v,r] of TOK){while(n>=v){s+=r;t.push([r,v]);n-=v}}return {s,t}}
const stone=$('#mlStone'),panel=$('#mlPanel'),walker=$('#mlWalker');
let num=1,busy=false,findT=null;
function stoneHTML(n){return '<div class="ml-col"><button class="carve l" data-k="imp">IMP \u00b7 CAESAR</button><button class="carve l" data-k="aug">AVGVSTVS</button><button class="carve num" data-k="num">'+roman(n).s+'</button><button class="carve mp" data-k="mp">M \u00b7 P</button></div><div class="ml-base"></div>'}
const LINES={imp:'I M P, Caesar. That is short for Imperator Caesar, which means Emperor Caesar.',aug:'Augustus. He was the emperor who had many roads fixed, and he was emperor when Jesus was born. Look closely: Romans carved a V where we write the letter U!',mp:'M P stands for mille passus, a thousand paces. That is one Roman mile.'};
function drawStone(){stone.innerHTML=stoneHTML(num);$$('.carve',stone).forEach(b=>onTap(b,()=>{SFX.tap();b.classList.add('hl');setTimeout(()=>b.classList.remove('hl'),900);if(b.dataset.k==='num')explain(num,true);else speak(LINES[b.dataset.k],$('#helpBtn'))}))}
function explain(n,talk){const {s,t}=roman(n);const box=$('#mlBreak');box.innerHTML='';const parts=[];
 t.forEach(([r,v],i)=>{if(i)box.insertAdjacentHTML('beforeend','<span class="nb-op">+</span>');box.insertAdjacentHTML('beforeend','<span class="nb"><b>'+r+'</b><small>'+v+'</small></span>');
  parts.push(r.length===2?(r.split('').join(' ')+' is '+NUMW[v]+', one less than '+NUMW[v+1]):r+' is '+NUMW[v])});
 box.insertAdjacentHTML('beforeend','<span class="nb-eq">= '+n+'</span>');
 if(talk)speak(s.split('').join(' ')+'. '+parts.join('. ')+'. '+(t.length>1?'Put together, that makes '+NUMW[n]+'. ':'')+NUMW[n]+' miles from Rome!',$('#helpBtn'))}
function build(){panel.innerHTML='<h3>Read the milestone</h3><p>Every Roman mile, a tall stone stood beside the road to tell travelers how far they had come. Tap the big number to read it.</p><div class="ml-break" id="mlBreak"></div><div class="pace" id="mlPace"></div><div class="ml-btns"><button class="btn" id="mlWalk"><svg><use href="#i-walk"/></svg>Walk a mile</button><button class="btn alt" id="mlFindB"><svg><use href="#i-mile"/></svg>Find the stone</button></div><div class="ml-find" id="mlFind"></div><p><b>A thousand paces.</b> A Roman mile was <i>mille passus</i>, a thousand paces. One pace is two steps: left foot, right foot. Our word <i>mile</i> comes from <i>mille</i>!</p><div class="chips" id="mlChips"><button class="chip" data-photo="assets/mile1.jpg" data-title="A real Via Appia milestone" data-words="This real milestone once stood beside the Via Appia in southern Italy. Today it is in a museum in Brindisi. Can you find the carved letters?"><img src="assets/mile1.jpg" alt="">Via Appia stone</button><button class="chip" data-photo="assets/mile2.jpg" data-title="A Roman milestone in England" data-words="This Roman milestone still stands outside, near a little church in Middleton, England."><img src="assets/mile2.jpg" alt="">In England</button><button class="chip" data-photo="assets/golden.jpg" data-title="The Golden Milestone" data-words="In 20 BC, Emperor Augustus set up the Golden Milestone in the Forum in Rome. This old base in the Forum is thought to be part of it. Romans thought of it as the place where the great roads began."><img src="assets/golden.jpg" alt="">Golden Milestone</button></div><div class="chips" id="mlLinks"></div>';
 bindPhotoChips(panel);onTap($('#mlWalk'),walk);onTap($('#mlFindB'),find);explain(num,false);
 if(window.ROMAN_LINKS)window.ROMAN_LINKS.forEach(l=>$('#mlLinks').insertAdjacentHTML('beforeend','<a class="chip" href="'+l.href+'"><span class="ci" style="background-image:url('+l.img+')"></span>'+l.label+'</a>'))}
function walk(){if(busy)return;busy=true;SFX.tap();$('#mlFind').innerHTML='';walker.style.transition='none';walker.style.left='6%';walker.offsetWidth;walker.classList.add('walking');walker.style.transition='left 3s linear';walker.style.left='78%';
 const pace=$('#mlPace');const t0=performance.now();let lastStep=0;
 (function tick(){const p=Math.min(1,(performance.now()-t0)/3000);pace.textContent=Math.round(p*1000)+' paces';const s=Math.floor(p*12);if(s!==lastStep){lastStep=s;SFX.step()}
  if(p<1)requestAnimationFrame(tick);else{walker.classList.remove('walking');stone.classList.add('out');SFX.whoosh();
   setTimeout(()=>{num=num>=20?1:num+1;drawStone();stone.classList.remove('out');stone.classList.add('in0');stone.offsetWidth;stone.classList.remove('in0');SFX.clunk();pace.textContent='1,000 paces = 1 Roman mile!';explain(num,true);walker.style.transition='none';walker.style.left='6%';busy=false},450)}})();
 if(num===1)setTimeout(()=>speak('Left, right, that is one pace. A thousand paces makes a Roman mile.',$('#helpBtn')),50)}
function find(){if(busy)return;SFX.tap();let target;do{target=1+Math.floor(Math.random()*20)}while(target===num);
 const opts=new Set([target]);while(opts.size<3){const o=clamp(target+Math.round(rnd(-6,6)),1,20);opts.add(o)}const arr=[...opts].sort(()=>Math.random()-.5);
 const f=$('#mlFind');f.innerHTML=arr.map(n=>'<button class="fs" data-n="'+n+'">'+roman(n).s+'</button>').join('');$('#mlPace').textContent='Find '+target+'!';
 speak('Which stone says '+NUMW[target]+'?',$('#helpBtn'));
 $$('.fs',f).forEach(b=>onTap(b,()=>{const n=+b.dataset.n;if(n===target){b.classList.add('right');SFX.cheer();num=n;drawStone();explain(n,false);speak('Yes! '+roman(n).s.split('').join(' ')+' is '+NUMW[n]+'.',$('#helpBtn'));$('#mlPace').textContent=roman(n).s+' = '+n}else{b.classList.add('wrong');SFX.oops();setTimeout(()=>b.classList.remove('wrong'),450);const {t}=roman(n);speak('That one says '+NUMW[n]+'. Try again!',$('#helpBtn'))}}))}
registerView('mile',{t:'The Milestone',ico:'i-mile',
 help:'Romans wrote numbers with letters! I means one, V means five, and X means ten. This is a milestone, a tall stone beside the road. Its number tells how many miles you have walked from the city. Tap the big number to read it, or tap Walk a mile to walk to the next stone.',
 enter(){if(!stone.innerHTML){drawStone();build()}}});
})();
