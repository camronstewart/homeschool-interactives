'use strict';
/* Fife, drum and storm sounds, all synthesized in the browser */
const N=n=>440*Math.pow(2,(n-69)/12);
const NOTE=s=>{const m=s.match(/^([A-G])(b|#)?(\d)$/);const b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return N(12*(+m[3]+1)+b)};
function fife({t=0,f=880,dur=.3,vol=.09}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type='triangle';o.frequency.value=f;
  const v=c.createOscillator(),vg=c.createGain();v.frequency.value=5.5;vg.gain.value=f*.006;v.connect(vg);vg.connect(o.frequency);
  const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(vol,T+.025);g.gain.setValueAtTime(vol,T+Math.max(.03,dur-.06));g.gain.exponentialRampToValueAtTime(.0001,T+dur);
  o.connect(g);g.connect(MASTER);o.start(T);v.start(T);o.stop(T+dur+.05);v.stop(T+dur+.05);noise({t,dur:Math.min(dur,.12),type:'highpass',f:5000,vol:vol*.25,a:.01})}
function snare({t=0,vol=.22,roll=false}={}){if(roll){for(let i=0;i<6;i++)noise({t:t+i*.035,dur:.04,type:'bandpass',f:2600,q:.9,vol:vol*.55,a:.002});return}
  noise({t,dur:.11,type:'bandpass',f:2400,q:.8,vol,a:.002});tone({t,f:190,f2:120,dur:.07,type:'triangle',vol:vol*.5})}
function bass({t=0,vol=.35}={}){tone({t,f:70,f2:42,dur:.3,vol,a:.004});noise({t,dur:.08,f:300,vol:vol*.4,a:.002})}
const SONGS={
 yankee:{bpm:150,notes:'C5:1 C5:1 D5:1 E5:1 C5:1 E5:1 D5:1 G4:1 C5:1 C5:1 D5:1 E5:1 C5:2 B4:2 C5:1 C5:1 D5:1 E5:1 F5:1 E5:1 D5:1 C5:1 B4:1 G4:1 A4:1 B4:1 C5:2 C5:2 A4:1.5 B4:.5 A4:1 G4:1 A4:1 B4:1 C5:2 G4:1.5 A4:.5 G4:1 F4:1 E4:2 G4:2 A4:1.5 B4:.5 A4:1 G4:1 A4:1 B4:1 C5:1 A4:1 G4:1 C5:1 B4:1 D5:1 C5:2 C5:2'}};
let songTimer=null,songOn=null,songTO=[];
function stopSong(){if(songTimer){clearTimeout(songTimer);songTimer=null}songTO.forEach(clearTimeout);songTO=[];songOn=null;$$('.playing').forEach(b=>b.classList.remove('playing'))}
function playSong(id,btn,onEnd){if(songOn===id){stopSong();return}stopSong();const c=ac();if(!c)return;const S=SONGS[id];const beat=60/S.bpm;let t=0;
  const ev=S.notes.split(' ').map(x=>{const [n,d]=x.split(':');const o={n,t,d:+d};t+=+d*beat;return o});
  ev.forEach(e=>fife({t:e.t+.05,f:NOTE(e.n),dur:e.d*beat*.92,vol:.085}));
  for(let b=0;b*beat<t;b++){const T=b*beat+.05;if(b%2===0)bass({t:T,vol:.25});else snare({t:T});if(b%4===3)snare({t:T+beat*.5,roll:true,vol:.16})}
  songOn=id;if(btn)btn.classList.add('playing');songTimer=setTimeout(()=>{stopSong();if(onEnd)onEnd()},(t+.8)*1000)}
Object.assign(SFX,{
 drumroll(n=1.4){for(let i=0;i<n*28;i++)noise({t:i*.036,dur:.04,type:'bandpass',f:2500,q:.9,vol:.12+.12*(i/(n*28)),a:.002});bass({t:n,vol:.4})},
 drum(){snare({});snare({t:.2});bass({t:.4})},
 gust(){noise({dur:2.4,type:'bandpass',f:300,f2:1400,q:1.4,vol:.4,a:.9});noise({t:.5,dur:1.8,type:'bandpass',f:1600,f2:600,q:3,vol:.12,a:.6})},
 sleet(){for(let i=0;i<40;i++)noise({t:i*.035+rnd(0,.03),dur:.025,type:'highpass',f:rnd(4000,7000),vol:.12,a:.002})},
 snowfall(){noise({dur:2,type:'lowpass',f:500,vol:.08,a:.8})},
 crunch(){for(let i=0;i<5;i++)noise({t:i*.05,dur:.06,type:'bandpass',f:rnd(1200,2500),q:1,vol:.25,a:.003})},
 march(n=6){for(let i=0;i<n;i++){noise({t:i*.42,dur:.12,type:'bandpass',f:rnd(900,1400),q:1.2,vol:.25,a:.01});noise({t:i*.42+.05,dur:.08,type:'highpass',f:3000,vol:.08})}},
 neigh(){const c=ac();if(!c)return;const T=c.currentTime;const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(600,T);o.frequency.linearRampToValueAtTime(900,T+.15);for(let i=0;i<8;i++)o.frequency.linearRampToValueAtTime(i%2?820:560,T+.2+i*.08);o.frequency.linearRampToValueAtTime(300,T+1.1);
   const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1200;f.Q.value=2;const g=c.createGain();env(g,T,.05,.16,1.1);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);o.stop(T+1.2)},
 rumble(){tone({f:60,f2:40,dur:1.2,type:'triangle',vol:.3,a:.05});noise({dur:1.2,f:200,vol:.25,a:.1})},
 tick(){tone({f:2000,dur:.03,vol:.1,a:.001})},
 chimes(n=3){for(let i=0;i<n;i++){tone({t:i*.7,f:523,dur:1.4,vol:.16,a:.003});tone({t:i*.7,f:1046*1.5,dur:.7,vol:.04,a:.003})}},
 bump(){tone({f:110,f2:60,dur:.25,type:'triangle',vol:.35,a:.003});SFX.ice()},
 land(){SFX.wood();setTimeout(()=>SFX.wood(),120)},
 lantern(){tone({f:900,f2:1400,dur:.2,vol:.08});noise({dur:.3,type:'bandpass',f:800,q:1,vol:.1,a:.05})},
 page(){noise({dur:.25,type:'bandpass',f:3000,f2:1500,q:1,vol:.15,a:.03})},
 medal(){[784,988,1175,1568].forEach((f,i)=>tone({t:i*.09,f,dur:.6,type:'triangle',vol:.12}));setTimeout(()=>SFX.drum(),300)},
 huzzah(){SFX.cheer();setTimeout(()=>{for(let i=0;i<3;i++)noise({t:i*.5,dur:.35,type:'bandpass',f:700,q:.7,vol:.25,a:.04})},200)}
});
