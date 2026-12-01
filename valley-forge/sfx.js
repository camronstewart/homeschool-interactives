'use strict';
Object.assign(SFX,{
 chop(){noise({dur:.08,type:'bandpass',f:900,q:2,vol:.4,a:.002});tone({f:160,f2:90,dur:.12,type:'triangle',vol:.2});noise({t:.04,dur:.1,type:'highpass',f:2000,vol:.2,a:.002})},
 crunch(){for(let i=0;i<5;i++)noise({t:i*.05,dur:.06,type:'bandpass',f:rnd(1200,2500),q:1,vol:.25,a:.003})},
 fire(){for(let i=0;i<8;i++)noise({t:i*.12,dur:.22,type:'bandpass',f:rnd(400,900),q:1.2,vol:.1,a:.04})},
 crackle(){noise({dur:.18,type:'highpass',f:2500,vol:.22,a:.003});noise({t:.05,dur:.3,type:'bandpass',f:700,q:.8,vol:.1,a:.05})},
 mud(){noise({dur:.2,type:'lowpass',f:500,vol:.35,a:.01});tone({f:90,f2:60,dur:.15,type:'triangle',vol:.12})},
 stitch(){noise({dur:.06,type:'bandpass',f:2400,q:4,vol:.25,a:.002});tone({f:rnd(900,1400),dur:.08,vol:.05,a:.002})},
 pour(){noise({dur:.5,type:'bandpass',f:1800,f2:700,q:1,vol:.2,a:.05});for(let i=0;i<5;i++)tone({t:.05+i*.08,f:rnd(400,700),f2:rnd(200,400),dur:.08,vol:.04})},
 stir(){for(let i=0;i<6;i++)noise({t:i*.1,dur:.1,type:'bandpass',f:rnd(500,900),q:2,vol:.12,a:.01})},
 sizzle(){noise({dur:.6,type:'bandpass',f:4000,f2:1800,q:1,vol:.16,a:.05})},
 fife(){[0,.22,.44].forEach((t,i)=>tone({t,f:[784,880,1047][i],dur:.28,type:'triangle',vol:.1}))},
 drum(){noise({dur:.12,type:'lowpass',f:200,vol:.45,a:.002});tone({f:90,f2:50,dur:.18,type:'sine',vol:.25,a:.002})},
 march(){for(let i=0;i<4;i++){noise({t:i*.28,dur:.08,type:'bandpass',f:400,q:2,vol:.3,a:.002});tone({t:i*.28,f:80,dur:.1,type:'triangle',vol:.1})}},
 splash(){noise({dur:.35,f:2200,f2:400,vol:.3,a:.005});tone({f:400,f2:200,dur:.15,vol:.08})},
 flag(){noise({dur:.4,type:'bandpass',f:800,f2:400,q:1,vol:.15,a:.05});tone({f:392,dur:.4,type:'triangle',vol:.08})},
 cannonSoft(){tone({f:80,f2:35,dur:.7,type:'sine',vol:.35,a:.01});noise({dur:.6,f:600,f2:120,vol:.28,a:.01})},
 rustle(){for(let i=0;i<5;i++)noise({t:i*.07,dur:.1,type:'bandpass',f:rnd(1800,3200),q:1.4,vol:.14,a:.01})},
 place(){tone({f:220,f2:440,dur:.09,type:'triangle',vol:.16});noise({dur:.06,type:'bandpass',f:2400,q:2,vol:.12})},
 thaw(){tone({f:300,f2:700,dur:.5,type:'sine',vol:.1});noise({dur:.6,type:'bandpass',f:1200,f2:600,q:1,vol:.08,a:.1})},
 bird(){const b=rnd(2600,3400);[0,.12,.24].forEach(t=>tone({t,f:b,f2:b*1.35,dur:.08,vol:.06}))}
});
