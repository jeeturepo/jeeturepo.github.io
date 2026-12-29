// Runs Python away from the page, so a runaway loop can always be stopped.
importScripts('pyodide/pyodide.js');
self.kit_emit = t => postMessage({t: 'out', text: t});
self.kit_need = () => postMessage({t: 'need'});
let run;
const ready = (async () => {
  const py = await loadPyodide({indexURL: new URL('pyodide/', self.location).href});
  const src = await (await fetch('runner.py')).text();
  py.runPython(src);
  run = py.globals.get('kit_run');
  postMessage({t: 'ready'});
})().catch(e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  await ready;
  if (!run) return;
  try { postMessage({t: 'done', id: data.id, res: JSON.parse(run(JSON.stringify(data)))}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
