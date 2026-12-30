// Moving a learner to another device: what goes in the file, reading a file safely, and adding it to what's already here.
// Nothing here touches the screen or the saved data. Checked by test/move.mjs.
window.Move = (() => {
  const KIND = 'code-bench-progress', V = 1, KEEP = 20;
  // A short fingerprint of a piece of code. Each device remembers the ones that it saved to a file or got from one, so that it can
  // tell "the other device carried on from here" (take the newer one) from "both were changed" (never drop either in silence).
  const mark = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const fileMark = f => mark(f.name + '\n' + f.code);
  const add = (list = [], ...more) => [...new Set([...more, ...list])].slice(0, KEEP); // newest first
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x), copy = x => JSON.parse(JSON.stringify(x));

  // The file for one learner. Also remembers, in `person`, what was put in it
  function save(person, at = Date.now()) {
    for (const l of Object.values(person.langs || {})) {
      for (const [k, code] of Object.entries(l.code)) (l.past ??= {})[k] = add(l.past[k], mark(code));
      for (const f of l.files) f.past = add(f.past, fileMark(f));
    }
    const {id, name, lang, langs} = person;
    return JSON.stringify({kind: KIND, v: V, at, person: {id, name, lang, langs}});
  }

  // Reads a file. Gives {person, at} with only what the app knows how to use, or {bad: 'other' | 'newer'}. Anybody could have made the file, so nothing in it is trusted
  function read(text) {
    let d; try { d = JSON.parse(text.replace(/^\uFEFF/, '')); } catch { return {bad: 'other'}; }
    if (!isObj(d) || d.kind !== KIND || !isObj(d.person)) return {bad: 'other'};
    if (!(d.v <= V)) return {bad: 'newer'};
    const str = (x, max) => typeof x === 'string' ? x.slice(0, max) : '', id = x => /^[a-z0-9]{1,24}$/.test(x) ? x : '', step = k => /^[\w#.-]{1,80}$/.test(k) && !(k in {});
    const pick = (o, ok, to) => Object.fromEntries(Object.entries(isObj(o) ? o : {}).filter(([k, v]) => step(k) && ok(v)).map(([k, v]) => [k, to(v)]));
    const marks = x => (Array.isArray(x) ? x : []).filter(m => typeof m === 'string' && m.length < 16).slice(0, KEEP);
    const p = d.person, langs = {}, name = str(p.name, 20).trim();
    if (!name) return {bad: 'other'};
    for (const [k, l] of Object.entries(isObj(p.langs) ? p.langs : {})) {
      if (!/^[a-z]{1,20}$/.test(k) || k in {} || !isObj(l)) continue;
      const seen = new Set();
      langs[k] = {done: pick(l.done, v => v, () => 1), known: pick(l.known, v => v, () => 1), code: pick(l.code, v => typeof v === 'string', v => v), past: pick(l.past, Array.isArray, marks),
        files: (Array.isArray(l.files) ? l.files : []).filter(f => isObj(f) && typeof f.code === 'string' && id(f.id) && !seen.has(f.id) && seen.add(f.id)).map(f => ({id: f.id, name: str(f.name, 40) || 'Untitled', code: f.code, past: marks(f.past), ...(id(f.of) && {of: f.of})})),
        last: typeof l.last === 'string' && step(l.last) ? l.last : null, file: id(l.file) || undefined};
    }
    return {at: Math.abs(d.at) <= 8.64e15 ? d.at : 0, person: {id: id(p.id), name, lang: /^[a-z]{1,20}$/.test(p.lang) ? p.lang : undefined, langs}};
  }

  const isPiece = k => !/-L\d+$/.test(k); // the rest are lessons that were read
  const size = person => { const ls = Object.values(person.langs || {}); return {pieces: ls.reduce((n, l) => n + Object.keys(l.done).filter(isPiece).length, 0), programs: ls.reduce((n, l) => n + l.files.length, 0)}; };

  // Gives a new learner: everything in `mine` plus everything in `theirs`. Neither is changed. In `now`: what was added, `newer` pieces and
  // programs that the other device had carried on with, `kept` pieces that both had changed (mine stay), and `twice` programs that both had
  // changed: mine stays, and theirs comes in beside it under a new name.
  function merge(mine, theirs) {
    const out = copy(mine), now = {pieces: 0, reads: 0, known: 0, programs: 0, newer: 0, renewed: [], kept: 0, twice: []}; out.langs ??= {};
    const sum = () => now.pieces + now.reads + now.known + now.programs + now.newer + now.renewed.length + now.twice.length;
    for (const [id, t] of Object.entries(theirs.langs)) {
      const m = out.langs[id] ??= {done: {}, known: {}, code: {}, files: [], last: null}, past = m.past ??= {}, was = sum();
      for (const k in t.done) if (!m.done[k]) { m.done[k] = 1; now[isPiece(k) ? 'pieces' : 'reads']++; }
      for (const k in t.known) if (!m.known[k]) { m.known[k] = 1; now.known++; }
      for (const [k, code] of Object.entries(t.code)) {
        const a = m.code[k], ma = a === undefined ? '' : mark(a), mt = mark(code), pt = t.past[k] || [], pa = past[k] || [];
        if (a === undefined || a === code) { m.code[k] = code; past[k] = add(add(pa, ...pt), mt); }
        else if (pt.includes(ma) && !pa.includes(mt)) { m.code[k] = code; past[k] = add(add(pa, ...pt), mt); now.newer++; }
        else if (!pa.includes(mt) || pt.includes(ma)) now.kept++; // not put in `past`: this device didn't carry on from that code, and the other one must not think so
      }
      const fresh = [], names = new Set(m.files.map(f => f.name));
      for (const f of t.files) {
        const a = m.files.find(x => x.id === f.id), mt = fileMark(f);
        if (!a) {
          if (m.files.some(x => x.code === f.code && (x.name === f.name || f.of && (x.id === f.of || x.of === f.of)))) continue; // the same program is here already
          const own = f.of && m.files.find(x => x.id === f.of);
          if (own?.past?.includes(mark(own.name + '\n' + f.code))) continue; // a copy of a version that this device's own program has moved on from
          fresh.push({...f, past: add(f.past, mt)}); names.add(f.name); now.programs++; continue;
        }
        const ma = fileMark(a), pa = a.past || [];
        if (ma === mt) a.past = add(add(pa, ...f.past), mt);
        else if (f.past.includes(ma) && !pa.includes(mt)) { a.name = f.name; a.code = f.code; a.past = add(add(pa, ...f.past), mt); now.renewed.push(f.name); }
        else if ((!pa.includes(mt) || f.past.includes(ma)) && !a.met?.includes(mt)) {
          // A copy that nobody touched here, of a version that the other device has carried on from: the copy moves on too, so that copies don't pile up
          const old = m.files.find(x => x.of === f.id && f.past.includes(mark(f.name + '\n' + x.code)));
          if (old) { old.code = f.code; old.past = add(old.past, fileMark(old)); a.met = add(a.met, mt); now.renewed.push(old.name); continue; }
          let n = 2, name; do name = `${f.name.slice(0, 34)} (${n++})`; while (names.has(name));
          let i = 0; while (m.files.some(x => x.id === mt + i)) i++;
          const c = {id: mt + i, name, code: f.code, of: f.id}; c.past = [fileMark(c)];
          if (!m.files.some(x => x.of === f.id && x.code === f.code)) { fresh.push(c); names.add(name); now.twice.push([a.name, name]); }
          a.met = add(a.met, mt); // seen now, so the same file adds no second copy. Not in `past`, for the same reason as above
        }
      }
      m.files.unshift(...fresh);
      if (t.last && (sum() > was || !m.last)) m.last = t.last; // carry on where the other device was
      m.file ??= t.file;
    }
    out.lang ??= theirs.lang;
    return {person: out, now, changed: sum() > 0};
  }
  return {save, read, merge, size};
})();
