'use strict';
/* extra sounds for the man-of-war (all synthesized) */
function osc({t=0,f=440,f2=null,dur=.3,type='sine',vol=.2,a=.01,filt=null,q=1,vib=0}={}){const c=ac();if(!c)return;const T=c.currentTime+t;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+dur);
  let n=o;if(vib){const l=c.createOscillator();l.frequency.value=5.5;const lg=c.createGain();lg.gain.setValueAtTime(0,T);lg.gain.linearRampToValueAtTime(f*vib,T+.15);l.connect(lg);lg.connect(o.frequency);l.start(T);l.stop(T+dur+.1)}
  const g=c.createGain();env(g,T,a,vol,dur);if(filt){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filt;fl.Q.value=q;o.connect(fl);fl.connect(g)}else o.connect(g);g.connect(MASTER);o.start(T);o.stop(T+a+dur+.05)}
Object.assign(SFX,{
 boom(){tone({f:75,f2:24,dur:1.4,vol:.8,a:.004});noise({dur:.18,type:'highpass',f:1800,vol:.5,a:.002});noise({dur:1.6,f:1400,f2:90,vol:.85,a:.003});noise({t:.35,dur:1.8,f:300,f2:60,vol:.35,a:.2});tone({t:.5,f:50,f2:30,dur:1.5,vol:.25,a:.2})},
 farBoom(){tone({f:55,f2:28,dur:1,vol:.3,a:.02});noise({dur:1.2,f:400,f2:80,vol:.3,a:.02})},
 swish(){noise({dur:.35,type:'bandpass',f:700,f2:2200,q:1.4,vol:.35,a:.08});noise({t:.4,dur:.35,type:'bandpass',f:2200,f2:700,q:1.4,vol:.3,a:.08})},
 thud(){tone({f:140,f2:55,dur:.25,vol:.55,a:.003});noise({dur:.12,f:600,vol:.35,a:.002})},
 ram(){[0,.45].forEach(t=>{tone({t,f:110,f2:60,dur:.18,vol:.45,a:.003});noise({t,dur:.1,type:'bandpass',f:500,q:2,vol:.35,a:.002})})},
 rumble(d=1){const c=ac();if(!c)return;const T=c.currentTime;const s=c.createBufferSource();s.buffer=noiseBuf();s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=220;const g=c.createGain();g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.7,T+.1);g.gain.setValueAtTime(.7,T+d-.15);g.gain.exponentialRampToValueAtTime(.0001,T+d);const l=c.createOscillator();l.frequency.value=9;const lg=c.createGain();lg.gain.value=.3;l.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(MASTER);s.start(T);l.start(T);s.stop(T+d+.05);l.stop(T+d+.05)},
 haul(){noise({dur:.28,type:'bandpass',f:380,f2:520,q:5,vol:.35,a:.03});SFX.creak()},
 lid(){SFX.creak();tone({t:.5,f:200,f2:120,dur:.15,type:'triangle',vol:.15})},
 bellStrike(t=0){[[1,.32,2.6],[2.0,.12,1.6],[2.42,.14,1.9],[3.0,.06,1.1],[4.17,.05,.8],[5.4,.03,.5]].forEach(([m,v,d])=>tone({t,f:540*m,dur:d,vol:v,a:.002}));noise({t,dur:.03,type:'highpass',f:3000,vol:.15,a:.001})},
 bells(n){let t=0;for(let i=0;i<n;i++){SFX.bellStrike(t);t+=(i%2===0&&i<n-1)?.38:.9}return t},
 pipe(){const c=ac();if(!c)return;[[0,.5,2000,2600],[.5,.25,2600,2600],[.75,.7,2600,1900]].forEach(([t,d,a,b])=>osc({t,f:a,f2:b,dur:d,type:'sine',vol:.12,a:.02,vib:.02}))},
 snore(){noise({dur:.9,type:'bandpass',f:200,f2:320,q:4,vol:.35,a:.4});noise({t:1.2,dur:.6,type:'bandpass',f:900,f2:600,q:3,vol:.1,a:.2})},
 crunch(){for(let i=0;i<6;i++)noise({t:i*.035+Math.random()*.02,dur:.04,type:'bandpass',f:rnd(1500,3500),q:2,vol:.4,a:.002})},
 knock(){[0,.18,.36].forEach(t=>{noise({t,dur:.05,type:'bandpass',f:900,q:3,vol:.5,a:.002});tone({t,f:300,f2:200,dur:.06,type:'triangle',vol:.2})})},
 scrub(){noise({dur:.16,type:'bandpass',f:rnd(1600,2600),q:1.5,vol:.18,a:.03})},
 slurp(){tone({f:300,f2:900,dur:.35,type:'triangle',vol:.1});noise({dur:.35,type:'bandpass',f:1200,f2:2500,q:3,vol:.15,a:.05})},
 squeeze(){tone({f:900,f2:1500,dur:.18,vol:.1});noise({t:.1,dur:.2,type:'highpass',f:3000,vol:.12,a:.01})},
 boing(){tone({f:300,f2:900,dur:.25,type:'triangle',vol:.22})},
 step(){noise({dur:.06,type:'bandpass',f:420,q:2,vol:.35,a:.003})},
 drumroll(d=1.2){for(let i=0;i<d*22;i++)noise({t:i/22,dur:.05,type:'bandpass',f:1600,q:1,vol:.12+.18*(i/(d*22)),a:.002});tone({t:d,f:120,f2:60,dur:.3,vol:.4,a:.003});noise({t:d,dur:.25,type:'bandpass',f:1600,q:1,vol:.5,a:.002})},
 drum(){tone({f:150,f2:70,dur:.2,vol:.4,a:.003});noise({dur:.1,type:'bandpass',f:1600,q:1,vol:.25,a:.002})},
 flutter(){for(let i=0;i<8;i++)noise({t:i*.06,dur:.04,type:'bandpass',f:rnd(700,1200),q:1.5,vol:.15,a:.003})},
 huzzah(){[392,523,659,784].forEach((f,i)=>osc({t:i*.09,f,dur:.4,type:'sawtooth',vol:.06,filt:1800}));setTimeout(()=>SFX.cheer(),300)},
 glassFlip(){tone({f:900,f2:1300,dur:.12,type:'triangle',vol:.12});noise({t:.1,dur:.6,type:'highpass',f:4000,vol:.06,a:.2})},
 splashBig(){SFX.splash(1.4);tone({t:.05,f:200,f2:70,dur:.4,vol:.3})},
 hornpipe(){ // a jolly sailor's hornpipe tune on a fiddle
  const N={G4:392,A4:440,B4:494,C5:523,Cs5:554,D5:587,E5:659,Fs5:740,G5:784,A5:880,Fs4:370,D4:294,E4:330};
  const tune='D5 Cs5 D5 A4 Fs4 A4 D4 Fs4 A4 D5 Fs5 E5 D5 Cs5 B4 A4 G4 B4 D5 G5 Fs5 E5 D5 Cs5 D5 E5 Fs5 G5 A5 - Fs5 D5 B4 G5 E5 Cs5 A4 Fs5 D5 B4 G4 E5 Cs5 A4 Fs4 D5 - -'.split(' ');
  const e=.19;tune.forEach((n,i)=>{if(N[n])osc({t:i*e,f:N[n],dur:e*1.05,type:'sawtooth',vol:.085,filt:2600,q:2,a:.02,vib:.006})});
  for(let i=0;i<tune.length/2;i++)noise({t:i*e*2,dur:.05,type:'bandpass',f:i%2?1800:200,q:1,vol:.18,a:.002});
  return tune.length*e}
});
