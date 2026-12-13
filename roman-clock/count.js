'use strict';
/* ===== 1. Count like a Roman ===== */
const SKIN='#f1cba3',SKIN2='#e2b284',SKINL='#9c6b43';
/* one drawn hand. up = array of 5 booleans [index, middle, ring, pinky, thumb] */
function handSVG(up,{left=false,idp='h',tap=false}={}){
  const F=[{x:50,w:25,h:104},{x:77,w:25,h:118},{x:104,w:25,h:104},{x:130,w:22,h:82}];
  let s='<svg viewBox="-20 0 240 260" class="hand'+(left?' left':'')+'"><g'+(left?' transform="translate(200 0) scale(-1 1)"':'')+'>';
  s+='<defs><linearGradient id="'+idp+'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8dcb9"/><stop offset="1" stop-color="'+SKIN2+'"/></linearGradient></defs>';
  /* thumb first (behind palm when up) */
  if(up[4])s+='<g class="fg" data-i="4"><rect x="25" y="122" width="27" height="94" rx="13.5" transform="rotate(-28 52 205)" fill="url(#'+idp+'g)" stroke="'+SKINL+'" stroke-width="3"/><ellipse cx="38" cy="134" rx="6" ry="8" transform="rotate(-28 38 134)" fill="#fff" fill-opacity=".35"/></g>';
  F.forEach((f,i)=>{const on=up[i];
    s+='<g class="fg" data-i="'+i+'">'+(on?'<rect x="'+f.x+'" y="'+(150-f.h)+'" width="'+f.w+'" height="'+(f.h+16)+'" rx="'+f.w/2+'" fill="url(#'+idp+'g)" stroke="'+SKINL+'" stroke-width="3"/><ellipse cx="'+(f.x+f.w/2)+'" cy="'+(150-f.h+13)+'" rx="7" ry="8.5" fill="#fff" fill-opacity=".4"/>'
      :'<rect x="'+f.x+'" y="106" width="'+f.w+'" height="50" rx="'+f.w/2+'" fill="url(#'+idp+'g)" stroke="'+SKINL+'" stroke-width="3"/><path d="M'+(f.x+4)+' 124h'+(f.w-8)+'" stroke="'+SKINL+'" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>')+'</g>'});
  s+='<rect x="46" y="130" width="110" height="104" rx="38" fill="url(#'+idp+'g)" stroke="'+SKINL+'" stroke-width="3"/>';
  s+='<path d="M72 200q28 14 56 0" stroke="'+SKINL+'" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if(!up[4])s+='<g class="fg" data-i="4"><rect x="40" y="168" width="70" height="28" rx="14" transform="rotate(14 60 182)" fill="url(#'+idp+'g)" stroke="'+SKINL+'" stroke-width="3"/></g>';
  if(tap){}
  s+='</g></svg>';return s}
function handsFor(n){ /* n fingers raised across two hands: right hand first */
  const order=[0,1,2,3,4];const r=Math.min(5,n),l=Math.max(0,n-5);
  const mk=c=>order.map(i=>i<c);return {right:mk(r),left:mk(l)}}
const CNT_STEPS=[
 {id:'stick',t:'Notches on a stick',say:'Long ago, a shepherd counted his sheep by cutting a notch in a stick. One sheep, one notch. Tap the stick to cut a notch. The Romans wrote one as a single stroke, like this: I.'},
 {id:'fingers',t:'Fingers!',say:'Now count with your fingers, like a Roman. Tap a finger to raise it. One finger is I. Two fingers is II. Three is III. Four fingers is IIII. And a whole open hand is V.'},
 {id:'vx',t:'Why V and X?',say:'Writing lots of strokes gets long! So Romans used a new sign for a whole hand: V. Some people think it looks like an open hand, with your thumb and finger making a V. And two Vs stuck together, one upside down, make an X. X means ten, two whole hands. Nobody knows for sure where the signs came from, but they are fun to picture.'},
 {id:'strip',t:'Count to XII',say:'Now count up to twelve, the numbers on a clock. Tap a number to see it on fingers. Ten is two hands. Eleven is ten and one more. Twelve is ten and two more.'}
];
let CNT={step:0,notch:0,fingers:[false,false,false,false,false,false,false,false,false,false],n:7};
function cntNumText(n){
  if(n===0)return {r:'?',w:'No fingers! The Romans had no sign for zero.'};
  const r=n===4?'IIII':toRoman(n);
  const parts=[];let k=n;while(k>=10){parts.push('X');k-=10}if(k>=5){parts.push('V');k-=5}for(let i=0;i<k;i++)parts.push('I');
  return {r,parts,w:numWord(n)}}
function cntSay(n){if(n===0)return 'No fingers up. The Romans had no sign for zero.';const c=cntNumText(n);
  let s=numWord(n)+'. ';
  if(n===4)s+='Four fingers, written IIII. ';else if(n===9)s+='Nine is one before ten: I X. ';else s+='Written '+c.r.split('').join(' ')+'. ';
  if(n>=5&&n<=10&&n!==9)s+='That is a whole hand, V'+(n>5?', and '+numWord(n-5)+' more':'')+'. ';
  return s}
const CNTV=$('#v-count');
CNTV.innerHTML='<div class="cn-wrap"><div class="cn-top panel"><div class="cn-steps" id="cnDots"></div><div class="cn-ttl"><h2 id="cnTitle"></h2></div></div><div class="cn-body" id="cnBody"></div><div class="cn-nav bar"><button class="btn ghost" id="cnPrev"><svg><use href="#i-left"/></svg>Back</button><button class="btn" id="cnNext">Next<svg><use href="#i-right"/></svg></button></div></div>';
function cnRender(){const st=CNT.step,S=CNT_STEPS[st];
  $('#cnTitle').textContent=S.t;
  $('#cnDots').innerHTML=CNT_STEPS.map((s,i)=>'<i class="'+(i===st?'on':i<st?'done':'')+'"></i>').join('');
  $('#cnPrev').style.visibility=st?'visible':'hidden';
  const nx=$('#cnNext');nx.innerHTML=(st===CNT_STEPS.length-1?'Home':'Next')+'<svg><use href="#i-'+(st===CNT_STEPS.length-1?'home':'right')+'"/></svg>';
  const B=$('#cnBody');
  if(S.id==='stick'){
    const n=CNT.notch,c=n?'I'.repeat(n):'';
    let notches='';for(let i=0;i<n;i++)notches+='<path d="M'+(70+i*60)+' 58l0 56" stroke="#2a1b10" stroke-width="9" stroke-linecap="round" class="notch"/>';
    B.innerHTML='<div class="cn-card"><div class="cn-big roman" id="cnBig">'+(n?(n<=9?'I'.repeat(n):''):'?')+'</div><div class="cn-words" id="cnWords">'+(n===0?'Tap the stick!':n===1?'One sheep, one notch.':n<5?numWord(n)+' sheep, '+numWord(n)+' notches.':n<9?'Wow, '+numWord(n)+' notches! Writing gets long.':'That is a lot of strokes! There must be an easier way.')+'</div>'+
    '<svg viewBox="0 0 640 170" class="cn-stick" id="cnStick"><defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a76a"/><stop offset=".5" stop-color="#b9824a"/><stop offset="1" stop-color="#8c5c30"/></linearGradient></defs><rect x="14" y="40" width="612" height="90" rx="30" fill="url(#wd)" stroke="#5b3a1c" stroke-width="4"/><path d="M40 60q200-10 560 0M40 112q250 8 560 0" stroke="#7a4e26" stroke-opacity=".5" stroke-width="3" fill="none"/>'+notches+'</svg>'+
    '<div class="bar"><button class="btn" id="cnCarve"><svg><use href="#i-hint"/></svg>Cut a notch</button><button class="btn ghost" id="cnClear"><svg><use href="#i-reset"/></svg>Start over</button></div></div>';
    const carve=()=>{if(CNT.notch>=9){SFX.oops();toast('Nine notches is enough!');return}CNT.notch++;SFX.scratch();cnRender();const n=CNT.notch;speak(n+' . '+(n===1?'One sheep, one notch.':numWord(n)+' notches.'),null,{rate:.95})};
    onTap($('#cnStick'),carve);onTap($('#cnCarve'),carve);onTap($('#cnClear'),()=>{CNT.notch=0;SFX.tap();cnRender()});
    $('#cnCarve use').setAttribute('href','#i-block');
  }else if(S.id==='fingers'){
    cnFingers(B);
  }else if(S.id==='vx'){
    B.innerHTML='<div class="cn-card vx"><div class="vx-row">'+
     '<button class="vx-tile" id="vxV"><div class="vx-art">'+handSVG([true,true,true,true,true],{idp:'vxh'})+'</div><div class="vx-sym roman">V</div><small>one whole hand: five</small></button>'+
     '<div class="vx-eq">+</div>'+
     '<button class="vx-tile" id="vxX"><div class="vx-art"><svg viewBox="0 0 200 200"><g fill="none" stroke="#2a1e14" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M46 22L100 110L154 22" transform="translate(0 -4)"/><path d="M46 180L100 92L154 180" transform="translate(0 4)" stroke="#b5483a"/></g></svg></div><div class="vx-sym roman">X</div><small>two Vs stuck together: ten</small></button>'+
     '</div><div class="cn-words">Tap the pictures to hear the story.</div></div>';
    onTap($('#vxV'),()=>{SFX.pop();speak('V. A whole hand, five fingers. Some people think the V looks like an open hand, with the thumb on one side and the fingers on the other.',null)});
    onTap($('#vxX'),()=>{SFX.pop();speak('X. Two Vs stuck together, one the right way up, one upside down. Two hands, ten fingers. X means ten.',null)});
  }else{
    const n=CNT.n,c=cntNumText(n),H=handsFor(n);
    let strip='';for(let i=1;i<=12;i++)strip+='<button class="cs-tile'+(i===n?' on':'')+'" data-n="'+i+'"><b class="roman">'+(i===4?'IIII':toRoman(i))+'</b><small>'+i+'</small></button>';
    const third=n>10;
    B.innerHTML='<div class="cn-card strip"><div class="cn-hands">'+handSVG(H.left,{left:true,idp:'sl'})+handSVG(H.right,{idp:'sr'})+'</div>'+
     '<div class="cn-eq"><span class="roman cn-big sm">'+c.r+'</span><span class="cn-parts">= '+c.parts.map(p=>'<i class="tok t'+p+'">'+p+'</i>').join('<em>+</em>')+'</span></div>'+
     '<div class="cn-words">'+(n<=10?(n===10?'Ten! Two whole hands. X.':n>5?'A whole hand, V, and '+numWord(n-5)+' more.':numWord(n)+'.'):n===11?'Eleven: two hands, X, and one more: XI.':'Twelve: two hands, X, and two more: XII. Look at the top of the clock!')+'</div>'+
     '<div class="cs-strip">'+strip+'</div></div>';
    $$('.cs-tile',B).forEach(b=>onTap(b,()=>{CNT.n=+b.dataset.n;SFX.pop();cnRender();speak(cntSay(CNT.n)+(CNT.n>10?(CNT.n===11?'Ten, and one more.':'Ten, and two more.'):''),null,{rate:.95})}));
  }
}
function cnFingers(B){
  const f=CNT.fingers,right=f.slice(0,5),left=f.slice(5);const n=f.filter(Boolean).length,c=cntNumText(n);
  B.innerHTML='<div class="cn-card fng"><div class="cn-fhead"><div class="cn-big roman">'+c.r+'</div><div class="cn-words">'+(n===0?'Tap the fingers to raise them.':cntWordsLine(n))+'</div></div><div class="cn-hands tappable"><div class="hh-l" id="hL">'+handSVG(left,{left:true,idp:'fl'})+'</div><div class="hh-r" id="hR">'+handSVG(right,{idp:'fr'})+'</div></div>'+
   '<div class="bar"><button class="btn ghost" id="cnDown"><svg><use href="#i-reset"/></svg>Put fingers down</button></div></div>';
  [['#hR',0],['#hL',5]].forEach(([sel,off])=>{const box=$(sel,B);
    onTap(box,e=>{const svg=box.querySelector('svg'),r=svg.getBoundingClientRect(),k=240/r.width;let x=(e.clientX-r.left)*k-20,y=(e.clientY-r.top)*k;if(sel==='#hL')x=200-x;
      let idx=-1;
      if(y<135){if(x>=46&&x<76)idx=0;else if(x>=76&&x<102)idx=1;else if(x>=102&&x<128)idx=2;else if(x>=128&&x<156)idx=3;else if(x<46&&y>70)idx=4}
      else if(x<70&&y>150)idx=4;else if(y>=135&&x>=46&&x<156)idx=Math.min(3,Math.floor((x-46)/28));
      if(idx<0)return;const i=off+idx;CNT.fingers[i]=!CNT.fingers[i];SFX.pop();cnRender();const nn=CNT.fingers.filter(Boolean).length;speak(cntSay(nn),null,{rate:.95})})});
  onTap($('#cnDown'),()=>{CNT.fingers=CNT.fingers.map(()=>false);SFX.tap();cnRender()});
}
function cntWordsLine(n){if(n<=3)return numWord(n)+' finger'+(n>1?'s':'')+': '+'I'.repeat(n)+'.';if(n===4)return 'Four fingers: IIII. Many clocks still write it that way!';if(n===5)return 'A whole hand: V!';if(n<=8)return 'A hand, V, and '+numWord(n-5)+' more.';if(n===9)return 'Nine: one before ten, IX.';return 'Ten! Two whole hands: X.'}
onTap($('#cnPrev'),()=>{if(CNT.step>0){CNT.step--;SFX.tap();cnRender();speak(CNT_STEPS[CNT.step].say,null,{rate:.92})}});
onTap($('#cnNext'),()=>{if(CNT.step<CNT_STEPS.length-1){CNT.step++;SFX.tap();cnRender();speak(CNT_STEPS[CNT.step].say,null,{rate:.92})}else{SFX.good();confetti(40);setTimeout(()=>go('home'),500)}});
registerView('count',{t:'Count like a Roman',ico:'i-hand',help:()=>CNT_STEPS[CNT.step].say,enter(){cnRender()},fit(){}});
