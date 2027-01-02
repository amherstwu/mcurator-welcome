// Example collection of the ORIGIN page and the store on this device. Nothing here is sent anywhere.
'use strict'
// Names say what can be seen or what the holder told us. The holder gave species and place of the teeth on 2026-12-24:
// megalodon; on 2027-01-02 the holder corrected the place from Florida to off North Carolina. The globe shows an area (rough, in km), never a point.
// The still on the wall has a clean background (tools/still-clean.py); the film behind it is what the camera saw.
const rawStill=/^films\/(1555|1556|177[789]|178[0134]|86(8[5-9]|9[034])|89(7[6-9]|80|94))\.jpg$/,cleanOf=u=>typeof u==='string'&&rawStill.test(u)?u.replace('films/','films/c-').replace('.jpg','.webp'):u,wallFilm=it=>it.film&&!/^films\/c-/.test(it.still||'')
const filmOf=n=>({film:'films/'+n+'.mp4',still:cleanOf('films/'+n+'.jpg')})
// What is kept on a device gets the clean stills and any official model it does not have yet.
function stillMend(s){for(const i of s.items||[])i.still=cleanOf(i.still);for(const n of officialBones())if(!s.items.some(i=>i.id===n.id))s.items.push(n)}
const blank={sci:'',place:'',lat:null,lon:null,rough:0,age:'',size:'',got:'',papers:'',story:'',open:false,study:[],edit:'me',sat:false,talk:[],edits:[],ai:[]}
const offCarolina={place:'美國北卡羅來納州外海',lat:34.3,lon:-76.8,rough:200,land:'US'},meg={...offCarolina,sci:'Otodus megalodon',age:'中新世至上新世（物種生存年代，這一件的地層未定）'}
const exampleItems=[
 ['i1555','灰藍色巨齒鯊牙齒','齒冠幾乎完整，牙根保留黃褐色圍岩。',{...meg,back:'auto',open:true,study:['visit','scan','loan'],edit:'all',talk:[['示範研究者','能不能補上齒冠斜高和邊緣鋸齒的近照？我想和已發表的標本比較大小與鋸齒。'],['示範收藏家','下一支影片會放比例尺。']]}],
 ['i1556','齒冠有長裂紋的巨齒鯊牙齒','裂紋從齒尖一路延伸到牙根，琺瑯質邊緣有剝落。',{...meg,open:true,study:['visit','scan']}],
 ['i1777','深灰色巨齒鯊牙齒','齒冠略彎，背面比正面平。',{...meg}],
 ['i1778','黑色巨齒鯊牙齒','齒尖完整，牙根兩側對稱。',{...meg,open:true,study:['visit']}],
 ['i1779','細長的鯊魚牙齒','齒冠窄而高，和旁邊的三角形牙齒明顯不同。',{...offCarolina,open:true,study:['visit','scan','loan']}],
 ['i1780','強烈侵蝕的巨齒鯊牙齒','表面已經被溶蝕成孔洞，只剩輪廓。沒有人撿起來，它就會繼續消失。',{...meg,open:true,study:['visit','scan','loan'],edit:'all'}],
 ['i1781','帶白色附著物的巨齒鯊牙齒','深色琺瑯質上留著大片白色附著物，可能記錄了它在海底的經過。',{...meg,open:true,study:['scan']}],
 ['i1783','深色蛋化石','殼面有細密顆粒，斷面看得到殼的厚度。',{}],
 ['i1784','紅褐色圍岩的蛋化石','蛋殼碎片還貼在紅褐色圍岩上。',{open:true,study:['visit','scan'],talk:[['示範研究者','蛋殼的顯微切片可以判斷類別，但那是破壞性取樣，需要持有人另外同意。']]}]
].map(([id,name,story,more])=>({...structuredClone(blank),id,name,story,kind:'化石',own:'hold',...filmOf(id.slice(1)),...more,talk:(more.talk||[]).map(([who,text])=>({who,text,demo:true}))}))
// Sixteen more, filmed by the holder. Name, age, layer and place are copied from the printed label that lies beside each specimen;
// "cf.", "sp." and "indet." stay as the label has them. The trilobite has no label, and two are models of skeletons, not fossils.
const kemkem={place:'摩洛哥東南部，克姆克姆群',lat:31,lon:-4.6,rough:200,land:'MA',age:'白堊紀晚期，森諾曼期（100.5–93.9 百萬年前）',ma:97},maeva={place:'馬達加斯加馬哈贊加，馬埃瓦拉諾組',lat:-15.9,lon:46.6,rough:150,land:'MG',age:'白堊紀晚期，馬斯垂克期（72–66 百萬年前）',ma:69},daohu={place:'中國內蒙古寧城縣，道虎溝層（暫定）',lat:41.5,lon:119.3,rough:80,land:'CN',age:'侏羅紀中至晚期（約 166–159 百萬年前）',ma:162,kind:'化石'},jehol={place:'中國遼寧西部至內蒙古東部，熱河群義縣組',lat:41.4,lon:120.2,rough:220,land:'CN',age:'白堊紀早期（約 125–120 百萬年前）',ma:123}
const labelled=[
 ['8783','異齒龍骨架模型','縮小的骨架模型，不是化石。背帆由延長的脊椎骨撐起。牠不是恐龍，和哺乳類的關係反而比較近。',{sci:'Dimetrodon',kind:'其他',age:'二疊紀早期（原型動物）',ma:285}],
 ['8693','粗菊石','殼面布滿一排排小瘤，放射狀的肋紋一路捲進中心。翻到背面，還能看見它的標籤。',{sci:'Trachyceras aon',place:'中國，地層未定',lat:35,lon:104,rough:1500,land:'CN',age:'三疊紀晚期，卡尼期（237–227 百萬年前）',ma:232}],
 ['8978','道虎溝直翅目昆蟲','蚱蜢、蟋蟀這一類的祖先。薄薄一片湖底泥岩，留下了柔軟的蟲體。',{...daohu,sci:'Orthoptera indet.'}],
 ['8979','直翅目昆蟲與小殼','蟲體旁邊散著一圈圈的小殼，可能是同一座湖裡的葉肢介。',{...daohu,sci:'Orthoptera indet.'}],
 ['8980','道虎溝甲蟲','長橢圓形的蟲體壓在石板中央，周圍同樣有小殼。',{...daohu,sci:'Coleoptera indet.'}],
 ['8977','熱河螯蝦','一對長螯向前伸開，連細長的觸角都留了下來。一億多年前，牠住在淡水湖裡。',{...jehol,sci:'Cricoidoscelosus aethus'}],
 ['8994','大石板上的熱河螯蝦','從背面看下去，頭胸甲和一節節的腹部連成一線。',{...jehol,sci:'Cricoidoscelosus aethus'}],
 ['8694','棘龍牙齒','圓錐形、帶細稜，幾乎沒有鋸齒。這種牙適合咬住滑溜的魚，不適合切肉。',{...kemkem,sci:'Spinosaurus aegyptiacus'}],
 ['8688','雷巴齊斯龍類牙齒','細長得像一截鉛筆。長脖子的植食恐龍用它扯下植物，磨壞了就換新的。',{...kemkem,sci:'Rebbachisauridae indet.'}],
 ['8687','近似哈馬達鱷的牙齒','短而圓鈍，表面還有光澤。標籤寫著 cf.，意思是很像，但還不能確定。',{...kemkem,sci:'cf. Hamadasuchus rebouli'}],
 ['8690','近似埃洛蘇鱷的牙齒','小而尖，微微彎曲。和棘龍出自同一片古老的河流與三角洲。',{...kemkem,sci:'cf. Elosuchus cherifiensis'}],
 ['8685','深褐色瑪君龍牙齒','向後彎的牙，邊緣適合切肉。瑪君龍是恐龍時代末期，馬達加斯加的大型獵食者。',{...maeva,sci:'Majungasaurus crenatissimus'}],
 ['8689','淺灰色瑪君龍牙齒','同一種恐龍，齒冠比較寬。在瑪君龍自己的骨頭上，也找到過這種牙留下的咬痕。',{...maeva,sci:'Majungasaurus crenatissimus'}],
 ['8686','岳齒獸化石','體型像羊的植食哺乳類，曾經成群住在北美洲的平原上，今天已經沒有後代。',{sci:'Merycoidodon sp.',place:'北美洲，白河群（暫定）',lat:43,lon:-103,rough:1200,age:'漸新世早期（約 34–28 百萬年前）',ma:31}],
 ['8807','雕齒獸骨架模型','縮小的骨架模型，不是化石。圓頂般的背甲由許多骨板拼成，牠是犰狳的大型親戚。',{sci:'Glyptodontinae',kind:'其他',age:'更新世（原型動物）',ma:.1}],
 ['8976','還沒鑑定的三葉蟲','身體縱向分成三葉，一節節的肋部非常清楚。種類、地層和產地都還沒有資料。',{sci:'Trilobita indet.'}]
].map(([n,name,story,more])=>({...structuredClone(blank),id:'i'+n,name,story,kind:'化石',own:'hold',open:true,...filmOf(n),...more}))
const wildOf=id=>wildList.find(w=>w.id===id)
const wildItem=(id,set,key)=>{const w=wildOf(id);return {...structuredClone(blank),id:key||'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:w.name,sci:w.sci,kind:w.kind,age:w.age,...(w.ma!=null?{ma:w.ma}:{}),story:w.story,open:true,own:'model',still:'wild/'+id+'.webp',face:'model',model:{wild:id,how:'ai',name:w.name,scale:1,known:false,marks:[]},...(set?{set}:{})}}
const officialModels=()=>[['dimetrodonbones','g1'],['ammonite','g2'],['spino','g3'],['megjaw','g4'],['psitta','g5']].map(([id,key])=>wildItem(id,'',key))
const demoSolid={...structuredClone(blank),id:'i3d',name:'3D 牙齒示範',story:'拖曳它，從每個角度看。這是由公式產生的形體，用來示範 3D 展台，不是真實標本的掃描。',kind:'其他',own:'photo',open:true,still:'tex/demo3d.jpg',hang:false,face:'model',model:{how:'demo',name:'示範形體',scale:1,known:true,marks:[]}},demoWall={id:'w1',type:'text',name:'從海底回到手上',text:'鯊魚一生不斷換牙。沉到海底、被沉積物蓋住的，才有機會變成化石。這裡的每一顆，都是有人彎下腰撿起來的。'}
const demoEra={id:'e1',type:'era',name:'中新世',text:'巨齒鯊的時代。那時陸地上，疏林與草原正在擴張。',scene:'era-miocene',ma:14,film:'/welcome/assets/era/era-miocene.mp4',still:'/welcome/assets/era/era-miocene.jpg'}
// North Africa has a film of its own: the general one of this age shows Triceratops and Tyrannosaurus, animals of North America.
const riverFilm={scene:'spinosaurus',film:'/welcome/assets/films/spinosaurus.mp4',still:'/welcome/assets/films/spinosaurus.jpg'},riverText='北非的大河邊，棘龍、鱷類和長脖子的恐龍共用同一片水岸。'
const riverWall=()=>({id:'e5',type:'era',name:'白堊紀晚期',text:riverText+'影片是示意復原，高聳的頭冠不是埃及棘龍確定的樣貌。',ma:95,...riverFilm})
// An exhibition already kept on a device gets the right film too.
function riverMend(o){if(!o||typeof o!=='object')return;if(o.type==='era'&&o.scene==='era-cretaceous-late'&&o.text===riverText)Object.assign(o,riverFilm,{text:riverWall().text});for(const k in o)riverMend(o[k])}
// The walking dinosaur by the East Asian lake was one of North America, and had no feathers: a skull of Psittacosaurus, which did live there, takes its place unless its label was rewritten.
function lakeMend(s){const g=s.items?.find(i=>i.id==='g5'&&i.model?.wild==='raptor'&&i.name===wildOf('raptor').name);if(g)Object.assign(g,wildItem('psitta','','g5'),{hang:g.hang});for(const m of [s.museum,...(s.shows||[])])for(const w of m?.walls||[])if(w.id==='t1'&&w.text==='水裡有魚和螯蝦，岸上有長羽毛的恐龍。')w.text=lakeText}
const lakeText='水裡有魚和螯蝦，鸚鵡嘴龍在岸邊吃植物。'
const eraWall=(id,name,scene,ma,text)=>({id,type:'era',name,text,scene,ma,film:'/welcome/assets/era/'+scene+'.mp4',still:'/welcome/assets/era/'+scene+'.jpg'}),textWall=(id,name,text)=>({id,type:'text',name,text})
const officialBones=()=>['cryolo','torvo','camara','niger','carno','citipati','ankylo','lambeo','stygi','diplo','secodonto','estemmeno','dicyno','inostran','moschops','trexskull','shortbear'].map(id=>({...wildItem(id,'','b'+id),hang:false}))
// The official exhibition: room by room, in the order of the visit.
const officialRooms={
 a:['w2','e2','i8783','g1'],b:['w3','i8693','g2','e3','i8978','i8979','i8980'],c:['w4','e4','i8977','i8994','g5','e5','i8694','g3','i8688','i8687','i8690','i8685','i8689'],
 d:['w5','e6','i8686','i8807'],e:['w1','e1','g4','i1555','i1556','i1777','i1778','i1779','i1780','i1781'],f:['w6','i8976','i1783','i1784','i3d']}
const officialZones=Object.fromEntries(Object.entries(officialRooms).flatMap(([r,a])=>a.map(i=>[i,r]))),officialOrder=()=>Object.values(officialRooms).flat()
const officialWalls=()=>[demoWall,demoEra,textWall('w2','時間從這裡開始','比恐龍更早，陸地已經有了自己的主人。往前走，每一間都離今天更近一點。'),textWall('w3','三疊紀與侏羅紀','海裡有菊石，湖底的細泥蓋住了昆蟲。越安靜的地方，越能留下脆弱的東西。'),textWall('w4','白堊紀','同一個時代，三個地方：東亞的湖、北非的大河、馬達加斯加的平原。'),textWall('w5','新生代的陸地','大型恐龍消失以後，哺乳類走進空出來的平原。'),textWall('w6','還在等答案','這些標本還缺產地或種類。看得出來的研究者，歡迎告訴我們。'),
 eraWall('e2','二疊紀早期','era-cisuralian',285,'背著帆的異齒龍，是當時陸地上的大型獵食者。'),eraWall('e3','侏羅紀中期','era-jurassic-middle',165,'道虎溝的昆蟲，就活在這個時代的湖邊。'),eraWall('e4','白堊紀早期','era-cretaceous-early',123,'熱河的湖泊與森林裡，有魚、昆蟲、螯蝦，還有長羽毛的恐龍。'),eraWall('e5','白堊紀晚期','era-cretaceous-late',69,'恐龍時代的最後一幕。'),eraWall('e6','漸新世','era-oligocene',31,'氣候變涼、變乾，草食的哺乳類越來越多。')].map(w=>structuredClone(w))
const freshState=()=>({v:1,seed:6,items:[...structuredClone([...exampleItems,...labelled,demoSolid]),...officialModels(),...officialBones()],records:[],
 museum:{order:officialOrder(),walls:officialWalls(),title:'官方收藏館',intro:'從二疊紀走到巨齒鯊的海，每一件都能拿起來看。',place:'hall',look:'ages',room:{film:'films/1782.mp4',still:'films/1782.jpg',spots:[{t:.35,x:.5,y:.66,id:'i1780'},{t:2.35,x:.62,y:.48,id:'i1781'},{t:10.4,x:.46,y:.42,id:'i1556'}]}},
 loans:[{id:'L1',item:'i1555',who:'示範研究者',org:'示範大學古生物研究室',why:'量測齒冠與鋸齒，和已發表的標本比對。',how:'scan',days:30,path:'data',state:1,demo:true}],
 papers:[],role:'owner'})
let state=freshState()
const dbOpen=()=>new Promise((r,j)=>{const q=indexedDB.open('mcurator-origin-museum',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})
const kv=async(mode,fn)=>{const d=await dbOpen();return new Promise((r,j)=>{const t=d.transaction('kv',mode),q=fn(t.objectStore('kv'));t.oncomplete=()=>{r(q.result);d.close()};t.onerror=t.onabort=()=>{j(t.error);d.close()}})}
// A copy kept on a device still says Florida: the seven example teeth get the corrected place, unless the visitor changed any part of it.
const teethIds=['i1555','i1556','i1777','i1778','i1779','i1780','i1781'],offFlorida={place:'美國佛羅里達州外海',lat:27.6,lon:-82.4,rough:330,land:'US'}
function teethMend(s){for(const i of s.items||[])if(teethIds.includes(i.id)&&Object.keys(offFlorida).every(k=>i[k]===offFlorida[k]))Object.assign(i,offCarolina)}
const blobURL={}
// Films and pictures the visitor adds are kept as files beside the state; items hold "blob:<key>".
async function keepBlob(blob){const k='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await kv('readwrite',s=>s.put(blob,k));blobURL['kv:'+k]=URL.createObjectURL(blob);return 'kv:'+k}
const src=u=>!u?'':u.startsWith('kv:')?blobURL[u]||'':u
let saveTimer=0
function save(){if(officialOnly)return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>kv('readwrite',s=>s.put(state,'state')).then(()=>say('已存在這台裝置')).catch(()=>say('這台裝置無法儲存，關閉頁面後會消失')),350)}
// A device that opened the page before the teeth were named gets the new facts, but nothing its user typed is replaced.
// The exhibition as it was before the sixteen specimens: whoever never changed it gets the new one, everybody else keeps theirs.
const oldIds=['i1555','i1556','i1777','i1778','i1779','i1780','i1781','i1783','i1784','i3d'],oldOrder=['w1','i1555','i1556','i3d','i1777','e1','i1778','i1779','i1780','i1781','i1783','i1784']
function untouched(){const m=state.museum,p=m.plan,old=exampleItems.filter(n=>{const o=state.items.find(i=>i.id===n.id);return o&&['name','story','open','hang'].every(k=>o[k]===n[k])}).length===exampleItems.length
 return old&&state.items.length===oldIds.length&&state.items.every(i=>oldIds.includes(i.id))&&!state.records.length&&!state.media?.length&&!m.plans?.length&&m.title==='官方收藏館'&&m.place==='hall'&&String(m.order)===String(oldOrder)&&m.walls?.length===2&&m.walls[0].text===demoWall.text&&(!p||p.from==='night'&&!p.mode&&!p.flat&&!p.page&&!p.props.length&&JSON.stringify(p.rooms)===JSON.stringify(buildOf('night').rooms))}
function reseed(){if(untouched()){state=freshState();return save()}const was={i1555:'灰藍色鯊魚牙齒',i1556:'齒冠有長裂紋的鯊魚牙齒',i1777:'深灰色鯊魚牙齒',i1778:'黑色鯊魚牙齒',i1780:'強烈侵蝕的牙齒',i1781:'帶白色附著物的牙齒'},f=freshState()
 for(const n of f.items){const o=state.items.find(i=>i.id===n.id);if(!o||!n.place)continue;if(o.name===was[o.id])o.name=n.name;for(const k of ['sci','age'])if(!o[k])o[k]=n[k];if(!o.place&&o.lat==null)for(const k of ['place','lat','lon','rough','land'])o[k]=n[k]
  for(const t of o.talk||[])if(t.demo&&t.text.includes('確認物種'))t.text=n.talk[0].text}
 if(state.museum.intro==='鯊魚牙齒與蛋化石，每一件都能拿在手上看。')state.museum.intro=f.museum.intro;if(state.museum.title==='示範收藏館')state.museum.title=f.museum.title
 // A template that was chosen and not changed takes its new colours; a member's own design stays as it is.
 const m=state.museum,t=m.look&&templates.find(t=>t.id===m.look);if(t&&m.design)m.design={...structuredClone(t.d),star:m.design.star||'',photo:m.design.photo||''}
 if(!state.items.some(i=>i.id==='i3d')&&!(state.seed>=4)){state.items.push(structuredClone(demoSolid));m.walls||=[structuredClone(demoWall)];m.order||=state.items.map(i=>i.id)}
 if(m.intro==='佛羅里達外海的巨齒鯊牙齒，還有蛋化石。每一件都能拿在手上看。')m.intro=f.museum.intro
 if(!(m.walls||=[]).some(w=>w.id==='e1')){m.walls.push(structuredClone(demoEra));if(m.order)m.order.splice(5,0,'e1')}const first=state.items.find(i=>i.id==='i1555');if(first&&!first.back)first.back='auto'
 // A member's own exhibition is left alone; the new specimens wait in the collection.
 for(const n of [...labelled,...officialModels()])if(!state.items.some(i=>i.id===n.id))state.items.push({...structuredClone(n),hang:false})
 state.seed=6;save()}
// index.html?official shows the official exhibition as published and leaves what is kept on this device alone.
const officialOnly=new URLSearchParams(location.search).has('official')
async function load(){if(officialOnly)return;try{const s=await kv('readonly',s=>s.get('state'));if(s?.v===1){state=s;stillMend(s);lakeMend(s);teethMend(s);riverMend(s.museum);riverMend(s.shows);if(s.seed!==6)reseed()}
 const need=new Set();JSON.stringify(state,(k,v)=>{if(typeof v==='string'&&v.startsWith('kv:'))need.add(v);return v});for(const u of need){const b=await kv('readonly',s=>s.get(u.slice(3)));if(b)blobURL[u]=URL.createObjectURL(b)}}catch{}}
