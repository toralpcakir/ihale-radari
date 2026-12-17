const C='ihale-v5',A=['./','index.html','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url.split('?')[0];e.respondWith(fetch(e.request.mode==='navigate'||/\/(index\.html|data\.json)?$/.test(u)?new Request(e.request.url,{cache:'no-store'}):e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(u,k));return r}).catch(()=>caches.match(u)))});
