'use strict';
/* The Light of the World: light seven candles, one for each part of the Christmas tree */
const CANDLES=[
 {ico:'i-tree',name:'Evergreen',say:'The evergreen tree reminds us of everlasting life.'},
 {ico:'i-star',name:'Star',say:'The star reminds us of the new star that showed the way to Jesus.'},
 {ico:'i-candle',name:'Lights',say:'The lights remind us that Jesus is the Light of the World.'},
 {ico:'apple',name:'Apples',say:'The red apples remind us of the tree of life, and of God\'s love.'},
 {ico:'angel',name:'Angel',say:'The angel reminds us of the good news on the night Jesus was born.'},
 {ico:'bell',name:'Bells',say:'The bells ring for joy, because the Saviour came.'},
 {ico:'i-gift',name:'Gifts',say:'The gifts remind us that God gave the greatest gift: His Son.'}];
const LT_END='Look! This painting shows the night Jesus was born. All the light comes from the baby. Jesus said: I am the light of the world. He that followeth me shall not walk in darkness, but shall have the light of life. Every time you see a Christmas tree, you can think of Him. Merry Christmas!';
const LT={n:0,built:false};
function ltIco(k){if(k.startsWith('i-'))return `<svg><use href="#${k}"/></svg>`;const m={apple:'<svg viewBox="-24 -30 48 52"><path d="M0 -15C-4 -19 -18 -19 -19 -4C-20 10 -9 20 0 16C9 20 20 10 19 -4C18 -19 4 -19 0 -15Z" fill="currentColor"/><path d="M0 -15C0 -21 2 -25 4 -27" stroke="currentColor" stroke-width="3" fill="none"/></svg>',angel:'<svg viewBox="-40 -40 80 80"><path d="M-4 -8C-30 -22 -40 -6 -36 12C-28 6 -18 4 -6 4ZM4 -8C30 -22 40 -6 36 12C28 6 18 4 6 4ZM0 -12C-7 -12 -9 -4 -10 4L-18 34H18L10 4C9 -4 7 -12 0 -12Z" fill="currentColor"/><circle cy="-20" r="8" fill="currentColor"/></svg>',bell:'<svg viewBox="-20 -28 40 48"><path d="M0 -20C-9 -20 -11 -10 -11 -2C-11 6 -15 9 -17 12H17C15 9 11 6 11 -2C11 -10 9 -20 0 -20Z" fill="currentColor"/><circle cy="15" r="4.5" fill="currentColor"/></svg>'};return m[k]}
function ltBuild(){$('#ltPaint').style.backgroundImage='url(assets/honthorst.jpg)';
 $('#ltCandles').innerHTML=CANDLES.map((c,i)=>`<button class="lt-c" data-i="${i}" aria-label="${c.name}"><span class="lt-flame"><i></i></span><span class="lt-wax"><span class="lt-ico">${ltIco(c.ico)}</span></span><b>${c.name}</b></button>`).join('');
 $$('.lt-c').forEach(b=>onTap(b,()=>ltLight(+b.dataset.i)));LT.built=true;ltReset()}
function ltReset(){LT.n=0;$$('.lt-c').forEach(b=>b.classList.remove('on'));$('#ltStage').classList.remove('done');ltDim();$('#ltWords').innerHTML='';stopSong()}
function ltDim(){const k=LT.n/CANDLES.length;$('#ltDark').style.opacity=(.94-.9*k).toFixed(2);$('#ltPaint').style.filter=`saturate(${.4+.6*k}) brightness(${.6+.4*k})`}
function ltLight(i){const b=$$('.lt-c')[i];const c=CANDLES[i];
 if(b.classList.contains('on')){speak(c.say,$('#helpBtn'));return}
 b.classList.add('on');LT.n++;SFX.match();setTimeout(()=>mbox({f:[523,587,659,698,784,880,988][i],dur:1.6,vol:.14}),200);ltDim();speak(c.say,$('#helpBtn'));
 if(LT.n===CANDLES.length)setTimeout(ltEnd,2600)}
function ltEnd(){if(CUR!=='light')return;$('#ltStage').classList.add('done');SFX.glow();
 $('#ltWords').innerHTML=`<div class="lt-q"><button class="mini-speak big" id="ltSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><b>“I am the light of the world.”</b><small>John 8:12</small></div><button class="lt-song" id="ltSong" aria-label="Play Silent Night"><svg><use href="#i-music"/></svg></button><button class="lt-again" id="ltAgain" aria-label="Start again"><svg><use href="#i-reset"/></svg></button></div>`;
 onTap($('#ltSay'),()=>speak(LT_END,$('#ltSay')));onTap($('#ltSong'),()=>{stopSpeak();playSong('silent',$('#ltSong'))});onTap($('#ltAgain'),()=>{SFX.tap();ltReset()});
 speak(LT_END,$('#ltSay'))}
registerView('light',{t:'The Light of the World',ico:'i-candle',help:'It is dark. Tap each candle to light it. Each one tells how a part of the Christmas tree points to Jesus Christ.',enter(){if(!LT.built)ltBuild()},leave(){stopSong()}});
window.LIGHT={LT,ltLight,ltReset};

// falling snow
$$('.snowfall').forEach(box=>{let h='';for(let i=0;i<46;i++)h+=`<i style="left:${rnd(0,100).toFixed(1)}%;--s:${rnd(3,8).toFixed(1)}px;--o:${rnd(.4,.95).toFixed(2)};--t:${rnd(7,15).toFixed(1)}s;--d:${(-rnd(0,15)).toFixed(1)}s;--dx:${rnd(-60,60).toFixed(0)}px"></i>`;box.innerHTML=h});
window.__ready=true;
