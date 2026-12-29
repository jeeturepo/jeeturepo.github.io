{
const $ = (q, r = document) => r.querySelector(q), app = $('#app');
const packs = window.PACKS, KEY = 'bench.v1';

/* ---------- saved on this device ---------- */
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch {}
db ??= {people: [], now: null, open: false};
let saveTimer;
const flushSave = () => { clearTimeout(saveTimer); saveTimer = 0; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const save = () => { saveTimer ||= setTimeout(flushSave, 300); };
addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => document.hidden && flushSave());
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
const engine = id => engines[id] ??= new Engine(packOf(id));
const topicsOf = areas => areas.flatMap(a => a.topics.map(t => ({...t, area: a.id})));
const finished = (p, t) => p.known[t.id] || p.done[t.steps.at(-1).id] || t.steps.every(s => p.done[s.id]);

/* ---------- offline ---------- */
let off = {s: 'none'};
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const offText = () => off.s === 'saved' ? 'Works offline' : off.s === 'saving' ? `Saving for offline ${Math.floor(off.part * 100)}%` : off.s === 'update' ? 'Update ready' : off.s === 'na' ? 'Online only here' : off.s === 'none' ? 'Checking offline copy' : 'Not saved for offline. Tap to retry';
const showOff = o => { off = {...off, ...o}; document.querySelectorAll('.off').forEach(e => { e.textContent = offText(); e.dataset.s = off.s; }); };
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker; let had = !!sw.controller;
  sw.addEventListener('message', ({data}) => {
    if (data.t === 'saving' && off.s !== 'saved' && off.s !== 'update') showOff({s: 'saving', part: data.part});
    if (data.t === 'saved' && off.s !== 'update') showOff({s: 'saved'});
    if (data.t === 'unsaved' && off.s !== 'update') showOff({s: 'failed'});
  });
  sw.addEventListener('controllerchange', () => { if (had) { flushSave(); location.reload(); } had = true; });
  let seenReg;
  let tried = 0;
  off.retry = () => sw.register('sw.js').then(reg => {
    if (reg.active) reg.active.postMessage('check');
    if (reg === seenReg) return; seenReg = reg;
    const waiting = () => reg.waiting && reg.active && (off.reg = reg, showOff({s: 'update'}));
    waiting();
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
  const e = engine(pack.id); // start warming up early
  e.onstate = () => {};
  if (b === 'play') playground(pack);
  else if (b === 'quick') quick(pack, areas);
  else { const t = topicsOf(areas).find(t => t.id === b); t ? work(pack, areas, t, Math.max(0, Math.min(t.steps.length - 1, (c | 0) - 1 || 0))) : home(pack, areas); }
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
    if (await hash('bench:' + $('#pw').value.trim().toLowerCase()) === window.PASSWORD_HASH) { db.open = true; flushSave(); route(); }
    else { $('.oops').textContent = "That's not it. Try again."; $('#pw').select(); }
  };
}
function people(first) {
  document.body.className = 'blue';
  const count = p => Object.values(p.langs || {}).reduce((n, l) => n + Object.keys(l.done).length, 0);
  app.innerHTML = `<section class="door wide">${ROBOT}<h1>Who's coding?</h1>
    <div class="who">${db.people.map(p => `<div><button class="big" data-p="${p.id}">${esc(p.name)}<small>${count(p)} steps done</small></button><button class="quiet" data-x="${p.id}">Remove</button></div>`).join('')}</div>
    <form><label for="nm">${db.people.length ? 'Add someone' : 'Your name'}</label><div class="row"><input id="nm" maxlength="20" autocomplete="off" autocorrect="off"><button class="big">Add</button></div></form>
    <p class="fine">Names and progress stay on this device.</p>${first ? '' : '<button class="quiet" data-go="#/">Back</button>'}</section>`;
  const pick = id => { db.now = id; flushSave(); go('#/'); };
  $('form').onsubmit = e => { e.preventDefault(); const name = $('#nm').value.trim(); if (!name) return $('#nm').focus(); const id = Date.now().toString(36); db.people.push({id, name, langs: {}}); pick(id); };
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => pick(b.dataset.p));
  app.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to delete their progress'; return; }
    db.people = db.people.filter(p => p.id !== b.dataset.x); if (db.now === b.dataset.x) db.now = null; flushSave(); route();
  });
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
      <p>${fresh ? 'Every topic is open. Start where you like and skip what you know.' : next ? esc(next.blurb) : 'Try the playground and build something of your own.'}</p>
      <div class="row">${fresh && tested ? `<button class="big" data-go="#/${pack.id}/quick">Find my starting point</button><button class="big ghost" data-go="#/${pack.id}/play">Playground</button>`
        : `${next ? `<button class="big" data-go="#/${pack.id}/${next.id}/${at + 1}">${p.last === next.id ? 'Carry on' : 'Start'}</button>` : ''}<button class="big ghost" data-go="#/${pack.id}/play">Playground</button>${tested ? `<button class="big ghost" data-go="#/${pack.id}/quick">Quick check</button>` : ''}`}</div></div>
      <canvas id="demo" aria-hidden="true"></canvas></div></header>
    ${ipad && !standalone && off.s !== 'na' ? `<aside class="tip"><b>Put it on your Home Screen to use it offline.</b> Tap Share, then Add to Home Screen. Open it from the new icon once while you're online, and wait for "Works offline".</aside>` : ''}
    ${areas.map((a, n) => `<section class="area c${n % 5}"><h2>${esc(a.title)}</h2><p>${esc(a.blurb)}</p><div class="tiles">${a.topics.map(t => {
      const k = t.steps.filter(s => p.done[s.id]).length, d = finished(p, t);
      return `<button class="tile${d ? ' done' : ''}" data-go="#/${pack.id}/${t.id}/${Math.max(0, d ? 0 : t.steps.findIndex(s => !p.done[s.id])) + 1}"><code>${esc(t.glyph)}</code><b>${esc(t.title)}</b><span>${esc(t.blurb)}</span>
        <em>${d ? (p.known[t.id] && !k ? 'Known already' : 'Done') : k ? `${k} of ${t.steps.length} done` : `${t.steps.length} pieces`}</em></button>`; }).join('')}</div></section>`).join('')}`;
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
        ${start ? `<p>Good place to start: <b>${esc(start.title)}</b></p><div class="row"><button class="big" data-go="#/${pack.id}/${start.id}/1">Start ${esc(start.title)}</button>` : '<div class="row">'}<button class="big ghost" data-go="#/${pack.id}">See all topics</button></div></section>`;
      return;
    }
    const t = qs[i], q = t.quick;
    app.innerHTML = `<section class="card"><div class="cardtop"><button class="quiet" data-go="#/${pack.id}">Stop</button><span>${i + 1} of ${qs.length}: ${esc(t.title)}</span></div>${q.text ? prose(q.text) : `<p>What does this print?</p>`}${codeBlock(q.code, pack)}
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
  const eng = engine(pack.id);
  host.innerHTML = `<div class="runbar"><button class="run big">Run</button><button class="stop big" hidden>Stop</button><span class="state" role="status"></span></div>
    <div class="stage"${world ? '' : ' hidden'}><canvas role="img" aria-label="Drawing area"></canvas><button class="quiet skip" hidden>Skip to end</button></div>
    <div class="term"><pre></pre><form class="ask" hidden><input id="ans" aria-label="Type your answer" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"><button>Enter</button></form></div><div class="verdict" aria-live="polite"></div>`;
  const stageBox = $('.stage', host); if (stageAt) stageAt.append(stageBox);
  const q = s => $(s, host) || $(s, stageBox) || (s === '.stage' ? stageBox : null), pre = q('.term pre'), form = q('.ask'), state = q('.state'), stage = new Stage(q('canvas'));
  if (world) stage.map(world);
  let token = 0, slow;
  let wait; const say = () => { clearTimeout(wait); if (eng.state === 'loading') wait = setTimeout(() => { state.textContent = `Still starting ${pack.name}. If this lasts, connect to the internet and open the app again.`; }, 15000); state.textContent = eng.state === 'loading' ? `Starting ${pack.name}` : eng.state === 'broken' ? `${pack.name} could not start` : ''; };
  eng.onstate = () => { if (!q('.stop').hidden || eng.state !== 'ready') say(); else say(); }; say();
  const busy = on => { q('.run').hidden = on; q('.stop').hidden = !on; clearTimeout(slow); if (on) slow = setTimeout(() => { if (eng.state === 'ready') state.textContent = 'Still going. If it looks stuck, press Stop.'; }, 6000); else say(); };
  async function run() {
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
  q('.stop').onclick = () => eng.stop();
  q('.skip').onclick = () => stage.finish();
  leave.push(() => { ed?.close(); token++; eng.stop(); eng.onstate = () => {}; clearTimeout(slow); clearTimeout(wait); stage.close(); });
  return {run, clear() { q('.verdict').innerHTML = ''; }};
}

/* ---------- one topic, step by step ---------- */
function work(pack, areas, t, n) {
  document.body.className = 'fixed'; fit();
  const p = prog(pack.id), s = t.steps[n], base = `#/${pack.id}/${t.id}/`, final = n === t.steps.length - 1;
  p.last = t.id; save();
  const all = topicsOf(areas), after = all.slice(all.findIndex(x => x.id === t.id) + 1).find(x => !finished(p, x)) || all.find(x => x.id !== t.id && !finished(p, x));
  app.innerHTML = `<div class="work"><header class="bar"><button class="back" data-go="#/${pack.id}">Topics</button><b>${esc(t.title)}</b>
      <nav aria-label="Pieces">${t.steps.map((x, i) => `<button data-go="${base}${i + 1}" class="${p.done[x.id] ? 'ok' : ''}" ${i === n ? 'aria-current="step"' : ''} aria-label="Piece ${i + 1}: ${esc(x.title)}${p.done[x.id] ? ', done' : ''}">${i + 1}</button>`).join('')}</nav></header>
    <div class="panes"><article class="read"><h1>${esc(s.title)}</h1>${prose(s.text)}<div class="map"></div><div class="help"></div>
      ${!final && !finished(p, t) && areas.find(a => a.id === t.area).id !== 'projects' ? `<div class="skipbox"><p>Know this already?</p><button class="quiet" data-go="${base}${t.steps.length}">Jump to the final challenge</button><button class="quiet" id="known">Mark topic as known</button></div>` : ''}</article>
    <section class="do"></section></div></div>`;
  if ($('#known')) $('#known').onclick = () => { p.known[t.id] = 1; save(); go(`#/${pack.id}`); };
  const box = $('.do');
  const nextUp = () => final ? `<b>${esc(t.title)} is finished.</b><div class="row">${after ? `<button class="big" data-go="#/${pack.id}/${after.id}/1">Next: ${esc(after.title)}</button>` : ''}<button class="big ghost" data-go="#/${pack.id}">All topics</button></div>` : `<div class="row"><button class="big" data-go="${base}${n + 2}">Next piece</button></div>`;
  const pass = (v, msg) => { p.done[s.id] = 1; save(); app.querySelectorAll('.bar nav button')[n].classList.add('ok'); v.innerHTML += `<div class="good"><b>${msg}</b>${nextUp()}</div>`; };

  if (s.kind === 'predict') {
    box.innerHTML = `<div class="scroll">${codeBlock(s.code, pack)}<p class="lead">What will it print?</p><div class="opts">${s.options.map((o, i) => `<button data-n="${i}">${esc(o)}</button>`).join('')}</div><div class="after" aria-live="polite"></div></div>`;
    box.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      const ok = +b.dataset.n === s.answer;
      if (!ok) { b.className = 'no'; b.disabled = true; $('.after').innerHTML = '<p>Not that one. Follow the code line by line, then pick again.</p>'; return; }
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
