// Runs Rust away from the page. See kit.js for how, and ADDING_A_LANGUAGE.md for the messages.
importScripts('wasi.js', 'kit.js');
let run;
const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error(`${u} ${r.status}`); return r; };
const unzip = async u => new Uint8Array(await new Response((await get(u)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
const ready = (async () => {
  if (!self.DecompressionStream) throw new Error('Rust needs iPadOS 16.4 or newer.');
  const list = await (await get('miri/files.json')).json(), libs = new Map(); let module;
  // One at a time, so the iPad never holds two big files at once.
  for (const f of list) {
    const b = await unzip(`miri/${f.name}.gz.bin`);
    if (f.kind === 'miri') module = await WebAssembly.compile(b); else libs.set(f.name, new WasiShim.File(b, {readonly: true}));
  }
  const parts = {};
  for (const k of ['robot', 'turtle', 'rand', 'kit']) parts[k] = await (await get(k + '.rs')).text();
  run = makeRust({module, libs, parts, emit: text => postMessage({t: 'out', text}), needInput: () => postMessage({t: 'need'})});
  postMessage({t: 'ready'});
})().catch(e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  await ready;
  if (!run) return;
  try { postMessage({t: 'done', id: data.id, res: run(data)}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
