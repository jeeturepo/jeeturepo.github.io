const $ = id => document.getElementById(id);
const STORE = 'engine-test';
const WORKERS = {c: ['engines/c/worker.js'], cpp: ['engines/cpp/worker.js'], rust: ['rust-worker.js', {type: 'module'}]};
const NO_ANSWER = 150000; // ms before a silent engine counts as failed
const home = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

/* Everything remembered between visits. The keys share localStorage with Code Bench, so they carry a prefix. */
const key = k => 'engine-test-' + k;
const read = (k, other) => { try { return JSON.parse(localStorage.getItem(key(k))) ?? other; } catch { return other; } };
const write = (k, v) => localStorage.setItem(key(k), JSON.stringify(v));
const forget = k => localStorage.removeItem(key(k));
// results: "c online" or "c offline" -> {when, home, checks: [{name, pass, ms, note}], finished, cut}
// now:     the check running at this moment. Still there on the next visit means the page closed in the middle of it.
// queue:   languages still to run. The page reloads between them, so that each one starts with empty memory.
let results = read('results', {});
let files, running = '', runningCheck = '', saving = false, stopAsked = false, used = false;

/* ---- saving the engines ---- */
const wanted = () => [...new Map(Object.values(files).flat().map(f => [f[0], f])).values()];
const at = rel => new URL(rel, location.href.split(/[?#]/)[0]).href;
const sum = list => list.reduce((a, f) => a + f[2], 0);
const mb = n => Math.round(n / 1e6);

async function missing() {
  const store = await caches.open(STORE), out = [];
  for (const f of wanted()) {
    const r = await store.match(at(f[0]), {ignoreVary: true});
    if (!r || r.headers.get('x-hash') !== f[1]) out.push(f);
  }
  return out;
}
async function saveOne(store, [rel, hash]) {
  let buf;
  try {
    const r = await fetch(`${rel}?h=${hash}`, {cache: 'no-store'});
    if (!r.ok) throw new Error(r.status);
    buf = await r.arrayBuffer();
  } catch { throw new Error('The connection was lost.'); }
  const got = [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
  if (!got.startsWith(hash)) throw new Error('One file arrived damaged.');
  try {
    await store.put(at(rel), new Response(buf, {headers: {'content-type': rel.endsWith('.js') ? 'text/javascript' : 'application/octet-stream', 'x-hash': hash}}));
  } catch { throw new Error('This iPad has no room left to save it.'); }
}
async function save() {
  if (saving) return;
  saving = true; await refresh();
  const store = await caches.open(STORE), todo = await missing(), total = sum(wanted());
  let done = total - sum(todo), failed = null;
  const show = () => { if (!failed) { $('bar').hidden = false; $('bar').value = done / total; $('saved').textContent = `${mb(done)} of ${mb(total)} MB`; } };
  const lane = async () => {
    for (let f; !failed && (f = todo.shift());) {
      try { await saveOne(store, f); done += f[2]; show(); } catch (e) { failed ||= e; }
    }
  };
  show();
  await Promise.all([lane(), lane()]);
  try { await navigator.storage.persist(); } catch {}
  saving = false; await refresh();
  if (failed) { $('save').textContent = 'Carry on downloading'; $('saved').textContent = failed.message + ' Tap to carry on from here.'; }
}
async function refresh() {
  const left = await missing(), all = wanted(), idle = !running && !saving;
  $('size').textContent = `${mb(sum(all))} MB, saved on this iPad. Wi-Fi is best.`;
  $('save').disabled = !left.length || !idle;
  $('all').disabled = !!left.length || !idle;
  $('wipe').disabled = left.length === all.length || !idle;
  if (!left.length) { $('save').textContent = 'Downloaded'; $('bar').hidden = true; $('saved').textContent = 'Saved. The tests can now run with no connection.'; }
  draw();
  return !left.length;
}

/* ---- running checks ---- */
let worker = null, count = 0;
function ask(lang, job) {
  used = true;
  worker ||= new Worker(...WORKERS[lang]);
  const id = ++count;
  return new Promise(done => {
    const end = r => { clearTimeout(timer); worker.onmessage = worker.onerror = null; done(r); };
    const timer = setTimeout(() => end({dead: 'No answer after 150 seconds.'}), NO_ANSWER);
    worker.onmessage = ({data}) => {
      if (data.t === 'done' && data.id === id) end(data.res);
      if (data.t === 'broken') end({dead: 'Engine problem: ' + data.text});
    };
    worker.onerror = e => end({dead: 'Engine problem: ' + (e.message || 'it could not start')});
    worker.postMessage({...job, id, seed: 1});
  });
}
const secs = ms => (ms / 1000).toFixed(1) + ' s';
const why = r => (r.dead || (r.error ? `Message: ${r.error.raw} ${r.error.help || ''}` + (r.error.line ? ` (line ${r.error.line})` : '') : 'Printed: ' + r.out)).trim().slice(0, 300);
async function online() {
  try { await fetch('README.md?h=' + Date.now(), {method: 'HEAD', cache: 'no-store'}); return true; } catch { return false; }
}

async function runLang(lang) {
  const {list} = CHECKS[lang], slot = `${lang} ${await online() ? 'online' : 'offline'}`;
  const res = results[slot] = {when: Date.now(), home, checks: [], finished: false};
  write('results', results);
  for (const c of list) {
    if (stopAsked) break;
    runningCheck = c.name; draw();
    const row = {name: c.name, pass: true, ms: 0, note: c.times ? 'slowest run' : c.loop ? 'as it should be' : ''}, times = c.times || 1;
    let i = 0, dead = false;
    for (; i < times && row.pass && !stopAsked; i++) {
      write('now', {slot, check: c.name + (c.times ? `, run ${i + 1} of ${times}` : ''), hidden: document.hidden});
      const t = performance.now();
      // A different last line each time, so an engine can't answer from memory.
      const r = await ask(lang, {code: c.code + (c.times ? `// run ${i + 1}\n` : ''), inputs: c.inputs || []});
      row.ms = Math.max(row.ms, performance.now() - t);
      if (r.dead || !c.ok(r)) { row.pass = false; row.note = (c.times ? `Run ${i + 1}: ` : '') + why(r); dead = !!r.dead; }
    }
    if (row.pass && i < times) break; // stopped part way: not a result
    if (!res.checks.length && row.pass) row.note = 'includes starting the engine';
    res.checks.push(row); write('results', results); draw();
    if (dead) break;
  }
  res.finished = res.checks.length === list.length;
  forget('now'); write('results', results);
  if (worker) worker.terminate();
  worker = null; runningCheck = '';
}
// Runs the first language in the queue, then reloads for the next one.
async function next() {
  const queue = read('queue', []).filter(l => CHECKS[l]);
  if (!queue.length) { forget('queue'); return; }
  running = queue[0]; stopAsked = false; $('stop').hidden = false; $('stop').disabled = false; $('stop').textContent = 'Stop';
  await refresh();
  let lock = null;
  try { lock = await navigator.wakeLock.request('screen'); } catch {}
  try { await runLang(running); }
  finally {
    const rest = stopAsked ? [] : queue.slice(1);
    running = ''; $('stop').hidden = true;
    if (lock) lock.release().catch(() => {});
    if (rest.length) { write('queue', rest); location.reload(); } else { forget('queue'); await refresh(); }
  }
}
function start(langs) {
  if (running || saving) return;
  $('alert').hidden = true;
  write('queue', langs);
  if (used) location.reload(); else next();
}

/* The page is told when a person closes, reloads or leaves it. It is not told when the iPad ends it. */
const note = change => { const now = read('now', null); if (now) write('now', {...now, ...change}); };
addEventListener('pagehide', () => note({left: true}));
addEventListener('pageshow', e => { if (e.persisted) note({left: false}); });
document.addEventListener('visibilitychange', () => note({hidden: document.hidden}));
function cutShort() {
  const now = read('now', null);
  forget('now');
  const r = now && results[now.slot];
  if (!r) return;
  r.cut = now.left ? `closed or reloaded by hand during "${now.check}"`
    : now.hidden ? `the page closed in the background during "${now.check}"`
    : `the page closed by itself during "${now.check}", probably out of memory`;
  write('results', results);
  const lang = now.slot.split(' ')[0];
  // Never go straight back into the language that failed. The others still get their turn.
  const rest = now.left || now.hidden ? [] : read('queue', []).filter(l => l !== lang);
  write('queue', rest);
  $('alert').textContent = `${CHECKS[lang].name}: ${r.cut}.` + (rest.length ? ' Going on with the next language.' : ' You can run the tests again.');
  $('alert').hidden = false;
}

/* ---- showing results ---- */
function verdict(slot) {
  const r = results[slot], all = CHECKS[slot.split(' ')[0]].list.length, good = r.checks.filter(c => c.pass).length;
  if (r.cut) return `${good} of ${all} passed, then ${r.cut}`;
  if (r.finished && good === all) return `works, all ${all} passed`;
  return `${good} of ${all} passed` + (r.finished ? '' : ', not finished');
}
const latest = lang => ['online', 'offline'].map(s => `${lang} ${s}`).filter(s => results[s]).sort((a, b) => results[b].when - results[a].when)[0];
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
function line(a, b, small, cls) {
  const li = make('li', cls); li.append(make('span', '', a), make('b', '', b));
  if (small) li.append(make('small', '', small));
  return li;
}
function draw() {
  $('cards').replaceChildren(...Object.keys(CHECKS).map(lang => {
    const {name} = CHECKS[lang], slot = latest(lang), busy = running === lang, card = make('div', 'card'), head = make('div'), ul = make('ul');
    const b = make('button', 'quiet', `Run ${name} only`);
    b.disabled = $('all').disabled; b.onclick = () => start([lang]);
    head.append(make('h3', '', `${name}: ${busy ? 'running' : slot ? verdict(slot) : 'not run'}`), b); card.append(head, ul);
    if (slot) for (const c of results[slot].checks) ul.append(line(c.name, c.pass ? `Passed, ${secs(c.ms)}` : 'Failed', c.note, c.pass ? 'pass' : 'fail'));
    if (busy && runningCheck) ul.append(line(runningCheck, 'Running', '', ''));
    return card;
  }));
  $('report').textContent = report(); $('copy').disabled = !Object.keys(results).length;
}
function device() {
  const ua = navigator.userAgent, v = ua.match(/(Version|Chrome|OS)[/ ]([\d._]+)/), px = [screen.width, screen.height].sort((a, b) => a - b).join('x');
  const kind = /iPhone/.test(ua) ? 'iPhone' : navigator.maxTouchPoints > 1 && /Mac/.test(ua) ? 'iPad' : 'other device';
  return `${$('ipad').value.trim() || 'Model not filled in'}\n${kind}, browser ${v ? v[1] + ' ' + v[2] : 'version unknown'}, screen ${px} @${devicePixelRatio}`;
}
function report() {
  if (!Object.keys(results).length) return 'No tests run yet.';
  const out = ['Engine test', device()];
  for (const lang in CHECKS) for (const state of ['online', 'offline']) {
    const slot = `${lang} ${state}`, r = results[slot];
    if (!r) continue;
    out.push('', `${CHECKS[lang].name}, ${state === 'online' ? 'online' : 'no connection'}: ${running === lang && slot === latest(lang) ? 'running' : verdict(slot)}`,
      `  ${new Date(r.when).toLocaleString()}, ${r.home ? 'Home Screen app' : 'browser tab'}`);
    for (const c of r.checks) out.push(`  ${c.pass ? 'pass' : 'FAIL'} ${secs(c.ms)}  ${c.name}${c.note ? ' (' + c.note + ')' : ''}`);
  }
  return out.join('\n');
}

$('where').textContent = home ? 'Opened from the Home Screen, like the real app will be.'
  : 'To match the real app, first tap Share, then Add to Home Screen, and open it from there.';
$('ipad').value = read('ipad', '');
$('ipad').oninput = () => { write('ipad', $('ipad').value); $('report').textContent = report(); };
$('save').onclick = save;
$('all').onclick = () => start(Object.keys(CHECKS));
$('stop').onclick = () => { stopAsked = true; $('stop').disabled = true; $('stop').textContent = 'Stopping after this program'; };
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(report()); $('copied').textContent = $('ipad').value.trim() ? 'Copied. Paste it into the chat.' : 'Copied, but step 1 is empty. Fill in the model and copy again.'; }
  catch { getSelection().selectAllChildren($('report')); $('copied').textContent = 'Selected below. Tap Copy.'; }
};
$('wipe').onclick = async () => {
  if (running || saving) return;
  const store = await caches.open(STORE);
  for (const f of wanted()) await store.delete(at(f[0]), {ignoreVary: true});
  $('save').textContent = 'Download'; await refresh(); $('saved').textContent = 'Removed.';
};

(async () => {
  cutShort(); draw();
  if (!('serviceWorker' in navigator) || !('DecompressionStream' in window)) {
    $('saved').textContent = 'This needs iPadOS 16.4 or later.'; return;
  }
  try {
    await navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'});
    await navigator.serviceWorker.ready;
    files = await (await fetch('files.json')).json();
  } catch { $('saved').textContent = 'The page could not get ready. Check the connection and open it again.'; return; }
  if (await refresh()) next(); else forget('queue');
})();
