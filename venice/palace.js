'use strict';
const PLACES=[
  {id:'molo',tab:'The Palace',img:'assets/molo.jpg',
    spots:[
      {x:58,y:42,title:"The Doge's Palace",img:'assets/molo.jpg',
        say:'The Doge was the leader of Venice, like a president and a king mixed together. His palace is pink and white, with a forest of little pointed arches. Canaletto painted it on a feast day, with golden boats on the water.'},
      {x:22,y:38,title:'The bell tower',img:'assets/piazza2.jpg',
        say:'The tall brick campanile is the bell tower of St. Mark\'s. It has stood by the square for hundreds of years — a landmark for boats coming home across the lagoon.'},
      {x:48,y:70,title:'A feast on the water',img:'assets/bucintoro.jpg',
        say:'On special days the Doge rode a huge golden barge called the Bucintoro. Canaletto and Guardi loved to paint those busy mornings on the water.'}
    ]},
  {id:'court',tab:'The Courtyard',img:'assets/courtyard.jpg',
    spots:[
      {x:50,y:55,title:'Inside the courtyard',img:'assets/courtyard.jpg',
        say:'Step through the gate and you find a quiet courtyard. A grand staircase leads up to the rooms where the Doge met visitors. Lions of St. Mark watch from the walls.'}
    ]},
  {id:'sighs',tab:'Bridge of Sighs',img:'assets/sighs.jpg',
    spots:[
      {x:50,y:48,title:'The Bridge of Sighs',img:'assets/sighs.jpg',
        say:'This little covered bridge is called the Bridge of Sighs. People who had been in trouble walked across it, and through the tiny windows they could look one last time at the beautiful canal. That look was like a sigh — so the bridge got its gentle name. It is not a sad place to visit today. It is a reminder to be kind, and to look carefully at beautiful things.'}
    ]}
];
let plCur='molo';

function plRender(id){
  plCur=id;
  const P=PLACES.find(p=>p.id===id);
  $('#plPaint').style.backgroundImage=`url(${P.img})`;
  $$('#plBar .pl-btn').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
  const box=$('#plSpots');box.innerHTML='';
  P.spots.forEach((s,i)=>{
    const b=document.createElement('button');
    b.className='spot'+(s.seen?' seen':'');
    b.style.left=s.x+'%';b.style.top=s.y+'%';
    b.innerHTML=`<svg><use href="#i-palace"/></svg>`;
    box.appendChild(b);
    onTap(b,()=>{SFX.tap();s.seen=true;b.classList.add('seen');openPhoto(s.img,s.title,s.say)});
  });
}

registerView('palace',{
  t:'Palace & Sighs',ico:'i-palace',
  help:'The Doge was the leader of Venice. Tap the pictures at the bottom: see his pink palace by the water, walk into the courtyard, and visit the little Bridge of Sighs. Tap the golden spots to hear each story.',
  enter(){
    const bar=$('#plBar');
    bar.innerHTML=PLACES.map(p=>`<button class="pl-btn" data-id="${p.id}"><img src="${p.img}" alt="">${p.tab}</button>`).join('');
    $$('.pl-btn',bar).forEach(b=>onTap(b,()=>{SFX.tap();plRender(b.dataset.id)}));
    plRender(plCur);
  }
});
