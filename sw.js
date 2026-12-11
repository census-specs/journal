/* Service worker de Journal : fonctionne hors ligne. Version générée : 2971662a15 */
const CACHE='journal-2971662a15';
const FILES=["./", "index.html", "manifest.webmanifest", "favicon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "fonts/fonts.css", "fonts/bricolage.woff2", "fonts/caveat.woff2", "fonts/dm-sans.woff2", "fonts/homemade-apple.woff2", "fonts/kalam-300.woff2", "fonts/kalam-400.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('journal-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return; /* ex. l'API Gemini : jamais interceptée ni mise en cache */
  if(r.mode==='navigate'){
    e.respondWith(new Promise(res=>{
      let done=false;const fallback=()=>caches.match('index.html').then(x=>x||caches.match('./'));
      const t=setTimeout(()=>{if(!done){done=true;fallback().then(res)}},2500);
      fetch(r).then(resp=>{if(done)return;done=true;clearTimeout(t);const cp=resp.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));res(resp)}).catch(()=>{if(done)return;done=true;clearTimeout(t);fallback().then(res)});
    }));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(resp=>{if(resp.ok){const cp=resp.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return resp})));
});
