const cacheName='wonder-island-offline-v1';
const root=new URL('./',self.location).href;
const files=[root, ...['art.js','style.css','game.js','voice.js','game.webmanifest','isle-180.png','isle-192.png','isle-512.png'].map(name=>root+name)];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('wonder-island-offline-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.search)return;
 const item=url.href===root+'index.html'?root:url.origin+url.pathname;
 if(!files.includes(item))return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   const stored=await cache.match(item);
   return stored||fetch(event.request);
 })());
});
