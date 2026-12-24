'use strict';
/* Christmas sounds, all synthesized */
function bell({t=0,f=880,dur=1.6,vol=.18}={}){const c=ac();if(!c)return;const T=c.currentTime+t;
  // simple FM bell
  const car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain(),g=c.createGain();car.frequency.value=f;mod.frequency.value=f*3.5;mg.gain.setValueAtTime(f*1.6,T);mg.gain.exponentialRampToValueAtTime(1,T+dur);
  mod.connect(mg);mg.connect(car.frequency);car.connect(g);g.connect(MASTER);env(g,T,.004,vol,dur);car.start(T);mod.start(T);car.stop(T+dur+.1);mod.stop(T+dur+.1)}
function mbox({t=0,f=880,dur=1.1,vol=.16}={}){tone({t,f,dur,type:'sine',vol,a:.003});tone({t,f:f*2,dur:dur*.45,type:'sine',vol:vol*.35,a:.002});tone({t,f:f*3.01,dur:dur*.2,type:'sine',vol:vol*.12,a:.002})}
const N=n=>440*Math.pow(2,(n-69)/12);
const NOTE=s=>{const m=s.match(/^([A-G])(b|#)?(\d)$/);const b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return N(12*(+m[3]+1)+b)};
const SONGS={
 tannenbaum:{bpm:100,notes:'C4:1 F4:.75 F4:.25 F4:1.5 G4:.5 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4:1 E4:1 G4:1 F4:2 C5:.5 C5:.5 A4:.5 D5:1.5 C5:.5 C5:.5 Bb4:.5 Bb4:1.5 Bb4:.5 Bb4:.5 G4:.5 C5:1.5 Bb4:.5 Bb4:.5 A4:.5 A4:1.5 C4:1 F4:.75 F4:.25 F4:1.5 G4:.5 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4:1 E4:1 G4:1 F4:2',bass:'F3 F3 C3 F3 F3 C3 F3 Bb2 F3 C3 F3'},
 silent:{bpm:150,notes:'G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6'}};
let songTimer=null,songOn=null;
function stopSong(){if(songTimer){clearTimeout(songTimer);songTimer=null}songOn=null;$$('.playing').forEach(b=>b.classList.remove('playing'))}
function playSong(id,btn,onEnd){if(songOn===id){stopSong();return}stopSong();const c=ac();if(!c)return;const S=SONGS[id];const beat=60/S.bpm;let t=0;
  const ev=S.notes.split(' ').map(x=>{const [n,d]=x.split(':');const o={n,t,d:+d};t+=+d*beat;return o});
  ev.forEach(e=>{mbox({t:e.t+.05,f:NOTE(e.n),dur:Math.max(.6,e.d*beat*1.5),vol:.15});if(Math.random()<0)return});
  // soft low notes on each bar
  const bar=id==='silent'?3:3;for(let b=0;b*bar*beat<t;b++){const n=id==='silent'?['C3','C3','C3','C3','G2','G2','C3','C3','F3','F3','C3','C3','F3','F3','C3','C3','G2','G2','C3','C3','C3','G2','C3'][b]||'C3':['C3','F3','F3','C3','F3','F3','C3','F3','Bb2','F3','C3','F3','F3','F3','C3','F3','C3','F3'][b]||'F3';mbox({t:b*bar*beat+.05,f:NOTE(n),dur:1.4,vol:.07})}
  songOn=id;if(btn)btn.classList.add('playing');songTimer=setTimeout(()=>{stopSong();if(onEnd)onEnd()},(t+1.2)*1000)}
Object.assign(SFX,{
 twinkle(){for(let i=0;i<6;i++)tone({t:i*.05,f:rnd(1800,3600),dur:.25,vol:.05})},
 clink(){const f=rnd(1900,2600);tone({f,dur:.4,vol:.12,a:.002});tone({f:f*2.7,dur:.25,vol:.05,a:.002});tone({t:.09,f:f*1.12,dur:.3,vol:.06,a:.002})},
 place(){tone({f:220,f2:440,dur:.09,type:'triangle',vol:.16});noise({dur:.06,type:'bandpass',f:2400,q:2,vol:.12})},
 jingle(n=8){for(let i=0;i<n;i++){const t=i*.09+rnd(0,.03);noise({t,dur:.12,type:'bandpass',f:rnd(5000,8000),q:8,vol:.35,a:.002});tone({t,f:rnd(3200,4200),dur:.12,vol:.03,a:.002})}},
 bells(){[0,1,2,3].forEach(i=>bell({t:i*.32,f:[784,659,523,392][i],dur:2,vol:.13}))},
 star(){bell({f:1568,dur:2.4,vol:.12});bell({t:.12,f:2093,dur:2.2,vol:.08});SFX.twinkle()},
 match(){noise({dur:.18,type:'highpass',f:2500,vol:.4,a:.005});noise({t:.12,dur:.5,type:'bandpass',f:700,q:.8,vol:.18,a:.05})},
 candle(){noise({dur:.25,type:'bandpass',f:900,q:1,vol:.12,a:.02});tone({f:1300,dur:.3,vol:.04})},
 choir(dur=2.6,root=523){const c=ac();if(!c)return;const T=c.currentTime;[1,1.26,1.5,2].forEach((m,i)=>{[-4,4].forEach(dt=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=root*m;o.detune.value=dt;const v=c.createOscillator(),vg=c.createGain();v.frequency.value=5;vg.gain.value=4;v.connect(vg);vg.connect(o.detune);
   const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=1.2;const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.028,T+.6);g.gain.setValueAtTime(.028,T+dur-.7);g.gain.exponentialRampToValueAtTime(.0001,T+dur);o.connect(f);f.connect(g);g.connect(MASTER);o.start(T);v.start(T);o.stop(T+dur+.05);v.stop(T+dur+.05)})})},
 unwrap(){for(let i=0;i<10;i++)noise({t:i*.05+rnd(0,.03),dur:.07,type:'highpass',f:rnd(2500,6000),vol:.25,a:.003})},
 poof(){noise({dur:.5,f:2500,f2:300,vol:.4,a:.01})},
 rustle(){for(let i=0;i<6;i++)noise({t:i*.08+rnd(0,.05),dur:.12,type:'bandpass',f:rnd(2500,4500),q:1.5,vol:.18,a:.01})},
 leaf(){noise({dur:.35,type:'bandpass',f:3000,f2:1500,q:2,vol:.08,a:.05})},
 bird(){const b=rnd(2600,3400);[0,.12,.24].forEach(t=>tone({t,f:b,f2:b*1.35,dur:.08,vol:.06}))},
 whirr(){noise({dur:1,type:'bandpass',f:1600,f2:500,q:3,vol:.1,a:.1});for(let i=0;i<8;i++)tone({t:i*.1,f:600-i*30,dur:.05,vol:.03})},
 sprout(){tone({f:300,f2:900,dur:.35,type:'triangle',vol:.12});tone({t:.1,f:600,f2:1200,dur:.25,vol:.06})},
 grow(){tone({f:rnd(400,500),f2:rnd(700,900),dur:.18,type:'triangle',vol:.08})},
 crunch(){for(let i=0;i<5;i++)noise({t:i*.05,dur:.06,type:'bandpass',f:rnd(1200,2500),q:1,vol:.25,a:.003})},
 chop(){noise({dur:.08,type:'bandpass',f:900,q:2,vol:.4,a:.002});tone({f:160,f2:90,dur:.12,type:'triangle',vol:.2})},
 glow(){[523,659,784,1047,1319].forEach((f,i)=>mbox({t:i*.12,f,dur:1.6,vol:.1}))},
 joy(){SFX.glow();setTimeout(()=>SFX.jingle(10),500)}
});


/* Heirloom picture-book tactile Web Audio enhancements */
Object.assign(SFX, {
  woodClick(){
    tone({f:260,f2:140,dur:.055,type:'triangle',vol:.16});
    noise({dur:.028,type:'bandpass',f:1450,q:2.5,vol:.16,a:.002});
  },
  snowSparkle(){
    [1760,2093,2637,3136].forEach((f,i)=>tone({t:i*.045,f,dur:.32,type:'sine',vol:.042}));
  },
  ornamentBell(){
    const root = [1047,1175,1319,1568][Math.floor(Math.random()*4)];
    tone({f:root,dur:.75,type:'sine',vol:.11});
    tone({f:root*2.0,dur:.42,type:'sine',vol:.045});
    tone({f:root*2.756,dur:.22,type:'sine',vol:.022});
    noise({dur:.018,type:'highpass',f:4200,vol:.09,a:.001});
  },
  harpChord(){
    const notes = [261.6,329.6,392.0,493.9,587.3,659.3,784.0,1046.5,1318.5];
    notes.forEach((f,i)=>{
      tone({t:i*.055,f,dur:1.9-i*.08,type:'triangle',vol:.085});
      tone({t:i*.055,f:f*2,dur:.8,type:'sine',vol:.028});
    });
  },
  tap(){SFX.woodClick()},
  place(){SFX.ornamentBell()},
  poof(){noise({dur:.5,f:2500,f2:300,vol:.4,a:.01});SFX.snowSparkle()},
  joy(){SFX.harpChord();setTimeout(()=>SFX.jingle(10),520)}
});
