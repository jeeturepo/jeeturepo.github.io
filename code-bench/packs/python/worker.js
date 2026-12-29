// Runs Python away from the page, so a runaway loop can always be stopped.
importScripts('pyodide/pyodide.js');
// Python's memory never shrinks, so give it a ceiling. Reaching it is a MemoryError, and the next run works again.
const grow = WebAssembly.Memory.prototype.grow;
WebAssembly.Memory.prototype.grow = function (pages) {
  if (this.buffer.byteLength + pages * 65536 > 600e6) throw new RangeError('enough');
  return grow.call(this, pages);
};
self.kit_emit = t => postMessage({t: 'out', text: t});
self.kit_need = () => postMessage({t: 'need'});
// A program that never ends is stopped from inside. Safari does not reliably end a worker
// that is stuck in WebAssembly, unless it keeps calling back into JavaScript, as this does.
// Python looks at slot 0 every so often. Answering 2 raises KeyboardInterrupt.
// A list that grows for ever is stopped too: an iPad closes a page that takes too much memory.
let why = 'time';
self.kit_why = () => why;
let due = Infinity, hard = Infinity, looks = 0, heap = () => 0, base = 0;
self.kit_limit = s => { base = heap(); due = s ? performance.now() + s * 1000 : Infinity; hard = s ? performance.now() + 180000 : Infinity; };
self.kit_pause = s => { due += s * 1000; }; // time asleep doesn't count
const clock = {
  get 0() {
    if (++looks & 15) return 0;
    const now = performance.now();
    if (now < due && now < hard && heap() - base < 300e6) return 0;
    why = now < due && now < hard ? 'memory' : 'time';
    base = heap();
    due = hard = now + 250; // ask again soon, in case the program swallows it
    return 2;
  },
  set 0(v) {},
};
let run, py;
// torch.py is the kit's small PyTorch, which is built on numpy.
// numpy is only started for a program that uses it. It takes a moment and some memory.
const wantsNumpy = /^[ \t]*(import|from)\b.*\b(numpy|digits|torch)\b/m;
let numpyReady = false;
async function numpy() {
  if (numpyReady) return;
  await py.loadPackage('numpy', {messageCallback() {}, errorCallback() {}});
  if (!py.loadedPackages.numpy) return; // the import then explains it
  py.runPython('kit_numpy()');
  for (const [name, to] of [['digits.bin', '/digits.bin'], ['torch.py', '/kit/torch.py']]) {
    const file = await fetch(name);
    if (!file.ok) return; // try again at the next run
    py.FS.writeFile(to, new Uint8Array(await file.arrayBuffer()));
  }
  numpyReady = true;
}
const ready = (async () => {
  py = await loadPyodide({indexURL: new URL('pyodide/', self.location).href});
  const src = await (await fetch('runner.py')).text();
  py.runPython(src);
  heap = () => py._module.HEAPU8.length;
  py.setInterruptBuffer(clock);
  run = py.globals.get('kit_run');
  postMessage({t: 'ready'});
})().catch(e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  await ready;
  if (!run) return;
  try { if (wantsNumpy.test(data.code + (data.check || ''))) await numpy(); } catch {}
  try { postMessage({t: 'done', id: data.id, res: JSON.parse(run(JSON.stringify(data)))}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
