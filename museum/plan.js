// A member's building: rooms on a floor plan (metres), doors where rooms touch, and where each piece hangs or stands.
// Measures follow museum practice: centre of a picture about 1.5 m, case tops 0.8 m, aisles 1.2 m or more.
'use strict'
const INSET=.14,doorHigh=2.9,midLine=1.52
const lumOf=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255}
const T=(id,name,layout,mat,color,frame,lamp,glow)=>({id,name,d:{layout,mat,color,frame,lamp,glow}})
// Finishes for one room or the whole building.
const templates=[
 T('night','夜間典藏','walk','plain','#3b3e43','glow','#ffe2ae',.8),T('white','白盒子','walk','plain','#ebe8e1','none','#fff8ea',.8),T('sea','深海','float','water','#0d3a4c','none','#cfe9ff',.8),
 T('strata','紅土地層','walk','strata','#b57f5c','steel','#ffe2ae',.8),T('rotunda','石造廳','ring','stone','#b0a58f','gold','#ffe2ae',.8),T('salon','收藏家書房','salon','wood','#6f4a30','wood','#ffe2ae',.8),
 T('palace','古典畫廊','salon','silk','#6e2a30','gold','#ffe2ae',.8),T('lab','研究室','wall','tile','#e3e7e6','steel','#fff8ea',.8),T('green','玻璃溫室','wall','glass','#d3dccf','wood','#fff8ea',.8),T('space','星空','float','stars','#14162a','glow','#cfe9ff',.8)]
const finish=id=>{const d=templates.find(t=>t.id===id).d,pale=lumOf(d.color)>.6;return {mat:d.mat,color:d.color,frame:d.frame,lamp:d.lamp,glow:d.glow,floor:d.mat==='silk'||d.mat==='velvet'?'herring':/plain|wood/.test(d.mat)?(pale?'oakPale':'oak'):/water|stars/.test(d.mat)?'dark':pale?'slabPale':'slab',top:{plain:pale?'sky':'track',silk:'coffer',linen:'track',velvet:'coffer',stone:'sky',wood:'coffer',strata:'track',tile:'sky',glass:'glass',water:'open',stars:'open'}[d.mat]}}
const R=(id,name,x,z,w,d,h,f,more={})=>({id,name,x,z,w,d,h,photo:'',...finish(f),...more})
// Buildings after real museum types: rooms in a line (enfilade), wings around a hall, or a loop.
const buildings=[
 // The official collection: one walk through time, a room for each age.
 {id:'ages',kind:'自然',name:'地質年代館',way:'順著時間走一圈',shut:['a|f','c|f','c|e'],rooms:()=>[R('a','二疊紀',0,0,10,9,4.6,'night',{mat:'linen',color:'#6a5d50'}),R('b','三疊紀與侏羅紀',0,-9,10,9,4.6,'palace',{mat:'linen',color:'#4c6257',top:'track',frame:'wood'}),R('c','白堊紀',10,-13,15,13,6,'palace',{mat:'linen',color:'#74463a',frame:'wood'}),R('d','新生代的陸地',25,-9,8,9,4.4,'salon',{color:'#6b4a33'}),R('e','巨齒鯊之海',18,0,15,12,6,'sea'),R('f','等待研究',10,0,8,9,4.2,'white',{color:'#dcd6ca',floor:'oakPale'})]},
 {id:'night',kind:'當代',name:'夜間典藏館',way:'環形動線',rooms:()=>[R('a','序廳',0,0,9,7,4,'night'),R('b','主展間',-2,-11,13,11,5,'night',{color:'#2f343b'}),R('c','側廳',9,0,8,7,4,'night',{color:'#45353f'})]},
 {id:'white',kind:'當代',name:'當代白盒子',way:'環形動線',rooms:()=>[R('a','序廳',0,0,10,7,4.2,'white'),R('b','主展間',0,-12,14,12,5,'white',{floor:'slabPale'}),R('c','小展間',10,0,8,7,4.2,'white',{color:'#d8d3c8'})]},
 {id:'classic',kind:'古典',name:'古典畫廊',way:'串聯展間',rooms:()=>[R('a','第一室',0,0,9,8,5,'palace',{color:'#3c4a3f'}),R('b','第二室',-1.5,-10,12,10,6,'palace'),R('c','第三室',0,-18,9,8,5,'palace',{color:'#2f4258'})]},
 {id:'natural',kind:'自然',name:'自然史大廳',way:'大廳放射',rooms:()=>[R('a','中央大廳',0,0,15,13,8,'rotunda'),R('b','東翼',15,1.5,9,10,4.2,'night',{color:'#3c4a3f'}),R('c','西翼',-9,1.5,9,10,4.2,'night',{color:'#5a3a30'})]},
 {id:'treasury',kind:'古典',name:'珍寶室',way:'由窄到寬',rooms:()=>[R('a','前室',0,0,5,5,3.2,'night',{color:'#1d1f24'}),R('b','珍寶室',-3.5,-11,12,11,3.8,'night',{color:'#17191d',glow:1})]},
 {id:'time',kind:'沉浸',name:'時光長廊',way:'一直線',rooms:()=>[R('a','時光長廊',0,0,6,26,4,'night',{color:'#24272d'}),R('b','標本廳',-3,-10,12,10,5,'night',{color:'#3b3430'})]},
 {id:'atrium',kind:'古典',name:'石造中庭',way:'大廳放射',rooms:()=>[R('a','中庭',0,0,11,11,7,'rotunda'),R('b','北室',1.5,-8,8,8,4.4,'palace',{color:'#6e2a30'}),R('c','東室',11,1.5,8,8,4.4,'palace',{color:'#3c4a3f'}),R('d','西室',-8,1.5,8,8,4.4,'palace',{color:'#2f4258'})]},
 {id:'study',kind:'古典',name:'收藏家宅邸',way:'串聯展間',rooms:()=>[R('a','門廳',0,0,6,6,3.8,'salon'),R('b','書房',6,-2,9,8,4,'salon',{color:'#5a3b26'}),R('c','珍藏室',6,-9,9,7,4,'palace',{color:'#3c4a3f',frame:'wood'})]},
 {id:'glass',kind:'自然',name:'玻璃溫室',way:'自由動線',rooms:()=>[R('a','溫室',0,0,16,9,6,'green'),R('b','種子室',16,1,7,7,3.8,'salon')]},
 {id:'sea',kind:'沉浸',name:'沉浸展間',way:'由暗到亮',rooms:()=>[R('a','前室',0,0,6,5,3.4,'night',{color:'#132530'}),R('b','深海',-3.5,-13,13,13,6,'sea'),R('c','星空',9.5,-12,11,11,6,'space')]},
 {id:'strata',kind:'自然',name:'地層展館',way:'環形動線',rooms:()=>[R('a','入口',0,0,8,7,4,'strata'),R('b','岩層',-2,-10,12,10,5.5,'strata',{color:'#a06a4a'}),R('c','標本室',8,0,8,7,4,'night',{color:'#4a3a33'})]},
 {id:'lab',kind:'當代',name:'開放典藏庫',way:'自由動線',rooms:()=>[R('a','典藏庫',0,0,15,10,4.2,'lab'),R('b','研究桌',15,1.5,8,7,3.8,'lab',{color:'#cfd6d6'})]},
 {id:'dino',kind:'自然',name:'恐龍大廳',way:'大廳放射',rooms:()=>[R('a','恐龍大廳',0,0,22,13,9,'rotunda',{color:'#b8ae98'}),R('b','幼體室',0,-8,11,8,4.2,'night',{color:'#5a3a30'}),R('c','足跡室',11,-8,11,8,4.2,'night',{color:'#3c4a3f'})]},
 {id:'cloister',kind:'古典',name:'迴廊庭院',way:'環形動線',rooms:()=>[R('a','南廊',-4,10,18,4.5,4.2,'rotunda'),R('b','西廊',-4,0,4,10,4.2,'rotunda'),R('c','北廊',-4,-4.5,18,4.5,4.2,'rotunda'),R('d','東廊',10,0,4,10,4.2,'rotunda'),R('e','中庭',0,0,10,10,6.5,'green')]},
 {id:'palace',kind:'古典',name:'宮殿長軸',way:'串聯展間',rooms:()=>[R('a','迎賓廳',0,0,9,7,5,'palace'),R('b','綠廳',-1,-9,11,9,6,'palace',{color:'#3c4a3f'}),R('c','藍廳',0,-16,9,7,5,'palace',{color:'#2f4258'}),R('d','金廳',-1,-25,11,9,6,'palace',{color:'#80602f'}),R('e','終室',0,-32,9,7,5,'palace',{color:'#45353f'})]},
 {id:'chapel',kind:'古典',name:'聖堂展館',way:'中殿與側廊',rooms:()=>[R('a','中殿',0,0,8,22,9,'rotunda',{color:'#c2b79f'}),R('b','左側廊',-5.5,2,5.5,18,4.4,'rotunda',{color:'#9a917f'}),R('c','右側廊',8,2,5.5,18,4.4,'rotunda',{color:'#9a917f'})]},
 {id:'house',kind:'古典',name:'木造町屋',way:'串聯展間',rooms:()=>[R('a','土間',0,0,6,7,3.4,'salon',{color:'#a9835a',floor:'slabPale'}),R('b','座敷',6,0,10,7,3.4,'salon',{color:'#b8946a',floor:'oakPale'}),R('c','庭院',6,-8,10,8,4.4,'green')]},
 {id:'victorian',kind:'古典',name:'維多利亞標本館',way:'大廳放射',rooms:()=>[R('a','標本大廳',0,0,14,11,6.5,'salon',{color:'#54331f'}),R('b','蝴蝶室',14,1.5,7,8,4.2,'palace',{color:'#3c4a3f',frame:'wood'}),R('c','骨骼室',-7,1.5,7,8,4.2,'palace',{color:'#6e2a30',frame:'wood'})]},
 {id:'cave',kind:'自然',name:'洞穴珍藏',way:'由窄到寬',rooms:()=>[R('a','洞口',0,0,5,7,3.2,'strata',{color:'#7d5842',floor:'dark',top:'open'}),R('b','大洞廳',-3,-10,12,10,5,'strata',{color:'#6d4c3a',floor:'dark',top:'open'}),R('c','晶洞',9,-9,7,7,3.4,'strata',{color:'#574a63',floor:'dark',top:'open'})]},
 {id:'ocean',kind:'自然',name:'海洋館',way:'由淺到深',rooms:()=>[R('a','潮間帶',0,0,9,7,4.2,'lab'),R('b','大洋',-2,-12,14,12,6.5,'sea'),R('c','深海',12,-11,9,9,4.4,'sea',{glow:.45})]},
 {id:'botanic',kind:'自然',name:'植物園',way:'一直線',rooms:()=>[R('a','迎賓溫室',0,0,8,8,5,'green'),R('b','大溫室',8,-2,15,12,8,'green'),R('c','標本室',23,0,8,8,4,'salon',{color:'#7a5a3c'})]},
 {id:'gem',kind:'自然',name:'礦物寶庫',way:'環形動線',rooms:()=>[R('a','入口',0,0,7,6,3.6,'night',{color:'#44395a',floor:'dark'}),R('b','晶體廳',-2,-10,12,10,4.4,'night',{color:'#352c4a',glow:1.1,floor:'dark'}),R('c','隕石室',10,-8,8,8,3.8,'night',{color:'#263a36',glow:1.1,floor:'dark'})]},
 {id:'mosaic',kind:'當代',name:'方格展館',way:'自由動線',rooms:()=>[R('a','一',0,0,7,7,4,'white'),R('b','二',7,0,7,7,4,'white',{color:'#d8d3c8'}),R('c','三',7,-7,7,7,4,'white'),R('d','四',0,-7,7,7,4,'white',{color:'#d8d3c8'})]},
 {id:'factory',kind:'當代',name:'工業廠房',way:'自由動線',rooms:()=>[R('a','廠房',0,0,20,12,7,'lab',{color:'#8f8a83',floor:'slab',top:'track',lamp:'#ffe2ae'}),R('b','控制室',20,2,8,8,4,'night',{color:'#4b3a2e',floor:'slab'})]},
 {id:'contrast',kind:'當代',name:'黑白展館',way:'環形動線',rooms:()=>[R('a','白',0,0,9,8,4.4,'white'),R('b','黑',9,0,9,8,4.4,'night',{color:'#1b1d21',floor:'dark'}),R('c','白之後',9,-9,9,9,4.4,'white'),R('d','黑之前',0,-9,9,9,4.4,'night',{color:'#1b1d21',floor:'dark'})]},
 {id:'media',kind:'當代',name:'影像藝術館',way:'由窄到寬',rooms:()=>[R('a','前廳',0,0,7,6,3.6,'night',{color:'#383b42',floor:'dark'}),R('b','黑盒子',-3,-13,13,13,6.5,'night',{color:'#26282d',floor:'dark',glow:.9}),R('c','迴響室',10,-10,8,8,4,'night',{color:'#4a3440',floor:'dark'})]},
 {id:'planet',kind:'沉浸',name:'天文館',way:'由暗到亮',rooms:()=>[R('a','發射廳',0,0,7,6,3.8,'night',{color:'#23284a',floor:'dark'}),R('b','星空廳',-4,-14,15,14,7,'space'),R('c','隕石室',11,-10,8,8,4,'night',{color:'#2b2f35',floor:'dark'})]},
 {id:'polar',kind:'沉浸',name:'極地冰原',way:'由窄到寬',rooms:()=>[R('a','冰道',0,0,5,8,3.8,'white',{color:'#bfd3de',floor:'slabPale',lamp:'#cfe9ff'}),R('b','冰原',-4,-12,14,12,6.5,'white',{color:'#d5e4ec',floor:'slabPale',top:'glass',lamp:'#cfe9ff'}),R('c','冰洞',10,-10,7,7,3.8,'white',{color:'#8fb3c6',floor:'slabPale',lamp:'#cfe9ff'})]},
 {id:'rain',kind:'沉浸',name:'雨林秘境',way:'由暗到亮',rooms:()=>[R('a','林道',0,0,5,8,3.4,'night',{color:'#26352a',floor:'dark'}),R('b','雨林',-5,-13,15,13,7.5,'green',{glow:.7,floor:'slab'}),R('c','標本小屋',10,-10,8,8,3.8,'salon')]}]
const buildOf=id=>{const b=buildings.find(b=>b.id===id)||buildings[0];return {v:1,from:b.id,rooms:b.rooms(),props:[],put:{},shut:[...(b.shut||[])],label:true,...(b.id==='ages'?{zones:{...officialZones}}:{})}}
const planNow=()=>state.museum.plan||(state.museum.plan=planFirst())
function planFirst(){const m=state.museum,to={night:'night',white:'white',sea:'sea',strata:'strata',rotunda:'atrium',salon:'study',palace:'classic',lab:'lab',green:'glass',space:'sea',ages:'ages'},p=buildOf(to[m.look]||'night'),d=m.design
 // A hall designed before there were floor plans keeps its own colours.
 if(d&&!m.look)for(const r of p.rooms)Object.assign(r,{mat:d.mat,color:d.color,frame:d.frame,lamp:d.lamp,glow:d.glow,photo:d.photo||''})
 if(p.from==='ages')dressPlan(p)
 return p}
const roomOf=id=>planNow().rooms.find(r=>r.id===id)
const roomAt=(x,z,pad=0)=>planNow().rooms.find(r=>x>=r.x-pad&&x<=r.x+r.w+pad&&z>=r.z-pad&&z<=r.z+r.d+pad)
const crosses=(a,b)=>a.x<b.x+b.w-.01&&b.x<a.x+a.w-.01&&a.z<b.z+b.d-.01&&b.z<a.z+a.d-.01
function doorsOf(p=planNow()){const out=[],R=p.rooms;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i],b=R[j];let line=null
  const ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oz=Math.min(a.z+a.d,b.z+b.d)-Math.max(a.z,b.z)
  if(oz>1.7&&(Math.abs(a.x+a.w-b.x)<.02||Math.abs(b.x+b.w-a.x)<.02)){const x=Math.abs(a.x+a.w-b.x)<.02?b.x:a.x;line={x,z:Math.max(a.z,b.z)+oz/2,dir:'x',room:oz}}
  if(ox>1.7&&(Math.abs(a.z+a.d-b.z)<.02||Math.abs(b.z+b.d-a.z)<.02)){const z=Math.abs(a.z+a.d-b.z)<.02?b.z:a.z;line={x:Math.max(a.x,b.x)+ox/2,z,dir:'z',room:ox}}
  if(line){const key=[a.id,b.id].sort().join('|');out.push({...line,a,b,key,w:Math.min(2.6,line.room-.7),h:Math.min(doorHigh,Math.min(a.h,b.h)-.5),shut:p.shut.includes(key)})}}return out}
// Every surface a picture can hang on, left to right as a visitor sees it.
const sideYaw={n:0,e:-Math.PI/2,s:Math.PI,w:Math.PI/2}
function wallsOf(p=planNow()){const doors=doorsOf(p),out=[];for(const r of p.rooms)for(const s of 'wnes'){const yaw=sideYaw[s],flat=s==='n'||s==='s',len=(flat?r.w:r.d)-INSET*2,x=s==='e'?r.x+r.w-INSET:s==='w'?r.x+INSET:r.x+r.w/2,z=s==='n'?r.z+INSET:s==='s'?r.z+r.d-INSET:r.z+r.d/2,dx=Math.cos(yaw),dz=-Math.sin(yaw)
  const holes=doors.filter(q=>!q.shut&&(q.a===r||q.b===r)&&(flat?q.dir==='z'&&Math.abs(q.z-(s==='n'?r.z:r.z+r.d))<.02:q.dir==='x'&&Math.abs(q.x-(s==='w'?r.x:r.x+r.w))<.02)).map(q=>({u:(q.x-x)*dx+(q.z-z)*dz,w:q.w,h:q.h,to:q.a===r?q.b:q.a})).sort((a,b)=>a.u-b.u)
  out.push({key:r.id+':'+s,room:r,side:s,yaw,len,x,z,dx,dz,nx:Math.sin(yaw),nz:Math.cos(yaw),h:r.h,holes})}
 for(const q of p.props)if(q.type==='part'){const r=p.rooms.find(r=>r.id===q.room);if(r)for(const b of [0,1]){const yaw=q.yaw+b*Math.PI,nx=Math.sin(yaw),nz=Math.cos(yaw);out.push({key:q.id+':'+(b?'b':'f'),room:r,side:'p',prop:q,yaw,len:q.w,x:r.x+r.w/2+q.x+nx*.1,z:r.z+r.d/2+q.z+nz*.1,dx:Math.cos(yaw),dz:-Math.sin(yaw),nx,nz,h:q.h,holes:[]})}}
 return out}
// ---- the pieces
const ratios={}
const ratioOf=it=>it.type==='text'?({chap:1.9,mark:.42}[it.sign]||.74):isWild(it)&&isSolid(it)?wildRatio(it):isSolid(it)?.9:ratios[it.still]||(it.type==='era'?4/3:.5625)
const mountsOf=it=>it.type==='text'?[['wall','掛牆'],['stand','立牌']]:isSolid(it)?[['case','玻璃櫃'],['plinth','展台'],['platform','大型平台'],['hang','懸吊']].sort((a,b)=>isWild(it)?(b[0]===wildOf(it.model.wild)?.mount)-(a[0]===wildOf(it.model.wild)?.mount):0):[['wall','掛牆'],['stand','立牌'],['case','玻璃櫃'],['hang','懸吊']]
const mountOf=(it,q)=>{const a=mountsOf(it).map(m=>m[0]);return a.includes(q?.mount)?q.mount:a[0]}
const usual=(it,m)=>it.type==='text'?({chap:2.9,mark:2.2}[it.sign]||1.5):it.type==='era'?2.7:isWild(it)&&isSolid(it)?wildOf(it.model.wild)?.s||.6:isSolid(it)?m==='platform'?2.4:m==='hang'?1.8:.75:m==='case'?.72:1.75
function sizeOf(it,q){const m=mountOf(it,q),s=(q?.s||usual(it,m)),r=ratioOf(it);return r>1?[s,s/r]:[s*r,s]}
const footOf=(it,q)=>sizeOf(it,q)[0]+(it.type?0:.5)
const freeOf=w=>{let at=-w.len/2+.45,out=[];for(const h of w.holes){if(h.u-h.w/2-.35-at>.9)out.push([at,h.u-h.w/2-.35]);at=h.u+h.w/2+.35}if(w.len/2-.45-at>.9)out.push([at,w.len/2-.45]);return out}
const onWall=(it,q)=>mountOf(it,q)==='wall'
// Lay the pieces out in the order of the visit: along the walls clockwise, objects down the middle of each room.
function arrange(list,only){
 // A building may say which room a piece belongs to; what it does not name goes where there is space.
 // The permanent hall was laid out by hand; tidying up brings that back.
 {const p=planNow(),h=p.home;if(!only&&h&&list.every(i=>h[i.id])){for(const i of list)p.put[i.id]={...h[i.id],frame:p.put[i.id]?.frame,label:p.put[i.id]?.label};return}}
 if(!only&&planNow().zones){const p=planNow(),z=i=>p.rooms.some(r=>r.id===p.zones[i.id])?p.zones[i.id]:'';for(const it of list){const o=p.put[it.id];p.put[it.id]={mount:o?.mount,s:o?.s,frame:o?.frame,label:o?.label}}
  for(const r of p.rooms){const mine=list.filter(i=>z(i)===r.id);if(mine.length)arrange(mine,r.id)}for(const it of list)if(!z(it))placeNew(it,list);return}
 const p=planNow(),rooms=only?[roomOf(only)]:p.rooms,walls=wallsOf(p),space=r=>walls.filter(w=>w.room===r&&(w.side!=='p')).flatMap(w=>freeOf(w).map(s=>({w,a:s[0],b:s[1],len:s[1]-s[0]}))),segs=new Map(rooms.map(r=>[r,space(r)])),long=r=>segs.get(r).reduce((s,x)=>s+x.len,0),all=rooms.reduce((s,r)=>s+long(r),0)||1
 if(!only)for(const it of list){const o=p.put[it.id];p.put[it.id]={mount:o?.mount,s:o?.s,frame:o?.frame}}
 const need=list.reduce((s,it)=>s+(onWall(it,p.put[it.id])?footOf(it,p.put[it.id])+.6:1.8),0)||1,shares=new Map(rooms.map(r=>[r,[]]));let k=0,used=0
 for(const it of list){const n=onWall(it,p.put[it.id])?footOf(it,p.put[it.id])+.6:1.8;while(k<rooms.length-1&&used+n*.5>need*rooms.slice(0,k+1).reduce((s,r)=>s+long(r),0)/all)k++;shares.get(rooms[k]).push(it);used+=n}
 for(const r of rooms){const mine=shares.get(r),hang=mine.filter(i=>onWall(i,p.put[i.id])),floor=mine.filter(i=>!onWall(i,p.put[i.id])),S=segs.get(r),sum=long(r)||1
  let want=hang.reduce((s,i)=>s+footOf(i,p.put[i.id])+.5,0);if(want>sum)for(const i of hang)p.put[i.id].s=Math.max(.7,(p.put[i.id].s||usual(i,'wall'))*Math.max(.5,sum/want*.92));want=hang.reduce((s,i)=>s+footOf(i,p.put[i.id])+.5,0)
  let i=0,done=0,run=0;S.forEach((g,n)=>{run+=g.len;const row=[];let w=0;while(i<hang.length){const f=footOf(hang[i],p.put[hang[i].id])+.3,last=n===S.length-1;if(row.length&&w+f>g.len&&!last)break;if(!last&&(w+f>g.len||done+f*.5>want*run/sum))break;row.push(hang[i++]);w+=f;done+=f+.2}
   const gap=(g.len-w)/(row.length+1);let u=g.a+gap;for(const it of row){const f=footOf(it,p.put[it.id])+.3,[iw]=sizeOf(it,p.put[it.id]);Object.assign(p.put[it.id],{on:g.w.key,u:u+iw/2+.15,room:undefined,x:undefined,z:undefined});u+=f+gap}})
  const m=floor.length,deep=r.d>=r.w,cols=m>4&&Math.min(r.w,r.d)>8?2:1,rows=Math.ceil(m/cols);floor.forEach((it,n)=>{const c=n%cols,q=Math.floor(n/cols),along=((q+1)/(rows+1)-.5)*((deep?r.d:r.w)-1.6),side=cols>1?(c-.5)*3:0;Object.assign(p.put[it.id],{on:undefined,u:undefined,room:r.id,x:deep?side:along,z:deep?-along:side,yaw:p.put[it.id].yaw||0})})}
}
// Everything that is taken on a wall, as [from,to].
const takenOn=(key,list,skip)=>list.filter(i=>i.id!==skip&&planNow().put[i.id]?.on===key).map(i=>{const q=planNow().put[i.id],f=sizeOf(i,q)[0]/2;return [q.u-f-.15,q.u+f+(i.type?.15:.5)]})
function placeNew(it,list,near){const p=planNow(),q=p.put[it.id]||={},rooms=[...p.rooms].sort((a,b)=>(b.id===near)-(a.id===near)),W=wallsOf(p)
 if(!onWall(it,q)){const others=list.filter(i=>i!==it).map(i=>spotOf(i)).filter(Boolean);for(const r of rooms)for(const [a,b] of [[0,0],[-.25,0],[.25,0],[0,-.25],[0,.25],[-.25,-.25],[.25,.25],[.25,-.25],[-.25,.25]]){const x=a*r.w,z=b*r.d;if(!others.some(o=>Math.hypot(o.x-r.x-r.w/2-x,o.z-r.z-r.d/2-z)<1.7))return Object.assign(q,{room:r.id,x,z,yaw:0,on:undefined})}return Object.assign(q,{room:rooms[0].id,x:0,z:0,yaw:0,on:undefined})}
 for(const small of [1,.7])for(const r of rooms){if(small<1)q.s=usual(it,'wall')*small;const f=footOf(it,q)+.5;for(const w of W.filter(w=>w.room===r)){const t=takenOn(w.key,list,it.id);for(const [a,b] of freeOf(w))for(let u=a+sizeOf(it,q)[0]/2;u+f-sizeOf(it,q)[0]/2<=b;u+=.25)if(!t.some(x=>u-sizeOf(it,q)[0]/2<x[1]&&u+f-sizeOf(it,q)[0]/2>x[0]))return Object.assign(q,{on:w.key,u,room:undefined})}}
 delete q.s;q.mount='stand';if(!mountsOf(it).some(m=>m[0]==='stand'))delete q.mount;Object.assign(q,{room:rooms[0].id,x:0,z:0,yaw:0,on:undefined})}
// Where a piece is in the building; null when its wall or room is gone.
function spotOf(it,W){const p=planNow(),q=p.put[it.id];if(!q)return null;const [w,h]=sizeOf(it,q),m=mountOf(it,q)
 if(m==='wall'){const s=(W||wallsOf(p)).find(s=>s.key===q.on);if(!s)return null;const lim=Math.max(0,s.len/2-w/2-.05),u=Math.max(-lim,Math.min(lim,q.u||0)),y=Math.max(h/2+.12,Math.min(s.h-h/2-.1,q.y??(h>2.3?h/2+.55:midLine)));return {x:s.x+s.dx*u,z:s.z+s.dz*u,y,yaw:s.yaw,wall:s,u,w,h,m,room:s.room}}
 const r=p.rooms.find(r=>r.id===q.room);if(!r)return null;const lx=r.w/2-.5,lz=r.d/2-.5,x=Math.max(-lx,Math.min(lx,q.x||0)),z=Math.max(-lz,Math.min(lz,q.z||0)),base=m==='case'||m==='plinth'?.8:m==='platform'?.22:0,y=m==='hang'?Math.min(r.h-h/2-.2,q.y??Math.max(2,Math.min(r.h-h/2-.5,2.4))):m==='stand'?Math.max(h/2+.25,q.y??midLine):base+h/2+.04
 return {x:r.x+r.w/2+x,z:r.z+r.d/2+z,y,yaw:q.yaw||0,w,h,m,room:r,foot:m==='hang'&&y-h/2>2?0:m==='stand'?w/2:Math.max(w,h*.6)/2+(m==='platform'?.5:.12)}}
function planSync(list){const p=planNow();if(!list.some(i=>p.put[i.id]))return arrange(list);for(const it of list)if(!p.put[it.id]||!spotOf(it))placeNew(it,list,p.zones?.[it.id]||hall.room?.id)}
// ---- going from room to room
function routeOf(a,b){const doors=doorsOf().filter(d=>!d.shut),from=new Map([[a,null]]),q=[a];while(q.length){const r=q.shift();if(r===b)break;for(const d of doors){const o=d.a===r?d.b:d.b===r?d.a:null;if(o&&!from.has(o)){from.set(o,{r,d});q.push(o)}}}if(!from.has(b))return null;const out=[];for(let r=b;from.get(r);r=from.get(r).r)out.unshift({...from.get(r),to:r});return out}
// ---- the curator's checks
function planChecks(list){
 const p=planNow(),W=wallsOf(p),out=[],first=p.rooms[0],add=(t,fix,why)=>out.push({t,fix,why}),names=a=>a.slice(0,2).map(i=>'「'+i.name+'」').join('、')+(a.length>2?'等 '+a.length+' 件':'')
 for(const r of p.rooms.slice(1))if(!routeOf(first,r))add('「'+r.name+'」走不進去',null,'把它貼齊另一間展間，門會自動出現')
 const clash=new Set(),inDoor=[],off=[],mute=[];for(const w of W){const on=list.filter(i=>p.put[i.id]?.on===w.key&&onWall(i,p.put[i.id])).map(i=>[i,spotOf(i,W)]);for(const [i,s] of on){if(w.holes.some(h=>Math.abs(h.u-s.u)<h.w/2+s.w/2+.05))inDoor.push(i);if(s.h<2.2&&(s.y<1.2||s.y>1.85))off.push(i);for(const [j,t] of on)if(i!==j&&Math.abs(s.u-t.u)<(s.w+t.w)/2+.06&&Math.abs(s.y-t.y)<(s.h+t.h)/2){clash.add(i);clash.add(j)}}}
 const redo=()=>arrange(list);if(inDoor.length)add(names(inDoor)+'擋到門口',redo);if(clash.size)add(names([...clash])+'疊在一起',redo);if(off.length)add(names(off)+'偏離視線高度',()=>off.forEach(i=>delete p.put[i.id].y),'作品中心約 150 公分最好看')
 const stands=list.map(i=>[i,spotOf(i,W)]).filter(([i,s])=>s?.foot),tight=stands.filter(([i,s])=>stands.some(([j,t])=>j!==i&&Math.hypot(s.x-t.x,s.z-t.z)<s.foot+t.foot+1.2)||Math.min(s.x-s.room.x,s.room.x+s.room.w-s.x,s.z-s.room.z,s.room.z+s.room.d-s.z)<s.foot+.9);if(tight.length)add(names(tight.map(x=>x[0]))+'旁邊太窄',redo,'通道至少留 120 公分')
 for(const r of p.rooms){const inR=list.filter(i=>spotOf(i,W)?.room===r);if(!inR.length)add('「'+r.name+'」還是空的',redo);else if(inR.length>2&&!inR.some(i=>i.type==='text'))add('「'+r.name+'」少一面說明牆',()=>editWall(null,r.id),'先告訴觀眾這一間在說什麼')}
 for(const i of list)if(!i.type&&!i.story)mute.push(i);if(mute.length)add(names(mute)+'還沒有導覽文字',()=>editItem(mute[0]));return out}
// ---- small drawing of a building, seen from a corner
function planIso(rooms){const X=(x,z,y)=>[(x-z)*.87,(x+z)*.5-y*.9],pt=a=>a.map(n=>n.toFixed(2)).join(' '),dark=(c,k)=>'color-mix(in srgb,'+c+' '+k+'%,#000)',col=r=>({glass:'#9fb58f',water:'#1c5a70',stars:'#1c2046'}[r.mat]||r.color),fl=r=>/oak/.test(r.floor)?(r.floor==='oakPale'?'#c9a77f':'#7d5638'):r.floor==='dark'?'#15181c':r.floor==='slabPale'?'#c3beb4':'#8a8378';let out='',b=[1e9,1e9,-1e9,-1e9];const poly=(a,f)=>{for(const [x,y] of a){b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}out+='<path d="M'+a.map(pt).join('L')+'Z" fill="'+f+'"/>'}
 for(const r of [...rooms].sort((a,b)=>a.x+a.z-b.x-b.z)){const x=r.x+.1,z=r.z+.1,X2=r.x+r.w-.1,Z2=r.z+r.d-.1,h=Math.min(r.h,5);poly([X(x,z,0),X(X2,z,0),X(X2,Z2,0),X(x,Z2,0)],fl(r));poly([X(x,z,0),X(X2,z,0),X(X2,z,h),X(x,z,h)],col(r));poly([X(x,z,0),X(x,Z2,0),X(x,Z2,h),X(x,z,h)],dark(col(r),72))}
 return '<svg class="iso" viewBox="'+[b[0]-1,b[1]-1,b[2]-b[0]+2,b[3]-b[1]+2].map(n=>n.toFixed(1)).join(' ')+'" aria-hidden="true">'+out+'</svg>'}
