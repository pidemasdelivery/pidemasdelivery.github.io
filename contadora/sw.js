/* Pidemás · Contabilidad: avisos push (vencimientos, pagos, registros) y app instalable. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'Pidemás', body: e.data ? e.data.text() : '' }; }
  if (d.rol && d.rol !== 'contadora') return;
  e.waitUntil((async () => {
    const list = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => String(c.url || '').startsWith(self.registration.scope));
    list.forEach(c => c.postMessage({ type: 'pd-push', data: d }));
    await self.registration.showNotification(d.title || 'Pidemás · Contabilidad', {
      body: d.body || '', icon: '/icon-192.png', badge: '/admin/badge-96.png',
      tag: d.tag || 'pd-conta', renotify: true, requireInteraction: true, vibrate: [300, 120, 300], data: { url: self.registration.scope }
    });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => String(c.url || '').startsWith(self.registration.scope));
    for (const c of list) { c.postMessage({ type: 'pd-recargar' }); if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow(self.registration.scope);
  })());
});
self.addEventListener('fetch', () => {});
