const CACHE='tip-calculator-v4';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()]));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.url.includes('api.frankfurter.dev'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(r);
 if(cached){if(r.mode==='navigate'){fetch(r).then(resp=>{if(resp.ok)c.put(r,resp.clone())}).catch(()=>{});}return cached;}
 try{const resp=await fetch(r);if(resp.ok||resp.type==='opaque')c.put(r,resp.clone()).catch(()=>{});return resp;}catch(err){if(r.mode==='navigate')return (await c.match('./index.html'))||Response.error();return Response.error();}
 })());
});
