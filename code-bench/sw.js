// Saves every file on the device, so the app opens with no connection.
// Files are stored under their content hash: a new version downloads only what changed,
// and a download that was cut off carries on where it stopped.
// Big languages are optional: their files are saved only when someone asks for that language.
const FILES = {"app.js": ["ced78ab305ea", 40823], "editor.js": ["716fc6c6221b", 7748], "engine.js": ["8def8afc742d", 1628], "fonts/LICENSE-jetbrains-mono.txt": ["b2fe5e898759", 4399], "fonts/LICENSE-lexend.txt": ["5da8505887d0", 4436], "fonts/jetbrains-mono-latin-wght-normal.woff2": ["71994b58182d", 39540], "fonts/lexend-latin-wght-normal.woff2": ["303a46296ab6", 41644], "icon-180.png": ["c5c7d3a0fc32", 4904], "icon-192.png": ["0b76a43a1840", 5337], "icon-512.png": ["59a1afa570aa", 16663], "index.html": ["d7a91ba20a8d", 898], "manifest.webmanifest": ["720d40703387", 311], "packs/javascript/LICENSE-acorn.txt": ["76a876cf886f", 1099], "packs/javascript/acorn.js": ["d8c5a3a2bce3", 119232], "packs/javascript/lessons.js": ["e23bbe74382e", 150411], "packs/javascript/runner.js": ["a3015206dcb0", 35052], "packs/javascript/worker.js": ["44496a522c8e", 745], "packs/python/lessons.js": ["ade130f52a5d", 486187], "packs/python/pyodide/pyodide-lock.json": ["cb18729b18db", 129150], "packs/python/pyodide/pyodide.asm.js": ["8bd8175d6b97", 1255688], "packs/python/pyodide/pyodide.asm.wasm": ["92160102d09f", 10105545], "packs/python/pyodide/pyodide.js": ["11394774b02f", 14913], "packs/python/pyodide/python_stdlib.zip": ["cb5f8d7eae38", 2360738], "packs/python/runner.py": ["351d6ed11b36", 29748], "packs/python/worker.js": ["29ceb6bc6508", 2163], "packs/typescript/LICENSE-acorn.txt": ["76a876cf886f", 1099], "packs/typescript/LICENSE-typescript.txt": ["a7d00bfd5452", 9197], "packs/typescript/NOTICES-typescript.txt": ["1af3c68039c5", 37824], "packs/typescript/acorn.js": ["d8c5a3a2bce3", 119232], "packs/typescript/compiler.js": ["4c989947e8c8", 7996], "packs/typescript/kit-types.js": ["d72032f7cccf", 1745], "packs/typescript/lessons.js": ["d8ee41d1c102", 59995], "packs/typescript/lib.js": ["1dd17adcfb31", 134624], "packs/typescript/runner.js": ["a3015206dcb0", 35052], "packs/typescript/typescript.js": ["125d1ed782fb", 3513956], "packs/typescript/worker.js": ["48e59db4f1fc", 814], "packs.js": ["5cc77c75a8f4", 3934], "stage.js": ["ea972f24f1e6", 8794], "style.css": ["a01e55098248", 15291]};
const OPTIONAL = {}; // pack id -> its files
const ALL = Object.assign({}, FILES, ...Object.values(OPTIONAL));
const STORE = 'bench-files', scope = self.registration.scope;
const key = rel => new URL(rel + '?h=' + ALL[rel][0], scope).href;
const mark = id => new URL('got?' + id, scope).href; // remembers that someone asked for a pack
const tell = async m => (await clients.matchAll({includeUncontrolled: true})).forEach(c => c.postMessage(m));
async function wanted() { // the main files, plus every pack someone asked for
  const store = await caches.open(STORE), all = {...FILES};
  for (const id in OPTIONAL) if (await store.match(mark(id))) Object.assign(all, OPTIONAL[id]);
  return all;
}
async function savedPacks() {
  const store = await caches.open(STORE), have = new Set((await store.keys()).map(r => r.url));
  return Object.keys(OPTIONAL).filter(id => Object.keys(OPTIONAL[id]).every(rel => have.has(key(rel))));
}
const digest = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 12);

async function save(files, progress, lanes = 3) {
  const store = await caches.open(STORE), total = Object.values(files).reduce((a, f) => a + f[1], 0) || 1;
  let done = 0, failed = false;
  const todo = Object.keys(files);
  const one = async () => {
    for (let rel; !failed && (rel = todo.shift());) {
      if (!await store.match(key(rel))) {
        // The hash in the address avoids an old copy from a cache on the way.
        const r = await fetch(new URL(rel + '?v=' + files[rel][0], scope), {cache: 'no-cache'});
        if (!r.ok) throw new Error(rel + ' ' + r.status);
        const buf = await r.arrayBuffer();
        // Never keep a file from another version. Failing here means trying again later.
        if (await digest(buf) !== files[rel][0]) throw new Error(rel + ' is not the expected version');
        await store.put(key(rel), new Response(buf, {headers: {'content-type': r.headers.get('content-type') || 'application/octet-stream'}}));
      }
      done += files[rel][1];
      if (!failed) progress(done / total);
    }
  };
  try { await Promise.all(Array.from({length: lanes}, one)); } catch (e) { failed = true; throw e; }
}
const main = part => tell({t: 'saving', part});
const packs = async () => tell({t: 'packs', saved: await savedPacks()});

self.addEventListener('install', e => e.waitUntil((async () => save(await wanted(), main))()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const store = await caches.open(STORE), keep = new Set([...Object.keys(ALL).map(key), ...Object.keys(OPTIONAL).map(mark)]);
  for (const r of await store.keys()) if (!keep.has(r.url)) await store.delete(r);
  await clients.claim();
  tell({t: 'saved'}); packs();
})()));
self.addEventListener('message', e => {
  const m = e.data;
  if (m === 'update') self.skipWaiting();
  if (m === 'check') e.waitUntil((async () => {
    await packs();
    // The device may have cleared the files. Fetch any that are missing.
    try { await save(await wanted(), main); tell({t: 'saved'}); } catch { tell({t: 'unsaved'}); }
    await packs();
  })());
  if (m.get) e.waitUntil((async () => { // {get: 'rust', needs: ['rust', ...]}
    const files = Object.assign({}, ...m.needs.map(id => OPTIONAL[id] || {})), store = await caches.open(STORE);
    try {
      for (const id of m.needs) if (OPTIONAL[id]) await store.put(mark(id), new Response(''));
      await save(files, part => tell({t: 'pack', id: m.get, part}), 2);
      await packs();
    } catch { tell({t: 'pack', id: m.get, failed: true}); }
  })());
  if (m.drop) e.waitUntil((async () => { // {drop: ['rust']}
    const store = await caches.open(STORE);
    for (const id of m.drop) { await store.delete(mark(id)); for (const rel in OPTIONAL[id]) await store.delete(key(rel)); }
    await packs();
  })());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL(scope);
  if (e.request.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return;
  const rel = decodeURIComponent(u.pathname.slice(base.pathname.length)) || 'index.html';
  if (!ALL[rel]) return;
  e.respondWith((async () => (await (await caches.open(STORE)).match(key(rel))) || fetch(e.request))());
});
