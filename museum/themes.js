// Exhibition templates, each one a whole exhibition about ONE subject: its own pieces, order, words, colours and opening.
// A template is made from this file every time and is never changed by a visitor. "用這個範本" makes a copy that belongs to the member.
// Every piece in a template must belong to its subject. Models are only those that look right from four sides.
'use strict'
const themeRev=1
Object.assign(blkKinds,{poster:['主題開場','標本排成一張海報','開場',1,14,7],sort:['換個方式分類','按一下，標本自己重新排隊','互動',3,16,12,'換個方式看'],fact:['關鍵數字','大數字，附上出處','看標本',0,0,0],thin:['薄膜變色','拖一下角度，看顏色怎麼變','互動',0,1,1],loss:['逐次滅絕','往下捲，一次一次看','時間與地點',0,0,0]})
Object.assign(blkFace,{poster:'hero',sort:'wall',fact:'numbers',thin:'lens',loss:'time'})
// ---- where the pieces of an opening stand: [left %, top %, height % of the screen, turn]
const artLay={row:(k,n)=>[50+(k-(n-1)/2)*(88/n),n>2&&k%2?72:66,n>8?50:58,0],
 ring:(k,n)=>{const a=(k/n*360-90)*Math.PI/180;return [74+Math.cos(a)*15.5,50+Math.sin(a)*30,33,k/n*360]},
 giant:(k,n)=>k?[0,0,0,0]:[69,52,82,0],
 float:(k,n)=>[[76,38,58],[47,26,34],[56,76,34],[91,78,28],[30,84,26]][k%5].concat(0),
 board:(k,n)=>{const c=Math.ceil(n/2),r=k<c?0:1,m=r?n-c:c;return [70+((r?k-c:k)-(m-1)/2)*(54/c),r?75:33,38,0]}}
const artPhone={row:(k,n)=>[50+(k%4-1.5)*24,k<4?58:85,26,0],ring:(k,n)=>{const a=(k/n*360-90)*Math.PI/180;return [50+Math.cos(a)*32,66+Math.sin(a)*19,20,k/n*360]},giant:k=>k?[0,0,0,0]:[50,64,44,0],float:k=>[[52,55,30],[25,78,17],[76,78,17],[28,93,14],[76,93,14]][k%5].concat(0),board:(k,n)=>[50+(k%4-1.5)*24,50+Math.floor(k/4)*17,17,0]}
const artHtml=(lay,pics,tag='span')=>'<div class="tArt lay-'+lay+'">'+pics.slice(0,lay==='giant'?1:14).map((p,k,l)=>{const a=artLay[lay](k,l.length),b=artPhone[lay](k,l.length),v=(q,s)=>'--x'+s+':'+q[0].toFixed(2)+'%;--y'+s+':'+q[1].toFixed(2)+'%;--h'+s+':'+q[2]+';--r'+s+':'+q[3].toFixed(1)+'deg;';return '<'+tag+' class="tOne'+(lay==='row'&&k>7?' far':'')+'"'+(p.id?' data-p="'+p.id+'" data-open="'+p.id+'" aria-label="'+esc(p.name)+'"':'')+' style="'+v(a,'')+v(b,'p')+'--d:'+(.4+(k*37%10)/10).toFixed(1)+';--k:'+k+'"><img alt="" draggable="false" src="'+esc(src(p.still))+'"></'+tag+'>'}).join('')+'</div>'
// ---- the modules
const sortWays=(b,a)=>{const own=(b.by||[]).filter(w=>a.filter(i=>w.g.some(g=>g[1].includes(i.id))).length>a.length/2);if(own.length)return own
 const g=(n,f)=>{const m=new Map;for(const i of a){const k=f(i)||'還不知道';m.has(k)?m.get(k).push(i.id):m.set(k,[i.id])}return {n,g:[...m]}}
 return [g('哪一類',i=>i.kind),g('來自哪裡',i=>i.land||i.place),g('什麼年代',i=>i.age)].filter(w=>w.g.length>1&&w.g.length<7)}
const thinAt=d=>{const s=Math.sin(d*Math.PI/180),c=n=>Math.sqrt(1-(s/n)**2);return 565*(1.68*c(1.68)+1.55*c(1.55))/(1.68+1.55)}
const waveRGB=w=>{const s=[[380,90,0,140],[440,30,30,255],[480,0,150,255],[510,0,220,120],[550,90,240,30],[580,230,230,20],[610,255,130,0],[660,255,30,0]];let i=0;while(i<s.length-2&&w>s[i+1][0])i++;const [a,b]=[s[i],s[i+1]],t=Math.max(0,Math.min(1,(w-a[0])/(b[0]-a[0])));return 'rgb('+[1,2,3].map(k=>Math.round(a[k]+(b[k]-a[k])*t))+')'}
Object.assign(drawBlk,{
 poster:(b,a)=>(b.film?'<div class="tFilm"><video muted loop autoplay playsinline poster="'+esc(b.film.replace('.mp4','.jpg'))+'" src="'+esc(b.film)+'"></video></div>':'')+(b.disc?'<i class="tDisc"></i>':'')+artHtml(b.lay||'row',a,'button')+'<div class="tOver at-'+(b.lay||'row')+'">'+ed(b,'title','館名','h1',state.museum.title)+ed(b,'text','一句介紹','p',state.museum.intro)+'<button class="bBtn" data-tour>開始導覽</button></div>',
 sort:(b,a)=>{const w=sortWays(b,a);return bHead(b)+'<div class="tWays" role="group" aria-label="分類方式">'+w.map((x,k)=>'<button data-w="'+k+'" aria-pressed="'+!k+'">'+esc(x.n)+'</button>').join('')+'</div><div class="tSort">'+a.map(i=>'<button class="tPiece'+(isSolid(i)?' solid':'')+'" data-p="'+i.id+'" data-open="'+i.id+'"><img alt="" loading="lazy" draggable="false" src="'+still(i)+'"><b>'+esc(i.name)+'</b></button>').join('')+'</div>'},
 fact:b=>bHead(b)+((b.rows||[]).length?'<ul class="tFact">'+b.rows.map((r,k)=>'<li><b'+(guest?'':' contenteditable="plaintext-only" spellcheck="false" data-er="'+k+'.v"')+'>'+esc(r.v)+'</b><span'+(guest?'':' contenteditable="plaintext-only" spellcheck="false" data-er="'+k+'.t"')+'>'+esc(r.t)+'</span></li>').join('')+'</ul>':'')+srcLine(b),
 thin:(b,[a])=>'<div class="tThin">'+(a?'<div class="tBug" data-p="'+a.id+'"><img alt="'+esc(a.name)+'" draggable="false" src="'+still(a)+'"></div>':'')+'<div>'+bHead(b)+'<svg viewBox="0 0 560 300" role="img" aria-label="光照進多層薄膜，再反射回來"><g class="tLay">'+Array.from({length:12},(_,k)=>'<rect x="0" y="'+(140+k*13)+'" width="560" height="13" class="'+(k%2?'b':'a')+'"/>').join('')+'</g><path class="tIn"/><g class="tOut"></g></svg><label class="tAng"><span>從哪個角度看</span><input type="range" min="0" max="75" value="0" step="1" aria-label="觀看角度"><output></output></label>'+srcLine(b)+'</div></div>',
 loss:b=>'<div class="tLoss"><div class="tFilms">'+(b.rows||[]).map(r=>'<video muted loop playsinline preload="none" poster="/welcome/assets/era/'+r.s+'.jpg" data-src="/welcome/assets/era/'+r.s+'.mp4"></video>').join('')+'</div><div class="tDots" aria-hidden="true">'+Array.from({length:100},(_,k)=>'<i style="--o:'+(k*61%100)+'"></i>').join('')+'</div><div class="tSay" aria-live="polite"></div><ol class="tStep">'+(b.rows||[]).map((r,k)=>'<li><button data-k="'+k+'">'+esc(r.n)+'</button></li>').join('')+'</ol></div>'})
Object.assign(liveBlk,{
 // The pieces lean a little with the pointer, near ones more than far ones.
 poster:e=>{const art=e.querySelector('.tArt');if(calm)return;let x=0,y=0,X=0,Y=0;e.addEventListener('pointermove',m=>{if(m.pointerType!=='mouse')return;const r=e.getBoundingClientRect();X=(m.clientX-r.left)/r.width-.5;Y=(m.clientY-r.top)/Math.min(r.height,innerHeight)-.5});return (r,H,now,dt)=>{const k=1-Math.exp(-dt/220);x+=(X-x)*k;y+=(Y-y)*k;art.style.setProperty('--mx',(-x*46).toFixed(1)+'px');art.style.setProperty('--my',(-y*26-r.top*.05).toFixed(1)+'px')}},
 sort:(e,b,a)=>{const box=e.querySelector('.tSort'),W=sortWays(b,a),P=new Map([...box.children].map(x=>[x.dataset.p,x])),btn=[...e.querySelectorAll('[data-w]')]
  const put=(k,move)=>{const old=new Map([...P].map(([i,x])=>[i,x.getBoundingClientRect()])),w=W[k];btn.forEach((x,i)=>x.setAttribute('aria-pressed',i===k));if(!w)return;const left=new Set(P.keys()),g=w.g.map(([n,l,t])=>[n,l.filter(i=>left.delete(i)||false),t]).filter(x=>x[1].length);if(left.size)g.push(['其他',[...left]]);box.replaceChildren(...g.map(([n,l,t])=>{const s=document.createElement('section');s.style.flexGrow=l.length;s.className=l.length<2?'lone':'';s.innerHTML='<h3></h3>'+(t?'<p></p>':'')+'<div></div>';s.querySelector('h3').textContent=n;if(t)s.querySelector('p').textContent=t;s.lastChild.append(...l.map(i=>P.get(i)));return s}))
   if(move&&!calm)for(const [i,x] of P){const p=old.get(i),q=x.getBoundingClientRect();x.animate([{transform:'translate('+(p.left-q.left)+'px,'+(p.top-q.top)+'px) scale('+(p.height/q.height||1)+')',transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:900,easing:'cubic-bezier(.3,.8,.2,1)'})}}
  btn.forEach((x,k)=>x.onclick=()=>put(k,true));put(0)},
 fact:(e,b)=>{e.querySelectorAll('[data-er]').forEach(x=>{const [k,f]=x.dataset.er.split('.');x.onfocus=()=>{planKeep();blkPick(b.id)};x.oninput=()=>{const t=blkOf(b.id);if(t)t.rows[+k][f]=x.textContent.slice(0,80);save()};x.onkeydown=q=>{q.stopPropagation();if(q.key==='Enter'){q.preventDefault();x.blur()}}})},
 thin:e=>{const i=e.querySelector('input'),o=e.querySelector('output'),inn=e.querySelector('.tIn'),out=e.querySelector('.tOut'),svg=e.querySelector('svg');let used=calm;const set=()=>{const d=+i.value,t=d*Math.PI/180,w=thinAt(d),c=waveRGB(w),dx=Math.min(250,Math.tan(t)*130),y0=140-(dx>=250?250/Math.tan(t):130);inn.setAttribute('d','M'+(280-dx)+' '+y0+'L280 140');out.innerHTML=[0,1,2,3,4].map(k=>{const s=k*26,h=s*Math.tan(Math.asin(Math.sin(t)/1.6));return '<path style="stroke:'+c+';opacity:'+(1-k*.16)+'" d="M280 140L'+(280+h).toFixed(1)+' '+(140+s)+'L'+(280+2*h).toFixed(1)+' 140l'+dx.toFixed(1)+' '+(y0-140).toFixed(1)+'"/>'}).join('');svg.style.setProperty('--c',c);e.style.setProperty('--c',c);o.textContent=d+'°，反射最強的光約 '+Math.round(w/5)*5+' 奈米'};i.oninput=()=>{used=true;set()};set();let t0=0;return (r,H,now)=>{if(used||r.top>H*.45)return;t0||=now;i.value=(1-Math.cos((now-t0)/1900))*34;set()}},
 // One screen for each event. The dots go out while the visitor scrolls through it.
 loss:(e,b)=>{const R=b.rows||[],V=[...e.querySelectorAll('video')],D=[...e.querySelectorAll('.tDots i')],say=e.querySelector('.tSay'),step=[...e.querySelectorAll('.tStep button')],box=$('page');let at=-1,out=-1;e.style.minHeight=calm?'100cqh':(R.length*135+40)+'cqh'
  const show=k=>{if(k===at)return;at=k;const r=R[k];V.forEach((v,i)=>{const on=i===k;v.classList.toggle('on',on);if(on){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()});step.forEach((x,i)=>{x.classList.toggle('on',i===k);x.setAttribute('aria-current',i===k)});say.innerHTML='<span>'+esc(r.w)+'</span><h2>'+esc(r.n)+'</h2><p class="tBig"><b>約 '+r.v+'%</b> 的物種消失</p><p>'+esc(r.t)+'</p>'+(k===R.length-1?srcLine(b):'')}
  const dots=n=>{if(n===out)return;out=n;D.forEach((x,i)=>x.classList.toggle('gone',i<n))},go=k=>{if(calm){show(k);dots(R[k].v);return}const r=e.getBoundingClientRect(),S=box.getBoundingClientRect(),run=r.height-S.height;box.scrollTo({top:box.scrollTop+r.top-S.top+run*(k+.7)/R.length,behavior:'smooth'})}
  // Which dots go first is spread out, so the loss looks like a loss and not like a bar.
  D.sort((x,y)=>x.style.getPropertyValue('--o')-y.style.getPropertyValue('--o'));step.forEach((x,k)=>x.onclick=()=>go(k));show(0);if(calm){dots(R[0].v);return}
  return (r,H)=>{const p=Math.max(0,Math.min(.9999,-r.top/Math.max(1,r.height-H)))*R.length,k=Math.floor(p);show(k);dots(Math.round(R[k].v*Math.max(0,Math.min(1,(p-k-.08)/.5))))}}})
// ---- the pieces of a template. Insects are the member's own photographs; models are the ones rebuilt from the member's own Tripo files.
const kitPiece=(key,note)=>{let it;if(/^n\d/.test(key)){const r=insectList.find(r=>r.id===key);it={...pbItem(r),open:true,...(note?{story:note}:{})}}else it=wildItem(key,'','b'+key);it.kit=1;return it}
const kitId=key=>/^n\d/.test(key)?'n'+key:'b'+key
const themeNotes={n347:'胸前的長角往前伸，底下還藏著一支頭角，兩支合起來像一把夾子。',n374:'最長的角從胸部伸出來，下面還有兩支短的。',n267:'頭上一支、胸部兩支，三支長角往前彎。',n281:'頭上一支，胸部四支，一共五支角。',n270:'非洲的大型兜蟲，頭角與胸角上下相對。',n121:'全身披著金褐色的細毛，頭角前端分岔。',n346:'頭角像一支分岔的叉子，能伸到對手身體底下。',n101:'世界上最長的鍬形蟲之一，光是大顎就很驚人。',n247:'大顎又細又長。體型越大的雄蟲，比例越誇張。',n340:'大顎又細又長，咬起來卻沒什麼力氣。',n260:'粗壯的大顎往內彎，像一把鉗子。',n256:'頭部有一圈隆起的稜，大顎又短又彎。',n387:'長的不是角，是前足。雌蟲的前足短得多。',n388:'雄蟲的前足又長又彎，比身體還搶眼。',
 n447:'綠底上有兩條紫紅色的縱帶。日本古代曾用牠的翅鞘裝飾佛龕。',n439:'美洲最大的吉丁蟲之一。',n452:'翅鞘上有一條淡黃色的橫帶。',n444:'乳黃的底，配上藍紫色的斑。',n381:'叩頭蟲的一種，胸部是紅的，翅鞘是綠的。',n437:'同一屬的另一種，整隻都帶著金屬綠。',n397:'大型的花金龜，在陽光下是帶絨感的綠。',n249:'澳洲最大的鍬形蟲，同一隻身上就有綠、紅和紫。',
 n421:'雄蟲，金綠色。',n402:'雄蟲，銅橘色。',n443:'雄蟲，亮綠色。',n385:'雄蟲，金色。',n391:'雌蟲，紅銅色鑲綠邊。',n419:'雌蟲，藍綠色。',n434:'雌蟲，酒紅色。',n442:'雌蟲，藍綠交錯。',n451:'雌蟲，藍紫色。',
 n271:'後頭往兩側張開，像戴了一頂帽子。',n368:'腳是黃褐色的，名字就從這裡來。',n336:'深山鍬形蟲裡體型較小的一種。',n320:'體色橘紅，大顎彎得圓滑。',n308:'大顎彎得像鐮刀。',n309:'身體寬而厚，大顎粗短。',n228:'大顎短，身體圓。',n224:'大顎內側有一整排細齒。',n223:'全身漆黑發亮，像上過漆。',n107:'大顎細長，前端成叉狀。',n111:'大顎向前直伸，內側的齒很少。'}
const src54='台灣種類與海拔：林務局鍬形蟲資源調查',themeList=[
 {id:'arms',kind:'特展',title:'甲蟲的武器',topic:'角、大顎與前足',intro:'十四隻甲蟲，三種武器。長得越誇張，付出的代價也越大。',bg:'#ece4d3',acc:'#8a3f1c',lay:'row',art:'n267 n101 n347 n387 n281 n260 n374',has:'n347 n374 n267 n281 n270 n121 n346 n101 n247 n340 n260 n256 n387 n388',blocks:I=>[
  {k:'poster',lay:'row',ids:I('n267 n101 n347 n387 n281 n260 n374')},
  {k:'chap',nav:'三種武器',title:'同樣是武器，長在不同的地方',text:'兜蟲用角，鍬形蟲用大顎，長臂金龜用前足。'},
  {k:'sort',title:'十四隻，換個方式排',ids:I('n347 n374 n267 n281 n270 n121 n346 n101 n247 n340 n260 n256 n387 n388'),by:[{n:'武器長在哪裡',g:[['頭和胸的角',I('n347 n374 n267 n281 n270 n121 n346'),'兜蟲'],['大顎',I('n101 n247 n340 n260 n256'),'鍬形蟲'],['前足',I('n387 n388'),'長臂金龜']]},{n:'住在哪一洲',g:[['亞洲',I('n267 n281 n346 n101 n247 n260 n387 n388')],['美洲',I('n347 n374 n121 n340')],['非洲',I('n270 n256')]]}]},
  {k:'chap',nav:'怎麼打',title:'這些武器，用來對付誰？',text:'多半是同一種的其他雄蟲。贏的留下，輸的被掀下樹。'},
  {k:'parts',ids:I('n347'),title:'長戟大兜蟲的夾子',marks:[{x:52,y:16,t:'胸角',s:'從前胸往前伸，靠頭的那一面長著短毛，夾住對手時比較不會滑開。'},{x:52,y:43,t:'前胸背板',s:'胸角從這裡長出來。頭和頭角藏在它底下，要從側面才看得到。兩支角一夾，就能把對手舉起來摔下去。'},{x:44,y:68,t:'翅鞘',s:'保護底下的飛行翅。帶著這麼大的角，牠還是會飛。'}]},
  {k:'fact',title:'打法不同，角的形狀也不同',text:'研究者比較了三種兜蟲，發現每一種角都特別耐得住自己常用的打法：有的撬，有的推，有的夾起來摔。',from:'McCullough 等人，2014，PNAS',link:'https://doi.org/10.1073/pnas.1409585111'},
  {k:'chap',nav:'代價',title:'長這麼大，要付出什麼？',text:'大顎不能丟下，走到哪都得帶著。'},
  {k:'spot',ids:I('n247')},
  {k:'fact',title:'帶著大顎走路，比較累',rows:[{v:'40%',t:'雄蟲跑動時多花的力氣，和雌蟲相比'},{v:'26%',t:'飛行時多花的力氣，和換成小顎相比'}],text:'研究對象是金屬細身鍬形蟲，前一件就是牠。',from:'Goyens 等人，2015，Functional Ecology；飛行數字來自同團隊的模擬',link:'https://doi.org/10.1111/1365-2435.12294'},
  {k:'ask',ids:I('n340 n346 n387'),title:'換你判斷',ask:[{id:'n340',q:'智利長牙鍬形蟲的大顎這麼長，夾到手會很痛嗎？',a:['非常痛','不太痛','牠不會夾人'],ok:1,tell:'達爾文在《人類的由來》裡寫過，牠的大顎夾他的手指，並不會真的痛。'},{id:'n346',q:'獨角仙分岔的頭角，最適合哪個動作？',a:['挖土','伸到對手底下撬起來','刺穿樹皮'],ok:1,tell:'前端像叉子，插到對手身體下面，再往上一撬。'},{id:'n387',q:'這隻長臂金龜，最特別的是哪個部位？',a:['頭上的角','大顎','前足'],ok:2,tell:'牠的頭上沒有角，誇張的是前足，而且只有雄蟲這麼長。'}]},
  {k:'end',title:'下次看到一隻獨角仙',text:'先看牠有沒有角，再想想牠贏過幾場。'}]},
 {id:'gloss',kind:'特展',title:'沒有顏料的顏色',topic:'甲蟲的金屬光澤',intro:'牠們身上的綠和藍，不是染上去的，是光自己走出來的。',bg:'#050708',acc:'#a6ecc4',lay:'ring',art:'n447 n444 n452 n439 n381 n397 n437 n249',has:'n447 n444 n452 n439 n381 n397 n437 n249 n421 n402 n443 n391 n419 n434 n442 n451',blocks:I=>[
  {k:'poster',lay:'ring',ids:I('n447 n444 n452 n439 n381 n397 n437 n249')},
  {k:'chap',nav:'從哪裡來',title:'這些顏色，從哪裡來？',text:'答案藏在表皮裡，比頭髮薄得多的一層一層。'},
  {k:'thin',ids:I('n447'),title:'角度變了，顏色就變了',text:'光在每一層都反射一次，走的距離不同，只有某個顏色會互相加強。這是簡化過的示意計算。'},
  {k:'fact',title:'彩豔吉丁蟲的翅鞘',rows:[{v:'16 層',t:'綠色的地方'},{v:'12 層',t:'紫色的地方'}],text:'電子顯微鏡下數得出來。層的厚薄不同，看到的顏色就不同。',from:'Stavenga 等人，2011，英國皇家學會哲學會刊 B',link:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3049007'},
  {k:'folds',ids:I('n444 n452 n381 n397 n439'),title:'同一個道理，不同的樣子'},
  {k:'chap',nav:'同一種',title:'八隻，都是同一種',text:'巴布亞金鍬形蟲，住在新幾內亞。'},
  {k:'sort',title:'一種鍬形蟲，八種顏色',ids:I('n421 n402 n443 n391 n434 n442 n419 n451'),by:[{n:'照顏色排',g:[['金與綠',I('n421 n443')],['銅與紅',I('n402 n391 n434')],['藍與紫',I('n442 n419 n451')]]},{n:'照雌雄排',g:[['雄蟲',I('n421 n402 n443'),'大顎長'],['雌蟲',I('n391 n434 n442 n419 n451'),'大顎短']]}]},
  {k:'spot',ids:I('n249')},
  {k:'ask',ids:I('n447 n442 n434'),title:'換你判斷',ask:[{id:'n447',q:'標本放了很多年，為什麼還這麼亮？',a:['定期重新上色','顏色來自表皮的層狀結構','保存在黑暗裡'],ok:1,tell:'只要結構還在，光走的路就一樣。染料會褪色，結構不容易。'},{id:'n442',q:'把牠轉一個角度，會看到什麼？',a:['顏色跟著改變','完全不變','變成黑白'],ok:0,tell:'角度越斜，反射最強的光越往藍色移。'},{id:'n434',q:'這隻酒紅色的和藍色的，是同一種嗎？',a:['不是，顏色不一樣','是，同一種也會有很多顏色','只有雄蟲才是'],ok:1,tell:'兩隻都是巴布亞金鍬形蟲。只看顏色，很容易認錯種類。'}]},
  {k:'end',title:'再看一次，換個角度',text:'同一隻標本，每個人看到的顏色都不一樣。'}]},
 {id:'faces',kind:'特展',title:'恐龍的臉',topic:'十二個頭骨',intro:'吃什麼、怎麼讓同伴認出自己，線索都寫在臉上。',bg:'#1b1511',acc:'#ecbf83',lay:'giant',art:'trexskull',has:'trexskull torvo carno cryolo niger camara lambeo parasaur styraco ankylo stygi citipati',blocks:I=>[
  {k:'poster',lay:'giant',ids:I('trexskull')},
  {k:'chap',nav:'先分類',title:'十二張臉，先看哪裡？',text:'看牙，看喙，再看頭頂長了什麼。'},
  {k:'sort',title:'十二個頭骨，換個方式排',ids:I('trexskull torvo carno cryolo niger camara lambeo parasaur styraco ankylo stygi citipati'),by:[{n:'吃什麼',g:[['吃肉',I('trexskull torvo carno cryolo'),'牙齒尖而彎'],['吃植物',I('niger camara lambeo parasaur styraco ankylo stygi'),'喙，或成排的牙'],['還在討論',I('citipati'),'沒有牙齒']]},{n:'頭上有什麼',g:[['冠',I('cryolo lambeo parasaur citipati')],['角和刺',I('carno styraco ankylo stygi')],['都沒有',I('trexskull torvo niger camara')]]},{n:'活在什麼時候',g:[['侏羅紀',I('cryolo torvo camara')],['白堊紀',I('niger citipati parasaur lambeo styraco carno ankylo stygi trexskull')]]}]},
  {k:'chap',nav:'吃的方法',title:'嘴的形狀，就是吃的方法',text:'一個咬碎骨頭，一個貼著地面剪草。'},
  {k:'spin',ids:I('niger')},
  {k:'fact',title:'尼日龍的嘴',rows:[{v:'500 多顆',t:'正在用的和預備替換的牙齒，都算在內'}],text:'嘴的前緣又寬又平，所有牙齒排成一條直線。',from:'Sereno 等人，2007，PLoS ONE',link:'https://doi.org/10.1371/journal.pone.0001230'},
  {k:'chap',nav:'頭冠',title:'那些冠和角，是要給誰看？',text:'有些太薄，禁不起碰撞。用來展示，或是發出聲音，比較說得通。'},
  {k:'parts',ids:I('lambeo'),title:'賴氏龍的頭冠裡是空的',marks:[{x:56,y:22,t:'頭冠',s:'裡面是彎彎繞繞的鼻腔。空氣通過時，可能讓叫聲更低、更響。'},{x:21,y:30,t:'後刺',s:'往後伸的一支實心骨刺，是賴氏龍很好認的地方。'},{x:83,y:76,t:'喙',s:'前端沒有牙齒，用寬扁的喙切下植物，再交給後面的牙磨碎。'}]},
  {k:'folds',ids:I('styraco carno stygi parasaur ankylo'),title:'角、刺、冠、甲'},
  {k:'ask',ids:I('citipati stygi carno'),title:'換你判斷',ask:[{id:'citipati',q:'葬火龍的嘴裡沒有牙齒，牠吃什麼？',a:['只吃魚','只吃葉子','還沒有定論'],ok:2,tell:'喙能做很多事，學者的看法還不一致。知道哪裡不確定，也是研究的一部分。'},{id:'stygi',q:'許多研究者認為冥河龍其實是什麼？',a:['還沒長大的厚頭龍','三角龍的近親','一種鱷魚'],ok:0,tell:'同一種恐龍，小時候和長大後的頭可以差很多。'},{id:'carno',q:'食肉牛龍的角長在哪裡？',a:['鼻子上','眼睛上方','脖子後面'],ok:1,tell:'一對粗短的角，就在眼睛的正上方。'}]},
  {k:'end',title:'回頭再看一次那隻暴龍',text:'現在，你會先看哪裡？'}]},
 {id:'crest',kind:'主題展',title:'翼龍的頭冠',topic:'五種翼龍',intro:'牠們要飛，頭上卻頂著一大片骨頭。為什麼？',bg:'#d8e4e8',acc:'#14556a',lay:'float',art:'geosternbergia tupanda thalasso dsungari rhampho',has:'geosternbergia tupanda thalasso dsungari rhampho',blocks:I=>[
  {k:'poster',lay:'float',ids:I('geosternbergia tupanda thalasso dsungari rhampho')},
  {k:'chap',nav:'一個比一個大',title:'從沒有冠，到整個頭都是冠',text:'照年代往下看。最早的這一隻，頭上還很樸素。'},
  {k:'time',ids:I('rhampho dsungari tupanda thalasso geosternbergia')},
  {k:'chap',nav:'拿在手上看',title:'最誇張的那一個',text:'骨頭只是支架，活著的時候，中間還撐著一大片軟組織。'},
  {k:'spin',ids:I('tupanda')},
  {k:'fact',title:'頭冠有什麼用？',text:'有人說掌舵，有人說散熱。研究者量了無齒翼龍，發現身體大一點，頭冠就大很多。這種長法，最像是用來吸引異性的構造。',from:'Tomkins 等人，2010，The American Naturalist',link:'https://researchportal.port.ac.uk/en/publications/positive-allometry-and-the-prehistory-of-sexual-selection/'},
  {k:'spin',flip:true,ids:I('thalasso')},
  {k:'ask',ids:I('rhampho dsungari geosternbergia'),title:'看嘴巴，猜食物',ask:[{id:'rhampho',q:'往前伸、交錯排列的尖牙，適合抓什麼？',a:['滑溜的魚','樹葉','貝殼'],ok:0,tell:'上下的牙交錯咬合，像一把魚叉。'},{id:'dsungari',q:'尖端向上翹、後面是鈍牙，牠可能吃什麼？',a:['花蜜','有殼的貝類','大型恐龍'],ok:1,tell:'可能先用翹起的尖端撬出來，再用鈍牙壓碎。'},{id:'geosternbergia',q:'翼龍是恐龍嗎？',a:['是，會飛的恐龍','不是，但關係很近','是鳥的祖先'],ok:1,tell:'牠們和恐龍有共同的祖先，卻是另外一支。鳥才是恐龍的後代。'}]},
  {k:'end',title:'抬頭看一眼天空',text:'那裡曾經有這樣的影子飛過。'}]},
 {id:'before',kind:'主題展',title:'恐龍之前',topic:'哺乳類的遠親',intro:'第一隻恐龍還沒出現，陸地的主人是牠們。其中一支，後來變成了我們。',bg:'#34150f',acc:'#f4b67e',lay:'giant',disc:1,art:'dimetrodonbones',has:'dimetrodonbones secodonto estemmeno dicyno inostran',blocks:I=>[
  {k:'poster',lay:'giant',disc:1,ids:I('dimetrodonbones')},
  {k:'chap',nav:'不是恐龍',title:'背著帆，但不是恐龍',text:'異齒龍滅絕幾千萬年以後，才有恐龍。牠和我們的關係，比和恐龍更近。'},
  {k:'time',ids:I('dimetrodonbones secodonto estemmeno dicyno inostran')},
  {k:'chap',nav:'怎麼認',title:'怎麼看出牠們是親戚？',text:'找眼窩後面的洞。'},
  {k:'parts',ids:I('inostran'),title:'狼蜥獸的頭骨',marks:[{x:22,y:42,t:'眼窩後面的一個洞',s:'這裡讓咬合的肌肉穿過。牠們這一群每側只有一個，恐龍的祖先有兩個。我們的太陽穴，就是這個洞留下來的位置。'},{x:76,y:53,t:'長犬齒',s:'又長又扁，邊緣帶鋸齒。前面咬、後面切，牙齒已經有了分工。'},{x:45,y:59,t:'下顎',s:'由好幾塊骨頭組成。其中後面的小骨頭，後來變成哺乳類的聽小骨。'}]},
  {k:'folds',ids:I('secodonto estemmeno dicyno'),title:'同一群親戚，三種長相'},
  {k:'spin',ids:I('estemmeno')},
  {k:'chap',nav:'後來',title:'然後，幾乎全部消失',text:'2 億 5,200 萬年前的大滅絕，帶走了絕大多數物種。少數撐過去的，成了哺乳類的祖先。'},
  {k:'ask',ids:I('dimetrodonbones dicyno inostran'),title:'換你判斷',ask:[{id:'dimetrodonbones',q:'異齒龍和誰的關係比較近？',a:['暴龍','鱷魚','人類'],ok:2,tell:'牠屬於合弓類，和哺乳類同一支。'},{id:'dicyno',q:'二齒獸的一對獠牙後面，主要靠什麼吃東西？',a:['角質的喙','滿口尖牙','長舌頭'],ok:0,tell:'嘴的前端像烏龜一樣包著角質，用來切斷植物。'},{id:'inostran',q:'狼蜥獸為什麼不見了？',a:['被恐龍吃光','二疊紀末的大滅絕','變成了鳥'],ok:1,tell:'那時候還沒有恐龍。牠們消失在史上最大的一次滅絕裡。'}]},
  {k:'end',title:'這是一張很老的全家福',text:'我們只是其中最後一個。'}]},
 {id:'five',kind:'特展',title:'五次大滅絕',topic:'4 億 4,300 萬年',intro:'生命有五次差點歸零。每一次之後，世界都換了一批主角。',bg:'#0b0b0d',acc:'#ff9a6a',lay:'giant',film:'end-cretaceous',art:'',has:'dunkle inostran trexskull ankylo mosa geosternbergia',blocks:I=>[
  {k:'poster',lay:'giant',film:'/welcome/assets/era/end-cretaceous.mp4',ids:[]},
  {k:'chap',nav:'五次',title:'如果地球上有一百種生物',text:'每一個光點是一種。往下捲，看每一次剩下多少。'},
  {k:'loss',from:'物種損失的估計：Barnosky 等人，2011，Nature',link:'https://doi.org/10.1038/nature09678',rows:[{s:'end-ordovician',n:'奧陶紀末',w:'約 4 億 4,300 萬年前',v:86,t:'冰河擴張，海平面下降。當時的生命幾乎都在海裡。'},{s:'end-devonian',n:'泥盆紀末',w:'約 3 億 5,900 萬年前',v:75,t:'海水一次又一次缺氧，珊瑚礁幾乎消失。'},{s:'end-permian',n:'二疊紀末',w:'約 2 億 5,200 萬年前',v:96,t:'西伯利亞的火山噴發了很久，海洋變熱、變酸、缺氧。這是最嚴重的一次。'},{s:'end-triassic',n:'三疊紀末',w:'約 2 億 100 萬年前',v:80,t:'盤古大陸裂開，大量岩漿湧出。空出來的位置，留給了恐龍。'},{s:'end-cretaceous',n:'白堊紀末',w:'約 6,600 萬年前',v:76,t:'一顆直徑約十公里的小行星撞上今天的墨西哥。恐龍只剩下鳥類。'}]},
  {k:'chap',nav:'沒走過去的',title:'牠們停在哪一次？',text:'每一個頭骨，都是一條沒有走下去的路。'},
  {k:'sort',title:'最後一次出現',ids:I('dunkle inostran trexskull ankylo mosa geosternbergia'),by:[{n:'停在哪一次',g:[['泥盆紀末',I('dunkle')],['二疊紀末',I('inostran')],['白堊紀末或更早一點',I('mosa geosternbergia ankylo trexskull')]]},{n:'住在哪裡',g:[['海裡',I('dunkle mosa')],['陸地',I('inostran ankylo trexskull')],['天空',I('geosternbergia')]]}]},
  {k:'spin',ids:I('trexskull')},
  {k:'ask',ids:I('dunkle inostran trexskull'),title:'換你判斷',ask:[{id:'inostran',q:'哪一次滅絕最嚴重？',a:['白堊紀末','二疊紀末','奧陶紀末'],ok:1,tell:'估計約 96% 的物種消失。狼蜥獸就停在這裡。'},{id:'trexskull',q:'白堊紀末以後，恐龍完全消失了嗎？',a:['完全消失','還有一支活到今天','躲進海裡'],ok:1,tell:'鳥類就是恐龍的後代。窗外的麻雀也算。'},{id:'dunkle',q:'鄧氏魚的「牙齒」其實是什麼？',a:['會一直更換的牙','磨利的骨板','貝殼'],ok:1,tell:'牠沒有真正的牙齒，咬東西的是顎骨上銳利的骨板。'}]},
  {k:'end',title:'第六次，會是什麼樣子？',text:'前五次，沒有一次是由生物自己決定的。'}]},
 {id:'taiwan',kind:'主題展',title:'台灣的鍬形蟲',topic:'十一種，一座島',intro:'從平地到三千公尺，一座島上住著五十多種鍬形蟲。',bg:'#11261c',acc:'#d5e592',lay:'board',art:'n271 n368 n336 n320 n224 n308 n309 n228 n223 n107 n111',has:'n271 n368 n336 n320 n224 n308 n309 n228 n223 n107 n111',blocks:I=>[
  {k:'poster',lay:'board',ids:I('n271 n368 n336 n320 n224 n308 n309 n228 n223 n107 n111')},
  {k:'fact',title:'一座小島，很多鍬形蟲',rows:[{v:'54 種',t:'台灣已知的鍬形蟲。全世界約有 1,200 種'},{v:'3,230 公尺',t:'目前記錄到最高的地方，在中央山脈'},{v:'500–1,500 公尺',t:'種類最多的高度，樟樹和櫟樹的森林'}],from:src54,link:'https://www.forest.gov.tw/File.aspx?fno=18585'},
  {k:'chap',nav:'先看大顎',title:'認識一隻鍬形蟲，從大顎開始',text:'彎不彎、有幾顆齒、齒長在哪裡。'},
  {k:'close',ids:I('n271 n320 n308 n224'),at:{nn271:[50,16,1.4],nn320:[51,14,1.55],nn308:[50,16,1.4],nn224:[47,15,1.4]},title:'四種大顎',notes:{nn271:'有大有小的齒，前端分成兩叉。',nn320:'彎得圓滑，靠近頭部有一顆大齒。',nn308:'光滑的弧形，內側一顆明顯的大齒。',nn224:'內側長滿細齒，像鋸子。'}},
  {k:'chap',nav:'十一種',title:'把牠們排在一起',text:'按一下，換個方式分。'},
  {k:'sort',title:'十一種台灣的鍬形蟲',ids:I('n271 n368 n336 n320 n224 n308 n309 n228 n223 n107 n111'),by:[{n:'看顏色',g:[['紅褐色',I('n271 n368 n336 n320')],['黑色',I('n224 n308 n309 n228 n223 n107 n111')]]},{n:'看親戚',g:[['深山鍬形蟲屬',I('n271 n368 n336')],['大鍬形蟲屬',I('n308 n309')],['鋸鍬形蟲屬',I('n107 n111')],['其他四個屬',I('n320 n224 n228 n223')]]}]},
  {k:'pass',h:'l',ids:I('n271 n368 n336 n320 n308 n309 n228')},
  {k:'ask',ids:I('n368 n228 n271'),title:'換你認認看',ask:[{id:'n368',q:'黃腳深山鍬形蟲的名字，是看哪裡取的？',a:['大顎','腳','翅鞘'],ok:1,tell:'腳是黃褐色的。很多名字，其實就是觀察紀錄。'},{id:'n228',q:'這一隻大顎很短，牠還是鍬形蟲嗎？',a:['是','不是，是金龜子'],ok:0,tell:'大顎大小差很多，要看觸角和整個身體，才能確定是哪一科。'},{id:'n271',q:'在野外看到，最該先記下什麼？',a:['顏色好不好看','地點和日期','可以賣多少錢'],ok:1,tell:'有地點和日期，照片就能變成一筆研究用得上的紀錄。'}]},
  {k:'end',title:'今年夏天，去找一種',text:'記下在哪裡看到的，讓這座島的紀錄多一筆。'}]}]
// "spot" is a story module with one piece, drawn large.
blkKinds.spot=['主角','一件標本，占滿一面','看標本',1,1,1];blkFace.spot='story'
drawBlk.spot=(b,[a])=>a?'<div class="tSpot"><div class="tHalo" data-p="'+a.id+'" data-open="'+a.id+'"><img alt="'+esc(a.name)+'" draggable="false" src="'+still(a)+'"></div><div><h2 class="bt">'+esc(a.name)+'</h2>'+(a.sci!==a.name?'<em>'+esc(a.sci)+'</em>':'')+'<p>'+esc(b.text||a.story)+'</p></div></div>':''
const themeShow=t=>{const I=s=>s.split(' ').filter(Boolean).map(kitId),on=I(t.has),fix=x=>x.map((b,k)=>({id:'t'+k,...b,...(b.ask?{ask:b.ask.map(q=>({...q,id:kitId(q.id)}))}:{})})),s=showMake('t-'+t.id,t.kind,t.title,t.topic,t.intro,'page:mexpo',on,[],fix(t.blocks(I)));Object.assign(s.plan.page,{bg:t.bg,acc:t.acc,photo:'',plain:true});return Object.assign(s,{tpl:t.id,off:true,cover:t.film?'/welcome/assets/era/'+t.film+'.jpg':''})}
const themeOf=id=>themeList.find(t=>t.id===id),themePics=t=>t.pics||t.art.split(' ').filter(Boolean).map(k=>({still:/^n\d/.test(k)?'insects/'+k+'.webp':'wild/'+k+'.webp'})),themeThumbs=t=>themePics(t).map(p=>({still:p.still.replace('insects/','insects/s/')}))
const themeArt=(t,small)=>t.film?'<div class="tArt all"><img class="tFull" alt="" src="/welcome/assets/era/'+t.film+'.jpg"></div>':(t.disc?'<i class="tDisc"></i>':'')+artHtml(t.lay,small?themeThumbs(t):themePics(t))
// An exhibition that opens with a poster shows the same poster at the entrance, with whatever pieces its owner put there.
const posterOf=s=>{if(s.tpl)return themeOf(s.tpl);const d=s.plan?.mode==='page'&&s.plan.page,b=d&&d.blocks?.[0];if(!b||b.k!=='poster'||s.cover)return null;const a=(b.ids||[]).map(i=>state.items.find(x=>x.id===i)).filter(Boolean).filter(i=>i.still);return b.film||a.length?{bg:b.bg||d.bg,acc:d.acc,lay:b.lay||'row',disc:b.disc,film:b.film?.split('/').pop().replace('.mp4',''),art:'',pics:a.map(i=>({still:i.still}))}:null}
// ---- the pieces come with the template and leave with it
const kitIn=s=>{for(const k of themeOf(s.tpl).has.split(' '))if(!state.items.some(i=>i.id===kitId(k)))state.items.push(kitPiece(k,themeNotes[k]))}
const kitOut=()=>{const kept=new Set(state.shows.filter(s=>!s.tpl||s===state.museum).flatMap(s=>[...(s.hung||[]),...(s.order||[])]));state.items=state.items.filter(i=>!i.kit||kept.has(i.id))}
{const swap=showSwap;showSwap=n=>{const was=state.museum;if(was===n)return;if(n.tpl)kitIn(n);swap(n);if(was.tpl)kitOut();if(n.tpl)for(const i of state.items)if(n.hung.includes(i.id))i.open=true}
 const more=showsCurate;showsCurate=()=>{more();if(!state.shows||state.themes===themeRev&&state.shows.some(s=>s.tpl))return;if(state.museum.tpl)showSwap(state.shows.find(s=>!s.tpl));state.shows=state.shows.filter(s=>!s.tpl).concat(themeList.map(themeShow));state.themes=themeRev}
 const make=editMode;editMode=t=>{if(started&&view==='museum'&&state.museum.tpl){themeUse(state.museum.tpl);return}make(t)}}
// A copy that belongs to the member: same order, words and colours; the pieces can be changed one by one.
function themeUse(id){const t=themeOf(id),s=themeShow(t);delete s.tpl;s.off=false;s.id='s'+Date.now().toString(36);s.from=id;const twin=state.shows.filter(x=>!x.tpl&&x.title.startsWith(t.title)).length;if(twin)s.title=t.title+' '+(twin+1);kitIn({tpl:id});for(const i of state.items)if(s.hung.includes(i.id)){delete i.kit;i.open=true}state.shows.splice(state.shows.findIndex(x=>x.tpl),0,s);showSwap(s);backs.length=0;undoShow();save();hall.fresh=true;pickClear();bk.pick='';editMode('show');say('已做成你自己的展覽，點任何一段就能換標本、改文字')}
const themeCard=(t,on)=>'<button type="button" class="gCard tCard'+(lumOf(t.bg)>.55?' pale':'')+'" data-theme="'+t.id+'" aria-pressed="'+!!on+'" style="--bg:'+t.bg+';--acc:'+t.acc+'">'+themeArt(t,1)+'<span><b>'+esc(t.title)+'</b><em>'+esc(t.topic)+'</em></span></button>'
// ---- the entrance: exhibitions and templates stand side by side under two headings
{const gate=gateDraw;let tab='';gateDraw=()=>{gate();const g=$('gate');if(g.hidden||!g.querySelector('.gRail')||!state.shows)return;const m=state.museum,t=m.tpl&&themeOf(m.tpl),look=posterOf(m),top=g.querySelector('.gTop'),rail=g.querySelector('.gRail'),h=top.querySelector('h2'),now=tab||(t?'t':'s')
  g.querySelector('[data-show="'+m.id+'"]')?.toggleAttribute('hidden',!!t);g.classList.toggle('tGate',!!look);g.classList.toggle('pale',!!look&&!look.film&&lumOf(look.bg)>.55);rail.querySelectorAll('[data-show]').forEach(b=>{const o=posterOf(showOf(b.dataset.show));if(!o||o.film)return;b.classList.add('tCard');b.classList.toggle('pale',lumOf(o.bg)>.55);b.style.cssText='--bg:'+o.bg+';--acc:'+o.acc;b.querySelector('img').outerHTML=themeArt(o,1)})
  h.outerHTML='<div class="tTabs" role="group" aria-label="要看什麼"><button data-t="s" aria-pressed="'+(now==='s')+'">展覽</button><button data-t="t" aria-pressed="'+(now==='t')+'">主題範本</button></div>'
  const row=document.createElement('div');row.className='gRail';row.innerHTML=themeList.map(x=>themeCard(x,x===t)).join('');rail.after(row);const set=k=>{tab=k;rail.hidden=k!=='s';row.hidden=k!=='t';g.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));top.querySelectorAll('[data-kind]').forEach(b=>b.hidden=k!=='s')};rail.hidden=now!=='s';row.hidden=now!=='t'
  g.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>set(b.dataset.t));row.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{tab='t';const x=row.scrollLeft;showOpen('t-'+b.dataset.theme);const r=$('gate').querySelector('.gRail:not([hidden])');if(r)r.scrollLeft=x})
  if(look){g.style.setProperty('--bg',look.bg);g.style.setProperty('--acc',look.acc);if(!look.film)g.querySelector('.gBack').innerHTML=themeArt(look)}if(!t)return;g.querySelector('.gKind b').textContent='主題範本';const b=document.createElement('button');b.className='ghost';b.textContent='用這個範本';b.onclick=()=>themeUse(t.id);g.querySelector('.gNow .acts').append(b)}}
// ---- a new exhibition starts from a subject; the empty layouts are still below
{const fresh=showNew;showNew=()=>{fresh();const f=$('form'),box=document.createElement('fieldset');box.className='tPick';box.innerHTML='<legend>從有主題的範本開始，選了就能改</legend><div>'+themeList.map(t=>themeCard(t)).join('')+'</div>';const first=f.querySelector('label');first.before(box);const s=document.createElement('h3');s.textContent='或者，從空白版型開始';first.before(s);box.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{f.close();themeUse(b.dataset.theme)});f.scrollTop=0}}
