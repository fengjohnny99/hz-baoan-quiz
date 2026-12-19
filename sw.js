const key="hz-quiz-assets-1"
self.addEventListener("install",e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./lake.svg","./logo.png","./manifest.webmanifest"]))))
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()))
self.addEventListener("fetch",e=>{
 const req=e.request
 if(req.method!=="GET"||!req.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(req).then(resp=>{
   if(resp.ok&&!resp.redirected){const copy=resp.clone();caches.open(key).then(c=>c.put(req,copy))}
   return resp
 }).catch(()=>caches.match(req)))
})
