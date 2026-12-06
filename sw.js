const C='visitacerta-v4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// com internet: sempre a versao mais nova (e guarda copia); sem internet: usa a copia guardada
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 const nav=req.mode==='navigate';const fresh=new Request(nav?req.url.split('#')[0]:req.url,{cache:'no-store'});
 e.respondWith(fetch(fresh).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(nav?'./index.html':req,cp));}return res;})
  .catch(()=>caches.match(nav?'./index.html':req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));});
