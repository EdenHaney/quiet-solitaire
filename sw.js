// Keeps the whole game on the phone so it opens with no connection.
const CACHE='quiet-solitaire-v4';
const FILES=[
  './','./index.html','./fonts.css','./manifest.webmanifest','./icon-192.png','./icon-512.png',
  "./fonts/Fraunces-italic-0.woff2",
  "./fonts/Fraunces-normal-1.woff2",
  "./fonts/Lora-normal-2.woff2",
  "./fonts/Lora-normal-3.woff2",
  "./fonts/Lora-normal-4.woff2",
  "./fonts/Lora-normal-5.woff2",
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
