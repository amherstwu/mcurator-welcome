// The logic of an exhibition, taken from how museums lay out theirs: one idea for the whole, a sign that opens every part and can be
// read while walking, a line on the floor to follow, a dark panel where a mass extinction cuts the story, one main piece in each room,
// a short tour of the main pieces, and labels that say what is real and what is a model.
'use strict'
// A chapter is a sign on a wall (sign:'chap') or a module of a page that has a short name (nav).
const navOf=b=>b.nav||(b.k==='chap'?(b.title??blkKinds.chap[6]).slice(0,8):'')
const pageLed=()=>isPage()&&pageNow().layout==='blocks'&&!!pageNow().blocks?.some(navOf)
const chapsOf=()=>pageLed()?pageNow().blocks.filter(navOf).map(b=>({id:b.id,name:navOf(b),when:''})):isPage()?[]:shown().filter(i=>i.sign==='chap').map(i=>({id:i.id,name:i.era||i.name,when:i.when||''}))
const chapIn=r=>{const p=planNow(),l=hall.list.filter(i=>i.sign==='chap');return l.findIndex(i=>{const q=p.put[i.id];return q&&(q.room===r.id||q.on?.split(':')[0]===r.id)})+1}
const roomSay=r=>{const n=chapIn(r);return (n?n+'　':'')+r.name}
// ---- drawing the signs. Dates run from 300 million years ago to today; the two red ticks are the extinctions told in the hall.
function signDraw(g,W,H,it,pale,r){
 if(it.sign==='mark'){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#17090a');q.addColorStop(1,'#4a1512');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#e8573f';g.fillRect(0,0,W,16);g.fillStyle='#ffb9a6';g.font='600 58px '+sans;wrapLines(g,it.when,W-90).forEach((l,i)=>g.fillText(l,48,110+i*74));g.fillStyle='#fff6ef';g.font='600 176px '+serif;[...it.name].forEach((c,i)=>g.fillText(c,48,430+i*196));g.font='400 50px '+sans;g.fillStyle='#f3ddd3';const b=wrapLines(g,it.text,W-90);b.forEach((l,i)=>g.fillText(l,48,H-60-(b.length-1-i)*72));return}
 const [bg,ink,soft,gold]=boardInk(r);g.fillStyle=bg;g.fillRect(0,0,W,H)
 if(it.sign==='part'){const L=60,R=W-L*2;g.fillStyle=gold;g.fillRect(L,72,54,5);g.font='600 42px '+sans;g.fillText(it.when||'',L,150,R);let f=46,a,b,F;for(;f>=30;f-=2){F=Math.round(f*1.95);g.font='600 '+F+'px '+serif;a=wrapLines(g,it.name,R);g.font='400 '+f+'px '+sans;b=wrapLines(g,it.text,R);if(190+a.length*F*1.22+30+b.length*f*1.72<H-50)break}let y=180+F*.9;g.fillStyle=ink;g.font='600 '+F+'px '+serif;for(const l of a){g.fillText(l,L,y);y+=F*1.22}y+=f*.7;g.font='400 '+f+'px '+sans;g.fillStyle=soft;for(const l of b){g.fillText(l,L,y);y+=f*1.72}return}
 // The sign of a chapter: where we are in time, the subject, and one paragraph; below it the whole time line of the hall.
 const L=84,n=hall.list.filter(i=>i.sign==='chap').indexOf(it)+1,all=hall.list.filter(i=>i.sign==='chap').length,y0=H-118;g.fillStyle=gold;g.font='600 40px '+sans;g.fillText([it.era,it.when].filter(Boolean).join('　'),L,104,W-L*2-150);g.textAlign='right';g.fillText(n+' / '+all,W-L,104);g.textAlign='left'
 let F=128;do{F-=4;g.font='600 '+F+'px '+serif}while(g.measureText(it.name).width>W-L*2&&F>60);g.fillStyle=ink;g.fillText(it.name,L,128+F*1.08);const top=128+F*1.08+34;let f=48,b;for(;f>=32;f-=2){g.font='400 '+f+'px '+sans;b=wrapLines(g,it.text,W-L*2);if(top+b.length*f*1.62<y0-46)break}g.fillStyle=soft;b.forEach((l,i)=>g.fillText(l,L,top+f*1.1+i*f*1.62))
 const R=W-L,at=t=>L+(1-t/300)*(R-L);g.fillStyle=soft;g.globalAlpha=.35;g.fillRect(L,y0+2,R-L,3);g.globalAlpha=1;if(it.span){g.fillStyle=gold;g.fillRect(at(it.span[0]),y0-3,Math.max(12,at(it.span[1])-at(it.span[0])),13)}g.fillStyle='#d9593f';for(const t of [252,66]){g.beginPath();g.arc(at(t),y0+3,11,0,7);g.fill()}g.font='400 30px '+sans;g.fillStyle=soft;for(const [a,b,t] of [[300,252,'二疊紀'],[252,201,'三疊紀'],[201,145,'侏羅紀'],[145,66,'白堊紀'],[66,0,'新生代']]){const x=(at(a)+at(b))/2;g.textAlign='center';g.fillText(t,x,y0+58)}g.textAlign='left'}
function signBuild(g,w,h,it,pale,box,M,r){const m=X3,k=it.sign==='chap'?520:560,mark=it.sign==='mark',t=canvasTex(w*k,h*k,(c,cw,ch)=>{const W=it.sign==='chap'?1500:mark?520:760;c.scale(cw/W,cw/W);signDraw(c,W,ch*W/cw,it,pale&&!mark,r)}),bg=mark?'#2a0f0d':boardInk(r)[0];box(w,h,.03,0,0,.015,surfBox('board'+bg,'plain',bg,{amb:[.6,.59,.56],floor:-9}));const p=new m.Mesh(new m.PlaneGeometry(w,h),own(new m.MeshBasicMaterial({map:t})));p.position.z=.032;g.add(p)}
// What the visitor is looking at: the most frequent question in a fossil hall.
const realOf=it=>wildOf(it.model?.wild)?.of==='earth'?'地球儀，示意用':isSolid(it)||it.own==='model'?'展示模型，不是化石':it.kind==='化石'&&it.own==='hold'?'真實標本':it.kind==='其他'?'縮小模型，不是化石':''
const labelTex=it=>canvasTex(780,435,(c,cw,ch)=>{c.scale(1.5,1.5);const w=520,h=290,L=30;c.fillStyle='#f8f5ee';c.fillRect(0,0,w,h);c.fillStyle='#25211b';let f=44;c.font='600 '+f+'px '+serif;while(c.measureText(it.name).width>(w-L*2)*2&&f>28)c.font='600 '+(f-=2)+'px '+serif;const l=wrapLines(c,it.name,w-L*2).slice(0,2);let y=30+f*.9;for(const x of l){c.fillText(x,L,y);y+=f*1.2}c.font=(it.sci?'italic ':'')+'28px '+serif;c.fillStyle='#4d463b';if(it.sci&&it.sci!==it.name){c.fillText(it.sci,L,y,w-L*2);y+=40}const when=[it.age,it.land||it.place].filter(Boolean).join('　')||(it.sci?'':'種類還不確定');c.font='400 25px '+sans;if(y<h-64)c.fillText(when,L,y,w-L*2);const r=realOf(it);if(r){const real=r[0]==='真',b=h-26;c.lineWidth=3;c.strokeStyle=c.fillStyle=real?'#8a6a3c':'#6d675d';c.fillRect(L,b-38,w-L*2,1.5);c.beginPath();c.arc(L+8,b-9,7,0,7);real?c.fill():c.stroke();c.font='600 24px '+sans;c.fillText(r,L+26,b)}})
// ---- the brass line: from door to door, through the rooms in the order of the visit
function lineBuild(scene,P){if(!P.line)return;const m=X3,R=P.rooms,f=R[0],pts=[[f.x+f.w/2,f.z+f.d-1.2]];let dir='z'
 for(let i=1;i<R.length;i++){const way=routeOf(R[i-1],R[i]);if(!way)return;for(const {d} of way){const a=pts.at(-1);if(dir==='z')pts.push([a[0],d.dir==='x'?d.z:a[1]]);else pts.push([d.dir==='z'?d.x:a[0],a[1]]);const b=pts.at(-1);if(d.dir==='z'&&Math.abs(b[0]-d.x)>.01)pts.push([d.x,b[1]]);if(d.dir==='x'&&Math.abs(b[1]-d.z)>.01)pts.push([b[0],d.z]);pts.push([d.x,d.z]);dir=d.dir}}
 const l=R.at(-1),e=pts.at(-1);pts.push(dir==='x'?[l.x+l.w/2,e[1]]:[e[0],l.z+l.d/2]);const mat=own(new m.MeshBasicMaterial({color:'#8d7347'}));for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[c,d]=pts[i],L=Math.hypot(c-a,d-b);if(L<.02)continue;const s=new m.Mesh(new m.PlaneGeometry(Math.abs(c-a)+.036,Math.abs(d-b)+.036),mat);s.rotation.x=-Math.PI/2;s.position.set((a+c)/2,.006,(b+d)/2);scene.add(s)}}
// ---- the permanent hall, room by room
const agesIntro='從異齒龍走到巨齒鯊，將近三億年。中間隔著兩次大滅絕，每一次都換了一批主角。'
const sign=(id,sign,name,text,o)=>({id,type:'text',sign,name,text,...o})
const agesWalls=()=>[...officialWalls().filter(w=>/^e[12346]$/.test(w.id)),riverWall(),
 sign('c1','chap','恐龍之前的主人','背著帆的異齒龍常被當成恐龍，其實牠比最早的恐龍還早了四千多萬年。看牠的頭骨：眼窩後面只有一個洞，和哺乳類的祖先相同。牠是我們這一邊的親戚。',{era:'二疊紀',when:'2 億 9,900 萬–2 億 5,200 萬年前',span:[299,252]}),
 sign('m1','mark','大滅絕','海裡大多數的物種消失了，是已知最嚴重的一次。',{when:'約 2 億 5,200 萬年前'}),
 sign('c2','chap','生命重新開始','大滅絕以後，海洋花了幾百萬年才恢復熱鬧。菊石很快又多了起來，殼上的花紋成了辨認地層年代的線索。到了侏羅紀，湖底的細泥蓋住昆蟲，連柔軟的蟲體都留了下來。',{era:'三疊紀與侏羅紀',when:'2 億 5,200 萬–1 億 4,500 萬年前',span:[252,145]}),
 sign('c3','chap','恐龍的時代','白堊紀長達將近八千萬年，大陸越分越開，每一塊土地都養出不同的動物。這個展廳走訪三個地方：東亞的湖、北非的河、馬達加斯加的平原。',{era:'白堊紀',when:'1 億 4,500 萬–6,600 萬年前',span:[145,66]}),
 sign('t1','part','東亞的湖','火山灰一次次落進湖裡，把魚、螯蝦和岸邊的動物封進泥層。鸚鵡嘴龍住在湖岸，用鸚鵡般的喙剪斷植物。',{when:'約 1 億 2,300 萬年前'}),
 sign('t2','part','北非的河','今天的沙漠邊緣，當時是寬闊的河流與三角洲。棘龍、鱷類和長脖子的恐龍共用這片水岸，留下最多的是牙齒。',{when:'約 9,700 萬年前'}),
 sign('t3','part','馬達加斯加','這座島和其他陸地分開了很久，住著別處沒有的動物。瑪君龍是島上的大型獵食者，連同類的骨頭上都有牠的咬痕。',{when:'約 7,000 萬年前'}),
 sign('m2','mark','大滅絕','小行星撞上地球。恐龍只剩下鳥類。',{when:'6,600 萬年前'}),
 sign('c4','chap','換哺乳類上場','恐龍只剩下鳥類，陸地空了出來。哺乳類的體型越變越大，有的吃植物，有的獵捕牠們。後來氣候變涼、變乾，草原慢慢取代了森林。',{era:'新生代的陸地',when:'6,600 萬年前到今天',span:[66,0]}),
 sign('c5','chap','同一段時間，在海裡','巨齒鯊在世界各地的海裡活了一千六百萬年左右，是當時的頂級獵食者。牠的骨架是軟骨，很少變成化石，留下來的幾乎只有牙齒。這副大嘴，就是從牙齒推算出來的。',{era:'新生代的海',when:'約 2,000 萬–360 萬年前',span:[20,3.6]}),
 sign('t4','part','為什麼都是牙齒','鯊魚一生不斷換牙，舊的掉進海底，新的補上來。旁邊細長的那一顆來自同一片海，種類還沒有確認。',{when:'北卡羅來納外海'}),
 sign('c6','chap','還沒有答案','少了產地或種類，標本就少了一大半的故事。這一室的三件都還在等人辨認。看得出來的話，歡迎留下你的意見和依據。',{era:'等待研究',when:'現在'})]
const agesRooms={a:['c1','g1','e2'],b:['m1','c2','i8693','g2','e3','i8978','i8980'],c:['c3','t1','e4','i8977','g5','t2','e5','g3','i8694','i8688','i8687','i8690','t3','i8685'],d:['m2','c4','e6','i8686','e1','bshortbear'],e:['c5','g4','t4','i1555','i1779'],f:['c6','i8976','i1784','i1783']}
const agesStars=['c1','g1','m1','c2','i8693','c3','i8977','g3','i8685','m2','c4','i8686','c5','g4','i1555','c6','i8976']
function agesHome(rooms){const out={},R=id=>rooms.find(r=>r.id===id),
  wall=(k,list)=>{const [id,s]=k,r=R(id),cx=r.x+r.w/2,cz=r.z+r.d/2;for(const [i,at,size] of list)out[i]={on:id+':'+s,u:{n:at-cx,s:cx-at,e:at-cz,w:cz-at}[s],mount:'wall',...(size?{s:size}:{})}},floor=(id,i,x,z,o={})=>{const r=R(id);out[i]={room:id,x:x-r.x-r.w/2,z:z-r.z-r.d/2,yaw:0,...o}}
 wall('an',[['c1',8.1]]);floor('a','g1',2.55,3.2,{s:3});wall('ae',[['e2',4.4,3]])
 wall('bn',[['m1',1.4],['c2',4.3],['e3',7.9]]);wall('bw',[['i8693',-6]]);floor('b','g2',2.6,-3.4);wall('be',[['i8978',-7.5]]);wall('bs',[['i8980',8.4]])
 floor('c','c3',14.7,-7.6,{yaw:-Math.PI/2,mount:'stand',s:2.3});wall('cn',[['t1',11.3],['e4',13.7],['i8977',16.6],['t2',19.7],['e5',22.1]]);floor('c','g5',17.6,-8.4);floor('c','g3',22,-8.6,{s:.8});wall('ce',[['i8694',-11.6],['i8688',-10],['i8687',-8.4],['i8690',-6.85]]);wall('cs',[['t3',19.2],['i8685',17.2]])
 wall('de',[['m2',-7.7],['c4',-5.25]]);floor('d','bshortbear',29.8,-3.9);wall('dn',[['e6',26.5,2.3],['i8686',28.6],['e1',31.3,2.3]])
 wall('es',[['c5',29]]);floor('e','g4',24.4,8.2);wall('ee',[['t4',4],['i1555',6],['i1779',7.9]])
 wall('fw',[['c6',4.5]]);wall('fn',[['i8976',14]]);wall('fs',[['i1784',14],['i1783',11.8]]);return out}
function agesShow(){const order=Object.values(agesRooms).flat(),s=showMake('ages','常設展','地質年代館','二疊紀到今天',agesIntro,'deep:ages',order,agesWalls()),p=s.plan,put=agesHome(p.rooms)
 return Object.assign(s,{look:'ages',hung:order.filter(i=>/^[ig]/.test(i)),stars:[...agesStars],rev:4,plan:Object.assign(p,{zones:Object.fromEntries(Object.entries(agesRooms).flatMap(([r,a])=>a.map(i=>[i,r]))),home:put,put:structuredClone(put),line:true})})}
// ---- going to a chapter, and showing which one the visitor is in
const blkEl=id=>$('page').querySelector('[data-b="'+id+'"]')
function chapGo(id){if(pageLed()){tourStop();pageShut();const b=$('page'),e=blkEl(id);if(e)b.scrollTo({top:b.scrollTop+e.getBoundingClientRect().top-b.getBoundingClientRect().top,behavior:calm?'auto':'smooth'})}else{const k=hall.list.findIndex(i=>i.id===id);if(k>=0)hallGo(k)}}
function chapNow(){const L=chapsOf();if(pageLed()){const b=$('page'),R=b.getBoundingClientRect();let at=-1;L.forEach((c,k)=>{const e=blkEl(c.id);if(e&&e.getBoundingClientRect().top<R.top+R.height*.55)at=k});return at}return hall.room?chapIn(hall.room)-1:-1}
let chapAt=-2;function chapMark(force){const l=$('tourBar').querySelectorAll('[data-c]');if(!l.length)return;const n=chapNow();if(n===chapAt&&!force)return;chapAt=n;l.forEach((b,k)=>{b.classList.toggle('now',k===n);b.setAttribute('aria-current',k===n)});const o=l[Math.max(0,n)]?.closest('ol');if(o)o.scrollTo({left:l[Math.max(0,n)].offsetLeft-o.clientWidth/2+l[0].offsetWidth/2,behavior:'smooth'})}
{const bar=barDraw;barDraw=()=>{bar();const b=$('tourBar'),L=chapsOf();b.classList.toggle('led',!!L.length);if(b.hidden||!L.length)return;b.querySelector('ol').innerHTML=L.map((c,k)=>'<li><button data-c="'+c.id+'"><i>'+(k+1)+'</i>'+esc(c.name)+'</button></li>').join('');b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>chapGo(x.dataset.c));if(pageLed())b.querySelector('[data-t=play]').onclick=()=>tour.on?tourHold():blkTour(Math.max(0,blkHere()));chapMark(true)}
 const mv=mapMove;mapMove=()=>{mv();chapMark()};$('page').addEventListener('scroll',()=>{if(!chapMark.t)chapMark.t=setTimeout(()=>{chapMark.t=0;chapMark()},120)},{passive:true})}
{const map=mapDraw;mapDraw=()=>{map();const s=$('map').querySelector('svg');if(!hall.list.some(i=>i.sign==='chap'))return;s.classList.add('nums');s.insertAdjacentHTML('beforeend',planNow().rooms.map(r=>{const n=chapIn(r);return n?'<text x="'+(r.x+r.w/2)+'" y="'+(r.z+r.d/2+1.5)+'">'+n+'</text>':''}).join(''))}}
// ---- the guided visit of a page: module by module, so nothing on the way is skipped; it hands over to the visitor at the questions
const blkHere=()=>{const R=$('page').getBoundingClientRect(),l=[...$('page').querySelectorAll('.blk')];return l.findIndex(e=>e.getBoundingClientRect().bottom>R.top+R.height*.5)}
function glide(to,ms,ok){const b=$('page'),from=b.scrollTop;to=Math.max(0,Math.min(b.scrollHeight-b.clientHeight,to));if(calm||Math.abs(to-from)<2){b.scrollTop=to;return waitFor(60)}return new Promise(r=>{let t=0,last=performance.now();(function go(now){if(!ok())return r();if(!tour.hold)t+=Math.min(60,Math.max(0,now-last));last=now;const k=Math.min(1,t/ms),e=ms>3000?k:k<.5?2*k*k:1-2*(1-k)*(1-k);b.scrollTop=from+(to-from)*e;k<1?requestAnimationFrame(go):r()})(last)})}
async function blkTour(from=0){
 tour.entered=true;tour.on=true;tour.hold=false;const id=++tour.run,ok=()=>id===tour.run,held=async()=>{while(ok()&&tour.hold)await waitFor(200)};voiceStop();pageShut();hall.at=-1;pageMark();gateDraw();musicPlay(true);barDraw();await waitFor(200)
 const box=$('page'),L=[...box.querySelectorAll('.blk')]
 for(let i=from;i<L.length;i++){const e=L[i],b=blkOf(e.dataset.b),a=b.ids.map(x=>hall.list.find(o=>o.id===x)).filter(Boolean),R=box.getBoundingClientRect(),r=e.getBoundingClientRect(),H=R.height,top=box.scrollTop+r.top-R.top
  await glide(r.height>H*1.2?top:top-(H-r.height)/2,1300,ok);await held();if(!ok())return
  const read=async(t,v)=>{if(t){await voiceSay(t,v);await held()}return ok()},head=(b.title||'')+(b.text||''),m=state.museum
  if(b.k==='ask'||b.k==='quiz'){if(i===from&&from)continue;tourStop();return}
  if(b.k==='hero'){if(!await read(m.intro,m.voice))return}
  else if(b.k==='scrub'||b.k==='size'){const t=head+(a[0]?.story||'');await Promise.all([voiceSay(t,a[0]?.voice),glide(top+r.height-H,Math.max(7000,t.length*200),ok)]);await held();if(!ok())return}
  else if(b.k==='parts'){for(const [k,x] of (b.marks||[]).entries()){e.querySelectorAll('li [data-m]')[k]?.click();if(!await read(x.t+x.s))return}}
  else{if(head&&!await read(head))return;for(const [k,it] of (b.k==='end'||b.k==='where'?[]:a).entries()){e.show?.(k);e.querySelectorAll('.cOne').forEach((x,n)=>x.classList.toggle('told',n===k));const q=hallPart.get(it);if(q?.film&&!calm&&b.k!=='close')q.m.play?.().catch(()=>{});if(!await read(b.notes?.[it.id]||sayWords(it),it.voice))return;q?.m.pause?.()}e.querySelectorAll('.told').forEach(x=>x.classList.remove('told'))}}
 tourStop()}
{const go=tourStart,hold=tourHold;tourStart=(i,q)=>pageLed()&&guest?blkTour(0):go(i,q);tourHold=()=>{if(!pageLed())return hold();tour.hold=!tour.hold;if(tour.hold)voicePlay.audio?voicePlay.audio.pause():voiceStop();else voicePlay.audio?.play();barDraw()}}
// ---- the entrance shows the whole route before the visit starts
{const gate=gateDraw;gateDraw=()=>{gate();const g=$('gate'),acts=g.querySelector('.gNow .acts'),L=chapsOf();if(g.hidden||!acts||!L.length)return;const m=state.museum,stars=m.stars?.filter(id=>shown().some(i=>i.id===id&&!i.type));g.querySelector('.gSum')?.remove()
 acts.insertAdjacentHTML('afterend','<ol class="gRoute" aria-label="參觀路線">'+L.map((c,k)=>'<li><button data-c="'+c.id+'"><i>'+(k+1)+'</i><span>'+esc(c.name)+'</span></button></li>').join('')+'</ol>')
 g.querySelectorAll('.gRoute button').forEach(b=>b.onclick=async()=>{g.querySelector('[data-walk]').click();await hall.wait;chapGo(b.dataset.c)})
 const auto=acts.querySelector('[data-auto]');if(stars?.length&&auto&&!isPage()){const all=document.createElement('button');all.className='line';all.textContent='全部導覽';auto.textContent='重點導覽，'+stars.length+' 件';auto.addEventListener('click',()=>{tour.short=true},true);all.onclick=()=>{tour.short=false;tourStart(0)};acts.querySelector('[data-walk]').after(all)}}}
