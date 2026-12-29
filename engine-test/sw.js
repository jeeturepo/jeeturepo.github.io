// Keeps the test page and its engines on the device. Engine files are saved by app.js.
const STORE = 'engine-test';
const PAGE = ['./', 'index.html', 'style.css', 'app.js', 'checks.js', 'files.json', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
const newest = url => fetch(url, {cache: 'no-cache'});
self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(STORE)).addAll(PAGE.map(p => new Request(p, {cache: 'no-cache'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const [url, query] = e.request.url.split('#')[0].split('?');
  if (e.request.method !== 'GET' || !url.startsWith(self.registration.scope)) return;
  if (/^h=/.test(query || '')) return; // app.js downloading a file: straight to the network
  e.respondWith((async () => {
    const store = await caches.open(STORE), saved = await store.match(url, {ignoreVary: true});
    const page = PAGE.includes(url.slice(self.registration.scope.length) || './');
    // Engine files: the saved copy. The page itself: the newest when online, else the saved copy.
    if (saved && !page) return saved;
    try {
      const fresh = await newest(url);
      if (fresh.ok && page) await store.put(url, fresh.clone());
      return fresh;
    } catch (err) {
      if (saved) return saved;
      throw err;
    }
  })());
});
