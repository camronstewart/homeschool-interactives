'use strict';
const MARK_SPOTS=[
  {id:'basilica',x:16,y:50,ico:'i-church',title:"St. Mark's Basilica",img:'assets/interior.jpg',
    say:'The church of St. Mark is covered inside with tiny gold tiles called mosaics. They shine like a night sky full of stars. The pictures tell stories from the Bible.'},
  {id:'mosaic',x:11,y:34,ico:'i-star',title:'Gold mosaics',img:'assets/mosaic.jpg',
    say:'Each little tile is a piece of colored glass or gold. Artists set millions of them, one by one, to make faces, angels, and flowers. A mosaic on the front of the church shows St. Mark coming to Venice.'},
  {id:'horses',x:18,y:24,ico:'i-star',title:'The four horses',img:'assets/horses.jpg',
    say:'Four bronze horses stand above the doors of the basilica. They are very, very old. Copies stand outside in the weather. The real ones rest safely inside, where you can still visit them.'},
  {id:'pigeons',x:44,y:80,ico:'i-dove',title:'Pigeons of the square',img:'assets/pigeons.jpg',
    say:'Pigeons have lived in St. Mark\'s Square for hundreds of years. People used to buy corn and feed them. Today the city asks visitors to let the birds find their own food. Tap a pigeon to watch it fly!'}
];

function scatterBirds(){
  const box=$('#mkBirds');box.innerHTML='';
  const spots=[[30,72],[38,78],[46,68],[58,74],[66,70],[28,60],[72,62],[50,80]];
  spots.forEach((s,i)=>{
    const b=document.createElement('button');
    b.className='mk-bird';b.style.left=s[0]+'%';b.style.top=s[1]+'%';
    b.style.setProperty('--fx',rnd(-80,180)+'px');b.style.setProperty('--fy',rnd(-220,-80)+'px');b.style.setProperty('--fr',rnd(-40,40)+'deg');
    b.innerHTML=`<svg viewBox="0 0 24 24" width="36" height="36"><use href="#i-dove"/></svg>`;
    b.style.color=i%2?'#d9d0c4':'#c4b49a';b.style.filter='drop-shadow(0 2px 2px rgba(0,0,0,.55))';
    box.appendChild(b);
    onTap(b,()=>{if(b.classList.contains('fly'))return;SFX.pigeon();SFX.wing();b.classList.add('fly');
      setTimeout(()=>{b.classList.remove('fly');b.style.left=rnd(20,80)+'%';b.style.top=rnd(58,82)+'%';},900);
    });
  });
}

function markShow(id){
  const s=MARK_SPOTS.find(x=>x.id===id);if(!s)return;
  s.seen=true;
  $(`.mk-spots .spot[data-id="${id}"]`)?.classList.add('seen');
  const cap=$('#mkCap');
  cap.innerHTML=`${speakBtnHTML()}<div><h3>${s.title}</h3><p>${s.say}</p></div><button class="rd-go" data-img="${s.img}">Look closer</button>`;
  bindSpeak(cap,s.title+'. '+s.say);
  onTap(cap.querySelector('.rd-go'),()=>openPhoto(s.img,s.title,s.say));
  speak(s.title+'. '+s.say,cap.querySelector('.mini-speak'));
  // extra horse photo
  if(id==='horses'){
    const b=document.createElement('button');b.className='rd-go';b.textContent='The real horses';b.style.marginLeft='6px';
    cap.appendChild(b);onTap(b,()=>openPhoto('assets/horses-in.jpg','The real four horses','The real bronze horses rest inside the basilica, out of the rain and wind. Copies stand on the front of the church.'));
  }
  if(id==='basilica'){
    const b=document.createElement('button');b.className='rd-go';b.textContent='A mosaic on the front';b.style.marginLeft='6px';
    cap.appendChild(b);onTap(b,()=>openPhoto('assets/facade-mosaic.jpg','A mosaic on the front','This golden picture on the front of the church shows the body of St. Mark arriving in Venice by boat, long ago.'));
  }
  updateMarkCount();
}

function updateMarkCount(){
  const n=MARK_SPOTS.filter(s=>s.seen).length;
  $('#tbExtra').innerHTML=`<div class="count"><svg><use href="#i-church"/></svg> ${n} / ${MARK_SPOTS.length}</div>`;
}

registerView('mark',{
  t:"St. Mark's Square",ico:'i-church',
  help:"This painting by Canaletto shows St. Mark's Square. Tap the shining spots to see the basilica, the gold mosaics, the four bronze horses, and the pigeons. Tap a pigeon to watch it fly.",
  enter(){
    $('#mkPaint').style.backgroundImage='url(assets/piazza.jpg)';
    const box=$('#mkSpots');box.innerHTML='';
    MARK_SPOTS.forEach(s=>{
      const b=document.createElement('button');
      b.className='spot'+(s.seen?' seen':'');b.dataset.id=s.id;
      b.style.left=s.x+'%';b.style.top=s.y+'%';
      b.innerHTML=`<svg><use href="#${s.ico}"/></svg>`;
      box.appendChild(b);
      onTap(b,()=>{SFX.tap();markShow(s.id)});
    });
    scatterBirds();
    $('#mkCap').innerHTML=`${speakBtnHTML()}<div><h3>St. Mark's Square</h3><p>Tap a golden spot. Tap a pigeon to see it fly.</p></div>`;
    bindSpeak($('#mkCap'),VIEWS.mark.help);
    updateMarkCount();
  }
});
