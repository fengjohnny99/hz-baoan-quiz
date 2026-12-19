const key='hz-quiz-assets-2'
const scope=self.registration.scope
const files=['./','./questions-v2.json','./lake.svg','./logo.png','./manifest.webmanifest']
const urls=files.map(file=>new URL(file,scope).href)
async function supply(url) {
 const cache=await caches.open(key)
 const hit=await cache.match(url)
 if(hit)return hit
 const resp=await fetch(url,{cache:url===scope?'no-cache':'force-cache'})
 if(!resp.ok||resp.redirected)throw Error('资源不可用')
 if(url===scope&&!(await resp.clone().text()).includes('questions-v2.json'))throw Error('等待网页更新')
 if(url===urls[1])await resp.clone().json()
 await cache.put(url,resp.clone())
 return resp
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 await Promise.all(urls.slice(0,2).map(supply))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith('hz-quiz-assets-')&&k!==key).map(k=>caches.delete(k)))

})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 if(url.search&&url.search!=='?v=2')return
 url.search=''
 if(url.href===scope+'index.html')url.href=scope
 if(urls.includes(url.href))e.respondWith(supply(url.href).catch(()=>fetch(e.request)))
})
