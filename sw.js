// Klinik Takip telefon: baslaticiyi internetsiz acilis icin saklar. Uygulamanin kendisi Supabase'den gelir.
const C='kt-web-3',D=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
/* Bildirimler: uygulama kapaliyken de gelir; dokununca implant hastalari listesi acilir */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.b||'Klinik Takip',{body:d.m||'',icon:'./icon-192.png',lang:'tr',tag:'kt-'+(d.e||'gun'),renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l[0];if(!c)return clients.openWindow('./index.html?ih=1');c.postMessage({ktIh:1});return c.focus()}))});
