// The AgX tone curve in realTone follows three.js (https://github.com/mrdoob/three.js), MIT License, Copyright 2010-2024 three.js authors.
// Scanned surfaces: Poly Haven, CC0.
// The hall of geological time, fifth part: halls built like a real museum. Blender builds the room, its cases and frames round the pieces the page
// has placed (tools/eon-hall.cjs, eon-hall.py) and computes all light; the page shows that mesh with varnish, brass and glass that mirror the room.
// If the owner moves a piece, the finished room no longer fits: then the hall is drawn as before (eons-look.js).
'use strict'
// star: what stands on the long dais, size in metres. pair: a second dais beside it. look: colours and light, handed to eon-hall.py (what is missing there has a default)
const eonStone=['slab','#8a8175',2.4,.55],eonOak=['oak','#7a5636',2.4,.75],eonDark=['granite','#3a3634',2.4,.8]
const eonEnd=(wall,cove,o)=>({look:{wall,cream:'#8a6a5c',trim:'#94705c',win:'none',ceil:'coffer',floor:['granite','#4a403b',2.4,.85],lamp:3.2,cove:[85,cove],down:[1500,'#ffdcc2'],...o}})
const eonReal={
 x2:eonEnd('#75655d','#ffcbae'),x3:eonEnd('#70605a','#ffcbae'),x4:eonEnd('#78685c','#ffcbae'),x5:eonEnd('#6e5f5a','#ffcbae'),
 x1:eonEnd('#7a6961','#ffdac4',{lunette:'#1c1413',lamp:4.2,cove:[44,'#ffdac4'],down:[1500,'#ffeadb'],cream:'#87706a',trim:'#907a6e'}),drift:{look:{wall:'#74838a',cream:'#dcdedb',trim:'#cfcfc6',win:'none',lay:['#edf2f5',11],floor:eonStone,lamp:2}},
 had:{star:'earth-magma',size:2,look:{wall:'#523630',cream:'#8d7362',trim:'#9a7d66',win:'none',ceil:'wood',floor:['granite','#5b4a42',2.4,.8],lamp:2.4,cove:[34,'#ffb98a'],down:[380,'#ffd0a8'],dais:'#3a322d'}},
 arc:{star:'stroma',size:1.55,look:{wall:'#6d6266',cream:'#c9b9b0',trim:'#b8a596',win:'round',floor:eonStone,sun:[-.5,1,-.7,12],day:[95,70,'#f3e4e6']}},
 pro:{star:'earth-snow',size:2,look:{wall:'#87624f',cream:'#dccbb4',win:'rect',floor:eonStone,sun:[.35,1,-.8,14]}},
 cam:{star:'earth-59',size:2,look:{wall:'#807c5e',cream:'#ded4b4',floor:['terrazzo','#8c8570',2.4,.7],sun:[-.3,1,-.75,16]}},
 ord:{star:'earth-55',size:2,look:{wall:'#3b5557',cream:'#7f989a',trim:'#a3aca3',win:'none',lay:['#bfe6ee',3.4],floor:eonDark,lamp:1.4,cove:[16,'#bfe9f2'],down:[300,'#d4f1f5'],dais:'#3a4546',rope:'#23414a'}},
 sil:{star:'crinoid',size:1.7,look:{wall:'#7f8c7e',cream:'#dfe0cc',trim:'#cfcdb2',win:'rect',ceil:'coffer',floor:['terrazzo','#85897a',2.4,.7],sun:[-.6,1,-.85,16],rope:'#2c4a3a'}},
 dev:{star:'dunkle',size:1.5,look:{wall:'#5b6772',cream:'#cfd2cc',trim:'#c0bda9',win:'rect',floor:eonStone,sun:[.5,1,-.75,14],suncol:'#f3f3e6',rope:'#22354a'}},
 car:{star:'lepido',size:2.7,look:{wall:'#4d5b49',cream:'#d8d2ac',win:'arch',ceil:'wood',floor:eonOak,sun:[-.35,1,-.7,18],suncol:'#ffeec0',rope:'#5b1720'}},
 per:{star:'dimetrodonbones',size:3,gain:{dimetrodonbones:[1.25,1.4,1.35]},look:{wall:'#96603f',cream:'#e2cfae',win:'arch',floor:['herring','#7d5a3b',3.4,.75],sun:[-.75,1,-.62,20],suncol:'#ffd9a0'}},
 tri:{star:'earth-30',size:2,look:{wall:'#80483a',cream:'#e0cdb0',win:'rect',ceil:'coffer',floor:['herring','#6f4c33',3.4,.75],sun:[.55,1,-.8,17]}},
 jur:{star:'stegobones',size:6.2,gain:{stegobones:[2.6,2.25,1.85]},look:{wall:'#6c8883'}},
 k1:{star:'earth-20',size:2,look:{wall:'#9e875d',cream:'#e6dabb',win:'round',floor:['herring','#7d5a3b',3.4,.75],sun:[-.2,1,-.8,18]}},
 k2:{star:'tribones',size:7.2,look:{wall:'#6c3c33',cream:'#e0d0b2',win:'arch',floor:eonOak,sun:[-.55,1,-.78,19],suncol:'#ffe6bd',dais:'#5e574e'}},
 pg:{star:'basilo',size:1.7,look:{wall:'#757a57',cream:'#e2dabd',win:'rect',floor:['herring','#7a583a',3.4,.75],sun:[.4,1,-.78,16]}},
 ng:{star:'megjaw',size:2.6,look:{wall:'#ab9565',cream:'#ebe1c8',win:'arch',ceil:'coffer',floor:eonOak,sun:[-.65,1,-.72,18],rope:'#23384a'}},
 qu:{star:'glypto',size:3,pair:['mammothskull',1.9],look:{wall:'#939c9f',cream:'#e3e6e2',trim:'#d3d5cc',win:'rect',floor:eonStone,sky:['#e4f0ff',7],sun:[-.3,1,-.9,13],suncol:'#eef4ff',rope:'#28405a'}},
 now:{star:'bear',size:1.7,look:{wall:'#bcbfb2',cream:'#eeebdf',trim:'#dcd8c8',door:['walnut','#4b2d1c'],win:'rect',lay:['#f2f6f4',9],floor:['oak','#a5825a',2.4,.7],sun:[-.45,1,-.8,19],rope:'#2e4a34'}}}
const eonGain=[1.9,1.7,1.4],eonRealH=8.2,eonRealFiles=typeof eonHallFiles==='undefined'?{}:eonHallFiles
// ---- where the pieces stand: a = metres after the entrance, b = metres from the wall on the left. Four bays between pilasters on the long walls.
function eonRealPut(h,r,put){
 // the two long passages: five metres to a bay, the first one opposite the door one comes in by
 if(!eonWay[h.id]){const n='e_'+h.id,w='w_'+h.id,W=(id,k,s,y)=>{if(put[id])put[id]={on:r.id+(h.pass?':w':':e'),u:(7.5-5*k)*(h.pass?-1:1),mount:'wall',y,s}};if(h.pass){W(w,0,1.95,1.9);for(let k=1;k<4;k++)W(n+k,k,3.4,2.05)}else{W(w+'m',0,2.5,1.95);W(n+1,1,3.2,2);W(w+'b',2,1.95,1.9);W(n+2,3,3.2,2)}return}
 if(h.ext!=null){const B=(r.w-1-2*INSET)/2,O=INSET+.5,at=k=>O+B*(k+.5),W=(id,side,k,s)=>{if(put[id])put[id]={...eonSide(r,side,at(k)),mount:'wall',y:1.95,s}};W('w_'+h.id+'m','L',0,1.95);W('e_'+h.id+1,'L',1,2.05);W('w_'+h.id+'b','R',put['e_'+h.id+2]?0:.5,1.8);W('e_'+h.id+2,'R',1,2.05);return}const w=r.w,B=(w-1-2*INSET)/4,O=INSET+.5,bay=k=>O+B*(k+.5),pier=k=>O+B*k,wide=k=>h.films[k]?.[0].startsWith('era:')&&h.films[k][0]!=='era:era-cretaceous-late'?2.1:2.35,W=(id,side,at,s)=>{if(put[id])put[id]={...eonSide(r,side,at),mount:'wall',y:1.95,s}},n='e_'+h.id
 W('w_'+h.id,'L',bay(0),2.5);for(let k=0;k<3;k++)W(n+(k+1),'L',bay(k+1),wide(k));W(n+4,'O',2,2.3);const real=h.real||[];real.forEach((id,k)=>W(id,'O',real.length>1?8.15+k*1.6:9,1.2));if(h.note)W('w_'+h.id+'n','O',9,1.9)
if(h.id==='now'&&put[n+4])put[n+4]={...eonSide(r,'O',5.1),mount:'wall',y:1.95,s:2.9};const more=[...(real.length||h.note?[]:[['O',9]]),['R',bay(1)],['R',bay(2)],['I',2],['R',bay(3)],['R',bay(0)],['I',9]];for(let k=4;k<h.films.length;k++)W(n+(k+1),...more[k-4],more[k-4][0]==='R'?2.1:2.3)
 const o=eonReal[h.id],S=(id,a,b,m,s)=>{if(put['b'+id])put['b'+id]={...eonSpot(r,a,b),mount:m,s}},free=[[pier(1),10.05],[pier(3),10.05],[pier(2),.98],[pier(2),10.05],[pier(3),.98]].filter((_,i)=>i!==3||o.size<6);S(o.star,o.pair?w*.33:w*.53,7.9,'platform',o.size);if(o.pair)S(o.pair[0],w*.73,7.9,'platform',o.pair[1]);for(const id of h.solids){if(id===o.star||id===o.pair?.[0])continue;const q=wildOf(id);if(q.map)S(id,2.1,8.7,'plinth',1.15);else if(q.mount==='hang'&&put['b'+id])put['b'+id]={...eonSpot(r,w*.42,3.6),mount:'hang',s:3.4,y:3.9};else if(q.mount!=='hang'){const p=free.shift();if(p)S(id,...p,'case',Math.min(q.mount==='platform'?1:.85,q.s))}}}
// a long platform is not a round one: how far one keeps away, and the ground a piece takes: length, depth, height, glass
const eonRealBase=(it,s)=>s.m==='platform'?[Math.max(2.9,s.w+.9),2.3,.34]:s.m==='case'?[Math.max(.8,s.w+.32),Math.max(.72,s.w*.55+.36),.92,Math.max(.78,s.h+.3)]:[.86,.86,.92]
const eonRealTop=s=>s.m==='platform'?.295:s.m==='case'?.942:.92
function eonRealSpots(spots){for(const [it,s] of spots)if(s&&eonReal[s.room.id]&&s.foot&&s.m!=='hang'&&eonRealGot(s.room,spots)){const b=eonRealBase(it,s);s.foot=s.m==='platform'?b[1]/2+.75:Math.max(b[0],b[1])/2+.1}}
const eonRealSig=(r,items)=>eonHash(items.map(([i,s])=>[i.id,s.m,...[s.x,s.y,s.z,s.w,s.h,s.yaw].map(v=>v.toFixed(2))].join()).sort().join('|')+[r.w,r.d,r.h])
const eonRealGot=(r,spots)=>{const f=eonRealFiles[r.id];return f&&(f.at&&f.dim.join()===[r.w,r.d,r.h].join()||f.sig===eonRealSig(r,[...spots].filter(([,s])=>s?.room===r)))?f:null} // moved pieces: eons-move.js
// ---- material: scanned surface laid on in metres, light from Blender, reflections from a picture of the room taken at its middle
const realVert=`varying vec3 vP,vO,vW,vN;varying vec2 vU;uniform vec3 lo;uniform float span;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=position*span+lo;vO=normal;vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`
const realTone=`vec3 agx(vec3 c){const mat3 I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859),R=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956),Q=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187),O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);c=I*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 a=c*c,b=a*a;c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;
 c=pow(max(c,0.),vec3(1.22));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c=O*c;c=pow(max(c,0.),vec3(2.2));return clamp(Q*c,0.,1.);}`
const realFrag=`uniform sampler2D map,nmap,lm;uniform samplerCube env;uniform vec3 color,boxA,boxB,probe;uniform float size,rough,metal,coat,coatr,lmR,expo,relief,alpha,hasEnv;uniform mat3 turn;uniform vec2 res;
#ifdef MIRROR
uniform sampler2D mirror;
#endif
varying vec3 vP,vO,vW,vN;varying vec2 vU;
${realTone}
// what the screen calls white was brighter in the room
vec3 open(vec3 e){return max(vec3(0.),.18*exp2((e-.42)*8.)-.017);}
vec3 look(vec3 R,float r){vec3 a=(boxB-vW)/R,b=(boxA-vW)/R,m=max(a,b);float t=max(0.,min(min(m.x,m.y),m.z));return open(textureLod(env,vW+R*t-probe,sqrt(r)*6.).rgb)*hasEnv;}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(!gl_FrontFacing)N=-N;vec3 n=N,A=color;float r=rough;
#ifdef GLASS
 float F=.04+.96*pow(1.-abs(dot(N,V)),5.);vec3 g=look(reflect(-V,N),.0);gl_FragColor=vec4(agx(g*expo),clamp(F*1.5,.02,.8));
 #include <colorspace_fragment>
 return;
#endif
#ifdef EMIT
 gl_FragColor=vec4(agx(color*alpha*expo),1.);
 #include <colorspace_fragment>
 return;
#endif
#ifdef UVMAP
 vec2 uv=vU;A*=texture2D(map,uv).rgb;
 #ifdef BUMP
 vec3 q=texture2D(nmap,uv).rgb*2.-1.;vec3 d1=dFdx(vW),d2=dFdy(vW);vec2 e1=dFdx(uv),e2=dFdy(uv);vec3 p2=cross(d2,N),p1=cross(N,d1),T=p2*e1.x+p1*e2.x,B=p2*e1.y+p1*e2.y;float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));n=normalize(T*iv*q.x+B*iv*q.y+N*q.z);
 #endif
#elif defined(TEX)
 vec3 a=abs(vO),T,B;vec2 uv;if(a.y>a.x&&a.y>a.z){uv=vP.xz;T=vec3(1,0,0);B=vec3(0,0,1);}else if(a.x>a.z){uv=vP.zy;T=vec3(0,0,1);B=vec3(0,1,0);}else{uv=vP.xy;T=vec3(1,0,0);B=vec3(0,1,0);}
 #ifdef GRAIN
 // the grain of a board runs along the board
 if(a.y<=a.x||a.y<=a.z)uv=uv.yx;
 #endif
 uv/=size;vec3 t=texture2D(map,uv).rgb/.36;A*=t;vec3 q=texture2D(nmap,uv).rgb;if(r<0.)r=q.b;vec2 b=(q.xy*2.-1.)*relief;n=normalize(N+turn*(T*b.x+B*b.y));
#endif
 vec3 L=texture2D(lm,vU).rgb;L*=L*lmR;
#ifdef ROPE
 L=max(L,vec3(.16,.15,.14));
#endif
 float up=dot(n,normalize(N+vec3(0.,.35,0.)))/max(.3,dot(N,normalize(N+vec3(0.,.35,0.))));L*=clamp(mix(1.,up,1.4),.5,1.5);
 vec3 R=reflect(-V,n);float nv=max(dot(n,V),0.),f=pow(1.-nv,5.),oc=clamp(dot(L,vec3(.33))*2.2+.12,0.,1.);
 vec3 F0=mix(vec3(.04),A,metal);vec3 col=A*L*(1.-metal)+look(R,r)*(F0+(max(vec3(1.-r),F0)-F0)*f)*oc;
 float cf=coat*(.04+(1.-coatr)*.96*f);
#ifdef MIRROR
 vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;vec2 j=n.xz*.09;s+=j;float k=1.5+coatr*4.5;vec3 M=(textureLod(mirror,s,k).rgb*2.+textureLod(mirror,s+vec2(.004,.016),k).rgb+textureLod(mirror,s-vec2(.004,.018),k).rgb+textureLod(mirror,s+vec2(0.,.034),k+.6).rgb)*.2;cf=min(.8,cf*1.9);col=col*(1.-cf)+open(M)*cf*(.35+.65*oc);
#else
 if(coat>0.)col=col*(1.-cf)+look(R,coatr)*cf*oc;
#endif
 gl_FragColor=vec4(agx(col*expo),1.);
 #include <colorspace_fragment>
}`
const eonNoCube=()=>texOf('eonnocube',()=>{const f=()=>{const c=document.createElement('canvas');c.width=c.height=1;return c},t=new X3.CubeTexture([f(),f(),f(),f(),f(),f()]);t.needsUpdate=true;return t})
const eonWhite=()=>texOf('eonwhite',()=>{const t=new X3.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;return t})
function realMat(o,room,D={}){const m=X3,V=(v,d)=>({value:v??d});return new m.ShaderMaterial({defines:D,vertexShader:realVert,fragmentShader:realFrag,transparent:!!D.GLASS,depthWrite:!D.GLASS,uniforms:{map:V(o.map,eonWhite()),nmap:V(o.nmap,eonWhite()),lm:V(o.lm,eonBlank()),lmR:V(o.lmR,1),color:V(new m.Color(...(o.c||[1,1,1]))),size:V(o.size,1),rough:V(o.rough??-1),metal:V(o.metal,0),coat:V(o.coat,0),coatr:V(o.coatr,.2),relief:V(o.relief,.5),alpha:V(o.emit,1),mirror:surfShare.mirror,res:surfShare.res,...room}})}
// ---- loading: the mesh, its light, and one small light picture for every model
const realPic=async(u,flip,most)=>{const b=await fetch(u).then(x=>x.ok?x.blob():Promise.reject(Error(u))),i=await createImageBitmap(b,{imageOrientation:flip?'flipY':'none',colorSpaceConversion:'none',premultiplyAlpha:'none',...(most?{resizeWidth:most,resizeHeight:most,resizeQuality:'high'}:{})}),t=new X3.Texture(i);t.flipY=false;t.anisotropy=4;t.needsUpdate=true;return t}
async function eonRealGet(E,r){const f=eonReal[r.id]&&eonRealGot(r,E.spots);if(!f)return null;const u='tex/eons/hall/'+r.id,q='?'+f.stamp;try{const [head,bin,light,...ml]=await Promise.all([fetch(u+'.json'+q).then(x=>x.json()),fetch(u+'.bin'+q).then(x=>x.ok?x.arrayBuffer():Promise.reject(Error(u))),realPic(u+'.webp'+q,true,eonSmall()?2048:0),...Object.keys(f.models).map(k=>realPic(u+'-'+k+'.webp'+q,false))]);await surfNeed([...new Set(Object.values(head.mats).map(x=>x.tex).filter(Boolean))]);const moves=eonMoves(r,f,[...E.spots].filter(([,s])=>s?.room===r));return {f,head,bin,light,moves,live:moves?.live,models:new Map(Object.keys(f.models).map((k,i)=>[k,[ml[i],f.models[k]]]))}}catch(e){console.warn(e);return null}}
// in small steps, so that walking stays smooth while the next hall is put together
async function eonRealBuild(E,g,r,rec,R,step){let t0=performance.now();const pause=async()=>{if(performance.now()-t0<6)return true;const ok=await step();t0=performance.now();return ok};surfStart();hall.three.r.getDrawingBufferSize(surfShare.res.value);const m=X3,long=!eonWay[r.id],way=eonWay[r.id]<0,o=new m.Group(),I=INSET,all=[],V=v=>({value:v});rec.real=R;rec.cube=new m.WebGLCubeRenderTarget(128,{type:m.HalfFloatType,generateMipmaps:true,minFilter:m.LinearMipmapLinearFilter});rec.cube.isXRRenderTarget=true;rec.cube.texture.colorSpace=m.SRGBColorSpace;R.all=all
 R.room={env:V(rec.cube.texture),hasEnv:V(0),boxA:V(new m.Vector3(r.x+I,0,r.z+I)),boxB:V(new m.Vector3(r.x+r.w-I,r.h,r.z+r.d-I)),probe:V(new m.Vector3(r.x+r.w/2,1.9,r.z+r.d/2)),expo:V(1.3),lo:V(new m.Vector3(...R.head.lo)),span:V(R.head.span),turn:V(long?new m.Matrix3().set(0,0,-1,0,1,0,1,0,0):new m.Matrix3().set(way?1:-1,0,0,0,1,0,0,0,way?1:-1))}
 if(long){o.position.set(r.x+I,0,r.z+I);o.rotation.y=-Math.PI/2}else{o.position.set(way?r.x+I:r.x+r.w-I,0,way?r.z+r.d-I:r.z+I);o.rotation.y=way?0:Math.PI}
 if(R.moves){eonMend(R,o);if(!await step())return}
 all.push(R.light,rec.cube,...[...R.models.values()].map(x=>x[0]))
 for(const p of R.head.parts){if(!await pause())return;const n=p.v,s=new Uint16Array(R.bin,p.at,n*8),b=new Int8Array(R.bin,p.at,n*16),P=new Uint16Array(n*4),N=new Int8Array(n*4),U=new Uint16Array(n*2);for(let i=0;i<n;i++){P[i*4]=s[i*8];P[i*4+1]=s[i*8+1];P[i*4+2]=s[i*8+2];N[i*4]=b[i*16+8];N[i*4+1]=b[i*16+9];N[i*4+2]=b[i*16+10];U[i*2]=s[i*8+6];U[i*2+1]=s[i*8+7]}
  const q=new m.BufferGeometry(),k=R.head.mats[p.m],att=(a,c,name)=>{const B=new m.InterleavedBuffer(a,c);q.setAttribute(name,new m.InterleavedBufferAttribute(B,name==='uv'?2:3,0,true))};att(P,4,'position');att(N,4,'normal');att(U,2,'uv');q.setIndex(new m.BufferAttribute(new Uint32Array(R.bin.slice(p.ia,p.ia+p.i*4)),1));const floor=p.m==='floor'||p.m==='border',D={};if(k.tex)D.TEX=1;if(k.tex==='walnut')D.GRAIN=1;if(p.m==='glass')D.GLASS=1;if(k.emit)D.EMIT=1;if(p.m==='rope')D.ROPE=1;if(floor&&surfShare.mirror.value&&!surfSmall())D.MIRROR=1
  if(p.m==='gold')Object.assign(k,{metal:.45,rough:.42,c:[.86,.55,.17]});const M=realMat({...k,rough:k.rough??1,map:k.tex&&surfTex(k.tex),nmap:k.tex&&surfTex(k.tex+'-n',true),lm:R.light,lmR:R.f.range,relief:{floor:.35,walnut:.5}[p.m]??.6},R.room,D),x=new m.Mesh(q,M);x.scale.setScalar(R.head.span);x.position.set(...R.head.lo);x.userData.floor=floor?r:null;if(D.GLASS)x.renderOrder=3;all.push(q,M);o.add(x);const mv=R.moves&&eonMovePart(R,o,p,q);if(mv){const y=new m.Mesh(mv,M);y.scale.copy(x.scale);y.position.copy(x.position);y.renderOrder=x.renderOrder;all.push(mv);o.add(y)}if(floor)hall.shiny.push(x)}
 g.add(o);E.scene.userData.shiny=hall.shiny
// names in gold leaf: of the hall in the arch, of the next age over the door
 const gilt=(w,h,x,y,yaw,draw,z=-((long?r.w:r.d)/2-I))=>{const t=canvasTex(w*340,h*340,(c,a,b)=>{const q=c.createLinearGradient(0,0,0,b);q.addColorStop(0,'#f3d596');q.addColorStop(.55,'#d6ad62');q.addColorStop(1,'#b98f48');c.fillStyle=q;c.textAlign='center';c.textBaseline='alphabetic';c.shadowColor='#000c';c.shadowBlur=5;c.shadowOffsetY=3;draw(c,a,b)}),p=new m.Mesh(new m.PlaneGeometry(w,h),own(new m.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:R.head.mats.sky?'#e6e0d4':'#cfc4b4'})));p.position.set(x,y,z);p.rotation.y=yaw;p.renderOrder=2;o.add(p)},fit=(c,t,x,y,f,w,face,gap=0)=>{let n=0;for(const q of t)n+=q>'\u2e80'?1:.58;c.font='600 '+Math.floor(Math.min(f,(w-gap*t.length)/n))+'px '+face;c.letterSpacing=gap+'px';c.fillText(t,x,y)},K=E.P.rooms.indexOf(r),H=eonOf(r.id),name=q=>q?eonTitleOf(eonOf(q.id)):''
 if(!await step())return
 gilt(2.9,1.5,-.055,6.12,Math.PI/2,(c,a,b)=>{fit(c,eonTitleOf(H),a/2,b*.53,240,a*.86,serif,12);c.fillStyle='#fff3d6';fit(c,eonWhenOf(H),a/2,b*.84,84,a*.94,sans)})
 if(long)for(const q of [E.P.rooms[K+1],E.P.rooms[K-1]]){const d=q&&E.doors.find(d=>!d.shut&&(d.a===r&&d.b===q||d.b===r&&d.a===q));if(!d)continue;if(!await step())return;const west=d.x<r.x+r.w/2;gilt(2.3,.42,d.z-r.z-I,3.46,west?Math.PI:0,(c,a,b)=>fit(c,name(q),a/2,b*.76,108,a*.94,serif,8),west?-.128:-(r.w-2*I-.128))}
 else for(const [q,x,yaw] of [[E.P.rooms[K+1],.128,Math.PI/2],[E.P.rooms[K-1],r.w-2*I-.128,-Math.PI/2]])if(q){if(!await step())return;gilt(2.3,.42,x,3.46,yaw,(c,a,b)=>fit(c,name(q),a/2,b*.76,108,a*.94,serif,8))}
 // the name over a door can still be clicked
 for(const d of E.doors)if(!d.shut&&(d.a===r||d.b===r)){const to=d.a===r?d.b:d.a,p=new m.Mesh(new m.BoxGeometry(d.dir==='x'?.5:3.2,.9,d.dir==='x'?3.2:.5),texOf('hit',()=>new m.MeshBasicMaterial({visible:false})));p.position.set(d.x,d.h+.5,d.z);p.userData.room=to.id;g.add(p);hall.picks.push(p)}}
// ---- a piece in such a hall: only the piece itself, its label and its place for the pointer stay; frame, case and dais are in the mesh
function eonRealPiece(g,it,s,rec){if(s.m==='hang')return eonLabel(g,it,s);const m=X3,p=hallPart.get(it),R=rec.real,G=p.g,b=eonRealBase(it,s),keep=[];for(const c of [...G.children]){const M=c.material,k=c.geometry?.parameters,hit=c.userData.it===it,label=c.geometry?.type==='PlaneGeometry'&&k&&/^0\.(4|52)$/.test(k.width);if(c===p.hold||hit)continue;if(s.m==='wall'&&c.geometry?.type==='PlaneGeometry'&&M?.map){if(!label)c.position.z=.052;else{c.position.x=s.w/2+.4;c.scale.setScalar(1.05)}M.color.set(label?'#cfc7b6':'#dedbd4');continue}G.remove(c);c.traverse(x=>{x.geometry?.dispose();if(x.material?.userData?.own){x.material.map?.dispose();x.material.dispose()}})}
 if(s.m==='wall'){if(p.face)p.face.color.set('#dedbd4');if(it.type==='era')eonPlate(g,it,{...s,h:s.h+.22,w:Math.min(s.w,1.75)},'#d2cab9');return}
 hall.blocks=hall.blocks.filter(x=>x.it!==it);if(s.m==='platform'){const n=Math.ceil(b[0]/1.1);for(let i=0;i<=n;i++){const u=(i/n-.5)*(b[0]-b[1]*.7);hall.blocks.push({x:s.x+Math.cos(s.yaw)*u,z:s.z-Math.sin(s.yaw)*u,r:b[1]/2+.5,eon:s.room.id})}}else hall.blocks.push({x:s.x,z:s.z,r:Math.max(b[0],b[1])/2+.2,eon:s.room.id})
 const card=new m.Mesh(new m.PlaneGeometry(.52,.29),own(new m.MeshBasicMaterial({map:eonLabelTex(it),color:'#d6cfc0'})));if(s.m==='case'){card.scale.setScalar(.62);card.rotation.x=-.95;card.position.set(0,.942+.07-s.y,b[1]/2-.15);p.card=card}else if(s.m==='plinth'){card.scale.setScalar(.8);card.position.set(0,.56-s.y,b[1]/2+.02)}
 else{const o=new m.Group(),k=new m.Mesh(new m.BoxGeometry(.57,.34,.02),mats().black),l=new m.Mesh(new m.CylinderGeometry(.014,.014,.9,12),mats().brass),e=new m.Group();card.position.z=.012;e.add(card,k);e.rotation.x=-.75;e.position.y=.92;l.position.y=.45;o.add(e,l);o.position.set((s.x<s.room.x+s.room.w/2?1:-1)*(b[0]/2-1.6),-s.y,b[1]/2+.62);G.add(o)}if(s.m!=='platform')G.add(card)
 // the model: still, on its place, in the light of the hall
 const h=p.hold,put=m.Object3D.prototype.add;h.add=function(o){const k=put.call(this,o);queueMicrotask(()=>eonRealPose(it,s,p,o,R,rec));return k}}
function eonRealPose(it,s,p,o,R,rec){const m=X3,h=p.hold;if(rec.gone||o.userData.posed)return;o.userData.posed=true;const ball=wildOf(it.model.wild).map;if(!ball)hall.turn=hall.turn.filter(x=>x!==h);for(const c of [...h.parent.children])if(c.userData.shade||c.material?.userData?.shade)h.parent.remove(c);const id=it.model.wild,box=new m.Box3().setFromObject(o,true),lo=box.min.y;o.updateWorldMatrix(true,false);if(!ball)h.rotation.y=s.m==='platform'&&s.w>2.3?0:({m:0,W:{wild:id,w:1,d:0}},wildTurn[id]??.42);const y=eonRealTop(s)-lo;o.position.y+=y
 if(p.card)eonCardClear(p,s,o,eonRealBase(it,s)[1]/2)
 const L=R?.models.get(it.id);if(!L)return;const G=eonReal[s.room.id].gain||{},c=G[id]||eonGain;h.traverse(x=>{if(!x.isMesh||x.isSkinnedMesh||!x.material.map)return;const M=x.material,D={UVMAP:1};if(M.normalMap)D.BUMP=1;const N=realMat({map:M.map,nmap:M.normalMap,lm:L[0],lmR:L[1],c,rough:.55},{...R.room,lo:{value:new m.Vector3()},span:{value:1}},D);R.all.push(N);x.material=N})}
// The card in a case lies in the free strip before the piece; when there is none it hangs on the front of the case. It never cuts through a bone.
function eonCardClear(p,s,o,half){const m=X3,G=p.card.parent,v=new m.Vector3(),M=new m.Matrix4(),top=eonRealTop(s)-s.y;let front=-half;if(!G)return;G.updateWorldMatrix(true,true);const back=G.matrixWorld.clone().invert();o.traverse(x=>{const a=x.isMesh&&x.geometry.attributes.position;if(!a)return;M.multiplyMatrices(back,x.matrixWorld);const n=Math.max(1,Math.floor(a.count/20000));for(let i=0;i<a.count;i+=n){v.fromBufferAttribute(a,i).applyMatrix4(M);if(Math.abs(v.x)<.2&&v.y<top+.22&&v.z>front)front=v.z}})
 const c=p.card,room=half-.035-front;if(room>=.13){const k=Math.min(.62,(room-.01)/.29),t=Math.min(1,.17/Math.max(.17,room));c.scale.setScalar(k);c.rotation.x=-1.12;c.position.set(0,top+.012+.145*k*Math.cos(1.12),half-.035-.145*k*t)}else{c.scale.setScalar(.62);c.rotation.x=-.3;c.position.set(0,top-.22,half+.05)}}
function eonRealFree(rec){for(const x of rec.real?.all||[])x.dispose()}
// ---- for the tool: what stands where
function eonRealExport(id){const r=roomOf(id),items=[...eon.spots].filter(([,s])=>s?.room===r),R=eon.P.rooms,k=R.indexOf(r),G=eonReal[id].gain||{},d=eon.doors.find(d=>d.a===r||d.b===r),h=eonOf(id),name=o=>o?eonTitleOf(eonOf(o.id)):'';return {id,look:eonReal[id].look,sig:eonRealSig(r,items),x:r.x,z:r.z,w:r.w,d:r.d,h:r.h,way:eonWay[id],inset:INSET,door:[d.w,d.h],...(eonWay[id]?{}:(D=>({doorsZ:D.map(q=>q.z),doorSide:D[0].x<r.x+r.w/2?'L':'R'}))(eon.doors.filter(q=>!q.shut&&(q.a===r||q.b===r)).sort((a,b)=>a.z-b.z))),name:eonTitleOf(h),when:eonWhenOf(h),next:name(R[k+1]),prev:name(R[k-1]),items:items.map(([i,s])=>{const o={id:i.id,mount:s.m,yaw:s.yaw,x:s.x,y:s.y,z:s.z,w:s.w,h:s.h,still:i.still&&i.type!=='text'?src(i.still):''};if(s.m!=='wall'&&s.m!=='hang'){o.base=eonRealBase(i,s);const p=hallPart.get(i),W=p.hold.children[0],q=wildOf(i.model.wild);p.hold.updateWorldMatrix(true,true);if(q.map){o.globe=1;o.m=W.matrixWorld.toArray()}else{o.wild=i.model.wild;o.m=W.children[0].matrixWorld.toArray();o.gain=G[o.wild]||eonGain}}return o})}}
