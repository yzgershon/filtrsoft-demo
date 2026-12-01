// Existing app installations check this URL. Release the old offline shell when
// the domain starts serving the public project demo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil((async () => {
  const names = await caches.keys();
  await Promise.all(names.filter(name => /^filtrsoft-v\d+-(shell|img)$/.test(name)).map(name => caches.delete(name)));
  await self.registration.unregister();
})()));
