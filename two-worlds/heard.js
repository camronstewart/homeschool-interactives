'use strict';
/* Who Heard the Good News? characters from both hemispheres */
const PEOPLE=[
 {k:'mary',n:'Mary & Joseph',w:'Bethlehem',side:'beth',ref:'Luke 2:7',
  story:'Mary and Joseph traveled from Nazareth to Bethlehem, the city of David. There was no room for them in the inn, so Mary laid her newborn baby, Jesus, in a manger. Mary kept all these things and pondered them in her heart.',
  ask:'Mary pondered the good news in her heart. What is something about Jesus that you like to think about?'},
 {k:'shepherd',n:'The Shepherds',w:'Bethlehem',side:'beth',ref:'Luke 2:8\u201320',
  story:'The shepherds were keeping watch over their flocks by night when the angel came. They were afraid, but the angel said, Fear not! Then the heavenly host sang, Glory to God in the highest. The shepherds hurried to Bethlehem, found the baby Jesus, and told everyone the good news. Then they went back, glorifying and praising God.',
  ask:'The shepherds told everyone what they had heard. Who could you tell about Jesus?'},
 {k:'nephi',n:'Nephi, Son of Nephi',w:'Zarahemla',side:'zar',ref:'3 Nephi 1:10\u201314',
  story:'Nephi was sad because of the wickedness of the people. On the day the believers were to be put to death if the sign did not come, he went out, bowed down on the earth, and prayed mightily for his people. Then he heard the voice of the Lord: Lift up your head and be of good cheer! On the morrow come I into the world.',
  ask:'The Lord told Nephi to be of good cheer. When has praying helped you feel better?'},
 {k:'believers',n:'The Believers',w:'Zarahemla',side:'zar',ref:'3 Nephi 1:8, 15\u201322',
  story:'The believers in Zarahemla watched steadfastly for the signs Samuel had promised. When the sun went down and there was no darkness, they knew the Son of God would soon appear. They fell down and worshiped, and there was great joy. Many people who had not believed began to believe too.',
  ask:'The believers watched and waited with faith. How can you get ready for Jesus this Christmas?'},
 {k:'samuel',n:'Samuel the Lamanite',w:'Zarahemla, five years before',side:'zar',ref:'Helaman 14:2\u20136',
  story:'Five years before that night, Samuel the Lamanite climbed up on the city wall. He bravely told the people that in five years the Son of God would come, and he told them the signs to watch for: no darkness at night, a new star, and great lights in heaven. The believers remembered Samuel\u2019s words.',
  ask:'Samuel was brave and told the truth. When can you be brave and do what is right?'}];
const HD={seen:new Set(),i:0};
$('#hdGrid').innerHTML=PEOPLE.map((p,i)=>`<button class="hd-card ${p.side}" data-i="${i}"><span class="hd-pic">${ART.portrait(p.k)}</span><span class="hd-where">${p.w}</span><b>${p.n}</b><span class="tick"><svg><use href="#i-check"/></svg></span></button>`).join('');
function heardCount(){$('#tbExtra').innerHTML=CUR==='heard'?`<div class="count"><svg><use href="#i-people"/></svg>${HD.seen.size} / ${PEOPLE.length}</div>`:''}
function heardShow(i){HD.i=(i+PEOPLE.length)%PEOPLE.length;const p=PEOPLE[HD.i];HD.seen.add(HD.i);
 $$('#hdGrid .hd-card').forEach((c,k)=>c.classList.toggle('seen',HD.seen.has(k)));heardCount();
 const say=p.n+'. '+p.story+' '+p.ask;
 openModal(`<button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button>
  <div class="hd-modal ${p.side}"><div class="hd-big">${ART.portrait(p.k)}<span class="hd-where">${p.w}</span></div>
  <div class="hd-text"><div class="hd-head"><button class="mini-speak" id="hdSay" aria-label="Read aloud"><svg><use href="#i-speak"/></svg></button><div><h2>${p.n}</h2><small>${p.ref}</small></div></div>
   <p>${p.story}</p><div class="hd-ask"><b>Think about it:</b> ${p.ask}</div>
   <div class="hd-nav"><button class="hd-arrow" id="hdPrev" aria-label="Back"><svg><use href="#i-left"/></svg></button><button class="hd-arrow" id="hdNext" aria-label="Next"><svg><use href="#i-right"/></svg></button></div></div></div>`,'wide hd');
 onTap($('#hdSay'),()=>speak(say,$('#hdSay')));
 onTap($('#hdPrev'),()=>{SFX.tap();heardShow(HD.i-1)});
 onTap($('#hdNext'),()=>{SFX.tap();heardShow(HD.i+1)});
 SFX.chime();setTimeout(()=>{if($('#hdSay'))speak(say,$('#hdSay'))},300);
 if(HD.seen.size===PEOPLE.length&&!HD.allSaid){HD.allSaid=true}
}
$$('#hdGrid .hd-card').forEach(c=>onTap(c,()=>heardShow(+c.dataset.i)));
registerView('heard',{t:'Who Heard the Good News?',ico:'i-people',help:'People in Bethlehem and people in Zarahemla heard the good news that Jesus was born. Tap a person to meet them and hear their story. Then talk together about the question.',enter(){heardCount()}});
