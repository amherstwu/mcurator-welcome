// Writing the words of a tour and giving them a voice. The draft uses only what the record says; the voices are the ones
// this device has. Words leave the device only when the member picks an online voice, and that is said beforehand.
'use strict'
const tones={warm:'親切',exact:'學術',kids:'給孩子'},lengths={15:'15 秒',30:'30 秒',60:'60 秒'}
const plainAge=t=>String(t||'').replace(/（[^）]*）/g,'').trim()
function draftOf(it,tone='warm',secs=30){
 const age=plainAge(it.age),n=it.name,s=it.sci,story=(it.story||'').trim(),stop=t=>/[。！？]$/.test(t)||!t?t:t+'。',size=it.size?'尺寸是'+it.size+'。':'',place=it.place,look={化石:'表面、邊緣和圍岩的顏色',礦物:'晶面、光澤和斷口',植物:'葉緣、葉脈和毛',昆蟲:'翅脈、觸角和足',海洋生物:'外形、紋路和附著的痕跡'}[it.kind]||'表面、邊緣和顏色的變化'
 const line={warm:['你現在看到的，是'+n+'。',stop(story),place?'它來自'+place+'。':'',age?'年代是'+age+'。':'',s?'學名是 '+s+'。':'物種還沒有確認，也許你能幫上忙。',size,'靠近一點，看看它的'+look+'。',it.study?.length?'持有人願意讓研究者進一步研究它。':''],
  exact:[n+(s?'，'+s:'，物種待確認')+'。',place?'產地：'+place+'。':'產地待補。',age?'年代：'+age+'。':'年代待定。',stop(story),size,'觀察重點：'+look+'。',it.study?.length?'本件開放研究申請。':''],
  kids:['猜猜看，這是什麼？','答案是'+n+'！',stop(story),place?'它是在'+place+'被發現的。':'',age?'那是'+age+'的時候，還沒有人類。':'','找找看，它的'+look+'，有什麼特別的地方？']}[tone].filter(Boolean)
 if(tone==='kids'&&age){const a=ageOf(it);if(a==null||a<8)line.splice(line.findIndex(l=>l.startsWith('那是')),1)}
 let out='';for(const l of line){if(out&&out.length+l.length>secs*4.6)break;out+=l}return out
}
const voiceList=()=>{try{const a=speechSynthesis.getVoices().filter(v=>/^(zh|cmn|yue|en|ja|de)/i.test(v.lang)),rank=v=>(/zh.*(TW|Hant)/i.test(v.lang)?0:/^(zh|cmn)/i.test(v.lang)?1:2)+(v.localService?0:.5);return a.sort((x,y)=>rank(x)-rank(y))}catch{return []}}
const voiceName=v=>v.name.replace(/^Microsoft |^Google /,'').replace(/ Online.*| - .*/,'')+(v.localService?'':'（線上）')
// The writing desk under a text field.
function deskBind(area,it){
 const box=document.createElement('div');box.className='desk';box.innerHTML='<button type="button" class="deskOpen">'+icons.pen+'幫我寫稿</button><output></output><div hidden><div class="seg" data-t>'+Object.entries(tones).map(([k,n],i)=>'<button type="button" data-k="'+k+'" aria-selected="'+!i+'">'+n+'</button>').join('')+'</div><div class="seg" data-l>'+Object.entries(lengths).map(([k,n])=>'<button type="button" data-k="'+k+'" aria-selected="'+(k==='30')+'">'+n+'</button>').join('')+'</div><div class="vActs"><button type="button" data-go>'+icons.pen+'依標本資料起草</button><button type="button" data-ai>'+icons.copy+'複製給 AI 潤稿</button><button type="button" data-undo hidden>還原</button></div></div>';area.after(box)
 const q=s=>box.querySelector(s),pickd=s=>q(s+' [aria-selected=true]').dataset.k,time=()=>{const n=area.value.trim().length;q('output').textContent=n?n+' 字，約 '+Math.max(1,Math.round(n/4.6))+' 秒':''};let old=null;area.addEventListener('input',time);time();q('.deskOpen').onclick=()=>{const p=box.lastChild;p.hidden=!p.hidden}
 box.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',String(x===b)))});const now=()=>{const f=new FormData($('form').querySelector('form')),o={...it};for(const k of ['name','kind','sci','place','age','size'])if(f.has(k))o[k]=f.get(k);o.story=old??area.value;return o}
 q('[data-go]').onclick=()=>{old??=area.value;area.value=draftOf(now(),pickd('[data-t]'),+pickd('[data-l]'));q('[data-undo]').hidden=false;time()};q('[data-undo]').onclick=()=>{area.value=old;old=null;q('[data-undo]').hidden=true;time()}
 q('[data-ai]').onclick=async e=>{const o=now(),b=e.currentTarget,t='請用繁體中文，為博物館展品寫一段'+tones[pickd('[data-t]')]+'語氣的導覽稿，唸出來約 '+pickd('[data-l]')+' 秒。只能使用下面的資料，不要補上沒寫的事實。\n名稱：'+o.name+'\n學名：'+(o.sci||'待確認')+'\n年代：'+(o.age||'未知')+'\n產地：'+(o.place||'未知')+'\n尺寸：'+(o.size||'未知')+'\n現有說明：'+(area.value||'無');try{await navigator.clipboard.writeText(t);b.lastChild.textContent='已複製，貼給你慣用的 AI'}catch{openCopy(t)}}
}
function openCopy(t){const a=document.createElement('textarea');a.value=t;a.rows=6;$('form').querySelector('.desk')?.append(a);a.select()}
// The voice made by this device, chosen inside the voice box.
function voiceMake(box,text,get,set,redraw){
 const list=voiceList(),old=get(),p=document.createElement('div');p.className='vMake';if(!list.length){p.innerHTML='<p class="small">這台裝置沒有可用的語音。可以把稿子複製到你慣用的 AI 配音工具，再上傳音檔。</p>';box.append(p);return}
 p.innerHTML='<label>聲音<select>'+list.map((v,i)=>'<option value="'+i+'"'+(old?.tts===v.name?' selected':'')+'>'+esc(voiceName(v))+'</option>').join('')+'</select></label><label class="slide"><span>速度</span><input type="range" min=".7" max="1.3" step=".05" value="'+(old?.rate||.95)+'"></label><p class="small" data-on></p><div class="vActs"><button type="button" data-try>'+icons.play+'試聽</button><button type="button" data-use>'+icons.ok+'使用這個聲音</button></div>';box.querySelector('.vMake')?.remove();box.append(p)
 const q=s=>p.querySelector(s),v=()=>list[+q('select').value],note=()=>q('[data-on]').textContent=v().localService?'在這台裝置上產生，稿子不會送出。':'這是線上語音，播放時稿子會送到瀏覽器廠商的伺服器。';note();q('select').onchange=note
 q('[data-try]').onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text()||'請先寫好導覽文字。');u.voice=v();u.lang=v().lang;u.rate=+q('input').value;speechSynthesis.speak(u)};q('[data-use]').onclick=()=>{speechSynthesis.cancel();set({tts:v().name,lang:v().lang,rate:+q('input').value,online:!v().localService});redraw()}
}
