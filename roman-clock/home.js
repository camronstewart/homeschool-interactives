'use strict';
/* ===== home screen ===== */
const homeClock=new Clock($('#homeClock'),{live:true,sec:true,hands:true,h:12,m:0});
onTap($('#homeClock'),()=>{const d=new Date(),h=d.getHours()%12||12,m=d.getMinutes();SFX.ding(784);speak('It is '+timeWords(h,m)+(d.getHours()<12?' in the morning':d.getHours()<17?' in the afternoon':' in the evening')+'. That is '+h+' '+(m<10&&m>0?'oh '+m:m===0?"o'clock":m)+'.',null,{rate:.95})});
/* tile art, drawn in code */
(function(){
  $('#ta-count').innerHTML='<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice"><rect width="200" height="160" fill="#e9d2a8"/><g transform="translate(20 -2) scale(.6)">'+handSVG([true,true,true,false,false],{idp:'ta1'}).replace(/<svg[^>]*>|<\/svg>/g,'')+'</g><g transform="translate(112 -2) scale(.6)">'+handSVG([true,true,true,true,true],{idp:'ta2',left:true}).replace(/<svg[^>]*>|<\/svg>/g,'')+'</g><text x="100" y="153" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="24" fill="#3a2412">VIII</text></svg>';
  const stone=(x,t)=>'<g transform="translate('+x+' 20)"><rect width="54" height="62" rx="9" fill="#e8e0cc" stroke="#8f8468" stroke-width="2.5"/><text x="27" y="43" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="36" fill="#3a2f22">'+t+'</text></g>';
  $('#ta-build').innerHTML='<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice"><rect width="200" height="160" fill="#5c3a24"/><rect x="0" y="92" width="200" height="68" fill="#3a2414"/>'+stone(8,'X')+stone(73,'V')+stone(138,'I')+'<text x="100" y="132" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="20" fill="#f3d78f">X + V + I = XVI</text></svg>';
  const tmp=document.createElement('div');tmp.style.cssText='position:absolute;left:-9999px;width:300px;height:300px';document.body.appendChild(tmp);
  const c=new Clock(tmp,{h:10,m:10});const s=tmp.innerHTML;tmp.remove();
  $('#ta-set').innerHTML='<div class="ta-clock" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,#6a4329,#2a1b10);display:grid;place-items:center"><div style="width:86%;aspect-ratio:1;max-height:92%">'+s+'</div></div>';
  const ic=(id,x,y,col)=>'<g transform="translate('+x+' '+y+')"><circle r="27" fill="'+col+'" stroke="#b8892e" stroke-width="3"/><g transform="scale(.9)">'+DAYICON[id]+'</g></g>';
  $('#ta-myday').innerHTML='<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b66b"/><stop offset=".6" stop-color="#8fd0ee"/></linearGradient></defs><rect width="200" height="160" fill="url(#tg)"/><circle cx="100" cy="150" r="82" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'+ic('breakfast',36,96,'#f7e1b5')+ic('school',100,52,'#cfe4f5')+ic('dinner',164,96,'#f1dcc0')+'<text x="100" y="150" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="19" fill="#3a2412">VIII \u00b7 X \u00b7 VI</text></svg>';
})();
const ht=document.createElement('button');ht.className='home-tick';ht.id='homeTick';ht.setAttribute('aria-label','Turn soft ticking on');ht.innerHTML='<svg><use href="#i-tick"/></svg><span>Soft ticking</span>';$('.home-inner').appendChild(ht);
onTap(ht,()=>toggleTick());
