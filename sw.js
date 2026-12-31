// Newest version when online; the saved copy when there is no signal or the network is slow.
const C='skysnare-v81',FILES=['./','index.html','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('skysnare')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(q,{ignoreSearch:true});
  const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(q,r.clone());return r});
  if(!hit)return net;
  e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),new Promise(done=>setTimeout(()=>done(hit),2500))])}))});
