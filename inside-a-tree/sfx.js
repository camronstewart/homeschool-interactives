'use strict';
/* tree sounds, all synthesized in the browser */
function mbox({t=0,f=880,dur=1.1,vol=.16}={}){tone({t,f,dur,type:'sine',vol,a:.003});tone({t,f:f*2,dur:dur*.45,type:'sine',vol:vol*.35,a:.002});tone({t,f:f*3.01,dur:dur*.2,type:'sine',vol:vol*.12,a:.002})}
const PENTA=[523,587,659,784,880,1047,1175,1319,1568,1760,2093,2349];
Object.assign(SFX,{
 count(n){const f=PENTA[Math.min(PENTA.length-1,Math.max(0,n-1))];mbox({f,dur:.9,vol:.16});tone({t:.02,f:f/2,dur:.3,type:'triangle',vol:.05})},
 drip(){tone({f:rnd(900,1300),f2:rnd(1800,2400),dur:.07,vol:.12});tone({t:.05,f:rnd(500,700),f2:300,dur:.08,vol:.05})},
 rain(dur=2.5){noise({dur,type:'highpass',f:2500,vol:.18,a:.4});noise({dur,type:'bandpass',f:1200,q:.6,vol:.1,a:.5});for(let i=0;i<14;i++)tone({t:rnd(0,dur),f:rnd(1400,2600),f2:rnd(700,1000),dur:.05,vol:.04})},
 slurp(){tone({f:180,f2:520,dur:.35,type:'triangle',vol:.14});for(let i=0;i<4;i++)tone({t:.05+i*.07,f:rnd(300,600),f2:rnd(800,1200),dur:.05,vol:.06})},
 sparkle(){for(let i=0;i<6;i++)tone({t:i*.05,f:rnd(1800,3600),dur:.25,vol:.05})},
 pop(){tone({f:500,f2:1200,dur:.07,vol:.16});noise({dur:.05,type:'highpass',f:3000,vol:.08})},
 sun(){[392,494,587,784].forEach((f,i)=>tone({t:i*.06,f,dur:1.2,type:'sine',vol:.07,a:.2}))},
 air(){noise({dur:1.1,type:'bandpass',f:600,f2:1500,q:.8,vol:.22,a:.35})},
 rustle(){for(let i=0;i<6;i++)noise({t:i*.08+rnd(0,.05),dur:.12,type:'bandpass',f:rnd(2500,4500),q:1.5,vol:.16,a:.01})},
 crunch(){for(let i=0;i<5;i++)noise({t:i*.05,dur:.06,type:'bandpass',f:rnd(1200,2500),q:1,vol:.22,a:.003})},
 bird(){const b=rnd(2600,3400);[0,.12,.24].forEach(t=>tone({t,f:b,f2:b*1.35,dur:.08,vol:.06}))},
 snow(){for(let i=0;i<6;i++)tone({t:i*.12,f:rnd(2400,3600),dur:.5,vol:.025})},
 peel(){noise({dur:.45,type:'bandpass',f:900,f2:2400,q:1.4,vol:.25,a:.03});tone({f:140,f2:90,dur:.2,type:'triangle',vol:.1})},
 grow(){tone({f:rnd(400,500),f2:rnd(700,900),dur:.18,type:'triangle',vol:.08})},
 knock(){noise({dur:.07,type:'bandpass',f:500,q:3,vol:.45,a:.002});tone({f:200,f2:140,dur:.1,type:'triangle',vol:.15})},
 yay(){SFX.chime();setTimeout(()=>{[523,659,784,1047].forEach((f,i)=>tone({t:i*.11,f,dur:.35,type:'triangle',vol:.13}))},300)}
});
