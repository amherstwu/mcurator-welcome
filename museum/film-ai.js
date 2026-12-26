// Letting the member's own AI write a film, without any key or account: copy a brief, paste the answer.
// The answer is only data. It is read as JSON, every picture in it must be one the brief offered, and nothing in it is ever run.
'use strict'
const filmLangs={'zh-Hant':'繁體中文',en:'英文 English',ja:'日文 日本語',de:'德文 Deutsch'},filmLong={60:'約 1 分鐘',120:'約 2 分鐘',180:'約 3 分鐘'}
const filmKey=pic=>pic.k==='title'?'title':pic.k+':'+pic.id
function filmChoices(f,ids){
 const out=[];for(const id of ids){const it=itemOf(id);if(!it||!filmFree(it.credit))continue;out.push([ 'item:'+id,it.name+(isSolid(it)?'，3D 模型慢慢轉動':it.film?'，標本影片':'，標本照片')],['card:'+id,it.name+'的護照卡，列出學名、年代、產地']);if(it.lat!=null)out.push(['map:'+id,'世界地圖推近到'+(it.place||'產地')]);if(ageOf(it)!=null)out.push(['time:'+id,'時間從今天倒數到'+ageText(ageOf(it))])}
 for(const m of [...(f?.files||[]),...(state.media||[]).filter(m=>m.ok&&(m.film||m.still)&&!f?.files?.some(x=>x.of===m.id))])out.push(['file:'+m.id,m.name+(m.film?'，影片':'，圖片')])
 for(const s of filmStock)out.push(['stock:'+s.id,(s.ai?'情境示意：':s.plan?'示意動畫：':'真實影片：')+s.name+'，'+s.where]);for(const s of filmPhotos)out.push(['photo:'+s.id,'化石模型照片：'+s.name+'，'+s.where]);for(const e of filmEras())out.push(['era:'+e.id,'復原影片：'+e.name+(e.t>.001?'，'+ageText(e.t):'')+'，'+e.note+(filmEraAt[e.id]?'；畫面是'+filmEraAt[e.id]:'')]);out.push(['title','只有文字的畫面，文字寫在 head']);return out
}
function filmBrief(o,f){
 const its=o.items.map(itemOf).filter(Boolean),facts=its.map(it=>'- id '+it.id+'\n  名稱：'+it.name+'\n  學名：'+(it.sci||'待確認')+'\n  年代：'+(it.age||'未知')+'\n  產地：'+(it.place||'未知')+'\n  尺寸：'+(it.size||'未知')+'\n  說明：'+(it.story||'無')+(isWild(it)?'\n  注意：這是展示模型，不是真實標本':'')).join('\n'),count=Math.round(+o.long/14)
 const now=f?.parts.length?{title:f.title,parts:f.parts.map(p=>({text:p.text,pic:filmKey(p.pic),move:p.move,...(p.head?{head:p.head}:{})}))}:null
 return ['你是博物館紀錄片的編劇。請寫一支旁白影片的分段腳本。',
  '主題：'+(o.topic||'介紹下面的標本'),now?'這支影片已經有一版，請依主題的要求修改，沒有要改的段落原文照抄。\n目前的版本：\n'+JSON.stringify(now):'',
  '旁白語言：'+filmLangs[o.lang]+'。長度：'+filmLong[o.long]+'，大約 '+count+' 段。語氣：'+tones[o.tone]+'。',
  '標本資料：\n'+(facts||'沒有指定標本'),
  '可以用的畫面（pic 只能從這裡選，寫冒號前後完整的代號）：\n'+filmChoices(f,o.items).map(([k,t])=>k+' = '+t).join('\n'),
  '規則：\n1. 標本本身的事實只能用上面的資料，不要編造產地、尺寸、年代、發現經過或收藏者。\n2. 可以補充這個物種、礦物或時代的一般知識，但每一項都要列進 check，寫明哪一句需要查證。\n3. 畫面要和那一段的內容相符。年代或地區不同的影片不要使用，也不要把別的標本說成這一件。\n4. 每段一個重點，用短句，唸出來 5 到 20 秒。數字寫成唸得出來的樣子。\n5. 旁白不要寫「如圖」或拍攝指示。',
  '只回覆一個 JSON，不要加說明文字，格式如下：\n{"title":"片名","parts":[{"text":"這段的旁白","pic":"title","head":"畫面上的短標題，可省略","move":"in"}],"check":["需要查證的句子和原因"]}\nmove 只能是 in、out、side、still。'].filter(Boolean).join('\n\n')
}
function filmRead1(raw){
 const s=String(raw||'').trim();if(!s)return null;const a=s.indexOf('{'),z=s.lastIndexOf('}');if(a<0)throw Error('沒有找到影片腳本。請把 AI 的回覆整段貼上。');let j;const body=s.slice(a,Math.max(a,z)+1);try{j=JSON.parse(body)}catch{try{j=JSON.parse(body.replace(/,\s*([}\]])/g,'$1'))}catch{throw Error('腳本不完整，可能只複製到一半。請再複製一次，或請 AI「只回覆完整的 JSON」。')}}
 if(!Array.isArray(j.parts)||!j.parts.length)throw Error('腳本裡沒有任何段落。請 AI 照格式重寫一次。');return j
}
function filmFromAi(j,o,f){
 const str=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u0009\u000b-\u001f]/g,' ').trim().slice(0,n):'',ok=new Map(filmChoices(f,o.items).map(([k])=>[k,1])),bad=[],n=filmNew(str(j.title,60)||o.topic?.slice(0,30)||'我的影片');if(f){Object.assign(n,structuredClone(f),{title:str(j.title,60)||f.title})}
 const old=f?structuredClone(f.parts):[];n.parts=j.parts.slice(0,40).filter(p=>p&&typeof p==='object').map((p,i)=>{const text=str(p.text,800),head=str(p.head,60);let key=str(p.pic,120).split(/\s*=\s*/)[0];if(!ok.has(key)){bad.push(i+1);key=o.items[0]?'item:'+o.items[0]:'title'}const c=key.indexOf(':'),k=c<0?key:key.slice(0,c),id=c<0?'':key.slice(c+1)
  if(k==='file'&&!n.files.some(m=>m.id===id)){const m=(state.media||[]).find(m=>m.id===id);if(m)n.files.push(filmFile(m))}
  const same=old.findIndex(q=>q&&q.text===text&&text),q=same>=0?old[same]:null;if(q)old[same]=null;return {...(q||filmPart(k,id,text)),pic:{k,...(id?{id}:{})},text,head,move:filmMoves[p.move]?p.move:'in'}});n.notes=(Array.isArray(j.check)?j.check:[]).map(t=>str(t,300)).filter(Boolean).slice(0,30);return {film:n,bad}
}
const filmFile=m=>({id:m.id,of:m.id,name:m.name,...(m.film?{film:m.film}:{}),still:m.still,credit:creditOf(m)})
function filmAi(f,then,first=''){
 const used=new Set((f?.parts||[]).map(p=>filmPic(f,p.pic).it?.id).filter(Boolean)),mine=state.items.filter(i=>filmFree(i.credit)&&i.id!=='i3d'),opt=(o,on)=>Object.entries(o).map(([k,n])=>'<option value="'+k+'"'+(k===on?' selected':'')+'>'+n+'</option>').join('');if(first)used.add(first);let ready=null
 const sel=()=>{const d=new FormData($('form').querySelector('form'));return {topic:String(d.get('topic')||'').trim(),items:d.getAll('it'),long:d.get('long'),lang:d.get('lang'),tone:d.get('tone')}}
 openForm(f?'請 AI 修改這支影片':'請 AI 寫一支影片','<ol class="aiSteps"><li><h3>說說你想講什麼</h3><label class="bare"><textarea name="topic" rows="3" maxlength="600" aria-label="主題" placeholder="'+(f?'例如：開頭改短，加一段牠怎麼獵食':'例如：巨齒鯊一生換掉多少牙齒，最後帶到我撿到的這一顆')+'"></textarea></label><details'+(used.size?'':' open')+'><summary>要介紹的標本<b data-n></b></summary><div class="choose fPick">'+mine.map(i=>'<label><input type="checkbox" name="it" value="'+i.id+'"'+(used.has(i.id)?' checked':'')+'><img alt="" loading="lazy" src="'+esc(src(i.still))+'"><span>'+esc(i.name)+'</span></label>').join('')+'</div></details><div class="three"><label>長度<select name="long">'+opt(filmLong,'120')+'</select></label><label>旁白語言<select name="lang">'+opt(filmLangs,'zh-Hant')+'</select></label><label>語氣<select name="tone">'+opt(tones,'warm')+'</select></label></div></li>'
  +'<li><h3>複製，貼給你慣用的 AI</h3><p class="small">指令包含所選標本的名稱、學名、年代、產地、尺寸和說明，不含座標、取得方式和證明文件。</p><div class="acts"><button type="button" class="ghost" data-copy>'+icons.copy+'複製指令</button></div><details><summary>看完整指令</summary><textarea rows="9" readonly data-brief aria-label="完整指令"></textarea></details></li>'
  +'<li><h3>把 AI 的回覆貼回來</h3><label class="bare"><textarea name="back" rows="5" aria-label="AI 的回覆" placeholder="整段貼上"></textarea></label><p data-say role="status"></p></li></ol>','排成影片',async()=>{if(ready)then(ready.film,ready.bad)},'wide fAi')
 const F=$('form'),q=s=>F.querySelector(s),main=q('.acts:last-child .main')||[...F.querySelectorAll('.main')].at(-1),brief=()=>{q('[data-brief]').value=filmBrief(sel(),f)},say1=(t,bad)=>{q('[data-say]').textContent=t;q('[data-say]').className=bad?'warn':'small'}
 const look=()=>{ready=null;main.disabled=true;try{const j=filmRead1(q('[name=back]').value);if(!j)return say1('');ready=filmFromAi(j,sel(),f);const s=filmTimes(ready.film).body;main.disabled=false;say1('讀到 '+ready.film.parts.length+' 段，旁白約 '+clock(s)+'。'+(ready.film.notes.length?ready.film.notes.length+' 項要查證。':'')+(ready.bad.length?'第 '+ready.bad.join('、')+' 段的畫面不在清單裡，先換成標本，之後可以再改。':''))}catch(e){say1(e.message,true)}}
 const many=()=>{const n=F.querySelectorAll('[name=it]:checked').length;q('[data-n]').textContent=n?n+' 件':'還沒選'}
 q('[data-copy]').onclick=async e=>{const b=e.currentTarget;brief();try{await navigator.clipboard.writeText(q('[data-brief]').value);b.lastChild.textContent='已複製';setTimeout(()=>b.isConnected&&(b.lastChild.textContent='複製指令'),2200)}catch{const t=q('[data-brief]');t.closest('details').open=true;t.focus();t.select()}}
 F.querySelectorAll('[name=it],[name=long],[name=lang],[name=tone],[name=topic]').forEach(e=>e.addEventListener('input',()=>{many();brief();if(q('[name=back]').value)look()}));q('[name=back]').addEventListener('input',look);many();brief();look()
}
