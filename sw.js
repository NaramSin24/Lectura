// Guarda la app en el móvil para que abra sin cobertura. Cambia VERSION al publicar cambios.
const VERSION='lecturas-v6';
const FILES=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png','./lib/zxing.min.js'];
const PORTADAS='lecturas-portadas';
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==PORTADAS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  // Portadas: se guardan la primera vez para verlas sin conexión
  if(/books\.google|googleusercontent|covers\.openlibrary|mzstatic/.test(u.hostname)&&!u.pathname.startsWith('/books/v1')){
    e.respondWith(caches.open(PORTADAS).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res}))));return}
  if(u.origin!==location.origin)return; // búsquedas de libros: siempre por internet
  // La app: primero internet (para recibir mejoras); sin conexión, la copia guardada
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
