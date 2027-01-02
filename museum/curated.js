// The two special exhibitions of the official collection, and the five modules made for them.
// Few exhibitions, each one written for its own specimens. Sizes and shares come from published work and say so.
'use strict'
Object.assign(blkKinds,{parts:['認識構造','點名稱，照片會靠過去','',1,1,1],close:['細看比較','放大每一件的形狀','',2,5,4],size:['體型比較','往下捲，尺會一直量下去','',0,0,0],share:['比例','一百格裡占幾格','',0,0,0],ask:['問答','看標本回答問題','',1,8,3],chap:['章節','先說這一段在問什麼','開場',0,1,0,'這一段要回答的問題']});blkFace.chap='text'
const srcLine=b=>b.from?'<p class="cFrom">'+(b.link?'<a href="'+esc(b.link)+'" target="_blank" rel="noopener">'+esc(b.from)+'</a>':esc(b.from))+'</p>':''
Object.assign(drawBlk,{
 // A chapter: where we are, the question, a lead, and one paragraph; beside it the piece it is about.
 chap:(b,a)=>{const n=pageNow().blocks.filter(navOf).indexOf(b)+1,i=a[0];return '<div class="cChap'+(i?'':' plain')+(i&&n%2===0?' swap':'')+'"><div class="cHead"><p class="cNo">第 '+(n||1)+' 部分'+(b.nav?'<i></i>'+esc(b.nav):'')+'</p>'+ed(b,'title','這一段要回答的問題','h2',blkKinds.chap[6])+'</div><div class="cLead">'+ed(b,'text','先用一句話回答','p')+ed(b,'more','再用一段話說明，可留空','div')+'</div>'+(i?'<button class="cFig'+(isSolid(i)||/(insects|minerals)\//.test(i.still)?' cut':'')+'" data-p="'+i.id+'" data-open="'+i.id+'"><img alt="'+esc(i.name)+'" draggable="false" src="'+still(i)+'"><span><b>'+esc(i.name)+'</b>'+(i.sci&&i.sci!==i.name?' <em>'+esc(i.sci)+'</em>':'')+'</span></button>':'')+'</div>'},
 parts:(b,[a])=>a?'<div class="cPart"><div class="cPhoto" data-p="'+a.id+'" style="--r:'+(isWild(a)&&isSolid(a)?1:ratioOf(a)).toFixed(3)+'"><div class="cMove"><img alt="'+esc(a.name)+'" draggable="false" src="'+still(a)+'">'+(b.marks||[]).map((m,k)=>'<button data-m="'+k+'" style="left:'+m.x+'%;top:'+m.y+'%" aria-label="'+esc(m.t)+'"></button>').join('')+'</div></div><div class="cSay">'+bHead(b)+'<ol>'+(b.marks||[]).map((m,k)=>'<li><button data-m="'+k+'" aria-expanded="false">'+esc(m.t)+'</button><p>'+esc(m.s)+'</p></li>').join('')+'</ol></div></div>':'',
 close:(b,a)=>bHead(b)+'<div class="cRow">'+a.map(i=>{const c=b.at?.[i.id]||[50,50,2.6];return '<button class="cOne" data-p="'+i.id+'" data-open="'+i.id+'"><span class="cEye"><img alt="" draggable="false" src="'+still(i)+'" style="width:'+c[2]*100+'%;left:'+(50-c[0]*c[2])+'%;top:50%;translate:0 -'+c[1]+'%"></span><b>'+esc(i.name)+'</b><em>'+esc(i.sci)+'</em><span class="cNote">'+esc(b.notes?.[i.id]||i.story)+'</span></button>'}).join('')+'</div>'+srcLine(b),
 size:b=>{const top=26;return '<div class="cPin">'+bHead(b)+'<div class="cRule" style="--n:'+top+'">'+(b.rows||[]).map(r=>'<div class="cBar" data-to="'+r.m+'"><span><b>'+esc(r.n)+'</b> '+esc(r.s)+'</span><i style="width:'+r.m/top*100+'%"></i></div>').join('')+'<ol aria-hidden="true">'+[0,5,10,15,20,25].map(n=>'<li style="left:'+n/top*100+'%">'+n+(n?'':' 公尺')+'</li>').join('')+'</ol></div>'+srcLine(b)+'</div>'},
 share:b=>'<div class="cShare"><div class="cDots" role="img" aria-label="一百顆裡約 '+b.part+' 顆">'+Array.from({length:100},(_,k)=>'<svg viewBox="0 0 20 30" style="--k:'+k+'"'+(k<b.part?' class="yes"':'')+'><path d="M3 3Q10 0 17 3Q17 17 11 29Q5 17 3 3Z"/></svg>').join('')+'</div><div class="cSay">'+bHead(b)+srcLine(b)+'</div></div>',
 ask:b=>bHead(b)+'<div class="bQuiz cAsk"></div>'})
Object.assign(liveBlk,{
 parts:(e,b)=>{const mv=e.querySelector('.cMove'),all=[...e.querySelectorAll('[data-m]')],on=k=>{const m=b.marks[k];all.forEach(x=>{const y=+x.dataset.m===k;x.classList.toggle('on',y);if(x.closest('li')){x.setAttribute('aria-expanded',y);x.parentElement.classList.toggle('on',y)}});mv.style.transformOrigin=m.x+'% '+m.y+'%';mv.style.transform=calm?'':'scale(1.7)'};all.forEach(x=>x.onclick=q=>{q.stopPropagation();on(+x.dataset.m)});let first=true;return r=>{if(first&&r.top<200){first=false;if(!e.querySelector('li.on'))on(0)}}},
 // Every line grows at the same speed, so the short ones stop first and the long one keeps going.
 size:e=>{const bars=[...e.querySelectorAll('.cBar')].map(x=>[x.querySelector('i'),+x.dataset.to]);return (r,H)=>{const p=calm||!guest?1:Math.max(0,Math.min(1,(H*.35-r.top)/Math.max(1,r.height-H*.75))),at=p*26;for(const [i,m] of bars)i.style.scale=Math.min(1,at/m).toFixed(4)+' 1'}},
 close:e=>{},share:e=>{},
 ask:(e,b,a)=>{const q=e.querySelector('.bQuiz'),L=(b.ask||[]).filter(x=>a.some(i=>i.id===x.id));let n=0,good=0;if(!L.length)return
  const go=()=>{const x=L[n];if(!x){q.innerHTML='<div class="bScore"><b>'+good+' / '+L.length+'</b><p>'+(good===L.length?'全部答對了':'回頭再看一次標本，答案都在上面')+'</p><button class="bBtn">再答一次</button></div>';q.querySelector('button').onclick=()=>{n=good=0;go()};return}
   const it=a.find(i=>i.id===x.id),c=x.at,pic=c?'<span class="cEye"><img alt="'+esc(it.name)+'" src="'+still(it)+'" style="width:'+c[2]*100+'%;left:'+(50-c[0]*c[2])+'%;top:50%;translate:0 -'+c[1]+'%"></span>':'<div class="pm" style="--r:'+ratioOf(it).toFixed(3)+'"><img alt="'+esc(it.name)+'" src="'+still(it)+'"></div>'
   q.innerHTML='<div class="bAsk">'+pic+'</div><div class="bPick"><span>第 '+(n+1)+' 題，共 '+L.length+' 題</span><h3>'+esc(x.q)+'</h3>'+x.a.map((t,k)=>'<button data-k="'+k+'">'+esc(t)+'</button>').join('')+'<div class="bTell" aria-live="polite"></div></div>'
   const B=[...q.querySelectorAll('.bPick>button')];B.forEach(k=>k.onclick=()=>{const ok=+k.dataset.k===x.ok;if(ok)good++;B.forEach(y=>{y.disabled=true;y.classList.toggle('yes',+y.dataset.k===x.ok)});if(!ok)k.classList.add('no');q.querySelector('.bTell').innerHTML='<b>'+(ok?'答對了':'答案是「'+esc(x.a[x.ok])+'」')+'</b><p>'+esc(x.tell)+'</p><button class="bBtn">'+(n+1<L.length?'下一題':'看成績')+'</button>';q.querySelector('.bTell button').onclick=()=>{n++;go()}})};go()}})
// The opening may use a film that is not a piece; an upright film stands at the side in its own shape instead of being blown up.
{const hero=drawBlk.hero;drawBlk.hero=(b,a)=>b.film&&!a.length?'<div class="cFilm"><video muted loop autoplay playsinline poster="'+esc(b.film.replace('.mp4','.jpg'))+'" src="'+esc(b.film)+'"></video></div>'+hero(b,a):hero(b,a)}
// A map with near:[lon, lat, times] starts as the whole world and comes closer once it is in view.
{const draw=drawBlk.where,live=liveBlk.where;drawBlk.where=(b,a)=>b.near?draw(b,a).replace('class="bMap"','class="bMap near"').replace(/<img alt="世界地圖"[^>]*>/,'<div class="cWorld"><img alt="世界地圖" draggable="false" src="tex/world-4k.webp"></div>'):draw(b,a)
 liveBlk.where=(e,b,a)=>{live(e,b,a);if(!b.near)return;const w=e.querySelector('.cWorld'),[lon,lat,z]=b.near,at=(p,z)=>Math.max(1-z,Math.min(0,.5-p*z))*100+'%';w.append(e.querySelector('.bPins'));const go=()=>Object.assign(w.style,{width:z*100+'%',height:z*100+'%',left:at((lon+180)/360,z),top:at((90-lat)/180,z)});if(calm||!guest)return go();let done=false;return (r,H)=>{if(!done&&r.top<H*.3){done=true;go()}}}}
const toothAt={i8694:[55,53,2.3],i8688:[56,47,2.6],i8687:[51,50,3.4],i8690:[55.5,47,3.6]}
function curatedShows(){return [
 {...showMake('meg','特展','巨齒鯊','北卡羅來納外海的六顆牙','牠的骨架是軟骨，幾乎不會留下來。我們認識牠，靠的是牙齒。','page:mexpo',['i1555','i1778','i1556','i1781','i1780','g4','i1779'],[],[
  {k:'hero',id:'m1',film:'films/1782.mp4',ids:[]},
  {k:'chap',id:'m12',nav:'一顆牙',title:'一顆牙，能告訴我們什麼？',text:'先看最完整的這一顆。',more:'齒尖說明牠怎麼咬，鋸齒說明牠怎麼切，齒根的形狀則透露這顆牙大概長在嘴裡的哪個位置。'},
  {k:'scrub',id:'m2',ids:['i1555']},
  {k:'parts',id:'m3',ids:['i1555'],title:'一顆牙，四個地方',marks:[{x:31.5,y:18.5,t:'齒尖',s:'最先碰到獵物的地方。這一顆只缺了一小角。'},{x:57,y:35,t:'齒緣',s:'巨齒鯊的齒緣排滿細鋸齒，像牛排刀一樣切開肉。要靠近拍才看得清楚。'},{x:38,y:38,t:'齒冠',s:'光滑的藍灰色是琺瑯質一類的硬組織。顏色來自埋藏時滲進去的礦物，不是牠活著時的顏色。'},{x:68,y:63,t:'齒根',s:'粗糙多孔，原本埋在牙齦裡。鯊魚的牙不長在齒槽中，所以很容易脫落，再換一顆新的。'}]},
  {k:'chap',id:'m4',nav:'變成化石',ids:['i1778'],title:'為什麼只剩下牙齒？',text:'軟骨很快就分解，牙齒留得久得多。',more:'鯊魚一生不斷換牙，舊牙掉進海底。很快被泥沙蓋住的，礦物慢慢滲進去，才變成化石。同一種牙，埋在不同的環境，幾百萬年後的樣子就完全不同。'},
  {k:'folds',id:'m5',ids:['i1778','i1556','i1781','i1780'],title:'同一種牙，四種經歷'},
  {k:'chap',id:'m13',nav:'牠有多大',title:'從一顆牙，怎麼推回整隻鯊魚？',text:'先是顎，再是身體。每推一步，不確定就多一點。',more:'研究者先看牙齒在嘴裡的位置，推出顎的寬度，再拿現生鯊魚的比例換算身長。用不同的鯊魚當參考，答案就會相差好幾公尺。'},
  {k:'spin',id:'m7',ids:['g4'],bg:'#142024'},
  {k:'size',id:'m6',title:'把長度排在一起',text:'沒有人見過完整的骨架，長度是從牙齒和脊椎推算的，現在還在爭論。',rows:[{n:'成年人',s:'1.7 公尺',m:1.7},{n:'大白鯊',s:'大型個體約 6 公尺',m:6},{n:'巨齒鯊',s:'較早的估計，至少 15 公尺',m:15},{n:'巨齒鯊',s:'2025 年的估計，最長可能約 24.3 公尺',m:24.3}],from:'巨齒鯊長度：Shimada 等人，2025，Palaeontologia Electronica',link:'https://doi.org/10.26879/1502'},
  {k:'chap',id:'m8',nav:'還不知道的',title:'還有什麼不知道？',text:'這一顆又窄又高，和其他的都不一樣。',more:'它來自同一片海，可能屬於另一種鯊魚。要確認，得請研究者看齒緣和齒根的形狀，再和已發表的標本比對。'},
  {k:'lens',id:'m9',ids:['i1779'],spot:[.485,.44]},
  {k:'ask',id:'m10',ids:['i1555','i1780','i1779'],title:'換你判斷',ask:[{id:'i1555',q:'為什麼巨齒鯊留下的幾乎都是牙齒？',a:['牙齒比較漂亮','骨架是軟骨，很難變成化石','牠只有牙齒沉到海底'],ok:1,tell:'軟骨很快就分解了。偶爾有鈣化的脊椎留下來，但非常少見。'},{id:'i1780',q:'這顆牙的表面為什麼坑坑洞洞？',a:['牠生前蛀牙','被另一隻鯊魚咬過','長期暴露，表面被侵蝕'],ok:2,tell:'齒冠和齒根都布滿孔洞，只剩下輪廓。離開沉積物以後，侵蝕不會停。'},{id:'i1779',q:'這顆細長的牙，現在能確定是哪一種鯊魚嗎？',a:['還不能，要請研究者看','能，是巨齒鯊','能，是大白鯊'],ok:0,tell:'它又窄又高，和旁邊的三角形牙齒明顯不同。種類還沒確認，所以標籤留白。'}]},
  {k:'end',id:'m11',title:'每一顆，都是有人彎下腰撿起來的',text:'下次撿到一顆，先記下地點。'}]),cover:'films/1782.jpg',rev:4},
 {...showMake('kem','特展','北非大河','摩洛哥，約 9,500 萬年前','今天的沙漠邊緣，曾經是一條大河。牙齒告訴我們，誰住在河邊。','page:mexpo',['e5','i8694','i8688','i8687','i8690','g3'],[riverWall()],[
  {k:'hero',id:'k1',ids:['e5']},
  {k:'chap',id:'k2',nav:'這是哪裡',title:'河裡有魚，水邊有鱷，岸上有恐龍',text:'這片岩層叫克姆克姆群，在摩洛哥東南部。',more:'約 9,500 萬年前，這裡是寬闊的河流與三角洲。水流把骨頭沖散、磨碎，牙齒有堅硬的琺瑯質保護，比較容易留下來。所以認識這條河的居民，常常要從一顆牙開始。'},
  {k:'where',id:'k11',ids:['i8694','i8688','i8687','i8690'],title:'四顆牙，同一個地方',near:[-4,31.5,4.2]},
  {k:'chap',id:'k9',nav:'誰留下的',ids:['i8694'],title:'四顆牙，是誰留下的？',text:'先看形狀，再猜牠吃什麼。',more:'圓錐形適合咬住，扁而帶鋸齒適合切開，細長的一排適合扯下枝葉。不過單憑一顆牙，常常只能認到某一類。標籤上的 cf. 和 indet.，就是在誠實地說明這件事。'},
  {k:'close',id:'k3',ids:['i8694','i8688','i8687','i8690'],at:toothAt,notes:{i8694:'圓錐形，幾乎沒有鋸齒。能咬住滑溜的魚。',i8688:'細長，像一截鉛筆。用來扯下植物。',i8687:'短而圓鈍。標籤寫 cf.，很像但還不能確定。',i8690:'小而尖，微微彎曲。同樣標著 cf.。'}},
  {k:'chap',id:'k10',nav:'最常出現的',title:'這條河裡，誰最多？',text:'一顆牙說不準，一千多顆就看得出來。',more:'一次只撿一顆，很難知道誰多誰少。把同一處河床裡的牙全部收集起來，一顆一顆分類，比例才會浮現。'},
  {k:'share',id:'k6',part:45,title:'每 100 顆牙，約 45 顆是棘龍',text:'研究者在當地一處河床清點了約 1,200 顆牙。棘龍的牙這麼多，他們認為牠大半時間都在水裡；也有學者認為，牠可能像蒼鷺一樣站在水邊抓魚。',from:'樸茨茅斯大學，2020，克姆克姆群牙齒清點',link:'https://researchportal.port.ac.uk/en/publications/taphonomic-evidence-supports-an-aquatic-lifestyle-for-spinosaurus/'},
  {k:'scrub',id:'k4',ids:['i8694']},
  {k:'spin',id:'k5',ids:['g3'],bg:'#1c241f'},
  {k:'ask',id:'k7',nav:'換你判斷',ids:['i8694','i8688','i8687'],title:'從牙齒猜身分',ask:[{id:'i8694',at:toothAt.i8694,q:'這顆牙最適合做什麼？',a:['磨碎樹葉','咬住滑溜的魚','壓碎貝殼'],ok:1,tell:'圓錐形、沒有切肉用的鋸齒，咬住以後不容易滑掉。這是棘龍的牙。'},{id:'i8688',at:toothAt.i8688,q:'細長得像鉛筆，牠的主人是誰？',a:['長脖子的植食恐龍','大型魚類','翼龍'],ok:0,tell:'雷巴齊斯龍類用成排的細牙扯下植物，磨壞了就換新的。'},{id:'i8687',at:toothAt.i8687,q:'標籤上的 cf. 是什麼意思？',a:['已經確定的種類','標本是複製品','很像這一種，還不能確定'],ok:2,tell:'單憑一顆牙，常常只能說很像。誠實寫下 cf.，後面的人才知道哪裡還要研究。'}]},
  {k:'end',id:'k8',title:'河不見了，牙齒還在',text:'牠們住過的地方，現在叫摩洛哥。'}]),rev:4}].map(s=>{const p=s.plan.page;p.photo='';if(s.id==='meg')Object.assign(p,{bg:'#0c1e27',acc:'#f0cf95',plain:true});else Object.assign(p,{bg:'#15130f',acc:'#f0cf95'});return s})}
