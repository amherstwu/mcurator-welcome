// Example collection of the ORIGIN page and the store on this device. Nothing here is sent anywhere.
'use strict'
// Names say what can be seen or what the holder told us. The holder gave species and place of the teeth on 2026-12-24:
// megalodon, off Florida. Which coast is not known, so the globe shows an area (rough, in km), never a point.
const filmOf=n=>({film:'films/'+n+'.mp4',still:'films/'+n+'.jpg'})
const blank={sci:'',place:'',lat:null,lon:null,rough:0,age:'',size:'',got:'',papers:'',story:'',open:false,study:[],edit:'me',sat:false,talk:[],edits:[],ai:[]}
const offFlorida={place:'美國佛羅里達州外海',lat:27.6,lon:-82.4,rough:330,land:'US'},meg={...offFlorida,sci:'Otodus megalodon',age:'中新世至上新世（物種生存年代，這一件的地層未定）'}
const exampleItems=[
 ['i1555','灰藍色巨齒鯊牙齒','齒冠幾乎完整，牙根保留黃褐色圍岩。',{...meg,back:'auto',open:true,study:['visit','scan','loan'],edit:'all',talk:[['示範研究者','能不能補上齒冠斜高和邊緣鋸齒的近照？我想和已發表的標本比較大小與鋸齒。'],['示範收藏家','下一支影片會放比例尺。']]}],
 ['i1556','齒冠有長裂紋的巨齒鯊牙齒','裂紋從齒尖一路延伸到牙根，琺瑯質邊緣有剝落。',{...meg,open:true,study:['visit','scan']}],
 ['i1777','深灰色巨齒鯊牙齒','齒冠略彎，背面比正面平。',{...meg}],
 ['i1778','黑色巨齒鯊牙齒','齒尖完整，牙根兩側對稱。',{...meg,open:true,study:['visit']}],
 ['i1779','細長的鯊魚牙齒','齒冠窄而高，和旁邊的三角形牙齒明顯不同。',{...offFlorida,open:true,study:['visit','scan','loan']}],
 ['i1780','強烈侵蝕的巨齒鯊牙齒','表面已經被溶蝕成孔洞，只剩輪廓。沒有人撿起來，它就會繼續消失。',{...meg,open:true,study:['visit','scan','loan'],edit:'all'}],
 ['i1781','帶白色附著物的巨齒鯊牙齒','深色琺瑯質上留著大片白色附著物，可能記錄了它在海底的經過。',{...meg,open:true,study:['scan']}],
 ['i1783','深色蛋化石','殼面有細密顆粒，斷面看得到殼的厚度。',{}],
 ['i1784','紅褐色圍岩的蛋化石','蛋殼碎片還貼在紅褐色圍岩上。',{open:true,study:['visit','scan'],talk:[['示範研究者','蛋殼的顯微切片可以判斷類別，但那是破壞性取樣，需要持有人另外同意。']]}]
].map(([id,name,story,more])=>({...structuredClone(blank),id,name,story,kind:'化石',own:'hold',...filmOf(id.slice(1)),...more,talk:(more.talk||[]).map(([who,text])=>({who,text,demo:true}))}))
const demoSolid={...structuredClone(blank),id:'i3d',name:'3D 牙齒示範',story:'拖曳它，從每個角度看。這是由公式產生的形體，用來示範 3D 展台，不是真實標本的掃描。',kind:'其他',own:'photo',open:true,still:'tex/demo3d.jpg',face:'model',model:{how:'demo',name:'示範形體',scale:1,known:true,marks:[]}},demoWall={id:'w1',type:'text',name:'從海底回到手上',text:'鯊魚一生不斷換牙。沉到海底、被沉積物蓋住的，才有機會變成化石。這裡的每一顆，都是有人彎下腰撿起來的。'}
const demoEra={id:'e1',type:'era',name:'中新世',text:'巨齒鯊的時代。那時陸地上，疏林與草原正在擴張。',scene:'era-miocene',ma:14,film:'/welcome/assets/era/era-miocene.mp4',still:'/welcome/assets/era/era-miocene.jpg'}
const demoOrder=a=>{const b=a.filter(x=>x!=='i3d');b.splice(2,0,'i3d');b.splice(4,0,'e1');return ['w1',...b]}
const freshState=()=>({v:1,seed:5,items:structuredClone([...exampleItems,demoSolid]),records:[],
 museum:{order:demoOrder(exampleItems.map(i=>i.id)),walls:[structuredClone(demoWall),structuredClone(demoEra)],title:'官方收藏館',intro:'佛羅里達外海的巨齒鯊牙齒，與蛋化石。',place:'hall',look:'night',room:{film:'films/1782.mp4',still:'films/1782.jpg',spots:[{t:.35,x:.5,y:.66,id:'i1780'},{t:2.35,x:.62,y:.48,id:'i1781'},{t:10.4,x:.46,y:.42,id:'i1556'}]}},
 loans:[{id:'L1',item:'i1555',who:'示範研究者',org:'示範大學古生物研究室',why:'量測齒冠與鋸齒，和已發表的標本比對。',how:'scan',days:30,path:'data',state:1,demo:true}],
 papers:[],role:'owner'})
let state=freshState()
const dbOpen=()=>new Promise((r,j)=>{const q=indexedDB.open('mcurator-origin-museum',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})
const kv=async(mode,fn)=>{const d=await dbOpen();return new Promise((r,j)=>{const t=d.transaction('kv',mode),q=fn(t.objectStore('kv'));t.oncomplete=()=>{r(q.result);d.close()};t.onerror=t.onabort=()=>{j(t.error);d.close()}})}
const blobURL={}
// Films and pictures the visitor adds are kept as files beside the state; items hold "blob:<key>".
async function keepBlob(blob){const k='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await kv('readwrite',s=>s.put(blob,k));blobURL['kv:'+k]=URL.createObjectURL(blob);return 'kv:'+k}
const src=u=>!u?'':u.startsWith('kv:')?blobURL[u]||'':u
let saveTimer=0
function save(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>kv('readwrite',s=>s.put(state,'state')).then(()=>say('已存在這台裝置')).catch(()=>say('這台裝置無法儲存，關閉頁面後會消失')),350)}
// A device that opened the page before the teeth were named gets the new facts, but nothing its user typed is replaced.
function reseed(){const was={i1555:'灰藍色鯊魚牙齒',i1556:'齒冠有長裂紋的鯊魚牙齒',i1777:'深灰色鯊魚牙齒',i1778:'黑色鯊魚牙齒',i1780:'強烈侵蝕的牙齒',i1781:'帶白色附著物的牙齒'},f=freshState()
 for(const n of f.items){const o=state.items.find(i=>i.id===n.id);if(!o||!n.place)continue;if(o.name===was[o.id])o.name=n.name;for(const k of ['sci','age'])if(!o[k])o[k]=n[k];if(!o.place&&o.lat==null)for(const k of ['place','lat','lon','rough','land'])o[k]=n[k]
  for(const t of o.talk||[])if(t.demo&&t.text.includes('確認物種'))t.text=n.talk[0].text}
 if(state.museum.intro==='鯊魚牙齒與蛋化石，每一件都能拿在手上看。')state.museum.intro=f.museum.intro;if(state.museum.title==='示範收藏館')state.museum.title=f.museum.title
 // A template that was chosen and not changed takes its new colours; a member's own design stays as it is.
 const m=state.museum,t=m.look&&templates.find(t=>t.id===m.look);if(t&&m.design)m.design={...structuredClone(t.d),star:m.design.star||'',photo:m.design.photo||''}
 if(!state.items.some(i=>i.id==='i3d')&&!(state.seed>=4)){state.items.push(structuredClone(demoSolid));m.walls||=[structuredClone(demoWall)];m.order||=demoOrder(state.items.map(i=>i.id))}
 if(m.intro==='佛羅里達外海的巨齒鯊牙齒，還有蛋化石。每一件都能拿在手上看。')m.intro=f.museum.intro
 if(!(m.walls||=[]).some(w=>w.id==='e1')){m.walls.push(structuredClone(demoEra));if(m.order)m.order.splice(5,0,'e1')}const first=state.items.find(i=>i.id==='i1555');if(first&&!first.back)first.back='auto'
 state.seed=5;save()}
async function load(){try{const s=await kv('readonly',s=>s.get('state'));if(s?.v===1){state=s;if(s.seed!==5)reseed()}
 const need=new Set();JSON.stringify(state,(k,v)=>{if(typeof v==='string'&&v.startsWith('kv:'))need.add(v);return v});for(const u of need){const b=await kv('readonly',s=>s.get(u.slice(3)));if(b)blobURL[u]=URL.createObjectURL(b)}}catch{}}
