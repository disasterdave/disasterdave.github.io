/* The game comes from the phone, songs are kept once heard, everything else is fetched fresh when it can be */
const G='ashbell-game',S='ashbell-shell',SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-mask.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(S).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location),p=u.href.startsWith(base.href)?u.pathname.slice(base.pathname.length):null;if(r.method!=='GET'||p===null||p==='version.json'||r.headers.get('range'))return;
  if(p==='game.html'){if(u.search)return;e.respondWith(caches.open(G).then(c=>c.match('game.html')).then(q=>q||fetch(r)));return}
  if(p.startsWith('music/')){e.respondWith(caches.open(G).then(async c=>{const q=await c.match(p);if(q)return q;const f=await fetch(r);if(f.status===200)c.put(p,f.clone()).catch(()=>{});return f}));return}
  e.respondWith(fetch(r).then(f=>{if(f.status===200){const k=f.clone();caches.open(S).then(c=>c.put(r,k)).catch(()=>{})}return f}).catch(()=>caches.match(r,{ignoreSearch:true}).then(q=>q||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
