// The shared globe in deep time. The same open data as the homepage: PALEOMAP PaleoDEMs (Scotese & Wright 2018) for land and sea,
// PALEOMAP plate model for where each fossil lay, Scotese et al. (2021) for temperature. ICS chart v2024/12 for the periods and their colours.
'use strict'
const past={t:0,data:null,names:[],climate:null,play:0}
const pastEnd=538.8
const pastPeriods=[[0,2.58,'第四紀','#f9f97f'],[2.58,23.04,'新近紀','#ffe619'],[23.04,66,'古近紀','#fd9a52'],[66,143.1,'白堊紀','#7fc64e'],[143.1,201.4,'侏羅紀','#34b2c9'],[201.4,251.9,'三疊紀','#9a4aa9'],[251.9,298.9,'二疊紀','#f04028'],[298.9,358.9,'石炭紀','#67a599'],[358.9,419.6,'泥盆紀','#cb8c37'],[419.6,443.1,'志留紀','#b3e1b6'],[443.1,486.9,'奧陶紀','#009270'],[486.9,538.8,'寒武紀','#7fa056']]
const pastPeriod=t=>pastPeriods.find(q=>t>=q[0]&&t<q[1])||pastPeriods.at(-1),pastX=t=>Math.sqrt(t/pastEnd)*100
const pastWords=t=>t>430?'勞倫、波羅的與岡瓦納各自分開':t>335?'勞俄大陸與岡瓦納靠攏':t>175?'陸地合成盤古大陸':t>100?'盤古大陸裂開':t>50?'大西洋變寬，印度往北漂':t>2.6?'印度撞上亞洲':'大陸已接近今天的位置'
const pastSlice=t=>{const a=past.data.ages;let k=0;while(k<a.length-2&&a[k+1]<=t)k++;return [k,Math.min(1,Math.max(0,(t-a[k])/(a[k+1]-a[k])))]},pastNear=t=>past.data.ages.reduce((b,a,i,A)=>Math.abs(a-t)<Math.abs(A[b]-t)?i:b,0)
const pastMix=(p,q,m)=>{const a=[],b=[];toXYZ(p[1],p[0],a);toXYZ(q[1],q[0],b);const v=a.map((x,n)=>x+(b[n]-x)*m),l=Math.hypot(...v)||1;return [Math.asin(v[2]/l)*180/Math.PI,Math.atan2(v[1],v[0])*180/Math.PI]}
function findAt(f,t){if(t<.5||!f.tr)return [f.la,f.lo];const [n,m]=pastSlice(t),k=n-(f.k||0),z=f.tr.length-1,c=x=>f.tr[Math.min(z,Math.max(0,x))];return pastMix(c(k),c(k+1),m)}
const pastFinds=t=>{const [a,b]=pastPeriod(t);return finds.filter(f=>f.a>=1&&f.a>=a&&f.a<b)}
// Names of the old continents and oceans at age t.
const pastLabels=t=>{if(t<1||!past.data)return [];const [k,m]=pastSlice(t);return past.names.filter(o=>t<=o.from&&t>=o.to).map(o=>{const p=o.at[k],q=o.at[k+1];return !p&&!q?null:{n:o.n,sea:o.sea,at:p&&q?pastMix(p,q,m):p||q}}).filter(Boolean)}
let pastWait=null
async function pastSet(t,by){
 t=Math.min(pastEnd,Math.max(0,t));if(t<1)t=0;if(by!=='play')past.play=0;past.t=t
 if(t&&!past.data){pastWait||=Promise.all(['paleo','paleo-names','paleo-climate'].map(n=>fetch('data/'+n+'.json').then(r=>r.json())));[past.data,past.names,past.climate]=await pastWait;if(past.t!==t)return}
 $('when').classList.toggle('back',t>0);$('land').classList.toggle('back',t>0);const r=$('whenRange'),[a,b,n]=pastPeriod(t);if(by!=='range')r.value=Math.round(pastX(t)*10)
 const ago=t<10?t.toFixed(1):String(Math.round(t));$('whenName').textContent=t?n:'現代';$('whenAge').textContent=t?ago+' 百萬年前':'拖曳看大陸移動';r.setAttribute('aria-valuetext',t?n+'，'+ago+' 百萬年前':'現代')
 $('whenFact').textContent=t?pastWords(t)+'。全球均溫約 '+Math.round(past.climate.gmst[pastNear(t)])+' °C，'+(past.climate.ice[pastNear(t)]>=5?'有大陸冰蓋。':'沒有大型冰蓋。'):''
 $('whenPlay').textContent=past.play?'Ⅱ':'▶';$('whenPlay').setAttribute('aria-label',past.play?'暫停':'自動回溯到寒武紀')
 if(G)G.past(t);if(by!=='quiet'){if(!t)countryPick(true);else{closeSheet();pins();const k=a+'';if($('landCount').dataset.k!==k){$('landCount').dataset.k=k;const f=pastFinds(t);$('landCount').textContent=f.length?n+'的化石紀錄有 '+f.length+' 筆，點在當時的位置上。':'館藏範例裡還沒有'+n+'的化石。';landFill([],f)}}}
 if(!t)delete $('landCount').dataset.k
}
function pastPlay(){if(past.play){past.play=0;pastSet(past.t);return}const from=past.t>pastEnd-2?0:pastX(past.t)/100,t0=performance.now(),dur=22000*(1-from)+300,id=past.play=t0
 const step=now=>{if(past.play!==id)return;const k=Math.min(1,(now-t0)/dur);if(k===1)past.play=0;pastSet(Math.max(1.01,pastEnd*(from+(1-from)*k)**2),'play');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function pastSetup(){
 $('whenBar').innerHTML=pastPeriods.map(([a,b,n,c])=>'<button data-t="'+(a+b)/2+'" title="'+n+'，'+a+' 到 '+b+' 百萬年前" style="left:'+pastX(a)+'%;width:'+(pastX(b)-pastX(a))+'%;--c:'+c+'"><span>'+n.slice(0,2)+'</span></button>').join('')
 $('whenBar').querySelectorAll('button').forEach(b=>b.onclick=()=>pastSet(+b.dataset.t));$('whenRange').oninput=e=>pastSet(pastEnd*(e.target.value/1000)**2,'range');$('whenPlay').onclick=pastPlay;$('whenNow').onclick=()=>pastSet(0)
 $('whenWhy').onclick=()=>openForm('大陸位置怎麼來的','<p>海陸分布與高程採用 PALEOMAP 古地形（Scotese 與 Wright，2018，CC BY 4.0），化石當時的位置由同一套板塊模型計算，均溫取自 Scotese 等人（2021）。年代界線依國際地層委員會 2024 年 12 月版。</p><p>年代越老，不同模型的差異越大。約兩億年前以前的洋底多已隱沒，古生代大陸的經度也很難由古地磁決定，那些畫面屬於推估。地表顏色是示意。</p>','知道了',async()=>{})
}
