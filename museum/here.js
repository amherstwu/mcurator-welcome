// Which country the visitor is in, read from the network address: no permission question, and it follows a VPN.
// Only the two-letter country code is used. Nothing is stored and the address itself is not read by this page.
'use strict'
const here={code:'',at:0}
const hereAsk=[['https://www.cloudflare.com/cdn-cgi/trace',t=>/^loc=([A-Z]{2})$/m.exec(t)?.[1]],['https://api.country.is/',t=>JSON.parse(t).country]]
async function hereFind(){for(const [u,read] of hereAsk)try{const c=read(await (await fetch(u,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})).text());if(/^[A-Z]{2}$/.test(c||'')&&!/^(XX|T1)$/.test(c))return c}catch{}return ''}
function hereDraw(){const b=$('here'),g=here.code&&(regions.all.land||[]).find(g=>g.id===here.code);b.hidden=!here.code;if(!here.code)return;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg><span></span>';b.querySelector('span').textContent='你在'+landName(here.code);b.disabled=!g}
// The globe turns to the first country found, unless the visitor has already begun to use it. When the country really changes
// (a journey, a VPN) it always turns, and a selected "own country" moves along.
function hereShow(was){hereDraw();const g=regions.all.land.find(g=>g.id===here.code);if(!g||!G)return;G.hint=regionView(g);if(view!=='world'||past.t)return;const s=$('country');if(was&&s.value===was&&regions.unit==='land'){s.value=here.code;countryPick()}else if(!s.value&&(was||!G.used))G.face(...G.hint)}
async function hereLook(){if(here.busy)return false;here.busy=true;here.at=Date.now();const c=await hereFind();here.busy=false;if(!c)return false;if(c!==here.code){const was=here.code;here.code=c;hereShow(was)}return true}
// Looks again whenever the visitor may have moved: back to this window, or a new network. A VPN takes some seconds to switch
// and lookups fail meanwhile, so each time it looks three times.
function hereAgain(){if(document.hidden||Date.now()-here.at<2000)return;here.next?.forEach(clearTimeout);hereLook();here.next=[4000,11000].map(t=>setTimeout(hereLook,t))}
function hereSetup(){$('here').onclick=()=>{if(regions.unit!=='land')unitSet('land');$('country').value=here.code;countryPick();hereAgain()}
 hereLook().then(ok=>{if(!ok){here.at=0;hereAgain()}});document.addEventListener('visibilitychange',hereAgain);for(const e of ['focus','online'])addEventListener(e,hereAgain);navigator.connection?.addEventListener?.('change',hereAgain)}
