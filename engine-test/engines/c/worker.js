// Runs C away from the page.
importScripts('clang.js', 'engine.js');
const here = new URL('./', self.location).href;
const get = async f => { const r = await fetch(here + f); if (!r.ok) throw new Error(f + ' ' + r.status); return r; };
let ok = false;
const ready = CKit.boot('c', ['c.tar.gz'], get).then(() => { ok = CKit.live = true; postMessage({t: 'ready'}); })
  .catch(e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  await ready; if (!ok) return;
  try { postMessage({t: 'done', id: data.id, res: CKit.run(data)}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
