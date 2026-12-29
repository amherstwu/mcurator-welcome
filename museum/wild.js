// The WildTrace models in this museum: loading, moving, the picker, whole exhibitions, and plants and rocks for the rooms.
'use strict'
const wildBy='用 Tripo 製作的展示模型，不是真實標本'
let wildWait=null
const wildLib=()=>wildWait||=Promise.all([import('./lib/three.module.min.js'),import('./lib/three-gltf.js'),import('./lib/three-skeleton.js')]).then(([T,G,S])=>({T,loader:new G.GLTFLoader(),copy:S.clone})).catch(e=>{wildWait=null;throw e})
const wildFiles=new Map(),wildFile=id=>{if(!wildFiles.has(id))wildFiles.set(id,wildLib().then(L=>L.loader.loadAsync('wild/'+id+'.glb')).catch(e=>{wildFiles.delete(id);throw e}));return wildFiles.get(id)}
// One copy of a model with its middle at 0. Animals carry a clock of their own: they walk a while and rest a while; what swims keeps swimming.
async function wildMake(id){
 const {T,copy}=await wildLib(),g=await wildFile(id),o=copy(g.scene),hold=new T.Group(),swim=wildOf(id)?.mount==='hang';hold.add(o);let mixer=null,acts={},now='',next=0
 if(g.animations.length){mixer=new T.AnimationMixer(o);for(const a of g.animations)acts[a.name]=mixer.clipAction(a);now=swim||!acts.idle?'walk':'idle';acts[now].play();acts[now].time=Math.random();mixer.update(.01);next=2+Math.random()*4}
 o.traverse(m=>{if(m.isMesh)m.frustumCulled=!m.isSkinnedMesh});o.updateMatrixWorld(true);const b=g.box||=new T.Box3().setFromObject(o,true),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());o.position.sub(c)
 const M={wild:id,T,o:hold,mixer,h:z.y||1,w:z.x||1,d:z.z||1,act(n){if(!acts[n]||n===now)return;acts[n].reset().play();acts[now].crossFadeTo(acts[n],.5,false);now=n},get now(){return now},hold:false,
  tick(dt){if(!mixer)return;mixer.update(dt);if(M.hold||swim||!acts.idle||!acts.walk)return;next-=dt;if(next<0){M.act(now==='walk'?'idle':'walk');next=now==='walk'?5:6}}}
 return M}
// ---- pictures of a model outside the 3D building: one hidden drawing surface for all of them
const wildEye={r:null,w:0,h:0,last:new WeakMap()}
function wildShot(T,M,w,h,yaw,pitch=.16,zoom=1){
 const E=wildEye;if(!E.r){E.r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});E.r.setPixelRatio(1);E.s=new T.Scene();E.s.add(new T.HemisphereLight('#fff8ee','#5d5346',2.1));const a=new T.DirectionalLight('#fff4e2',2.7),b=new T.DirectionalLight('#cfe2ff',.9);a.position.set(3,5,4);b.position.set(-4,2,-3);E.s.add(a,b);E.c=new T.PerspectiveCamera(26,1,.01,500);E.r.domElement.addEventListener('webglcontextlost',e=>e.preventDefault())}
 if(E.w!==w||E.h!==h){E.r.setSize(w,h,false);E.w=w;E.h=h;E.c.aspect=w/h;E.c.updateProjectionMatrix()}
 const t=performance.now(),dt=Math.min(.1,(t-(E.last.get(M)||t))/1000);E.last.set(M,t);M.tick(dt);const v=13*Math.PI/180,hf=Math.atan(Math.tan(v)*w/h),wide=Math.hypot(M.w,M.d)/2*(M.mixer?.92:1),D=Math.max((M.h/2+wide*Math.sin(Math.abs(pitch)))/Math.tan(v),wide/Math.tan(hf))*1.06+wide*.55
 M.o.rotation.y=yaw;E.s.add(M.o);E.c.position.set(0,Math.sin(pitch)*D/zoom,Math.cos(pitch)*D/zoom);E.c.lookAt(0,0,0);E.c.near=D/zoom*.05;E.c.far=D*4;E.c.updateProjectionMatrix();E.r.render(E.s,E.c);E.s.remove(M.o);return E.r.domElement}
// Animals turn a little to and fro, still pieces go round.
// Slabs and shells show the side with the fossil.
const wildTurn={trilobite:-1.2,footprint:-1.25,fernrock:-1.25,ammonite2:-1.2,dickin:.18,charnia:.18,grapto:.15,halys:.15,stroma:.35,bif:.35,crinoid:5.13,trilo:5.13,meiolania:5.13,platybelo:5.13,placodus:5.13,orthoalive:5.13,uinta:-.4,megacerops:.3,basilo:.3,atopo:3.9}
const wildSide=M=>wildTurn[M.wild]??(M.w>=M.d?.42:1.15),wildYaw=(M,t)=>M.mixer?wildSide(M)+Math.sin(t*.55)*.42:t
// A square picture of any solid piece; false until its model is there.
function solidPaint(cv,it,t){const r=show3dGet(it);if(!r.M)return false;show3d.square=true;show3dDraw(r.M,t);show3d.square=false;const c=cv.getContext('2d'),o=show3d.out;c.clearRect(0,0,cv.width,cv.height);r.M.wild?c.drawImage(o,0,0,cv.width,cv.height):c.drawImage(o,0,123,594,594,0,0,cv.width,cv.height);return true}
// ---- in the hand: turn it, come nearer, let it walk
async function wildOpen(it,host){
 const box=document.createElement('div');box.className='model wild';box.innerHTML='<canvas></canvas><p class="mName">'+(isBone(it)?boneBy:wildBy)+'</p><div class="tools"></div>';host.append(box);for(const e of ['pointerdown','pointermove','pointerup','keydown'])box.addEventListener(e,x=>x.stopPropagation())
 const cv=box.querySelector('canvas');let M,T;try{T=(await wildLib()).T;M=await wildMake(it.model.wild)}catch{box.querySelector('.mName').textContent='模型讀取失敗';return}
 let yaw=wildSide(M),pitch=.14,zoom=1,g=null,free=true;M.hold=true
 if(M.mixer){const swim=wildOf(it.model.wild)?.mount==='hang',t=box.querySelector('.tools');t.innerHTML=(swim?[['walk','游動']]:[['walk','走動'],['idle','休息']]).map(([k,n])=>'<button data-k="'+k+'">'+n+'</button>').join('');const mark=()=>t.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===M.now)));if(!swim)M.act('walk');mark();t.querySelectorAll('button').forEach(b=>b.onclick=()=>{M.act(b.dataset.k);mark()})}
 const pts=new Map(),gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);free=false;g={x:e.offsetX,y:e.offsetY,yaw,pitch,zoom,gap:pts.size>1?gap():0}}
 cv.onpointermove=e=>{if(!g)return;pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size>1)zoom=Math.min(4,Math.max(.7,g.zoom*gap()/g.gap));else{yaw=g.yaw+(e.offsetX-g.x)*.009;pitch=Math.max(-.6,Math.min(1.3,g.pitch+(e.offsetY-g.y)*.007))}};cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);g=null}
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.min(4,Math.max(.7,zoom*Math.exp(-e.deltaY*.0012)))},{passive:false});cv.tabIndex=0;cv.setAttribute('role','application');cv.setAttribute('aria-label',it.name+'，方向鍵轉動，加減鍵縮放');cv.onkeydown=e=>{const k={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){yaw+=k[0];pitch=Math.max(-.6,Math.min(1.3,pitch+k[1]))}else if(e.key==='+'||e.key==='=')zoom=Math.min(4,zoom*1.2);else if(e.key==='-')zoom=Math.max(.7,zoom/1.2);else return;free=false;e.preventDefault()}
 ;(function draw(){if(!box.isConnected)return;requestAnimationFrame(draw);if(document.hidden)return;const r=Math.min(devicePixelRatio||1,1.6),w=Math.round(box.clientWidth*r),h=Math.round(box.clientHeight*r);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}if(free&&!M.mixer&&!calm)yaw+=.006;const c=cv.getContext('2d');c.clearRect(0,0,w,h);c.drawImage(wildShot(T,M,w,h,yaw,pitch,zoom),0,0)})();box.dataset.ready=1}
// ---- pieces
const isWild=it=>!!it?.model?.wild
// What stands under the name: the scientific name, or an honest word when there is none.
const isBone=it=>wildOf(it.model?.wild)?.of==='bone',boneBy='3D 列印用的展示模型，不是真實標本，也不是標本掃描'
const sciOf=it=>isWild(it)?(it.sci?it.sci+'，':'')+'展示模型':it.credit?(it.sci?it.sci+'，':'')+it.credit.by.slice(0,60)+'，'+it.credit.lic:it.sci||it.place||'物種待確認'
// Longest side against height, measured when the pictures were made.
const wildRatio=it=>{const s=wildSize[it.model.wild];return s?Math.max(.45,Math.max(s[0],s[2])/s[1]):1}
const wildGroups=[['set','現成展覽'],['bone','頭骨與骨架'],['fossil','化石'],['alive','會動的古生物'],['taiwan','臺灣動物']]
let wildTab='set'
const wildPic=(id,n)=>'<img alt="" loading="lazy" src="wild/'+id+'.webp"><b>'+esc(n)+'</b>'
function wildPick(){
 openForm('WildTrace 模型庫','<p class="small">全部是展示模型，用來呈現外形，不是真實標本，也不能量測。</p><div class="chips formTabs">'+wildGroups.map(([k,n])=>'<button type="button" data-k="'+k+'">'+n+'</button>').join('')+'</div><div data-of="set" class="wSets">'+wildSets.map(s=>'<button type="button" data-set="'+s.id+'"><span class="wTrio">'+s.pics.map(p=>'<img alt="" loading="lazy" src="wild/'+p+'.webp">').join('')+'</span><b>'+s.name+'</b><span>'+s.text+'</span></button>').join('')+'</div>'
  +wildGroups.slice(1).map(([g])=>'<div data-of="'+g+'" class="choose wChoose">'+wildList.filter(w=>w.of===g&&!w.weak).map(w=>'<label><input type="checkbox" name="w" value="'+w.id+'">'+wildPic(w.id,w.name)+'<small>'+esc(w.age)+'</small></label>').join('')+'</div>').join(''),'放進展廳',d=>{const ids=[].concat(d.w||[]);if(ids.length)wildAdd(ids)},'wide wildForm')
 const f=$('form'),tabs=()=>{f.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===wildTab)));f.querySelectorAll('[data-of]').forEach(e=>e.hidden=e.dataset.of!==wildTab);f.querySelector('.acts').hidden=wildTab==='set'},n=()=>f.querySelector('.main').textContent='放進展廳'+(f.querySelectorAll(':checked').length?'（'+f.querySelectorAll(':checked').length+'）':'');tabs()
 f.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{wildTab=b.dataset.k;tabs()});f.querySelectorAll('[type=checkbox]').forEach(c=>c.onchange=n);f.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>wildSetOpen(wildSets.find(s=>s.id===b.dataset.set)))}
function wildAdd(ids,set){const a=allPieces(),add=ids.map(id=>wildItem(id,set));state.items.push(...add);keepOrder([...a,...add]);save();museumDraw();say('已加入 '+add.length+' 件模型');return add}
function wildSetOpen(s){const [kind,id]=s.form.split(':'),fit=kind==='deep'?buildings.find(b=>b.id===id):(kind==='flat'?flats:pages).find(p=>p.id===id);openForm(s.name,'<p>'+s.text+'</p><div class="wRow">'+s.has.map(i=>'<img alt="'+esc(wildOf(i).name)+'" title="'+esc(wildOf(i).name)+'" src="wild/'+i+'.webp">').join('')+'</div><label class="check"><input type="checkbox" name="only" checked><span><b>單獨展出</b>其他展品先收起來，隨時可以拿出來</span></label><label class="check"><input type="checkbox" name="form" checked><span><b>換成「'+fit.name+'」</b>'+(kind==='deep'?'可以走進去的 3D 建築':kind==='flat'?'一路走過去的經典展廳':'平面的展示方式')+'</span></label>','整組加入',d=>{
  if(d.only){for(const i of allPieces())if(i.hang!==false){i.hang=false;i.away=true}state.museum.was||={title:state.museum.title,intro:state.museum.intro};Object.assign(state.museum,{title:s.name,intro:s.intro})}
  if(d.form){planKeep();if(kind==='deep'){const p=planNow();state.museum.plan={...planLast(p),...buildOf(id)};dressPlan(state.museum.plan)}else if(kind==='flat')flatSet(flats.find(p=>p.id===id).d,id);else pageSet(pages.find(p=>p.id===id).d,id)}hall.fresh=true;pickClear();wildAdd(s.has,s.id);undoShow()},'wide')}
// Pieces that made room for an exhibition come back, and so do the old title and words.
function wildBack(){const m=state.museum;for(const i of allPieces())if(i.away){delete i.away;i.hang=true}if(m.was){Object.assign(m,m.was);delete m.was}save();hall.fresh=true;museumDraw()}
function wildSetDrop(id){state.items=state.items.filter(i=>i.set!==id);pickClear();if(allPieces().some(i=>i.away)&&!state.items.some(i=>i.set))wildBack();else{save();museumDraw()}}
// ---- plants and rocks in the 3D rooms
const wildProp=k=>wildProps.find(p=>p.id===k)
function propPick(){openForm('放一件擺設','<div class="choose wChoose">'+wildProps.map(p=>'<label><input type="radio" name="k" required value="'+p.id+'">'+wildPic(p.id,p.name)+'</label>').join('')+'</div>','放進展間',d=>propAdd('wild',d.k),'wide wildForm')}
// Corners that no door is near get something that belongs to the room.
function dressRoom(p,r,group){const has={plant:r.h>5?['treefern','bamboo','banyan','nestfern','fern','silvergrass']:['fern','nestfern','silvergrass','bamboo'],rock:['basalt','limestone','bedrock','mossrock','log'],sea:['coral','seafan','reefrock','seagrass']}[group],doors=doorsOf(p);let n=[...r.id].reduce((s,c)=>s+c.charCodeAt(0),0)
 for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const x=a*(r.w/2-.95),z=b*(r.d/2-.95),X=r.x+r.w/2+x,Z=r.z+r.d/2+z;if(doors.some(d=>Math.hypot(d.x-X,d.z-Z)<2)||r.w<5||r.d<5)continue;const k=has[n++%has.length];p.props.push({id:'d'+r.id+a+b,type:'wild',k,room:r.id,x,z,yaw:n*1.3,w:1,h:Math.min(wildProp(k).h,r.h-.5),auto:true})}}
const dressOf=(r,p)=>r.mat==='glass'?'plant':r.mat==='water'?'sea':r.mat==='strata'?'rock':/^(dino|rain|natural|botanic)$/.test(p.from)?'plant':''
function dressPlan(p,all){p.props=p.props.filter(q=>!q.auto);for(const r of p.rooms){const g=dressOf(r,p)||(all?'plant':'');if(g)dressRoom(p,r,g)}}
function wildPropBuild(q,g,r){const run=hall.run;wildMake(q.k).then(M=>{if(run!==hall.run)return;const h=Math.min(q.h,r.h-.1),k=h/M.h;M.o.scale.setScalar(k);M.o.position.y=h/2-.02;g.add(M.o);g.traverse(o=>o.userData.prop=q)}).catch(()=>{})}
