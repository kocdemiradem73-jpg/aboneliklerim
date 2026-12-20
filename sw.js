/* Uygulama internetsiz de açılsın diye dosyaları telefonda saklar. Abonelik kayıtlarına dokunmaz. */
const CACHE="aboneliklerim-1", FILES=["./","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  const key=e.request.mode==="navigate"?"./":e.request;
  const fresh=fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(CACHE)).put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(hit=>hit||fresh));
});
