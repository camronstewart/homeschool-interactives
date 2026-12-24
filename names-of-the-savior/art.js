'use strict';
/* Stained-glass artwork, all drawn as SVG in the browser.
   Each title has its own lantern window (200x330, pointed arch) with a picture and a colour family. */
const LEAD='#191310';
const GLASS={
 wonderful:{bg:['#2a3f8f','#16235c'],a:'#3b5bbf',b:'#6d4aa8',c:'#f3c34a',d:'#fbe49a',e:'#c8453f'},
 counsellor:{bg:['#1f6f78','#124248'],a:'#2f8f8a',b:'#3f6fb5',c:'#f0c75a',d:'#fdf0c0',e:'#b5463c'},
 peace:{bg:['#3d6fb8','#233f78'],a:'#6fa3d8',b:'#8fc08a',c:'#f6d36b',d:'#fff6d8',e:'#d98aa8'},
 shepherd:{bg:['#3c7a45','#1f4a2a'],a:'#5a9a55',b:'#8fbf6a',c:'#f0c75a',d:'#fbf1cf',e:'#8a5a33'},
 light:{bg:['#2b3a86','#141d4d'],a:'#3d4fa8',b:'#5b3f8f',c:'#ffd34d',d:'#fff3b0',e:'#e08a2e'},
 lamb:{bg:['#a8323c','#6b1d26'],a:'#c9504f',b:'#e08a7a',c:'#f3c34a',d:'#fbf4e0',e:'#3d6fb8'},
 redeemer:{bg:['#5a3a8c','#311f55'],a:'#7a52ad',b:'#c2557a',c:'#f3c34a',d:'#fbe6a0',e:'#e8803a'},
 bread:{bg:['#b8742a','#7a4716'],a:'#d9953d',b:'#e8b95a',c:'#f6d36b',d:'#fbe7b0',e:'#8a4a22'}
};
const ARCH='M14 318V124C14 72 56 44 100 12C144 44 186 72 186 124V318Z';
function sgRand(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280}}
const P=(cx,cy,r,a)=>[(cx+Math.cos(a)*r).toFixed(1),(cy+Math.sin(a)*r).toFixed(1)].join(' ');

function picWonderful(g){const rays=[];for(let i=0;i<12;i++){const a=i*30*Math.PI/180;rays.push('<path d="M100 150L'+P(100,150,170,a-0.13)+'A170 170 0 0 1 '+P(100,150,170,a+0.13)+'Z" fill="'+(i%2?g.b:g.a)+'" stroke="'+LEAD+'" stroke-width="3"/>')}
 return rays.join('')+'<circle cx="100" cy="150" r="70" fill="'+g.bg[1]+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M100 92l16.5 35.5 39 4.6-28.8 26.6 7.6 38.4L100 178.4l-34.3 18.7 7.6-38.4-28.8-26.6 39-4.6z" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="3.5" stroke-linejoin="round"/>'
 +'<path d="M100 110l9.6 20.6 22.6 2.7-16.7 15.4 4.4 22.3L100 160.4l-19.9 10.6 4.4-22.3-16.7-15.4 22.6-2.7z" fill="'+g.d+'" opacity=".85"/>'
 +'<circle cx="40" cy="66" r="5" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/><circle cx="160" cy="66" r="5" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/>'
 +'<circle cx="36" cy="250" r="6" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/><circle cx="164" cy="250" r="6" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/>'}
function picCounsellor(g){return '<path d="M14 262c30-22 60-22 86 0s60 22 86 0v56H14z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M100 52l34 70-34 22-34-22z" fill="'+g.d+'" opacity=".45"/>'
 +'<path d="M66 124h68v112a10 10 0 01-10 10H76a10 10 0 01-10-10z" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="3.5"/>'
 +'<path d="M76 134h48v100H76z" fill="'+g.d+'" opacity=".7"/>'
 +'<path d="M66 124c-14 0-22 8-22 18s8 16 22 14M134 124c14 0 22 8 22 18s-8 16-22 14" fill="'+g.a+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M66 246c-14 0-22-8-22-16M134 246c14 0 22-8 22-16" fill="none" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M90 116h20l-4 16h-12z" fill="'+g.e+'" stroke="'+LEAD+'" stroke-width="2.5"/>'
 +'<circle cx="100" cy="58" r="9" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2.5"/><circle cx="80" cy="70" r="4" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/><circle cx="120" cy="70" r="4" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/>'
 +'<path d="M84 162h32M84 180h32M84 198h22" stroke="'+g.e+'" stroke-width="4" stroke-linecap="round" opacity=".8"/>'}
function picPeace(g){return '<circle cx="100" cy="136" r="64" fill="'+g.d+'" opacity=".5" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M14 262c40-30 80-30 100-8 24-24 60-22 72-4v68H14z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<g stroke="'+LEAD+'" stroke-width="3" stroke-linejoin="round">'
 +'<ellipse cx="100" cy="158" rx="34" ry="20" fill="#fbfbf6"/>'
 +'<circle cx="132" cy="144" r="13" fill="#fbfbf6"/>'
 +'<path d="M62 154c-16-6-24-16-26-28 14 4 26 12 34 22z" fill="#fbfbf6"/>'
 +'<path d="M84 144c-6-30 10-50 34-56-4 22-12 40-26 56z" fill="#ffffff"/>'
 +'<path d="M142 148l14 4-14 5z" fill="'+g.c+'"/></g>'
 +'<circle cx="135" cy="142" r="2.4" fill="'+LEAD+'"/>'
 +'<path d="M148 158c14 2 24-4 30-14" stroke="#4f8a4a" stroke-width="4" fill="none"/>'
 +'<g fill="#6fae62" stroke="'+LEAD+'" stroke-width="2"><ellipse cx="156" cy="150" rx="6" ry="3" transform="rotate(-30 156 150)"/><ellipse cx="166" cy="145" rx="6" ry="3" transform="rotate(-40 166 145)"/><ellipse cx="176" cy="138" rx="6" ry="3" transform="rotate(-50 176 138)"/></g>'}
function picShepherd(g){return '<circle cx="70" cy="80" r="26" fill="'+g.d+'" opacity=".6" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M14 236c36-26 70-24 100-6 26-20 56-20 72-4v92H14z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M146 70c14 0 22 12 14 24" fill="none" stroke="'+g.e+'" stroke-width="9" stroke-linecap="round"/>'
 +'<path d="M153 92l-22 190" stroke="'+g.e+'" stroke-width="8" stroke-linecap="round"/>'
 +'<g stroke="'+LEAD+'" stroke-width="3" stroke-linejoin="round">'
 +'<path d="M44 214c-12 0-18-10-12-18-4-10 6-18 14-14 4-10 18-10 22 0 8-4 18 4 14 14 6 8 0 18-12 18z" fill="'+g.d+'"/>'
 +'<ellipse cx="86" cy="206" rx="10" ry="8" fill="#3a2a22"/>'
 +'<rect x="48" y="228" width="6" height="18" fill="#3a2a22"/><rect x="70" y="228" width="6" height="18" fill="#3a2a22"/></g>'
 +'<circle cx="90" cy="204" r="2" fill="#fff"/>'
 +'<circle cx="120" cy="56" r="3.5" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/><circle cx="160" cy="130" r="3" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/>'}
function picLight(g){const rays=[];for(let i=0;i<16;i++){const a=i*22.5*Math.PI/180;rays.push('<path d="M100 122L'+P(100,122,190,a-0.07)+'L'+P(100,122,190,a+0.07)+'Z" fill="'+g.c+'" opacity=".5"/>')}
 return rays.join('')
 +'<circle cx="100" cy="122" r="54" fill="'+g.d+'" opacity=".65" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<rect x="70" y="124" width="60" height="124" rx="6" fill="#fbf1d0" stroke="'+LEAD+'" stroke-width="3.5"/>'
 +'<path d="M70 226h60" stroke="'+LEAD+'" stroke-width="2.5"/>'
 +'<path d="M100 62c14 20 18 30 18 40a18 18 0 01-36 0c0-10 4-20 18-40z" fill="'+g.e+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M100 78c7 11 9 16 9 22a9 9 0 01-18 0c0-6 2-11 9-22z" fill="#fff7c2"/>'
 +'<path d="M100 102v22" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M50 248h100v22H50z" fill="'+g.a+'" stroke="'+LEAD+'" stroke-width="3"/>'}
function picLamb(g){return '<circle cx="100" cy="150" r="78" fill="'+g.d+'" opacity=".3" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M14 252c40-18 80-18 110 0 24-14 46-14 62-4v66H14z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<g stroke="'+LEAD+'" stroke-width="3" stroke-linejoin="round">'
 +'<path d="M44 200c-12-2-16-14-8-20-2-12 10-18 18-12 6-10 20-10 26 0 8-6 20 0 18 12 8 6 4 18-8 20 2 10-6 16-14 14H56c-8 2-16-4-12-14z" fill="#fbf7ea"/>'
 +'<ellipse cx="98" cy="194" rx="12" ry="10" fill="#fbf7ea"/>'
 +'<path d="M106 188c6-4 10 0 8 6" fill="#fbf7ea"/>'
 +'<rect x="50" y="212" width="6" height="24" fill="#fbf7ea"/><rect x="78" y="212" width="6" height="24" fill="#fbf7ea"/></g>'
 +'<circle cx="102" cy="192" r="2.2" fill="'+LEAD+'"/>'
 +'<path d="M128 146v90" stroke="#c9a24a" stroke-width="5"/>'
 +'<path d="M130 148h46l-10 15 10 15h-46z" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="3" stroke-linejoin="round"/>'
 +'<path d="M152 155v16M144 163h16" stroke="'+g.e+'" stroke-width="4" stroke-linecap="round"/>'}
function picRedeemer(g){const rays=[];for(let i=0;i<9;i++){const a=(198+i*18)*Math.PI/180;rays.push('<path d="M100 240L'+P(100,240,240,a-0.06)+'L'+P(100,240,240,a+0.06)+'Z" fill="'+g.d+'" opacity=".45"/>')}
 return rays.join('')
 +'<circle cx="100" cy="240" r="60" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="3.5"/>'
 +'<circle cx="100" cy="240" r="42" fill="'+g.d+'" opacity=".8"/>'
 +'<path d="M14 240h172v78H14z" fill="'+g.a+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M14 266c30-10 60 8 90 0s60-8 82 2v50H14z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M40 110l8-8 8 8-8 8zM146 96l7-7 7 7-7 7zM100 70l6-6 6 6-6 6z" fill="'+g.d+'" stroke="'+LEAD+'" stroke-width="2"/>'}
function picBread(g){const wheat=(x,flip)=>{let s='<path d="M'+x+' 256V140" stroke="'+g.d+'" stroke-width="4"/>';for(let i=0;i<5;i++){const y=150+i*18;s+='<ellipse cx="'+(x-9*flip)+'" cy="'+y+'" rx="6" ry="11" transform="rotate('+(-30*flip)+' '+(x-9*flip)+' '+y+')" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="2"/><ellipse cx="'+(x+9*flip)+'" cy="'+(y+8)+'" rx="6" ry="11" transform="rotate('+(30*flip)+' '+(x+9*flip)+' '+(y+8)+')" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="2"/>'}s+='<ellipse cx="'+x+'" cy="134" rx="6" ry="12" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="2"/>';return s};
 return wheat(44,1)+wheat(156,-1)
 +'<path d="M52 214c0-44 96-44 96 0v34a8 8 0 01-8 8H60a8 8 0 01-8-8z" fill="'+g.b+'" stroke="'+LEAD+'" stroke-width="3.5" stroke-linejoin="round"/>'
 +'<path d="M62 210c4-26 72-26 76 0" fill="none" stroke="'+g.d+'" stroke-width="5" opacity=".8"/>'
 +'<path d="M78 196l10 16M100 190v20M122 196l-10 16" stroke="'+g.e+'" stroke-width="4" stroke-linecap="round"/>'
 +'<path d="M40 256h120v40H40z" fill="'+g.a+'" stroke="'+LEAD+'" stroke-width="3"/>'}
const PICS={wonderful:picWonderful,counsellor:picCounsellor,peace:picPeace,shepherd:picShepherd,light:picLight,lamb:picLamb,redeemer:picRedeemer,bread:picBread};

let sgN=0;
/* one lantern window. opts: {dim:bool} */
function glassSVG(key,opts={}){
 const g=GLASS[key],n=++sgN,r=sgRand(key.length*17+n),id='sg'+n;
 let tex='';for(let i=0;i<26;i++){tex+='<circle cx="'+(20+r()*160).toFixed(1)+'" cy="'+(30+r()*280).toFixed(1)+'" r="'+(1+r()*2.4).toFixed(1)+'" fill="#fff" opacity="'+(.05+r()*.12).toFixed(2)+'"/>'}
 return '<svg class="glass" viewBox="0 0 200 330" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
 +'<defs><clipPath id="'+id+'c"><path d="'+ARCH+'"/></clipPath>'
 +'<linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+g.bg[0]+'"/><stop offset="1" stop-color="'+g.bg[1]+'"/></linearGradient>'
 +'<linearGradient id="'+id+'s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<radialGradient id="'+id+'r" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fff6c8" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>'
 +'<path d="M6 326V124C6 66 52 36 100 2C148 36 194 66 194 124V326Z" fill="#2a1d12" stroke="#0d0906" stroke-width="3"/>'
 +'<path d="M8 324V124C8 68 53 39 100 6C147 39 192 68 192 124V324" fill="none" stroke="#e8b84a" stroke-width="3" opacity=".9"/>'
 +'<g clip-path="url(#'+id+'c)"><rect width="200" height="330" fill="url(#'+id+'g)"/>'
 +'<path d="M100 12C70 40 40 70 30 124M100 12c30 28 60 58 70 112" fill="none" stroke="'+LEAD+'" stroke-width="3"/>'
 +'<path d="M14 124h172" stroke="'+LEAD+'" stroke-width="3"/>'
 +PICS[key](g)+tex
 +'<rect width="200" height="330" fill="url(#'+id+'r)"/><rect width="200" height="330" fill="url(#'+id+'s)"/>'
 +'<rect class="glass-dim" width="200" height="330" fill="#05060c" opacity="'+(opts.dim?.56:0)+'"/></g>'
 +'<path d="'+ARCH+'" fill="none" stroke="'+LEAD+'" stroke-width="7" stroke-linejoin="round"/></svg>'}

function starSVG(cls=''){return '<svg viewBox="0 0 24 24" class="star-svg '+cls+'"><path d="M12 1.8l3 6.4 7 .9-5.1 4.8 1.3 6.9L12 17.4l-6.2 3.4 1.3-6.9L2 9.1l7-.9z" fill="currentColor" stroke="#7a5310" stroke-width=".8" stroke-linejoin="round"/></svg>'}

/* home hero: a rose window of eight petals, one colour family per title */
function roseSVG(){const keys=Object.keys(GLASS),n=++sgN,id='rs'+n;let petals='';
 for(let i=0;i<8;i++){const a0=(i*45-90-22.5)*Math.PI/180,a1=(i*45-90+22.5)*Math.PI/180,g=GLASS[keys[i]];
  petals+='<path d="M'+P(300,300,72,a0)+'L'+P(300,300,246,a0)+'A246 246 0 0 1 '+P(300,300,246,a1)+'L'+P(300,300,72,a1)+'A72 72 0 0 0 '+P(300,300,72,a0)+'Z" fill="'+g.a+'" stroke="'+LEAD+'" stroke-width="6"/>';
  const am=(a0+a1)/2;petals+='<circle cx="'+(300+Math.cos(am)*162).toFixed(1)+'" cy="'+(300+Math.sin(am)*162).toFixed(1)+'" r="44" fill="'+g.c+'" stroke="'+LEAD+'" stroke-width="5"/>';
  petals+='<circle cx="'+(300+Math.cos(am)*162).toFixed(1)+'" cy="'+(300+Math.sin(am)*162).toFixed(1)+'" r="22" fill="'+g.d+'" opacity=".8"/>';
  petals+='<path d="M'+P(300,300,252,a0)+'L'+P(300,300,282,a0)+'A282 282 0 0 1 '+P(300,300,282,a1)+'L'+P(300,300,252,a1)+'Z" fill="'+(i%2?g.b:g.e)+'" stroke="'+LEAD+'" stroke-width="5"/>';
 }
 return '<svg viewBox="0 0 600 600" class="rose" aria-hidden="true"><defs><radialGradient id="'+id+'h"><stop offset="0" stop-color="#fff3b0" stop-opacity=".5"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>'
 +'<circle cx="300" cy="300" r="298" fill="#2a1d12" stroke="#0d0906" stroke-width="4"/>'
 +'<circle cx="300" cy="300" r="292" fill="#1a2350"/>'+petals
 +'<circle cx="300" cy="300" r="72" fill="#f6d36b" stroke="'+LEAD+'" stroke-width="6"/>'
 +'<path d="M300 262l10 24 26 2-20 17 6 26-22-14-22 14 6-26-20-17 26-2z" fill="#fff6c8" stroke="'+LEAD+'" stroke-width="3" stroke-linejoin="round"/>'
 +'<circle cx="300" cy="300" r="292" fill="url(#'+id+'h)"/>'
 +'<circle cx="300" cy="300" r="290" fill="none" stroke="#e8b84a" stroke-width="4"/></svg>'}
window.ART={glassSVG,starSVG,roseSVG,GLASS};
