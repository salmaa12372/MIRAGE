const V='mirage-v6',A=['./','index.html','css/style.css','css/modules.css','js/core.js','js/pages.js','js/simulation.js','js/render.js','js/assistant.js','js/cockpit.js','js/checklist.js','js/mission.js','js/roads.js','images/logo.svg','js/robot.js','js/object.js','images/img.png','js/pwa.js','js/router.js','manifest.json','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||!/^https?:$/.test(u.protocol))return;
if(u.hostname=='www.gstatic.com')return; /* connectivity probe must hit the network */
e.respondWith(fetch(q).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(h=>h||(q.mode=='navigate'?caches.match('index.html'):Response.error()))))});
