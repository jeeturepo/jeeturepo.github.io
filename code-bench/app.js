{
const $ = (q, r = document) => r.querySelector(q), app = $('#app');
const packs = window.PACKS, KEY = 'bench.v1';

/* ---------- saved on this device ---------- */
let db, stored = null;  // stored: the text this tab last read or wrote
try { stored = localStorage.getItem(KEY); db = JSON.parse(stored); } catch {}
db ??= {people: [], now: null, open: false};
let saveTimer;
const write = () => { clearTimeout(saveTimer); saveTimer = 0; try { const text = JSON.stringify(db); localStorage.setItem(KEY, text); stored = text; } catch {} };
const flushSave = () => { if (saveTimer) write(); };  // a tab with nothing new must not put its old copy over another tab's work
const save = () => { saveTimer ||= setTimeout(write, 300); };
// Another tab saved something while this one was away: start again from what it saved
const catchUp = () => { if (document.hidden || saveTimer) return; let now = stored; try { now = localStorage.getItem(KEY); } catch {} if (now !== stored) location.reload(); };
addEventListener('pagehide', flushSave);
addEventListener('pageshow', catchUp);
document.addEventListener('visibilitychange', () => document.hidden ? flushSave() : catchUp());
const me = () => db.people.find(p => p.id === db.now);
// Each learner keeps progress per language: {done:{step:1}, known:{topic:1}, code:{step:text}, files:[{id,name,code}], last}
const prog = id => ((me().langs ??= {})[id] ??= {done: {}, known: {}, code: {}, files: [], last: null});

/* ---------- text ---------- */
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const prose = s => (s || '').split(/\n\s*\n/).map(b => {
  const ls = b.split('\n');
  if (ls.every(l => /^- /.test(l))) return `<ul>${ls.map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
  return `<p>${ls.map(inline).join(ls.every(l => /^`.*`$/.test(l)) ? '<br>' : ' ')}</p>`;
}).join('');

/* ---------- languages ---------- */
const engines = {}, loaded = {};
const packOf = id => packs.find(p => p.id === id);
const lessons = id => loaded[id] ??= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = `packs/${id}/lessons.js`; s.onload = () => ok(window.LESSONS[id]); s.onerror = () => { delete loaded[id]; no(new Error('lessons')); };
  document.head.append(s);
});
// One language in memory at a time: compilers are big, and iPads close pages that use too much.
const engine = id => {
  for (const x in engines) if (x !== id) { engines[x].close(); delete engines[x]; }
  return engines[id] ??= new Engine(packOf(id));
};
// Optional packs: 'saved', 'none', 'getting' or 'failed'
const got = {}, needsOf = p => [p.id, ...(p.needs || [])].filter(id => packOf(id)?.optional);
const missing = p => needsOf(p).length > 0 && off.s !== 'na' && !!navigator.serviceWorker?.controller && got[p.id]?.s !== 'saved';
const getBox = p => { const g = got[p.id] || {}, mb = Math.max(1, Math.round(p.bytes / 1e6));
  return g.s === 'saved' ? `<p><b>${esc(p.name)} works offline.</b></p><button class="quiet" data-drop="${p.id}">Remove it to save ${mb} MB</button>`
    : g.s === 'getting' ? `<p><b>Getting ${esc(p.name)}: ${Math.floor((g.part || 0) * 100)}%</b> Keep the app open.</p><progress value="${g.part || 0}"></progress>`
    : `<p><b>${g.s === 'failed' ? `The download stopped. It carries on from where it was.` : `${esc(p.name)} needs a download first.`}</b> It's ${mb} MB, once. After that it works offline.</p><button class="big" data-get="${p.id}">${g.s === 'failed' ? 'Try again' : `Get ${esc(p.name)}`}</button>`; };
const showGot = () => { document.querySelectorAll('.getbox').forEach(b => { b.innerHTML = getBox(packOf(b.dataset.id)); }); document.querySelectorAll('.runbar').forEach(b => b.dispatchEvent(new Event('packs'))); };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-get]'), d = e.target.closest('[data-drop]'), send = m => navigator.serviceWorker.controller?.postMessage(m);
  if (g) { const p = packOf(g.dataset.get); got[p.id] = {s: 'getting', part: 0}; showGot(); send({get: p.id, needs: needsOf(p)}); }
  if (d) { if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = 'Tap again to remove. Programs and progress stay.'; return; }
    const p = packOf(d.dataset.drop); engines[p.id]?.close(); delete engines[p.id];
    const used = new Set(packs.filter(x => x !== p && x.id !== p.id && !(p.needs || []).includes(x.id) && got[x.id]?.s === 'saved').flatMap(needsOf)); send({drop: needsOf(p).filter(id => !used.has(id))}); }
});
const topicsOf = areas => areas.flatMap(a => a.topics.map(t => ({...t, area: a.id})));
const lessonId = (t, f) => `${t.id}-${f}`;
function resume(p, t) {
  const flow = t.flow, need = flow.filter((f, i) => {
    if (typeof f === 'number') return !p.done[t.steps[f - 1].id];
    if (p.done[lessonId(t, f)]) return false;
    const next = flow.slice(i).find(y => typeof y === 'number');
    return !next || !p.done[t.steps[next - 1].id];
  });
  return finished(p, t) || !need.length ? flow[0] : need[0];
}
const finished = (p, t) => p.known[t.id] || p.done[t.steps.at(-1).id] || t.steps.every(s => p.done[s.id]);

/* ---------- offline ---------- */
let off = {s: 'none'};
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const offText = () => off.s === 'saved' ? 'Works offline' : off.s === 'saving' ? `Saving for offline ${Math.floor(off.part * 100)}%` : off.s === 'update' ? 'New version ready. Tap to update' : off.s === 'na' ? 'Online only here' : off.s === 'none' ? 'Checking offline copy' : 'Not saved for offline. Tap to retry';
const showOff = o => { off = {...off, ...o}; document.querySelectorAll('.off').forEach(e => { e.textContent = offText(); e.dataset.s = off.s; }); };
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker; let had = !!sw.controller;
  sw.addEventListener('message', ({data}) => {
    if (data.t === 'packs') { for (const p of packs) if (needsOf(p).length) { const ok = needsOf(p).every(id => data.saved.includes(id)); if (ok) got[p.id] = {s: 'saved'}; else if (got[p.id]?.s !== 'getting') got[p.id] = {s: 'none'}; } showGot(); }
    if (data.t === 'pack') { got[data.id] = data.failed ? {s: 'failed'} : {s: 'getting', part: data.part}; showGot(); }
    if (data.t === 'saving' && off.s !== 'failed' && off.s !== 'saved' && off.s !== 'update') showOff({s: 'saving', part: data.part});
    if (data.t === 'saved' && off.s !== 'update') showOff({s: 'saved'});
    if (data.t === 'unsaved' && off.s !== 'update') showOff({s: 'failed'});
  });
  sw.addEventListener('controllerchange', () => { if (had) { flushSave(); location.reload(); } had = true; });
  let seenReg;
  let tried = 0;
  off.retry = () => sw.register('sw.js').then(reg => {
    if (reg.active) reg.active.postMessage('check');
    if (reg === seenReg) return; seenReg = reg;
    const opened = performance.now() < 20e3;
    const waiting = first => {
      if (!reg.waiting || !reg.active) return;
      off.reg = reg;
      if (first === true && opened) reg.waiting.postMessage('update'); // it was ready last time, so start with it now
      else showOff({s: 'update'});
    };
    waiting(true);
    let looked = Date.now(), away = 0;
    const look = () => { if (Date.now() - looked > 60e3 && navigator.onLine) { looked = Date.now(); reg.update().catch(() => {}); } };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { away = Date.now(); return; }
      if (reg.waiting && reg.active && Date.now() - away > 60e3 && !document.querySelector('.stop:not([hidden]),.ask:not([hidden])')) reg.waiting.postMessage('update'); else look();
    });
    addEventListener('online', look); setInterval(look, 30 * 60e3);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed') waiting(); if (w.state === 'redundant' && !reg.active) showOff({s: 'failed'}); }); });
  }).catch(() => {
    if (tried++ || !navigator.onLine) return showOff({s: 'failed'});
    showOff({s: 'na'}); document.querySelector('.tip')?.remove();
  });
  off.retry();
  navigator.storage?.persist?.().catch(() => {});
}
else off.s = 'na';
document.addEventListener('click', e => { if (!e.target.closest('.off')) return; if (off.s === 'update') off.reg.waiting.postMessage('update'); if (off.s === 'failed') { showOff({s: 'saving', part: 0}); off.retry(); } });

/* ---------- moving around ---------- */
let leave = [];
const go = h => { if (location.hash === h) route(); else location.hash = h; };
addEventListener('hashchange', route);
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
const fit = () => { const v = visualViewport; document.documentElement.style.setProperty('--h', (v ? v.height : innerHeight) + 'px'); document.body.classList.toggle('typing', !!v && v.height < innerHeight * .78); if (v && $('.work')) scrollTo(0, 0); };
visualViewport?.addEventListener('resize', fit); addEventListener('resize', fit); fit();

async function route() {
  leave.forEach(f => f()); leave = [];
  document.body.className = ''; fit();
  if (!db.open) return gate();
  if (!me()) return people(true);
  const [, a, b, c] = location.hash.split('/');
  if (a === 'people') return people();
  const pack = packOf(a) || packOf(me().lang) || packs[0];
  let areas;
  try { areas = await lessons(pack.id); }
  catch { app.innerHTML = `<section class="card"><h1>Can't open the lessons</h1><p>Connect to the internet once, then try again.</p><button class="big" onclick="location.reload()">Try again</button></section>`; return; }
  if (me().lang !== pack.id) { me().lang = pack.id; save(); }
  // iPads give back a big engine's memory only when the page reloads, so do that when switching to or from one
  if (Object.keys(engines).some(x => x !== pack.id && (pack.optional || packOf(x).optional))) { flushSave(); return location.reload(); }
  if (missing(pack)) Object.keys(engines).forEach(x => { engines[x].close(); delete engines[x]; });
  else engine(pack.id).onstate = () => {}; // start warming up early
  if (b === 'play') playground(pack);
  else if (b === 'quick') quick(pack, areas);
  else { const t = topicsOf(areas).find(t => t.id === b); if (!t) home(pack, areas);
    else {
      const at = c || String(resume(prog(pack.id), t)), l = /^L(\d+)$/.exec(at);
      l && t.learn?.[l[1] - 1] ? lesson(pack, areas, t, at) : work(pack, areas, t, Math.max(0, Math.min(t.steps.length - 1, (at | 0) - 1 || 0)));
    } }
  scrollTo(0, 0);
}

/* ---------- password and learners ---------- */
const ROBOT = `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M60 22V8" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="8" r="7" fill="#ff5a36"/><rect x="2" y="46" width="14" height="30" rx="6" fill="#13235a"/><rect x="104" y="46" width="14" height="30" rx="6" fill="#13235a"/><rect x="14" y="26" width="92" height="74" rx="20" fill="#e0a800"/><rect x="14" y="22" width="92" height="70" rx="20" fill="#ffd23f"/><circle cx="42" cy="52" r="14" fill="#fff"/><circle cx="78" cy="52" r="14" fill="#fff"/><circle cx="45" cy="54" r="7" fill="#13235a"/><circle cx="75" cy="54" r="7" fill="#13235a"/><path d="M44 76h32" stroke="#13235a" stroke-width="6" stroke-linecap="round"/></svg>`;
async function hash(s) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join(''); }
function gate() {
  document.body.className = 'blue';
  app.innerHTML = `<form class="door">${ROBOT}<h1>Code Bench</h1><label for="pw">Password</label><input id="pw" type="password" autocapitalize="off" autocorrect="off" autocomplete="current-password" autofocus><p class="oops" role="alert"></p><button class="big">Open</button></form>`;
  $('form').onsubmit = async e => {
    e.preventDefault();
    if (await hash('bench:' + $('#pw').value.trim().toLowerCase()) === window.PASSWORD_HASH) { db.open = true; write(); route(); }
    else { $('.oops').textContent = "That's not it. Try again."; $('#pw').select(); }
  };
}
function people(first) {
  document.body.className = 'blue';
  const count = p => Object.values(p.langs || {}).reduce((n, l) => n + Object.keys(l.done).filter(k => !/-L\d+$/.test(k)).length, 0);
  app.innerHTML = `<section class="door wide">${ROBOT}<h1>Who's coding?</h1>
    <div class="who">${db.people.map(p => `<div><button class="big" data-p="${p.id}">${esc(p.name)}<small>${count(p)} steps done</small></button><button class="quiet" data-x="${p.id}">Remove</button></div>`).join('')}</div>
    <form><label for="nm">${db.people.length ? 'Add someone' : 'Your name'}</label><div class="row"><input id="nm" maxlength="20" autocomplete="off" autocorrect="off"><button class="big">Add</button></div></form>
    <p class="fine">Names and progress stay on this device.</p>${first ? '' : '<button class="quiet" data-go="#/">Back</button>'}</section>`;
  const pick = id => { db.now = id; write(); go('#/'); };
  $('form').onsubmit = e => { e.preventDefault(); const name = $('#nm').value.trim(); if (!name) return $('#nm').focus(); const id = Date.now().toString(36); db.people.push({id, name, langs: {}}); pick(id); };
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => pick(b.dataset.p));
  app.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to delete their progress'; return; }
    db.people = db.people.filter(p => p.id !== b.dataset.x); if (db.now === b.dataset.x) db.now = null; write(); route();
  });
}

/* ---------- one idea: words, a program to step through, and what to remember ---------- */
function idea(host, pack, x, onend) {
  const rows = x.trace || []; let at = 0;
  host.innerHTML = `<h2>${esc(x.title)}</h2>${prose(x.text)}${x.walk ? `<div class="walk"><div class="codeside">${codeBlock(x.walk, pack)}<div class="row"><button class="big ghost" id="prev">Back</button><button class="big" id="next">Next line</button><span class="count"></span></div></div><div class="boxes" aria-live="polite"></div></div>` : ''}
    ${x.short ? `<div class="short"><b>In short</b>${prose(x.short)}</div>` : ''}`;
  const step = () => {
    const row = rows[at - 1], lines = host.querySelectorAll('.walk .code div'), printed = rows.slice(0, at).map(r => r[2]).join('');
    lines.forEach((l, i) => l.classList.toggle('now', !!row && i + 1 === row[0]));
    if (row) { const l = lines[row[0] - 1], p = $('.walk .code', host); if (p.scrollHeight > p.clientHeight) p.scrollTop = l.offsetTop - p.clientHeight / 2; }
    if (at) $('.walk', host).scrollIntoView({block: 'nearest'});
    const inside = r => r?.[1].find(b => b[0] === 'in')?.[1], place = inside(row);
    const old = Object.fromEntries(rows.slice(0, Math.max(0, at - 1)).findLast(r => inside(r) === place)?.[1] || []);
    $('.boxes', host).innerHTML = `<p class="say">${row ? inline(row[3] || (row[2] ? 'It prints.' : 'This line runs.')) : 'Press <b>Start</b>, then watch what each line does.'}</p>
      ${place ? `<p class="place">${place.startsWith('class ') ? `Reading the ${esc(place)}` : `Inside ${esc(place)}()`}</p>` : ''}<div class="vars">${(row?.[1] || []).filter(b => b[0] !== 'in').map(([k, v]) => `<div class="${old[k] !== v ? 'fresh' : ''}${k === 'gives back' ? ' ret' : ''}"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
      ${rows.some(r => r[2]) ? `<div class="printed"><b>Printed so far</b><pre>${esc(printed)}</pre></div>` : ''}`;
    $('#prev', host).disabled = !at; $('#next', host).disabled = at >= rows.length; $('#next', host).textContent = at ? 'Next line' : 'Start'; $('.count', host).textContent = at ? `${at} of ${rows.length}` : '';
    if (at >= rows.length) onend?.();
  };
  if (x.walk) { $('#next', host).onclick = () => { at++; step(); }; $('#prev', host).onclick = () => { at--; step(); }; step(); }
  if (!x.walk) onend?.();
}

/* ---------- learn it first: walkthroughs ---------- */
function learn(pack, topics, topicId, n = 0) {
  document.querySelector('dialog.learn')?.remove();
  const d = document.createElement('dialog'), back = document.activeElement; d.className = 'learn';
  const having = topics.filter(t => t.learn);
  const drawList = () => {
    d.innerHTML = `<header><h1>Look it up</h1><button class="quiet" data-x>Close</button></header><div class="body"><input id="find" type="search" placeholder="Search, like loop or list" aria-label="Search ideas" autocapitalize="off" autocorrect="off" autocomplete="off"><div class="found"></div></div>`;
    const list = q => { const w = q.toLowerCase().split(/\s+/).filter(Boolean);
      const hit = having.map(t => [t, t.learn.map((x, i) => [x, i]).filter(([x]) => { const hay = [t.title, t.glyph, t.blurb, x.title, x.text, x.walk, x.short].join(' ').toLowerCase(); return w.every(k => hay.includes(k)); })]).filter(([, l]) => l.length);
      $('.found', d).innerHTML = hit.map(([t, l]) => `<h2>${esc(t.title)}</h2><div class="ideas">${l.map(([x, i]) => `<button class="quiet" data-t="${t.id}" data-i="${i}">${esc(x.title)}</button>`).join('')}</div>`).join('') || '<p>Nothing found. Try a shorter word.</p>';
      d.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { topicId = b.dataset.t; n = +b.dataset.i; drawIdea(); }); };
    list(''); $('#find', d).oninput = e => list(e.target.value); close();
  };
  const close = () => { d.querySelectorAll('[data-x]').forEach(b => b.onclick = () => d.close()); };
  const drawIdea = () => {
    const t = having.find(x => x.id === topicId), x = t.learn[n];
    d.innerHTML = `<header><h1>${esc(t.title)}</h1><button class="quiet" id="all">Look up something else</button><button class="quiet" data-x>${t.steps.some(s => location.hash.includes(`/${t.id}/`)) ? 'Back to the exercise' : 'Close'}</button></header>
      ${t.learn.length > 1 ? `<nav aria-label="Ideas">${t.learn.map((y, i) => `<button data-i="${i}" ${i === n ? 'aria-current="true"' : ''}>${esc(y.title)}</button>`).join('')}</nav>` : ''}
      <div class="body"></div>`;
    idea($('.body', d), pack, x);
    if (n + 1 < t.learn.length) $('.body', d).insertAdjacentHTML('beforeend', `<button class="big ghost" id="more">Next idea: ${esc(t.learn[n + 1].title)}</button>`);
    if ($('#more', d)) $('#more', d).onclick = () => { n++; drawIdea(); };
    d.querySelectorAll('nav [data-i]').forEach(b => b.onclick = () => { n = +b.dataset.i; drawIdea(); });
    $('#all', d).onclick = drawList; close(); $('.body', d).scrollTop = 0;
  };
  d.addEventListener('close', () => { d.remove(); back?.focus?.({preventScroll: true}); });
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  leave.push(() => d.remove());
  document.body.append(d); topicId ? drawIdea() : drawList(); d.showModal();
}

/* ---------- the topic map ---------- */
const DEMO = {map: '#########\n#>...*..#\n#.##.##.#\n#....*.G#\n#########', ev: []};
{ let x = 1, y = 1; const f = n => { for (let i = 0; i < n; i++) { x += FACE[d][0]; y += FACE[d][1]; DEMO.ev.push(['go', x, y]); } }, t = n => { d = (d + n + 4) % 4; DEMO.ev.push(['turn', n]); }; let d = 0;
  DEMO.ev.push(['look', 6]); f(4); DEMO.ev.push(['pick', x, y]); t(-1); t(1); DEMO.ev.push(['look', 2]); f(2); t(1); f(2); t(1); f(2); DEMO.ev.push(['pick', x, y]); t(1); t(1); DEMO.ev.push(['look', 2]); f(2); DEMO.ev.push(['say', 'Done!']); }

function home(pack, areas) {
  const p = prog(pack.id), all = topicsOf(areas), left = all.filter(t => !finished(p, t));
  const last = all.find(t => t.id === p.last), next = last && !finished(p, last) ? last : left.find(t => !last || all.indexOf(t) > all.indexOf(last)) || left[0];
  const at = next ? Math.max(0, next.steps.findIndex(s => !p.done[s.id])) : 0;
  const fresh = !Object.keys(p.done).length && !Object.keys(p.known).length;
  const tested = all.some(t => t.quick);
  app.innerHTML = `<header class="hero"><nav><button class="name" data-go="#/people">${esc(me().name)}<span>Switch</span></button>
      ${packs.length > 1 ? `<div class="langs" role="group" aria-label="Language">${packs.map(l => `<button data-go="#/${l.id}" aria-pressed="${l === pack}">${esc(l.name)}</button>`).join('')}</div>` : ''}
      <button class="off" data-s="${off.s}">${offText()}</button></nav>
    <div class="top"><div><h1>${fresh ? `Pick a piece of ${esc(pack.name)}` : next ? `Next up: ${esc(next.title)}` : 'You finished everything'}</h1>
      <p>${fresh ? 'Each idea is shown first, then you try it. Every topic is open, so start where you like.' : next ? esc(next.blurb) : 'Try the playground and build something of your own.'}</p>
      <div class="row">${fresh && tested ? `<button class="big" data-go="#/${pack.id}/${next.id}">Start with lesson 1</button><button class="big ghost" data-go="#/${pack.id}/quick">I know some already</button><button class="big ghost" data-go="#/${pack.id}/play">Playground</button>${all.some(t => t.learn) ? '<button class="big ghost" id="look">Look it up</button>' : ''}`
        : `${next ? `<button class="big" data-go="#/${pack.id}/${next.id}">${p.last === next.id ? 'Carry on' : 'Start'}</button>` : ''}<button class="big ghost" data-go="#/${pack.id}/play">Playground</button>${all.some(t => t.learn) ? '<button class="big ghost" id="look">Look it up</button>' : ''}${tested ? `<button class="big ghost" data-go="#/${pack.id}/quick">Quick check</button>` : ''}`}</div></div>
      <canvas id="demo" aria-hidden="true"></canvas></div></header>
    ${ipad && !standalone && off.s !== 'na' ? `<aside class="tip"><b>Put it on your Home Screen to use it offline.</b> Tap Share, then Add to Home Screen. Open it from the new icon once while you're online, and wait for "Works offline".</aside>` : ''}
    ${pack.review ? `<aside class="tip"><b>${esc(pack.name)} is new and still being checked.</b> Some lessons will change. If something seems wrong, it may not be you.</aside>` : ''}
    ${needsOf(pack).length && off.s !== 'na' ? `<aside class="tip getbox" data-id="${pack.id}">${getBox(pack)}</aside>` : ''}
    ${areas.map((a, n) => `<section class="area c${n % 6}"><h2>${esc(a.title)}</h2><p>${esc(a.blurb)}</p><div class="tiles">${a.topics.map(t => {
      const k = t.steps.filter(s => p.done[s.id]).length, d = finished(p, t);
      return `<button class="tile${d ? ' done' : ''}" data-go="#/${pack.id}/${t.id}"><code>${esc(t.glyph)}</code><b>${esc(t.title)}</b><span>${esc(t.blurb)}</span>
        <em>${d ? (p.known[t.id] && !k ? 'Known already' : 'Done') : k ? `${k} of ${t.steps.length} done` : `${t.steps.length} pieces`}</em></button>`; }).join('')}</div></section>`).join('')}`;
  if ($('#look')) $('#look').onclick = () => learn(pack, all);
  const st = new Stage($('#demo'), {bare: true}); st.map(DEMO.map); st.play(DEMO.ev);
  leave.push(() => st.close());
}

/* ---------- quick check: skip what you know ---------- */
function quick(pack, areas) {
  const p = prog(pack.id), qs = topicsOf(areas).filter(t => t.quick); let i = 0; const got = [];
  const ask = () => {
    if (i >= qs.length) {
      const miss = qs.filter(t => !finished(p, t)), rest = topicsOf(areas).filter(t => !finished(p, t))[0];
      const start = miss[0] || rest;
      app.innerHTML = `<section class="card"><h1>${got.length} of ${qs.length} right</h1><p>${got.length ? `Marked as known: ${got.map(t => esc(t.title)).join(', ')}. You can still open them any time.` : 'No problem. That tells you where to begin.'}</p>
        ${start ? `<p>Good place to start: <b>${esc(start.title)}</b></p><div class="row"><button class="big" data-go="#/${pack.id}/${start.id}">Start ${esc(start.title)}</button>` : '<div class="row">'}<button class="big ghost" data-go="#/${pack.id}">See all topics</button></div></section>`;
      return;
    }
    const t = qs[i], q = t.quick;
    app.innerHTML = `<section class="card"><div class="cardtop"><button class="quiet" data-go="#/${pack.id}">Stop</button><span>${i + 1} of ${qs.length}: ${esc(t.title)}</span></div>${q.text ? prose(q.text) : `<p>What does this print?</p>`}${i ? '' : '<p class="calm">This only finds what you know already. "Not sure" is a good answer: you\'ll get a lesson on it.</p>'}${codeBlock(q.code, pack)}
      <div class="opts">${q.options.map((o, n) => `<button data-n="${n}">${esc(o)}</button>`).join('')}<button data-n="-1">Not sure</button></div><div class="after" aria-live="polite"></div></section>`;
    app.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === q.answer;
      app.querySelectorAll('.opts button').forEach(x => { x.disabled = true; if (+x.dataset.n === q.answer) x.className = 'yes'; });
      if (ok) { got.push(t); p.known[t.id] = 1; save(); } else b.className = 'no';
      $('.after').innerHTML = `<p><b>${ok ? 'Right.' : 'Not this time.'}</b> ${inline(q.why)}</p><button class="big">Next</button>`;
      $('.after button').onclick = () => { i++; ask(); }; $('.after button').focus({preventScroll: true}); $('.after').scrollIntoView({block: 'nearest'});
    });
  };
  ask();
}

/* ---------- running code: shared by lessons and the playground ---------- */
function bench(pack, host, {world, check, getCode, onresult, ed, stageAt}) {
  let eng = missing(pack) ? null : engine(pack.id);
  host.innerHTML = `<div class="getbox" data-id="${pack.id}"${eng ? ' hidden' : ''}>${needsOf(pack).length ? getBox(pack) : ''}</div><div class="runbar"${eng ? '' : ' hidden'}><button class="run big">Run</button><button class="stop big" hidden>Stop</button><span class="state" role="status"></span></div>
    <div class="stage"${world ? '' : ' hidden'}><canvas role="img" aria-label="Drawing area"></canvas><button class="quiet skip" hidden>Skip to end</button></div>
    <div class="term"><pre></pre><form class="ask" hidden><input id="ans" aria-label="Type your answer" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"><button>Enter</button></form></div><div class="verdict" aria-live="polite"></div>`;
  const stageBox = $('.stage', host); if (stageAt) stageAt.append(stageBox);
  const q = s => $(s, host) || $(s, stageBox) || (s === '.stage' ? stageBox : null), pre = q('.term pre'), form = q('.ask'), state = q('.state'), stage = new Stage(q('canvas'));
  if (world) stage.map(world);
  let token = 0, slow;
  let wait; const say = () => { clearTimeout(wait); if (!eng) return; if (eng.state === 'loading') wait = setTimeout(() => { state.textContent = `Still starting ${pack.name}. If this lasts, connect to the internet and open the app again.`; }, 15000); state.textContent = eng.state === 'loading' ? `Starting ${pack.name}` : eng.state === 'broken' ? `${pack.name} could not start` : ''; };
  if (eng) eng.onstate = say; say();
  q('.runbar').addEventListener('packs', () => { if (eng || missing(pack)) return; eng = engine(pack.id); eng.onstate = say; say(); q('.getbox').hidden = true; q('.runbar').hidden = false; });
  const busy = on => { q('.run').hidden = on; q('.stop').hidden = !on; clearTimeout(slow); if (on) slow = setTimeout(() => { if (eng.state === 'ready') state.textContent = 'Still going. If it looks stuck, press Stop.'; }, 6000); else say(); };
  async function run() {
    if (!eng) return q('.getbox').scrollIntoView({block: 'center'});
    const my = ++token, seed = Math.floor(Math.random() * 1e9), inputs = [], code = getCode(); let seen = 0;
    host.querySelector('.verdict').innerHTML = ''; pre.textContent = ''; form.hidden = true; ed?.mark(0);
    if (world) stage.map(world); else q('.stage').hidden = true;
    document.activeElement?.blur?.(); q('.runbar').scrollIntoView({block: 'nearest'});
    for (;;) {
      busy(true); let first = true;
      const res = await eng.run({code, inputs, seed, world, check}, t => { if (my !== token) return; if (first) { pre.textContent = ''; first = false; } pre.textContent += t; pre.scrollTop = 1e9; });
      if (my !== token) return;
      busy(false);
      if (res.broken) { q('.verdict').innerHTML = `<div class="bad"><b>${esc(pack.name)} could not start on this device.</b><p>Connect to the internet and open the app again, so it can fetch anything that's missing. If it keeps happening, update iPadOS.</p><p class="raw">${esc(eng.why || '')}</p></div>`; return; }
      if (res.stopped) { q('.verdict').innerHTML = '<div class="note"><b>Stopped.</b></div>'; return; }
      if (res.events?.length || world) {
        q('.stage').hidden = false; q('.skip').hidden = (res.events.length - seen) < 12;
        if (world && seen) stage.map(world);
        q('.stage').scrollIntoView({block: 'nearest'});
        await stage.play(res.events, seen); seen = res.events.length;
        if (my !== token) return; q('.skip').hidden = true;
      }
      if (!res.waiting) { done(res); return; }
      const ans = await new Promise(ok => {
        form.hidden = false; const i = q('#ans'); i.value = ''; i.focus({preventScroll: true}); form.scrollIntoView({block: 'nearest'});
        form.onsubmit = e => { e.preventDefault(); ok(i.value); };
      });
      if (my !== token) return;
      form.hidden = true; inputs.push(ans);
    }
  }
  function done(res) {
    const v = q('.verdict');
    if (res.error) {
      const x = res.error; if (x.line) ed?.mark(x.line);
      v.innerHTML = `<div class="bad"><b>${x.line ? `Look at line ${x.line}` : 'It stopped'}</b><p>${esc(x.help)}</p>${x.raw ? `<p class="raw">${esc(x.raw)}</p>` : ''}</div>`;
    } else if (!pre.textContent && !res.events?.length) pre.textContent = '(It ran, but printed nothing.)';
    onresult(res, v); v.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  }
  q('.run').onclick = run;
  q('.stop').onclick = () => eng?.stop();
  q('.skip').onclick = () => stage.finish();
  leave.push(() => { ed?.close(); token++; if (eng) { eng.stop(); eng.onstate = () => {}; } clearTimeout(slow); clearTimeout(wait); stage.close(); });
  return {run, clear() { q('.verdict').innerHTML = ''; }};
}

/* ---------- one topic, step by step: each lesson comes just before the exercises that need it ---------- */
const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 4.8 7 4.5 3 4.5v13c4 0 7 .3 9 2 2-1.7 5-2 9-2v-13c-4 0-7 .3-9 2zm0 0v13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const rail = (p, t, base, now) => `<nav aria-label="Pieces">${t.flow.map(f => {
  const isStep = typeof f === 'number', x = isStep ? t.steps[f - 1] : t.learn[f.slice(1) - 1], ok = p.done[isStep ? x.id : lessonId(t, f)];
  return `<button data-go="${base}${f}" class="${ok ? 'ok' : ''}${isStep ? '' : ' book'}" ${f === now ? 'aria-current="step"' : ''} aria-label="${isStep ? `Piece ${f}` : 'Lesson'}: ${esc(x.title)}${ok ? ', done' : ''}">${isStep ? f : BOOK}</button>`; }).join('')}</nav>`;
function lesson(pack, areas, t, f) {
  const p = prog(pack.id), base = `#/${pack.id}/${t.id}/`, x = t.learn[f.slice(1) - 1], next = t.flow[t.flow.indexOf(f) + 1], title = next && (typeof next === 'number' ? t.steps[next - 1] : t.learn[next.slice(1) - 1]).title;
  p.last = t.id; save();
  app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>${esc(t.title)}</b>
      ${rail(p, t, base, f)}</header>
    <div class="lesson learn"><p class="tag">${BOOK} Lesson</p><div class="body"></div></div>
    <footer class="after-lesson"><button class="big" id="on"></button><span></span></footer></div>`;
  const on = $('#on'), done = () => { on.textContent = !next ? 'All topics' : typeof next === 'number' ? 'Now try it' : 'Next lesson'; on.classList.remove('ghost'); $('.after-lesson span').textContent = next ? title : ''; };
  on.textContent = 'Skip this lesson'; on.classList.add('ghost');
  on.onclick = () => { p.done[lessonId(t, f)] = 1; save(); go(next ? base + next : `#/${pack.id}`); };
  idea($('.lesson .body'), pack, x, done);
  document.body.className = 'fixed'; fit();
  $('.bar [aria-current]')?.scrollIntoView({block: 'nearest', inline: 'center'});
}
function work(pack, areas, t, n) {
  document.body.className = 'fixed'; fit();
  const p = prog(pack.id), s = t.steps[n], next = t.flow[t.flow.indexOf(n + 1) + 1], nextLesson = typeof next === 'string' && t.learn[next.slice(1) - 1], base = `#/${pack.id}/${t.id}/`, final = n === t.steps.length - 1;
  p.last = t.id; save();
  const all = topicsOf(areas), after = all.slice(all.findIndex(x => x.id === t.id) + 1).find(x => !finished(p, x)) || all.find(x => x.id !== t.id && !finished(p, x));
  app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>${esc(t.title)}</b>
      ${rail(p, t, base, n + 1)}</header>
    <div class="panes"><article class="read">${t.learn ? `<button class="learnbtn" id="learn">Remind me how this works</button>` : ''}<h1>${esc(s.title)}</h1>${prose(s.text)}<div class="map"></div><div class="help"></div>
      ${!final && !finished(p, t) && areas.find(a => a.id === t.area).id !== 'projects' ? `<div class="skipbox"><p>Know this already?</p><button class="quiet" data-go="${base}${t.steps.length}">Jump to the final challenge</button><button class="quiet" id="known">Mark topic as known</button></div>` : ''}</article>
    <section class="do"></section></div></div>`;
  if ($('#learn')) $('#learn').onclick = () => { const before = t.flow.slice(0, t.flow.indexOf(n + 1)).filter(f => typeof f === 'string'); learn(pack, all, t.id, Math.max(0, before.length - 1)); };
  if ($('#known')) $('#known').onclick = () => { p.known[t.id] = 1; save(); go(`#/${pack.id}`); };
  const box = $('.do');
  const nextUp = () => final ? `<b>${esc(t.title)} is finished.</b><div class="row">${after ? `<button class="big" data-go="#/${pack.id}/${after.id}">Next: ${esc(after.title)}</button>` : ''}<button class="big ghost" data-go="#/${pack.id}">All topics</button></div>` : `<div class="row"><button class="big" data-go="${base}${next}">${nextLesson ? `Next lesson: ${esc(nextLesson.title)}` : 'Next piece'}</button></div>`;
  const pass = (v, msg) => { p.done[s.id] = 1; save(); $('.bar [aria-current]').classList.add('ok'); v.innerHTML += `<div class="good"><b>${msg}</b>${nextUp()}</div>`; };

  if (s.kind === 'predict') {
    box.innerHTML = `<div class="scroll">${codeBlock(s.code, pack)}<p class="lead">What will it print?</p><div class="opts">${s.options.map((o, i) => `<button data-n="${i}">${esc(o)}</button>`).join('')}</div><div class="after" aria-live="polite"></div></div>`;
    box.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === s.answer;
      if (!ok) { b.className = 'no'; b.disabled = true; $('.after').innerHTML = `<p>Not that one. Follow the code line by line, then pick again.${t.learn ? ' Stuck? Tap <b>Remind me how this works</b>.' : ''}</p>`; return; }
      box.querySelectorAll('.opts button').forEach(x => x.disabled = true); b.className = 'yes';
      $('.after').innerHTML = `<p>${inline(s.why)}</p>`; pass($('.after'), 'Right.'); $('.after').scrollIntoView({block: 'nearest', behavior: 'smooth'});
    });
    return;
  }

  let fails = 0, shownHints = 0;
  const help = $('.help'), hints = s.hints || [];
  const drawHelp = () => {
    help.innerHTML = hints.slice(0, shownHints).map(h => `<div class="hint">${prose(h)}</div>`).join('')
      + (shownHints < hints.length ? `<button class="quiet" id="more">${shownHints ? 'Another hint' : 'Give me a hint'}</button>` : '')
      + (s.solution && (fails >= 4 || (hints.length && shownHints === hints.length)) ? '<button class="quiet" id="sol">Show one way to do it</button>' : '');
    if ($('#more')) $('#more').onclick = () => { shownHints++; drawHelp(); };
    if ($('#sol')) $('#sol').onclick = () => { $('#sol').outerHTML = `<div class="hint"><p>One way. Yours can be different. Try typing it yourself.</p>${codeBlock(s.solution, pack)}</div>`; };
  };
  drawHelp();
  const onresult = (res, v) => {
    if (res.error) { fails++; drawHelp(); return; }
    if (res.checked && res.fail) { fails++; v.innerHTML = `<div class="note"><b>Not yet</b><p>${esc(res.fail)}</p></div>`; drawHelp(); return; }
    pass(v, s.check || s.kind === 'arrange' ? ['That works.', 'Nice, all checks passed.', 'Correct.'][n % 3] : 'It runs. Change something and run it again, or move on.');
  };

  if (s.kind === 'arrange') {
    const right = s.code.trimEnd().split('\n').filter(l => l.trim()), pool = [...right, ...(s.extra ? s.extra.split('\n') : [])].map((l, id) => ({l, id}));
    for (let i = pool.length - 1, r = 7; i > 0; i--) { r = (r * 31 + 11) % 97; const j = r % (i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    let mine = [];
    box.innerHTML = '<div class="scroll"><p class="lead">Tap lines to add them. Tap again to take them out.</p><div class="build" aria-label="Your program"></div><div class="pool" aria-label="Lines to use"></div><div class="benchbox"></div></div>';
    const b = bench(pack, $('.benchbox'), {world: s.world, stageAt: s.world && $('.map'), getCode: () => mine.map(x => x.l).join('\n') + '\n', onresult: (res, v) => {
      if (!res.error && !s.check) { res.checked = true; const same = mine.map(x => x.l).join('\n') === right.join('\n'); if (!same) res.fail = "It runs, but it's not right yet. Read it from the top as if you were the computer."; }
      onresult(res, v);
    }, check: s.check});
    const draw = () => {
      const line = x => `<button data-id="${x.id}"><pre class="code still">${paint(x.l, pack)}</pre></button>`;
      $('.build').innerHTML = mine.map(line).join('') || '<p>Your program goes here</p>'; $('.pool').innerHTML = pool.filter(x => !mine.includes(x)).map(line).join('');
      box.querySelectorAll('.build button').forEach(e => e.onclick = () => { mine = mine.filter(x => x.id !== +e.dataset.id); b.clear(); draw(); });
      box.querySelectorAll('.pool button').forEach(e => e.onclick = () => { mine.push(pool.find(x => x.id === +e.dataset.id)); b.clear(); draw(); });
    };
    draw(); return;
  }

  const before = s.carry && p.code[t.steps[n - 1].id], start = before || s.code;
  box.innerHTML = '<div class="scroll"><div class="edbox"></div><div class="benchbox"></div><button class="quiet" id="reset">Start this piece again</button></div>';
  const ed = makeEditor($('.edbox'), pack, p.code[s.id] ?? start, v => { p.code[s.id] = v; save(); });
  const b = bench(pack, $('.benchbox'), {world: s.world, stageAt: s.world && $('.map'), check: s.check, getCode: ed.get, onresult: (res, v) => { onresult(res, v); if (res.checked && !res.fail) p.code[s.id] = ed.get(); }, ed});
  ed.onrun = b.run;
  const rs = $('#reset'); let armed;
  rs.onclick = () => { if (!armed) { armed = setTimeout(() => { armed = 0; rs.textContent = 'Start this piece again'; }, 3000); rs.textContent = 'Tap again to lose your changes'; return; } clearTimeout(armed); armed = 0; rs.textContent = 'Start this piece again'; ed.set(start); b.clear(); };
}

/* ---------- playground ---------- */
function playground(pack) {
  document.body.className = 'fixed'; fit();
  const p = prog(pack.id), kinds = pack.playground;
  const add = (name, code) => { const f = {id: Date.now().toString(36), name, code}; p.files.unshift(f); save(); return f; };
  let f = p.files.find(x => x.id === p.file) || p.files[0] || add('My first program', Object.values(kinds)[0]);
  const draw = () => {
    leave.forEach(x => x()); leave = []; p.file = f.id; save();
    app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>Playground</b></header><div class="panes"><aside class="read files"><h1>My programs</h1>
      <div class="new">${Object.keys(kinds).map(k => `<button class="quiet" data-new="${esc(k)}">New: ${esc(k)}</button>`).join('')}</div>
      <ul>${p.files.map(x => `<li><button data-f="${x.id}" ${x === f ? 'aria-current="true"' : ''}>${esc(x.name)}</button></li>`).join('')}</ul></aside>
      <section class="do"><div class="scroll"><div class="row filebar"><input id="fname" value="${esc(f.name)}" maxlength="40" aria-label="Program name"><button class="quiet" id="share">Share</button><button class="quiet" id="del">Delete</button></div><div class="edbox"></div><div class="benchbox"></div></div></section></div></div>`;
    const ed = makeEditor($('.edbox'), pack, f.code, v => { f.code = v; save(); });
    ed.onrun = bench(pack, $('.benchbox'), {getCode: ed.get, onresult() {}, ed}).run;
    $('#fname').oninput = e => { f.name = e.target.value || 'Untitled'; $(`[data-f="${f.id}"]`).textContent = f.name; save(); };
    app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = p.files.find(x => x.id === b.dataset.f); draw(); });
    app.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { f = add(`${b.dataset.new} ${p.files.length + 1}`, kinds[b.dataset.new]); draw(); });
    $('#del').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to delete'; return; } p.files = p.files.filter(x => x !== f); f = p.files[0] || add('My program', Object.values(kinds)[0]); draw(); };
    $('#share').onclick = async () => {
      const file = new File([f.code], (f.name.replace(/[^\w-]+/g, '_') || 'program') + '.' + pack.ext, {type: 'text/plain'});
      try { if (navigator.canShare?.({files: [file]})) return await navigator.share({files: [file]}); } catch (e) { if (e.name === 'AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
  };
  draw();
}

route();
}
