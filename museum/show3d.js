// 3D pieces: one drawing routine for the viewer and for the plinths in the hall, and a picture of a model for the lists.
'use strict'
const modelHow={photo:'環繞攝影建模',light:'3D 掃描器',ct:'斷層掃描',ai:'AI 生成，僅供展示',demo:'示範形體，由公式產生，不是掃描'}
async function meshGL(gl,mesh){
 const P=mesh.pos,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<P.length;i++){const k=i%3;if(P[i]<lo[k])lo[k]=P[i];if(P[i]>hi[k])hi[k]=P[i]}
 const mid=lo.map((x,k)=>(x+hi[k])/2),size=Math.hypot(...hi.map((x,k)=>x-lo[k]))/2||1
 if(!gl.meshPr){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram()
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec2 t;uniform mat3 R;uniform vec3 mid;uniform vec3 v;out vec3 w;out vec2 q;void main(){w=R*(p-mid);q=t;gl_Position=vec4(w.xy*v.xy,-w.z*v.z,1.);}`))
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec3 w;in vec2 q;uniform vec3 L,tone;uniform float tex;uniform sampler2D im;out vec4 o;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.z<0.)n=-n;vec3 a=mix(tone,texture(im,q).rgb,tex);float d=max(dot(n,L),0.),f=.5+.5*n.z;vec3 h=normalize(L+vec3(0.,0.,1.));float rim=pow(1.-n.z,3.)*.16;o=vec4(pow(a,vec3(1.15))*(.34*f+1.0*d+rim)+pow(max(dot(n,h),0.),36.)*.16,1.);}`))
  gl.linkProgram(pr);gl.meshPr=pr;gl.meshU={};for(const n of ['R','mid','v','L','tone','tex'])gl.meshU[n]=gl.getUniformLocation(pr,n)}
 const U=gl.meshU,vao=gl.createVertexArray();gl.bindVertexArray(vao);const put=(l,d,k)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,0,0)};put(0,P,3);if(mesh.uv)put(1,mesh.uv,2);gl.bindVertexArray(null)
 const parts=[];for(const g of mesh.groups||[{from:0,count:P.length/3,image:mesh.image}]){let t=null;if(g.image)try{const b=await createImageBitmap(g.image);t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D)}catch{t=null}parts.push({...g,t})}
 return {mid,size,draw(R,v,L){gl.useProgram(gl.meshPr);gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(vao);gl.uniform3fv(U.mid,mid);gl.uniformMatrix3fv(U.R,true,R);gl.uniform3f(U.v,...v);const m=Math.hypot(...L);gl.uniform3f(U.L,L[0]/m,L[1]/m,L[2]/m);for(const g of parts){gl.uniform1f(U.tex,g.t?1:0);gl.uniform3fv(U.tone,g.color||[.60,.62,.60]);if(g.t)gl.bindTexture(gl.TEXTURE_2D,g.t);gl.drawArrays(gl.TRIANGLES,g.from,g.count)}}}
}
const spinOf=(yaw,pitch)=>{const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch);return [a,0,b,b*d,c,-a*d,-b*c,d,a*c]}
const loadMesh=async m=>!m||m.how==='demo'?sampleMesh():meshOf(m.name,await fetch(src(m.file)).then(r=>r.arrayBuffer()))
// ---- one hidden canvas draws every model that stands in the hall
const show3d={gl:null,cv:null,ready:new Map(),last:0}
function show3dGL(){if(show3d.gl)return show3d.gl;const c=show3d.cv=document.createElement('canvas');c.width=594;c.height=840;show3d.gl=c.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});c.addEventListener('webglcontextlost',e=>{e.preventDefault();show3d.gl=null;show3d.ready.clear()});return show3d.gl}
function show3dDraw(M,yaw,pitch=.12){if(M.wild){show3d.out=wildShot(M.T,M,594,show3d.square?594:840,wildYaw(M,yaw),pitch);return}show3d.out=show3d.cv;const gl=show3d.gl,W=594,H=840,k=Math.min(W,H)*.5/M.size;gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);M.draw(spinOf(yaw,pitch),[2*k/W,2*k/H,.4/M.size],[-.5,.75,.72])}
function show3dGet(it){const key=it.id+'/'+(it.model.wild||it.model.file||'demo');let r=show3d.ready.get(key);if(!r){r={M:null};show3d.ready.set(key,r);if(isWild(it)){wildMake(it.model.wild).then(M=>r.M=M).catch(()=>r.bad=true);return r}const gl=show3dGL();if(gl)loadMesh(it.model).then(m=>meshGL(gl,m)).then(M=>r.M=M).catch(()=>r.bad=true)}return r}
// A still of the model, so that it has a face in lists and on the globe.
async function modelStill(mesh){const gl=show3dGL();if(!gl)return '';const M=await meshGL(gl,mesh);show3dDraw(M,.4);const c=document.createElement('canvas');c.width=594;c.height=840;const x=c.getContext('2d'),g=x.createRadialGradient(297,380,40,297,420,620);g.addColorStop(0,'#4a4b4e');g.addColorStop(1,'#151618');x.fillStyle=g;x.fillRect(0,0,594,840);x.drawImage(show3d.cv,0,0);return keepBlob(await new Promise(r=>c.toBlob(r,'image/jpeg',.88)))}
const isSolid=it=>!!it.model&&it.face==='model'
