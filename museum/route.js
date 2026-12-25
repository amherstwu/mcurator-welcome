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
function signDraw(g,W,H,it,pale){const ink=pale?'#26231f':'#f6f2e9',soft=pale?'#5b5348':'#cfc8bb',gold=pale?'#8a5a1c':'#f0cf95'
 if(it.sign==='mark'){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#17090a');q.addColorStop(1,'#4a1512');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#e8573f';g.fillRect(0,0,W,16);g.fillStyle='#ffb9a6';g.font='600 58px '+sans;wrapLines(g,it.when,W-90).forEach((l,i)=>g.fillText(l,48,110+i*74));g.fillStyle='#fff6ef';g.font='600 176px '+serif;[...it.name].forEach((c,i)=>g.fillText(c,48,430+i*196));g.font='400 50px '+sans;g.fillStyle='#f3ddd3';const b=wrapLines(g,it.text,W-90);b.forEach((l,i)=>g.fillText(l,48,H-60-(b.length-1-i)*72));return}
 g.fillStyle=pale?'#f6f2e9':'#1d1f23';g.fillRect(0,0,W,H)
 if(it.sign==='part'){g.fillStyle=gold;g.fillRect(56,70,90,9);g.font='600 104px '+serif;g.fillStyle=ink;const a=wrapLines(g,it.name,W-110);a.forEach((l,i)=>g.fillText(l,56,210+i*124));let y=210+a.length*124-30;g.font='600 48px '+sans;g.fillStyle=gold;g.fillText(it.when||'',56,y);g.font='400 50px '+sans;g.fillStyle=soft;wrapLines(g,it.text,W-110).forEach((l,i)=>g.fillText(l,56,y+96+i*74));return}
 const n=hall.list.filter(i=>i.sign==='chap').indexOf(it)+1;g.fillStyle=gold;g.font='600 330px '+serif;const nw=g.measureText(n).width;g.fillText(n,70,330);const x=70+nw+70;g.font='600 54px '+sans;g.fillText([it.era,it.when].filter(Boolean).join('　'),x,130,W-x-60);g.fillStyle=ink;let f=150;do{f-=4;g.font='600 '+f+'px '+serif}while(g.measureText(it.name).width>W-x-60&&f>60);g.fillText(it.name,x,130+f*1.25);g.font='400 58px '+sans;g.fillStyle=soft;wrapLines(g,it.text,W-140).slice(0,3).forEach((l,i)=>g.fillText(l,70,460+i*84))
 const L=70,R=W-70,y=H-92,at=t=>L+(1-t/300)*(R-L);g.fillStyle=pale?'#0002':'#fff2';g.fillRect(L,y,R-L,12);if(it.span){g.fillStyle=gold;g.fillRect(at(it.span[0]),y-7,Math.max(14,at(it.span[1])-at(it.span[0])),26)}g.fillStyle='#e8573f';for(const t of [252,66])g.fillRect(at(t)-4,y-18,8,48);g.font='400 34px '+sans;g.fillStyle=soft;g.fillText('3 億年前',L,H-26);g.textAlign='right';g.fillText('今天',R,H-26);g.textAlign='left'}
function signBuild(g,w,h,it,pale,box,M){const m=X3,k=it.sign==='chap'?520:560,mark=it.sign==='mark',t=canvasTex(w*k,h*k,(c,cw,ch)=>{const W=it.sign==='chap'?1500:mark?520:760;c.scale(cw/W,cw/W);signDraw(c,W,ch*W/cw,it,pale&&!mark)});box(w,h,.05,0,0,.025,pale&&!mark?M.white:M.dark);const p=new m.Mesh(new m.PlaneGeometry(w,h),own(new m.MeshBasicMaterial({map:t})));p.position.z=.052;g.add(p)}
// What the visitor is looking at: the most frequent question in a fossil hall.
const realOf=it=>isSolid(it)||it.own==='model'?'展示模型，不是化石':it.kind==='化石'&&it.own==='hold'?'真實標本':it.kind==='其他'?'縮小模型，不是化石':''
const labelTex=it=>canvasTex(520,290,(c,cw,ch)=>{c.fillStyle='#f6f2e9';c.fillRect(0,0,cw,ch);c.fillStyle='#26231f';c.font='600 46px '+serif;const l=wrapLines(c,it.name,cw-56).slice(0,2);l.forEach((x,i)=>c.fillText(x,28,64+i*56));c.font='italic 32px '+serif;c.fillStyle='#5b5348';c.fillText(it.sci||it.place||'種類還不確定',28,70+l.length*56,cw-56);const r=realOf(it);if(r){const real=r[0]==='真',y=ch-38;c.lineWidth=4;c.strokeStyle=c.fillStyle=real?'#8a5a1c':'#6d675d';c.beginPath();c.arc(40,y-11,10,0,7);real?c.fill():c.stroke();c.font='600 30px '+sans;c.fillText(r,64,y)}})
// ---- the brass line: from door to door, through the rooms in the order of the visit
function lineBuild(scene,P){if(!P.line)return;const m=X3,R=P.rooms,f=R[0],pts=[[f.x+f.w/2,f.z+f.d-1.2]];let dir='z'
 for(let i=1;i<R.length;i++){const way=routeOf(R[i-1],R[i]);if(!way)return;for(const {d} of way){const a=pts.at(-1);if(dir==='z')pts.push([a[0],d.dir==='x'?d.z:a[1]]);else pts.push([d.dir==='z'?d.x:a[0],a[1]]);const b=pts.at(-1);if(d.dir==='z'&&Math.abs(b[0]-d.x)>.01)pts.push([d.x,b[1]]);if(d.dir==='x'&&Math.abs(b[1]-d.z)>.01)pts.push([b[0],d.z]);pts.push([d.x,d.z]);dir=d.dir}}
 const l=R.at(-1),e=pts.at(-1);pts.push(dir==='x'?[l.x+l.w/2,e[1]]:[e[0],l.z+l.d/2]);const mat=own(new m.MeshBasicMaterial({color:'#b98d45'}));for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[c,d]=pts[i],L=Math.hypot(c-a,d-b);if(L<.02)continue;const s=new m.Mesh(new m.PlaneGeometry(Math.abs(c-a)+.07,Math.abs(d-b)+.07),mat);s.rotation.x=-Math.PI/2;s.position.set((a+c)/2,.006,(b+d)/2);scene.add(s)}}
// ---- the permanent hall, room by room
const agesIntro='三批主角，中間隔著兩次大滅絕。跟著地板上的金線，看誰接替了誰。'
const sign=(id,sign,name,text,o)=>({id,type:'text',sign,name,text,...o})
const agesWalls=()=>[...officialWalls().filter(w=>/^e[12346]$/.test(w.id)),riverWall(),
 sign('c1','chap','恐龍之前的主人','背著帆的異齒龍不是恐龍，牠和我們的關係更近。',{era:'二疊紀',when:'2 億 9,900 萬–2 億 5,200 萬年前',span:[299,252]}),
 sign('m1','mark','大滅絕','海裡大多數的物種消失了，是已知最嚴重的一次。',{when:'約 2 億 5,200 萬年前'}),
 sign('c2','chap','生命重新開始','海裡有菊石，湖底的細泥留住了昆蟲。越安靜的地方，越能留下脆弱的東西。',{era:'三疊紀與侏羅紀',when:'2 億 5,200 萬–1 億 4,500 萬年前',span:[252,145]}),
 sign('c3','chap','恐龍的時代','同一個時代，三個地方：東亞的湖、北非的河、馬達加斯加的平原。',{era:'白堊紀',when:'1 億 4,500 萬–6,600 萬年前',span:[145,66]}),
 sign('t1','part','東亞的湖',lakeText,{when:'約 1 億 2,300 萬年前'}),
 sign('t2','part','北非的河','棘龍和鱷類擠在同一片水岸，留下最多的是牙齒。',{when:'約 9,700 萬年前'}),
 sign('t3','part','馬達加斯加','恐龍時代快結束了。瑪君龍是島上的大型獵食者。',{when:'約 7,000 萬年前'}),
 sign('m2','mark','大滅絕','小行星撞上地球。恐龍只剩下鳥類。',{when:'6,600 萬年前'}),
 sign('c4','chap','換哺乳類上場','平原空了出來，植食的哺乳類越來越多。',{era:'新生代的陸地',when:'6,600 萬年前到今天',span:[66,0]}),
 sign('c5','chap','同一段時間，在海裡','巨齒鯊是當時海裡的頂級獵食者。',{era:'新生代的海',when:'約 2,000 萬–360 萬年前',span:[20,3.6]}),
 sign('t4','part','一種牙，五種保存','從最完整的一顆，看到快要消失的一顆。',{when:'佛羅里達外海'}),
 sign('c6','chap','還沒有答案','這幾件還缺種類或產地。看得出來的話，歡迎告訴我們。',{era:'等待研究',when:'現在'})]
const agesRooms={a:['c1','g1','e2','i8783'],b:['m1','c2','i8693','g2','e3','i8978','i8979','i8980'],c:['c3','t1','e4','i8977','i8994','g5','t2','e5','g3','i8694','i8688','i8687','i8690','t3','i8685','i8689'],d:['m2','c4','e6','i8686','e1','i8807'],e:['c5','g4','t4','i1555','i1778','i1556','i1781','i1780','i1777'],f:['c6','i8976','i1779','i1784','i1783']}
const agesStars=['c1','g1','m1','c2','i8693','c3','i8977','g3','i8685','m2','c4','i8686','c5','g4','i1555','c6','i8976']
function agesHome(rooms){const out={},R=id=>rooms.find(r=>r.id===id),
  wall=(k,list)=>{const [id,s]=k,r=R(id),cx=r.x+r.w/2,cz=r.z+r.d/2;for(const [i,at,size] of list)out[i]={on:id+':'+s,u:{n:at-cx,s:cx-at,e:at-cz,w:cz-at}[s],mount:'wall',...(size?{s:size}:{})}},floor=(id,i,x,z,o={})=>{const r=R(id);out[i]={room:id,x:x-r.x-r.w/2,z:z-r.z-r.d/2,yaw:0,...o}}
 wall('an',[['c1',8.1]]);floor('a','g1',2.55,3.2,{s:3});wall('ae',[['e2',2.9],['i8783',6]])
 wall('bn',[['m1',1.4],['c2',4.3],['e3',7.9]]);wall('bw',[['i8693',-6]]);floor('b','g2',2.6,-3.4);wall('be',[['i8978',-7.5],['i8979',-1.9]]);wall('bs',[['i8980',8.4]])
 floor('c','c3',14.7,-7.6,{yaw:-Math.PI/2,mount:'stand',s:2.3});wall('cn',[['t1',11.3],['e4',13.7],['i8977',16.1],['i8994',17.7],['t2',19.7],['e5',22.1]]);floor('c','g5',17.6,-8.4);floor('c','g3',22,-8.6,{s:.8});wall('ce',[['i8694',-11.6],['i8688',-10],['i8687',-8.4],['i8690',-6.85]]);wall('cs',[['t3',19.6],['i8685',17.8],['i8689',16.1]])
 wall('de',[['m2',-7.7],['c4',-5.25],['i8807',-2.2]]);wall('dn',[['e6',26.5,2.3],['i8686',28.6],['e1',31.3,2.3]])
 wall('es',[['c5',29]]);floor('e','g4',24.4,8.2);wall('ee',[['t4',1.3],['i1555',3.1],['i1778',4.9],['i1556',6.7],['i1781',8.5],['i1780',10.3]]);wall('en',[['i1777',21]])
 wall('fw',[['c6',4.5]]);wall('fn',[['i8976',12.6],['i1779',15.2]]);wall('fs',[['i1784',14],['i1783',11.8]]);return out}
function agesShow(){const order=Object.values(agesRooms).flat(),s=showMake('ages','常設展','地質年代館','二疊紀到今天',agesIntro,'deep:ages',order,agesWalls()),p=s.plan,put=agesHome(p.rooms)
 return Object.assign(s,{look:'ages',hung:order.filter(i=>/^[ig]/.test(i)),stars:[...agesStars],rev:3,plan:Object.assign(p,{zones:Object.fromEntries(Object.entries(agesRooms).flatMap(([r,a])=>a.map(i=>[i,r]))),home:put,put:structuredClone(put),line:true})})}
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
