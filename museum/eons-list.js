// The hall of geological time: one way from the birth of the Earth to today, a hall for every age, a dark passage for every mass extinction.
// How real museums do it (Field Museum, Smithsonian, Royal Tyrrell, the Trail of Time at the Grand Canyon): one fixed way, a sign with the age at
// each door, the line of time under foot, and a break in colour where an extinction cuts the story. Only that idea is taken; words and pieces are our own.
// The building is too large to stand in memory at once: a room is put up when the visitor comes near and taken down when he is far away.
'use strict'
const eonTour='/welcome/assets/tour/',eonRev=14
const eonExt=[[445,'奧陶紀末'],[372,'泥盆紀晚期'],[251.9,'二疊紀末'],[201.4,'三疊紀末'],[66,'白堊紀末']]
// ---- the Earth of each age as a globe: id, name, map, millions of years, words. Maps with a number are PALEOMAP (C. R. Scotese, CC BY 4.0); the others are drawn.
const eonGlobes=[['magma','岩漿海時代的地球','wild/earth-magma.jpg',4500,'表面大多是熔化的岩石，暗色的部分剛開始凝成薄殼。示意圖，沒有真實的地理資料。'],['hadean','剛有海洋的地球','wild/earth-hadean.jpg',4200,'古老鋯石的成分顯示，這時候可能已經有液態水。陸地的位置沒有人知道，這裡只是示意。'],['archean','太古宙的地球','wild/earth-archean.jpg',3000,'海水溶著很多鐵，有研究認為看起來偏綠。陸塊還很小，位置只是示意。'],['snow','雪球地球','wild/earth-snow.jpg',650,'冰層可能一度逼近赤道。露出多少海面至今還在爭論，這裡只是示意。'],
 ['59','寒武紀的地球',59,500,'大部分陸地集中在南半球，上面還沒有森林。淺海淹過大陸邊緣。'],['55','奧陶紀的地球',55,460,'幾塊大陸散在南半球，中間是寬廣的淺海。'],['51','志留紀的地球',51,430,'冰退了，海面回升。北邊的幾塊大陸越靠越近。'],['45','泥盆紀的地球',45,370,'北邊的大陸已經併在一起，南方大陸也慢慢靠過來。森林開始出現。'],['39','石炭紀的地球',39,310,'盤古大陸快要合攏。赤道是潮濕的森林，南極一帶蓋著冰。'],['34','二疊紀的地球',34,260,'盤古大陸從北到南連成一片，內陸離海很遠，又乾又熱。'],['30','三疊紀的地球',30,220,'陸地還是一整塊，從南走到北不必過海。'],['24','侏羅紀的地球',24,160,'盤古大陸裂開，中央大西洋打開了一道窄窄的海。'],['20','白堊紀早期的地球',20,120,'南美洲和非洲正要分開，印度離開了南方大陸。'],['15','白堊紀晚期的地球',15,75,'海平面很高，淺海切過北美洲。大陸的樣子已經看得出來。'],['10','古近紀的地球',10,50,'極區沒有大片的冰。印度正撞向亞洲，喜馬拉雅開始升起。'],['03','新近紀的地球',3,15,'大陸幾乎就是今天的位置，南極已經蓋上冰層。'],['ice','冰河時期的地球','wild/earth-ice.jpg',.02,'約兩萬年前，冰蓋住北美洲和北歐的大片土地。冰層範圍是示意。'],['now','今天的地球','/welcome/assets/earth-8k.webp',0,'這是你現在站著的地方。']]
wildGroups.push(['earth','從前的地球'])
for(const [k,name,map,ma,story] of eonGlobes){const id='earth-'+k;wildList.push({id,name,sci:'',kind:'其他',age:ma?eonWhen(ma):'現在',ma,story,mount:'plinth',s:1.25,of:'earth',weak:false,map:typeof map==='number'?'/welcome/assets/paleo/'+String(map).padStart(2,'0')+'.jpg':map});wildSize[id]=[1,1.14,1]}
// millions of years as words: 445 -> 4 億 4,500 萬
function eonMa(t){if(t<.01)return Math.round(t*1e4)*100+' ';const w=Math.round(t*100),y=Math.floor(w/1e4),r=w%1e4;return [y&&y+' 億',r&&r.toLocaleString('en-US')+' 萬'].filter(Boolean).join(' ')}
function eonWhen(t){return '約 '+eonMa(t).trimEnd()+(t<.01?' 年前':'年前')}
// ---- models made for this hall. of 'eon': built from formulas after published descriptions (tools/eon-models.py); the others are the owner's own print models (tools/bone-pack.py).
for(const [id,name,sci,kind,age,ma,story,mount,s,of] of [
 ['zircon','鋯石晶體，放大上千倍','','礦物','冥古宙',4404,'真的只有沙粒大小。西澳洲傑克山有一粒鋯石，測出來約 44 億 400 萬年，是目前已知最老的地球物質。岩石毀掉了，它還在。','case',.62,'eon'],
 ['stroma','疊層石剖面','','岩石','太古宙',3480,'一層深、一層淺，是微生物墊一次次黏住泥沙留下的。圓丘朝著光往上長。今天的澳洲鯊魚灣還看得到活的疊層石。','plinth',.95,'eon'],
 ['bif','條帶狀鐵礦','','岩石','元古宙早期',2480,'紅色是含鐵的燧石，深灰色是鐵礦物。海水裡的鐵遇到氧，一層層沉下來。今天煉鋼用的鐵，大多來自這種岩石。','plinth',.95,'eon'],
 ['dickin','狄更遜蟲','Dickinsonia','化石','埃迪卡拉紀',555,'扁平的身體上排滿細條，沒有嘴也沒有腳。有些化石留下膽固醇類的分子，支持牠是早期的動物。','plinth',.8,'eon'],
 ['charnia','查恩海筆','Charnia','化石','埃迪卡拉紀',560,'像一片葉子，卻不是植物，牠住在照不到陽光的海底。1957 年，英國的學生在前寒武紀岩石上發現了牠。','plinth',.85,'eon'],
 ['trilo','三葉蟲','Trilobita','化石','寒武紀',508,'身體分成左、中、右三葉，所以叫三葉蟲。牠們從寒武紀早期一直活到二疊紀末，將近兩億七千萬年。','case',.66,'fossil'],
 ['archaeo','古杯動物','Archaeocyatha','化石','寒武紀早期',520,'像兩個套在一起的杯子，壁上滿是小孔，用來濾水。牠們蓋出動物史上最早的礁，後來很快就消失了。','plinth',.75,'eon'],
 ['orthoalive','直角石，活著的樣子','Orthocerida','化石','奧陶紀',460,'章魚和鸚鵡螺的遠親，住在又長又直的殼裡。殼裡的氣室幫牠浮在水中。身體和顏色是推測的。','hang',2.6,'fossil'],
 ['orthocone','直角石的殼','Orthocerida','化石','奧陶紀',460,'一圈圈的線是氣室的隔板。動物住在最寬的那一端，長大以後就往前搬，再封住後面。','case',.8,'fossil'],
 ['grapto','筆石','Didymograptus','化石','奧陶紀中期',465,'看起來像鉛筆畫在石頭上，所以叫筆石。每一根鋸齒都是一隻小動物的家，整群一起在海裡漂。牠們演化快、分布廣，是比對地層年代的好幫手。','plinth',.8,'eon'],
 ['cooksonia','頂囊蕨','Cooksonia','化石','志留紀中期',430,'最早一批有維管束的陸生植物，真正的高度只有幾公分。沒有葉子也沒有根，枝條頂端的小囊用來放孢子。','plinth',.75,'eon'],
 ['halys','鏈珊瑚','Halysites','化石','志留紀',430,'一個個小管子排成一串，從上面看就像鏈條。每根管子裡住過一隻珊瑚蟲。','plinth',.8,'eon'],
 ['crinoid','海百合','Crinoidea','化石','志留紀',428,'名字像花，其實是動物，和海星是親戚。牠用莖固定在海底，張開羽毛般的手臂撈食物。','plinth',.85,'fossil'],
 ['lepido','鱗木樹幹','Lepidodendron','化石','石炭紀',310,'菱形的花紋是葉子掉落後留下的痕跡。鱗木能長到三十公尺以上，是石松的親戚，和今天的大樹沒有直接關係。','plinth',1.25,'eon'],
 ['atopo','奇異濾齒龍頭骨','Atopodentatus unicus','化石','三疊紀中期',244,'嘴巴往兩邊張開，像一把錘子。牠可能貼著海底刮下海藻來吃，是很早的植食性海生爬行動物。化石在中國雲南羅平發現。','case',.75,'bone'],
 ['placodus','楯齒龍頭骨','Placodus','化石','三疊紀中期',243,'前面的牙往外伸，用來撿起貝類。嘴裡的牙又大又平，用來壓碎硬殼。','case',.55,'bone'],
 ['uinta','尤因他獸頭骨','Uintatherium','化石','始新世',45,'頭上六個骨質突起，加上一對長牙，看起來很兇，其實吃植物。體型和今天的犀牛差不多。','case',.85,'bone'],
 ['megacerops','雷獸頭骨','Megacerops','化石','始新世晚期',36,'鼻子上的叉形突起是骨頭，不是犀牛那種角。牠和馬、犀牛同屬奇蹄類。','case',.75,'bone'],
 ['basilo','龍王鯨頭骨','Basilosaurus','化石','始新世晚期',38,'剛發現時被當成爬行動物，名字的意思是「蜥蜴之王」。牠是早期的鯨魚，身長可達十五公尺以上，還留著小小的後腿。','case',.75,'bone'],
 ['platybelo','鏟齒象頭骨','Platybelodon','化石','中新世',13,'下巴又長又扁，前端有一對平平的門牙。從磨損看，牠可能用來割下粗硬的植物，不只是挖水草。','case',.85,'bone'],
 ['meiolania','卷角龜骨架','Meiolania','化石','更新世',.1,'頭上長角、尾巴帶刺的陸龜親戚，頭縮不進殼裡。化石最出名的產地是澳洲外海的豪勳爵島。','platform',1.7,'bone']])wildList.push({id,name,sci,kind,age,ma,story,mount,s,of,weak:false})
wildGroups.push(['eon','早期的地球與生命'])
// ---- the halls, oldest first. films: [file, name, words, millions of years]; "era:" are the scenes of the homepage, the rest are clips of the film library.
// solids: models, the first one is the main piece. real: specimens of the collection. dir and place on the plan are in eons.js.
const eonHalls=[
 {id:'had',name:'冥古宙',span:[4567,4031],title:'地球誕生',color:'#6a463d',see:'岩漿海的地球、最老的鋯石、最早的海',text:'地球在塵埃和岩石的撞擊中長大。剛開始表面是岩漿，月球也在這段時間誕生。這五億多年的岩石幾乎都不見了，只留下沙粒大小的鋯石。它們的成分透露，44 億年前可能已經有水。',
  films:[['era:pre-magma','岩漿海','剛形成的地球，表面是滾燙的岩漿。',4500],['how-earth-grow','撞擊中長大','岩石一塊塊撞上來，地球越變越大。',4550],['how-earth-moon','月球怎麼來','多數研究認為，一顆火星大小的天體撞上地球，碎片聚成了月球。',4510],['era:pre-rain','第一場雨','水氣凝結成雨，落在滾燙的岩石上。',4300],['how-earth-disk','太陽系的塵埃盤','行星從繞著太陽的塵埃和氣體裡長出來。',4567],['era:pre-ocean','最早的海','雨水匯成海洋。',4100]],
  solids:['earth-magma','zircon','earth-hadean'],note:['還沒有生命證據','這個展廳沒有化石。冥古宙的地層幾乎全部消失了，目前也沒有公認的生命痕跡。']},
 {id:'arc',name:'太古宙',span:[4031,2500],title:'最早的生命',color:'#73495a',see:'疊層石剖面、海底熱泉、太古宙的地球',text:'生命出現了，而且只有微生物。它們在淺水裡黏住泥沙，一層一層蓋出圓丘狀的疊層石。西澳洲皮爾巴拉的疊層石約有 34 億 8,000 萬年，是最早的生命證據之一，不過仍有學者提出質疑。',
  films:[['era:pre-eoarchean','始太古代的海','海洋已經出現。最早的生命痕跡還有爭議。',3800],['ai-stromatolites','疊層石海岸','微生物黏住泥沙，一層層長高。',3400],['how-smoker','海底熱泉','熱水從海床噴出來。有一派看法認為，生命可能在這種地方開始。',3700],['era:pre-paleoarchean','古太古代','微生物在淺水裡蓋出疊層石。',3480],['era:pre-mesoarchean','中太古代','淺海邊鋪著一層微生物墊。',3000],['era:pre-neoarchean','新太古代','穩定的大陸地塊慢慢成形。',2650]],
  solids:['earth-archean','stroma'],note:['看不見的主角','太古宙的生命都是微生物，沒有骨頭也沒有殼。能看見的，是牠們留下的岩石。']},
 {id:'pro',name:'元古宙',span:[2500,538.8],title:'空氣裡有了氧',color:'#7a4f55',see:'條帶狀鐵礦、狄更遜蟲、查恩海筆、雪球地球',text:'微生物行光合作用，放出氧氣。海裡的鐵先沉成一條條紅色岩層，大約 24 億年前，空氣裡也開始有氧。後來冰雪幾度蓋住地球。冰退以後，海底出現了肉眼看得見的大型生物。',
  films:[['era:pre-rhyacian','大氧化事件','空氣裡開始累積氧氣。',2300],['how-bif','條帶狀鐵礦','海水裡的鐵遇到氧，一層層沉到海底。',2500],['era:pre-cryogenian','雪球地球','冰層可能一度逼近赤道。',650],['era:era-ediacaran','埃迪卡拉的海底花園','柔軟的生物鋪在海底，沒有嘴也沒有腳。',555],['how-earth-oxygen','地球換了顏色','氧氣讓陸地上的鐵生鏽，變成紅色。',2300],['era:pre-tonian','羅迪尼亞超大陸','大部分陸塊拼在一起，後來又裂開。',900]],
  solids:['earth-snow','bif','dickin','charnia']},
 {id:'cam',name:'寒武紀',span:[538.8,486.9],title:'動物忽然變多',color:'#66714f',see:'三葉蟲、古杯動物、伯吉斯頁岩的動物',text:'兩千多萬年之間，海裡冒出大多數動物門類。牠們開始長殼、長眼睛、挖洞，也開始獵食。加拿大的伯吉斯頁岩連柔軟的身體都保存下來，五隻眼睛的歐巴賓海蠍就是在那裡發現的。',
  films:[['era:era-cambrian-2','三葉蟲登場','三葉蟲在淺海擴散開來。',514],['ai-pal-opabinia','歐巴賓海蠍','五隻眼睛，前面伸出一條帶爪的長管。',508],['ai-pal-hallucigenia','怪誕蟲','背上長刺，用細軟的腳走路。早期的復原圖曾把牠畫顛倒。',508],['era:era-miaolingian','伯吉斯的海','泥流蓋住海底，連柔軟的身體都留了下來。',506],['ai-pal-wiwaxia','威瓦西亞蟲','身上蓋滿鱗片和長刺，在海底爬行。',508],['era:era-furongian','寒武紀最後的海','淺海漫過大陸邊緣。',491]],
  solids:['earth-59','trilo','archaeo']},
 {id:'ord',name:'奧陶紀',span:[486.9,443.1],title:'熱鬧的淺海',color:'#3b6b72',see:'直角石、筆石、等稱蟲',text:'海水淹過大陸，形成廣大的淺海，海裡的動物種類大增。直角石是大型獵食者，有的殼長達好幾公尺。筆石整群在水中漂。這時候的魚大多還沒有下顎。',
  films:[['era:era-ordovician-middle','奧陶紀中期','淺海裡的生物越來越多。',465],['ai-pal-isotelus','等稱蟲','最大的三葉蟲之一，有的長到七十公分。',450],['ai-pal-sacabambaspis','薩卡班甲魚','沒有下顎的早期魚類，化石最早在玻利維亞發現。',465],['era:era-ordovician-late','奧陶紀晚期','大滅絕之前的海底。',450],['era:era-ordovician-early','奧陶紀早期','寒武紀之後，海底慢慢換了一批生物。',480]],
  solids:['earth-55','orthoalive','grapto']},
 {id:'x1',ext:0},
 {id:'sil',name:'志留紀',span:[443.1,419.6],title:'綠色爬上陸地',color:'#54786a',see:'頂囊蕨、鏈珊瑚、海百合',text:'冰退了，珊瑚和海百合重新長滿淺海。岸邊的濕地上，頂囊蕨站了起來。它只有幾公分高，沒有葉子，卻是已知最早有維管束的植物之一。陸地從這裡開始變綠。',
  films:[['era:era-wenlock','志留紀的岸邊','水面下是礁石，水面上是矮小的植物。',430],['ai-cooksonia-shore','最早的陸地植物','頂囊蕨長在潮濕的泥地上。',428],['ai-pal-eurypterus','廣翅鱟','用寬扁的腳划水。牠是蜘蛛和蠍子的遠親。',425],['era:era-llandovery','大滅絕之後','倖存的類群重新擴散。',438],['era:era-ludlow','志留紀晚期','海水慢慢退出一些海岸。',425]],
  solids:['earth-51','cooksonia','halys','crinoid']},
 {id:'dev',name:'泥盆紀',span:[419.6,358.9],title:'魚的時代',color:'#4c6a86',see:'鄧氏魚頭甲、提塔利克魚、最早的森林',text:'海裡到處是魚，披著骨甲的鄧氏魚是頂級獵食者。陸地上，大約 3 億 8,500 萬年前已經有了森林。有些魚的鰭裡長出像手腳的骨頭，牠們的親戚後來走上陸地，成為所有四足動物的祖先。',
  films:[['era:era-devonian-middle','海與濕地','泥盆紀中期，植物越長越高。',388],['ai-pal-tiktaalik','提塔利克魚','有鰓也有脖子，能用鰭把身體撐起來。',375],['ai-pal-ichthyostega','魚石螈','有腳也有趾，但仍離不開水。',365],['ai-devonian-forest','最早的森林','樹木第一次連成一片。',380],['ai-pal-bothriolepis','溝鱗魚','披著骨甲的底棲魚，化石遍布各大洲。',375],['ai-pal-jaekelopterus','耶克爾鱟','可能超過兩公尺，是已知最大的節肢動物之一。',407],['ai-pal-walliserops','三叉戟三葉蟲','頭上伸出一把三叉戟，用途還在爭論。',395]],
  solids:['earth-45','dunkle']},
 {id:'x2',ext:1},
 {id:'car',name:'石炭紀',span:[358.9,298.9],title:'煤炭森林',color:'#4d6a4e',see:'鱗木樹幹、蕨類印痕、節胸蜈蚣',text:'潮濕的沼澤長滿高大的石松和蕨類。樹倒下後埋進泥裡，慢慢變成煤，石炭紀的名字就是這樣來的。當時空氣裡的氧可能比今天多，節胸蜈蚣能長到兩公尺以上。',
  films:[['ai-coal-swamp','沼澤森林','鱗木是石松的親戚，能長到三十公尺以上。',310],['ai-pal-arthropleura','節胸蜈蚣','已知最大的陸生節肢動物之一。',325],['ai-pal-hylonomus','林蜥','已知最早的爬行動物之一，化石藏在中空的樹樁裡。',318],['era:era-penn-middle','賓夕法尼亞世','成煤的濕地。',311],['ai-pal-stethacanthus','胸脊鯊','背鰭長得像一塊燙衣板。',345],['era:era-miss-middle','石炭紀早期的淺海','海百合在溫暖的淺海裡非常多。',338],['era:era-penn-late','河漫灘','氣候慢慢變乾，森林開始分散。',303]],
  solids:['earth-39','lepido','fernrock']},
 {id:'per',name:'二疊紀',span:[298.9,251.9],title:'哺乳類的遠親',color:'#8a5f48',see:'異齒龍骨架、狼蜥獸、笠頭螈',text:'陸地連成盤古大陸，內陸又乾又熱。這時候還沒有恐龍，主角是單弓類。背著帆的異齒龍看起來像恐龍，其實和我們的關係更近，因為單弓類後來有一支演化出哺乳類。',
  films:[['era:era-cisuralian','二疊紀早期','背著帆的單弓類，在水邊獵食。',285],['ai-permian-desert','紅色荒原','盤古大陸的內陸離海很遠。',265],['ai-pal-scutosaurus','盾甲龍','身體粗壯、頭上有骨瘤的植食動物。',254],['ai-pal-moschops','麝足獸','頭頂的骨頭很厚，可能會互相頂撞。',262],['ai-pal-prionosuchus','鋸齒螈','長嘴的大型兩棲類，外形像今天的長吻鱷。',275],['era:era-lopingian','大滅絕前夕','二疊紀最後的時光。',254],['ai-glossopteris','舌羊齒森林','同一種植物散布在好幾塊南方大陸，是大陸曾經相連的證據。',260]],
  solids:['dimetrodonbones','earth-34','inostran','estemmeno','diplo']},
 {id:'x3',ext:2},
 {id:'tri',name:'三疊紀',span:[251.9,201.4],title:'重新開始',color:'#945f4a',see:'奇異濾齒龍、楯齒龍、無齒龍',text:'大滅絕以後，空出來的位置換上新面孔。海裡有各種奇特的爬行動物，有的壓碎貝殼，有的刮食海藻。大約 2 億 3,000 萬年前，陸地上出現了早期的恐龍，大多還不算大。',
  films:[['era:era-triassic-early','空蕩的平原','大滅絕剛過，生命慢慢恢復。',250],['ai-pal-lystrosaurus','水龍獸','撐過大滅絕的植食動物，早期的陸地上到處都是。',250],['ai-pal-coelophysis','腔骨龍','輕巧的早期獵食恐龍。',208],['era:era-triassic-late-2','多雨的時期','約 2.33 億年前下了很久的雨，恐龍開始擴散。',233],['ai-pal-plateosaurus','板龍','早期的大型植食恐龍，用後腳走路。',210],['ai-pal-tanystropheus','長頸龍','脖子比身體還長，可能在水邊捕魚。',242],['ai-pal-lisowicia','利索維斯獸','和大象差不多大的二齒獸類，化石在波蘭。',208]],
  solids:['atopo','earth-30','placodus','henodus'],real:['i8693']},
 {id:'x4',ext:3},
 {id:'jur',name:'侏羅紀',span:[201.4,143.1],title:'巨龍的時代',color:'#4b7280',see:'劍龍骨架、腕龍、冰脊龍、蠻龍',text:'盤古大陸裂開，氣候溫暖。長脖子的蜥腳類越長越大，海裡有魚龍和蛇頸龍，也有成群的菊石。有一群小恐龍長出羽毛，鳥類就是從牠們之中來的。',
  films:[['era:era-jurassic-late','侏羅紀晚期','大型植食恐龍沿著河岸移動。',152],['ai-pal-diplodocus','梁龍','尾巴像長鞭，從頭到尾超過二十五公尺。',152],['ai-pal-allosaurus','異特龍','當時北美洲最常見的大型獵食恐龍。',150],['ai-pal-archaeopteryx','始祖鳥','有羽毛也有牙齒，介於恐龍和今天的鳥之間。',150],['ai-pal-ichthyosaurus','魚龍','外形像海豚，其實是爬行動物。',195],['ai-pal-stegosaurus','劍龍','背上兩排骨板，尾巴末端有尖刺。',150],['ai-pal-yi','奇翼龍','用皮膜當翅膀的小恐龍。',160]],
  solids:['stegobones','brachio','earth-24','cryolo','torvo','rhampho'],real:['i8978','i8980']},
 {id:'drift',pass:'大陸分家',sub:'從一整塊到五大洲',films:[['continents','五億年的大陸','看陸地怎麼合起來，又怎麼分開。',null],['ai-cretaceous-flowers','花開了','白堊紀，開花植物從水邊的小草開始擴散。',125],['how-rift','大陸怎麼裂開','地殼拉薄、下沉，海水流進來。',null]]},
 {id:'k1',name:'白堊紀早期',span:[143.1,100.5],title:'羽毛與花',color:'#7d6546',see:'尼日龍、鸚鵡嘴龍、雷神翼龍',text:'開花植物開始擴散。中國東北的湖底留下整群動物，連羽毛的痕跡都看得見，證明許多恐龍身上有羽毛。鳥類、長羽毛的恐龍和小型哺乳類，住在同一片森林。',
  films:[['era:era-cretaceous-early','湖邊的森林','火山灰落進湖裡，把動物封在泥層中。',125],['ai-pal-sinosauropteryx','中華龍鳥','第一種被發現有羽毛的非鳥類恐龍，尾巴有深淺相間的環紋。',125],['ai-pal-microraptor','小盜龍','四肢都長著飛羽，能在樹間滑翔。',120],['ai-pal-yutyrannus','羽暴龍','約九公尺長，身上仍有羽毛。',125],['ai-pal-iguanodon','禽龍','最早被命名的恐龍之一，拇指是一根尖刺。',125]],
  solids:['niger','earth-20','psitta','tupanda','dsungari'],real:['i8977']},
 {id:'k2',name:'白堊紀晚期',span:[100.5,66],title:'最後的恐龍',color:'#865a4a',see:'三角龍骨架、暴龍、棘龍、滄龍',text:'每一塊大陸都有自己的恐龍。北美洲有暴龍和三角龍，北非的河裡有棘龍，海裡是滄龍的天下。走到這個廳的盡頭，就是 6,600 萬年前的那一天。',
  films:[['era:era-cretaceous-late','北美洲的湖岸','恐龍時代的最後一段。',70],['ai-pal-velociraptor','伶盜龍','和火雞差不多大，全身有羽毛。',73],['ai-pal-elasmosaurus','薄板龍','脖子有七十多節頸椎。',80],['ai-pal-quetzalcoatlus','風神翼龍','翼展可能有十公尺，是最大的飛行動物之一。',67],['ai-pal-archelon','古巨龜','背甲像皮革，體長超過四公尺。',75],['era:era-cretaceous-late-sea','晚白堊世的海','巨大的海生爬行動物和頭足類。',85],['ai-pal-protoceratops','原角龍','蒙古沙漠裡最常見的恐龍之一。',74]],
  solids:['tribones','earth-15','trexskull','spino','mosa','ankylo','parasaur'],real:['i8694','i8685']},
 {id:'x5',ext:4},
 {id:'pg',name:'古近紀',span:[66,23],title:'換哺乳類上場',color:'#667048',see:'尤因他獸、龍王鯨、雷獸',text:'非鳥類恐龍消失以後，哺乳類越長越大，長出各種奇怪的角和牙。大約 5,600 萬年前，全球氣溫在幾千年內升高了大約攝氏五度。有一支哺乳類走回水裡，後來成為鯨魚。',
  films:[['era:era-paleocene','劫後的森林','新生代最初的林地。',62],['ai-pal-titanoboa','泰坦巨蟒','化石在哥倫比亞的煤礦，估計長十二公尺以上。',59],['ai-pal-gastornis','冠恐鳥','不會飛的大鳥，可能主要吃植物。',52],['ai-pal-pakicetus','巴基鯨','鯨魚的早期親戚，還有四條腿。',49],['ai-pal-ambulocetus','陸行鯨','能走也能游，像長了毛的鱷魚。',48],['ai-pal-paraceratherium','巨犀','已知最大的陸生哺乳類之一，沒有角。',28],['era:era-oligocene','漸新世','氣候變涼，森林開始打開。',28]],
  solids:['uinta','earth-10','basilo','megacerops'],real:['i8686']},
 {id:'ng',name:'新近紀',span:[23,2.6],title:'草原與巨鯊',color:'#827353',see:'巨齒鯊顎骨、鏟齒象、恐鶴',text:'氣候變乾，草原擴大，吃草和奔跑的動物多了起來。巨齒鯊在世界各地的海裡獵食。大約 700 萬到 600 萬年前，非洲出現了最早的人類支系。',
  films:[['era:era-miocene','中新世的草原','疏林和草原慢慢擴大。',14],['ai-pal-daeodon','恐頜豬','頭很大、滿口利牙，和河馬、鯨魚的關係可能比豬近。',21],['ai-pal-chalicotherium','爪獸','馬和犀牛的親戚，卻長著長爪。',14],['ai-pal-livyatan','利維坦鯨','牙齒超過三十公分的抹香鯨親戚，化石在祕魯。',9],['era:era-pliocene','上新世','比今天稍微溫暖的世界。',4]],
  solids:['megjaw','earth-03','platybelo','purus','terrorbird'],real:['i1555','i1779']},
 {id:'qu',name:'第四紀',span:[2.6,0],title:'冰河來來去去',color:'#4c5d6b',see:'劍齒虎、短面熊、卷角龜、渡渡鳥',text:'冰層一次次擴大又退縮。大約兩萬年前冰最多的時候，海平面比今天低一百多公尺，臺灣和亞洲大陸連在一起。許多大型動物後來消失了，原因可能是氣候，也可能是人。',
  films:[['era:era-pleistocene-2','猛瑪象草原','冰河時期的寒冷草原。',.03],['ai-pal-megaloceros','大角鹿','角展開可以超過三公尺。',.03],['ai-pal-woolly-rhino','披毛犀','長毛蓋住全身，前角又長又扁。',.04],['ai-pal-megatherium','大地懶','和大象差不多重，能站起來拉下樹枝。',.02],['ai-pal-doedicurus','星尾獸','犰狳的親戚，尾巴像帶刺的大槌。',.02],['ai-pal-dinornis-3','恐鳥','紐西蘭的巨鳥，人類上島後很快就消失了。',.0007],['how-glacier','冰川怎麼走','冰帶著石頭慢慢往下滑，把山谷磨寬。',.02]],
  solids:['meiolania','earth-ice','smilodon','shortbear','dodo']},
 {id:'now',name:'今天',span:[0,0],when:'全新世，1 萬 1,700 年前到現在',title:'你站的地方',color:'#5d6b4a',see:'臺灣黑熊、穿山甲、藍腹鷴、黑面琵鷺',text:'你走過了將近 46 億年。如果把這段路縮成一天，恐龍在晚上十一點三十九分消失，我們這種人在最後六秒才出現。臺灣黑熊、穿山甲，還有你，都是一路活到現在的後代。',
  films:[['era:era-holocene','冰退之後','最後一次冰期結束，氣候穩定下來。',.008],['ai-pal-sea-cow','斯特拉海牛','1741 年才被記錄下來，不到三十年就絕跡了。',.0003],['how-wood','木頭怎麼變石頭','埋藏從來沒有停過。今天的一棵樹，也可能是以後的化石。',null],['era:era-today','現在','從這裡回頭，就是剛才走過的路。',0]],
  solids:['earth-now','bear','pangolin','swinhoe','spoonbill','stag'],note:['下一個展廳，還沒有寫','有些研究估計，近代的滅絕速度比自然背景快上很多倍。會不會變成第六次大滅絕，和我們接下來怎麼做有關。']}]
// what each passage says: who disappeared, who came through (homepage: Barnosky et al. 2011, Nature 471:51-57, for the share of species)
const eonEnds=[['end-ordovician',445,86,'冰川擴大，海平面下降，淺海露出了海面。後來海水缺氧，可能又帶來第二波。','許多三葉蟲、腕足類、筆石和珊瑚','留下來的類群，在志留紀重新擴散',['end-ordovician-2','海水退去']],['end-devonian',372,75,'海裡大範圍缺氧，礁石成片死去。危機分成好幾波，原因還沒有定論。','珊瑚礁和許多三葉蟲。盾皮魚在最後一波消失','鯊魚、硬骨魚，以及四足動物的祖先'],['end-permian',251.9,96,'西伯利亞的火山大規模噴發，氣候急速變熱，海水變酸又缺氧。這是最嚴重的一次。','三葉蟲全部消失，陸上的脊椎動物大減','水龍獸等少數獸孔類，以及恐龍的遠祖',['end-permian-2','最後的三葉蟲']],['end-triassic',201.4,80,'盤古大陸開始裂開，大西洋中央的火山群大量噴發，氣候升溫。','植龍和堅蜥消失，珊瑚大減','恐龍、翼龍、早期的鱷類親戚和哺乳類'],['end-cretaceous',66,76,'一顆十公里左右的小行星，撞上今天的墨西哥猶加敦半島。塵埃遮住陽光，植物停止生長。','非鳥類恐龍、翼龍、滄龍和菊石','鳥類、小型哺乳類、鱷類和龜類',['end-cretaceous-2','撞擊後的寒冬']]]
