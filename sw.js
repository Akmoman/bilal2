// يتيح فتح التطبيق دون إنترنت: الشبكة أولاً، ثم النسخة المحفوظة
const C='bilal-my2zvyd1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bilal-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate',key=nav?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(key);
  const net=fetch(e.request).then(r=>{if(r.ok&&(!nav||u.pathname===new URL('./',self.registration.scope).pathname||u.pathname.endsWith('/index.html')))c.put(key,r.clone());return r});
  if(!hit)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))])})())});
