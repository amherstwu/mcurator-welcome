// Pictures, films and sounds from Wikimedia Commons and archive.org, brought in with their author, licence and page.
// Read only. A file is copied to this device only when its licence is known; the rest is kept as a link.
'use strict'
const mediaFrom={commons:'Wikimedia Commons',archive:'archive.org'},mediaKinds={image:'圖片',video:'影片',audio:'聲音'}
const media={q:'',word:'',from:'commons',kind:'image',open:true,list:[],next:null,total:0,run:0,stop:null}
const commonsApi='https://commons.wikimedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&'
const getJson=async(u,signal)=>{const r=await fetch(u,{signal});if(!r.ok)throw Error('現在沒有回應，請稍後再試。');return r.json()}
const iaFile=(id,name,way='download')=>'https://archive.org/'+way+'/'+encodeURIComponent(id)+'/'+name.split('/').map(encodeURIComponent).join('/')
const isRef=it=>isWild(it)||!!it.credit
// ---- what a licence allows. ok: may be edited and sold; copy: may be copied at all.
function mediaLic(url,short){const u=String(url||'').toLowerCase(),s=String(short||'').trim(),t=(u+' '+s).toLowerCase()
 if(/publicdomain\/zero|\bcc0\b|cc-zero/.test(t))return {name:'CC0',tell:'可自由使用、改作和商用',ok:true,copy:true}
 if(/publicdomain|public domain/.test(t))return {name:'公有領域',tell:'可自由使用、改作和商用',ok:true,copy:true}
 const m=u.match(/licenses\/(by[a-z-]*)\/([\d.]+)/)||s.toLowerCase().match(/cc[ -](by[a-z-]*)[ -]?([\d.]*)/)
 if(m){const p=m[1].split('-'),nc=p.includes('nc'),nd=p.includes('nd');return {name:'CC '+m[1].toUpperCase()+(m[2]?' '+m[2]:''),tell:['要標示作者',nc?'不可商用':'',nd?'不可改作，不能剪進影片':'',p.includes('sa')?'改作後要用相同授權分享':''].filter(Boolean).join('；'),ok:!nc&&!nd,copy:true}}
 return s?{name:s,tell:'依原始頁面的條款使用',ok:true,copy:true}:{name:'授權不明',tell:'沒有標明授權。先問過權利人再用，這裡只存連結',ok:false,copy:false}}
const secsOf=l=>{const p=String(l||'').split(':').map(Number);return p.some(isNaN)?0:p.reduce((a,b)=>a*60+b,0)}
const bytes=n=>n>=1e9?(n/1e9).toFixed(1)+' GB':n>=1e6?Math.round(n/1e6)+' MB':Math.max(1,Math.round(n/1e3))+' KB'
// ---- searching
// Both sites are mostly in English, so a Chinese word is first looked up in Wikidata; the word used is always shown.
async function mediaWord(q,signal){if(!/[\u3040-\u9fff]/.test(q))return q;try{const j=await getJson('https://www.wikidata.org/w/api.php?origin=*&format=json&action=wbsearchentities&language=zh-tw&uselang=en&limit=1&search='+encodeURIComponent(q),signal);const w=j.search?.[0]?.label;return w&&/[a-z]/i.test(w)?w:q}catch(e){if(e.name==='AbortError')throw e;return q}}
async function commonsFind(signal){
 const type={image:'filetype:bitmap|drawing',video:'filetype:video',audio:'filetype:audio'}[media.kind],q=new URLSearchParams({generator:'search',gsrnamespace:'6',gsrlimit:'24',gsrsearch:media.word+' '+type,gsrinfo:'totalhits',prop:'imageinfo|videoinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:'500',viprop:'derivatives'});if(media.next)q.set('gsroffset',media.next)
 const j=await getJson(commonsApi+q,signal);media.next=j.continue?.gsroffset||null
 return (j.query?.pages||[]).sort((a,b)=>a.index-b.index).filter(p=>p.imageinfo).map(p=>{const i=p.imageinfo[0],x=i.extmetadata||{},v=k=>inatPlain(x[k]?.value);return {id:p.title,from:'commons',kind:media.kind,name:p.title.replace(/^File:/,'').replace(/\.\w+$/,'').replace(/_/g,' '),by:v('Attribution')||v('Artist')||v('Credit')||'作者未列出',lic:mediaLic(x.LicenseUrl?.value,x.LicenseShortName?.value),licUrl:x.LicenseUrl?.value||'',limit:v('Restrictions'),page:i.descriptionurl,thumb:media.kind==='audio'?'':i.thumburl,orig:i.url,w:i.width,h:i.height,mime:i.mime,secs:i.duration||0,size:i.size,cuts:p.videoinfo?.[0]?.derivatives||[]}})
}
async function archiveFind(signal){
 const w=media.word.replace(/["\\()[\]{}:^~*?!+/]/g,' ').trim(),type={image:'image',video:'movies',audio:'audio'}[media.kind],page=media.next||1
 let q='mediatype:'+type+' AND (title:('+w+') OR subject:('+w+')) AND NOT access-restricted-item:true AND NOT title:(adult OR nsfw OR nude OR naked OR porn OR erotic) AND NOT subject:(adult OR nsfw OR nude OR naked OR porn OR erotic)'
 if(media.open)q+=' AND (licenseurl:*publicdomain* OR licenseurl:*licenses\\/by\\/* OR licenseurl:*licenses\\/by-sa\\/*)'
 const u=new URLSearchParams({output:'json',rows:'24',page:String(page),q});for(const f of ['identifier','title','creator','licenseurl','rights','year'])u.append('fl[]',f)
 const r=(await getJson('https://archive.org/advancedsearch.php?'+u,signal)).response;if(!r)throw Error('archive.org 看不懂這個關鍵字，換一個試試。');media.total=r.numFound;media.next=page*24<r.numFound?page+1:null
 return r.docs.map(d=>({id:d.identifier,from:'archive',kind:media.kind,name:String([].concat(d.title||d.identifier)[0]),by:[].concat(d.creator||'作者未列出').join('、'),year:d.year||'',lic:mediaLic(d.licenseurl),licUrl:d.licenseurl||'',limit:'',rights:inatPlain([].concat(d.rights||'').join(' ')).slice(0,300),page:'https://archive.org/details/'+encodeURIComponent(d.identifier),thumb:'https://archive.org/services/img/'+encodeURIComponent(d.identifier)}))
}
// One archive.org entry can hold many files; list the ones a browser can play, the lighter copy of each.
async function archiveFiles(o,signal){
 const j=await getJson('https://archive.org/metadata/'+encodeURIComponent(o.id),signal),type={image:/\.(jpe?g|png|webp)$/i,video:/\.(mp4|webm)$/i,audio:/\.(mp3|m4a|ogg|oga)$/i}[o.kind],best=new Map()
 for(const f of j.files||[]){if(!type.test(f.name)||f.private==='true'||/thumb|item tile|spectrogram/i.test(f.format||'')||/^__ia_thumb|_thumb\.jpg$/.test(f.name))continue;const k=f.name.replace(/(\.ia|_512kb|_\d+kb)?\.\w+$/,''),n={name:f.name,size:+f.size||0,secs:secsOf(f.length),h:+f.height||0},was=best.get(k);if(!was||n.size<was.size)best.set(k,n)}
 return [...best.values()].slice(0,60)
}
// ---- the search window
const mediaHas=o=>(state.media||[]).some(m=>m.from===o.from&&m.of===o.id)
const mediaSeg=(k,rows)=>'<div class="seg" role="group" data-seg="'+k+'">'+Object.entries(rows).map(([v,n])=>'<button type="button" data-v="'+v+'">'+n+'</button>').join('')+'</div>'
function mediaOpen(q=''){
 const d=$('form'),box=document.createElement('form');d.className='wide mz';box.innerHTML='<button type="button" class="x" aria-label="關閉">×</button><h2>找素材</h2><div class="mzFind"><input type="search" name="q" maxlength="80" aria-label="關鍵字" placeholder="例如 三葉蟲、Tiktaalik、潮汐"><button class="main">搜尋</button></div><div class="mzSet">'+mediaSeg('from',mediaFrom)+mediaSeg('kind',mediaKinds)+'</div><label class="check"><input type="checkbox" name="open"><span><b>只找可以改作和商用的</b></span></label><p class="mzSay" role="status"></p><ul class="mzList"></ul><button type="button" class="line" data-more hidden>再找一些</button><section class="mzOne" hidden></section>'
 d.replaceChildren(box);d.onclose=()=>{media.stop?.abort();media.run++;if(!d.open)d.replaceChildren()};box.querySelector('.x').onclick=()=>d.close()
 const at=s=>box.querySelector(s),tell=t=>at('.mzSay').textContent=t,inp=box.elements.q;inp.value=q||media.q;box.elements.open.checked=media.open
 const marks=()=>box.querySelectorAll('[data-seg] button').forEach(b=>b.setAttribute('aria-selected',String(media[b.parentNode.dataset.seg]===b.dataset.v)))
 const draw=()=>{at('.mzList').className='mzList '+media.kind;at('.mzList').innerHTML=media.list.map((o,i)=>'<li><button type="button" data-i="'+i+'">'+(o.kind==='audio'?'<i class="pic">'+icons.wave+'</i>':'<img alt="" loading="lazy" src="'+esc(o.thumb)+'">')+'<b>'+esc(o.name)+'</b><small>'+(mediaHas(o)?'已在素材庫':esc(o.lic.name)+(o.secs?'，'+clock(o.secs):''))+'</small></button></li>').join('');at('[data-more]').hidden=!media.next;at('.mzList').querySelectorAll('button').forEach(b=>b.onclick=()=>one(media.list[+b.dataset.i],b))}
 async function find(more){
  media.q=inp.value.trim();media.open=box.elements.open.checked;if(!media.q){media.run++;media.stop?.abort();media.list=[];media.next=null;draw();tell('輸入關鍵字，兩個網站的收藏都能找。');return}
  media.stop?.abort();const c=media.stop=new AbortController(),run=++media.run;at('.mzOne').hidden=true;box.classList.remove('one');if(!more){media.list=[];media.next=null;media.total=0;draw()}tell('搜尋中');at('[data-more]').disabled=true
  try{if(!more)media.word=await mediaWord(media.q,c.signal);if(run!==media.run)return;let got=await (media.from==='commons'?commonsFind:archiveFind)(c.signal);if(run!==media.run)return
   if(media.open)got=got.filter(o=>o.lic.ok);media.list.push(...got);draw();tell((media.word!==media.q?'用「'+media.word+'」搜尋。':'')+(media.list.length?media.from==='archive'?'找到 '+media.total+' 筆。授權是上傳者自己標的，使用前看一下原始頁面。':'':'沒有找到。'+(media.open&&media.from==='archive'?'可以取消「只找可以改作和商用的」，或':'')+'換英文、學名再試。'))}
  catch(e){if(run===media.run&&e.name!=='AbortError')tell(e instanceof TypeError?'連不到 '+mediaFrom[media.from]+'，請確認網路。':e.message)}finally{if(run===media.run)at('[data-more]').disabled=false}
 }
 async function one(o,back){
  const s=at('.mzOne'),c=new AbortController(),had=media.stop;had?.abort();media.stop=c;media.run++;box.classList.add('one');s.hidden=false;let files=null,pick=0
  const leave=()=>{c.abort();s.querySelectorAll('video,audio').forEach(v=>v.pause());s.replaceChildren();s.hidden=true;box.classList.remove('one');draw();at('.mzList [data-i="'+media.list.indexOf(o)+'"]')?.focus()}
  s.innerHTML='<button type="button" class="line" data-back>回到結果</button><div class="mzSee"><div class="mzPic"></div><div><h3>'+esc(o.name)+'</h3><dl><div><dt>作者</dt><dd>'+esc(o.by.slice(0,240))+(o.year?'，'+esc(o.year):'')+'</dd></div><div><dt>授權</dt><dd class="'+(o.lic.ok?'':'warn')+'"><b>'+esc(o.lic.name)+'</b><br>'+esc(o.lic.tell)+(o.limit?'<br>另有限制：'+esc(o.limit):'')+(o.rights?'<br><small>'+esc(o.rights)+'</small>':'')+'</dd></div><div><dt>來源</dt><dd><a href="'+esc(o.page)+'" target="_blank" rel="noopener">'+mediaFrom[o.from]+' 原始頁面</a></dd></div></dl><label data-files hidden>選一個檔案<select></select></label><p class="mzDo" role="status"></p><div class="acts"><button type="button" class="main" data-keep>'+(o.lic.copy?'加進素材庫':'只存連結')+'</button></div></div></div>'
  s.querySelector('[data-back]').onclick=leave;s.querySelector('[data-back]').focus();d.scrollTop=0;const say1=t=>{const p=s.querySelector('.mzDo');if(p)p.textContent=t},keep=s.querySelector('[data-keep]')
  const see=()=>{const p=s.querySelector('.mzPic'),f=files?.[pick],u=o.from==='archive'?f&&iaFile(o.id,f.name):o.kind==='image'?o.thumb:mediaCut(o,true);p.replaceChildren();if(!u){if(o.thumb){const i=new Image();i.alt='';i.src=o.thumb;p.append(i)}return}const e=document.createElement(o.kind==='image'?'img':o.kind);if(o.kind==='image')e.alt=o.name;else{e.controls=true;e.preload='metadata';if(o.kind==='video'){e.playsInline=true;e.poster=o.thumb}}e.src=u;p.append(e)}
  see();if(mediaHas(o)){keep.disabled=true;keep.textContent='已在素材庫'}
  if(o.from==='archive'){keep.disabled=true;say1('讀取檔案清單');try{files=await archiveFiles(o,c.signal);if(c.signal.aborted)return;say1('');const l=s.querySelector('[data-files]'),q=l.querySelector('select');if(files.length){q.innerHTML=files.map((f,i)=>'<option value="'+i+'">'+esc(f.name.split('/').pop())+'，'+(f.secs?clock(f.secs)+'，':'')+bytes(f.size)+'</option>').join('');l.hidden=files.length<2;q.onchange=()=>{pick=+q.value;see()};see()}else say1('這一筆沒有瀏覽器能播放的檔案，請到原始頁面查看。');keep.disabled=mediaHas(o)||o.lic.copy&&!files.length}catch(e){if(!c.signal.aborted)say1('讀不到檔案清單，請稍後再試。')}}
  keep.onclick=async()=>{keep.disabled=true;try{const m=await mediaKeep(o,files?.[pick],c.signal,say1);if(!m)return;(state.media||=[]).unshift(m);save();paneDraw();keep.textContent='已加進素材庫';say1(m.file||m.still?'':'只存了連結。')}catch(e){if(!c.signal.aborted){keep.disabled=false;say1(e instanceof TypeError?'這個檔案抓不下來，請到原始頁面下載後再上傳。':e.message)}}}
 }
 box.onsubmit=e=>{e.preventDefault();find()};box.elements.open.onchange=()=>find();at('[data-more]').onclick=()=>find(true);box.querySelectorAll('[data-seg] button').forEach(b=>b.onclick=()=>{media[b.parentNode.dataset.seg]=b.dataset.v;marks();find()})
 marks();if(!d.open)d.showModal();d.scrollTop=0;if(q||!media.list.length||media.list[0].kind!==media.kind||media.list[0].from!==media.from)find();else{draw();tell('')}inp.focus()
}
// ---- copying one file, with its size checked on the way
const mediaCut=(o,small)=>{if(o.kind==='audio')return o.cuts.find(c=>/mpeg/.test(c.type))?.src||o.orig;const w=o.cuts.filter(c=>/webm|mp4;/.test(c.type)&&!/dash/.test(c.type)).sort((a,b)=>a.height-b.height);return (small?w.find(c=>c.height>=360):[...w].reverse().find(c=>c.height<=720))?.src||w[0]?.src||o.orig}
async function mediaGrab(url,max,signal,tell){const r=await fetch(url,{signal});if(!r.ok)throw Error('這個檔案現在拿不到，請稍後再試。');const all=+r.headers.get('content-length')||0,big='檔案超過 '+max/1e6+' MB，請到原始頁面下載後剪短再上傳。';if(all>max){r.body.cancel();throw Error(big)}
 const rd=r.body.getReader(),bits=[];let n=0,t=0;for(;;){const {done,value}=await rd.read();if(done)break;bits.push(value);n+=value.length;if(n>max){rd.cancel();throw Error(big)}if(performance.now()-t>200){t=performance.now();tell('下載中 '+(all?Math.round(n/all*100)+'%':bytes(n)))}}return new Blob(bits,{type:r.headers.get('content-type')||''})}
async function mediaKeep(o,f,signal,tell){
 const m={id:'a'+Date.now().toString(36),from:o.from,of:o.id,kind:o.kind,name:(o.name+(f&&!/^\s*$/.test(f.name)&&o.kind==='audio'?'，'+f.name.split('/').pop().replace(/\.\w+$/,''):'')).slice(0,120),by:o.by.slice(0,240),lic:o.lic.name,tell:o.lic.tell,ok:o.lic.ok,licUrl:o.licUrl,page:o.page,thumb:o.thumb};if(!o.lic.copy)return m
 let u;if(o.from==='archive'){m.orig=iaFile(o.id,f.name);u=iaFile(o.id,f.name,'cors')}else{m.orig=o.orig;if(o.kind==='image'){u=o.orig;if(o.w>1920||!/jpeg|png|webp/.test(o.mime)){const j=await getJson(commonsApi+new URLSearchParams({prop:'imageinfo',iiprop:'url',iiurlwidth:String(Math.min(1920,/svg/.test(o.mime)?1920:o.w)),titles:o.id}),signal);u=j.query.pages[0].imageinfo[0].thumburl}}else u=mediaCut(o)}
 const blob=await mediaGrab(u,o.kind==='video'?200e6:60e6,signal,tell);tell('整理中')
 if(o.kind==='audio'){const a=new Audio(URL.createObjectURL(blob)),ok=await new Promise(r=>{a.onloadedmetadata=()=>r(true);a.onerror=()=>r(false);setTimeout(()=>r(false),9000)});if(!ok)throw Error('這個瀏覽器不能播放這個聲音檔。');m.secs=isFinite(a.duration)?a.duration:o.secs;URL.revokeObjectURL(a.src);if(signal.aborted)return null;m.file=await keepBlob(blob);return m}
 if(o.kind==='image'&&blob.size<6e6){try{(await createImageBitmap(blob)).close()}catch{throw Error('這張圖片讀不出來，請換一張。')}if(signal.aborted)return null;m.still=await keepBlob(blob);return m}
 const got=await takeFile(new File([blob],'x',{type:blob.type||(o.kind==='image'?'image/jpeg':'video/mp4')}));if(!got)throw Error('這個瀏覽器讀不出這個檔案，請換一個。');if(signal.aborted)return null;m.still=got.still;if(got.film){m.film=got.film;m.secs=o.secs||f?.secs||0}return m
}
// ---- credits
const creditOf=m=>({from:m.from,name:m.name,by:m.by,lic:m.lic,licUrl:m.licUrl,page:m.page})
const creditLine=c=>'《'+c.name+'》，'+c.by+'，'+c.lic+(/^http/.test(c.licUrl||'')?'（'+c.licUrl+'）':'')+'，'+mediaFrom[c.from]+'，'+c.page
const creditFrom=it=>{const c=it.credit;return c?'<div><dt>原作者</dt><dd>'+esc(c.by)+'</dd></div><div><dt>授權</dt><dd>'+(/^https?:/.test(c.licUrl||'')?'<a href="'+esc(c.licUrl)+'" target="_blank" rel="noopener">'+esc(c.lic)+'</a>':esc(c.lic))+'</dd></div><div><dt>來源</dt><dd><a href="'+esc(c.page)+'" target="_blank" rel="noopener">'+mediaFrom[c.from]+'：'+esc(c.name)+'</a></dd></div>':''}
function creditsShown(){const m=state.museum,all=shown().filter(i=>i.credit).map(i=>i.credit);if(m.music?.credit)all.push(m.music.credit);return [...new Map(all.map(c=>[c.page+c.name,c])).values()]}
function creditsOpen(){openForm('素材出處','<ul class="mzCred">'+creditsShown().map(c=>'<li><b>'+esc(c.name)+'</b><dl>'+creditFrom({credit:c})+'</dl></li>').join('')+'</ul>','關閉',async()=>{})}
async function creditCopy(list,b){const t=list.map(creditLine).join('\n'),was=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='已複製'}catch{openForm('出處文字','<textarea rows="9" readonly>'+esc(t)+'</textarea>','關閉',async()=>{});$('form').querySelector('textarea').select();return}setTimeout(()=>b.isConnected&&(b.textContent=was),1800)}
// ---- the library in the side panel
function mediaPane(p){
 const list=state.media||[];p.innerHTML='<form class="mzGo"><input type="search" maxlength="80" aria-label="素材關鍵字" placeholder="找圖片、影片、聲音"><button class="main">搜尋</button></form><p class="small">來自 Wikimedia Commons 和 archive.org，作者、授權和連結會一起帶進來。</p>'+(list.length?'<ul class="items mzLib">'+list.map((m,i)=>'<li><button class="pic'+(m.kind==='audio'?' txt':'')+'" data-i="'+i+'" tabindex="-1" aria-hidden="true">'+(m.kind==='audio'?icons.wave:'<img alt="" loading="lazy" src="'+esc(src(m.still)||m.thumb)+'">')+'</button><button class="nm" data-i="'+i+'"><b>'+esc(m.name)+'</b><span><i>'+mediaKinds[m.kind]+(m.secs?' '+clock(m.secs):'')+'</i><i class="'+(m.ok?'':'warn')+'">'+esc(m.lic)+'</i></span></button></li>').join('')+'</ul><button class="line" data-cred>複製全部出處</button><p class="small">做影片時，貼在片尾或說明欄。</p>':'')
 p.querySelector('form').onsubmit=e=>{e.preventDefault();mediaOpen(p.querySelector('input').value.trim())};p.querySelectorAll('.mzLib [data-i]').forEach(b=>b.onclick=()=>mediaCard(list[+b.dataset.i]));p.querySelector('[data-cred]')?.addEventListener('click',e=>creditCopy(list,e.currentTarget))
}
function mediaCard(m){
 const file=m.film||m.file||m.still,see=m.film?'<video controls playsinline poster="'+esc(src(m.still))+'" src="'+esc(src(m.film))+'"></video>':m.file?'<audio controls src="'+esc(src(m.file))+'"></audio>':m.still||m.thumb?'<img alt="" src="'+esc(src(m.still)||m.thumb)+'">':''
 openForm(m.name,'<div class="mzPic">'+see+'</div><dl>'+creditFrom({credit:m})+'</dl><p class="'+(m.ok?'small':'warn')+'">'+esc(m.tell)+'</p><div class="mzActs">'+(file?'<button type="button" class="line" data-down>下載</button>':'')+(m.orig?'<a class="line" target="_blank" rel="noopener" href="'+esc(m.orig)+'">開啟原檔</a>':'')+'<button type="button" class="line" data-cred>複製出處</button><button type="button" class="bad" data-gone>移除</button></div>',!file?'關閉':m.kind==='audio'?'當背景音樂':'放進展廳',async()=>{if(!file)return
  if(m.kind==='audio'){state.museum.music={file:m.file,secs:m.secs,name:m.name,credit:creditOf(m)};save();say('已設成這個展覽的背景音樂');return}
  const it={...structuredClone(blank),id:'u'+Date.now().toString(36),name:m.name.slice(0,80),kind:'其他',own:'cite',open:true,still:m.still,...(m.film?{film:m.film}:{}),credit:creditOf(m)};state.items.push(it);save();tab='items';museumDraw();setTimeout(()=>editItem(it))},'mzCard')
 const f=$('form');f.querySelector('[data-cred]').onclick=e=>creditCopy([m],e.currentTarget)
 f.querySelector('[data-down]')?.addEventListener('click',async()=>{const b=await (await fetch(src(file))).blob(),a=document.createElement('a'),ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/webm':'webm','audio/mpeg':'mp3'}[b.type.split(';')[0]]||(m.orig||'').split('?')[0].split('.').pop();a.href=URL.createObjectURL(b);a.download=m.name.replace(/[\\/:*?"<>|]/g,' ').slice(0,80)+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})
 f.querySelector('[data-gone]').onclick=e=>{const b=e.currentTarget;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='確定移除';return}state.media=state.media.filter(x=>x!==m);save();for(const k of [m.still,m.film,m.file])if(k?.startsWith('kv:')&&!JSON.stringify(state).includes(k))kv('readwrite',s=>s.delete(k.slice(3))).catch(()=>{});f.close();paneDraw()}
}
