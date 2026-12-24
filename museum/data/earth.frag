precision highp float;
varying vec2 sceneUV;
uniform sampler2D land,cloud,detail,dem,baked,ground;
uniform float bake,bakeW;
uniform vec4 era,eraT,chA,chB;
uniform vec2 ice;
uniform vec3 rot,lens,at;
uniform vec4 view;
const float TAU=6.28318530718;
// PALEOMAP PaleoDEM slices, four per RGBA tile of a 4 x 4 sheet; returns metres.
float demAt(vec2 uv){
 vec2 q=vec2(fract(uv.x),clamp(uv.y,.002,.998))*.25;
 q.x=clamp(q.x,.5/2048.,.25-.5/2048.);
 float a=dot(texture2D(dem,q+eraT.xy),chA),b=dot(texture2D(dem,q+eraT.zw),chB);
 float s=(mix(a,b,era.z)*255.-128.)/127.;
 return sign(s)*s*s*7000.;
}
float hash3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vnoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
}
// The close view of an ancient map. One of its pixels is some 10 km wide, so enlarged it turns to blocks. Here the coast is
// drawn again at screen sharpness along the same line, give or take half a pixel of the map, and the ground gets a finer
// relief that grows with the zoom. It is texture, not data: the source grid itself has cells of some 22 km.
float hash4(vec3 p){p=fract(mod(p,289.)*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float cnoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(hash4(i),hash4(i+vec3(1,0,0)),f.x),mix(hash4(i+vec3(0,1,0)),hash4(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash4(i+vec3(0,0,1)),hash4(i+vec3(1,0,1)),f.x),mix(hash4(i+vec3(0,1,1)),hash4(i+vec3(1,1,1)),f.x),f.y),f.z);
}
// Real ground of today (tools/ground-near.py): bare, steppe, woodland. Laid on from three sides, so it has no seam.
vec3 groundAt(vec3 q,vec3 P){
 vec3 w=P*P*P*P;w/=w.x+w.y+w.z;
 return texture2D(ground,q.yz).rgb*w.x+texture2D(ground,q.zx+.37).rgb*w.y+texture2D(ground,q.xy+.71).rgb*w.z-.5;
}
vec3 bakedSmooth(vec2 uv,vec2 S){ // cubic B-spline from four bilinear reads: no blocks
 vec2 t=uv*S-.5,f=fract(t),i=t-f,f2=f*f,f3=f2*f;
 vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3;
 vec2 a=(i-.5+w1/g0)/S,b=(i+1.5+w3/g1)/S;
 return (texture2D(baked,a).rgb*g0.x+texture2D(baked,vec2(b.x,a.y)).rgb*g1.x)*g0.y+(texture2D(baked,vec2(a.x,b.y)).rgb*g0.x+texture2D(baked,b).rgb*g1.x)*g1.y;
}
vec4 bakedNear(vec2 uv,vec3 P,float lat,float mag){ // colour, and how much of it is land
 vec2 S=vec2(bakeW,bakeW*.5);float k=bakeW/TAU;vec3 q=P*k;
 vec2 w=vec2(cnoise(q*.55)-.5,cnoise(q*.55+41.)-.5)*1.1+vec2(cnoise(q*1.3+7.)-.5,cnoise(q*1.3+83.)-.5)*.62+vec2(cnoise(q*3.1+19.)-.5,cnoise(q*3.1+61.)-.5)*.3+vec2(cnoise(q*7.3+3.)-.5,cnoise(q*7.3+29.)-.5)*.07;
 vec2 at=uv+w*vec2(1./max(cos(lat),.15),1.)/S;
 vec3 c=bakedSmooth(at,S);float s=c.b-c.r-.13,dry=1.-smoothstep(-.17/mag,.17/mag,s);
 // Each side takes its colour only from its own kind of ground, so no mixed rim is left between them.
 vec3 A=vec3(0.),B=vec3(0.);float a=.0001,b=.0001;
 for(int i=0;i<8;i++){float n=float(i),r=i<4?1.1:2.2,x=n*1.5708+(i<4?.4:1.2);vec3 o=texture2D(baked,at+vec2(cos(x),sin(x))*r/S).rgb;float m=1.-smoothstep(.05,.2,o.b-o.r),g=i<4?1.:.4;A+=o*m*g;a+=m*g;B+=o*(1.-m)*g;b+=(1.-m)*g;}
 float in_=1.-smoothstep(-.09,.0,s),out_=smoothstep(.0,.09,s);
 vec3 L=mix(a>.1?A/a:c,c,in_),W=mix(b>.1?B/b:c,c,out_);
 vec3 g=groundAt(q*(2.3/512.),P)*1.0+groundAt(q.yzx*(7.1/512.)+.23,P.yzx)*.75;
 float lum=dot(L,vec3(.4,.5,.1)),wood=smoothstep(.26,.12,lum),bare=smoothstep(.0,.10,L.r-L.g+.02);
 float tone=mix(mix(g.g,g.r,bare),g.b,wood);
 L*=exp(tone*1.25);L=mix(L,L*vec3(.84,1.02,.78),smoothstep(.05,-.3,tone)*.45);
 W*=1.+g.g*.10;
 return vec4(mix(W,L,dry),dry);
}
void main(){
 vec2 p=(sceneUV*view.xy-view.zw)/lens.x;
 p.y=-p.y;
 float d=length(p);
 float ratio=lens.x*lens.z;
 float edge=(d-1.)*ratio;
 vec3 L=normalize(vec3(.64,.58,.59));
 // The limb is blended over about two screen pixels, whatever the canvas scale: globe inside, halo outside, both premultiplied.
 float out_=max(edge,0.);
 float shine=clamp(dot(p,L.xy)+.57,.16,1.);
 float glow=(.52*exp(-out_/(ratio*.016+1.))+.13*exp(-out_/(ratio*.12+1.)))*shine;
 vec4 halo=vec4(vec3(.37,.78,1.)*glow,glow);
 float soft=max(1.5,lens.z*1.15);
 if(edge>soft){gl_FragColor=halo;return;}
 p/=max(1.,d*1.00001);d=min(d,1.);
 float z=sqrt(max(0.,1.-d*d));vec3 n=vec3(p,z);
 float c=cos(rot.y),s=sin(rot.y);
 vec2 uv=vec2(.5+(atan(p.x,z*c-p.y*s)+rot.x)/TAU,.5-2.*asin(clamp(p.y*c+z*s,-1.,1.))/TAU);
 vec2 fine=vec2(fract(uv.x-at.x)*4.,(uv.y-at.y)*2.);
 vec2 margin=min(fine,1.-fine);
 float blend=smoothstep(.008,.086,min(margin.x,margin.y))*at.z;
 vec3 a=mix(texture2D(land,uv).rgb,texture2D(detail,fine).rgb,blend);
 float v=texture2D(cloud,uv+vec2(rot.z*.00014,0.)).r;
 float water=smoothstep(.03,.17,a.b-a.r);
 vec3 albedo=mix(a*vec3(1.045,1.105,1.05),vec3(.025,.151,.245)+a*.50,.55*water);
 if(era.x>0.){
  float lo=(uv.x-.5)*TAU,la=(.5-uv.y)*3.14159265,lat=la*57.2958;
  vec3 P=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la));
  vec3 paleo=vec3(0.);float landm=0.;
  if(bake<.999){
  float m=demAt(uv);
  vec2 px=vec2(1./2048.,1./1024.);
  float ex=demAt(uv+vec2(px.x,0.))-demAt(uv-vec2(px.x,0.)),ey=demAt(uv-vec2(0.,px.y))-demAt(uv+vec2(0.,px.y));
  // Bays and headlands below the grid size: the coast shifts by a fraction of a cell, however steep it is.
  float ragged=(vnoise(P*17.)-.5)*1.1+(vnoise(P*41.)-.5)*.8+(vnoise(P*97.)-.5)*.5+(vnoise(P*230.)-.5)*.3;
  m+=ragged*min(length(vec2(ex/(cos(la)+.15),ey))*1.25+14.,900.)*exp(-abs(m)/900.);
  vec3 nrm=normalize(vec3(-ex/(cos(la)+.05),-ey,2600.));
  float relief=clamp(.80+.62*dot(nrm,normalize(vec3(-.55,.6,.58)))-.62*.58,.42,1.35);
  float fine=vnoise(P*38.)*.6+vnoise(P*130.)*.4;
  float A=abs(lat);
  // Climate belts by palaeolatitude; no land plants before the Silurian-Devonian.
  vec3 g=vec3(.085,.18,.055);
  g=mix(g,vec3(.33,.34,.15),smoothstep(6.,14.,A));
  g=mix(g,vec3(.72,.60,.41),smoothstep(17.,25.,A));
  g=mix(g,vec3(.19,.27,.11),smoothstep(31.,40.,A));
  g=mix(g,vec3(.12,.19,.10),smoothstep(52.,60.,A));
  g=mix(g,vec3(.42,.41,.35),smoothstep(64.,72.,A));
  g=mix(vec3(.53,.38,.27),g,1.-smoothstep(388.,440.,era.y));
  g*=.84+.32*fine;
  g=mix(g,vec3(.43,.36,.27)*(.9+.2*fine),smoothstep(500.,1900.,m));
  g=mix(g,vec3(.55,.52,.49)*(.9+.2*fine),smoothstep(2100.,3500.,m));
  g=mix(g,vec3(.9,.92,.95),smoothstep(3700.,5000.,m));
  float icy=max(smoothstep(ice.x+3.,ice.x-3.,lat),smoothstep(ice.y-3.,ice.y+3.,lat));
  g=mix(g,vec3(.86,.9,.95)*(.94+.08*fine),icy);
  float dpt=-m;
  vec3 sea=mix(vec3(.13,.39,.46),vec3(.06,.24,.37),smoothstep(20.,260.,dpt));
  sea=mix(sea,vec3(.014,.072,.185),smoothstep(700.,4200.,dpt))*(.92+.16*vnoise(P*60.));
  landm=smoothstep(-12.,12.,m);
  paleo=mix(sea,g*relief,landm);
  }
  if(bake>0.){ // the detailed map of the nearest age, once the slider rests
   float mag=lens.x*lens.z*TAU/max(bakeW,1.),big=bakeW>0.?smoothstep(1.2,2.2,mag):0.;
   vec3 b=texture2D(baked,uv).rgb;
   float grain=(vnoise(P*420.)-.5)*.6+(vnoise(P*980.)-.5)*.4; // finer than the map, for the close view
   b*=1.+grain*(.10+.22*lens.y);
   float dry=1.-smoothstep(.07,.2,b.b-b.r);
   if(big>0.){vec4 k=bakedNear(uv,P,la,mag);b=mix(b,k.rgb,big);dry=mix(dry,k.a,big);}
   landm=mix(landm,dry,bake);
   paleo=mix(paleo,b*1.06,bake);
  }
  albedo=mix(albedo,paleo,era.x);
  water=mix(water,1.-landm,era.x);
 }
 v*=1.-.5*era.x;
 float day=smoothstep(-.54,.83,dot(n,L));
 float spec=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),34.);
 float floorLight=mix(.19+day*1.04,1.01,lens.y*.77);
 vec3 color=albedo*floorLight+vec3(.42,.53,.55)*spec*water*(1.-lens.y)*.58;
 color=mix(color,vec3(.985,1.,1.)*(.24+.79*day),clamp(v*(.67-.45*lens.y),0.,.8));
 color+=vec3(.01,.032,.05)+vec3(.11,.51,.7)*pow(1.-z,3.4)*(.32+.98*day);
 vec2 grid=abs(fract(uv*vec2(24.,12.)+.5)-.5);
 color+=vec3(.23,.64,.7)*.095*(1.-smoothstep(.001,.017,min(grid.x,grid.y)))*z*(1.-.72*lens.y);
 color+=vec3(.30,.60,.78)*pow(1.-z,6.)*(.24+.40*day);
 gl_FragColor=mix(vec4(min(color,1.),1.),halo,smoothstep(-soft,soft,edge));
}
