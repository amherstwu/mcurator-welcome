// The globe of the ORIGIN page: the homepage's own earth shader, with pins and one country's outline on top.
'use strict'
async function makeGlobe(box){
 const RAD=Math.PI/180,gc=document.createElement('canvas'),pc=document.createElement('canvas');gc.className='gEarth';pc.className='gPins';box.append(gc,pc)
 const g={lat:18,lon:115,zoom:1,pins:[],land:null,onPin:null,region:null,regionAt:null,onPoint:null,placing:false,cx:.5,cy:.5,size:.42,live:false}
 let W=1,H=1,dpr=1,goal=null,spin=true,dirty=true,gl=null,U={},t0=performance.now(),last=0
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ctx=pc.getContext('2d')
 const R=()=>Math.min(W,H*1.25)*g.size*g.zoom,X=()=>W*g.cx,Y=()=>H*g.cy
 const text=u=>fetch(u).then(r=>r.text()),img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u})
 function fit(){W=box.clientWidth||1;H=box.clientHeight||1;dpr=Math.min(devicePixelRatio||1,2);for(const c of [gc,pc]){c.width=W*dpr;c.height=H*dpr}gl?.viewport(0,0,gc.width,gc.height);dirty=true}
 // Screen point of a place; z<0 is behind the globe.
 g.project=(la,lo)=>{const a=la*RAD,d=(lo-g.lon)*RAD,s=Math.sin(g.lat*RAD),c=Math.cos(g.lat*RAD),r=R();return [X()+r*Math.cos(a)*Math.sin(d),Y()-r*(c*Math.sin(a)-s*Math.cos(a)*Math.cos(d)),s*Math.sin(a)+c*Math.cos(a)*Math.cos(d)]}
 g.unproject=(x,y)=>{const r=R(),px=(x-X())/r,py=-(y-Y())/r,d=px*px+py*py;if(d>1)return null;const z=Math.sqrt(1-d),s=Math.sin(g.lat*RAD),c=Math.cos(g.lat*RAD);return [Math.asin(py*c+z*s)/RAD,((g.lon+Math.atan2(px,z*c-py*s)/RAD+540)%360)-180]}
 g.fly=(lat,lon,zoom=2.2)=>{spin=false;goal={lat,lon:g.lon+((lon-g.lon+540)%360-180),zoom};if(calm){Object.assign(g,goal);goal=null}dirty=true}
 g.home=()=>{g.land=null;goal={lat:18,lon:g.lon,zoom:1};spin=true;dirty=true}
 g.redraw=()=>{dirty=true};g.fit=fit
 // One region: only its outer edge is kept, so the borders inside a continent disappear. Parts behind the globe are pressed to the rim.
 const sc=document.createElement('canvas'),sx=sc.getContext('2d')
 function shape(q,color,fill){
  if(sc.width!==pc.width||sc.height!==pc.height){sc.width=pc.width;sc.height=pc.height}
  const s=Math.sin(g.lat*RAD),c=Math.cos(g.lat*RAD),sl=Math.sin(g.lon*RAD),cl=Math.cos(g.lon*RAD),r=R(),X0=X(),Y0=Y();sx.setTransform(dpr,0,0,dpr,0,0);sx.clearRect(0,0,W,H);sx.beginPath();let seen=false,big=0,mx=0,my=0
  for(const ring of q.rings){if(ring.area<q.top*.002/g.zoom)continue;const v=ring.v,pts=[];let front=false,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9
   for(let i=0;i<v.length;i+=3){const e=v[i]*cl+v[i+1]*sl,px=v[i+1]*cl-v[i]*sl,py=v[i+2]*c-e*s,z=v[i+2]*s+e*c;let k=1;if(z<0)k=1/(Math.hypot(px,py)||1);else front=true;const x=X0+px*k*r,y=Y0-py*k*r;pts.push(x,y);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   const mid=inRing(ring,((g.lon+540)%360+360)%360-180,g.lat);if(!front&&!mid)continue;seen=true;if(ring.area===q.top){big=Math.max(x1-x0,y1-y0);mx=(x0+x1)/2;my=(y0+y1)/2}
   for(let i=0;i<pts.length;i+=2)i?sx.lineTo(pts[i],pts[i+1]):sx.moveTo(pts[i],pts[i+1]);sx.closePath()
   if(inRing(ring,((g.lon+720)%360+360)%360-180,-g.lat)){sx.moveTo(X0+r,Y0);sx.arc(X0,Y0,r,0,7);sx.closePath()}}
  if(!seen)return;sx.lineJoin='round';sx.strokeStyle=color;sx.lineWidth=5.4;sx.stroke();sx.globalCompositeOperation='destination-out';sx.fill('evenodd');sx.lineWidth=1.2;sx.stroke();sx.globalCompositeOperation='destination-over';sx.globalAlpha=fill;sx.fillStyle=color;sx.fill('evenodd');sx.globalAlpha=1;sx.globalCompositeOperation='source-over'
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.arc(X0*dpr,Y0*dpr,r*dpr+1,0,7);ctx.clip();ctx.shadowColor=color;ctx.shadowBlur=9*dpr;ctx.drawImage(sc,0,0);ctx.restore()
  if(big<12){ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(mx,my,12,0,7);ctx.stroke()}
 }
 function overlay(now){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
  if(g.land)shape(g.land,'#ffdc98',.1);if(g.region&&g.region!==g.land&&!age)shape(g.region,'#ffffff',.16)
  if(age>=1&&g.labels){ctx.textAlign='center';ctx.lineJoin='round';for(const o of g.labels(age)){const [x,y,z]=g.project(...o.at);if(z<.25)continue;ctx.globalAlpha=Math.min(1,(z-.25)*4);ctx.font=(o.sea?'italic 500 14px ':'600 16px ')+'Georgia,"Noto Serif TC","PMingLiU",serif';ctx.strokeStyle='#04101ad0';ctx.lineWidth=3.4;ctx.strokeText(o.n,x,y);ctx.fillStyle=o.sea?'#a9dcf5':'#fff3d6';ctx.fillText(o.n,x,y)}ctx.globalAlpha=1;ctx.textAlign='left'}
  const beat=calm?0:(now/1600)%1
  for(const p of g.pins){const [x,y,z]=g.project(p.lat,p.lon);p.at=z>.04?[x,y]:null;if(!p.at)continue
   const r=p.r||2.6,f=Math.min(1,z*3);ctx.globalAlpha=f*(p.dim?.28:1);ctx.fillStyle=p.color
   if(p.ring&&!p.area){ctx.strokeStyle=p.color;ctx.lineWidth=1.4;ctx.globalAlpha=f*(1-beat);ctx.beginPath();ctx.arc(x,y,r+beat*16,0,7);ctx.stroke();ctx.globalAlpha=f}
   // A place known only as an area is a dashed ring with the number of pieces in it.
   if(p.area){const e=[];for(let a=0;a<=360;a+=6)e.push(g.project(p.lat+p.area/111*Math.cos(a*RAD),p.lon+p.area/111*Math.sin(a*RAD)/Math.cos(p.lat*RAD)));const wide=Math.hypot(e[0][0]-x,e[0][1]-y);ctx.beginPath();e.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.setLineDash([7,6]);ctx.lineWidth=1.8;ctx.strokeStyle=p.color;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=f*.13;ctx.fill();ctx.globalAlpha=f;p.reach=wide;if(p===hover){ctx.globalAlpha=f*.16;ctx.fill();ctx.globalAlpha=f}ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();ctx.fillStyle='#04120f';ctx.font='700 14px "Segoe UI",sans-serif';ctx.textAlign='center';ctx.fillText(p.count,x,y+5);ctx.textAlign='left';continue}
   ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();if(p.on||p===hover){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.stroke()}}
  ctx.globalAlpha=1
  const tip=hover?.name&&hover.at?[hover.name,...hover.at]:g.region&&mouse&&!age?[g.regionLabel(g.region),...mouse]:null
  if(tip){ctx.font='600 14px "Segoe UI","Microsoft JhengHei",sans-serif';const w=ctx.measureText(tip[0]).width,x=Math.min(tip[1]+14,W-w-26),y=Math.max(20,tip[2]-14);ctx.fillStyle='#04120fe8';ctx.beginPath();ctx.roundRect(x-9,y-17,w+18,27,7);ctx.fill();ctx.fillStyle='#f4fbf7';ctx.fillText(tip[0],x,y+2)}
 }
 function frame(now){requestAnimationFrame(frame);if(!g.live||document.hidden)return
  const dt=Math.min(50,now-last);last=now
  if(goal){const k=1-Math.exp(-dt/260);for(const n of ['lat','lon','zoom'])g[n]+=(goal[n]-g[n])*k;if(Math.abs(goal.lat-g.lat)+Math.abs(goal.lon-g.lon)+Math.abs(goal.zoom-g.zoom)<.01)goal=null;dirty=true}
  else if(spin&&!down&&!calm&&!g.region){g.lon+=dt*.0028;dirty=true}
  if(!dirty&&!g.pins.some(p=>p.ring)&&age===goalAge&&!settle&&!closeBusy)return
  if(pastStep(now,dt)|closeStep(now,dt))dirty=true
  if(gl&&dirty){gl.uniform4f(U.view,W,H,X(),Y());gl.uniform3f(U.rot,(g.lon%360)*RAD,g.lat*RAD,(now-t0)/1000);gl.uniform3f(U.lens,R(),Math.min(1,Math.max(0,(g.zoom-1.1)/2.2)),dpr);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  dirty=false;overlay(now)
 }
 // Deep time: the coarse relief slides between ages, the detailed map of the nearest age fades in when it rests.
 let age=0,goalAge=0,settle=false,dem=0,rest=0,bake=0,bakeAt=-1,bakeWant=-1,bakeTex=null
 g.past=t=>{if(t===goalAge)return;goalAge=t;rest=performance.now();settle=true;g.region=null;dirty=true;if(t&&gl&&!dem){dem=1;img('/welcome/assets/paleo-dem.webp').then(i=>{tex(2,gl.createTexture(),i,false);dem=2;dirty=true}).catch(()=>{dem=0})}}
 g.age=()=>age
 const tex=(i,t,im,mip)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}
 function pastStep(now,dt){
  if(age===goalAge&&!settle)return false;if(!gl||!past.data){age=goalAge;settle=false;return true}if(goalAge&&dem<2)return false
  if(age!==goalAge){const d=goalAge-age;age=calm||Math.abs(d)<.15?goalAge:age+d*(1-Math.exp(-dt/220))
   const [i,m]=pastSlice(age),off=j=>[((j>>2)%4)*.25,((j>>2)>>2)*.25],one=j=>[0,1,2,3].map(c=>c===(j&3)?1:0),e=past.climate.edge,a=e[i],b=e[i+1];gl.uniform4f(U.era,Math.min(1,age/6),age,m,0);gl.uniform4f(U.eraT,...off(i),...off(i+1));gl.uniform4f(U.chA,...one(i));gl.uniform4f(U.chB,...one(i+1));gl.uniform2f(U.ice,a&&b?-(a+(b-a)*m):a&&m<.5?-a:b&&m>=.5?-b:-95,age<6?74:95)}
  const near=Math.max(1,pastNear(goalAge)),want=goalAge>=2.6
  if(want&&now-rest>160&&bakeWant!==near){bakeWant=near;img('/welcome/assets/paleo/'+String(near).padStart(2,'0')+'.jpg').then(im=>{const put=()=>{if(bakeWant!==near||!gl)return;if(bake>.02&&bakeAt!==near){setTimeout(put,40);return}let s=im;if(matchMedia('(pointer:coarse)').matches){s=document.createElement('canvas');s.width=2048;s.height=1024;s.getContext('2d').drawImage(im,0,0,2048,1024)}gl.uniform1f(U.bakeW,s.width);tex(3,bakeTex||=gl.createTexture(),s,true);bakeAt=near;settle=dirty=true};put()}).catch(()=>{})}
  const on=want&&bakeAt===near&&Math.abs(age-goalAge)<2.5?1:0;bake+=(on-bake)*(1-Math.exp(-dt/(on?230:90)));if(Math.abs(on-bake)<.004)bake=on;gl.uniform1f(U.bake,bake)
  settle=age!==goalAge||bake!==on||want&&(bakeWant!==near||bakeAt!==near);return true
 }
 // Close view: NASA Blue Marble with sea floor (500 m, GIBS) for the part on screen, asked for once the globe rests.
 let closeTex=null,closeBox=null,closeFade=0,closeOn=0,closeBusy=false,closeKey='',closeAt=0,closeAsk=0
 const wms=(w,s,e,n,W,H)=>new Promise((r,j)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=j;i.src='https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&LAYERS=BlueMarble_ShadedRelief_Bathymetry&STYLES=&FORMAT=image/jpeg&SRS=EPSG:4326&BBOX='+[w,s,e,n].map(v=>v.toFixed(4))+'&WIDTH='+W+'&HEIGHT='+H})
 function closeStep(now,dt){
  if(!gl||!closeTex)return false
  const key=g.lat.toFixed(2)+','+g.lon.toFixed(2)+','+g.zoom.toFixed(2)+','+W;if(key!==closeKey){closeKey=key;closeAt=now}
  const r=R(),half=Math.asin(Math.min(1,Math.hypot(Math.max(X(),W-X()),Math.max(Y(),H-Y()))/r))/RAD,want=g.zoom>1.7&&half<62&&!goalAge
  const c=Math.max(.2,Math.cos(Math.min(80,Math.abs(g.lat)+half*.6)*RAD)),dy=Math.min(60,half*1.12),dx=Math.min(88,half*1.12/c),lon=((g.lon+540)%360+360)%360-180
  const fits=b=>b&&Math.abs(((lon-b.lon+540)%360+360)%360-180)+dx*.8<=b.dx&&Math.max(-90,g.lat-dy*.8)>=b.s-.01&&Math.min(90,g.lat+dy*.8)<=b.n+.01,sharp=b=>b&&b.dy<dy*2.1
  closeOn=want&&fits(closeBox)?1:0
  if(want&&now-closeAt>260&&!goal&&!(fits(closeBox)&&sharp(closeBox))&&now>closeAsk){closeAsk=now+1e9;const s=Math.max(-90,g.lat-dy*1.15),n=Math.min(90,g.lat+dy*1.15),ex=Math.min(90,dx*1.15),b={lon,dx:ex,dy,s,n},big=matchMedia('(pointer:coarse)').matches?1024:2048,cv=document.createElement('canvas');cv.width=cv.height=big
   const w=lon-ex,e=lon+ex,cut=w<-180?-180:e>180?180:null,m=cut===null?0:Math.round((cut-w)/(e-w)*big),parts=cut===null?[[w,lon,0,big/2],[lon,e,big/2,big]]:cut<0?[[w+360,180,0,m],[-180,e,m,big]]:[[w,180,0,m],[-180,e-360,m,big]]
   Promise.all(parts.filter(p=>p[3]-p[2]>1).map(([a,z,p,q])=>Promise.all([0,1].map(k=>wms(a,k?s:(s+n)/2,z,k?(s+n)/2:n,q-p,big/2).then(i=>cv.getContext('2d').drawImage(i,p,k*big/2,q-p,big/2)))))).then(()=>{const put=()=>{if(!gl)return;closeBox=null;if(closeFade>.03){dirty=true;setTimeout(put,40);return}tex(4,closeTex,cv,true);gl.uniform2f(U.span,360/(2*ex),180/(n-s));closeBox={...b,u:(((lon-ex+180)/360)%1+1)%1,v:(90-n)/180};closeAsk=0;dirty=true};put()}).catch(()=>{closeAsk=performance.now()+8000})}
  const was=closeFade;closeFade+=(closeOn-closeFade)*(1-Math.exp(-dt/(closeOn?200:60)));if(Math.abs(closeOn-closeFade)<.01)closeFade=closeOn;closeBusy=closeFade!==closeOn||want&&!closeOn
  if(closeBox)gl.uniform3f(U.at,closeBox.u,closeBox.v,closeFade);else gl.uniform3f(U.at,0,0,closeFade);return was!==closeFade
 }
 g.close=()=>[closeFade,closeBox]
 let down=null,hover=null,mouse=null;const touch=new Map(),near=(x,y)=>{let b=null,m=matchMedia('(pointer:coarse)').matches?12:16;for(const p of g.pins)if(p.at&&!p.dim){const d=Math.hypot(p.at[0]-x,p.at[1]-y)-(p.r||2.6)*.5;if(d<m){m=d;b=p}}return b||g.pins.find(p=>p.at&&p.area&&Math.hypot(p.at[0]-x,p.at[1]-y)<p.reach)||null}
 const pos=e=>{const b=pc.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 pc.onpointerdown=e=>{pc.setPointerCapture(e.pointerId);const [x,y]=pos(e);touch.set(e.pointerId,[x,y]);goal=null;spin=false;down={x,y,lat:g.lat,lon:g.lon,zoom:g.zoom,moved:touch.size>1,gap:touch.size>1?gap():0}}
 const gap=()=>{const [a,b]=[...touch.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
 pc.onpointermove=e=>{const [x,y]=pos(e)
  if(!down){const h=g.placing?null:near(x,y);if(h!==hover){hover=h;dirty=true}const at=!h&&e.pointerType==='mouse'&&g.regionAt?g.unproject(x,y):null,q=at?g.regionAt(...at):null;if(q!==g.region||q)dirty=true;g.region=q;mouse=[x,y];pc.style.cursor=g.placing?'crosshair':h||g.region?'pointer':'grab';return}
  touch.set(e.pointerId,[x,y]);if(touch.size>1){g.zoom=Math.min(18,Math.max(.8,down.zoom*gap()/down.gap));dirty=true;return}
  const dx=x-down.x,dy=y-down.y;if(Math.hypot(dx,dy)>5)down.moved=true;if(down.moved){g.lon=down.lon-dx/R()/RAD;g.lat=Math.min(85,Math.max(-85,down.lat+dy/R()/RAD));dirty=true}}
 pc.onpointerup=pc.onpointercancel=e=>{touch.delete(e.pointerId);if(down&&!down.moved&&e.type==='pointerup'){const [x,y]=pos(e),h=near(x,y);if(g.placing){const at=g.unproject(x,y);if(at)g.onPoint?.(...at)}else if(h)g.onPin?.(h);else{const at=g.unproject(x,y),q=at&&g.regionAt?.(...at);if(q)g.onRegion(q)}}down=touch.size?down:null}
 pc.onpointerleave=()=>{if(g.region||hover){g.region=hover=null;dirty=true}}
 pc.addEventListener('wheel',e=>{e.preventDefault();goal=null;spin=false;g.zoom=Math.min(18,Math.max(.8,g.zoom*Math.exp(-e.deltaY*.0011)));dirty=true},{passive:false})
 pc.tabIndex=0;pc.setAttribute('role','application');pc.setAttribute('aria-label','地球，方向鍵旋轉，加減鍵縮放')
 pc.onkeydown=e=>{const s=12/g.zoom,k={ArrowLeft:[0,-s],ArrowRight:[0,s],ArrowUp:[s,0],ArrowDown:[-s,0]}[e.key];if(k){spin=false;goal=null;g.lat=Math.min(85,Math.max(-85,g.lat+k[0]));g.lon+=k[1]}else if(e.key==='+'||e.key==='=')g.zoom=Math.min(18,g.zoom*1.25);else if(e.key==='-')g.zoom=Math.max(.8,g.zoom/1.25);else if(e.key==='Enter'&&g.placing)g.onPoint?.(g.lat,((g.lon+540)%360)-180);else return;e.preventDefault();dirty=true}
 try{
  gl=gc.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});const [vs,fs]=await Promise.all([text('data/earth.vert'),text('data/earth.frag')]),pr=gl.createProgram()
  // Close up, the detail map covers just the view instead of a fixed 90 degrees, and the clouds thin out.
  const near=[['vec2 fine=vec2(fract(uv.x-at.x)*4.,(uv.y-at.y)*2.);','vec2 fine=vec2(fract(uv.x-at.x)*span.x,(uv.y-at.y)*span.y);'],['uniform vec3 rot,lens,at;','uniform vec3 rot,lens,at;uniform vec2 span;'],['texture2D(detail,fine).rgb','texture2D(detail,fine).rgb*1.22'],[' float v=texture2D(cloud',' a*=mix(vec3(1.),vec3(.74,.62,.60),lens.y*smoothstep(.5,1.05,dot(a,vec3(.4,.5,.1))));\n float v=texture2D(cloud'],[' v*=1.-.5*era.x;',' v*=(1.-.5*era.x)*(1.-.8*at.z);']].reduce((s,[a,b])=>{if(!s.includes(a))throw Error('shader changed');return s.replace(a,b)},fs)
  for(const [k,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,near]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr)
  for(const n of ['land','cloud','detail','view','lens','at','rot','dem','baked','span','era','eraT','chA','chB','ice','bake','bakeW','ground'])U[n]=gl.getUniformLocation(pr,n)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const k=gl.getAttribLocation(pr,'xy');gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,2,gl.FLOAT,false,0,0)
  const max=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),matchMedia('(pointer:coarse)').matches?4096:8192)
  const put=(i,im,wide)=>{let s=im;if(im.width!==wide){s=document.createElement('canvas');s.width=wide;s.height=wide/2;s.getContext('2d').drawImage(im,0,0,wide,wide/2)}gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);dirty=true}
  gl.uniform1i(U.land,0);gl.uniform1i(U.cloud,1);gl.uniform1i(U.detail,4);gl.uniform2f(U.span,4,2);{const c=document.createElement('canvas');c.width=c.height=1;tex(4,closeTex=gl.createTexture(),c,false)}gl.uniform1i(U.dem,2);gl.uniform1i(U.baked,3);gl.uniform1i(U.ground,5);{const c=document.createElement('canvas');c.width=c.height=1;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,1,1);const t=gl.createTexture(),put=(im,m)=>{tex(5,t,im,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);dirty=true};put(c,false);img('tex/ground-near.webp').then(i=>gl&&put(i,true)).catch(()=>{})}gl.uniform3f(U.at,0,0,0)
  const [small,cloud]=await Promise.all([img('/welcome/assets/planet-preview.webp'),img('/welcome/assets/clouds.webp')]);put(0,small,2048);put(1,cloud,2048)
  img('/welcome/assets/earth-8k.webp').then(i=>put(0,i,max)).catch(()=>{})
  gc.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;box.classList.add('noGL')})
 }catch(e){gl=null;box.classList.add('noGL');console.warn('globe',e.message)}
 new ResizeObserver(fit).observe(box);fit();requestAnimationFrame(frame);return g
}
