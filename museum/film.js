// Films a member makes from the collection: the data of a film, the drawing of one moment of it, playing and saving it.
// A film is plain data, so it can be written by hand (film-desk.js), by an AI as text (film-ai.js), or later through a connector:
// {id,title,ratio,subs,cred,music,files:[{id,film,still,name,credit}],notes:[],parts:[{id,text,head,pic:{k,id},move,from,secs,hear,voice}]}
// pic.k: item, card, map, time (a specimen); era, stock, photo, file (a film or picture); title (words only).
'use strict'
const filmRatios={wide:['橫式 16:9',16/9],tall:['直式 9:16',9/16],square:['方形 1:1',1]},filmMoves={in:'慢慢推近',out:'慢慢拉遠',side:'橫向移動',still:'不動'}
const filmTitleSecs=3.2,filmMix=.5
// Real footage MCurator provides. All seven are marked public domain on their source page; one is CC BY on a second page, so it is always credited.
const filmStock=[
 ['lake-erie','今天的伊利湖','美國俄亥俄州北邊，衛星縮時','CSU/CIRA、NOAA','https://commons.wikimedia.org/wiki/File:Shifting_Ice_on_Lake_Erie_(CIRA_2026-03-02_-_nolabels).webm'],
 ['ash-cloud','現代的火山灰雲','美國聖海倫斯火山，1980 年','美國林務局','https://archive.org/details/95-206-hd-2-mbps'],
 ['thylacine','袋狼','荷巴特動物園，1935 年','澳洲國家影音檔案館','https://commons.wikimedia.org/wiki/File:Last_known_footage_of_a_Thylacine.webm'],
 ['thylacine-2','袋狼，另一段','荷巴特動物園，1935 年','澳洲國家影音檔案館','https://commons.wikimedia.org/wiki/File:Last_known_footage_of_a_Thylacine.webm'],
 ['bone-wall','恐龍骨牆','美國恐龍國家紀念區','美國國家公園管理局','https://commons.wikimedia.org/wiki/File:Welcome_to_the_Quarry_Exhibit_Hall.webm'],
 ['horseshoe-shore','美洲鱟上岸','美國火島國家海岸','美國國家公園管理局','https://archive.org/details/nps-video-fiis-horseshoe-crabs-and-citizen-science-on-fire-island-82488a'],
 ['horseshoe-turn','扶正翻倒的鱟','美國','美國魚類及野生動物管理局','https://commons.wikimedia.org/wiki/File:Flipping_Horseshoe_Crabs_(43194752962).webm']
].map(([id,name,where,by,page])=>({id,name,where,by,page,film:'/welcome/assets/tour/'+id+'.mp4',still:'stock/'+id+'.jpg',lic:/turn/.test(id)?'公有領域（Commons）；CC BY 2.0（archive.org）':'公有領域'}))
// Animations MCurator made (tools/stock-films). They explain a process; they show no real place, and every film says so.
const filmPlans=[
 ['fossil-whole','化石怎麼形成','從沉到海底到露出地面'],
 ['fossil-burial','生物怎麼被泥沙埋住','化石形成的前半段'],
 ['fossil-exposed','化石怎麼露出地面','海底升起，再被侵蝕'],
 ['strata-laid','地層怎麼堆積','泥沙一層層蓋上去'],
 ['strata-folded','地層怎麼變彎','擠壓、抬升、侵蝕'],
 ['sea-falls','海面下降','海底變成陸地'],
 ['sea-rises','海面上升','高地變成島'],
 ['continents','大陸怎麼移動','從今天回到兩億五千萬年前'],
 // how-*: the teaching animations of docs/stock-animations (the prefix keeps them apart from the tour films); the number is the length, so a part without words shows the whole process
 ['how-cast','貝殼怎麼留下印模與鑄型','貝殼溶掉，礦物填進空洞',17],
 ['how-concretion','結核怎麼形成','礦物把遺骸包成一顆硬球',19],
 ['how-amber','琥珀怎麼形成','樹脂包住螞蟻，再變成琥珀',20],
 ['how-wood','矽化木怎麼形成','火山灰掩埋，礦物填進樹幹',18],
 ['how-bone','骨頭怎麼變成化石','放大看，礦物填滿孔洞',16],
 ['how-leaf','葉子怎麼變成碳化薄膜','壓扁、變黑，留在岩板上',17],
 ['how-tracks','足跡怎麼變成化石','走過軟泥，掩埋後再露出',18],
 ['how-fault-normal','正斷層','地殼拉開，岩塊往下滑',10],
 ['how-fault-reverse','逆斷層','地殼擠壓，岩塊往上推',10],
 ['how-fault-strike','平移斷層','兩側水平錯開，這是左移',10],
 ['how-unconformity','不整合','傾斜、削平，再堆上新地層',16],
 ['how-rift','大陸怎麼裂開成海洋','從裂谷到新的海底',18],
 ['how-subduction','隱沒帶與火山','板塊下沉，岩漿上升',16],
 ['how-collision','海底化石怎麼到山頂','兩塊大陸碰撞，抬高成山',18],
 ['how-volcano','火山與破火山口','層層堆高，噴發後塌陷',18],
 ['how-glacier','冰川怎麼刻出 U 形谷','河谷被冰挖寬、挖深',18],
 ['how-canyon','河流怎麼切出峽谷','硬岩成陡壁，軟岩成緩坡',15],
 ['how-meander','曲流與牛軛湖','河彎變大，最後被截斷',18],
 ['how-karst','石灰岩洞與落水洞','溶蝕、鐘乳石、塌陷',19],
 ['how-arch','海蝕拱門與海蝕柱','海浪穿洞，拱頂塌落',17],
 ['how-atoll','環礁怎麼形成','火山島下沉，珊瑚往上長',16],
 ['how-vein','熱液礦脈：石英與金','熱水沿裂縫上升，長出礦脈',17],
 ['how-smoker','海底熱泉怎麼堆出礦','黑煙囪與金屬硫化物',17],
 ['how-porphyry','斑岩銅礦怎麼形成','火山底下的細脈，最後露天開採',18],
 ['how-supergene','銅礦的次生富集','鐵帽、孔雀石與藍銅礦',17],
 ['how-placer','砂金怎麼形成','金粒沉在河床的凹處',17],
 ['how-bif','條帶狀鐵礦怎麼形成','海裡的鐵生鏽，一層層沉下',17],
 ['how-layered','岩漿分層與鉻鐵礦','重的晶體沉到底部',16],
 ['how-kimberlite','鑽石怎麼到地面','岩漿從深處快速噴出',17],
 ['how-pegmatite','偉晶岩與寶石晶洞','最後的岩漿長出大晶體',17],
 ['how-geode','瑪瑙與紫水晶洞','熔岩氣泡裡長出水晶',18],
 ['how-laterite','鋁土礦怎麼形成','雨水帶走其他成分，鋁留下',16],
 ['how-evaporite','鹽礦怎麼形成','海水曬乾，鹽一層層加厚',17],
 ['how-earth-all','地球形成完整版','從塵埃到板塊，金屬怎麼來、怎麼集中成礦',116],
 ['how-earth-disk','太陽周圍的塵埃盤','塵埃與石粒聚成一顆顆小天體',12],
 ['how-earth-grow','岩塊撞出地球','越撞越大，表面熔成岩漿海',14],
 ['how-earth-core','鐵沉到地心，也帶走金','剖開地球，看金屬下沉成為地核',16],
 ['how-earth-moon','大碰撞與月球','碎片繞著地球轉，聚成月球',14],
 ['how-earth-veneer','遲來的隕石帶來新的金','金留在地函，沒有沉進地核',15],
 ['how-earth-ocean','地殼、海洋與最早的陸地','熔岩冷卻，雲、海和陸地出現',15],
 ['how-earth-oxygen','氧氣讓海裡的鐵沉下來','鐵遇到氧生鏽，沉成鐵礦',14],
 ['how-earth-plates','板塊運動把金屬集中成礦','地函對流，標出銅、鑽石、鐵與熱泉',22],
 ['how-fossil-trex','暴龍的牙齒（模型）','粗厚的牙齒，能咬進骨頭',13],
 ['how-fossil-spinosaurus','棘龍的長嘴（模型）','又窄又長的嘴與圓錐形牙齒',13],
 ['how-fossil-smilodon','斯劍虎的犬齒（模型）','又長又扁的上犬齒',13],
 ['how-fossil-styracosaurus','戟龍的頭盾（模型）','頭盾邊緣的長角',13],
 ['how-fossil-ankylosaurus','甲龍的頭（模型）','蓋滿骨甲的頭',13],
 ['how-fossil-nigersaurus','尼日龍的嘴（模型）','又寬又平、牙齒排成一線',13],
 ['how-fossil-parasaurolophus','副櫛龍的頭冠（模型）','往後伸的中空頭冠',13],
 ['how-fossil-cryolophosaurus','冰脊龍的頭冠（模型）','橫著長的皺摺頭冠',13],
 ['how-fossil-camarasaurus','圓頂龍的牙齒（模型）','湯匙形的粗牙',13],
 ['how-fossil-mosasaurus','滄龍的頭骨（模型）','海裡的大型爬行動物',13],
 ['how-fossil-nyctosaurus','夜翼龍的頭冠（模型）','細長分叉的頭冠',13],
 ['how-fossil-stegosaurus-tail','劍龍的尾刺（模型）','尾巴末端的兩對尖刺',13],
 ['how-fossil-dig-trex','化石出土：暴龍（模型）','風化讓骨頭慢慢露出來',12],
 ['how-fossil-dig-styracosaurus','化石出土：戟龍（模型）','從露出一小角到整個頭骨',12]
].map(([id,name,where,secs])=>({id,name,where,secs,plan:true,by:id==='continents'?'MCurator；古地理資料 PALEOMAP，C. R. Scotese':'MCurator',page:'',film:'/welcome/assets/tour/'+id+'.mp4',still:'stock/'+id+'.jpg',lic:id==='continents'?'示意動畫；資料 CC BY 4.0':'示意動畫'}))
filmStock.push(...filmPlans)
// Where a scene shows the animals of one part of the world, it may not stand for another part.
const filmEraAt={'era-miocene':'非洲的動物','era-cretaceous-late':'北美洲的動物',spinosaurus:'北非，頭冠不是埃及棘龍確定的樣貌'}
const filmEras=()=>[...eraAll().map(e=>({id:e.file,name:e.name,note:e.note,t:e.t,film:eraPath+e.file+'.mp4',still:eraPath+e.file+'.jpg'})),{id:'spinosaurus',name:riverEra.name,note:riverEra.note,t:95,film:riverEra.at+'spinosaurus.mp4',still:riverEra.at+'spinosaurus.jpg'}].sort((a,b)=>a.t-b.t)
const filmId=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)
const filmPart=(k,id,text='',more={})=>({id:filmId(),text,head:'',pic:{k,...(id?{id}:{})},move:'in',from:0,secs:0,hear:false,voice:null,...more})
const filmNew=(title,parts=[])=>({id:'f'+Date.now().toString(36),v:1,title:title||'我的影片',ratio:'wide',subs:true,cred:true,music:null,files:[],notes:[],parts})
const filmFree=c=>!c||mediaLic(c.licUrl,c.lic).ok
// ---- what a picture is, where its file lies, and what must be said about it
function filmPic(f,pic){
 const k=pic?.k,no=why=>({kind:'none',why,name:why})
 if(k==='title')return {kind:'title',name:'文字'}
 if(k==='era'){const e=filmEras().find(e=>e.id===pic.id);return e?{kind:'video',film:e.film,still:e.still,name:e.name,label:'情境復原，不是實景',era:true}:no('沒有這個年代場景')}
 if(k==='photo'){const s=filmPhotos.find(s=>s.id===pic.id);return s?{kind:'image',still:s.still,name:s.name,label:s.model?'展示模型，不是標本':s.name+'，'+s.where,credit:{from:s.model?'plan':'photo',name:s.model?s.name:s.name+'，'+s.where,by:'MCurator',lic:s.model?'展示模型的照片':'自行拍攝',licUrl:'',page:s.page}}:no('沒有這張照片')}
 if(k==='stock'){const s=filmStock.find(s=>s.id===pic.id);return s?{kind:'video',film:s.film,still:s.still,hold:!!s.secs,name:s.name,label:s.ai?'情境示意，不是實景':s.plan?'示意動畫，不是實景':s.name+'，'+s.where,credit:{from:s.plan?'plan':/archive/.test(s.page)?'archive':'commons',name:s.name,by:s.by,lic:s.lic,licUrl:'',page:s.page}}:no('沒有這段影片')}
 if(k==='file'){const m=(f.files||[]).find(m=>m.id===pic.id);if(!m)return no('這個檔案已經移除');if(!filmFree(m.credit))return no('授權不允許剪進影片');return {kind:m.film?'video':'image',film:m.film,still:m.still,name:m.name,credit:m.credit}}
 const it=itemOf(pic?.id);if(!it||it.type)return no('這件標本已經移除');if(!filmFree(it.credit))return no('授權不允許剪進影片')
 const own={it,still:it.still,name:it.name,credit:it.credit}
 if(k==='card')return {...own,kind:'card',name:it.name+'的護照'}
 if(k==='map')return it.lat==null?no('這件標本還沒有產地'):{...own,kind:'map',name:it.name+'的產地'}
 if(k==='time')return ageOf(it)==null?no('這件標本還沒有年代'):{...own,kind:'time',name:it.name+'的年代'}
 if(k!=='item')return no('還沒有畫面')
 const label=isWild(it)?'展示模型':'';return isSolid(it)?{...own,kind:'solid',label:label||(it.model.how==='ai'?'展示模型':'')}:it.film?{...own,kind:'video',film:it.film}:it.still?{...own,kind:'image'}:no('這件標本還沒有照片')
}
// ---- time
const filmRead=t=>{const c=(t.match(/[\u3040-\u30ff\u3400-\u9fff]/g)||[]).length,w=(t.replace(/[\u3040-\u30ff\u3400-\u9fff]/g,' ').match(/[A-Za-z0-9À-ÿ'’-]+/g)||[]).length;return c/4.6+w/2.5+(t.match(/[。！？.!?]/g)||[]).length*.25}
const partSecs=p=>p.secs>0?Math.max(p.secs,p.voice?p.voice.secs+.3:0):p.voice?.file?p.voice.secs+.7:p.text.trim()?Math.max(3,filmRead(p.text)+.8):p.pic.k==='title'?filmTitleSecs:p.pic.k==='stock'&&filmStock.find(s=>s.id===p.pic.id)?.secs||4
function filmTimes(f){let t=0;const at=f.parts.map(p=>{const a=t;t+=partSecs(p);return [a,t]}),lines=f.cred?filmCredits(f):[];const end=lines.length?Math.max(4,2.5+lines.length*1.1):0;return {at,body:t,total:t+end,lines}}
// Subtitles: short lines cut at the punctuation, each shown for its share of the voice.
function filmCues(p,secs){
 const bits=p.text.replace(/\s*\n+\s*/g,'\n').match(/[^。！？；，、：,.!?;:\n]+[。！？；，、：,.!?;:]*[」』”"）)]*\s*/g)||[],size=s=>[...s].reduce((n,c)=>n+(/[\u1100-\uffdc]/.test(c)?2:1),0),out=[]
 // A full stop between digits does not end a sentence.
 const joined=[];for(const b of bits){const last=joined.at(-1);if(last&&/\d[.,:]$/.test(last)&&/^\d/.test(b))joined[joined.length-1]+=b;else joined.push(b)}
 for(const b of joined){const last=out.at(-1);if(last&&size(last+b)<=40&&!/[。！？.!?]\s*$/.test(last))out[out.length-1]+=b;else out.push(b)}
 const cut=out.flatMap(s=>{const r=[];while(size(s)>52){let n=0,i=0,space=0;for(const c of s){n+=size(c);if(n>46)break;i+=c.length;if(c===' ')space=i}const k=space>8?space:i;r.push(s.slice(0,k));s=s.slice(k)}r.push(s);return r}).map(s=>s.trim()).filter(Boolean)
 const w=cut.map(s=>Math.max(.6,filmRead(s))),all=w.reduce((a,b)=>a+b,0),say=Math.min(secs,p.voice?.file?p.voice.secs:secs-.4);let t=0;return cut.map((s,i)=>{const a=t;t+=w[i]/all*say;return [a,i===cut.length-1?Math.min(secs,t+.3):t,s.replace(/[，、,]$/,'')]})
}
const srtTime=t=>{const m=Math.round(t*1000);return [m/36e5,m/6e4%60,m/1e3%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':')+','+String(m%1000).padStart(3,'0')}
function filmSrt(f){const {at}=filmTimes(f);return f.parts.flatMap((p,i)=>filmCues(p,partSecs(p)).map(([a,b,s])=>[at[i][0]+a,at[i][0]+b,s])).map(([a,b,s],i)=>(i+1)+'\n'+srtTime(a)+' --> '+srtTime(b)+'\n'+s+'\n').join('\n')}
// ---- credits, gathered from what the film really uses
function filmSources(f){
 const out=[],wild=new Set();let era=false;for(const p of f.parts){const s=filmPic(f,p.pic);if(s.kind==='none')continue;if(s.credit)out.push(s.credit);if(s.era)era=true;const it=s.it;if(it?.inat)out.push({from:'inat',name:it.name,by:it.by||'iNaturalist 使用者',lic:it.lic||'',licUrl:'',page:'https://www.inaturalist.org/observations/'+encodeURIComponent(it.inat)});if(it&&isWild(it))wild.add(it.name)}
 if(f.music?.credit)out.push(f.music.credit);return {list:[...new Map(out.map(c=>[c.page+c.name,c])).values()],era,wild:[...wild]}
}
const filmFrom=c=>mediaFrom[c.from]||(c.from==='inat'?'iNaturalist':'')
function filmCredits(f){const {list,era,wild}=filmSources(f),out=list.map(c=>[c.name,c.by+'　'+c.lic+(filmFrom(c)?'　'+filmFrom(c):'')]);if(era)out.push(['年代場景','MCurator 情境復原，不是實景']);if(wild.length)out.push(['展示模型',wild.slice(0,4).join('、')+(wild.length>4?'等':'')]);if(f.music)out.push(['配樂',f.music.name?'《'+f.music.name+'》':'自備音檔']);return out}
const filmCreditText=f=>{const {list,era,wild}=filmSources(f);return [...list.map(c=>'《'+c.name+'》，'+c.by+'，'+c.lic+(/^http/.test(c.licUrl||'')?'（'+c.licUrl+'）':'')+(filmFrom(c)?'，'+filmFrom(c):'')+(c.page?'，'+c.page:'')),era?'年代場景：MCurator 情境復原影像，不是實景。':'',wild.length?'展示模型：'+wild.join('、')+'。':'',f.music?'配樂：'+(f.music.name?'《'+f.music.name+'》':'自備音檔')+'。':''].filter(Boolean).join('\n')}
const filmShareAlike=f=>filmSources(f).list.some(c=>/SA/i.test(c.lic))
const filmHidden=f=>[...new Set(f.parts.map(p=>filmPic(f,p.pic).it).filter(i=>i&&!i.open).map(i=>i.name))]
// ---- drawing. Everything is measured in u, a hundredth of the short side, so every shape and size of film looks alike.
const filmSerif='Georgia,"Songti TC","Noto Serif TC","PMingLiU",serif',filmSans='"Segoe UI","Microsoft JhengHei","PingFang TC",sans-serif'
const filmEase=k=>k<=0?0:k>=1?1:k*k*(3-2*k)
function filmWrap(c,text,max,most=9){const rows=[];for(const para of String(text).split('\n')){let row='';for(const w of para.match(/[A-Za-z0-9À-ÿ.,'’()%–-]+\s*|\s+|./gu)||[]){if(row&&c.measureText(row+w.trimEnd()).width>max&&!/^[，。、；：！？」』）]/.test(w)){rows.push(row.trim());row=''}row+=w}rows.push(row.trim())}if(rows.length>most){rows.length=most;rows[most-1]=rows[most-1].slice(0,-1)+'…'}return rows.filter(Boolean)}
const filmTiny=document.createElement('canvas');filmTiny.width=filmTiny.height=24
function filmFill(c,im,iw,ih,W,H,z=1,dx=0,dy=0,contain){const s=(contain?Math.min(W/iw,H/ih):Math.max(W/iw,H/ih))*z,w=iw*s,h=ih*s;c.drawImage(im,(W-w)/2+dx,(H-h)/2+dy,w,h)}
// A picture that is much narrower or wider than the film stands whole, on a soft copy of itself.
function filmShow(c,im,iw,ih,W,H,k,move){
 if(!iw||!ih)return;const r=(iw/ih)/(W/H),odd=r<.62||r>1.62;let z=1,dx=0;if(move==='in')z=1+.1*k;if(move==='out')z=1.1-.1*k;if(move==='side'){z=1.1;dx=(k-.5)*W*.08}
 if(odd){const t=filmTiny.getContext('2d');t.drawImage(im,0,0,24,24);c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(filmTiny,2,2,20,20,0,0,W,H);c.fillStyle='#0b0c0e99';c.fillRect(0,0,W,H);c.restore();filmFill(c,im,iw,ih,W,H,1+(z-1)*.6,dx*.5,0,true)}
 else filmFill(c,im,iw,ih,W,H,z,dx)
}
function filmDark(c,W,H){const g=c.createRadialGradient(W*.5,H*.42,0,W*.5,H*.5,Math.max(W,H)*.7);g.addColorStop(0,'#2b2a29');g.addColorStop(1,'#0c0d0f');c.fillStyle=g;c.fillRect(0,0,W,H)}
let filmLand=null
function filmLands(){if(filmLand)return filmLand;filmLand=new Path2D();for(const k in borders?.c||{}){const [,...rings]=borders.c[k];for(const r of rings){let x=0,y=0;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];i?filmLand.lineTo(x/1000,-y/1000):filmLand.moveTo(x/1000,-y/1000)}filmLand.closePath()}}return filmLand}
function filmMap(c,W,H,u,it,k,secs){
 const go=filmEase(k*secs/2.6),area=it.rough?it.rough/111:0,near=Math.max(area*5,16),wide=Math.max(360*Math.min(1,W/H/1.6),200),span=Math.exp(Math.log(wide)+(Math.log(near)-Math.log(wide))*go),s=Math.min(W,H*1.6)/span,far=W/s/2,cx0=0,m=go,lon=cx0+(it.lon-cx0)*m,lat=12+(it.lat-12)*m
 c.fillStyle='#10202a';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H*.46);c.scale(s,s);c.translate(-lon,lat);c.lineWidth=1/s*u*.12;c.fillStyle='#5b6a55';c.strokeStyle='#10202a';const L=filmLands();for(const o of [-360,0,360]){if(lon+far<o-180||lon-far>o+180)continue;c.save();c.translate(o,0);c.fill(L);c.stroke(L);c.restore()}c.restore()
 const x=W/2+(it.lon-lon)*s,y=H*.46-(it.lat-lat)*s,on=filmEase((k*secs-1.2)/.9);if(on>0){c.save();c.globalAlpha*=on;c.strokeStyle='#f0cf95';c.fillStyle='#f0cf952b';c.lineWidth=u*.35;c.beginPath();if(area)c.ellipse(x,y,Math.max(u*2,area*s/Math.cos(it.lat*Math.PI/180)),Math.max(u*2,area*s),0,0,7);else c.arc(x,y,u*2.2,0,7);c.fill();c.stroke();if(!area){c.fillStyle='#f0cf95';c.beginPath();c.arc(x,y,u*.8,0,7);c.fill()}
  c.fillStyle='#fff';c.shadowColor='#000';c.shadowBlur=u*1.5;c.textAlign='center';c.font='600 '+u*4.4+'px '+filmSerif;filmWrap(c,it.place||'產地',W*.8,2).forEach((r,i)=>c.fillText(r,W/2,H*.14+i*u*5.6));c.restore()}
}
function filmTime(c,W,H,u,it,k,secs,im){
 filmDark(c,W,H);const end=ageOf(it),go=filmEase(k*secs/Math.min(4.5,secs*.75)),t=end*go*go,w=W*.8,x=W*.1,y=H*.6,X=a=>x+w*pastX(Math.min(a,pastEnd))/100
 if(im){c.save();c.globalAlpha*=.22;filmShow(c,im.im,im.w,im.h,W,H,k,'in');c.restore()}
 c.textAlign='center';c.fillStyle='#f3f0ea';c.font='600 '+u*10+'px '+filmSerif;c.fillText(t<.0001?'今天':'約 '+ageText(t),W/2,H*.38);c.fillStyle='#f0cf95';c.font=u*5+'px '+filmSerif;c.fillText(end>pastEnd&&go>.98?'比寒武紀更早':pastPeriod(t)[2],W/2,H*.38+u*9)
 for(const [a,b,,col] of pastPeriods){c.fillStyle=col;c.globalAlpha=t>=a?1:.32;c.fillRect(X(a),y,X(b)-X(a)-u*.2,u*1.6)}c.globalAlpha=1;c.fillStyle='#fff';c.beginPath();c.arc(X(t),y+u*.8,u*1.7,0,7);c.fill()
}
function filmCard(c,W,H,u,it,k,secs,im){
 filmDark(c,W,H);const tall=W<H*1.1,w=tall?W*.86:Math.min(W*.8,H*1.36),h=tall?Math.min(H*.7,W*1.4):H*.7,x=(W-w)/2,y=(H-h)/2-u*4+(1-filmEase(k*secs/.7))*u*6,on=i=>filmEase((k*secs-.5-i*.28)/.5)
 c.save();c.shadowColor='#000c';c.shadowBlur=u*6;c.fillStyle='#efe8d9';c.beginPath();c.roundRect(x,y,w,h,u*1.6);c.fill();c.restore()
 const pw=tall?w-u*8:w*.4-u*4,ph=tall?h*.4:h-u*8,px=x+u*4,py=y+u*4;c.save();c.beginPath();c.roundRect(px,py,pw,ph,u);c.clip();c.fillStyle='#d5cbb6';c.fillRect(px,py,pw,ph);if(im){c.translate(px,py);filmShow(c,im.im,im.w,im.h,pw,ph,k,'in')}c.restore()
 const tx=tall?px:px+pw+u*4,tw=tall?pw:x+w-u*4-tx;let ty=tall?py+ph+u*6:py+u*3;c.textAlign='left';c.fillStyle='#8a6a2f';c.font='600 '+u*2.4+'px '+filmSans;c.fillText('MCurator 標本護照',tx,ty);ty+=u*6.4;c.fillStyle='#211d16';c.font='600 '+u*5+'px '+filmSerif;for(const r of filmWrap(c,it.name,tw,2)){c.fillText(r,tx,ty);ty+=u*6}
 const rows=[['學名',it.sci||'物種待確認',1],['類別',it.kind],['年代',it.age||'待補'],['產地',it.place||'待補'],['尺寸',it.size]].filter(r=>r[1]);ty+=u*.4
 rows.forEach(([n,v,sci],i)=>{c.font=(sci&&it.sci?'italic ':'')+u*3.1+'px '+(sci?filmSerif:filmSans);const l=filmWrap(c,v,tw-u*10,2),need=l.length*u*4.2+u*1.8;if(ty+need>y+h-u*1.5)return;c.save();c.globalAlpha*=on(i);c.strokeStyle='#211d1626';c.lineWidth=u*.15;c.beginPath();c.moveTo(tx,ty-u*3.2);c.lineTo(tx+tw,ty-u*3.2);c.stroke();c.fillStyle='#211d16';l.forEach((r,j)=>c.fillText(r,tx+u*10,ty+u*.6+j*u*4.2));c.fillStyle='#75694f';c.font=u*2.7+'px '+filmSans;c.fillText(n,tx,ty+u*.6);c.restore();ty+=need+u*.8})
}
function filmTitle(c,W,H,u,text,k,secs){filmDark(c,W,H);c.save();c.globalAlpha*=filmEase(k*secs/.8);c.textAlign='center';c.fillStyle='#f3f0ea';let s=u*10.5;c.font='600 '+s+'px '+filmSerif;let r=filmWrap(c,text,W*.84,4);if(r.length>2){s=u*8;c.font='600 '+s+'px '+filmSerif;r=filmWrap(c,text,W*.84,5)}r.forEach((l,i)=>c.fillText(l,W/2,H*.46+(i-(r.length-1)/2)*s*1.35+s*.3));c.fillStyle='#f0cf95';c.fillRect(W/2-u*5,H*.46+r.length/2*s*1.35+u*3,u*10,u*.35);c.restore()}
function filmEnd(c,W,H,u,f,lines,t,secs){filmDark(c,W,H);c.textAlign='center';const row=u*9.2,all=lines.length*row,box=H*.62,y0=H*.3,move=Math.max(0,all-box)*filmEase((t-1.2)/Math.max(1,secs-2.6));c.fillStyle='#f3f0ea';c.font='600 '+u*6+'px '+filmSerif;c.fillText(filmWrap(c,f.title,W*.86,1)[0]||'',W/2,H*.15);c.save();c.beginPath();c.rect(0,y0-u*5,W,box+u*3);c.clip();lines.forEach(([a,b],i)=>{const y=y0+i*row-move;c.fillStyle='#f3f0ea';c.font='600 '+u*3.1+'px '+filmSans;c.fillText(filmWrap(c,a,W*.86,1)[0]||'',W/2,y);c.fillStyle='#b9b5ac';c.font=u*2.7+'px '+filmSans;c.fillText(filmWrap(c,b,W*.9,1)[0]||'',W/2,y+u*4)});c.restore();c.fillStyle='#f0cf95';c.font='bold '+u*2.8+'px Georgia';c.fillText('MCurator',W/2,H-u*4)}
// ---- one player: it keeps the clock, the clips near the clock, and the sound. The preview, the visitor and the saved file all use it.
const filmSound={cx:null,buf:new Map()}
const filmCx=()=>filmSound.cx||=new (window.AudioContext||window.webkitAudioContext)()
async function filmBuffer(u){const B=filmSound.buf;if(!B.has(u)){const p=fetch(src(u)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>filmCx().decodeAudioData(b));B.set(u,p);p.catch(()=>B.delete(u));if(B.size>24)B.delete(B.keys().next().value)}return B.get(u)}
function filmPlayer(canvas,film,{tick=()=>{},ended=()=>{},out=null}={}){
 const c=canvas.getContext('2d',{alpha:false}),off=document.createElement('canvas'),P={t:0,on:false,busy:false,canvas,film,dead:false},clips=new Map(),pics=new Map();let base=0,t0=0,T=filmTimes(film),raf=0,sounds=[],run=0,musicGain=null,master=null
 const need=()=>{if(!P.dead)P.dirty=true}
 const pic=u=>{if(!u)return null;let r=pics.get(u);if(!r){r={im:new Image(),w:0,h:0,ok:false};r.wait=new Promise(d=>{r.im.onload=()=>{r.ok=true;r.w=r.im.naturalWidth;r.h=r.im.naturalHeight;need();d()};r.im.onerror=()=>{r.bad=true;need();d()}});if(/^https?:/.test(u)&&!u.startsWith(location.origin))r.im.crossOrigin='anonymous';r.im.src=src(u);pics.set(u,r)}return r}
 const clip=p=>{const s=filmPic(P.film,p.pic);if(s.kind!=='video')return null;const key=p.id+'|'+s.film;let r=clips.get(key);if(!r){const v=document.createElement('video');v.muted=v.defaultMuted=true;v.playsInline=true;v.preload='auto';v.disableRemotePlayback=true;r={v,p,ok:false};r.wait=new Promise(d=>{v.onloadeddata=()=>{r.ok=true;need();d()};v.onerror=()=>{r.bad=true;need();d()}});v.onseeked=need;v.src=src(s.film);clips.set(key,r)}r.p=p;r.key=key;r.hold=s.hold;return r}
 const drop=r=>{r.v.pause();r.v.removeAttribute('src');r.v.load();clips.delete(r.key)}
 const near=i=>{const keep=new Set();for(const j of [i-1,i,i+1]){const p=P.film.parts[j];if(!p)continue;const r=clip(p);if(r)keep.add(r.key);const s=filmPic(P.film,p.pic);if(s.still)pic(s.still)}for(const r of [...clips.values()])if(!keep.has(r.key))drop(r)}
 const at=t=>{const a=T.at;let i=a.findIndex(x=>t<x[1]);return i<0?a.length:i}
 function place(r,local,len,live){const v=r.v;if(!r.ok||!v.duration)return;const from=Math.min(r.p.from||0,Math.max(0,v.duration-.3)),have=v.duration-from,rate=r.p.hear?1:Math.min(1,Math.max(.65,have/len)),span=Math.max(.2,have-.04),want=from+(r.hold?Math.min(local*rate,span):(local*rate)%span);if(r.hold&&local*rate>=span)live=false // a process stops at its result instead of starting over
  if(live){v.playbackRate=rate;if(v.ended||Math.abs(v.currentTime-want)>.4&&!v.seeking)v.currentTime=want;if(v.paused)v.play().catch(()=>{})}else{if(!v.paused)v.pause();if(!v.seeking&&Math.abs(v.currentTime-want)>.045)v.currentTime=want}}
 function part(x,i,local,W,H,u){const p=P.film.parts[i],len=T.at[i][1]-T.at[i][0],k=Math.min(1,Math.max(0,local/len)),s=filmPic(P.film,p.pic),still=s.still?pic(s.still):null,im=still?.ok?still:null,move=calm&&!out?'still':p.move
  if(s.kind==='title')filmTitle(x,W,H,u,p.head||P.film.title,k,len)
  else if(s.kind==='video'){const r=clip(p);x.fillStyle='#0b0c0e';x.fillRect(0,0,W,H);if(r.ok&&r.v.readyState>1)filmShow(x,r.v,r.v.videoWidth,r.v.videoHeight,W,H,k,move);else if(im)filmShow(x,im.im,im.w,im.h,W,H,k,move)}
  else if(s.kind==='image'){x.fillStyle='#0b0c0e';x.fillRect(0,0,W,H);if(im)filmShow(x,im.im,im.w,im.h,W,H,k,move)}
  else if(s.kind==='map')filmMap(x,W,H,u,s.it,k,len);else if(s.kind==='time')filmTime(x,W,H,u,s.it,k,len,im);else if(s.kind==='card')filmCard(x,W,H,u,s.it,k,len,im)
  else if(s.kind==='solid'){filmDark(x,W,H);const r=show3dGet(s.it);if(r.M){const was=show3d.square;show3d.square=true;show3dDraw(r.M,(move==='still'?.5:.2+k*len*.32));show3d.square=was;const o=show3d.out,h=H*(W>H?1.02:.84),w=h*o.width/o.height,z=Math.min(1,W*.96/w);x.drawImage(o,(W-w*z)/2,(H*.92-h*z)/2,w*z,h*z)}else{if(im)filmFill(x,im.im,im.w,im.h,W,H*.86,1,0,0,true);if(!r.bad)P.dirty=true}}
  else{filmDark(x,W,H);x.textAlign='center';x.fillStyle='#ffb59f';x.font=u*4.4+'px '+filmSans;x.fillText(s.why,W/2,H/2)}
  if(s.label){x.save();x.font=u*3+'px '+filmSans;x.textAlign='right';const w=x.measureText(s.label).width;x.fillStyle='#0b0c0eb0';x.beginPath();x.roundRect(W-u*3-w-u*2.4,u*3,w+u*2.4,u*5.2,u*.7);x.fill();x.fillStyle='#f3f0ea';x.fillText(s.label,W-u*4.2,u*6.7);x.restore()}
  if(p.head&&s.kind!=='title'){x.save();x.globalAlpha*=filmEase((local-.25)/.6);x.textAlign='left';x.shadowColor='#000';x.shadowBlur=u*2;x.fillStyle='#fff';x.font='600 '+u*6+'px '+filmSerif;filmWrap(x,p.head,W*.8,2).forEach((r,j)=>x.fillText(r,u*5,u*15+j*u*7.4));x.restore()}
 }
 function draw(){
  const W=canvas.width,H=canvas.height,u=Math.min(W,H)/100,i=at(P.t),n=P.film.parts.length;near(Math.min(i,n-1));c.globalAlpha=1
  const layer=(j,local,a)=>{if(a>=1)return part(c,j,local,W,H,u);if(off.width!==W||off.height!==H){off.width=W;off.height=H}part(off.getContext('2d'),j,local,W,H,u);c.globalAlpha=a;c.drawImage(off,0,0);c.globalAlpha=1}
  if(!n){filmDark(c,W,H);c.textAlign='center';c.fillStyle='#b9b5ac';c.font=u*5+'px '+filmSerif;c.fillText('按「＋」放進第一段',W/2,H/2);return}
  if(i>=n){for(const r of clips.values())r.v.pause();const l=P.t-T.body;if(T.lines.length&&l>=0&&T.total>T.body){filmEnd(c,W,H,u,P.film,T.lines,l,T.total-T.body);if(l<filmMix){layer(n-1,T.at[n-1][1]-T.at[n-1][0],1-l/filmMix)}}else part(c,n-1,T.at[n-1][1]-T.at[n-1][0],W,H,u);return}
  const [a,b]=T.at[i],local=P.t-a,p=P.film.parts[i];for(const r of clips.values()){if(r.p===p)place(r,local,b-a,P.on);else{if(!r.v.paused)r.v.pause();if(r.p===P.film.parts[i+1])place(r,0,partSecs(r.p),false)}}
  if(i&&local<filmMix){part(c,i-1,T.at[i-1][1]-T.at[i-1][0],W,H,u);layer(i,local,Math.max(.001,local/filmMix))}else part(c,i,local,W,H,u)
  if(P.film.subs){const q=filmCues(p,b-a).find(q=>local>=q[0]&&local<q[1]);if(q){const z=W<H?5.4:5.1;c.font='600 '+u*z+'px '+filmSans;c.textAlign='center';const rows=filmWrap(c,q[2],W*.86,3),low=W<H?H*.86:H-u*7;c.save();c.lineJoin='round';c.strokeStyle='#000000c0';c.lineWidth=u*.9;c.shadowColor='#000';c.shadowBlur=u*1.4;c.fillStyle='#fff';rows.forEach((r,j)=>{const y=low-(rows.length-1-j)*u*(z+1.9);c.strokeText(r,W/2,y);c.fillText(r,W/2,y)});c.restore()}}
 }
 // The sound is laid out ahead on the audio clock; the picture follows that clock.
 async function sound(id){
  const cx=filmCx(),f=P.film,want=[...new Set(f.parts.filter(p=>p.voice?.file).map(p=>p.voice.file)),...(f.music?.file?[f.music.file]:[])],got={},lost=[];await Promise.all(want.map(u=>filmBuffer(u).then(b=>got[u]=b).catch(()=>lost.push(u))));if(id!==run)return null;if(lost.length)say(lost.length+' 個聲音檔讀不出來');return got
 }
 function lay(got){
  const cx=filmCx(),now=cx.currentTime+.06,f=P.film;base=now;t0=P.t;master=cx.createGain();master.connect(out||cx.destination);sounds.push({stop(){master.disconnect()}})
  const start=(buf,when,offset,dur,to)=>{const s=cx.createBufferSource();s.buffer=buf;s.connect(to);s.start(when,offset,dur);sounds.push(s);return s}
  f.parts.forEach((p,i)=>{const b=p.voice&&got[p.voice.file];if(!b)return;const a=T.at[i][0]+.15,from=p.voice.from||0,len=Math.min(p.voice.secs,b.duration-from),skip=Math.max(0,P.t-a);if(skip<len)start(b,now+Math.max(0,a-P.t),from+skip,len-skip,master)})
  const m=f.music&&got[f.music.file];if(m){const g=cx.createGain(),loud=.26*(f.loud??1),low=.075*(f.loud??1);g.connect(master);const s=cx.createBufferSource();s.buffer=m;s.loop=true;s.connect(g);s.start(now,P.t%m.duration);sounds.push(s)
   g.gain.setValueAtTime(0,now);const talk=(f.parts.map((p,i)=>p.voice?.file||p.hear?[T.at[i][0],p.voice?T.at[i][0]+.15+p.voice.secs:T.at[i][1]]:null)).filter(Boolean),is=t=>talk.some(x=>t>=x[0]&&t<x[1]);g.gain.setTargetAtTime(is(P.t)?low:loud,now,.25);for(const [a,b] of talk){if(a>P.t)g.gain.setTargetAtTime(low,now+a-P.t-.1,.22);if(b>P.t&&!is(b+.75))g.gain.setTargetAtTime(loud,now+b-P.t,.5)}const end=T.total-P.t;if(end>2)g.gain.setTargetAtTime(0,now+end-1.8,.5)}
  for(const r of clips.values())hearing(r)
 }
 function hearing(r){const p=r.p;if(!p.hear){if(r.g)r.g.disconnect();r.v.muted=true;r.g=null;return}const cx=filmCx();if(!r.node){r.node=cx.createMediaElementSource(r.v)}r.g?.disconnect();r.g=cx.createGain();r.g.gain.value=.9;r.node.connect(r.g);r.g.connect(master||out||cx.destination);r.v.muted=false}
 const hush=()=>{for(const s of sounds)try{s.stop()}catch{}sounds=[]}
 P.play=async()=>{if(P.on||P.busy||!P.film.parts.length)return;const id=++run,cx=filmCx();P.busy=true;tick(P);cx.resume?.();if(P.t>=T.total-.05)P.t=0;const got=await sound(id);if(id!==run)return;const i=at(P.t);near(Math.min(i,P.film.parts.length-1));await Promise.race([Promise.all([...clips.values()].map(r=>r.wait)),waitFor(6000)]);if(id!==run)return;if(cx.state!=='running')await Promise.race([cx.resume(),waitFor(1500)]);if(id!==run)return;P.busy=false;lay(got);P.on=true;tick(P)}
 P.pause=()=>{run++;P.busy=false;if(P.on){P.on=false;hush();for(const r of clips.values())r.v.pause()}need();tick(P)}
 P.seek=async t=>{const was=P.on||P.busy;P.pause();P.t=Math.min(T.total,Math.max(0,t));need();tick(P);if(was)await P.play()}
 P.set=f=>{P.film=f;T=filmTimes(f);P.t=Math.min(P.t,T.total);need()}
 P.times=()=>T;P.now=()=>at(P.t)
 P.stop=()=>{if(P.dead)return;run++;P.dead=true;P.on=false;cancelAnimationFrame(raf);hush();for(const r of [...clips.values()])drop(r);pics.clear()}
 P.ready=async()=>{for(const p of P.film.parts){const s=filmPic(P.film,p.pic);if(s.still)await Promise.race([pic(s.still).wait,waitFor(8000)]);if(s.kind==='solid'){const r=show3dGet(s.it);for(let n=0;n<80&&!r.M&&!r.bad;n++)await waitFor(100)}}}
 let heard='';const loop=()=>{if(P.dead)return;raf=requestAnimationFrame(loop);if(P.on){P.t=Math.max(t0,t0+filmCx().currentTime-base);const i=at(P.t);if(i!==heard){heard=i;for(const r of clips.values())if(r.p.hear||r.g)hearing(r)}if(P.t>=T.total){P.t=T.total;P.pause();draw();tick(P);ended(P);return}draw();tick(P)}else if(P.dirty){P.dirty=false;draw()}};need();loop();return P
}
// ---- saving the film as a file. It is recorded while it plays, so it takes as long as the film; a hidden page waits.
const filmTypes=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']
const filmType=()=>window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?filmTypes.find(t=>MediaRecorder.isTypeSupported(t))||'':''
const filmSize=(ratio,short)=>{const r=filmRatios[ratio]?.[1]||16/9;return r>=1?[Math.round(short*r/2)*2,short]:[short,Math.round(short/r/2)*2]}
function filmSave(film,short,step,shown){
 const type=filmType();let stop=()=>{};const done=(async()=>{
  if(!type)throw Error('這個瀏覽器不能存成影片檔，請用新版的 Chrome、Edge 或 Safari。')
  const cx=filmCx(),out=cx.createMediaStreamDestination(),canvas=document.createElement('canvas');[canvas.width,canvas.height]=filmSize(film.ratio,short);canvas.getContext('2d',{alpha:false}).fillRect(0,0,2,2);shown?.(canvas)
  // A silent source keeps the sound track running from the first frame to the last.
  const quiet=cx.createConstantSource(),zero=cx.createGain();zero.gain.value=0;quiet.connect(zero).connect(out);quiet.start();let over,fail;const end=new Promise((r,j)=>{over=r;fail=j}),bits=[]
  const P=filmPlayer(canvas,structuredClone(film),{out,tick:p=>step(p.t/p.times().total,p),ended:()=>setTimeout(over,250)});let rec
  const wait=()=>{if(!rec||rec.state==='inactive')return;if(document.hidden){P.pause();if(rec.state==='recording')rec.pause()}else P.play().then(()=>{if(P.on&&rec.state==='paused')rec.resume()})}
  try{stop=()=>fail(Object.assign(Error('stop'),{name:'AbortError'}));await Promise.race([P.ready(),end]);const st=canvas.captureStream(30);for(const t of out.stream.getAudioTracks())st.addTrack(t);rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:short>=1080?1.2e7:6e6,audioBitsPerSecond:160000});rec.ondataavailable=e=>e.data.size&&bits.push(e.data);rec.onerror=()=>fail(Error('錄製中斷了，請再試一次。'));document.addEventListener('visibilitychange',wait)
   if(document.hidden)await Promise.race([new Promise(r=>document.addEventListener('visibilitychange',r,{once:true})),end]);const go=P.play();await Promise.race([go,end]);rec.start(1000);await end;const last=new Promise(r=>rec.onstop=r);rec.stop();await last;if(!bits.length)throw Error('沒有錄到畫面，請再試一次。');return new Blob(bits,{type:type.split(';')[0]})}
  finally{document.removeEventListener('visibilitychange',wait);if(rec&&rec.state!=='inactive')rec.stop();P.stop();quiet.stop()}})();return {done,stop:()=>stop()}
}
// ---- one recording for the whole film, cut at its pauses near where the words of each part should end
// Every sentence is laid against the pauses: its length says how long it should take, so one long pause cannot mislead the rest.
const filmBeats=t=>{const c=(t.match(/[\u3040-\u30ff\u3400-\u9fff]/g)||[]).length,w=t.toLowerCase().match(/[a-zà-ÿ]+|\d/g)||[];return c+w.reduce((n,x)=>n+(/\d/.test(x)?1.5:Math.max(1,(x.replace(/e$/,'').match(/[aeiouyà-ÿ]+/g)||[]).length)),0)}
async function filmCut(f,file){
 const b=await filmBuffer(file),d=b.getChannelData(0),step=Math.round(b.sampleRate*.02),n=Math.floor(d.length/step),e=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=i*step,z=j+step;j<z;j+=4)s+=d[j]*d[j];e[i]=Math.sqrt(s/(step/4))}
 const top=[...e].sort((a,b)=>a-b)[Math.floor(n*.95)]||1,low=top*.07,parts=f.parts.filter(p=>p.text.trim());let a=-1,first=0,last=n;while(first<n&&e[first]<low)first++;while(last>first&&e[last-1]<low)last--;if(!parts.length||last<=first)return 0
 let gaps=[];for(let i=first;i<=last;i++){if(i<last&&e[i]<low){if(a<0)a=i}else if(a>=0){if(i-a>=8)gaps.push([a*.02,i*.02]);a=-1}}
 const says=parts.flatMap((p,k)=>{const q=(p.text.match(/[^。！？.!?\n]+[。！？.!?\n]*[」』”"）)]*/g)||[p.text]).filter(x=>filmBeats(x)>0);return (q.length?q:[p.text]).map((x,i,l)=>({n:Math.max(1,filmBeats(x)),end:i===l.length-1,k}))}),N=says.length,A=first*.02,Z=last*.02
 if(gaps.length>140)gaps=[...gaps].sort((x,y)=>y[1]-y[0]-x[1]+x[0]).slice(0,140).sort((x,y)=>x[0]-y[0])
 const cuts=[];if(gaps.length>=N-1&&N>1){
  const quiet=[...gaps].sort((x,y)=>y[1]-y[0]-x[1]+x[0]).slice(0,N-1).reduce((s,g)=>s+g[1]-g[0],0),beat=(Z-A-quiet)/says.reduce((s,x)=>s+x.n,0),M=gaps.length,best=[],from=[],fit=(i,t)=>{const w=says[i].n*beat+.12;return ((t-w)/(w*.3+.35))**2},prize=(i,g)=>Math.min(1.5,g[1]-g[0])*(says[i].end?2.4:1.6)
  for(let i=0;i<N-1;i++){best[i]=new Float64Array(M).fill(1e12);from[i]=new Int16Array(M).fill(-1);for(let j=i;j<M-(N-2-i);j++){if(!i){best[0][j]=fit(0,gaps[j][0]-A)-prize(0,gaps[j]);continue}for(let h=i-1;h<j;h++){const t=gaps[j][0]-gaps[h][1];if(t<.1)continue;const v=best[i-1][h]+fit(i,t);if(v<best[i][j]){best[i][j]=v;from[i][j]=h}}best[i][j]-=prize(i,gaps[j])}}
  let j=0,min=1e12;for(let h=0;h<M;h++){const v=best[N-2][h]+fit(N-1,Z-gaps[h][1]);if(v<min){min=v;j=h}}for(let i=N-2;i>=0;i--){if(says[i].end)cuts[says[i].k]=(gaps[j][0]+gaps[j][1])/2;j=from[i][j]}}
 if(cuts.length!==parts.length-1||cuts.some(isNaN)){const w=parts.map(p=>Math.max(1,filmBeats(p.text))),sum=w.reduce((x,y)=>x+y,0);let acc=0;cuts.length=0;w.slice(0,-1).forEach(x=>{const t=A+(acc+=x)/sum*(Z-A),g=gaps.reduce((m,g)=>Math.abs((g[0]+g[1])/2-t)<Math.abs(m-t)?(g[0]+g[1])/2:m,1e9);cuts.push(Math.abs(g-t)<2&&g>(cuts.at(-1)??A)+.3?g:t)})}
 const edge=[Math.max(0,A-.08),...cuts,Math.min(b.duration,Z+.25)];parts.forEach((p,i)=>p.voice={file,from:edge[i],secs:Math.max(.2,edge[i+1]-edge[i]),whole:true});return parts.length
}
// ---- a first version from one specimen. It says only what the record says.
function filmDraft(it){
 const f=filmNew(it.name),stop=t=>!t||/[。！？]$/.test(t)?t:t+'。',age=plainAge(it.age),name=isWild(it)?it.name+'的展示模型':it.name,bits=(it.story||'').trim().match(/[^。！？]+[。！？]*/g)||[],half=Math.ceil(bits.length/2),add=(...a)=>f.parts.push(filmPart(...a))
 add('title','','',{head:it.name});add('item',it.id,'你現在看到的，是'+name+'。'+bits.slice(0,half).join(''));if(it.sci)add('card',it.id,'它的學名是 '+it.sci+'。'+(it.size?'尺寸是'+stop(it.size):''));else add('card',it.id,'物種還沒有確認，也許你能幫上忙。')
 if(it.lat!=null&&it.place)add('map',it.id,'它來自'+stop(plainAge(it.place)));if(age&&ageOf(it)!=null)add('time',it.id,(/原型/.test(it.age)?'原型動物生活在':'它的年代是')+age+'。');if(bits.length>half)add('item',it.id,stop(bits.slice(half).join('')),{move:'out',from:3})
 add('title','','',{head:'每一件標本，都有自己的來歷'});return f
}
