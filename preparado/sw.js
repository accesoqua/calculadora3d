// Abre al instante con lo guardado y actualiza por atras. Nunca guarda datos de pedidos.
const C='preparado-1',ES=u=>u.origin===location.origin||u.pathname==='/functions/v1/preparado-js'||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!ES(u))return;
 e.respondWith(caches.open(C).then(async c=>{const k=e.request.mode==='navigate'?'./':e.request,v=await c.match(k),n=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(v){e.waitUntil(n.catch(()=>{}));return v}return n}))});
