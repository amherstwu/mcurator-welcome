// The draft rule book: SAT certification and benefits, and lending to research units. Each rule says where it comes
// from: "spec" is already in the project's SAT documents, "user" was decided by the owner, "new" is proposed here.
'use strict'
const from={spec:'現有規格',user:'你已決定',new:'新擬'}
const satLevels=[['V0','已申報','只有持有人自己填的資料。','持有人'],['V1','文件齊備','至少一份原始文件或原始影像，由科學審查者確認。還沒有判斷真偽。','科學審查者'],['V2','學術支持','指定的科學審查者看過證據，支持目前的鑑定。','科學審查者'],['V3','實物確認','在 V2 之上，由保管查核者親眼確認實物。確認有期限，過期就退回 V2。','保管查核者']]
const ruleBook=[
 {id:'sat',title:'SAT 認證與權益規則',lead:'想交易才需要。只分享、展示或出借的人，可以完全不用。',parts:[
  ['基本原則',[
   ['S1','user','SAT 是自願的。只有要交易或販售的標本才需要審核，其他功能不受影響。'],
   ['S2','spec','一件標本只有一個編號。廢止後編號不會再給別人用。'],
   ['S3','spec','護照、認證、保管紀錄和權益憑證是四件不同的事，任何一項都不等於法律上的所有權，也不是出口許可。'],
   ['S4','spec','紀錄只增加、不覆蓋。寫錯時新增一筆更正，舊的仍然看得到。']]],
  ['四級認證','levels',[
   ['S5','spec','只有 V2 和 V3 可以顯示為「已認證」。等級由審查結果計算，任何人都不能直接調高。'],
   ['S6','spec','真偽、來源、法律、保管分開審查，互不代替。真偽通過，不代表可以交易。'],
   ['S7','spec','只有 AI 產生或處理過的影像時，不能通過真偽審查。'],
   ['S8','spec','物種不確定很正常。可以只鑑定到屬或科，也可以用 cf.、aff.、sp. 註明。']]],
  ['誰來審查',[
   ['S9','spec','審查者只能在自己的專長、機構和範圍內簽署。科學、來源、法律、保管各由不同角色負責。'],
   ['S10','spec','已簽署的結論不能修改。要改變結論，必須另做一次審查。'],
   ['S11','spec','法律審查只對寫明的國家、交易類型、範圍和期限有效，過期或換了用途就要重審。'],
   ['S12','spec','任何認證者或原登錄者都能提出異議。登錄者不能自己駁回別人的異議，重大異議會先停止上架。']]],
  ['交易與移轉',[
   ['S13','spec','上架前必須具備：來源紀錄、來源或法律文件、該範圍的法律審查、保存狀況與修補說明，而且沒有進行中的重大異議。'],
   ['S14','spec','核准上架的人不能是賣家。一件標本同一時間只能有一筆上架。'],
   ['S15','spec','交易順序：成立、付款、寄出、送達、驗收、結算。驗收不符可以提出爭議、退貨或退款。'],
   ['S16','spec','護照移轉要現任持有人和移轉代理都簽署，並附上結算證明。平台不能替持有人轉走，遺失金鑰時也一樣。']]],
  ['權益憑證',[
   ['S17','spec','共有五種：展覽入場、研究活動、數位模型授權、博物館支持者，以及不可轉讓的證書。'],
   ['S18','spec','發行時就寫定數量上限、期限、能否轉讓、可用次數和能否撤銷，之後不能更改。'],
   ['S19','spec','持有權益不代表擁有標本。數位模型授權也不會轉移著作權。'],
   ['S20','spec','權益憑證不承諾獲利、保本或變現，不能當成投資商品宣傳。']]]]},
 {id:'loan',title:'出借給研究單位',lead:'標本可以離開，所有權不會。四種模式從風險最低的開始選。',parts:[
  ['四種出借模式','modes',[
   ['L1','user','不論哪一種模式，所有權都屬於持有人。借用、研究或發表都不會改變。'],
   ['L2','new','先從遠端研究開始。遠端資料回答不了的問題，才申請到場觀察或借出實物。']]],
  ['申請與同意',[
   ['L3','new','申請要寫明研究單位、負責人、研究目的、方法、期間、保存環境和預計成果。獨立研究者要有一位機構聯絡人，才能借出實物。'],
   ['L4','new','持有人可以同意、婉拒或要求補充，不需要說明理由。14 天沒有回覆，申請自動結束。'],
   ['L5','new','同一時間只能有一件實物借用。遠端資料可以同時提供多人使用。']]],
  ['交付與保管',[
   ['L6','new','寄出和歸還時，雙方各拍一組狀況照片，並記錄既有的裂紋和修補。兩組照片就是判斷損傷的依據。'],
   ['L7','new','出發前先寫定約定價值。運費和全程保險由借用單位負擔。'],
   ['L8','new','借用單位不能轉借、抵押、出售或移到約定地點以外。'],
   ['L9','new','清修、翻模、切片、同位素取樣，每一次都要另外取得書面同意。'],
   ['L10','new','跨國借用要先確認雙方國家的出口、進口和文化資產規定，文件齊全才寄出。']]],
  ['研究成果',[
   ['L11','new','發表時註明標本編號、持有人和出借資訊。持有人可以選擇匿名。'],
   ['L12','new','有實質研究貢獻的收藏家列為作者。只提供標本時列在致謝。'],
   ['L13','new','掃描和量測資料要交一份給持有人，並存回標本紀錄。研究者可以要求延後公開，最長 12 個月。'],
   ['L14','new','持有人不能因為不喜歡結論而要求修改或撤回研究。物種鑑定結果改變也要如實記錄。'],
   ['L15','new','投稿前先確認期刊與學會的規定。有些不接受私人持有的標本。是否轉入公共典藏由持有人自己決定，不能作為出借的條件。']]],
  ['歸還與意外',[
   ['L16','new','歸還後 7 天內驗收。驗收完成，借用才算結束。'],
   ['L17','new','損傷或遺失要在 48 小時內通知，並依約定價值賠償。'],
   ['L18','new','持有人可以提前召回，短期出借給 14 天準備，長期寄存給 60 天。'],
   ['L19','new','標本在借用期間轉讓時，新持有人要承接原本的約定，直到期滿。'],
   ['L20','spec','出借和歸還都寫入標本的來源履歷。平台沒有處分標本的權力，也不會代替持有人決定。']]]]}]
const loanModes=[['scan','遠端研究','照片、3D 模型、斷層資料','持有人手上','不限'],['visit','到場觀察','量測、拍照、非接觸檢查','持有人手上','約定的時段'],['loan','短期出借','需要實驗室設備的研究','借用單位','90 天，可延長一次'],['deposit','長期寄存','持續研究或公開展示','借用單位','1 至 5 年，每年確認一次']]
// Decided by the owner on 2026-12-24.
const policies=[['Q1','收費','分享、展示和出借都免費。只有交易才收費。'],['Q2','審查者','先邀請大學或博物館的研究人員擔任，並公開姓名與專長。'],['Q3','審查費','由想交易的賣家支付。不論通過與否，金額都一樣，避免影響結果。'],['Q4','出借獎勵','完成出借可以得到公開貢獻，不給現金，避免變成出租標本。'],['Q5','名稱','一律稱為「權益憑證」，不使用「權證」。權證在臺灣是一種金融商品，容易讓人誤會。']]
const ruleOpen=new Set(['sat基本原則'])
function rulesDraw(){
 const marks=state.marks||(state.marks={}),row=([id,src2,text])=>{const m=marks[id];return '<li id="r-'+id+'" class="'+(m!=null?'marked':'')+'"><i>'+id+'</i><div><p>'+text+'</p>'+(m!=null?'<textarea data-note="'+id+'" rows="2" aria-label="'+id+' 要怎麼改" placeholder="要怎麼改？">'+esc(m)+'</textarea>':'')+'</div><span class="src '+src2+'">'+from[src2]+'</span><button class="line" data-mark="'+id+'">'+(m!=null?'取消':'要修改')+'</button></li>'}
 const extra={levels:'<div class="levels">'+satLevels.map(([k,n,t,w],i)=>'<div style="--h:'+(i+1)+'"><b>'+k+'</b><h4>'+n+'</h4><p>'+t+'</p><span>'+w+'</span></div>').join('')+'</div>',modes:'<div class="modes"><table><thead><tr><th>模式</th><th>適合</th><th>標本在哪裡</th><th>期限（新擬）</th></tr></thead><tbody>'+loanModes.map(([k,n,a,b,c])=>'<tr><th>'+n+'</th><td>'+a+'</td><td>'+b+'</td><td>'+c+'</td></tr>').join('')+'</tbody></table></div>'}
 $('ruleBody').innerHTML=ruleBook.map(b=>'<section class="book" id="b-'+b.id+'"><h2>'+b.title+'</h2><p>'+b.lead+'</p>'+b.parts.map(p=>{const ex=typeof p[1]==='string'?p[1]:'',rows=p[ex?2:1];const marked=rows.filter(q=>q[0] in marks).length;return '<details class="part" data-part="'+b.id+p[0]+'"'+(ruleOpen.has(b.id+p[0])||marked?' open':'')+'><summary><h3>'+p[0]+'</h3><span>'+rows.length+' 條</span></summary>'+(ex?extra[ex]:'')+'<ol class="rules">'+rows.map(row).join('')+'</ol></details>'}).join('')+'</section>').join('')+'<section class="book" id="b-ask"><h2>平台方針</h2><ol class="rules">'+policies.map(([id,q,a])=>row([id,'user',  '<b>'+q+'</b><br>'+a])).join('')+'</ol></section>'
 const n=Object.keys(marks).length;$('ruleCount').textContent=n?'已標記 '+n+' 條要修改':'還沒有標記';$('ruleCopy').disabled=!n
 $('ruleBody').querySelectorAll('[data-part]').forEach(d=>d.ontoggle=()=>d.open?ruleOpen.add(d.dataset.part):ruleOpen.delete(d.dataset.part))
 $('ruleBody').querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{const k=b.dataset.mark;if(k in marks){if(marks[k]&&b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='清除意見？';return}delete marks[k]}else marks[k]='';save();const y=scrollY;rulesDraw();scrollTo(0,y);$('ruleBody').querySelector('[data-note="'+k+'"]')?.focus({preventScroll:true})})
 $('ruleBody').querySelectorAll('[data-note]').forEach(t=>t.oninput=()=>{marks[t.dataset.note]=t.value;save()})
 $('ruleCopy').onclick=async()=>{const all=[...ruleBook.flatMap(b=>b.parts.flatMap(p=>p.at(-1))),...policies.map(([id,q,a])=>[id,'',q+'：'+a])],t='規則修改意見\n'+all.filter(r=>r[0] in marks).map(r=>r[0]+' '+r[2]+'\n→ '+(marks[r[0]]||'要修改，尚未寫明')).join('\n\n');try{await navigator.clipboard.writeText(t);say('修改意見已複製')}catch{openForm('修改意見','<label>請全選複製<textarea rows="14">'+esc(t)+'</textarea></label>','關閉',()=>{})}}
}
