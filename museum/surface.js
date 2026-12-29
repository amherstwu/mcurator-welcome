// Real surfaces for the halls: scanned colour, relief and gloss (Poly Haven, CC0), lit by the lamps above each piece, by the visitor's own light,
// and mirrored in polished floors. One material for walls, floors, plinths and frames, in both kinds of walk-in hall.
'use strict'
// metres one picture covers, how deep the relief looks, how polished (0 to 1)
const surfOf={oak:[2.3,2.3,1,.55],herring:[3.4,3.4,1,.6],slab:[3.2,3.2,.7,.9],granite:[3,3,1,.55],check:[2.6,2.6,1,.6],plain:[2.4,2.4,.8,.1,.5],silk:[1.5,1.5,.9,.32,.8],linen:[.9,.9,.8,.06,.62],velvet:[1.4,1.4,.8,.22,.8],terrazzo:[3.4,3.4,.3,.85,.8],stone:[2.6,2.6,.5,.62,.9],wood:[2.4,2.4,.35,.5],tile:[1.5,1.5,1,.8],strata:[3.6,3.6,1.15,.06],soil:[2.4,2.4,1,.03],leather:[.7,.7,1,.35],walnut:[1.2,1.2,.6,.45],felt:[.6,.6,1,.05]}
const surfWall={plain:'plain',strata:'strata',wood:'wood',stone:'stone',silk:'silk',linen:'linen',velvet:'velvet',tile:'tile'},surfFloor={oak:['oak','#94704f'],oakPale:['oak','#cfa877'],herring:['herring','#93704f'],herringPale:['herring','#cda676'],slab:['slab','#8f887c'],slabPale:['slab','#d2cdc2'],check:['check','#b9a78e'],dark:['granite','#34383e'],terrazzo:['terrazzo','#cbc4b6'],terrazzoDark:['terrazzo','#5b5750']}
// Panelling: how wide and high one board or slab is. Every joint is drawn, and no two boards are cut from the same place.
const surfPanel={wood:[1.22,2.74],stone:[1.5,1.02]}
const LIGHTS=innerWidth<700?8:14
const surfShare={lp:{value:[]},ld:{value:[]},lc:{value:[]},torch:{value:null},torchC:{value:null},side:{value:null},mirror:{value:null},res:{value:null},time:{value:0}}
const surfSmall=()=>innerWidth<700||(navigator.deviceMemory||8)<4
const surfUrl=n=>'tex/hq/'+(surfSmall()||/leather|walnut/.test(n)?'m/':'')+n+'.webp'
const surfGets=new Map(),surfGet=n=>{if(!surfGets.has(n))surfGets.set(n,fetch(surfUrl(n)).then(r=>r.ok?r.blob():Promise.reject()).then(b=>createImageBitmap(b,{imageOrientation:'flipY',colorSpaceConversion:'none',premultiplyAlpha:'none'})).catch(()=>imgOf(surfUrl(n))).then(i=>i?imgs.set('hq:'+n,i):surfGets.delete(n)));return surfGets.get(n)}
const surfNeed=names=>Promise.all([...new Set(names)].flatMap(n=>[n,n+'-n']).map(n=>surfGet(n)))
function surfTex(n,data){return texOf('hq:'+n,()=>{const t=new X3.Texture(imgs.get('hq:'+n));t.colorSpace=data?X3.NoColorSpace:X3.SRGBColorSpace;t.flipY=!(t.image instanceof ImageBitmap);t.wrapS=t.wrapT=X3.RepeatWrapping;t.anisotropy=Math.min(8,hall.three.r.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t})}
function surfStart(){const m=X3;if(surfShare.torch.value)return;for(const k of ['lp','ld','lc'])surfShare[k].value=Array.from({length:LIGHTS},()=>k==='lc'?new m.Vector4():new m.Vector3());surfShare.torch.value=new m.Vector3(0,0,-1);surfShare.torchC.value=new m.Color(0,0,0);surfShare.side.value=new m.Vector3();surfShare.res.value=new m.Vector2(1,1)}
const surfVert=`varying vec3 vW,vN;varying vec2 vU,vL;
#if defined(LM)||defined(FLOW)
attribute vec2 uv1;
#endif
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vU=uv;
#if defined(LM)||defined(FLOW)
vL=uv1;
#else
vL=uv;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`
const surfFrag=`uniform sampler2D map,nmap;uniform vec3 color,amb;uniform vec2 size,shade,panel;uniform float relief,gloss,near0,ink,pure;uniform vec3 lp[LIGHTS],ld[LIGHTS];uniform vec4 lc[LIGHTS];uniform vec3 torch,torchC,side;uniform vec2 res;
#ifdef LM
uniform sampler2D lm;uniform float lmK;
#endif
#ifdef MIRROR
uniform sampler2D mirror;
#endif
#ifdef BAKED
uniform float lmR;
#endif
#ifdef PAT
uniform sampler2D pat;uniform vec4 patS;uniform vec3 patC;
#endif
#ifdef CEIL
uniform vec4 rect;uniform vec3 cove;uniform float under;
#endif
varying vec3 vW,vN;varying vec2 vU,vL;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float blot(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vW);
#ifdef BOX
 vec3 a=abs(N);vec2 uv=a.y>a.x&&a.y>a.z?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vec2(vW.x,vW.y);
#else
 vec2 uv=vU;
#endif
 float joint=1.;
#ifdef PANEL
 vec2 pc=vL.x<-9.?uv:vU,pu=pc/panel;if(panel.y<2.)pu.x+=.5*mod(floor(pu.y),2.);vec2 pi=floor(pu),pf=(pu-pi)*panel,pe=min(pf,panel-pf);float pd=min(pe.x,pe.y);joint=mix(.30,1.,smoothstep(.0015,.0065,pd));joint*=1.+.10*(1.-smoothstep(.0,.004,abs(pd-.010)));joint*=.90+.20*hash(pi);uv+=vec2(hash(pi+3.),hash(pi+9.))*size;if(panel.y>2.)uv=uv.yx;
#endif
 uv/=size;vec3 A=mix(vec3(1.),texture2D(map,uv).rgb/.36,ink);A=mix(vec3(dot(A,vec2(.33,.34).xyx)),A,pure);vec3 q=texture2D(nmap,uv).rgb;
#ifdef FAR
 // A second, larger and turned sample hides the repeat on wide plain surfaces.
 vec2 u2=mat2(.8,.6,-.6,.8)*uv*.37+.31;A*=mix(vec3(1.),texture2D(map,u2).rgb/.36,.5*ink);
#endif
 A*=color*joint;
#ifdef PAT
 // a carved band in the wall (eons-look.js): patS = length, foot, height, depth; the lamps light its slopes
 float inB=step(patS.y,vU.y)*step(vU.y,patS.y+patS.z);vec3 rel=texture2D(pat,vec2(vU.x/patS.x,(vU.y-patS.y)/patS.z)).rgb;A=mix(A,A/max(color,vec3(.02))*patC*mix(1.,rel.b,inB),step(patS.y,vU.y));
#endif
 vec2 big=vW.xz*.55+vW.y*vec2(.4,.7);A*=.93+.14*blot(big)*.6+.14*blot(big*2.3+7.)*.4;
 vec2 t2=(q.xy*2.-1.)*relief;vec3 nt=vec3(t2,sqrt(max(.05,1.-dot(t2,t2))));
 vec3 d1=dFdx(vW),d2=dFdy(vW);vec2 e1=dFdx(uv),e2=dFdy(uv);vec3 p2=cross(d2,N),p1=cross(N,d1),T=p2*e1.x+p1*e2.x,B=p2*e1.y+p1*e2.y;float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));vec3 n=normalize(T*iv*nt.x+B*iv*nt.y+N*nt.z);
#ifdef PAT
 vec2 rs=(rel.xy*2.-1.)*patS.w*inB;n=normalize(n+cross(vec3(0.,1.,0.),N)*rs.x+vec3(0.,rs.y,0.));
#endif
 float r=clamp(q.b,.06,1.),sh=exp2(1.+9.*(1.-r)),F0=.04;vec3 E,S=vec3(0.);
 float ao=1.;
#ifdef BOX
 ao=mix(.52,1.,smoothstep(0.,.34,vW.y-near0));
#endif
#ifdef FLOW
 ao=mix(1.,smoothstep(0.,.10,vL.y)*.45+.55,shade.y)*mix(1.,smoothstep(1.,.80,vL.y)*.5+.5,shade.y)*mix(1.,smoothstep(0.,.16,min(vL.x,1.-vL.x))*.5+.5,shade.x);
#endif
#ifdef LM
 // The painted light says how much, the lamps up in the room say from where.
 #ifdef BAKED
 // light computed in Blender (tools/eon-bake.py), stored as a square root
 vec3 Lb=texture2D(lm,vL).rgb;Lb*=Lb*lmR;vec3 K=abs(N.y)>.7?normalize(vec3(.3,1.,.2)*sign(N.y)):normalize(N*.8+vec3(0.,.6,0.));E=Lb*clamp(mix(1.,dot(n,K)/max(.2,dot(N,K)),.85),.3,1.7);
 #else
 vec3 K=abs(N.y)>.7?normalize(vec3(.35,1.,.25)*sign(N.y)):normalize(N*.62+vec3(0.,.78,0.));E=texture2D(lm,vL).rgb*lmK*clamp(dot(n,K)/max(.2,dot(N,K)),.25,1.9);
 #endif
#else
#ifdef CEIL
 // a ceiling is lit from below and from the light strip along the walls; what lies deeper gets less
 float ed=min(min(vW.x-rect.x,rect.z-vW.x),min(vW.z-rect.y,rect.w-vW.z));E=amb*(.5+.22*abs(n.x)+.5*max(-n.y,0.))*(1.-.42*smoothstep(0.,.75,vW.y-under))+cove*exp(-max(ed,0.)*1.05)*(.45+.55*max(-n.y,0.));
#else
 E=amb*(.62+.38*n.y)*ao;
#endif
#endif
 for(int i=0;i<LIGHTS;i++){if(lc[i].a<.002)continue;vec3 d=lp[i]-vW;float D=dot(d,d);d*=inversesqrt(D);float c=smoothstep(.50,.93,dot(-d,ld[i]))*lc[i].a/(1.+D*.16);if(c<.001)continue;
#ifndef LM
  E+=lc[i].rgb*max(dot(n,d),0.)*c*ao*3.6;
#endif
  vec3 h=normalize(d+V);S+=lc[i].rgb*pow(max(dot(n,h),0.),sh)*(sh+8.)*.02*c*max(dot(n,d),0.);}
 vec3 w=vW-cameraPosition;float far=length(w);w/=far;float c=smoothstep(.915,.995,dot(w,torch))/(1.+far*.13);if(c>.001){vec3 d=normalize(cameraPosition+side-vW);E+=torchC*c*(max(dot(n,d),0.)*1.25-.12);S+=torchC*c*pow(max(dot(n,normalize(d+V)),0.),sh)*(sh+8.)*.012;}
 vec3 col=A*max(E,0.);float fr=F0+(1.-F0)*pow(1.-max(dot(n,V),0.),5.);col+=S*(F0*6.+fr)*gloss;
#ifdef MIRROR
 vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;s+=n.xz*.035;float l=1.2+r*5.;vec3 R=(textureLod(mirror,s,l).rgb*2.+textureLod(mirror,s+vec2(.006,.01),l).rgb+textureLod(mirror,s-vec2(.006,-.014),l).rgb)*.25;R=pow(max(R,0.),vec3(2.2));
 #ifdef BAKED
 // varnish: the reflection lies over the wood instead of replacing it
 float sheen=clamp((fr*4.+.24)*(.35+gloss)*(1.35-r),0.,.85);col=col*(1.-sheen*.75)+R*sheen;
 #else
 col=mix(col,R,clamp((fr*2.6+.13)*gloss*(1.25-r),0.,.8));
 #endif
#endif
#ifdef FADE
 col=mix(col,amb*color*.25,smoothstep(14.,30.,far)*.8);
#endif
 #ifdef BAKED
 col*=.86;col=clamp(col*(2.51*col+.03)/(col*(2.43*col+.59)+.14),0.,1.);
 #endif
 vec3 k=max(col-.62,0.);
 #ifndef BAKED
 col=min(col,.62)+.38*(1.-exp(-k/.38));
 #endif
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`
// o: color, boost, lm (light map), box, flow, mirror, amb, tex size factor
function surfMat(tex,color,o={}){surfStart();const m=X3,k=surfOf[tex],D={LIGHTS};for(const [a,b] of [['LM',o.lm],['PANEL',surfPanel[tex]&&o.panel!==false&&!o.box],['BOX',o.box],['FLOW',o.flow],['MIRROR',o.mirror&&surfShare.mirror.value],['FAR',/plain|soil/.test(tex)],['FADE',o.fade]])if(b)D[a]=1
 const x=new m.ShaderMaterial({defines:D,vertexShader:surfVert,fragmentShader:surfFrag,side:o.side??0,uniforms:{map:{value:surfTex(tex)},nmap:{value:surfTex(tex+'-n',true)},color:{value:new m.Color(color).multiplyScalar(o.boost||1)},amb:{value:new m.Color(...(o.amb||[.4,.39,.37]))},panel:{value:new m.Vector2(...(surfPanel[tex]||[1,1]))},size:{value:new m.Vector2(k[0]*(o.size||1),k[1]*(o.size||1))},relief:{value:k[2]},gloss:{value:o.gloss??k[3]},shade:{value:new m.Vector2(...(o.shade||[0,0]))},near0:{value:o.floor||0},ink:{value:k[4]??1},pure:{value:/oak|herring|wood|walnut/.test(tex)?.45:1},lm:{value:o.lm||null},lmK:{value:o.lmK||1.65},...surfShare}})
 if(o.lm)x.userData.own2=o.lm;x.userData.surf=true;x.userData.keep=true;return x}
// ---- lamps: the nearest ones count, the one over the piece being looked at burns brighter
function surfLamp(s,it,r){const wall=s.wall||s.nx!=null,nx=s.wall?s.wall.nx:s.nx??.45,nz=s.wall?s.wall.nz:s.nz??.45,top=Math.min((s.floor||0)+r.h-.35,s.y+2.3),x=s.x+nx*(wall?1.35:1),z=s.z+nz*(wall?1.35:1),d=new X3.Vector3(s.x-x,s.y-s.h*.12-top,s.z-z).normalize(),c=new X3.Color(r.lamp);return {p:new X3.Vector3(x,top,z),d,c,k:(it?.type==='text'?.62:1)*r.glow,it,now:1}}
function surfTick(dt,cam,at,power=1){if(!surfShare.torch.value)return;const L=hall.lamps||[],list=L.map(l=>[l.p.distanceToSquared(cam.position),l]).sort((a,b)=>a[0]-b[0]),edge=list[LIGHTS]?Math.sqrt(list[LIGHTS][0]):1e3,S=surfShare;surfShare.time.value+=dt
 for(const l of L){const want=!at?1:l.it===at?1.28:.72;l.now+=(want-l.now)*(1-Math.exp(-dt*2.2))}
 for(let i=0;i<LIGHTS;i++){const e=list[i];if(!e){S.lc.value[i].w=0;continue}const l=e[1],f=Math.min(1,Math.max(0,(edge-Math.sqrt(e[0]))/(edge*.25)));S.lp.value[i].copy(l.p);S.ld.value[i].copy(l.d);S.lc.value[i].set(l.c.r,l.c.g,l.c.b,l.k*l.now*f*power)}
 // The visitor's own light follows the pointer.
 const t=surfTorch,on=t.on&&!wantCalm()?1:0;t.k+=(on-t.k)*(1-Math.exp(-dt*4));t.x+=(t.tx-t.x)*(1-Math.exp(-dt*9));t.y+=(t.ty-t.y)*(1-Math.exp(-dt*9));S.torch.value.set(t.x,t.y,.5).unproject(cam).sub(cam.position).normalize();S.torchC.value.setRGB(1,.93,.82).multiplyScalar(t.k*.85);S.side.value.set(.55,.75,0).applyQuaternion(cam.quaternion)}
const surfTorch={x:0,y:0,tx:0,ty:0,k:0,on:false}
for(const id of ['hall','flat']){const b=$(id);b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();surfTorch.tx=(e.clientX-r.left)/r.width*2-1;surfTorch.ty=1-(e.clientY-r.top)/r.height*2;surfTorch.on=true});b.addEventListener('pointerleave',()=>surfTorch.on=false)}
// ---- the picture in a polished floor: the room once more from below, small and soft
function surfMirror(){const H=hall.three;if(surfSmall()||H.noMirror)return null;if(!surfShare.mirror.value){const t=H.mirror=new X3.WebGLRenderTarget(512,512,{type:X3.HalfFloatType,generateMipmaps:true,minFilter:X3.LinearMipmapLinearFilter});t.isXRRenderTarget=true;t.texture.colorSpace=X3.SRGBColorSpace;surfShare.mirror.value=t.texture;H.under=new X3.PerspectiveCamera();H.under.rotation.order='YXZ'}return true}
function surfReflect(floorY=0){const H=hall.three,t=H.mirror,c=H.cam,u=H.under;const shiny=H.scene.userData.shiny;if(!t||!shiny||hall.quality<.75)return;const w=Math.round(H.w*.5),h=Math.round(H.h*.5);if(t.width!==w||t.height!==h)t.setSize(w,h);u.position.set(c.position.x,2*floorY-c.position.y,c.position.z);u.rotation.set(-c.rotation.x,c.rotation.y,0);u.projectionMatrix.copy(c.projectionMatrix);u.projectionMatrix.elements[9]*=-1;u.projectionMatrixInverse.copy(u.projectionMatrix).invert();for(const o of shiny)o.visible=false;H.r.setRenderTarget(t);H.r.render(H.scene,u);H.r.setRenderTarget(null);for(const o of shiny)o.visible=true}
// ---- keeps the walk smooth: a slow computer gets fewer pixels, then no mirror
hall.quality=1
const surfPace={n:0,sum:0}
function surfSpeed(dt){const p=surfPace;if(dt<=0||dt>.055){p.n=p.sum=0;return}p.n++;p.sum+=dt;if(p.n<50)return;const ms=p.sum/p.n*1000;p.n=p.sum=0;if(ms>23&&hall.quality>.5)hall.quality=Math.max(.5,hall.quality-.15)}
const surfPixels=(w,h)=>{const pr=Math.min(devicePixelRatio||1,w<700?1.75:2)*hall.quality,most=w<700?1.6e6:4.2e6;return Math.min(pr,Math.sqrt(most/(w*h)))}
// Everything the first picture needs is made ready beforehand, a little at a time, so the page never stands still.
async function surfWarm(scene,run){scene.userData.shiny=hall.shiny;const H=hall.three,see=new Set(),T=new Set();scene.traverse(o=>{for(const x of [].concat(o.material||[])){if(see.has(x))continue;see.add(x);for(const t of x.uniforms?[x.uniforms.map.value,x.uniforms.nmap.value,x.uniforms.lm.value]:[x.map])if(t?.image&&!t.isVideoTexture)T.add(t)}});let t0=performance.now();for(const t of T){H.r.initTexture(t);if(performance.now()-t0>14){await new Promise(r=>setTimeout(r));t0=performance.now();if(run!==hall.run)return}}await Promise.race([H.r.compileAsync(scene,H.cam),waitFor(9000)]).catch(()=>{})}
// ---- plinths, benches and frames in the same light
const surfBox=(key,tex,color,o)=>texOf('sb:'+key,()=>surfMat(tex,color,{box:true,...o}))
// a soft dark patch where something touches a wall or the floor
const surfShadow=()=>texOf('shadow',()=>new X3.MeshBasicMaterial({map:canvasTex(128,128,c=>{c.filter='blur(11px)';c.fillStyle='#000';c.fillRect(26,26,76,76)}),transparent:true,depthWrite:false,opacity:.62,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
function surfShade(g,w,h,x,y,z,flat){const q=new X3.Mesh(texOf('unit',()=>new X3.PlaneGeometry(1,1)),surfShadow());q.scale.set(w,h,1);q.position.set(x,y,z);if(flat)q.rotation.x=-Math.PI/2;q.renderOrder=1;g.add(q);return q}
