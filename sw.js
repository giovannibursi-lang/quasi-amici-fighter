/* Quasi Amici Fighter: fa funzionare il gioco come app installata. Pagine sempre fresche dalla rete, senza la copia di 10 minuti del browser (con copia di scorta), musica, voci e facce tenute in memoria */
const C='qaf-app-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const page=r.mode==='navigate'||/\.html$|\/$/.test(u.pathname);
  if(page)e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.status===200){const c=y.clone();caches.open(C).then(k=>k.put(r,c))}return y})))});
