// Guarda o site no aparelho para abrir sem internet. Com internet, a página principal vem sempre da versão mais nova.
const V='bar-f158399712',ARQ=['./','app.js?v=f158399712','archivo.woff2','manifest.webmanifest','icone-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bar-')&&k!=V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
const guarda=async(q,r)=>{if(r.ok){const c=await caches.open(V);await c.put(q,r.clone())}return r};
const achado=q=>caches.match(q);
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.apk'))return;
 if(q.mode=='navigate'){const raiz=new URL('./',location).href;
  e.respondWith((async()=>{const rede=fetch(raiz,{cache:'no-cache'}).then(r=>guarda(raiz,r)),salvo=await achado(raiz);
   if(!salvo)return rede;rede.catch(()=>{});return Promise.race([rede.then(r=>r.ok?r:salvo).catch(()=>salvo),new Promise(f=>setTimeout(f,2500,salvo))])})());return}
 e.respondWith(achado(q).then(r=>r||fetch(q).then(r=>guarda(q,r))))});
