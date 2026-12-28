const C='shamba-v1',F=['./','index.html','manifest.json','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
const net=fetch(q).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||net))});
