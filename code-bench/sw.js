// Saves every file on the device, so the app opens with no connection.
// Files are stored under their content hash: a new version downloads only what changed,
// and a download that was cut off carries on where it stopped.
// Big languages are optional: their files are saved only when someone asks for that language.
const FILES = {"NOTICES.txt": ["8069e7b0930e", 822], "app.js": ["895800cd41c2", 76413], "ask.js": ["1df887c71b13", 38707], "editor.js": ["716fc6c6221b", 7748], "engine.js": ["8def8afc742d", 1628], "fonts/LICENSE-jetbrains-mono.txt": ["b2fe5e898759", 4399], "fonts/LICENSE-lexend.txt": ["5da8505887d0", 4436], "fonts/jetbrains-mono-latin-wght-normal.woff2": ["71994b58182d", 39540], "fonts/lexend-latin-wght-normal.woff2": ["303a46296ab6", 41644], "icon-180.png": ["c5c7d3a0fc32", 4904], "icon-192.png": ["0b76a43a1840", 5337], "icon-512.png": ["59a1afa570aa", 16663], "index.html": ["f7ce1c50df0b", 994], "manifest.webmanifest": ["720d40703387", 311], "move.js": ["569caf0d5878", 7786], "packs/c/lessons.js": ["199871fcb17c", 248486], "packs/cpp/lessons.js": ["10eab031dffa", 207935], "packs/javascript/LICENSE-acorn.txt": ["76a876cf886f", 1099], "packs/javascript/acorn.js": ["d8c5a3a2bce3", 119232], "packs/javascript/lessons.js": ["8b3110a3eb17", 186277], "packs/javascript/runner.js": ["a3015206dcb0", 35052], "packs/javascript/worker.js": ["44496a522c8e", 745], "packs/python/digits.bin": ["68aea062d35a", 116805], "packs/python/lessons.js": ["9ebc1e174a0d", 1314156], "packs/python/pyodide/numpy-2.0.2-cp312-cp312-pyodide_2024_0_wasm32.whl": ["ebb61241d962", 3061133], "packs/python/pyodide/pyodide-lock.json": ["cb18729b18db", 129150], "packs/python/pyodide/pyodide.asm.js": ["8bd8175d6b97", 1255688], "packs/python/pyodide/pyodide.asm.wasm": ["92160102d09f", 10105545], "packs/python/pyodide/pyodide.js": ["11394774b02f", 14913], "packs/python/pyodide/python_stdlib.zip": ["cb5f8d7eae38", 2360738], "packs/python/runner.py": ["84c793483b46", 62015], "packs/python/torch.py": ["c234d91306bf", 74777], "packs/python/worker.js": ["95a124bc952d", 3104], "packs/rust/lessons.js": ["32c40facffe4", 378935], "packs/typescript/LICENSE-acorn.txt": ["76a876cf886f", 1099], "packs/typescript/LICENSE-typescript.txt": ["a7d00bfd5452", 9197], "packs/typescript/NOTICES-typescript.txt": ["1af3c68039c5", 37824], "packs/typescript/acorn.js": ["d8c5a3a2bce3", 119232], "packs/typescript/compiler.js": ["4c989947e8c8", 7996], "packs/typescript/kit-types.js": ["d72032f7cccf", 1745], "packs/typescript/lessons.js": ["1d545ce272a2", 73260], "packs/typescript/lib.js": ["1dd17adcfb31", 134624], "packs/typescript/runner.js": ["a3015206dcb0", 35052], "packs/typescript/typescript.js": ["125d1ed782fb", 3513956], "packs/typescript/worker.js": ["48e59db4f1fc", 814], "stage.js": ["ea972f24f1e6", 8794], "style.css": ["665ea17f4791", 23282], "tutor.js": ["657dfd413ce3", 1717], "packs.js": ["76944fe594d2", 8622]};
const OPTIONAL = {"c": {"packs/c/LICENSES.txt": ["0c581bbf96df", 37559], "packs/c/c.tar.gz": ["360f3d3891e5", 547290], "packs/c/clang.js": ["459c69e8cd46", 115193], "packs/c/engine.js": ["88f9f7e87980", 55339], "packs/c/llvm.core.wasm.gz": ["a5f57d1b746f", 22646455], "packs/c/llvm.core2.wasm.gz": ["154f3f3857bd", 13932], "packs/c/llvm.core3.wasm.gz": ["a82ef6752ddb", 1599], "packs/c/llvm.core4.wasm.gz": ["fed2a1bc92dc", 478], "packs/c/worker.js": ["79e9a4ab290c", 661]}, "cpp": {"packs/cpp/cpp.tar.gz": ["edf18bcfd2b6", 15264020], "packs/cpp/worker.js": ["b45347500c6e", 699]}, "rust": {"packs/rust/LICENSES.txt": ["0e78e47fb717", 3268], "packs/rust/kit.js": ["3a6d7be6db5f", 57970], "packs/rust/kit.rs": ["d1adc1bd22af", 979], "packs/rust/miri/files.json": ["d63000ec8d7b", 3412], "packs/rust/miri/libaddr2line-8661fb94e2132ec9.rlib.gz.bin": ["b53612f7eef1", 415], "packs/rust/miri/libaddr2line-8661fb94e2132ec9.rmeta.gz.bin": ["980eb40991b1", 184837], "packs/rust/miri/libadler2-c4804cf132012b37.rlib.gz.bin": ["3e5c90709a1d", 407], "packs/rust/miri/libadler2-c4804cf132012b37.rmeta.gz.bin": ["cb225820d454", 18395], "packs/rust/miri/liballoc-0dd1d5b5de5bcbd2.rlib.gz.bin": ["96753585642f", 403], "packs/rust/miri/liballoc-0dd1d5b5de5bcbd2.rmeta.gz.bin": ["79be33e387a0", 2805994], "packs/rust/miri/libcfg_if-4a02f4d21bd0bcf8.rlib.gz.bin": ["118a346a1efd", 411], "packs/rust/miri/libcfg_if-4a02f4d21bd0bcf8.rmeta.gz.bin": ["0bbcff14a805", 3180], "packs/rust/miri/libcompiler_builtins-64a5dc4b1b8ba18d.rlib.gz.bin": ["d100bf0a2dcc", 405], "packs/rust/miri/libcompiler_builtins-64a5dc4b1b8ba18d.rmeta.gz.bin": ["368ecf809579", 1928166], "packs/rust/miri/libcore-abaeb9e12155b13e.rlib.gz.bin": ["d65708b8a155", 405], "packs/rust/miri/libcore-abaeb9e12155b13e.rmeta.gz.bin": ["d72b370457f1", 19682146], "packs/rust/miri/libgimli-22424f6c5325a455.rlib.gz.bin": ["b4184741ec86", 404], "packs/rust/miri/libgimli-22424f6c5325a455.rmeta.gz.bin": ["c6cbfb979ce3", 2440468], "packs/rust/miri/libhashbrown-3b30fd44fd67f96f.rlib.gz.bin": ["64df688c8f5d", 414], "packs/rust/miri/libhashbrown-3b30fd44fd67f96f.rmeta.gz.bin": ["2b28e476acfe", 572575], "packs/rust/miri/liblibc-7c5207cab594778e.rlib.gz.bin": ["a4c4a58963b2", 407], "packs/rust/miri/liblibc-7c5207cab594778e.rmeta.gz.bin": ["4e08c0ee2500", 1632036], "packs/rust/miri/libmemchr-7f0ca86cc82e9c04.rlib.gz.bin": ["08aa970b8312", 410], "packs/rust/miri/libmemchr-7f0ca86cc82e9c04.rmeta.gz.bin": ["e25bf061856c", 566236], "packs/rust/miri/libminiz_oxide-289a89c2826d37fc.rlib.gz.bin": ["ba32c209a125", 416], "packs/rust/miri/libminiz_oxide-289a89c2826d37fc.rmeta.gz.bin": ["a90915e46c61", 146657], "packs/rust/miri/libobject-4648c7e397b261b8.rlib.gz.bin": ["d53349a1f624", 413], "packs/rust/miri/libobject-4648c7e397b261b8.rmeta.gz.bin": ["f20803c66a88", 3034062], "packs/rust/miri/libpanic_abort-e5beba6d225320de.rlib.gz.bin": ["6b8ef7c097bc", 404], "packs/rust/miri/libpanic_abort-e5beba6d225320de.rmeta.gz.bin": ["32fabb249c37", 2075], "packs/rust/miri/libpanic_unwind-453dac08412d8b76.rlib.gz.bin": ["cd7e08743899", 405], "packs/rust/miri/libpanic_unwind-453dac08412d8b76.rmeta.gz.bin": ["47f5fb989da7", 6708], "packs/rust/miri/librustc_demangle-c354006e822b3509.rlib.gz.bin": ["13b5774fd932", 415], "packs/rust/miri/librustc_demangle-c354006e822b3509.rmeta.gz.bin": ["57e399a16caa", 192693], "packs/rust/miri/librustc_std_workspace_alloc-b962f19bcd3cc523.rlib.gz.bin": ["f790995ff1d4", 425], "packs/rust/miri/librustc_std_workspace_alloc-b962f19bcd3cc523.rmeta.gz.bin": ["18f69eb7e0a6", 1093], "packs/rust/miri/librustc_std_workspace_core-38c816d33bb34ba2.rlib.gz.bin": ["2bf2b99a9f01", 425], "packs/rust/miri/librustc_std_workspace_core-38c816d33bb34ba2.rmeta.gz.bin": ["fad2603e272e", 2733], "packs/rust/miri/libstd-d7007b10757e9b70.rlib.gz.bin": ["9c15fe06d24a", 406], "packs/rust/miri/libstd-d7007b10757e9b70.rmeta.gz.bin": ["1d4c1a7dfe15", 3369515], "packs/rust/miri/libstd_detect-c553308075dacc48.rlib.gz.bin": ["1c032d4e0595", 414], "packs/rust/miri/libstd_detect-c553308075dacc48.rmeta.gz.bin": ["9657d9507b5d", 127707], "packs/rust/miri/libsysroot-964662d9cc2b83ef.rlib.gz.bin": ["fcb30cd43603", 412], "packs/rust/miri/libsysroot-964662d9cc2b83ef.rmeta.gz.bin": ["01d1a14010ba", 1189], "packs/rust/miri/libunwind-41c5e24a8ea6b9b4.rlib.gz.bin": ["33756e06404c", 404], "packs/rust/miri/libunwind-41c5e24a8ea6b9b4.rmeta.gz.bin": ["059bfb2d726b", 10021], "packs/rust/miri/miri.wasm.gz.bin": ["8247cc614a4f", 16016721], "packs/rust/rand.rs": ["c0685d2d0570", 2436], "packs/rust/robot.rs": ["b6cf774c52de", 1948], "packs/rust/turtle.rs": ["838b4a4fc0b6", 3534], "packs/rust/wasi.js": ["26d9e69cc827", 27938], "packs/rust/worker.js": ["aa14537f5199", 1451]}}; // pack id -> its files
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
