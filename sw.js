/* Service worker de la tienda: los pedidos y datos siempre van por la red (en vivo).
   Solo los archivos con huella en el nombre (carpeta a/) se guardan: no cambian nunca. */
const PD_CACHE='pidemas-tienda-a-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(Promise.all([
  self.clients.claim(),
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pidemas-tienda-a-')&&k!==PD_CACHE).map(k=>caches.delete(k))))
])));
/* Fotos de productos, logos y portadas (Supabase · restaurantes): se guardan en el teléfono para no
   descargarlas cada vez. Fotos con nombre único: 30 días. Logos/portadas con nombre fijo: 1 día. */
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  let u;try{u=new URL(r.url)}catch(_){return}
  if(!/\.supabase\.co$/.test(u.hostname)||!/^\/storage\/v1\/object\/public\/restaurantes\//.test(u.pathname))return;
  if(/\/config\//.test(u.pathname)||!/\.(png|jpe?g|webp|gif)$/i.test(u.pathname))return;
  const unico=/[-_]\d{13}\.[a-z]+$/i.test(u.pathname)||/[-_]f\d{13}\.[a-z]+$/i.test(u.pathname);
  const dur=(unico?30:1)*864e5,k=r.url,kt=k+(k.includes('?')?'&':'?')+'__pdt=1';
  e.respondWith((async()=>{
    try{const c=await caches.open('pd-fotos-v1');const hit=await c.match(k);
      if(hit){const tr=await c.match(kt);const t=tr?Number(await tr.text()):0;if(Date.now()-t<dur)return hit}
      const res=await fetch(r);
      if(res&&(res.ok||res.type==='opaque')){c.put(k,res.clone()).catch(()=>{});c.put(kt,new Response(String(Date.now()))).catch(()=>{});
        c.keys().then(ks=>{if(ks.length>900)ks.slice(0,ks.length-800).forEach(q=>c.delete(q))}).catch(()=>{})}
      else if(hit)return hit;
      return res}catch(err){try{const c=await caches.open('pd-fotos-v1');const hit=await c.match(k);if(hit)return hit}catch(_){}return fetch(r)}
  })());
});
self.addEventListener('fetch', e => {
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin)return;
  if(/\/a\/[^/]+-[0-9a-f]{10}\.(js|css|svg|png)$/.test(u.pathname)){
    e.respondWith(caches.open(PD_CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res&&res.ok)c.put(r,res.clone()).catch(()=>{});return res}));
  }
});

/* ===== Avisos del pedido para el cliente (push) ===== */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Pidemás', body: e.data ? e.data.text() : '' }; }
  if (d.rol && d.rol !== 'cliente') return;
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'Pidemás', {
      body: d.body || '',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      tag: d.tag || 'pidemas-pedido',
      renotify: true,
      data: { pedidoId: d.pedidoId || null }
    });
    const list = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => String(c.url || '').startsWith(self.registration.scope) && !/\/(admin|motorizado|negocio)\//.test(c.url));
    list.forEach(c => c.postMessage({ type: 'pd-push-cliente', data: d }));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL('./?ver=pedidos', self.registration.scope).href;
  e.waitUntil((async () => {
    const list = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => String(c.url || '').startsWith(self.registration.scope) && !/\/(admin|motorizado|negocio)\//.test(c.url));
    for (const c of list) { if ('focus' in c) { await c.focus(); c.postMessage({ type: 'pd-abrir-pedidos' }); return; } }
    if (self.clients.openWindow) await self.clients.openWindow(url);
  })());
});
