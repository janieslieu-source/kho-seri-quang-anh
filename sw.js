// Lưu app trên máy để mở được khi mất mạng. Luôn ưu tiên bản mới nhất khi có mạng.
const C='kho-seri-v41';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./exceljs.min.js','./fb/firebase-app-compat.js','./fb/firebase-auth-compat.js','./fb/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(/googleapis\.com|firebaseapp\.com/.test(new URL(r.url).hostname))return; // kho chung: để Firebase tự lo, không lưu tạm
  e.respondWith(fetch(r,(r.mode==='navigate'||/\.html$|\/$/.test(new URL(r.url).pathname))?{cache:'no-cache'}:{}).then(res=>{if(res.ok&&(res.type==='basic'||res.type==='cors')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):undefined))));
});
