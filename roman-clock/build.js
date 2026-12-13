'use strict';
/* ===== 2. Build the numbers I to XII ===== */
let BLD={n:1,row:[],free:false,done:{},busy:false,won:false};
const BV=$('#v-build');
BV.innerHTML='<div class="bd-wrap">'+
 '<div class="bd-strip" id="bdStrip"></div>'+
 '<div class="bd-main">'+
  '<div class="bd-target panel" id="bdTarget"><div class="bd-clock" id="bdClock"></div><div class="bd-tinfo"><div class="bd-num" id="bdNum">1</div><div class="bd-tw" id="bdTw">one</div></div></div>'+
  '<div class="bd-work">'+
   '<div class="bd-shelf wood" id="bdShelf"></div>'+
   '<div class="bd-read" id="bdRead"></div>'+
   '<div class="bd-pal" id="bdPal">'+
    ['I','V','X'].map(s=>'<button class="stone big" data-s="'+s+'"><b class="roman">'+s+'</b><small>'+({I:'1 finger',V:'1 hand = 5',X:'2 hands = 10'})[s]+'</small></button>').join('')+
   '</div>'+
   '<div class="bar bd-btns"><button class="btn ghost" id="bdUndo"><svg><use href="#i-undo"/></svg>Undo</button><button class="btn ghost" id="bdClear"><svg><use href="#i-reset"/></svg>Clear</button><button class="btn ghost" id="bdShow"><svg><use href="#i-bulb"/></svg>Show me</button><button class="btn ghost" id="bdFree"><svg><use href="#i-block"/></svg>Free build</button><button class="btn" id="bdNext">Next<svg><use href="#i-right"/></svg></button></div>'+
  '</div></div></div>';
let bdClock=null;
function bdMaxLen(){return BLD.free?9:6}
function bdStrip(){$('#bdStrip').innerHTML=[...Array(12)].map((_,i)=>{const n=i+1;return '<button class="bd-n'+(n===BLD.n&&!BLD.free?' on':'')+(BLD.done[n]?' done':'')+'" data-n="'+n+'"><b>'+n+'</b>'+(BLD.done[n]?'<i>\u2605</i>':'')+'</button>'}).join('');
  $$('#bdStrip .bd-n').forEach(b=>onTap(b,()=>{BLD.free=false;BLD.n=+b.dataset.n;SFX.tap();bdReset();bdSpeakTarget()}))}
function bdVal(){const s=BLD.row.join('');return {s,v:parseRoman(s),ok:validRoman(s)}}
function bdDraw(){
  const sh=$('#bdShelf');let h='';
  for(let i=0;i<bdMaxLen();i++){const s=BLD.row[i];h+='<div class="slot'+(s?' has':'')+'" data-i="'+i+'">'+(s?'<button class="stone placed" data-i="'+i+'"><b class="roman">'+s+'</b></button>':'')+'</div>'}
  sh.innerHTML=h;
  $$('#bdShelf .placed').forEach(b=>onTap(b,()=>{if(BLD.busy)return;BLD.row.splice(+b.dataset.i,1);BLD.won=false;SFX.clack();bdDraw()}));
  const t=$('#bdTarget');t.classList.toggle('free',BLD.free);
  $('#bdFree').classList.toggle('on',BLD.free);
  const r=$('#bdRead'),{s,v,ok}=bdVal();
  if(BLD.free){
    $('#bdNum').textContent=s?(ok?v:'?'):'?';$('#bdTw').textContent=s?(ok?numWord(v):'hmm, that is not a Roman number'):'tap blocks to build';
    r.innerHTML=s?(ok?'<span class="roman">'+s+'</span> = <b>'+v+'</b>':'Try another mix!'):'Build any number you like.';
  }else{
    const n=BLD.n;$('#bdNum').textContent=n;$('#bdTw').textContent=numWord(n);
    if(!s)r.innerHTML='Make <b>'+n+'</b> with the blocks.';
    else if(BLD.won)r.innerHTML='<span class="roman">'+s+'</span> = <b>'+n+'</b> \u2014 you did it!';
    else if(v===n&&!ok)r.innerHTML='<span class="roman">'+s+'</span> is worth '+v+', but Romans wrote it a neater way. Try again!';
    else if(v>n)r.innerHTML='<span class="roman">'+s+'</span> is <b>'+v+'</b>. Too big \u2014 tap a block to take it away.';
    else r.innerHTML='<span class="roman">'+s+'</span> is <b>'+v+'</b>. Keep going!';
  }
  const nx=$('#bdNext');nx.classList.toggle('pulse',BLD.won);
  if(bdClock){const on=BLD.free?null:BLD.n;const bd=$('.badges',bdClock.svg);bd.innerHTML=on?'<circle cx="'+(200+Math.sin(on*Math.PI/6)*117).toFixed(1)+'" cy="'+(200-Math.cos(on*Math.PI/6)*117).toFixed(1)+'" r="31" fill="#e0b15a" fill-opacity=".55" stroke="#b8892e" stroke-width="3"/>':''}
}
function bdAdd(s){if(BLD.busy||BLD.won)return;if(BLD.row.length>=bdMaxLen()){SFX.oops();toast('The shelf is full!');return}
  BLD.row.push(s);SFX.pop();bdDraw();
  const {v,ok}=bdVal();
  if(BLD.free){return}
  if(ok&&v===BLD.n)bdWin()}
function bdWin(){BLD.won=true;BLD.done[BLD.n]=true;bdDraw();bdStrip();SFX.good();
  const s=BLD.row.join(''),n=BLD.n;
  if(Object.keys(BLD.done).length===12){setTimeout(()=>{confetti(90);SFX.cheer()},400)}
  let say=s.split('').join(' ')+'. '+numWord(n)+'! ';
  if(s==='IIII')say+='Many clocks write four as I I I I. Some write I V. Both are right.';
  if(s==='IV')say+='One before five. That is four! Many clocks write it I I I I.';
  speak(say,null,{rate:.95});toast('<span class="roman">'+s+'</span> = '+n+' \u2605',2200)}
function bdReset(){BLD.row=[];BLD.won=false;BLD.busy=false;bdDraw();bdStrip()}
function bdSpeakTarget(){if(BLD.free)return;speak('Can you build '+numWord(BLD.n)+'?',null)}
function bdShowMe(){if(BLD.free||BLD.busy)return;const n=BLD.n;const tgt=(n===4?'IIII':toRoman(n)).split('');BLD.row=[];BLD.won=false;BLD.busy=true;bdDraw();
  const parts=[];let k=n;while(k>=10){parts.push('ten');k-=10}if(k>=5){parts.push('a hand, V');k-=5}if(k>0)parts.push(numWord(k)+' finger'+(k>1?'s':''));
  speak(numWord(n)+' is '+parts.join(' and ')+'.',null,{rate:.92});
  tgt.forEach((s,i)=>setTimeout(()=>{if(CUR!=='build')return;BLD.row.push(s);SFX.pop();bdDraw();if(i===tgt.length-1){BLD.busy=false;BLD.won=true;BLD.done[n]=true;bdDraw();bdStrip();SFX.ding()}},900+i*850))}
$$('#bdPal .stone').forEach(b=>onTap(b,()=>bdAdd(b.dataset.s)));
onTap($('#bdUndo'),()=>{if(BLD.busy)return;BLD.row.pop();BLD.won=false;SFX.clack();bdDraw()});
onTap($('#bdClear'),()=>{if(BLD.busy)return;SFX.tap();bdReset()});
onTap($('#bdShow'),()=>{SFX.tap();bdShowMe()});
onTap($('#bdFree'),()=>{SFX.tap();BLD.free=!BLD.free;bdReset();if(BLD.free)speak('Free build! Make any number you like with the blocks.',null)});
onTap($('#bdNext'),()=>{SFX.tap();if(BLD.free){bdReset();return}BLD.n=BLD.n%12+1;bdReset();bdSpeakTarget()});
$('#bdClock').addEventListener('pointerup',()=>{});
registerView('build',{t:'Build the Numbers',ico:'i-block',help:()=>BLD.free?'Free build. Tap the stone blocks to stack up any Roman number you like. The number appears above.':'Stack stone blocks to make the number. I is one finger. V is a whole hand, five. X is two hands, ten. Look at the little clock: the glowing number is where your number lives on a clock face. Tap Show me if you want help.',
 enter(){if(!bdClock)bdClock=new Clock($('#bdClock'),{hands:false});bdStrip();bdDraw()},fit(){}});
