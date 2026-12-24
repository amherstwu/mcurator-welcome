// The music library: pieces the owner can choose for an exhibition. music-list.js is made by tools/music-pack.py.
// An exhibition keeps {file,secs,name,lib}; a file the owner brought has no lib.
'use strict'
const musicOf=f=>musicList.find(t=>t.file===f)
const musicTag=t=>t?.lib==='wt'?'<i class="mTag">WildTrace</i>':''
let musicTry=null
function musicTryStop(){musicTry?.pause();musicTry=null;document.querySelectorAll('.mRow.on').forEach(r=>musicRow(r,false))}
function musicRow(r,on){r.classList.toggle('on',on);const b=r.querySelector('button');b.innerHTML=on?icons.stop:icons.play;b.setAttribute('aria-label',(on?'停止試聽 ':'試聽 ')+musicOf(r.dataset.f).name)}
function musicPick(now,then){let from=musicOf(now)?.lib||'mc'
 const groups=[...new Set(musicList.map(t=>t.lib+'|'+t.group))]
 const row=t=>'<div class="mRow" data-f="'+t.file+'"><button type="button"></button><label><input type="radio" name="file" value="'+t.file+'"'+(t.file===now?' checked':'')+'><span><b>'+esc(t.name)+'</b>'+(t.en?'<em>'+esc(t.en)+'</em>':'')+'</span>'+musicTag(t)+'<time>'+clock(t.secs)+'</time></label></div>'
 openForm('選擇背景音樂','<div class="pick mFrom" role="group" aria-label="音樂來源">'+[['mc','MCurator 館藏配樂'],['wt','WildTrace 音樂']].map(([k,n])=>'<button type="button" data-from="'+k+'">'+n+' '+musicList.filter(t=>t.lib===k).length+'</button>').join('')+'</div>'
  +groups.map(g=>{const [lib,name]=g.split('|');return '<fieldset data-lib="'+lib+'"><legend>'+esc(name)+'</legend>'+musicList.filter(t=>t.lib===lib&&t.group===name).map(row).join('')+'</fieldset>'}).join(''),'使用這首音樂',async d=>{const t=musicOf(d.file);musicTryStop();if(t)then({file:t.file,secs:t.secs,name:t.name,lib:t.lib})},'wide music')
 const f=$('form'),see=()=>{f.querySelectorAll('[data-from]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.from===from));f.querySelectorAll('fieldset[data-lib]').forEach(s=>s.hidden=s.dataset.lib!==from)}
 f.querySelectorAll('[data-from]').forEach(b=>b.onclick=()=>{from=b.dataset.from;musicTryStop();see();f.scrollTop=0});see()
 f.querySelectorAll('.mRow').forEach(r=>{musicRow(r,false);r.querySelector('button').onclick=()=>{const was=r.classList.contains('on');musicTryStop();if(was)return
  const t=musicOf(r.dataset.f),a=musicTry=new Audio(src(t.file));a.volume=.5;musicRow(r,true);a.onended=()=>musicTry===a&&musicTryStop();a.play().catch(()=>{if(musicTry===a){musicTryStop();say('無法播放這首音樂')}})}})
 const use=f.querySelector('.acts .main');use.disabled=!f.querySelector('input:checked');f.querySelectorAll('.mRow input').forEach(i=>i.onchange=()=>use.disabled=false)
 f.querySelector('input:checked')?.closest('.mRow').scrollIntoView({block:'center'})}
$('form').addEventListener('close',musicTryStop)
