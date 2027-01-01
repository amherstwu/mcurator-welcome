// The museum's own guide: an English voice for a hall sign or a piece, with subtitles in English and Chinese.
// guide-list.js is made by docs/museum-guide/make.py: piece id -> [seconds, [[from, to, English, Chinese], …]]; the sound is guide/<id>.mp3.
// A member's own recording always comes first. Nothing of this is written into the saved museum until the owner changes the voice of a piece.
'use strict'
const guideFile=id=>'guide/'+id+'.mp3',guideId=f=>/^guide\/(.+)\.mp3$/.exec(f||'')?.[1]
function guideBind(it){if(!it||it.voice||Object.hasOwn(it,'voice')&&!Object.getOwnPropertyDescriptor(it,'voice').enumerable||!Object.hasOwn(guideList,it.id))return it
 Object.defineProperty(it,'voice',{configurable:true,enumerable:false,get:()=>({file:guideFile(it.id),secs:guideList[it.id][0]}),set(v){Object.defineProperty(it,'voice',{value:v,configurable:true,enumerable:true,writable:true})}});return it}
{const all=allPieces;allPieces=()=>all().map(guideBind)}
// ---- subtitles
const guideBox=document.createElement('div');guideBox.id='guideSay';guideBox.hidden=true;guideBox.innerHTML='<p lang="en"></p><p lang="zh-Hant"></p>';$('stage').append(guideBox)
let guideAt=-1,guideRun=0
function guideShow(L,t){let k=-1;for(let i=0;i<L.length;i++)if(t>=L[i][0]-.08)k=i;if(k>=0&&t>L[k][1]+1.2)k=-1;if(k===guideAt)return;guideAt=k;guideBox.hidden=k<0;if(k<0)return;guideBox.children[0].textContent=L[k][2];guideBox.children[1].textContent=L[k][3]}
// With the sound off the recording runs muted, so the subtitles still keep their time.
{const say=voiceSay;voiceSay=(text,voice)=>{const id=guideId(voice?.file);if(!id||!Object.hasOwn(guideList,id))return say(text,voice)
 voiceStop();const run=++guideRun,L=guideList[id][1],a=new Audio(src(voice.file));a.muted=!tour.sound;guideAt=-1
 return new Promise(done=>{let over=false,t=0;const tick=setInterval(()=>guideShow(L,a.currentTime),80),end=()=>{if(over)return;over=true;clearInterval(tick);clearTimeout(t);if(run===guideRun){guideBox.hidden=true;guideAt=-1}if(voicePlay.end===end){voicePlay.end=null;voicePlay.audio=null}musicLevel();hearMark();done()}
  // no sound to be had: the words of the piece stay up for the time it takes to read them
  const fail=()=>{if(!over)t=setTimeout(end,Math.max(3800,text.length*210))}
  voicePlay.audio=a;voicePlay.end=end;a.onended=end;a.onerror=fail;musicLevel(true);hearMark();a.play().catch(()=>{if(!a.error)fail()})})}}
// ---- the button: also for the sign of a hall, and it says whether the voice is on
const hearMark=()=>{const on=!!voicePlay.end,b=$('hear');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'停止導覽':'聽導覽')}
{const cap=caption;let was=null;caption=it=>{cap(it);const c=$('caption'),sign=it?.type==='text'&&guest&&!tour.on&&tour.entered&&it.voice?.file;c.classList.toggle('sign',!!sign)
 if(it!==was){if(!tour.on&&was&&guideId(was.voice?.file)&&voicePlay.end)voiceStop();was=it}
 if(!sign)return hearMark();c.hidden=false;c.classList.remove('told');c.querySelector('b').textContent=it.name;c.querySelector('span').textContent=it.when||'';c.querySelector('p').textContent='';$('goBack').hidden=true;$('hear').hidden=false;$('hear').onclick=()=>voicePlay.end?voiceStop():(tour.sound=true,voiceSay(sayWords(it),it.voice));hearMark()}}
// ---- the guide begins in the hall where the visitor stands, with the first words of that hall, and tells every piece there before it goes on
const guideFirst=r=>r?hall.list.findIndex(i=>hallPart.get(i)?.s?.room?.id===r.id):-1
function guideIn(r){const k=guideFirst(r);if(k<0)return false;gatePass();tour.sound=true;tourStart(k,true);return true}
{const bar=barDraw;barDraw=()=>{bar();const b=$('tourBar');if(b.hidden||!eonNow())return
  const play=b.querySelector('[data-t=play]');if(!tour.on){play.title='從這個展館開始導覽';play.setAttribute('aria-label','從這個展館開始導覽');play.onclick=()=>{tour.short=false;guideIn(hall.room)||tourStart(0)}}
  // while the guide is speaking, another age on the bar takes the guide along
  const led=(x,to)=>{const walk=x.onclick;x.onclick=e=>tour.on&&guideIn(to())||walk.call(x,e)}
  b.querySelectorAll('[data-c]').forEach(x=>led(x,()=>roomOf(x.dataset.c.slice(2))));b.querySelectorAll('[data-x]').forEach(x=>led(x,()=>roomOf(x.dataset.x)))
  const next=b.querySelector('[data-next]');if(next)led(next,()=>{const R=planNow().rooms;return R[R.indexOf(hall.room)+1]})}}
