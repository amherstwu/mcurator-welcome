// The other kind of hall: one continuous scene drawn with plain CSS planes, no floor plan. Ten ways to lead the visitor.
// It takes the place of hallBuild, hallGo and hallWalk when the plan says so, and when a device has no 3D drawing.
'use strict'
const flat={on:false,z:0,min:0,goal:null,look:null,cam:{x:0,y:0,z:0,yaw:0},P:900,bay:901,lookX:0,lookY:0,toX:0,toY:0,run:0,span:0}
const layoutsOn=[['walk','走廊'],['tunnel','拱頂隧道'],['stairs','階梯'],['ring','圓廳'],['spiral','螺旋坡道'],['dome','環繞懸浮'],['wall','長牆'],['salon','掛滿牆面'],['tower','高塔'],['float','漂浮']]
const F=(id,name,layout,mat,color,frame,lamp,glow,size=1,gap=1)=>({id,name,d:{layout,mat,color,frame,lamp,glow,size,gap,label:true,star:'',photo:''}})
const flats=[
 F('night','夜間典藏廊','walk','plain','#3b3e43','glow','#ffe2ae',.8),F('spiral','螺旋美術館','spiral','plain','#ebe8e1','none','#fff8ea',.6),F('seaway','海底隧道','tunnel','water','#0d3a4c','none','#cfe9ff',.8),
 F('rotunda','石造圓廳','ring','stone','#b0a58f','gold','#ffe2ae',.7),F('steps','階梯神殿','stairs','stone','#c2b79f','gold','#ffe2ae',.7),F('dome','星象穹頂','dome','stars','#14162a','glow','#cfe9ff',.8),
 F('tower','木造典藏塔','tower','wood','#6f4a30','wood','#ffe2ae',.7),F('sea','深海漂浮','float','water','#0d3a4c','none','#cfe9ff',.8,1.05,1.1),F('strata','紅土地層廊','walk','strata','#b57f5c','steel','#ffe2ae',.7),
 F('palace','古典掛畫牆','salon','silk','#6e2a30','gold','#ffe2ae',.7),F('white','白色長廊','walk','plain','#ebe8e1','none','#fff8ea',.6),F('vault','石造拱廊','tunnel','stone','#b0a58f','gold','#ffe2ae',.7),
 F('salon','收藏家書牆','salon','wood','#6f4a30','wood','#ffe2ae',.7),F('lab','研究長牆','wall','tile','#e3e7e6','steel','#fff8ea',.5),F('green','溫室長牆','wall','glass','#d3dccf','wood','#fff8ea',.6),
 F('space','星空漂浮','float','stars','#14162a','glow','#cfe9ff',.8),F('mine','地底坑道','tunnel','strata','#8a5f45','wood','#ffe2ae',.9),F('climb','地層階梯','stairs','strata','#b57f5c','steel','#ffe2ae',.7),
 F('reef','環形海洋','dome','water','#0d3a4c','none','#cfe9ff',.8),F('whitering','白色圓廳','ring','plain','#ebe8e1','none','#fff8ea',.6),F('nightspiral','夜間螺旋','spiral','plain','#3a4048','glow','#ffe2ae',.9),F('whitetower','白磚高塔','tower','tile','#e3e7e6','steel','#fff8ea',.6)]
const isFlat=()=>!isPage()&&(!!hall.noGL||planNow().mode==='flat')
const flatNow=()=>{const p=planNow(),o=state.museum.design;return p.show||=o?.layout?{size:1,gap:1,label:true,star:'',photo:'',...structuredClone(o)}:structuredClone(flats[0].d)}
const alongWay=L=>/walk|tunnel|stairs|float/.test(L)
async function flatBuild(list,stay){
 const run=++hall.run,urls=[...new Set(list.filter(i=>i.still&&!isSolid(i)).map(i=>src(i.still)))];await Promise.all(urls.map(imgOf)).then(a=>a.forEach((g,k)=>{if(g)for(const i of list)if(i.still&&src(i.still)===urls[k])ratios[i.still]=g.naturalWidth/g.naturalHeight}));if(run!==hall.run)return
 const s=$('scene'),d=flatNow(),L=d.layout,n=list.length,was=stay&&hall.at>=0?hall.list[hall.at]:null,oldZ=stay?flat.z/(flat.min||1):0;flatClear();hall.list=list;hall.move=null
 const add=(cls,t,w,h)=>{const e=document.createElement('div');e.className=cls;Object.assign(e.style,{width:w+'px',height:h+'px',marginLeft:-w/2+'px',marginTop:-h/2+'px',transform:t});const M=new DOMMatrix(t);e.spot=[M.m41,M.m42,M.m43];e.css={cls,w,h};e.mat={elements:[...M.toFloat64Array()]};s.append(e);return e}
 // One photo runs across several bays; k is the bay's turn in it.
 const strip=(e,k)=>(e.style.setProperty('--k',((k%4)+4)%4),e.run=k,e),RAD=RADs;flat.bay=L==='ring'?0:901
 const words=e=>{e.classList.add('end');e.innerHTML='<h2></h2><p></p>';e.firstChild.textContent=state.museum.title;e.lastChild.textContent=state.museum.intro},bay=900,g=540*d.gap*Math.max(.85,d.size)
 const place=[],big=it=>d.size*(it.id===d.star?1.32:1),straight=z=>({x:0,y:0,z,yaw:0}),many=Math.max(3,n)
 if(L==='walk'||L==='tunnel'){
  const len=many*g+1500,arch=L==='tunnel';for(let i=0;i<Math.ceil((len+900)/bay);i++){const z=900-bay/2-i*bay,h=arch?720:1240,y=arch?200:-60
   strip(add('wall',`translate3d(-760px,${y}px,${z}px) rotateY(90deg)`,bay+1,h),i);strip(add('wall',`translate3d(760px,${y}px,${z}px) rotateY(-90deg)`,bay+1,h),3-i);add('floor',`translate3d(0,560px,${z}px) rotateX(90deg)`,1522,bay+1)
   // Eight flat strips make the round vault.
   if(arch)for(let k=0;k<8;k++){const a=(k+.5)*22.5;strip(add('wall vault',`translate3d(${-760*Math.cos(a*RAD)}px,${-160-760*Math.sin(a*RAD)}px,${z}px) rotateZ(${a-90}deg) rotateX(-90deg)`,2*760*Math.tan(11.25*RAD)+3,bay+1),k+i).k0=k}else add('roof',`translate3d(0,-680px,${z}px) rotateX(-90deg)`,1522,bay+1)}
  words(add('wall',`translate3d(0,${arch?-180:-60}px,${-len}px)`,1522,arch?1500:1240));list.forEach((it,i)=>{const e=i%2?1:-1;place.push({x:e*470,y:0,z:-760-i*g,yaw:-e*46,at:-i*g})});flat.min=-(many*g+260);flat.look=straight
 }else if(L==='stairs'){
  // Every piece has its own landing, one flight higher than the last.
  const up=170,rise=z=>Math.min(0,z)/g*up,m=many+3;for(let i=-3;i<m;i++){const y=-Math.max(0,i)*up,z=-320-i*g;strip(add('wall',`translate3d(-760px,${y-160}px,${z}px) rotateY(90deg)`,g+1,1440),i+3);strip(add('wall',`translate3d(760px,${y-160}px,${z}px) rotateY(-90deg)`,g+1,1440),6-i);add('floor',`translate3d(0,${y+560}px,${z}px) rotateX(90deg)`,1522,g+1);add('roof',`translate3d(0,${y-880}px,${z}px) rotateX(-90deg)`,1522,g+1)
   if(i>0)for(let q=0;q<4;q++){add('riser',`translate3d(0,${y+560+up*(q+.5)/4}px,${z+g/2+(q)*46}px)`,1522,up/4+1);if(q)add('floor tread',`translate3d(0,${y+560+up*q/4}px,${z+g/2+q*46-23}px) rotateX(90deg)`,1522,47)}}
  const y=-(m-1)*up;words(add('wall',`translate3d(0,${y-160}px,${-320-(m-.5)*g}px)`,1522,1440));list.forEach((it,i)=>{const e=i%2?1:-1;place.push({x:e*470,y:-(i+1)*up+30,z:-330-(i+1)*g,yaw:-e*46,at:-(i+1)*g+430})});flat.min=-(many+.6)*g;flat.look=z=>({x:0,y:rise(z-330),z,yaw:0})
 }else if(L==='ring'||L==='dome'){
  const two=L==='dome',R=two?1250:Math.max(1250,n*g*1.05/6.283),W=R+230,N=16,w=2*W*Math.tan(Math.PI/N)+2,c=Math.ceil(W/bay);if(!two){for(let i=0;i<N;i++){const a=i*360/N;strip(add('wall',`rotateY(${a}deg) translate3d(0,-60px,${-W}px)`,w,1240),1-i)}flat.bay=w
  for(let i=-c;i<c;i++)for(let k=-c;k<c;k++){const x=(i+.5)*bay,z=(k+.5)*bay;if(Math.hypot(x,z)>W+bay*.7)continue;add('floor',`translate3d(${x}px,560px,${z}px) rotateX(90deg)`,bay+1,bay+1);add('roof',`translate3d(${x}px,-680px,${z}px) rotateX(-90deg)`,bay+1,bay+1)}}
  const step=two?Math.min(27,Math.max(15,360/(n+2))):360/Math.max(n+1,7),turns=(n+1)*step;words(add('sign',`translate3d(0,-20px,${-W+130}px)`,Math.min(900,g*1.5),520));list.forEach((it,i)=>{const a=(i+1)*step,r=two?R+(i%3)*190:R,y=two?[-250,170,-30][i%3]:0;place.push({x:r*Math.sin(a*RAD),y,z:-r*Math.cos(a*RAD),yaw:-a,at:-a*16,k:two?.86:1})})
  if(two)add('floor deep','translate3d(0,760px,0) rotateX(90deg)',4200,4200);flat.min=-Math.max(two?turns:360,1)*16;flat.look=z=>({x:0,y:0,z:R*.12,yaw:z/16})
 }else if(L==='spiral'){
  // A ramp round an open well, one storey per turn, seen from the well.
  const R=1500,W=1700,N=20,seg=360/N,storey=1240,w=2*W*Math.tan(Math.PI/N)+4,In=900,wi=2*In*Math.tan(Math.PI/N)+3,step=g/(R*RAD),yAt=a=>a/360*storey,sl=Math.atan2(storey/N,w)/RAD,si=Math.atan2(storey/N,wi)/RAD,last=(n+1)*step,from=-Math.ceil(450/seg),to=Math.ceil((last+330)/seg)
  for(let i=from;i<=to;i++){const a=i*seg,y=yAt(a);strip(add('wall',`rotateY(${-a}deg) translate3d(0,${y+30}px,${-W}px) rotateZ(${sl}deg)`,w+6,1110),i);add('floor',`rotateY(${-a}deg) translate3d(0,${y+560}px,${-(W+In)/2-14}px) rotateZ(${(sl+si)/2}deg) rotateX(90deg)`,w+46,W-In);add('rail',`rotateY(${-a}deg) translate3d(0,${y+510}px,${-In}px) rotateZ(${si}deg)`,wi+4,250)}
  add('floor well',`translate3d(0,${yAt(to*seg)+620}px,0) rotateX(90deg)`,3600,3600);add('oculus',`translate3d(0,${yAt(from*seg)-700}px,0) rotateX(-90deg)`,3600,3600)
  words(add('sign',`translate3d(0,-60px,${-W+60}px)`,820,520));list.forEach((it,i)=>{const a=(i+1.6)*step;place.push({x:R*Math.sin(a*RAD),y:yAt(a),z:-R*Math.cos(a*RAD),yaw:-a,at:-a*16})});flat.min=-(n+1)*step*16
  flat.look=z=>{const a=-z/16,o=620;return {x:-Math.sin(a*RAD)*o,y:yAt(a)-40,z:Math.cos(a*RAD)*o,yaw:-a}}
 }else if(L==='tower'){
  // A lift going down past open shelves.
  const row=680*Math.max(1,d.gap*d.size),rows=Math.ceil(n/2),h=rows*row+1500;for(let i=0;i<Math.ceil(h/1240)+1;i++){const y=-700+i*1239;for(const x of [-901,0,901])strip(add('wall',`translate3d(${x}px,${y}px,-60px)`,902,1240),x/901+1);strip(add('wall',`translate3d(-1351px,${y}px,540px) rotateY(90deg)`,1201,1240),0);strip(add('wall',`translate3d(1351px,${y}px,540px) rotateY(-90deg)`,1201,1240),1)}
  words(add('sign','translate3d(0,-10px,0)',980,460));list.forEach((it,i)=>{const r=Math.floor(i/2),y=(r+1)*row,x=(i%2?1:-1)*(i===n-1&&n%2?0:400);place.push({x,y,z:90,yaw:0,at:-(i%2?r+1.12:r+.88)*row,k:.8})});for(let r=1;r<=rows;r++){add('shelf',`translate3d(0,${r*row+318}px,70px) rotateX(90deg)`,1700,270);add('lip',`translate3d(0,${r*row+330}px,205px)`,1700,24)}
  flat.min=-(rows+.4)*row;flat.look=z=>({x:0,y:-z,z:1500,yaw:0})
 }else if(L==='float'){
  list.forEach((it,i)=>{const e=i%2?1:-1;place.push({x:e*(300+110*(i%3)),y:[-40,50,0][i%3],z:-820-i*g*.82,yaw:-e*24,at:-i*g*.82})});const len=many*g*.82+1500
  for(let i=0;i<Math.ceil((len+900)/bay);i++)add('floor deep',`translate3d(0,640px,${900-bay/2-i*bay}px) rotateX(90deg)`,3000,bay+1);words(add('sign',`translate3d(0,-60px,${-len}px)`,1300,700));flat.min=-(many*g*.82+260);flat.look=straight
 }else{
  const two=L==='salon',k=two?.62:1,step=two?g*.5:g,len=many*step;for(let x=-1800;x<len+1800;x+=bay){const c=x+bay/2;strip(add('wall',`translate3d(${c}px,-60px,-20px)`,bay+1,1240),(x+1800)/bay);for(let q=0;q<2;q++){add('floor',`translate3d(${c}px,560px,${bay*(q+.5)-20}px) rotateX(90deg)`,bay+1,bay+1);add('roof',`translate3d(${c}px,-680px,${bay*(q+.5)-20}px) rotateX(-90deg)`,bay+1,bay+1)}}
  words(add('sign','translate3d(-690px,-40px,0)',760,560));list.forEach((it,i)=>place.push({x:i*step,y:two?(i%2?235:-275):0,z:46,yaw:0,at:-i*step,k}));flat.min=-len-(two?0:-100);flat.look=z=>({x:-z-(two?330:400),y:-30,z:two?1220:1330,yaw:0})
 }
 list.forEach((it,i)=>{const p=place[i],k=big(it)*(p.k||1),solid=isSolid(it),text=it.type==='text',r=solid||text&&!it.sign?.5625:ratioOf(it),wide=r>1,w=wide?(L==='salon'?470:600):396,h=wide?w/r:704,stand=solid&&/walk|ring|wall|tunnel/.test(L);p.k=k;p.w=w;p.h=h;if(stand){p.y=262-352*k;if(L==='wall')p.z=190}
  const part={flat:true,cam:p,solid,film:!solid&&!text&&it.film?src(it.film):null};hallPart.set(it,part);const c=add('case'+(solid?' solid':text?' text':''),`translate3d(${p.x}px,${p.y+(p.y?0:30)}px,${p.z}px) rotateY(${p.yaw}deg) scale(${k})`,w,h);c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label',it.name)
  const m=document.createElement(solid?'canvas':text?'div':it.film?'video':'img');if(solid){m.width=594;m.height=840}else if(text){m.innerHTML='<div><h3></h3><p></p></div>';const b=m.firstChild;b.firstChild.textContent=it.name;b.lastChild.textContent=it.text;m.pause=()=>{}}else if(it.film){m.muted=true;m.playsInline=true;m.preload='none';m.poster=src(it.still)||'';m.src=src(it.film)}else{m.src=src(it.still);m.alt=''}
  const wash=(t,w=1500)=>add('wash',t,w,1236);if(L==='walk'){const e=p.x>0?1:-1;wash(`translate3d(${e*757}px,-60px,${p.z-285}px) rotateY(${-e*90}deg)`)}else if(L==='ring'){const r=Math.hypot(p.x,p.z),q=(r+196)/r;wash(`translate3d(${p.x*q}px,-60px,${p.z*q}px) rotateY(${p.yaw}deg)`,700)}else if(L==='spiral'){const q=1660/1500;add('wash',`translate3d(${p.x*q}px,${p.y}px,${p.z*q}px) rotateY(${p.yaw}deg)`,760,1000)}else if(L==='wall')wash(`translate3d(${p.x}px,-60px,-16px)`)
  if(stand){const w=290*k,h=560-262,b=add('plinth',`translate3d(${p.x}px,262px,${p.z}px) rotateY(${p.yaw}deg)`,0,0);b.innerHTML='<i></i><i></i><i></i><i></i>';b.style.setProperty('--w',w+'px');b.style.setProperty('--h',h+'px');b.firstChild.textContent=it.name}
  const l=document.createElement('p');l.className='tag';l.textContent=it.name;c.append(m,l);c.onclick=()=>{if(hall.moved)return;gatePass();if(!guest){pickPiece(it);hallGo(i)}else hall.at===i&&!text?pieceOpen(it):hallGo(i)};c.onkeydown=e=>{if(e.key==='Enter')c.onclick()};part.el=c;part.m=m
  if(/walk|ring|tunnel/.test(L))add('pool',`translate3d(${p.x}px,558px,${p.z+30}px) rotateX(90deg)`,720,520);else if(L==='salon'||L==='tower')add('beam',`translate3d(${p.x}px,${p.y-20}px,${L==='tower'?-55:-12}px)`,w*1.6*k+120,h*1.4*k+160)})
 flatPaint();flat.z=stay?oldZ*flat.min:L==='tower'?-290:L==='dome'||L==='spiral'?-160:0;const at=was?list.indexOf(was):-1;if(!hall.noGL)await fglBuild(list,run).catch(e=>{console.warn(e);fglOff()});if(run!==hall.run)return;hallGo(at,true);if(!stay)Object.assign(flat.cam,flat.goal);flat.seen=null;flatMove();hall.ready=true;$('hall').dataset.ready=run
}
function flatClear(){for(const v of $('scene').querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load()}$('scene').replaceChildren()}
// Colours and light need no rebuild; places and sizes do.
function flatPaint(){const d=flatNow(),h=$('flat'),pale=lumOf(d.color)>.6&&!/glass|water|stars|photo/.test(d.mat),mix=(k,to='#000')=>`color-mix(in srgb,${d.color} ${k}%,${to})`,oak=/plain|wood|silk|photo/.test(d.mat),v={'--w1':d.color,'--w2':mix(pale?80:40),'--fl':oak?(pale?'#d2b08a':'#94694a'):pale?'#cfcac0':'#8f887c','--end':pale?'#26231f':'#f4f0e8','--lamp':d.lamp,'--glow':d.glow,'--photo':d.photo?`url("${src(d.photo)}")`:'none'}
 for(const k in v)h.style.setProperty(k,v[k]);h.dataset.mat=d.mat;h.dataset.floor=oak?'oak':'slab';h.dataset.frame=d.frame;h.dataset.layout=d.layout;h.classList.toggle('pale',pale);h.classList.toggle('noLabel',!d.label)
 if(d.mat==='photo'&&d.photo)imgOf(src(d.photo)).then(i=>{if(!i)return;const w=flat.bay*4,r=i.width/i.height,wide=r>w/1240,pw=wide?1240*r:w,ph=wide?1240:w/r;for(const [k,v] of [['--pw',pw],['--ph',ph],['--px',(w-pw)/2],['--py',(1240-ph)/2],['--bay',flat.bay]])h.style.setProperty(k,v+'px')})}
// Where the visitor stands for a piece: as near as the screen allows, with room left for the words.
function flatStand(){const b=$('stage'),H=b.clientHeight||1,W=b.clientWidth||1;flat.P=950*Math.min(H*(H<520?.58:.7)/760,Math.max(W,H*.62)*.86/430);$('flat').style.perspective=flat.P+'px';return [W,H]}
function flatGo(i,byTour){if(!byTour)tourStop();i=Math.min(i,hall.list.length-1);const [W,H]=flatStand(),run=++flat.run,it=hall.list[i],q=it&&hallPart.get(it),wide=innerWidth>860,told=guest&&it&&it.type!=='text';hall.at=i;$('flat').classList.toggle('near',i>=0);$('museum').classList.toggle('near',i>=0);hall.list.forEach((o,k)=>{const x=hallPart.get(o);if(k!==i)x.m.pause?.();x.el.classList.toggle('on',k===i)})
 let there=Promise.resolve();if(i<0)flat.goal=flat.look(flat.z)
 else{const c=q.cam,D=flat.P*Math.max((c.h+56)/(H*(told&&!wide?.6:.7)),(c.w+34)/(W*(told&&wide?.52:.88)))*c.k,a=c.yaw*RADs,to={x:c.x+Math.sin(a)*D,y:c.y?c.y-30*c.k:30-30*c.k,z:c.z+Math.cos(a)*D,yaw:c.yaw};if(q.film&&byTour)q.m.currentTime=0
  $('caption').style.setProperty('--at',Math.min(74,(.385+(c.w/2+20)*c.k*flat.P/D/W+.018)*100).toFixed(1)+'%');const arrive=()=>{flat.z=c.at;flat.goal=to;flatTurn()}
  // On the tour: step back into the middle, walk on, then turn to the piece.
  if(byTour&&tour.on&&!calm&&alongWay(flatNow().layout)){flat.goal=flat.look(c.at);flatTurn();there=waitFor(1500).then(()=>{if(run===flat.run){arrive();return waitFor(1100)}})}else{arrive();if(q.film&&!calm&&!tour.on)q.m.play().catch(()=>{});there=waitFor(calm?0:tour.on?1600:700)}}
 $('flat').classList.toggle('beside',!!told&&wide);$('flat').classList.toggle('above',!!told&&!wide);flatTurn();caption(i<0?null:it);barDraw();return there}
const flatTurn=()=>{const c=flat.cam,t=flat.goal;t.yaw=c.yaw+(((t.yaw-c.yaw)%360)+540)%360-180}
// Only the stretch around the visitor is drawn. A long hall is more than a hundred large planes, and a browser that runs out of
// memory for them leaves out the nearest walls first.
function flatCull(){const c=flat.cam,a=c.yaw*RADs,fx=-Math.sin(a),fz=-Math.cos(a),far=/ring|dome|spiral/.test(flatNow().layout)?9000:6300,sx=$('flat').clientWidth/2/flat.P*1.1,sy=$('flat').clientHeight/2/flat.P*1.1;flat.seen=[c.x,c.y,c.z,c.yaw];for(const e of $('scene').children){const p=e.spot;if(!p)continue;const x=p[0]-c.x,y=p[1]-c.y,z=p[2]-c.z,d=x*fx+z*fz,off=Math.hypot(x,y,z)>far||d<-1500||Math.abs(z*fx-x*fz)>Math.max(0,d)*sx+1150||Math.abs(y)>Math.max(0,d)*sy+1150;if(off!==(e.style.display==='none'))e.style.display=off?'none':''}}
function flatMove(){const c=flat.cam,o=flat.seen;if(!o||Math.hypot(c.x-o[0],c.y-o[1],c.z-o[2])>160||Math.abs(c.yaw-o[3])>6)flatCull();$('scene').style.transform=`translateZ(${flat.P}px) rotateX(${flat.lookY*1.6}deg) rotateY(${-c.yaw-flat.lookX*3}deg) translate3d(${-c.x}px,${-c.y}px,${-c.z}px)`}
function flatWalk(dz){if(!flat.look)return;if(tour.on)tourStop();gatePass();if(hall.at>=0)hallGo(-1);flat.z+=dz;if(flatNow().layout!=='ring')flat.z=Math.max(flat.min,Math.min(0,flat.z));flat.goal=flat.look(flat.z);flatTurn()}
let flatLast=0;(function tick(now=0){requestAnimationFrame(tick);const dt=Math.min(50,now-flatLast);flatLast=now;if(!hall.on||!flat.on||!flat.goal||document.hidden||!$('back').hidden)return
 const K=hall.keys;if(K.size&&!$('form').open){const f=(K.has('w')||K.has('ArrowUp')||K.has('d')?1:0)-(K.has('s')||K.has('ArrowDown')||K.has('a')?1:0);if(f)flatWalk(-f*dt*.9)}
 const k=1-Math.exp(-dt/(calm?1:hall.slow?720:300));let d=0;for(const [n,t] of [['lookX','toX'],['lookY','toY']]){const v=flat[t]-flat[n];d+=Math.abs(v)*8;flat[n]+=v*(1-Math.exp(-dt/420))}for(const n of ['x','y','z','yaw']){const v=flat.goal[n]-flat.cam[n];d+=Math.abs(v);flat.cam[n]+=v*k}if(d>.02)flatMove()
 if(fgl.on||now-show3d.last<30||$('viewer').open)return;show3d.last=now;for(const it of hall.list){const q=hallPart.get(it);if(!q?.flat||!q.solid||Math.hypot(q.cam.x-flat.cam.x,q.cam.y-flat.cam.y,q.cam.z-flat.cam.z)>3200)continue;const r=show3dGet(it);if(!r.M||calm&&q.drawn)continue;show3dDraw(r.M,calm?.4:now*.00045);q.drawn=true;const c=q.m.getContext('2d');c.clearRect(0,0,594,840);c.drawImage(show3d.out,0,0,594,840)}})()
{const b=$('flat');let d=null
 b.addEventListener('wheel',e=>{e.preventDefault();flatWalk(-e.deltaY*1.5)},{passive:false})
 // The head turns a little with the mouse, so the room is never a flat picture.
 b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const r=b.getBoundingClientRect();flat.toX=(e.clientX-r.left)/r.width*2-1;flat.toY=(e.clientY-r.top)/r.height*2-1});b.addEventListener('pointerleave',()=>flat.toX=flat.toY=0)
 b.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY};hall.moved=false})
 addEventListener('pointermove',e=>{if(!d||!hall.on||!flat.on)return;const dy=e.clientY-d.y,dx=e.clientX-d.x,L=flatNow().layout;if(!hall.moved&&Math.hypot(dx,dy)<7)return;hall.moved=true;flatWalk(L==='tower'?dy*2.4:alongWay(L)?dy*-3.2-dx*1.6:dx*2.4);d={x:e.clientX,y:e.clientY}})
 const up=()=>{if(!d)return;d=null;setTimeout(()=>hall.moved=false,30)};addEventListener('pointerup',up);addEventListener('pointercancel',up)
 addEventListener('resize',()=>{if(hall.on&&flat.on&&hall.at<0&&flat.goal){flatStand();flatMove()}})}
// ---- one name for both kinds of hall
{const build=hallBuild,go3=hallGo,walk3=hallWalk,off=filmOff
 hallBuild=async(list,stay)=>{const f=isFlat();$('museum').dataset.form=f?'flat':'deep';if(f!==flat.on){flat.on=f;stay=false;hall.at=-1;hall.list=[];if(f)hall.move=null;else{flatClear();fglOff()}}if(f)return flatBuild(list,stay)
  try{return await build(list,stay)}catch(e){if(e.message!=='3D')throw e;hall.noGL=true;$('hint').textContent='拖曳或滾動，往前走';return hallBuild(list,false)}}
 hallGo=(i,byTour)=>flat.on?flatGo(i,byTour):go3(i,byTour)
 hallWalk=(f,side)=>flat.on?flatWalk(f):walk3(f,side)
 filmOff=q=>q?.flat?q.m.pause?.():off(q)}
// ---- choosing a form, and the panel for this kind of hall
const deepKinds=['古典','自然','當代','沉浸'],formKinds=['拖拉模組','2D 頁面','經典展廳','3D 建築'],formPic=(b,t)=>'forms/'+b+'-'+t+'.webp'
let formKind=''
function formNow(){const p=planNow();if(isPage()){const t=pages.find(t=>t.id===p.pageId);return {name:t?.name||pageLays.find(l=>l[0]===pageNow().layout)[1],pic:formPic('p',t?.id||(pageNow().layout==='blocks'?'mexpo':pageNow().layout))}}if(isFlat()){const t=flats.find(t=>t.id===p.flat);return {name:t?.name||layoutsOn.find(l=>l[0]===flatNow().layout)?.[1]||'展廳',pic:t&&formPic('f',t.id)}}const b=buildings.find(b=>b.id===p.from);return {name:b?.name||'我的設計',pic:b&&formPic('b',b.id)}}
// Three families of museum; each switch goes back to the last one used of that family.
const famNow=()=>isPage()?'page':isFlat()?'flat':'deep',famBtns=()=>'<div class="seg fams" role="group" aria-label="展示方式">'+[['page','2D 頁面'],['flat','經典展廳'],['deep','3D 建築']].map(([k,n])=>'<button type="button" data-fam="'+k+'" aria-selected="'+(k===famNow())+'" aria-pressed="'+(k===famNow())+'">'+n+'</button>').join('')+'</div>'
function famSet(k){if(k===famNow())return;planKeep();const p=planNow();if(k==='deep')delete p.mode;else{p.mode=k;k==='page'?(p.page||(p.pageId='scroll'),pageNow()):flatNow()}formAgain()}
const formBtn=()=>{const f=formNow();return famBtns()+'<button class="formBtn" data-forms>'+(f.pic?'<img alt="" src="'+f.pic+'">':planIso(planNow().rooms))+'<span><b>'+esc(f.name)+'</b>換一種博物館形式</span></button>'}
function formsOpen(use){
 const p=planNow(),m=state.museum,mine=m.plans||[],old=m.mine||[],card=(key,pic,name,sub,on)=>'<button type="button" '+key+' aria-pressed="'+on+'">'+pic+'<b>'+esc(name)+'</b><span>'+esc(sub)+'</span></button>',pic=u=>'<img alt="" loading="lazy" src="'+u+'">',fl=isFlat(),pn=isPage(),off=fl||pn,part=(n,t)=>'<h3 data-of="'+n+'">'+n+'<small>'+t+'</small></h3>'
 openForm('博物館形式','<div class="chips formTabs">'+['',...formKinds].concat(mine.length||old.length||off?['我的']:[]).map(k=>'<button type="button" data-k="'+k+'">'+(k||'全部')+'</button>').join('')+'</div><div class="chips deepTabs">'+deepKinds.map(k=>'<button type="button" data-k="'+k+'">'+k+'</button>').join('')+'</div><div class="forms">'
  +(off?'<div data-of="我的">'+card('data-deep',planIso(p.rooms),'我的平面圖','回到原本的建築',false)+'</div>':'')
  +mine.map((t,i)=>'<div data-of="我的">'+card('data-mine="'+i+'"',t.plan.mode==='page'?pic(formPic('p',t.plan.page.layout)):t.plan.mode==='flat'?miniOf(t.plan.show):planIso(t.plan.rooms),t.name,'我的模板',false)+'</div>').join('')+old.map((t,i)=>'<div data-of="我的">'+card('data-old="'+i+'"',miniOf(t.d),t.name,'我的模板',false)+'</div>').join('')
  +part('拖拉模組','選一套，再拖拉、增減、換展品')+pages.filter(t=>t.d.layout==='blocks'&&!t.flat).map(t=>'<div data-of="拖拉模組">'+card('data-p="'+t.id+'"',pic(formPic('p',t.id)),t.name,t.sub,pn&&p.pageId===t.id)+'</div>').join('')+part('2D 頁面','像網頁和圖錄一樣，不用走動')+pages.filter(t=>t.d.layout!=='blocks'||t.flat).map(t=>'<div data-of="2D 頁面">'+card('data-p="'+t.id+'"',pic(formPic('p',t.id)),t.name,t.sub,pn&&p.pageId===t.id)+'</div>').join('')+part('經典展廳','沿著牆面滑過一件件展品')+flats.map(t=>'<div data-of="經典展廳">'+card('data-f="'+t.id+'"',pic(formPic('f',t.id)),t.name,layoutsOn.find(l=>l[0]===t.d.layout)[1],fl&&p.flat===t.id)+'</div>').join('')+part('3D 建築','走進去，展間、牆面與動線都能改')+buildings.map(b=>'<div data-of="3D 建築 '+b.kind+'">'+card('data-b="'+b.id+'"',pic(formPic('b',b.id)),b.name,b.way,!off&&p.from===b.id)+'</div>').join('')+'</div>','關閉',async()=>{},'wide gallery')
 const f=$('form'),tabs=()=>{f.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===formKind)));const deep=deepKinds.includes(formKind);if(deep)f.querySelector('[data-k="3D 建築"]').setAttribute('aria-pressed','true');f.querySelector('.deepTabs').hidden=!deep&&formKind!=='3D 建築';f.querySelectorAll('[data-of]').forEach(e=>e.hidden=!!formKind&&!(e.dataset.of===formKind||e.dataset.of.split(' ').at(-1)===formKind||e.dataset.of.startsWith(formKind+' ')))};if(![...f.querySelectorAll('[data-k]')].some(b=>b.dataset.k===formKind))formKind='';tabs()
 f.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{formKind=b.dataset.k;tabs();f.scrollTop=0});const on=(s,fn)=>f.querySelectorAll(s).forEach(b=>b.onclick=()=>{f.close();fn(b.dataset)})
 on('[data-b]',d=>use(buildOf(d.b)));on('[data-mine]',d=>use(structuredClone(m.plans[+d.mine].plan)));on('[data-f]',d=>flatUse(flats.find(t=>t.id===d.f).d,d.f));on('[data-p]',d=>pageUse(pages.find(t=>t.id===d.p).d,d.p));on('[data-old]',d=>flatUse(old[+d.old].d,''));on('[data-deep]',()=>{planKeep();delete planNow().mode;formAgain()})}
function formAgain(){pickClear();if(planOpen)planShow(false);hall.fresh=true;save();museumDraw();undoShow()}
function flatSet(d,id){const p=planNow(),was=p.show||{};p.mode='flat';p.flat=id;p.show={...structuredClone(d),star:was.star||'',photo:d.photo||was.photo||''}}
function flatUse(d,id){planKeep();flatSet(d,id);formAgain()}
function flatPane(){const d=flatNow(),range=(k,n,a,b)=>'<label class="slide"><span>'+n+'</span><input type="range" data-fr="'+k+'" min="'+a+'" max="'+b+'" step=".05" value="'+d[k]+'"></label>',pick=(a,k)=>'<div class="chips">'+a.map(([v,n])=>'<button data-fc="'+k+'" data-w="'+v+'" aria-pressed="'+(d[k]===v)+'">'+n+'</button>').join('')+'</div>'
 if(picked)return '<div class="crumb"><button data-up aria-label="回到整座館">‹</button><b>'+esc(picked.name)+'</b></div><label class="check"><input type="checkbox" data-star'+(d.star===picked.id?' checked':'')+'><span><b>當主角，放大展示</b></span></label><div class="acts"><button class="ghost" data-edit>編輯內容</button></div>'
 return formBtn()+'<h4>動線</h4>'+pick(layoutsOn,'layout')+'<h4>牆面</h4>'+pick(wallsOn,'mat')+(d.mat==='photo'?'<button class="line" data-fphoto>'+(d.photo?'換一張牆面照片':'選一張牆面照片')+'</button>':'')
 +'<h4>顏色</h4><div class="colors">'+paints.map(c=>'<button data-fc="color" data-w="'+c+'" aria-pressed="'+(c===d.color)+'" aria-label="'+c+'" style="background:'+c+'"></button>').join('')+'<label title="自訂顏色"><input type="color" value="'+d.color+'" aria-label="自訂顏色"></label></div><h4>畫框</h4>'+pick(framesOn,'frame')+'<h4>燈光</h4>'+pick(lampsOn,'lamp')
 +'<div class="card tight">'+range('glow','亮度',0,1.2)+range('size','大小',.7,1.3)+range('gap','間距',.8,1.6)+'</div><label class="check"><input type="checkbox" data-flabel'+(d.label?' checked':'')+'><span><b>顯示標本名稱</b></span></label><div class="acts"><button class="line" data-keep>存成我的模板</button></div>'}
function flatBind(p){const q=s=>p.querySelector(s),all=(s,f)=>p.querySelectorAll(s).forEach(f),set=(k,v)=>{planKeep();flatNow()[k]=v;planNow().flat='';planAgain()}
 q('[data-up]')?.addEventListener('click',()=>{pickClear();paneDraw()});q('[data-star]')?.addEventListener('change',e=>set('star',e.target.checked?picked.id:''));q('[data-edit]')?.addEventListener('click',()=>picked.type==='text'?editWall(picked):picked.type==='era'?editEra(picked):editItem(picked))
 const photo=()=>pickFiles(async f=>{const x=await takeFile(f[0]);if(x?.still){planKeep();Object.assign(flatNow(),{photo:x.still,mat:'photo'});planNow().flat='';planAgain()}});q('[data-fphoto]')?.addEventListener('click',photo)
 all('[data-fc]',b=>b.onclick=()=>b.dataset.fc==='mat'&&b.dataset.w==='photo'&&!flatNow().photo?photo():set(b.dataset.fc,b.dataset.w));const c=q('[type=color]');if(c)c.onchange=()=>set('color',c.value);q('[data-flabel]')?.addEventListener('change',e=>set('label',e.target.checked))
 let wait=0;all('[data-fr]',r=>{r.onpointerdown=r.onfocus=planKeep;r.oninput=()=>{flatNow()[r.dataset.fr]=+r.value;planNow().flat='';if(r.dataset.fr==='glow'){flatPaint();save()}else{clearTimeout(wait);wait=setTimeout(()=>{save();hallBuild(hall.list,true)},120)}}})}
