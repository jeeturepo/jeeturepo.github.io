// Runs Python away from the page, so a runaway loop can always be stopped.
importScripts('pyodide/pyodide.js');
self.kit_emit = t => postMessage({t: 'out', text: t});
self.kit_need = () => postMessage({t: 'need'});
// A program that never ends is stopped from inside. Safari does not reliably end a worker
// that is stuck in WebAssembly, unless it keeps calling back into JavaScript, as this does.
// Python looks at slot 0 every so often. Answering 2 raises KeyboardInterrupt.
let due = Infinity, hard = Infinity, looks = 0;
self.kit_limit = s => { due = s ? performance.now() + s * 1000 : Infinity; hard = s ? performance.now() + 180000 : Infinity; };
self.kit_pause = s => { due += s * 1000; }; // time asleep doesn't count
const clock = {
  get 0() {
    if (++looks & 15) return 0;
    const now = performance.now();
    if (now < due && now < hard) return 0;
    due = hard = now + 250; // ask again soon, in case the program swallows it
    return 2;
  },
  set 0(v) {},
};
let run;
const ready = (async () => {
  const py = await loadPyodide({indexURL: new URL('pyodide/', self.location).href});
  const src = await (await fetch('runner.py')).text();
  py.runPython(src);
  py.setInterruptBuffer(clock);
  run = py.globals.get('kit_run');
  postMessage({t: 'ready'});
})().catch(e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  await ready;
  if (!run) return;
  try { postMessage({t: 'done', id: data.id, res: JSON.parse(run(JSON.stringify(data)))}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
