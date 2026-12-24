// Regions of the shared globe: countries, continents (UN M49 groups) and tectonic plates. Touch one and its outline lights up.
'use strict'
const regions={unit:'land',all:{},hover:null}
const unitName={land:'國家',cont:'洲',plate:'板塊'}
const continents={AF:['非洲','DZ AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW EH RE'],AN:['南極洲','AQ'],AS:['亞洲','AF AM AZ BH BD BT BN KH CN CY GE HK IN ID IR IQ IL JP JO KZ KP KR KW KG LA LB MY MV MN MM NP OM PK PS PH QA SA SG LK SY TW TJ TH TL TR TM AE UZ VN YE'],EU:['歐洲','AL AD AT BY BE BA BG HR CZ DK EE FI FR DE GR HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA SJ'],NA:['北美洲','AG BS BB BZ CA CR CU DM DO SV GD GT HT HN JM MX NI PA KN LC VC TT US GL PR GP MQ'],OC:['大洋洲','AU FJ KI MH FM NR NZ PW PG WS SB TO TV VU NC'],SA:['南美洲','AR BO BR CL CO EC GY PY PE SR UY VE GF FK']}
const contOf={};for(const k in continents)for(const c of continents[k][1].split(' '))contOf[c]=k
const toXYZ=(lo,la,o)=>{const a=la*Math.PI/180,b=lo*Math.PI/180;o.push(Math.cos(a)*Math.cos(b),Math.cos(a)*Math.sin(b),Math.sin(a))}
// Steps of 1/1000 degree become degrees (for touching) and unit vectors (for drawing); long edges get points in between.
function ringOf(r){const p=[],v=[];let x=0,y=0,w=999,s=99,e=-999,n=-99,A=0;for(let k=0;k<r.length;k+=2){x+=r[k];y+=r[k+1];const lo=x/1000,la=y/1000;p.push(lo,la);w=Math.min(w,lo);e=Math.max(e,lo);s=Math.min(s,la);n=Math.max(n,la)}
 for(let i=0;i<p.length;i+=2){const j=(i+2)%p.length,m=Math.max(1,Math.ceil(Math.max(Math.abs(p[j]-p[i]),Math.abs(p[j+1]-p[i+1]))/2));A+=p[i]*p[j+1]-p[j]*p[i+1];for(let q=0;q<m;q++)toXYZ(p[i]+(p[j]-p[i])*q/m,p[i+1]+(p[j+1]-p[i+1])*q/m,v)}
 return {p,v,box:[w,s,e,n],area:Math.abs(A/2)*Math.max(.05,Math.cos((s+n)/2*Math.PI/180))}}
const inRing=(r,lo,la)=>{const [w,s,e,n]=r.box,p=r.p;if(lo<w||lo>e||la<s||la>n)return false;let hit=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>la)!==(p[j+1]>la)&&lo<(p[j]-p[i])*(la-p[i+1])/(p[j+1]-p[i+1])+p[i])hit=!hit;return hit}
const inRegion=(g,la,lo)=>g.rings.some(r=>inRing(r,lo,la))
function regionsMake(world,plates){
 const land=Object.entries(world).map(([id,[,...r]])=>({id,name:landName(id),rings:r.map(ringOf)})).filter(g=>g.rings.length)
 const far=(c,r)=>c==='EU'&&(r.box[1]<26||r.box[0]<-33&&r.box[2]<-33)
 regions.all={land,cont:Object.entries(continents).map(([id,[name]])=>({id,name,rings:land.filter(g=>contOf[g.id]===id).flatMap(g=>g.rings).filter(r=>!far(id,r))})),plate:plates.map(p=>({id:p.id,name:p.name,rings:p.r.map(ringOf)}))}
 for(const u in regions.all)for(const g of regions.all[u]){g.top=Math.max(...g.rings.map(r=>r.area));g.sum=g.rings.reduce((a,r)=>a+r.area,0)}
}
// A small country inside a larger outline wins; just off a coast still counts as that country.
function regionAt(la,lo){let b=null;for(const g of regions.all[regions.unit]||[])if((!b||g.sum<b.sum)&&inRegion(g,la,lo))b=g;return b}
const regionBy=(unit,id)=>(regions.all[unit]||[]).find(g=>String(g.id)===String(id))||null
const inUnit=(g,la,lo,land)=>regions.unit==='plate'?inRegion(g,la,lo):regions.unit==='cont'?contOf[land]===g.id:land===g.id
function regionFinds(g){return {mine:finds.filter(f=>inUnit(g,f.la,f.lo,borders.of[f.i])),own:state.records.concat(state.items.filter(i=>i.open&&i.lat!=null)).filter(r=>inUnit(g,r.lat,r.lon,r.land||inLand(r.lat,r.lon)))}}
// Centre and reach of the main pieces, measured on the sphere so that the date line and the poles need no special case.
function regionView(g){let x=0,y=0,z=0;const main=g.rings.filter(r=>r.area>g.top*.2);for(const r of main){let a=0,b=0,c=0;for(let i=0;i<r.v.length;i+=3){a+=r.v[i];b+=r.v[i+1];c+=r.v[i+2]}const k=r.area/(r.v.length/3);x+=a*k;y+=b*k;z+=c*k}
 const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;let m=1;for(const r of main)for(let i=0;i<r.v.length;i+=3)m=Math.min(m,r.v[i]*x+r.v[i+1]*y+r.v[i+2]*z)
 const span=Math.acos(Math.max(-1,m))*360/Math.PI;return [Math.asin(z)*180/Math.PI,Math.atan2(y,x)*180/Math.PI,Math.min(12,Math.max(.95,46/Math.max(span,5)))]}
function unitSet(u){regions.unit=u;regions.hover=null;$('unit').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===u));$('landLabel').textContent=u==='land'?'我的國家':unitName[u]
 // Taiwan first, then the countries of each continent; one long list in stroke order hides everything.
 const opts=l=>l.map(g=>[g.id,g.name]).sort((a,b)=>a[1].localeCompare(b[1],'zh-Hant')).map(([c,n])=>'<option value="'+c+'">'+n+'</option>').join('')
 $('country').innerHTML='<option value="">全世界</option>'+(u!=='land'?opts(regions.all[u]):opts(regions.all.land.filter(g=>g.id==='TW'))+['AS','OC','EU','AF','NA','SA','AN'].map(k=>'<optgroup label="'+continents[k][0]+'">'+opts(regions.all.land.filter(g=>g.id!=='TW'&&contOf[g.id]===k))+'</optgroup>').join(''));$('plateNote').hidden=u!=='plate';countryPick()}
