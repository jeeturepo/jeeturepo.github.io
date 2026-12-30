{
const $ = (q, r = document) => r.querySelector(q), app = $('#app');
const packs = window.PACKS, BUILD = window.BUILD, KEY = 'bench.v1';

/* ---------- saved on this device ---------- */
let db, stored = null;  // stored: the text this tab last read or wrote
try { stored = localStorage.getItem(KEY); db = JSON.parse(stored); } catch {}
db ??= {people: [], now: null, open: false};
let saveTimer;
const write = () => { clearTimeout(saveTimer); saveTimer = 0; try { if (document.hidden && localStorage.getItem(KEY) !== stored) return; /* another tab has newer work */ const text = JSON.stringify(db); localStorage.setItem(KEY, text); stored = text; } catch {} };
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
const inline = s => esc(s).replace(/`([^`]+)`/g, (_, c) => `<code>${c.replace(/\*/g, '&#42;')}</code>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
// A block of ```Without ... ```With ... ``` shows two pieces of code, each under its name
const compare = (b, pack) => `<div class="versus">${b.split(/^```/m).slice(1, -1).map(x => { const at = x.indexOf('\n'); return `<figure><figcaption>${esc(x.slice(0, at))}</figcaption>${codeBlock(x.slice(at + 1).trimEnd(), pack)}</figure>`; }).join('')}</div>`;
const prose = (s, pack) => (s || '').split(/\n\s*\n/).map(b => {
  if (b.startsWith('```')) return compare(b, pack);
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
// A button that deletes asks first: it turns red, names what goes, and has Cancel beside it. Any other tap, or waiting, calls it off.
let calm = () => {};
document.addEventListener('click', e => { if (!e.target.closest('.sure')) calm(); }, true);
function sure(b, words, act) {
  if (b.classList.contains('sure')) { if (Date.now() - b.dataset.at > 500) { calm(); act(); } return; }
  calm();
  const was = b.textContent, no = document.createElement('button'); b.textContent = words; b.classList.add('sure'); b.dataset.at = Date.now();
  no.className = 'quiet'; no.type = 'button'; no.textContent = 'Cancel'; b.after(no);
  const timer = setTimeout(() => calm(), 5000);
  calm = () => { clearTimeout(timer); no.remove(); b.classList.remove('sure'); b.textContent = was; calm = () => {}; };
}
const missing = p => needsOf(p).length > 0 && off.s !== 'na' && !!navigator.serviceWorker?.controller && got[p.id]?.s !== 'saved';
const getBox = p => { const g = got[p.id] || {}, mb = Math.max(1, Math.round(p.bytes / 1e6));
  return g.s === 'saved' ? `<p><b>${esc(p.name)} works offline.</b></p><button class="quiet" data-drop="${p.id}">Remove it to save ${mb} MB</button>`
    : g.s === 'getting' ? `<p><b>Getting ${esc(p.name)}: ${Math.floor((g.part || 0) * 100)}%</b> Keep the app open.</p><progress value="${g.part || 0}"></progress>`
    : `<p><b>${g.s === 'failed' ? `The download stopped. It carries on from where it was.` : `${esc(p.name)} needs a download first.`}</b> It's ${mb} MB, once. After that it works offline.</p><button class="big" data-get="${p.id}">${g.s === 'failed' ? 'Try again' : `Get ${esc(p.name)}`}</button>`; };
const showGot = () => { document.querySelectorAll('.getbox').forEach(b => { b.innerHTML = getBox(packOf(b.dataset.id)); }); document.querySelectorAll('.runbar').forEach(b => b.dispatchEvent(new Event('packs'))); };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-get]'), d = e.target.closest('[data-drop]'), send = m => navigator.serviceWorker.controller?.postMessage(m);
  if (g) { const p = packOf(g.dataset.get); got[p.id] = {s: 'getting', part: 0}; showGot(); send({get: p.id, needs: needsOf(p)}); }
  if (d) sure(d, 'Remove the download. Programs and progress stay', () => {
    const p = packOf(d.dataset.drop); engines[p.id]?.close(); delete engines[p.id];
    const used = new Set(packs.filter(x => x !== p && x.id !== p.id && !(p.needs || []).includes(x.id) && got[x.id]?.s === 'saved').flatMap(needsOf)); send({drop: needsOf(p).filter(id => !used.has(id))}); });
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
  return need.length ? need[0] : flow[0];
}
const finished = (p, t) => p.known[t.id] || p.done[t.steps.at(-1).id] || t.steps.every(s => p.done[s.id]);

// 'done' means every piece. 'final' means only the last challenge and maybe some others. 'known' means marked as known.
const count = (p, t) => t.steps.filter(s => p.done[s.id]).length;
const status = (p, t) => count(p, t) === t.steps.length ? 'done' : p.done[t.steps.at(-1).id] ? 'final' : p.known[t.id] ? 'known' : count(p, t) ? 'part' : 'new';
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
function tally(p, a) {
  const n = {done: 0, final: 0, known: 0, part: 0, new: 0}; a.topics.forEach(t => n[status(p, t)]++);
  const all = a.topics.length, cleared = n.done + n.final + n.known === all;
  const text = n.done === all ? `All ${all} done` : n.new === all ? `${many(all, 'topic')}, not started`
    : [n.done && `${n.done} done`, n.final && `${many(n.final, 'final challenge')} passed`, n.known && `${n.known} known`, n.part && `${n.part} started`].filter(Boolean).join(', ') + (cleared ? '' : ` of ${all}`);
  const sum = all - n.new - n.part, brief = n.done === all || n.new === all ? text : sum ? `${cleared ? 'All' : sum + ' of'} ${all} cleared` : 'Started';
  return {...n, all, cleared, text, brief};
}

/* ---------- what's new, told once to each learner ---------- */
function whatsNew(pack, all) {
  const m = me(), ids = all.map(t => t.id), begun = Object.values(m.langs || {}).some(l => Object.keys(l.done).length || Object.keys(l.known).length);
  if (!m.seen) m.seen = {build: BUILD.id, topics: {}, fresh: {}, note: begun ? {why: 'update'} : null};
  const s = m.seen, had = s.topics[pack.id], add = had ? ids.filter(x => !had.includes(x)) : [];
  if (add.length) { s.fresh[pack.id] = [...(s.fresh[pack.id] || []), ...add]; s.note = {why: 'topics', lang: pack.id, ids: add}; }
  else if (s.build !== BUILD.id) s.note ??= {why: 'update'};
  s.build = BUILD.id; s.topics[pack.id] = ids; save();
  return s;
}

/* ---------- offline ---------- */
let off = {s: 'none'};
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const offText = () => off.s === 'saved' ? 'Works offline' : off.s === 'saving' ? `Saving for offline ${Math.floor(off.part * 100)}%` : off.s === 'new' ? 'Getting a new version' : off.s === 'update' ? 'New version ready. Tap to update' : off.s === 'na' ? 'Online only here' : off.s === 'none' ? 'Checking offline copy' : 'Not saved for offline. Tap to retry';
const showOff = o => { off = {...off, ...o}; document.querySelectorAll('.off').forEach(e => { e.textContent = offText(); e.dataset.s = off.s; }); document.querySelectorAll('.upd').forEach(e => { e.hidden = off.s !== 'update'; }); document.querySelectorAll('.news').forEach(e => { e.hidden = off.s === 'update'; }); };
const updateBox = (tag, cls) => `<${tag} class="upd ${cls}"${off.s === 'update' ? '' : ' hidden'}><span><b>New lessons and fixes are ready.</b> Your work is safe.</span> <button class="big" data-update>Update now</button></${tag}>`;
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker; let had = !!sw.controller;
  sw.addEventListener('message', ({data}) => {
    if (data.t === 'packs') { for (const p of packs) if (needsOf(p).length) { const ok = needsOf(p).every(id => data.saved.includes(id)); if (ok) got[p.id] = {s: 'saved'}; else if (got[p.id]?.s !== 'getting') got[p.id] = {s: 'none'}; } showGot(); }
    if (data.t === 'pack') { got[data.id] = data.failed ? {s: 'failed'} : {s: 'getting', part: data.part}; showGot(); }
    if (data.t === 'saving' && off.s !== 'failed' && off.s !== 'saved' && off.s !== 'update' && off.s !== 'new') showOff({s: 'saving', part: data.part});
    if (data.t === 'saved' && off.s !== 'update' && off.s !== 'new') showOff({s: 'saved'});
    if (data.t === 'unsaved' && off.s !== 'update' && off.s !== 'new') showOff({s: 'failed'});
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
      if (reg.waiting && reg.active && Date.now() - away > 60e3 && !document.querySelector('.stop:not([hidden]),.ask:not([hidden]),.move')) reg.waiting.postMessage('update'); else look();
    });
    addEventListener('online', look); setInterval(look, 30 * 60e3);
    reg.addEventListener('updatefound', () => { const w = reg.installing; if (reg.active) showOff({s: 'new'}); w.addEventListener('statechange', () => { if (w.state === 'installed') waiting(); if (w.state === 'redundant' && off.s !== 'update') { showOff({s: reg.active ? 'none' : 'failed'}); reg.active?.postMessage('check'); } }); });
  }).catch(() => {
    if (tried++ || !navigator.onLine) return showOff({s: 'failed'});
    showOff({s: 'na'}); document.querySelector('.tip')?.remove();
  });
  off.retry();
  navigator.storage?.persist?.().catch(() => {});
}
else off.s = 'na';
document.addEventListener('click', e => { if (!e.target.closest('.off,[data-update]')) return; if (off.s === 'update') off.reg.waiting.postMessage('update'); if (off.s === 'failed') { showOff({s: 'saving', part: 0}); off.retry(); } });

/* ---------- moving around ---------- */
let leave = [], homeAt = null;
const go = h => { if (location.hash === h) route(); else location.hash = h; };
addEventListener('hashchange', route);
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
// The browser sizes the page (100dvh), because a height measured here can be wrong while a phone wakes up, turns or unfolds, and
// would stay wrong. Only the on-screen keyboard needs measuring: iOS lays it over the page without telling the layout.
const fit = () => {
  const v = visualViewport, h = v ? v.height * v.scale : 0, keys = h > 60 && !!document.activeElement?.matches('input,textarea');
  document.documentElement.style.setProperty('--h', keys ? h + 'px' : '100dvh');
  document.body.classList.toggle('typing', keys && h < innerHeight * .78);
  if (v && $('.work')) scrollTo(0, 0);
};
visualViewport?.addEventListener('resize', fit); for (const e of ['resize', 'pageshow', 'focusin', 'focusout']) addEventListener(e, fit);
document.addEventListener('visibilitychange', fit); fit();

async function route() {
  leave.forEach(f => f()); leave = [];
  document.body.className = ''; fit();
  if (!db.open) return gate();
  const [, a, b, c] = location.hash.split('/');
  if (a === 'move') return move();
  if (!me()) return people(true);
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
  const y = !b && homeAt?.[0] === pack.id && homeAt[2] ? homeAt[1] : 0; // back from a topic: the same place on the map
  if (!b) homeAt = null; else if (homeAt) homeAt[2] = true;
  scrollTo(0, y);
}

/* ---------- password and learners ---------- */
const ROBOT = `<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M60 22V8" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="8" r="7" fill="#ff5a36"/><rect x="2" y="46" width="14" height="30" rx="6" fill="#13235a"/><rect x="104" y="46" width="14" height="30" rx="6" fill="#13235a"/><rect x="14" y="26" width="92" height="74" rx="20" fill="#e0a800"/><rect x="14" y="22" width="92" height="70" rx="20" fill="#ffd23f"/><circle cx="42" cy="52" r="14" fill="#fff"/><circle cx="78" cy="52" r="14" fill="#fff"/><circle cx="45" cy="54" r="7" fill="#13235a"/><circle cx="75" cy="54" r="7" fill="#13235a"/><path d="M44 76h32" stroke="#13235a" stroke-width="6" stroke-linecap="round"/></svg>`;
async function hash(s) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join(''); }
function gate() {
  document.body.className = 'blue';
  app.innerHTML = `<form class="door">${ROBOT}<h1>Code Bench</h1><p>Learn to code by writing real programs, one small piece at a time.</p><label for="pw">Password</label><input id="pw" type="password" autocapitalize="off" autocorrect="off" autocomplete="current-password" autofocus><p class="oops" role="alert"></p><button class="big">Open</button><p class="fine">No password? Ask the person who shared this with you.</p></form>`;
  $('form').onsubmit = async e => {
    e.preventDefault();
    if (await hash('bench:' + $('#pw').value.trim().toLowerCase()) === window.PASSWORD_HASH) { db.open = true; write(); route(); }
    else { $('.oops').textContent = "That's not it. Try again."; $('#pw').select(); }
  };
}
function people(first) {
  document.body.className = 'blue';
  const pieces = p => Move.size(p).pieces;
  const robots = `<p class="robots"><b>You'll meet a robot in many of the lessons.</b> It does exactly what your code tells it, so it's easy to picture what each line does. You don't need a real one, or to know anything about robots: in the Robot lab, you drive one on the screen. The same ideas build games, apps and websites.</p>`;
  app.innerHTML = `<section class="door wide">${ROBOT}<h1>Who's coding?</h1>${db.people.length ? '' : robots}
    <div class="who">${db.people.map(p => `<div><button class="big" data-p="${p.id}">${esc(p.name)}<small>${many(pieces(p), 'piece')} done</small></button><button class="quiet" data-x="${p.id}">Remove</button></div>`).join('')}</div>
    <form><label for="nm">${db.people.length ? 'Add someone' : 'Your first name or a nickname'}</label><div class="row"><input id="nm" maxlength="20" autocomplete="off" autocorrect="off"><button class="big">${db.people.length ? 'Add' : 'Start'}</button></div></form>
    <button class="quiet" data-go="#/move">${db.people.length ? 'Move to another device' : 'Started on another device? Bring your progress'}</button>${db.people.length ? robots : ''}
    <p class="fine">Names and progress stay on this device, unless you move them.</p><p class="fine">Version: ${new Date(BUILD.at).toLocaleString([], {day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit'})}</p>${first ? '' : '<button class="quiet" data-go="#/">Back</button>'}</section>`;
  const pick = id => { db.now = id; write(); go('#/'); };
  $('form').onsubmit = e => { e.preventDefault(); const name = $('#nm').value.trim(); if (!name) return $('#nm').focus(); const id = Date.now().toString(36); db.people.push({id, name, langs: {}}); pick(id); };
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => pick(b.dataset.p));
  app.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const x = db.people.find(p => p.id === b.dataset.x); sure(b, `Delete ${x.name} and ${many(pieces(x), 'piece')}`, () => {
    db.people = db.people.filter(p => p.id !== b.dataset.x); if (db.now === b.dataset.x) db.now = null; write(); route();
  }); });
}

/* ---------- moving to another device: save a file here, open it there ---------- */
const holds = p => { const n = Move.size(p); return `${many(n.pieces, 'piece')} done${n.programs ? `, ${many(n.programs, 'program')}` : ''}`; };
// Another window may have saved since this one last looked. Take that in before saving, or it would be lost
const reread = () => { if (saveTimer) return; try { const now = localStorage.getItem(KEY); if (now && now !== stored) { db = JSON.parse(now); stored = now; } } catch {} };
function move() {
  flushSave(); // nothing of its own left to save, so reread() can trust what's stored
  document.body.className = '';
  const site = location.host + location.pathname.replace(/index\.html$/, ''), shares = ipad || /Android/.test(navigator.userAgent), byId = id => db.people.find(p => p.id === id);
  const show = html => { app.innerHTML = `<section class="card move">${html}</section>`; scrollTo(0, 0); const h = $('h1'); h.tabIndex = -1; h.focus({preventScroll: true}); };
  const find = name => `Tap <b>Open a file</b> and pick ${name ? `<b>${esc(name)}</b>` : 'the file'}. It's often in Downloads. If it came by email, download it from the email first.`;
  const from = '<b>Move to another device</b>', apart = ipad && !standalone ? `<p><b>On this ${/iPhone/.test(navigator.userAgent) ? 'iPhone' : 'iPad'}:</b> if you use the Code Bench icon on your Home Screen, open that first. The icon and Safari keep separate progress.</p>` : '';
  const NOT = 'That isn\'t a Code Bench file. Look for one with a name like "Ada-code-bench.json".';
  const oops = text => { const o = $('.oops'); o.textContent = text; o.scrollIntoView({block: 'nearest'}); };
  let sending = false;
  const start = note => {
    const all = db.people, one = me() || (all.length === 1 && all[0]), order = one ? [one, ...all.filter(p => p !== one)] : all;
    const open = `<input type="file" id="pick" hidden><div class="row"><button class="big${all.length ? ' ghost' : ''}" id="open">Open a file</button></div><p class="oops" role="alert"></p>`;
    show(`<div class="cardtop"><button class="quiet" data-go="#/people">Back</button></div><h1>${all.length ? 'Move to another device' : 'Bring your progress here'}</h1>${note ? `<div class="good" role="status"><b>${note}</b></div>` : ''}
      <p>You save a file on one device and open it on the other. Your finished pieces, your code and your Playground programs all go with you.</p>${apart}
      ${all.length ? `<div class="box"><h2>On the device that has your progress</h2><p>${shares ? 'Tap the button, then choose how to send the file. <b>AirDrop</b> works for a Mac or iPad nearby. <b>Mail</b> works for any computer: send it to yourself.' : 'Save your file, then get it to the other device. You could email it to yourself, or use a USB stick or a shared folder.'}</p>
        <div class="row">${order.map((p, i) => `<button class="big${i ? ' ghost' : ''}" data-save="${p.id}">Save ${esc(p.name)}'s file</button>`).join('')}</div><div class="saved" role="status"></div></div>
      <div class="box"><h2>On the device you're moving to</h2><ol><li>Open <b>${esc(site)}</b> there, with the same password.</li><li>Tap <b>Started on another device?</b> If someone already uses Code Bench there, tap the name at the top, then ${from}.</li><li id="which">${find()}</li></ol>${open}</div>`
      : `<div class="box"><h2>1. On your other device</h2><p>Open Code Bench, tap your name at the top, then ${from}. Save your file and send it here.</p></div><div class="box"><h2>2. On this device</h2><p>${find()}</p>${open}</div>`}`);
    app.querySelectorAll('[data-save]').forEach(b => b.onclick = () => give(b.dataset.save));
    $('#open').onclick = () => $('#pick').click();
    $('#pick').onchange = async e => {
      const f = e.target.files[0], box = e.target; if (!f) return;
      let got = {bad: 'other'}; try { if (f.size < 2e7) got = Move.read(await f.text()); } catch { got = {bad: 'lost'}; }
      if (!box.isConnected) return; // left this screen meanwhile
      box.value = '';
      if (got.bad) oops(got.bad === 'newer' ? 'That file is from a newer Code Bench. Connect this device to the internet, open Code Bench again to update it, then try once more.'
        : got.bad === 'lost' ? "That file couldn't be opened. Try once more, or save a new one on the other device." : NOT);
      else { reread(); choose(got); }
    };
  };
  async function give(id) {
    if (sending) return; // the share sheet is still open
    reread(); const p = byId(id); if (!p) return start();
    const text = Move.save(p); write();
    const name = `${p.name.replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '') || 'my'}-code-bench.json`, file = new File([text], name, {type: 'application/json'});
    const told = html => { const s = $('.saved'); if (!s) return; $('#which').innerHTML = find(name); s.innerHTML = `<div class="good">${html}<p>It's a copy. ${esc(p.name)}'s progress stays here too, and from now on the two devices don't update each other. To move newer work later, save a new file.</p></div>`; s.scrollIntoView({block: 'nearest'}); };
    // Phones and tablets have a share sheet. On a computer, a file in Downloads is easier to find
    if (shares && navigator.canShare?.({files: [file]})) {
      sending = true;
      try { await navigator.share({files: [file]}); return told('<b>Your file is ready.</b><p>If you sent it, go to your other device and do what it says below. If you saved it to Files, send it from there.</p>'); }
      catch (e) { if (e.name === 'AbortError' || e.name === 'InvalidStateError') return; }
      finally { sending = false; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60e3);
    told(`<b>Saved. Look in your Downloads for ${esc(name)}.</b><p>Send it to your other device, then do what it says below there.</p>`);
  }
  const choose = ({person: x, at}) => {
    const all = db.people, same = all.find(p => x.id && p.id === x.id) || all.find(p => p.name.trim().toLowerCase() === x.name.toLowerCase()), n = esc(x.name);
    show(`<h1>${n}'s file</h1><p><b>${holds(x)}.</b>${at ? ` Saved ${new Date(at).toLocaleString([], {day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit'})}.` : ''}</p>
      ${same ? `<p>${esc(same.name)} is already on this device, with ${holds(same)}. The file is added to that. Nothing here is deleted.</p>` : ''}
      <div class="row"><button class="big" data-to="${same ? same.id : ''}">${same ? `Add it to ${esc(same.name)}` : `Add ${n} to this device`}</button><button class="quiet" id="no">Cancel</button></div>
      ${all.length ? `<details><summary>${same ? `Is this a different ${n}?` : `Is ${n} here under another name?`}</summary><div class="row">${same ? '<button class="quiet" data-to="">Add as a new person</button>' : all.map(p => `<button class="quiet" data-to="${p.id}">Add it to ${esc(p.name)}</button>`).join('')}</div></details>` : ''}`);
    $('#no').onclick = () => start();
    app.querySelectorAll('[data-to]').forEach(b => b.onclick = () => { try { bring(x, b.dataset.to); } catch { start(); oops(NOT); } });
  };
  const bring = (x, id) => {
    reread(); const to = byId(id); if (id && !to) return start(); // removed in another window
    const was = [db.people, db.now]; let mine = to;
    if (!mine) {
      let id = x.id, name = x.name, i = 2; if (!id || byId(id)) id = Date.now().toString(36);
      while (db.people.some(p => p.name.toLowerCase() === name.toLowerCase())) name = `${x.name.slice(0, 17)} ${i++}`;
      mine = {id, name, langs: {}, seen: {build: BUILD.id, topics: {}, fresh: {}, note: null}}; // everything is new to this device, so there's no news to tell
    }
    const {person, now, changed} = Move.merge(mine, x);
    const put = (people, who) => { db.people = people; db.now = who; write(); return stored === JSON.stringify(db); };
    if (!put(to ? was[0].map(p => p === to ? person : p) : [...was[0], person], person.id)) {
      put(...was); show(`<h1>There's no room on this device</h1><p>Nothing was changed. Free some space, then try again.</p><div class="row"><button class="big" id="again">Back</button></div>`); $('#again').onclick = () => start(); return;
    }
    const n = esc(person.name), wrote = stored, names = list => list.map(t => `<b>${esc(t)}</b>`).join(', ');
    show(`<h1>${to && !changed && !now.kept ? `${n} already had all of this` : `${n}'s progress is here`}</h1>
      ${!to || !changed ? `<p>${holds(person)}.</p>` : `<ul>${[now.pieces && `${many(now.pieces, 'more piece')} done`, now.reads && `${many(now.reads, 'more lesson')} read`, now.known && `${many(now.known, 'more topic')} marked as known`, now.programs && many(now.programs, 'new program'), now.newer && `Newer code for ${many(now.newer, 'piece')}`, now.renewed.length && `Newer version of ${names(now.renewed)}`].filter(Boolean).map(t => `<li>${t}</li>`).join('')}</ul>`}
      ${now.twice.map(([a, b]) => `<p>You changed <b>${esc(a)}</b> on both devices, so you have both now. The one from the file is called <b>${esc(b)}</b>.</p>`).join('')}
      ${now.kept ? `<p>You wrote different code for ${many(now.kept, 'piece')} on each device. This device kept the code that was already here. The other code is still on your other device.</p>` : ''}
      <div class="row"><button class="big" data-go="#/">Carry on</button>${!to || changed ? '<button class="quiet" id="undo">Undo</button>' : ''}</div>`);
    if ($('#undo')) $('#undo').onclick = () => {
      reread(); if (stored !== wrote) return start("Too late to undo: Code Bench was used in another window since then.");
      put(...was); start('Undone. This device is back to how it was.');
    };
  };
  start();
}

let relist = null; // set while the Playground is on screen: shows its list of programs again
/* ---------- one idea: words, a program to step through, and what to remember ---------- */
// bar: where the buttons go, so that a long lesson doesn't push them out of sight. Without it they're under the code
function idea(host, pack, x, onend, bar) {
  const rows = x.trace || []; let at = 0;
  host.innerHTML = `<h2>${esc(x.title)}</h2>${prose(x.text, pack)}${x.walk ? `<h3>Watch one run</h3><div class="walk"><div class="codeside">${codeBlock(x.walk, pack)}<div class="row steps"><button class="big ghost" id="prev">Back</button><button class="big" id="next">Next line</button><span class="count"></span></div></div><div class="boxes" aria-live="polite"></div></div>` : ''}
    ${x.short ? `<div class="short"><b>In short</b>${prose(x.short)}</div>` : ''}
    ${x.deeper ? `<details class="deeper"><summary><span><small>Go deeper, if you like</small>${esc(x.deeper.title)}</span></summary><div>${prose(x.deeper.text, pack)}<h3>Play with it</h3>${codeBlock(x.deeper.code.trimEnd(), pack)}<div class="row"><button class="big ghost" id="keep">Put it in my Playground</button><span role="status"></span></div></div></details>` : ''}`;
  if (x.deeper) $('#keep', host).onclick = e => { // it only adds a program, so nobody is pulled out of a lesson or an exercise
    const p = prog(pack.id), name = x.deeper.title.slice(0, 40); let f = p.files.find(f => f.name === name && f.code === x.deeper.code);
    if (!f) p.files.unshift(f = {id: Date.now().toString(36), name, code: x.deeper.code}); if (!relist) p.file = f.id; save(); relist?.(); // with the Playground open behind, the program on screen stays the current one
    e.target.setAttribute('aria-disabled', 'true'); $('.deeper [role=status]', host).textContent = relist ? "It's in your list of programs now." : "It's in your Playground now. Run it there, then change things.";
  };
  const prev = $('#prev', host), more = $('#next', host), count = $('.count', host), walk = $('.walk', host);
  const page = host.closest('.lesson'), near = () => !bar || walk.getBoundingClientRect().top < bar.getBoundingClientRect().top - 100;
  const recap = $('.short', host), unread = () => bar && recap && recap.getBoundingClientRect().bottom > bar.getBoundingClientRect().top + 1;
  let ended = false;
  const label = () => { // the reasons come first: Start waits until the program is in sight, and the lesson ends when "In short" has been in sight
    if (!host.isConnected) return;
    if (at && at >= rows.length) {
      if (!ended && !unread()) { ended = true; onend?.(); }
      more.textContent = ended ? 'Next line' : 'Read on'; more.disabled = ended; return;
    }
    more.disabled = false; more.textContent = at ? 'Next line' : near() ? 'Start' : 'Read on';
  };
  if (bar && walk) { bar.prepend($('.steps', host)); page.addEventListener('scroll', label); new ResizeObserver(label).observe(page); }
  const step = () => {
    const row = rows[at - 1], lines = host.querySelectorAll('.walk .code div'), printed = rows.slice(0, at).map(r => r[2]).join('');
    lines.forEach((l, i) => l.classList.toggle('now', !!row && i + 1 === row[0]));
    if (row) { const l = lines[row[0] - 1], p = $('.walk .code', host); if (p.scrollHeight > p.clientHeight) p.scrollTop = l.offsetTop - p.clientHeight / 2; }
    const inside = r => r?.[1].find(b => b[0] === 'in')?.[1], place = inside(row);
    const old = Object.fromEntries(rows.slice(0, Math.max(0, at - 1)).findLast(r => inside(r) === place)?.[1] || []);
    $('.boxes', host).innerHTML = `<p class="say">${row ? inline(row[3] || (row[2] ? 'It prints.' : 'This line runs.')) : 'Press <b>Start</b>, then watch what each line does.'}</p>
      ${place ? `<p class="place">${place.startsWith('class ') ? `Reading the ${esc(place)}` : `Inside ${esc(place)}()`}</p>` : ''}<div class="vars">${(row?.[1] || []).filter(b => b[0] !== 'in').map(([k, v]) => `<div class="${old[k] !== v ? 'fresh' : ''}${k === 'gives back' ? ' ret' : ''}"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
      ${rows.some(r => r[2]) ? `<div class="printed"><b>Printed so far</b><pre>${esc(printed)}</pre></div>` : ''}`;
    prev.disabled = !at; if (bar && !at && document.activeElement === prev) more.focus({preventScroll: true});
    prev.style.visibility = bar && !at ? 'hidden' : ''; /* keeps its place, so that no other button slides under a finger */ count.textContent = at ? `${at} of ${rows.length}` : '';
    if (at) walk.scrollIntoView({block: at === 1 && bar && walk.getBoundingClientRect().bottom > bar.getBoundingClientRect().top ? 'start' : 'nearest'});
    if (at && bar) { // on a small screen: what this line printed or changed must be in sight too
      const y = e => e.getBoundingClientRect(), up = y($('.walk .now', host)).top - y(page).top - 8;
      if (up < 0) page.scrollTop += up;
      const low = Math.max(0, ...[...host.querySelectorAll('.fresh'), row[2] && $('.printed', host)].filter(Boolean).map(e => y(e).bottom)), over = low - y(bar).top + 8;
      if (over > 0) page.scrollTop += Math.max(0, Math.min(over, Math.min(y($('.walk .now', host)).top, y($('.say', host)).top) - y(page).top - 8));
    }
    label();
  };
  if (x.walk) { more.onclick = () => {
    if (at && at >= rows.length) return recap.scrollIntoView({block: 'end'});
    if (at || near()) { at++; return step(); }
    const top = page.getBoundingClientRect().top, far = walk.getBoundingClientRect().top - top - 12;
    page.scrollBy({top: Math.min(far, page.clientHeight * .8), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
  }; prev.onclick = () => { at--; step(); }; step(); }
  if (!x.walk) onend?.();
}

/* ---------- walkthroughs, and "Ask a question": an answer from the lessons, or what an error message means ---------- */
const helpers = {}, helperOf = (pack, areas) => helpers[pack.id] ??= new Helper(areas, window.ASKS?.[pack.id]);
const askBtn = cls => `<button class="${cls}" data-ask>Ask a question</button>`;
// at: {topic, n} opens an idea. {q} opens with a question already asked. Nothing opens an empty question.
function learn(pack, areas, {topic, n = 0, q = ''} = {}) { let deep = false;
  document.querySelector('dialog.learn')?.remove();
  const d = document.createElement('dialog'), back = document.activeElement; d.className = 'learn';
  const topics = topicsOf(areas).filter(t => t.learn), helper = helperOf(pack, areas), [, , inside, piece] = location.hash.split('/'), working = inside && inside !== 'quick'; // working: a lesson, an exercise or a program is open behind this
  const shut = !working ? 'Close' : inside === 'play' ? 'Back to my program' : /^L/.test(piece) ? 'Back to the lesson' : 'Back to the exercise', pill = x => `<button class="quiet" data-t="${x.topic.id}" data-i="${x.n}">${esc(x.idea.title)}<small>${esc(x.topic.title)}</small></button>`;
  let timer, asked = !!q, all = false, spot = null; // spot: where the list was when a lesson was opened from it
  const wire = () => {
    d.querySelectorAll('[data-x]').forEach(b => b.onclick = () => d.close());
    d.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { spot = {top: $('.body', d).scrollTop, open: $('.bigger', d)?.open}; topic = b.dataset.t; n = +b.dataset.i; deep = 'deep' in b.dataset; drawIdea(); deep = false; });
    if ($('#send', d)) $('#send', d).onclick = drawSend;
    d.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { $('#find', d).value = q = b.dataset.q; $('#find', d).dispatchEvent(new Event('input')); asked = true; answer(); });
  };
  const deeps = topics.flatMap(t => t.learn.map((x, i) => [t, x, i])).filter(([, x]) => x.deeper);
  const every = () => `<h2 class="sub">Every idea in ${esc(pack.name)}</h2>${deeps.length ? `<details class="bigger"><summary><span><small>Go deeper, if you like</small>${deeps.length === 1 ? 'One bigger question' : deeps.length + ' bigger questions'}</span></summary><div class="ideas">${deeps.map(([t, x, i]) => `<button class="quiet" data-t="${t.id}" data-i="${i}" data-deep>${esc(x.deeper.title)}<small>${esc(t.title)}</small></button>`).join('')}</div></details>` : ''}${topics.map(t => `<h3>${esc(t.title)}</h3><div class="ideas">${t.learn.map((x, i) => `<button class="quiet" data-t="${t.id}" data-i="${i}">${esc(x.title)}</button>`).join('')}</div>`).join('')}`;
  const answer = () => {
    clearTimeout(timer); const box = $('.found', d), r = helper.ask(q, !asked), b = r.best, x = b?.idea, name = esc(pack.name);
    const sub = t => `<h2 class="sub">${t}</h2>`, pills = title => r.more.length ? `${sub(title)}<div class="ideas">${r.more.map(pill).join('')}</div>` : '';
    const examples = helper.extra.try.length ? `${sub('You could ask')}<div class="ideas">${helper.extra.try.map(t => `<button class="quiet" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : '';
    const list = () => all ? every() : '<button class="quiet" id="every">See every idea</button>', none = (big, small) => `<p class="none"><b>${big}</b> ${small}</p>`;
    let status = '';
    if (!q.trim()) box.innerHTML = `<p class="none">I'm a word search, not a person. I look for your words, or an error message, in the ${name} lessons.</p>${examples}${every()}`;
    else if (r.kind === 'care' || r.kind === 'note' && asked) { status = r.title; box.innerHTML = `<div class="note reply"><h2 tabindex="-1">${esc(r.title)}</h2>${prose(r.text)}</div>${pills('Check the basics')}`; }
    else if (!asked && r.kind !== 'error') { // still typing: only lesson names, so that nothing big jumps about
      const some = r.kind === 'none' || r.kind === 'vague' || r.kind === 'note' ? [] : [b, ...r.more].filter(Boolean).slice(0, 4);
      box.innerHTML = `${sub(some.length ? 'Is it about one of these?' : 'Keep typing, then tap Ask')}<div class="ideas">${some.map(pill).join('')}</div>`;
    } else if (b) {
      const err = r.kind === 'error', code = x?.walk?.trimEnd().split('\n') || [], cut = code.length > 8 ? 6 : code.length; status = err ? b.help : `Found: ${x.title}`;
      box.innerHTML = `${err ? `<div class="bad said"><b>${r.unknown ? "I don't know this message." : 'What this message means'}</b><p>${b.line ? `<b>Look at line ${b.line}.</b> ` : ''}${inline(b.help)}</p></div>` : ''}
        ${x ? `<article class="answer"><p class="from">${err ? 'This lesson can help:' : 'From the lesson on'} <b>${esc(b.topic.title)}</b></p><h2 tabindex="-1">${esc(x.title)}</h2>${prose(x.short || x.text.split(/\n\s*\n/)[0])}
        ${cut ? codeBlock(code.slice(0, cut).join('\n'), pack) : ''}${cut < code.length ? `<p class="from">The first ${cut} of ${code.length} lines</p>` : ''}<div class="row"><button class="big" data-t="${b.topic.id}" data-i="${b.n}">${x.walk ? 'See it step by step' : 'Read the lesson'}</button>${working ? '' : `<button class="big ghost" data-go="#/${pack.id}/${b.topic.id}/L${b.n + 1}">Go to ${esc(b.topic.title)}</button>`}${x.deeper ? `<button class="big ghost" data-t="${b.topic.id}" data-i="${b.n}" data-deep>Go deeper: ${esc(x.deeper.title)}</button>` : ''}</div></article>` : ''}${pills('Not what you meant? Try one of these')}`;
    } else {
      const maybe = r.kind === 'maybe', vague = r.kind === 'vague'; status = maybe ? "I'm not sure what you mean" : vague ? 'Tell me a bit more' : "I can't find that";
      box.innerHTML = (vague ? none('Tell me a bit more.', 'What is it about?') : maybe ? none("I'm not sure what you mean.", 'Is it one of these? If not, ask it another way.') : none(`I can't find that in the ${name} lessons.`, (helper.extra.none ? esc(helper.extra.none) + ' ' : '') + 'I only know what the lessons teach. Try one or two main words, like ' + inline(helper.hints()) + '.')) + (r.worry ? '<p class="none">If something is worrying you, or someone is hurting you, please tell a grown-up you trust.</p>' : '') + (r.more.length ? `<div class="ideas">${r.more.map(pill).join('')}</div>` : examples) + list();
    }
    if (asked && q.trim() && ['answer', 'error', 'maybe', 'none'].includes(r.kind) && !helper.private(q, r))
      box.insertAdjacentHTML('beforeend', '<div class="further"><p><b>Want to know more?</b> Ask an AI, with your grown-up beside you.</p><button class="quiet" id="send">Ask an AI</button></div>');
    $('[role=status]', d).textContent = asked ? status : '';
    if ($('#every', d)) $('#every', d).onclick = () => { all = true; answer(); $('.sub:last-of-type', box)?.scrollIntoView(); };
    wire(); if (!all) $('.body', d).scrollTop = 0;
  };
  const drawAsk = () => {
    d.innerHTML = `<header><h1>Ask a question</h1><button class="quiet" data-x>${shut}</button></header>
      <form class="asking"><textarea id="find" rows="1" placeholder="${matchMedia('(max-width: 600px)').matches ? 'Type a question' : 'Type a question, or paste an error message'}" aria-label="Your question" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="search"></textarea><button class="big">Ask</button></form><p class="unseen" role="status"></p><div class="body"><div class="found"></div></div>`;
    const i = $('#find', d); i.value = q; requestAnimationFrame(() => q && grow());
    const grow = () => { i.style.height = '52px'; i.style.height = Math.min(102, i.scrollHeight + 4) + 'px'; }; // a pasted error has several lines
    const send = () => { q = i.value; asked = true; all = false; i.blur(); answer(); };
    i.oninput = () => { q = i.value; asked = all = false; grow(); clearTimeout(timer); timer = setTimeout(answer, 350); };
    i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } };
    $('form', d).onsubmit = e => { e.preventDefault(); send(); };
    answer(); wire();
  };
  const backToAsk = () => { asked = true; drawAsk(); ($('.found h2[tabindex]', d) || $('[data-x]', d)).focus({preventScroll: true}); if (spot) { const more = $('.bigger', d); if (more) more.open = spot.open; $('.body', d).scrollTop = spot.top; } };
  // The question goes to an AI only by the learner's own copy and paste. Nothing is sent from here.
  const drawSend = () => {
    spot = null; clearTimeout(timer); const p = prog(pack.id), b = helper.ask(q).best, home = topics.find(t => t.id === inside);
    let on = b?.idea ? {topic: b.topic, idea: b.idea} : null, step = null, code = '';
    if (home && piece) {
      const L = /^L/.test(piece), before = home.flow.slice(0, home.flow.findIndex(f => String(f) === piece) + 1).filter(f => typeof f === 'string');
      if (before.length) on = {topic: home, idea: home.learn[before.at(-1).slice(1) - 1]};
      if (!L) { step = home.steps[piece - 1]; code = step && p.code[step.id] || ''; }
    } else if (inside === 'play') code = (p.files.find(f => f.id === p.file) || p.files[0])?.code || '';
    code = code.trim(); if (code.length > 6000) code = code.slice(0, 6000) + '\n(The rest of the code is left out.)';
    d.innerHTML = `<header><h1 tabindex="-1">Ask an AI</h1><button class="quiet" id="all">Back to my question</button><button class="quiet" data-x>${shut}</button></header>
      <div class="body send"><ol><li>Get your grown-up. You'll use their AI, on their account, with them beside you.</li><li>Read the whole message. Is there a name, your school or anything private in it? Tap <b>Back to my question</b> and change it${code ? ', or leave your code out' : ''}.</li><li>Tap <b>Copy the message</b>. Open your grown-up's AI, then paste.</li></ol>
      ${code ? '<label class="tick"><input type="checkbox" id="mine"> Add my code to the message</label>' : ''}
      <h2 class="sub" id="what">This is what the AI will get</h2><pre class="message" tabindex="0" aria-labelledby="what"></pre>
      <p>An AI can be wrong and still sound sure. Run its code to check, and ask your grown-up if the explanation seems odd. Code Bench sends nothing itself.</p></div>
      <footer class="sendbar"><button class="big" id="copy">Copy the message</button><span id="told" role="status">${navigator.onLine ? '' : "You're offline. You can copy it now, and paste it when you're online."}</span></footer>`;
    const pre = $('.message', d), told = $('#told', d), show = () => { const mine = $('#mine', d)?.checked ? code : ''; pre.innerHTML = Tutor.message({language: pack.name, question: q.trim(), on, step, code: mine && '\0'}).split('\0').map(esc).join(`<span class="mono">${esc(mine)}</span>`); };
    show(); if ($('#mine', d)) $('#mine', d).onchange = () => { show(); told.textContent = ''; };
    $('#copy', d).onclick = async () => {
      try { await navigator.clipboard.writeText(pre.textContent); told.textContent = `Copied. Now paste it into the AI${navigator.onLine ? '' : " when you're online"}.`; }
      catch { const s = getSelection(), r = document.createRange(); r.selectNodeContents(pre); s.removeAllRanges(); s.addRange(r); pre.scrollIntoView({block: 'nearest'}); told.textContent = "It couldn't copy by itself. The message is selected: tap it, then choose Copy."; }
    };
    $('#all', d).onclick = backToAsk; wire(); $('.body', d).scrollTop = 0; $('h1', d).focus({preventScroll: true});
  };
  const drawIdea = () => {
    clearTimeout(timer); const t = topics.find(x => x.id === topic), x = t.learn[n];
    d.innerHTML = `<header><h1>${esc(t.title)}</h1><button class="quiet" id="all">${q.trim() ? 'Back to my question' : 'Ask a question'}</button><button class="quiet" data-x>${shut}</button></header>
      ${t.learn.length > 1 ? `<nav aria-label="Ideas">${t.learn.map((y, i) => `<button data-i="${i}" ${i === n ? 'aria-current="true"' : ''}>${esc(y.title)}</button>`).join('')}</nav>` : ''}
      <div class="body"></div>`;
    idea($('.body', d), pack, x);
    const more = deep && $('.deeper', d); if (more) { more.open = true; requestAnimationFrame(() => more.scrollIntoView({block: 'start'})); }
    if (n + 1 < t.learn.length) $('.body', d).insertAdjacentHTML('beforeend', `<button class="big ghost" id="more">Next idea: ${esc(t.learn[n + 1].title)}</button>`);
    if ($('#more', d)) $('#more', d).onclick = () => { n++; drawIdea(); };
    d.querySelectorAll('nav [data-i]').forEach(b => b.onclick = () => { n = +b.dataset.i; drawIdea(); });
    $('#all', d).onclick = backToAsk; wire(); $('.body', d).scrollTop = 0;
  };
  d.addEventListener('close', () => { clearTimeout(timer); d.remove(); if (back?.isConnected) back.focus({preventScroll: true}); });
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  leave.push(() => { clearTimeout(timer); d.remove(); });
  document.body.append(d); topic ? drawIdea() : drawAsk(); d.showModal();
}
document.addEventListener('click', async e => { const b = e.target.closest('[data-ask]'), pack = b && packOf(me()?.lang); if (pack) learn(pack, await lessons(pack.id), {q: b.dataset.ask}); });

/* ---------- the topic map ---------- */
const DEMO = {map: '#########\n#>...*..#\n#.##.##.#\n#....*.G#\n#########', ev: []};
{ let x = 1, y = 1; const f = n => { for (let i = 0; i < n; i++) { x += FACE[d][0]; y += FACE[d][1]; DEMO.ev.push(['go', x, y]); } }, t = n => { d = (d + n + 4) % 4; DEMO.ev.push(['turn', n]); }; let d = 0;
  DEMO.ev.push(['look', 6]); f(4); DEMO.ev.push(['pick', x, y]); t(-1); t(1); DEMO.ev.push(['look', 2]); f(2); t(1); f(2); t(1); f(2); DEMO.ev.push(['pick', x, y]); t(1); t(1); DEMO.ev.push(['look', 2]); f(2); DEMO.ev.push(['say', 'Done!']); }

function home(pack, areas) {
  const p = prog(pack.id), all = topicsOf(areas), left = all.filter(t => !finished(p, t));
  const last = all.find(t => t.id === p.last), next = last && !finished(p, last) ? last : left.find(t => !last || all.indexOf(t) > all.indexOf(last)) || left[0];
  const fresh = !Object.keys(p.done).length && !Object.keys(p.known).length;
  const py = packs[0], known = me().langs?.[py.id], newbie = fresh && pack !== py && !Object.keys({...known?.done, ...known?.known}).length; // the other languages build on the first one
  const tested = all.some(t => t.quick), sums = areas.map(a => tally(p, a)), areaOf = t => areas.find(a => a.id === t.area);
  const seen = whatsNew(pack, all), fresh1 = seen.fresh[pack.id] || [], note = seen.note, isNew = t => fresh1.includes(t.id) && status(p, t) === 'new';
  const again = all.find(t => status(p, t) !== 'done'), other = packs.find(l => l !== pack && !Object.keys(me().langs?.[l.id]?.done || {}).length);
  const idea1 = ['a number game that gets harder every round', 'a quiz about something your family argues over', 'a robot that finds its own way home', 'a drawing made of a hundred tiny shapes'][new Date().getDate() % 4];
  const toTry = areas.find((a, i) => sums[i].new === sums[i].all && a.id !== 'projects');
  const noteBox = () => {
    if (!note || (note.lang ? note.lang !== pack.id : fresh)) return '';
    const got = note.why === 'topics' ? all.filter(t => note.ids.includes(t.id)) : [], a = got.length ? areaOf(got[0]) : toTry;
    return `<aside class="tip news"${off.s === 'update' ? ' hidden' : ''}><span><b>${got.length ? `New: ${many(got.length, 'topic')}.` : 'Code Bench has been updated.'}</b> ${got.length ? esc(got.slice(0, 4).map(t => t.title).join(', ')) + (got.length > 4 ? ' and more.' : '.') : a ? `Have you seen ${esc(a.title)}? You haven't started it yet.` : 'Your work is all here.'}</span>
      ${a ? `<button class="big" data-area="${a.id}">Show me</button>` : ''}<button class="quiet" id="gotit">Got it</button></aside>`;
  };
  app.innerHTML = `<header class="hero"><nav><button class="name" data-go="#/people">${esc(me().name)}<span>Switch</span></button>
      ${packs.length > 1 ? `<div class="langs" role="group" aria-label="Language">${packs.map(l => `<button data-go="#/${l.id}" aria-pressed="${l === pack}">${esc(l.name)}</button>`).join('')}</div>` : ''}
      <button class="off" data-s="${off.s}">${offText()}</button></nav>
    <div class="top"><div><h1>${fresh ? `Pick a piece of ${esc(pack.name)}` : next ? `Next up: ${esc(next.title)}` : `You've ${sums.every(x => x.done === x.all) ? 'finished' : 'cleared'} every ${esc(pack.name)} topic`}</h1>
      <p>${newbie ? `<b>New to coding? Start with ${esc(py.name)}.</b> The ${esc(pack.name)} lessons are for people who know some already.` : fresh ? 'Each idea is shown first, then you try it. Every topic is open, so start where you like.' : next ? `<b>${esc(areaOf(next).title)}:</b> ${esc(next.blurb)}` : `Now build something of your own. One idea: ${idea1}.`}</p>
      <div class="row">${(() => {
        const btn = (words, to, main) => `<button class="big${main ? '' : ' ghost'}" data-go="#/${to}">${words}</button>`, look = all.some(t => t.learn) ? askBtn('big ghost') : '';
        if (!next) return btn('Build it in the Playground', pack.id + '/play', 1) + (again ? btn(`Try what you skipped: ${esc(again.title)}`, `${pack.id}/${again.id}`) : '') + (other ? btn(`Start ${esc(other.name)}`, other.id) : '') + look;
        if (fresh && tested) return (newbie ? btn(`Go to ${esc(py.name)}`, py.id, 1) : '') + btn(newbie ? `Start ${esc(pack.name)}` : 'Start at the beginning', `${pack.id}/${next.id}`, !newbie) + btn('I know some already', pack.id + '/quick') + btn('Playground', pack.id + '/play') + look;
        return btn(count(p, next) ? 'Carry on' : 'Start', `${pack.id}/${next.id}`, 1) + btn('Playground', pack.id + '/play') + look + (tested && all.some(t => t.quick && !finished(p, t)) ? btn('Quick check', pack.id + '/quick') : '');
      })()}</div></div>
      <canvas id="demo" aria-hidden="true"></canvas></div>
    <nav class="jump" aria-label="Areas">${areas.map((a, n) => `<button class="c${n % 6}${sums[n].done === sums[n].all ? ' all' : ''}" data-area="${a.id}"><b>${esc(a.title)}</b><span>${sums[n].done === sums[n].all ? '✓ ' : ''}${sums[n].brief}</span></button>`).join('')}</nav></header>
    ${updateBox('aside', 'tip')}${noteBox()}
    ${ipad && !standalone && off.s !== 'na' ? `<aside class="tip"><b>Put it on your Home Screen to use it offline.</b> Tap Share, then Add to Home Screen. Open it from the new icon once while you're online, and wait for "Works offline".</aside>` : ''}
    ${pack.review ? `<aside class="tip"><b>${esc(pack.name)} is new and still being checked.</b> Some lessons will change. If something seems wrong, it may not be you.</aside>` : ''}
    ${needsOf(pack).length && off.s !== 'na' ? `<aside class="tip getbox" data-id="${pack.id}">${getBox(pack)}</aside>` : ''}
    ${areas.map((a, n) => `<section class="area c${n % 6}" id="area-${a.id}"><div class="areahead"><h2>${esc(a.title)}</h2><b>${sums[n].text}</b></div><p>${esc(a.blurb)}</p><div class="tiles">${a.topics.map(t => {
      const k = count(p, t), n = t.steps.length, st = status(p, t);
      return `<button class="tile ${st}" data-go="#/${pack.id}/${t.id}"><code>${esc(t.glyph)}</code><b>${esc(t.title)}</b><span>${esc(t.blurb)}</span>
        <em>${isNew(t) ? '<mark>New</mark> ' : ''}${{done: '✓ Done', final: `✓ Final challenge passed. ${many(n - k, 'piece')} left to try`, known: 'Known already', part: `${k} of ${n} done`, new: many(n, 'piece')}[st]}</em></button>`; }).join('')}</div></section>`).join('')}<footer class="foot"><button class="quiet" data-go="#/move">Move to another device</button></footer>`;
  app.querySelectorAll('[data-area]').forEach(b => b.onclick = () => $(`#area-${b.dataset.area}`).scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));
  if ($('.news')) $('.news').onclick = e => { if (e.target.closest('button')) { seen.note = null; save(); $('.news').remove(); } };
  $('.langs [aria-pressed=true]')?.scrollIntoView({block: 'nearest', inline: 'center'});
  leave.push(() => { homeAt = [pack.id, scrollY, false]; });
  const st = new Stage($('#demo'), {bare: true}); st.map(DEMO.map); st.play(DEMO.ev);
  leave.push(() => st.close());
}

/* ---------- quick check: skip what you know ---------- */
function quick(pack, areas) {
  const p = prog(pack.id), qs = topicsOf(areas).filter(t => t.quick); let i = 0; const got = [];
  const ask = () => {
    if (i >= qs.length) {
      const miss = qs.filter(t => !finished(p, t)), rest = topicsOf(areas).filter(t => !finished(p, t))[0];
      const start = miss[0] || rest, checked = areas.filter(a => a.topics.some(t => t.quick));
      const ahead = areas.filter(a => !checked.includes(a) && a.topics.some(t => !finished(p, t))).map(a => ({title: a.title, to: a.topics.find(t => !finished(p, t)).id, before: checked.map(a => esc(a.title)).join(' and ')}));
      app.innerHTML = `<section class="card"><h1>${got.length} of ${qs.length} right</h1><p>${got.length ? `Marked as known: ${got.map(t => esc(t.title)).join(', ')}. You can still open them any time.` : 'No problem. That tells you where to begin.'}</p>
        ${!miss.length && ahead.length ? `<p>You know ${ahead[0].before}. Where next?</p><div class="row">${ahead.map((a, i) => `<button class="big${i ? ' ghost' : ''}" data-go="#/${pack.id}/${a.to}">${esc(a.title)}</button>`).join('')}` : start ? `<p>Good place to start: <b>${esc(start.title)}</b></p><div class="row"><button class="big" data-go="#/${pack.id}/${start.id}">Start ${esc(start.title)}</button>` : '<div class="row">'}<button class="big ghost" data-go="#/${pack.id}">See all topics</button></div></section>`;
      return;
    }
    const t = qs[i], q = t.quick;
    app.innerHTML = `<section class="card"><div class="cardtop"><button class="quiet" data-go="#/${pack.id}">Stop</button><span>${i + 1} of ${qs.length}: ${esc(t.title)}</span></div>${q.text ? prose(q.text) : `<p>What does this print?</p>`}${i ? '' : '<p class="calm">This only finds what you know already. "Not sure" is a good answer: you\'ll get a lesson on it.</p>'}${codeBlock(q.code, pack)}
      <div class="opts">${q.options.map((o, n) => `<button data-n="${n}">${esc(o)}</button>`).join('')}<button data-n="-1">Not sure</button></div><div class="after" aria-live="polite"></div></section>`;
    app.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === q.answer;
      app.querySelectorAll('.opts button').forEach(x => { x.disabled = true; if (+x.dataset.n === q.answer) x.className = 'yes'; });
      if (ok) { got.push(t); p.known[t.id] = 1; save(); } else if (b.dataset.n !== '-1') b.className = 'no';
      $('.after').innerHTML = `<p><b>${ok ? 'Right.' : b.dataset.n === '-1' ? "Good to know. Here's how it works:" : 'Not this time.'}</b> ${inline(q.why)}</p><button class="big">Next</button>`;
      $('.after button').onclick = () => { i++; ask(); }; $('.after button').focus({preventScroll: true}); $('.after').scrollIntoView({block: 'nearest'});
    });
  };
  ask();
}

/* ---------- running code: shared by lessons and the playground ---------- */
const shown = res => (res.out || '').split('\n').map(l => l.trimEnd()).join('\n').trimEnd() + JSON.stringify(res.events || []), NOTHING = shown({});
function bench(pack, host, {world, check, solution, getCode, onresult, ed, stageAt}) {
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
      busy(true); let first = true; const t0 = performance.now();
      const res = await eng.run({code, inputs, seed, world, check}, t => { if (my !== token) return; if (first) { pre.textContent = ''; first = false; } pre.textContent += t; pre.scrollTop = 1e9; });
      if (my !== token) return;
      // Not passed, but did what's on the screen come out right? Then say so, or the message seems to contradict the output. The
      // solution runs unseen, with the same typing and luck. Skipped after a slow run, so that nobody waits twice.
      if (res.checked && res.fail && !res.error && solution && shown(res) !== NOTHING && performance.now() - t0 < 3000) {
        const model = await eng.run({code: solution, inputs, seed, world, quiet: true}, () => {});
        if (my !== token) return;
        res.looksRight = !model.waiting && !model.error && !model.stopped && !model.broken && shown(model) === shown(res);
      }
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
      const said = (x.raw || x.help).split('\n')[0]; // offered only when there's a lesson that fits
      let fits; try { fits = helperOf(pack, window.LESSONS[pack.id]).error(said)?.idea; } catch {} // an extra must never hide the error itself
      if (fits) $('.bad', v).insertAdjacentHTML('beforeend', `<button class="quiet" data-ask="${esc(said)}">Show me a lesson about this</button>`);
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
    <footer class="after-lesson"><button class="big" id="on"></button><span></span>${askBtn('quiet push')}</footer></div>`;
  const on = $('#on'), done = () => { on.textContent = !next ? 'All topics' : typeof next === 'number' ? 'Now try it' : 'Next lesson'; on.classList.remove('ghost'); $('.after-lesson>span').textContent = next ? title : ''; };
  on.textContent = 'Skip this lesson'; on.classList.add('ghost');
  const born = performance.now(); // a double tap on "Next lesson" must not skip the lesson that has just opened
  on.onclick = () => { if (performance.now() - born < 700) return; p.done[lessonId(t, f)] = 1; save(); go(next ? base + next : `#/${pack.id}`); };
  idea($('.lesson .body'), pack, x, done, $('.after-lesson'));
  document.body.className = 'fixed'; fit();
  $('.bar [aria-current]')?.scrollIntoView({block: 'nearest', inline: 'center'});
}
function work(pack, areas, t, n) {
  document.body.className = 'fixed'; fit();
  const p = prog(pack.id), s = t.steps[n], next = t.flow[t.flow.indexOf(n + 1) + 1], nextLesson = typeof next === 'string' && t.learn[next.slice(1) - 1], base = `#/${pack.id}/${t.id}/`, final = n === t.steps.length - 1;
  p.last = t.id; save();
  const area = areas.find(a => a.id === t.area), all = topicsOf(areas), after = all.slice(all.findIndex(x => x.id === t.id) + 1).find(x => !finished(p, x)) || all.find(x => x.id !== t.id && !finished(p, x));
  app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>${esc(t.title)}</b>
      ${rail(p, t, base, n + 1)}</header>
    <div class="panes"><article class="read">${t.learn ? `<div class="row helpers"><button class="learnbtn" id="learn">Remind me how this works</button>${askBtn('quiet')}</div>` : ''}<h1>${esc(s.title)}</h1>${prose(s.text)}<div class="map"></div><div class="help"></div>
      ${!final && !finished(p, t) && area.id !== 'projects' ? `<div class="skipbox"><p>Know this already?</p><button class="quiet" data-go="${base}${t.steps.length}">Jump to the final challenge</button><button class="quiet" id="known">Mark topic as known</button></div>` : ''}</article>
    <section class="do"></section></div></div>`;
  if ($('#learn')) $('#learn').onclick = () => { const before = t.flow.slice(0, t.flow.indexOf(n + 1)).filter(f => typeof f === 'string'); learn(pack, areas, {topic: t.id, n: Math.max(0, before.length - 1)}); };
  if ($('#known')) $('#known').onclick = () => { p.known[t.id] = 1; save(); go(`#/${pack.id}`); };
  const box = $('.do');
  const nextUp = () => {
    if (!final) return `<div class="row"><button class="big" data-go="${base}${next}">${nextLesson ? `Next lesson: ${esc(nextLesson.title)}` : 'Next piece'}</button></div>`;
    const left = t.steps.length - count(p, t), sum = tally(p, area), to = after && areas.find(a => a.id === after.area), moving = to && to !== area;
    return `<b>${left ? `You passed the final challenge of ${esc(t.title)}.` : `${esc(t.title)} is finished.`}</b>${left ? `<p>${many(left, 'piece')} left to try, if you want more practice.</p>` : ''}
      ${sum.cleared ? `<p><b>You've ${sum.done === sum.all ? 'finished' : 'cleared'} ${esc(area.title)}.</b>${after ? '' : ` That was the last open topic in ${esc(pack.name)}.`}</p>` : ''}
      ${moving ? `<p>Next area: <b>${esc(to.title)}</b>. ${esc(to.blurb)}</p>` : ''}
      <div class="row">${after ? `<button class="big" data-go="#/${pack.id}/${after.id}">${moving ? 'Start' : 'Next:'} ${esc(after.title)}</button>` : `<button class="big" data-go="#/${pack.id}">See what to do next</button>`}${left ? `<button class="big ghost" data-go="#/${pack.id}/${t.id}">Pieces I skipped</button>` : ''}${after ? `<button class="big ghost" data-go="#/${pack.id}">All topics</button>` : ''}</div>${updateBox('div', 'updline')}`;
  };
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
    if (res.checked && res.fail) { fails++; v.innerHTML = `<div class="note">${res.looksRight ? `<b>${res.events?.length ? 'What it did here' : 'What it printed'} is right, but it's not finished yet</b><p>I test the code too. I found this:</p>` : '<b>Not yet</b>'}<p>${esc(res.fail)}</p></div>`; drawHelp(); return; }
    pass(v, s.check || s.kind === 'arrange' ? ['That works.', 'Nice, all checks passed.', 'Correct.'][n % 3] : 'It runs. Change something and run it again, or move on.');
  };

  if (s.kind === 'arrange') {
    const right = s.code.trimEnd().split('\n').filter(l => l.trim()), pool = [...right, ...(s.extra ? s.extra.split('\n') : [])].map((l, id) => ({l, id}));
    for (let i = pool.length - 1, r = 7; i > 0; i--) { r = (r * 31 + 11) % 97; const j = r % (i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    let mine = [];
    box.innerHTML = '<div class="scroll"><p class="lead">Tap lines to add them. Tap again to take them out.</p><div class="build" aria-label="Your program"></div><div class="pool" aria-label="Lines to use"></div><div class="benchbox"></div></div>';
    const b = bench(pack, $('.benchbox'), {world: s.world, stageAt: s.world && $('.map'), getCode: () => mine.map(x => x.l).join('\n') + '\n', onresult: (res, v) => {
      if (!res.error && !s.check) { res.checked = true; const same = mine.map(x => x.l).join('\n') === right.join('\n'); if (!same) res.fail = "It runs, but it's not right yet. Read it from the top as if you were the computer."; }
      onresult(res, v); const says = $('.bad p', v); // these lines can't be edited, so don't tell anyone to press Tab
      if (res.error && says) says.textContent = says.textContent.replace('needs to be pushed in with Tab.', 'should be one that is pushed in.').replace('This line has extra spaces at the start. Take them away.', "This line is pushed in, but the line before it doesn't end with a colon.");
      if (res.error) $('.bad p', v)?.insertAdjacentHTML('beforebegin', '<p>Try a different line there.</p>');
    }, check: s.check, solution: s.solution});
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
  const b = bench(pack, $('.benchbox'), {world: s.world, stageAt: s.world && $('.map'), check: s.check, solution: s.solution, getCode: ed.get, onresult: (res, v) => { onresult(res, v); if (res.checked && !res.fail) p.code[s.id] = ed.get(); }, ed});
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
  const draw = gone => {
    leave.forEach(x => x()); leave = []; p.file = f.id; save();
    app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>Playground</b>${askBtn('back push')}</header><div class="panes"><aside class="read files"><h1>My programs</h1>
      <div class="new">${Object.keys(kinds).map(k => `<button class="quiet" data-new="${esc(k)}">New: ${esc(k)}</button>`).join('')}</div>
      <ul></ul></aside>
      <section class="do"><div class="scroll">${gone ? `<div class="undo"><span>Deleted ${esc(gone[0].name)}.</span><button class="quiet" id="undo">Undo</button></div>` : ''}<div class="row filebar"><input id="fname" value="${esc(f.name)}" maxlength="40" aria-label="Program name"><button class="quiet" id="share">Share</button><button class="quiet" id="del">Delete</button></div><div class="edbox"></div><div class="benchbox"></div></div></section></div></div>`;
    const ed = makeEditor($('.edbox'), pack, f.code, v => { f.code = v; save(); });
    ed.onrun = bench(pack, $('.benchbox'), {getCode: ed.get, onresult() {}, ed}).run;
    $('#fname').oninput = e => { f.name = e.target.value || 'Untitled'; $(`[data-f="${f.id}"]`).textContent = f.name; save(); };
    relist = () => {
      $('.files ul').innerHTML = p.files.map(x => `<li><button data-f="${x.id}" ${x === f ? 'aria-current="true"' : ''}>${esc(x.name)}</button></li>`).join('');
      app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = p.files.find(x => x.id === b.dataset.f); draw(); });
    };
    relist(); leave.push(() => { relist = null; });
    app.querySelectorAll('[data-new]').forEach(b => b.onclick = () => { f = add(`${b.dataset.new} ${p.files.length + 1}`, kinds[b.dataset.new]); draw(); });
    $('#del').onclick = e => sure(e.target, 'Delete this program', () => { const was = [f, p.files.indexOf(f)]; p.files = p.files.filter(x => x !== f); f = p.files[0] || add('My program', Object.values(kinds)[0]); draw(was); });
    if (gone) { $('#undo').onclick = () => { p.files.splice(gone[1], 0, gone[0]); f = gone[0]; draw(); }; const t = setTimeout(() => $('.undo')?.remove(), 12000); leave.push(() => clearTimeout(t)); }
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
