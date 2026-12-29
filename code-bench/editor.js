// A small code editor made for iPad: a plain text box over coloured text.
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

function colourer(pack) {
  if (pack._re) return pack._re;
  const q = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  const str = pack.quotes.map(x => x.length > 1 ? `${q(x)}[\\s\\S]*?(?:${q(x)}|$)` : `${q(x)}(?:\\\\.|[^\\\\\\n${q(x)}])*${q(x)}?`).join('|');
  const com = [`${q(pack.comment)}[^\\n]*`];
  if (pack.blockComment) com.push(`${q(pack.blockComment[0])}[\\s\\S]*?(?:${q(pack.blockComment[1])}|$)`);
  pack._kw = new Set(pack.keywords); pack._bi = new Set(pack.builtins);
  return pack._re = new RegExp(`(?<c>${com.join('|')})|(?<s>(?:\\b${pack.stringPrefix || ''})?(?:${str}))|(?<n>\\b\\d[\\w.]*)|(?<w>[A-Za-z_$][\\w$]*)`, 'g');
}
function paint(code, pack, bad) {
  let h = '', at = 0;
  const span = (cls, s) => s.split('\n').map(x => `<i class="${cls}">${esc(x)}</i>`).join('\n');
  for (const m of code.matchAll(colourer(pack))) {
    h += esc(code.slice(at, m.index)); at = m.index + m[0].length;
    const g = m.groups;
    h += g.c ? span('c', g.c) : g.s ? span('s', g.s) : g.n ? span('n', g.n)
      : pack._kw.has(g.w) ? span('k', g.w) : pack._bi.has(g.w) ? span('b', g.w) : esc(g.w);
  }
  h += esc(code.slice(at));
  return h.split('\n').map((l, i) => `<div class="${i + 1 === bad ? 'bad' : ''}">${l || '\u200b'}</div>`).join('');
}
const codeBlock = (code, pack) => `<pre class="code still">${paint(code.replace(/\n+$/, ''), pack)}</pre>`;

function makeEditor(host, pack, value, onchange) {
  host.innerHTML = `<div class="editor"><div class="sheet"><pre class="code" aria-hidden="true"></pre>
    <textarea id="code" aria-label="Your code" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" wrap="off"></textarea></div></div>
    <div class="keys" role="toolbar" aria-label="Code keys"></div>`;
  const ta = host.querySelector('textarea'), pre = host.querySelector('pre'), keys = host.querySelector('.keys');
  const pad = ' '.repeat(pack.indent), ed = {bad: 0};
  const draw = () => { pre.innerHTML = paint(ta.value, pack, ed.bad); };
  const put = (s, from = ta.selectionStart, to = ta.selectionEnd) => {
    ta.focus(); ta.setSelectionRange(from, to);
    // insertText keeps undo working. setRangeText is the fallback.
    if (!(s ? document.execCommand('insertText', false, s) : from === to || document.execCommand('delete')) ) {
      ta.setRangeText(s, from, to, 'end'); ta.dispatchEvent(new Event('input'));
    }
  };
  const lineStart = () => ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
  const indent = dir => {
    const a = lineStart(), b = ta.selectionEnd;
    if (dir > 0 && ta.selectionStart === b) return put(' '.repeat(pack.indent - (b - a) % pack.indent));
    const text = ta.value.slice(a, b), end = ta.value.indexOf('\n', b), stop = end < 0 ? ta.value.length : end;
    const old = dir > 0 ? text : ta.value.slice(a, stop);
    const now = old.split('\n').map(l => dir > 0 ? (l ? pad + l : l) : l.replace(new RegExp(`^ {1,${pack.indent}}`), '')).join('\n');
    if (now === old) return;
    const many = old.includes('\n'), pos = Math.max(a, b - (old.length - now.length));
    put(now, a, a + old.length);
    many ? ta.setSelectionRange(a, a + now.length) : ta.setSelectionRange(pos, pos);
  };
  const enter = () => {
    const a = lineStart(), line = ta.value.slice(a, ta.selectionStart), lead = line.match(/^ */)[0];
    const bare = line.split(pack.comment)[0].trimEnd(), next = ta.value[ta.selectionEnd];
    const opens = bare && pack.opens.includes(bare.at(-1));
    if (opens && bare.at(-1) === '{' && next === '}') {
      put('\n' + lead + pad + '\n' + lead);
      const p = ta.selectionStart - lead.length - 1; ta.setSelectionRange(p, p);
    } else put('\n' + lead + (opens ? pad : ''));
  };
  ta.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Tab') { e.preventDefault(); indent(e.shiftKey ? -1 : 1); }
    else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ed.onrun?.(); }
    else if (e.key === 'Enter') { e.preventDefault(); enter(); }
    else if (e.key === 'Backspace' && ta.selectionStart === ta.selectionEnd) {
      const a = lineStart(), before = ta.value.slice(a, ta.selectionStart);
      if (before && /^ +$/.test(before)) { e.preventDefault(); put('', ta.selectionStart - ((before.length - 1) % pack.indent + 1), ta.selectionStart); }
    } else if (e.key === '}' && pack.opens.includes('{') && /^ +$/.test(ta.value.slice(lineStart(), ta.selectionStart))) {
      e.preventDefault(); const a = lineStart(), n = Math.max(0, ta.selectionStart - a - pack.indent); put(' '.repeat(n) + '}', a, ta.selectionStart);
    }
  });
  ta.addEventListener('input', () => {
    // iPads like to type curly quotes and long dashes. Code needs the plain ones.
    const fixed = ta.value.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\u2014/g, '--').replace(/\u2013/g, '-').replace(/\u2026/g, '...').replace(/\u00a0/g, ' ').replace(/\t/g, pad);
    if (fixed !== ta.value) { const p = ta.selectionStart + fixed.length - ta.value.length; ta.value = fixed; ta.setSelectionRange(p, p); }
    ed.bad = 0; draw(); onchange(ta.value);
  });
  const move = d => { ta.focus(); const p = Math.max(0, Math.min(ta.value.length, (d < 0 ? ta.selectionStart : ta.selectionEnd) + d)); ta.setSelectionRange(p, p); };
  const acts = [['Tab', () => indent(1), 'Push line in'], ['⇤', () => indent(-1), 'Pull line back'], ['◀', () => move(-1), 'Cursor left'], ['▶', () => move(1), 'Cursor right'], ['Undo', () => { ta.focus(); document.execCommand('undo'); }, 'Undo']];
  for (const [label, act, name] of [...acts, ...pack.keys.map(k => [k, () => put(k), k])]) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.ariaLabel = name; b.tabIndex = -1;
    if (label.length > 1) b.className = 'wide';
    // Keep the keyboard open: don't let the key take the focus.
    b.addEventListener('pointerdown', e => e.preventDefault());
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', act);
    keys.append(b);
  }
  const go = document.createElement('button');
  go.type = 'button'; go.className = 'wide gokey'; go.textContent = 'Run'; go.tabIndex = -1; go.onclick = () => ed.onrun?.(); keys.prepend(go);
  // The key bar stays at the bottom of the screen, so keep the line being typed above it.
  const see = () => {
    if (!ta.isConnected) return document.removeEventListener('selectionchange', see);
    if (document.activeElement !== ta) return;
    const line = pre.children[ta.value.slice(0, ta.selectionEnd).split('\n').length - 1], box = host.closest('.scroll');
    if (!line || !box) return;
    const pane = getComputedStyle(box).overflowY === 'visible' ? box.closest('.panes') : box;
    const l = line.getBoundingClientRect(), under = l.bottom - keys.getBoundingClientRect().top, over = pane.getBoundingClientRect().top - l.top;
    if (under > 0) pane.scrollTop += under + 4; else if (over > 0) pane.scrollTop -= over + 4;
  };
  document.addEventListener('selectionchange', see);
  ta.addEventListener('input', () => requestAnimationFrame(see)); ta.addEventListener('focus', () => setTimeout(see, 350)); visualViewport?.addEventListener('resize', see);
  ed.close = () => { document.removeEventListener('selectionchange', see); visualViewport?.removeEventListener('resize', see); };
  ed.get = () => ta.value;
  ed.set = v => { ta.value = v; ed.bad = 0; draw(); onchange(v); };
  ed.mark = n => { ed.bad = n || 0; draw(); };
  ta.value = value; draw();
  return ed;
}
