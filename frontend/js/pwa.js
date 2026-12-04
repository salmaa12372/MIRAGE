/* ---------- PWA: offline, install, connection status ---------- */
if('serviceWorker' in navigator&&(location.protocol=='https:'||location.hostname=='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const netUp=()=>{const n=$('#net');if(!n)return;const ok=NET.ok;n.innerHTML=netIcon(NET.chk?'chk':ok?'on':'off')+(ok?' Online':' Offline mode');n.title=ok?'Internet reachable':'No internet: the app runs from this device';n.className='pill '+(ok?'p-ok':'offl')};
/* navigator.onLine is true on a LAN/hotspot without internet, so also probe a tiny external resource */
let netTmr=null;const netProbe=async()=>{if(!navigator.onLine){return netSet(false)}NET.chk=true;netUp();let ok=false;try{const c=new AbortController(),t=setTimeout(()=>c.abort(),4000);await fetch('https://www.gstatic.com/generate_204?'+Date.now(),{mode:'no-cors',cache:'no-store',signal:c.signal});clearTimeout(t);ok=true}catch(e){}NET.chk=false;netSet(ok)};
const netSet=ok=>{const was=NET.ok;NET.ok=ok;netUp();if(was&&!ok)toast({s:'info',t:'Offline mode',d:'No internet. The cockpit, checklists, mission planner and map keep running from this device.'});if(!was&&ok)toast({s:'ok',t:'Back online',d:'Uplink restored.'})};
addEventListener('online',netProbe);addEventListener('offline',()=>netSet(false));netUp();netProbe();setInterval(netProbe,15000);
let DIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();DIP=e;$('#inst').hidden=false});
const instApp=async()=>{if(!DIP)return;DIP.prompt();await DIP.userChoice;DIP=null;$('#inst').hidden=true};
