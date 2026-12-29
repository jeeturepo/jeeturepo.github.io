// Saves every file on the device, so the app opens with no connection.
// Files are stored under their content hash: a new version downloads only what changed,
// and a download that was cut off carries on where it stopped.
const FILES = {"app.js": ["92f2e5402ae5", 27599], "editor.js": ["833d3f84cb87", 6463], "engine.js": ["36f740e6e231", 1513], "fonts/LICENSE-jetbrains-mono.txt": ["b2fe5e898759", 4399], "fonts/LICENSE-lexend.txt": ["5da8505887d0", 4436], "fonts/jetbrains-mono-latin-wght-normal.woff2": ["71994b58182d", 39540], "fonts/lexend-latin-wght-normal.woff2": ["303a46296ab6", 41644], "icon-180.png": ["c5c7d3a0fc32", 4904], "icon-192.png": ["0b76a43a1840", 5337], "icon-512.png": ["59a1afa570aa", 16663], "index.html": ["d7a91ba20a8d", 898], "manifest.webmanifest": ["720d40703387", 311], "packs/python/lessons.js": ["41b0b5c6e79b", 112067], "packs/python/pyodide/pyodide-lock.json": ["cb18729b18db", 129150], "packs/python/pyodide/pyodide.asm.js": ["8bd8175d6b97", 1255688], "packs/python/pyodide/pyodide.asm.wasm": ["92160102d09f", 10105545], "packs/python/pyodide/pyodide.js": ["11394774b02f", 14913], "packs/python/pyodide/python_stdlib.zip": ["cb5f8d7eae38", 2360738], "packs/python/runner.py": ["65d17c18a745", 23267], "packs/python/worker.js": ["2195018b0937", 801], "packs.js": ["cc46f8ba225d", 1289], "stage.js": ["ea972f24f1e6", 8794], "style.css": ["498b5619650e", 10973]};
const STORE = 'bench-files';
const key = rel => new URL(rel + '?h=' + FILES[rel][0], self.registration.scope).href;
const total = Object.values(FILES).reduce((a, f) => a + f[1], 0);
const tell = async m => (await clients.matchAll({includeUncontrolled: true})).forEach(c => c.postMessage(m));

async function save() {
  const store = await caches.open(STORE);
  let done = 0;
  const todo = Object.keys(FILES);
  const one = async () => {
    for (let rel; rel = todo.shift();) {
      if (!await store.match(key(rel))) {
        const r = await fetch(new URL(rel, self.registration.scope), {cache: 'no-cache'});
        if (!r.ok) throw new Error(rel + ' ' + r.status);
        await store.put(key(rel), r);
      }
      done += FILES[rel][1];
      tell({t: 'saving', part: done / total});
    }
  };
  await Promise.all([one(), one(), one()]);
}
self.addEventListener('install', e => e.waitUntil(save()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const store = await caches.open(STORE), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await store.keys()) if (!keep.has(r.url)) await store.delete(r);
  await clients.claim();
  tell({t: 'saved'});
})()));
self.addEventListener('message', e => {
  if (e.data === 'update') self.skipWaiting();
  if (e.data === 'check') e.waitUntil((async () => {
    // The device may have cleared the files. Fetch any that are missing.
    try { await save(); tell({t: 'saved'}); } catch { tell({t: 'unsaved'}); }
  })());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), scope = new URL(self.registration.scope);
  if (e.request.method !== 'GET' || u.origin !== scope.origin || !u.pathname.startsWith(scope.pathname)) return;
  const rel = decodeURIComponent(u.pathname.slice(scope.pathname.length)) || 'index.html';
  if (!FILES[rel]) return;
  e.respondWith((async () => (await (await caches.open(STORE)).match(key(rel))) || fetch(e.request))());
});
