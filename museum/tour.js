// Visiting: the entrance, the walk from piece to piece with words and voice, and the music.
'use strict'
const tour={on:false,at:-1,hold:false,sound:true,run:0,skip:null,entered:false},sayWords=o=>(o.type?o.text:o.story)||''
const waitFor=ms=>new Promise(r=>setTimeout(r,ms))
// ---- voice: the recording if there is one, else a voice installed on this device, else time to read
const voicePlay={audio:null}
function voiceStop(){voicePlay.audio?.pause();voicePlay.audio=null;try{speechSynthesis.cancel()}catch{}voicePlay.end?.();voicePlay.end=null;musicLevel()}
const localVoice=()=>{try{const a=speechSynthesis.getVoices().filter(v=>v.localService&&/^(zh|cmn)/i.test(v.lang));return a.find(v=>/TW|Hant/i.test(v.lang))||a[0]}catch{return null}}
function voiceSay(text,voice){voiceStop();return new Promise(done=>{const read=Math.max(3800,text.length*210);let over=false;const end=()=>{if(over)return;over=true;clearTimeout(t);if(voicePlay.end===end){voicePlay.end=null;voicePlay.audio=null}musicLevel();done()};voicePlay.end=end;let t=0
 if(tour.sound&&voice?.tts&&text){const w=voiceList().find(v=>v.name===voice.tts);if(w){const u=new SpeechSynthesisUtterance(text);u.voice=w;u.lang=w.lang;u.rate=voice.rate||.95;u.onend=end;u.onerror=()=>{if(!over)t=setTimeout(end,read)};musicLevel(true);speechSynthesis.speak(u);t=setTimeout(end,read*2+9000);return}}
 if(tour.sound&&voice?.file){const a=voicePlay.audio=new Audio(src(voice.file));a.onended=end;a.onerror=()=>{t=setTimeout(end,read)};musicLevel(true);a.play().catch(()=>{t=setTimeout(end,read)});return}
 const v=tour.sound&&text&&state.museum.reader!==false&&localVoice();if(v){const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.95;u.onend=end;u.onerror=()=>{if(!over)t=setTimeout(end,read)};musicLevel(true);speechSynthesis.speak(u);t=setTimeout(end,read*2+9000);return}
 t=setTimeout(end,text?read:1500)})}
let music=null
function musicPlay(on){const f=state.museum.music?.file;if(!on||!f||!tour.sound){music?.pause();return}if(!music||music.dataset.f!==f){music?.pause();music=new Audio(src(f));music.dataset.f=f;music.loop=true}musicLevel(!!voicePlay.end);music.play().catch(()=>{})}
function musicLevel(low){if(music)music.volume=low?.07:.24}
// ---- entrance
function gateDraw(){const g=$('gate'),m=state.museum,show=guest&&!tour.entered&&!tour.on;g.hidden=!show;$('museum').classList.toggle('gated',show);if(!show)return
 const n=shown(),k=t=>n.filter(t).length,count=[[k(o=>!o.type&&!isSolid(o)&&o.film),'影片'],[k(o=>isSolid(o)),'3D'],[k(o=>o.type==='era'),'時光場景'],[k(o=>!o.type&&!isSolid(o)&&!o.film),'照片']].filter(x=>x[0])
 g.innerHTML='<h1></h1><p></p><ul>'+count.map(([c,t])=>'<li><b>'+c+'</b>'+t+'</li>').join('')+'</ul><div class="acts">'+(m.place==='hall'&&n.length?'<button class="main" data-auto>開始導覽</button>':'')+'<button class="ghost" data-walk>'+(m.place==='hall'?'自己逛':'進去看看')+'</button></div>';g.querySelector('h1').textContent=m.title;g.querySelector('p').textContent=m.intro
 g.querySelector('[data-auto]')?.addEventListener('click',()=>tourStart(0));g.querySelector('[data-walk]').onclick=()=>{tour.entered=true;gateDraw();musicPlay(true);barDraw();caption(null)}}
// ---- the guided walk
function barDraw(){const b=$('tourBar'),n=hall.list.length;b.hidden=!(guest&&tour.entered&&state.museum.place==='hall'&&n);document.body.classList.toggle('touring',tour.on);if(b.hidden)return
 b.innerHTML='<button data-t="play" aria-label="'+(tour.on&&!tour.hold?'暫停導覽':'自動導覽')+'">'+(tour.on&&!tour.hold?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24" class="f"><path d="M8 5l11 7-11 7z"/></svg><span>'+(tour.on?'繼續':'導覽')+'</span>')+'</button><ol>'+hall.list.map((o,i)=>'<li><button data-i="'+i+'" class="'+(i===hall.at?'now':i<hall.at?'past':'')+'" aria-label="'+esc(o.name)+'" title="'+esc(o.name)+'"></button></li>').join('')+'</ol><button data-t="sound" aria-pressed="'+tour.sound+'" aria-label="'+(tour.sound?'關閉聲音':'打開聲音')+'"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(tour.sound?'<path d="M16.5 8.5a5 5 0 010 7M19 6a8.500 8.500 0 010 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>')+'</svg></button>'
 b.querySelector('[data-t=play]').onclick=()=>tour.on?tourHold():tourStart(Math.max(0,hall.at));b.querySelector('[data-t=sound]').onclick=()=>{tour.sound=!tour.sound;if(!tour.sound&&voicePlay.audio||!tour.sound)voiceStop();musicPlay(tour.sound);barDraw()}
 b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>tour.on?tourStart(+x.dataset.i,true):hallGo(+x.dataset.i))}
function tourHold(){tour.hold=!tour.hold;if(tour.hold){const a=voicePlay.audio;if(a)a.pause();else voiceStop();hallPart.get(hall.list[hall.at])?.m.pause?.();barDraw()}else if(voicePlay.audio){voicePlay.audio.play();const m=hallPart.get(hall.list[hall.at])?.m;if(m?.play&&!m.ended)m.play().catch(()=>{});barDraw()}else tourStart(Math.max(0,hall.at),true)}
function tourStop(){if(!tour.on)return;tour.on=tour.hold=false;tour.run++;hall.slow=0;voiceStop();musicLevel();barDraw()}
// A film in the walk is shown to its end; one that stalls does not hold the visit.
const filmOnce=(m,id)=>new Promise(r=>{let was=-1,still=0;const t=setInterval(()=>{if(id!==tour.run)return stop();if(m.ended)return stop();if(tour.hold||document.hidden)return;still=m.currentTime===was?still+1:0;was=m.currentTime;if(still>7)stop()},1000),stop=()=>{clearInterval(t);m.removeEventListener('ended',stop);r()};m.addEventListener('ended',stop)})
async function tourStart(from=0,quick){
 tour.entered=true;tour.on=true;tour.hold=false;const id=++tour.run,ok=()=>id===tour.run;voiceStop();hall.slow=calm?0:1;gateDraw();musicPlay(true);barDraw();const held=async()=>{while(ok()&&tour.hold)await waitFor(200)}
 await hall.wait;if(!ok())return;if(!from&&!quick){hallGo(-1,true);const m=state.museum;$('plate2').hidden=false;$('plate2').textContent=m.intro;await Promise.all([voiceSay(m.intro,m.voice),waitFor(1200)]);await held();if(!ok())return;$('plate2').hidden=true}
 for(let i=from;i<hall.list.length;i++){
  const it=hall.list[i],q=hallPart.get(it);if(!q)return tourStop()
  const there=hallGo(i,true);barDraw();await Promise.race([there,waitFor(14000)]);await waitFor(calm?200:300);await held();if(!ok())return
  const film=q.film&&!calm;if(film){q.m.play().catch(()=>{})}
  await Promise.all([voiceSay(sayWords(it),it.voice),film?filmOnce(q.m,id):0]);await held();if(!ok())return;if(it.back==='auto'&&backOn(it)){await backGo(it,true);if(!ok())return}await waitFor(500);if(!ok())return}
 tourStop();hallGo(-1);tourEnd()
}
function tourEnd(){const g=$('gate');g.hidden=false;$('museum').classList.add('gated');g.innerHTML='<h1>謝謝你來看展</h1><p></p><div class="acts"><button class="main" data-more>自己再逛逛</button><button class="ghost" data-again>重新導覽</button></div>';g.querySelector('p').textContent=state.museum.title;g.querySelector('[data-more]').onclick=()=>{g.hidden=true;$('museum').classList.remove('gated')};g.querySelector('[data-again]').onclick=()=>tourStart(0)}
try{speechSynthesis.getVoices()}catch{}
