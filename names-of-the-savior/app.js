'use strict';
/* Names of the Savior — Illustrated Picture-Book Edition */

/* ---------- enhanced tactile Web Audio SFX (preserves core.js audio engine untouched) ---------- */
(function enhanceSFX() {
  if (typeof SFX === 'undefined' || typeof ac !== 'function') return;
  SFX.pageTurn = function () {
    const c = ac();
    if (!c) return;
    const len = Math.floor(c.sampleRate * 0.14);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const envShape = Math.sin((i / len) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * envShape * 0.35;
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, c.currentTime);
    filter.frequency.exponentialRampToValueAtTime(620, c.currentTime + 0.13);
    filter.Q.value = 1.2;
    const g = c.createGain();
    g.gain.setValueAtTime(0.08, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.14);
    src.connect(filter);
    filter.connect(g);
    g.connect(MASTER);
    src.start();
  };
  SFX.glassChime = function (i = 0) {
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
    const base = scale[i % scale.length];
    bell({ f: base * 2, dur: 2.3, vol: 0.13 });
    bell({ t: 0.06, f: base * 3, dur: 1.6, vol: 0.05 });
    tone({ t: 0.02, f: base, dur: 1.1, vol: 0.07, a: 0.04 });
  };
  SFX.harp = function () {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((f, idx) => {
      bell({ t: idx * 0.09, f, dur: 2.1, vol: 0.09 });
      tone({ t: idx * 0.09, f: f / 2, dur: 0.9, type: 'triangle', vol: 0.04, a: 0.01 });
    });
  };
})();

/* ---------- ambient candlelight & starlight Canvas particles ---------- */
(function initLightCanvas() {
  const canvas = document.getElementById('lightCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  const motes = [];
  const COUNT = 44;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < COUNT; i++) {
    motes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.1 + Math.random() * 2.5,
      vy: -0.14 - Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.18,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.022,
      warm: Math.random() > 0.35
    });
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.phase += m.speed;
      m.x += m.vx + Math.sin(m.phase * 0.7) * 0.12;
      m.y += m.vy;
      if (m.y < -16) { m.y = h + 16; m.x = Math.random() * w; }
      if (m.x < -16) m.x = w + 16;
      if (m.x > w + 16) m.x = -16;
      const alpha = 0.22 + (0.5 + 0.5 * Math.sin(m.phase)) * 0.58;
      const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
      if (m.warm) {
        grad.addColorStop(0, 'rgba(255, 241, 188, ' + alpha.toFixed(3) + ')');
        grad.addColorStop(0.45, 'rgba(232, 184, 74, ' + (alpha * 0.42).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(232, 184, 74, 0)');
      } else {
        grad.addColorStop(0, 'rgba(255, 252, 240, ' + alpha.toFixed(3) + ')');
        grad.addColorStop(0.5, 'rgba(180, 210, 255, ' + (alpha * 0.32).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(180, 210, 255, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------- scene backdrop mapping per title ---------- */
const TITLE_SCENE = {
  wonderful: 'img/bethlehem-starlight.webp',
  counsellor: 'img/shepherd-hills.webp',
  peace: 'img/shepherd-hills.webp',
  shepherd: 'img/shepherd-hills.webp',
  light: 'img/bethlehem-starlight.webp',
  lamb: 'img/olive-grove-dawn.webp',
  redeemer: 'img/olive-grove-dawn.webp',
  bread: 'img/olive-grove-dawn.webp'
};

/* ---------- scriptural content (100% preserved for all 59 normalized Clara audio clips) ---------- */
const TITLES=[
 {key:'wonderful',name:'Wonderful',ref:'Isaiah 9:6',
  verses:[{t:'And his name shall be called Wonderful.',r:'Isaiah 9:6'}],
  about:'Jesus is Wonderful. Everything He does is full of wonder and love. He healed the sick, calmed the storm, and He can fill our hearts with wonder too.',
  ask:'What wonderful thing has Jesus done that fills your heart with wonder?',
  bless:'This Christmas, remember that Jesus is Wonderful. May His love fill your days with wonder and joy.'},
 {key:'counsellor',name:'Counsellor',ref:'Isaiah 9:6',
  verses:[{t:'And his name shall be called Counsellor.',r:'Isaiah 9:6'}],
  about:'A counsellor is a wise friend who listens and helps us choose what is right. Jesus is our Counsellor. When we pray, He can guide us and help us know what to do.',
  ask:'When do you like to ask Jesus for help and guidance?',
  bless:'This Christmas, remember that Jesus is your Counsellor. When you need help, you can pray, and He will guide you.'},
 {key:'peace',name:'Prince of Peace',ref:'Isaiah 9:6',
  verses:[{t:'The Prince of Peace.',r:'Isaiah 9:6'}],
  about:'Jesus is the Prince of Peace. He can calm our hearts when we feel worried, and He helps us be kind and make peace with others.',
  ask:'When has Jesus helped you feel peaceful inside?',
  bless:'This Christmas, remember that Jesus is the Prince of Peace. May His peace fill your heart and your home.'},
 {key:'shepherd',name:'Good Shepherd',ref:'John 10:11 · Alma 5:38',
  verses:[{t:'I am the good shepherd: the good shepherd giveth his life for the sheep.',r:'John 10:11'},{t:'The good shepherd doth call you; yea, and in his own name he doth call you, which is the name of Christ.',r:'Alma 5:38'}],
  about:'Jesus is the Good Shepherd. A shepherd knows every sheep, calls them, and keeps them safe. Jesus knows you by name, and He watches over you with love.',
  ask:'How does it feel to know that Jesus knows you and cares for you?',
  bless:'This Christmas, remember that Jesus is the Good Shepherd. He knows you by name and watches over you.'},
 {key:'light',name:'Light of the World',ref:'John 8:12 · 3 Nephi 11:11',
  verses:[{t:'I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.',r:'John 8:12'},{t:'I am the light and the life of the world.',r:'3 Nephi 11:11'}],
  about:'Jesus is the Light of the World. When we follow Him, we do not have to walk in darkness. His light shows us the way and helps us feel safe and happy.',
  ask:'How can you follow the light of Jesus today?',
  bless:'This Christmas, remember that Jesus is the Light of the World. Follow Him, and His light will show you the way.'},
 {key:'lamb',name:'Lamb of God',ref:'John 1:29 · 1 Nephi 11:21',
  verses:[{t:'Behold the Lamb of God, which taketh away the sin of the world.',r:'John 1:29'},{t:'Behold the Lamb of God, yea, even the Son of the Eternal Father!',r:'1 Nephi 11:21'}],
  about:'Jesus is the Lamb of God. He was gentle and pure. He gave His life for us so we can be forgiven and come back to live with Heavenly Father.',
  ask:'How can you thank Jesus for giving His life for you?',
  bless:'This Christmas, remember that Jesus is the Lamb of God. He gave His life for you because He loves you.'},
 {key:'redeemer',name:'Redeemer',ref:'Isaiah 49:26 · Helaman 5:11',
  verses:[{t:'I the Lord am thy Saviour and thy Redeemer, the mighty One of Jacob.',r:'Isaiah 49:26'},{t:'He hath sent his angels to declare the tidings of the conditions of repentance, which bringeth unto the power of the Redeemer, unto the salvation of their souls.',r:'Helaman 5:11'}],
  about:'To redeem means to rescue and bring back home. Jesus is our Redeemer. When we make a mistake, He helps us repent, be forgiven, and come home to Heavenly Father.',
  ask:'How does Jesus help you when you make a mistake?',
  bless:'This Christmas, remember that Jesus is your Redeemer. He can rescue you, forgive you, and bring you home.'},
 {key:'bread',name:'Bread of Life',ref:'John 6:35',
  verses:[{t:'I am the bread of life: he that cometh to me shall never hunger.',r:'John 6:35'}],
  about:'Bread helps our bodies grow strong. Jesus is the Bread of Life. He feeds our spirits with His love and His words. Bethlehem, the town where He was born, means House of Bread.',
  ask:'How does Jesus feed your spirit and fill your heart?',
  bless:'This Christmas, remember that Jesus is the Bread of Life. Come unto Him, and He will fill your heart.'}
];
const byKey=k=>TITLES.find(t=>t.key===k);
const spokenName=t=>t.name==='Wonderful'||t.name==='Counsellor'?t.name:'the '+t.name;

const SAY={
 home:"Welcome to Names of the Savior! Jesus has many beautiful names, and each name tells us something wonderful about Him. Tap a picture to begin. Tap the speaker any time to hear me talk. Lantern Gallery. Match the Name. Isaiah 9 verse 6. And My Christmas Name Card.",
 gallery:"This is the Lantern Gallery. Tap any stained glass window to light it up. You will hear one of the names of Jesus and a scripture about Him.",
 galleryAll:"You lit every window in the gallery! Each name shines because of Jesus Christ, the Light of the World.",
 match:"Match the Name to the Moment. Listen to the little story, then tap the name of Jesus that fits. Every right answer lights a star on your window.",
 echo:"Let's learn Isaiah chapter 9, verse 6. Tap the glowing phrase, and it will light up. Then tap the next one, until the whole verse shines.",
 echoWrong:"Not that one yet. Tap the glowing phrase.",
 echoDone:"For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace. Isaiah chapter 9, verse 6. You lit the whole verse! Now try saying it all together.",
 card:"My Christmas Name Card. Pick one name of Jesus that you want to remember this Christmas. Then see your glowing keepsake card.",
 matchWrong:"Good try! That is a beautiful name of Jesus too. Listen to the story once more, and find the name that fits.",
 matchDone:"You lit all eight stars! Jesus has many names, and every one of them is a gift to us. Merry Christmas!"
};
const gallerySay=t=>t.name+'. '+t.verses.map(v=>v.t+' '+v.r+'.').join(' ')+' '+t.about;
const askSay=t=>'How does Jesus do this for you? '+t.ask;
const SCENARIOS=[
 {text:'When I feel scared in the dark and need someone to show me the way.',key:'light'},
 {text:'When two brothers are arguing, and they need help to be calm and kind.',key:'peace'},
 {text:'When a little lamb wanders away, and someone loving goes to find it and bring it home.',key:'shepherd'},
 {text:'When I have a hard choice to make and need wise help to know what is right.',key:'counsellor'},
 {text:'When I look up at the stars and feel wonder at all the beautiful things God made.',key:'wonderful'},
 {text:'When I am sorry for a mistake, and I need Jesus to forgive me and help me come back.',key:'redeemer'},
 {text:'When John the Baptist saw Jesus coming and said, Behold the Lamb of God!',key:'lamb'},
 {text:'When my tummy is full of bread, and I remember that Jesus fills my heart too. Bethlehem, where He was born, means House of Bread.',key:'bread'}
];
const matchRightSay=(t,s)=>'Yes! Jesus is '+spokenName(t)+'. '+s.text;
const cardSay=t=>'Your Christmas name is '+t.name+'. '+t.verses[0].t+' '+t.bless;

const PHRASES=['For unto us a child is born,','unto us a son is given:','and the government shall be upon his shoulder:','and his name shall be called','Wonderful,','Counsellor,','The mighty God,','The everlasting Father,','The Prince of Peace.'];

/* saved progress */
const store={get(k,d){try{const v=localStorage.getItem('nos-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('nos-'+k,JSON.stringify(v))}catch(e){}}};

/* ---------- HOME ---------- */
registerView('home',{t:'Names of the Savior',ico:'i-rose',help:SAY.home});
$$('.tile').forEach(t=>onTap(t,()=>{SFX.pageTurn();go(t.dataset.go)}));
onTap($('#homeSpeak'),()=>speak(SAY.home,$('#homeSpeak')));

/* ---------- 1. LANTERN GALLERY ---------- */
const GAL={lit:new Set(store.get('gal',[])),built:false};
function galBuild(){
  const wall=$('#galWall');
  wall.innerHTML=TITLES.map(t=>'<button class="lantern'+(GAL.lit.has(t.key)?' lit':'')+'" data-k="'+t.key+'" aria-label="'+t.name+'"><span class="lantern-glow"></span><span class="lantern-art">'+ART.glassSVG(t.key,{dim:!GAL.lit.has(t.key)})+'</span><b>'+t.name+'</b></button>').join('');
  $$('.lantern',wall).forEach(b=>onTap(b,()=>galOpen(b.dataset.k)));
  GAL.built=true;
  galCount();
}
function galCount(){$('#tbExtra').innerHTML='<div class="count">'+ART.starSVG()+'<span>'+GAL.lit.size+' / 8</span></div>'}
function galLight(k){
  const b=$('.lantern[data-k="'+k+'"]');
  if(!b)return;
  b.classList.add('lit');
  const d=$('.glass-dim',b);
  if(d)d.style.opacity=0;
  const bloom=document.createElement('span');
  bloom.className='lantern-bloom';
  b.appendChild(bloom);
  setTimeout(()=>bloom.remove(),900);
}
function galOpen(k){
  const t=byKey(k),i=TITLES.indexOf(t);
  const first=!GAL.lit.has(k);
  GAL.lit.add(k);store.set('gal',[...GAL.lit]);galLight(k);galCount();
  if(first)SFX.glassChime(i);else SFX.pageTurn();
  const banner=TITLE_SCENE[k]||'img/sanctuary-lanterns.webp';
  const card=openModal('<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button>'
    +'<div class="gal-scene-banner" style="background-image:url(\''+banner+'\')"></div>'
    +'<div class="gal-card"><div class="gal-art"><span class="gal-halo"></span>'+ART.glassSVG(k)+'</div>'
    +'<div class="gal-body"><div class="gal-name">'+t.name+'</div><div class="gal-ref">'+t.ref+'</div>'
    +t.verses.map(v=>'<blockquote class="gal-verse">“'+v.t+'”<small>'+v.r+'</small></blockquote>').join('')
    +'<p class="gal-about">'+t.about+'</p>'
    +'<div class="gal-actions"><button class="pill" id="galSay"><svg><use href="#i-speak"/></svg><span>Hear it</span></button><button class="pill gold" id="galAsk"><svg><use href="#i-heart"/></svg><span>How does Jesus do this for you?</span></button></div>'
    +'<div class="gal-reflect" id="galReflect" hidden><p>'+t.ask+'</p></div>'
    +'</div></div>','wide glass-modal');
  onTap($('#galSay',card),()=>speak(gallerySay(t),$('#galSay',card)));
  onTap($('#galAsk',card),()=>{const r=$('#galReflect',card);r.hidden=false;SFX.chime();speak(askSay(t),$('#galAsk',card))});
  speak(gallerySay(t),$('#galSay',card));
  if(GAL.lit.size===TITLES.length&&first){
    closeModal.cb=()=>{if(CUR==='gallery'){SFX.harp();sparkle(70);setTimeout(()=>speak(SAY.galleryAll,$('#helpBtn')),600)}};
  }
}
registerView('gallery',{t:'Lantern Gallery',ico:'i-lantern',help:SAY.gallery,enter(){if(!GAL.built)galBuild();galCount()}});

/* ---------- 2. MATCH THE NAME ---------- */
const MAT={order:[],i:0,stars:0,tries:0,built:false,lock:false};
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function matBuild(){
  $('#matStars').innerHTML=SCENARIOS.map(()=>'<span class="mstar">'+ART.starSVG()+'</span>').join('');
  $('#matChoices').innerHTML=shuffle(TITLES).map(t=>'<button class="choice" data-k="'+t.key+'"><span class="choice-art">'+ART.glassSVG(t.key)+'</span><b>'+t.name+'</b></button>').join('');
  $$('.choice').forEach(b=>onTap(b,()=>matPick(b)));
  onTap($('#matSay'),()=>speak(MAT.i<SCENARIOS.length?SCENARIOS[MAT.order[MAT.i]].text:SAY.matchDone,$('#matSay')));
  onTap($('#matAgain'),()=>{SFX.pageTurn();matStart()});
  MAT.built=true;
}
function matStart(){
  MAT.order=shuffle(SCENARIOS.map((_,i)=>i));MAT.i=0;MAT.stars=0;MAT.lock=false;
  $('#v-match').classList.remove('done');$$('.mstar').forEach(s=>s.classList.remove('on'));$$('.choice').forEach(c=>c.classList.remove('right','wrong','hint'));
  matShow();
}
function matShow(){
  const s=SCENARIOS[MAT.order[MAT.i]];MAT.tries=0;MAT.lock=false;
  $('#matNum').textContent='Moment '+(MAT.i+1)+' of '+SCENARIOS.length;
  $('#matText').textContent='“'+s.text+'”';$('#matEnd').hidden=true;$('#matCard').hidden=false;
  const bg=$('#matBg');if(bg&&TITLE_SCENE[s.key])bg.style.backgroundImage="url('"+TITLE_SCENE[s.key]+"')";
  $$('.choice').forEach(c=>c.classList.remove('right','wrong','hint'));
  const wait=MAT.helpWait?9000:500;MAT.helpWait=false;
  setTimeout(()=>{if(CUR==='match')speak(s.text,$('#matSay'))},wait);
}
function matPick(b){
  if(MAT.lock||MAT.i>=SCENARIOS.length)return;
  const s=SCENARIOS[MAT.order[MAT.i]],t=byKey(b.dataset.k);
  if(t.key===s.key){
    MAT.lock=true;b.classList.add('right');SFX.star();
    const st=$$('.mstar')[MAT.stars];if(st)st.classList.add('on');MAT.stars++;
    speak(matchRightSay(byKey(s.key),s),$('#matSay'));
    setTimeout(()=>{if(CUR!=='match')return;MAT.i++;if(MAT.i>=SCENARIOS.length)matEnd();else matShow()},6500);
  }else{
    MAT.tries++;b.classList.add('wrong');SFX.soft();setTimeout(()=>b.classList.remove('wrong'),700);
    speak(SAY.matchWrong,$('#matSay'));
    if(MAT.tries>=2){const c=$('.choice[data-k="'+s.key+'"]');if(c)c.classList.add('hint')}
  }
}
function matEnd(){
  $('#matCard').hidden=true;$('#matEnd').hidden=false;$('#v-match').classList.add('done');
  SFX.harp();sparkle(80);
  onTap($('#matEndSay'),()=>speak(SAY.matchDone,$('#matEndSay')));
  speak(SAY.matchDone,$('#matEndSay'));
}
registerView('match',{t:'Match the Name',ico:'i-star',help:SAY.match,enter(){if(!MAT.built)matBuild();MAT.helpWait=!VIEWS.match.heard;matStart()}});

/* ---------- 3. ISAIAH 9:6 ECHO ---------- */
const ECHO={n:0,built:false};
function echoBuild(){
  $('#echoVerse').innerHTML=PHRASES.map((p,i)=>'<button class="phrase" data-i="'+i+'">'+p+'</button>').join('');
  $$('.phrase').forEach(b=>onTap(b,()=>echoTap(+b.dataset.i)));
  onTap($('#echoSay'),()=>speak(ECHO.n>=PHRASES.length?SAY.echoDone:SAY.echo,$('#echoSay')));
  onTap($('#echoAgain'),()=>{SFX.pageTurn();echoReset();speak(SAY.echo,$('#echoSay'))});
  ECHO.built=true;
}
function echoReset(){
  ECHO.n=0;$('#v-echo').classList.remove('done');
  $$('.phrase').forEach((b,i)=>{b.classList.remove('lit','next');if(i===0)b.classList.add('next')});
  $('#echoDone').hidden=true;
  const h=$('#echoHint');if(h)h.textContent='Tap the glowing phrase to light the verse';
}
function echoTap(i){
  const b=$$('.phrase')[i];
  if(i<ECHO.n){SFX.tap();speak(PHRASES[i].replace(/[,:]$/,''),null);return}
  if(ECHO.n>=PHRASES.length)return;
  if(i!==ECHO.n){b.classList.add('shake');SFX.soft();setTimeout(()=>b.classList.remove('shake'),500);speak(SAY.echoWrong,$('#helpBtn'));return}
  b.classList.remove('next');b.classList.add('lit');SFX.phrase(i);ECHO.n++;
  speak(PHRASES[i].replace(/[,:]$/,''),null);
  if(ECHO.n<PHRASES.length){
    $$('.phrase')[ECHO.n].classList.add('next');
  }else{
    const h=$('#echoHint');if(h)h.textContent='Every phrase is shining!';
    setTimeout(()=>{if(CUR!=='echo')return;$('#v-echo').classList.add('done');$('#echoDone').hidden=false;SFX.harp();sparkle(60);speak(SAY.echoDone,$('#echoSay'))},1800);
  }
}
registerView('echo',{t:'Isaiah 9:6',ico:'i-book',help:SAY.echo,enter(){if(!ECHO.built)echoBuild();echoReset()}});

/* ---------- 4. MY CHRISTMAS NAME CARD ---------- */
const CARD={pick:store.get('card',null),built:false};
function cardBuild(){
  $('#cardPick').innerHTML=TITLES.map(t=>'<button class="pick" data-k="'+t.key+'"><span class="pick-art">'+ART.glassSVG(t.key)+'</span><b>'+t.name+'</b></button>').join('');
  $$('.pick').forEach(b=>onTap(b,()=>cardShow(b.dataset.k,true)));
  onTap($('#cardBack'),()=>{SFX.pageTurn();$('#v-card').classList.remove('show');stopSpeak()});
  onTap($('#cardSay'),()=>{if(CARD.pick)speak(cardSay(byKey(CARD.pick)),$('#cardSay'))});
  CARD.built=true;
}
function cardShow(k,talk){
  const t=byKey(k);CARD.pick=k;store.set('card',k);
  $('#cardArt').innerHTML=ART.glassSVG(k);
  $('#cardName').textContent=t.name;
  $('#cardVerse').textContent='“'+t.verses[0].t+'”';
  $('#cardRef').textContent=t.verses[0].r;
  $('#cardBless').textContent=t.bless;
  $$('.pick').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  $('#v-card').classList.add('show');
  SFX.harp();
  if(talk)setTimeout(()=>{if(CUR==='card')speak(cardSay(t),$('#cardSay'))},500);
}
registerView('card',{t:'My Christmas Name Card',ico:'i-card',help:SAY.card,enter(){if(!CARD.built)cardBuild();if(CARD.pick&&byKey(CARD.pick))cardShow(CARD.pick,false);else $('#v-card').classList.remove('show')}});

/* narration list */
window.NOS_LINES=(()=>{const L=[{id:'home',text:SAY.home},{id:'gallery_help',text:SAY.gallery}];
 TITLES.forEach(t=>L.push({id:'gallery_'+t.key,text:gallerySay(t)}));TITLES.forEach(t=>L.push({id:'reflect_'+t.key,text:askSay(t)}));
 L.push({id:'gallery_all',text:SAY.galleryAll},{id:'match_help',text:SAY.match});
 SCENARIOS.forEach(s=>{L.push({id:'match_story_'+s.key,text:s.text});L.push({id:'match_right_'+s.key,text:matchRightSay(byKey(s.key),s)})});
 L.push({id:'match_wrong',text:SAY.matchWrong},{id:'match_done',text:SAY.matchDone},{id:'echo_help',text:SAY.echo});
 PHRASES.forEach((p,i)=>L.push({id:'echo_'+(i+1),text:p.replace(/[,:]$/,'')}));
 L.push({id:'echo_wrong',text:SAY.echoWrong},{id:'echo_done',text:SAY.echoDone},{id:'card_help',text:SAY.card});
 TITLES.forEach(t=>L.push({id:'card_'+t.key,text:cardSay(t)}));return L})();

window.__ready=true;
