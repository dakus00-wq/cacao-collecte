/* Service worker : application et cartes disponibles sans réseau */
const SHELL='shell-v1',TUILES='tuiles-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='tile.openstreetmap.org'){
  e.respondWith(caches.open(TUILES).then(async c=>{const m=await c.match(r.url);if(m)return m;
   try{const n=await fetch(r.url,{mode:'no-cors'});c.put(r.url,n.clone());return n}catch(x){return Response.error()}}));return}
 if(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname==='cdnjs.cloudflare.com'){
  e.respondWith(caches.open(SHELL).then(async c=>{
   try{const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}
   catch(x){const m=await c.match(r,{ignoreSearch:true});return m||(r.mode==='navigate'?c.match(location.pathname.replace(/[^/]*$/,'')+'index.html')||c.match('./'):Response.error())}}))}
});
