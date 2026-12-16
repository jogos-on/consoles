// Rede primeiro (catálogo sempre atualizado); cache só quando estiver sem internet
const C="catalogo-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const k=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())));
});
