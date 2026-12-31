const C='finanze-28',F=['./','index.html','manifest.webmanifest','icona-anello-180.png','icona-anello-512.png','pdf.js','pdf.worker.js'];
const XL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('finanze-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||u.startsWith(XL)))return;
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
