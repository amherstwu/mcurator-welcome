// Brings a member's own iNaturalist observations into the collection: by login through the public API, or from the CSV that
// iNaturalist lets them export. Read only; nothing is sent back. Places stay as coarse as iNaturalist shows them.
'use strict'
const inatKind={Plantae:'植物',Insecta:'昆蟲'},inatAnimal=/^(Animalia|Aves|Mammalia|Reptilia|Amphibia|Actinopterygii|Mollusca|Arachnida)$/
const inatLic=c=>!c?'保留所有權利':c==='cc0'?'CC0':c.toUpperCase().replace(/^CC-/,'CC ')
const inatPlain=h=>new DOMParser().parseFromString(String(h||''),'text/html').body.textContent.trim().slice(0,800)
const inatSize=(u,s)=>u.replace(/\/(square|small|medium|large|original)\.(\w+)/,'/'+s+'.$2')
const inat={list:[],picked:new Set(),login:'',total:0,last:0,own:0}
const inatHas=id=>state.items.some(i=>i.inat===String(id))
const fromApi=o=>({id:String(o.id),name:o.taxon?.preferred_common_name||o.taxon?.name||'未鑑定的觀察',sci:o.taxon?.name||'',group:o.taxon?.iconic_taxon_name,on:o.observed_on||'',place:o.place_guess||'',at:o.location?o.location.split(',').map(Number):null,obscured:!!o.obscured,story:inatPlain(o.description),research:o.quality_grade==='research',pics:(o.photos||[]).map(p=>({u:p.url,lic:p.license_code,by:p.attribution}))})
async function inatPage(){
 const q=new URLSearchParams({user_login:inat.login,photos:'true',per_page:'60',order_by:'id',order:'desc',locale:'zh-TW'});if(inat.last)q.set('id_below',inat.last)
 const r=await fetch('https://api.inaturalist.org/v1/observations?'+q);if(r.status===422)throw Error('找不到「'+inat.login+'」這個帳號，請確認拼字。');if(!r.ok)throw Error('iNaturalist 現在沒有回應，請稍後再試，或改用匯出檔。')
 const j=await r.json();if(!inat.last)inat.total=j.total_results;for(const o of j.results){inat.list.push(fromApi(o));inat.last=o.id}return j.results.length
}
// A CSV reader that understands quotes, commas and line breaks inside a field.
function csvRows(t){const out=[];let row=[],f='',q=false;t=t.replace(/^\uFEFF/,'');for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f='';if(row.length>1||row[0])out.push(row);row=[]}else f+=c}if(f||row.length){row.push(f);out.push(row)}const h=out.shift()||[];return out.map(r=>Object.fromEntries(h.map((k,i)=>[k.trim(),r[i]??''])))}
function fromCsv(t){const rows=csvRows(t);if(!rows.length||!('id' in rows[0])||!('scientific_name' in rows[0]))throw Error('這不像 iNaturalist 的匯出檔：需要 id 與 scientific_name 欄位。')
 // private_latitude and private_longitude, which only the owner's export has, are left out on purpose.
 return rows.filter(r=>/^https:\/\//.test(r.image_url||'')).map(r=>({id:r.id,name:r.common_name||r.species_guess||r.scientific_name||'未鑑定的觀察',sci:r.scientific_name,group:r.iconic_taxon_name,on:r.observed_on||'',place:r.place_guess||'',at:r.latitude&&r.longitude?[+r.latitude,+r.longitude]:null,obscured:/true/i.test(r.coordinates_obscured||''),story:inatPlain(r.description),research:r.quality_grade==='research',pics:[{u:r.image_url,lic:(r.license||'').toLowerCase()||null,by:r.user_login?'(c) '+r.user_login:''}]}))}
function inatStart(){
 Object.assign(inat,{list:[],picked:new Set(),login:'',total:0,last:0});let rows=null
 openForm('從 iNaturalist 匯入','<p>把你過去的觀察帶進收藏：照片、學名、日期、地點和說明。iNaturalist 上的原始紀錄不會被更動。</p><label>iNaturalist 帳號<input name="login" maxlength="120" autocomplete="off" placeholder="帳號名稱，或個人頁網址"></label><label>或上傳匯出檔（CSV）<input name="csv" type="file" accept=".csv,text/csv"></label><fieldset><label class="check"><input type="checkbox" name="mine" required><span><b>這是我自己的帳號，照片是我拍的</b>示範版靠你自己確認。正式版會改用 iNaturalist 登入驗證，規劃中。</span></label></fieldset><p class="none" id="inatErr" role="alert"></p>','讀取我的觀察',async d=>{
  try{if(d.csv?.size){if(d.csv.size>40e6)throw Error('檔案超過 40 MB，請在 iNaturalist 分批匯出。');inat.list=fromCsv(await d.csv.text());inat.total=inat.list.length}else{inat.login=d.login.replace(/^.*\/(people|users)\//,'').replace(/[/?#].*$/,'').replace(/^@/,'').trim();if(!inat.login)throw Error('請輸入帳號，或選一個匯出檔。');await inatPage()}
   if(!inat.list.length)throw Error('沒有讀到附照片的觀察。');inatChoose()}
  catch(e){const f=$('form').querySelector('form'),x=$('inatErr');x.textContent=e instanceof TypeError?'連不到 iNaturalist，請確認網路，或改用匯出檔。':e.message;f.querySelector('.main').disabled=false;$('form').close=()=>{delete $('form').close}}
 })
}
let inatView=120
function inatChoose(){inatView=120
 const d=$('form'),box=document.createElement('form');box.innerHTML='<button type="button" class="x" aria-label="關閉">×</button><h2>選擇要匯入的觀察</h2><p id="inatSum"></p><div class="acts"><button type="button" class="line" data-allin>全選</button><button type="button" class="line" data-res>只選研究等級</button><button type="button" class="line" data-none>全部取消</button></div><div class="choose inat"></div><button type="button" class="line" data-more>再讀取 60 筆</button><fieldset><label class="check"><input type="checkbox" name="open"><span><b>匯入後公開</b>不勾選時只有你看得到，之後可以逐件公開。</span></label></fieldset><p class="small">產地沿用 iNaturalist 公開的精度，並只保留到約 10 公里。</p><div class="acts"><button class="main"></button></div>'
 d.replaceChildren(box);const grid=box.querySelector('.inat'),main=box.querySelector('.main'),more=box.querySelector('[data-more]')
 const sum=()=>{const n=inat.picked.size;main.textContent=n?'匯入 '+n+' 件':'先選幾件';main.disabled=!n;box.querySelector('#inatSum').textContent='共 '+inat.total+' 筆附照片的觀察，已列出 '+Math.min(inatView,inat.list.length)+' 筆。'}
 const draw=()=>{const s=inat.list.slice(0,inatView);grid.innerHTML=s.map(o=>{const had=inatHas(o.id);return '<label'+(had?' class="had"':'')+'><input type="checkbox" value="'+esc(o.id)+'"'+(inat.picked.has(o.id)?' checked':'')+(had?' disabled':'')+'><img alt="" loading="lazy" src="'+esc(inatSize(o.pics[0].u,'small'))+'"><span><b>'+esc(o.name)+'</b><em>'+esc(o.sci)+'</em><small>'+(had?'已匯入':esc(o.on)+(o.research?'，研究等級':''))+'</small></span></label>'}).join('');grid.querySelectorAll('input').forEach(i=>i.onchange=()=>{i.checked?inat.picked.add(i.value):inat.picked.delete(i.value);sum()});more.hidden=inat.login?inat.list.length>=inat.total:inatView>=inat.list.length;more.textContent=inat.login?'再讀取 60 筆':'再列出 120 筆';sum()}
 const pick=f=>{inat.picked=new Set(inat.list.slice(0,inatView).filter(o=>f(o)&&!inatHas(o.id)).map(o=>o.id));draw()}
 box.querySelector('[data-allin]').onclick=()=>pick(()=>true);box.querySelector('[data-res]').onclick=()=>pick(o=>o.research);box.querySelector('[data-none]').onclick=()=>pick(()=>false);box.querySelector('.x').onclick=()=>d.close()
 more.onclick=async()=>{more.disabled=true;try{if(inat.login){await inatPage();inatView=inat.list.length}else inatView+=120}catch(e){say(e.message)}more.disabled=false;draw()}
 box.onsubmit=async e=>{e.preventDefault();main.disabled=true;let stop=false,done=0,linked=0;const todo=inat.list.filter(o=>inat.picked.has(o.id)&&!inatHas(o.id)),open=box.elements.open.checked;box.querySelectorAll('button.line,input').forEach(b=>b.disabled=true);d.addEventListener('close',()=>stop=true,{once:true})
  let hung=0;const made=[];const one=async(o,n)=>{const p=o.pics[0],big=inatSize(p.u,'large');let still=big,kept=false
   // Only openly licensed photos may be copied by another site; the rest stay on iNaturalist and are shown from there.
   if(p.lic)try{const r=await fetch(big);if(r.ok){still=await keepBlob(await r.blob());kept=true}}catch{}
   if(!kept)linked++;const [lat,lon]=o.at?o.at.map(v=>Math.round(v*10)/10):[null,null]
   made[n]={...structuredClone(blank),id:'n'+o.id,inat:o.id,name:o.name.slice(0,80),sci:o.sci,kind:inatKind[o.group]||(inatAnimal.test(o.group)?'動物':'其他'),own:'photo',still,age:o.on,place:(o.place+(o.obscured?'（iNaturalist 已模糊產地）':'')).slice(0,160),lat,lon,land:lat==null?'':inLand(lat,lon),story:o.story,open,lic:inatLic(p.lic),by:p.by||'',linked:!kept,research:o.research};done++;main.textContent='匯入中 '+done+' / '+todo.length}
  const q=todo.map((o,n)=>[o,n]);await Promise.all([0,1,2].map(async()=>{while(q.length&&!stop)await one(...q.shift())}))
  for(const i of made.filter(Boolean)){if(inatHas(i.inat))continue;i.hang=hung<12;hung++;state.items.push(i)}save();if(d.open)d.close();museumDraw();pins();say('已匯入 '+done+' 件');if(done)inatDone(done,linked)
 };draw();if(!d.open)d.showModal();d.scrollTop=0
}
function inatDone(n,linked){openForm('已匯入 '+n+' 件','<p>'+(n>12?'前 12 件已經掛進展廳，其他的在收藏清單裡，編輯時可以選擇掛上。':'都已經掛進展廳。')+'每一件都保留原作者、授權和 iNaturalist 原始紀錄的連結。</p>'+(linked?'<p>其中 '+linked+' 件的照片設為「保留所有權利」，iNaturalist 不允許其他網站複製，所以先從那裡顯示。編輯時可以換上你手邊的原檔。</p>':''),'看看我的收藏',async()=>{})}
// The line under a piece that says where it came from.
const inatFrom=i=>i.inat?'<div><dt>來源</dt><dd><a href="https://www.inaturalist.org/observations/'+encodeURIComponent(i.inat)+'" target="_blank" rel="noopener">iNaturalist 觀察紀錄</a>'+(i.research?'，研究等級':'')+'</dd></div><div><dt>照片授權</dt><dd>'+esc(i.lic)+(i.by?'<br><small>'+esc(i.by)+'</small>':'')+'</dd></div>':''
